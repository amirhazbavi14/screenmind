$ErrorActionPreference = "Stop"
Write-Host "==> Installing ScreenMind on Windows"

python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip wheel setuptools
pip install -e "core-py/[win]"

if (Get-Command go -ErrorAction SilentlyContinue) {
    Push-Location cli-go
    go build -o ..\bin\screenmind-cli.exe .
    Pop-Location
}

if (Get-Command cargo -ErrorAction SilentlyContinue) {
    Push-Location daemon-rs
    cargo build --release
    Pop-Location
}

if (Get-Command node -ErrorAction SilentlyContinue) {
    Push-Location dashboard-ts
    npm install
    npm run build
    Pop-Location
}

screenmind init
Write-Host "Done. Try: screenmind gui"
