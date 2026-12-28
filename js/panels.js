/* Tavole a fumetti. Ogni tavola è una pagina vera: vignette di forma diversa,
   balloon, didascalie e figure che escono dai bordi. Coordinate in pagina 1280×720. */
const wide=(c,w,h,x,t,f)=>{ // il mondo di gioco dentro una vignetta
 const k=Math.max(w/W,h/H),e=envAt(x,EK1);c.save();c.scale(k,k);c.translate((w/k-W)/2,(h/k-H)/2);backdrop(c,e,x,t);if(x>-400)wave(c,e,x,t,594,5+e.s*20,.5,0);f&&f(e);if(x>-400)wave(c,e,x,t,650,7+e.s*18,.9,2,1);else landNear(c,x,t);c.restore()};
const fly=(c,x,y,s,r,t,o={})=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);scarf(c,swirl(14,11,t,1.3),6.5);hero(c,{wing:kit.ali,motor:kit.motor,t,flap:Math.sin(t*2.2)*.12,aim:.1,...o});c.restore()};
const bust=(c,f,x,y,s,...a)=>{c.save();c.translate(x,y);c.scale(s,s);f(c,...a);c.restore()};
const flat=(c,w,h,a,b,seed=1,n=30,col='rgba(255,255,255,.55)')=>{c.fillStyle=lin(c,0,0,0,h,a,b);c.fillRect(0,0,w,h);speed(c,w/2,h*.48,Math.min(w,h)*.5,w+h,n,col,seed);c.fillStyle=TN.white;c.fillRect(0,0,w,h*.4)};
/* poly in pagina; d(c,w,h,t) disegna nel riquadro; over(c,t) disegna sopra i bordi */
const PAGE={
 prol:[
  {p:[[18,18],[1262,18],[1262,352],[18,404]],d(c,w,h,t){wide(c,w,h,-5120,t,()=>{c.save();c.translate(5120,0);for(const q of TURB)turbine(c,q,t);c.restore()})},
   over(c){caption(c,'Capitanata, terra dei Dauni. Prima del sole.',38,38,300);caption(c,'Il Tavoliere è una tavola d\'oro. E stamattina nessuno la spettina.',1244,300,330,{right:1})}},
  {p:[[18,424],[420,407],[388,702],[18,702]],d(c,w,h,t){c.fillStyle=lin(c,0,0,w,h,'#ff9d3c','#8a2a5a');c.fillRect(0,0,w,h);speed(c,w*.5,h*.5,130,700,26,'rgba(255,235,150,.45)',4);stele(c,w*.66,h*1.0,1.62);c.save();c.globalCompositeOperation='multiply';c.fillStyle=lin(c,0,0,w,0,'#8a5aa8','#fff');c.fillRect(0,0,w,h);c.restore()},
   over(c){caption(c,'I Dauni incidevano storie nella pietra. Questa ha le ali.',34,446,140,{size:15})}},
  {p:[[438,406],[812,391],[790,702],[406,702]],d(c,w,h,t){flat(c,w,h,'#ff8f9a','#7a2a8a',3,26,'rgba(255,225,160,.5)');bust(c,teaBig,w*.56,h*.72,1.02,'shock',t)},
   over(c){balloon(c,'Le pale sono ferme. Tutte.',512,452,130,590,560,{size:18})}},
  {p:[[830,390],[1262,372],[1262,702],[808,702]],d(c,w,h,t){flat(c,w,h,'#ffd45a','#e0502f',7,44);for(let i=0;i<5;i++)put(c,AR.wheat[i%3],i*92-20,h-92)},
   over(c,t){fly(c,1030,590+Math.sin(t*2)*5,1.75,-.22,t);balloon(c,'Jame! Da Lucera a Vieste tutta d\'un fiato!',1130,440,190,1085,535,{size:18,shout:1})}}],
 intro:[
  {p:[[18,18],[812,18],[770,400],[18,424]],d(c,w,h,t){wide(c,w,h,120,t,()=>{put(c,AR.stack[1],W*.62,190);trabucco(c,W*.27,660,.95)})},
   over(c){caption(c,'Vieste, sei del mattino. Anche qui le vele pendono.',38,38,330);caption(c,'Qualcuno ha rubato il vento.',480,392,300,{up:1})}},
  {p:[[830,18],[1262,18],[1262,300],[800,300]],d(c,w,h,t){flat(c,w,h,'#ffc531','#ff6a3d',4,24);bust(c,mimiBig,w*.7,h*.62,.98,'serio',t)},
   over(c){balloon(c,"Cristà! Neanche una bava d'aria. E al largo c'è un coso che russa!",944,96,190,1040,190,{size:18})}},
  {p:[[798,316],[1262,316],[1262,452],[783,452]],d(c,w,h,t){flat(c,w,h,'#e3204f','#7a1f6a',2,20,'rgba(255,190,120,.5)');bust(c,teaBig,w*.5,h*.52,1.42,'fierce',t)}},
  {p:[[18,442],[766,418],[728,702],[18,702]],d(c,w,h,t){c.fillStyle=lin(c,0,0,w,h,'#6e2d53','#ff8a3c');c.fillRect(0,0,w,h);c.save();c.globalCompositeOperation='screen';c.fillStyle=rad(c,w*.75,30,w*.7,'rgba(255,230,140,.9)','rgba(0,0,0,0)');c.fillRect(0,0,w,h);c.restore();for(let i=0;i<7;i++)gear(c,40+i*110,h-10-hash(i)*40,36+hash(i+3)*26,t*.4*(i%2?1:-1),['#c9c2ee','#ffc531','#ff7a5a'][i%3]);c.save();c.translate(w*.52,h*.62);c.rotate(-.1+Math.sin(t*2)*.02);c.scale(2.5,2.5);wing(c,kit.ali,0,t);c.restore();c.save();c.translate(w*.52,h*.62);c.rotate(1.25);c.scale(2.1,2.1);c.scale(1,-1);wing(c,kit.ali,1,t);c.restore()},
   over(c){letter(c,'CLACK!',560,516,86,TURQ,false,-.12);caption(c,'Legno, tela, corda. E una testa dura.',36,684,300,{up:1})}},
  {p:[[781,468],[1262,468],[1262,702],[746,702]],d(c,w,h,t){flat(c,w,h,'#35b6ee','#2a3fb0',7,40)},
   over(c,t){fly(c,1045,622+Math.sin(t*2)*5,1.5,-.2,t);balloon(c,'Torno per pranzo!',1185,512,110,1105,585,{size:16,shout:1})}}],
 cave:[
  {p:[[18,18],[690,18],[600,702],[18,702]],d(c,w,h,t){c.save();const k=h/H;c.scale(k,k);c.translate(-5020+Math.sin(t*.4)*10,0);caveBack(c,5020,t);put(c,AR.cave,4470,-60);c.restore()},
   over(c,t){fly(c,270,420+Math.sin(t*2)*6,1.1,.05,t);caption(c,'Le grotte marine. Il mare respira piano, l\'aria per niente.',38,40,360);letter(c,'PLIC',470,560,44,'#fff',false,.1);letter(c,'PLIC',528,610,34,'#fff',false,-.1)}},
  {p:[[708,18],[1262,18],[1262,330],[667,330]],d(c,w,h,t){flat(c,w,h,'#1e4fa0','#1fc4c8',3,20,'rgba(170,255,240,.45)');bust(c,teaBig,w*.6,h*.66,1.12,'shock',t);c.save();c.globalCompositeOperation='multiply';c.fillStyle=lin(c,0,0,w,0,'#5a50b8','#cfeef0');c.fillRect(0,0,w,h);c.restore()},
   over(c){balloon(c,'Buio. Stretto. Zero vento.',812,110,150,950,190,{size:19})}},
  {p:[[665,348],[1262,348],[1262,702],[618,702]],d(c,w,h,t){flat(c,w,h,'#ff9d1f','#e3204f',8,44,'rgba(255,240,150,.6)');bust(c,teaBig,w*.42,h*.62,1.3,'smile',t)},
   over(c){balloon(c,'Che bellezza!',1130,440,120,1000,540,{size:30,shout:1})}}],
 garb:[
  {p:[[18,18],[1262,18],[1262,170],[18,232]],d(c,w,h,t){flat(c,w,h,'#e3204f','#5a1a7a',5,30,'rgba(255,200,120,.6)');bust(c,teaBig,w*.5,h*.5,2.1,'fierce',t)}},
  {p:[[18,250],[1262,188],[1262,702],[18,702]],d(c,w,h,t){flat(c,w,h,'#28d5cf','#1b2f9a',9,60,'rgba(255,255,255,.75)');for(let i=0;i<9;i++){const a=i/9*TAU+t*1.6,P0=[];for(let k=0;k<7;k++)P0.push([w*.45+Math.cos(a+k*.2)*(420-k*34),h*.55+Math.sin(a+k*.2)*(260-k*24)]);const q=tap(P0,[1,9,17,20,17,9,1]);line(c,q,8);fil(c,q,i%2?'#fff':'#ffe94a')}},
   over(c,t){fly(c,400,520,2.5,-.06,t,{aim:-.05,ang:1});letter(c,'FAVUGNATA!',880,420,128,CORAL,true,-.07)}}],
 boss:[
  {p:[[18,18],[880,18],[806,702],[18,702]],d(c,w,h,t){wide(c,w,h,9700,t);c.save();c.globalCompositeOperation='screen';c.fillStyle=rad(c,w*.6,h*.4,520,'rgba(120,250,230,.55)','rgba(0,0,0,0)');c.fillRect(0,0,w,h);c.restore();c.save();c.translate(w*.56,h*.55+Math.sin(t)*6);c.scale(1.28,1.28);machine(c,{t,valve:[5,5,5],core:3,suck:1,hit:0});c.restore();const e=envAt(9700,EK1);c.save();c.translate(0,h-H);wave(c,e,0,t,650,20,1,2,1);c.restore();fly(c,92,h*.78,.62,-.15,t)},
   over(c){letter(c,"L'ASPIRAVENTO",420,82,96,CORAL,false,-.03);letter(c,'FWOOOOSH',250,250,78,TURQ,false,.12);caption(c,'Largo delle Tremiti. Trenta tonnellate di ottone e cattive intenzioni.',38,684,360,{up:1})}},
  {p:[[898,18],[1262,18],[1262,400],[857,400]],d(c,w,h,t){flat(c,w,h,'#8d2fae','#1d0a40',6,22,'rgba(220,140,255,.4)');bust(c,badBig,w*.56,h*.67,1.04,t)},
   over(c){balloon(c,"Un'estate eterna, signorina. Senza un refolo. In comode rate.",1060,72,250,1090,170,{size:16,fill:'#f0dcff'})}},
  {p:[[855,418],[1262,418],[1262,702],[824,702]],d(c,w,h,t){flat(c,w,h,'#ffc531','#ff4a3d',3,36);bust(c,teaBig,w*.62,h*.7,1.0,'fierce',t)},
   over(c){balloon(c,'Io la smonto. Bullone per bullone.',948,470,170,1012,590,{size:18,shout:1})}}],
 win:[
  {p:[[18,18],[1262,18],[1262,392],[18,440]],d(c,w,h,t){flat(c,w,h,'#ffe94a','#ff4a3d',11,70,'rgba(255,255,255,.7)');for(let i=0;i<26;i++){const a=hash(i)*TAU,r=90+hash(i+5)*230+Math.min(t,3)*12;smoke(c,w*.6+Math.cos(a)*r*1.5,h*.55+Math.sin(a)*r*.7,30+hash(i+9)*44,i%3?'#ffd98a':'#fff',i%2?'#ff6a3d':'#b04a8a')}for(let i=0;i<9;i++)gear(c,w*.6+Math.cos(i*2.1)*(250+t*20)*1.2,h*.5+Math.sin(i*2.1)*(130+t*9),24+hash(i)*18,t+i,['#c9c2ee','#ffc531','#ff7a5a'][i%3]);wheel(c,w*.86,h*.3,38,t*2);wheel(c,w*.4,h*.78,30,-t*2)},
   over(c,t){letter(c,'SBADABUUUM!',800,215,122,LEMON,true,-.05);fly(c,250,290,1.9,-.2,t,{ang:0})}},
  {p:[[18,458],[640,434],[600,702],[18,702]],d(c,w,h,t){wide(c,w,h,1500,t);bust(c,mimiBig,w*.3,h*.66,.98,'smile',t)},
   over(c){balloon(c,"Lìve u cane e lìve 'a ragge! Brava, Favo… Cristà!",460,535,190,290,590,{size:18});caption(c,'Togli il cane e togli la rabbia (proverbio foggiano)',610,684,210,{size:13,up:1,right:1,fill:'#fff'})}},
  {p:[[658,433],[1262,410],[1262,702],[618,702]],d(c,w,h,t){flat(c,w,h,'#4b1470','#0f0626',4,18,'rgba(200,100,255,.3)');bust(c,badBig,w*.3,h*.7,1.02,t)},
   over(c){balloon(c,'Un solo ventilatore rotto. Me ne restano tre, in tutta la Capitanata.',1075,530,220,915,590,{size:18,fill:'#f0dcff'})}}]};
const STEP=.42;
function seq(id,done,auto){G.seq={id,pan:PAGE[id],t:0,out:0,auto,done,pop:!!auto};sfx('page')}
function skip(){const q=G.seq;if(!q||q.out)return;const full=q.pan.length*STEP+.2;if(q.t<full)q.t=full;else{q.out=.001;sfx('page')}}
function seqUp(dt){const q=G.seq;q.t+=dt;if(q.auto&&q.t>q.auto&&!q.out)q.out=.001;if(q.out&&(q.out+=dt)>.42){G.seq=null;keys={};mouse.d=0;P.ch=0;q.done&&q.done()}else if(!q.out)for(let i=0;i<q.pan.length;i++)if(Math.abs(q.t-i*STEP-.02)<dt/2&&i)sfx('page')}
function drawSeq(c,q){const o=q.out?cl(q.out/.42,0,1)**2:0,inn=q.t<.3?(1-cl(q.t/.3,0,1))**3:0;c.save();
 // la pagina entra da destra e si volta verso sinistra
 c.translate(W*1.08*inn-W*1.1*o,-60*o);c.rotate(-.09*o+.05*inn);c.save();c.translate(12,12);c.fillStyle='rgba(10,8,30,.6)';c.fillRect(0,0,W,H);c.restore();c.fillStyle='#fff8e4';c.fillRect(-10,-10,W+20,H+20);c.fillStyle=TN.soft;c.globalAlpha=.35;c.fillRect(0,0,W,H);c.globalAlpha=1;
 const kx=W/1280;const sh=(p,k)=>p.map(([x,y])=>[x*kx,y]);
 q.pan.forEach((p,i)=>{const v=cl((q.t-.12-i*STEP)/.26,0,1);if(v<=0)return;const e=1-(1-v)**3,P0=sh(p.p),x0=Math.min(...P0.map(a=>a[0])),y0=Math.min(...P0.map(a=>a[1])),w=Math.max(...P0.map(a=>a[0]))-x0,h=Math.max(...P0.map(a=>a[1]))-y0,cx=x0+w/2,cy=y0+h/2,z=1+.16*(1-e);c.save();c.globalAlpha=cl(v*3,0,1);c.translate(cx,cy);c.scale(z,z);c.rotate((i%2?.05:-.05)*(1-e));c.translate(-cx,-cy);const path=pol(P0);c.save();c.translate(5,6);fil(c,path,'rgba(20,18,43,.45)');c.restore();c.save();c.clip(path);c.translate(x0,y0);p.d(c,w,h,q.t);c.restore();line(c,path,7);c.restore()});
 // testi e figure fuori dai bordi, sopra tutto
 q.pan.forEach((p,i)=>{const v=cl((q.t-.3-i*STEP)/.2,0,1);if(v>0&&p.over){c.save();c.globalAlpha=v;c.scale(kx,1);p.over(c,q.t);c.restore()}});
 c.save();c.globalCompositeOperation='multiply';c.globalAlpha=.15;c.fillStyle=AR.grain;c.fillRect(0,0,W,H);c.restore();
 if(!q.auto&&q.t>q.pan.length*STEP+.4&&Math.sin(q.t*4)>-.6)caption(c,'Spazio o clic: volta pagina',W-26,H-16,300,{size:14,up:1,right:1,fill:'#fff'});c.restore()}
