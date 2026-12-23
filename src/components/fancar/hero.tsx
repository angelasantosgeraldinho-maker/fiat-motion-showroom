import { localImage } from '@/lib/catalog';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, CarFront, Gauge, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { carouselEase, inverseEase, priceLabel, wrapIndex, type Vehicle } from '@/lib/catalog';

const palettes = [[116,28,43],[71,83,73],[47,67,87],[89,91,63]];
export function Hero({vehicles}: {vehicles: Vehicle[]}) {
 const count=vehicles.length;
 const [pos,setPos]=useState(0),[moving,setMoving]=useState(false),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false),[hidden,setHidden]=useState(false),[focused,setFocused]=useState(false),[held,setHeld]=useState(false),[announcement,setAnnouncement]=useState(''),[ready,setReady]=useState(false);
 const position=useRef(0), frame=useRef(0), queue=useRef<number|null>(null), movingRef=useRef(false);
 const drag=useRef<{id:number;x:number;y:number;pos:number;active:boolean;lastX:number;lastTime:number;speed:number}|null>(null);
 const reducedRef=useRef(false);
 const publish=useCallback((value:number)=>{position.current=value;setPos(value);},[]);
 const animate=useCallback((target:number,announce:boolean,continuing=false)=>{
  cancelAnimationFrame(frame.current);
  const from=position.current;
  if(reducedRef.current || Math.abs(from-target)<.001){publish(target);movingRef.current=false;setMoving(false);if(announce)setAnnouncement(vehicles[wrapIndex(target,count)]?.model ?? '');return;}
  movingRef.current=true;setMoving(true);
  const dir=Math.sign(target-from), remaining=Math.min(1,Math.abs(target-from));
  const origin=continuing ? target-dir : from;
  const start=performance.now()-(continuing ? inverseEase(1-remaining)*1400 : 0);
  const tick=(now:number)=>{
    const t=Math.min(1,(now-start)/1400);publish(origin+(target-origin)*carouselEase(t));
    if(t<1){frame.current=requestAnimationFrame(tick);return;}
    publish(target);movingRef.current=false;setMoving(false);
    if(announce)setAnnouncement(vehicles[wrapIndex(target,count)]?.model ?? '');
    const queued=queue.current;queue.current=null;
    if(queued!==null){run(target+queued,true);}
  };
  const run=(next:number,manual:boolean)=>{animate(next,manual);};
  frame.current=requestAnimationFrame(tick);
 },[count,publish,vehicles]);
 const step=useCallback((delta:number,manual=true)=>{if(drag.current?.active)return;if(movingRef.current){queue.current=delta;return;}animate(Math.round(position.current)+delta,manual);},[animate]);
 useEffect(()=>{setReady(true);const mq=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>{setReduced(mq.matches);reducedRef.current=mq.matches;if(mq.matches){cancelAnimationFrame(frame.current);publish(Math.round(position.current));movingRef.current=false;setMoving(false);}};change();mq.addEventListener('change',change);const visibility=()=>setHidden(document.hidden);document.addEventListener('visibilitychange',visibility);return()=>{cancelAnimationFrame(frame.current);mq.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility);};},[publish]);
 useEffect(()=>{if(count<2||moving||paused||reduced||hidden||focused||held||!ready)return;const timer=window.setTimeout(()=>step(1,false),2000);return()=>window.clearTimeout(timer);},[count,moving,paused,reduced,hidden,focused,held,ready,pos,step]);
 const current=vehicles[wrapIndex(Math.round(pos),count)];
 if(!current)return null;
 const base=Math.floor(pos), fraction=pos-base;
 const c1=palettes[wrapIndex(base,palettes.length)] ?? palettes[0]!,c2=palettes[wrapIndex(base+1,palettes.length)] ?? palettes[0]!;
 const rgb=c1.map((v,i)=>Math.round(v+((c2[i] ?? v)-v)*fraction));
 const mix=(amount:number)=>`rgb(${rgb.map(v=>Math.round(v+(255-v)*amount)).join(',')})`;
 const style={'--hero-top':mix(-.2),'--hero-middle':mix(.1),'--hero-floor':mix(.88)} as CSSProperties;
 const items=[-2,-1,0,1,2].map(offset=>Math.round(pos)+offset).sort((a,b)=>Math.abs(b-pos)-Math.abs(a-pos));
 return <section className={`hero ${ready?'is-ready':''}`} style={style} aria-roledescription="carrossel" aria-label="Conheça a linha Fiat 2027" onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);}}>
   <div className="hero-dots" aria-hidden="true"/>
   <div className="hero-intro"><span className="hero-eyebrow"><span/> NOVOS CAMINHOS. NOVAS HISTÓRIAS.</span><h1>VÁ ALÉM<span className="sr-only"> com a Fancar Fiat</span></h1></div>
   <div className="hero-stage" onPointerDown={e=>{if(e.button!==0)return;setHeld(true);cancelAnimationFrame(frame.current);movingRef.current=false;setMoving(false);queue.current=null;drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,pos:position.current,active:false,lastX:e.clientX,lastTime:performance.now(),speed:0};}} onPointerMove={e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.active&&Math.abs(dx)>5&&Math.abs(dx)>Math.abs(dy)){d.active=true;e.currentTarget.setPointerCapture(e.pointerId);}if(!d.active)return;const now=performance.now();d.speed=(e.clientX-d.lastX)/Math.max(1,now-d.lastTime);d.lastX=e.clientX;d.lastTime=now;publish(d.pos-dx/(e.currentTarget.clientWidth*.65));}} onPointerUp={e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;drag.current=null;setHeld(false);let target=Math.round(position.current);if(d.active&&performance.now()-d.lastTime<90&&Math.abs(d.speed)>.45)target=d.speed<0?Math.ceil(position.current):Math.floor(position.current);animate(target,d.active,true);}} onPointerCancel={()=>{drag.current=null;setHeld(false);animate(Math.round(position.current),false,true);}}>
     {items.map(i=>{const v=vehicles[wrapIndex(i,count)];if(!v)return null;const offset=i-pos,t=Math.min(1,Math.abs(offset)),s=1+(0.596774-1)*t;return <div key={i} className="hero-vehicle" aria-hidden="true" style={{transform:`translate(calc(-50% + ${offset*65}vw), ${-t*55}px) scale(${s})`,filter:`blur(${t*4.5}px)`,opacity:Math.abs(offset)>1.8?0:1,zIndex:Math.round((2-t)*10)}}><img src={localImage(v.image_url)} alt="" draggable={false} fetchPriority={i===0?'high':'auto'} width="1120" height="650"/></div>;})}
   </div>
   <button className="hero-arrow previous" aria-label="Veículo anterior" onClick={()=>step(-1)}><ArrowLeft size={20}/></button><button className="hero-arrow next" aria-label="Próximo veículo" onClick={()=>step(1)}><ArrowRight size={20}/></button>
   <div className="hero-selector"><span className="hero-model">FIAT {current.model.toUpperCase()} <small>{current.model_year}</small></span><div className="hero-controls">{vehicles.map((v,i)=><button key={v.id} className={`slide-dot ${wrapIndex(Math.round(pos),count)===i?'selected':''}`} aria-label={`Mostrar ${v.model}`} aria-pressed={wrapIndex(Math.round(pos),count)===i} onClick={()=>animate(Math.round(pos)+i-wrapIndex(Math.round(pos),count),true)}/>)}<span className="control-divider"/><button className="pause-button" aria-label={paused?'Retomar carrossel':'Pausar carrossel'} onClick={()=>setPaused(!paused)}>{paused?<Play size={12}/>:<Pause size={12}/>}</button></div></div>
   <div className="hero-specs"><div className="hero-spec-title"><span>SEU PRÓXIMO FIAT</span><strong>Uma nova direção.</strong></div><div className="hero-spec"><CalendarDays/><div><span>Ano / modelo</span><strong>{current.model_year}</strong></div></div><div className="hero-spec"><CarFront/><div><span>Disponibilidade</span><strong>{current.availability}</strong></div></div><div className="hero-spec"><Gauge/><div><span>Preço</span><strong>{priceLabel(current.price_cents)}</strong></div></div><Link className="button primary" to="/veiculos/$slug" params={{slug:current.slug}}>Conheça o modelo <ArrowUpRight size={17}/></Link></div>
   <span className="hero-image-note">Imagens ilustrativas. Consulte versões e disponibilidade.</span><p className="sr-only" aria-live="polite">{announcement}</p>
 </section>;
}
