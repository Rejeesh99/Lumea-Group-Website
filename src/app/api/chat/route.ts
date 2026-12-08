import { NextRequest, NextResponse } from 'next/server';
import { LUMEA_FAQS } from '@/data/lumea-faq-data';

export const runtime = 'nodejs';

type FAQ = { id: number; question: string; answer: string; navigation?: { label: string; url: string }[] };
type Language = 'en' | 'ml' | 'hi' | 'kn' | 'ta' | 'te';

const faqs: FAQ[] = LUMEA_FAQS;

const stopWords = new Set(['what','is','the','a','an','and','or','to','of','for','in','on','does','do','how','can','i','we','you','your','me','about','tell','please','with','are','be','at','from','it','this','that']);
function terms(value: string) {
  return value.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((word) => word.length > 1 && !stopWords.has(word));
}
function score(question: string, faq: FAQ) {
  const queryTerms = terms(question);
  const faqTerms = new Set(terms(faq.question + ' ' + faq.answer));
  if (!queryTerms.length) return 0;
  const query = new Set(queryTerms);
  let overlap = 0;
  for (const term of query) if (faqTerms.has(term)) overlap++;
  const coverage = overlap / query.size;
  const phrase = question.toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu, ' ').trim();
  const faqQuestion = faq.question.toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu, ' ').trim();
  const phraseBonus = phrase && faqQuestion.includes(phrase) ? 1 : 0;
  return coverage + phraseBonus;
}
function resolveDirectFAQ(question: string): FAQ | undefined {
  const q = question.toLowerCase().replace(/[^\\p{L}\\p{N}]+/gu, ' ').trim();
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|hai)$/.test(q)) return undefined;
  if (/\\b(lumeanursing|lumea nursing|nursing brand)\\b/.test(q) && /\\b(what|whats|explain|about|tell|describe)\\b/.test(q)) return faqs.find(f => f.id === 48);
  if (/\\b(lumeacyber|lumea cyber)\\b/.test(q) && /\\b(what|whats|explain|about|tell|describe)\\b/.test(q)) return faqs.find(f => f.id === 16);
  if (/\\b(lumeaskill|lumea skill)\\b/.test(q) && /\\b(what|whats|explain|about|tell|describe)\\b/.test(q)) return faqs.find(f => f.id === 72);
  if (/\\b(lumeago|lumea go)\\b/.test(q) && /\\b(what|whats|explain|about|tell|describe)\\b/.test(q)) return faqs.find(f => f.id === 94);
  if (/\\b(contact|contact details|phone|email|reach|call|whatsapp)\\b/.test(q) && !/\\b(lumeanursing|lumeacyber|lumeaskill|lumeago)\\b/.test(q)) return faqs.find(f => f.id === 12);
  if (/\\b(where|location|located|address)\\b/.test(q)) return faqs.find(f => f.id === 11);
  if (/\\b(lumea group|about lumea|what is lumea)\\b/.test(q)) return faqs.find(f => f.id === 1);
  if (/\\b(certificate|certificates|certification|certified|accreditation)\\b/.test(q) && /\\b(nursing|lumeanursing)\\b/.test(q)) return faqs.find(f => f.id === 62);
  if (/\\b(certificate|certificates|certification|certified)\\b/.test(q) && /\\b(cyber|cybersecurity|lumeacyber)\\b/.test(q)) return faqs.find(f => f.id === 47);
  return undefined;
}
function safeNavigation(items: FAQ['navigation']) {
  return (items || []).map((item) => ({ ...item, url: item.url.startsWith('/') ? 'https://www.lumeagroup.in' + item.url : item.url })).filter((item) => {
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

    const contactLink = [{ label: 'Contact LUMEA', url: 'https://www.lumeagroup.in/contact' }];
    const inappropriate = /\b(fuck|shit|bitch|asshole|porn|sex|nude|xxx|idiot|stupid|kill yourself)\b/i.test(question);
    if (inappropriate) {
      const refusals: Record<Language,string> = {
        en: "I'm here to help with LUMEA Group and its services. I can't assist with inappropriate or abusive requests. Please ask me a LUMEA-related question.",
        ml: 'LUMEA Group-നെക്കുറിച്ചും അതിന്റെ സേവനങ്ങളെക്കുറിച്ചും സഹായിക്കാനാണ് ഞാൻ ഇവിടെ ഉള്ളത്. അനുചിതമായതോ അധിക്ഷേപകരമായതോ ആയ അഭ്യർത്ഥനകളിൽ സഹായിക്കാനാവില്ല. ദയവായി LUMEA-യുമായി ബന്ധപ്പെട്ട ചോദ്യം ചോദിക്കുക.',
        hi: 'मैं LUMEA Group और उसकी सेवाओं के बारे में मदद कर सकता हूँ। अनुचित या अपमानजनक अनुरोधों में सहायता नहीं कर सकता। कृपया LUMEA से संबंधित प्रश्न पूछें।',
        kn: 'ನಾನು LUMEA Group ಮತ್ತು ಅದರ ಸೇವೆಗಳ ಕುರಿತು ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ. ಅನುಚಿತ ಅಥವಾ ಅವಹೇಳನಕಾರಿ ವಿನಂತಿಗಳಿಗೆ ಸಹಾಯ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು LUMEA ಕುರಿತು ಪ್ರಶ್ನೆ ಕೇಳಿ.',
        ta: 'LUMEA Group மற்றும் அதன் சேவைகள் குறித்து உதவ நான் இருக்கிறேன். பொருத்தமற்ற அல்லது அவமதிப்பான கோரிக்கைகளுக்கு உதவ முடியாது. LUMEA தொடர்பான கேள்வியைக் கேளுங்கள்.',
        te: 'LUMEA Group మరియు దాని సేవల గురించి సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను. అనుచితమైన లేదా దూషణాత్మక అభ్యర్థనలకు సహాయం చేయలేను. దయచేసి LUMEA సంబంధిత ప్రశ్న అడగండి.',
      };
      return NextResponse.json({ answer: refusals[language], navigation: contactLink, source: 'safety' });
    }

    const greeting = /^(hi|hello|hey|good morning|good afternoon|good evening|hai)[!. ]*$/i.test(question);
    if (greeting) {
      const greetings: Record<Language,string> = {
        en: 'Hello! I am LUMI, the LUMEA Group assistant. How can I help you today?',
        ml: 'നമസ്കാരം! ഞാൻ LUMEA Group അസിസ്റ്റന്റായ LUMI ആണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?',
        hi: 'नमस्ते! मैं LUMEA Group का सहायक LUMI हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?',
        kn: 'ನಮಸ್ಕಾರ! ನಾನು LUMEA Group ಸಹಾಯಕ LUMI. ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
        ta: 'வணக்கம்! நான் LUMEA Group உதவியாளர் LUMI. இன்று உங்களுக்கு எப்படி உதவலாம்?',
        te: 'నమస్కారం! నేను LUMEA Group సహాయకుడు LUMI. ఈరోజు మీకు ఎలా సహాయపడగలను?',
      };
      return NextResponse.json({ answer: greetings[language], navigation: [{ label: 'Explore all brands', url: 'https://www.lumeagroup.in/brands' }], source: 'greeting' });
    }
    const direct = resolveDirectFAQ(question);
    const ranked = faqs.map((faq) => ({ faq, score: score(question, faq) })).sort((a,b) => b.score - a.score);
    const best = direct || ranked[0]?.faq;
    const bestScore = direct ? 1 : (ranked[0]?.score || 0);
    const fallback = faqs.find((faq) => faq.id === 130) || faqs.find((faq) => /contact/i.test(faq.question));
    const hasMatch = !!best && (direct !== undefined || bestScore >= 0.35);
    const source = hasMatch ? best : fallback;
    if (!source) {
      const unknown: Record<Language,string> = {
        en: "I don't have a verified answer for that yet. Please contact the LUMEA team and they can help you.",
        ml: 'ഇതിന് സ്ഥിരീകരിച്ച മറുപടി ഇപ്പോൾ ലഭ്യമല്ല. കൂടുതൽ സഹായത്തിനായി LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
        hi: 'इस प्रश्न का सत्यापित उत्तर अभी मेरे पास नहीं है। कृपया LUMEA टीम से संपर्क करें।',
        kn: 'ಈ ಪ್ರಶ್ನೆಗೆ ಪರಿಶೀಲಿಸಿದ ಉತ್ತರ ನನ್ನ ಬಳಿ ಈಗಿಲ್ಲ. ದಯವಿಟ್ಟು LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        ta: 'இந்தக் கேள்விக்கான சரிபார்க்கப்பட்ட பதில் தற்போது என்னிடம் இல்லை. LUMEA குழுவைத் தொடர்புகொள்ளுங்கள்.',
        te: 'ఈ ప్రశ్నకు ధృవీకరించిన సమాధానం ప్రస్తుతం నా వద్ద లేదు. దయచేసి LUMEA బృందాన్ని సంప్రదించండి.',
      };
      return NextResponse.json({ answer: unknown[language], navigation: contactLink, source: 'fallback' });
    }
    const navigation = safeNavigation(source.navigation);
    if (source?.id === 11) navigation.push({ label: 'Google Maps location', url: 'https://www.google.com/maps/search/?api=1&query=SRB+Elevates+Private+Limited%2C+Kochi%2C+Kerala%2C+India' });
    if (!hasMatch) {
      const unknown: Record<Language,string> = {
        en: "I don't have a verified answer for that yet. Please contact the LUMEA team and they can help you.",
        ml: 'ഇതിന് സ്ഥിരീകരിച്ച മറുപടി ഇപ്പോൾ ലഭ്യമല്ല. കൂടുതൽ സഹായത്തിനായി LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
        hi: 'इस प्रश्न का सत्यापित उत्तर अभी मेरे पास नहीं है। कृपया LUMEA टीम से संपर्क करें।',
        kn: 'ಈ ಪ್ರಶ್ನೆಗೆ ಪರಿಶೀಲಿಸಿದ ಉತ್ತರ ನನ್ನ ಬಳಿ ಈಗಿಲ್ಲ. ದಯವಿಟ್ಟು LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        ta: 'இந்தக் கேள்விக்கான சரிபார்க்கப்பட்ட பதில் தற்போது என்னிடம் இல்லை. LUMEA குழுவைத் தொடர்புகொள்ளுங்கள்.',
        te: 'ఈ ప్రశ్నకు ధృవీకరించిన సమాధానం ప్రస్తుతం నా వద్ద లేదు. దయచేసి LUMEA బృందాన్ని సంప్రదించండి.',
      };
      return NextResponse.json({ answer: unknown[language], navigation: contactLink, source: 'fallback' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!apiKey) return NextResponse.json({ answer: source.answer, navigation, source: 'knowledge-base' });

    const languageNames: Record<Language,string> = { en:'English', ml:'Malayalam', hi:'Hindi', kn:'Kannada', ta:'Tamil', te:'Telugu' };
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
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
