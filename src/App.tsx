import React,{useState} from 'react';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import {Volume2,VolumeX} from 'lucide-react';
import {config} from './config/config';
import {Track} from './chapters/Track';
import {Finale} from './chapters/Finale';
export default function App(){
 const [step,setStep]=useState(-1);const [sound,setSound]=useState(true);const reduce=useReducedMotion();
 const go=(n:number)=>{setStep(n);window.scrollTo({top:0,behavior:'instant'})};
 return <><header className="chrome"><span className="mono">{step<0?'ED. 2026':`0${step+1} / 04`}</span><button className="sound" aria-label={sound?'Silenciar':'Activar sonido'} onClick={()=>setSound(!sound)}>{sound?<Volume2 size={19}/>:<VolumeX size={19}/>}</button></header>
 <AnimatePresence mode="wait"><motion.main key={step} initial={{opacity:0,y:reduce?0:10}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:reduce?0:.35}}>
 {step===-1?<section className="scene intro"><div className="inner"><p className="mono">CHRISTMAS EDITION — 2026</p><p className="mono">24.12.2026</p><h1>De todas las canciones,<br/><em>tú.</em></h1><p className="sub">Una pequeña banda sonora de nosotros.</p><p className="introtext">{config.intro}</p><button className="next" onClick={()=>go(0)}>Escuchar nuestra historia →</button><p className="mono foot">03 TRACKS + 01 HIDDEN TRACK</p></div></section>:step<3?<Track key={step} index={step} enabled={sound} next={()=>go(step+1)}/>:<Finale/>}
 </motion.main></AnimatePresence></>;
}
