/* ---------- base ---------- */
const $=i=>document.getElementById(i),cv=$('cv'),X=cv.getContext('2d');
const INK='#14122b',PAPER='#fffbea',TURQ='#12b5b0',NIGHT='#17275e',LEMON='#ffd92e',CORAL='#ff5a45',CHALK='#fff4d8',SKIN='#d9935f',WOOD='#b06a35';
const H=720;let W=1280,DPR=1,SC=1,QMAX=1.5;
let END=10500;const SEA=660,TAU=Math.PI*2;
const rnd=(a=1,b=0)=>b+Math.random()*(a-b),cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,hyp=Math.hypot;
const hash=n=>{const s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s)};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function mix(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),x=p(a),y=p(b);return`rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],t)))})`}
function resize(){const a=cl(innerWidth/innerHeight,1.33,2.3);W=Math.round(H*a);const s=Math.min(innerWidth/W,innerHeight/H);DPR=Math.min(devicePixelRatio||1,QMAX);SC=s;
  cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.width=W*s*DPR;cv.height=H*s*DPR}
addEventListener('resize',resize);resize();

