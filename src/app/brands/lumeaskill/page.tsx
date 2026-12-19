import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Check, ChevronRight,
  Laptop, PlayCircle, Users, Video, Globe2, Languages,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'LumeaSkill — German, IELTS, OET & PTE Learning',
  description: 'Learn German with live online and offline classes, recorded lessons, AI tutor support and native-speaker interaction. Explore IELTS, OET and PTE preparation with LumeaSkill.',
};

const learningModes = [
  { icon: Video, title: 'Live online classes', copy: 'Learn with a trainer in a guided, interactive online classroom—wherever you are.' },
  { icon: Users, title: 'Offline classroom learning', copy: 'Build confidence through in-person teaching, peer practice and a shared learning environment.' },
  { icon: PlayCircle, title: 'Recorded sessions', copy: 'Revisit lessons, strengthen difficult topics and keep learning between live classes.' },
  { icon: BrainCircuit, title: 'AI tutor support', copy: 'Get extra practice, explanations and guided learning support beyond class hours.' },
];

const pathways = [
  { code: 'A1', level: 'Beginner', copy: 'Start speaking with everyday words, essential phrases and simple conversations.' },
  { code: 'A2', level: 'Elementary', copy: 'Build independence in familiar situations, routines and everyday communication.' },
  { code: 'B1', level: 'Intermediate', copy: 'Express opinions, explain experiences and communicate with greater confidence.' },
  { code: 'B2', level: 'Upper intermediate', copy: 'Develop stronger, more flexible communication for academic and professional contexts.' },
];

const exams = [
  { name: 'IELTS', descriptor: 'English proficiency', copy: 'Build the skills and exam strategies needed across Listening, Reading, Writing and Speaking.', mark: '01' },
  { name: 'OET', descriptor: 'English for healthcare', copy: 'Practise the communication tasks and language skills used in healthcare-focused English testing.', mark: '02' },
  { name: 'PTE', descriptor: 'Computer-based English test', copy: 'Understand the test format and practise the integrated language skills assessed in PTE.', mark: '03' },
];

const reasons = [
  ['A learning format that fits', 'Choose the learning environment that works with your schedule and preferred pace.'],
  ['Practice beyond the classroom', 'Use recorded lessons and AI-supported practice to reinforce what you learn.'],
  ['Real conversations matter', 'Native German speaker visits create opportunities to listen, respond and speak in a natural setting.'],
];

export default function LumeaSkillPage() {
  return (
    <main className="skill-new">
      <style>{`
        .skill-new{--pine:#123d32;--pine2:#1d5948;--sage:#dce8dc;--sage2:#edf2e9;--cream:#f7f5ed;--paper:#fffefa;--ink:#182820;--muted:#59685e;--gold:#c38b42;--line:rgba(18,61,50,.14);background:var(--cream);color:var(--ink);font-family:var(--font-sans,Arial,sans-serif);overflow:hidden}
        .skill-new *{box-sizing:border-box}
        .skill-wrap{width:min(1180px,calc(100% - 48px));margin:auto}
        .skill-kicker{display:inline-flex;align-items:center;gap:9px;color:var(--pine2);font-size:11px;font-weight:800;letter-spacing:.19em;text-transform:uppercase}
        .skill-kicker:before{content:'';width:24px;height:1px;background:var(--gold)}
        .skill-display{font-family:Georgia,'Times New Roman',serif;font-weight:500;letter-spacing:-.045em}
        .skill-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 21px;border-radius:4px;background:var(--pine);color:white;font-size:13px;font-weight:700;transition:transform .25s,background .25s,box-shadow .25s}
        .skill-btn:hover{background:var(--pine2);transform:translateY(-3px);box-shadow:0 12px 26px #123d3226}
        .skill-btn-light{background:var(--paper);color:var(--pine);border:1px solid var(--line)}
        .skill-btn-light:hover{background:white;color:var(--pine)}
        .skill-hero{position:relative;background:var(--pine);color:white;padding:78px 0 82px}
        .skill-hero:before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 75% 20%,#46765a66,transparent 43%),linear-gradient(115deg,#0c2e27 0%,#174838 65%,#254f3e 100%);pointer-events:none}
        .skill-hero-grid{position:relative;display:grid;grid-template-columns:1.03fr .97fr;gap:56px;align-items:center}
        .skill-hero .skill-kicker{color:#d7c39b}\n        .skill-logo-lockup{position:relative;display:inline-block;margin-bottom:24px;line-height:0}
        .skill-hero-logo{display:block;width:190px;height:auto;max-height:66px;object-fit:contain;object-position:left center;margin-bottom:0;filter:drop-shadow(0 5px 14px #071c1740)}
        .skill-logo-tm{position:absolute;right:-13px;top:-5px;color:#000;font-family:Arial,sans-serif;font-size:13px;font-weight:800;line-height:1}
        .skill-hero h1{font-size:clamp(46px,6vw,78px);line-height:1.02;margin:24px 0 22px;max-width:670px}
        .skill-hero h1 em{font-style:italic;color:#e5c58f}
        .skill-hero-copy{max-width:540px;color:#e0e9df;font-size:16px;line-height:1.8}
        .skill-hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
        .skill-hero .skill-btn{background:#e2bd82;color:#19382d}
        .skill-hero .skill-btn:hover{background:#f0d4a4}
        .skill-hero .skill-btn-light{background:transparent;border-color:#ffffff55;color:white}
        .skill-hero .skill-btn-light:hover{background:#ffffff12}
        .skill-hero-art{position:relative;min-height:470px}
        .skill-hero-photo{position:absolute;inset:15px 25px 35px 42px;border-radius:48% 48% 5px 5px;overflow:hidden;border:1px solid #ffffff40;box-shadow:0 28px 70px #071c1766}
        .skill-hero-photo img{width:100%;height:100%;object-fit:cover;display:block}
        .skill-photo-shade{position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#0b211bd9)}
        .skill-photo-caption{position:absolute;left:28px;right:28px;bottom:25px;color:white}
        .skill-photo-caption small{display:block;color:#e7c993;letter-spacing:.16em;text-transform:uppercase;font-size:10px;font-weight:800;margin-bottom:8px}
        .skill-photo-caption strong{font-family:Georgia,serif;font-size:25px;font-weight:500}
        .skill-float-stamp{position:absolute;right:0;top:0;width:100px;height:100px;border:1px solid #e5c58f;border-radius:50%;display:grid;place-items:center;text-align:center;color:#e5c58f;font-size:10px;line-height:1.5;letter-spacing:.12em;transform:rotate(10deg)}
        .skill-trust{background:var(--paper);border-bottom:1px solid var(--line)}
        .skill-trust-row{display:grid;grid-template-columns:repeat(4,1fr);padding:22px 0}
        .skill-trust-item{display:flex;align-items:center;justify-content:center;gap:11px;padding:5px 12px;border-right:1px solid var(--line);font-size:12px;font-weight:700;color:var(--pine)}
        .skill-trust-item:last-child{border:0}
        .skill-trust-item svg{color:var(--gold);width:19px;height:19px}
        .skill-section{padding:100px 0}
        .skill-section-head{max-width:680px;margin-bottom:45px}
        .skill-section-head h2{font-size:clamp(36px,4.3vw,56px);line-height:1.08;margin:17px 0;color:var(--pine)}
        .skill-section-head p{color:var(--muted);font-size:15px;line-height:1.8;max-width:600px}
        .skill-pathways{background:var(--sage2)}
        .skill-level-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
        .skill-level{position:relative;min-height:250px;padding:25px;background:var(--paper);border:1px solid var(--line);transition:transform .3s,box-shadow .3s}
        .skill-level:hover{transform:translateY(-7px);box-shadow:0 18px 45px #183d2c14}
        .skill-level-code{font-family:Georgia,serif;font-size:55px;line-height:1;color:var(--pine);letter-spacing:-.06em}
        .skill-level-line{width:35px;height:2px;background:var(--gold);margin:22px 0 17px}
        .skill-level h3{font-size:16px;color:var(--pine);margin:0 0 10px}
        .skill-level p{font-size:13px;line-height:1.7;color:var(--muted);margin:0}
        .skill-section-link{display:inline-flex;align-items:center;gap:9px;margin-top:28px;color:var(--pine);font-size:13px;font-weight:800}
        .skill-section-link:hover{color:var(--gold)}
        .skill-native{background:#173f33;color:white;position:relative}
        .skill-native:after{content:'SPRICH MIT UNS';position:absolute;right:-20px;top:45px;font-family:Georgia,serif;font-size:clamp(44px,8vw,110px);color:#ffffff08;white-space:nowrap;pointer-events:none}
        .skill-native-grid{display:grid;grid-template-columns:.95fr 1.05fr;gap:70px;align-items:center;position:relative;z-index:1}
        .skill-native-image{height:430px;position:relative;overflow:hidden;border-radius:2px}
        .skill-native-image img{width:100%;height:100%;object-fit:cover}
        .skill-native-image:after{content:'';position:absolute;inset:45% 0 0;background:linear-gradient(transparent,#0b211b88)}
        .skill-native-label{position:absolute;bottom:22px;left:22px;color:white;z-index:2;font-size:11px;letter-spacing:.14em;text-transform:uppercase}
        .skill-native .skill-kicker{color:#e3c38f}
        .skill-native h2{font-size:clamp(38px,4.6vw,58px);line-height:1.08;margin:17px 0 20px;color:white}
        .skill-native p{font-size:15px;line-height:1.85;color:#d8e5dc}
        .skill-native-points{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:28px}
        .skill-native-points div{display:flex;gap:10px;align-items:flex-start;color:#f2f5ee;font-size:12px;line-height:1.6}
        .skill-native-points svg{color:#e4c18a;flex-shrink:0;width:17px;height:17px}
        .skill-modes{background:var(--cream)}
        .skill-mode-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
        .skill-mode{padding:26px 23px;background:var(--paper);border:1px solid var(--line);min-height:220px;transition:transform .28s,border-color .28s}
        .skill-mode:hover{transform:translateY(-6px);border-color:#c38b4280}
        .skill-mode-icon{width:42px;height:42px;display:grid;place-items:center;background:var(--sage2);color:var(--pine);margin-bottom:25px}
        .skill-mode h3{font-size:16px;color:var(--pine);margin:0 0 10px}
        .skill-mode p{font-size:13px;color:var(--muted);line-height:1.7;margin:0}
        .skill-ai-band{background:#e8e4d8;padding:75px 0}
        .skill-ai-inner{display:grid;grid-template-columns:1fr auto;gap:35px;align-items:center}
        .skill-ai-inner h2{font-family:Georgia,serif;font-size:clamp(32px,4vw,48px);font-weight:500;color:var(--pine);margin:13px 0}
        .skill-ai-inner p{color:var(--muted);font-size:14px;line-height:1.8;max-width:680px}
        .skill-ai-icon{width:120px;height:120px;border-radius:50%;display:grid;place-items:center;background:var(--pine);color:#e5c58f;box-shadow:0 0 0 12px #123d3210}
        .skill-exams{background:var(--paper)}
        .skill-exam-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
        .skill-exam{padding:30px;background:var(--cream);border:1px solid var(--line);min-height:260px;position:relative;overflow:hidden;transition:transform .3s}
        .skill-exam:hover{transform:translateY(-6px)}
        .skill-exam-mark{position:absolute;right:18px;top:5px;font-family:Georgia,serif;font-size:62px;color:#123d320c}
        .skill-exam small{font-size:10px;letter-spacing:.15em;color:var(--gold);font-weight:800;text-transform:uppercase}
        .skill-exam h3{font-family:Georgia,serif;font-size:38px;color:var(--pine);font-weight:500;margin:22px 0 8px}
        .skill-exam p{font-size:13px;color:var(--muted);line-height:1.75}
        .skill-why{background:var(--sage2)}
        .skill-why-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:70px}
        .skill-why-list{border-top:1px solid var(--line)}
        .skill-why-row{display:grid;grid-template-columns:44px 1fr;gap:18px;padding:23px 0;border-bottom:1px solid var(--line)}
        .skill-why-row span{font-family:Georgia,serif;color:var(--gold);font-size:22px}
        .skill-why-row h3{margin:0 0 7px;color:var(--pine);font-size:17px}
        .skill-why-row p{margin:0;color:var(--muted);font-size:13px;line-height:1.7}
        .skill-final{background:var(--pine);color:white;padding:82px 0;text-align:center;position:relative}
        .skill-final h2{font-family:Georgia,serif;font-size:clamp(38px,5vw,62px);font-weight:500;line-height:1.08;max-width:760px;margin:18px auto}
        .skill-final p{color:#d9e6dc;font-size:14px;line-height:1.8;max-width:600px;margin:0 auto}
        .skill-final .skill-kicker{color:#e6c58e}
        .skill-final .skill-btn{background:#e2bd82;color:var(--pine);margin-top:27px}
        .skill-final .skill-btn:hover{background:#f0d4a4}
        .skill-reveal{animation:skill-rise .8s cubic-bezier(.2,.8,.2,1) both}
        .skill-delay{animation-delay:.16s}
        @keyframes skill-rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @media(max-width:900px){.skill-hero-grid,.skill-native-grid,.skill-why-grid{grid-template-columns:1fr;gap:42px}.skill-hero-art{min-height:430px;max-width:620px;width:100%;margin:auto}.skill-level-grid,.skill-mode-grid{grid-template-columns:repeat(2,1fr)}.skill-native-image{height:360px}.skill-why-grid{gap:30px}}
        @media(max-width:600px){.skill-logo-lockup{margin-bottom:20px}.skill-hero-logo{width:158px;max-height:54px}.skill-wrap{width:min(100% - 34px,1180px)}.skill-hero{padding:54px 0 58px}.skill-hero-grid{gap:30px}.skill-hero h1{font-size:46px}.skill-hero-copy{font-size:14px}.skill-hero-art{min-height:350px}.skill-hero-photo{inset:12px 12px 25px 28px}.skill-float-stamp{width:76px;height:76px;font-size:8px}.skill-trust-row{grid-template-columns:1fr 1fr;gap:0;padding:12px 0}.skill-trust-item{justify-content:flex-start;border-right:0;padding:12px 4px;font-size:11px}.skill-section{padding:68px 0}.skill-section-head{margin-bottom:30px}.skill-level-grid{grid-template-columns:1fr 1fr;gap:9px}.skill-level{padding:18px;min-height:230px}.skill-level-code{font-size:44px}.skill-mode-grid{grid-template-columns:1fr 1fr;gap:9px}.skill-mode{padding:19px 16px;min-height:220px}.skill-mode-icon{margin-bottom:18px}.skill-native-grid{gap:30px}.skill-native-image{height:280px}.skill-native-points{grid-template-columns:1fr}.skill-ai-band{padding:55px 0}.skill-ai-inner{grid-template-columns:1fr;gap:22px}.skill-ai-icon{width:76px;height:76px}.skill-exam-grid{grid-template-columns:1fr}.skill-exam{min-height:210px}.skill-final{padding:65px 0}.skill-hero-actions .skill-btn{width:100%}}
        @media(prefers-reduced-motion:reduce){.skill-new *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
      `}</style>

      <section className="skill-hero">
        <div className="skill-wrap skill-hero-grid">
          <div className="skill-reveal">
            <span className="skill-logo-lockup">
              <img
                src="/logos/lumea-skill-white.png"
                alt="LumeaSkill logo"
                className="skill-hero-logo"
                width="190"
                height="66"
              />
              <sup className="skill-logo-tm" aria-label="Trademark">TM</sup>
            </span>
            <div className="skill-kicker">LumeaSkill · Language & learning</div>
            <h1 className="skill-display">Language opens doors. <em>Your next chapter starts here.</em></h1>
            <p className="skill-hero-copy">German is our specialisation. English test preparation is part of the journey too. Learn through live classes, recorded lessons, AI-supported practice and real conversations—with a learning format that fits your life.</p>
            <div className="skill-hero-actions">
              <Link href="/contact?brand=skill" className="skill-btn">Explore programmes <ArrowRight size={16}/></Link>
              <a href="#learning-modes" className="skill-btn skill-btn-light">Discover how we teach <ChevronRight size={16}/></a>
            </div>
          </div>
          <div className="skill-hero-art skill-reveal skill-delay">
            <div className="skill-hero-photo">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85" alt="Students learning and discussing together" />
              <div className="skill-photo-shade"/>
              <div className="skill-photo-caption"><small>Learn · Practise · Connect</small><strong>More than a class. A language experience.</strong></div>
            </div>
            <div className="skill-float-stamp">LEARN<br/>WITH<br/>PURPOSE</div>
          </div>
        </div>
      </section>

      <section className="skill-trust">
        <div className="skill-wrap skill-trust-row">
          <div className="skill-trust-item"><Languages/> German language focus</div>
          <div className="skill-trust-item"><Laptop/> Online & offline learning</div>
          <div className="skill-trust-item"><BrainCircuit/> AI tutor support</div>
          <div className="skill-trust-item"><Globe2/> Native-speaker interaction</div>
        </div>
      </section>

      <section className="skill-section skill-pathways" id="german">
        <div className="skill-wrap">
          <div className="skill-section-head">
            <div className="skill-kicker">Our main specialisation</div>
            <h2 className="skill-display">Make German part of your world.</h2>
            <p>Build your German step by step through a structured learning journey. Explore the CEFR levels and develop the confidence to use the language in everyday, academic and professional situations.</p>
          </div>
          <div className="skill-level-grid">
            {pathways.map((item) => <article className="skill-level" key={item.code}>
              <div className="skill-level-code">{item.code}</div><div className="skill-level-line"/>
              <h3>{item.level}</h3><p>{item.copy}</p>
            </article>)}
          </div>
          <Link href="/contact?brand=skill&course=german" className="skill-section-link">Ask about German classes <ArrowUpRight size={16}/></Link>
        </div>
      </section>

      <section className="skill-section skill-native" id="native-speakers">
        <div className="skill-wrap skill-native-grid">
          <div className="skill-native-image">
            <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="People sharing ideas and conversation in a group" />
            <div className="skill-native-label">Real people · Real conversations</div>
          </div>
          <div>
            <div className="skill-kicker">A LumeaSkill learning experience</div>
            <h2 className="skill-display">Meet the language. Hear it. Speak it.</h2>
            <p>German comes alive when you use it with people. Through native-speaker visits, German speakers come to interact with learners—creating opportunities to listen to natural speech, ask questions, share cultures and practise conversations beyond the textbook.</p>
            <div className="skill-native-points">
              <div><Check/> Practise natural conversation</div>
              <div><Check/> Listen to different accents and expressions</div>
              <div><Check/> Build confidence speaking aloud</div>
              <div><Check/> Discover culture through interaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="skill-section skill-modes" id="learning-modes">
        <div className="skill-wrap">
          <div className="skill-section-head">
            <div className="skill-kicker">Learning that fits your life</div>
            <h2 className="skill-display">One goal. More ways to learn.</h2>
            <p>Choose the format that suits your routine—and combine learning modes to keep your progress moving between classes.</p>
          </div>
          <div className="skill-mode-grid">
            {learningModes.map(({icon:Icon,title,copy}) => <article className="skill-mode" key={title}>
              <div className="skill-mode-icon"><Icon size={21}/></div><h3>{title}</h3><p>{copy}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="skill-ai-band">
        <div className="skill-wrap skill-ai-inner">
          <div>
            <div className="skill-kicker">Your practice companion</div>
            <h2>Keep learning, even after class.</h2>
            <p>Our AI tutor adds another layer to the learning experience—helping learners practise, revisit concepts and get additional support between sessions. It complements trainer-led teaching; it doesn't replace the guidance of a human teacher.</p>
            <Link href="/contact?brand=skill" className="skill-section-link">Discover AI-supported learning <ArrowUpRight size={16}/></Link>
          </div>
          <div className="skill-ai-icon"><BrainCircuit size={52}/></div>
        </div>
      </section>

      <section className="skill-section skill-exams" id="exam-preparation">
        <div className="skill-wrap">
          <div className="skill-section-head">
            <div className="skill-kicker">English test preparation</div>
            <h2 className="skill-display">Prepare with purpose. Perform with confidence.</h2>
            <p>Alongside German, LumeaSkill supports learners preparing for major English-language tests for education, professional and healthcare pathways.</p>
          </div>
          <div className="skill-exam-grid">
            {exams.map((exam) => <article className="skill-exam" key={exam.name}>
              <span className="skill-exam-mark">{exam.mark}</span><small>{exam.descriptor}</small><h3>{exam.name}</h3><p>{exam.copy}</p>
              <Link href={`/contact?brand=skill&course=${exam.name.toLowerCase()}`} className="skill-section-link">Enquire about {exam.name} <ArrowUpRight size={15}/></Link>
            </article>)}
          </div>
        </div>
      </section>

      <section className="skill-section skill-why">
        <div className="skill-wrap skill-why-grid">
          <div className="skill-section-head">
            <div className="skill-kicker">The LumeaSkill approach</div>
            <h2 className="skill-display">Learning should move with you.</h2>
            <p>We bring trainer-led teaching, flexible learning resources and meaningful interaction together in one learning experience.</p>
          </div>
          <div className="skill-why-list">
            {reasons.map(([title,copy],i)=><div className="skill-why-row" key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="skill-final">
        <div className="skill-wrap">
          <div className="skill-kicker">Your next step starts here</div>
          <h2>Language isn’t a limit. Let’s make your next move count.</h2>
          <p>Tell us what you want to learn and how you prefer to study. Our team can help you explore the right LumeaSkill programme.</p>
          <Link href="/contact?brand=skill" className="skill-btn">Talk to LumeaSkill <ArrowRight size={16}/></Link>
        </div>
      </section>
    </main>
  );
}
