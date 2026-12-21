<div align="center">

# 🧠 ScreenMind

**Local-first AI screen understanding agent — polyglot, no Ollama, GUI, VLM, agent**

**عامل هوشمند محلی درک صفحه — بدون Ollama، گرافیکی، VLM، agent**

**ИИ-агент локального понимания экрана — без Ollama, GUI, VLM, агент**

**Agente local de IA para entender a tela — sem Ollama, GUI, VLM, agente**

[English](#english) · [فارسی](#فارسی) · [Русский](#русский) · [Português (BR)](#português-brasil)

[![version](https://img.shields.io/badge/version-0.3.0-blue)](CHANGELOG.md)
[![python](https://img.shields.io/badge/python-3.10%2B-3776AB)](core-py/)
[![rust](https://img.shields.io/badge/rust-1.75%2B-orange)](daemon-rs/)
[![go](https://img.shields.io/badge/go-1.22%2B-00ADD8)](cli-go/)
[![typescript](https://img.shields.io/badge/typescript-5.3%2B-3178C6)](dashboard-ts/)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![platforms](https://img.shields.io/badge/platforms-Win%20%7C%20macOS%20%7C%20Linux-555)](#)

</div>

---

## English

### What it is
ScreenMind watches your screen, **understands** what you're doing — using the OS accessibility tree, OCR, a local text LLM, and a local Vision-Language Model — stores every meaningful event locally with privacy, and lets you **search your own work history semantically**. It ships a **computer-use agent** that acts on your screen after confirmation, a **desktop GUI**, a **web dashboard**, a **Rust capture daemon**, a **Go CLI**, installers in **Bash/PowerShell/Batch**, a **C++** a11y hook, a **SQL** schema, and **Docker** deployment.

**No Ollama. No cloud required. Runs fully offline.**

### Polyglot layout
| Directory | Language | Role |
|---|---|---|
| `core-py/` | Python 3.10+ | AI, VLM, GUI, agent |
| `daemon-rs/` | Rust | High-performance capture daemon |
| `cli-go/` | Go | Fast cross-platform CLI |
| `dashboard-ts/` | TypeScript + React | Web dashboard |
| `native-cc/` | C++ | OS accessibility hooks |
| `sql/` | SQL (SQLite FTS5) | Database schema |
| `scripts/` | Bash, PowerShell, Batch | Native installers |
| `deploy/` | Docker | Containerized deploy |

### Features
- 🖥️ Cross-platform capture (Win/macOS/Linux incl. Wayland via `grim`)
- ♿ Accessibility tree (UIA / AX / AT-SPI)
- 🔍 OCR (Tesseract) + **local VLM** (Qwen2.5-VL / Moondream2 / SmolVLM)
- 🧠 **In-process LLM** via `llama-cpp-python` — **no Ollama**
- 📼 SQLite + FTS5 + embeddings → **hybrid search**
- 🗂️ Session grouping with auto-summaries
- 🎯 Proactive suggestions (rules + heuristics + severity)
- 🖱️ Computer-use agent (plan → confirm → execute)
- 🌐 Desktop GUI (PySide6) + Web dashboard (React)
- 📦 Single EXE/binary via PyInstaller
- 🔒 Privacy: deny-list, redaction, local-only by default
- 🧪 Tests (pytest, cargo test, go test)

### Install

**Linux / macOS**
```bash
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
bash scripts/install.sh
```

**Windows (PowerShell)**
```powershell
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
./scripts/install.ps1
```

**Windows (CMD)**
```bat
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
scripts\install.bat
```

**Docker**
```bash
docker compose up
```

### Download models (once)
```bash
screenmind download-models
# Downloads: Qwen2.5-3B-Instruct GGUF (~2GB) + optional VLM (~2GB)
```

### Run
```bash
screenmind init
screenmind gui                      # desktop GUI
screenmind watch                    # headless capture
screenmind list-recent
screenmind search "error terminal"  # hybrid search
screenmind search "api key" --mode semantic
screenmind sessions build
screenmind sessions list
screenmind serve                    # web dashboard on :8765
```

### Agent
```bash
screenmind agent plan "open browser and search fastapi tutorials"
screenmind agent run  "copy terminal error and paste into chat" --yes
```

### Build single executable
```bash
bash scripts/install.sh             # then:
cd core-py && python -m PyInstaller ../build/screenmind.spec
# → core-py/dist/screenmind(.exe)
```

### Requirements
- Python 3.10+, Rust 1.75+ (optional), Go 1.22+ (optional), Node 18+ (optional)
- macOS: Screen Recording + Accessibility permissions
- Linux Wayland: `sudo apt install grim`
- Windows: no extra dependencies

### Privacy
- Local-only by default
- Deny-listed apps (1Password, Bitwarden, …) never captured
- Emails / cards / tokens / IPs / passwords / URL creds → redacted before storage
- Agent actions require confirmation by default

### Architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### License
MIT — see [LICENSE](LICENSE).

---

## فارسی

### چیست؟
**ScreenMind** از صفحهٔ تو فیلم می‌گیرد، با **درخت دسترس‌پذیری سیستم‌عامل + OCR + یک LLM محلی + یک VLM محلی** می‌فهمد چه می‌کنی، هر رویداد مهم را **محلی و خصوصی** ذخیره می‌کند، و اجازه می‌دهد **تاریخچهٔ کارت را معنایی جستجو** کنی. یک **عامل کنترل UI** دارد که با تأیید تو کلیک/تایپ می‌کند، به‌همراه **رابط گرافیکی دسکتاپ**، **داشبورد وب**، **daemon ضبط با Rust**، **CLI سریع با Go**، نصاب‌های **Bash/PowerShell/Batch**، **hook دسترس‌پذیری با C++**، **schema با SQL**، و استقرار با **Docker**.

**بدون Ollama. بدون نیاز به ابر. کاملاً آفلاین.**

### چیدمان چندزبانه
| پوشه | زبان | نقش |
|---|---|---|
| `core-py/` | Python 3.10+ | هوش مصنوعی، VLM، GUI، agent |
| `daemon-rs/` | Rust | daemon ضبط با کارایی بالا |
| `cli-go/` | Go | CLI سریع چندسکویی |
| `dashboard-ts/` | TypeScript + React | داشبورد وب |
| `native-cc/` | C++ | hook دسترس‌پذیری سیستم‌عامل |
| `sql/` | SQL (SQLite FTS5) | schema پایگاه‌داده |
| `scripts/` | Bash, PowerShell, Batch | نصاب بومی |
| `deploy/` | Docker | استقرار کانتینری |

### قابلیت‌ها
- 🖥️ ضبط چندسکویی (ویندوز/مک/لینوکس شامل Wayland با `grim`)
- ♿ درخت دسترس‌پذیری (UIA / AX / AT-SPI)
- 🔍 OCR (Tesseract) + **VLM محلی** (Qwen2.5-VL / Moondream2 / SmolVLM)
- 🧠 **LLM درون‌پردازه‌ای** با `llama-cpp-python` — **بدون Ollama**
- 📼 SQLite + FTS5 + embeddings → **جستجوی hybrid**
- 🗂️ گروه‌بندی جلسات + خلاصهٔ خودکار
- 🎯 پیشنهاد فعال (قوانین + heuristic + شدت)
- 🖱️ عامل کامپیوتری (plan → تأیید → اجرا)
- 🌐 GUI دسکتاپ (PySide6) + داشبورد وب (React)
- 📦 EXE / باینری واحد با PyInstaller
- 🔒 حریم خصوصی: deny-list، redact، محلی به‌صورت پیش‌فرض
- 🧪 تست‌ها (pytest، cargo test، go test)

### نصب

**لینوکس / مک**
```bash
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
bash scripts/install.sh
```

**ویندوز (PowerShell)**
```powershell
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
./scripts/install.ps1
```

**ویندوز (CMD)**
```bat
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
scripts\install.bat
```

**Docker**
```bash
docker compose up
```

### دانلود مدل‌ها (یک‌بار)
```bash
screenmind download-models
# دانلود می‌کند: Qwen2.5-3B-Instruct GGUF (~۲GB) + VLM اختیاری (~۲GB)
```

### اجرا
```bash
screenmind init
screenmind gui                      # رابط گرافیکی
screenmind watch                    # ضبط بدون GUI
screenmind list-recent
screenmind search "خطا ترمینال"
screenmind search "کلید API" --mode semantic
screenmind sessions build
screenmind sessions list
screenmind serve                    # داشبورد وب روی :8765
```

### عامل (Agent)
```bash
screenmind agent plan "مرورگر را باز کن و fastapi tutorials را جستجو کن"
screenmind agent run  "خطای ترمینال را کپی کن و در چت بچسبان" --yes
```

### ساخت EXE / باینری واحد
```bash
bash scripts/install.sh
cd core-py && python -m PyInstaller ../build/screenmind.spec
# → core-py/dist/screenmind(.exe)
```

### پیش‌نیازها
- Python 3.10+، Rust 1.75+ (اختیاری)، Go 1.22+ (اختیاری)، Node 18+ (اختیاری)
- مک: مجوز **Screen Recording** و **Accessibility**
- لینوکس Wayland: `sudo apt install grim`
- ویندوز: بدون وابستگی اضافه

### حریم خصوصی
- به‌صورت پیش‌فرض **فقط محلی**
- اپ‌های deny-list (1Password, Bitwarden, …) هرگز ضبط نمی‌شوند
- ایمیل/کارت/توکن/IP/رمز/اعتبارنامهٔ URL → قبل از ذخیره redact می‌شوند
- اقدام‌های عامل به‌صورت پیش‌فرض تأیید می‌خواهند

### معماری
به [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) نگاه کن.

### مجوز
MIT — به [LICENSE](LICENSE) نگاه کن.

---

## Русский

### Что это?
**ScreenMind** смотрит на экран, **понимает** что вы делаете — через дерево доступности ОС, OCR, локальную LLM и локальную VLM — сохраняет значимые события локально с приватностью, и позволяет **искать по истории работы семантически**. В комплекте **агент управления UI** (с подтверждением), **GUI**, **веб-дашборд**, **daemon на Rust**, **CLI на Go**, установщики на **Bash/PowerShell/Batch**, **C++** hook доступности, **SQL** схема, и **Docker** развёртывание.

**Без Ollama. Без облака. Полностью офлайн.**

### Полиглот-структура
| Папка | Язык | Роль |
|---|---|---|
| `core-py/` | Python 3.10+ | AI, VLM, GUI, агент |
| `daemon-rs/` | Rust | Быстрый daemon захвата |
| `cli-go/` | Go | Быстрый кроссплатформенный CLI |
| `dashboard-ts/` | TypeScript + React | Веб-дашборд |
| `native-cc/` | C++ | Хуки доступности ОС |
| `sql/` | SQL (SQLite FTS5) | Схема БД |
| `scripts/` | Bash, PowerShell, Batch | Установщики |
| `deploy/` | Docker | Контейнерное развёртывание |

### Возможности
- 🖥️ Кроссплатформенный захват (Win/macOS/Linux, включая Wayland через `grim`)
- ♿ Дерево доступности (UIA / AX / AT-SPI)
- 🔍 OCR (Tesseract) + **локальная VLM** (Qwen2.5-VL / Moondream2 / SmolVLM)
- 🧠 **In-process LLM** через `llama-cpp-python` — **без Ollama**
- 📼 SQLite + FTS5 + embeddings → **гибридный поиск**
- 🗂️ Группировка сессий с авто-сводками
- 🎯 Проактивные подсказки (правила + эвристики + severity)
- 🖱️ Агент computer-use (plan → confirm → execute)
- 🌐 Desktop GUI (PySide6) + Web dashboard (React)
- 📦 Один EXE/бинарник через PyInstaller
- 🔒 Приватность: deny-list, редактирование, только-локально
- 🧪 Тесты (pytest, cargo test, go test)

### Установка

**Linux / macOS**
```bash
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
bash scripts/install.sh
```

**Windows (PowerShell)**
```powershell
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
./scripts/install.ps1
```

**Windows (CMD)**
```bat
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
scripts\install.bat
```

**Docker**
```bash
docker compose up
```

### Скачать модели (один раз)
```bash
screenmind download-models
```

### Запуск
```bash
screenmind init
screenmind gui                      # GUI
screenmind watch                    # headless
screenmind search "error terminal"
screenmind sessions build
screenmind serve                    # веб-дашборд на :8765
```

### Агент
```bash
screenmind agent plan "открой браузер и поищи fastapi tutorials"
screenmind agent run  "скопируй ошибку из терминала и вставь в чат" --yes
```

### Собрать один EXE
```bash
bash scripts/install.sh
cd core-py && python -m PyInstaller ../build/screenmind.spec
```

### Требования
- Python 3.10+, Rust 1.75+ (опц.), Go 1.22+ (опц.), Node 18+ (опц.)
- macOS: **Screen Recording** + **Accessibility**
- Linux Wayland: `sudo apt install grim`
- Windows: без доп. зависимостей

### Приватность
- По умолчанию **локально**
- Deny-list приложения никогда не захватываются
- Email/карты/токены/IP/пароли → редактируются
- Все действия агента требуют подтверждения

### Архитектура
См. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Лицензия
MIT — см. [LICENSE](LICENSE).

---

## Português (Brasil)

### O que é?
**ScreenMind** observa sua tela, **entende** o que você está fazendo — usando árvore de acessibilidade do OS, OCR, uma LLM local e uma VLM local — armazena eventos localmente com privacidade, e permite **buscar semanticamente no histórico**. Vem com **agente computer-use** (com confirmação), **GUI desktop**, **dashboard web**, **daemon em Rust**, **CLI em Go**, instaladores em **Bash/PowerShell/Batch**, hook **C++**, schema **SQL**, e deploy **Docker**.

**Sem Ollama. Sem nuvem. 100% offline.**

### Estrutura poliglota
| Pasta | Linguagem | Papel |
|---|---|---|
| `core-py/` | Python 3.10+ | IA, VLM, GUI, agente |
| `daemon-rs/` | Rust | Daemon de captura rápido |
| `cli-go/` | Go | CLI multiplataforma |
| `dashboard-ts/` | TypeScript + React | Dashboard web |
| `native-cc/` | C++ | Hooks de acessibilidade |
| `sql/` | SQL (SQLite FTS5) | Schema |
| `scripts/` | Bash, PowerShell, Batch | Instaladores |
| `deploy/` | Docker | Deploy em contêiner |

### Recursos
- 🖥️ Captura multiplataforma (Win/macOS/Linux, incl. Wayland via `grim`)
- ♿ Árvore de acessibilidade (UIA / AX / AT-SPI)
- 🔍 OCR (Tesseract) + **VLM local** (Qwen2.5-VL / Moondream2 / SmolVLM)
- 🧠 **LLM in-process** via `llama-cpp-python` — **sem Ollama**
- 📼 SQLite + FTS5 + embeddings → **busca híbrida**
- 🗂️ Agrupamento de sessões com resumos
- 🎯 Sugestões proativas (regras + heurísticas + severidade)
- 🖱️ Agente computer-use (plan → confirm → execute)
- 🌐 GUI desktop (PySide6) + Dashboard web (React)
- 📦 EXE/binário único via PyInstaller
- 🔒 Privacidade: deny-list, redação, só-local
- 🧪 Testes (pytest, cargo test, go test)

### Instalação

**Linux / macOS**
```bash
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
bash scripts/install.sh
```

**Windows (PowerShell)**
```powershell
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
./scripts/install.ps1
```

**Windows (CMD)**
```bat
git clone https://github.com/amirhazbavi14/screenmind
cd screenmind
scripts\install.bat
```

**Docker**
```bash
docker compose up
```

### Baixar modelos (uma vez)
```bash
screenmind download-models
```

### Executar
```bash
screenmind init
screenmind gui                      # GUI desktop
screenmind watch                    # headless
screenmind search "erro terminal"
screenmind sessions build
screenmind serve                    # dashboard web em :8765
```

### Agente
```bash
screenmind agent plan "abra o navegador e pesquise fastapi tutorials"
screenmind agent run  "copie o erro do terminal e cole no chat" --yes
```

### Gerar EXE único
```bash
bash scripts/install.sh
cd core-py && python -m PyInstaller ../build/screenmind.spec
```

### Requisitos
- Python 3.10+, Rust 1.75+ (opc.), Go 1.22+ (opc.), Node 18+ (opc.)
- macOS: **Screen Recording** + **Accessibility**
- Linux Wayland: `sudo apt install grim`
- Windows: sem dependências extras

### Privacidade
- **Local** por padrão
- Aplicativos em deny-list nunca são capturados
- Email/cartão/token/IP/senha → redigidos
- Ações do agente exigem confirmação

### Arquitetura
Veja [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

### Licença
MIT — veja [LICENSE](LICENSE).
