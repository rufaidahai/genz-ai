# GENZ AI V1

A mobile-first, dark blue/purple multilingual AI chat starter built with Next.js. It supports two server-side API providers: Google Gemini and Groq. It also includes a YouTube Creator mode.

## Features
- Responsive mobile and desktop UI
- Provider switch: Gemini / Groq
- Multilingual conversations (the selected UI language is English, Hindi, Urdu, or Auto/Other; the assistant also follows the user's language)
- YouTube Creator mode with a structured production prompt
- API keys remain on the server; never expose them in browser code
- PWA manifest for Android Add to Home Screen

## Deploy from Android using GitHub web upload
1. Download and extract the ZIP on your Android phone.
2. Open the extracted `genz-ai-v1` folder.
3. In GitHub, create a repository named `genz-ai`.
4. Use Add file → Upload files. Upload the *contents* of this folder, not the outer folder itself. Keep `app/`, `public/`, and root config files at repository root.
5. Commit the upload.
6. Import the repository in Vercel. Framework should be detected as Next.js.
7. In Vercel → Project → Settings → Environment Variables, add keys described below. Redeploy after adding variables.

## Environment variables
At least one provider key is required.

- `GEMINI_API_KEY`: create at https://aistudio.google.com/apikey
- `GEMINI_MODEL`: default `gemini-3.8-flash` (if unavailable in your AI Studio account, use a model shown in its Models page)
- `GROQ_API_KEY`: create at https://console.groq.com/keys
- `GROQ_MODEL`: default `openai/gpt-oss-120b` (check the current model list in your Groq Console)

Do not upload `.env.local` or real API keys to GitHub. `.gitignore` excludes `.env*` files.

## Local development (optional)
Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Important limitations of V1
- No account system, saved chat history, database, billing, or per-user usage quotas yet.
- Chat history exists only in the current browser session and is sent with each request (last 12 messages).
- This is a starter, not a claim that GENZ AI is more capable than ChatGPT or Gemini.
- Free API tiers have changing limits and data terms. Do not submit sensitive or confidential information to free-tier providers.
- Vercel Hobby is restricted to personal/non-commercial use. Review hosting terms before commercial launch.
- Add abuse protection, authentication, server-side rate limiting, logging, and privacy disclosures before opening it publicly.
