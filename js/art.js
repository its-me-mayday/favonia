/* Pennino, retini, lettering e personaggi.
   La luce arriva sempre da destra in alto: cel() ritaglia l'ombra dal lato opposto. */
const pol=(p,close=true)=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));if(close)q.closePath();return q};
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
function blb(p){const q=new Path2D(),n=p.length;q.moveTo(...mid(p[n-1],p[0]));for(let i=0;i<n;i++)q.quadraticCurveTo(...p[i],...mid(p[i],p[(i+1)%n]));q.closePath();return q}
function cur(p){const q=new Path2D();q.moveTo(...p[0]);for(let i=1;i<p.length-1;i++)q.quadraticCurveTo(...p[i],...mid(p[i],p[i+1]));q.lineTo(...p[p.length-1]);return q}
const cir=(x,y,r,ry,rot=0)=>{const q=new Path2D();q.ellipse(x,y,Math.max(r,0),Math.max(ry??r,0),rot,0,TAU);return q};
const rec=(x,y,w,h)=>{const q=new Path2D();q.rect(x,y,w,h);return q};
/* arto affusolato che passa per i punti, con larghezze ws */
function tap(p,ws){const S=[];if(p.length===2)for(let i=0;i<=4;i++){const t=i/4;S.push([lerp(p[0][0],p[1][0],t),lerp(p[0][1],p[1][1],t),lerp(ws[0],ws[1],t)])}
 else for(let k=0;k<p.length-1;k++){const a=p[Math.max(k-1,0)],b=p[k],d=p[k+1],e=p[Math.min(k+2,p.length-1)];for(let i=k?1:0;i<=6;i++){const t=i/6,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t2+(3*b[j]-a[j]-3*d[j]+e[j])*t3);S.push([f(0),f(1),lerp(ws[k],ws[k+1],t)])}}
 const q=new Path2D(),n=S.length,A=i=>{const u=S[Math.max(i-1,0)],v=S[Math.min(i+1,n-1)];return Math.atan2(v[1]-u[1],v[0]-u[0])};
 for(let i=0;i<n;i++){const a=A(i)-Math.PI/2;q.lineTo(S[i][0]+Math.cos(a)*S[i][2],S[i][1]+Math.sin(a)*S[i][2])}
 let a=A(n-1);q.arc(S[n-1][0],S[n-1][1],S[n-1][2],a-Math.PI/2,a+Math.PI/2);
 for(let i=n-1;i>=0;i--){const b=A(i)+Math.PI/2;q.lineTo(S[i][0]+Math.cos(b)*S[i][2],S[i][1]+Math.sin(b)*S[i][2])}
 a=A(0);q.arc(S[0][0],S[0][1],S[0][2],a+Math.PI/2,a+Math.PI*1.5);q.closePath();return q}
function line(c,p,lw=3,col=INK){c.strokeStyle=col;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p)}
function fil(c,p,col){c.fillStyle=col;c.fill(p)}
function cel(c,p,base,sh,dx=4,dy=-4,hi,lw=3){c.fillStyle=base;c.fill(p);if(sh||hi){c.save();c.clip(p);const cut=(x,y,col)=>{const q=new Path2D();q.rect(-3000,-3000,6000,6000);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));c.fillStyle=col;c.fill(q,'evenodd')};if(sh)cut(dx,dy,sh);if(hi)cut(-dx*.4,-dy*.4,hi);c.restore()}if(lw)line(c,p,lw)}
const inClip=(c,p,f)=>{c.save();c.clip(p);f();c.restore()};

function dots(col,step,r){const k=document.createElement('canvas');k.width=k.height=step*2;const g=k.getContext('2d');g.fillStyle=col;for(const[x,y]of[[.5,.5],[1.5,1.5]]){g.beginPath();g.arc(x*step,y*step,r,0,TAU);g.fill()}return X.createPattern(k,'repeat')}
const TN={ink:dots('rgba(20,18,43,.30)',5,2),soft:dots('rgba(20,18,43,.13)',5,2),white:dots('rgba(255,255,255,.42)',6,2.1),cor:dots('rgba(255,90,69,.55)',5,2.1),vio:dots('rgba(92,40,140,.38)',5,2.1),deep:dots('rgba(20,18,43,.62)',4,1.9)};
function gradDots(col,h,up){const k=document.createElement('canvas');k.width=20;k.height=h;const g=k.getContext('2d');g.fillStyle=col;for(let y=0,i=0;y<h;y+=10,i++){const r=7*(up?y/h:1-y/h);for(const x of i%2?[15,-5]:[5,25]){g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}}return X.createPattern(k,'repeat-x')}
function spr(w,h,s,fn){const k=document.createElement('canvas');k.width=w*s;k.height=h*s;const g=k.getContext('2d');g.scale(s,s);fn(g);return{k,w,h}}
const put=(c,o,x,y)=>c.drawImage(o.k,x,y,o.w,o.h);
const lin=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(s.length>1?i/(s.length-1):0,q));return g};
const rad=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
function hatch(c,p,step,ang,col='rgba(20,18,43,.55)',lw=2,x0=-300,x1=300,y0=-300,y1=300){c.save();c.clip(p);c.strokeStyle=col;c.lineWidth=lw;c.beginPath();const k=Math.tan(ang)*(x1-x0);for(let y=y0-Math.abs(k);y<y1+Math.abs(k);y+=step){c.moveTo(x0,y);c.lineTo(x1,y+k)}c.stroke();c.restore()}
function wrap(c,s,w){const o=[];let l='';for(const k of s.split(' ')){if(c.measureText(l+' '+k).width>w&&l){o.push(l);l=k}else l=l?l+' '+k:k}o.push(l);return o}
const TF=n=>`700 ${n}px Grandstander,"Comic Sans MS",sans-serif`,BF=n=>`${n*.8}px "Luckiest Guy",Impact,sans-serif`,KF=n=>`${n*.86}px Knewave,Impact,sans-serif`;
function txt(c,s,x,y,size,f=LEMON,lw=8,al='center'){c.font=BF(size);c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(lw){c.strokeStyle=INK;c.lineWidth=lw;c.strokeText(s,x,y)}c.fillStyle=f;c.fillText(s,x,y)}
/* linee cinetiche a cuneo, dal bordo verso il centro */
function speed(c,x,y,r0,r1,n,col,seed=0){const q=new Path2D();for(let i=0;i<n;i++){const a=(i+hash(i+seed))/n*TAU,d=r0*(.75+.6*hash(i*3+seed)),w=.012+.03*hash(i*5+seed);q.moveTo(x+Math.cos(a)*d,y+Math.sin(a)*d);q.lineTo(x+Math.cos(a-w)*r1,y+Math.sin(a-w)*r1);q.lineTo(x+Math.cos(a+w)*r1,y+Math.sin(a+w)*r1);q.closePath()}fil(c,q,col)}
function star(x,y,r,n,seed=1,sx=1.35,k=.64){const q=new Path2D();for(let i=0;i<n*2;i++){const a=i/n*Math.PI+.1,d=r*(i%2?k:1+.35*hash(i+seed));q.lineTo(x+Math.cos(a)*d*sx,y+Math.sin(a)*d)}q.closePath();return q}

/* ---------- lettering: lettere storte, estruse, retinate ---------- */
const LET=new Map();
function lettering(s,size,col,b,seed=1){const key=s+size+col+(b?1:0);if(LET.has(key))return LET.get(key);if(LET.size>70)LET.clear();
 const FN=/[!…]$/.test(s)&&s!=='FAVONIA'?KF:BF;X.save();X.font=FN(size);const L=[...s].map((k,i)=>({k,z:1+.2*Math.sin((i+.5)/s.length*Math.PI)+(hash(i+seed)-.5)*.12,r:(hash(i*3+seed)-.5)*.16}));let w=0;for(const l of L){l.w=X.measureText(l.k).width*l.z*1.03;l.x=w+l.w/2;w+=l.w}X.restore();
 const pw=w+size*(b?2.3:.9),ph=size*(b?3.1:1.9);
 const o=spr(pw,ph,1.5,g=>{g.translate(pw/2,ph/2);g.lineJoin='round';
  const top=col==='#fff'?'#ffffff':col===CORAL?'#ff8a4a':col===TURQ?'#8ffcef':'#fff59a',bot=col==='#fff'?'#a9dcff':col===CORAL?'#e3204f':col===TURQ?'#0a9bb0':'#ff9d1f';
  if(b){const bc=col===LEMON?['#ff6a3d','#d81e5b']:col===CORAL?['#ffe94a','#ff9d1f']:['#28d5cf','#1462c4'];const A=star(0,0,ph*.4,13,seed,(pw*.42)/(ph*.4),.7);g.save();g.translate(7,9);fil(g,A,INK);g.restore();fil(g,A,lin(g,0,-ph/2,0,ph/2,...bc));inClip(g,A,()=>{g.fillStyle=TN.ink;g.fillRect(-pw,0,pw*2,ph);speed(g,0,0,size*.9,pw,26,'rgba(255,255,255,.55)',seed)});line(g,A,6);line(g,star(0,0,ph*.355,13,seed,(pw*.42)/(ph*.4),.7),2.5,'rgba(255,255,255,.7)')}
  g.font=FN(size);g.textAlign='center';g.textBaseline='middle';
  const each=f=>L.forEach((l,i)=>{g.save();g.translate(l.x-w/2,-Math.sin((i+.5)/L.length*Math.PI)*size*.14+size*.07);g.rotate(l.r);g.scale(l.z,l.z*1.08);f(l.k);g.restore()});
  g.strokeStyle=INK;g.fillStyle=INK;const ex=Math.max(4,size*.13);for(let e=ex;e>=0;e-=1.5){g.save();g.translate(e*.8,e);g.lineWidth=size*.2;each(k=>g.strokeText(k,0,0));g.restore()}
  each(k=>{g.fillStyle=lin(g,0,-size*.42,0,size*.42,top,col,bot);g.fillText(k,0,0)});
  const M=spr(pw,ph,1.5,m=>{m.translate(pw/2,ph/2);m.font=g.font;m.textAlign='center';m.textBaseline='middle';const gg=g;L.forEach((l,i)=>{m.save();m.translate(l.x-w/2,-Math.sin((i+.5)/L.length*Math.PI)*size*.14+size*.07);m.rotate(l.r);m.scale(l.z,l.z*1.08);m.fillText(l.k,0,0);m.restore()});m.globalCompositeOperation='source-in';m.fillStyle=TN.ink;m.fillRect(-pw,size*.06,pw*2,ph);m.globalCompositeOperation='destination-out';m.fillRect(-pw,-ph,pw*2,ph+size*.06)});
  g.drawImage(M.k,-pw/2,-ph/2,pw,ph);
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=Math.max(1.5,size*.03);each(k=>{g.save();g.beginPath();g.rect(-size,-size,size*2,size*.78);g.clip();g.translate(-size*.015,size*.03);g.setLineDash([size*.22,size*.5]);g.strokeText(k,0,0);g.restore()})});
 LET.set(key,o);return o}
function letter(c,s,x,y,size,col=LEMON,b=false,rot=0,k=1){const o=lettering(s,size,col,b);c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);put(c,o,-o.w/2,-o.h/2);c.restore()}

/* balloon e didascalie, testo maiuscolo da letterista */
function balloon(c,s,x,y,maxW,tx,ty,o={}){const z=(o.size||19)+1;c.font=TF(z);const L=wrap(c,s.toUpperCase(),maxW),lh=z*1.18,w=Math.max(...L.map(l=>c.measureText(l).width)),rx=w/2*1.12+z*1.1,ry=L.length*lh/2*1.18+z*.95,q=new Path2D();
 const pts=[];for(let i=0;i<20;i++){const a=i/20*TAU,k=o.shout?(i%2?1.0:1.2+.12*hash(i)):1+.03*Math.sin(i*2.4);pts.push([x+Math.cos(a)*rx*k*(o.shout?1:1+.09*Math.sin(2*a)**2),y+Math.sin(a)*ry*k*(o.shout?1:1+.09*Math.sin(2*a)**2)])}
 const body=o.shout?pol(pts):blb(pts),a=Math.atan2(ty-y,tx-x),bx=x+Math.cos(a)*rx*.72,by=y+Math.sin(a)*ry*.72,n=a+Math.PI/2,tail=new Path2D();tail.moveTo(bx+Math.cos(n)*z*.8,by+Math.sin(n)*z*.8);tail.quadraticCurveTo((bx+tx)/2+Math.cos(n)*z*.9,(by+ty)/2+Math.sin(n)*z*.9,tx,ty);tail.quadraticCurveTo((bx+tx)/2,(by+ty)/2,bx-Math.cos(n)*z*.8,by-Math.sin(n)*z*.8);tail.closePath();
 c.save();c.translate(4,5);c.globalAlpha*=.35;fil(c,body,INK);c.restore();line(c,body,7);line(c,tail,7);const f=o.fill||'#fff';fil(c,body,f);fil(c,tail,f);
 c.fillStyle=o.ink||INK;c.textAlign='center';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,x,y+(i-(L.length-1)/2)*lh+1));return{rx,ry}}
function caption(c,s,x,y,maxW,o={}){const z=Math.max((o.size||18)+.5,15.5);c.font=TF(z);const L=wrap(c,s.toUpperCase(),maxW),lh=z*1.18,w=Math.max(...L.map(l=>c.measureText(l).width))+z*1.5,h=L.length*lh+z*1;if(o.up)y-=h;if(o.right)x-=w;const q=pol([[x,y+2],[x+w,y-2],[x+w-2,y+h],[x+2,y+h+2]]);c.save();c.translate(5,6);fil(c,q,INK);c.restore();fil(c,q,o.fill||'#ffe680');inClip(c,q,()=>{c.fillStyle=TN.white;c.fillRect(x,y,w,h*.45)});line(c,q,4);c.fillStyle=o.ink||INK;c.textAlign='left';c.textBaseline='middle';L.forEach((l,i)=>c.fillText(l,x+z*.75,y+z*.5+lh*(i+.5)));return{w,h}}

/* ---------- Garbino in volo ---------- */
const SK='#eba36e',SKs='#b45b52',HAIR='#43183a',HAIRs='#1f0b26',HAIRh='#b24a6c',JK='#2546a8',JKs='#141c57',JKh='#5fa4ff';
function wing(c,kind,far,t=0){const T=kind==='larga'?[[2,-96],[-34,-98],[-68,-80],[-92,-50],[-102,-16],[-92,16]]:[[-18,-116],[-54,-98],[-84,-66],[-98,-30],[-76,0]];
 const cloth=new Path2D();cloth.moveTo(0,0);cloth.lineTo(...T[0]);const ct=[];for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],k=.83+.035*Math.sin(t*9+i*1.3);ct.push([(a[0]+b[0])/2*k,(a[1]+b[1])/2*k]);cloth.quadraticCurveTo(...ct[i-1],...b)}cloth.closePath();
 fil(c,cloth,far?rad(c,0,0,110,'#8b3b5e','#c9704f','#eaa85f'):rad(c,0,0,112,'#ff8a3c','#ffd27a','#fff3d0','#fffdf2'));
 inClip(c,cloth,()=>{if(!far){const ring=new Path2D();ring.arc(0,0,78,0,TAU);ring.arc(0,0,58,0,TAU,true);fil(c,ring,CORAL);const r2=new Path2D();r2.arc(0,0,54,0,TAU);r2.arc(0,0,50,0,TAU,true);fil(c,r2,'#12a7b0')}
  for(let i=1;i<T.length;i++){const a=T[i-1],b=T[i],m=mid(a,b),q=pol([[0,0],b,[lerp(b[0],m[0],.75),lerp(b[1],m[1],.75)]]);fil(c,q,far?'rgba(50,14,60,.35)':'rgba(176,74,110,.28)');if(!far){c.fillStyle=TN.vio;c.fill(q);line(c,pol([[a[0]*.25,a[1]*.25],[a[0]*.92+3,a[1]*.92]],false),2.5,'rgba(255,255,255,.75)')}}
  if(!far){fil(c,pol([[-44,-34],[-31,-41],[-24,-29],[-37,-22]]),'#ffb84d');c.setLineDash([3,3]);line(c,pol([[-44,-34],[-31,-41],[-24,-29],[-37,-22]]),1.4);c.setLineDash([])}});
 line(c,cloth,far?3:3.6);if(!far){c.setLineDash([4,4]);const st=new Path2D();st.moveTo(T[0][0]*.93,T[0][1]*.93);for(let i=1;i<T.length;i++)st.quadraticCurveTo(ct[i-1][0]*.92,ct[i-1][1]*.92,T[i][0]*.93,T[i][1]*.93);line(c,st,1.3,'rgba(20,18,43,.6)');c.setLineDash([])}
 for(const p of T){cel(c,tap([[0,0],[p[0]*1.05,p[1]*1.05]],[3.4,1.7]),far?'#7a3d34':'#c8763a',far?null:'#7d3a35',1,-1.2,null,2.4);if(!far)for(const k of[.45,.8])line(c,pol([[p[0]*k-2.4,p[1]*k-1.5],[p[0]*k+2.4,p[1]*k+1.5]],false),2.6,'#fff0c4')}
 cel(c,cir(0,0,8.5),'#ffc531','#c9701f',2,-2,'#fff6b0',2.8);fil(c,cir(0,0,2.8),INK)}
function teaSide(c,t=0,fierce){ // profilo tre quarti, raggio ~13
 for(let i=0;i<6;i++){const y=-11+i*3.7,l=26+hash(i)*15+(i%2)*6,w=Math.sin(t*8-i*.9)*4;const q=tap([[-3,y*.8],[-l*.5,y-3+w*.4],[-l,y-1+w+i]],[7,5.4,.8]);cel(c,q,HAIR,HAIRs,1,-3,null,2.4);line(c,cur([[-7,y*.8-2.5],[-l*.5,y-6+w*.4],[-l*.82,y-3+w]]),1.4,HAIRh)}
 const f=blb([[-9,-11],[3,-14.5],[11,-11],[12.6,-5],[13,-1.5],[17.4,2.2],[13.4,4.4],[14,7.4],[12.2,9.4],[9.5,13.6],[2,13],[-7,7]]);cel(c,f,SK,SKs,4,-2.5,'#ffd6a0',2.6);
 fil(c,blb([[3,3],[8,2],[8,6],[4,7]]),'rgba(255,80,80,.35)');
 cel(c,blb([[-8,-1],[-3,-3],[-1,2],[-4,6],[-8,4]]),SK,SKs,1,-1,null,1.8);
 const m=new Path2D();if(fierce){m.moveTo(7,9.5);m.lineTo(13,8);line(c,m,2);}else{m.moveTo(6,7);m.quadraticCurveTo(9.5,12.5,13,7.6);m.closePath();fil(c,m,'#fff');line(c,m,1.7)}
 cel(c,blb([[-13,-3],[-10,-17],[2,-21],[13,-16],[13,-9],[6,-12],[0,-9],[-4,-5],[-7,3]]),HAIR,HAIRs,3,-3,null,2.6);line(c,cur([[-7,-12],[0,-17],[8,-15]]),2,HAIRh);
 line(c,pol([[-10,-4],[6,-5.5]],false),6);line(c,pol([[-10,-4],[6,-5.5]],false),2.8,'#8b4a2f');
 cel(c,cir(9.6,-3.6,7.4,6.8),'#ffc531','#c9701f',2,-2,'#fff6b0',2.4);const g=cir(10.6,-3.6,5,4.7);fil(c,g,lin(c,8,-9,12,2,'#e9ffff','#24d3d8','#0b4f9e'));line(c,g,1.8);line(c,pol([[9,-1.6],[12.6,-6.6]],false),1.6,'#fff')}
function hero(c,o={}){const f=o.flap||0,k=o.wing||'larga',t=o.t||0,s=Math.sin(t*7)*3;
 c.save();c.translate(8,-9);c.rotate(.34-f*.7);c.scale(.84,.88);wing(c,k,1,t);c.restore();
 // gambe lontana e vicina
 cel(c,tap([[-20,2],[-46,2+s*.4],[-72,-6+s]],[8,6,4]),JKs,'#0a0d33',2,-2,null,2.8);cel(c,tap([[-69,-5+s],[-88,-8+s]],[6,4]),'#7a3a30','#3b1626',1,-2,null,2.6);
 cel(c,tap([[-20,4],[-44,14-s*.4],[-68,12-s]],[9,7,4.6]),JK,JKs,2,-4,JKh,3);
 const b=tap([[-62,12.5-s],[-74,11-s],[-90,8-s]],[6.8,6,4]);cel(c,b,'#c46a38','#6e2d33',1,-3,'#ffb56b',2.8);line(c,pol([[-65,6-s],[-63,19-s]],false),3.6,'#ffd92e');
 // busto
 const T=blb([[-30,-5],[-14,-9],[6,-15],[20,-13],[24,-4],[18,7],[-4,10],[-28,11]]);cel(c,T,JK,JKs,3,-7,JKh,3.2);inClip(c,T,()=>{fil(c,pol([[-12,-20],[-4,-20],[-10,20],[-18,20]]),'#ffd92e');fil(c,pol([[-14,2],[-10,20],[-18,20],[-18,2]]),'#d98a1f');line(c,pol([[-4,-20],[-10,20]],false),1.8);line(c,pol([[-12,-20],[-18,20]],false),1.8);c.fillStyle=TN.ink;c.fillRect(-32,2,56,12)});line(c,T,3.2);
 cel(c,tap([[-26,-4],[-25,10]],[3.4,3.4]),'#8b4a2f','#4a1f2c',1,-1,null,2.2);
 c.save();c.translate(32,-17);c.rotate((o.head||0)-.12);teaSide(c,t,o.ang);c.restore();
 // sciarpa al collo
 const N=blb([[10,-18],[21,-19],[27,-9],[21,0],[10,-3],[6,-10]]);cel(c,N,CORAL,'#b01e4e',2,-4,'#ff9a6b',2.8);line(c,cur([[12,-14],[18,-12],[23,-6]]),1.8);
 // spinta sulla schiena
 if(o.motor!=='argano'){c.save();c.translate(-20,-14);const g=Math.abs(Math.sin(t*31));c.save();c.scale(.2+.8*g,1);fil(c,cir(-22,0,5,17),'rgba(210,240,255,.55)');cel(c,blb([[-22,-18],[-17,-6],[-20,0],[-27,-12]]),'#e6eefc','#8c9bc9',1,-2,null,2);cel(c,blb([[-22,18],[-27,6],[-22,0],[-17,12]]),'#e6eefc','#8c9bc9',1,-2,null,2);c.restore();cel(c,blb([[-17,-7],[0,-11],[13,-7],[13,5],[-2,8],[-17,6]]),'#ff6a3d','#a81e4b',2,-4,'#ffc07a',2.8);line(c,pol([[-9,-6],[-9,5]],false),2);line(c,pol([[-3,-7],[-3,6]],false),2);c.restore()}
 else{const a=t*6;for(let i=0;i<4;i++){const q=i*Math.PI/2+a;cel(c,tap([[-20,-12],[-20+Math.cos(q)*17,-12+Math.sin(q)*17]],[2.4,2]),'#ffc531','#b5651f',1,-1,null,2)}cel(c,cir(-20,-12,10),'#c8763a','#6e2d33',3,-3,'#ffb56b',2.8);for(const r of[7,4])line(c,cir(-20,-12,r),1.8,'#fff0c4')}
 // braccio e guanto
 const a=o.aim??.1,e=[13+Math.cos(a+.6)*17,-3+Math.sin(a+.6)*17],h=[13+Math.cos(a)*36,-3+Math.sin(a)*36];cel(c,tap([[12,-5],e,h],[7,5.6,4.4]),JK,JKs,1,-3,JKh,2.8);cel(c,tap([[lerp(e[0],h[0],.65),lerp(e[1],h[1],.65)],[h[0]+Math.cos(a)*4,h[1]+Math.sin(a)*4]],[5.6,6]),'#c46a38','#6e2d33',1,-3,'#ffb56b',2.6);
 c.save();c.translate(2,-9);c.rotate(.05+f);wing(c,k,0,t);c.restore()}
function scarf(c,p,w=9){if(p.length<3)return;const L=[],R=[],M=[];p.forEach((q,i)=>{const n=p[Math.min(i+1,p.length-1)],b=p[Math.max(i-1,0)],a=Math.atan2(n[1]-b[1],n[0]-b[0])+Math.PI/2,r=w*(.6+.75*i/p.length)*(1+.18*Math.sin(i*1.1+G.t*8));L.push([q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r]);M.push([q[0]+Math.cos(a)*r*.1,q[1]+Math.sin(a)*r*.1]);R.unshift([q[0]-Math.cos(a)*r,q[1]-Math.sin(a)*r])});
 const e=p[p.length-1],z=p[p.length-2],k=pol(L.concat([[lerp(e[0],z[0],.8),lerp(e[1],z[1],.8)]],R));c.lineJoin='round';line(c,k,w*.7+3);fil(c,k,lin(c,p[0][0],0,e[0],0.1,'#ff5a45','#ff8a3c'));fil(c,pol(M.concat(R)),'#c4204f');for(let i=2;i<p.length-1;i+=3)line(c,pol([L[i],M[i]],false),w*.16+1,'#ffd0a0')}

/* ---------- ritratti grandi (viso alto ~200) ---------- */
function curls(c,list,base,sh,hi){for(const[x,y,r]of list)fil(c,cir(x,y,r+5),INK);for(const[x,y,r]of list)fil(c,cir(x,y,r),sh);for(const[x,y,r]of list)fil(c,cir(x+r*.16,y-r*.16,r*.8),base);for(const[x,y,r]of list){const q=new Path2D();q.arc(x+r*.1,y-r*.1,r*.62,-1.7,-.1);line(c,q,r*.13,hi);const p=new Path2D();p.arc(x,y,r*.8,.6,2.4);line(c,p,r*.09,INK)}}
function eye(c,s,m,iris){c.save();c.scale(s,1);const o=m==='shock'?1.25:m==='fierce'?.72:1;const w=new Path2D();w.moveTo(-23,5);w.quadraticCurveTo(-6,-21*o,22,-7*o);w.quadraticCurveTo(24,10,2,14);w.quadraticCurveTo(-14,13,-23,5);fil(c,w,'#fffdf4');inClip(c,w,()=>{c.fillStyle='rgba(120,70,150,.35)';c.fillRect(-30,-26,60,16*o+8);c.scale(s,1);const x=s*2;fil(c,cir(x,-1,13.5),INK);fil(c,cir(x,-1,11.5),lin(c,0,-12,0,12,mix('#000000',iris,.45),iris,'#c9fff6'));fil(c,cir(x,-2,5.6),INK);fil(c,cir(x+5,-7,4),'#fff');fil(c,cir(x-4,4,2),'#fff')});
 const u=new Path2D();u.moveTo(-26,8);u.quadraticCurveTo(-8,-25*o,23,-8*o);u.lineTo(33,-15*o);u.lineTo(27,-3);u.quadraticCurveTo(-4,-17*o,-26,8);fil(c,u,INK);line(c,cur([[-14,12],[3,16],[18,9]]),2.2);c.restore()}
function teaBig(c,m='smile',t=0){const w=i=>Math.sin(t*2.4+i)*5;
 const J=blb([[-150,210],[-128,140],[-60,112],[0,120],[60,112],[128,140],[150,210]]);cel(c,J,JK,JKs,26,-16,JKh,6);
 curls(c,[[-84,30,30],[-108+w(1),70,30],[-126+w(2),24,32],[-100,-14,36],[-140+w(3),-20,30],[-112+w(1),-58,38],[-78,-98,42],[-30,-122,44],[24,-124,42],[68,-98,38],[92,-56,34],[94,-10,28],[86,30,24]],HAIR,HAIRs,HAIRh);
 cel(c,blb([[-26,70],[26,70],[32,135],[-32,135]]),SK,SKs,22,-30,null,5);
 const F=blb([[-66,-62],[-34,-96],[34,-96],[66,-62],[69,-4],[58,44],[26,84],[0,99],[-26,84],[-58,44],[-69,-4]]);cel(c,F,SK,SKs,22,-9,'#ffd6a0',6);inClip(c,F,()=>{c.fillStyle=TN.cor;c.fillRect(-80,-90,42,190);for(const s of[-1,1])fil(c,cir(s*36,28,15,8),'rgba(255,70,70,.32)');for(const[x,y]of[[-34,24],[-27,30],[-42,30],[30,24],[38,30],[24,30]])fil(c,cir(x,y,1.9),SKs)});
 for(const s of[-1,1]){c.save();c.translate(s*31,2);eye(c,s,m,'#12b5b0');c.restore();c.save();c.translate(s*32,m==='shock'?-38:-27);c.rotate(s*(m==='fierce'?.36:m==='shock'?-.2:-.05));c.scale(s,1);fil(c,tap([[-24,3],[0,-4],[27,1]],[6,5,1]),HAIRs);c.restore()}
 fil(c,pol([[-3,12],[-13,38],[2,42],[-2,34]]),'rgba(160,60,70,.55)');line(c,cur([[-9,40],[0,44],[9,39]]),3);
 if(m==='smile'){const q=new Path2D();q.moveTo(-20,60);q.quadraticCurveTo(4,68,28,54);q.quadraticCurveTo(10,86,-20,60);fil(c,q,'#7a1f3a');inClip(c,q,()=>{c.fillStyle='#fff';c.fillRect(-22,52,54,13)});line(c,q,3.6)}
 else if(m==='fierce'){const q=pol([[-24,64],[-12,58],[18,57],[27,62],[17,73],[-14,74]]);fil(c,q,'#fff');line(c,q,3.6);line(c,pol([[-22,66],[25,65]],false),2.2);for(const x of[-10,0,10])line(c,pol([[x,59],[x,73]],false),1.6)}
 else{fil(c,cir(2,66,10,14),'#5a1530');line(c,cir(2,66,10,14),3.6)}
 // occhialoni sulla fronte
 line(c,cur([[-72,-52],[0,-74],[72,-52]]),20);line(c,cur([[-72,-52],[0,-74],[72,-52]]),12,'#8b4a2f');
 for(const s of[-1,1]){cel(c,cir(s*31,-70,27,22,s*.12),'#ffc531','#c9701f',5,-5,'#fff6b0',5);const g=cir(s*31,-70,18,14,s*.12);fil(c,g,lin(c,0,-86,0,-54,'#e9ffff','#24d3d8','#0b4f9e'));line(c,g,3.4);line(c,pol([[s*31-9,-63],[s*31+3,-79]],false),4,'#fff');line(c,pol([[s*31+1,-62],[s*31+9,-73]],false),2.4,'#fff')}
 curls(c,[[-58,-94,19],[-22,-104,22],[18,-104,21],[52,-94,18],[-72,-66,14]],HAIR,HAIRs,HAIRh);
 // sciarpa
 const S=blb([[-84,128],[-48,96],[0,112],[48,96],[84,128],[56,164],[0,172],[-58,164]]);cel(c,S,CORAL,'#b01e4e',14,-14,'#ff9a6b',6);inClip(c,S,()=>{for(const[a,b]of[[-60,120],[-30,140],[20,130],[44,118]])line(c,cur([[a,b-20],[a+16,b+8],[a+44,b+18]]),4)})}
function mimiBig(c,m,t=0){
 cel(c,blb([[-160,220],[-130,138],[-50,96],[50,96],[130,138],[160,220]]),'#1f8a78','#0d3f55',24,-16,'#6fe0b0',6);for(let i=-3;i<4;i++)line(c,cur([[i*34-6,112],[i*38,160],[i*40,220]]),3,'rgba(20,18,43,.4)');
 cel(c,blb([[-62,96],[0,118],[62,96],[54,140],[0,152],[-54,140]]),'#fff1cf','#c28fb0',10,-8,null,5);
 for(const s of[-1,1]){cel(c,blb([[s*68,-18],[s*92,-26],[s*96,8],[s*80,26],[s*68,18]]),'#d98a58','#8e4148',8,-6,null,5)}
 const F=blb([[-72,-60],[0,-84],[72,-60],[78,0],[66,56],[26,98],[-26,98],[-66,56],[-78,0]]);cel(c,F,'#dd9260','#974750',24,-10,'#ffcf98',6);
 inClip(c,F,()=>{c.fillStyle=TN.vio;c.fillRect(-90,-90,48,200);for(const y of[-38,-29])line(c,cur([[-42,y],[0,y-6],[42,y]]),2.6,'rgba(90,30,50,.7)');for(const s of[-1,1])for(const k of[0,1,2])line(c,pol([[s*56,-4+k*5],[s*70,-12+k*12]],false),2.6,'rgba(90,30,50,.8)');for(let i=0;i<44;i++)fil(c,cir((hash(i)-.5)*120,48+hash(i+70)*52,1.7),'rgba(70,40,80,.5)')});
 for(const s of[-1,1]){c.save();c.translate(s*31,-8);const e=new Path2D();e.moveTo(-17,4);e.quadraticCurveTo(0,-14,17,4);e.quadraticCurveTo(0,13,-17,4);fil(c,e,'#fffdf4');inClip(c,e,()=>{fil(c,cir(4,-1,8),'#5a3020');fil(c,cir(4,-1,4),INK);fil(c,cir(7,-4,2.6),'#fff')});line(c,e,4);line(c,cur([[-15,13],[0,19],[15,12]]),2.6,'rgba(90,30,50,.8)');c.restore();
  c.save();c.translate(s*33,-32);c.scale(s,1);c.rotate(-.12);cel(c,blb([[-26,4],[-8,-11],[18,-9],[36,6],[20,5],[24,12],[6,6],[2,12],[-10,7]]),'#ffffff','#b9b2dc',4,-4,null,4);c.restore()}
 cel(c,blb([[-13,-10],[12,-10],[24,28],[14,42],[-14,42],[-24,28]]),'#e8976a','#a34a50',9,-6,'#ffcf98',4.5);
 const M=blb([[0,40],[26,34],[60,48],[88,34],[72,70],[34,78],[0,62],[-34,78],[-72,70],[-88,34],[-60,48],[-26,34]]);cel(c,M,'#ffffff','#b9b2dc',10,-10,null,5.5);for(const s of[-1,1])for(let i=0;i<4;i++)line(c,cur([[s*(8+i*12),50],[s*(24+i*13),60],[s*(42+i*11),62-i*2]]),2.2,'rgba(60,50,110,.6)');
 if(m==='smile'){const q=new Path2D();q.moveTo(-16,74);q.quadraticCurveTo(0,92,18,73);q.closePath();fil(c,q,'#7a1f3a');line(c,q,3.4)}
 // coppola
 const H=blb([[-84,-42],[-94,-84],[-48,-126],[24,-130],[84,-106],[104,-60],[60,-62],[0,-70],[-50,-60]]);cel(c,H,'#6a4b92','#33225c',16,-16,'#a987d8',6);inClip(c,H,()=>{c.globalAlpha=.4;for(let i=-9;i<12;i++){line(c,pol([[i*20-60,-150],[i*20+20,-30]],false),2.4,'#ffd98a');line(c,pol([[i*20+60,-150],[i*20-20,-30]],false),2.4,'#2a1b4c')}c.globalAlpha=1});line(c,H,6);
 cel(c,blb([[-10,-66],[60,-70],[116,-54],[96,-38],[50,-46],[0,-46],[-46,-40]]),'#553a7c','#2a1b4c',6,-6,null,5)}
function badBig(c,t=0){
 cel(c,blb([[-170,230],[-132,146],[-48,108],[48,108],[132,146],[170,230]]),'#fdf3da','#a98cc6',34,-14,null,6);cel(c,pol([[-30,110],[30,110],[12,150],[0,220],[-12,150]]),'#8d2fae','#4b1470',8,-8,'#d583f0',5);for(const s of[-1,1])cel(c,pol([[s*22,106],[s*62,122],[s*34,196],[s*4,150]]),'#fff','#b99ad6',10,-8,null,5);
 cel(c,blb([[-24,70],[24,70],[28,124],[-28,124]]),'#e9b893','#8d5278',22,-24,null,5);
 const F=blb([[-52,-60],[0,-80],[52,-60],[56,-8],[46,40],[20,88],[0,106],[-20,88],[-46,40],[-56,-8]]);cel(c,F,'#f4c9a4','#94587f',20,-8,'#fff0cf',6);
 inClip(c,F,()=>{fil(c,blb([[-70,-80],[-14,-70],[-22,-10],[-34,20],[-20,70],[-30,120],[-80,120]]),'rgba(40,14,66,.55)');c.fillStyle=TN.deep;c.fillRect(-60,-70,34,190);fil(c,blb([[24,26],[44,14],[34,56],[22,66]]),'rgba(120,50,100,.45)');c.fillStyle='rgba(40,14,66,.4)';c.fillRect(-60,-70,120,26)});
 for(const s of[-1,1])line(c,cur([[s*10,-34],[s*30,-46],[s*52,-36]]),6);
 fil(c,pol([[2,-6],[-14,34],[6,38]]),'rgba(120,50,100,.6)');line(c,pol([[4,-4],[15,32],[2,37],[-8,34]],false),4);
 for(const s of[-1,1]){const g=cir(s*27,-10,22);fil(c,g,lin(c,0,-32,0,14,'#2a1450','#0a0620','#5c2a92'));inClip(c,g,()=>{c.save();c.translate(s*27,-10);c.rotate(t*1.2*s);for(let i=0;i<3;i++){c.rotate(TAU/3);fil(c,blb([[2,0],[13,-8],[17,3]]),'#ff8a3c')}c.restore();line(c,pol([[s*27-17,4],[s*27+3,-32]],false),5,'rgba(255,255,255,.65)')});line(c,g,6);line(c,cir(s*27,-10,22),2.4,'#ffc531')}
 line(c,pol([[-6,-13],[6,-13]],false),5);
 fil(c,tap([[0,46],[-16,49],[-34,42]],[4,4,.8]),INK);fil(c,tap([[0,46],[16,49],[36,38]],[4,4,.8]),INK);
 const q=new Path2D();q.moveTo(-20,60);q.quadraticCurveTo(10,66,34,48);q.quadraticCurveTo(20,78,-20,60);fil(c,q,'#fff');line(c,q,3.6);for(const x of[-4,8,20])line(c,pol([[x,60-x*.2],[x+1,69-x*.3]],false),1.8);fil(c,pol([[-6,84],[8,84],[1,102]]),INK);
 // panama
 cel(c,blb([[-62,-66],[-58,-122],[-26,-146],[0,-138],[26,-146],[58,-122],[62,-66]]),'#fff0c0','#b98cb4',18,-10,null,6);inClip(c,blb([[-62,-66],[-58,-122],[-26,-146],[0,-138],[26,-146],[58,-122],[62,-66]]),()=>{c.fillStyle='#6e2193';c.fillRect(-70,-92,140,24);c.fillStyle='#3b0f58';c.fillRect(-70,-92,58,24);for(let i=0;i<7;i++)line(c,cur([[-70,-140+i*8],[0,-134+i*8],[70,-140+i*8]]),1.4,'rgba(120,70,60,.4)')});
 cel(c,cir(0,-64,118,21),'#fff0c0','#b98cb4',10,-8,null,6);line(c,cir(0,-66,100,14),2,'rgba(120,70,60,.45)')}
