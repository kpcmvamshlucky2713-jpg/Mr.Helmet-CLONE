$ErrorActionPreference = "Stop"
$destDir = "c:\Users\K Vamshikrishna\OneDrive\Desktop\clone"
$zipPath = Join-Path $destDir "repo.zip"
$tempExtractDir = Join-Path $destDir "temp_extract"

Write-Host "Downloading repository zip..." -ForegroundColor Cyan
$headers = @{
    "User-Agent" = "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}
Invoke-WebRequest -Uri "https://github.com/jalluridharmendra-lang/mr.-helmets-premium/archive/refs/heads/main.zip" -OutFile $zipPath -Headers $headers

Write-Host "Extracting repository..." -ForegroundColor Cyan
if (Test-Path $tempExtractDir) { Remove-Item $tempExtractDir -Recurse -Force }
Expand-Archive -Path $zipPath -DestinationPath $tempExtractDir
Remove-Item $zipPath -Force

Write-Host "Moving files to workspace root..." -ForegroundColor Cyan
$extractedFolder = Get-ChildItem -Path $tempExtractDir -Directory | Select-Object -First 1
Get-ChildItem -Path $extractedFolder.FullName | ForEach-Object {
    $target = Join-Path $destDir $_.Name
    if (Test-Path $target) { Remove-Item $target -Recurse -Force }
    Move-Item -Path $_.FullName -Destination $destDir
}

Remove-Item $tempExtractDir -Recurse -Force

Write-Host "Successfully cloned repository into workspace root!" -ForegroundColor Green
