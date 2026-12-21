import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, Globe2, GraduationCap, Compass, FileCheck2, Wallet,
  Plane, ShieldCheck, Users, MapPin, BookOpen, ClipboardList, HeartHandshake,
  CheckCircle2, Sparkles, Languages, Building2
} from 'lucide-react';
import { BRANDS } from '@/data/brands';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Accordion } from '@/components/ui/Accordion';
import { BrandPhoto } from '@/components/ui/BrandPhoto';

export const metadata: Metadata = {
  title: 'LumeaGo — Study Beyond Borders',
  description: 'Student-first international education guidance, university and course exploration, application support and pre-departure preparation.',
};

const journeyIcons = [Compass, FileCheck2, GraduationCap, Plane];
const journeyLabels = [
  ['01', 'Discover your direction', 'Start with your interests, academic background, preferred subjects and longer-term goals.'],
  ['02', 'Build a realistic plan', 'Explore suitable destinations, institutions, entry requirements, costs and timelines.'],
  ['03', 'Prepare your applications', 'Organise application materials and receive structured guidance through the submission process.'],
  ['04', 'Get ready for the next step', 'Understand offer-related decisions and prepare for the practicalities of studying overseas.'],
];

const destinationThemes = [
  { name: 'Germany', detail: 'Explore programmes, language expectations, admission routes and realistic living costs.', icon: Languages },
  { name: 'United Kingdom', detail: 'Understand course options, entry criteria, tuition considerations and application timelines.', icon: GraduationCap },
  { name: 'Europe & beyond', detail: 'Compare suitable international study destinations against your academic and personal priorities.', icon: Globe2 },
];

const principles = [
  { icon: ShieldCheck, title: 'Honest guidance', text: 'Clear information, realistic expectations and no promises of guaranteed admission or visas.' },
  { icon: Wallet, title: 'Financial clarity', text: 'Discuss tuition, living costs and funding considerations before making major decisions.' },
  { icon: Users, title: 'Family-aware support', text: 'Keep students and families informed with a considered, approachable guidance process.' },
];

export default function LumeaGoPage() {
  const brand = BRANDS.go;

  return (
    <main className="brand-theme brand-theme--go go-page">
      <section className="go-hero" id="top">
        <div className="go-hero-orbit go-hero-orbit--one" />
        <div className="go-hero-orbit go-hero-orbit--two" />
        <div className="go-hero-inner">
          <div className="go-hero-copy">
            <span className="go-eyebrow"><span /> GLOBAL EDUCATION GUIDANCE</span>
            <div className="go-wordmark go-wordmark--hero" role="img" aria-label="LumeaGo">
              <img src={brand.markUrl} alt="" aria-hidden="true" className="go-wordmark__mark" />
              <img src="/logos/lumea-go-wordmark.svg" alt="LumeaGo — Study Beyond Borders" className="go-wordmark__type" />
            </div>
            <h1>Study beyond borders.<br /><em>Move forward</em> with clarity.</h1>
            <p className="go-hero-lede">{brand.lede}</p>
            <div className="go-hero-actions">
              <Link href="/contact?brand=go" className="go-button">Plan your next step <ArrowRight size={17} /></Link>
              <a href="#journey" className="go-link-button">Explore our approach <ArrowRight size={16} /></a>
            </div>
            <div className="go-hero-trust"><span><ShieldCheck size={15} /> Student-first guidance</span><span><Globe2 size={15} /> Global outlook</span></div>
          </div>
          <div className="go-hero-visual">
            <BrandPhoto src="/images/go-campus-hero.jpg" alt="University campus and learning environment" label="Your next chapter starts with a clear plan" accent="#38BDF8" className="go-hero-photo" />
            <div className="go-visual-card"><span className="go-visual-card-icon"><Compass size={20} /></span><div><small>YOUR JOURNEY</small><strong>Ambition to opportunity</strong></div><ArrowRight size={18} /></div>
            <div className="go-visual-coordinate">GLOBAL PATHWAYS / L-GO 01</div>
          </div>
        </div>
        <div className="go-hero-bottom"><span>THOUGHTFUL ADVICE</span><span>REALISTIC PREPARATION</span><span>CONFIDENT DECISIONS</span></div>
      </section>

      <section className="go-intro" id="about">
        <div className="go-section-label">01 / A BETTER WAY TO PLAN</div>
        <div className="go-intro-grid">
          <h2>Big ambitions deserve <em>clear guidance.</em></h2>
          <div><p>{brand.overview}</p><p>Every student's journey is different. We help you ask the right questions, compare options carefully and understand the steps involved before committing to a destination or institution.</p></div>
        </div>
        <div className="go-principle-grid">
          {principles.map(({icon:Icon,title,text},i)=><article key={title}><span className="go-card-index">0{i+1}</span><Icon size={24}/><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="go-destinations" id="destinations">
        <div className="go-section-heading">
          <span className="go-section-label">02 / EXPLORE YOUR OPTIONS</span>
          <h2>Find a destination that<br /><em>fits your future.</em></h2>
          <p>Start with your goals, not a sales pitch. Explore study destinations through the lens of course suitability, entry requirements, budget and personal readiness.</p>
        </div>
        <div className="go-destination-grid">
          {destinationThemes.map(({name,detail,icon:Icon},i)=><article key={name}><div className="go-destination-top"><span>DESTINATION / 0{i+1}</span><Icon size={25}/></div><h3>{name}</h3><p>{detail}</p><Link href="/contact?brand=go">Discuss your options <ArrowRight size={15}/></Link></article>)}
        </div>
        <p className="go-destination-note">Destination guidance is tailored to the student's profile. Institution-specific partnerships and admissions arrangements are confirmed individually and are not implied by this overview.</p>
      </section>

      <section className="go-services" id="services">
        <div className="go-section-heading go-section-heading--light">
          <span className="go-section-label">03 / HOW WE CAN HELP</span>
          <h2>Practical support, <em>step by step.</em></h2>
          <p>From the first profile conversation to preparing for departure, our guidance is designed to make a complex process easier to understand.</p>
        </div>
        <div className="go-service-grid">
          {brand.services.map((s,i)=><article key={s.id}><div className="go-service-top"><span>0{i+1} / SUPPORT</span><StatusBadge status={s.status} note={s.statusNote}/></div><h3>{s.name}</h3><p>{s.description}</p>{s.statusNote&&<small>{s.statusNote}</small>}</article>)}
        </div>
      </section>

      <section className="go-journey" id="journey">
        <div className="go-journey-heading"><span className="go-section-label">04 / THE LUMEAGO JOURNEY</span><h2>Four considered steps.<br /><em>One clearer direction.</em></h2><p>A structured process helps students and families understand what comes next and make informed decisions along the way.</p></div>
        <div className="go-journey-list">
          {journeyLabels.map(([number,title,description],i)=>{const Icon=journeyIcons[i];return <article key={number}><span className="go-journey-number">{number}</span><span className="go-journey-icon"><Icon size={22}/></span><div><h3>{title}</h3><p>{description}</p></div><ArrowRight className="go-journey-arrow" size={20}/></article>})}
        </div>
      </section>

      <section className="go-audience" id="who-we-support">
        <div className="go-section-heading"><span className="go-section-label">05 / WHO WE SUPPORT</span><h2>A journey shared by <em>students and families.</em></h2><p>Good decisions happen when the people involved have the information and space they need to move forward with confidence.</p></div>
        <div className="go-audience-grid">
          {brand.targetAudiences.map((aud,i)=><article key={aud.title}><span className="go-audience-number">0{i+1}</span><h3>{aud.title}</h3><p>{aud.description}</p><ul>{aud.points.map(point=><li key={point}><CheckCircle2 size={15}/>{point}</li>)}</ul></article>)}
        </div>
      </section>

      <section className="go-ethics">
        <div className="go-ethics-icon"><ShieldCheck size={29}/></div>
        <div><span className="go-section-label">06 / OUR COMMITMENT</span><h2>Advice you can <em>make decisions with.</em></h2><p>LumeaGo does not guarantee university admission, visa approval, scholarships or employment. Admission and immigration decisions are made by the relevant institutions and authorities. We focus on transparent guidance, realistic preparation and respectful handling of student information.</p></div>
        <div className="go-ethics-stamp">STUDENT<br/>FIRST</div>
      </section>

      <section className="go-faq" id="faq">
        <div className="go-faq-heading"><span className="go-section-label">07 / CLARITY & TRANSPARENCY</span><h2>Questions worth<br /><em>asking first.</em></h2><p>Understand the role of guidance and what to consider before beginning your international education journey.</p></div>
        <div className="go-faq-content"><Accordion items={brand.faqs} accentColor="#38BDF8"/></div>
      </section>

      <section className="go-final-cta" id="contact">
        <div className="go-cta-glow"/>
        <span className="go-section-label">YOUR NEXT CHAPTER STARTS HERE</span>
        <Globe2 size={30}/>
        <h2>Make your next move<br /><em>with confidence.</em></h2>
        <p>Tell us what you hope to study and where you hope to go. We can help you explore the questions, options and practical steps ahead.</p>
        <Link href="/contact?brand=go" className="go-button">Talk to LumeaGo <ArrowRight size={17}/></Link>
        <span className="go-cta-foot">LUMEAGO™ / STUDY BEYOND BORDERS</span>
      </section>
    </main>
  );
}
