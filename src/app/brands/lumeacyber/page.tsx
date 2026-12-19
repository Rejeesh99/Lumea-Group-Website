import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck, LockKeyhole, ArrowRight, CheckCircle2, BrainCircuit, GraduationCap,
  Search, Users, Database, Lightbulb, Activity, Radar, Server, Fingerprint,
  Network, ScanEye, Bug, Cloud, KeyRound, FileSearch, Workflow, Terminal,
  ShieldAlert, Binary, Eye, Layers3, CircleDot, ChevronRight
} from 'lucide-react';
import { BRANDS } from '@/data/brands';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'LumeaCyber | Cybersecurity, AI & Digital Resilience',
  description: 'Cyber risk discovery, authorised security assessment, security awareness, responsible AI and applied cybersecurity learning for organisations and teams.',
};

const capabilities = [
  { icon: ScanEye, code: '01 / DISCOVER', title: 'Cyber risk discovery', desc: 'Build a clearer picture of your digital environment, important information, dependencies and likely exposure. Turn uncertainty into a prioritised view of what needs attention.' },
  { icon: ShieldCheck, code: '02 / ASSESS', title: 'Authorised security assessment', desc: 'Scoped vulnerability assessment and security testing, performed only with written authorisation and agreed boundaries. Findings are explained with context and practical remediation priorities.' },
  { icon: Network, code: '03 / ARCHITECT', title: 'Secure systems & architecture', desc: 'Review how applications, infrastructure, identities and data fit together, and identify opportunities to strengthen security through thoughtful design and configuration.' },
  { icon: BrainCircuit, code: '04 / INTELLIGENCE', title: 'AI & applied data science', desc: 'Explore machine learning and data analysis for real operational questions, with security, privacy, data quality and explainability considered from the outset.' },
  { icon: Users, code: '05 / PEOPLE', title: 'Security awareness', desc: 'Help people recognise phishing, social engineering and unsafe information handling through practical, relevant learning—not fear-based messaging.' },
  { icon: GraduationCap, code: '06 / CAPABILITY', title: 'Cybersecurity learning', desc: 'Support individuals, teams and institutions with hands-on learning pathways across networks, systems, security fundamentals and responsible digital practice.' },
];

const layers = [
  { n: '01', title: 'Governance & risk', desc: 'Understand business context, critical assets, responsibilities and risk priorities.', icon: Layers3 },
  { n: '02', title: 'Identity & access', desc: 'Review how people, devices and services are authenticated and authorised.', icon: KeyRound },
  { n: '03', title: 'Infrastructure & cloud', desc: 'Consider networks, endpoints, cloud environments and secure configuration.', icon: Cloud },
  { n: '04', title: 'Applications & data', desc: 'Examine application exposure, information flows, privacy and data protection.', icon: Database },
  { n: '05', title: 'People & response', desc: 'Strengthen awareness, escalation paths and readiness to respond to incidents.', icon: Users },
];

const threats = [
  { icon: Eye, title: 'Phishing & social engineering', desc: 'Deceptive messages and impersonation that target people and business processes.' },
  { icon: Bug, title: 'Vulnerable software', desc: 'Weaknesses in applications, devices and configurations that may create exposure.' },
  { icon: KeyRound, title: 'Identity compromise', desc: 'Stolen credentials, excessive privileges and poorly protected accounts.' },
  { icon: Database, title: 'Data exposure', desc: 'Sensitive information disclosed through weak controls or unsafe handling.' },
];

const process = [
  ['01', 'Listen & scope', 'Understand your objectives, environment, constraints and concerns.'],
  ['02', 'Map & assess', 'Agree the assets, methods, boundaries and evidence relevant to the engagement.'],
  ['03', 'Explain priorities', 'Present findings in plain language, with risk context and practical next steps.'],
  ['04', 'Improve & review', 'Support remediation planning and review progress against agreed objectives.'],
];

export default function LumeaCyberPage() {
  const brand = BRANDS.cyber;
  return (
    <main className="brand-theme brand-theme--cyber cyber-v2">
      <section className="cyber-v2-hero">
        <div className="cyber-v2-grid" aria-hidden="true" />
        <div className="cyber-v2-orb cyber-v2-orb-a" aria-hidden="true" />
        <div className="cyber-v2-orb cyber-v2-orb-b" aria-hidden="true" />
        <div className="cyber-v2-shell cyber-v2-hero-layout">
          <div className="cyber-v2-hero-copy">
            <div className="cyber-v2-eyebrow"><span className="cyber-v2-live-dot" /> DIGITAL SECURITY / RISK / INTELLIGENCE</div>
            <img className="cyber-v2-logo" src={brand.logoWhiteUrl} alt="LumeaCyber" />
            <div className="cyber-v2-overline">PROTECT YOUR DIGITAL WORLD</div>
            <h1>See beyond the<br /><em>surface.</em> Secure what<br />matters.</h1>
            <p className="cyber-v2-lede">Cybersecurity is more than technology. It is understanding what matters, where exposure exists, and how to make your organisation more resilient—one informed decision at a time.</p>
            <div className="cyber-v2-actions">
              <Link href="/contact?brand=cyber" className="cyber-v2-button-primary">Discuss your security needs <ArrowRight size={17}/></Link>
              <a href="#cyber-capabilities" className="cyber-v2-button-quiet">Explore our capabilities <ChevronRight size={16}/></a>
            </div>
            <div className="cyber-v2-trustline"><span><ShieldCheck size={15}/> Authorised by design</span><span><LockKeyhole size={15}/> Confidential by practice</span><span><Activity size={15}/> Practical by focus</span></div>
          </div>
          <div className="cyber-v2-visual-wrap">
            <div className="cyber-v2-visual">
              <div className="cyber-v2-visual-top"><span><i/> SECURITY PERSPECTIVE / 001</span><span>RISK IS CONNECTED</span></div>
              <img src="/images/lumeacyber-hero.webp" alt="Secure digital infrastructure and data centre environment" />
              <div className="cyber-v2-visual-shade" />
              <div className="cyber-v2-reticle cyber-v2-reticle-one" /><div className="cyber-v2-reticle cyber-v2-reticle-two" />
              <div className="cyber-v2-crosshair">+</div>
              <div className="cyber-v2-data-tag cyber-v2-tag-one"><span>01 / IDENTITY</span><strong>Who has access?</strong></div>
              <div className="cyber-v2-data-tag cyber-v2-tag-two"><span>02 / EXPOSURE</span><strong>Where are the gaps?</strong></div>
              <div className="cyber-v2-data-tag cyber-v2-tag-three"><span>03 / RESILIENCE</span><strong>What matters most?</strong></div>
              <div className="cyber-v2-visual-bottom"><span>UNDERSTAND THE ENVIRONMENT</span><span className="cyber-v2-wave"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></span><span>BUILD RESILIENCE</span></div>
            </div>
            <div className="cyber-v2-side-note"><span>SECURITY IS A CONTINUOUS PRACTICE</span><b>Clarity → Action → Resilience</b></div>
          </div>
        </div>
        <div className="cyber-v2-hero-foot"><span>CYBER RISK</span><span>SECURE TECHNOLOGY</span><span>RESPONSIBLE AI</span><span>HUMAN CAPABILITY</span></div>
      </section>

      <section className="cyber-v2-intro">
        <div className="cyber-v2-shell cyber-v2-intro-grid">
          <div><div className="cyber-v2-section-kicker">01 / THE LUMEACYBER APPROACH</div><h2>Security that starts<br/>with <em>understanding.</em></h2></div>
          <div className="cyber-v2-intro-body">
            <p className="cyber-v2-lead">LumeaCyber is LUMEA Group’s cybersecurity, AI and data science brand. We help organisations understand digital risk, make more informed technology decisions and build practical security capability.</p>
            <p>Every environment is different. We begin by understanding your context, then agree a clear scope and explain the options. Our focus is on useful insight, responsible practice and recommendations your people can act on.</p>
            <div className="cyber-v2-principle"><span>OUR PRINCIPLE</span><strong>Security should enable progress—not stand in its way.</strong></div>
          </div>
        </div>
      </section>

      <section className="cyber-v2-threat-section">
        <div className="cyber-v2-shell">
          <div className="cyber-v2-section-head"><div><div className="cyber-v2-section-kicker">02 / THE THREAT LANDSCAPE</div><h2>Digital risks are <em>connected.</em></h2></div><p>Modern risk rarely sits in one place. People, devices, applications, identities and information all form part of the same environment.</p></div>
          <div className="cyber-v2-threat-grid">
            {threats.map((t) => <article key={t.title} className="cyber-v2-threat-card"><div className="cyber-v2-iconbox"><t.icon size={21}/></div><div><h3>{t.title}</h3><p>{t.desc}</p></div><span className="cyber-v2-card-index">RISK / 0{threats.indexOf(t)+1}</span></article>)}
          </div>
          <div className="cyber-v2-threat-note"><ShieldAlert size={18}/><span>Awareness is the starting point. The right response depends on your organisation, systems, risk appetite and operating context.</span></div>
        </div>
      </section>

      <section id="cyber-capabilities" className="cyber-v2-capabilities">
        <div className="cyber-v2-shell">
          <div className="cyber-v2-section-head"><div><div className="cyber-v2-section-kicker">03 / WHAT WE DO</div><h2>Capability for a more<br/><em>resilient digital world.</em></h2></div><p>Focused support across cyber risk, security assessment, intelligent technology and the people who use it.</p></div>
          <div className="cyber-v2-cap-grid">
            {capabilities.map((c) => <article key={c.code} className="cyber-v2-cap-card"><div className="cyber-v2-cap-top"><span>{c.code}</span><c.icon size={23}/></div><h3>{c.title}</h3><p>{c.desc}</p><div className="cyber-v2-card-line"/></article>)}
          </div>
        </div>
      </section>

      <section className="cyber-v2-architecture">
        <div className="cyber-v2-shell cyber-v2-architecture-grid">
          <div className="cyber-v2-architecture-copy"><div className="cyber-v2-section-kicker">04 / DEFENCE IN DEPTH</div><h2>Look at the whole<br/><em>security picture.</em></h2><p>Strong security is not a single product or a one-time check. It comes from understanding how different parts of an organisation work together—and where improvements can make the greatest difference.</p><Link href="/contact?brand=cyber" className="cyber-v2-text-link">Talk through your environment <ArrowRight size={16}/></Link><div className="cyber-v2-architecture-stamp"><Network size={20}/><span>CONNECTED SYSTEMS<br/><b>CONNECTED RESPONSIBILITY</b></span></div></div>
          <div className="cyber-v2-layer-list">{layers.map((l)=><article key={l.n} className="cyber-v2-layer"><span className="cyber-v2-layer-number">{l.n}</span><div className="cyber-v2-layer-icon"><l.icon size={19}/></div><div><h3>{l.title}</h3><p>{l.desc}</p></div><span className="cyber-v2-layer-status"><i/> LAYER</span></article>)}</div>
        </div>
      </section>

      <section className="cyber-v2-learning">
        <div className="cyber-v2-shell cyber-v2-learning-grid">
          <div><div className="cyber-v2-section-kicker">05 / PEOPLE ARE PART OF THE DEFENCE</div><h2>Build skills.<br/><em>Build confidence.</em></h2><p>Technology alone cannot create a resilient organisation. People need the knowledge and confidence to recognise risk, make sound decisions and use digital systems responsibly.</p><Link href="/contact?brand=cyber" className="cyber-v2-button-primary">Explore learning partnerships <ArrowRight size={16}/></Link></div>
          <div className="cyber-v2-learning-panel"><div className="cyber-v2-terminal-head"><span><i/> LEARNING ENVIRONMENT</span><span>HUMAN + TECHNOLOGY</span></div><div className="cyber-v2-terminal-body"><div className="cyber-v2-terminal-symbol"><Terminal size={25}/></div><div className="cyber-v2-terminal-prompt">skills.build(<b>resilience</b>)</div><div className="cyber-v2-terminal-rule"/>{['Understand networks and systems','Recognise common attack patterns','Apply safer digital practices','Think critically about technology'].map((x,i)=><div className="cyber-v2-terminal-row" key={x}><span>0{i+1}</span><CheckCircle2 size={15}/>{x}</div>)}<div className="cyber-v2-terminal-foot">OUTPUT: PRACTICAL KNOWLEDGE / CONTINUOUS LEARNING</div></div></div>
        </div>
      </section>

      <section className="cyber-v2-process">
        <div className="cyber-v2-shell"><div className="cyber-v2-section-head"><div><div className="cyber-v2-section-kicker">06 / HOW WE WORK</div><h2>Disciplined process.<br/><em>Clear outcomes.</em></h2></div><p>We make the work understandable from the beginning: what is being considered, what is in scope, what will be delivered and what happens next.</p></div>
          <div className="cyber-v2-process-grid">{process.map(([n,t,d])=><article key={n}><span className="cyber-v2-process-num">{n}</span><div className="cyber-v2-process-mark"><i/></div><h3>{t}</h3><p>{d}</p></article>)}</div>
        </div>
      </section>

      <section className="cyber-v2-audience">
        <div className="cyber-v2-shell"><div className="cyber-v2-section-kicker">07 / WHO WE SUPPORT</div><h2>Designed around real<br/><em>operational needs.</em></h2><div className="cyber-v2-audience-grid">
          <article><Server size={22}/><h3>Businesses & organisations</h3><p>Leaders, IT managers and teams who need a clearer view of digital risk and a practical plan for improvement.</p></article>
          <article><Binary size={22}/><h3>Teams working with AI & data</h3><p>Organisations exploring AI and data science and wanting to consider security, privacy and responsible use from the outset.</p></article>
          <article><GraduationCap size={22}/><h3>Learners & institutions</h3><p>People starting or advancing in cybersecurity, and institutions looking to strengthen the way they teach it.</p></article>
        </div></div>
      </section>

      <section className="cyber-v2-commitments">
        <div className="cyber-v2-shell cyber-v2-commit-grid"><div><div className="cyber-v2-section-kicker">08 / TRUST & RESPONSIBILITY</div><h2>Good security work<br/>begins with <em>trust.</em></h2><p>We believe security engagements should be clear, authorised, proportionate and respectful of the people and systems involved.</p></div><ul>{['Written scope and authorisation before any security testing.','Confidential handling of findings and client information.','Plain-language reporting with prioritised, practical recommendations.','Honest limits: no assessment can promise that an organisation is completely secure.'].map(x=><li key={x}><CheckCircle2 size={18}/>{x}</li>)}</ul></div>
      </section>

      <section className="cyber-v2-faq"><div className="cyber-v2-shell"><div className="cyber-v2-section-kicker">09 / QUESTIONS & ANSWERS</div><h2>Clarity before you <em>begin.</em></h2><div className="cyber-v2-faq-inner"><Accordion items={brand.faqs} accentColor="#54E6D2" /></div></div></section>

      <section className="cyber-v2-final-cta"><div className="cyber-v2-cta-grid" aria-hidden="true"/><div className="cyber-v2-shell"><div className="cyber-v2-section-kicker">START WITH A CLEARER PICTURE</div><h2>Your security journey<br/>starts with a <em>conversation.</em></h2><p>Tell us what you are working on. We’ll listen, understand your needs and help identify a sensible next step.</p><div className="cyber-v2-actions"><Link href="/contact?brand=cyber" className="cyber-v2-button-primary">Talk to LumeaCyber <ArrowRight size={17}/></Link><Link href="/brands" className="cyber-v2-button-quiet">Explore LUMEA Group <ArrowRight size={16}/></Link></div><div className="cyber-v2-cta-foot"><span>LUMEACYBER / PROTECT YOUR DIGITAL WORLD</span><span>CYBERSECURITY · AI · DATA SCIENCE</span></div></div></section>
    </main>
  );
}
