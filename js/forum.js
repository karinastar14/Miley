// ---------- input

// ===== forum
const FW=$('#wall'),FN=$('#fnote');let DB=null,UID=null,WISH=[],LIKES={},MINE=new Set(),seen=new Set(),fstarted=false;
const fh="WHAT’S NEXT?";$('#fhead').innerHTML=[...fh].map(c=>c===' '?'<span class="sp"></span>':'<span></span>').join('');
const fspans=[...document.querySelectorAll('#fhead span:not(.sp)')];const fletters=[...fh].filter(c=>c!==' ');
fspans.forEach((sp,k)=>{sp.textContent=fletters[k]});
setInterval(()=>{if(mode!=='forum')return;fspans.forEach(sp=>{if(Math.random()<.35){sp.style.font=fonts[Math.floor(Math.random()*10)].replace('1em','clamp(40px,6vw,96px)');sp.style.lineHeight='.9';sp.style.color=Math.random()<.18?E[Math.floor(Math.random()*10)].a:''}})},180);
const PRE=['more music','a world tour','a country album','a hannah montana movie','write a song with your dad','act again','another duet with dolly','a documentary','stay sober, stay you','come to israel'].map((t,i)=>({id:'p'+String(i).padStart(2,'0'),text:t,ts:i}));
const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)/4294967295};
function drawWall(){const have=new Set(WISH.map(w=>w.id));const txt=new Set(WISH.map(w=>w.text.toLowerCase()));const list=WISH.concat(PRE.filter(p=>!have.has(p.id)&&!txt.has(p.text))).map(w=>({...w,n:LIKES[w.id]||0})).sort((a,b)=>b.n-a.n||a.ts-b.ts).slice(0,60);
 
 FW.textContent='';list.forEach((w,k)=>{const h1=hsh(w.text+'#x'),h2=hsh('y#'+w.text);const x=9+((k*.618+h1*.25)%1)*80,y=25+((k*.7549+h2*.2)%1)*50;const el=document.createElement('div');el.className='w'+(MINE.has(w.id)?' on':'')+(seen.size&&!seen.has(w.id)?' new':'');el.tabIndex=0;el.setAttribute('role','listitem');
  el.style.cssText=`left:${x}%;top:${y}%;--r:${((h1*12)-6).toFixed(1)}deg;--fs:${Math.min(40,17+Math.log2(w.n+1)*4.5).toFixed(0)}px;max-width:20vw;z-index:${1+Math.round(h2*3)};--d:${(2.5+h2*3).toFixed(1)}s`;
  const p=document.createElement('p');p.textContent=w.text;const sm=document.createElement('small');sm.textContent=`♥ ${w.n} ${w.n===1?'person wants':'people want'} this`;el.append(p,sm);
  el.addEventListener('click',()=>toggle(w.id));el.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();toggle(w.id)}});FW.appendChild(el)});
 list.forEach(w=>seen.add(w.id));}
let saving=false;async function toggle(id){if(!DB||!UID){FN.textContent='sign in to Claude to add your voice';return}if(saving)return;saving=true;
 const pre=PRE.find(p=>p.id===id);if(pre&&!WISH.some(w=>w.id===id)){try{await DB.doc('wishes/'+id).set({text:pre.text,ts:pre.ts})}catch(e){}}
 MINE.has(id)?MINE.delete(id):MINE.add(id);LIKES[id]=(LIKES[id]||0)+(MINE.has(id)?1:-1);drawWall();
 try{await DB.doc('likes/'+UID).set({ids:[...MINE]})}catch(e){FN.textContent='couldn’t save — you can look, but not write here'}saving=false}
$('#fform').addEventListener('submit',async ev=>{ev.preventDefault();const t=$('#fin').value.trim().slice(0,80);if(!t)return;
 if(!DB||!UID){FN.textContent='sign in to Claude to add your voice';return}
 try{const ref=DB.collection('wishes').doc();await ref.set({text:t,ts:Date.now(),by:UID});$('#fin').value='';MINE.add(ref.id);await DB.doc('likes/'+UID).set({ids:[...MINE]})}
 catch(e){FN.textContent=e&&e.code==='quota_exceeded'?'the wall is full':'couldn’t post — you can look, but not write here'}});
async function startForum(){if(fstarted)return;fstarted=true;FN.textContent='loading the wall…';
 const tm=setTimeout(()=>{FN.textContent='the wall can’t be reached right now'},10000);
 try{DB=await claude.use('db');const U=await claude.use('user');UID=U?await U.id():null}catch(e){DB=null}
 if(!DB&&typeof claude==='undefined'){DB=LocalDB;UID='me'}
 if(!DB){clearTimeout(tm);FN.textContent='sign in to Claude to see and join the wall';drawWall();return}
 DB.collection('wishes').onSnapshot(s=>{clearTimeout(tm);FN.textContent=DB===LocalDB?'saved in this browser':UID?'':'sign in to add your voice';WISH=s.docs.map(d=>({id:d.id,...d.data()})).filter(w=>typeof w.text==='string');drawWall()},e=>{clearTimeout(tm);FN.textContent='the wall can’t be reached right now'});
 DB.collection('likes').onSnapshot(s=>{const c={};s.docs.forEach(d=>{const ids=(d.data()||{}).ids;if(Array.isArray(ids))ids.forEach(i=>{if(typeof i==='string')c[i]=(c[i]||0)+1});if(d.id===UID&&Array.isArray(ids))MINE=new Set(ids)});LIKES=c;drawWall()},()=>{})}
