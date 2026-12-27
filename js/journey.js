// ===== recap: fly through everything she went through
const RCL=['A girl in a blonde wig, singing as someone else.','Then her own name on the cover — and a party in the U.S.A.','A haircut. A wrecking ball. The whole world watching.','Twenty-three songs, given away for free.','A house that burned. A wedding. A divorce.','A song about buying herself flowers — and her first Grammys.','Twenty years. Ten albums. One life.','So — what’s next?'];
const RCW=$('#rcw'),RCT=$('#rct'),RCB=$('#rcbar');let rz=0,rzt=0,RP=[],rcLen=0,rcBuilt=false,rcLine=-1;
function buildRecap(){if(rcBuilt)return;rcBuilt=true;const pics=[],qs=[];E.forEach(e=>{(e.p||[]).forEach(p=>pics.push(p[0]));(Array.isArray((e.q||[])[0])?e.q:[]).forEach(q=>qs.push(q))});
 const all=pics.map(x=>({img:x})).concat(qs.map(q=>({q})));const rnd=(k=>()=>{k=(k*16807)%2147483647;return k/2147483647})(7);for(let i=all.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[all[i],all[j]]=[all[j],all[i]]}
 if(LITE)all.splice(0,all.length,...all.filter((_,i)=>i%2===0));
 const gap=LITE?120:70;rcLen=all.length*gap+900;
 RP=all.map((it,k)=>{const el=document.createElement('div');el.className='rp';
  if(it.img){const im=new Image();im.src=it.img;im.alt='';im.loading='lazy';el.style.setProperty('--h',(70+rnd()*90).toFixed(0)+'px');el.appendChild(im)}else{const q=document.createElement('q');q.textContent=it.q[0];const sm=document.createElement('small');sm.textContent=it.q[1];q.appendChild(sm);el.appendChild(q)}
  let a=rnd()*Math.PI*2,r=360+rnd()*560;const x=Math.cos(a)*r*1.5,y=Math.sin(a)*r*.8;RCW.appendChild(el);return{el,x,y,z:-(k*gap+400)}});
 RCB.innerHTML=RCL.map(()=>'<i></i>').join('')}
function renderRecap(){rz+=(rzt-rz)*.08;const W=innerWidth/1440;
 RP.forEach(p=>{const z=p.z+rz;if(z>650||z<-2600){p.el.style.visibility='hidden';return}p.el.style.visibility='visible';const o=z>350?Math.max(0,(650-z)/300):Math.min(1,(z+2600)/900),sc=700/(700-z);p.el.style.opacity=o.toFixed(2);p.el.style.transform=`translate(${(p.x*W*sc).toFixed(1)}px,${(p.y*W*sc).toFixed(1)}px) translate(-50%,-50%) scale(${sc.toFixed(3)})`;p.el.style.filter=!LITE&&z<-900?`blur(${Math.min(4,(-z-900)/400).toFixed(1)}px)`:'';p.el.style.zIndex=Math.round(3000+z)});
 const f=Math.max(0,Math.min(.9999,rz/rcLen)),li=Math.floor(f*RCL.length),lf=f*RCL.length-li;
 if(li!==rcLine){rcLine=li;RCT.innerHTML=RCL[li].split(' ').map(w=>`<span>${w}</span>`).join(' ');[...RCB.children].forEach((b,k)=>b.classList.toggle('on',k===li))}
 const ws=[...RCT.children],n=lf<.82?Math.ceil(Math.min(1,lf/.45)*ws.length):Math.ceil(Math.max(0,(1-lf)/.18)*ws.length);ws.forEach((w,k)=>w.classList.toggle('on',k<n));
 if(mode==='recap')requestAnimationFrame(renderRecap)}
function goRecap(){buildRecap();clearHv();mode='recap';rz=rzt=0;rcLine=-1;document.body.classList.add('rc');requestAnimationFrame(renderRecap)}
function leaveRecap(){document.body.classList.remove('rc');setTimeout(()=>{mode='tl';acc=0;setHUD()},400)}
function recapToForum(){mode='forum';document.body.classList.remove('rc');document.body.classList.add('fdown');setHUD();startForum()}
function goForum(){mode='forum';acc=0;document.body.classList.add('fdown');setHUD();startForum()}
function leaveForum(){document.body.classList.remove('fdown');setTimeout(()=>{mode='tl';acc=0;setHUD()},500)}
$('#fback').addEventListener('click',leaveForum);
function goEnd(){mode='end';document.body.classList.add('down');setHUD()}
function backUp(){document.body.classList.remove('down');setTimeout(()=>{mode='tl';acc=0;setHUD()},500)}
function input(dx,dy){if(mode==='intro'&&!entered){begin(true);return}if(mode==='intro'&&!introReady)return;if(mode==='intro'){hpT=Math.max(0,Math.min(1,hpT+dy/900));hpLast=performance.now();return}
 if(performance.now()<lockT){acc=0;return}
 if(mode==='intro')return;
 if(mode==='recap'){rzt+=Math.max(-120,Math.min(120,dy))*.6;if(rzt<-260){leaveRecap();return}if(rzt>rcLen+250){recapToForum()}rzt=Math.max(-300,Math.min(rcLen+300,rzt));return}if(mode==='intro'){if(dy>4||dx>4)showOne();return}
 if(mode==='forum'){if(dy<0&&!document.activeElement.closest('#forum form')){acc+=dy;if(acc<-160){acc=0;leaveForum()}}return}
 if(mode==='one'){acc+=dy;if(acc>140){acc=0;leaveIntro()}else if(acc<-140){acc=0;document.body.classList.remove('down');backToIntro()}return}
 if(mode==='dive'){dt=Math.max(-.6,dt+dy/650);if(dt<-.5){dt=0;d=0;mode='exiting';$('#depth').classList.remove('on');dive.className='';setTimeout(()=>{$('#tl').classList.remove('away');mode='tl';acc=0;setHUD()},250);return}if(dt>maxD+.55){if(cur<NA-1)goTo(cur+1);else finishJourney()}return}
 if(mode!=='tl')return;lastMove=performance.now();
 const i=Math.round(pos),settled=Math.abs(tgt-i)<.02&&Math.abs(pos-i)<.03;
 clearHv();if(Math.abs(dx)>Math.abs(dy)){tgt+=dx/520;return}
 if(dy<0){acc+=dy;if(acc<-90){acc=0;goHome()}return}acc=0;tgt+=dy/520;}
addEventListener('wheel',e=>{e.preventDefault();let k=e.deltaMode===1?32:1;input(e.deltaX*k,e.deltaY*k)},{passive:false});
let ty=null,tx=null;addEventListener('touchstart',e=>{ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener('touchmove',e=>{if(ty==null)return;const y=e.touches[0].clientY,x=e.touches[0].clientX;input((tx-x)*2.2,(ty-y)*2.2);ty=y;tx=x},{passive:true});
addEventListener('keydown',e=>{if(mode==='intro'&&!entered){if(e.key==='Enter'||e.key===' '){e.preventDefault();begin(true)}return}if(mode==='recap'){if(e.key==='Escape')leaveRecap();if(e.key==='ArrowDown'||e.key===' ')input(0,320);if(e.key==='ArrowUp')input(0,-320);return}
 if(mode==='forum'){if(e.key==='Escape')leaveForum();return}
 if(mode==='intro'){showOne();return}
 if(mode==='one'){if(e.key==='ArrowUp'){document.body.classList.remove('down');backToIntro()}else leaveIntro();return}
 if(e.key==='Escape'&&mode==='dive')exitDive();
 if(mode==='tl'&&e.key==='ArrowDown'&&E[Math.round(pos)].q2){goForum();return}
 if(mode==='tl'){if(e.key==='ArrowDown'||e.key==='ArrowRight'){tgt=Math.round(tgt)+1;lastMove=0}if(e.key==='ArrowLeft'){tgt=Math.round(tgt)-1;lastMove=0}if(e.key==='ArrowUp'){goHome();return}if(e.key==='Enter'||e.key===' '){if(!E[Math.round(pos)].q2)enterDive();else goRecap()}}
 else if(mode==='dive'){if(e.key==='ArrowDown'||e.key===' ')input(0,300);if(e.key==='ArrowUp')input(0,-300)}});

function goHome(){if(mode==='intro')return;if(mode==='dive'){exitDive();setTimeout(goHome,420);return}if(mode==='exiting'||mode==='trans'){setTimeout(goHome,200);return}
 document.body.classList.remove('rc','fdown','down','blur');clearHv&&clearHv();acc=0;jumping=false;pos=tgt=0;
 IN.classList.remove('gone');document.body.classList.add('intro');hp=1;hpT=0;hpLast=0;hpPrev=0;mode='intro'}

function toNext(){if(mode==='intro'){hp=hpT=1;setTimeout(toNext,80);return}if(mode==='recap'){recapToForum();return}if(mode==='forum'||mode==='door'||mode==='exiting')return;
 if(mode==='dive'){dive.className='';$('#depth').classList.remove('on');$('#tl').classList.remove('away')}goForum()}
$('#wnext').addEventListener('click',toNext);$('#wnext').addEventListener('keydown',e=>{if(e.key==='Enter')toNext()});
function jump(i){if(mode==='trans')return;if(mode==='dive'){exitDive();setTimeout(()=>jump(i),380);return}if(mode==='intro')leaveIntro();jumping=true;document.body.classList.add('blur');tgt=pos+wrapA(i-pos);lastMove=0}
track.addEventListener('click',ev=>{const it=ev.target.closest('.item');if(!it||mode!=='tl')return;const i=+it.dataset.i;clearHv();if(E[i].q2){goRecap();return}tgt=pos=i;renderTL();enterDive()});
function clearHv(){$('#tl').classList.remove('hv');items.forEach(x=>x.classList.remove('h'))}
items.forEach(it=>{it.addEventListener('mouseenter',()=>{if(mode!=='tl')return;clearHv();it.classList.add('h');$('#tl').classList.add('hv')});it.addEventListener('mouseleave',clearHv)});

scrub.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(mode==='dive'){if(i!==cur)goTo(i)}else jump(i)});
const DOOR=$('#door'),DK=DOOR.querySelector('.dk'),DC=DOOR.querySelector('.dc');
const TR=[
 {n:'zoom',k:[{transform:'scale(1)',filter:'blur(0)'},{transform:'scale(9)',filter:'blur(16px)'}]},
 {n:'spin',k:[{transform:'rotate(0) scale(1)'},{transform:'rotate(540deg) scale(11)'}]},
 {n:'iris',k:[{clipPath:'circle(72% at 50% 50%)',transform:'scale(1)'},{clipPath:'circle(0% at 50% 50%)',transform:'scale(2.6)'}]},
 {n:'tilt',k:[{transform:'rotateX(0) translateZ(0)'},{transform:'rotateX(70deg) translateZ(760px)'}]},
 {n:'split'},
 {n:'flip',k:[{transform:'rotateY(0) scale(1)'},{transform:'rotateY(200deg) scale(7)'}]},
 {n:'tunnel'},
 {n:'strobe',k:[{transform:'scale(1)',opacity:1},{transform:'scale(1.8)',opacity:.15},{transform:'scale(3)',opacity:1},{transform:'scale(5)',opacity:.15},{transform:'scale(9)',opacity:1}],e:'steps(5,end)'},
 {n:'fall',k:[{transform:'scale(1) rotate(0)',filter:'brightness(1)'},{transform:'scale(.04) rotate(-35deg)',filter:'brightness(0)'}]}];
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function goTo(n){if(mode!=='dive')return;mode='door';setHUD();SND.whoosh(1.6);const e=E[n],T=TR[(n+TR.length-1)%TR.length];
 DOOR.querySelectorAll('.x').forEach(x=>x.remove());DC.style.cssText=`background-image:url(${e.img})`;DC.style.opacity=1;DOOR.style.opacity=1;DOOR.classList.add('on');
 DK.animate([{opacity:0},{opacity:.6}],{duration:650,fill:'forwards'});
 await DC.animate([{transform:'translateY(85vh) scale(.55) rotate(-4deg)'},{transform:'none'}],{duration:700,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'}).finished;
 await wait(120);DK.animate([{opacity:.6},{opacity:1}],{duration:900,fill:'forwards'});
 if(T.n==='split'){DC.style.opacity=0;const mk=(side)=>{const h=document.createElement('div');h.className='dc x';h.style.cssText=`background-image:url(${e.img});clip-path:inset(0 ${side?0:50}% 0 ${side?50:0}%)`;DOOR.appendChild(h);return h};
  const L=mk(0),R=mk(1);await Promise.all([L.animate([{transform:'none'},{transform:'translateX(-60vw) rotate(-14deg) scale(2.4)'}],{duration:950,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).finished,R.animate([{transform:'none'},{transform:'translateX(60vw) rotate(14deg) scale(2.4)'}],{duration:950,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).finished])}
 else if(T.n==='tunnel'){const cs=[DC];for(let k=1;k<7;k++){const c=document.createElement('div');c.className='dc x';c.style.cssText=`background-image:url(${e.img});transform:scale(${Math.pow(.72,k)});opacity:${1-k*.12}`;DOOR.insertBefore(c,DC);cs.push(c)}
  await Promise.all(cs.map((c,k)=>c.animate([{transform:`scale(${Math.pow(.72,k)})`},{transform:`scale(${Math.pow(.72,k)*14})`}],{duration:1000,delay:k*55,easing:'cubic-bezier(.55,0,.8,.4)',fill:'forwards'}).finished))}
 else await DC.animate(T.k,{duration:950,easing:T.e||'cubic-bezier(.6,0,.35,1)',fill:'forwards'}).finished;
 DK.getAnimations().forEach(a=>a.finish());DK.style.opacity=1;
 pos=tgt=n;buildDive(n);d=0;dt=0;mode='dive';$('#depth').classList.add('on');setHUD();
 await wait(80);DC.getAnimations().forEach(a=>a.cancel());DC.style.opacity=0;DOOR.querySelectorAll('.x').forEach(x=>x.remove());
 await DOOR.animate([{opacity:1},{opacity:0}],{duration:650,easing:'ease-out',fill:'forwards'}).finished;
 DOOR.classList.remove('on');DOOR.getAnimations().forEach(a=>a.cancel());DK.getAnimations().forEach(a=>a.cancel());DK.style.opacity=0}
function finishJourney(){if(mode!=='dive')return;dive.className='';$('#depth').classList.remove('on');$('#tl').classList.remove('away');done.add(cur);goRecap()}
