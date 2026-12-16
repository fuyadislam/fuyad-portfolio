// Fuyad Islam portfolio: sound, pages, avatar, city scenes and the 3D intro.
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rnd=(a,b)=>a+Math.random()*(b-a);

/* ---------- original sound design (all synthesised) ---------- */
let ac=null,out=null,sound=true,nbuf=null;
try{sound=localStorage.getItem('fz-sound')!=='off'}catch(e){}
function A(){
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ac=new C();
    const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;out=ac.createGain();out.gain.value=.8;out.connect(comp).connect(ac.destination);
    nbuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  if(ac.state==='suspended')ac.resume();return ac}
function env(g,t,a,v,d){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
function osc(type,f1,f2,t,d,v,dest){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,t,.004,v,d);o.connect(g).connect(dest||out);o.start(t);o.stop(t+d+.05);return o}
function nz(t,d,v,type,f1,f2,q,dest){const s=ac.createBufferSource();s.buffer=nbuf;s.loopStart=0;const f=ac.createBiquadFilter();f.type=type;f.Q.value=q||1;f.frequency.setValueAtTime(f1,t);if(f2)f.frequency.exponentialRampToValueAtTime(f2,t+d);const g=ac.createGain();env(g,t,.005,v,d);s.connect(f).connect(g).connect(dest||out);s.start(t,rnd(0,1.5));s.stop(t+d+.05)}
const kick=(t,v=.9)=>osc('sine',160,42,t,.32,v);
const snare=(t,v=.5)=>{nz(t,.2,v,'highpass',1400,0,.7);osc('triangle',220,160,t,.1,v*.5)};
const hat=(t,v=.18)=>nz(t,.045,v,'highpass',7500,0,.7);
const bass=(t,f,d=.35,v=.35)=>{const o=ac.createOscillator(),lp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);lp.type='lowpass';lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(160,t+d);env(g,t,.01,v,d);o.connect(lp).connect(g).connect(out);o.start(t);o.stop(t+d+.05)};
function scratch(t,v=.45,dir=1){ // record scratch: filtered saw sweeping fast up and down
  const o=ac.createOscillator(),bp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';bp.type='bandpass';bp.Q.value=3;
  const a=dir>0?[180,900,260,1100]:[1100,260,900,180];o.frequency.setValueAtTime(a[0],t);o.frequency.exponentialRampToValueAtTime(a[1],t+.07);o.frequency.exponentialRampToValueAtTime(a[2],t+.13);o.frequency.exponentialRampToValueAtTime(a[3],t+.2);
  bp.frequency.setValueAtTime(1200,t);bp.frequency.exponentialRampToValueAtTime(2600,t+.2);
  g.gain.setValueAtTime(.0001,t);[0,.06,.07,.13,.14,.2].forEach((x,i)=>g.gain.linearRampToValueAtTime(i%2?v*.15:v,t+x));g.gain.exponentialRampToValueAtTime(.0001,t+.24);
  o.connect(bp).connect(g).connect(out);o.start(t);o.stop(t+.26);nz(t,.22,v*.35,'bandpass',900,3000,2)}
function stutter(t,f,n,gap,v){for(let i=0;i<n;i++)osc('square',f*(1+i*.06),f*.7,t+i*gap,gap*.8,v*(1-i/n))}
function crush(bits){const w=ac.createWaveShaper(),n=1024,c=new Float32Array(n),q=Math.pow(2,bits);for(let i=0;i<n;i++){const x=i/(n-1)*2-1;c[i]=Math.round(x*q)/q}w.curve=c;return w}
function glitch(t,v){const g=ac.createGain(),w=crush(3);w.connect(g).connect(out);for(let i=0;i<6;i++){const f=rnd(200,1600);const o=ac.createOscillator(),e=ac.createGain();o.type='square';o.frequency.setValueAtTime(f,t+i*.03);env(e,t+i*.03,.002,v,.025);o.connect(e).connect(w);o.start(t+i*.03);o.stop(t+i*.03+.04)}g.gain.value=1}
function air(t,d,v,f1,f2,pan){const p=ac.createStereoPanner?ac.createStereoPanner():null;if(p){p.connect(out);p.pan.setValueAtTime(pan[0],t);p.pan.linearRampToValueAtTime(pan[1],t+d)}
  nz(t,d,v,'bandpass',f1,f2,.8,p||out);nz(t+d*.1,d*.9,v*.6,'lowpass',f1*.6,f2*.6,.5,p||out);
  const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f1*.25,t);o.frequency.exponentialRampToValueAtTime(f2*.12,t+d*.5);o.frequency.exponentialRampToValueAtTime(f1*.15,t+d);env(g,t,d*.4,v*.25,d);o.connect(g).connect(p||out);o.start(t);o.stop(t+d+.05)}
function tapeStop(t,f,d,v){const o=ac.createOscillator(),lp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.12,t+d);lp.type='lowpass';lp.frequency.setValueAtTime(2200,t);lp.frequency.exponentialRampToValueAtTime(200,t+d);env(g,t,.01,v,d);o.connect(lp).connect(g).connect(out);o.start(t);o.stop(t+d+.05)}
function impact(t,v){osc('sine',120,32,t,.5,v);nz(t,.12,v*.5,'lowpass',2500,300,.7);nz(t,.35,v*.18,'highpass',5000,0,.5);osc('triangle',900,120,t,.06,v*.15)}
const S={
swing(dir){const t=ac.currentTime;air(t,.8,.45,260,3000,[-dir,dir]);scratch(t+.06,.22,dir);impact(t+.78,.7)},
rope(dir){const t=ac.currentTime;air(t,.75,.4,240,2600,[-dir*.8,dir*.8])},
land(){const t=ac.currentTime;impact(t,.6);nz(t+.02,.18,.18,'bandpass',600,250,1)},
stand(){const t=ac.currentTime;nz(t,.22,.12,'bandpass',1200,500,1.2)},
hop(){const t=ac.currentTime;air(t,.3,.3,800,3600,[-.3,.3])},
flip(){const t=ac.currentTime;air(t,.55,.35,450,3600,[-1,1]);impact(t+.58,.55)},
click(){const t=ac.currentTime;osc('sine',rnd(180,240),70,t,.12,.35);nz(t,.06,.22,'bandpass',rnd(1800,2600),900,2)},
slide(dir){const t=ac.currentTime;air(t,.3,.28,dir>0?500:2600,dir>0?2600:500,[-dir*.7,dir*.7]);osc('sine',110,50,t+.18,.22,.3)},
tick(){},
tp(){const t=ac.currentTime;const w=crush(2),g=ac.createGain();g.gain.value=.5;w.connect(g).connect(out);nz(t,.25,.35,'bandpass',600,3000,1.5,w);osc('sine',90,40,t+.05,.25,.4);air(t,.3,.2,3000,500,[1,-1])},
intro(){const t=ac.currentTime+.02;impact(t,.8);scratch(t+.14,.4,1);snare(t+.44);bass(t+.44,55,.7,.42);air(t+.6,.6,.3,300,2400,[-.6,.6])}
};
const play=(k,a)=>{if(!sound||!A())return;try{S[k](a)}catch(e){}};
const setSnd=()=>{$('snd').setAttribute('aria-pressed',sound);$('wave').style.display=sound?'':'none';try{localStorage.setItem('fz-sound',sound?'on':'off')}catch(e){}};
setSnd();
$('snd').addEventListener('click',e=>{e.stopPropagation();sound=!sound;setSnd();if(sound)play('click')});

/* optional original beat: 88 bpm boom-bap */
let beatOn=false,step=0,nextT=0,timer=null;const SP=60/88/4;
const pat={k:[1,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0],s:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],h:[1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0]};
const bl=[55,0,0,0,0,0,0,55,0,0,65.4,0,0,0,49,0];
function sched(){while(nextT<ac.currentTime+.12){const i=step%16,bar=Math.floor(step/16)%4;
  if(pat.k[i])kick(nextT,.8);if(pat.s[i])snare(nextT,.42);if(pat.h[i])hat(nextT,i%4?.08:.14);
  if(bl[i])bass(nextT,bar===3&&i===0?43.6:bl[i],.3,.28);if(bar===3&&i===14)scratch(nextT,.25,1);
  nextT+=SP*(i%2?0.9:1.1);step++}}
$('beat').addEventListener('click',e=>{e.stopPropagation();if(!A())return;beatOn=!beatOn;$('beat').setAttribute('aria-pressed',beatOn);
  if(beatOn){step=0;nextT=ac.currentTime+.05;timer=setInterval(sched,25)}else clearInterval(timer)});

/* ---------- city scenes, one colour world per page ---------- */
const cv=$('stars'),cx=cv.getContext('2d');let W,H,warp=0,mx=0,my=0;
const cols=['#ff2e88','#19e3ff','#ffe14d','#f6f1e7'];
const TH=[
 {sky:['#ffd98a','#ff8fb1','#7a2f72','#2a1238'],b:['#5a2350','#3a1238'],win:['#ffcf7a','#ff9ec0'],rain:null,smoke:'#ff9fbe',debris:1},
 {sky:['#2b0f6e','#3c1fb0','#1a0b4a','#0c0626'],b:['#24127a','#120848'],win:['#4ff0ff','#ff5ad1','#8f7bff'],rain:'rgba(170,140,255,.55)',slant:.35},
 {sky:['#5a0710','#c0121f','#6a0610','#1d0205'],b:['#4a050c','#250206'],win:['#ff6b6b','#ffb36b'],rain:'rgba(255,120,120,.6)',slant:.25,neon:'HIRE ME'},
 {sky:['#03332d','#0c7a66','#043d35','#01140f'],b:['#032923','#011511'],win:['#4dffc3','#19e3ff'],rain:'rgba(120,255,220,.5)',slant:0},
 {sky:['#cdb3e6','#f5c9a6','#e7a6b8','#8a6aa8'],b:['#2b2346','#1a1530'],win:['#ffe1a0','#ffffff'],rain:null,flip:1}
];
let theme=0,prevTheme=0,fade=1,bg=[],drops=[],puffs=[],bits=[];
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}
function paint(t){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),T=TH[t],r=rng(7+t*31);
  const gr=g.createLinearGradient(0,0,0,H);T.sky.forEach((col,i)=>gr.addColorStop(i/(T.sky.length-1),col));g.fillStyle=gr;g.fillRect(0,0,W,H);
  if(t===0){g.fillStyle='rgba(255,240,190,.7)';g.beginPath();g.arc(W*.62,H*.22,Math.min(W,H)*.16,0,6.283);g.fill()}
  g.save();if(T.flip){g.translate(0,H);g.scale(1,-1)}
  T.b.forEach((bc,L)=>{let x=-20;const base=H,hmin=H*(L?.18:.28),hmax=H*(L?.55:.7);
    while(x<W){const bw=40+r()*(L?110:70),bh=hmin+r()*(hmax-hmin);g.fillStyle=bc;g.globalAlpha=L?1:.75;g.fillRect(x,base-bh,bw,bh);
      if(r()<.3){g.fillRect(x+bw*.4,base-bh-20-r()*40,3,60)}
      g.globalAlpha=1;for(let wy=base-bh+10;wy<base-8;wy+=12)for(let wx=x+6;wx<x+bw-8;wx+=10)if(r()<(L?.28:.18)){g.fillStyle=T.win[Math.floor(r()*T.win.length)];g.globalAlpha=.5+r()*.5;g.fillRect(wx,wy,4,6)}
      g.globalAlpha=1;x+=bw+r()*6}});
  g.restore();
  if(T.neon){const fs=Math.max(28,W*.045);g.save();g.translate(W*.18,H*.42);g.rotate(-.12);g.font=`${fs}px Bangers, Impact, sans-serif`;g.strokeStyle='#ffd0c0';g.lineWidth=3;g.shadowColor='#ff3030';g.shadowBlur=24;g.strokeText(T.neon,0,0);g.shadowBlur=8;g.strokeText(T.neon,0,0);g.restore()}
  // halftone haze
  g.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<H;y+=9)for(let x=(y/9%2)*4.5;x<W;x+=9){g.beginPath();g.arc(x,y,1.3,0,6.283);g.fill()}
  // darken lower area for readability
  const sh=g.createLinearGradient(0,0,0,H);sh.addColorStop(0,'rgba(11,10,18,.15)');sh.addColorStop(1,'rgba(11,10,18,.45)');g.fillStyle=sh;g.fillRect(0,0,W,H);
  return c}
function build(){W=cv.width=innerWidth;H=cv.height=innerHeight;bg=TH.map((_,i)=>paint(i));
  drops=Array.from({length:Math.round(W/6)},()=>({x:Math.random()*W,y:Math.random()*H,l:20+Math.random()*60,s:22+Math.random()*30}));
  puffs=Array.from({length:14},(_,i)=>({x:Math.random()*W,y:H*(.2+Math.random()*.7),r:60+Math.random()*140,v:.2+Math.random()*.5}));
  bits=Array.from({length:26},()=>({x:Math.random()*W,y:Math.random()*H,w:8+Math.random()*30,h:6+Math.random()*18,a:Math.random()*6,va:(Math.random()-.5)*.08,vy:-.3-Math.random()*.6}))}
build();addEventListener('resize',build);
function setTheme(n){if(n===theme)return;prevTheme=theme;theme=n;fade=0}
function scene(){
  const T=TH[theme];
  if(fade<1){cx.globalAlpha=1;cx.drawImage(bg[prevTheme],0,0);cx.globalAlpha=fade;cx.drawImage(bg[theme],0,0);cx.globalAlpha=1;fade=Math.min(1,fade+.14)}
  else cx.drawImage(bg[theme],0,0);
  if(T.smoke){cx.fillStyle=T.smoke;for(const p of puffs){p.x+=p.v*3;if(p.x-p.r>W)p.x=-p.r;cx.globalAlpha=.22;cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.arc(p.x+p.r*.6,p.y+p.r*.2,p.r*.7,0,6.283);cx.fill()}cx.globalAlpha=1}
  if(T.debris){cx.fillStyle='#3a1a3e';for(const d of bits){d.y+=d.vy*3;d.a+=d.va*3;if(d.y<-40){d.y=H+20;d.x=Math.random()*W}cx.save();cx.translate(d.x,d.y);cx.rotate(d.a);cx.fillRect(-d.w/2,-d.h/2,d.w,d.h);cx.restore()}}
  if(T.rain){cx.strokeStyle=T.rain;cx.lineWidth=1.6;cx.beginPath();for(const d of drops){d.y+=d.s*2;d.x+=d.s*2*T.slant;if(d.y>H){d.y=-d.l;d.x=Math.random()*W*1.2-W*.2}cx.moveTo(d.x,d.y);cx.lineTo(d.x-d.l*T.slant,d.y-d.l)}cx.stroke()}
  if(warp>1){ // dimension glitch: shifted slices with colour split
    for(let i=0;i<7;i++){const y=Math.random()*H,h=6+Math.random()*50,dx=(Math.random()-.5)*warp*10;cx.drawImage(cv,0,y,W,h,dx,y,W,h)}
    cx.globalCompositeOperation='screen';cx.fillStyle=`rgba(255,46,136,${Math.min(.35,warp/40)})`;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over'}
  warp*=.75}
scene();if(!reduce)setInterval(scene,83);

/* ---------- pages ---------- */
const pages=[...document.querySelectorAll('.pg')];let cur=0,lock=false;
$('tabs').innerHTML=pages.map((p,i)=>`<button data-go="${i}">${esc(p.dataset.name)}</button>`).join('');
const sw=$('sw');
function show(n,silent){
  n=Math.max(0,Math.min(pages.length-1,n));if(n===cur&&!silent)return;const dir=n>cur?1:-1;
  pages.forEach((p,i)=>{p.classList.remove('on','l','r');p.classList.add(i<n?'l':i>n?'r':'on');p.setAttribute('aria-hidden',i!==n)});
  cur=n;pages[n].scrollTop=0;setTheme(n);if(reduce)scene();
  document.querySelectorAll('#tabs button').forEach((b,i)=>b.setAttribute('aria-current',i===n));
  $('pv').disabled=n===0;$('nx').disabled=n===pages.length-1;
  if(!silent){warp=14;play('swing',dir);$('hint').style.display='none';
    if(!reduce){const f=$('flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');
      sw.className='swinger';void sw.offsetWidth;sw.className='swinger '+(dir>0?'fwd':'back')}}
  if(n===2)setTimeout(()=>$('track').focus({preventScroll:true}),reduce?0:700);
  lock=true;setTimeout(()=>lock=false,reduce?100:850);
  try{history.replaceState(null,'','#'+pages[n].dataset.name.toLowerCase())}catch(e){}
}
show(Math.max(0,pages.findIndex(p=>'#'+p.dataset.name.toLowerCase()===location.hash)),true);
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)show(+g.dataset.go)});
$('pv').addEventListener('click',()=>show(cur-1));
$('nx').addEventListener('click',()=>show(cur+1));
function atEdge(dir){const p=pages[cur];if(p.scrollHeight<=p.clientHeight+2)return true;return dir>0?p.scrollTop+p.clientHeight>=p.scrollHeight-2:p.scrollTop<=1}
addEventListener('keydown',e=>{
  if(introOn){if(introRun&&['Escape','Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();endIntro()}return}
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const k=e.key;
  if(cur===2&&(k==='ArrowRight'||k==='ArrowLeft')){e.preventDefault();const d=k==='ArrowRight'?1:-1;if((d>0&&si<N-1)||(d<0&&si>0))go(si+d);else show(cur+d);return}
  if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();show(cur+1)}
  else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();show(cur-1)}
  else if(k==='ArrowDown'&&atEdge(1)){e.preventDefault();show(cur+1)}
  else if(k==='ArrowUp'&&atEdge(-1)){e.preventDefault();show(cur-1)}
  else if(k==='Home'){show(0)}else if(k==='End'){show(pages.length-1)}
});
let acc=0,accT=0;
addEventListener('wheel',e=>{if(lock||e.target.closest('#track')&&Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const dir=Math.sign(e.deltaY);if(!dir||!atEdge(dir))return;const now=Date.now();if(now-accT>300)acc=0;accT=now;acc+=e.deltaY;if(Math.abs(acc)>70){show(cur+(acc>0?1:-1));acc=0}},{passive:true});
let tx=0,ty=0,tTrack=false;
addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;tTrack=!!e.target.closest('#track')},{passive:true});
addEventListener('touchend',e=>{if(tTrack)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.3)show(cur+(dx<0?1:-1))},{passive:true});

/* ---------- 3D tilt ---------- */
const tilt=$('tilt');
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;if(reduce)return;
  tilt.style.transform=`rotateY(${mx*6}deg) rotateX(${-my*4}deg)`;
  });

/* ---------- projects ---------- */
const ic={
fw:'<svg viewBox="0 0 60 60"><path d="M30 6l20 8v14c0 13-9 22-20 26C19 50 10 41 10 28V14z" fill="#19e3ff" stroke="#0b0a12" stroke-width="3"/><path d="M18 24h24M18 32h24M18 40h24M26 24v8M34 32v8M26 40v6" stroke="#0b0a12" stroke-width="3"/></svg>',
honey:'<svg viewBox="0 0 60 60"><path d="M14 18h32l4 10-4 26H14L10 28z" fill="#ffe14d" stroke="#0b0a12" stroke-width="3"/><rect x="12" y="10" width="36" height="9" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/><path d="M24 30l6-4 6 4v8l-6 4-6-4z" fill="none" stroke="#0b0a12" stroke-width="3"/></svg>',
flood:'<svg viewBox="0 0 60 60"><path d="M8 40c6-6 10-6 16 0s10 6 16 0 10-6 14 0v12H8z" fill="#19e3ff" stroke="#0b0a12" stroke-width="3"/><path d="M30 6l10 16a10 10 0 1 1-20 0z" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/></svg>',
log:'<svg viewBox="0 0 60 60"><rect x="8" y="8" width="44" height="44" fill="#16132a" stroke="#0b0a12" stroke-width="3"/><path d="M14 18h24M14 26h30M14 34h18M14 42h26" stroke="#19e3ff" stroke-width="3"/><circle cx="42" cy="36" r="9" fill="none" stroke="#ffe14d" stroke-width="4"/></svg>',
packet:'<svg viewBox="0 0 60 60"><rect x="6" y="20" width="14" height="14" fill="#ffe14d" stroke="#0b0a12" stroke-width="3"/><rect x="24" y="20" width="14" height="14" fill="#19e3ff" stroke="#0b0a12" stroke-width="3"/><rect x="42" y="20" width="12" height="14" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/><path d="M6 44h48" stroke="#0b0a12" stroke-width="3" stroke-dasharray="5 4"/></svg>',
anom:'<svg viewBox="0 0 60 60"><path d="M6 44h10l6-6 6 6 6-34 6 34h14" fill="none" stroke="#0b0a12" stroke-width="4"/><circle cx="34" cy="10" r="6" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/></svg>',
duel:'<svg viewBox="0 0 60 60"><circle cx="16" cy="22" r="10" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/><circle cx="44" cy="22" r="10" fill="#19e3ff" stroke="#0b0a12" stroke-width="3"/><path d="M22 44l16-12M22 32l16 12" stroke="#0b0a12" stroke-width="4"/></svg>',
f1:'<svg viewBox="0 0 60 60"><path d="M6 36h10l6-8h18l6 8h8v8H6z" fill="#ff2e88" stroke="#0b0a12" stroke-width="3"/><circle cx="16" cy="44" r="6" fill="#0b0a12"/><circle cx="44" cy="44" r="6" fill="#0b0a12"/></svg>',
law:'<svg viewBox="0 0 60 60"><path d="M30 8v42M16 50h28M10 20h40" stroke="#0b0a12" stroke-width="4"/><path d="M10 20l-6 14h12zM50 20l-6 14h12z" fill="#ffe14d" stroke="#0b0a12" stroke-width="3"/></svg>'
};
const TR={sec:'Security',swe:'Software',ai:'AI and ML'};
const BG={sec:'var(--m)',swe:'var(--c)',ai:'var(--y)'};
const cases=[
{k:'honey',t:'HoneyHome',w:'Build, Ship, Shape: Amazon Developer Hackathon',tr:['sec','ai','swe'],
what:'A trap for attackers on a home network, with an AI security analyst you can talk to on Alexa+.',
how:'Three decoy devices log brute-force logins, port scans and default-password logins into a SHA-256 hash-chained evidence log. Amazon Bedrock writes the incident reports, Polly reads alerts aloud and SNS sends texts.',
n:[['3','decoy devices'],['SHA-256','evidence chain']],st:['Python','MCP','Amazon Bedrock','Polly','SNS'],
l:[['Code','https://github.com/fuyadislam/honeyhome'],['Live site','https://fuyadislam.github.io/honeyhome/']]},
{k:'flood',t:'BonnaSathi',w:'Strands SDK: Workshop to Ship hackathon',tr:['ai','swe'],
what:'A flood-preparedness AI agent for Bangladesh that answers in Bengali and English.',
how:'It reads live 16-day river forecasts for every district and turns them into clear local guidance. Built on the Strands SDK with Amazon Nova 2 Lite on Bedrock, with a 3D map website.',
n:[['64','districts covered'],['2','languages']],st:['Python','Strands SDK','Amazon Nova','TypeScript','Three.js'],
l:[['Code','https://github.com/fuyadislam/flood-agent'],['Live site','https://fuyadislam.github.io/flood-agent/'],['Demo video','https://youtu.be/KjZoYMzo4Kk']]},
{k:'fw',t:'nftables Firewall',w:'Network Security group project, TU Dublin',tr:['sec'],
what:'Our group compared three open-source firewalls (nftables, IPFire and pfSense) against real attacks. I built and tested the nftables firewall.',
how:'I put an Ubuntu firewall between a Kali attacker and an Apache web server, flooded the server with ApacheBench, then added two nftables rules that rate-limit web traffic to 14 packets a second and count what gets dropped. A normal request still loaded the page.',
n:[['976 → 3.3','requests per second'],['99.66%','less flood traffic']],st:['nftables','Ubuntu','Kali Linux','ApacheBench','Wireshark'],l:[]},
{k:'duel',t:'Attack-Defense Agent',w:'Team project, built with a teammate',tr:['ai','sec'],
what:'Two AI agents face off: one plans an intrusion from recon to data theft, the other writes countermeasures for each stage.',
how:'I designed the LangGraph architecture, built both agents, connected Llama 3.3 70B through the Groq API and wrote the pytest tests.',
n:[['2','AI agents'],['70B','Llama 3.3 model']],st:['Python','LangGraph','Groq','Streamlit','pytest'],
l:[['Code','https://github.com/tausif112/attack-defense-agent']]},
{k:'anom',t:'Network Anomaly Detection',w:'Personal project',tr:['sec','ai'],
what:'A streaming detector that flags unusual network traffic.',
how:'Rolling windows, EWMA and z-scores. My first version missed every attack, so I found the bugs, rebuilt the detection and tuned it with a 3,125-combination grid search. Results are on synthetic test data.',
n:[['87%','recall'],['4.2%','false positives']],st:['Python','EWMA','z-scores','Grid search'],
l:[['Code','https://github.com/fuyadislam/Network-Traffic-Analysis-Anomaly-Detection']]},
{k:'log',t:'Log Investigator',w:'Scripting for Cybersecurity, TU Dublin',tr:['sec','swe'],
what:'A command-line tool that reads a firewall log and a login log and ranks which IPs look like attackers, and whether any got in.',
how:'It skips and reports broken lines, applies 10 detection rules, scores every IP and writes TXT, JSON and CSV reports. Python standard library only.',
n:[['10','detection rules'],['6','unit tests']],st:['Python','argparse','unittest','CSV/JSON'],
l:[['Code','https://github.com/fuyadislam/log-investigator']]},
{k:'packet',t:'Packet Logger',w:'Personal project',tr:['sec','swe'],
what:'Captures live network traffic or reads PCAP files, and exports JSONL, CSV and PCAP.',
how:'Parses IPv4, IPv6, TCP, UDP, ICMP and DNS. I redesigned it to stream data instead of holding everything in memory.',
n:[['865 → 87 MB','peak memory on 100,000 packets']],st:['Python','Scapy','Wireshark'],
l:[['Code','https://github.com/fuyadislam/Packet-Logger']]},
{k:'f1',t:'F1 Race Prediction',w:'Personal project',tr:['ai','swe'],
what:'Predicts win, podium and pole chances for every driver in a race weekend.',
how:'A Monte Carlo simulator that uses practice pace, qualifying, track conditions and weather.',
n:[['10,000','race weekends in under a second']],st:['Python','Monte Carlo','Simulation'],
l:[['Code','https://github.com/fuyadislam/formula_1_prediction']]}
];
const N=cases.length,track=$('track');let si=0;
track.innerHTML=cases.map((c,i)=>`<article class="slide" aria-roledescription="slide" aria-label="${i+1} of ${N}: ${esc(c.t)}">
<div class="side" style="background-color:${BG[c.tr[0]]}">${ic[c.k]}<h3>${esc(c.t)}</h3><div class="w">${esc(c.w)}</div>
<div class="trk">${c.tr.map(t=>`<span>${TR[t]}</span>`).join('')}</div>
<div class="go">${c.l.map(x=>`<a href="${esc(x[1])}" tabindex="-1">${esc(x[0])}</a>`).join('')}</div></div>
<div class="main"><div><h4>What it does</h4><p>${esc(c.what)}</p></div><div><h4>How it works</h4><p>${esc(c.how)}</p></div>
<div><h4>Results</h4><div class="nums">${c.n.map(x=>`<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div></div>
<div><h4>Built with</h4><div class="chips">${c.st.map(x=>`<i>${esc(x)}</i>`).join('')}</div></div></div></article>`).join('');
const slides=[...track.children];
$('dots').innerHTML=cases.map((c,i)=>`<button aria-label="${esc(c.t)}" data-s="${i}"></button>`).join('');
function mark(i){si=i;$('pc').textContent=(i+1)+' / '+N;document.querySelectorAll('#dots button').forEach((b,j)=>b.setAttribute('aria-current',j===i));
  slides.forEach((s,j)=>s.querySelectorAll('a').forEach(a=>a.tabIndex=j===i?0:-1))}
function go(i){i=Math.max(0,Math.min(N-1,i));if(i===si)return;const d=i>si?1:-1;mark(i);
  track.scrollTo({left:slides[i].offsetLeft-track.offsetLeft-4,behavior:reduce?'auto':'smooth'});play('slide',d);
  if(!reduce){const s=slides[i];s.classList.remove('hit');void s.offsetWidth;s.classList.add('hit')}}
mark(0);
$('pn').addEventListener('click',()=>go(si+1));$('pp').addEventListener('click',()=>go(si-1));
$('dots').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(+b.dataset.s)});
let st;track.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const i=Math.round(track.scrollLeft/(slides[0].offsetWidth+24));if(i!==si&&i>=0&&i<N){mark(i);play('slide',1)}},120)},{passive:true});

/* ---------- on-twos motion + avatar that swings onto panels and teleports ---------- */
const boil=document.getElementById('boilT'),pend=document.querySelector('.pend'),hero=$('hero'),tag=$('tag'),pose=$('pose'),hang=$('hang'),ropeL=$('ropeL'),ropeLn=$('ropeLn');
let fr=0,hx=0,hy=0,state='hidden',iv=0,standT=0,lastEl=null;const t0=performance.now();
const POSES=['stand','crouch','wave'];
const setPose=p=>{pose.setAttribute('href','#'+p);hero.dataset.pose=p};
const place=(x,y)=>{hx=x;hy=y;hero.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`};
function spots(){const pg=pages[cur];if(cur===0)return[];
  let els=cur===2?[slides[si]]:[...pg.querySelectorAll('.pn,.pc,.end,.q')];
  const w=hero.offsetWidth;
  return els.map(el=>{const r=el.getBoundingClientRect();return{el,r}}).filter(o=>o.r.width>w*.8&&o.r.top-w>62&&o.r.top<innerHeight-80)}
const LAYOUT=new Set(['in','strip','pw','qs','track','ttl','ph','dots','tilt','world']);
function clear(x,y,w){const pts=[];for(const fx of [.2,.5,.8])for(const fy of [.15,.5,.85])pts.push([x+w*fx,y+w*fy]);
  const was=[hero.style.visibility,hang.style.visibility];hero.style.visibility='hidden';hang.style.visibility='hidden';
  try{for(const [px,py] of pts){if(px<0||py<62||px>innerWidth||py>innerHeight)return false;
    for(const el of document.elementsFromPoint(px,py)){if(el.closest('.top,.bar'))return false;const p=el.closest('.pg');if(!p)continue;if(el===p)break;
      if([...el.classList].some(c=>LAYOUT.has(c)))continue;return false}}return true}
  finally{hero.style.visibility=was[0];hang.style.visibility=was[1]}}
function pick(avoid){const c=spots(),w=hero.offsetWidth;
  for(let n=0;n<24&&c.length;n++){let o=c[Math.floor(Math.random()*c.length)];if(c.length>1&&o.el===avoid&&n<12)continue;
    const x=o.r.left+8+Math.random()*Math.max(0,o.r.width-w-16),y=o.r.top-w+10;if(clear(x,y,w)){lastEl=o.el;return{x,y}}}
  if(cur===0)return null;lastEl=null;
  for(const x of Math.random()<.5?[8,innerWidth-w-8]:[innerWidth-w-8,8]){const y=innerHeight-w-4;if(clear(x,y-2,w)||true){const nav=document.querySelector('.bar .tabs').getBoundingClientRect();const pv=$('pv').getBoundingClientRect(),nx=$('nx').getBoundingClientRect();
      if(x+w<pv.left-4||x>nx.right+4)return{x,y}}}
  return null}
function hide(){clearInterval(iv);clearTimeout(standT);hero.classList.remove('on','tpin','tpout');hang.classList.remove('on');ropeL.classList.remove('on');state='hidden'}
function landed(){setPose('crouch');play('land');state='perched';clearTimeout(standT);standT=setTimeout(()=>{if(state==='perched'){setPose(Math.random()<.5?'stand':'wave');play('stand')}},600)}
function swingIn(p){hide();if(!p)return;const w=hero.offsetWidth;
  if(reduce){place(p.x,p.y);setPose('stand');hero.classList.add('on');state='perched';return}
  const dir=p.x+w/2>innerWidth/2?1:-1,tx=p.x+w/2,ty=p.y+w*.15,px=tx-dir*Math.min(300,innerWidth*.35),py=Math.min(-40,ty-340);
  const L=Math.hypot(tx-px,ty-py),a1=Math.atan2(tx-px,ty-py),a0=-dir*1.35,T=11;let i=0;hero.classList.toggle('flipx',dir<0);
  hang.classList.add('on');ropeL.classList.add('on');state='swinging';play('rope',dir);const hw=hang.offsetWidth;
  const step=()=>{const k=Math.min(1,i/T),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,a=a0+(a1-a0)*e,x=px+L*Math.sin(a),y=py+L*Math.cos(a);
    ropeLn.setAttribute('x1',px);ropeLn.setAttribute('y1',py);ropeLn.setAttribute('x2',x);ropeLn.setAttribute('y2',y);
    hang.style.transform=`translate(${Math.round(x-hw/2)}px,${Math.round(y-hw*.08)}px) rotate(${-a}rad)`;
    if(i>=T){clearInterval(iv);hang.classList.remove('on');ropeL.classList.remove('on');place(p.x,p.y);hero.classList.add('on');landed()}i++};
  step();iv=setInterval(step,83)}
function teleport(p){if(!p||state!=='perched')return;state='tp';hero.classList.add('tpout');play('tp');
  setTimeout(()=>{hero.classList.remove('tpout');place(p.x,p.y);setPose(POSES[Math.floor(Math.random()*3)]);hero.classList.toggle('flipx',Math.random()<.5);void hero.offsetWidth;hero.classList.add('tpin');
    setTimeout(()=>{hero.classList.remove('tpin');state='perched'},450)},330)}
function hop(p){if(!p||state!=='perched'||reduce){if(p&&reduce)place(p.x,p.y);return}const sx=hx,sy=hy,T=8;let i=0;setPose('crouch');play('hop');state='hopping';clearTimeout(standT);
  iv=setInterval(()=>{i++;const k=i/T;place(sx+(p.x-sx)*k,sy+(p.y-sy)*k-Math.sin(k*Math.PI)*110);if(i>=T){clearInterval(iv);landed()}},83)}
const lines=['Hi!','Hire me?','Got bugs?','Packets!','Python time','SYN/ACK!','Press →'];
hero.addEventListener('click',e=>{e.stopPropagation();teleport(pick(lastEl));tag.textContent=lines[Math.floor(Math.random()*lines.length)];
  setTimeout(()=>{hero.classList.add('talk');clearTimeout(hero._t);hero._t=setTimeout(()=>hero.classList.remove('talk'),1700)},380)});
const _show=show;show=function(n,silent){const was=cur;_show(n,silent);if(cur!==was||silent){hide();setTimeout(()=>swingIn(pick()),reduce?0:(silent?400:950))}};
const _go=go;go=function(i){const was=si;_go(i);if(si!==was&&cur===2)setTimeout(()=>state==='perched'?hop(pick()):swingIn(pick()),reduce?0:420)};
addEventListener('resize',()=>{if(state==='perched'){const p=pick(null);p?place(p.x,p.y):hide()}});
let scT;pages.forEach(p=>p.addEventListener('scroll',()=>{if(state==='perched'||state==='hidden'){hide();clearTimeout(scT);scT=setTimeout(()=>swingIn(pick()),500)}},{passive:true}));
setInterval(()=>{if(reduce)return;fr++;const t=(performance.now()-t0)/1000;
  if(boil)boil.setAttribute('seed',1+fr%4);
  if(pend&&cur===0)pend.style.transform=`rotate(${Math.sin(t*2.3)*24}deg)`;
  if(fr%2===0&&state==='perched')hero.style.translate=`0 ${Math.round(Math.sin(t*3)*2)}px`;
  if(fr%96===0&&state==='perched'){const cp=hero.dataset.pose;setPose(POSES[(POSES.indexOf(cp)+1)%3])}
},83);
/* ---------- skills ---------- */
const pw=[
['sec','p-sec','Security','What my degree is about: reading traffic, finding attackers and keeping evidence.',['Wireshark','Scapy','Nmap','Burp Suite','Linux','nftables','Log analysis','AWS hardening']],
['swe','p-swe','Software','Tools people can run: clean CLIs, tests, websites and cloud services.',['Python','JavaScript','TypeScript','Three.js','pytest','unittest','Git','AWS']],
['ai','p-ai','AI and ML','Agents and models that do something useful, not just chat.',['LangGraph','Strands SDK','Amazon Bedrock','Amazon Nova','Groq','MCP','Monte Carlo','Anomaly detection']]
];
$('pw').innerHTML=pw.map((p,i)=>`<div class="pc ${p[1]} rise" style="--d:${i+1}"><h3>${p[2]}</h3><p class="why">${p[3]}</p><div class="stk">${p[4].map(s=>`<span>${s}</span>`).join('')}</div><div class="seen">Seen in: ${cases.filter(c=>c.tr.includes(p[0])).map(c=>esc(c.t)).join(', ')}</div></div>`).join('');
$('qs').innerHTML=[
['Build, Ship, Shape hackathon','Shipped HoneyHome'],
['Strands: Workshop to Ship','Shipped BonnaSathi'],
['Mastercard Cybersecurity','Forage job simulation'],
['Technical Support Fundamentals','Google certificate'],
['Introduction to Generative AI','Google certificate']
].map((q,i)=>`<div class="q rise" style="--d:${i+4}"><b>${q[0]}</b><span>${q[1]}</span></div>`).join('');

/* ---------- clicks ---------- */
const words=['SWOOSH!','ZAP!','SCAN!','ACK!','BOOM!','KA-CHUNK!','404!','SUDO!','POW!','PING!'];
let opened=false;
document.addEventListener('click',e=>{
  if(e.target.closest('#intro'))return;
  if(!opened){opened=true;play('intro')}else play('click');
  if(e.target.closest('a,button,.slide')||reduce)return;
  const b=document.createElement('div');b.className='burst';b.textContent=words[Math.floor(Math.random()*words.length)];
  b.style.left=e.clientX+'px';b.style.top=e.clientY+'px';b.style.color=cols[Math.floor(Math.random()*3)];
  document.body.appendChild(b);setTimeout(()=>b.remove(),760);
});

/* ---------- film intro: Dublin rooftops, swing over the Liffey, unmask on the Spire ---------- */
const intro=$('intro'),isv=$('isv'),icap=$('icap'),ititle=$('ititle');let introOn=false,introRun=false,itimer=0;
const NS='http://www.w3.org/2000/svg';
function buildScene(){const r=rng(42);let far='',mid='',near='',stars='',rain='';
  for(let i=0;i<120;i++)stars+=`<circle cx="${(r()*6000-600)|0}" cy="${(r()*500-350)|0}" r="${(r()*1.8+.6).toFixed(1)}" fill="#f6f1e7" opacity="${(r()*.7+.3).toFixed(2)}"/>`;
  let x=-800;while(x<5600){const w=60+r()*120,h=120+r()*260;far+=`<rect x="${x|0}" y="${(780-h)|0}" width="${w|0}" height="${h|0}" fill="#1c1442"/>`;for(let wy=790-h;wy<770;wy+=16)for(let wx=x+8;wx<x+w-8;wx+=14)if(r()<.22)far+=`<rect x="${wx|0}" y="${wy|0}" width="5" height="7" fill="${r()<.5?'#ffcf7a':'#4ff0ff'}" opacity=".7"/>`;x+=w+4}
  // Poolbeg chimneys
  [560,640].forEach(cx=>{for(let i=0;i<8;i++)mid+=`<rect x="${cx}" y="${330+i*55}" width="34" height="55" fill="${i%2?'#f2ede6':'#e2363b'}" stroke="#0b0a12" stroke-width="3"/>`;mid+=`<circle cx="${cx+17}" cy="322" r="6" fill="#ff3b3b"/>`});
  // Custom House with dome
  mid+=`<rect x="1650" y="640" width="640" height="140" fill="#cfc6d8" stroke="#0b0a12" stroke-width="4"/>`;for(let i=0;i<16;i++)mid+=`<rect x="${1670+i*38}" y="660" width="10" height="110" fill="#8d82a6"/>`;
  mid+=`<path d="M1880 640 L1970 590 L2060 640Z" fill="#cfc6d8" stroke="#0b0a12" stroke-width="4"/><rect x="1930" y="530" width="80" height="62" fill="#cfc6d8" stroke="#0b0a12" stroke-width="4"/><path d="M1926 532 C1930 470 2010 470 2014 532Z" fill="#4f9a7e" stroke="#0b0a12" stroke-width="4"/><rect x="1966" y="452" width="8" height="24" fill="#0b0a12"/>`;
  // Ha'penny Bridge
  mid+=`<path d="M2350 790 Q2475 700 2600 790" fill="none" stroke="#f6f1e7" stroke-width="12"/><path d="M2350 776 Q2475 690 2600 776" fill="none" stroke="#f6f1e7" stroke-width="4"/>`;for(let i=0;i<9;i++){const bx=2370+i*25;mid+=`<line x1="${bx}" y1="${790-Math.sin((i+1)/10*Math.PI)*82}" x2="${bx}" y2="${776-Math.sin((i+1)/10*Math.PI)*82}" stroke="#f6f1e7" stroke-width="3"/>`}
  // near rooftops (where he walks)
  near+=`<rect x="-400" y="600" width="1960" height="420" fill="#3a1f2e" stroke="#0b0a12" stroke-width="6"/><rect x="-400" y="592" width="1960" height="16" fill="#241321" stroke="#0b0a12" stroke-width="4"/>`;
  for(let wy=640;wy<1000;wy+=90)for(let wx=-360;wx<1520;wx+=80)near+=`<rect x="${wx}" y="${wy}" width="34" height="58" fill="${r()<.35?'#ffcf7a':'#1a0f22'}" stroke="#0b0a12" stroke-width="3"/>`;
  [80,520,980,1380].forEach(cx=>{near+=`<rect x="${cx}" y="540" width="70" height="56" fill="#4a2738" stroke="#0b0a12" stroke-width="4"/>`;for(let k=0;k<3;k++)near+=`<rect x="${cx+6+k*22}" y="522" width="14" height="22" fill="#b8573e" stroke="#0b0a12" stroke-width="3"/>`});
  near+=`<line x1="760" y1="592" x2="760" y2="470" stroke="#0b0a12" stroke-width="5"/><line x1="730" y1="500" x2="790" y2="500" stroke="#0b0a12" stroke-width="4"/>`;
  // river
  near+=`<rect x="1560" y="790" width="4000" height="300" fill="url(#riv)"/>`;for(let i=0;i<50;i++)near+=`<rect x="${(1600+r()*3600)|0}" y="${(805+r()*80)|0}" width="${(20+r()*60)|0}" height="3" fill="${r()<.5?'#ff2e88':'#19e3ff'}" opacity=".6"/>`;
  // the Spire
  near+=`<path d="M3286 800 L3300 70 L3314 800Z" fill="url(#spg)" stroke="#0b0a12" stroke-width="3"/><circle cx="3300" cy="78" r="9" fill="#e9fdff" filter="url(#glo)"/><rect x="3220" y="790" width="160" height="20" fill="#2a2440" stroke="#0b0a12" stroke-width="3"/>`;
  for(let i=0;i<150;i++)rain+=`<line x1="${(r()*1700)|0}" y1="${(r()*900)|0}" x2="${(r()*1700)|0}" y2="0" stroke="#b9c8ff" stroke-width="1.4" opacity=".35"/>`;
  isv.innerHTML=`<defs><linearGradient id="isk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0824"/><stop offset=".55" stop-color="#2d1560"/><stop offset=".85" stop-color="#9b2f78"/><stop offset="1" stop-color="#ff8a6a"/></linearGradient>
  <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a6c"/><stop offset="1" stop-color="#060a24"/></linearGradient>
  <linearGradient id="spg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e97b3"/><stop offset=".5" stop-color="#f4f7ff"/><stop offset="1" stop-color="#7b839e"/></linearGradient>
  <filter id="glo" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <rect x="0" y="0" width="1600" height="900" fill="url(#isk)"/>
  <g id="Lst">${stars}<circle cx="2200" cy="60" r="70" fill="#fff1c6"/><circle cx="2200" cy="60" r="70" fill="url(#sk)" opacity=".25"/></g>
  <g id="Lfar">${far}</g><g id="Lmid">${mid}</g>
  <g id="Lnear">${near}
   <svg id="avS" viewBox="0 0 240 240" width="150" height="150" overflow="visible"><use id="avU" href="#walk1"/><g id="avM" transform="translate(9 -40)"><g id="avMi"><use href="#mask"/></g></g></svg>
   <g id="hangG" style="display:none"><svg viewBox="0 0 240 400" width="135" height="225" x="-69" y="-11" overflow="visible"><use href="#me"/><g id="hM"><use href="#mask"/></g></svg></g>
   <line id="irope" stroke="#19e3ff" stroke-width="5" style="display:none" filter="url(#glo)"/>
  </g>
  <g id="Lrain">${rain}</g>`;
  // rain lines: make them slanted short strokes
  [...isv.querySelectorAll('#Lrain line')].forEach(l=>{const x=+l.getAttribute('x1'),y=+l.getAttribute('y1');l.setAttribute('x2',x-8);l.setAttribute('y2',y-40)});
}
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),ease=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
function cam(fx,fy,z){const L=[['Lst',.15],['Lfar',.45],['Lmid',.75],['Lnear',1]];
  for(const [id,p] of L)isv.querySelector('#'+id).setAttribute('transform',`translate(800 450) scale(${z}) translate(${-(fx*p+(1-p)*800)} ${-(fy*p+(1-p)*450)})`)}
function setAv(p,x,y){const u=isv.querySelector('#avU'),m=isv.querySelector('#avM'),sv=isv.querySelector('#avS');u.setAttribute('href','#'+p);m.setAttribute('transform',p==='crouch'?'translate(10 -40)':'translate(9 -40)');sv.setAttribute('x',x);sv.setAttribute('y',y)}
function cap(t){if(!t){icap.className='icap';return}icap.textContent=t;icap.className='icap';void icap.offsetWidth;icap.className='icap show'}
let wind=null;
function windOn(){if(!sound||!A())return;try{const s=ac.createBufferSource();s.buffer=nbuf;s.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=ac.createGain();g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.linearRampToValueAtTime(.16,ac.currentTime+1);s.connect(f).connect(g).connect(out);s.start();wind={s,g}}catch(e){}}
function windOff(){if(!wind)return;try{wind.g.gain.linearRampToValueAtTime(.0001,ac.currentTime+.6);wind.s.stop(ac.currentTime+.7)}catch(e){}wind=null}
const SX={step(){if(!sound||!ac)return;const t=ac.currentTime;osc('sine',85,45,t,.09,.22);nz(t,.05,.1,'lowpass',500,200,.7)},
  unmask(){if(!sound||!ac)return;const t=ac.currentTime;nz(t,.4,.32,'bandpass',300,2600,1.2);impact(t+.25,.9);bass(t+.25,41,.9,.5);scratch(t+.3,.35,1)},
  title(){if(!sound||!ac)return;const t=ac.currentTime;impact(t,.9);snare(t+.02,.5);kick(t+.35,.7);snare(t+.7,.45)}};
function startIntro(){A();opened=true;introRun=true;$('istart').style.display='none';intro.classList.add('run');buildScene();windOn();
  const t0=performance.now();let lastWalk=-1,unm=false,titled=false,landedI=false,jumped=false,stood=false;
  const P={x:2350,y:-420},H0={x:1455,y:470},H1={x:3300,y:-40};
  const L0=Math.hypot(H0.x-P.x,H0.y-P.y),L1=Math.hypot(H1.x-P.x,H1.y-P.y),a0=Math.atan2(H0.x-P.x,H0.y-P.y),a1=Math.atan2(H1.x-P.x,H1.y-P.y);
  const rainG=isv.querySelector('#Lrain'),hangG=isv.querySelector('#hangG'),avS=isv.querySelector('#avS'),rope=isv.querySelector('#irope'),hM=isv.querySelector('#hM'),avM=isv.querySelector('#avMi');
  cap('Dublin. Somewhere above the Liffey.');
  itimer=setInterval(()=>{const t=performance.now()-t0;rainG.setAttribute('transform',`translate(${-(t/3)%40} ${(t/1.2)%120-60})`);
    if(t<3300){const k=t/3300,x=lerp(250,1380,k),f=Math.floor(t/166)%2;setAv(f?'walk2':'walk1',x,452);if(f!==lastWalk){lastWalk=f;SX.step()}cam(x+120,470,1.35)}
    else if(t<3700){setAv('crouch',1380,452);if(!jumped){jumped=true;play('hop')}cam(1500+(t-3300)/400*60,470,1.35-(t-3300)/400*.35)}
    else if(t<6100){if(avS.style.display!=='none'){avS.style.display='none';hangG.style.display='';rope.style.display='';play('rope',1);cap('Over the river.')}
      const k=ease((t-3700)/2400),a=lerp(a0,a1,k),L=lerp(L0,L1,k),hx=P.x+L*Math.sin(a),hy=P.y+L*Math.cos(a);
      hangG.setAttribute('transform',`translate(${hx} ${hy}) rotate(${-a*180/Math.PI})`);rope.setAttribute('x1',P.x);rope.setAttribute('y1',P.y);rope.setAttribute('x2',hx);rope.setAttribute('y2',hy);
      cam(hx+120,lerp(430,clamp(hy+120,100,560),.7),lerp(1,.85,Math.sin(k*Math.PI)))}
    else if(t<7900){if(!landedI){landedI=true;hangG.style.display='none';rope.style.display='none';avS.style.display='';setAv('crouch',3225,-65);play('land');cap('The Spire.')}
      if(t>6500&&!stood){stood=true;setAv('stand',3225,-65);play('stand')}
      const k=ease(clamp((t-6200)/1300,0,1));cam(3300,lerp(160,-20,k),lerp(1,2.6,k));
      if(t>7000&&!unm){unm=true;SX.unmask();cap('');const f=$('iflash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')}
      if(unm){const q=clamp((t-7000)/600,0,1);avM.style.transform=`translate(${-q*30}px,${-q*120}px) rotate(${-q*40}deg)`;avM.style.opacity=1-q;if(q>=1&&t>7500)setAv('wave',3225,-65)}}
    else if(t<9700){if(!titled){titled=true;ititle.classList.add('show');SX.title()}cam(3080,-20,2.6+(t-7900)/1800*.3)}
    else endIntro()},83)}
function endIntro(){if(!introRun&&!introOn)return;clearInterval(itimer);windOff();introRun=false;play('tp');intro.classList.add('out');
  try{sessionStorage.setItem('fz-intro','1')}catch(e){}
  setTimeout(()=>{intro.classList.remove('on','out','run');introOn=false;ititle.classList.remove('show');cap('');warp=14;show(0,true)},600)}
function openIntro(auto){if(reduce)return;introOn=true;intro.classList.add('on');$('istart').style.display='';ititle.classList.remove('show');hide()}
$('iplay').addEventListener('click',e=>{e.stopPropagation();start3D()});
$('iskip1').addEventListener('click',e=>{e.stopPropagation();introRun=true;endIntro()});
$('iskip').addEventListener('click',e=>{e.stopPropagation();endIntro()});
$('replay').addEventListener('click',e=>{e.stopPropagation();openIntro()});
let seen=false;try{seen=sessionStorage.getItem('fz-intro')==='1'}catch(e){}
if(!seen&&(!location.hash||location.hash==='#cover'))openIntro(true);

/* ---------- 3D film intro (three.js): black-night Dublin ---------- */
function loadThree(){return new Promise((res,rej)=>{if(window.THREE)return res();const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';sc.onload=res;sc.onerror=rej;document.head.appendChild(sc)})}
function poseTex(sym,vb,masked,mt,onlyMask){return new Promise(res=>{
  const defs=document.querySelector('body > svg defs').outerHTML;
  const body=`
`+(onlyMask?`<g transform="${mt}"><use href="#mask"/></g>`:`<use href="#${sym}" width="240" height="${sym==='me'?400:240}"/>${masked?`<g transform="${mt}"><use href="#mask"/></g>`:''}`);
  const [vx,vy,vw,vh]=vb.split(' ').map(Number),S=2;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${vb}" width="${vw*S}" height="${vh*S}">${defs}${body}</svg>`;
  const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=vw*S+24;c.height=vh*S;const g=c.getContext('2d');
    const tint=(col)=>{const t=document.createElement('canvas');t.width=c.width;t.height=c.height;const q=t.getContext('2d');q.drawImage(img,12,0);q.globalCompositeOperation='source-in';q.fillStyle=col;q.fillRect(0,0,t.width,t.height);return t};
    g.globalAlpha=.9;g.drawImage(tint('#ff2e88'),-9,0);g.drawImage(tint('#19e3ff'),9,0);g.globalAlpha=1;g.drawImage(img,12,0);
    const tx=new THREE.CanvasTexture(c);tx.anisotropy=4;res({tx,aspect:c.width/c.height})};
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
function grainLoop(){const g=$('grain').getContext('2d'),id=g.createImageData(180,180);for(let i=0;i<id.data.length;i+=4){const v=Math.random()*255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}g.putImageData(id,0,0)}
async function start3D(){A();opened=true;introRun=true;$('istart').style.display='none';intro.classList.add('run');$('iload').hidden=false;
  try{await loadThree()}catch(e){$('iload').hidden=true;startIntro();return}
  const T3=THREE,VB='-30 -40 300 300',HB='-30 -20 300 440';
  const P=await Promise.all([
   poseTex('walk1',VB,1,'translate(9 -40)'),poseTex('walk2',VB,1,'translate(9 -40)'),poseTex('crouch',VB,1,'translate(10 -40)'),
   poseTex('stand',VB,1,'translate(9 -40)'),poseTex('me',HB,1,'translate(0 0)'),poseTex('stand',VB,0),poseTex('wave',VB,0),poseTex('stand',VB,0,'translate(9 -40)',1)]);
  if(!introRun)return;$('iload').hidden=true;intro.classList.add('d3');
  const [Tw1,Tw2,Tcr,TstM,Thang,Tst,Twave,Tmask]=P;
  const W0=innerWidth,H0=innerHeight;
  const R=new T3.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(W0,H0);R.domElement.className='i3d';intro.insertBefore(R.domElement,intro.firstChild);
  const S=new T3.Scene();S.background=new T3.Color(0x010103);S.fog=new T3.FogExp2(0x020206,.0085);
  const C=new T3.PerspectiveCamera(40,W0/H0,.1,900);
  const onR=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};addEventListener('resize',onR);
  const rr=rng(9);
  // window texture
  function winTex(hue){const c=document.createElement('canvas');c.width=64;c.height=128;const g=c.getContext('2d');g.fillStyle='#05050b';g.fillRect(0,0,64,128);
    const cols=hue?['#ffb85c','#ffd89a','#7fe9ff','#ff6fb5']:['#ffb85c','#ffe0a8','#fff3d6'];
    for(let y=4;y<128;y+=16)for(let x=4;x<64;x+=12){if(rr()<.42){g.fillStyle=cols[Math.floor(rr()*cols.length)];g.globalAlpha=.55+rr()*.45;g.fillRect(x,y,6,9)}}g.globalAlpha=1;
    const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.magFilter=T3.NearestFilter;return t}
  const WT=[winTex(0),winTex(1),winTex(0)],roofM=new T3.MeshBasicMaterial({color:0x07060e});
  function block(x,z,w,d,h,col){const t=WT[Math.floor(rr()*3)].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,w/5),Math.max(1,h/8));
    const side=new T3.MeshBasicMaterial({map:t,color:col||0xffffff});const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),[side,side,roofM,roofM,side,side]);m.position.set(x,h/2,z);S.add(m);return m}
  // banks of buildings along the river (river runs along x, z in -14..14)
  for(let x=-90;x<260;x+=0){const w=6+rr()*10;const h=8+rr()*22;if(!(x>-50&&x<4))block(x+w/2,-20-rr()*6-6,w,10+rr()*6,h);x+=w+1}
  for(let x=-90;x<260;x+=0){const w=6+rr()*10;const h=8+rr()*22;block(x+w/2,22+rr()*6,w,10+rr()*6,h);x+=w+1}
  for(let i=0;i<120;i++)block(-100+rr()*380,(rr()<.5?-1:1)*(40+rr()*90),6+rr()*14,6+rr()*14,10+rr()*40);
  // his rooftop: long Georgian block at the quay, top at y=20
  block(-24,0,52,12,20,0xc9a0a0);
  for(const cx of [-44,-32,-14,-4]){const ch=new T3.Mesh(new T3.BoxGeometry(2.2,2,1.4),new T3.MeshBasicMaterial({color:0x2a1520}));ch.position.set(cx,21,-3);S.add(ch)}
  // ground + river
  const gnd=new T3.Mesh(new T3.PlaneGeometry(1200,1200),new T3.MeshBasicMaterial({color:0x020204}));gnd.rotation.x=-Math.PI/2;S.add(gnd);
  const riv=new T3.Mesh(new T3.PlaneGeometry(420,28),new T3.MeshBasicMaterial({color:0x040a1c}));riv.rotation.x=-Math.PI/2;riv.position.set(110,.05,0);S.add(riv);
  for(let i=0;i<160;i++){const st=new T3.Mesh(new T3.PlaneGeometry(.3,2+rr()*6),new T3.MeshBasicMaterial({color:[0xffb85c,0x7fe9ff,0xff6fb5][i%3],transparent:true,opacity:.35+rr()*.4,blending:T3.AdditiveBlending,depthWrite:false}));st.rotation.x=-Math.PI/2;st.position.set(4+rr()*250,.1,(rr()-.5)*26);S.add(st)}
  // Custom House + dome
  const ch=new T3.Mesh(new T3.BoxGeometry(40,9,10),new T3.MeshBasicMaterial({color:0x2c2f3e}));ch.position.set(45,4.5,-24);S.add(ch);
  for(let i=0;i<14;i++){const col=new T3.Mesh(new T3.BoxGeometry(.6,6,.6),new T3.MeshBasicMaterial({color:0x8a8fa8}));col.position.set(28+i*2.6,4,-18.8);S.add(col)}
  const drum=new T3.Mesh(new T3.CylinderGeometry(2.4,2.4,3,16),new T3.MeshBasicMaterial({color:0x3a3e50}));drum.position.set(45,10.5,-24);S.add(drum);
  const dome=new T3.Mesh(new T3.SphereGeometry(2.6,16,8,0,Math.PI*2,0,Math.PI/2),new T3.MeshBasicMaterial({color:0x2f6b58}));dome.position.set(45,12,-24);S.add(dome);
  // Ha'penny Bridge
  const br=new T3.Mesh(new T3.TorusGeometry(14,.28,6,48,Math.PI),new T3.MeshBasicMaterial({color:0xe9e6f2}));br.rotation.y=Math.PI/2;br.scale.set(1,.28,1);br.position.set(72,0,0);S.add(br);
  const br2=br.clone();br2.position.y=.9;S.add(br2);
  // Poolbeg chimneys
  for(const [px,pz] of [[230,-50],[236,-50]])for(let i=0;i<10;i++){const seg=new T3.Mesh(new T3.CylinderGeometry(1.4-i*.04,1.45-i*.04,7,12),new T3.MeshBasicMaterial({color:i%2?0xd8d2cc:0xb3242a}));seg.position.set(px,3.5+i*7,pz);S.add(seg)}
  // the Spire
  const sp=new T3.Mesh(new T3.ConeGeometry(.9,60,10),new T3.MeshBasicMaterial({color:0x8c93a8}));sp.position.set(100,30,-26);S.add(sp);
  const gc=document.createElement('canvas');gc.width=gc.height=64;const gg=gc.getContext('2d'),grd=gg.createRadialGradient(32,32,0,32,32,32);grd.addColorStop(0,'rgba(220,250,255,1)');grd.addColorStop(.3,'rgba(120,230,255,.5)');grd.addColorStop(1,'rgba(0,0,0,0)');gg.fillStyle=grd;gg.fillRect(0,0,64,64);
  const glow=new T3.Sprite(new T3.SpriteMaterial({map:new T3.CanvasTexture(gc),blending:T3.AdditiveBlending,depthWrite:false,transparent:true}));glow.scale.set(5,5,1);glow.position.set(100,60,-26);S.add(glow);
  // rain around the camera
  const NR=2600,rp=new Float32Array(NR*6);for(let i=0;i<NR;i++){const x=(rr()-.5)*80,y=rr()*60,z=(rr()-.5)*80;rp.set([x,y,z,x-.15,y-1.3,z],i*6)}
  const rg=new T3.BufferGeometry();rg.setAttribute('position',new T3.BufferAttribute(rp,3));const rain=new T3.LineSegments(rg,new T3.LineBasicMaterial({color:0x8fa4ff,transparent:true,opacity:.35}));S.add(rain);
  // the avatar: hand-drawn sprites living in the 3D city
  const mk=(t,h,cx,cy)=>{const m=new T3.SpriteMaterial({map:t.tx,transparent:true,alphaTest:.05,fog:false});const s=new T3.Sprite(m);s.scale.set(h*t.aspect,h,1);s.center.set(cx,cy);return s};
  const AV=2.7,av=mk(Tw1,AV,.5,.035);S.add(av);
  const setT=(t)=>{av.material.map=t.tx;av.scale.set(AV*t.aspect,AV,1);av.center.set(.5,.035)};
  const hang=mk(Thang,AV*440/300,.52,.94);hang.visible=false;S.add(hang);
  const maskS=mk(Tmask,AV,.5,.035);maskS.visible=false;S.add(maskS);
  const rope=new T3.Line(new T3.BufferGeometry().setFromPoints([new T3.Vector3(),new T3.Vector3()]),new T3.LineBasicMaterial({color:0x19e3ff}));rope.visible=false;S.add(rope);
  const PV=new T3.Vector3(52,95,-14);
  const H0v=new T3.Vector3(1,23.6,0),C1=new T3.Vector3(28,4,-4),C2=new T3.Vector3(78,14,-22),H1v=new T3.Vector3(100,64.4,-26);
  const bez=(k)=>{const u=1-k;return new T3.Vector3().addScaledVector(H0v,u*u*u).addScaledVector(C1,3*u*u*k).addScaledVector(C2,3*u*k*k).addScaledVector(H1v,k*k*k)};
  const V=(x,y,z)=>new T3.Vector3(x,y,z);
  let t0=performance.now(),raf=0,lastF=-1,lastStep=-1,flags={};
  const shake=(a)=>V(Math.sin(performance.now()/90)*a,Math.cos(performance.now()/70)*a,0);
  const once=(k,f)=>{if(!flags[k]){flags[k]=1;f()}};
  windOn();
  function frame(){raf=requestAnimationFrame(frame);const t=performance.now()-t0,F=Math.floor(t/83),twos=F!==lastF;lastF=F;
    // rain follows camera
    const rpos=rg.attributes.position.array;for(let i=0;i<NR;i++){let y=rpos[i*6+1]-1.1;if(y<-2)y+=60;rpos[i*6+1]=y;rpos[i*6+4]=y-1.3}rg.attributes.position.needsUpdate=true;rain.position.set(C.position.x,C.position.y-30,C.position.z);
    if(twos&&F%2===0)grainLoop();
    let look;
    if(t<2600){ // establishing crane over the Liffey toward the Spire
      once('c1',()=>cap('Dublin.'));const k=ease(t/2600);C.position.set(lerp(150,40,k),lerp(70,34,k),lerp(70,40,k));look=V(lerp(100,-10,k),lerp(30,20,k),lerp(-26,0,k));
      av.position.set(-40,20,0);setT(Tw1)}
    else if(t<6000){ // tracking the rooftop walk
      once('c2',()=>cap('Somewhere above the Liffey.'));const k=(t-2600)/3400,x=lerp(-40,-1,k);
      if(twos&&F%2===0){setT(F%4?Tw2:Tw1);if(F!==lastStep){lastStep=F;SX.step()}}
      av.position.set(Math.round(x*4)/4,20,0);C.position.copy(V(x+lerp(6,3,k),21.8+lerp(.2,1.2,k),lerp(7,5,k)).add(shake(.04)));look=V(x+.5,21.4,0)}
    else if(t<6500){ // crouch at the edge, low angle
      once('c3',()=>{setT(Tcr);play('hop');cap('')});av.position.set(-1,20,0);C.position.set(2.5,20.3,3.2);look=V(-.6,21.2,0)}
    else if(t<9600){ // the swing
      once('c4',()=>{av.visible=false;hang.visible=true;rope.visible=true;play('rope',1);cap('Over the river.')});
      const k=ease((t-6500)/3100),h=bez(k);if(twos)hang.position.copy(h);
      rope.geometry.setFromPoints([PV,hang.position]);hang.material.rotation=Math.atan2(hang.position.x-PV.x,PV.y-hang.position.y)*-.6;
      const side=V(-10+k*4,3-k*1,14-k*6);C.position.copy(h.clone().add(side));look=h.clone().add(V(4,-1,-2))}
    else if(t<10400){ // land on the tip of the Spire, camera orbit
      once('c5',()=>{hang.visible=false;rope.visible=false;av.visible=true;setT(Tcr);av.position.set(100,60.2,-26);play('land');cap('The Spire.')});
      if(t>9950)once('st',()=>{setT(TstM);play('stand')});
      const k=(t-9600)/800,a=lerp(-.9,-.2,ease(k));C.position.set(100+Math.sin(a)*9,62+lerp(3,1,k),-26+Math.cos(a)*9);look=V(100,61.4,-26)}
    else if(t<12000){ // push in, unmask
      const k=ease(clamp((t-10400)/900,0,1));C.position.set(lerp(100+Math.sin(-.2)*9,100.3,k),lerp(63,62.4,k),lerp(-26+Math.cos(-.2)*9,-22.4,k));look=V(100,62.3,-26);
      if(t>10900)once('un',()=>{cap('');SX.unmask();setT(Tst);maskS.visible=true;maskS.position.set(100,60.2,-26);const f=$('iflash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go')});
      if(flags.un&&twos){const q=clamp((t-10900)/700,0,1);maskS.position.set(100-q*.8,60.2+q*2.2,-26+q*.6);maskS.material.rotation=q*1.2;maskS.material.opacity=1-q}
      if(t>11500)once('wv',()=>setT(Twave))}
    else if(t<14000){once('ti',()=>{ititle.classList.add('show');SX.title()});const k=(t-12000)/2000;C.position.set(100.3+k*.6,62.4,-22.4+k*.4);look=V(98.7+k*.3,62.2,-26)}
    else{cancelAnimationFrame(raf);cleanup();endIntro();return}
    C.lookAt(look);R.render(S,C)}
  function cleanup(){removeEventListener('resize',onR);try{R.dispose();R.domElement.remove()}catch(e){}intro.classList.remove('d3')}
  intro._cleanup=()=>{cancelAnimationFrame(raf);cleanup()};
  frame()}
const _end=endIntro;endIntro=function(){if(intro._cleanup){intro._cleanup();intro._cleanup=null}_end()};
}
