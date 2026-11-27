/*! AuteurFx: photographic filter tuning menu for Auteur. Active only with ?fx (kept for the session); visitors get nothing. */
(()=>{
if(/[?&]fx\b/.test(location.search))sessionStorage['auteur-fx-tune']=1;
if(!sessionStorage['auteur-fx-tune'])return;
// Embedded layers: animated grain (AuteurNoise) and vignette (AuteurVignette)
if(!window.auteurNoise){(()=>{const K='auteur-noise',D={o:.12,s:1,f:12,b:'overlay'},S=Object.assign({},D);try{if(sessionStorage[K+'-tune'])Object.assign(S,JSON.parse(localStorage[K]||'{}'))}catch(e){}
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,c=document.createElement('canvas'),x=c.getContext('2d'),T=[],N=6,Z=128;
c.className='auteur-noise';c.setAttribute('aria-hidden','true');
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483600';
for(let i=0;i<N;i++){const t=document.createElement('canvas');t.width=t.height=Z;const g=t.getContext('2d'),d=g.createImageData(Z,Z),a=d.data;for(let j=0;j<a.length;j+=4){a[j]=a[j+1]=a[j+2]=Math.random()*256|0;a[j+3]=255}g.putImageData(d,0,0);T.push(x.createPattern(t,'repeat'))}
let w,h,last=0,k=0;
function size(){w=c.width=Math.ceil(innerWidth/S.s);h=c.height=Math.ceil(innerHeight/S.s)}
function draw(){k=(k+1)%N;x.save();x.translate(-(Math.random()*Z|0),-(Math.random()*Z|0));x.fillStyle=T[k];x.fillRect(0,0,w+Z,h+Z);x.restore()}
function apply(){c.style.opacity=S.o;c.style.mixBlendMode=S.b;size();draw()}
function loop(t){requestAnimationFrame(loop);if(rm||!S.f||document.hidden)return;if(t-last>=1000/S.f){last=t;draw()}}
addEventListener('resize',()=>{size();draw()});
const mount=()=>{document.body.appendChild(c);apply();requestAnimationFrame(loop)};
document.body?mount():addEventListener('DOMContentLoaded',mount);
window.auteurNoise={get:()=>Object.assign({},S),set(o){Object.assign(S,o);apply()},defaults:D}})();}
if(!window.auteurVignette){(()=>{const K='auteur-vignette',D={e:1,a:.55,r:45,f:45,p:.25,d:30,t:9,c:'#192231',b:'normal'},S=Object.assign({},D);try{if(sessionStorage[K+'-tune'])Object.assign(S,JSON.parse(localStorage[K]||'{}'))}catch(e){}
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,v=document.createElement('div');
v.className='auteur-vignette';v.setAttribute('aria-hidden','true');
v.style.cssText='position:fixed;inset:-20%;pointer-events:none;z-index:2147483600;will-change:transform,opacity';
function apply(){v.style.display=S.e?'':'none';const n=parseInt(S.c.slice(1),16),c=[n>>16,n>>8&255,n&255].join(',');v.style.background=`radial-gradient(ellipse closest-side,rgba(${c},0) ${S.r}%,rgba(${c},1) ${Math.min(100,+S.r+ +S.f)}%)`;v.style.mixBlendMode=S.b;v.style.opacity=S.a;v.style.transform=''}
function loop(t){requestAnimationFrame(loop);if(rm||!S.t||document.hidden)return;const s=t/1e3/S.t*2*Math.PI;v.style.opacity=S.a*(1-S.p*(.5+.5*Math.sin(s)));v.style.transform=`translate(${S.d*Math.sin(s*.7)}px,${S.d*Math.cos(s*.53)}px)`}
const mount=()=>{document.body.appendChild(v);apply();requestAnimationFrame(loop)};
document.body?mount():addEventListener('DOMContentLoaded',mount);
window.auteurVignette={get:()=>Object.assign({},S),set(o){Object.assign(S,o);apply()},defaults:D}})();}
const K='auteur-fx',
D={split:[1,.5],halo:[0,.5],grain:[0,.4],leaks:[0,.5],lspd:[1,.35],flick:[0,.4],dev:[0,.6],vig:[0,.55],noise:[0,.3]},
L={split:['Split-tone grade','photos'],halo:['Halation','photos'],grain:['Film grain','photos'],dev:['Developing reveal','photos'],leaks:['Light leaks','page'],lspd:['↳ Leak speed','',1],flick:['↳ Leak flicker',''],vig:['Vignette','page'],noise:['Animated grain','page']};
const clone=o=>JSON.parse(JSON.stringify(o));
let S=clone(D);try{Object.assign(S,JSON.parse(localStorage[K]||'{}'))}catch(e){}
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches,lerp=(a,b,t)=>a+(b-a)*t;

// SVG filter for photos
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
svg.setAttribute('class','afx-svg');svg.setAttribute('style','position:absolute;width:0;height:0;overflow:hidden');svg.setAttribute('aria-hidden','true');
svg.innerHTML='<filter id="afx" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"></filter>';
document.body.appendChild(svg);const flt=svg.querySelector('filter');
let hasFilter=false;
function buildFilter(){
  let h='',last='SourceGraphic';
  if(S.split[0]){ // shadows towards Night, highlights warm
    const s=S.split[1],T={R:[.07,.52,1],G:[.09,.49,.95],B:[.16,.46,.86]};
    h+=`<feComponentTransfer in="${last}" result="split">`+Object.keys(T).map(c=>`<feFunc${c} type="table" tableValues="${[0,.5,1].map((v,i)=>lerp(v,T[c][i],s).toFixed(3)).join(' ')}"/>`).join('')+'</feComponentTransfer>';last='split';
  }
  if(S.halo[0]){ // warm glow from highlights
    const s=S.halo[1],row=(k)=>`${(.9*k).toFixed(3)} ${(1.77*k).toFixed(3)} ${(.33*k).toFixed(3)} 0 ${(-2.1*k).toFixed(3)}`;
    h+=`<feColorMatrix in="${last}" type="matrix" values="${row(s)} ${row(.5*s)} ${row(.22*s)} 0 0 0 1 0" result="hi"/><feGaussianBlur in="hi" stdDeviation="${(6+14*s).toFixed(1)}" result="glow"/><feBlend in="${last}" in2="glow" mode="screen" result="halo"/>`;last='halo';
  }
  if(S.grain[0]){ // static film grain
    const s=S.grain[1]*.4;
    h+=`<feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="ng"/><feBlend in="${last}" in2="ng" mode="overlay" result="gb"/><feComposite in="gb" in2="${last}" operator="arithmetic" k2="${s.toFixed(3)}" k3="${(1-s).toFixed(3)}" result="grain"/>`;last='grain';
  }
  flt.innerHTML=h;hasFilter=!!h;
}

// Photos: images and the hero video
const targets=()=>[...document.querySelectorAll('img,video')].filter(e=>!/\.svg(\?|$)/.test(e.currentSrc||e.src||'')&&e.offsetWidth>150);
function devPart(e){
  const s=S.dev[1],u=S.dev[0]&&e.dataset.afx==='u';
  return u?`brightness(${(1+.7*s).toFixed(2)}) contrast(${(1-.45*s).toFixed(2)}) saturate(${(1-.9*s).toFixed(2)}) blur(${(10*s).toFixed(1)}px)`:'brightness(1) contrast(1) saturate(1) blur(0px)';
}
function paint(e){
  e.style.transition=S.dev[0]&&!rm?'filter 2.6s cubic-bezier(.22,1,.36,1)':'';
  e.style.filter=(S.dev[0]?devPart(e):'')+(hasFilter?' url(#afx)':'')||'';
}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&x.target.dataset.afx==='u'){x.target.dataset.afx='d';paint(x.target);io.unobserve(x.target)}}),{threshold:.25});
function applyPhotos(resetDev){
  const t=targets();io.disconnect();
  t.forEach(e=>{if(resetDev)e.dataset.afx=S.dev[0]&&!rm?'u':'d';e.style.transition='';paint(e)});
  if(S.dev[0]&&!rm)requestAnimationFrame(()=>requestAnimationFrame(()=>t.forEach(e=>{if(e.dataset.afx==='u'){paint(e);io.observe(e)}})));
}

// Light leaks (page layer)
const st=document.createElement('style');
st.textContent=`.afx-leaks{position:fixed;inset:0;pointer-events:none;z-index:998;mix-blend-mode:screen;overflow:hidden}
.afx-leaks i{position:absolute;border-radius:50%;filter:blur(60px)}
.afx-leaks i:nth-child(1){width:55vmax;height:40vmax;left:-25vmax;top:-15vmax;background:radial-gradient(closest-side,rgba(255,150,80,.9),rgba(255,120,60,0));animation:afxA 23s ease-in-out infinite alternate}
.afx-leaks i:nth-child(2){width:45vmax;height:45vmax;right:-22vmax;bottom:-20vmax;background:radial-gradient(closest-side,rgba(255,190,140,.85),rgba(255,160,110,0));animation:afxB 29s ease-in-out infinite alternate}
.afx-leaks i:nth-child(3){width:30vmax;height:60vmax;right:-18vmax;top:-10vmax;background:radial-gradient(closest-side,rgba(240,110,90,.6),rgba(240,110,90,0));animation:afxC 37s ease-in-out infinite alternate}
@keyframes afxA{0%{transform:translate(0,0) scale(1);opacity:.6}50%{opacity:1}100%{transform:translate(12vw,8vh) scale(1.2);opacity:.35}}
@keyframes afxB{0%{transform:translate(0,0) scale(1.1);opacity:.8}100%{transform:translate(-10vw,-12vh) scale(.9);opacity:.3}}
@keyframes afxC{0%{transform:translate(0,0);opacity:.2}50%{opacity:.7}100%{transform:translate(-6vw,20vh);opacity:.4}}
@media (prefers-reduced-motion:reduce){.afx-leaks i{animation:none}}
.afx-panel{position:fixed;right:16px;bottom:16px;z-index:2147483647;width:250px;padding:12px 14px;background:rgba(25,34,49,.94);color:#f4f4f4;font:12px/1.3 system-ui,sans-serif;border-radius:8px}
.afx-panel .r{margin:8px 0}.afx-panel label{display:flex;gap:6px;align-items:center}.afx-panel small{opacity:.55;margin-left:auto}
.afx-panel input[type=range]{width:100%;margin:4px 0 0}.afx-panel input[type=range]:disabled{opacity:.3}
.afx-panel button{margin:6px 4px 0 0;padding:3px 8px;background:#f4f4f4;color:#192231;border-radius:3px}`;
document.head.appendChild(st);
const leaks=document.createElement('div');leaks.className='afx-leaks';leaks.setAttribute('aria-hidden','true');leaks.innerHTML='<i></i><i></i><i></i>';
const LD=[23,29,37];
function applyLeaks(){leaks.style.display=S.leaks[0]?'':'none';leaks.style.opacity=S.leaks[1];
  const m=3*Math.pow(.04,S.lspd[1]);[...leaks.children].forEach((i,n)=>i.style.animationDuration=(LD[n]*m).toFixed(2)+'s')}
// Flicker: uneven brightness pulses on the leak layer, ~24fps
let fl=0;(function flick(t){requestAnimationFrame(flick);if(rm||!S.leaks[0]||!S.flick[0]||document.hidden)return;if(t-fl<42)return;fl=t;
  const x=t/1e3,w=.5+.5*(Math.sin(x*7.3)*.5+Math.sin(x*13.1+1)*.3+Math.sin(x*23.7+2)*.2),j=Math.random()*.35,d=Math.random()<.03?.5:0;
  leaks.style.opacity=(S.leaks[1]*(1-S.flick[1]*Math.min(1,.55*w+j+d))).toFixed(3)})(0);
document.body.appendChild(leaks);

// Vignette (reuses AuteurVignette when present)
function applyVig(){const v=window.auteurVignette;if(v)v.set({e:S.vig[0],a:S.vig[1]})}

// Animated grain (reuses AuteurNoise when present; strength 0-1 maps to opacity 0-0.4)
function applyNoise(){const c=document.querySelector('canvas.auteur-noise');if(c)c.style.display=S.noise[0]?'':'none';if(window.auteurNoise)auteurNoise.set({o:S.noise[1]*.4})}

// Keep the nav (.navbar1_component, z-index 1000) above every overlay. .page-wrapper has isolation:isolate (route map),
// so overlays must live inside it to sit under the nav.
function underNav(){const w=document.querySelector('.page-wrapper')||document.body;document.querySelectorAll('canvas.auteur-noise,.auteur-vignette,.afx-leaks').forEach(e=>{if(!e.classList.contains('afx-leaks'))e.style.zIndex=999;if(e.parentElement!==w)w.appendChild(e)})}

function applyAll(resetDev){underNav();buildFilter();applyPhotos(resetDev);applyLeaks();applyVig();applyNoise();try{localStorage[K]=JSON.stringify(S)}catch(e){}}

// Panel
document.querySelectorAll('.avp,.auteur-vignette-panel,.auteur-noise-panel').forEach(e=>e.remove());
const p=document.createElement('div');p.className='afx-panel';p.setAttribute('data-lenis-prevent','');
p.innerHTML='<b>Photo filters</b>'+Object.keys(L).filter(k=>(k!=='vig'||window.auteurVignette)&&(k!=='noise'||window.auteurNoise)).map(k=>`<div class="r"${L[k][0][0]=='↳'?' style="margin-left:14px"':''}><label>${L[k][2]?'':`<input type="checkbox" data-on="${k}"${S[k][0]?' checked':''}>`}${L[k][0]}<small>${L[k][1]}</small></label><input type="range" data-s="${k}" min="0" max="1" step=".01" value="${S[k][1]}"${S[k][0]?'':' disabled'}></div>`).join('')+'<button data-a="replay">replay reveal</button><button data-a="copy">copy</button><button data-a="reset">reset</button><button data-a="close">close</button>';
document.body.appendChild(p);
p.addEventListener('input',e=>{const t=e.target,k=t.dataset.on||t.dataset.s;if(!k)return;
  if(t.dataset.on){S[k][0]=+t.checked;p.querySelector(`[data-s="${k}"]`).disabled=!t.checked}else S[k][1]=+t.value;
  applyAll(k==='dev'&&!!t.dataset.on)});
p.addEventListener('click',e=>{const a=e.target.dataset.a;
  if(a==='replay'){window.scrollBy(0,1);applyPhotos(true)}
  if(a==='copy')navigator.clipboard.writeText(JSON.stringify(S));
  if(a==='close'){sessionStorage.removeItem('auteur-fx-tune');location.reload()}
  if(a==='reset'){S=clone(D);p.querySelectorAll('[data-on]').forEach(c=>{c.checked=!!S[c.dataset.on][0];p.querySelector(`[data-s="${c.dataset.on}"]`).disabled=!c.checked});p.querySelectorAll('[data-s]').forEach(r=>r.value=S[r.dataset.s][1]);applyAll(true)}});
applyAll(true);
window.auteurFx={get:()=>clone(S),set(o){Object.assign(S,o);applyAll(false)}};
})();
