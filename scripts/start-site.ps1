# 一键启动 PhyitE 静态网站
# 流程：清理端口 -> (可选)构建前端 -> scripts/serve.mjs 托管 client/dist -> 打开浏览器 -> 浏览器关闭后自动结束进程
# 用法：powershell -File scripts\start-site.ps1 [-Build]
#   -Build  强制重新构建前端（代码改动后使用）

param([switch]$Build)

$ErrorActionPreference = 'Stop'
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[Console]::OutputEncoding = $utf8NoBom
$OutputEncoding = $utf8NoBom

$root = Split-Path -Parent $PSScriptRoot
$port = 3000
$url = "http://127.0.0.1:$port"
$profileDir = Join-Path $env:TEMP 'phyite-web-browser-profile'
$server = $null
$exitCode = 0

function Stop-ProcessTree([int]$TargetPid) {
    try {
        & taskkill /PID $TargetPid /T /F 2>$null | Out-Null
    } catch {
        Stop-Process -Id $TargetPid -Force -ErrorAction SilentlyContinue
    }
}

function Stop-Server {
    if ($server -and -not $server.HasExited) {
        Write-Host "正在结束服务进程..."
        Stop-ProcessTree $server.Id
    }
}

function Test-LocalPort([int]$TargetPort) {
    $client = $null
    try {
        $client = New-Object System.Net.Sockets.TcpClient
        $ar = $client.BeginConnect('127.0.0.1', $TargetPort, $null, $null)
        if ($ar.AsyncWaitHandle.WaitOne(300, $false)) {
            $client.EndConnect($ar)
            return $true
        }
        return $false
    } catch {
        return $false
    } finally {
        if ($client) { $client.Dispose() }
    }
}

function Get-AppBrowserProcesses {
    $escaped = [Regex]::Escape($profileDir)
    Get-CimInstance Win32_Process -ErrorAction SilentlyContinue | Where-Object {
        $_.Name -match '^(msedge|chrome)\.exe$' -and $_.CommandLine -and $_.CommandLine -match $escaped
    }
}

try {
    Set-Location $root

    # --- 0. 端口被占用时，只清理本项目遗留的 serve.mjs，避免误杀其它服务 ---
    $busy = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
    if ($busy) {
        $owners = $busy | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($ownerId in $owners) {
            if (-not $ownerId -or $ownerId -eq $PID) { continue }
            $proc = Get-CimInstance Win32_Process -Filter "ProcessId = $ownerId" -ErrorAction SilentlyContinue
            $isOurs = $proc -and $proc.Name -eq 'node.exe' -and $proc.CommandLine -match 'serve\.mjs'
            if (-not $isOurs) {
                $name = if ($proc) { $proc.Name } else { '未知进程' }
                throw "端口 $port 被其它进程占用（PID $ownerId，$name）。为避免误杀已停止启动，请先释放端口。"
            }
            Write-Host "端口 $port 被旧的 PhyitE 服务占用（PID $ownerId），正在结束..."
            Stop-ProcessTree $ownerId
        }
        Start-Sleep -Milliseconds 500
        if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) {
            throw "端口 $port 仍被占用，无法启动。"
        }
    }

    if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
        throw "未找到 node，请先安装 Node.js 18.17+ 并加入 PATH。"
    }

    # --- 1. 构建前端（无产物或指定 -Build 时）---
    $distIndex = Join-Path $root 'client\dist\index.html'
    if ($Build -or -not (Test-Path $distIndex)) {
        Write-Host "正在构建前端 (vite build)..."
        npm run build
        if ($LASTEXITCODE -ne 0) { throw "前端构建失败" }
    }

    # --- 2. 启动生产静态服务器（压缩 / 缓存 / 安全响应头 / SPA 回退）---
    Write-Host "启动静态服务器..."
    $server = Start-Process -FilePath 'node' `
        -ArgumentList 'scripts/serve.mjs', "--port=$port" `
        -WorkingDirectory $root `
        -PassThru -NoNewWindow

    # --- 3. 等待服务就绪（直接探测本地 TCP 端口，不受系统代理干扰）---
    Write-Host "等待服务器就绪..."
    $ready = $false
    for ($i = 0; $i -lt 40; $i++) {
        if ($server.HasExited) { throw "服务器进程异常退出（端口被占用或构建产物缺失？）" }
        if (Test-LocalPort $port) {
            $ready = $true
            break
        }
        Start-Sleep -Milliseconds 500
    }
    if (-not $ready) { throw "服务器 20 秒内未就绪" }
    Write-Host "服务器已就绪：$url"

    # --- 4. 打开浏览器（应用模式 + 独立用户目录，保证拿到可跟踪的独立进程）---
    $browserCandidates = @(
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    )
    $browser = $browserCandidates | Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
    if (-not $browser) {
        $cmdBrowser = Get-Command msedge.exe, chrome.exe -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($cmdBrowser) { $browser = $cmdBrowser.Source }
    }

    if ($browser) {
        $browserProc = Start-Process -FilePath $browser `
            -ArgumentList "--app=$url", "--user-data-dir=`"$profileDir`"", '--no-first-run', '--no-default-browser-check' `
            -PassThru
        if (-not $browserProc) { throw "无法启动浏览器，请手动访问 $url" }

        Write-Host ""
        Write-Host "网站已在浏览器中打开。关闭浏览器窗口后将自动结束服务进程。"
        Write-Host ""

        # --- 5. 等浏览器退出（含已有同 profile 实例接管窗口导致首进程立即退出的情况）---
        $browserProc.WaitForExit()
        while (-not $server.HasExited -and (Get-AppBrowserProcesses)) {
            Start-Sleep -Milliseconds 500
        }
    } else {
        Start-Process $url | Out-Null
        Write-Host ""
        Write-Host "已使用默认浏览器打开 $url。关闭此窗口或按回车键可停止服务..."
        [void](Read-Host)
    }
} catch {
    Write-Host "错误：$_" -ForegroundColor Red
    $exitCode = 1
} finally {
    Stop-Server
    Write-Host "已退出。"
}
exit $exitCode
