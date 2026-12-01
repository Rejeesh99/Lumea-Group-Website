'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { MessageCircle, Pause, Play, X } from 'lucide-react';

const LumiRobot3D = dynamic(() => import('@/components/chatbot/LumiRobot3D'), { ssr: false });

const sceneMessages = [
  { match: /hero|home|welcome/i, text: "Welcome! I'm LUMI. Let me show you around." },
  { match: /group|about|purpose|journey/i, text: "Here's what brings the LUMEA family together." },
  { match: /brand|ecosystem|architecture/i, text: "Four specialist brands, one connected group!" },
  { match: /service|solution|capabilit/i, text: "Let's explore what LUMEA can help you with." },
  { match: /insight|news|update|innovation/i, text: "Take a look at what's new across LUMEA." },
  { match: /contact|connect|footer/i, text: "Have a question? I can connect you with our team." },
];

export function LumiRoamingCompanion() {
  const reduceMotion = useReducedMotion();
  const [message, setMessage] = useState(sceneMessages[0].text);
  const [side, setSide] = useState<'left' | 'right'>('right');
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [mood, setMood] = useState<'idle' | 'greeting' | 'listening'>('greeting');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section'));
    if (!sections.length) return;
    const observer = new IntersectionObserver((entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active || paused) return;
      const heading = active.target.querySelector('h1, h2, h3')?.textContent || '';
      const scene = sceneMessages.find((item) => item.match.test(heading));
      setMessage(scene?.text || "I'm exploring this part of LUMEA with you.");
      const index = sections.indexOf(active.target as HTMLElement);
      setSide(index % 2 === 0 ? 'right' : 'left');
      setMood('listening');
      const timer = window.setTimeout(() => setMood('idle'), 1500);
      return () => window.clearTimeout(timer);
    }, { threshold: [0.2, 0.45, 0.7] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [paused]);

  useEffect(() => {
    const timer = window.setTimeout(() => setMood('idle'), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const openChat = () => {
    window.dispatchEvent(new CustomEvent('lumea:open-chat'));
    setMood('greeting');
  };

  return (
    <motion.aside
      aria-label="LUMI website companion"
      className="fixed top-[34vh] z-[65] hidden items-center gap-1 sm:flex"
      initial={false}
      animate={{ left: side === 'left' ? 12 : 'auto', right: side === 'right' ? 12 : 'auto' }}
      transition={{ type: 'spring', stiffness: 75, damping: 18 }}
      style={{ pointerEvents: 'none' }}
    >
      <motion.div
        className="relative flex flex-col items-center"
        animate={reduceMotion || paused ? { y: 0 } : { y: [0, -9, 0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ pointerEvents: 'auto' }}
      >
        <AnimatePresence>
          {!paused && (
            <motion.button
              key={message}
              type="button"
              onClick={openChat}
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="mb-1 max-w-[180px] rounded-xl border border-[#45DCCB]/25 bg-[#101923]/95 px-3 py-2 text-left text-[11px] leading-4 text-slate-100 shadow-lg backdrop-blur-md hover:border-[#45DCCB]/60"
              aria-label="Open chat with LUMI"
            >
              {message}
            </motion.button>
          )}
        </AnimatePresence>
        <button type="button" onClick={openChat} aria-label="Open LUMI chatbot" className="relative h-[104px] w-[82px] cursor-pointer drop-shadow-[0_8px_18px_rgba(0,174,239,.22)]">
          <span className="absolute bottom-2 left-1/2 h-2 w-10 -translate-x-1/2 rounded-full bg-[#45DCCB]/35 blur-md" />
          <span className="relative block h-full w-full">
            <LumiRobot3D mood={mood} />
          </span>
        </button>
        <div className="mt-0.5 flex items-center gap-1 rounded-full border border-white/10 bg-[#101923]/90 p-1 shadow-lg backdrop-blur">
          <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? 'Resume LUMI animation' : 'Pause LUMI animation'} className="flex h-6 w-6 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white">
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
          <button type="button" onClick={() => setVisible(false)} aria-label="Hide LUMI companion" className="flex h-6 w-6 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 hover:text-white">
            <X className="h-3 w-3" />
          </button>
          <span className="pr-1 text-[9px] font-semibold tracking-wide text-[#45DCCB]">LUMI</span>
        </div>
      </motion.div>
    </motion.aside>
  );
}
