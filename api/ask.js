import { PROFILE } from './profile.js';

// --- Minimal best-effort rate limit (per warm instance) ---
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map(); // ip -> number[] (timestamps)

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 500) hits.clear(); // guard against unbounded growth
  return recent.length > MAX_PER_WINDOW;
}

const MODEL = process.env.GEMINI_MODEL || 'gemini-1.5-flash';
const MAX_QUESTION_LEN = 500;

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Chat is not configured.' });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';
  if (rateLimited(ip)) {
    return res.status(429).json({ error: 'Too many messages. Please slow down.' });
  }

  // Body may arrive parsed (Vercel) or as a raw string.
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body || '{}');
    } catch {
      return res.status(400).json({ error: 'Invalid JSON.' });
    }
  }

  const question = (body?.question || '').toString().trim();
  if (!question) return res.status(400).json({ error: 'Question cannot be empty.' });
  if (question.length > MAX_QUESTION_LEN) {
    return res.status(400).json({ error: 'Question is too long.' });
  }

  const prompt = `You are a professional AI assistant for Sitharth Varsan's portfolio.
Be concise and direct. Keep answers under 4 sentences. No conversational fillers.
If the answer isn't in the profile below, say "I don't have that information."

PROFILE:
${PROFILE}

QUESTION: ${question}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25_000);

    const gemini = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 200 },
      }),
    }).finally(() => clearTimeout(timeout));

    if (!gemini.ok) {
      const detail = await gemini.text();
      console.error('Gemini error', gemini.status, detail);
      return res.status(502).json({ error: 'The assistant is unavailable right now.' });
    }

    const data = await gemini.json();
    const answer =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ||
      "Sorry, I couldn't generate a response.";

    return res.status(200).json({ answer });
  } catch (err) {
    const aborted = err?.name === 'AbortError';
    console.error('ask handler error', err);
    return res
      .status(aborted ? 504 : 500)
      .json({ error: aborted ? 'The assistant took too long. Try again.' : 'Something went wrong.' });
  }
}
