# Changelog

## [0.3.0] — 2026-12-21
### Added
- **Polyglot repo**: Rust daemon, Go CLI, TypeScript/React dashboard, C++ hooks
- **No Ollama**: `llama-cpp-python` in-process LLM engine
- **Local VLM**: Moondream2 / Qwen2.5-VL / SmolVLM support
- **Desktop GUI**: PySide6 with live preview, chat, timeline, analysis panel, overlay
- Shell installers: bash, PowerShell, CMD
- Docker deployment
- SQL schema standalone

### Changed
- `llm_engine.py` replaces HTTP-based analyzer
- `vlm.py` replaces raw OCR-only vision
- Config: added `engine`, `vlm_*`, `embedding_*` fields

### Removed
- Ollama dependency

## [0.2.0] — 2026-12-20
- Agent (planner/executor), rules engine, sessions, dashboard, EXE builder
- Hybrid search (FTS + semantic)

## [0.1.0] — 2026-12-19
- Initial capture, storage, analyzer, CLI
