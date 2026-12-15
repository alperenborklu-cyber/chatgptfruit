'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
const flavors=[
 {id:'classic',name:'Classic Strawberry',color:'#64131e',ink:'#fff8e9'},
 {id:'mint',name:'Strawberry Mint',color:'#103b30',ink:'#fff8e9'},
 {id:'cream',name:'Strawberry Cream',color:'#e8b456',ink:'#371b1b'}
];
const image=(id)=>(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/images/'+id+'.webp';
export default function Home(){
 const journey=useRef(null),stage=useRef(null),[active,setActive]=useState(0),[order,setOrder]=useState(0),[qty,setQty]=useState(1),[result,setResult]=useState(false);
 const flavor=flavors[active];
 useEffect(()=>{
  const pin=stage.current, el=journey.current;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let raf=0, target=0, current=0, previous=-1, last=0;
  const clamp=(x)=>Math.max(0,Math.min(1,x));
  const ease=(x)=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)};
  const measure=()=>{target=clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-pin.offsetHeight));};
  const paint=(time)=>{
   raf=0;const dt=Math.min(50,time-last||16);last=time;
   current=reduced.matches?target:current+(target-current)*(1-Math.exp(-dt/95));
   if(Math.abs(target-current)<.00015)current=target;
   // Overlapping, staggered crossfades; the base photograph stays opaque.
   const a=ease((current-.18)/.26),b=ease((current-.60)/.26);
   const pulse=reduced.matches?0:Math.max(Math.sin(a*Math.PI),Math.sin(b*Math.PI));
   pin.style.setProperty('--mint',reduced.matches?Number(current>=.31):a);
   pin.style.setProperty('--cream',reduced.matches?Number(current>=.73):b);
   pin.style.setProperty('--progress',current);
   // Squash and stretch applies only to the typography, never the photograph.
   pin.style.setProperty('--sx',1-.045*pulse);
   pin.style.setProperty('--sy',1+.045*pulse);
   pin.style.setProperty('--lift',(-10*pulse)+'px');
   const next=current>=.73?2:current>=.31?1:0;
   if(next!==previous){previous=next;setActive(next);setOrder(next);setResult(false);}
   if(current!==target)raf=requestAnimationFrame(paint);
  };
  const onScroll=()=>{measure();if(!raf){last=0;raf=requestAnimationFrame(paint);}};
  measure();current=target;paint(0);
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);reduced.addEventListener('change',onScroll);
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);reduced.removeEventListener('change',onScroll);if(raf)cancelAnimationFrame(raf);};
 },[]);
 function go(i){const el=journey.current,pin=stage.current;const range=el.offsetHeight-pin.offsetHeight;window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+range*[0,.52,1][i],behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 return <>
 <main>
 <section id="home" ref={journey} className="journey" aria-label="Scroll to explore three flavors">
 <div ref={stage} className="stage" style={{'--theme':flavor.color,'--ink':flavor.ink}}>
 <header className="hero-header"><a className="logo" href="#home" onClick={e=>{e.preventDefault();go(0);}}>BerryBurst<span>.</span></a><nav className="hero-nav"><Link className="journal-link" href="/blog/">Journal</Link><a className="pill" href="#order">Order now <span>↗</span></a></nav></header>
 <div className="hero-image">{flavors.map((f,i)=><img key={f.id} src={image(f.id)} alt={f.name+' product photography'} width="1649" height="928" className={'photo photo-'+f.id} aria-hidden={i!==active} fetchPriority={i===0?'high':'auto'} decoding="async"/>)}</div>
 <h1><span>Fresh</span><span>Burst.</span></h1>
 <div className="hero-bottom"><div className="choices">{flavors.map((f,i)=><button key={f.id} aria-pressed={active===i} onClick={()=>go(i)}>{['Classic','Mint','Cream'][i]}</button>)}</div><div className="counter" aria-live="polite"><span>0{active+1} / 03</span><span>{flavor.name}</span></div><a className="down" href="#order" aria-label="Order">↓</a></div>
 <div className="progress" aria-hidden="true"><i/></div>
 </div></section>
 <section id="order" className="order"><div className="order-photo"><img src={image(flavors[order].id)} alt={flavors[order].name} width="1649" height="928" loading="lazy"/></div><div><p className="eyebrow">THE COLLECTION / 250 ML</p><h2>Make it<br/>yours.</h2><form onSubmit={e=>{e.preventDefault();setResult(true);}}>
 <label htmlFor="flavor">Flavor</label><select id="flavor" value={order} onChange={e=>{setOrder(+e.target.value);setResult(false);}}>{flavors.map((f,i)=><option key={f.id} value={i}>{f.name}</option>)}</select>
 <label htmlFor="quantity">Quantity</label><div className="quantity"><button type="button" aria-label="Decrease quantity" onClick={()=>{setQty(q=>Math.max(1,q-1));setResult(false);}}>−</button><input id="quantity" type="number" min="1" max="99" required value={qty} onChange={e=>{setQty(e.target.value===''?'':Math.min(99,Math.max(1,+e.target.value)));setResult(false);}}/><button type="button" aria-label="Increase quantity" onClick={()=>{setQty(q=>Math.min(99,(Number(q)||0)+1));setResult(false);}}>+</button></div><button className="submit">Order now ↗</button><p className="fine">Concept store · No payment collected.</p>{result&&<p role="status">Demo order: {qty} × {flavors[order].name}. No payment submitted.</p>}</form></div></section>
 </main><footer><a className="logo" href="#home">BerryBurst.</a><small>© 2026 BerryBurst · Concept brand</small></footer></>;
}
