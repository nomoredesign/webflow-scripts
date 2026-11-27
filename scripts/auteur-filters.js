/* Auteur photographic filters 1.0. Remove this one script to take them all off. ?nofilters previews the page without them. */
(()=>{if(/[?&]nofilters\b/.test(location.search))return;
const w=document.querySelector('.page-wrapper')||document.body,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
w.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="auteur-grade" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="table" tableValues="0.02 0.506 1"/><feFuncG type="table" tableValues="0.025 0.497 0.986"/><feFuncB type="table" tableValues="0.045 0.489 0.961"/></feComponentTransfer></filter></svg><div class="auteur-leaks" aria-hidden="true"><i></i><i></i><i></i></div><div class="auteur-vig" aria-hidden="true"></div>');
const st=document.createElement('style');st.textContent=`.page-wrapper img:not([src$=".svg"]),.page-wrapper video{filter:url(#auteur-grade)}
.auteur-leaks,.auteur-vig{position:fixed;pointer-events:none}.auteur-leaks{inset:0;z-index:998;overflow:hidden;mix-blend-mode:screen;opacity:.26}
.auteur-leaks i{position:absolute;border-radius:50%;filter:blur(60px)}
.auteur-leaks i:nth-child(1){width:55vmax;height:40vmax;left:-25vmax;top:-15vmax;background:radial-gradient(closest-side,#ff9650e6,#ff783c00);animation:alA 8.8s ease-in-out infinite alternate}
.auteur-leaks i:nth-child(2){width:45vmax;height:45vmax;right:-22vmax;bottom:-20vmax;background:radial-gradient(closest-side,#ffbe8cd9,#ffa06e00);animation:alB 11.1s ease-in-out infinite alternate}
.auteur-leaks i:nth-child(3){width:30vmax;height:60vmax;right:-18vmax;top:-10vmax;background:radial-gradient(closest-side,#f06e5a99,#f06e5a00);animation:alC 14.1s ease-in-out infinite alternate}
@keyframes alA{0%{transform:none;opacity:.6}50%{opacity:1}to{transform:translate(12vw,8vh) scale(1.2);opacity:.35}}
@keyframes alB{0%{transform:scale(1.1);opacity:.8}to{transform:translate(-10vw,-12vh) scale(.9);opacity:.3}}
@keyframes alC{0%{transform:none;opacity:.2}50%{opacity:.7}to{transform:translate(-6vw,20vh);opacity:.4}}
.auteur-vig{inset:-20%;z-index:999;opacity:.07;background:radial-gradient(ellipse closest-side,#19223100 45%,#192231 90%)}
@media (prefers-reduced-motion:reduce){.auteur-leaks i{animation:none}}`;document.head.appendChild(st);
if(rm)return;const v=w.querySelector('.auteur-vig');
(function f(t){requestAnimationFrame(f);if(document.hidden)return;const s=t/9e3*2*Math.PI;v.style.opacity=.07*(1-.25*(.5+.5*Math.sin(s)));v.style.transform=`translate(${30*Math.sin(s*.7)}px,${30*Math.cos(s*.53)}px)`})(0)})();
