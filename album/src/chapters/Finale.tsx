import React,{useEffect,useRef,useState} from 'react';
import {toPng} from 'html-to-image';
import {config} from '../config/config';
export function Finale(){
 const [open,setOpen]=useState(false);const [now,setNow]=useState(Date.now());const [flyer,setFlyer]=useState(true);const [error,setError]=useState('');const ticket=useRef<HTMLDivElement>(null);
 useEffect(()=>{const id=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(id)},[]);
 const mins=Math.max(0,Math.floor((Date.parse(config.festival.date)-now)/60000)); const pad=(n:number,l=2)=>String(n).padStart(l,'0');
 async function save(){if(!ticket.current)return;try{const url=await toPng(ticket.current,{pixelRatio:3,backgroundColor:'#f8d944'});const a=document.createElement('a');a.href=url;a.download='nuestro-regalo.png';a.click();setError('')}catch{setError('No se pudo exportar. Intenta de nuevo.')}}
 if(!open)return <section className="scene hidden"><div className="inner"><p className="mono">HIDDEN TRACK / 04</p><h2>Tres canciones.</h2><h2>Tres maneras de decirte lo que siento.</h2><h2>Y un recuerdo que todavía no hemos vivido.</h2><p>¿Y si algunas de estas canciones dejaran de sonar solamente en nuestros audífonos?</p><button className="next" onClick={()=>setOpen(true)}>Abrir mi regalo →</button></div></section>;
 return <section className="scene finale"><div className="inner"><p className="mono">HIDDEN TRACK / 04 · REVELACIÓN</p><div className="ticket" ref={ticket}><div className="mono">EDICIÓN DE REGALO · 04</div><h2>PORTAMÉRICA</h2><h3>MEDELLÍN 2027</h3><div className="ticketRule"/><p className="mono">17 — 18 ABRIL</p><p>PARA: {config.girlfriend}<br/>DE: {config.sender}</p><p className="mono">DESTINO: NUESTRO PRÓXIMO RECUERDO</p><p>TRUENO + ANDRÉS CEPEDA</p>{config.festival.purchased&&config.festival.ticketType&&<p>Entrada: {config.festival.ticketType}</p>}<h3>Una Navidad.<br/>Dos días de música.<br/>Nosotros.</h3><small>Boleto conmemorativo. No válido como acceso oficial.</small></div>
 <button className="outline" onClick={save}>Guardar boleto en PNG</button>{error&&<p>{error}</p>}
 {flyer&&<img className="flyer" src={config.festival.flyer} alt="Cartel oficial PortAmérica Medellín 2027" onError={()=>setFlyer(false)}/>}{!flyer&&<p className="insert">Flyer oficial pendiente de incorporar.</p>}
 <h2>Feliz Navidad,<br/>mi amor.</h2><h3>Nos vemos en PortAmérica 2027, Medellín.</h3><p>Esta vez no solo quiero dedicarte canciones. Quiero estar a tu lado cuando suenen en vivo.</p><p className="hand">{config.sender}</p><p className="mono">{pad(Math.floor(mins/1440),3)} DÍAS : {pad(Math.floor(mins%1440/60))} HORAS : {pad(mins%60)} MINUTOS</p><p>Cada día falta un poquito menos para nuestro próximo recuerdo.</p></div></section>;
}
