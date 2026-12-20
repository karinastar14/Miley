// ---------- HUD
function setHUD(){document.body.classList.toggle('indive',mode==='dive'||mode==='door');document.body.classList.toggle('lightdive',(mode==='dive'||mode==='door')&&E[cur]&&(E[cur].g==='book'||E[cur].g==='catalog'));const i=Math.round(pos),e=E[Math.max(0,Math.min(N-1,i))];document.documentElement.style.setProperty('--acc',e.a);
 const L=$('#logo');L.style.font=fontOf(e);L.style.fontSize='30px';L.textContent='MILEY';
 {const P=$('#play');if(e.song){P.style.display='';P.href='https://open.spotify.com/search/'+encodeURIComponent(e.song+' Miley Cyrus');if(P.querySelector('span').textContent!==e.song){P.querySelector('span').textContent=e.song;P.classList.add('again');void P.offsetWidth;P.classList.remove('again')}}else P.style.display='none'}
 $('#count').textContent=`${String(Math.min(i+1,10)).padStart(2,'0')} / 10`;
 if(!(mode==='dive'&&E[cur]&&E[cur].site))$('#dates').textContent=mode==='dive'?(layers[Math.max(0,Math.min(layers.length-1,Math.round(d)))]?.date||''):'';
 $('#hint').textContent=mode==='dive'?(cur<NA-1?'scroll ↓ — it carries you into the next one · esc to surface':'scroll ↓ — look back, then what’s next'):(mode==='end'?'scroll ↑ to go back':'scroll to turn the circle · click a cover to start the journey');
 $('#accline').style.width=mode==='dive'?(Math.min(1,dt/maxD)*100)+'vw':((pos/(N-1))*100)+'vw';
 scrub.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('cur',k===i));}
