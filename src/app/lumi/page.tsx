'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import { Download, RotateCcw, Sparkles } from 'lucide-react';
import type { RobotMood } from '@/components/chatbot/LumiRobot3D';

const LumiRobot3D = dynamic(() => import('@/components/chatbot/LumiRobot3D'), { ssr: false });

const MOODS: { id: RobotMood; label: string; desc: string }[] = [
  { id: 'idle', label: 'Idle', desc: 'Gentle hover, blinking & cursor eye tracking' },
  { id: 'greeting', label: 'Greeting', desc: 'Friendly hand wave & welcoming tilt' },
  { id: 'talking', label: 'Talking', desc: 'Animated smiling mouth & subtle gestures' },
  { id: 'listening', label: 'Listening', desc: 'Attentive forward lean & head angle' },
  { id: 'thinking', label: 'Thinking', desc: 'Thoughtful pose & head tilt' },
];

export default function LumiShowcasePage() {
  const [mood, setMood] = useState<RobotMood>('idle');
  const [transparentMode, setTransparentMode] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const exportTransparentPng = () => {
    const canvas = stageRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `lumi-3d-${mood}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <section className="min-h-screen bg-[#08090D] pt-24 pb-16 px-4 sm:px-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00AEEF]/30 bg-[#00AEEF]/10 px-3 py-1 text-xs font-medium text-[#3bf4f8]">
              <Sparkles className="h-3.5 w-3.5" />
              LUMEA Group Virtual Assistant · Real-Time 3D WebGL
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              LUMI 3D Character Studio
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#A7ADB8]">
              Full-body React Three Fiber character with PBR metallic pearl-white armour, glossy panoramic visor,
              concentric chest reactor, segmented waist, articulated 5-finger hands, and transparent rendering.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#00AEEF]" />
              Front View
            </button>
            <button
              type="button"
              onClick={() => setTransparentMode((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
            >
              {transparentMode ? 'Studio Backdrop' : 'Transparent Grid'}
            </button>
            <button
              type="button"
              onClick={exportTransparentPng}
              className="inline-flex items-center gap-2 rounded-xl bg-[#00AEEF] px-3.5 py-2 text-xs font-semibold text-[#08090D] hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" />
              Export Transparent PNG
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div
            ref={stageRef}
            className={`relative h-[580px] w-full overflow-hidden rounded-3xl border border-white/10 ${
              transparentMode
                ? 'bg-[conic-gradient(#141923_90deg,#1b2230_90deg_180deg,#141923_180deg_270deg,#1b2230_270deg)] bg-[length:28px_28px]'
                : 'bg-[radial-gradient(circle_at_50%_40%,#172430_0%,#0c1218_58%,#08090d_100%)]'
            }`}
          >
            <LumiRobot3D mood={mood} interactive resetSignal={resetSignal} />
            <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/40 px-3 py-1.5 text-[11px] text-slate-300 backdrop-blur-md">
              Drag to orbit · Scroll to zoom · Move cursor for eye &amp; head tracking
            </div>
          </div>

          <aside className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#12151D] p-5">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Animation States
              </h2>
              <div className="mt-4 space-y-2">
                {MOODS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.id)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition ${
                      mood === m.id
                        ? 'border-[#00AEEF] bg-[#00AEEF]/12 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/[0.05]'
                    }`}
                  >
                    <div className="text-sm font-semibold">{m.label}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{m.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-4 text-xs text-slate-400 space-y-1.5">
              <div className="font-semibold text-slate-200">Technical Spec</div>
              <p>Separate PBR meshes: Helmet, Visor, Eyes, Mouth, Ears, Chest Reactor, Segmented Waist, Arms, 10 Fingers, Legs &amp; Feet.</p>
              <p>Alpha WebGL canvas (`alpha: true`) framed front-first with full-body &amp; feet clearance.</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
