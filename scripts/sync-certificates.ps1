$certDir = Join-Path $PSScriptRoot "..\assets\certificates"
$allowed = @('.png', '.jpg', '.jpeg', '.webp', '.pdf')
$files = Get-ChildItem -Path $certDir -File |
  Where-Object { $allowed -contains $_.Extension.ToLowerInvariant() } |
  Sort-Object Name |
  ForEach-Object { $_.Name }

$manifest = [ordered]@{
  files = @($files)
}
$outPath = Join-Path $certDir "manifest.json"
$manifest | ConvertTo-Json -Depth 3 | Set-Content -Path $outPath -Encoding UTF8
Write-Host "Updated $outPath with $($files.Count) certificate file(s)."
