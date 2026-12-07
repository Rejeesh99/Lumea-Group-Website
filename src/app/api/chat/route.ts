import { NextRequest, NextResponse } from 'next/server';
import { gunzipSync } from 'node:zlib';
import { LUMEA_FAQ_GZIP_BASE64 } from '@/data/lumea-faq-data';

export const runtime = 'nodejs';

type FAQ = { id: number; question: string; answer: string; navigation?: { label: string; url: string }[] };
type Language = 'en' | 'ml' | 'hi' | 'kn' | 'ta' | 'te';

const faqs: FAQ[] = JSON.parse(gunzipSync(Buffer.from(LUMEA_FAQ_GZIP_BASE64, 'base64')).toString('utf8'));

const stopWords = new Set(['what','is','the','a','an','and','or','to','of','for','in','on','does','do','how','can','i','we','you','your','me','about','tell','please','with','are','be','at','from','it','this','that']);
function terms(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((word) => word.length > 1 && !stopWords.has(word));
}
function score(question: string, faq: FAQ) {
  const query = new Set(terms(question));
  const q = new Set(terms(faq.question + ' ' + faq.answer.slice(0, 260)));
  if (!query.size) return 0;
  let overlap = 0;
  for (const term of query) if (q.has(term)) overlap++;
  return overlap / Math.sqrt(query.size * Math.max(q.size, 1));
}
function safeNavigation(items: FAQ['navigation']) {
  return (items || []).filter((item) => {
    try { const url = new URL(item.url); return url.protocol === 'https:' && (url.hostname === 'www.lumeagroup.in' || url.hostname === 'lumeagroup.in' || url.hostname === 'www.google.com' || url.hostname === 'wa.me'); }
    catch { return false; }
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 1200) : '';
    const language: Language = ['en','ml','hi','kn','ta','te'].includes(body.language) ? body.language : 'en';
    const assistant = typeof body.assistant === 'string' ? body.assistant : 'lumi';
    if (question.length < 2) return NextResponse.json({ error: 'Please enter a question.' }, { status: 400 });

    const ranked = faqs.map((faq) => ({ faq, score: score(question, faq) })).sort((a,b) => b.score - a.score);
    const best = ranked[0];
    const fallback = faqs.find((faq) => faq.id === 130) || faqs.find((faq) => /contact/i.test(faq.question));
    const hasMatch = !!best && best.score >= 0.12;
    const source = hasMatch ? best.faq : fallback;
    const navigation = safeNavigation(source?.navigation);
    if (!hasMatch) {
      return NextResponse.json({
        answer: language === 'en'
          ? (source?.answer || 'I do not have a verified answer for that yet. Please contact the LUMEA team.')
          : 'I do not have a verified answer for that yet. Please contact the LUMEA team.',
        navigation: navigation.length ? navigation : [{ label: 'Contact LUMEA', url: 'https://www.lumeagroup.in/contact' }],
        source: 'fallback',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!apiKey) return NextResponse.json({ answer: source.answer, navigation, source: 'knowledge-base' });

    const languageNames: Record<Language,string> = { en:'English', ml:'Malayalam', hi:'Hindi', kn:'Kannada', ta:'Tamil', te:'Telugu' };
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const prompt = [
      'You are LUMI, the official virtual information assistant for LUMEA Group.',
      'Answer only using the approved FAQ context below. Do not invent facts, prices, schedules, eligibility, vacancies, guarantees, or services.',
      'If the context does not answer the question, say you do not have a verified answer and direct the visitor to LUMEA contact.',
      'Be concise, warm, professional, and easy to understand. Preserve factual meaning and brand names.',
      'Reply in ' + languageNames[language] + '.',
      'If the user asks for unsafe, hateful, sexual, abusive, or otherwise inappropriate content, politely decline and redirect to LUMEA-related help.',
      'Selected assistant: ' + assistant + '.',
      'Approved FAQ question: ' + source.question,
      'Approved FAQ answer: ' + source.answer,
      'Visitor question: ' + question,
    ].join('\n\n');
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(apiKey), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 220 } }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return NextResponse.json({ answer: source.answer, navigation, source: 'knowledge-base' });
    const result = await response.json();
    const generated = result?.candidates?.[0]?.content?.parts?.map((part: {text?: string}) => part.text || '').join('').trim();
    return NextResponse.json({ answer: generated || source.answer, navigation, source: generated ? 'gemini' : 'knowledge-base' });
  } catch {
    return NextResponse.json({ error: 'The chatbot could not process that message. Please try again.' }, { status: 500 });
  }
}
