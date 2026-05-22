# """
# Local Gradio chat about Gadam Munisricharan using Hugging Face transformers.
# Run: python chat/gradio_chat.py
# """

# from __future__ import annotations

# import os
# from pathlib import Path

# import gradio as gr
# from transformers import pipeline

# CHAT_DIR = Path(__file__).resolve().parent
# CONTEXT_PATH = CHAT_DIR / "person_context.md"
# MODEL_ID = os.environ.get("HF_MODEL", "distilgpt2")
# CHAT_PORT = int(os.environ.get("CHAT_PORT", "7860"))

# PERSON_CONTEXT = CONTEXT_PATH.read_text(encoding="utf-8")

# print(f"Loading model: {MODEL_ID} (first run downloads weights)...")
# pipe = pipeline("text-generation", model=MODEL_ID)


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
#     result = pipe(prompt, max_new_tokens=64, do_sample= False, temperature=0.7)
#     generated = result[0]["generated_text"]
#     return extract_answer(generated, prompt)


# demo = gr.ChatInterface(
#     fn=respond,
#     title="Ask about Gadam Munisricharan",
#     description=(
#         "Chat powered locally by Hugging Face `distilgpt2`. "
#         "Answers are grounded in resume/portfolio context."
#     ),
#     examples=[
#         "What is Munisricharan's current role?",
#         "What technologies does he use for MLOps?",
#         "Tell me about the ChemAdvisor project.",
#         "Where did he study?",
#     ],
# )

# if __name__ == "__main__":
#     demo.launch(
#         server_name="127.0.0.1",
#         server_port=CHAT_PORT,
#         share=False,
#     )