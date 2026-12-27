// Sound and music — made in the browser with Web Audio, no audio files (except an optional recorded announcement).
// Nothing plays until the visitor taps (browsers require it); the on/off choice is remembered.
const SND=(()=>{
 let ac=null,master=null,noise=null,on=true;
 try{on=localStorage.getItem('miley-sound')!=='off'}catch(e){}
 const btn=document.getElementById('snd');
 const paint=()=>{if(btn){btn.textContent=on?'Sound on':'Sound off';btn.setAttribute('aria-pressed',on)}};

 function init(){if(ac)return;
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const comp=ac.createDynamicsCompressor();comp.connect(ac.destination);
  master=ac.createGain();master.gain.value=on?1:0;master.connect(comp);
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noise.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}

 // --- building blocks
 const now=()=>ac.currentTime;
 const src=(loop)=>{const s=ac.createBufferSource();s.buffer=noise;s.loop=!!loop;return s};
 const filt=(type,f,q)=>{const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;if(q)b.Q.value=q;return b};
 const gain=v=>{const g=ac.createGain();g.gain.value=v;return g};
 const hit=(g,t,a,peak,dec)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+dec)};
 const burst=(to,t,type,f,q,peak,dec)=>{const s=src(),b=filt(type,f,q),g=gain(0);hit(g,t,.001,peak,dec);s.connect(b);b.connect(g);g.connect(to);s.start(t,Math.random()*1.5);s.stop(t+dec+.05)};
 const tone=(to,t,type,f0,f1,peak,dec)=>{const o=ac.createOscillator(),g=gain(0);o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dec);hit(g,t,.003,peak,dec);o.connect(g);g.connect(to);o.start(t);o.stop(t+dec+.05)};

 // --- a real camera: shutter opens (sharp click + mirror slap), closes (second, softer click). No whine.
 function shutter(loud=1){if(!ac)return;const t=now()+Math.random()*.012,gap=.05+Math.random()*.04;
  burst(master,t,'highpass',2500,0,.55*loud,.012);        // shutter blade
  burst(master,t+.003,'bandpass',900,1.2,.45*loud,.03);    // mirror slap
  tone(master,t+.002,'sine',190,90,.18*loud,.05);          // body thunk
  burst(master,t+gap,'highpass',3200,0,.32*loud,.01);      // second curtain
  burst(master,t+gap+.004,'bandpass',1400,1.5,.2*loud,.025)}

 // --- a page turning (Younger Now)
 function page(){if(!ac)return;const t=now(),s=src(),b=filt('bandpass',1200,.8),g=gain(0);
  b.frequency.setValueAtTime(900,t);b.frequency.exponentialRampToValueAtTime(4200,t+.28);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.07);g.gain.linearRampToValueAtTime(.05,t+.22);g.gain.linearRampToValueAtTime(0,t+.38);
  s.connect(b);b.connect(g);g.connect(master);s.start(t,Math.random());s.stop(t+.4);burst(master,t+.33,'bandpass',2600,1,.08,.04)}

 // ===== music: a tiny sequencer and a few instruments, one original loop per album =====
 const mf=m=>440*Math.pow(2,(m-69)/12);
 let verb=null;
 function reverb(){if(verb)return verb;const len=ac.sampleRate*2.6,b=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.4)}
  const cv=ac.createConvolver();cv.buffer=b;const g=gain(.55);cv.connect(g);g.connect(master);verb=cv;return cv}
 const out=(bus,node,wet=.25)=>{node.connect(bus);if(wet){const s=gain(wet);node.connect(s);s.connect(reverb())}};
 const env=(g,t,a,v,d,r=.08)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*.0001,t+a+d,r)};
 const I={
  pad(bus,t,notes,dur,v=.05,cut=1400){notes.forEach(m=>[-6,6].forEach(dt=>{const o=ac.createOscillator(),lp=filt('lowpass',cut,.5),g=gain(0);o.type='sawtooth';o.frequency.value=mf(m);o.detune.value=dt;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+dur*.3);g.gain.linearRampToValueAtTime(0,t+dur);o.connect(lp);lp.connect(g);out(bus,g,.4);o.start(t);o.stop(t+dur+.05)}))},
  pluck(bus,t,m,v=.12,bright=3000,dec=.25,type='square'){const o=ac.createOscillator(),lp=filt('lowpass',bright,2),g=gain(0);o.type=type;o.frequency.value=mf(m);
    lp.frequency.setValueAtTime(bright,t);lp.frequency.exponentialRampToValueAtTime(300,t+dec);env(g,t,.004,v,dec*.3,dec*.35);o.connect(lp);lp.connect(g);out(bus,g,.3);o.start(t);o.stop(t+dec*2.5)},
  guitar(bus,t,m,v=.16){[[1,'triangle',1],[2,'sine',.35],[3,'sine',.12]].forEach(([r,ty,a])=>{const o=ac.createOscillator(),lp=filt('lowpass',3800,.5),g=gain(0);  // a plucked steel string
    o.type=ty;o.frequency.value=mf(m)*r;env(g,t,.002,v*a,.02,.35/r);o.connect(lp);lp.connect(g);out(bus,g,.22);o.start(t);o.stop(t+2)});
    const s=src(),hp=filt('highpass',2500),ng=gain(0);env(ng,t,.001,v*.25,.004,.01);s.connect(hp);hp.connect(ng);out(bus,ng,0);s.start(t,Math.random());s.stop(t+.05)},
  bass(bus,t,m,dur,v=.22,type='sawtooth',cut=500){const o=ac.createOscillator(),lp=filt('lowpass',cut,3),g=gain(0);o.type=type;o.frequency.value=mf(m);env(g,t,.005,v,dur*.7,.05);o.connect(lp);lp.connect(g);out(bus,g,0);o.start(t);o.stop(t+dur+.3)},
  e808(bus,t,m,dur,v=.5){const o=ac.createOscillator(),g=gain(0),ws=ac.createWaveShaper(),c=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;c[i]=Math.tanh(x*2.2)}ws.curve=c;
    o.frequency.setValueAtTime(mf(m)*1.9,t);o.frequency.exponentialRampToValueAtTime(mf(m),t+.06);env(g,t,.003,v,dur,.25);o.connect(ws);ws.connect(g);out(bus,g,0);o.start(t);o.stop(t+dur+1)},
  kick(bus,t,v=.7){const o=ac.createOscillator(),g=gain(0);o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);env(g,t,.002,v,.12,.06);o.connect(g);out(bus,g,0);o.start(t);o.stop(t+.5)},
  snare(bus,t,v=.3,wet=.3){const s=src(),hp=filt('highpass',1200),g=gain(0);env(g,t,.001,v,.06,.05);s.connect(hp);hp.connect(g);out(bus,g,wet);s.start(t,Math.random());s.stop(t+.35);
    const o=ac.createOscillator(),og=gain(0);o.frequency.value=190;env(og,t,.001,v*.5,.04,.03);o.connect(og);out(bus,og,0);o.start(t);o.stop(t+.2)},
  clap(bus,t,v=.25){[0,.012,.024].forEach(d=>{const s=src(),bp=filt('bandpass',1500,1.2),g=gain(0);env(g,t+d,.001,v,.02,.03);s.connect(bp);bp.connect(g);out(bus,g,.3);s.start(t+d,Math.random());s.stop(t+d+.2)})},
  hat(bus,t,v=.06,open=false){const s=src(),hp=filt('highpass',8000),g=gain(0);env(g,t,.001,v,open?.12:.02,open?.08:.015);s.connect(hp);hp.connect(g);out(bus,g,.1);s.start(t,Math.random());s.stop(t+.4)},
  shaker(bus,t,v=.04){const s=src(),bp=filt('bandpass',6000,1),g=gain(0);env(g,t,.01,v,.03,.03);s.connect(bp);bp.connect(g);out(bus,g,.1);s.start(t,Math.random());s.stop(t+.2)},
  bell(bus,t,m,v=.06,dec=1.4){[[1,1],[2.76,.4],[5.4,.15]].forEach(([r,a])=>{const o=ac.createOscillator(),g=gain(0);o.frequency.value=mf(m)*r;env(g,t,.002,v*a,.05,dec*.3/r);o.connect(g);out(bus,g,.5);o.start(t);o.stop(t+dec*2)})},
  noiseBed(bus,v=.12,cut=1000){const s=src(true),lp=filt('lowpass',cut,.4),g=gain(v),l=ac.createOscillator(),lg=gain(v*.4);l.frequency.value=.08;l.connect(lg);lg.connect(g.gain);s.connect(lp);lp.connect(g);g.connect(bus);s.start();l.start();return()=>{s.stop();l.stop()}}};

 // a song: tempo, chords (one per bar, MIDI notes, root first), and what each 16th step plays
 const C=(r,...iv)=>[r,...iv.map(x=>r+x)],maj=r=>C(r,4,7),min=r=>C(r,3,7),m7=r=>C(r,3,7,10),M7=r=>C(r,4,7,11),d7=r=>C(r,4,7,10);
 const songs=[
  {bpm:120,ch:[maj(60),maj(67),min(69),maj(65)],p(b,s,t,c,k){            // 01 Meet Miley Cyrus — bubblegum pop
    if(s%4===0)I.kick(b,t,.6);if(s===4||s===12)I.clap(b,t,.22);if(s%2===0)I.hat(b,t,.05);
    if(s%2===0)I.pluck(b,t,c[[0,1,2,1,0,2,1,2][s/2]]+12,.09,4200,.22);if(s%4===0)I.bass(b,t,c[0]-24,.25,.2,'triangle',900);if(s===0)I.pad(b,t,c,2,.025,1800)}},
  {bpm:118,ch:[min(57),maj(53),maj(60),maj(55)],p(b,s,t,c){              // 02 Can't Be Tamed — dark electro-pop
    if(s%4===0)I.kick(b,t,.75);if(s===4||s===12)I.snare(b,t,.22);if(s%4===2)I.hat(b,t,.08,true);
    if(s%2===1)I.bass(b,t,c[0]-24,.12,.18,'sawtooth',700);if(s%4===2)c.forEach(m=>I.pluck(b,t,m+12,.05,2600,.15,'sawtooth'))}},
  {vol:.6,bpm:140,ch:[min(62),maj(58),maj(65),maj(60)],p(b,s,t,c){              // 03 Bangerz — half-time trap
    if(s===0||s===10)I.e808(b,t,c[0]-24,.9,.45);if(s===0||s===7||s===10)I.kick(b,t,.6);if(s===8)I.clap(b,t,.3);
    I.hat(b,t,s%4===3&&Math.random()<.5?.07:.04);if(s===12&&Math.random()<.6){I.hat(b,t+.05,.04);I.hat(b,t+.1,.04)}
    if(s===0)I.pad(b,t,c.map(m=>m-12),1.7,.02,900);if(s===4||s===14)I.bell(b,t,c[[1,2][s===4?0:1]]+12,.05)}},
  {vol:1.5,bpm:90,ch:[C(52,7,10,14),C(57,4,7,10)],p(b,s,t,c){                    // 04 Dead Petz — psychedelic wobble
    if(s===0)I.pad(b,t,c,2.7,.03,1100);const sc=[0,3,5,7,10,12,15];if(s%2===0&&Math.random()<.8)I.pluck(b,t,c[0]+12+sc[Math.floor(Math.random()*sc.length)],.07,1800,.4,'triangle');
    if(s===0||s===8)I.bass(b,t,c[0]-12,.6,.14,'sine',400);if(s%4===2)I.shaker(b,t,.03)}},
  {vol:1.45,bpm:96,ch:[maj(55),maj(60),maj(62),maj(55)],p(b,s,t,c){               // 05 Younger Now — fingerpicked country guitar
    const pat=[0,2,1,2,0,2,1,2];if(s%2===0)I.guitar(b,t,(s%8===0?c[0]-12:c[pat[s/2]]),.15);
    if(s===0||s===8)I.bass(b,t,c[0]-24+(s===8?7:0),.4,.14,'triangle',600);if(s%2===1)I.shaker(b,t,.025)}},
  {bpm:85,ch:[min(60),maj(56),maj(63),maj(58)],p(b,s,t,c){               // 06 Mother's Daughter — dark, heavy
    if(s===0||s===6||s===10)I.kick(b,t,.8);if(s===4||s===12)I.snare(b,t,.3,.4);if(s%2===0)I.hat(b,t,.035);
    if(s===0)I.pad(b,t,c,2.8,.035,800);if(s===0||s===10)I.bass(b,t,c[0]-24,.5,.22,'sawtooth',300);if(s===14)I.bell(b,t,c[2]+12,.04)}},
  {bpm:112,ch:[min(64),maj(60),maj(67),maj(62)],p(b,s,t,c){              // 07 Plastic Hearts — 80s synth rock
    if(s%8===0||s===10)I.kick(b,t,.8);if(s===4||s===12)I.snare(b,t,.35,.7);if(s%2===0)I.hat(b,t,.04);
    if(s%2===0)I.bass(b,t,c[0]-24+(s%4===2?12:0),.12,.2,'sawtooth',900);I.pluck(b,t,c[s%3]+12,.04,2200,.12,'sawtooth')}},
  {bpm:116,ch:[m7(57),m7(62),d7(55),M7(60)],p(b,s,t,c){                  // 08 Endless Summer Vacation — soft disco
    if(s%4===0)I.kick(b,t,.65);if(s%4===2)I.hat(b,t,.07,true);if(s===4||s===12)I.clap(b,t,.18);
    if(s%2===0)I.bass(b,t,c[0]-24+(s%4===2?12:0),.12,.2,'sawtooth',800);if(s===2||s===6||s===11)c.forEach(m=>I.pluck(b,t,m,.035,3200,.12,'square'));if(s===0)I.pad(b,t,c,2,.018,2200)}},
  {vol:1.6,bpm:70,ch:[M7(53),C(55,4,7,11)],p(b,s,t,c){                           // 09 Something Beautiful — ambient shimmer
    if(s===0)I.pad(b,t,c,3.6,.03,1600);if(s%3===0)I.bell(b,t,c[(s/3)%c.length]+24,.035,2.2);if(s===0)I.bass(b,t,c[0]-24,3,.1,'sine',300)}},
  {vol:2.4,bpm:64,ch:[M7(58),m7(55),M7(63),maj(65)],bed:true,p(b,s,t,c){         // 10 Bass Persuades — calm: soft noise and slow chords
    if(s===0)c.forEach((m,k)=>I.pluck(b,t+k*.03,m,.05,1400,1.6,'triangle'));if(s===0)I.pad(b,t,c,3.7,.018,900);if(s===8&&Math.random()<.6)I.bell(b,t,c[1]+12,.03,2.5)}}];

 function play(i,out0){const S=songs[i];if(!S)return()=>{};const bus=gain(S.vol||1);bus.connect(out0);const spb=60/S.bpm/4;let step=0,next=now()+.08;const stopBed=S.bed?I.noiseBed(bus,.1,900):null;
  const id=setInterval(()=>{while(next<now()+.15){const bar=Math.floor(step/16);S.p(bus,step%16,next,S.ch[bar%S.ch.length]);next+=spb;step++}},25);
  return()=>{clearInterval(id);if(stopBed)stopBed()}}

 // one album plays at a time; switching cross-fades
 let cur={i:-1,bus:null,stop:null};
 function amb(i,level=.6){if(!ac||!on)return;
  if(i===cur.i){if(cur.bus)cur.bus.gain.setTargetAtTime(level,now(),.25);return}
  const old=cur;if(old.bus){old.bus.gain.setTargetAtTime(0,now(),.25);setTimeout(()=>{try{old.stop()}catch(e){}old.bus.disconnect()},1500)}
  cur={i,bus:null,stop:null};if(i<0)return;
  const bus=gain(0);bus.connect(master);bus.gain.setTargetAtTime(level,now(),.35);cur={i,bus,stop:play(i,bus)}}

 // optional: a recorded announcement ("Ladies and gentlemen… Miley Cyrus"). Drop a file at audio/announce.mp3.
 let ann=null;
 function announce(){if(!on)return;try{ann=ann||new Audio('audio/announce.mp3');ann.currentTime=0;ann.play().catch(()=>{})}catch(e){}}

 function toggle(){on=!on;try{localStorage.setItem('miley-sound',on?'on':'off')}catch(e){}
  if(on){init();ac.resume()}else amb(-1);if(master)master.gain.setTargetAtTime(on?1:0,now(),.05);paint()}
 if(btn)btn.addEventListener('click',e=>{e.stopPropagation();toggle()});
 paint();

 return{start(withSound){if(withSound===false&&on)toggle();if(!on)return;init();ac.resume()},shutter,page,amb,announce,get on(){return on}}
})();
// any later tap or key un-suspends audio if the first gesture didn't count
['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{try{if(SND.on)SND.start()}catch(e){}},{passive:true}));
