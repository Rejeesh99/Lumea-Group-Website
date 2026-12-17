import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity, AlertCircle, ArrowRight, BookOpen, CheckCircle2, GraduationCap,
  HeartHandshake, HeartPulse, Stethoscope, Users, ShieldCheck, Sparkles,
} from 'lucide-react';
import { BRANDS } from '@/data/brands';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'LumeaNursing — App-Based Nursing Learning Platform',
  description: 'An app-based nursing learning platform with digital resources and clinical learning support for nursing students and professionals.',
};

const solutionIcons = [BookOpen, Stethoscope, GraduationCap, Users];
const reasons = [
  { icon: ShieldCheck, title: 'Trusted Care', text: 'Learning resources designed around responsible, supportive healthcare education.' },
  { icon: HeartHandshake, title: 'Skilled Professionals', text: 'Support for students and practising nurses as they strengthen their knowledge.' },
  { icon: Activity, title: 'Better Outcomes', text: 'Build confidence through accessible learning and practical knowledge refreshers.' },
  { icon: Users, title: 'Community Focus', text: 'A learning ecosystem for students, nurses, colleges and healthcare institutions.' },
];

export default function LumeaNursingPage() {
  const brand = BRANDS.nursing;

  return (
    <div className="brand-theme brand-theme--nursing nursing-page">
      <section className="nursing-hero">
        <div className="nursing-hero-copy">
          <div className="nursing-brand-lockup"><span className="logo-trademark"><img src={brand.logoWhiteUrl} alt="LumeaNursing" /></span></div>
          <span className="nursing-kicker"><HeartPulse size={16} /> APP-BASED NURSING LEARNING</span>
          <h1>Better nursing education, <span>built with care.</span></h1>
          <p>Empowering nursing students with modern digital tools and an app-based learning platform.</p>
          <Link href="/contact?brand=nursing" className="nursing-button">
            Explore LumeaNursing <ArrowRight size={17} />
          </Link>
          <div className="nursing-hero-note"><span /> Learning that supports those who care.</div>
        </div>
        <div className="nursing-hero-visual">
          <div className="nursing-image-glow" />
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=88"
            alt="Healthcare professional using a digital device"
          />
          <div className="nursing-image-badge"><HeartPulse size={18} /><span>Care meets<br /><strong>technology</strong></span></div>
        </div>
      </section>



      <section className="nursing-image-gallery" aria-label="Nursing learning in practice">
        <figure><img src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85" alt="Healthcare professional reviewing clinical information" /><figcaption>Clinical knowledge</figcaption></figure>
        <figure><img src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" alt="Nursing professional supporting a patient" /><figcaption>Patient-centred care</figcaption></figure>
        <figure><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85" alt="Healthcare team learning together" /><figcaption>Learning together</figcaption></figure>
      </section>

      <section className="nursing-section nursing-solutions" id="services">
        <div className="nursing-section-heading">
          <span>LEARN • GROW • CARE</span>
          <h2>Our Nursing Solutions</h2>
          <p>Digital learning resources designed to support nursing knowledge and professional development.</p>
        </div>
        <div className="nursing-solution-grid">
          {brand.services.slice(0, 4).map((service, index) => {
            const Icon = solutionIcons[index] || BookOpen;
            return (
              <article className="nursing-solution-card" key={service.id}>
                <span className="nursing-icon"><Icon size={25} /></span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <StatusBadge status={service.status} note={service.statusNote} className="nursing-status" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="nursing-section nursing-why">
        <div className="nursing-section-heading">
          <span>WHY CHOOSE LUMEANURSING?</span>
          <h2>Learning with purpose. Care with confidence.</h2>
        </div>
        <div className="nursing-reason-grid">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article className="nursing-reason-card" key={title}>
              <span className="nursing-icon"><Icon size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="nursing-community">
        <div className="nursing-community-copy">
          <span className="nursing-kicker"><HeartPulse size={16} /> BETTER LEARNING, BETTER CARE</span>
          <h2>Together for Better Health</h2>
          <p>Join our mission to improve healthcare education through accessible, thoughtful app-based learning.</p>
          <Link href="/contact?brand=nursing" className="nursing-button nursing-button-light">
            Learn More <ArrowRight size={17} />
          </Link>
        </div>
        <div className="nursing-pulse-art" aria-hidden="true">
          <div className="nursing-pulse-orb" />
          <svg viewBox="0 0 560 180" preserveAspectRatio="none">
            <path d="M0 100 H125 L155 100 L178 72 L205 132 L232 20 L260 154 L286 100 H340 L365 100 L390 80 L415 118 L440 100 H560" />
          </svg>
          <span className="pulse-plus pulse-plus-one">+</span>
          <span className="pulse-plus pulse-plus-two">+</span>
        </div>
      </section>

      <section className="nursing-notice">
        <div className="nursing-notice-icon"><AlertCircle size={21} /></div>
        <div>
          <h3>Learning &amp; Professional Notice</h3>
          <p>LumeaNursing is an app-based learning platform providing supplementary nursing learning resources. It does not replace accredited nursing programmes or supervised clinical practice, grant nursing licences or registration, or guarantee employment.</p>
        </div>
      </section>

      <section className="nursing-section nursing-learning">
        <div className="nursing-section-heading">
          <span>WHO WE SUPPORT</span>
          <h2>Supporting the Nursing Community</h2>
        </div>
        <div className="nursing-audience-grid">
          {brand.targetAudiences.map((audience) => (
            <article className="nursing-audience-card" key={audience.title}>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
              <ul>{audience.points.map((point) => <li key={point}><CheckCircle2 size={16} />{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="nursing-section nursing-faq">
        <div className="nursing-section-heading">
          <span>CLARITY &amp; GUIDANCE</span>
          <h2>Frequently Asked Questions</h2>
        </div>
        <Accordion items={brand.faqs} accentColor="#0D9488" />
      </section>

      <section className="nursing-final-cta">
        <Sparkles size={22} />
        <h2>Empowering those who care.</h2>
        <p>Connect with the LumeaNursing team to learn about app access, available learning resources and institutional enquiries.</p>
        <Link href="/contact?brand=nursing" className="nursing-button">Connect with LumeaNursing <ArrowRight size={17} /></Link>
      </section>
    </div>
  );
}
