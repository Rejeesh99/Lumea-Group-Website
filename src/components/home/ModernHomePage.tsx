import Link from 'next/link';
import type { CSSProperties } from 'react';
import {
  ArrowRight, ArrowUpRight, ShieldCheck, HeartPulse, Languages,
  Globe2, Cpu, Sparkles, CheckCircle2
} from 'lucide-react';
import { BRANDS, CONTACT_INFO, GROUP_SOLUTIONS } from '@/data/brands';
import { BrandOrbit } from '@/components/ui/BrandOrbit';

const brandOrder = ['cyber', 'nursing', 'skill', 'go'] as const;
const brandVisuals = {
  cyber: { image: '/images/home-cyber-infra.jpg', eyebrow: 'CYBERSECURITY · AI · DATA', description: 'Helping organisations understand digital risk and use technology with confidence.' },
  nursing: { image: '/images/home-nursing-digital.jpg', eyebrow: 'APP-BASED NURSING LEARNING', description: 'Supporting nursing learners and professionals through accessible digital learning.' },
  skill: { image: '/images/home-skill-study.jpg', eyebrow: 'LANGUAGES · PROFESSIONAL SKILLS', description: 'Building practical communication and career skills for a connected world.' },
  go: { image: '/images/home-global-horizons.jpg', eyebrow: 'GLOBAL EDUCATION', description: 'Helping students and families make informed decisions about international study.' },
};
const brandLogoAssets: Record<string, string> = { cyber: '/logos/lumea-cyber-crop.png', nursing: '/logos/lumea-nursing-crop.png', skill: '/logos/lumea-skill-crop.png', go: '/logos/lumea-go-crop.png' };
const capabilityIcons = [ShieldCheck, Cpu, HeartPulse];
const brandIcons = { cyber: ShieldCheck, nursing: HeartPulse, skill: Languages, go: Globe2 };

export default function ModernHomePage() {
  return (
    <div className="lumea-redesign">
      <section className="redesign-hero">
        <div className="redesign-hero-glow" aria-hidden="true" />
        <div className="redesign-shell redesign-hero-grid">
          <div className="redesign-hero-copy">
            <div className="redesign-eyebrow redesign-eyebrow-light"><span /> KOCHI, INDIA · BUILT FOR A CONNECTED WORLD</div>
            <h1>Technology with purpose.<br /><span>Progress with people.</span></h1>
            <p className="redesign-hero-lede">LUMEA brings together technology, cybersecurity and learning businesses to create practical opportunities for organisations and people to move forward with confidence.</p>
            <div className="redesign-actions">
              <a href="#our-brands" className="redesign-button redesign-button-primary">Explore our brands <ArrowRight size={17} /></a>
              <Link href="/about" className="redesign-button redesign-button-ghost">Discover LUMEA <ArrowUpRight size={16} /></Link>
            </div>
            <div className="redesign-proof-row">
              <span><strong>04</strong> specialist brands</span>
              <i />
              <span><strong>01</strong> connected group</span>
              <i />
              <span>People-first progress</span>
            </div>
          </div>
          <div className="redesign-hero-visual" aria-label="Four areas of LUMEA Group expertise">
            <div className="redesign-visual-main">
              <img src="/images/home-ai-innovation.jpg" alt="Digital innovation and technology" />
              <div className="redesign-visual-caption"><span>Ideas into impact</span><strong>Built around real-world needs.</strong></div>
            </div>
            <div className="redesign-visual-tile redesign-tile-nursing"><img src="/images/home-nursing-digital.jpg" alt="Nursing professional using digital learning resources" /><span>Healthcare learning</span></div>
            <div className="redesign-visual-tile redesign-tile-global"><img src="/images/home-global-horizons.jpg" alt="Global education and university campus" /><span>Global opportunities</span></div>
            <div className="redesign-visual-stamp"><Sparkles size={17} /><span>One group.<br />Many possibilities.</span></div>
          </div>
        </div>
        <div className="redesign-scroll-note"><span /> SCROLL TO EXPLORE</div>
      </section>

      <section className="redesign-intro-section">
        <div className="redesign-shell redesign-intro-grid">
          <div>
            <div className="redesign-eyebrow">A CONNECTED GROUP OF BUSINESSES</div>
            <h2>Different expertise.<br /><span>One shared purpose.</span></h2>
          </div>
          <div className="redesign-intro-copy">
            <p>LUMEA brings together four specialist brands across cybersecurity and AI, app-based nursing learning, professional skills and global education guidance.</p>
            <p>Each brand has its own expertise and community. Together, they create useful pathways for organisations, learners, professionals and families.</p>
            <Link href="/about" className="redesign-text-link">Get to know LUMEA <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="redesign-orbit-section"><div className="redesign-shell"><div className="redesign-orbit-heading"><div className="redesign-eyebrow redesign-eyebrow-light">THE LUMEA ECOSYSTEM</div><h2>Four specialist brands.<br /><span>Connected by one vision.</span></h2><p>Select a brand to explore how each specialist team contributes to the LUMEA Group.</p></div><BrandOrbit /></div></section>

      <section id="our-brands" className="redesign-brands-section">
        <div className="redesign-shell">
          <div className="redesign-section-heading">
            <div><div className="redesign-eyebrow">OUR OPERATING BRANDS</div><h2>Four brands.<br /><span>Distinct ways to make a difference.</span></h2></div>
            <p>Explore the specialist businesses that make up LUMEA Group. Each has a clear focus, a distinct identity and a shared commitment to useful outcomes.</p>
          </div>
          <div className="redesign-brand-grid">
            {brandOrder.map((id, index) => {
              const brand = BRANDS[id];
              const visual = brandVisuals[id];
              const Icon = brandIcons[id];
              return (
                <Link href={`/brands/${brand.slug}`} className={`redesign-brand-card redesign-brand-card-${id}`} key={id} style={{ '--brand-accent': brand.accentColor } as CSSProperties}>
                  <div className="redesign-brand-image"><img src={visual.image} alt={visual.eyebrow} /><span className="redesign-card-number">0{index + 1}</span><span className="redesign-card-arrow"><ArrowUpRight size={19} /></span></div>
                  <div className="redesign-brand-content">
                    <div className="redesign-brand-topline"><span className="redesign-brand-icon"><Icon size={17} /></span><span>{visual.eyebrow}</span></div>
                    <span className={`redesign-brand-logo-lockup redesign-brand-logo-lockup-${id}`}><img className={`redesign-brand-logo redesign-brand-logo-${id}`} src={brandLogoAssets[id]} alt={brand.name} /><sup aria-label="Trademark">™</sup></span>
                    <h3>{brand.tagline}</h3>
                    <p>{visual.description}</p>
                    <span className="redesign-card-link">Explore {brand.name} <ArrowRight size={15} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="redesign-capabilities">
        <div className="redesign-shell">
          <div className="redesign-section-heading redesign-heading-light">
            <div><div className="redesign-eyebrow redesign-eyebrow-light">WHAT WE BRING TOGETHER</div><h2>Capability that connects<br /><span>technology and people.</span></h2></div>
            <p>Our work is shaped by practical needs: safer digital operations, thoughtful technology and learning that helps people progress.</p>
          </div>
          <div className="redesign-capability-grid">
            {GROUP_SOLUTIONS.map((solution, index) => {
              const Icon = capabilityIcons[index] || CheckCircle2;
              return <Link href={`/solutions/${solution.slug}`} key={solution.id} className="redesign-capability-card">
                <span className="redesign-capability-icon"><Icon size={22} /></span>
                <span className="redesign-capability-index">0{index + 1} / CAPABILITY</span>
                <h3>{solution.title}</h3>
                <p>{solution.shortDesc}</p>
                <span className="redesign-capability-link">Explore capability <ArrowUpRight size={15} /></span>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="redesign-values">
        <div className="redesign-shell redesign-values-grid">
          <div className="redesign-values-image"><img src="/images/home-skill-study.jpg" alt="Learners working together and sharing knowledge" /><div className="redesign-values-note">Technology creates opportunity.<br /><strong>People bring it to life.</strong></div></div>
          <div className="redesign-values-copy">
            <div className="redesign-eyebrow">THE LUMEA APPROACH</div>
            <h2>Progress should feel<br /><span>human, useful and clear.</span></h2>
            <p>We believe good technology should solve meaningful problems, and good learning should help people apply what they know. That belief connects every LUMEA business.</p>
            <ul><li><CheckCircle2 size={18} /> Clear, responsible and transparent work</li><li><CheckCircle2 size={18} /> Practical solutions shaped around real needs</li><li><CheckCircle2 size={18} /> People, privacy and trust at the centre</li></ul>
            <Link href="/about" className="redesign-button redesign-button-dark">Our purpose and principles <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="redesign-contact">
        <div className="redesign-shell redesign-contact-inner">
          <div><div className="redesign-eyebrow redesign-eyebrow-light">START A CONVERSATION</div><h2>Have a goal in mind?<br /><span>Let’s find a way forward.</span></h2><p>Tell us what you are working towards. We’ll help you find the right LUMEA team to speak with.</p></div>
          <div className="redesign-contact-actions"><Link href="/contact" className="redesign-button redesign-button-primary">Talk to our team <ArrowRight size={17} /></Link><a href={`mailto:${CONTACT_INFO.email}`} className="redesign-contact-email">{CONTACT_INFO.email}</a><span>{CONTACT_INFO.location}</span></div>
        </div>
      </section>
    </div>
  );
}
