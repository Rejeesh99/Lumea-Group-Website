import { NextRequest, NextResponse } from 'next/server';
import { LUMEA_FAQS } from '@/data/lumea-faq-data';

export const runtime = 'nodejs';

type FAQ = { id: number; question: string; answer: string; navigation?: { label: string; url: string }[] };
type Language = 'en' | 'ml' | 'hi' | 'kn' | 'ta' | 'te';

const faqs: FAQ[] = LUMEA_FAQS;

const stopWords = new Set(['what','is','the','a','an','and','or','to','of','for','in','on','does','do','how','can','i','we','you','your','me','about','tell','please','with','are','be','at','from','it','this','that']);
function normalize(value: string) {
  return value.toLowerCase().replace(/\bend[\s-]+point\b/g, 'endpoint').replace(/[^a-z0-9]+/g, ' ').trim();
}
function terms(value: string) {
  return normalize(value).split(/\s+/).filter((word) => word.length > 1 && !stopWords.has(word));
}
function score(question: string, faq: FAQ) {
  const query = new Set(terms(question));
  const faqTerms = new Set(terms(faq.question));
  if (!query.size) return 0;
  let overlap = 0;
  for (const term of query) if (faqTerms.has(term)) overlap++;
  return overlap / query.size;
}
function resolveDirectFAQ(question: string): FAQ | undefined {
  const q = normalize(question);
  const has = (...phrases: string[]) => phrases.some((phrase) => q.includes(phrase));
  // Route common LUMEA identity/overview questions directly to the approved Group FAQ.
  if (/^(hat|what) is lumea( group)?$/.test(q) || /^(lumea group details|lumea details|about lumea|about lumea group|tell me about lumea|tell me about lumea group|explain lumea|explain lumea group)$/.test(q)) return faqs.find(f => f.id === 1);
  if (has('endpoint', 'end point', 'endpoint protection', 'end point protection', 'device security', 'device protection')) return faqs.find(f => f.id === 36);
  if (has('cybersecurity') && !has('lumeacyber','lumea cyber')) return faqs.find(f => f.id === 18);
  if (has('lumeacyber','lumea cyber')) {
    if (has('certificate','certificates','certification')) return faqs.find(f => f.id === 47);
    if (has('what does','details','services','offer','do')) return faqs.find(f => f.id === 17);
    return faqs.find(f => f.id === 16);
  }
  if (has('lumeanursing','lumea nursing')) {
    if (has('certificate','certificates','certification','accreditation')) return faqs.find(f => f.id === 62);
    if (has('what does','details','focus','offer','do')) return faqs.find(f => f.id === 49);
    return faqs.find(f => f.id === 48);
  }
  if (has('lumeaskill','lumea skill')) {
    if (has('what does','details','services','offer','do')) return faqs.find(f => f.id === 69);
    return faqs.find(f => f.id === 68);
  }
  if (has('lumeago','lumea go')) {
    if (has('country','countries','where','destination')) return faqs.find(f => f.id === 95);
    if (has('what does','details','services','offer','do','study abroad','studyabroad')) return faqs.find(f => f.id === 93);
    return faqs.find(f => f.id === 92);
  }
  if (has('study abroad','studyabroad','international education')) return faqs.find(f => f.id === 93);
  if (has('career','careers','job','jobs','vacancy','vacancies','employment','hiring','opening','openings')) {
    if (has('apply','application','vacancy','vacancies','job')) return faqs.find(f => f.id === 120);
    return faqs.find(f => f.id === 14);
  }
  if (has('certificate','certificates','certification','certified')) {
    return undefined;
  }
  if (has('contact','contact details','phone','email','reach','call','whatsapp')) return faqs.find(f => f.id === 125);
  if (has('where is','location','located','address')) return faqs.find(f => f.id === 11);
  if (/\b(what|which|tell me|list|explain)\b/.test(q) && /\b(services?|offerings?|provided|provide)\b/.test(q)) return faqs.find(f => f.id === 113);
  if (/\b(what does lumea group do|what does lumea do|what services do you provide|what services are provided|services provided)\b/.test(q)) return faqs.find(f => f.id === 113);
  if (has('what is cybersecurity')) return faqs.find(f => f.id === 18);
  if (has('lumea group','about lumea','what is lumea')) return faqs.find(f => f.id === 1);
  return undefined;
}
const brandConfig = {
  cyber: { name: 'LUMEACYBER', url: '/brands/lumeacyber', aliases: ['lumeacyber','lumea cyber','cybersecurity','cyber security'] },
  nurse: { name: 'LUMEANURSING', url: '/brands/lumeanursing', aliases: ['lumeanursing','lumea nursing','nursing','nurse'] },
  skill: { name: 'LUMEASKILL', url: '/brands/lumeaskill', aliases: ['lumeaskill','lumea skill','language learning','professional skills'] },
  go: { name: 'LUMEAGO', url: '/brands/lumeago', aliases: ['lumeago','lumea go','study abroad','studying abroad','international education'] },
} as const;
type BrandAssistant = keyof typeof brandConfig;
const brandFaqRanges: Record<BrandAssistant, (id: number) => boolean> = {
  cyber: (id) => id >= 16 && id <= 47,
  nurse: (id) => id >= 48 && id <= 67,
  skill: (id) => id >= 68 && id <= 91,
  go: (id) => id >= 92 && id <= 117,
};
function detectRequestedBrand(question: string): BrandAssistant | null {
  const q = normalize(question);
  const matches = (Object.keys(brandConfig) as BrandAssistant[]).filter((key) =>
    brandConfig[key].aliases.some((alias) => q.includes(normalize(alias)))
  );
  return matches.length === 1 ? matches[0] : null;
}
function localizedBrandRedirect(language: Language, brand: BrandAssistant) {
  const labels: Record<Language, string> = {
    en: 'That question belongs to ' + brandConfig[brand].name + '. Please choose the ' + brandConfig[brand].name + ' assistant for accurate information.',
    ml: 'ഈ ചോദ്യം ' + brandConfig[brand].name + ' നെക്കുറിച്ചുള്ളതാണ്. കൃത്യമായ വിവരങ്ങൾക്ക് ' + brandConfig[brand].name + ' അസിസ്റ്റന്റ് തിരഞ്ഞെടുക്കുക.',
    hi: 'यह प्रश्न ' + brandConfig[brand].name + ' से संबंधित है। सही जानकारी के लिए ' + brandConfig[brand].name + ' सहायक चुनें।',
    kn: 'ಈ ಪ್ರಶ್ನೆ ' + brandConfig[brand].name + ' ಗೆ ಸಂಬಂಧಿಸಿದೆ. ಸರಿಯಾದ ಮಾಹಿತಿಗಾಗಿ ' + brandConfig[brand].name + ' ಸಹಾಯಕನನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    ta: 'இந்தக் கேள்வி ' + brandConfig[brand].name + ' பற்றியது. சரியான தகவலுக்கு ' + brandConfig[brand].name + ' உதவியாளரைத் தேர்ந்தெடுக்கவும்.',
    te: 'ఈ ప్రశ్న ' + brandConfig[brand].name + ' కు సంబంధించినది. సరైన సమాచారం కోసం ' + brandConfig[brand].name + ' సహాయకుడిని ఎంచుకోండి.',
  };
  return { answer: labels[language], navigation: [{ label: 'Visit ' + brandConfig[brand].name, url: brandConfig[brand].url }], source: 'brand-redirect' };
}

function safeNavigation(items: FAQ['navigation']) {
  return (items || []).filter((item) => {
    // Keep same-site paths (for example /brands/lumeacyber) visible and navigable.
    if (item.url.startsWith('/') && !item.url.startsWith('//')) return true;
    try {
      const url = new URL(item.url);
      return url.protocol === 'https:' && (
        url.hostname === 'www.lumeagroup.in' ||
        url.hostname === 'lumeagroup.in' ||
        url.hostname === 'www.google.com' ||
        url.hostname === 'wa.me'
      );
    } catch { return false; }
  });
}


async function translateWithGemini(text: string, languageName: string, apiKey: string, model: string, mode: 'toEnglish' | 'fromEnglish'): Promise<string | null> {
  const instruction = mode === 'toEnglish'
    ? 'Translate the visitor question into clear English for FAQ matching. Return only the translation. Keep brand names such as LUMEACYBER, LUMEANURSING, LUMEASKILL, LUMEAGO and LUMEA unchanged.'
    : 'Translate the approved answer into ' + languageName + '. Return only the translation. Preserve every fact, qualification, phone number, URL, brand name and meaning. Do not add, omit or infer information.';
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(apiKey), {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: instruction + '\n\nText:\n' + text }] }], generationConfig: { temperature: 0, maxOutputTokens: 300 } }),
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return null;
    const result = await response.json();
    const translated = result?.candidates?.[0]?.content?.parts?.map((part: { text?: string }) => part.text || '').join('').trim();
    return translated || null;
  } catch { return null; }
}
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 1200) : '';
    const language: Language = ['en','ml','hi','kn','ta','te'].includes(body.language) ? body.language : 'en';
    const assistant = typeof body.assistant === 'string' ? body.assistant : 'lumi';
    if (question.length < 2) return NextResponse.json({ error: 'Please enter a question.' }, { status: 400 });

    const contactLink = [{ label: 'Contact LUMEA', url: '/contact' }];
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

    const greeting = /^(?:hi|hello|hey|hai|good morning|good afternoon|good evening)(?:[\s,]+(?:lumi|lumea|bot|there|everyone))?[!. ,]*$/i.test(question.trim());
    if (greeting) {
      const greetings: Record<Language,string> = {
        en: 'Hello! I am LUMI, the LUMEA Group assistant. How can I help you today?',
        ml: 'നമസ്കാരം! ഞാൻ LUMEA Group അസിസ്റ്റന്റായ LUMI ആണ്. ഇന്ന് എങ്ങനെ സഹായിക്കാം?',
        hi: 'नमस्ते! मैं LUMEA Group का सहायक LUMI हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?',
        kn: 'ನಮಸ್ಕಾರ! ನಾನು LUMEA Group ಸಹಾಯಕ LUMI. ಇಂದು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
        ta: 'வணக்கம்! நான் LUMEA Group உதவியாளர் LUMI. இன்று உங்களுக்கு எப்படி உதவலாம்?',
        te: 'నమస్కారం! నేను LUMEA Group సహాయకుడు LUMI. ఈరోజు మీకు ఎలా సహాయపడగలను?',
      };
      return NextResponse.json({ answer: greetings[language], navigation: [], source: 'greeting' });
    }
    const identityQuestion = /^(who are you|who is lumi|what is lumi|introduce yourself|tell me about yourself|what can you do|what do you do)[?.! ]*$/i.test(question);
    if (identityQuestion) {
      const introductions: Record<Language,string> = {
        en: "I'm LUMI, the virtual assistant for LUMEA Group. I can help you learn about LUMEA Group, explain what each of our brands does, answer questions using our approved information, and guide you to the right brand or contact page. Choose an assistant for LUMEA Cyber, LUMEA Nursing, LUMEA Skill, or LUMEA Study Abroad to get brand-specific help.",
        ml: "ഞാൻ LUMEA Group-ന്റെ വെർച്വൽ അസിസ്റ്റന്റായ LUMI ആണ്. LUMEA Group-നെക്കുറിച്ചും അതിന്റെ ബ്രാൻഡുകളെക്കുറിച്ചും വിവരങ്ങൾ നൽകാനും, അംഗീകരിച്ച വിവരങ്ങളെ അടിസ്ഥാനമാക്കി ചോദ്യങ്ങൾക്ക് മറുപടി നൽകാനും, ശരിയായ ബ്രാൻഡിലേക്കോ ബന്ധപ്പെടേണ്ട പേജിലേക്കോ നിങ്ങളെ നയിക്കാനും എനിക്ക് കഴിയും. പ്രത്യേക സഹായത്തിനായി അനുയോജ്യമായ അസിസ്റ്റന്റിനെ തിരഞ്ഞെടുക്കൂ.",
        hi: "मैं LUMEA Group का वर्चुअल असिस्टेंट LUMI हूँ। मैं LUMEA Group और उसके ब्रांड्स के बारे में जानकारी दे सकता हूँ, स्वीकृत जानकारी के आधार पर सवालों के जवाब दे सकता हूँ और आपको सही ब्रांड या संपर्क पेज तक पहुँचा सकता हूँ। किसी ब्रांड से जुड़ी सहायता के लिए उसका असिस्टेंट चुनें।",
        kn: "ನಾನು LUMEA Group‌ನ ವರ್ಚುವಲ್ ಸಹಾಯಕ LUMI. LUMEA Group ಮತ್ತು ಅದರ ಬ್ರ್ಯಾಂಡ್‌ಗಳ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಲು, ಅನುಮೋದಿತ ಮಾಹಿತಿಯ ಆಧಾರದ ಮೇಲೆ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು ಮತ್ತು ಸರಿಯಾದ ಬ್ರ್ಯಾಂಡ್ ಅಥವಾ ಸಂಪರ್ಕ ಪುಟಕ್ಕೆ ನಿಮ್ಮನ್ನು ಕರೆದೊಯ್ಯಲು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ನಿರ್ದಿಷ್ಟ ಬ್ರ್ಯಾಂಡ್ ಸಹಾಯಕ್ಕಾಗಿ ಅದರ ಸಹಾಯಕನನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
        ta: "நான் LUMEA Group-இன் மெய்நிகர் உதவியாளர் LUMI. LUMEA Group மற்றும் அதன் பிராண்டுகள் பற்றிய தகவல்களை வழங்கவும், அங்கீகரிக்கப்பட்ட தகவல்களின் அடிப்படையில் கேள்விகளுக்கு பதிலளிக்கவும், சரியான பிராண்ட் அல்லது தொடர்புப் பக்கத்திற்கு வழிகாட்டவும் முடியும். குறிப்பிட்ட பிராண்டின் உதவிக்கு அதற்கான உதவியாளரைத் தேர்ந்தெடுக்கவும்.",
        te: "నేను LUMEA Group వర్చువల్ అసిస్టెంట్ LUMI. LUMEA Group మరియు దాని బ్రాండ్ల గురించి వివరాలు అందించగలను, ఆమోదించిన సమాచారంతో మీ ప్రశ్నలకు సమాధానమివ్వగలను, సరైన బ్రాండ్ లేదా సంప్రదింపు పేజీకి మార్గనిర్దేశం చేయగలను. నిర్దిష్ట బ్రాండ్ సహాయం కోసం సంబంధిత అసిస్టెంట్‌ను ఎంచుకోండి."
      };
      return NextResponse.json({ answer: introductions[language], navigation: [], source: 'assistant-identity' });
    }

    const leadershipQuestion = /\b(directors?|advisors?|leadership|management team|who leads|company leaders)\b/i.test(question);
    if (leadershipQuestion && assistant === 'lumi') {
      const leadershipAnswers: Record<Language,string> = {
        en: "You can explore LUMEA Group's leadership on the Directors and Advisors pages. The website currently has these sections, but the individual names and biographies still need to be populated with the approved profiles.",
        ml: "LUMEA Group-ന്റെ നേതൃത്വത്തെ Directors, Advisors പേജുകളിൽ കാണാം. ഈ വിഭാഗങ്ങൾ വെബ്സൈറ്റിലുണ്ട്; എന്നാൽ അംഗീകരിച്ച വ്യക്തിഗത പേരുകളും ജീവചരിത്രങ്ങളും ഇനിയും ചേർക്കേണ്ടതുണ്ട്.",
        hi: "आप LUMEA Group के नेतृत्व के बारे में Directors और Advisors पेजों पर देख सकते हैं। ये सेक्शन वेबसाइट पर उपलब्ध हैं, लेकिन व्यक्तिगत नाम और परिचय अभी स्वीकृत प्रोफाइल के साथ जोड़े जाने बाकी हैं।",
        kn: "LUMEA Group ನಾಯಕತ್ವದ ಮಾಹಿತಿಯನ್ನು Directors ಮತ್ತು Advisors ಪುಟಗಳಲ್ಲಿ ನೋಡಬಹುದು. ಈ ವಿಭಾಗಗಳು ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿವೆ; ಆದರೆ ಅನುಮೋದಿತ ವೈಯಕ್ತಿಕ ಹೆಸರುಗಳು ಮತ್ತು ಪರಿಚಯಗಳನ್ನು ಇನ್ನೂ ಸೇರಿಸಬೇಕಾಗಿದೆ.",
        ta: "LUMEA Group தலைமை பற்றிய தகவல்களை Directors மற்றும் Advisors பக்கங்களில் காணலாம். இந்தப் பிரிவுகள் இணையதளத்தில் உள்ளன; ஆனால் அங்கீகரிக்கப்பட்ட தனிப்பட்ட பெயர்கள் மற்றும் அறிமுகங்கள் இன்னும் சேர்க்கப்பட வேண்டும்.",
        te: "LUMEA Group నాయకత్వ వివరాలను Directors మరియు Advisors పేజీలలో చూడవచ్చు. ఈ విభాగాలు వెబ్‌సైట్‌లో ఉన్నాయి; అయితే ఆమోదించిన వ్యక్తిగత పేర్లు, పరిచయాలు ఇంకా జోడించాల్సి ఉంది."
      };
      return NextResponse.json({
        answer: leadershipAnswers[language],
        navigation: [
          { label: 'Meet our Directors', url: '/directors' },
          { label: 'Meet our Advisors', url: '/advisors' }
        ],
        source: 'leadership-navigation'
      });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    const languageNames: Record<Language,string> = { en:'English', ml:'Malayalam', hi:'Hindi', kn:'Kannada', ta:'Tamil', te:'Telugu' };
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
    let matchingQuestion = question;
    if (language !== 'en') {
      const translatedQuestion = apiKey ? await translateWithGemini(question, 'English', apiKey, model, 'toEnglish') : null;
      if (!translatedQuestion) {
        const unavailable: Record<Language,string> = {
          en: "I don't have a verified answer for that yet. Please contact the LUMEA team and they can help you.",
          ml: 'ക്ഷമിക്കണം, ഈ ഭാഷയിലെ ചോദ്യം ഇപ്പോൾ ശരിയായി മനസ്സിലാക്കാൻ കഴിയുന്നില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
          hi: 'क्षमा करें, मैं अभी इस भाषा में प्रश्न को ठीक से समझ नहीं पा रहा हूँ। कृपया दोबारा प्रयास करें या LUMEA टीम से संपर्क करें।',
          kn: 'ಕ್ಷಮಿಸಿ, ಈ ಭಾಷೆಯಲ್ಲಿನ ಪ್ರಶ್ನೆಯನ್ನು ಈಗ ಸರಿಯಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
          ta: 'மன்னிக்கவும், இந்த மொழியில் உள்ள கேள்வியை இப்போது சரியாகப் புரிந்துகொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது LUMEA குழுவைத் தொடர்புகொள்ளவும்.',
          te: 'క్షమించండి, ఈ భాషలోని ప్రశ్నను ప్రస్తుతం సరిగ్గా అర్థం చేసుకోలేకపోతున్నాను. దయచేసి మళ్లీ ప్రయత్నించండి లేదా LUMEA బృందాన్ని సంప్రదించండి.',
        };
        return NextResponse.json({ answer: unavailable[language], navigation: contactLink, source: 'translation-unavailable' });
      }
      matchingQuestion = translatedQuestion;
    }
    const selectedBrand = assistant in brandConfig ? assistant as BrandAssistant : null;
    const requestedBrand = detectRequestedBrand(matchingQuestion);
    if (selectedBrand && requestedBrand && selectedBrand !== requestedBrand) {
      return NextResponse.json(localizedBrandRedirect(language, requestedBrand));
    }
    const questionForRanking = selectedBrand ? matchingQuestion + ' ' + brandConfig[selectedBrand].name : matchingQuestion;
    const direct = resolveDirectFAQ(matchingQuestion);
    const normalizedQuestion = normalize(matchingQuestion);
    const certificateOnly = /\b(certificate|certificates|certification|certified)\b/.test(normalizedQuestion) &&
      !/\b(lumeanursing|nursing|lumeacyber|cybersecurity|cyber|lumeaskill|skill|lumeago|study)\b/.test(normalizedQuestion);
    if (certificateOnly) {
      const clarification: Record<Language,string> = {
        en: 'Certificate availability depends on the specific LUMEA brand and programme. Which brand or programme are you asking about?',
        ml: 'സർട്ടിഫിക്കറ്റ് ലഭ്യത LUMEA ബ്രാൻഡിനെയും പ്രോഗ്രാമിനെയും ആശ്രയിച്ചിരിക്കുന്നു. ഏത് ബ്രാൻഡിനെയോ പ്രോഗ്രാമിനെയോ കുറിച്ചാണ് ചോദിക്കുന്നത്?',
        hi: 'प्रमाणपत्र की उपलब्धता संबंधित LUMEA ब्रांड और कार्यक्रम पर निर्भर करती है। आप किस ब्रांड या कार्यक्रम के बारे में पूछ रहे हैं?',
        kn: 'ಪ್ರಮಾಣಪತ್ರದ ಲಭ್ಯತೆ LUMEA ಬ್ರ್ಯಾಂಡ್ ಮತ್ತು ಕಾರ್ಯಕ್ರಮವನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ನೀವು ಯಾವ ಬ್ರ್ಯಾಂಡ್ ಅಥವಾ ಕಾರ್ಯಕ್ರಮದ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ?',
        ta: 'சான்றிதழ் கிடைப்பது LUMEA பிராண்ட் மற்றும் திட்டத்தைப் பொறுத்தது. எந்த பிராண்ட் அல்லது திட்டத்தைப் பற்றி கேட்கிறீர்கள்?',
        te: 'సర్టిఫికేట్ లభ్యత LUMEA బ్రాండ్ మరియు ప్రోగ్రామ్‌పై ఆధారపడి ఉంటుంది. మీరు ఏ బ్రాండ్ లేదా ప్రోగ్రామ్ గురించి అడుగుతున్నారు?',
      };
      return NextResponse.json({ answer: clarification[language], navigation: [], source: 'clarification' });
    }
    const scopedFaqs = selectedBrand ? faqs.filter((faq) => brandFaqRanges[selectedBrand](faq.id)) : faqs;
    // LUMEA Group identity/overview is shared information and must be answerable from every assistant.
    const scopedDirect = direct && (direct.id === 1 || !selectedBrand || brandFaqRanges[selectedBrand](direct.id)) ? direct : undefined;
    const ranked = scopedFaqs.map((faq) => ({ faq, score: score(questionForRanking, faq) })).sort((a,b) => b.score - a.score);
    const best = scopedDirect || ranked[0]?.faq;
    const bestScore = scopedDirect ? 1 : (ranked[0]?.score || 0);
    const fallback = selectedBrand ? undefined : (faqs.find((faq) => faq.id === 130) || faqs.find((faq) => /contact/i.test(faq.question)));
    const hasMatch = !!best && (scopedDirect !== undefined || bestScore >= 0.6);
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

    if (!apiKey) {
      if (language === 'en') return NextResponse.json({ answer: source.answer, navigation, source: 'knowledge-base' });
      const unavailable: Record<Language,string> = {
        en: "I don't have a verified answer for that yet. Please contact the LUMEA team and they can help you.",
        ml: 'വിവർത്തന സൗകര്യം താൽക്കാലികമായി ലഭ്യമല്ല. ദയവായി പിന്നീട് ശ്രമിക്കുക അല്ലെങ്കിൽ LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
        hi: 'अनुवाद सेवा अस्थायी रूप से उपलब्ध नहीं है। कृपया बाद में प्रयास करें या LUMEA टीम से संपर्क करें।',
        kn: 'ಅನುವಾದ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        ta: 'மொழிபெயர்ப்பு சேவை தற்காலிகமாக கிடைக்கவில்லை. பின்னர் முயற்சிக்கவும் அல்லது LUMEA குழுவைத் தொடர்புகொள்ளவும்.',
        te: 'అనువాద సేవ తాత్కాలికంగా అందుబాటులో లేదు. దయచేసి తర్వాత ప్రయత్నించండి లేదా LUMEA బృందాన్ని సంప్రదించండి.',
      };
      return NextResponse.json({ answer: unavailable[language], navigation: contactLink, source: 'translation-unavailable' });
    }
    if (language !== 'en') {
      const translatedAnswer = await translateWithGemini(source.answer, languageNames[language], apiKey, model, 'fromEnglish');
      if (!translatedAnswer) {
        const unavailable: Record<Language,string> = {
          en: source.answer,
          ml: 'വിവർത്തനം ഇപ്പോൾ ലഭ്യമല്ല. ദയവായി പിന്നീട് ശ്രമിക്കുക അല്ലെങ്കിൽ LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
          hi: 'अनुवाद अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें या LUMEA टीम से संपर्क करें।',
          kn: 'ಅನುವಾದ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
          ta: 'மொழிபெயர்ப்பு தற்போது கிடைக்கவில்லை. பின்னர் முயற்சிக்கவும் அல்லது LUMEA குழுவைத் தொடர்புகொள்ளவும்.',
          te: 'అనువాదం ప్రస్తుతం అందుబాటులో లేదు. దయచేసి తర్వాత ప్రయత్నించండి లేదా LUMEA బృందాన్ని సంప్రదించండి.',
        };
        return NextResponse.json({ answer: unavailable[language], navigation: contactLink, source: 'translation-unavailable' });
      }
      return NextResponse.json({ answer: translatedAnswer, navigation, source: 'translated-knowledge-base' });
    }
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
    if (!response.ok) {
      if (language === 'en') return NextResponse.json({ answer: source.answer, navigation, source: 'knowledge-base' });
      const unavailable: Record<Language,string> = {
        en: source.answer,
        ml: 'വിവർത്തനം ഇപ്പോൾ ലഭ്യമല്ല. ദയവായി പിന്നീട് ശ്രമിക്കുക അല്ലെങ്കിൽ LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
        hi: 'अनुवाद अभी उपलब्ध नहीं है। कृपया बाद में प्रयास करें या LUMEA टीम से संपर्क करें।',
        kn: 'ಅನುವಾದ ಈಗ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.',
        ta: 'மொழிபெயர்ப்பு தற்போது கிடைக்கவில்லை. பின்னர் முயற்சிக்கவும் அல்லது LUMEA குழுவைத் தொடர்புகொள்ளவும்.',
        te: 'అనువాదం ప్రస్తుతం అందుబాటులో లేదు. దయచేసి తర్వాత ప్రయత్నించండి లేదా LUMEA బృందాన్ని సంప్రదించండి.',
      };
      return NextResponse.json({ answer: unavailable[language], navigation: contactLink, source: 'translation-unavailable' });
    }
    const result = await response.json();
    const generated = result?.candidates?.[0]?.content?.parts?.map((part: {text?: string}) => part.text || '').join('').trim();
    return NextResponse.json({ answer: generated || source.answer, navigation, source: generated ? 'gemini' : 'knowledge-base' });
  } catch {
    return NextResponse.json({ error: 'The chatbot could not process that message. Please try again.' }, { status: 500 });
  }
}
