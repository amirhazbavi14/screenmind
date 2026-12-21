# Contributing

## Development setup
```bash
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind

# Python core
python -m venv .venv && source .venv/bin/activate
pip install -e "core-py[dev]"

# Rust daemon (optional)
cd daemon-rs && cargo build

# Go CLI (optional)
cd cli-go && go build

# Dashboard (optional)
cd dashboard-ts && npm install && npm run dev
