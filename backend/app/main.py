import os
from pathlib import Path

import gradio as gr
from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles

from app.chat_service import create_chat_demo

STATIC_DIR = Path(os.environ.get("PORTFOLIO_STATIC_DIR", "/app/frontend/out"))

app = FastAPI(title="Portfolio App")


@app.get("/health")
async def health():
    return {"status": "ok", "service": "portfolio-app"}


@app.get("/chat")
async def chat_redirect():
    return RedirectResponse(url="/chat/", status_code=307)


# Mount Gradio on a sub-app at "/" then attach at "/chat" so static "/" does not steal /chat
demo = create_chat_demo()
chat_app = FastAPI()
chat_app = gr.mount_gradio_app(chat_app, demo, path="/")
app.mount("/chat", chat_app)

# Portfolio static files last (must not be registered before /chat mount)
if STATIC_DIR.is_dir():
    app.mount("/", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")
