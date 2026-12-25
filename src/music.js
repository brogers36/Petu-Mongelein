/* ============================================================
   THE MUSIC OF PETU MONGELEIÑ (Dec 25, 2026)
   Brandon: "The bell sound on the fight music is way too loud. Also, the music needs to be this game's own music and style. Right now it sounds like Kewün".
   Kewün is long ago: kultrun in six, kaskawilla, pifilka, square waves.  This game is Wallmapu today, and so is its band:
     acc    the accordion of the rancheras and cumbias that are danced in every lof      gtr   an acoustic guitar, picked
     trompe the jaw harp, one low note that speaks                                       bass  an electric bass          pad  soft air behind
     lead   an electric guitar, singing        dist  the same guitar through the amp     sub   the long low drop of hip hop
     kit    kick, snare, clap, hats, güiro; and the kultrun, which keeps the beat with them      trutruka  only as a call
   No bells and no pifilka anywhere.  One melody, "Petu mongeleiñ", goes through the whole game: whole on the title screen, slow in the lofs that
   are silent, broken in the fights, and whole again at the end.
   Everything is written in degrees of a scale (1 to 7, ' up, , down) with lengths in sixteenths, so that each territory has its own key.
   All of it is original.  This file replaces every piece of src/audio.js and src/tower.js with the same name.
   ============================================================ */
const MI={};
{const env=(g,t,a,v,s,dur,r)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.linearRampToValueAtTime(v*s,t+Math.max(a+.02,dur*.55));g.gain.setValueAtTime(v*s,t+Math.max(a+.03,dur-r));g.gain.linearRampToValueAtTime(.0001,t+Math.max(a+.04,dur+.01))},
 osc=(ty,f,t,end,to)=>{const o=AU.c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);o.connect(to);o.start(t);o.stop(end);return o},
 filt=(ty,f,q,to)=>{const b=AU.c.createBiquadFilter();b.type=ty;b.frequency.value=f;if(q)b.Q.value=q;b.connect(to);return b},
 amp=to=>{const g=AU.c.createGain();g.connect(to);return g},wet=(n,a)=>{const s=AU.c.createGain();s.gain.value=a*AU.mus.gain.value;n.connect(s);s.connect(auRev())};
/* one set of filters, one echo and one vibrato for a whole section, however many notes it plays: a phone can keep up */
const bus=(n,mk)=>{const m=AU.mus;m._b=m._b||{};return m._b[n]||(m._b[n]=mk())},vib=(r,c)=>bus('v'+r,()=>{const w=AU.c.createOscillator(),g=AU.c.createGain();w.frequency.value=r;g.gain.value=c;w.connect(g);w.start();return g}),
 out=(n,mk,a)=>bus(n,()=>{const o=AU.c.createGain();o.connect(AU.mus);wet(o,a);return mk(o)}),two=(f,t,d,a,b,g,r,c)=>{for(const m of [a,b]){const o=osc('sawtooth',f*m,t,t+d+.03,g);if(r&&d>.35)vib(r,c).connect(o.detune)}};
/* two reeds a hair apart, and the bellows */
MI.acc=(f,t,d,v)=>{const g=amp(AU.mus),l=filt('lowpass',2600,.6,g),p=filt('peaking',1150,1.1,l);p.gain.value=6;env(g,t,.035,v,.82,d,.05);osc('sawtooth',f,t,t+d+.03,p);const o=osc('sawtooth',f*1.0065,t,t+d+.03,p);osc('square',f*2.003,t,t+d+.03,filtGain(.16,p));if(d>.4){const w=AU.c.createOscillator(),wg=AU.c.createGain();w.frequency.value=5.1;wg.gain.value=f*.004;w.connect(wg);wg.connect(o.frequency);w.start(t+.2);w.stop(t+d)}wet(g,.18)};
const filtGain=(a,to)=>{const g=AU.c.createGain();g.gain.value=a;g.connect(to);return g};
/* a nylon string: bright for a moment, then round */
MI.gtr=(f,t,d,v)=>{const g=amp(AU.mus),l=filt('lowpass',900,.8,g),L=Math.max(.35,Math.min(1.5,d*1.6));l.frequency.setValueAtTime(3400,t);l.frequency.exponentialRampToValueAtTime(700,t+.22);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(v*.32,t+.16);g.gain.exponentialRampToValueAtTime(.0004,t+L);osc('triangle',f,t,t+L,l);osc('sawtooth',f*1.001,t,t+L,filtGain(.34,l));wet(g,.12)};
/* the same string for fast runs */
MI.pick=(f,t,d,v)=>{const b=out('pick',o=>o,.12),g=amp(b),h=amp(b),L=.34;for(const [q,a,l] of [[g,v,L],[h,v*.5,.07]]){q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(a,t+.004);q.gain.exponentialRampToValueAtTime(.0005,t+l)}osc('triangle',f,t,t+L,g);osc('sawtooth',f,t,t+.08,h)};
MI.bass=(f,t,d,v)=>{const g=amp(AU.mus),l=filt('lowpass',520,1.4,g);l.frequency.setValueAtTime(1100,t);l.frequency.exponentialRampToValueAtTime(420,t+.12);env(g,t,.006,v,.62,Math.max(.09,d*.92),.03);osc('triangle',f,t,t+d+.02,l);osc('sawtooth',f,t,t+d+.02,filtGain(.45,l))};
/* the jaw harp: the reed never changes, the mouth does */
MI.trompe=(f,t,d,v)=>{const g=amp(AU.mus),L=Math.min(.42,d+.12),b=filt('bandpass',500,7,g),b2=filt('bandpass',1500,9,filtGain(.6,g));const hi=700+((t*37.7)%1)*900;b.frequency.setValueAtTime(420,t);b.frequency.linearRampToValueAtTime(hi,t+.07);b.frequency.exponentialRampToValueAtTime(380,t+L);b2.frequency.setValueAtTime(1200,t);b2.frequency.linearRampToValueAtTime(hi*2.4,t+.08);b2.frequency.exponentialRampToValueAtTime(1100,t+L);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*3.2,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+L);const o=AU.c.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(b);o.connect(b2);o.start(t);o.stop(t+L);wet(g,.10)};
MI.pad=(f,t,d,v)=>{const g=amp(AU.mus),l=filt('lowpass',900,.5,g);env(g,t,Math.min(.5,d*.35),v,.9,d,Math.min(.4,d*.3));osc('sawtooth',f*.997,t,t+d+.03,l);osc('sawtooth',f*1.004,t,t+d+.03,l);wet(g,.3)};
MI.lead=(f,t,d,v)=>{const g=amp(AU.amp),o=AU.c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.04);env(g,t,.008,v,.8,d*.97,.03);if(d>.3){const w=AU.c.createOscillator(),wg=AU.c.createGain();w.frequency.value=5.8;wg.gain.setValueAtTime(0,t);wg.gain.linearRampToValueAtTime(f*.011,t+.35);w.connect(wg);wg.connect(o.frequency);w.start(t);w.stop(t+d)}o.connect(g);o.start(t);o.stop(t+d+.02)};
MI.dist=(f,t,d,v)=>{const g=amp(AU.amp),L=d<.13?d*.62:d*.95;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);if(d<.13)g.gain.exponentialRampToValueAtTime(.001,t+L);else{g.gain.linearRampToValueAtTime(v*.7,t+L*.6);g.gain.linearRampToValueAtTime(.0001,t+L)}osc('sawtooth',f,t,t+L+.01,g);osc('sawtooth',f*1.004,t,t+L+.01,g)};
MI.sub=(f,t,d,v)=>{const g=amp(AU.mus),L=Math.max(.25,d*.95),o=AU.c.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*2.6,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(v*.8,t+L*.5);g.gain.exponentialRampToValueAtTime(.001,t+L);o.connect(g);o.start(t);o.stop(t+L+.01);osc('triangle',f*2,t,t+L,filtGain(.16,g))};
MI.trut=(f,t,d,v)=>trutVoice(f,t,Math.max(.22,d),v,AU.mus,.35*AU.mus.gain.value);
/* the orchestra (Dec 25): str long strings, stac short ones, brs horns and trumpets, cho a choir without words, tim timpani; all of them in a big hall */
MI.str=(f,t,d,v)=>{const hi=f>330,g=amp(out('str'+hi,o=>filt('lowpass',hi?3400:1900,.5,o),.42));env(g,t,Math.min(.09,d*.3),v,.92,d,.07);two(f,t,d,.9965,1.0045,g,5.4,8)};
MI.stac=(f,t,d,v)=>{const g=amp(out('stac',o=>filt('lowpass',2700,.7,o),.34)),L=Math.min(.17,d*.95+.04);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+L);osc('sawtooth',f,t,t+L,g)};
MI.brs=(f,t,d,v)=>{const g=amp(out('brs',o=>o,.4)),l=filt('lowpass',600,1.1,g);l.frequency.setValueAtTime(500,t);l.frequency.linearRampToValueAtTime(900+f*3.2,t+Math.min(.09,d*.4));env(g,t,.022,v,.8,d*.96,.05);for(const m of [.998,1.003]){const o=AU.c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*m*.972,t);o.frequency.linearRampToValueAtTime(f*m,t+.045);o.connect(l);o.start(t);o.stop(t+d+.03)}};
MI.cho=(f,t,d,v)=>{const g=amp(out('cho',o=>{const i=AU.c.createGain();for(const [q,w,a] of [[720,2.2,1],[1180,3.2,.7],[2700,4,.22]])i.connect(filt('bandpass',q,w,filtGain(a,o)));return i},.55));env(g,t,Math.min(.16,d*.35),v*2.3,.9,d,Math.min(.2,d*.3));two(f,t,d,.994,1.006,g,5.7,12)};
MI.tim=(f,t,d,v)=>{const g=amp(out('tim',o=>o,.3)),L=.55;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+L);const o=AU.c.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*1.35,t);o.frequency.exponentialRampToValueAtTime(f,t+.05);o.connect(g);o.start(t);o.stop(t+L);osc('triangle',f*1.5,t,t+.2,filtGain(.3,g));hit(t,.03,v*.35,'lowpass',1100)};
const hit=(t,len,v,ty,f,q)=>{const s=AU.c.createBufferSource(),g=AU.c.createGain();s.buffer=AU.noise;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);s.connect(filt(ty,f,q,g));g.connect(AU.mus);s.start(t,Math.random()*.5);s.stop(t+len+.01)},
 drop=(t,f0,f1,k,len,v,ty)=>{const o=AU.c.createOscillator(),g=AU.c.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+k);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g);g.connect(AU.mus);o.start(t);o.stop(t+len+.01)};
MI.kit=(n,t,v)=>{switch(n){
 case 'k':drop(t,170,46,.07,.2,v*1.15);hit(t,.012,v*.4,'highpass',2500);break;
 case 's':drop(t,240,150,.05,.1,v*.45,'triangle');hit(t,.15,v*.8,'bandpass',2300,.6);break;
 case 'q':for(const d of [0,.011,.023])hit(t+d,d>.02?.13:.012,v*.7,'bandpass',1500,1.1);break;             /* hands */
 case 'h':hit(t,.032,v*.26,'highpass',8200);break;
 case 'o':hit(t,.19,v*.24,'highpass',7400);break;
 case 'w':hit(t,.05,v*.30,'bandpass',4300,3);break;                                                            /* güiro, short */
 case 'W':for(let i=0;i<6;i++)hit(t+i*.017,.013,v*(.16+.03*i),'bandpass',3700+i*140,4);break;                   /* güiro, long */
 case 'r':drop(t,820,560,.02,.045,v*.35,'triangle');break;
 case 'K':drop(t,122,62,.16,.4,v);drop(t,244,156,.08,.11,v*.26,'triangle');hit(t,.045,v*.3,'lowpass',900);break; /* kultrun */
 case 'u':drop(t,154,92,.11,.2,v*.5);hit(t,.035,v*.2,'lowpass',1400);break;
 case 't':drop(t,150,78,.14,.26,v*.8);break;
 case 'C':hit(t,2,v*.5,'highpass',3600);hit(t,1.2,v*.3,'bandpass',900,.7);drop(t,96,38,.2,.6,v*.7);break;                  /* cymbals and the big drum */
 case 'B':drop(t,105,42,.12,.5,v*1.1);hit(t,.05,v*.35,'lowpass',700);break;                                       /* the big drum */
 case 'm':for(let i=0;i<4;i++)hit(t+i*.028,.035,v*(.34+.05*i),'bandpass',2400,.7);break;                          /* a snare, rolling */
 case 'c':hit(t,1.1,v*.4,'highpass',4600);break}};}
{const old=playNote;playNote=function(ch,e,t,sd){if(!ch.i)return old.apply(this,arguments);const st=ch.sw?((AU.step%2)?ch.sw*sd:0):0;if(ch.i==='kit')return MI.kit(e.n,t+st,ch.v);MI[ch.i](nf(e.n),t+st,e.len*sd,ch.v)}}

{const NN=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],SC={min:[0,2,3,5,7,8,10],maj:[0,2,4,5,7,9,11],dor:[0,2,3,5,7,9,10],mix:[0,2,4,5,7,9,10],phr:[0,1,3,5,7,8,10]};
 const nn=m=>NN[((m%12)+12)%12]+Math.floor(m/12);
 /* "1:4 3':2 .:2" -> notes in key k (a midi-like number: 12*octave+semitone); + between degrees = together is written on another track */
 const dg=(d,k,mo)=>{const m=/^([b#]?)(\d)([',]*)$/.exec(d);let o=0;for(const c of m[3])o+=c==="'"?1:-1;return k+SC[mo][+m[2]-1]+12*o+(m[1]==='b'?-1:m[1]==='#'?1:0)};
 const W=(s,k,mo)=>s.replace(/\|/g,' ').trim().split(/\s+/).map(x=>{const [d,l]=x.split(':'),n=+l||1;return d==='.'?Array(n).fill('.').join(' '):nn(dg(d,k,mo))+' -'.repeat(n-1)}).join(' ');
 const tri=(c,i,k,mo)=>{const a=c-1+i*2,o=Math.floor(a/7);return k+SC[mo][a%7]+12*o};                                             /* i-th note of the triad on degree c */
 const F=(s,n)=>Array(n).fill(s).join(' ');
 /* a pattern played over the chords: r root, 5 fifth, a b c triad notes, R octave; digits after ':' are the length */
 const P=(pr,pat,k,mo)=>pr.map((c,j)=>(Array.isArray(pat)?pat[j%pat.length]:pat).trim().split(/\s+/).map(x=>{const [q,l]=x.split(':'),n=+l||1;if(q==='.')return Array(n).fill('.').join(' ');const m={r:()=>tri(c,0,k,mo),R:()=>tri(c,0,k,mo)+12,L:()=>tri(c,0,k,mo)-12,a:()=>tri(c,0,k,mo),b:()=>tri(c,1,k,mo),c:()=>tri(c,2,k,mo),5:()=>tri(c,2,k,mo),A:()=>tri(c,0,k,mo)+12,B:()=>tri(c,1,k,mo)+12,n:()=>tri(c,0,k,mo)+1}[q]();return nn(m)+' -'.repeat(n-1)}).join(' ')).join(' ');
 const S=(bpm,ch,o)=>mkSong(Object.assign({bpm:bpm*2,loop:1,ch:ch.filter(Boolean)},o||{}));                                         /* bpm = real beats, four steps to a beat */
 const key=(n,o)=>12*o+NN.indexOf(n);
 /* ---------------- melodies, eight bars each ---------------- */
 const T="1:4 3:2 4:2 5:6 .:2 | 7:3 5:1 4:4 3:2 4:2 1:4 | 1:4 3:2 4:2 5:4 1':4 | 7:6 5:2 4:6 .:2 | 1':4 7:2 5:2 7:4 5:4 | 4:3 5:1 4:2 3:2 1:6 .:2 | 3:4 4:2 5:2 4:4 3:2 7,:2 | 1:12 .:4",TP=[1,1,6,7,6,4,7,1];
 const M={
  sea:"5,:4 1:2 2:2 3:6 2:2 | 3:3 2:1 1:4 6,:6 .:2 | 6,:2 1:2 2:4 3:2 5:2 3:4 | 2:12 .:4 | 5:6 3:2 5:4 6:4 | 5:2 3:2 2:2 1:2 6,:8 | 1:3 2:1 3:4 2:4 6,:4 | 1:12 .:4",
  walk:"1:2 2:2 3:4 5:3 3:1 2:4 | 1:2 2:2 3:2 1:2 6,:6 .:2 | 1:2 2:2 3:4 5:4 6:4 | 5:8 3:4 2:4 | 6:4 5:2 3:2 5:6 .:2 | 3:2 2:2 1:4 2:2 3:2 6,:4 | 1:4 2:4 3:2 2:2 5,:4 | 1:12 .:4",
  river:"5:3 6:1 5:2 3:2 1:4 3:4 | 2:3 3:1 2:2 1:2 6,:8 | 1:3 2:1 3:2 5:2 6:4 5:4 | 3:6 2:2 2:8 | 5:3 6:1 1':4 6:2 5:2 3:4 | 6:3 5:1 3:2 2:2 1:8 | 2:2 3:2 5:4 3:2 2:2 1:2 6,:2 | 1:12 .:4",
  wind:"5:8 4:2 3:2 4:4 | 1:12 .:4 | 3:6 4:2 5:4 7:4 | 5:12 .:4 | 1':6 7:2 5:8 | 4:4 5:2 4:2 3:4 1:4 | 7,:4 1:4 3:4 4:4 | 1:14 .:2",
  city:"1:3 1:1 3:2 4:2 5:2 4:2 3:4 | 1:2 7,:2 1:6 .:6 | 5:3 5:1 7:2 5:2 4:2 5:2 3:4 | 4:2 3:2 1:6 .:6 | 1':3 7:1 5:4 7:2 5:2 4:4 | 3:3 4:1 5:4 1:4 3:4 | 4:3 3:1 1:2 7,:2 1:4 3:4 | 1:10 .:6",
  snow:"1:8 5:8 | 4:6 3:2 1:8 | 6,:8 3:4 4:4 | 5:14 .:2 | 6:6 5:2 3:8 | 4:4 3:4 1:8 | 2:6 1:2 7,:8 | 1:14 .:2",
  fight:"1':3 7:1 5:2 7:2 1':2 1':2 .:4 | 5:3 4:1 3:2 4:2 5:4 .:4 | 1':3 7:1 5:2 7:2 1':2 3':2 1':4 | 4':3 3':1 1':2 7:2 5:6 .:2 | 3':3 1':1 7:2 1':2 3':2 4':2 3':4 | 1':3 7:1 5:2 4:2 5:4 .:4 | 4:2 5:2 7:2 1':2 7:3 5:1 4:4 | 5:2 7:2 1':8 .:4",
  fight2:"5:2 .:1 5:1 7:2 5:2 4:3 3:1 1:4 | 3:2 .:1 3:1 4:2 5:2 7:4 5:4 | 1':2 .:1 1':1 7:2 5:2 4:3 5:1 7:4 | 5:12 .:4 | 6:2 .:1 6:1 1':2 6:2 5:3 4:1 3:4 | 4:2 .:1 4:1 5:2 7:2 1':8 | 3':4 1':2 7:2 5:4 4:2 5:2 | 1':12 .:4",
  heavy:"1':6 2':2 1':4 5:4 | 6:6 5:2 4:8 | 1':6 2':2 3':4 2':4 | 1':14 .:2 | 4':6 3':2 2':4 1':4 | 2':6 1':2 6:8 | 5:4 6:4 1':4 2':4 | 1':14 .:2"};
 const PR={sea:[1,6,4,5,1,6,4,1],walk:[1,6,4,5,6,1,5,1],river:[1,2,4,5,1,6,5,1],wind:[1,6,3,7,6,4,7,1],city:[1,7,6,7,1,3,7,1],snow:[1,4,6,5,6,4,7,1],fight:[1,1,6,7,3,1,4,1],fight2:[1,3,6,5,6,4,7,1],heavy:[1,6,1,1,4,2,6,1]};
 /* ---------------- the band, by style ---------------- */
 const KU='K . . . . . u . K . . . u . . .',KU2='K . . u . . u . K . . u . . K u';
 /* guitar, bass, a soft beat, accordion in front */
 const folk=(bpm,k,mo,m,o={})=>{const pr=o.pr||PR[m]||TP,mel=m==='T'?T:M[m];return S(bpm,[{i:o.voz||'acc',v:.062,t:W(mel,k,mo)+(o.long?' '+F('.',128):'')},{i:'gtr',v:.17,t:P(pr,'r:2 c:2 A:2 c:2 b:2 c:2 A:2 c:2',k-12,mo)},{i:'bass',v:.26,t:P(pr,'r:6 .:2 5:4 r:4',k-24,mo)},{i:'pad',v:.012,t:P(pr,'b:16',k,mo)},{i:'kit',v:.30,sw:.12,t:o.beat||'k . h . r . h . k . h k r . h .'},{i:'kit',v:.26,t:KU}])};
 /* the ranchera: three beats, and everybody on the floor */
 const ranch=(bpm,k,mo,mel,pr)=>S(bpm,[{i:'acc',v:.066,t:W(mel,k,mo)},{i:'acc',v:.026,t:P(pr,'.:4 b:2 .:2 b:2 .:2',k-12,mo)},{i:'gtr',v:.15,t:P(pr,'.:4 c:4 A:4',k-12,mo)},{i:'gtr',v:.13,t:P(pr,'.:4 b:4 c:4',k-12,mo)},{i:'bass',v:.30,t:P(pr,['r:4 .:8','5:4 .:4 r:4'],k-24,mo)},{i:'kit',v:.34,t:'k . . . r . . . r . h .'},{i:'kit',v:.24,t:'K . . . . . . . u . . .'}]);
 /* cumbia: the güiro, the bass that skips the first beat's friend, the accordion answering */
 const cumb=(bpm,k,mo,m,o={})=>{const pr=PR[m]||TP;return S(bpm,[{i:'acc',v:.068,t:W(M[m]||T,k,mo)},{i:'acc',v:.028,t:P(pr,'.:2 b:1 .:3 b:1 .:3 b:1 .:3 b:1 .:1',k-12,mo)},{i:'gtr',v:.13,t:P(pr,'.:2 c:2 .:2 A:2 .:2 c:2 .:2 A:2',k-12,mo)},{i:'bass',v:.33,t:P(pr,'r:4 .:2 5:2 R:4 5:4',k-24,mo)},{i:'kit',v:.36,t:'W . . . w . w . W . . . w . w .'},{i:'kit',v:.34,t:'k . . . . . r . k . . . r . r .'},{i:'kit',v:.30,t:KU2}])};
 /* hip hop: a slow heavy beat, the trompe says the line */
 const hop=(bpm,k,mo,m,o={})=>{const pr=PR[m]||TP;return S(bpm,[{i:o.voz||'gtr',v:o.voz?.056:.21,sw:.18,t:W(m==='T'?T:M[m],k,mo)},{i:'trompe',v:.10,sw:.18,t:P(pr,'r:3 r:1 r:2 .:2 r:2 r:1 r:1 .:2 r:2',k-24,mo)},{i:'pad',v:.013,t:P(pr,'a:16',k,mo)},{i:'pad',v:.011,t:P(pr,'c:16',k,mo)},{i:'sub',v:.34,t:P(pr,['r:6 .:4 r:4 .:2','r:3 .:3 r:6 5:4'],k-24,mo)},{i:'kit',v:.46,sw:.18,t:'k . h . s . h h . h k . s . h . k . h h s . h . k k h . s . h o'},{i:'kit',v:.24,t:KU}])};
 /* silent places: the guitar alone, the trompe far away */
 const still=(bpm,k,mo,m,o={})=>{const pr=PR[m]||TP;return S(bpm,[{i:o.voz||'gtr',v:o.voz?.072:.34,t:W(m==='T'?T:M[m],k,mo)},{i:'pad',v:.034,t:P(pr,'a:16',k-12,mo)},{i:'pad',v:.026,t:P(pr,'c:16',k-12,mo)},{i:'gtr',v:.17,t:P(pr,'r:4 c:4 A:8',k-12,mo)},{i:'trompe',v:.10,t:P(pr,['r:2 r:2 .:12','.:16'],k-24,mo)},{i:'kit',v:.40,t:'K . . . . . . . . . . . u . . .'}])};
 const deep=(bpm,k,mo,m)=>{const pr=PR[m];return S(bpm,[{i:'trompe',v:.13,t:P(pr,['r:3 r:3 r:2 .:8','r:3 r:3 r:2 r:3 r:3 r:2'],k-24,mo)},{i:'pad',v:.024,t:P(pr,'a:16',k-12,mo)},{i:'pad',v:.017,t:P(pr,'b:16',k-12,mo)},{i:'gtr',v:.13,t:W(M[m],k,mo)},{i:'sub',v:.26,t:P(pr,'r:10 .:6',k-24,mo)},{i:'kit',v:.26,t:'K . . . . . . . . . u . . . . . K . . . . . r . . . u . . . r .'}])};
 /* ---------------- fights ---------------- */
 /* o.st: 'rap' beat and trompe first, 'cumbia' cumbia with the amp on, 'rock' straight and fast */
 const fight=(bpm,k,mo,m,st,m2)=>{const pr=PR[m].concat(PR[m2||m]),mel=M[m]+' | '+M[m2||m],g=k-24;
  const riff={rap:'r:2 r:1 r:1 .:2 r:2 .:2 r:1 r:1 r:2 .:2',cumbia:'r:2 .:2 r:1 r:1 .:2 r:2 .:2 r:2 r:2',rock:'r:1 r:1 r:1 r:1 r:2 r:1 r:1 r:1 r:1 r:1 r:1 r:2 r:2'}[st],
  dr={rap:'k . h . s . h k . k h . s . h . k . h k s . h . k k h . s . q q',cumbia:'k . w w s . w . k . w k s . w . k . w w s . w k k . w k s s w s',rock:'k . h k s . h . k k h . s . h k k . h k s . h . k k h k s . s s'}[st];
  return S(bpm,[{i:'acc',v:.088,t:W(mel,k,mo)},{i:'lead',v:.020,t:F('.',128)+' '+W(M[m2||m],k,mo)},{i:'dist',v:.066,t:P(pr,riff,g,mo)},{i:'dist',v:.044,t:P(pr,riff.replace(/r/g,'5'),g,mo)},{i:'bass',v:.40,t:P(pr,riff,g,mo)},{i:st==='rock'?'gtr':'trompe',v:st==='rock'?.10:.15,t:P(pr,st==='rock'?'A:2 c:2 A:2 c:2 A:2 c:2 A:2 c:2':'r:2 r:1 r:1 r:2 .:2 r:1 r:1 r:2 .:2 r:2',st==='rock'?k-12:g,mo)},
   {i:'trut',v:.075,t:F('.',112)+' '+W("5,:4 1:12",k-12,mo)},{i:'kit',v:.62,t:dr},{i:'kit',v:.36,t:st==='rock'?KU2:KU},{i:'sub',v:st==='rap'?.30:.0001,t:P(pr,st==='rap'?['r:4 .:4 r:4 .:4','r:4 .:6 r:4 .:2']:'.:16',g,mo)}])};
 /* the big ones: the amp all the way up, the trutruka in front, the accordion screaming over it */
 const boss=(bpm,k,mo,m,st,o={})=>{const m2=o.m2||'heavy',pr=PR[m2].concat(PR[m]),g=k-24;
  const a={hop:'r:3 r:1 .:2 r:2 n:2 .:2 r:2 .:2',gal:'r:2 r:1 r:1 r:2 r:1 r:1 r:2 r:1 r:1 r:2 n:2',mach:'r:1 r:1 .:1 r:1 r:1 .:1 r:2 r:1 r:1 .:1 r:1 n:2 r:2',fast:'r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 r:1 n:1 n:1'}[st],
  dr={hop:'k . . k s . k . . k k . s . h h k . k . s . . k k . k . s . q q',gal:'k . k k s . k k k . k k s . k k k . k k s . k k k k k k s s s s',mach:'k k . k s . k . k k . k s . k k k k . k s . k . k k k k s s q q',fast:'k k k k s k k k k k k k s k k k k k k k s k k k k s k s s s s s'}[st];
  return S(bpm,[{i:'trut',v:.085,t:W(M[m2],k-12,mo)+' '+F('.',128)},{i:'lead',v:.028,t:W(M[m2],k,mo)+' '+W(M[m],k,mo)},{i:'acc',v:.080,t:F('.',128)+' '+W(M[m],k,mo)},{i:'dist',v:.085,t:P(pr,a,g,mo)},{i:'dist',v:.052,t:P(pr,a.replace(/r/g,'5').replace(/n/g,'5'),g,mo)},{i:'bass',v:.42,t:P(pr,a,g,mo)},{i:'pad',v:.017,t:P(pr,'a:16',k,mo)},
   {i:'trompe',v:.15,t:P(pr,'r:2 r:2 r:1 r:1 r:2 r:2 r:2 r:1 r:1 r:2',g,mo)},{i:'kit',v:.70,t:dr},{i:'kit',v:.42,t:KU2},{i:'kit',v:.34,t:'c . . . o . . . o . . . o . . . '+F('h . o .',28)}])};
 /* ============================================================ the pieces ============================================================ */
 const D=key('D',4),E=key('E',4),G=key('G',4),A=key('A',3),C=key('C',4),B=key('B',3),Fs=key('F#',4),Fn=key('F',4);
 const V="5:4 5:4 6:4 | 5:8 3:4 | 1':4 7:4 6:4 | 5:12 | 4:4 4:4 5:4 | 4:8 2:4 | 5:4 4:4 2:4 | 3:12 | 5:4 5:4 6:4 | 5:8 1':4 | 2':4 1':4 6:4 | 1':12 | 6:4 1':4 6:4 | 5:4 3:4 1:4 | 2:4 3:4 2:4 | 1:12",VP=[1,1,4,1,4,4,5,1,1,1,4,4,4,1,5,1],
  V2="1:4 3:4 5:4 | 1':8 7:4 | 5:4 4:4 3:4 | 4:12 | 4:4 5:4 7:4 | 5:8 3:4 | 4:4 3:4 7,:4 | 1:12 | 1':4 1':4 7:4 | 5:8 7:4 | 1':4 7:4 5:4 | 4:12 | 3:4 4:4 5:4 | 4:4 3:4 1:4 | 3:4 1:4 7,:4 | 1:12",VP2=[1,1,1,4,4,1,7,1,6,3,6,4,1,4,7,1];
 Object.assign(SONGS,{
  intro:folk(84,D,'min','T',{beat:'k . h . q . h . k . h k q . h .'}),
  epew:still(62,A+12,'min','wind'),
  ending:S(92,[{i:'acc',v:.075,t:W(T+' | '+T,D,'min')},{i:'lead',v:.018,t:F('.',128)+' '+W(T,D+12,'min')},{i:'gtr',v:.17,t:P(TP,'r:2 c:2 A:2 c:2 b:2 c:2 A:2 c:2',D-12,'min')},{i:'bass',v:.34,t:P(TP,'r:3 r:1 .:2 5:2 r:4 5:4',D-24,'min')},{i:'pad',v:.018,t:P(TP,'b:16',D,'min')},{i:'trut',v:.06,t:F('.',240)+' '+W("5,:4 1:12",D-12,'min')},{i:'kit',v:.46,t:'k . h . s . h k . k h . s . h .'},{i:'kit',v:.34,t:KU}]),
  coast:folk(96,D,'maj','sea'),coastG:still(72,D,'min','T'),
  lof:ranch(126,G,'maj',V,VP),lofG:still(66,G,'min','T'),
  nag:folk(100,E,'dor','city',{voz:'acc'}),nagG:still(68,E,'min','wind'),nagLof:ranch(132,A+12,'min',V2,VP2),nagLofG:still(64,A+12,'min','T'),nagCave:deep(76,E,'phr','wind'),nagNgen:still(76,E,'dor','river',{voz:'acc'}),
  pew:folk(92,C,'maj','walk'),pewG:still(64,C,'min','snow'),pewLof:ranch(122,Fn,'maj',V,VP),pewLofG:still(62,Fn,'min','T'),pewCave:deep(70,C,'min','snow'),pewNgen:still(74,C,'maj','snow',{voz:'acc'}),
  wil:folk(104,G,'mix','river'),wilG:still(66,G,'min','snow'),wilLof:ranch(136,D,'maj',V,VP),wilLofG:still(64,D,'min','T'),wilCave:deep(72,G,'min','wind'),wilNgen:still(76,G,'maj','sea',{voz:'acc'}),
  puel:cumb(94,A+12,'min','walk'),puelG:still(62,A+12,'min','snow'),puelLof:ranch(128,C,'maj',V,VP),puelLofG:still(62,C,'min','T'),puelCave:deep(74,A+12,'phr','snow'),puelNgen:still(74,A+12,'dor','walk',{voz:'acc'}),
  waria:hop(88,D,'min','city'),cave:deep(78,D,'min','snow'),deep:deep(66,B+12,'min','wind'),ngen:still(74,D,'maj','river',{voz:'acc'}),
  ngoy:S(112,[{i:'dist',v:.05,t:P([1,1,2,1,1,1,6,2],'r:1 r:1 .:2 r:1 r:1 .:2 r:2 .:2 r:1 r:1 r:2',E-24,'phr')},{i:'sub',v:.32,t:P([1,1,2,1,1,1,6,2],'r:6 .:6 r:4',E-24,'phr')},{i:'trompe',v:.09,t:P([1,1,2,1,1,1,6,2],'.:2 r:2 .:4 .:2 r:2 r:2 .:2',E-24,'phr')},{i:'pad',v:.018,t:P([1,1,2,1,1,1,6,2],'c:16',E-12,'phr')},{i:'gtr',v:.14,t:W(M.wind,E,'phr')},{i:'kit',v:.44,t:'k . . . r . h . k . . r . . h h k . . . r . h . k . k r . r h .'}]),
  battle:fight(100,D,'min','fight','rap','fight2'),nagBattle:fight(116,E,'min','fight2','cumbia','fight'),pewBattle:fight(148,A+12,'min','fight','rock','fight2'),wilBattle:fight(120,G,'min','fight','cumbia','fight2'),puelBattle:fight(144,C,'min','fight2','rock','fight'),deepBattle:fight(94,B,'min','fight2','rap','fight'),ngoyBattle:fight(104,Fs,'phr','fight','rap','fight2'),
  boss:boss(108,D,'phr','fight','hop'),nagBoss:boss(136,E,'phr','fight2','gal'),pewBoss:boss(150,A+12,'phr','fight','fast'),wilBoss:boss(132,G,'phr','fight','mach'),puelBoss:boss(140,C,'phr','fight2','gal'),deepBoss:boss(100,B,'phr','fight2','hop'),ngoyBoss:boss(138,Fs,'phr','fight','mach'),ngoyFinal:boss(156,Fs,'phr','fight2','fast'),
  /* won: a fanfare. The melody of the game turned to major, trumpets and choir, the trutruka on top, and everybody on the last chord */
  win:S(126,[{i:'brs',v:.105,t:W("5,:3 5,:1 1:4 3:2 4:2 5:4 | 1':6 7:1 6:1 5:8 | 6:3 6:1 1':4 7:2 1':2 2':4 | 3':12 2':2 7:2 | 1':14 .:2",D,'maj')},{i:'brs',v:.070,t:W("3,:3 3,:1 5,:4 1:2 1:2 3:4 | 4:6 4:2 3:8 | 4:3 4:1 6:4 5:2 5:2 7:4 | 1':12 7:2 5:2 | 5:14 .:2",D,'maj')},{i:'str',v:.046,t:W("1':8 5:8 | 6:6 1':2 1':8 | 1':8 2':8 | 5':12 4':2 2':2 | 3':14 .:2",D,'maj')},{i:'cho',v:.036,t:W("1:8 3:8 | 4:8 5:8 | 6:8 7:8 | 1':16 | 1':14 .:2",D,'maj')},{i:'stac',v:.036,t:W(F("1:1 3:1 5:1 1':1",4)+' '+F("4:1 6:1 1':1 4':1",2)+' '+F("1:1 3:1 5:1 1':1",2)+' '+F("4:1 6:1 1':1 4':1",2)+' '+F("5:1 7:1 2':1 5':1",2)+' '+F("1:1 3:1 5:1 1':1",3)+" 5:1 7:1 2':1 5':1 .:16",D,'maj')},
   {i:'acc',v:.05,t:W(".:4 5:2 5:2 .:2 5:2 .:2 5:2 | .:2 6:2 .:2 6:2 .:2 5:2 .:2 5:2 | .:2 6:2 .:2 6:2 .:2 7:2 .:2 7:2 | 5:12 5:2 7:2 | 1':14 .:2",D,'maj')},{i:'bass',v:.42,t:W("1:4 1:2 1:2 1:4 1:4 | 4,:4 4,:4 1:4 1:4 | 4,:4 4,:4 5,:4 5,:4 | 1:4 5,:4 1:4 5,:4 | 1:14 .:2",D-12,'maj')},{i:'tim',v:.5,t:W("1:4 .:4 1:2 1:2 5,:4 | 4,:4 .:4 1:4 1:4 | 4,:4 .:4 5,:2 5,:2 5,:2 5,:2 | 1:4 5,:4 1:2 5,:1 5,:1 5,:1 5,:1 5,:1 5,:1 | 1:14 .:2",D-24,'maj')},{i:'trut',v:.07,t:F('.',48)+' '+W("5,:4 1:12 1:14 .:2",D,'maj')},
   {i:'kit',v:.62,t:'C . . . s . s s k . s . m . m . C . . . s . s s k . s . m . m . k . . . s . s s k . s . m . m m C . . . s . s . k . s . m m m m C . . . . . . . . . . . . . . .'},{i:'kit',v:.4,t:F(KU2,4)+' K . . . . . . . . . . . . . . .'}],{loop:0}),
  /* the tower: its three floors, its three climbs (faster, higher, thicker), its organs, its head, and Varela */
  torre:S(96,[{i:'trompe',v:.13,t:P(TP,'r:2 r:1 r:1 .:2 r:2 r:1 r:1 r:2 .:2 r:2',E-24,'phr')},{i:'sub',v:.36,t:P(TP,'r:5 .:3 r:3 .:1 r:4',E-24,'phr')},{i:'dist',v:.036,t:P(TP,'.:4 r:1 r:1 .:2 .:4 r:2 n:2',E-24,'phr')},{i:'pad',v:.020,t:P(TP,'b:16',E-12,'phr')},{i:'gtr',v:.15,t:W(T,E,'phr')},{i:'kit',v:.52,t:'k . h h s . h k . k h h s . h h k . h h s . h k k k h h s h h h'},{i:'kit',v:.34,t:KU}]),
  wind9:S(70,[{i:'trompe',v:.12,t:P([1,2],'r:4 r:4 r:2 .:6',E-24,'phr')},{i:'pad',v:.03,t:P([1,2],'a:16',E-12,'phr')},{i:'sub',v:.4,t:P([1,2],'r:12 .:4',E-24,'phr')},{i:'trut',v:.06,t:F('.',16)+' '+W("5,:6 1:10",E-12,'phr')},{i:'kit',v:.6,t:'K . . u . . . . K . . u . . . .'}]),
  organo:boss(146,E,'phr','fight2','mach'),longko:boss(158,Fn,'phr','fight','gal')});
 /* the climb (Dec 25, third version; Brandon: "should be intense and urgent sounding"): a chase, not a march. Low strings that never stop, in the darkest scale;
    every four bars everything goes up only half a step, and never comes down; two notes a tritone apart that call like an alarm; brass that cuts across the beat;
    strings that climb and do not arrive. No tune to hold on to.  Second climb: the alarm and the snare.  Third: the choir, and drums without a gap */
 const pura=(bpm,k,n)=>{const ks=[0,1,2,3],J=f=>ks.map(o=>f(k+o)).join(' '),w=(s,o)=>J(q=>W(s,q+(o||0),'phr')),pr=[1,1,2,1],
   run="1:1 1:1 1':1 1:1 2:1 1:1 1':1 1:1 1:1 1:1 1':1 1:1 3:1 1:1 2:1 1:1",up="1:1 2:1 3:1 2:1 3:1 4:1 3:1 4:1 5:1 4:1 5:1 6:1 5:1 6:1 7:1 2':1",
   stab="1':1 .:2 1':1 .:2 1':1 .:1 2':3 .:5 | .:2 1':1 .:2 1':1 .:2 2':1 .:1 3':5 .:1 | 2':1 .:2 2':1 .:2 2':1 .:1 3':3 .:5 | 3':1 .:1 3':1 .:1 3':1 .:1 3':1 .:1 4':4 b5':4",
   stb2="b5:1 .:2 b5:1 .:2 b5:1 .:1 6:3 .:5 | .:2 b5:1 .:2 b5:1 .:2 6:1 .:1 7:5 .:1 | 6:1 .:2 6:1 .:2 6:1 .:1 7:3 .:5 | 7:1 .:1 7:1 .:1 7:1 .:1 7:1 .:1 1':4 2':4",
   siren="1':4 2':4 1':4 2':4 | 2':4 3':4 2':4 3':4 | 3':4 4':4 3':4 4':4 | b5':8 5':8";
  return S(bpm,[{i:'stac',v:.095,t:w([run,run,run,up].join(' '),-12)},{i:'bass',v:.36,t:J(q=>P(pr,'r:3 r:3 r:2 r:3 r:3 r:2',q-24,'phr'))},{i:'brs',v:.082+.006*n,t:w(stab)},{i:'brs',v:.066+.004*n,t:w(stb2)},{i:'str',v:.040+.004*n,t:w(siren)},{i:'tim',v:.42,t:J(q=>P(pr,['r:3 r:3 r:2 r:4 r:4','r:3 r:3 r:2 r:2 r:2 r:2 r:2'],q-24,'phr'))},
   n<3&&{i:'trompe',v:.12,t:J(q=>P(pr,'r:2 r:1 r:1 r:2 r:1 r:1 r:2 r:1 r:1 r:2 r:1 r:1',q-24,'phr'))},
   n>1&&{i:'stac',v:.055,t:w(F("1':2 b5':2",16))},n>1&&{i:'dist',v:.034,t:J(q=>P(pr,'r:1 r:1 .:1 r:1 r:1 .:1 r:1 r:1 r:1 r:1 .:1 r:1 r:1 .:1 n:2',q-24,'phr'))},
   n>2&&{i:'cho',v:.044,t:w("1':16 | 2':16 | 3':16 | b5':8 5':8")},n>2&&{i:'cho',v:.034,t:w("b5:16 | 6:16 | 7:16 | 1':8 2':8")},{i:'trut',v:.065,t:F('.',48)+' '+W("5,:2 1:2 5,:2 1:10",k-12,'phr')},
   {i:'kit',v:.62,t:['B . t t B . t . B B t . B t t t B . t t B . t . B B t . t t t t','k . B k s . k k B . k . s . k k k . B k s . k k B k s . s s s s','k k B k s k k k B k k k s k k s k k B k s k k k B k s k m m m m'][n-1]},{i:'kit',v:.34,t:n>1?'h h o h':'h . h h'},{i:'kit',v:.38,t:'C . . . . . . . . . . . . . . . '+F('.',48)}])};
 SONGS.pura1=pura(152,D,1);SONGS.pura2=pura(164,E,2);SONGS.pura3=pura(176,Fs,3);
 /* Varela: a full orchestra, thirty-two bars.  A his march, low strings and horns.  B the circle of fifths, with the violins running.  C almost silence: he is alone up there.
    D the melody of the game, that he never listened to, with everybody: horns, choir, strings, bells of no church */
 {const CH={Dm:[0,3,7],Gm:[5,8,12],A:[-5,-1,2],Bb:[-4,0,3],Eb:[1,5,8],C:[-2,2,5],F:[3,7,10],Co:[-1,2,5]},A8=['Dm','Dm','Bb','A','Dm','Gm','Eb','A'],B8=['Gm','C','F','Bb','Eb','Co','A','A'],C8=['Dm','Dm','Eb','Eb','Bb','Gm','A','A'],D8=['Dm','Dm','Bb','C','Bb','Gm','A','Dm'];
  /* q: notes of the chord by index (0 1 2, then an octave up 3 4 5...), at key kk */
  const Q=(cs,pat,kk)=>cs.map((c,j)=>(Array.isArray(pat)?pat[j%pat.length]:pat).trim().split(/\s+/).map(x=>{const [q,l]=x.split(':'),n=+l||1;return q==='.'?Array(n).fill('.').join(' '):nn(kk+CH[c][q%3]+12*Math.floor(q/3))+' -'.repeat(n-1)}).join(' ')).join(' '),R0=F('.',128);
  const tA="1:6 5,:2 1:4 2:2 3:2 | 5:12 3:2 5:2 | 6:6 5:2 4:4 3:4 | 2:8 #7,:4 5,:4 | 1:6 5,:2 1:4 3:2 5:2 | 1':8 6:4 4:4 | b2':8 6:4 4:4 | 5:8 #7:4 2':4",tB="1':4 6:4 4:8 | 7:4 4:4 2:8 | 7:4 5:4 3:8 | 6:4 3:4 1:8 | b2':4 6:4 4:8 | 4':4 2':4 #7:8 | 5:8 #7:8 | 2':4 #7:4 5:8",tC="5:16 | 4:8 3:8 | 4:16 | b2:16 | 3:16 | 4:8 6:8 | 5:16 | #7:16",tD=T.replace("3:4 4:2 5:2 4:4 3:2 7,:2","5:4 #7:2 5:2 2':4 #7:2 5:2");
  const run='0 1 2 3 2 1 0 1 2 3 4 3 2 1 0 1',run2='3 4 5 4 3 2 1 2 3 4 5 6 5 4 3 2',ost='0 0 3 0 0 2 0 0 3 0 0 2 0 2 3 2';
  SONGS.varela9=S(152,[
   {i:'brs',v:.105,t:W(tA,D,'min')+' '+W(tB,D,'min')+' '+R0+' '+W(tD,D,'min')},
   {i:'brs',v:.062,t:W(tA,D-12,'min')+' '+Q(B8,'0:8 1:8',D-12)+' '+F('.',96)+' '+Q(['A','A'],'0:4 0:4 1:4 2:4',D)+' '+Q(D8,'1:8 2:8',D)},
   {i:'str',v:.052,t:Q(A8,'2:16',D)+' '+Q(B8,'2:8 1:8',D)+' '+W(tC,D+12,'min')+' '+W(tD,D+12,'min')},
   {i:'str',v:.040,t:Q(A8,'1:16',D)+' '+Q(B8,'0:16',D)+' '+Q(C8,'0:16',D)+' '+Q(D8,'2:16',D)},
   {i:'stac',v:.090,t:Q(A8,ost,D-12)+' '+Q(B8,ost,D-12)+' '+Q(C8,['0:2 .:2 0:2 .:2 0:2 .:2 0:2 .:2','0:1 0:1 .:2 0:1 0:1 .:2 0:1 0:1 .:2 0:1 0:1 0:1 0:1'],D-12)+' '+Q(D8,ost,D-12)},
   {i:'stac',v:.060,t:R0+' '+Q(B8,[run,run2],D+12)+' '+F('.',96)+' '+Q(['A','A'],[run,run2],D+12)+' '+Q(D8,[run,run2],D+12)},
   {i:'cho',v:.048,t:Q(A8,['.:16','.:16','2:16','2:16'],D)+' '+W(tB,D,'min')+' '+Q(C8,'2:16',D)+' '+W(tD,D,'min')},
   {i:'cho',v:.036,t:R0+' '+Q(B8,'1:16',D)+' '+Q(C8,'1:16',D)+' '+Q(D8,'1:16',D)},
   {i:'str',v:.075,t:Q(A8,'0:8 0:8',D-24)+' '+Q(B8,'0:16',D-24)+' '+Q(C8,'0:16',D-24)+' '+Q(D8,'0:8 0:8',D-24)},
   {i:'tim',v:.52,t:Q(A8,['0:4 .:2 0:1 0:1 0:4 .:4','0:2 0:2 .:4 0:2 0:2 0:1 0:1 0:1 0:1'],D-24)+' '+Q(B8,'0:4 .:4 0:4 0:2 0:2',D-24)+' '+Q(C8.slice(0,6),'0:2 0:2 .:12',D-24)+' '+F(Q(['A'],'0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0',D-24),2)+' '+Q(D8,['0:4 .:2 0:1 0:1 0:4 0:4','0:2 0:2 .:2 0:2 0:2 0:2 0:1 0:1 0:1 0:1'],D-24)},
   {i:'kit',v:.62,t:'C . . . s . s s B . . . s . s s B . . . s . s s B . s s m . m . '+F('B . . . s . s s B . . . s . s s B . . . s . s s B . s s m . m .',3)+' '+F('C . . . s . s . B . s . s . s s B . . . s . s . B . s s m m m m',4)+' '+F('.',64)+' '+F('B . . . . . . . B . . . . . . . ',2).trim()+' '+F('s . s s s . s s s . s s s s s s',1)+' '+F('m',16)+' '+F('C . s s B . s s B . s s m . m . B . s s B . s s B s s s m m m m',4)}]);for(const c of SONGS.varela9.ch)c.v*=1.75}
}
