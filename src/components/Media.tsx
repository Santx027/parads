import React,{useEffect,useRef,useState} from 'react';
import {config} from '../config/config';
export function Art({src,alt}:{src:string;alt:string}){
 const [bad,setBad]=useState(false);
 return bad?<div className="art missing">Portada pendiente<br/><small>{alt}</small></div>:<img className="art" src={src} alt={alt} onError={()=>setBad(true)}/>;
}
export function Player({index,enabled}:{index:number;enabled:boolean}){
 const t=config.tracks[index]; const audio=useRef<HTMLAudioElement>(null); const [playing,setPlaying]=useState(false);
 useEffect(()=>{if(!enabled){audio.current?.pause();setPlaying(false);}},[enabled]);
 if(!enabled)return <p className="mono">Sonido desactivado</p>;
 if(t.audio)return <div><audio ref={audio} src={t.audio} onEnded={()=>setPlaying(false)}/><button onClick={()=>{if(playing){audio.current?.pause();setPlaying(false)}else{audio.current?.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false))}}}>{playing?'Pausar':'Reproducir'}</button></div>;
 return <div className="player"><iframe title={`Reproductor de ${t.title}`} src={t.embed} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"/><a href={t.link} target="_blank" rel="noreferrer">Abrir en la plataforma ↗</a></div>;
}
