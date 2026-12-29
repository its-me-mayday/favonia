let LV=1;
/* ---------- mondo ---------- */
const CEIL=[[4560,-80],[4640,250],[4900,200],[5200,130],[5450,250],[5700,310],[5950,170],[6250,110],[6500,230],[6800,290],[7050,180],[7300,230],[7390,-80]];
const FLO=[[4500,700],[4800,650],[5100,600],[5400,620],[5700,570],[5950,610],[6250,640],[6500,530],[6800,580],[7050,620],[7300,650],[7450,700]];
const STACKS=[[1900,80,500],[2900,125,250],[3700,90,430],[8250,90,440],[8850,110,380]];
function at(P,x){if(x<=P[0][0]||x>=P[P.length-1][0])return null;let i=1;while(P[i][0]<x)i++;const a=P[i-1],b=P[i],t=(x-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return lerp(a[1],b[1],s)+Math.sin(x*.05)*7+Math.sin(x*.021)*9}
const stackY=(s,x)=>{const d=Math.abs(x-s[0])/s[1];return d>=1?9999:s[2]+(SEA+20-s[2])*Math.pow(d,s[2]<300?5:3)+Math.sin(x*.13)*6};
const ceilY=x=>LV>1?LEV[LV].ceil(x):at(CEIL,x)??-9999;
function floorY(x){if(LV>1)return LEV[LV].floor(x);if(x<-170)return landY(x);let y=at(FLO,x)??9999;for(const s of STACKS)if(Math.abs(x-s[0])<s[1])y=Math.min(y,stackY(s,x));return y}
const inCave=x=>LV>1?LEV[LV].calm(x):x>4620&&x<7340;
let WINDS=[[-5350,330,620,150,1,-.1],[-4150,200,520,150,1,.05],[-3000,220,560,150,1,0],[-1500,260,760,150,1,0],[900,250,800,150,1,-.1],[2350,120,900,150,1,0],[3950,300,560,150,1,0],[5020,150,130,470,0,-1],[5960,190,130,440,0,-1],[6960,190,130,440,0,-1],[7600,220,650,150,1,.05],[9000,200,560,160,1,0]];
const HOLES=[5230,6250,7080];
let PLACES=[[-5600,'La Capitanata','Daunia, prima del sole'],[-2000,'Le saline','Dove l\'acqua diventa rosa'],[0,'Il trabucco','Vieste, all\'alba'],[2500,'Pizzomunno','Intanto, sotto la falesia bianca…'],[4600,'La grotta','Dove il vento non entra'],[7400,'Il largo','Dall\'altra parte, il cielo sbagliato'],[9700,'La macchina','']];
let TALK=[[-5420,'m','Cristà, qui dal trabucco, via radio! Le scie bianche sono correnti: buttati dentro e ricarichi il vento.'],[-5000,'t','Le pale dei Monti Dauni sono ferme! Se passo sul mozzo le risveglio.'],[-4400,'m','Eccoli sul grano! Usa la rete: nu bello sckaffone d\'aria e tornano a casa!'],[-3700,'t','Una donna con le ali, su una stele daunia. Tranquilla, sorella: ci penso io.'],[-3250,'m','Lì sotto c\'è il tratturo. Dal 1447 la Dogana di Foggia ci contava le pecore. Oggi ci toccano i folletti.'],[-2350,'m','Federico II qui ci veniva a caccia col falcone. Con te si sarebbe divertito!'],[-1650,'t','Scusate, fenicotteri! Passaggio veloce!'],[-650,'t','Profumo di mare. Jame, che sono a casa!'],[1000,'m','Eccone altri! E ricordati: mai sentito nominare nessuna Favonia.'],[2450,'t','Pizzomunno! Permesso, si passa sopra.'],[3150,'t','Le sirene! Quelle che stregarono Pizzomunno. Tappatevi le orecchie…'],[3950,'m','La scia porta dentro la grotta. Lì il vento non c\'è: conserva le forze.'],[4900,'t','Aria ferma… solo i soffioni mi tengono su.'],[7450,'t','Fuori! Ma il cielo che ha?'],[8300,'m','Il barometro è impazzito. Al largo c\'è qualcosa di grosso!']];
let SPAWN=[[-4250,360,'r'],[-4050,260,'r'],[-3850,420,'r'],[-2700,380,'s'],[-2500,250,'r'],[-1900,300,'r'],[-1750,430,'r'],[-1350,320,'s'],[-1000,240,'r'],[1450,300,'r'],[1650,420,'r'],[2150,250,'r'],[2300,380,'s'],[2450,600,'n'],[2650,180,'r'],[3300,600,'n'],[3250,300,'d'],[3400,200,'r'],[3500,400,'r'],[3980,240,'s'],[4080,600,'n'],[4250,420,'d'],[4350,250,'r'],[5350,400,'r'],[5800,430,'r'],[6100,330,'s'],[6400,380,'r'],[6700,430,'r'],[7150,400,'s'],[7650,300,'d'],[7900,420,'d'],[8000,200,'r'],[8050,600,'n'],[8200,320,'s'],[8600,600,'n'],[8500,180,'d'],[8650,300,'r'],[8750,220,'r'],[9100,420,'s'],[9250,240,'d'],[9350,380,'d']];
let GATES=[[-3300,'rr|rrs'],[-1250,'rs|rrr'],[1500,'rrs|rdd'],[3500,'srr|dsr'],[8900,'dds|srr|ddd']];
let HEAL=[[-2300,330],[2900,190],[4480,480],[6250,300],[7520,400],[9300,300]];
let STAL=[5320,5520,5880,6120,6420,6720,6880,7180];

/* ---------- officina ---------- */
const KIT={ali:{n:'Ali',o:{larga:['Vela larga','Plana di più e beve vento, ma vira piano'],latina:['Vela latina','Scattante e nervosa, il vento le dura meno']}},
 motor:{n:'Spinta',o:{fuoribordo:['Fuoribordo','Vola più forte, lo scatto costa caro'],argano:['Argano del trabucco','Rete più rapida e scatti economici']}},
 rete:{n:'Rete',o:{alici:['Rete da alici','Larga, ma corta'],palamito:['Palamito','Stretto, veloce e arriva lontano']}}};
let kit={ali:'larga',motor:'fuoribordo',rete:'alici'};
try{const s=JSON.parse(localStorage.garbinoKit);for(const k in KIT)if(KIT[k].o[s[k]])kit[k]=s[k]}catch(e){}
function stats(){const l=kit.ali==='larga',f=kit.motor==='fuoribordo',a=kit.rete==='alici';
 const drag=l?2.1:3.1,v=(l?360:405)*(f?1.18:1);
 return{drag,acc:v*drag,sink:l?85:190,gain:l?1.35:.95,use:l?12:15,dash:f?24:12,cool:f?.38:.26,nr:a?42:26,nv:a?820:1300,range:a?600:1000,
  bars:[['Velocità',(v-320)/170],['Agilità',l?.4:.9],['Vento',l?.95:.5],['Rete',(a?.55:.7)+(f?0:.25)]]}}
function drawShop(){$('slots').innerHTML=Object.entries(KIT).map(([k,s])=>`<h3>${s.n}</h3><div class="two">${Object.entries(s.o).map(([o,[n,d]])=>`<button id="k-${o}" data-k="${k}" data-o="${o}" aria-pressed="${kit[k]===o}"><b>${n}</b>${d}</button>`).join('')}</div>`).join('');
 $('stats').innerHTML=stats().bars.map(([n,v])=>`<span>${n}</span><i style="--v:${cl(v,.12,1)*100}%"></i>`).join('')}
$('slots').onclick=e=>{const b=e.target.closest('button');if(!b)return;kit[b.dataset.k]=b.dataset.o;try{localStorage.garbinoKit=JSON.stringify(kit)}catch(e){}drawShop();$(b.id).focus();sfx('click')};

/* ---------- audio (tutto sintetizzato) ---------- */
let AC,MG,mute=false,noiseB,windG,step=0,nextT=0;
function audio(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)()}catch(e){return}
 MG=AC.createGain();MG.gain.value=mute?0:.5;MG.connect(AC.destination);
 noiseB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd(1,-1);
 const s=AC.createBufferSource(),f=AC.createBiquadFilter();s.buffer=noiseB;s.loop=true;f.type='bandpass';f.frequency.value=500;f.Q.value=.7;windG=AC.createGain();windG.gain.value=0;s.connect(f).connect(windG).connect(MG);s.start();nextT=AC.currentTime+.1}
function tone(f,t,d,v,type='triangle',f2){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(MG);o.start(t);o.stop(t+d)}
function hiss(t,d,v,fr,type='highpass'){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;f.type=type;f.frequency.value=fr;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(MG);s.start(t,rnd(1));s.stop(t+d)}
function sfx(n){if(!AC||mute)return;const t=AC.currentTime;({click(){tone(500,t,.08,.2,'square')},net(){hiss(t,.16,.25,1800);tone(260,t,.14,.2,'triangle',620)},hit(){tone(180,t,.2,.35,'square',60);hiss(t,.12,.3,900)},gear(){tone(880,t,.08,.12);tone(1320,t+.05,.12,.12)},hurt(){tone(300,t,.35,.3,'sawtooth',70)},boom(){hiss(t,.8,.7,500,'lowpass');tone(110,t,.6,.5,'sine',32)},dash(){hiss(t,.3,.35,900,'bandpass');tone(120,t,.25,.2,'sawtooth',260)},heal(){[523,659,784].forEach((f,i)=>tone(f,t+i*.07,.18,.18))},page(){hiss(t,.22,.3,2500)},splash(){hiss(t,.4,.3,1200,'bandpass')}})[n]?.()}
// giro originale in 6/8, tamburello + corda pizzicata
const MEL=[0,null,3,7,null,5, 3,null,2,0,null,-2, 0,2,3,5,null,3, 2,null,-1,2,null,null, 8,null,7,5,null,3, 7,null,5,3,null,2, 3,5,3,2,0,-1, 0,null,null,0,null,null],BAS=[0,0,-4,-5,-4,0,-5,0];
function music(){if(!AC||mute||AC.state!=='running')return;const spd=G.st==='play'?(G.boss?.105:.125):.16;if(nextT<AC.currentTime)nextT=AC.currentTime+.05;
 while(nextT<AC.currentTime+.2){const i=step%48,cave=G.st==='play'&&P&&inCave(P.x),r=cave?146.8:220;const m=MEL[i];
  if(m!=null&&(!cave||i%3===0))tone(r*2**(m/12)*(G.st==='play'?2:1),nextT,.22,.09,'triangle');
  if(i%3===0)tone(r/2*2**(BAS[i/6|0]/12)*(i%6?1.5:1),nextT,.26,.17,'sine');
  if(G.st==='play'&&!cave)hiss(nextT,i%6?.04:.09,i%3?.035:.09,5000);
  nextT+=spd;step++}}

/* ---------- stato ---------- */
const G={st:'cover',t:0,cam:0,shake:0,cp:0,gears:0,time:0,falls:0,seq:null,boss:null,say:null,flash:0};
let P=null,S=stats(),EN=[],NETS=[],SHOT=[],FX=[],WORD=[],GEAR=[],PICK=[],ROCK=[],WAVE=[],LEAF=[],talkI=0,spI=0,seen={};
let CPS=[-5600,180,4400,9450];
/* Parole foggiane (grafia dei dizionari del dialetto di Foggia) con traduzione: compaiono ogni tanto fra i rumori */
const FG={'SCKAFFE!':'schiaffo!','SCKAFFONE!':'schiaffone!','SCASCIATE!':'scassato!','SCUPPELONE!':'scappellotto coi fiocchi!','JAME!':'andiamo!','ACCHIATÙRE!':'il tesoro!','VATTÌNNE!':'vattene!','CÌTTE!':'zitto!','VAMBE!':'fiamma!','SCURÌJE!':'che buio!','TRÙNELE!':'tuono!','LÀMBE!':'lampo!','COCCIATÒSTE!':'testarda!','STRÀCQUE!':'stanca!','MÒ!':'adesso!','TENEMÈ!':'guarda!','NNÌNDE!':'niente!','UAGLIÒ!':'ragazzi!','PACCE!':'pazzo!',"T'AGGHIJA SFRAGANÀ!":'ti faccio a pezzi!','ALANGECA TUJE!':'mannaggia a te!'};
/* cosa il giocatore ha già imparato: i suggerimenti spariscono solo dopo averlo fatto davvero */
const LEARN={cap:0,move:0,net:0,wave:0};
let fgN=0;const foggia=(std,...f)=>fgN++%3===1?f[Math.random()*f.length|0]:std;
function word(s,x,y,size=54,col=LEMON,b=false){WORD.push({s,x,y,size,col,b,t:0,l:FG[s]?1.7:1.1,r:rnd(.2,-.2),seed:rnd(99)|0})}
function puff(x,y,n,col='#fff',v=160,r=14){for(let i=0;i<n;i++){const a=rnd(TAU);FX.push({x,y,vx:Math.cos(a)*rnd(v),vy:Math.sin(a)*rnd(v),r:rnd(r,r*.4),t:0,l:rnd(.7,.3),col})}}
function shake(v){if(!calm)G.shake=Math.max(G.shake,v)}
function begin(cp){G.cp=cp;if(!cp)TURB.forEach(q=>{q.on=0;q.v=0});S=stats();const x=CPS[cp];P={x,y:300,vx:120,vy:0,hp:5,wind:100,cool:0,ch:0,dash:0,inv:1.5,aim:0,flap:0,rot:0,tr:[]};
 for(let i=0;i<13;i++)P.tr.push([x-i*11,300]);
 EN=[];NETS=[];SHOT=[];FX=[];WORD=[];WAVE=[];ROCK=STAL.map(q=>({x:q,y:ceilY(q),st:0,vy:0,t:0}));PICK=HEAL.filter(h=>h[0]>x).map(([a,b])=>({x:a,y:b}));
 GEAR=[];for(let q=CPS[0]+480;q<END-900;q+=520)for(let i=0;i<6;i++){const gx=q+i*52,c=Math.max(ceilY(gx),60),f=Math.min(floorY(gx),SEA);let gy=cl(330+Math.sin(q*.7)*150-Math.sin(i/5*Math.PI)*70,c+70,f-70);if(gx>x)GEAR.push({x:gx,y:gy})}
 spI=SPAWN.findIndex(s=>s[0]>x+300);if(spI<0)spI=99;talkI=TALK.findIndex(s=>s[0]>x-50);if(talkI<0)talkI=99;
 G.boss=null;G.say=null;G.cam=x-300;G.gate=null;G.chap=null;G.imp=null;G.card=null;G.place=null;G.done=GATES.map(g=>g[0]<x);RING=[];LEV[LV].reset?.();keys={};mouse.d=0;show('play')}
function show(s){G.st=s;for(const e of document.querySelectorAll('.ov'))e.classList.toggle('on',e.id===s);cv.classList.toggle('play',s==='play');const b=document.querySelector('.ov.on button');if(b)b.focus({preventScroll:true});if(windG&&s!=='play')windG.gain.value=0}

