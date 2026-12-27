// Sound — made in the browser with Web Audio, no audio files (except an optional recorded announcement).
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

 // --- each album's world. Every builder returns a stop function; the bus fades in and out.
 const loops={
  0(bus){const id=setInterval(()=>{const t=now();if(Math.random()<.5)burst(bus,t,'bandpass',3000,4,.25,.02);  // mouse clicks
     if(Math.random()<.12){[697,1209,770,1336].forEach((f,k)=>tone(bus,t+k*.09,'sine',f,0,.06,.07));        // a dial-up handshake
      const s=src(),b=filt('bandpass',1800,6),g=gain(0);g.gain.setValueAtTime(0,t+.4);g.gain.linearRampToValueAtTime(.08,t+.5);g.gain.linearRampToValueAtTime(0,t+1.6);
      const l=ac.createOscillator(),lg=gain(900);l.frequency.value=7;l.connect(lg);lg.connect(b.frequency);l.start(t+.4);l.stop(t+1.7);s.connect(b);b.connect(g);g.connect(bus);s.start(t+.4);s.stop(t+1.7)}},700);
   return()=>clearInterval(id)},
  1(bus){const id=setInterval(()=>{const t=now(),n=4+Math.floor(Math.random()*5);                            // wings: a bird taking off
     for(let k=0;k<n;k++)burst(bus,t+k*.055,'bandpass',900+Math.random()*500,1,.22,.05)},1800+Math.random()*1500);
   return()=>clearInterval(id)},
  2(bus){const o=ac.createOscillator(),b=filt('bandpass',140,6),g=gain(0),l=ac.createOscillator(),lg=gain(.12);  // the wrecking ball: a creaking swing
   o.type='sawtooth';o.frequency.value=70;l.frequency.value=.45;l.connect(lg);lg.connect(g.gain);o.connect(b);b.connect(g);g.connect(bus);o.start();l.start();
   const id=setInterval(()=>{const t=now();tone(bus,t,'sine',70,32,.6,1.2);burst(bus,t,'lowpass',300,0,.5,.6)},4200); // and the distant hit
   return()=>{clearInterval(id);o.stop();l.stop()}},
  3(bus){const p=[0,7].map(d=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=110;o.detune.value=d;return o}),lp=filt('lowpass',600,4),g=gain(.07),
     l=ac.createOscillator(),lg=gain(18);l.frequency.value=.3;l.connect(lg);p.forEach(o=>{lg.connect(o.detune);o.connect(lp);o.start()});lp.connect(g);g.connect(bus);l.start();
   const id=setInterval(()=>{const t=now();tone(bus,t,'sine',280+Math.random()*500,1400,.12,.12)},170);            // psychedelic bubbles
   return()=>{clearInterval(id);p.forEach(o=>o.stop());l.stop()}},
  4(){return()=>{}},                                                                                             // Younger Now: only the pages
  5(bus){const s=src(true),b=filt('lowpass',380,.7),g=gain(.5);s.connect(b);b.connect(g);g.connect(bus);s.start();  // fire: a low roar
   const id=setInterval(()=>{const t=now();for(let k=0;k<3;k++)if(Math.random()<.6)burst(bus,t+Math.random()*.12,'highpass',1800+Math.random()*3000,0,.18+Math.random()*.3,.012)},90); // and crackles
   return()=>{clearInterval(id);s.stop()}},
  6(bus){const s=src(true),b=filt('highpass',5000),g=gain(.05);s.connect(b);b.connect(g);g.connect(bus);s.start(); // record hiss
   const h=[60,120].map((f,k)=>{const o=ac.createOscillator(),og=gain(k?.02:.04);o.frequency.value=f;o.connect(og);og.connect(bus);o.start();return o});   // amp hum
   const id=setInterval(()=>{if(Math.random()<.5)burst(bus,now(),'highpass',2000,0,.12+Math.random()*.2,.006)},110);  // vinyl pops
   return()=>{clearInterval(id);s.stop();h.forEach(o=>o.stop())}},
  7(bus){const s=src(true),b=filt('lowpass',700,.5),g=gain(0);s.connect(b);b.connect(g);g.connect(bus);s.start();  // waves
   const wave=()=>{const t=now();g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(.55,t+2.6);g.gain.linearRampToValueAtTime(.08,t+6.8);
     b.frequency.setValueAtTime(400,t);b.frequency.linearRampToValueAtTime(1300,t+2.6);b.frequency.linearRampToValueAtTime(350,t+6.8)};
   wave();const id=setInterval(wave,7000);return()=>{clearInterval(id);s.stop()}},
  8(bus){const os=[220,261.6,329.6,493.9].map(f=>{const o=ac.createOscillator(),og=gain(.035);o.frequency.value=f;o.connect(og);og.connect(bus);o.start();return o}); // a soft chord
   const id=setInterval(()=>{const t=now();tone(bus,t,'sine',55,40,.35,.18);tone(bus,t+.24,'sine',52,38,.25,.2);           // a slow heartbeat
     if(Math.random()<.5)tone(bus,t+.5,'sine',1760+Math.random()*1200,0,.025,.9)},1300);                                     // and glints
   return()=>{clearInterval(id);os.forEach(o=>o.stop())}},
  9(bus){const s=src(true),b=filt('lowpass',1100,.4),g=gain(.22),l=ac.createOscillator(),lg=gain(.08);           // calm, soft noise that breathes
   l.frequency.value=.08;l.connect(lg);lg.connect(g.gain);s.connect(b);b.connect(g);g.connect(bus);s.start();l.start();
   return()=>{s.stop();l.stop()}}};

 // one album plays at a time; switching cross-fades
 let cur={i:-1,bus:null,stop:null};
 function amb(i,level=.6){if(!ac||!on)return;
  if(i===cur.i){if(cur.bus)cur.bus.gain.setTargetAtTime(level,now(),.25);return}
  const old=cur;if(old.bus){old.bus.gain.setTargetAtTime(0,now(),.25);setTimeout(()=>{try{old.stop()}catch(e){}old.bus.disconnect()},1500)}
  cur={i,bus:null,stop:null};if(i<0||!loops[i])return;
  const bus=gain(0);bus.connect(master);bus.gain.setTargetAtTime(level,now(),.35);cur={i,bus,stop:loops[i](bus)}}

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
