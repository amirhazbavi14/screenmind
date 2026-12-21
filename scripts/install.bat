@echo off
setlocal
echo ==^> Installing ScreenMind on Windows

python -m venv .venv
call .venv\Scripts\activate.bat
python -m pip install --upgrade pip wheel setuptools
pip install -e "core-py/[win]"

where go >nul 2>nul && (
    pushd cli-go
    go build -o ..\bin\screenmind-cli.exe .
    popd
)

where cargo >nul 2>nul && (
    pushd daemon-rs
    cargo build --release
    popd
)

where node >nul 2>nul && (
    pushd dashboard-ts
    call npm install
    call npm run build
    popd
)

screenmind init
echo Done. Try: screenmind gui
endlocal
