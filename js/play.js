/* ---------- comandi ---------- */
let keys={};const mouse={x:900,y:300,d:0,use:false},touch={id:null,x0:0,y0:0,x:0,y:0,r:null,rt:0};
const MAP={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',Space:'c',KeyJ:'n',ShiftLeft:'b',ShiftRight:'b',KeyK:'b'};
addEventListener('keydown',e=>{if(e.code==='KeyM'){mute=!mute;if(MG)MG.gain.value=mute?0:.5;return}
 if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){if(G.st==='play'&&!G.seq)show('pause');else if(G.st==='pause')show('play');return}
 const k=MAP[e.code];if(!k||G.st!=='play')return;e.preventDefault();if(G.seq){if(k==='c'&&!e.repeat)skip();return}if(!e.repeat){keys[k]=1;if(k==='b')dash();if(k==='n')mouse.use=false}});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k){keys[k]=0;if(k==='c')release()}});
addEventListener('blur',()=>{keys={};mouse.d=0;if(P)P.ch=0;if(G.st==='play'&&!G.seq)show('pause')});
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
cv.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(e.pointerType==='touch'){if(e.pointerId===touch.id){touch.x=x-touch.x0;touch.y=y-touch.y0}}else{mouse.x=x;mouse.y=y;mouse.use=true}});
cv.addEventListener('pointerdown',e=>{audio();if(G.seq){skip();return}if(G.st!=='play')return;const[x,y]=pos(e);if(e.pointerType==='touch'){if(x<W*.45){touch.id=e.pointerId;touch.x0=x;touch.y0=y;touch.x=touch.y=0}else{touch.r=e.pointerId;touch.rt=G.t;mouse.use=false}}else if(e.button===2)keys.c=1;else{mouse.d=1;mouse.use=true}});
addEventListener('pointerup',e=>{if(e.pointerId===touch.id){touch.id=null;touch.x=touch.y=0}else if(e.pointerId===touch.r){touch.r=null;if(G.t-touch.rt>.35)release();else if(P&&G.st==='play')net()}else if(e.button===2){keys.c=0;release()}else mouse.d=0});
cv.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- azioni ---------- */
function targets(){const b=G.boss,t=EN.filter(e=>!e.net);if(b&&!b.dead)VALV.forEach((v,i)=>b.valve[i]>0&&t.push({x:b.x+v[0],y:b.y+v[1]}));return t.concat(LEV[LV].aim?.()||[])}
function net(){if(P.cool>0||G.seq)return;P.cool=S.cool;let a=0;if(mouse.use){a=Math.atan2(mouse.y-P.y,mouse.x+G.cam-P.x);/* aiuto alla mira */let best=.24;for(const t of targets()){const q=Math.atan2(t.y-P.y,t.x-P.x),d=Math.abs(Math.atan2(Math.sin(q-a),Math.cos(q-a)));if(d<best&&hyp(t.x-P.x,t.y-P.y)<S.range*1.1){best=d;a=q}}}else{let bd=S.range*1.1;for(const t of targets()){const d=hyp(t.x-P.x,t.y-P.y);if(t.x>P.x-60&&d<bd){bd=d;a=Math.atan2(t.y-P.y,t.x-P.x)}}}
 P.aim=a;P.throw=.25;NETS.push({x:P.x+Math.cos(a)*36,y:P.y+Math.sin(a)*36,vx:Math.cos(a)*S.nv+P.vx*.3,vy:Math.sin(a)*S.nv,a,d:0});sfx('net')}
function dash(){if(!P||G.seq||P.dash>0||P.wind<S.dash)return;P.wind-=S.dash;const ix=(keys.r?1:0)-(keys.l?1:0),iy=(keys.d?1:0)-(keys.u?1:0),n=hyp(ix,iy)||1;P.vx=(ix||iy?ix/n:1)*980;P.vy=iy/n*980;P.dash=.28;P.inv=Math.max(P.inv,.35);puff(P.x-30,P.y,8);word(foggia('VROOOM!','JAME!'),P.x-60,P.y-50,46,'#fff');sfx('dash')}
function release(){if(!P||G.st!=='play')return;const ok=P.ch>=1;P.ch=0;if(!ok||G.seq)return;if(P.wind<30)return;P.wind-=30;WAVE.push({x:P.x,y:P.y,r:20,hit:new Set});SHOT=[];shake(22);G.flash=.12;LEARN.wave++;word(G.boss?foggia('FAVUGNATA!',"T'AGGHIJA SFRAGANÀ!"):'FAVUGNATA!',P.x+60,P.y-90,96,CORAL,true);sfx('boom');if(!seen.g){seen.g=1;seq('garb',null,2.6)}}
function hurt(n=1,vx=-260,vy=-160){if(P.inv>0||G.seq||G.boss?.dead)return;if(P.birds>0){P.birds--;P.inv=1;puff(P.x,P.y,10);word('FLAP!',P.x,P.y-50,48,'#fff',true);sfx('splash');return}P.zip=null;P.hp-=n;P.inv=1.5;P.vx+=vx;P.vy+=vy;P.ch=0;shake(14);word(foggia('OUCH!','ALANGECA TUJE!'),P.x,P.y-50,52,'#fff',true);sfx('hurt');
 if(P.hp<=0){G.falls++;$('deadT').textContent=G.boss?LEV[LV].dead:LEV[LV].dead0;show('dead')}}
let capN=0;
function kill(e,how){if(how!=='WHAAM!')LEARN.net++;e.net=1;e.vy=-120;e.rot=0;word(how||foggia(['ZAC!','PRESO!','FRUSC!','SDENG!'][rnd(4)|0],'SCKAFFE!','SCASCIATE!','SCUPPELONE!','VATTÌNNE!','CÌTTE!','PACCE!'),e.x,e.y-30,54,LEMON,true);puff(e.x,e.y,8);sfx('hit');if(e.k==='r'&&(capN++%3===0))PICK.push({x:e.x,y:cl(e.y,90,540),cap:1});for(let i=0;i<2;i++)GEAR.push({x:e.x+i*24,y:cl(e.y+i*18-10,80,600),pull:1})}

/* ---------- aggiornamento ---------- */
let VALV=[[-20,-150],[45,-45],[-15,105]];
function update(dt){G.t+=dt;if(G.st!=='play')return;
 if(G.seq){seqUp(dt);return}
 if(G.imp&&(G.imp.t-=dt)<=0)G.imp=null;if(G.imp)return;
 if(G.card&&(G.card.t+=dt)>3.1)G.card=null;if(G.place&&(G.place.t+=dt)>3)G.place=null;
 for(const q of PLACES)if(!seen['p'+q[0]]&&P.x>q[0]+60&&(LV>1||q[0]<9700)){seen['p'+q[0]]=1;G.place={a:q[2],b:q[1],t:0}}
 G.time+=dt;if(keys.u||keys.d||keys.r||keys.l||touch.id!=null)LEARN.move+=dt;const p=P,cave=inCave(p.x);
 let ix=(keys.r?1:0)-(keys.l?1:0),iy=(keys.d?1:0)-(keys.u?1:0);if(touch.id!=null){ix=cl(touch.x/60,-1,1);iy=cl(touch.y/60,-1,1)}else{const n=hyp(ix,iy);if(n>1){ix/=n;iy/=n}}
 // volo
 let up=iy<0?(p.wind>0?1:.42):1,ax=ix*S.acc,ay=iy*S.acc*up+(cave?S.sink*2.1:S.sink)*S.drag/2;p.gust=0;
 for(const w of WINDS)if(p.x>w[0]&&p.x<w[0]+w[2]&&p.y>w[1]-10&&p.y<w[1]+w[3]+10){ax+=w[4]*620;ay+=w[5]*(w[4]?620:1150);p.gust=1}
 if(G.boss&&!G.boss.dead&&G.boss.wind&&Math.abs(p.y-G.boss.wy)<75){p.gust=1;ay-=60}
 p.wind=cl(p.wind+(p.gust?42*S.gain:cave?0:(iy<0?0:6*S.gain))*dt-(iy<0?S.use*dt:0),0,100);if(p.wind<=0&&!p.tired){p.tired=1;word('STRÀCQUE!',p.x,p.y-60,46,'#fff')}if(p.wind>40)p.tired=0;
 const cg=keys.c||(touch.r!=null&&G.t-touch.rt>.35);if(cg&&p.wind>=30){const b=p.ch;p.ch=Math.min(1,p.ch+dt/.7);if(b<1&&p.ch>=1){word('MÒ!',p.x,p.y-60,54,TURQ);sfx('heal')}}
 if(p.dash>0)p.dash-=dt;else{p.vx+=ax*dt;p.vy+=ay*dt;const d=Math.exp(-S.drag*dt);p.vx*=d;p.vy*=d}
 const ox=p.x;let nx=p.x+p.vx*dt,ny=p.y+p.vy*dt;
 const R=18;let F=floorY(nx+Math.sign(p.vx)*14),C=ceilY(nx+Math.sign(p.vx)*14);
 if((p.y>F+8||p.y<C-8)&&!(p.y>floorY(ox)+8)){const hard=Math.abs(p.vx)>330;nx=ox;p.vx*=-.45;if(hard){word(foggia('BONK!','COCCIATÒSTE!'),ox+30,p.y-40,58,'#fff',true);hurt(1,0,0)}}
 F=floorY(nx);C=ceilY(nx);
 if(ny+R>F){if(p.vy>420){word('TUMP!',nx,F-50,46);hurt(1,0,0)}ny=F-R;p.vy=Math.min(p.vy,0)*.5-70}
 if(ny-R<C){if(p.vy<-420)hurt(1,0,0);ny=C+R;p.vy=70}
 if(ny>SEA-12){ny=SEA-12;p.vy=-260;puff(nx,SEA,10,'#bff3ef',200,12);if(Math.random()<.5)word('SPLASH!',nx,SEA-40,44,'#fff');sfx('splash');p.wind=Math.max(0,p.wind-6)}
 if(ny<34){ny=34;p.vy=Math.max(p.vy,0)}
 p.x=Math.min(LEV[LV].maxX?.()??1e9,cl(nx,G.cam+30,G.boss?(LV>1?G.cam+W-60:G.boss.x-190):G.gate?G.cam+W-50:END));p.y=ny;p.inv-=dt;p.cool-=dt;p.throw=(p.throw||0)-dt;
 if(p.x<=G.cam+31&&p.vx<0)p.vx=0;
 p.flap=lerp(p.flap,iy<0?Math.sin(G.t*16)*.5:Math.sin(G.t*3)*.1-.1+p.vy*.0006,.3);p.rot=lerp(p.rot,cl(p.vy/900,-.5,.5),.15);
 p.tr[0]=[p.x+4,p.y-8];for(let i=1;i<p.tr.length;i++){const a=p.tr[i-1],b=p.tr[i];b[0]-=(120+(p.gust?80:0))*dt;b[1]+=Math.sin(G.t*9-i*.7)*46*dt+30*dt;const d=hyp(b[0]-a[0],b[1]-a[1])||1,l=11;if(d>l){b[0]=a[0]+(b[0]-a[0])/d*l;b[1]=a[1]+(b[1]-a[1])/d*l}}
 if(mouse.use&&p.throw<=0)p.aim=Math.atan2(mouse.y-p.y,mouse.x+G.cam-p.x);
 if(mouse.d||keys.n)net();
 if(windG&&AC)windG.gain.setTargetAtTime(.03+hyp(p.vx,p.vy)*.00016+(p.gust?.12:0),AC.currentTime,.1);
 // camera e tappe
 gates();const tc=G.boss?(LV>1?END:G.boss.x)+230-W:G.gate?G.gate.x-W*.3:cl(p.x-W*(LEV[LV].minCam?.()&&p.vx<0?.6:.3)+p.vx*.15,G.cam-(LEV[LV].minCam?.()?2e3:400)*dt,END);G.cam=lerp(G.cam,Math.max(tc,LV===1?LAND0:-100),1-Math.exp(-5*dt));
 while(talkI<TALK.length&&p.x>TALK[talkI][0]+1700)talkI++;
 if(talkI<TALK.length&&p.x>TALK[talkI][0]&&!G.boss&&!(G.say&&G.say.t<1.6+G.say.s.length*.03)){const[,w,s]=TALK[talkI++];G.say={w,s,t:0,d:2+s.length*.05}}
 if(G.say&&(G.say.t+=dt)>G.say.d)G.say=null;
 rings(dt);if(LV>1){LEV[LV].step(dt);for(let i=1;i<CPS.length-1;i++)if(G.cp<i&&p.x>CPS[i])G.cp=i}else{turbUp(dt);for(let i=1;i<3;i++)if(G.cp<i&&p.x>CPS[i])G.cp=i;if(!seen.sp&&p.x>-4520&&p.x<-3e3){seen.sp=1;seq('spir')}if(!seen.v&&p.x>150&&p.x<3000){seen.v=1;G.cp=1;seq('intro')}if(!seen.c&&p.x>4640&&p.x<7300){seen.c=1;G.cp=2;seq('cave')}}
 if(!G.boss&&p.x>(LV>1?END-780:9720)){G.cp=CPS.length-1;RING=[];if(LV>1)S.range*=1.55;G.boss={x:END,y:400,t:0,valve:LV===3?[4,4,4]:[5,5,5],core:3,wind:0,wy:200,atk:0,at:1.2,suck:0,hit:0};G.say=null;EN=[];SHOT=[];if(!seen.b){seen.b=1;seq(LEV[LV].boss)}}
 while(spI<SPAWN.length&&SPAWN[spI][0]<G.cam+W+80){const[x,y,k]=SPAWN[spI++];if(!G.boss)EN.push(mk(k,Math.max(x,G.cam+W+60),y))}
 for(const e of EN)if(!seen['f'+e.k]&&e.x<G.cam+W-40&&!G.card){seen['f'+e.k]=1;G.card={k:e.k,t:0}}
 // nemici
 for(const e of EN){e.t+=dt;e.hit-=dt;if(e.net&&e.k!=='o'){e.nt=(e.nt||0)+dt;e.vy-=520*dt;e.y+=e.vy*dt;e.x+=70*dt;e.rot=Math.sin(e.nt*9)*.35;if(e.nt>.8){e.dead=1;puff(e.x,e.y,9,'#fff')}continue}if(e.net){e.vy+=900*dt;e.y+=e.vy*dt;e.rot+=dt*5;if(e.y>Math.min(SEA,floorY(e.x))){e.dead=1;puff(e.x,e.y,8,'#bff3ef')}continue}
  const dx=p.x-e.x,dy=p.y-e.y;
  if(e.k==='r'){e.x-=70*dt;e.y=e.y0+Math.sin(e.t*2)*46}
  if(e.k==='s'){e.x-=30*dt;e.y=e.y0+Math.sin(e.t*1.3)*24;e.cd-=dt;if(e.cd<.35&&!e.pf){e.pf=1}if(e.cd<0&&dx<100&&dx>-1000){e.cd=2.2;e.pf=0;const a=Math.atan2(dy,dx);SHOT.push({x:e.x-24,y:e.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,r:15,t:0});word('SBUFF!',e.x-30,e.y-44,34,'#fff')}}
  if(e.k==='d'){if(e.m===0){e.x+=((G.cam+W-110)-e.x)*2*dt;e.y=lerp(e.y,p.y,1.6*dt);if(e.t>1.5){e.m=1;e.t=0}}else if(e.m===1){if(e.t>.45){e.m=2;word('FIIIII!',e.x-60,e.y-34,40,CORAL);sfx('dash')}}else e.x-=850*dt}
  if(NEWE[e.k])NEWE[e.k](e,dx,dy,dt);
  if(hyp(dx,dy)<e.r+20){hurt(1,Math.sign(dx)*300,-120);if(p.dash>0){kill(e,'STOCK!')}}
  if(e.x<G.cam-160)e.dead=1}
 EN=EN.filter(e=>!e.dead);
 for(const s of SHOT){s.t+=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(hyp(p.x-s.x,p.y-s.y)<s.r+15){hurt();s.dead=1;puff(s.x,s.y,5)}if(s.t>5||s.y>floorY(s.x)||s.y<ceilY(s.x)||s.y>SEA)s.dead=1}SHOT=SHOT.filter(s=>!s.dead);
 // reti
 for(const n of NETS){const vx=n.vx*dt,vy=n.vy*dt;n.x+=vx;n.y+=vy;n.d+=hyp(vx,vy);const r=S.nr*cl(n.d/150,.4,1);
  if(n.d>S.range||n.y>Math.min(SEA,floorY(n.x))||n.y<ceilY(n.x))n.dead=1;
  for(const e of EN)if(!e.net&&!n.dead&&hyp(e.x-n.x,e.y-n.y)<e.r+r){n.dead=1;if(e.sh){word(foggia('BOING!','NNÌNDE!'),e.x-40,e.y-60,46,'#fff');sfx('click');continue}e.hp--;e.hit=.12;if(e.hp<=0)kill(e);else{word('TOC!',e.x,e.y-34,38,'#fff');sfx('hit')}}
  for(const s of SHOT)if(!n.dead&&hyp(s.x-n.x,s.y-n.y)<s.r+r){s.dead=1;n.dead=1;puff(s.x,s.y,5)}
  LEV[LV].net?.(n,r);const b=G.boss;if(b&&!b.dead&&!n.dead){VALV.forEach((v,i)=>{if(n.dead||b.valve[i]<=0||hyp(b.x+v[0]-n.x,b.y+v[1]-n.y)>36+r)return;n.dead=1;b.valve[i]--;b.hit=.1;if(b.valve[i]<=0){word('SCKAFFONE!',b.x+v[0]-90,b.y+v[1]-40,82,LEMON,true);G.imp={x:b.x+v[0],y:b.y+v[1],t:.13,w:'CRAACK!',col:'#ff6a3d',s:i+2};puff(b.x+v[0],b.y+v[1],18);shake(16);sfx('boom');if(LV>1)PICK.push({x:G.cam+W*.36,y:rnd(430,230)});if(b.valve.every(q=>q<=0))G.say={w:'m',s:LEV[LV].coreTip,t:0,d:6}}else{word('CLANG!',b.x+v[0]+rnd(20,-20),b.y+v[1]-44,40,'#fff');sfx('hit')}});if(LV===1&&n.x>b.x+130&&!n.dead){n.dead=1;puff(n.x,n.y,3)}}}
 NETS=NETS.filter(n=>!n.dead);
 // garbinata
 for(const w of WAVE){w.r+=1100*dt;for(const e of EN)if(!e.net&&hyp(e.x-w.x,e.y-w.y)<w.r+e.r&&w.r<620)kill(e,'WHAAM!');const b=G.boss;if(b&&!b.dead&&!w.hit.has(b)&&b.x-150-w.x<w.r&&w.r<760){w.hit.add(b);if(b.valve.every(q=>q<=0)){b.core--;b.hit=.3;shake(26);word(foggia('SBADABAM!','TRÙNELE!'),b.x-120,b.y-120,100,LEMON,true);G.imp={x:b.x-150,y:b.y,t:.15,w:'SBADABAM!',col:'#28d5cf',s:b.core+7};puff(b.x-100,b.y,24);if(b.core<=0)win()}else word('BOING…',b.x-140,b.y-150,50,'#fff')}}
 WAVE=WAVE.filter(w=>w.r<900);
 if(G.boss)bossUp(G.boss,dt);
 // raccolte
 for(const g of GEAR){const d=hyp(p.x-g.x,p.y-g.y);if(d<120||g.pull){g.x+=(p.x-g.x)/d*520*dt;g.y+=(p.y-g.y)/d*520*dt}if(d<30){g.dead=1;G.gears++;sfx('gear')}}GEAR=GEAR.filter(g=>!g.dead&&g.x>G.cam-200);
 for(const g of PICK)if(hyp(p.x-g.x,p.y-g.y)<(g.cap?62:44)){g.dead=1;if(g.cap){LEARN.cap=1;word('ACCHIATÙRE!',g.x,g.y-50,66,LEMON,true);sfx('heal');p.wind=100;for(let i=0;i<12;i++)GEAR.push({x:g.x+Math.cos(i*.52)*90,y:cl(g.y+Math.sin(i*.52)*90,50,600),pull:1});continue}p.hp=Math.min(5,p.hp+1);word('GNAM!',g.x,g.y-30,50,LEMON,true);sfx('heal')}PICK=PICK.filter(g=>!g.dead);
 for(const r of ROCK){if(r.st===0&&r.x-p.x<150&&p.x<r.x+40){r.st=1;r.t=0;word('CRACK!',r.x,r.y+80,44,'#fff')}if(r.st===1&&(r.t+=dt)>.4)r.st=2;if(r.st===2){r.vy+=1300*dt;r.y+=r.vy*dt;if(Math.abs(p.x-r.x)<30&&p.y>r.y&&p.y<r.y+88)hurt(1,-120,120);if(r.y+50>floorY(r.x)){r.st=3;puff(r.x,r.y+50,14,'#9fb7cf');shake(8);sfx('hit')}}}
 for(const f of FX){f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.96;f.vy*=.96}FX=FX.filter(f=>f.t<f.l);
 for(const w of WORD){w.t+=dt;w.x-=(30+(cave?0:50))*dt;w.y-=22*dt}WORD=WORD.filter(w=>w.t<w.l);
 if((LV===1?p.x>7500:LV===4&&p.x<3000)&&!G.boss&&Math.random()<dt*.35){G.flash=.1;if(Math.random()<.4)word(Math.random()<.5?'TRÙNELE!':'LÀMBE!',G.cam+W*.7,150,54,'#fff');hiss&&AC&&!mute&&hiss(AC.currentTime+.2,1.2,.35,220,'lowpass')}
 G.shake*=Math.exp(-7*dt);G.flash-=dt}
function gates(){const g=G.gate;if(!g){const i=GATES.findIndex((q,i)=>!G.done[i]&&P.x>q[0]);if(i>=0){G.gate={i,x:GATES[i][0],w:GATES[i][1].split('|'),n:0};word('ALL\'ARREMBAGGIO!',P.x+260,250,76,CORAL,true);sfx('page')}return}
 if(EN.some(e=>!e.net))return;if(g.n<g.w.length)[...g.w[g.n++]].forEach((k,i)=>EN.push(mk(k,G.cam+W+70+i*110,[190,340,480][(i+g.n)%3])));else{G.done[g.i]=true;G.gate=null;word('JAME!',P.x+160,220,96,LEMON,true);P.wind=Math.min(100,P.wind+30);sfx('heal')}}
function mk(k,x,y){return{k,x,y,y0:y,t:rnd(2)*(k!=='d'),hp:'sfcon'.includes(k)?2:1,r:k==='d'?22:30,cd:1.4,m:0,hit:0,rot:0}}
function bossUp(b,dt){b.t+=dt;b.hit-=dt;if(LV>1){if(b.dead)b.y+=70*dt;else LEV[LV].bossUp(b,dt);return}b.y=400+Math.sin(b.t*.9)*22;if(b.dead)return;b.at-=dt;const p=P,rage=b.valve.filter(v=>v<=0).length;
 // folata di ricarica che cambia quota
 b.wind=1;b.wy=300+Math.sin(b.t*.35)*190;b.suck=0;
 if(b.atk===0&&b.at<0){b.atk=1+(b.n=(b.n||0)+1)%3;b.at=[0,3,1.8,1.2][b.atk];b.k=0;if(b.atk===1)word('FWOOOSH!',b.x-250,b.y-120,70,TURQ)}
 if(b.atk===1){b.suck=1;const dx=b.x-190-p.x,dy=b.y-p.y,d=hyp(dx,dy)||1;p.vx+=dx/d*(560+rage*50)*dt;p.vy+=dy/d*420*dt;if(p.x>b.x-215&&Math.abs(p.y-b.y)<110){hurt(1,-900,0);p.vx=-820}}
 if(b.atk===2&&b.at<1.2-b.k*.45&&b.k<2+(rage>1)){b.k++;const n=3+rage,a0=Math.atan2(p.y-b.y,p.x-(b.x-170));for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*.24;SHOT.push({x:b.x-170,y:b.y,vx:Math.cos(a)*330,vy:Math.sin(a)*330,r:17,t:0})}word('SBUFF!',b.x-190,b.y-90,54,'#fff',true);sfx('hit')}
 if(b.atk===3&&!b.k){b.k=1;if(EN.length<3)EN.push(mk(rage>1?'d':'r',G.cam+W+40,180),mk('r',G.cam+W+90,540))}
 if(b.atk&&b.at<0){b.atk=0;b.at=1.5-rage*.25}}
function win(){const b=G.boss;b.dead=1;EN.forEach(e=>kill(e));SHOT=[];G.say=null;P.inv=99;for(let i=0;i<5;i++)puff(b.x+rnd(120,-160),b.y+rnd(150,-150),12,i%2?LEMON:'#fff',320,26);
 let best=null;try{best=+localStorage['garbinoBest'+(LV>1?LV:'')]||null;if(!best||G.time<best)localStorage['garbinoBest'+(LV>1?LV:'')]=G.time}catch(e){}
 const f=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}`;
 $('endT').textContent=`${LEV[LV].end} Tempo ${f(G.time)}, ${G.gears} ingranaggi, ${G.falls===1?'1 caduta':G.falls+' cadute'}.${best?` Record precedente ${f(best)}.`:''}`;
 G.imp={x:b.x-60,y:b.y,t:.22,w:'KRAKK!',col:'#ffe94a',s:5};RING=[];$('endN').textContent=LEV[LV].next;$('bNext').hidden=LV>3;$('endH').textContent=LV>3?'Fine':'Continua…';seq(LEV[LV].win,()=>show('end'))}

