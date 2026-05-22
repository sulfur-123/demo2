# Docker — Portfolio + AI Chat

Single container serves:

| URL | Service |
|-----|---------|
| http://localhost:8000 | Next.js portfolio (static export) |
| http://localhost:8000/chat | Gradio AI chat (distilgpt2) |
| http://localhost:8000/health | Health check |

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Windows)

## Quick start (Windows)

From the project root, use the **batch file** (works when PowerShell scripts are blocked):

```cmd
docker\start-windows.bat
```

Or via npm:

```cmd
npm run docker:start
```

Stop the container:

```cmd
docker\stop-windows.bat
```

If you prefer PowerShell and scripts are blocked, either run:

```powershell
powershell -ExecutionPolicy Bypass -File .\docker\start-windows.ps1
```

Or allow scripts for your user (one-time):

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Manual commands

Build:

```powershell
docker build -t portfolio-app .
```

Run:

```powershell
docker run --name portfolio-app -p 8000:8000 -v "${PWD}\.cache\huggingface:/app/.cache/huggingface" portfolio-app
```

Optional env file (copy `.env.example` to `.env`):

```powershell
docker run --name portfolio-app --env-file .env -p 8000:8000 -v "${PWD}\.cache\huggingface:/app/.cache/huggingface" portfolio-app
```

## Notes

- **First chat request** downloads/loads `distilgpt2` (~350 MB). The Hugging Face cache volume avoids re-downloading on restart.
- **Build time** may take several minutes (Node build + Python deps + PyTorch CPU).
- **Memory**: allocate at least **4 GB RAM** to Docker Desktop for ML inference.
- Local dev without Docker still works: `npm run dev` + `python chat/gradio_chat.py` (chat on port 7860).

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `HF_MODEL` | `distilgpt2` | Hugging Face model id |
| `PORTFOLIO_STATIC_DIR` | `/app/frontend/out` | Static site path (set in image) |
