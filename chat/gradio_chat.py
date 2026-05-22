"""
Local Gradio chat (standalone). For Docker, chat is served at /chat via backend.
Run from project root: python chat/gradio_chat.py
"""

from __future__ import annotations

import os
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from app.chat_service import create_chat_demo  # noqa: E402

CHAT_PORT = int(os.environ.get("CHAT_PORT", "7860"))

if __name__ == "__main__":
    demo = create_chat_demo()
    demo.launch(
        server_name="127.0.0.1",
        server_port=CHAT_PORT,
        share=False,
    )
