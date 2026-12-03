$ErrorActionPreference = "Stop"
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$AssetDir = Join-Path $ProjectRoot "assets"
New-Item -ItemType Directory -Force -Path $AssetDir | Out-Null

$Images = @(
    @{ Name = "dhoni-mandar.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/3/31/Mandar_Agashe_and_MS_Dhoni.jpg"; Description = "MS Dhoni at Mumbai event, 2024 — 4525 x 5055" },
    @{ Name = "dhoni-jaydeep.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/9/93/Jaydeep_Sarkar_with_MS_Dhoni.jpg"; Description = "MS Dhoni at advertisement shoot, 2014 — 7360 x 4912" },
    @{ Name = "dhoni-lpu.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/e/e8/MS_Dhoni_at_LPU.jpg"; Description = "MS Dhoni at LPU, 2016 — 4608 x 3168" },
    @{ Name = "dhoni-ministry.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/6/6c/Indian_Skipper_M.S._Dhoni_meeting_the_Chief_of_Army_Staff%2C_General_V.K._Singh%2C_in_New_Delhi_on_April_05%2C_2011.jpg"; Description = "MS Dhoni at Ministry of Defence event, 2011 — 2200 x 1699" },
    @{ Name = "csk-match.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/f/fe/IPL_2018_-_CSK_vs_KXIP.jpg"; Description = "CSK match atmosphere, IPL 2018 — 1998 x 1501" },
    @{ Name = "dhoni-2016.jpg"; Url = "https://upload.wikimedia.org/wikipedia/commons/5/5e/MS_Dhoni_2016.jpg"; Description = "MS Dhoni portrait, 2016 — 1915 x 2560" }
)

Write-Host "`nDownloading original-resolution photos into assets..." -ForegroundColor Cyan
foreach ($Image in $Images) {
    $OutFile = Join-Path $AssetDir $Image.Name
    if (Test-Path $OutFile) {
        Write-Host "Already exists: $($Image.Name)" -ForegroundColor DarkGray
        continue
    }
    Write-Host "Downloading $($Image.Name) — $($Image.Description)"
    Invoke-WebRequest -Uri $Image.Url -OutFile $OutFile -Headers @{ "User-Agent" = "Mozilla/5.0" }
}
Write-Host "`nDone. Refresh Live Server (Ctrl+R) to see the high-resolution images." -ForegroundColor Green
Read-Host "Press Enter to close"
