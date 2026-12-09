# GENZ AI V1 – Android से Deploy करने की सरल Guide

## 1) ZIP Extract
- Android के Files/Downloads में `GENZ-AI-V1.zip` खोलें और Extract करें.
- `genz-ai-v1` folder खोलें. उसके अंदर `app`, `public`, `package.json`, `next.config.ts` जैसी चीजें दिखनी चाहिए.

## 2) GitHub Repository
- Chrome में https://github.com/new खोलें.
- Repository name: `genz-ai`
- Private चुनना बेहतर है (आपका source code public न हो).
- Create repository दबाएँ.
- Add file → Upload files खोलें.
- Extracted `genz-ai-v1` folder के अंदर की सभी files/folders चुनें. Root पर `app`, `public`, `package.json` दिखने चाहिए.
- Commit changes दबाएँ.

## 3) API Keys बनाएँ
Gemini: https://aistudio.google.com/apikey
Groq: https://console.groq.com/keys
- API key को सिर्फ copy करें; ChatGPT या GitHub में paste न करें.
- शुरुआत में एक provider key काफी है. दोनों जोड़ने पर Chat UI में provider switch काम करेगा.

## 4) Vercel Deployment
- https://vercel.com/signup पर GitHub से sign up करें.
- Add New → Project → `genz-ai` Import करें.
- Environment Variables में `GEMINI_API_KEY` और/या `GROQ_API_KEY` जोड़ें.
- Optional: `GEMINI_MODEL=gemini-3.8-flash`, `GROQ_MODEL=openai/gpt-oss-120b`.
- Deploy दबाएँ.
- Deploy पूरा होने पर Vercel URL खोलकर चैट टेस्ट करें.

## 5) Android App जैसा इस्तेमाल
- Live website Chrome में खोलें.
- Chrome menu (⋮) → Add to Home screen / Install app.

सुरक्षा: API key कभी भी GitHub files, screenshots, chat messages या public code में न डालें. Vercel Environment Variables में ही रखें.
