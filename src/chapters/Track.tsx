import React,{useState} from 'react';
import {config} from '../config/config';
import {Art,Player} from '../components/Media';
export function Track({index,enabled,next}:{index:number;enabled:boolean;next:()=>void}){
 const t=config.tracks[index];const [open,setOpen]=useState(false);
 return <section className={`scene track track${index}`}><div className="inner"><p className="mono">TRACK 0{index+1} / 03 · {t.year}</p>
 <button className="coverButton" aria-label="Abrir recuerdo de esta portada" onClick={()=>setOpen(!open)}><Art src={t.cover} alt={`Portada de ${t.title}`}/></button>
 <h2>{t.title}</h2><p className="artist">{t.artist} · {t.album}</p><Player index={index} enabled={enabled}/>
 <div className="letter">{t.message.split('\n\n').map((p,i)=><p key={i}>{p}</p>)}</div>
 {index===0&&<><p className="hint">Toca la portada para abrir el recuerdo.</p>{open&&<div className="insert"><Art src={config.photos[0]} alt="Nuestra fotografía"/><p className="hand">Mi persona favorita, en todas las versiones de mi vida.</p></div>}</>}
 {index===1&&<><blockquote>Hay lugares que quiero conocer. Pero, sobre todo, quiero conocerlos con vos.</blockquote><button className="outline" onClick={()=>setOpen(!open)}>{open?'Cerrar tarjeta':'Un destino pendiente.'}</button>{open&&<div className="insert mono">DESTINO: CLASIFICADO<br/>ACOMPAÑANTE: TÚ<br/>FECHA: 2027<p> Todavía no puedo contarte todo.</p></div>}</>}
 {index===2&&<><div className="agenda"><span className="mono">AGENDA / 2027</span><h3>Tenemos una fecha pendiente</h3><div className="fold">Fecha reservada</div></div><blockquote>Esta Navidad no quería regalarte solamente algo que pudieras guardar. Quería regalarte algo que pudiéramos vivir.</blockquote></>}
 <button className="next" onClick={next}>{['Siguiente canción →','Una canción más →','Descubrir la última pista →'][index]}</button></div></section>;
}
