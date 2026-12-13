import { NextRequest, NextResponse } from 'next/server';
export const runtime = 'nodejs';

const allowedProviders = new Set(['gemini', 'groq']);
type Message = { role: 'user' | 'assistant'; content: string };

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const provider = String(body.provider || 'gemini');
    const messages = body.messages as Message[];
    const system = String(body.system || 'You are GENZ AI, a helpful multilingual assistant.');
    const model = String(body.model || '');
    if (!allowedProviders.has(provider)) return NextResponse.json({ error: 'Unsupported AI provider.' }, { status: 400 });
    if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) return NextResponse.json({ error: 'Please send between 1 and 12 recent messages.' }, { status: 400 });
    if (messages.some(m => !m || !['user', 'assistant'].includes(m.role) || typeof m.content !== 'string' || m.content.length > 8000)) return NextResponse.json({ error: 'Invalid message format or message too long.' }, { status: 400 });
    const lastUser = [...messages].reverse().find(m => m.role === 'user');
    if (!lastUser) return NextResponse.json({ error: 'A user message is required.' }, { status: 400 });

    if (provider === 'gemini') {
      const key = process.env.GEMINI_API_KEY;
      if (!key) return NextResponse.json({ error: 'Gemini API key is not configured. Add GEMINI_API_KEY in Vercel Environment Variables.' }, { status: 503 });
      const selectedModel = model || process.env.GEMINI_MODEL || 'gemini-3.8-flash';
      const contents = messages.map(m => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(selectedModel)}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { temperature: 0.7, maxOutputTokens: 1800 } }),
        signal: AbortSignal.timeout(55000)
      });
      const data = await response.json();
      if (!response.ok) return NextResponse.json({ error: data?.error?.message || `Gemini API error (${response.status}).` }, { status: response.status });
      const reply = data?.candidates?.[0]?.content?.parts?.map((p: {text?: string}) => p.text || '').join('').trim();
      if (!reply) return NextResponse.json({ error: 'Gemini returned an empty response. Try again.' }, { status: 502 });
      return NextResponse.json({ reply, provider: 'gemini', model: selectedModel });
    }

    const key = process.env.GROQ_API_KEY;
    if (!key) return NextResponse.json({ error: 'Groq API key is not configured. Add GROQ_API_KEY in Vercel Environment Variables.' }, { status: 503 });
    const selectedModel = model || process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: selectedModel, messages: [{ role: 'system', content: system }, ...messages], temperature: 0.7, max_tokens: 1800 }),
      signal: AbortSignal.timeout(55000)
    });
    const data = await response.json();
    if (!response.ok) return NextResponse.json({ error: data?.error?.message || `Groq API error (${response.status}).` }, { status: response.status });
    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) return NextResponse.json({ error: 'Groq returned an empty response. Try again.' }, { status: 502 });
    return NextResponse.json({ reply, provider: 'groq', model: selectedModel });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error.';
    return NextResponse.json({ error: message.includes('timeout') ? 'The AI provider took too long. Please try again.' : 'Could not contact the AI provider. Check configuration and try again.' }, { status: 500 });
  }
}
