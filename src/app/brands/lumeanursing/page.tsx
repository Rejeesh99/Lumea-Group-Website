import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Activity, ArrowRight, BookOpen, Brain, CheckCircle2, ClipboardCheck,
  GraduationCap, HeartHandshake, HeartPulse, Laptop, Lightbulb, ShieldCheck, Glasses,
  Stethoscope, Users, Video, Building2,
} from 'lucide-react';
import { BRANDS } from '@/data/brands';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'LumeaNursing — App-Based Nursing Learning Platform',
  description: 'Accessible app-based nursing learning resources for students, practising nurses, educators and healthcare institutions.',
};

const pillars = [
  { icon: BookOpen, number: '01', title: 'Learn with clarity', text: 'Approachable learning resources that help make complex nursing concepts easier to understand and revisit.' },
  { icon: Brain, number: '02', title: 'Strengthen clinical thinking', text: 'Case-led learning and knowledge checks that encourage thoughtful decisions and deeper understanding.' },
  { icon: HeartHandshake, number: '03', title: 'Grow with confidence', text: 'A supportive learning journey for students and practising professionals at different stages of their careers.' },
];

const learningFormats = [
  { icon: Video, title: 'Guided learning resources', text: 'Clear, structured learning material to revisit important nursing concepts at your own pace.' },
  { icon: ClipboardCheck, title: 'Knowledge checks', text: 'Practice-oriented activities that help learners review understanding and identify topics to strengthen.' },
  { icon: Activity, title: 'Clinical scenarios', text: 'Scenario-led learning that encourages observation, prioritisation and considered clinical reasoning.' },
  { icon: Laptop, title: 'App-based access', text: 'A digital learning experience designed to make supplementary resources easier to access across your day.' },
];

const audiences = [
  { icon: GraduationCap, title: 'Nursing students', text: 'Build a stronger foundation, revisit key concepts and support your academic learning journey.' },
  { icon: Stethoscope, title: 'Practising nurses', text: 'Refresh professional knowledge and continue learning alongside the demands of practice.' },
  { icon: Building2, title: 'Colleges & institutions', text: 'Explore digital learning support that can complement teaching, faculty guidance and existing programmes.' },
];

const resourceTopics = ['Foundational nursing concepts', 'Clinical reasoning & case learning', 'Medication and dosage knowledge', 'Patient communication & care', 'Professional ethics and documentation', 'Continuing knowledge development'];

export default function LumeaNursingPage() {
  const brand = BRANDS.nursing;

  return (
    <main className="brand-theme brand-theme--nursing nursing-page">
      <section className="nursing-hero" id="top">
        <div className="nursing-hero-copy">
          <div className="nursing-brand-lockup"><span className="logo-trademark"><img src={brand.logoUrl} alt="LumeaNursing" /></span></div>
          <span className="nursing-kicker"><HeartPulse size={15} /> LEARNING FOR THE PEOPLE WHO CARE</span>
          <h1>Learn with purpose.<br /><span>Care with confidence.</span></h1>
          <p>LumeaNursing is an app-based learning platform created to support nursing students and professionals with accessible knowledge, thoughtful learning resources and a stronger connection between theory and practice.</p>
          <div className="nursing-hero-actions">
            <Link href="/contact?brand=nursing" className="nursing-button">Connect with our team <ArrowRight size={17} /></Link>
            <a href="#learning" className="nursing-text-link">Explore the learning experience <ArrowRight size={16} /></a>
          </div>
          <div className="nursing-hero-note"><span /> Supporting learning. Respecting the work of care.</div>
        </div>
        <div className="nursing-hero-visual">
          <div className="nursing-hero-frame" />
          <img src="/images/home-nursing-digital.jpg" alt="Nursing professional reviewing digital clinical information" />
          <div className="nursing-hero-float nursing-hero-float--top"><HeartPulse size={19} /><span>Knowledge<br /><strong>with compassion</strong></span></div>
          <div className="nursing-hero-float nursing-hero-float--bottom"><span className="nursing-float-dot" /> App-based learning</div>
          <div className="nursing-hero-index">L / N <span>01 — 04</span></div>
        </div>
      </section>

      <section className="nursing-intro-strip">
        <span>THE LUMEANURSING APPROACH</span>
        <p>Supporting the people behind better care — through learning that is accessible, thoughtful and centred on professional growth.</p>
        <a href="#purpose" aria-label="Discover our purpose"><ArrowRight size={20} /></a>
      </section>

      <section className="nursing-section nursing-purpose" id="purpose">
        <div className="nursing-section-heading nursing-section-heading--left">
          <span>01 / OUR PURPOSE</span>
          <h2>Better learning helps build <em>better care.</em></h2>
          <p>We believe nursing education should keep evolving while remaining grounded in compassion, responsibility and professional standards. LumeaNursing brings supplementary learning support closer to the people who make a difference every day.</p>
        </div>
        <div className="nursing-pillar-grid">
          {pillars.map(({ icon: Icon, number, title, text }) => (
            <article className="nursing-pillar-card" key={number}>
              <div className="nursing-card-top"><span>{number}</span><Icon size={23} /></div>
              <h3>{title}</h3><p>{text}</p><div className="nursing-card-rule" />
            </article>
          ))}
        </div>
      </section>

      <section className="nursing-learning-showcase" id="learning">
        <div className="nursing-showcase-image">
          <img src="/images/nursing-clinical-lab.jpg" alt="Clinical learning environment for nursing students" />
          <div className="nursing-showcase-caption"><span>LEARNING IN CONTEXT</span><strong>From understanding<br />to application.</strong></div>
        </div>
        <div className="nursing-showcase-copy">
          <span className="nursing-kicker">02 / THE LEARNING EXPERIENCE</span>
          <h2>Make space for learning, wherever the day takes you.</h2>
          <p>Designed around the realities of nursing study and professional life, the platform brings supplementary learning resources into a clear digital experience.</p>
          <div className="nursing-format-list">
            {learningFormats.map(({ icon: Icon, title, text }, index) => (
              <article className="nursing-format-item" key={title}>
                <span className="nursing-format-icon"><Icon size={21} /></span>
                <div><span className="nursing-format-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nursing-section nursing-solutions" id="solutions">
        <div className="nursing-section-heading">
          <span>03 / OUR FOCUS AREAS</span>
          <h2>Learning support for every step forward.</h2>
          <p>Explore the broad areas LumeaNursing is focused on. Specific modules and availability may vary as the platform develops.</p>
        </div>
        <div className="nursing-solution-grid">
          {brand.services.slice(0, 4).map((service, index) => {
            const icons = [BookOpen, Stethoscope, GraduationCap, Users];
            const Icon = icons[index] || BookOpen;
            return <article className="nursing-solution-card" key={service.id}>
              <span className="nursing-icon"><Icon size={24} /></span>
              <span className="nursing-solution-index">FOCUS / 0{index + 1}</span>
              <h3>{service.name}</h3><p>{service.description}</p>
              <StatusBadge status={service.status} note={service.statusNote} className="nursing-status" />
            </article>;
          })}
        </div>
      </section>

      <section className="nursing-vr-study" id="vr-learning">
        <div className="nursing-vr-visual">
          <img src="/images/nursing-clinical-lab.jpg" alt="Clinical simulation learning environment for nursing students" />
          <div className="nursing-vr-overlay"><Glasses size={30} /><span>IMMERSIVE<br />CLINICAL LEARNING</span></div>
        </div>
        <div className="nursing-vr-copy">
          <span className="nursing-kicker">03 / IMMERSIVE NURSING STUDY</span>
          <h2>Step inside the learning experience with <em>VR study.</em></h2>
          <p>Virtual reality can bring nursing concepts into an immersive, interactive environment. Learners can explore simulated ward settings, observe clinical situations and practise structured decision-making in a guided learning context.</p>
          <div className="nursing-vr-points">
            <article><span>01</span><div><h3>Explore virtual ward environments</h3><p>Become familiar with simulated patient-care settings, equipment layouts and clinical workflows.</p></div></article>
            <article><span>02</span><div><h3>Learn through scenario-based practice</h3><p>Work through guided situations such as patient observation, prioritisation and emergency-response concepts.</p></div></article>
            <article><span>03</span><div><h3>Reflect and build clinical confidence</h3><p>Review choices and learning points in a safe educational setting, alongside faculty guidance.</p></div></article>
          </div>
          <p className="nursing-vr-note">VR learning is an educational supplement and does not replace supervised clinical placements or hands-on skills training. Contact the LumeaNursing team to confirm available modules and access arrangements.</p>
        </div>
      </section>

      <section className="nursing-standards">
        <div className="nursing-standards-copy">
          <span className="nursing-kicker">04 / RESPONSIBLE BY DESIGN</span>
          <h2>Care, quality and professional standards — always in focus.</h2>
          <p>Healthcare learning carries responsibility. Our approach places patient-centred thinking, professional ethics, respect for established standards and continuous improvement at the heart of the learning experience.</p>
          <ul>
            <li><CheckCircle2 size={17} /> Patient-centred learning principles</li>
            <li><CheckCircle2 size={17} /> Respect for professional ethics and standards</li>
            <li><CheckCircle2 size={17} /> A commitment to accessible knowledge</li>
          </ul>
        </div>
        <div className="nursing-standards-visual">
          <img src="/images/nursing-platform-hero.jpg" alt="Nurse providing attentive patient-centred support" />
          <div className="nursing-standards-seal"><ShieldCheck size={31} /><span>LEARN<br />RESPONSIBLY</span></div>
        </div>
      </section>

      <section className="nursing-section nursing-audience-section" id="who-we-support">
        <div className="nursing-section-heading">
          <span>05 / WHO WE SUPPORT</span>
          <h2>A shared commitment to better nursing.</h2>
          <p>Different roles. Different learning needs. One commitment to strengthening knowledge and supporting the nursing community.</p>
        </div>
        <div className="nursing-audience-grid">
          {audiences.map(({ icon: Icon, title, text }, index) => <article className="nursing-audience-card" key={title}>
            <span className="nursing-audience-number">0{index + 1}</span><Icon size={26} /><h3>{title}</h3><p>{text}</p>
            <a href="#contact">Explore partnership <ArrowRight size={15} /></a>
          </article>)}
        </div>
      </section>

      <section className="nursing-knowledge" id="resources">
        <div className="nursing-knowledge-heading">
          <span className="nursing-kicker">07 / KNOWLEDGE & INSIGHT</span>
          <h2>Keep curiosity<br /><em>in your care journey.</em></h2>
          <p>A growing knowledge space can help learners stay connected to important topics, professional conversations and the wider world of nursing.</p>
        </div>
        <div className="nursing-topic-cloud">
          {resourceTopics.map((topic, index) => <div className="nursing-topic" key={topic}><span>0{index + 1}</span>{topic}<ArrowRight size={16} /></div>)}
          <p className="nursing-topic-note"><Lightbulb size={17} /> Resource topics are an editorial direction for future knowledge content, not a claim that every resource is currently published.</p>
        </div>
      </section>


      <section className="nursing-learning-pathway" id="pathway">
        <div className="nursing-pathway-heading">
          <span className="nursing-kicker">03 / A CLEARER LEARNING JOURNEY</span>
          <h2>Small steps.<br /><em>Stronger understanding.</em></h2>
          <p>A supportive learning rhythm can help learners move from first exposure to confident recall. LumeaNursing is designed to complement classroom teaching, guided practice and ongoing professional development.</p>
        </div>
        <div className="nursing-pathway-steps">
          {[
            ['01','Discover','Explore a topic and build an understanding of the essential concepts.'],
            ['02','Understand','Use visual explanations and structured learning resources to connect ideas.'],
            ['03','Apply','Work through clinical scenarios that encourage safe reasoning and reflection.'],
            ['04','Revisit','Return to key knowledge areas and identify where further learning may help.'],
          ].map(([number,title,text]) => <article className="nursing-pathway-step" key={number}>
            <span>{number}</span><div className="nursing-pathway-marker" /><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>
      </section>

      <section className="nursing-institution" id="institutions">
        <div className="nursing-institution-image">
          <img src="/images/home-nursing-digital.jpg" alt="Nursing educators and learners collaborating in a clinical education setting" />
          <div className="nursing-image-stamp"><Users size={22} /><span>LEARNING<br />TOGETHER</span></div>
        </div>
        <div className="nursing-institution-copy">
          <span className="nursing-kicker">06 / FOR EDUCATORS & INSTITUTIONS</span>
          <h2>Learning resources that complement the classroom.</h2>
          <p>Nursing colleges, educators and healthcare learning teams can explore how digital resources may support teaching, reinforce important concepts and encourage independent study.</p>
          <div className="nursing-institution-points">
            <div><CheckCircle2 size={18} /><span><strong>Teaching support</strong> — supplementary resources that sit alongside faculty-led learning.</span></div>
            <div><CheckCircle2 size={18} /><span><strong>Flexible access</strong> — digital learning that can be revisited beyond scheduled sessions.</span></div>
            <div><CheckCircle2 size={18} /><span><strong>Partner conversations</strong> — discuss learning needs, resource priorities and potential collaboration.</span></div>
          </div>
          <Link href="/contact?brand=nursing&enquiry=institution" className="nursing-button">Discuss an institutional partnership <ArrowRight size={17} /></Link>
        </div>
      </section>
\n      <section className="nursing-notice">
        <div className="nursing-notice-icon"><ShieldCheck size={22} /></div>
        <div><h3>Learning &amp; professional notice</h3><p>LumeaNursing is an app-based learning platform providing supplementary nursing learning resources. It does not replace accredited nursing programmes or supervised clinical practice, grant nursing licences or registration, or guarantee employment.</p></div>
      </section>

      <section className="nursing-section nursing-faq" id="faq">
        <div className="nursing-section-heading"><span>08 / CLARITY & GUIDANCE</span><h2>Questions, answered.</h2><p>Useful information about the platform and its role in supporting nursing education.</p></div>
        <Accordion items={brand.faqs} accentColor="#9B704A" />
      </section>

      <section className="nursing-final-cta" id="contact">
        <div className="nursing-cta-mark"><HeartPulse size={26} /></div>
        <span className="nursing-kicker">LET'S MOVE NURSING LEARNING FORWARD</span>
        <h2>Empowering those<br /><em>who care.</em></h2>
        <p>Connect with the LumeaNursing team to learn about app access, available learning resources, institutional enquiries and opportunities to work together.</p>
        <Link href="/contact?brand=nursing" className="nursing-button">Start a conversation <ArrowRight size={17} /></Link>
      </section>
    </main>
  );
}
