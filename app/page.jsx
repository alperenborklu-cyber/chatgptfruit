'use client';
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
  let raf=0,previous=-1;
  const update=()=>{raf=0;const el=journey.current, pin=stage.current;if(!el||!pin)return;
   const range=Math.max(1,el.offsetHeight-pin.offsetHeight);
   const progress=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/range));
   const next=Math.min(2,Math.floor(progress*3));
   pin.style.setProperty('--progress',progress.toFixed(4));
   pin.style.setProperty('--lift',Math.round(Math.sin(progress*Math.PI*3)*9)+'px');
   if(next!==previous){previous=next;setActive(next);setOrder(next);setResult(false);}
  };
  const onScroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);update();
  return()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll);if(raf)cancelAnimationFrame(raf);};
 },[]);
 function go(i){const el=journey.current,pin=stage.current;const range=el.offsetHeight-pin.offsetHeight;window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+range*(i===0?0:(i+.5)/3),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 return <>
 <header><a className="logo" href="#home">BerryBurst<span>.</span></a><a className="pill" href="#order">Order now ↗</a></header>
 <main>
 <section id="home" ref={journey} className="journey" aria-label="Scroll to explore three flavors">
 <div ref={stage} className="stage" style={{'--theme':flavor.color,'--ink':flavor.ink}}>
 <div className="hero-image">{flavors.map((f,i)=><img key={f.id} src={image(f.id)} alt={f.name+' product photography'} width="1649" height="928" className={i===active?'visible':''} aria-hidden={i!==active} fetchPriority={i===0?'high':'auto'} decoding="async"/>)}</div>
 <h1><span>Fresh</span><span>Burst.</span></h1>
 <div className="hero-bottom"><div className="choices">{flavors.map((f,i)=><button key={f.id} aria-pressed={active===i} onClick={()=>go(i)}>{['Classic','Mint','Cream'][i]}</button>)}</div><div className="counter" aria-live="polite">0{active+1} / 03</div><a className="down" href="#order" aria-label="Order">↓</a></div>
 <div className="progress" aria-hidden="true"><i/></div>
 </div></section>
 <section id="order" className="order"><div className="order-photo"><img src={image(flavors[order].id)} alt={flavors[order].name} width="1649" height="928" loading="lazy"/></div><div><p className="eyebrow">THE COLLECTION / 250 ML</p><h2>Make it<br/>yours.</h2><form onSubmit={e=>{e.preventDefault();setResult(true);}}>
 <label htmlFor="flavor">Flavor</label><select id="flavor" value={order} onChange={e=>{setOrder(+e.target.value);setResult(false);}}>{flavors.map((f,i)=><option key={f.id} value={i}>{f.name}</option>)}</select>
 <label htmlFor="quantity">Quantity</label><div className="quantity"><button type="button" aria-label="Decrease quantity" onClick={()=>{setQty(q=>Math.max(1,q-1));setResult(false);}}>−</button><input id="quantity" type="number" min="1" max="99" required value={qty} onChange={e=>{setQty(e.target.value===''?'':Math.min(99,Math.max(1,+e.target.value)));setResult(false);}}/><button type="button" aria-label="Increase quantity" onClick={()=>{setQty(q=>Math.min(99,(Number(q)||0)+1));setResult(false);}}>+</button></div><button className="submit">Order now ↗</button><p className="fine">Concept store · No payment collected.</p>{result&&<p role="status">Demo order: {qty} × {flavors[order].name}. No payment submitted.</p>}</form></div></section>
 </main><footer><a className="logo" href="#home">BerryBurst.</a><small>© 2026 BerryBurst · Concept brand</small></footer></>;
}
