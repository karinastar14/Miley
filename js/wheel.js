// build timeline
track.innerHTML=E.map((e,i)=>`<div class="item${e.q2?' q':''}" data-i="${i}"><div class="cov" style="${e.img?`background-image:url(${e.img})`:''}">${e.q2?'What’s next?':''}</div><span class="go">${e.q2?'Look back, then forward ○':'Fall in ○'}</span><div class="meta"><h2 style="font:${fontOf(e)};font-size:clamp(40px,${e.t.length>16?5:7}vw,104px)">${e.q2?'What’s next?':e.t}</h2><div class="yr">${e.y}</div></div></div>`).join('')
 +E.slice(0,N-1).map((e,i)=>{const nx=E[i+1];const last=e.m?e.m[e.m.length-1]:null;return last?`<div class="btw" data-b="${i}"><b>${last[0]}<br>${last[1].split('.')[0]}</b></div>`:''}).join('');
scrub.innerHTML=E.filter(e=>!e.q2).map((e,i)=>`<button data-i="${i}" aria-label="Era ${i+1}" style="${e.img?`--im:url(${e.img})`:''}">${e.tx?`<span>${e.t}</span>`:''}</button>`).join('');
scrub.querySelectorAll('button').forEach(b=>{const e=E[+b.dataset.i];if(e.img)b.addEventListener('mouseenter',()=>{});b.style.backgroundImage='';b.dataset.img=e.img||''});
scrub.addEventListener('mouseenter',()=>scrub.querySelectorAll('button').forEach(b=>{if(b.dataset.img)b.style.backgroundImage=`url(${b.dataset.img})`}));
scrub.addEventListener('mouseleave',()=>scrub.querySelectorAll('button').forEach(b=>b.style.backgroundImage=''));
const items=[...track.querySelectorAll('.item')],btws=[...track.querySelectorAll('.btw')];
let mode='intro',pos=0,tgt=0,lastMove=0,done=new Set(),acc=0,d=0,dt=0,maxD=0,layers=[],cur=-1,jumping=false;
