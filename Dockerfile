FROM node:20-slim AS frontend-build

WORKDIR /app/frontend

ARG NEXT_PUBLIC_CHAT_URL=/chat
ENV NEXT_PUBLIC_CHAT_URL=${NEXT_PUBLIC_CHAT_URL}

COPY package.json package-lock.json /app/frontend/
RUN npm ci

COPY next.config.ts tsconfig.json postcss.config.mjs eslint.config.mjs /app/frontend/
COPY public /app/frontend/public
COPY src /app/frontend/src
RUN npm run build

FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORTFOLIO_STATIC_DIR=/app/frontend/out \
    HF_HOME=/app/.cache/huggingface \
    TRANSFORMERS_CACHE=/app/.cache/huggingface

WORKDIR /app/backend

RUN apt-get update && apt-get install -y --no-install-recommends curl \
    && rm -rf /var/lib/apt/lists/*

RUN pip install --no-cache-dir uv

COPY backend/requirements.txt /app/backend/requirements.txt
RUN uv pip install --system -r /app/backend/requirements.txt

COPY backend /app/backend
# COPY chat/person_context.md /app/backend/data/person_context.md
COPY --from=frontend-build /app/frontend/out /app/frontend/out

RUN useradd -m -u 1000 appuser && \
    mkdir -p /app/.cache/huggingface && \
    chown -R appuser:appuser /app

USER appuser

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD curl -f http://localhost:8000/health || exit 1

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
