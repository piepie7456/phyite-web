# Windows launcher. Building requires Node.js. Opening an existing dist does not.
param([switch]$Build)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)

$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'client\dist'
$server = $null
$profiles = @()
$exitCode = 0

try {
    Set-Location -LiteralPath $root
    if ($Build -or -not (Test-Path -LiteralPath (Join-Path $dist 'index.html') -PathType Leaf) -or
        -not (Test-Path -LiteralPath (Join-Path $dist 'assets') -PathType Container)) {
        if (-not (Test-Path -LiteralPath (Join-Path $root 'package.json') -PathType Leaf)) {
            throw '离线包不完整或不含构建源码，请复制完整的 client\dist 后直接双击启动。'
        }
        $npm = Get-Command npm.cmd -ErrorAction SilentlyContinue
        if (-not $npm -or -not (Get-Command node.exe -ErrorAction SilentlyContinue)) {
            throw '需要先构建网站。请在装有 Node.js 的电脑上运行 start-site.bat -Build，再把包含完整 client\dist 的文件夹复制过来。'
        }
        if (-not (Test-Path -LiteralPath 'node_modules\.bin\vite.cmd' -PathType Leaf)) {
            Write-Host '正在安装构建依赖...'
            & $npm.Source ci --include=dev
            if ($LASTEXITCODE -ne 0) { throw '依赖安装失败，请检查网络后重试。' }
        }
        Write-Host '正在构建前端...'
        & $npm.Source run build
        if ($LASTEXITCODE -ne 0) { throw '前端构建失败。' }
    }

    $html = Get-Content -LiteralPath (Join-Path $dist 'index.html') -Raw -Encoding UTF8
    $entries = [regex]::Matches($html, '(?:src|href)="/(assets/[^"]+\.(?:js|css))"')
    if (-not ($entries | Where-Object { $_.Groups[1].Value.EndsWith('.js') })) {
        throw '首页缺少入口脚本，请重新复制完整的 client\dist 或运行 start-site.bat -Build。'
    }
    foreach ($entry in $entries) {
        $asset = Join-Path $dist $entry.Groups[1].Value
        if (-not (Get-Item -LiteralPath $asset -ErrorAction SilentlyContinue).Length) {
            throw "文件缺失或为空：$asset。请重新复制完整的 client\dist 或运行 start-site.bat -Build。"
        }
    }

    $sitemap = Join-Path $dist 'sitemap.xml'
    [string[]]$routes = @()
    if (Test-Path -LiteralPath $sitemap -PathType Leaf) {
        $map = [xml](Get-Content -LiteralPath $sitemap -Raw -Encoding UTF8)
        $routes = @($map.urlset.url | ForEach-Object { ([uri]$_.loc).AbsolutePath })
    }
    Add-Type -LiteralPath (Join-Path $PSScriptRoot 'serve-local.cs')
    $server = [PhyiteLocalServer]::new($dist, $routes)
    $url = $server.Start()
    Write-Host "PhyitE 已启动：$url"

    $browserProcess = $null
    $tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
    foreach ($relativePath in 'Google\Chrome\Application\chrome.exe', 'Microsoft\Edge\Application\msedge.exe') {
        $exe = [IO.Path]::GetFileName($relativePath)
        $browser = @(@($env:ProgramW6432, $env:ProgramFiles, ${env:ProgramFiles(x86)}, $env:LOCALAPPDATA) |
            Where-Object { $_ } | Select-Object -Unique |
            ForEach-Object { Join-Path $_ $relativePath })
        foreach ($key in 'HKCU','HKLM') {
            $app = Get-Item -LiteralPath "${key}:\Software\Microsoft\Windows\CurrentVersion\App Paths\$exe" -ErrorAction SilentlyContinue
            if ($app) { $browser += @(([string]$app.GetValue('')).Trim('"')) }
        }
        $command = Get-Command $exe -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
        $browser = @($browser) + @($command.Source) | Where-Object {
            $_ -and (Test-Path -LiteralPath $_ -PathType Leaf -ErrorAction SilentlyContinue)
        } | Select-Object -First 1
        if (-not $browser) { continue }
        try {
            $profileDir = Join-Path $tempRoot ('phyite-web-' + [Guid]::NewGuid().ToString('N'))
            [void][IO.Directory]::CreateDirectory($profileDir)
            $sessionInfo = @{ Path = $profileDir; Process = $null }
            $profiles += $sessionInfo
            $browserProcess = Start-Process -FilePath $browser -PassThru `
                -ArgumentList "--app=$url", "--user-data-dir=`"$profileDir`"", '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-mode'
            $sessionInfo.Process = $browserProcess
            # Stop waiting as soon as the server has delivered the home page.
            $timer = [Diagnostics.Stopwatch]::StartNew()
            while (-not $server.HomeServed -and $timer.ElapsedMilliseconds -lt 12000) {
                if ($browserProcess.WaitForExit(100)) { break }
            }
            if ($server.HomeServed -and -not $browserProcess.HasExited) { break }
            Write-Host "$exe 未能及时打开首页，正在尝试其他浏览器。"
        } catch {
            Write-Host "无法启动 $browser，正在尝试其他浏览器。"
        }
        $browserProcess = $null
    }

    if ($browserProcess) {
        Write-Host '关闭浏览器窗口即可停止服务。'
        while (-not $browserProcess.WaitForExit(500)) { }
    } else {
        try { Start-Process $url } catch { Write-Host "请在浏览器中打开 $url" }
        [void](Read-Host '按回车键停止服务')
    }
} catch {
    Write-Host "错误：$_" -ForegroundColor Red
    $exitCode = 1
} finally {
    if ($server) { $server.Dispose() }
    foreach ($sessionInfo in $profiles) {
        if ($sessionInfo.Process -and -not $sessionInfo.Process.HasExited) { continue }
        $profileDir = $sessionInfo.Path
        if ($profileDir -and [IO.Path]::GetDirectoryName([IO.Path]::GetFullPath($profileDir)) -eq $tempRoot.TrimEnd('\')) {
            Remove-Item -LiteralPath $profileDir -Recurse -Force -ErrorAction SilentlyContinue
        }
    }
}
exit $exitCode
