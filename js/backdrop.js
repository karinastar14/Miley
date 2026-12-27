// The arc's background follows the album under the mouse, or the one at the top of the arc.
// Two layers cross-fade so the colour never jumps.
{const L=[...document.querySelectorAll('#tlbg i')];let shown=-1,front=0;
 setInterval(()=>{if(mode!=='tl'&&mode!=='intro')return;
  const h=document.querySelector('#track .item.h');const i=h?+h.dataset.i:((Math.round(pos)%NA)+NA)%NA;
  if(i===shown||!E[i])return;shown=i;front^=1;const e=E[i],el=L[front];
  if(LITE)el.style.background=`radial-gradient(circle at 50% 42%,${e.a}aa,#0B0B0B 72%)`;else el.style.backgroundImage=`url(${e.img})`;
  el.classList.add('on');L[front^1].classList.remove('on')},120)}
