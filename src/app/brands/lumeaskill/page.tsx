import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, BrainCircuit, CheckCircle2, GraduationCap, Mic2, PlayCircle, Video, Award, Route, Globe2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'LumeaSkill — German Language Learning A1 to C2',
  description: 'Learn German from A1 to C2 with structured CEFR pathways, live and recorded classes, AI speaking practice, Grammar Lab and progress tracking.',
};

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
const levels = [
  {code:'A1',name:'Starter',image:photo('photo-1456513080510-7bf3a84b82f8'),copy:'Start your German journey with the essentials.',items:['Greetings & introductions','Basic grammar and vocabulary','Simple conversations','Pronunciation basics']},
  {code:'A2',name:'Survival',image:photo('photo-1523240795612-9a054b0db644'),copy:'Communicate confidently in familiar daily situations.',items:['Daily conversations','Shopping, travel and directions','Past tense and modal verbs','Listening and speaking practice']},
  {code:'B1',name:'Career Gateway',image:photo('photo-1521737711867-e3b97375f902'),copy:'Use German with greater independence in work and study.',items:['Workplace communication','Email and meeting skills','Opinions and discussions','Reading and writing skills']},
  {code:'B2',name:'Professional',image:photo('photo-1522071820081-009f0129c71c'),copy:'Express ideas clearly and handle more complex situations.',items:['Advanced conversations','Reports and presentations','Argumentation and debates','Business German']},
  {code:'C1',name:'Advanced',image:photo('photo-1517842645767-c639042777db'),copy:'Master complex communication for academic and professional contexts.',items:['Academic and professional fluency','Advanced writing and presentations','Idioms and nuanced expression','Goethe C1 / TestDaF preparation']},
  {code:'C2',name:'Mastery',image:photo('photo-1503676260728-1c00da094a0b'),copy:'Refine near-native communication, precision and expression.',items:['Native-level communication','Advanced text analysis','Debate and nuance','Goethe C2 / TestDaF preparation']},
  {code:'LAB',name:'Grammar Lab',image:photo('photo-1455390582262-044cdead277a'),copy:'Build accuracy and confidence through focused grammar practice.',items:['43 grammar topics','Guided practice and error correction','Timed quizzes and mock tests','Real-time feedback']},
];
const learning = [
  {icon:Video,title:'Live Classes',copy:'Interactive live sessions with expert German teachers.'},
  {icon:PlayCircle,title:'Recorded Lessons',copy:'Revisit lessons and learn again at a time that works for you.'},
  {icon:Mic2,title:'AI Speaking Lab',copy:'AI-supported speaking practice with feedback on fluency and pronunciation.'},
  {icon:Award,title:'Exam Preparation',copy:'Structured preparation for Goethe, telc, TestDaF and other German exams.'},
  {icon:BookOpen,title:'Grammar Support',copy:'Dedicated grammar learning to build strong language foundations.'},
  {icon:Route,title:'Progress Tracking',copy:'Follow your learning milestones and understand what to practise next.'},
];
const roadmap = [
  ['01','Beginner','Build basics and confidence'],
  ['02','Build Skills','Expand vocabulary and grammar'],
  ['03','Communicate','Speak, listen and interact'],
  ['04','Get Certified','Prepare for exams and certification'],
  ['05','Career Ready','Build language confidence for future opportunities'],
];
const ecosystem = [
  ['Deutsch Academy','Structured German learning from A1 to C2','/images/skill-language-hero.jpg'],
  ['TechDeutsch','German vocabulary and communication for technology contexts','/images/cyber-ai-architecture.jpg'],
  ['KinderDeutsch','German learning designed for younger learners','/images/home-skill-study.jpg'],
  ['Hybrid Classroom','Flexible learning across online and in-person formats','/images/skill-language-hero.jpg'],
  ['SpeakLab','Focused speaking and pronunciation practice','/images/home-global-horizons.jpg'],
];

export default function LumeaSkillPage() {
 return <main className="ls-page">
 <style>{`
 .ls-page{--blue:#1557c0;--blue2:#0e3479;--ink:#10264b;--muted:#5e6e83;--pale:#edf5ff;--line:#dce7f5;background:#fff;color:var(--ink);overflow:hidden}
 .ls-wrap{width:min(1160px,calc(100% - 44px));margin:auto}.ls-eyebrow{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--blue);font-weight:800;display:inline-flex;align-items:center;gap:9px}.ls-eyebrow:before{content:'';width:24px;height:2px;background:#64b5ff}
 .ls-hero{background:linear-gradient(115deg,#eff7ff,#e6f2ff 55%,#f9fcff);padding:76px 0 82px}.ls-hero-grid{display:grid;grid-template-columns:1fr 1fr;gap:58px;align-items:center}.ls-logo-wrap{position:relative;display:inline-block;width:158px;max-width:100%;margin-bottom:22px;line-height:0}.ls-logo{display:block;width:100%;height:auto;max-height:52px;object-fit:contain;object-position:left;margin:0}.ls-logo-tm{position:absolute;top:-3px;right:-14px;color:#000;font-size:11px;font-weight:900;line-height:1}.ls-hero h1{font-size:clamp(42px,5.4vw,68px);line-height:1.03;letter-spacing:-.045em;margin:18px 0;color:var(--ink);max-width:650px}.ls-hero h1 em{font-style:normal;color:var(--blue)}.ls-hero p{font-size:16px;line-height:1.8;color:var(--muted);max-width:570px}.ls-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}.ls-btn{display:inline-flex;align-items:center;gap:9px;padding:13px 19px;border-radius:30px;background:var(--blue);color:white;font-size:13px;font-weight:800}.ls-btn.alt{background:white;color:var(--blue);border:1px solid #8fb5ed}.ls-hero-visual{position:relative;min-height:390px}.ls-hero-visual img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:24px;box-shadow:0 22px 60px #153c7126}.ls-hero-note{position:absolute;left:-25px;bottom:22px;background:white;border:1px solid var(--line);border-radius:14px;padding:17px 20px;box-shadow:0 12px 32px #153c711c;font-size:12px;color:var(--muted)}.ls-hero-note strong{display:block;color:var(--ink);font-size:17px;margin-bottom:4px}
 .ls-proof{border-bottom:1px solid var(--line);background:white}.ls-proof-row{display:grid;grid-template-columns:repeat(4,1fr);padding:21px 0}.ls-proof-row span{display:flex;justify-content:center;align-items:center;gap:9px;font-size:13px;font-weight:750;color:var(--blue2);border-right:1px solid var(--line)}.ls-proof-row span:last-child{border:0}
 .ls-section{padding:86px 0}.ls-section.altbg{background:#f6f9fd}.ls-head{text-align:center;max-width:760px;margin:0 auto 38px}.ls-head h2{font-size:clamp(30px,4vw,46px);letter-spacing:-.035em;line-height:1.1;margin:13px 0;color:var(--ink)}.ls-head p{font-size:15px;line-height:1.75;color:var(--muted)}
 .ls-levels{display:grid;grid-template-columns:repeat(4,1fr);gap:17px}.ls-card{background:white;border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:0 8px 24px #18385d0b;transition:.25s}.ls-card:hover{transform:translateY(-5px);box-shadow:0 18px 38px #18385d18}.ls-card img{width:100%;height:145px;object-fit:cover;display:block}.ls-card-body{padding:18px}.ls-code{display:inline-block;background:#e8f2ff;color:var(--blue);font-size:11px;font-weight:900;border-radius:6px;padding:5px 9px}.ls-card h3{font-size:18px;margin:12px 0 7px}.ls-card p{font-size:13px;line-height:1.6;color:var(--muted);min-height:42px}.ls-card ul{padding:0 0 0 17px;margin:12px 0 0;color:#425a76;font-size:12px;line-height:1.9}.ls-card-link{display:inline-flex;align-items:center;gap:7px;margin:14px 0 0;color:var(--blue);font-size:12px;font-weight:850}
 .ls-feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.ls-feature{padding:25px;border:1px solid var(--line);border-radius:16px;background:white;min-height:175px}.ls-feature-icon{width:42px;height:42px;border-radius:12px;background:#eaf3ff;color:var(--blue);display:grid;place-items:center;margin-bottom:17px}.ls-feature h3{font-size:16px;margin:0 0 8px}.ls-feature p{font-size:13px;line-height:1.7;color:var(--muted);margin:0}
 .ls-roadmap{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.ls-step{background:white;border:1px solid var(--line);border-radius:14px;padding:20px 16px;position:relative}.ls-step b{display:block;color:var(--blue);font-size:12px;margin-bottom:14px}.ls-step h3{font-size:15px;margin:0 0 7px}.ls-step p{font-size:12px;line-height:1.6;color:var(--muted);margin:0}
 .ls-ecosystem{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}.ls-eco{position:relative;min-height:190px;border-radius:15px;overflow:hidden;color:white;background:#17345f}.ls-eco img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .4s}.ls-eco:hover img{transform:scale(1.06)}.ls-eco:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#071d40e8,transparent 85%)}.ls-eco div{position:absolute;z-index:1;left:17px;right:17px;bottom:16px}.ls-eco h3{font-size:16px;margin:0 0 5px}.ls-eco p{font-size:11px;line-height:1.5;color:#e5efff;margin:0}
 .ls-cta{padding:75px 0;background:linear-gradient(115deg,#102e65,#155bc2);color:white;text-align:center}.ls-cta h2{font-size:clamp(34px,4.5vw,54px);line-height:1.08;max-width:760px;margin:16px auto}.ls-cta p{max-width:650px;margin:0 auto;color:#dceaff;line-height:1.75;font-size:14px}.ls-cta .ls-btn{background:white;color:var(--blue);margin-top:24px}
 @media(max-width:900px){.ls-hero-grid{grid-template-columns:1fr;gap:34px}.ls-hero-visual{min-height:340px}.ls-levels,.ls-ecosystem{grid-template-columns:repeat(2,1fr)}.ls-feature-grid{grid-template-columns:repeat(2,1fr)}.ls-roadmap{grid-template-columns:repeat(3,1fr)}}
 @media(max-width:560px){.ls-wrap{width:calc(100% - 32px)}.ls-hero{padding:52px 0}.ls-hero h1{font-size:43px}.ls-hero p{font-size:14px}.ls-hero-visual{min-height:260px}.ls-hero-note{left:8px;bottom:8px}.ls-proof-row{grid-template-columns:1fr 1fr;gap:14px;padding:17px 0}.ls-proof-row span{justify-content:flex-start;border:0;font-size:11px}.ls-section{padding:62px 0}.ls-levels,.ls-ecosystem,.ls-feature-grid{grid-template-columns:1fr 1fr;gap:10px}.ls-card img{height:110px}.ls-card-body{padding:13px}.ls-card p{min-height:0}.ls-card ul{font-size:11px}.ls-roadmap{grid-template-columns:1fr}.ls-step{padding:16px}.ls-actions .ls-btn{width:100%;justify-content:center}}

 /* LumeaSkill contrast pass: keep every text layer distinct from its surface. */
 .ls-page{color:#142b4d!important;background:#fff}
 .ls-page .ls-hero h1,.ls-page .ls-head h2,.ls-page .ls-card h3,.ls-page .ls-feature h3,.ls-page .ls-step h3{color:#102b57!important}
 .ls-page .ls-hero p,.ls-page .ls-head p,.ls-page .ls-card p,.ls-page .ls-feature p,.ls-page .ls-step p,.ls-page .ls-hero-note{color:#405873!important}
 .ls-page .ls-eyebrow,.ls-page .ls-card-link,.ls-page .ls-text-link{color:#0759c9!important}
 .ls-page .ls-proof-row span{color:#123d83!important}
 .ls-page .ls-card ul,.ls-page .ls-card ul li{color:#263f60!important;opacity:1!important;visibility:visible!important;text-shadow:none!important;-webkit-text-fill-color:#263f60!important;font-weight:550!important} .ls-page .ls-card ul li::marker{color:#0759c9!important}
 .ls-page .ls-code{background:#dcecff!important;color:#064db3!important}
 .ls-page .ls-feature-icon{background:#dcecff!important;color:#064db3!important}
 .ls-page .ls-step b{color:#0759c9!important}
 .ls-page .ls-eco{color:#fff!important;background:#102b57}
 .ls-page .ls-eco h3{color:#fff!important;text-shadow:0 2px 8px #06152acc}
 .ls-page .ls-eco p,.ls-page .ls-eco small{color:#f2f7ff!important;text-shadow:0 1px 5px #06152acc}
 .ls-page .ls-cta{color:#fff!important}
 .ls-page .ls-cta h2{color:#fff!important}
 .ls-page .ls-cta p{color:#edf5ff!important}
 .ls-page .ls-cta .ls-eyebrow{color:#d6eaff!important}
 .ls-page .ls-btn{color:#fff!important;background:#0759c9!important}
 .ls-page .ls-btn.alt{color:#064fb3!important;background:#fff!important;border-color:#75a9ec!important}
 .ls-page .ls-cta .ls-btn{color:#064fb3!important;background:#fff!important}
 .ls-page a:focus-visible{outline:3px solid #ffb020!important;outline-offset:3px}

 @media(prefers-reduced-motion:reduce){.ls-page *{transition:none!important;scroll-behavior:auto!important}}
 `}</style>
 <section className="ls-hero"><div className="ls-wrap ls-hero-grid"><div><span className="ls-logo-wrap"><img className="ls-logo" src="/logos/lumea-skill-crop.png" alt="LumeaSkill"/><sup className="ls-logo-tm">TM</sup></span><span className="ls-eyebrow">German language learning ecosystem</span><h1>German for every stage of <em>your journey.</em></h1><p>Build confidence from your first German words to advanced communication. Learn through structured A1–C2 pathways, expert-led classes, recorded lessons, AI-supported speaking practice and focused exam preparation.</p><div className="ls-actions"><Link className="ls-btn" href="/contact?brand=skill&course=german">Start your German journey <ArrowRight size={16}/></Link><a className="ls-btn alt" href="#levels">Explore German levels <ArrowRight size={16}/></a></div></div><div className="ls-hero-visual"><img src="/images/skill-language-hero.jpg" alt="German language learning and study materials"/><div className="ls-hero-note"><strong>A1 → C2</strong>One structured learning journey</div></div></div></section>
 <section className="ls-proof"><div className="ls-wrap ls-proof-row"><span><GraduationCap size={19}/> CEFR-aligned levels</span><span><Video size={19}/> Live & recorded classes</span><span><BrainCircuit size={19}/> AI speaking practice</span><span><Globe2 size={19}/> German for real life</span></div></section>
 <section className="ls-section" id="levels"><div className="ls-wrap"><header className="ls-head"><span className="ls-eyebrow">Your German level pathway</span><h2>Choose your German level.</h2><p>From complete beginner to advanced mastery, explore a structured pathway for every stage of your learning journey.</p></header><div className="ls-levels">{levels.map(x=><article className="ls-card" key={x.code}><img src={x.image} alt={`${x.code} German course learning`}/><div className="ls-card-body"><span className="ls-code">{x.code}</span><h3>{x.name}</h3><p>{x.copy}</p><ul>{x.items.map(i=><li key={i}>{i}</li>)}</ul><Link className="ls-card-link" href={`/contact?brand=skill&course=${x.code.toLowerCase()}`}>Explore {x.code} <ArrowRight size={14}/></Link></div></article>)}</div></div></section>
 <section className="ls-section altbg"><div className="ls-wrap"><header className="ls-head"><span className="ls-eyebrow">How LumeaSkill helps you succeed</span><h2>Learn, practise and measure your progress.</h2><p>A blended learning experience that supports you inside and outside the classroom.</p></header><div className="ls-feature-grid">{learning.map(({icon:Icon,title,copy})=><article className="ls-feature" key={title}><span className="ls-feature-icon"><Icon size={21}/></span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
 <section className="ls-section"><div className="ls-wrap"><header className="ls-head"><span className="ls-eyebrow">Your learning roadmap</span><h2>From first words to confident communication.</h2><p>A clear progression helps you understand what you are building at every stage.</p></header><div className="ls-roadmap">{roadmap.map(([n,title,copy])=><article className="ls-step" key={n}><b>{n} / MILESTONE</b><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
 <section className="ls-section altbg"><div className="ls-wrap"><header className="ls-head"><span className="ls-eyebrow">Inside the learning ecosystem</span><h2>More ways to make German part of your world.</h2><p>Specialised learning experiences designed around different interests, contexts and ways of learning.</p></header><div className="ls-ecosystem">{ecosystem.map(([title,copy,img,owner])=><article className="ls-eco" key={title}><img src={img} alt={title}/><div><h3>{title}</h3><p>{copy}</p>{owner==='go'&&<small>Explore with LumeaGo</small>}</div></article>)}</div></div></section>
 <section className="ls-cta"><div className="ls-wrap"><span className="ls-eyebrow" style={{color:'#c9e1ff'}}>Language isn’t a limit</span><h2>Start building your German confidence today.</h2><p>Tell us your current level and learning goals. The LumeaSkill team can help you explore the right course and learning format.</p><Link className="ls-btn" href="/contact?brand=skill&course=german">Talk to LumeaSkill <ArrowRight size={16}/></Link></div></section>
 </main>;
}
