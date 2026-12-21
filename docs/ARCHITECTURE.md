# ScreenMind Architecture

## Data flow

## Component boundaries

| Component | Language | Process | Communicates via |
|---|---|---|---|
| core-py | Python | main | SQLite, HTTP |
| daemon-rs | Rust | optional | SQLite (WAL) |
| cli-go | Go | standalone | SQLite |
| dashboard-ts | TypeScript | browser / SSR | HTTP API |
| native-cc | C++ | shared lib | FFI |
| sql/ | SQL | schema | — |

## Storage schema
See [sql/schema.sql](../sql/schema.sql).

## Engine
- **Text LLM**: `llama-cpp-python` → Qwen2.5-3B-Instruct-GGUF (Q4_K_M, ~2GB)
- **VLM**: `llama-cpp-python` custom chat handler → Qwen2.5-VL-3B or Moondream2
- **No Ollama**: models downloaded once from HuggingFace to `~/.screenmind/models/`

## Privacy
- local-only default
- deny-list apps skipped before any storage
- regex redaction at capture time
- agent confirmations required
