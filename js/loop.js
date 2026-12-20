// ---------- loop
function loop(t){if(mode==='intro'){introFrame(t);requestAnimationFrame(loop);return}
 if(mode==='tl'||mode==='exiting'){if(!jumping&&t-lastMove>140)tgt=Math.round(tgt);const k=jumping?.16:.12;pos+=(tgt-pos)*k;if(Math.abs(tgt-pos)<.0015)pos=tgt;if(pos>=NA-.5){pos-=NA;tgt-=NA}else if(pos<-.5){pos+=NA;tgt+=NA}if(jumping&&Math.abs(tgt-pos)<.02){jumping=false;document.body.classList.remove('blur')}renderTL()}
 if(mode==='dive'||mode==='exiting'){d+=(dt-d)*.12;if(layers.length)renderDive(t)}
 if(mode!=='intro')setHUD();requestAnimationFrame(loop)}
addEventListener('resize',renderTL);renderTL();requestAnimationFrame(loop);
