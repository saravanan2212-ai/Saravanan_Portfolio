# Saravanan_Portfolio
Personal Portfolio Website | Full Stack Developer | React, TypeScript, JavaScript &amp; Modern Web Technologies

## AI Assistant Setup

The "Ask Here" AI assistant connects to an LLM provider through the server-side `/api/chat` endpoint (`lib/ai-assistant.mjs`) so API keys are never exposed in browser JavaScript.

1. Copy `.env.example` to `.env`:
   - Set `GEMINI_API_KEY` (recommended, from Google AI Studio), or `GROQ_API_KEY` / `OPENAI_API_KEY` / `OPENROUTER_API_KEY`.
2. Install dependencies (already done if `node_modules` exists):
   ```bash
   npm install
   ```
3. Start the portfolio server locally:
   ```bash
   npm start
   ```
   Open `http://127.0.0.1:3000/` (or keep VS Code Live Server on `:5500` alongside `npm start`, as local CORS is enabled for `127.0.0.1` and `localhost`).

## Deployment (Vercel)

Deploy the repository to Vercel and add `GEMINI_API_KEY` (or another supported key) in **Project Settings → Environment Variables**. `api/chat.js` and `api/health.js` handle serverless streaming automatically.
