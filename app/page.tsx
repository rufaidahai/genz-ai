'use client';
import { FormEvent, useMemo, useState } from 'react';

type Msg = { role: 'user' | 'assistant'; content: string };
type Provider = 'gemini' | 'groq';

const copy = {
  en: { greeting: 'What can I help you create today?', sub: 'One AI. Infinite Intelligence.', placeholder: 'Ask GENZ AI anything…', send: 'Send', newChat: 'New chat', creator: 'YouTube Creator', chat: 'AI Chat', model: 'AI model', language: 'Language', welcome: 'Your multilingual AI workspace', note: 'AI can make mistakes. Verify important information.', thinking: 'GENZ AI is thinking…', creatorPrompt: 'Create a YouTube video package about: ', useCreator: 'Create video package', starter1: 'Explain a complex topic simply', starter2: 'Write a professional email', starter3: 'Give me a YouTube video idea' },
  hi: { greeting: 'आज मैं आपकी क्या मदद कर सकता हूँ?', sub: 'एक AI. असीम संभावनाएँ।', placeholder: 'GENZ AI से कुछ भी पूछें…', send: 'भेजें', newChat: 'नई चैट', creator: 'YouTube क्रिएटर', chat: 'AI चैट', model: 'AI मॉडल', language: 'भाषा', welcome: 'आपका बहुभाषी AI वर्कस्पेस', note: 'AI से गलती हो सकती है। जरूरी जानकारी जाँचें।', thinking: 'GENZ AI सोच रहा है…', creatorPrompt: 'इस विषय पर YouTube वीडियो पैकेज बनाएँ: ', useCreator: 'वीडियो पैकेज बनाएँ', starter1: 'किसी कठिन विषय को सरल समझाएँ', starter2: 'एक प्रोफेशनल ईमेल लिखें', starter3: 'YouTube वीडियो का आइडिया दें' },
  ur: { greeting: 'آج میں آپ کی کیا مدد کر سکتا ہوں؟', sub: 'ایک AI۔ لامحدود امکانات۔', placeholder: 'GENZ AI سے کچھ بھی پوچھیں…', send: 'بھیجیں', newChat: 'نئی چیٹ', creator: 'YouTube Creator', chat: 'AI Chat', model: 'AI ماڈل', language: 'زبان', welcome: 'آپ کا کثیر لسانی AI ورک اسپیس', note: 'AI غلطی کر سکتا ہے۔ اہم معلومات کی تصدیق کریں۔', thinking: 'GENZ AI سوچ رہا ہے…', creatorPrompt: 'اس موضوع پر YouTube ویڈیو پیکیج بنائیں: ', useCreator: 'ویڈیو پیکیج بنائیں', starter1: 'ایک مشکل موضوع آسانی سے سمجھائیں', starter2: 'پروفیشنل ای میل لکھیں', starter3: 'YouTube ویڈیو کا آئیڈیا دیں' }
};

export default function Home() {
  const [provider, setProvider] = useState<Provider>('gemini');
  const [model, setModel] = useState('');
  const [language, setLanguage] = useState('en');
  const [mode, setMode] = useState<'chat' | 'creator'>('chat');
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const t = useMemo(() => copy[language as keyof typeof copy] || copy.en, [language]);

  function reset() { setMessages([]); setInput(''); setError(''); setMode('chat'); }
  async function submit(e?: FormEvent, preset?: string) {
    e?.preventDefault();
    const text = (preset ?? input).trim();
    if (!text || busy) return;
    setError('');
    const userMsg: Msg = { role: 'user', content: text };
    const next = [...messages, userMsg];
    setMessages(next); setInput(''); setBusy(true);
    try {
      const system = mode === 'creator'
        ? 'You are GENZ AI Creator, a professional multilingual YouTube production assistant. Produce: (1) strong hook, (2) audience problem, (3) accurate and useful script, (4) scene-by-scene visual prompts, (5) voiceover direction, (6) title, description, thumbnail prompt and hashtags. Match the language of the user. For medical or factual topics, avoid unsupported claims and recommend checking reliable sources.'
        : 'You are GENZ AI, a helpful, accurate, multilingual assistant. Reply in the language used by the user unless they request another language. Be clear, useful and honest about uncertainty. Do not invent sources or claim to have performed actions you have not performed.';
      const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ provider, model, messages: next, system }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed. Check your API key and provider limits.');
      setMessages([...next, { role: 'assistant', content: data.reply }]);
    } catch (err) { setMessages(next); setError(err instanceof Error ? err.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">G</div><div><b>GENZ AI</b><small>INFINITE INTELLIGENCE</small></div></div>
      <button className="new-chat" onClick={reset}>＋ {t.newChat}</button>
      <div className="side-label">WORKSPACE</div>
      <button className={`nav-item ${mode === 'chat' ? 'active' : ''}`} onClick={() => setMode('chat')}>✧ <span>{t.chat}</span></button>
      <button className={`nav-item ${mode === 'creator' ? 'active' : ''}`} onClick={() => setMode('creator')}>▶ <span>{t.creator}</span><i>NEW</i></button>
      <div className="side-bottom"><div className="status-dot"/> V1 PREVIEW <small>Multi-provider ready</small></div>
    </aside>
    <section className="main-panel">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark">G</span> GENZ AI</div><span className="online"><i/> SYSTEM READY</span><button className="icon-button" onClick={reset} aria-label="New chat">＋</button></header>
      <div className="controls">
        <label>Provider<select value={provider} onChange={e => {setProvider(e.target.value as Provider); setModel('');}}><option value="gemini">Google Gemini</option><option value="groq">Groq – Open models</option></select></label>
        <label>{t.model}<select value={model} onChange={e => setModel(e.target.value)}>{provider === 'gemini' ? <><option value="">Default Gemini Flash</option><option value="gemini-3.8-flash">Gemini 3.8 Flash</option></> : <><option value="">Default GPT OSS 120B</option><option value="openai/gpt-oss-120b">GPT OSS 120B</option><option value="openai/gpt-oss-20b">GPT OSS 20B</option><option value="qwen/qwen3.8-27b">Qwen 3.8 27B (Preview)</option></>}</select></label>
        <label>{t.language}<select value={language} onChange={e => setLanguage(e.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option><option value="ur">اردو</option><option value="ar">العربية</option><option value="bn">বাংলা</option><option value="es">Español</option><option value="fr">Français</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="zh">中文</option><option value="ja">日本語</option><option value="id">Bahasa Indonesia</option><option value="tr">Türkçe</option><option value="ru">Русский</option><option value="auto">Auto / Other languages</option></select></label>
        <span className="model-hint">{provider === 'gemini' ? 'Gemini API' : 'Groq API'} · Server-side key</span>
      </div>
      <div className="chat-area">
        {messages.length === 0 ? <div className="welcome"><div className="orb"><span>G</span></div><div className="eyebrow">{t.welcome}</div><h1>{mode === 'creator' ? 'Create something amazing.' : t.greeting}</h1><p>{t.sub}</p>
          <div className="suggestions"><button onClick={() => submit(undefined, t.starter1)}>✧ {t.starter1}</button><button onClick={() => submit(undefined, t.starter2)}>✎ {t.starter2}</button><button onClick={() => submit(undefined, t.starter3)}>▶ {t.starter3}</button></div></div>
        : <div className="messages">{messages.map((m, i) => <div className={`message ${m.role}`} key={i}><div className="avatar">{m.role === 'user' ? 'U' : 'G'}</div><div className="bubble"><div className="role-name">{m.role === 'user' ? 'YOU' : 'GENZ AI'}</div><div className="message-text">{m.content}</div></div></div>)}{busy && <div className="message assistant"><div className="avatar">G</div><div className="bubble"><div className="role-name">GENZ AI</div><div className="typing">{t.thinking}</div></div></div>}</div>}
      </div>
      {error && <div className="error-box">{error}</div>}
      <div className="composer-wrap"><form className="composer" onSubmit={e => submit(e)}><textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => {if(e.key === 'Enter' && !e.shiftKey){e.preventDefault(); submit();}}} placeholder={mode === 'creator' ? t.creatorPrompt + '…' : t.placeholder} rows={2}/><button disabled={busy || !input.trim()} className="send" type="submit">{busy ? '…' : '↑'}</button></form><div className="composer-foot"><span>{t.note}</span><span>GENZ AI V1</span></div></div>
    </section>
  </main>;
}
