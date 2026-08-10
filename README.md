# Codex of Fallen

**Codex of Fallen** is an AI-powered dark gothic knowledge app by Suhail Ali.

It is built with React, TanStack Start, Vite, Tailwind CSS and the Groq API. AI generation runs through TanStack Start server functions so the Groq API key stays server-side. The server build uses `@tanstack/nitro-v2-vite-plugin` (the stable Nitro v2 adapter) rather than the newer `nitro/vite` (Nitro v3) plugin, which is still in active beta and can crash server functions with bundling errors like `createCsrfMiddleware is not a function`.

## Local development

Requirements:
- Node.js 20+
- A Groq API key

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```bash
GROQ_API_KEY=your_groq_api_key
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Vercel deployment

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Let Vercel detect the TanStack Start/Nitro application.
4. Add the environment variable `GROQ_API_KEY` in Vercel Project Settings → Environment Variables.
5. Deploy.

The browser never receives `GROQ_API_KEY`; AI calls are made by the server.

## AI model

The default model is `openai/gpt-oss-20b` through Groq's OpenAI-compatible API.

To change it, edit:

`src/lib/codex.functions.ts`

## Important

Do not commit `.env.local` or a real API key to GitHub.
