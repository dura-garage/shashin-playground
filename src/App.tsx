import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, CircleHelp, Flame, Home, Languages, Medal, Pause, Play, RotateCcw, Settings2, Sparkles, Star, Trophy, Volume2, X } from 'lucide-react';
import { subjects, type Subject } from './data';

type Progress = { points:number; completed:string[]; streak:number; };
const STORAGE_KEY='wonderworld-progress-v1';
const readProgress=():Progress=>{try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'{"points":0,"completed":[],"streak":0}')}catch{return {points:0,completed:[],streak:0}}};
export default function App(){
 const [progress,setProgress]=useState<Progress>(readProgress);
 const [active,setActive]=useState<Subject|null>(null);
 const [questionIndex,setQuestionIndex]=useState(0);
 const [selected,setSelected]=useState('');
 const [checked,setChecked]=useState(false);
 const [score,setScore]=useState(0);
 const [finished,setFinished]=useState(false);
 const [name,setName]=useState(()=>localStorage.getItem('wonderworld-name')||'Explorer');
 const [editingName,setEditingName]=useState(false);
 const [nepali,setNepali]=useState(false);
 const [showAll,setShowAll]=useState(false);
 useEffect(()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(progress)),[progress]);
 const total=subjects.reduce((n,s)=>n+s.questions.length,0);
 const completedCount=progress.completed.length;
 const currentQuestion=active?.questions[questionIndex];
 const percent=Math.round(completedCount/total*100);
 const subjectProgress=useMemo(()=>Object.fromEntries(subjects.map(s=>[s.id,progress.completed.filter(x=>x.startsWith(s.id+':')).length])),[progress]);
 function start(s:Subject){setActive(s);setQuestionIndex(0);setSelected('');setChecked(false);setScore(0);setFinished(false);}
 function choose(option:string){if(!checked)setSelected(option);}
 function check(){if(!selected||!currentQuestion)return;setChecked(true);if(selected===currentQuestion.answer)setScore(v=>v+1);}
 function next(){if(!active)return;if(questionIndex<active.questions.length-1){setQuestionIndex(v=>v+1);setSelected('');setChecked(false);}else{setFinished(true);const key=active.id+':'+Date.now();setProgress(p=>({...p,points:p.points+score*10+(selected===currentQuestion?.answer?10:0)+20,completed:[...p.completed,...active.questions.map((_,i)=>active.id+':'+i).filter(k=>!p.completed.includes(k))]}));}}
 function back(){setActive(null);setFinished(false);}
 return <div className="app-shell">
  <header className="topbar"><button className="brand" onClick={back}><span className="brand-mark">✦</span><span>Wonder<span>World</span><small>little minds, big discoveries</small></span></button><nav><button className="nav-link active" onClick={back}><Home size={17}/> Home</button><button className="nav-link" onClick={()=>setShowAll(v=>!v)}><BookOpen size={17}/> My journey</button></nav><div className="top-actions"><button className="language" onClick={()=>setNepali(v=>!v)}><Languages size={17}/>{nepali?'नेपाली':'EN / ने'}</button><div className="avatar">🧒</div></div></header>
  <main>
   {!active?<>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> YOUR PLAYFUL LEARNING PLANET</div><h1>Hey {name}, ready for a<br/><span>little adventure?</span></h1><p>Every question is a new discovery. Choose a world, play a game, and let your curiosity grow!</p><div className="hero-buttons"><button className="primary-btn" onClick={()=>start(subjects[0])}>Start exploring <ArrowRight size={18}/></button><button className="text-btn" onClick={()=>setShowAll(v=>!v)}>How it works <CircleHelp size={17}/></button></div><div className="hero-trust"><span>🌱 Learn at your own pace</span><span>⭐ Celebrate every try</span></div></div><div className="hero-art"><div className="sun">☀️</div><div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="planet">🌎</div><div className="float f1">🦋</div><div className="float f2">🚀</div><div className="float f3">⭐</div><div className="float f4">🌈</div><div className="art-note">A universe of<br/>things to learn!</div></div></section>
    <section className="stats-row"><div className="stat-card"><div className="stat-icon purple"><Star/></div><div><strong>{progress.points}</strong><span>Stars earned</span></div></div><div className="stat-card"><div className="stat-icon orange"><Flame/></div><div><strong>{completedCount}</strong><span>Activities completed</span></div></div><div className="stat-card"><div className="stat-icon green"><Trophy/></div><div><strong>{percent}%</strong><span>Learning journey</span></div></div><div className="stat-card profile-stat"><div className="stat-icon yellow">🎒</div><div>{editingName?<input className="name-input" value={name} onChange={e=>setName(e.target.value)} onBlur={()=>{localStorage.setItem('wonderworld-name',name);setEditingName(false)}} onKeyDown={e=>e.key==='Enter'&&e.currentTarget.blur()} autoFocus/>:<strong>{name}</strong>}<span onClick={()=>setEditingName(true)} className="edit-name">Your explorer profile · edit</span></div><Settings2 size={17} className="muted"/></div></section>
    <section className="world-section"><div className="section-heading"><div><div className="eyebrow">PICK YOUR NEXT ADVENTURE</div><h2>Explore the learning worlds</h2><p>Six exciting places. Endless things to discover.</p></div><button className="see-all" onClick={()=>setShowAll(v=>!v)}>{showAll?'Show less':'View my journey'} <ArrowRight size={16}/></button></div>
     <div className="world-grid">{subjects.map((s,i)=><motion.button key={s.id} className={'world-card '+s.color} onClick={()=>start(s)} whileHover={{y:-5}} whileTap={{scale:.98}}><div className="world-card-top"><span className="world-emoji">{s.icon}</span><span className="world-arrow"><ArrowUpRight/></span></div><div className="world-title">{s.name}</div><div className="world-nepali">{s.nepali}</div><p>{s.description}</p><div className="world-footer"><span>{s.level}</span><span>{subjectProgress[s.id]||0}/{s.questions.length} <small>done</small></span></div><div className="mini-progress"><i style={{width:((subjectProgress[s.id]||0)/s.questions.length*100)+'%'}}/></div></motion.button>)}</div>
    </section>
    {showAll&&<section className="journey-panel"><div className="journey-title"><div><div className="eyebrow">YOUR PROGRESS</div><h2>Look how far you've come!</h2></div><div className="journey-medal">🏅</div></div><div className="journey-track"><div className="journey-track-fill" style={{width:percent+'%'}}/></div><p>{completedCount} of {total} learning questions explored · Keep going, you're doing great!</p><div className="badge-row"><span>🌟 First steps</span><span>🧠 Curious thinker</span><span>🏆 Star collector</span></div></section>}
    <section className="bottom-banner"><div className="banner-icon">💡</div><div><strong>Curiosity is your superpower!</strong><p>There are no mistakes here — every try helps your brain grow.</p></div><span className="banner-doodle">✦ ✧ ✦</span></section>
   </>:<section className="game-screen">
    <button className="back-link" onClick={back}><ArrowLeft size={17}/> Back to all worlds</button>
    {!finished&&currentQuestion?<div className="game-card"><div className="game-top"><div className="game-subject"><span>{active.icon}</span><div><b>{active.name}</b><small>Mini quiz · Learning adventure</small></div></div><div className="question-count">QUESTION {questionIndex+1} <span>/ {active.questions.length}</span></div></div><div className="question-progress"><i style={{width:((questionIndex+1)/active.questions.length*100)+'%'}}/></div><div className="question-area"><div className="question-kicker">✨ THINK, THEN TAP!</div><h2>{currentQuestion.prompt}</h2><div className="answer-grid">{currentQuestion.options.map((option,i)=><button key={option} className={'answer-option '+(selected===option?'chosen ':'')+(checked&&option===currentQuestion.answer?' correct':'')+(checked&&selected===option&&option!==currentQuestion.answer?' incorrect':'')} onClick={()=>choose(option)} disabled={checked}><span className="option-letter">{String.fromCharCode(65+i)}</span>{option}{checked&&option===currentQuestion.answer&&<Check className="answer-check"/>}{checked&&selected===option&&option!==currentQuestion.answer&&<X className="answer-check"/>}</button>)}</div>{checked&&<div className={'feedback '+(selected===currentQuestion.answer?'good':'try-again')}><span>{selected===currentQuestion.answer?'🎉':'💛'}</span><div><b>{selected===currentQuestion.answer?'Brilliant! You got it!':'Good try — keep learning!'}</b><p>{currentQuestion.hint}</p></div></div>}</div><div className="game-footer"><span className="encouragement">⭐ You earn 10 stars for a correct answer</span>{!checked?<button className="primary-btn" disabled={!selected} onClick={check}>Check answer <Check size={17}/></button>:<button className="primary-btn" onClick={next}>{questionIndex===active.questions.length-1?'Finish adventure':'Next question'} <ArrowRight size={17}/></button>}</div></div>:null}
    {finished&&<motion.div className="finish-card" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}><div className="finish-confetti">🎉 ⭐ ✨</div><div className="eyebrow">ADVENTURE COMPLETE</div><h2>You did amazing, {name}!</h2><p>You finished {active.name}. Every try made you a stronger learner.</p><div className="score-circle"><strong>{score+(selected===currentQuestion?.answer?1:0)}</strong><span>out of {active.questions.length}</span></div><div className="finish-reward">🌟 +{(score+(selected===currentQuestion?.answer?1:0))*10+20} stars added to your collection</div><button className="primary-btn" onClick={back}>Explore another world <ArrowRight size={18}/></button></motion.div>}
   </section>}
   </>:null}
  </main><footer><span>✦ WonderWorld</span><span>Made for curious minds · Ages 4–9</span><span>Learn · Play · Grow 🌱</span></footer>
 </div>;
}