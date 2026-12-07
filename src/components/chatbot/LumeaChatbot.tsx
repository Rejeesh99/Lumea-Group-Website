'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  ChevronDown,
  Globe2,
  GraduationCap,
  HeartPulse,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

type AssistantId = 'lumi' | 'cyber' | 'nurse' | 'skill' | 'go';
type Language = 'en' | 'ml' | 'hi' | 'kn' | 'ta' | 'te';
type ChatMessage = { id: number; role: 'assistant' | 'user'; text: string; navigation?: { label: string; url: string }[] };
type RobotMood = 'idle' | 'greeting' | 'listening' | 'thinking' | 'talking';

const assistants: {
  id: AssistantId;
  name: string;
  label: string;
  description: string;
  accent: string;
  softAccent: string;
  icon: typeof Bot;
}[] = [
  { id: 'lumi', name: 'LUMI', label: 'LUMEA Group', description: 'Your guide to the LUMEA Group', accent: '#00AEEF', softAccent: 'rgba(0,174,239,.14)', icon: Sparkles },
  { id: 'cyber', name: 'CYBER', label: 'LUMEACYBER', description: 'Cybersecurity information', accent: '#00AEEF', softAccent: 'rgba(0,174,239,.14)', icon: ShieldCheck },
  { id: 'nurse', name: 'NURSE', label: 'LUMEANURSING', description: 'Nursing education information', accent: '#2DD4BF', softAccent: 'rgba(45,212,191,.14)', icon: HeartPulse },
  { id: 'skill', name: 'SKILL', label: 'LUMEASKILL', description: 'Languages and professional skills', accent: '#FF2E88', softAccent: 'rgba(255,46,136,.14)', icon: GraduationCap },
  { id: 'go', name: 'GO', label: 'LUMEAGO', description: 'Global education guidance', accent: '#F59E0B', softAccent: 'rgba(245,158,11,.14)', icon: Globe2 },
];

const copy = {
  en: {
    online: 'Here to help',
    welcome: 'Hello! Welcome to LUMEA Group.',
    intro: "I’m LUMI, your virtual guide. What would you like to explore today?",
    explore: 'Explore our brands',
    group: 'About LUMEA Group',
    cyber: 'Cybersecurity',
    nurse: 'Nursing education',
    skill: 'Courses & skills',
    go: 'Study abroad',
    contact: 'Contact the team',
    placeholder: 'Type your message…',
    choose: 'Choose an assistant',
    language: 'Language',
    preview: 'Interface preview',
    previewNote: 'Sample replies only — AI answers are not connected yet.',
    fallback: 'Thanks for your message. This is the interface preview; the live knowledge base and AI responses will be connected in a later stage.',
    switchBack: 'Back to LUMI',
    assistantIntro: 'You are now exploring',
    suggestions: 'You can try one of these topics:',
    close: 'Close chatbot',
    open: 'Open LUMEA chatbot',
  },
  ml: {
    online: 'സഹായിക്കാൻ തയ്യാറാണ്',
    welcome: 'നമസ്കാരം! LUMEA Group-ലേക്ക് സ്വാഗതം.',
    intro: 'ഞാൻ LUMI, നിങ്ങളുടെ വെർച്വൽ സഹായി. ഇന്ന് എന്താണ് അറിയാൻ ആഗ്രഹിക്കുന്നത്?',
    explore: 'ഞങ്ങളുടെ ബ്രാൻഡുകൾ കാണുക',
    group: 'LUMEA Group-നെ കുറിച്ച്',
    cyber: 'സൈബർ സുരക്ഷ',
    nurse: 'നഴ്സിംഗ് വിദ്യാഭ്യാസം',
    skill: 'കോഴ്സുകളും നൈപുണ്യങ്ങളും',
    go: 'വിദേശ പഠനം',
    contact: 'ടീമുമായി ബന്ധപ്പെടുക',
    placeholder: 'നിങ്ങളുടെ സന്ദേശം എഴുതുക…',
    choose: 'ഒരു സഹായിയെ തിരഞ്ഞെടുക്കുക',
    language: 'ഭാഷ',
    preview: 'ഇന്റർഫേസ് പ്രിവ്യൂ',
    previewNote: 'ഇത് മാതൃകാ മറുപടികളാണ് — AI മറുപടികൾ ഇതുവരെ ബന്ധിപ്പിച്ചിട്ടില്ല.',
    fallback: 'നിങ്ങളുടെ സന്ദേശത്തിന് നന്ദി. ഇത് ഇന്റർഫേസ് പ്രിവ്യൂ ആണ്. യഥാർത്ഥ അറിവുശേഖരവും AI മറുപടികളും അടുത്ത ഘട്ടത്തിൽ ബന്ധിപ്പിക്കും.',
    switchBack: 'LUMI-യിലേക്ക് മടങ്ങുക',
    assistantIntro: 'നിങ്ങൾ ഇപ്പോൾ കാണുന്നത്',
    suggestions: 'ഇവയിൽ ഏതെങ്കിലും വിഷയം തിരഞ്ഞെടുക്കാം:',
    close: 'ചാറ്റ്ബോട്ട് അടയ്ക്കുക',
    open: 'LUMEA ചാറ്റ്ബോട്ട് തുറക്കുക',
  },
  hi: {
    online: 'मदद के लिए उपलब्ध',
    welcome: 'नमस्ते! LUMEA Group में आपका स्वागत है।',
    intro: 'मैं LUMI हूँ, आपका वर्चुअल गाइड। आज आप क्या जानना चाहेंगे?',
    explore: 'हमारे ब्रांड देखें',
    group: 'LUMEA Group के बारे में',
    cyber: 'साइबर सुरक्षा',
    nurse: 'नर्सिंग शिक्षा',
    skill: 'कोर्स और कौशल',
    go: 'विदेश में पढ़ाई',
    contact: 'टीम से संपर्क करें',
    placeholder: 'अपना संदेश लिखें…',
    choose: 'एक सहायक चुनें',
    language: 'भाषा',
    preview: 'इंटरफ़ेस प्रीव्यू',
    previewNote: 'ये केवल नमूना जवाब हैं — AI जवाब अभी कनेक्ट नहीं हैं।',
    fallback: 'आपके संदेश के लिए धन्यवाद। यह इंटरफ़ेस प्रीव्यू है। वास्तविक नॉलेज बेस और AI जवाब अगले चरण में जोड़े जाएंगे।',
    switchBack: 'LUMI पर वापस जाएँ',
    assistantIntro: 'आप अभी देख रहे हैं',
    suggestions: 'आप इनमें से कोई विषय चुन सकते हैं:',
    close: 'चैटबॉट बंद करें',
    open: 'LUMEA चैटबॉट खोलें',
  },
  kn: {
    online: 'ಸಹಾಯಕ್ಕೆ ಸಿದ್ಧ',
    welcome: 'ನಮಸ್ಕಾರ! LUMEA Group ಗೆ ಸ್ವಾಗತ.',
    intro: 'ನಾನು LUMI, ನಿಮ್ಮ ವರ್ಚುವಲ್ ಮಾರ್ಗದರ್ಶಿ. ಇಂದು ನೀವು ಏನನ್ನು ತಿಳಿದುಕೊಳ್ಳಲು ಬಯಸುತ್ತೀರಿ?',
    explore: 'ನಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
    group: 'LUMEA Group ಬಗ್ಗೆ',
    cyber: 'ಸೈಬರ್ ಭದ್ರತೆ',
    nurse: 'ನರ್ಸಿಂಗ್ ಶಿಕ್ಷಣ',
    skill: 'ಕೋರ್ಸ್‌ಗಳು ಮತ್ತು ಕೌಶಲ್ಯಗಳು',
    go: 'ವಿದೇಶದಲ್ಲಿ ಅಧ್ಯಯನ',
    contact: 'ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ',
    placeholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ…',
    choose: 'ಸಹಾಯಕನನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    language: 'ಭಾಷೆ',
    preview: 'ಇಂಟರ್ಫೇಸ್ ಪೂರ್ವವೀಕ್ಷಣೆ',
    previewNote: 'ಇದು ಮಾದರಿ ಇಂಟರ್ಫೇಸ್. ಜ್ಞಾನಕೋಶದ ಸಂಪರ್ಕವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ.',
    fallback: 'ನಿಮ್ಮ ಸಂದೇಶಕ್ಕೆ ಧನ್ಯವಾದಗಳು. LUMEA ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಲು Contact ಪುಟವನ್ನು ಬಳಸಿ.',
    switchBack: 'LUMI ಗೆ ಹಿಂತಿರುಗಿ',
    assistantIntro: 'ನೀವು ಈಗ ಅನ್ವೇಷಿಸುತ್ತಿರುವುದು',
    suggestions: 'ಈ ವಿಷಯಗಳಲ್ಲಿ ಒಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ:',
    close: 'ಚಾಟ್‌ಬಾಟ್ ಮುಚ್ಚಿ',
    open: 'LUMEA ಚಾಟ್‌ಬಾಟ್ ತೆರೆಯಿರಿ',
  },
  ta: {
    online: 'உதவத் தயாராக உள்ளது',
    welcome: 'வணக்கம்! LUMEA Group-க்கு வரவேற்கிறோம்.',
    intro: 'நான் LUMI, உங்கள் மெய்நிகர் வழிகாட்டி. இன்று எதைப் பற்றி அறிய விரும்புகிறீர்கள்?',
    explore: 'எங்கள் பிராண்டுகளை ஆராயுங்கள்',
    group: 'LUMEA Group பற்றி',
    cyber: 'சைபர் பாதுகாப்பு',
    nurse: 'செவிலியர் கல்வி',
    skill: 'பாடநெறிகள் மற்றும் திறன்கள்',
    go: 'வெளிநாட்டில் படிப்பு',
    contact: 'குழுவைத் தொடர்புகொள்ளுங்கள்',
    placeholder: 'உங்கள் செய்தியை உள்ளிடுங்கள்…',
    choose: 'உதவியாளரைத் தேர்ந்தெடுக்கவும்',
    language: 'மொழி',
    preview: 'இடைமுக முன்னோட்டம்',
    previewNote: 'இது மாதிரி இடைமுகம். அறிவுத் தள இணைப்பு தயாராகிக் கொண்டிருக்கிறது.',
    fallback: 'உங்கள் செய்திக்கு நன்றி. LUMEA குழுவைத் தொடர்புகொள்ள Contact பக்கத்தைப் பயன்படுத்தவும்.',
    switchBack: 'LUMI-க்கு திரும்பவும்',
    assistantIntro: 'நீங்கள் தற்போது ஆராய்வது',
    suggestions: 'இந்த தலைப்புகளில் ஒன்றை முயற்சிக்கலாம்:',
    close: 'சாட்பாட்டை மூடவும்',
    open: 'LUMEA சாட்பாட்டைத் திறக்கவும்',
  },
  te: {
    online: 'సహాయం చేయడానికి సిద్ధంగా ఉంది',
    welcome: 'నమస్కారం! LUMEA Group కు స్వాగతం.',
    intro: 'నేను LUMI, మీ వర్చువల్ గైడ్. ఈ రోజు మీరు ఏమి తెలుసుకోవాలనుకుంటున్నారు?',
    explore: 'మా బ్రాండ్‌లను అన్వేషించండి',
    group: 'LUMEA Group గురించి',
    cyber: 'సైబర్ భద్రత',
    nurse: 'నర్సింగ్ విద్య',
    skill: 'కోర్సులు మరియు నైపుణ్యాలు',
    go: 'విదేశాల్లో చదువు',
    contact: 'బృందాన్ని సంప్రదించండి',
    placeholder: 'మీ సందేశాన్ని టైప్ చేయండి…',
    choose: 'సహాయకుడిని ఎంచుకోండి',
    language: 'భాష',
    preview: 'ఇంటర్‌ఫేస్ ప్రివ్యూ',
    previewNote: 'ఇది నమూనా ఇంటర్‌ఫేస్. నాలెడ్జ్ బేస్ కనెక్షన్ సిద్ధమవుతోంది.',
    fallback: 'మీ సందేశానికి ధన్యవాదాలు. LUMEA బృందాన్ని సంప్రదించడానికి Contact పేజీని ఉపయోగించండి.',
    switchBack: 'LUMI కి తిరిగి వెళ్ళండి',
    assistantIntro: 'మీరు ప్రస్తుతం అన్వేషిస్తున్నది',
    suggestions: 'ఈ అంశాలలో ఒకదాన్ని ప్రయత్నించండి:',
    close: 'చాట్‌బాట్‌ను మూసివేయండి',
    open: 'LUMEA చాట్‌బాట్‌ను తెరవండి',
  },
};


const LumiRobot3D = dynamic(() => import('./LumiRobot3D'), { ssr: false });

function LumiRobot({ compact = false, mood = 'idle' }: { compact?: boolean; mood?: RobotMood }) {
  return <LumiRobot3D compact={compact} mood={mood} />;
}

export function LumeaChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [assistantId, setAssistantId] = useState<AssistantId>('lumi');
  const [language, setLanguage] = useState<Language>('en');
  const [languageOpen, setLanguageOpen] = useState(false);
  const [assistantMenuOpen, setAssistantMenuOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [robotMood, setRobotMood] = useState<RobotMood>('idle');
  const messageEndRef = useRef<HTMLDivElement>(null);
  const t = copy[language];
  const currentAssistant = assistants.find((assistant) => assistant.id === assistantId) || assistants[0];
  const AssistantIcon = currentAssistant.icon;

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const openChat = () => {
    setIsOpen(true);
    setRobotMood('greeting');
    window.setTimeout(() => setRobotMood((mood) => mood === 'greeting' ? 'idle' : mood), 1500);
  };

  const selectAssistant = (id: AssistantId) => {
    setAssistantId(id);
    setAssistantMenuOpen(false);
    setMessages([]);
    setRobotMood('idle');
  };

  const sendMessage = async (event?: FormEvent, suggestedText?: string) => {
    event?.preventDefault();
    const question = (suggestedText ?? input).trim();
    if (!question || isSending) return;
    const userMessageId = Date.now();
    setMessages((current) => [...current, { id: userMessageId, role: 'user', text: question }]);
    setInput('');
    setIsSending(true);
    setRobotMood('thinking');
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, language, assistant: assistantId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Please try again.');
      setMessages((current) => [...current, { id: userMessageId + 1, role: 'assistant', text: data.answer || t.fallback, navigation: Array.isArray(data.navigation) ? data.navigation : [] }]);
      setRobotMood('talking');
      window.setTimeout(() => setRobotMood((mood) => mood === 'talking' ? 'idle' : mood), 3500);
    } catch {
      setMessages((current) => [...current, { id: userMessageId + 1, role: 'assistant', text: t.fallback, navigation: [{ label: 'Contact LUMEA', url: 'https://www.lumeagroup.in/contact' }] }]);
      setRobotMood('idle');
    } finally {
      setIsSending(false);
    }
  };

  const quickReplies = [
    { label: t.group, id: 'lumi' as AssistantId },
    { label: t.cyber, id: 'cyber' as AssistantId },
    { label: t.nurse, id: 'nurse' as AssistantId },
    { label: t.skill, id: 'skill' as AssistantId },
    { label: t.go, id: 'go' as AssistantId },
  ];

  return (
    <>
      <button
        type="button"
        onClick={openChat}
        aria-label={t.open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-[70] group flex items-center gap-2.5 rounded-full border border-white/15 bg-[#101923]/95 p-2 pr-4 text-white shadow-[0_10px_36px_rgba(0,0,0,.32),0_0_24px_rgba(0,174,239,.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#37DCCB]/50 hover:shadow-[0_14px_42px_rgba(0,174,239,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF]"
      >
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center text-[#43C5F5]">
          <span className="absolute bottom-1 h-1.5 w-8 rounded-full bg-[#45DCCB]/35 blur-md" />
          <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }} className="relative z-10">
            <LumiRobot compact mood={robotMood} />
          </motion.span>
          <span className="absolute right-0 top-1 h-3 w-3 rounded-full border-2 border-[#101722] bg-emerald-400" />
        </span>
        <span className="text-left">
          <span className="block text-sm font-bold tracking-wide">Chat with LUMI</span>
          <span className="block text-[10px] text-slate-400">We’re here to help</span>
        </span>
        <ArrowRight className="ml-1 h-4 w-4 text-[#43DCCB] transition-transform group-hover:translate-x-0.5" />
      </button>

      {isOpen && (
        <motion.div initial={{ opacity: 0, y: 16, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ duration: .22, ease: "easeOut" }} className="fixed bottom-[5.25rem] right-3 z-[80] w-[min(380px,calc(100vw-1.5rem))] sm:bottom-24 sm:right-6">
          <section
            role="dialog"
            aria-modal="false"
            aria-label="LUMEA virtual assistant"
            className="flex h-[min(570px,calc(100dvh-112px))] w-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#0D151D] text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,.48),0_0_38px_rgba(0,174,239,.10)] ring-1 ring-black/20"
          >
            <header className="relative border-b border-white/[.08] bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,.12),transparent_48%),#111B25] px-4 pb-3 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
                    style={{ color: currentAssistant.accent, backgroundColor: currentAssistant.softAccent, borderColor: currentAssistant.accent + '55' }}
                  >
                    {assistantId === 'lumi' ? <LumiRobot compact /> : <AssistantIcon className="h-6 w-6" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate text-base font-extrabold tracking-wide text-white">{currentAssistant.name}</h2>
                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">{t.online}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{currentAssistant.label}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => { setLanguageOpen(!languageOpen); setAssistantMenuOpen(false); }}
                      className="flex h-9 items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10"
                      aria-label={t.language}
                      aria-expanded={languageOpen}
                    >
                      <Globe2 className="h-3.5 w-3.5 text-[#43C5F5]" />
                      {language.toUpperCase()}
                      <ChevronDown className="h-3 w-3" />
                    </button>
                    {languageOpen && (
                      <div className="absolute right-0 top-11 z-20 w-36 overflow-hidden rounded-xl border border-white/10 bg-[#17212E] p-1 shadow-xl">
                        {([{ id: 'en', label: 'English' }, { id: 'hi', label: 'हिन्दी' }, { id: 'ml', label: 'മലയാളം' }, { id: 'kn', label: 'ಕನ್ನಡ' }, { id: 'ta', label: 'தமிழ்' }, { id: 'te', label: 'తెలుగు' }] as const).map((item) => (
                          <button key={item.id} type="button" onClick={() => { setLanguage(item.id); setLanguageOpen(false); }} className={'block w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-white/10 ' + (language === item.id ? 'bg-white/10 text-white' : 'text-slate-300')}>
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button type="button" onClick={() => { setIsOpen(false); setRobotMood('idle'); }} aria-label={t.close} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button type="button" onClick={() => { setAssistantMenuOpen(!assistantMenuOpen); setLanguageOpen(false); }} className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[11px] font-semibold text-slate-200 hover:border-white/20 hover:bg-white/5">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: currentAssistant.accent }} />
                  {t.choose}
                  <ChevronDown className="h-3 w-3" />
                </button>
                <span className="text-[10px] text-emerald-400">Knowledge base connected</span>
              </div>

              {assistantMenuOpen && (
                <div className="absolute left-4 right-4 top-[122px] z-20 grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#17212E] p-2 shadow-2xl">
                  {assistants.map((assistant) => {
                    const Icon = assistant.icon;
                    return (
                      <button key={assistant.id} type="button" onClick={() => selectAssistant(assistant.id)} className="flex items-center gap-2 rounded-xl p-2.5 text-left hover:bg-white/10">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg" style={{ color: assistant.accent, backgroundColor: assistant.softAccent }}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold text-white">{assistant.name}</span>
                          <span className="block truncate text-[10px] text-slate-400">{assistant.label}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </header>

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-center pt-1">
                    <div className="relative flex h-[112px] w-[112px] items-center justify-center">
                      <motion.span
                        aria-hidden="true"
                        className="absolute bottom-2 h-2.5 w-14 rounded-full bg-[#45DCCB]/25 blur-md"
                        animate={{ scaleX: [0.88, 1.08, 0.88], opacity: [0.42, 0.7, 0.42] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                      />
                      <motion.div
                        className="relative z-10 flex h-full w-full items-center justify-center"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                      >
                        {assistantId === 'lumi' ? <LumiRobot mood={robotMood} /> : <AssistantIcon className="h-11 w-11" style={{ color: currentAssistant.accent }} />}
                      </motion.div>
                      <span className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full border-[3px] border-[#0B1018] bg-emerald-400" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">{assistantId === 'lumi' ? t.welcome : currentAssistant.label}</p>
                    <p className="mx-auto mt-2 max-w-[300px] text-sm leading-6 text-slate-400">{assistantId === 'lumi' ? t.intro : currentAssistant.description + '. ' + t.assistantIntro + ' ' + currentAssistant.name + '.'}</p>
                  </div>
                  <div className="space-y-1.5">
                    <p className="px-1 text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">{t.explore}</p>
                    {quickReplies.map((reply) => (
                      <button key={reply.id} type="button" onClick={() => selectAssistant(reply.id)} className="group flex w-full items-center justify-between rounded-xl border border-white/[.07] bg-white/[.025] px-3.5 py-2.5 text-left text-[13px] text-slate-200 transition hover:border-[#45DCCB]/30 hover:bg-[#45DCCB]/[.05]">
                        <span>{reply.label}</span>
                        <ArrowRight className="h-4 w-4 text-slate-600 transition group-hover:translate-x-0.5 group-hover:text-[#43C5F5]" />
                      </button>
                    ))}
                    <a href="/contact" className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 px-3.5 py-3 text-xs font-semibold text-slate-400 transition hover:border-white/20 hover:text-white">
                      {t.contact} <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={'flex ' + (message.role === 'user' ? 'justify-end' : 'justify-start')}>
                      <div className={'max-w-[88%] rounded-2xl px-3.5 py-3 text-sm leading-6 ' + (message.role === 'user' ? 'rounded-br-md bg-[#087EAD] text-white' : 'rounded-bl-md border border-white/10 bg-[#151F2C] text-slate-300')}>
                        <p className="whitespace-pre-wrap">{message.text}</p>
                        {message.navigation && message.navigation.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {message.navigation.map((item) => (
                              <a key={item.url + item.label} href={item.url} target={item.url.startsWith('https://www.lumeagroup.in') || item.url.startsWith('https://lumeagroup.in') ? undefined : '_blank'} rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#45DCCB]/25 bg-[#45DCCB]/[.07] px-2.5 py-1.5 text-[11px] font-semibold text-[#65E5D4] hover:bg-[#45DCCB]/[.14]">{item.label}<ArrowRight className="h-3 w-3" /></a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isSending && <div className="flex justify-start"><div className="rounded-2xl rounded-bl-md border border-white/10 bg-[#151F2C] px-3.5 py-3 text-xs text-slate-400">LUMI is thinking…</div></div>}
                  <div ref={messageEndRef} />
                </div>
              )}
            </div>

            <footer className="border-t border-white/[.08] bg-[#0D151D] px-4 pb-3 pt-3">
              <div className="mb-2 flex items-start gap-2 rounded-lg border border-white/[.06] bg-white/[.025] px-2.5 py-1.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#45DCCB]" />
                <p className="text-[10px] leading-4 text-slate-400">Answers use LUMEA’s approved FAQ. Gemini AI is optional; verified FAQ replies remain available without it.</p>
              </div>
              {assistantId !== 'lumi' && (
                <button type="button" onClick={() => selectAssistant('lumi')} className="mb-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#43C5F5] hover:text-white">
                  <ArrowLeft className="h-3 w-3" /> {t.switchBack}
                </button>
              )}
              <form onSubmit={(event) => sendMessage(event)} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#17232D] p-1.5 pl-3 transition focus-within:border-[#45DCCB]/50 focus-within:shadow-[0_0_0_3px_rgba(45,212,191,.07)]">
                <input
                  value={input}
                  onChange={(event) => { setInput(event.target.value); setRobotMood(event.target.value ? 'listening' : 'idle'); }}
                  onFocus={() => setRobotMood('listening')}
                  onBlur={() => { if (!input.trim()) setRobotMood('idle'); }}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-500"
                />
                <button type="submit" aria-label="Send message" disabled={!input.trim() || isSending} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#48E2CF] to-[#26B6D7] text-[#061018] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <p className="mt-2 text-center text-[9px] tracking-wide text-slate-600">LUMEA GROUP · VIRTUAL ASSISTANT</p>
            </footer>
          </section>
        </motion.div>
      )}
    </>
  );
}
