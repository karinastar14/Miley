// ---------- intro
const fonts=E.slice(0,10).map(fontOf);
const NA=E.filter(e=>!e.q2).length,ST=$('#strobe'),MN=$('#mname');let introReady=false,pk=0;
MN.innerHTML=[...'MILEY'].map((c,k)=>`<span style="--r:${(k*47%30)-15}deg">${c}</span>`).join('');
const mls=[...MN.children],rf=()=>fonts[Math.floor(Math.random()*fonts.length)].replace('1em','1em');
mls.forEach(sp=>{sp.style.font=rf();sp.style.fontSize='1em';sp.style.lineHeight='.85'});
setInterval(()=>{if(mode!=='intro')return;mls.forEach(sp=>{if(Math.random()<.35){sp.style.font=rf();sp.style.fontSize='1em';sp.style.lineHeight='.85';sp.style.color=Math.random()<.18?E[Math.floor(Math.random()*NA)].a:''}})},170);
const PAP=$('#pap'),pause=ms=>new Promise(r=>setTimeout(r,ms));
// one camera going off: a burst of light somewhere on screen, the shutter, sometimes the flash recharging
function snap(x,y,wash=true,loud=1){const b=document.createElement('b');b.style.left=(x??10+Math.random()*80)+'%';b.style.top=(y??10+Math.random()*80)+'%';PAP.appendChild(b);
 if(wash){const w=document.createElement('i');PAP.appendChild(w);setTimeout(()=>w.remove(),260)}setTimeout(()=>b.remove(),360);SND.shutter(loud,Math.random()<.25)}
async function paparazzi(n,gap){for(let k=0;k<n;k++){snap(null,null,Math.random()<.5,.6+Math.random()*.5);await pause(gap*(.5+Math.random()))}}
async function buildName(){
 for(let k=0;k<mls.length;k++){mls[k].classList.add('in');await pause(140);snap(20+k*15,37,false,.9)}   // each letter lands under a flash
 const until=performance.now()+2600;while(performance.now()<until){if(Math.random()<.55)snap(null,null,Math.random()<.3,.5+Math.random()*.4);await pause(180+Math.random()*260)}  // the name keeps changing, cameras keep going
 await paparazzi(7,70);snap(50,40,true,1.1);                     // the closing burst
 await pause(250);introReady=true;IN.classList.add('ready')}
let entered=false,letIn;const enteredP=new Promise(r=>letIn=r);
function begin(withSound){if(entered)return;entered=true;SND.start(withSound);$('#enter').classList.add('gone');letIn()}
$('#enterOn').addEventListener('click',e=>{e.stopPropagation();begin(true)});
$('#enterOff').addEventListener('click',e=>{e.stopPropagation();begin(false)});
(async()=>{const cv=E.filter(e=>!e.q2).map(e=>e.img);await enteredP;await paparazzi(6,110);await Promise.race([Promise.all(cv.map(src=>new Promise(r=>{const im=new Image();im.onload=im.onerror=r;im.src=src}))),new Promise(r=>setTimeout(r,1800))]);
 for(let k=0;k<cv.length;k++){ST.style.backgroundImage=`url(${cv[k]})`;ST.classList.remove('zz');void ST.offsetWidth;ST.classList.add('zz');snap(null,null,true,.8);await new Promise(r=>setTimeout(r,k<3?170:115))}
 snap(50,50,true,1.1);ST.style.background='#fff';await new Promise(r=>setTimeout(r,60));ST.style.background='#000';ST.classList.add('done');buildName()})();
$('#intro').addEventListener('click',ev=>{if(!entered)return;ev.stopPropagation();const g=ev.target.closest('[data-go]');if(g&&g.dataset.go==='forum'){hp=hpT=1;setTimeout(()=>goForum(),80);return}showOne()},true);
let hp=0,hpT=0,hpLast=0;const IN=$('#intro'),TL=$('#tl');
function showOne(){if(mode!=='intro'||!introReady)return;hpT=1;hpLast=0}
let hpPrev=0;function introFrame(t){const dt=Math.min(.05,hpPrev?(t-hpPrev)/1000:.016);hpPrev=t;if(hpT<1&&hpLast&&t-hpLast>220){hpT=hpT>.12?1:0;hpLast=0}
 hp+=(hpT-hp)*(1-Math.exp(-dt*6.5));if(Math.abs(hpT-hp)<.004)hp=hpT;const e=hp<.5?4*hp*hp*hp:1-Math.pow(-2*hp+2,3)/2;
 IN.style.transform=`translate3d(0,${-e*100}vh,0)`;TL.classList.add('drag');pk+=((introReady?1:0)-pk)*(1-Math.exp(-dt*2.6));TL.style.transform=`translate3d(0,${(1-e)*57+(1-pk)*45}vh,0)`;TL.style.opacity=Math.min(1,pk*1.4);
 pos=tgt=-(1-e)*2-(1-pk)*3;renderTL();
 if(hp>=1){IN.classList.add('gone');TL.classList.remove('drag');TL.style.transform='';TL.style.opacity='';document.body.classList.remove('intro','down');mode='tl';acc=0;pos=tgt=0;lastMove=performance.now();setHUD()}}
let lockT=0;const lock=()=>{lockT=performance.now()+900};
function leaveIntro(){if(mode!=='one')return;lock();mode='tl';pos=tgt=0;done.clear?0:0;document.body.classList.remove('down','intro');acc=0;renderTL();setHUD()}
function backToIntro(){lock();mode='intro';acc=0;document.body.classList.add('intro');$('#intro').classList.remove('gone')}
