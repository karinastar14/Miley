// ---------- timeline render
function wrapA(x){x=((x+NA/2)%NA+NA)%NA-NA/2;return x}
function renderTL(){const R=Math.max(innerWidth*.55,innerHeight*.95),cw=Math.min(innerHeight*.46,innerWidth*.29),st=(cw*.9/R)*180/Math.PI;items.forEach((el,i)=>{if(E[i].q2){el.style.display='none';return}const dx=wrapA(i-pos),ad=Math.abs(dx),a=dx*st,r=a*Math.PI/180;
 const s=Math.max(.8,1-ad*.07),x=-R*Math.sin(r),y=R*(1-Math.cos(r));el.style.display=Math.abs(a)>110?'none':'';
 el.style.transform=`translate3d(${x}px,${y}px,0) rotate(${-a}deg) scale(${s})`;el.style.zIndex=100-Math.round(ad*10);el.querySelector('.cov').style.filter=ad<.5?'none':`brightness(${Math.max(.45,.85-ad*.1)})`;el.querySelector('.meta').style.opacity=0});
 btws.forEach(b=>b.style.display='none');$('#gate').classList.remove('on');}
