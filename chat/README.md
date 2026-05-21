# Portfolio AI Chat (Gradio + Hugging Face)

Local chat add-on that answers questions about Gadam Munisricharan using `distilgpt2` (open model, no Hugging Face login required).

## Setup

1. Install dependencies:

   ```bash
   cd chat
   pip install -r requirements.txt
   ```

2. Start the chat server:

   ```bash
   python gradio_chat.py
   ```

   Open http://127.0.0.1:7860

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `CHAT_PORT` | `7860` | Gradio server port |
| `HF_MODEL` | `distilgpt2` | Hugging Face model id |

## Run alongside the portfolio

- Terminal 1: `npm run dev` (Next.js on port 3000)
- Terminal 2: `python chat/gradio_chat.py` (Gradio on port 7860)

Use the **AI Chat** button on the portfolio to open the Gradio app.
