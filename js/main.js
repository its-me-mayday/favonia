/* ---------- pagine ---------- */
$('bStart').onclick=()=>{audio();sfx('page');drawShop();show('shop')};
$('bFly').onclick=()=>{audio();if(!G.run){G.gears=0;G.time=0;G.falls=0;G.run=1}begin(G.cp);if(!seen.i){seen.i=1;seq(LEV[LV].start)}};
$('bRes').onclick=()=>show('play');$('bRetry').onclick=()=>begin(G.cp);$('bShop2').onclick=$('bShop3').onclick=()=>{drawShop();show('shop')};
/* copertina: scelta dell'albo */
function fresh(){G.cp=0;G.run=0;G.boss=null;for(const k in seen)if(k[0]!=='f'&&k!=='g')delete seen[k]}
function pick(n){fresh();setLevel(n);$('num').textContent='Albo n. '+n;$('sub').textContent=LEV[n].n;for(const b of $('albi').children)b.setAttribute('aria-pressed',b.dataset.n==n)}
$('albi').innerHTML=[1,2,3,4].map(n=>`<button id="albo${n}" data-n="${n}" aria-pressed="${n===1}"><b>${n}</b> ${LEV[n].n}</button>`).join('');
$('albi').onclick=e=>{const b=e.target.closest('button');if(b&&artReady){audio();sfx('page');pick(+b.dataset.n)}};
$('bAgain').onclick=()=>{pick(LV);show('cover')};
$('bNext').onclick=()=>{pick(LV+1);sfx('page');drawShop();show('shop')};
function boot(d){d=d||{};if(d.kit)for(const k in KIT)if(KIT[k].o[d.kit[k]])kit[k]=d.kit[k];const lv=LEV[d.lv]?+d.lv:1;if(d.run){G.cp=d.cp|0;G.run=1;G.gears=d.gears|0;G.time=+d.time||0;G.falls=d.falls|0;seen=d.seen||{};drawShop();show('shop')}Promise.all(['60px "Luckiest Guy"','60px Knewave','700 20px Grandstander'].map(f=>document.fonts.load(f,'AÀÌÙ!'))).catch(()=>{}).then(()=>setTimeout(()=>{buildArt();if(lv>1){const k=[G.cp,G.run,seen];pick(lv);[G.cp,G.run,seen]=k}$('load').remove();requestAnimationFrame(loop)},30))}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({kit,lv:LV,run:G.run,cp:G.cp,gears:G.gears,time:G.time,falls:G.falls,seen}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
