# Windows launcher. Building requires Node.js. Opening an existing dist does not.
param([switch]$Build)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding($false)

$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'client\dist'
$server = $null
$profileDir = $null
$exitCode = 0

try {
    Set-Location -LiteralPath $root
    if ($Build -or -not (Test-Path -LiteralPath (Join-Path $dist 'index.html') -PathType Leaf) -or
        -not (Test-Path -LiteralPath (Join-Path $dist 'assets') -PathType Container)) {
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

    $browser = @(
        "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
        "$env:LOCALAPPDATA\Microsoft\Edge\Application\msedge.exe",
        "$env:ProgramFiles\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
        "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    ) | Where-Object { Test-Path -LiteralPath $_ -PathType Leaf } | Select-Object -First 1
    if (-not $browser) {
        $browser = Get-Command msedge.exe, chrome.exe -ErrorAction SilentlyContinue |
            Select-Object -First 1 -ExpandProperty Source
    }

    $browserProcess = $null
    if ($browser) {
        $tempRoot = [IO.Path]::GetFullPath([IO.Path]::GetTempPath())
        $profileDir = Join-Path $tempRoot ('phyite-web-' + [Guid]::NewGuid().ToString('N'))
        try {
            $browserProcess = Start-Process -FilePath $browser -PassThru `
                -ArgumentList "--app=$url", "--user-data-dir=`"$profileDir`"", '--no-first-run', '--disable-background-mode'
        } catch {
            Write-Host '应用窗口启动失败，正在尝试默认浏览器。'
        }
    }

    if ($browserProcess -and -not $browserProcess.WaitForExit(1000)) {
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
    if ($profileDir -and [IO.Path]::GetDirectoryName([IO.Path]::GetFullPath($profileDir)) -eq $tempRoot.TrimEnd('\')) {
        Remove-Item -LiteralPath $profileDir -Recurse -Force -ErrorAction SilentlyContinue
    }
}
exit $exitCode
