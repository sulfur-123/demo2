# import os
# from pathlib import Path

# # import gradio as gr
# # from fastapi import FastAPI
# # from fastapi.responses import RedirectResponse
# from fastapi.staticfiles import StaticFiles

# # from app.chat_service import create_chat_demo

# STATIC_DIR = Path(os.environ.get("PORTFOLIO_STATIC_DIR", "/app/frontend/out"))

# app = FastAPI(title="Portfolio App")


# @app.get("/health")
# async def health():
#     return {"status": "ok", "service": "portfolio-app"}


# @app.get("/chat")
# async def chat_redirect():
#     return RedirectResponse(url="/chat/", status_code=307)


# # Mount Gradio on a sub-app at "/" then attach at "/chat" so static "/" does not steal /chat
# demo = create_chat_demo()
# chat_app = FastAPI()
# chat_app = gr.mount_gradio_app(chat_app, demo, path="/")
# app.mount("/chat", chat_app)



from __future__ import annotations

import os
from pathlib import Path

import gradio as gr
from fastapi import FastAPI
from fastapi.responses import RedirectResponse
from transformers import pipeline
# import os
from pathlib import Path


from fastapi.staticfiles import StaticFiles



STATIC_DIR = Path(os.environ.get("PORTFOLIO_STATIC_DIR", "/app/frontend/out"))


CHAT_DIR = Path(__file__).resolve().parent
CONTEXT_PATH = CHAT_DIR / "person_context.md"

MODEL_ID = os.environ.get("HF_MODEL", "distilgpt2")
CHAT_PORT = int(os.environ.get("CHAT_PORT", "8000"))

PERSON_CONTEXT = CONTEXT_PATH.read_text(encoding="utf-8")

print(f"Loading model: {MODEL_ID} ...")
pipe = pipeline("text-generation", model=MODEL_ID)


# ----------------------------
# PROMPT LOGIC
# ----------------------------

def build_prompt(user_message: str, history: list[list[str | None]]) -> str:
    history_lines = []

    for user_turn, assistant_turn in history:
        if user_turn:
            history_lines.append(f"User: {user_turn}")
        if assistant_turn:
            history_lines.append(f"Assistant: {assistant_turn}")

    history_block = "\n".join(history_lines)
    if history_block:
        history_block += "\n"

    return (
        "You are a helpful assistant for the portfolio of Gadam Munisricharan. "
        "Answer ONLY using the context below.\n\n"
        f"CONTEXT:\n{PERSON_CONTEXT}\n\n"
        f"{history_block}"
        f"User: {user_message}\n"
        "Assistant:"
    )


def extract_answer(generated: str, prompt: str) -> str:
    if generated.startswith(prompt):
        return generated[len(prompt):].strip()
    if "Assistant:" in generated:
        return generated.split("Assistant:")[-1].strip()
    return generated.strip()


def respond(user_message: str, history: list[list[str | None]]) -> str:
    if not user_message or not user_message.strip():
        return "Please enter a question about Gadam Munisricharan."

    prompt = build_prompt(user_message.strip(), history)

    result = pipe(
        prompt,
        max_new_tokens=128,
        do_sample=True,
        temperature=0.7
    )

    generated = result[0]["generated_text"]
    return extract_answer(generated, prompt)


# ----------------------------
# GRADIO APP
# ----------------------------

demo = gr.ChatInterface(
    fn=respond,
    title="Ask about Gadam Munisricharan",
    description="Local chatbot powered by Hugging Face Transformers",
    examples=[
        "What is Munisricharan's current role?",
        "What technologies does he use for MLOps?",
        "Tell me about the ChemAdvisor project.",
        "Where did he study?",
    ],
)

# ----------------------------
# FASTAPI WRAPPER
# ----------------------------

app = FastAPI(title="Portfolio Chat API")

# app.mount("/static", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")


@app.get("/health")
def health():
    return {"status": "ok"}


# Redirect root → chat
@app.get("/chat")
def root():
    return RedirectResponse(url="/chat")

# Portfolio static files last (must not be registered before /chat mount)
if STATIC_DIR.is_dir():
    app.mount("/static", StaticFiles(directory=str(STATIC_DIR), html=True), name="static")



# Mount Gradio app at /chat
app = gr.mount_gradio_app(app, demo, path="/chat")