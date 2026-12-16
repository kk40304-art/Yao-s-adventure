const canvas=document.querySelector('canvas'),c=canvas.getContext('2d'),ink='#100e27',gold='#ffc461',cream='#fff3b0',mint='#5bffe2',red='#ff425f',iris='#997aff'
let view='home',stage=0,foe=0,phase=0,world=0,impact=null,showJ=null,bullets=null,sceneTime=0
function box(x,y,w,h,k){c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function dot(x,y,r,k){for(let i=-r;i<=r;i++){let w=Math.round(Math.sqrt(r*r-i*i));box(x-w,y+i,2*w+1,1,k)}}
function poly(k,...a){c.fillStyle=k;c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(Math.round(a[i]),Math.round(a[i+1]));c.closePath();c.fill()}
function txt(t,x,y,k=cream,size=8){c.font='bold '+size+'px monospace';c.fillStyle=k;c.textAlign='center';c.fillText(t,x,y)}
function line(x,y,X,Y,k,w=1){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function place(x,y,s=1){c.save();c.translate(Math.floor(x),Math.floor(y));c.scale(s,s)}
function tower(x,y,w,k,l,n){box(x,y,w,165-y,k);box(x+3,y-4,w-6,5,k);box(x+5,y-15,1,12,k);box(x+5,y-16,1,2,red);box(x,y,w,1,l);for(let a=3;a<w-2;a+=5)for(let b=y+4;b<148;b+=6)if((a*7+b*11+n)%13<5)box(x+a,b,2,3,l)}
function backdrop(t,n){
 let h=view==='home',w=h?0:world,p=[['#151234','#974067','#ff9672'],['#211735','#91403b','#fab247'],['#130f34','#4a3594','#ee91b8'],['#061830','#19606a','#62ffcd'],['#2a1331','#a25d43','#ffd467'],['#070e2e','#2d44a0','#8ceaff']][w],g=c.createLinearGradient(0,0,0,149)
 g.addColorStop(0,p[0]);g.addColorStop(.7,p[1]);g.addColorStop(1,p[2]);box(0,0,480,168,g)
 for(let i=0;i<70;i++)box((i*193+n*37)%480,(i*37)%94,i%4?1:2,1,cream)
 let mx=h?349:80+n*73%320;dot(mx,66,51,p[1]);dot(mx,66,46,p[2]);dot(mx,66,41,h?'#ffdb94':cream)
 for(let i=0;i<19;i++)box((i*179+t*.006)%600-110,28+i*17%94,24+i*13%105,1+i%3,p[i%2])
 for(let i=0;i<17;i++){let x=i*33-20,y=76+Math.floor(24*Math.sin(i*42+n));if(w===3||view==='ending'){poly('#16304a',x-30,150,x+8,y-36,x+41,150);poly('#19605a',x+8,y-36,x+8,145,x+32,145)}else tower(x,y,24+i%8,'#37234d',p[1],i)}
 if(h){for(let d of [-1,1])for(let j=1;j<4;j++){let x=350+d*j*19;tower(x-10,35+j*19,20,ink,'#ae5a54',j);poly(ink,x-10,35+j*19,x,9+j*19,x+10,35+j*19)}tower(334,40,32,ink,gold,2);poly(ink,330,41,341,24,350,3,359,24,370,41);box(349,12,2,46,gold);dot(350,49,12,ink);poly(gold,340,49,350,36,360,49,350,62);poly(ink,344,49,350,41,356,49,350,57)}
 else for(let x=12;x<480;x+=110){let y=86+(x*n)%27;place(x,y);switch(n%6){
 case 0:box(-10,-31,62,44,ink);box(-7,-28,56,38,p[1]);txt(['BUY','RENEW','SALE','PAY'][Math.floor(x/110)%4],21,-7,cream,12);box(18,12,6,50,ink);break
 case 1:dot(29,11,53,ink);dot(29,12,44,p[1]);dot(29,13,42,'#251d3f');box(19,0,20,52,ink);break
 case 2:for(let i=0;i<4;i++){box(i*18,-35+i*6,12,109,ink);box(i*18,-30+i*6,12,3,p[1]);dot(i*18+6,-41+i*6,5,p[1])}break
 case 3:for(let i=0;i<5;i++){let a=i*18;poly(ink,a,60,a+6,-29-i*6,a+22,55);poly(p[1],a+6,-29-i*6,a+9,13,a+15,26)}break
 case 4:for(let j=0;j<3;j++){box(j*27,-14,14,75,ink);box(j*27,-14,2,75,gold)}poly(ink,-13,-12,34,-46,81,-12);line(-9,-14,76,-14,gold,2);break
 case 5:for(let i=0;i<4;i++){line(0,-40+i*5,88,10+i*5,ink,3);box(0,-52,9,113,ink);box(2,-51,3,5,mint)}}
 c.restore()}
 for(let i=0;i<12;i++){let x=i*47-27,y=112+(i*17+n)%26;tower(x,y,36,ink,p[1],i)}
 if(h){let f=c.createLinearGradient(0,0,335,0);f.addColorStop(0,'#09081afc');f.addColorStop(.6,'#110e26de');f.addColorStop(1,'#10112b00');box(0,0,340,168,f)}
 box(0,141,480,27,'#090d20');box(0,141,480,2,p[2]);for(let i=0;i<28;i++){let x=(i*43)%480;box(x,144+i*7%21,3+i%16,1,p[i%2]);line(x,142,x+(x-240)*.17,168,'#27213b')}
 for(let i=0;i<38;i++)box((37*i+t*.012)%480,140-(i*47+t*.018)%140,1,n%3?2:5,p[2])
}
function hero(x,y,t,s){place(x,y,s);let a=Math.round(Math.sin(t/175)*2)
 poly('#ba234d',-3,-19,-30,-22+a,-21,-18,-34,-13+a,-9,-14);box(-7,-20,15,18,ink);box(-6,-21,12,12,'#34568b');box(-6,-9,4,10,ink);box(3,-9,5,10,ink);box(-9,-31,17,11,ink);box(-6,-35,13,6,ink);box(-11,-29,5,5,ink);box(-7,-34,9,2,'#6579b2');box(2,-27,7,3,mint);box(-9,-21,18,4,red);box(-7,-21,13,1,gold);box(7,-16,5,7,ink);box(9,-15,3,4,cream);dot(17,-18+a,4,'#14797e');poly(mint,17,-25+a,21,-18+a,17,-11+a,13,-18+a);dot(17,-18+a,1,cream);c.restore()}
function beast(id,t){
 let type=id%12,accent=[red,mint,gold,iris,'#75bbff','#ff9050','#e676fb'][(id+phase)%7],metal=['#444578','#704460','#345878','#305564','#793846'][Math.floor(id/4)%5]
 for(let side of [-1,1]){c.save();c.scale(side,1)
 let a=Math.round(3*Math.sin(t/220+side)),r=20+type
 if(type%4===0||phase>=2){for(let i=0;i<5;i++)poly(i%2?metal:ink,13,4,33+i*5,-15-i*4,47-i*4,12+i*4,26,8);line(21,0,52,-32,accent,2)}
 if(type%4===1){for(let j=0;j<11;j++){let x=20+j*3,y=7+Math.sin(t/320+j/3)*14;dot(x,y,6,ink);dot(x,y,4,metal);dot(x,y,2,accent)}}
 if(type%4===2){box(18,-12,16,31,ink);box(20,-10,12,23,metal);box(21,-7,10,4,accent);box(21,14,9,13+a,ink);box(18,22+a,16,10,metal);box(19,25+a,15,2,accent)}
 if(type%4===3){dot(33,a,13,ink);dot(33,a,10,accent);dot(33,a,8,metal);dot(33,a,5,ink);for(let i=0;i<6;i++){let q=t/700+i*1.047;box(31+Math.sin(q)*13,a-2+Math.cos(q)*13,5,5,ink)}}
 if(type>=8||phase){poly(ink,2,-17,24,-39,20,-19,33,-24,18,-4);poly(accent,8,-15,21,-33,17,-14)}
 poly(ink,0,-22,r,-8,r-5,16,11,30,0,24);poly(metal,0,-19,r-4,-5,r-9,13,10,24,0,19);box(3,16,9,3,accent)
 if(type<4){box(0,-22,r,27,ink);box(0,-20,r-2,3,accent);box(r-6,-16,4,16,metal)}
 if(type>=4&&type<8){dot(0,-4,23,ink);dot(0,-4,20,metal);dot(0,-4,16,ink)}
 c.restore()}
 if(type>=8){poly(ink,-21,-12,0,-25,21,-12,15,11,0,20,-15,11);poly(accent,-18,-10,-4,-6,-5,0,-14,-2);poly(accent,18,-10,4,-6,5,0,14,-2)}
 else if(id%3){for(let i of [-1,1]){box(i*9-5,-10,10,8,accent);box(i*9-1,-9,3,6,ink)}}
 else{dot(0,-5,10,accent);dot(0,-5,6,ink);dot(2,-7,3,cream)}
 box(-10,5,21,6,ink);for(let i=-9;i<10;i+=4)box(i,5,2,2+(id+i+11)%4,cream)
 if(id>=108||phase>0){poly(gold,-17,-23,-21,-38,-7,-30,0,-44,7,-30,21,-38,17,-23);box(-17,-25,34,2,cream);dot(0,-30,3,red)}
 for(let j=0;j<1+id%5;j++)box(-12+6*j,14,3,3,gold)}
function frame(t){
 requestAnimationFrame(frame);if(t-sceneTime<(S.perf?60:29))return;sceneTime=t
 let time=S.low?0:t,n=stage+world*3,h=view==='home';backdrop(time,n)
 if(h){hero(294,146,time,1.6);return}
 if(view==='map'){for(let j=0;j<6;j++){let x=j*76+47,y=86+22*Math.sin(j*2);if(j)line(x-76,86+22*Math.sin((j-1)*2),x,y,gold,2);dot(x,y,15,ink);dot(x,y,12,j===world?gold:best(j*6)>0?mint:'#6b5974');dot(x,y,10,ink);txt('0'+(j+1),x,y+4,cream,11);if(j===world)hero(x,y-17,time,1)}return}
 if(view==='dead'){box(0,0,480,168,'#15081ad9');txt('GAME OVER',240,84,red,32);txt('ACCOUNT TERMINATED',240,106,cream,9);return}
 let dt=impact?(t-impact.t)/impact.ms:2,yes=impact?.ok
 if(view==='ending'){finale(time);return}
 if(view==='jin'){drawJin(t);return}
 landmark(stage,time);hero(83+(dt<1&&yes?Math.sin(dt*Math.PI)*13:0),142,time,1.45)
 if(['battle','review','intro'].includes(view)){
 place(333+(dt<1&&yes&&!S.low?Math.sin(dt*38)*6:0),95+Math.sin(time/300)*3,(foe>=108?1.38:1.12)+phase*.055)
 if(dt<1&&yes)c.globalAlpha=.65;beast(foe+phase*7,time);insignia(foe+phase*7,time);c.restore()}
 if(dt<1&&!S.low){let x=yes?108:332,X=yes?332:108,k=yes?[mint,iris,gold,'#7fd7ff'][impact.k]:red,r=Math.min(dt*1.7,1),p=x+(X-x)*r
 for(let j=0;j<=impact.k;j++){let y=94+(j-1)*10;line(x,93,p,y,k,3);line(x,93,p,y,cream);dot(p,y,5,k)}
 for(let i=0;i<(S.perf?7:29);i++){let a=i*2.4;box(p+Math.cos(a)*dt*55,94+Math.sin(a)*dt*44,3,3,i%2?k:cream)}}
 if(bullets)drawDodge(t)
}
