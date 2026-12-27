// Sound — made in the browser with Web Audio, no audio files.
// Nothing plays until the visitor taps (browsers require it); the choice is remembered.
const SND=(()=>{
 let ac=null,master=null,noise=null,crowdG=null,on=false;
 try{on=localStorage.getItem('miley-sound')!=='off'}catch(e){on=true}
 const btn=document.getElementById('snd');
 const paint=()=>{if(btn){btn.textContent=on?'Sound on':'Sound off';btn.setAttribute('aria-pressed',on)}};

 function init(){
  if(ac)return ac;
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
  master=ac.createGain();master.gain.value=on?1:0;master.connect(comp);
  // two seconds of white noise, reused by every sound
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  return ac}

 const src=()=>{const s=ac.createBufferSource();s.buffer=noise;return s};
 const env=(g,t,a,peak,dec)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)};

 // a far-away crowd: two bands of filtered noise with slow swells
 function crowd(){
  crowdG=ac.createGain();crowdG.gain.value=0;crowdG.connect(master);
  [[700,.7],[2400,1.2]].forEach(([f,q],k)=>{
   const s=src();s.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q;
   const g=ac.createGain();g.gain.value=k?.35:.8;
   const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=.13+k*.07;lg.gain.value=.35;lfo.connect(lg);lg.connect(g.gain);lfo.start();
   s.connect(bp);bp.connect(g);g.connect(crowdG);s.start()})}
 function crowdTo(v,sec){if(!ac)return;if(!crowdG)crowd();const t=ac.currentTime;crowdG.gain.cancelScheduledValues(t);crowdG.gain.setValueAtTime(crowdG.gain.value,t);crowdG.gain.linearRampToValueAtTime(v,t+sec)}

 // camera flash: a bright click and a short hiss
 function flash(){if(!ac)return;const t=ac.currentTime;
  const s=src(),hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=3200;const g=ac.createGain();env(g,t,.002,.55,.07);
  s.connect(hp);hp.connect(g);g.connect(master);s.start(t);s.stop(t+.12);
  const o=ac.createOscillator(),og=ac.createGain();o.type='square';o.frequency.setValueAtTime(2400+Math.random()*600,t);env(og,t,.001,.08,.03);
  o.connect(og);og.connect(master);o.start(t);o.stop(t+.06)}

 // a camera: mirror slap + shutter, two clicks a few ms apart; sometimes the flash recharging
 function shutter(loud=1,whine=false){if(!ac)return;const t=ac.currentTime+Math.random()*.01;
  [[0,.5,4200],[.045+Math.random()*.02,.35,2600]].forEach(([dt,v,f])=>{const s=src(),bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=.9;
   const g=ac.createGain();env(g,t+dt,.001,v*loud,.035);s.connect(bp);bp.connect(g);g.connect(master);s.start(t+dt);s.stop(t+dt+.06)});
  if(whine){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(2800,t+.08);o.frequency.exponentialRampToValueAtTime(9000,t+.6);
   g.gain.setValueAtTime(0,t+.08);g.gain.linearRampToValueAtTime(.025*loud,t+.2);g.gain.linearRampToValueAtTime(0,t+.62);o.connect(g);g.connect(master);o.start(t+.08);o.stop(t+.65)}}
 // a deep boom when a letter lands; the last one is bigger
 function boom(big){if(!ac)return;const t=ac.currentTime;
  const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(big?120:100,t);o.frequency.exponentialRampToValueAtTime(38,t+.25);
  env(g,t,.004,big?1:.7,big?.9:.4);o.connect(g);g.connect(master);o.start(t);o.stop(t+1.1);
  const s=src(),lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const ng=ac.createGain();env(ng,t,.001,.25,.06);
  s.connect(lp);lp.connect(ng);ng.connect(master);s.start(t);s.stop(t+.1)}

 // a rising sweep, for falling from one album into the next
 function whoosh(sec=1.3){if(!ac)return;const t=ac.currentTime;
  const s=src();s.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.4;
  bp.frequency.setValueAtTime(250,t);bp.frequency.exponentialRampToValueAtTime(3800,t+sec);
  const g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+sec*.75);g.gain.linearRampToValueAtTime(0,t+sec);
  s.connect(bp);bp.connect(g);g.connect(master);s.start(t);s.stop(t+sec+.05)}

 function toggle(){on=!on;try{localStorage.setItem('miley-sound',on?'on':'off')}catch(e){}
  if(on){init();ac.resume()}if(master)master.gain.setTargetAtTime(on?1:0,ac.currentTime,.05);paint()}
 if(btn)btn.addEventListener('click',e=>{e.stopPropagation();toggle()});
 paint();

 return{start(withSound){if(withSound===false&&on)toggle();if(!on)return;init();ac.resume()},flash,shutter,boom,whoosh,crowdTo,get on(){return on}}
})();
// any later tap or key un-suspends audio if the first gesture didn't count
['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{try{if(SND.on)SND.start()}catch(e){}},{passive:true}));
