// Which album's sound plays: hovering a cover in the arc plays it softly; inside an album it plays fully.
{let lastHover=-1;
 setInterval(()=>{
  if(mode==='tl'){const h=document.querySelector('#track .item.h'),i=h?+h.dataset.i:-1;
   if(i!==lastHover&&i===4)SND.page();lastHover=i;SND.amb(i,.28)}
  else if(mode==='dive'||mode==='door')SND.amb(cur,.6);
  else{lastHover=-1;SND.amb(-1)}},150)}
