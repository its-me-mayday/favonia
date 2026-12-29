/* ---------- pagine ---------- */
/* Un solo viaggio: dall'albo 1 al 4, uno dopo l'altro. I progressi si salvano a ogni tappa. */
const SAVE='favoniaSave';
function save(){G.saved=LV*10+G.cp;try{localStorage[SAVE]=JSON.stringify({lv:LV,cp:G.cp,run:1,gears:G.gears,time:G.time,falls:G.falls,seen})}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage[SAVE]);return LEV[d.lv]&&(d.lv>1||d.cp>0)?d:null}catch(e){return null}}
function restore(d){setLevel(LEV[d.lv]?+d.lv:1);G.cp=cl(d.cp|0,0,CPS.length-1);G.run=1;G.gears=d.gears|0;G.time=+d.time||0;G.falls=d.falls|0;seen=d.seen||{};label()}
function fresh(){G.cp=0;G.boss=null;for(const k in seen)if(k[0]!=='f')delete seen[k]}
function newGame(){try{delete localStorage[SAVE]}catch(e){}fresh();G.run=0;setLevel(1);label()}
/* copertina: "Continua" solo se c'è un viaggio in corso */
let sure=0;
function label(){const on=G.run&&(LV>1||G.cp>0);$('num').textContent='Albo n. '+LV;$('sub').textContent=LEV[LV].n;$('bStart').textContent=on?'Continua':'Comincia';$('bNew').hidden=!on;$('bNew').textContent='Nuova partita';sure=0}
function enter(){if(!seen.i){seen.i=1;seq(LEV[LV].start,()=>{G.chap={t:0}})}}
/* chiamata dopo la tavola di vittoria */
function nextLevel(){if(LV>3){try{delete localStorage[SAVE]}catch(e){}show('end');return}fresh();setLevel(LV+1);begin(0);save();enter()}
$('bStart').onclick=()=>{audio();sfx('page');drawShop();show('shop')};
$('bNew').onclick=()=>{if(!sure){sure=1;$('bNew').textContent='Sicuro? Perdi i progressi';return}audio();sfx('page');newGame();drawShop();show('shop')};
$('bFly').onclick=()=>{audio();if(!G.run){G.gears=0;G.time=0;G.falls=0;G.run=1}begin(G.cp);save();enter()};
$('bRes').onclick=()=>show('play');$('bRetry').onclick=()=>{begin(G.cp);enter()};$('bShop2').onclick=$('bShop3').onclick=()=>{drawShop();show('shop')};
$('bAgain').onclick=()=>{newGame();show('cover')};
function boot(d){d=d||{};if(d.kit)for(const k in KIT)if(KIT[k].o[d.kit[k]])kit[k]=d.kit[k];const sv=d.run?d:loadSave();Promise.all(['60px "Luckiest Guy"','60px Knewave','700 20px Grandstander'].map(f=>document.fonts.load(f,'AÀÌÙ!'))).catch(()=>{}).then(()=>setTimeout(()=>{buildArt();if(sv)restore(sv);else label();if(d.run){drawShop();show('shop')}$('load').remove();requestAnimationFrame(loop)},30))}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({kit,lv:LV,run:G.run,cp:G.cp,gears:G.gears,time:G.time,falls:G.falls,seen}));
if(hot?.ready)hot.ready(boot);else boot(hot?.data);
