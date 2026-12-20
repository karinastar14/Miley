const LITE=matchMedia('(pointer:coarse),(max-width:820px)').matches;
const N=E.length,$=s=>document.querySelector(s),track=$('#track'),dive=$('#dive'),scrub=$('#scrub');
const SP=()=>Math.max(window.innerWidth*0.46,380);
const fontOf=e=>`${e.fs||'normal'} ${e.fw||400} 1em ${e.f},sans-serif`;
