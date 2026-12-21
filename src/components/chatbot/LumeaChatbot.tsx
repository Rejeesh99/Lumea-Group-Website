'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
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
  { id: 'cyber', name: 'CYBER', label: 'LUMEA Cyber', description: 'Cybersecurity information', accent: '#00AEEF', softAccent: 'rgba(0,174,239,.14)', icon: ShieldCheck },
  { id: 'nurse', name: 'NURSING', label: 'LUMEA Nursing', description: 'Nursing education information', accent: '#2DD4BF', softAccent: 'rgba(45,212,191,.14)', icon: HeartPulse },
  { id: 'skill', name: 'SKILL', label: 'LUMEASkill', description: 'Languages and professional skills', accent: '#FF2E88', softAccent: 'rgba(255,46,136,.14)', icon: GraduationCap },
  { id: 'go', name: 'STUDY ABROAD', label: 'LUMEA Go', description: 'Global education guidance', accent: '#F59E0B', softAccent: 'rgba(245,158,11,.14)', icon: Globe2 },
];

const copy = {
  en: {
    online: 'Here to help',
    welcome: 'Hello! Welcome to LUMEA Group.',
    intro: 'Choose an assistant to get started.',
    explore: 'Choose a LUMEA brand',
    group: 'About LUMEA Group',
    cyber: 'Cybersecurity',
    nurse: 'Nursing education',
    skill: 'Courses & skills',
    go: 'Study abroad',
    contact: 'Contact the team',
    placeholder: 'Type your message…',
    choose: 'Choose an assistant',
    language: 'Language',
    preview: 'Verified FAQ',
    previewNote: 'Answers are based on LUMEA’s approved knowledge base.',
    fallback: 'I could not connect to the LUMEA knowledge base right now. Please try again or contact the LUMEA team.',
    switchBack: 'Back to LUMI',
    assistantIntro: 'You are now exploring',
    suggestions: 'You can try one of these topics:',
    close: 'Close chatbot',
    open: 'Open LUMEA chatbot',
  },
  ml: {
    online: 'സഹായിക്കാൻ തയ്യാറാണ്',
    welcome: 'നമസ്കാരം! LUMEA Group-ലേക്ക് സ്വാഗതം.',
    intro: 'തുടരാൻ ഒരു അസിസ്റ്റന്റിനെ തിരഞ്ഞെടുക്കൂ.',
    explore: 'ഒരു LUMEA ബ്രാൻഡ് തിരഞ്ഞെടുക്കുക',
    group: 'LUMEA Group-നെ കുറിച്ച്',
    cyber: 'സൈബർ സുരക്ഷ',
    nurse: 'നഴ്സിംഗ് വിദ്യാഭ്യാസം',
    skill: 'കോഴ്സുകളും നൈപുണ്യങ്ങളും',
    go: 'വിദേശ പഠനം',
    contact: 'ടീമുമായി ബന്ധപ്പെടുക',
    placeholder: 'നിങ്ങളുടെ സന്ദേശം എഴുതുക…',
    choose: 'ഒരു സഹായിയെ തിരഞ്ഞെടുക്കുക',
    language: 'ഭാഷ',
    preview: 'അംഗീകരിച്ച അറിവുശേഖരം',
    previewNote: 'LUMEA അംഗീകരിച്ച അറിവുശേഖരത്തെ അടിസ്ഥാനമാക്കിയാണ് മറുപടികൾ.',
    fallback: 'ഇപ്പോൾ LUMEA അറിവുശേഖരവുമായി ബന്ധപ്പെടാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക അല്ലെങ്കിൽ LUMEA ടീമുമായി ബന്ധപ്പെടുക.',
    switchBack: 'LUMI-യിലേക്ക് മടങ്ങുക',
    assistantIntro: 'നിങ്ങൾ ഇപ്പോൾ കാണുന്നത്',
    suggestions: 'ഇവയിൽ ഏതെങ്കിലും വിഷയം തിരഞ്ഞെടുക്കാം:',
    close: 'ചാറ്റ്ബോട്ട് അടയ്ക്കുക',
    open: 'LUMEA ചാറ്റ്ബോട്ട് തുറക്കുക',
  },
  hi: {
    online: 'मदद के लिए उपलब्ध',
    welcome: 'नमस्ते! LUMEA Group में आपका स्वागत है।',
    intro: 'आगे बढ़ने के लिए एक सहायक चुनें।',
    explore: 'LUMEA ब्रांड चुनें',
    group: 'LUMEA Group के बारे में',
    cyber: 'साइबर सुरक्षा',
    nurse: 'नर्सिंग शिक्षा',
    skill: 'कोर्स और कौशल',
    go: 'विदेश में पढ़ाई',
    contact: 'टीम से संपर्क करें',
    placeholder: 'अपना संदेश लिखें…',
    choose: 'एक सहायक चुनें',
    language: 'भाषा',
    preview: 'स्वीकृत जानकारी',
    previewNote: 'जवाब LUMEA के स्वीकृत ज्ञान आधार पर आधारित हैं।',
    fallback: 'अभी LUMEA ज्ञान आधार से जुड़ नहीं सका। कृपया फिर से प्रयास करें या LUMEA टीम से संपर्क करें।',
    switchBack: 'LUMI पर वापस जाएँ',
    assistantIntro: 'आप अभी देख रहे हैं',
    suggestions: 'आप इनमें से कोई विषय चुन सकते हैं:',
    close: 'चैटबॉट बंद करें',
    open: 'LUMEA चैटबॉट खोलें',
  },
  kn: {
    online: 'ಸಹಾಯಕ್ಕೆ ಸಿದ್ಧ',
    welcome: 'ನಮಸ್ಕಾರ! LUMEA Group ಗೆ ಸ್ವಾಗತ.',
    intro: 'ಮುಂದುವರಿಯಲು ಸಹಾಯಕರನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    explore: 'LUMEA ಬ್ರ್ಯಾಂಡ್ ಆಯ್ಕೆಮಾಡಿ',
    group: 'LUMEA Group ಬಗ್ಗೆ',
    cyber: 'ಸೈಬರ್ ಭದ್ರತೆ',
    nurse: 'ನರ್ಸಿಂಗ್ ಶಿಕ್ಷಣ',
    skill: 'ಕೋರ್ಸ್‌ಗಳು ಮತ್ತು ಕೌಶಲ್ಯಗಳು',
    go: 'ವಿದೇಶದಲ್ಲಿ ಅಧ್ಯಯನ',
    contact: 'ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ',
    placeholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ…',
    choose: 'ಸಹಾಯಕನನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    language: 'ಭಾಷೆ',
    preview: 'ಪರಿಶೀಲಿತ FAQ',
    previewNote: 'ಉತ್ತರಗಳು LUMEA ಅನುಮೋದಿತ ಜ್ಞಾನಕೋಶವನ್ನು ಆಧರಿಸಿವೆ.',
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
    intro: 'தொடர ஒரு உதவியாளரைத் தேர்ந்தெடுக்கவும்.',
    explore: 'LUMEA பிராண்டைத் தேர்ந்தெடுக்கவும்',
    group: 'LUMEA Group பற்றி',
    cyber: 'சைபர் பாதுகாப்பு',
    nurse: 'செவிலியர் கல்வி',
    skill: 'பாடநெறிகள் மற்றும் திறன்கள்',
    go: 'வெளிநாட்டில் படிப்பு',
    contact: 'குழுவைத் தொடர்புகொள்ளுங்கள்',
    placeholder: 'உங்கள் செய்தியை உள்ளிடுங்கள்…',
    choose: 'உதவியாளரைத் தேர்ந்தெடுக்கவும்',
    language: 'மொழி',
    preview: 'சரிபார்க்கப்பட்ட FAQ',
    previewNote: 'பதில்கள் LUMEA அங்கீகரித்த அறிவுத் தளத்தை அடிப்படையாகக் கொண்டவை.',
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
    intro: 'కొనసాగించడానికి ఒక సహాయకుడిని ఎంచుకోండి.',
    explore: 'LUMEA బ్రాండ్‌ను ఎంచుకోండి',
    group: 'LUMEA Group గురించి',
    cyber: 'సైబర్ భద్రత',
    nurse: 'నర్సింగ్ విద్య',
    skill: 'కోర్సులు మరియు నైపుణ్యాలు',
    go: 'విదేశాల్లో చదువు',
    contact: 'బృందాన్ని సంప్రదించండి',
    placeholder: 'మీ సందేశాన్ని టైప్ చేయండి…',
    choose: 'సహాయకుడిని ఎంచుకోండి',
    language: 'భాష',
    preview: 'ధృవీకరించిన FAQ',
    previewNote: 'సమాధానాలు LUMEA ఆమోదించిన నాలెడ్జ్ బేస్ ఆధారంగా ఉంటాయి.',
    fallback: 'మీ సందేశానికి ధన్యవాదాలు. LUMEA బృందాన్ని సంప్రదించడానికి Contact పేజీని ఉపయోగించండి.',
    switchBack: 'LUMI కి తిరిగి వెళ్ళండి',
    assistantIntro: 'మీరు ప్రస్తుతం అన్వేషిస్తున్నది',
    suggestions: 'ఈ అంశాలలో ఒకదాన్ని ప్రయత్నించండి:',
    close: 'చాట్‌బాట్‌ను మూసివేయండి',
    open: 'LUMEA చాట్‌బాట్‌ను తెరవండి',
  },
};


const starterPrompts: Record<AssistantId, string[]> = {
  lumi: ['What is LUMEA Group?', 'Explore the four LUMEA brands', 'How can I contact LUMEA?'],
  cyber: ['What cybersecurity services do you offer?', 'How do you approach security assessments?', 'Who can use LumeaCyber?'],
  nurse: ['What does LumeaNursing offer?', 'Tell me about the VR learning', 'Who are the programmes for?'],
  skill: ['What courses does LumeaSkill offer?', 'Do you offer German classes?', 'How can I improve my language skills?'],
  go: ['How does the study abroad process work?', 'Which destinations can I explore?', 'How can you help with applications?'],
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
  const [hasSelectedAssistant, setHasSelectedAssistant] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [robotMood, setRobotMood] = useState<RobotMood>('idle');
  const messageEndRef = useRef<HTMLDivElement>(null);
  const languageMenuRef = useRef<HTMLDivElement>(null);
  const t = copy[language];
  const currentAssistant = assistants.find((assistant) => assistant.id === assistantId) || assistants[0];

  useEffect(() => {
    if (!languageOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (languageMenuRef.current && !languageMenuRef.current.contains(event.target as Node)) {
        setLanguageOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [languageOpen]);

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
    setHasSelectedAssistant(true);
    setMessages([]);
    setRobotMood('idle');
  };

  const showAssistantChoices = () => {
    setHasSelectedAssistant(false);
    setAssistantId('lumi');
    setMessages([]);
    setInput('');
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
      setMessages((current) => [...current, { id: userMessageId + 1, role: 'assistant', text: t.fallback, navigation: [{ label: 'Contact LUMEA', url: '/contact' }] }]);
      setRobotMood('idle');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openChat}
        aria-label={t.open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="fixed bottom-5 right-3 z-[70] group flex items-center gap-2 rounded-full border border-white/15 bg-[#101923]/95 p-2 text-white shadow-[0_10px_36px_rgba(0,0,0,.32),0_0_24px_rgba(0,174,239,.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#37DCCB]/50 hover:shadow-[0_14px_42px_rgba(0,174,239,.2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00AEEF] sm:right-5 sm:gap-2.5 sm:pr-4"
      >
        <span className="relative flex h-14 w-14 shrink-0 items-center justify-center text-[#43C5F5]">
          <span className="absolute bottom-1 h-1.5 w-8 rounded-full bg-[#45DCCB]/35 blur-md" />
          <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }} className="relative z-10">
            <LumiRobot compact mood={robotMood} />
          </motion.span>
          <span className="absolute right-0 top-1 h-3 w-3 rounded-full border-2 border-[#101722] bg-emerald-400" />
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-bold tracking-wide">Chat with LUMI</span>
          <span className="block text-[10px] text-slate-400">We’re here to help</span>
        </span>
        <ArrowRight className="hidden h-4 w-4 text-[#43DCCB] transition-transform group-hover:translate-x-0.5 sm:ml-1 sm:block" />
      </button>

      {isOpen && (
        <motion.div initial={{ opacity: 0, y: 16, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ duration: .22, ease: "easeOut" }} className="fixed bottom-[11rem] right-3 z-[80] w-[min(380px,calc(100vw-1.5rem))] sm:bottom-24 sm:right-6">
          <section
            role="dialog"
            aria-modal="false"
            aria-label="LUMEA virtual assistant"
            className="flex h-[min(520px,calc(100dvh-200px))] w-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#0D151D] text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,.48),0_0_38px_rgba(0,174,239,.10)] ring-1 ring-black/20"
          >
            <header className="relative z-40 overflow-visible border-b border-white/[.12] bg-[radial-gradient(circle_at_top_right,rgba(0,174,239,.18),transparent_52%),#0B1E36] px-4 pb-3 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h2 className="truncate text-base font-extrabold tracking-wide text-white">{hasSelectedAssistant ? currentAssistant.name : 'LUMI'}</h2>
                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">{t.online}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-300">{hasSelectedAssistant ? currentAssistant.label : 'LUMEA Group Assistant'}</p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <div className="relative z-50" ref={languageMenuRef}>
                    <button
                      type="button"
                      onClick={() => setLanguageOpen(!languageOpen)}
                      className="flex h-10 min-w-[82px] items-center justify-center gap-2 rounded-xl border border-[#43C5F5]/70 bg-[#0B2538] px-3 text-xs font-extrabold tracking-wide text-white shadow-[0_0_0_1px_rgba(67,197,245,.18)] hover:bg-[#123B55] hover:border-[#43C5F5]"
                      aria-label={t.language}
                      aria-expanded={languageOpen}
                      aria-haspopup="listbox"
                    >
                      <Globe2 className="h-4 w-4 text-[#43C5F5]" />
                      <span className="text-white">{language.toUpperCase()}</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>
                    {languageOpen && (
                      <div className="absolute right-0 top-11 z-[100] w-40 overflow-hidden rounded-xl border border-[#43C5F5]/50 bg-[#102536] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,.55)]">
                        {([{ id: 'en', label: 'English' }, { id: 'hi', label: 'हिन्दी' }, { id: 'ml', label: 'മലയാളം' }, { id: 'kn', label: 'ಕನ್ನಡ' }, { id: 'ta', label: 'தமிழ்' }, { id: 'te', label: 'తెలుగు' }] as const).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={language === item.id}
                            onClick={() => { setLanguage(item.id); setLanguageOpen(false); }}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition ${
                              language === item.id
                                ? 'bg-[#00AEEF]/25 text-white border border-[#38BDF8]/45'
                                : 'text-slate-100 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            <span>{item.label}</span>
                            <span className="text-[10px] font-mono uppercase text-[#7DD3FC]">{item.id}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <button type="button" onClick={() => { setIsOpen(false); setLanguageOpen(false); setRobotMood('idle'); }} aria-label={t.close} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-[#122B4A] text-slate-100 hover:bg-[#193A63] hover:text-white">
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {hasSelectedAssistant && (
                <div className="mt-3 flex justify-end">
                  <button type="button" onClick={showAssistantChoices} className="rounded-lg border border-white/10 bg-black/20 px-3 py-2 text-[11px] font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/5">
                    Change assistant
                  </button>
                </div>
              )}
            </header>

            <div className={`min-h-0 flex-1 space-y-3 px-4 ${!hasSelectedAssistant && messages.length === 0 ? "overflow-hidden py-2" : "overflow-y-auto py-4"}`}>
              {messages.length === 0 ? (
                !hasSelectedAssistant ? (
                  <div className="flex min-h-full flex-col items-center justify-center gap-2.5 py-1">
                    <motion.div
                      className="flex h-[128px] w-[128px] shrink-0 items-center justify-center"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="h-full w-full scale-[1.12]"><LumiRobot compact mood={robotMood} /></div>
                    </motion.div>
                    <div className="mt-1 max-w-[320px] shrink-0 text-center">
                      <p className="text-lg font-extrabold leading-tight text-white">{t.welcome}</p>
                      <p className="mx-auto mt-1 text-sm leading-5 text-slate-200">{t.intro}</p>
                    </div>
                    <div className="grid w-full grid-cols-2 gap-1.5 pt-0">
                      {assistants.map((assistant, index) => {
                        const Icon = assistant.icon;
                        return (
                          <button
                            key={assistant.id}
                            type="button"
                            onClick={() => selectAssistant(assistant.id)}
                            className={'flex min-h-[48px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-left transition hover:-translate-y-0.5 hover:bg-white/[.07] ' + (index === 4 ? 'col-span-2' : '')}
                            style={{ borderColor: assistant.accent + '55', backgroundColor: assistant.softAccent }}
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ color: assistant.accent, backgroundColor: assistant.accent + '18' }}>
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[11px] font-extrabold leading-tight text-white">{assistant.name}</span>
                              <span className="mt-0.5 block truncate text-[9px] leading-3 text-slate-300">{assistant.label}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 py-4 text-center">
                    <div className="flex h-[82px] w-[82px] items-center justify-center">
                      <LumiRobot compact mood={robotMood} />
                    </div>
                    <p className="text-lg font-bold text-white">{currentAssistant.label}</p>
                    <p className="max-w-[290px] text-sm leading-6 text-slate-300">{currentAssistant.description}. You are now chatting with {currentAssistant.name}.</p>
                    <p className="text-xs font-medium text-slate-400">Not sure where to start? Try a question:</p>
                    <div className="mt-1 flex w-full max-w-[320px] flex-wrap justify-center gap-2">
                      {starterPrompts[assistantId].map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          disabled={isSending}
                          onClick={() => sendMessage(undefined, prompt)}
                          className="rounded-full border border-[#45DCCB]/25 bg-[#45DCCB]/[.07] px-3 py-2 text-left text-[11px] font-medium leading-4 text-[#B9F5EC] transition hover:border-[#45DCCB]/60 hover:bg-[#45DCCB]/[.13] disabled:opacity-50"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div key={message.id} className={'flex ' + (message.role === 'user' ? 'justify-end' : 'justify-start')}>
                      <div className={'max-w-[88%] rounded-2xl px-3.5 py-3 text-sm leading-6 shadow-sm ' + (message.role === 'user' ? 'rounded-br-md bg-gradient-to-br from-[#087EAD] to-[#075985] text-white' : 'rounded-bl-md border border-white/10 bg-[#151F2C] text-slate-200')}>
                        <p className="whitespace-pre-wrap">{message.text}</p>
                        {message.navigation?.length ? <div className="mt-3 flex flex-wrap gap-2">{message.navigation.map((item) => <a key={item.url + item.label} href={item.url} target={item.url.startsWith('/') ? undefined : '_blank'} rel={item.url.startsWith('/') ? undefined : 'noreferrer'} className="inline-flex items-center gap-1 rounded-lg border border-[#45DCCB]/25 bg-[#45DCCB]/[.07] px-2.5 py-1.5 text-[11px] font-semibold text-[#65E5D4]">{item.label}<ArrowRight className="h-3 w-3" /></a>)}</div> : null}
                      </div>
                    </div>
                  ))}
                  {isSending && <div className="flex justify-start"><div className="rounded-2xl rounded-bl-md border border-white/10 bg-[#151F2C] px-3.5 py-3 text-xs text-slate-400">LUMI is thinking…</div></div>}
                  <div ref={messageEndRef} />
                </div>
              )}
            </div>

            <footer className="border-t border-white/[.08] bg-[#0D151D] px-4 pb-3 pt-3">

              {hasSelectedAssistant && <form onSubmit={(event) => sendMessage(event)} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#17232D] p-1.5 pl-3 transition focus-within:border-[#45DCCB]/50 focus-within:shadow-[0_0_0_3px_rgba(45,212,191,.07)]">
                <input
                  value={input}
                  onChange={(event) => { setInput(event.target.value); setRobotMood(event.target.value ? 'listening' : 'idle'); }}
                  onFocus={() => setRobotMood('listening')}
                  onBlur={() => { if (!input.trim()) setRobotMood('idle'); }}
                  placeholder={t.placeholder}
                  aria-label={t.placeholder}
                  className="lumi-message-input min-w-0 flex-1 bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-400" style={{ color: "#FFFFFF", WebkitTextFillColor: "#FFFFFF", caretColor: "#45DCCB", backgroundColor: "transparent" }}
                />
                <button type="submit" aria-label="Send message" disabled={!input.trim() || isSending} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#48E2CF] to-[#26B6D7] text-[#061018] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </form>}
              <p className="mt-2 text-center text-[9px] tracking-wide text-slate-600">LUMEA GROUP · VIRTUAL ASSISTANT</p>
            </footer>
          </section>
        </motion.div>
      )}
    </>
  );
}
