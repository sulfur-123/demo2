# from __future__ import annotations

# import os
# from pathlib import Path

# import gradio as gr
# from transformers import pipeline

# DATA_DIR = Path(__file__).resolve().parent.parent / "data"
# CONTEXT_PATH = DATA_DIR / "person_context.md"
# MODEL_ID = os.environ.get("HF_MODEL", "distilgpt2")

# PERSON_CONTEXT = CONTEXT_PATH.read_text(encoding="utf-8")
# _pipe = None


# def get_pipe():
#     global _pipe
#     if _pipe is None:
#         print(f"Loading model: {MODEL_ID}...")
#         _pipe = pipeline("text-generation", model=MODEL_ID)
#         print("Model loaded.")
#     return _pipe


# def build_prompt(user_message: str, history: list[list[str | None]]) -> str:
#     history_lines = []
#     for user_turn, assistant_turn in history:
#         if user_turn:
#             history_lines.append(f"User: {user_turn}")
#         if assistant_turn:
#             history_lines.append(f"Assistant: {assistant_turn}")

#     history_block = "\n".join(history_lines)
#     if history_block:
#         history_block = history_block + "\n"

#     return (
#         "You are a helpful assistant for the portfolio of Gadam Munisricharan. "
#         "Answer questions about this person using ONLY the context below. "
#         "If the answer is not in the context, say you do not have that information.\n\n"
#         f"CONTEXT:\n{PERSON_CONTEXT}\n\n"
#         f"{history_block}"
#         f"User: {user_message}\n"
#         "Assistant:"
#     )


# def extract_answer(generated: str, prompt: str) -> str:
#     if generated.startswith(prompt):
#         return generated[len(prompt) :].strip()
#     if "Assistant:" in generated:
#         return generated.split("Assistant:")[-1].strip()
#     return generated.strip()


# def respond(user_message: str, history: list[list[str | None]]) -> str:
#     if not user_message or not user_message.strip():
#         return "Please enter a question about Gadam Munisricharan."

#     prompt = build_prompt(user_message.strip(), history)
#     result = get_pipe()(prompt, max_new_tokens=256, do_sample=False, temperature=0.7)
#     generated = result[0]["generated_text"]
#     return extract_answer(generated, prompt)


# def create_chat_demo() -> gr.ChatInterface:
#     return gr.ChatInterface(
#         fn=respond,
#         title="Ask about Gadam Munisricharan",
#         description=(
#             "Chat powered locally by Hugging Face `distilgpt2`. "
#             "Answers are grounded in resume/portfolio context."
#         ),
#         examples=[
#             "What is Munisricharan's current role?",
#             "What technologies does he use for MLOps?",
#             "Tell me about the ChemAdvisor project.",
#             "Where did he study?",
#         ],
#     )
