// ---------- dive build
const tilt=()=>(Math.random()*8-4).toFixed(1);


const SITE={
fan(e){const P=e.p||[],m=e.m,Q=Array.isArray((e.q||[])[0])?e.q:(e.q?[e.q]:[]);const img=i=>P[i]?P[i][0]:e.img;
 const posts=m.map((x,i)=>`<article class="post"><div><img src="${img(i)}" alt=""></div><div><b>${x[0]}</b><h5>${x[1].split(/ — |: |\. (?=[A-Z])/)[0].replace(/\.$/,'')}</h5><p>${x[1]}</p><small>posted by admin · ${[12,48,7,203,99][i%5]} comments ♥</small></div></article>`).join('');
 const gal=P.slice(m.length).map((p,i)=>`<figure><img src="${p[0]}" alt=""><figcaption>photo ${String(i+1).padStart(2,'0')}</figcaption></figure>`).join('');
 const gb=Q.map(q=>`<div class="gb"><q>${q[0].replace(/[“”]/g,'')}</q><small>— ${q[1]}</small></div>`).join('');
 return `<div class="fx"><header><div class="wm"><small>meet</small>Miley Cyrus</div><div class="sub">♥ NEWS · PICS · TOUR DATES ♥</div><div class="mq"><span>★ MEET MILEY CYRUS OUT NOW!!! ★ #1 ON THE BILLBOARD 200 ★ BEST OF BOTH WORLDS TOUR SOLD OUT ★ PARTY IN THE U.S.A. IS EVERYWHERE ★ SIGN OUR GUESTBOOK ★</span></div><nav><a class="on">Home</a><a>News</a><a>Photos</a><a>Tour</a><a>Music</a><a>Fan Club</a></nav></header>
 <div class="cols"><aside><div class="box"><h4>♥ New album!!</h4><div><img src="${e.img}" alt=""><p style="margin-top:8px">Meet Miley Cyrus is out now ♥ hear it on disc 2 of Hannah Montana 2</p></div></div>
 <div class="box"><h4>♥ Poll</h4><div><b>Hannah or Miley??</b><div style="margin-top:6px">Miley 71%</div><div class="bar"><i style="width:71%"></i></div><div>Hannah 29%</div><div class="bar"><i style="width:29%"></i></div></div></div>
 <div class="box"><h4>♥ You are visitor #</h4><div><div class="cnt">001992</div></div></div>
 <div class="box"><h4>♥ Now playing</h4><div>♪ See You Again<br>♪ 7 Things<br>♪ Party in the U.S.A.</div></div></aside>
 <main><h3>★ Latest News ★</h3>${posts}<h3>★ Photo Gallery ★</h3><div class="gal">${gal}</div><h3>★ Guestbook ★</h3>${gb}</main></div>
 ${reveal(e)}<footer>© 2007 · best viewed in 1024×768 · a student recreation, not an official site</footer></div>`},
zine(e){const P=e.p||[],m=e.m,Q=Array.isArray((e.q||[])[0])?e.q:(e.q?[e.q]:[]);let pi=0;const sq='<svg class="squig" viewBox="0 0 600 28" preserveAspectRatio="none"><path d="M0 14 Q 25 0 50 14 T 100 14 T 150 14 T 200 14 T 250 14 T 300 14 T 350 14 T 400 14 T 450 14 T 500 14 T 550 14 T 600 14" fill="none" stroke="#E71DBF" stroke-width="5" stroke-linecap="round"/></svg>';
 const stk=['FREE!!','23 SONGS','NO LABEL'];
 const pages=m.map((x,i)=>{const ph=[P[pi++],P[pi++],i===m.length-1?P[pi++]:null].filter(Boolean);return `<section class="zp" style="--r:${[-2.5,2,-1.5][i%3]}deg"><div class="stk">${stk[i%3]}</div><span class="dt">${x[0]}</span><h4>${['she starts something','she kisses who she wants','she gives it away'][i]||''}</h4><p>${x[1]}</p><div class="blobs">${ph.map(p=>`<img class="blob" src="${p[0]}" alt="" style="aspect-ratio:${Math.min(1.45,Math.max(.8,p[1]))};object-position:50% ${p[1]<1?0:25}%">`).join('')}</div>${sq}</section>${Q[i]?`<div class="qz">${Q[i][0]}<small>${Q[i][1]}</small></div>`:''}`}).join('');
 const rest=P.slice(pi).map(p=>`<img class="blob" src="${p[0]}" alt="">`).join('');
 return `<div class="ttl">${e.hl}</div>${pages}<section class="zp" style="--r:1.5deg"><h4>more weird</h4><div class="blobs">${rest}</div></section>${reveal(e)}`},
punk(e){const P=e.p||[],m=e.m,Q=Array.isArray((e.q||[])[0])?e.q:(e.q?[e.q]:[]);
 const heads=['SOBER.','MIDNIGHT SKY','FELL OFF. GOT UP.','MAXX.','THE SPLIT.'];
 const fl=m.map((x,i)=>`<div class="fl${i%2?' pk':''}" style="--r:${[-2,1.5,-1,2.5,-1.5][i%5]}deg"><div class="px"><img src="${(P[i*2]||P[0])[0]}" alt=""></div><span class="dt">${x[0]}</span><h4>${heads[i]||''}</h4><p>${x[1]}</p></div>`).join('');
 const extra=P.filter((p,i)=>i%2===1&&i<m.length*2).map((p,i)=>`<div class="fl${i%2?'':' pk'}" style="--r:${[1.5,-2,2,-1][i%4]}deg"><div class="px"><img src="${p[0]}" alt=""></div></div>`).join('');
 const rq=q=>`<div class="rq">${q[0].replace(/[“”]/g,'').split(' ').map((w,i)=>`<span style="--r:${((i*37)%7)-3}deg">${w}</span>`).join('')}<small>${q[1]}</small></div>`;
 return `<div class="wall">${fl}${Q[0]?rq(Q[0]):''}${extra}${Q[1]?rq(Q[1]):''}${reveal(e)}</div>`}};
function reveal(e){return `<div class="rv"><div class="rc" style="background-image:url(${e.img})"></div><p>and from all of this came</p><h4>${e.tx?e.t:''}</h4>${e.b?`<p style="margin:6px 0 10px">${e.b[0]}</p><em>${e.b[1]}</em>`:''}</div>`}
function buildSite(e){dive.className='on site '+e.site;if(e.cp){const [a,b,c,d2,f]=e.cp;dive.style.cssText=`--cbg:${a};--ccard:${b};--cink:${c};--ctx:${d2};--cacc:${f}`}else dive.style.cssText='';
 dive.innerHTML=`<div id="sitev"><div id="site" class="s-${e.site}">${SITE[e.site](e)}</div></div>`;
 layers=[{date:e.y},...e.m.map(x=>({date:x[0]})),{date:e.y}].map((l,i)=>({...l,z:i,x:0,y:0,el:null}));
 const S=$('#site');const fit=()=>{const h=S.offsetHeight-innerHeight;maxD=Math.max(2,h/innerHeight*3)};fit();S.querySelectorAll('img').forEach(im=>im.addEventListener('load',fit));lastStep=-1}
function renderSite(){const S=$('#site');if(!S)return;const h=Math.max(0,S.offsetHeight-innerHeight);const p=Math.min(1,Math.max(0,d/maxD));S.style.transform=`translate3d(0,${-p*h}px,0)`;
 const n=layers.length;const L=layers[Math.min(n-1,Math.floor(p*n))];if(L)$('#dates').textContent=L.date;$('#depth b').style.height=Math.min(100,dt/maxD*100)+'%'}

function buildBook(e){const P=e.p||[],m=e.m,Q=e.q||[],ph=(i,cls,st)=>P[i]?`<div class="bp ${cls||''}" style="${st}"><img src="${P[i][0]}" alt=""></div>`:'';
 const pages=[
 `<div class="pg bcov"><div class="cvi" style="background-image:url(${e.img})"></div><div class="lbl2">2016 — 2017</div></div>`,
 `<div class="pg end"><div class="bigt" style="left:10%;top:30%">Back to<br>the start.</div><div class="bh" style="left:10%;bottom:14%">a diary · 2016 — 2017</div></div>`,
 `<div class="pg">${ph(6,'','left:12%;top:9%;width:62%;height:52%;transform:rotate(-3deg)')}<div class="bd" style="left:12%;top:68%">2016</div><div class="bh" style="left:12%;top:73%;width:76%">${m[0][1]}</div><div class="pn" style="right:6%">1</div></div>`,
 `<div class="pg">${ph(1,'t2','left:30%;top:7%;width:52%;height:58%;transform:rotate(2.5deg)')}<div class="bq" style="left:9%;top:68%;width:84%">${Q[0]?Q[0][0]:''}<small>${Q[0]?Q[0][1]:''}</small></div><div class="pn" style="left:6%">2</div></div>`,
 `<div class="pg">${ph(2,'','left:14%;top:12%;width:56%;height:50%;transform:rotate(1.5deg)')}<div class="bd" style="left:14%;top:70%">${m[1][0]}</div><div class="bh" style="left:14%;top:75%;width:72%">${m[1][1]}</div><div class="pn" style="right:6%">3</div></div>`,
 `<div class="pg">${ph(5,'t2','left:18%;top:8%;width:48%;height:62%;transform:rotate(-2deg)')}<div class="bd" style="left:12%;top:76%">${m[2][0]}</div><div class="bh" style="left:12%;top:81%;width:76%">${m[2][1]} <span style="color:#a0605a">— one day at a time.</span></div><div class="pn" style="left:6%">4</div></div>`,
 `<div class="pg">${ph(0,'','left:8%;top:10%;width:80%;height:40%;transform:rotate(-1.5deg)')}${ph(7,'t2','left:52%;top:50%;width:34%;height:34%;transform:rotate(4deg)')}<div class="bd" style="left:10%;top:60%">${m[3][0]}</div><div class="bh" style="left:10%;top:65%;width:40%">${m[3][1]}</div><div class="pn" style="right:6%">5</div></div>`,
 `<div class="pg">${ph(3,'','left:8%;top:8%;width:60%;height:34%;transform:rotate(2deg)')}${ph(4,'t2','left:32%;top:40%;width:60%;height:34%;transform:rotate(-2.5deg)')}<div class="bq" style="left:9%;top:76%;width:84%;font-size:clamp(15px,1.5vw,24px)">${Q[1]?Q[1][0]:''}<small>${Q[1]?Q[1][1]:''}</small></div><div class="pn" style="left:6%">6</div></div>`,
 `<div class="pg">${ph(8,'','left:12%;top:12%;width:70%;height:46%;transform:rotate(-2deg)')}<div class="bh" style="left:12%;top:68%;width:76%">us, backstage. ♡</div><div class="pn" style="right:6%">7</div></div>`,
 `<div class="pg" style="text-align:center"><div style="position:absolute;left:20%;top:9%;width:60%;aspect-ratio:1;background:url(${e.img}) center/cover;box-shadow:0 8px 20px rgba(60,30,10,.35);transform:rotate(-1deg)"></div><div class="bd" style="left:0;right:0;top:66%">and from all of this came</div><div class="bh" style="left:0;right:0;top:71%">${e.b?e.b[0]:''}</div><div class="bd" style="left:0;right:0;top:80%;color:#a0605a">${e.b?e.b[1]:''}</div><div class="pn" style="left:6%">8</div></div>`,
 `<div class="pg end"></div>`,
 `<div class="pg cov"></div>`];
 const NL=pages.length/2;let h='<div id="dbg" class="bg-book"></div><div id="book">';
 for(let i=0;i<NL;i++)h+=`<div class="lf" data-i="${i}">${pages[2*i]}${pages[2*i+1].replace('class="pg','class="pg bk')}<div class="sh"></div></div>`;
 dive.className='on book';dive.style.cssText='';dive.innerHTML=h+'</div><div id="bkc"><b></b>SCROLL TO TURN THE PAGES</div>';
 const dates=['2016 — 2017','2016',m[1][0],m[3][0],'2017','2016 — 2017'];
 layers=[...dive.querySelectorAll('#book .lf')].map((el,i)=>({el,z:i,date:dates[i]||'',x:0,y:0}));maxD=NL-.1;lastStep=-1}
function renderBook(){const B=$('#book');if(!B)return;const NL=layers.length;
 layers.forEach((l,i)=>{const f=Math.min(1,Math.max(0,d-i));const a=-180*(f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2);l.el.style.transform=`rotateY(${a}deg)`;l.el.style.zIndex=f>.5?i+1:NL*2-i;l.el.querySelector('.sh').style.opacity=Math.sin(f*Math.PI)*.9});
 const open=Math.min(1,Math.max(0,d)),close=Math.min(1,Math.max(0,d-(NL-1)));const sx=-25*(1-open)+25*close;
 B.style.transform=`translate(calc(-50% + ${sx}%),-48%) scale(${.92+.08*open-.08*close})`;const pc=$('#bkc b'),pn=Math.min(NL,Math.max(1,Math.ceil(d+.01)));if(pc){if(pc.dataset.n&&+pc.dataset.n!==pn)SND.page();pc.dataset.n=pn;pc.textContent=`${pn} / ${NL}`}
 $('#depth b').style.height=Math.min(100,dt/maxD*100)+'%'}

const ZG=['cage','swing','burn','sky','spiral'];
function buildZ(e){let k=1.0;const one=e.g==='sky'||e.g==='spiral';const slot=a=>{a.forEach(it=>layers.push({...it,z:k}));k+=1.0};
 const Q=e.q?(Array.isArray(e.q[0])?e.q:[e.q]):[];const PH=e.p||[];let pi=0,qi=0;const per=PH.length?Math.ceil(PH.length/e.m.length):0;
 const ph=(p)=>`<div class="ph${p[1]>1.05?' wide':''}" style="transform:rotate(${tilt()}deg)"><img src="${p[0]}" alt=""></div>`;
 const qt=q=>`<div class="quote">${q[0]}<small>${q[1]}</small></div>`;
 slot([{html:`<div class="hl" style="font:${fontOf(e)};font-size:clamp(54px,8vw,130px)"><span>${e.hl}</span></div>`,x:0,y:0,date:e.y}]);
 let side=1,alt=1;
 e.m.forEach((m,j)=>{slot([{html:`<div class="clip${m[2]?' rumor':''}"><div class="d"><span>${m[0]}</span>${m[2]?'<em>RUMOUR · UNCONFIRMED</em>':''}</div><p>${m[1]}</p></div>`,x:one?side*8:0,y:j%2?5:-5,date:m[0]}]);
  const cnt=e.pm?e.pm[j]:per;const mine=[];for(let r=0;r<cnt&&pi<PH.length;r++,pi++)mine.push(PH[pi]);
  if(one)mine.forEach(p=>{slot([{html:ph(p),x:alt*30,y:alt*6,date:m[0]}]);alt*=-1});
  else for(let r=0;r<mine.length;r+=2){const a=[{html:ph(mine[r]),x:-34,y:alt*9,date:m[0]}];if(mine[r+1])a.push({html:ph(mine[r+1]),x:34,y:-alt*9,date:m[0]});slot(a);alt*=-1}
  if(Q.length&&j===Math.floor(e.m.length/2)-1&&qi<Q.length-1){slot([{html:qt(Q[qi]),x:one?-side*18:0,y:0,date:m[0]}]);qi++}
  side*=-1});
 while(qi<Q.length){slot([{html:qt(Q[qi]),x:one?side*18:0,y:0,date:e.y}]);qi++;side*=-1}
 slot([{html:`<div class="reveal"><div class="cv" style="background-image:url(${e.hi||e.img})"></div><p>and from all of this came</p>${e.tx?`<h3 style="font:${fontOf(e)};font-size:clamp(36px,5.5vw,84px)">${e.t}</h3>`:''}${e.b?`<div class="born"><b>${e.b[0]}</b><span>${e.b[1]}</span></div>`:''}</div>`,x:0,y:0,date:e.y}]);
 maxD=layers[layers.length-1].z;
 dive.className='on '+e.g;if(e.cp){const [a,b,c,d2,f]=e.cp;dive.style.cssText=`--cbg:${a};--ccard:${b};--cink:${c};--ctx:${d2};--cacc:${f}`}else dive.style.cssText='';
 dive.innerHTML=`<div id="dbg" class="bg-${e.g}"></div>`+layers.map((l,j)=>`<div class="L" data-j="${j}">${l.html}</div>`).join('');layers.forEach(l=>{l.r=(Math.random()*10-5).toFixed(1);l.side=l.x>0?1:l.x<0?-1:0});lastStep=-1;
 layers.forEach((l,j)=>l.el=dive.querySelector(`.L[data-j="${j}"]`))}
function buildDive(i){const e=E[i];layers=[];cur=i;if(e.g==='book')return buildBook(e);if(e.site)return buildSite(e);if(ZG.includes(e.g))return buildZ(e);let k=0;const add=(html,x,y,date,z)=>{layers.push({html,x,y,z:z??k,date});k+=.9};
 k=1.0;
 add(`<div class="hl" style="font:${fontOf(e)};font-size:clamp(54px,9vw,150px)">${e.hl}</div>`,0,0,e.y);
 const pos2=[[-24,-14],[22,10],[-20,16],[24,-16],[-6,22],[8,-22]];
 const Q=e.q?(Array.isArray(e.q[0])?e.q:[e.q]):[];const PH=e.p||[];let pi=0,qi=0;const per=PH.length?Math.ceil(PH.length/e.m.length):0;
 const photo=(src,ar,x,y,z,date)=>layers.push({html:`<div class="ph${ar>1.05?' wide':''}" style="transform:rotate(${tilt()}deg)"><img src="${src}" alt=""></div>`,x,y,z,date});
 e.m.forEach((m,j)=>{const [x,y]=pos2[j%6];add(`<div class="clip${m[2]?' rumor':''}" style="transform:rotate(${tilt()}deg)"><div class="d"><span>${m[0]}</span>${m[2]?'<em>RUMOUR · UNCONFIRMED</em>':''}</div><p>${m[1]}</p></div>`,x,y,m[0]);
  if(PH.length){const cnt=e.pm?e.pm[j]:per;for(let r=0;r<cnt&&pi<PH.length;r++,pi++){const [px,py]=pos2[(j+3+r*2)%6];photo(PH[pi][0],PH[pi][1],px*1.1,py,k-.6+r*(cnt>3?.22:.32),m[0])}}
  else if(j%2===0){const [px,py]=pos2[(j+3)%6];layers.push({html:`<div class="ph" style="transform:rotate(${tilt()}deg)"><i style="display:block;width:100%;aspect-ratio:4/5;background:url(${e.img}) ${[20,80,50,10][j%4]}% ${[30,60,20,80][j%4]}%/${260+j*40}%"></i></div>`,x:px*1.1,y:py,z:k-.45,date:m[0]})}
  if(Q.length&&j===Math.floor(e.m.length/2)-1&&qi<Q.length-1){add(`<div class="quote">${Q[qi][0]}<small>${Q[qi][1]}</small></div>`,0,0,m[0]);qi++}});
 while(qi<Q.length){add(`<div class="quote">${Q[qi][0]}<small>${Q[qi][1]}</small></div>`,0,0,e.y);qi++}
 add(`<div class="reveal"><div class="cv" style="background-image:url(${e.img})"></div><p>and from all of this came</p>${e.tx?`<h3 style="font:${fontOf(e)};font-size:clamp(36px,5.5vw,84px)">${e.t}</h3>`:''}${e.b?`<div class="born"><b>${e.b[0]}</b><span>${e.b[1]}</span></div>`:''}</div>`,0,0,e.y);
 maxD=layers[layers.length-1].z;
 dive.className='on '+e.g+(e.g==='catalog'?' light':'');if(e.cp){const [a,b,c,d2,f]=e.cp;dive.style.cssText=`--cbg:${a};--ccard:${b};--cink:${c};--ctx:${d2};--cacc:${f}`}else dive.style.cssText='';dive.innerHTML=`<div id="dbg" class="bg-${e.g}"></div>`+layers.map((l,j)=>`<div class="L" data-j="${j}">${l.html}</div>`).join('');layers.forEach(l=>l.r=(Math.random()*10-5).toFixed(1));lastStep=-1;
 dive.querySelectorAll('.door i').forEach(t=>t.style.backgroundImage=`url(${e.img})`);
 layers.forEach((l,j)=>l.el=dive.querySelector(`.L[data-j="${j}"]`));}
function door(p,v,el){const ts=el.querySelectorAll('i'),q=Math.min(1,Math.max(0,p));
 ts.forEach((t,n)=>{const sx=n%2?1:-1,sy=n>1?1:-1;let tr='',op=1-Math.max(0,q-.6)/.4,ex='';
  if(v==='shatter'){tr=`translate(${sx*q*70}vw,${sy*q*55}vh) rotate(${sx*sy*q*70}deg)`}
  else if(v==='tear'){tr=`translateX(${sx*q*60}vw) rotate(${sx*q*8}deg)`}
  else if(v==='flip'){tr=`perspective(800px) rotateY(${-q*180}deg)`;ex='left'}
  else if(v==='burn'){const R=q*95;tr='scale('+(1+q*.08)+')';t.style.filter='contrast(1.15) saturate('+(1+q*1.2)+')';op=1;const mk=q<=0.01?'none':'radial-gradient(circle at '+(50+(n%2?-1:1)*20)+'% '+(50+(n>1?-1:1)*20)+'%,transparent '+R+'%,#000 '+(R+9)+'%)';t.style.webkitMaskImage=t.style.maskImage=mk;t.style.boxShadow='none';if(n===0){el.style.filter='drop-shadow(0 0 '+(8+q*30)+'px rgba(255,110,0,'+(q>0?.9:0)+')) drop-shadow(0 0 '+(q*12)+'px rgba(200,16,46,.9))'}}
  else if(v==='sky'){tr=`translateY(${-q*40}vh) scale(${1+q})`;t.style.filter=`blur(${q*14}px)`;op=1-q}
  else {tr=`scale(${1+q*.6}) skewY(${sy*q*12}deg)`;t.style.filter=`hue-rotate(${q*220}deg) blur(${q*6}px)`;op=1-q}
  t.style.transform=tr;t.style.opacity=op;if(v==='flip'){t.style.transformOrigin='0 50%'}});
 el.style.transformOrigin='0 50%';}
let lastStep=-1,NEAR=-1;
const GR={
z:(l,rel,W,H)=>{const f=1+Math.max(0,rel)*.8;return[`translate3d(${l.x*W*f}px,${l.y*H*f}px,${-rel*720}px)`,rel<-.25||rel>1.85?0:Math.min(1,(1.85-rel)/.85)*(rel<0?Math.max(0,1+rel/.25):1),'']},
swing:(l,rel,W,H)=>{if(rel>1.7||rel<-.9)return['',0,''];const sg=l.side;if(rel>=0){const e=rel*rel;return[`translate3d(${l.x*W}px,${(l.y-e*55)*H}px,${-rel*260}px) rotate(${sg*e*16}deg)`,Math.min(1,(1.7-rel)/.7),'']}return[`translate3d(${l.x*W}px,${(l.y-rel*70)*H}px,0) rotate(${sg*rel*-8}deg)`,Math.max(0,1+rel/.9),'']},
sky:(l,rel,W,H)=>{const th=rel*.95;if(Math.abs(th)>1.75)return['',0,''];const R=Math.min(40*W,620),c=Math.cos(th);return[`translate3d(${Math.sin(th)*R}px,${(l.y*.6-rel*7)*H}px,${(c-1)*R}px) rotateY(${-th*57}deg)`,Math.max(0,Math.min(1,(c-.05)/.5)),`blur(${(1-c)*5}px)`]},
spiral:(l,rel,W,H)=>{if(rel>1.9||rel<-.4)return['',0,''];const a=rel*1.4+(l.side<0?Math.PI:0),r=Math.max(0,rel)*30+Math.abs(l.x)*.6;return[`translate3d(${Math.cos(a)*r*W}px,${Math.sin(a)*r*H}px,${-rel*650}px) rotate(${-rel*30}deg)`,rel<0?Math.max(0,1+rel/.4):Math.min(1,(1.9-rel)/.8),'']}};
GR.catalog=(l,rel,W,H,t,j)=>{const n=j-1,col=((n%3)+3)%3,row=Math.floor(n/3),rows=Math.ceil((layers.length-1)/3),y=row*46-Math.min(1,Math.max(0,(d-.6)/(maxD-.6)))*(rows-1)*46+6;if(l.door)return GR.z(l,rel,W,H);if(y<-90||y>95)return['',0,''];return[`translate3d(${(col-1)*31*W}px,${y*H}px,0)`,1,'']};
GR.cage=GR.z;GR.burn=GR.z;
function renderDive(t){if(E[cur].g==='book')return renderBook();if(E[cur].site)return renderSite();const e=E[cur],W=window.innerWidth/100,H=window.innerHeight/100,bg=dive.querySelector('#dbg');let st=Math.round(d/.9);
 if(st!==lastStep){if(lastStep>=0){if(e.g==='cut'){bg.classList.add('flash');setTimeout(()=>bg.classList.remove('flash'),70)}}lastStep=st}
 const q=Math.min(1,Math.max(0,d/maxD));
 if(e.g==='burn')bg.style.setProperty('background',`radial-gradient(ellipse at 50% 110%,rgba(200,16,46,${.15+q*.75}),rgba(255,120,0,${q*.25}) 35%,#070707 70%)`,'important');
 if(e.g==='sky')bg.style.setProperty('background',`linear-gradient(${q>.85?'#E9EEF5':'#8DA9CB'},${q>.85?'#8DA9CB':'#06446B'} ${60-q*30}%,#152C47)`,'important');
 if(e.g==='spiral')bg.style.setProperty('--ang',(d*60)+'deg');
 const bars=dive.querySelector('.bars');if(bars){bars.style.transform=`scaleX(${1+q*4})`;bars.style.opacity=1-q*.9}
 layers.forEach((l,j)=>{const rel=l.z-d;let r;if(l.door){r=GR.z(l,Math.max(rel,-.4),W,H);door(d,e.v,l.el.firstChild)}else r=GR[e.g](l,rel,W,H,t,j,st);
  let [tr,op,fl]=r;l.el.style.transform=`translate(-50%,-50%) ${tr}`;l.el.style.opacity=op;l.el.style.filter=fl;l.el.style.visibility=op<=.01?'hidden':'visible';
  if(e.g==='burn'&&!l.door){const m=Math.max(0,Math.min(160,(1.6-rel)/1.1*160));l.el.style.webkitMaskImage=l.el.style.maskImage=m>=150?'none':`radial-gradient(circle at 50% 50%,#000 ${m}%,transparent ${m+25}%)`}});
 $('#depth b').style.height=Math.min(100,dt/maxD*100)+'%';}
function enterDive(){const i=Math.round(pos);if(E[i].q2)return;buildDive(i);d=0;dt=0;mode='dive';$('#tl').classList.add('away');$('#depth').classList.add('on');setHUD()}
function exitDive(){if(mode!=='dive')return;mode='exiting';dive.classList.add('exit');$('#depth').classList.remove('on');done.add(cur);
 setTimeout(()=>{dive.className='';$('#tl').classList.remove('away');mode='tl';acc=0;setHUD()},360);}
