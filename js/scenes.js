// Stage architecture, enemy insignia and epilogue for the 480 × 168 canvas.
const landmarks=['NEON','TRANSIT','LOOP','LENS','RENEW','CANCEL','DOCKS','SCRAP','ASSEMBLY','SMOG','CORE','MELT','SPRINGS','MARKET','PAWN','PAPER','GOLD','DEBT','ROOT','CACHE','WATCH','ECHO','ORACLE','NULL','ARCADE','ORCHARD','MINT','GUARD','VOTE','PROXY','KERNEL','ORBIT','AURUM']
function landmark(n,t){
 let k=[red,'#ffa051','#c79afa',mint,gold,'#80c5ff'][Math.floor(n/6)],a=t/1100,r=n%6
 place(210,99)
 function cog(x,y,z,v){place(x,y);c.rotate(v);for(let i=0;i<10;i++){c.rotate(Math.PI/5);box(-3,-z-3,6,10,ink)}dot(0,0,z,ink);dot(0,0,z-4,k);dot(0,0,z-6,'#23203e');for(let i=0;i<6;i++){c.rotate(Math.PI/3);box(-2,0,4,z-4,ink)}dot(0,0,5,k);c.restore()}
 function tree(x,y,h){box(x-3,y,6,h,ink);for(let i=0;i<9;i++){let dx=Math.cos(i*2.4)*17,dy=Math.sin(i*2.4)*14;line(x,y+14,x+dx,y+dy,ink,2);dot(x+dx,y+dy,10,'#17374b');dot(x+dx,y+dy-3,6,'#276474');box(x+dx,y+dy-3,3,2,k)}}
 function vault(z){dot(0,-4,z,ink);dot(0,-4,z-3,k);dot(0,-4,z-5,'#211735');for(let i=0;i<12;i++)dot((z-9)*Math.cos(i*.524),-4+(z-9)*Math.sin(i*.524),2,gold);cog(0,-4,z-16,a*.4)}
 switch(n){
 case 0:case 2:case 24:
 box(-47,-42,94,59,ink);box(-44,-39,88,53,k);box(-42,-37,84,49,ink)
 txt(n===0?'AIR':n===2?'90%':'GOLD',0,-12,k,22);txt(n===0?'PAY PER BREATH':n===2?'OFF YOUR LIFE':'MEMBERS ONLY',0,2,cream,8)
 for(let j=0;j<8;j++)box(-38+j*10,19,7,4,j===Math.floor(a*5)%8?cream:k);break
 case 1:case 8:case 30:
 for(let i=-2;i<=2;i++){let y=4+Math.sin(a+i)*5;box(i*27-10,-47,20,81,ink);box(i*27-8,-43,16,40,'#353961')
 for(let l=0;l<6;l++)box(i*27-5,-39+l*5,10,2,(l+Math.floor(a*4))%6===0?cream:k)
 if(n===8){line(i*27,-50,i*27+10,y,k,4);dot(i*27+10,y,5,gold)}
 if(n===1)line(i*27,11,i*27+20,11,red,4)
 if(n===30)line(i*27,5,i*27-6,35,mint,2)}break
 case 3:case 20:case 27:
 for(let i=-1;i<2;i++){let x=i*37,y=-32+14*Math.abs(i);box(x-3,y,6,62,ink);dot(x,y,17,ink);dot(x,y,13,k);dot(x,y,10,'#3b2854');dot(x+Math.sin(a)*5,y,6,ink);dot(x+Math.sin(a)*5,y,2,cream);if(n===20)poly('#75ffe735',x,y+12,x-19,40,x+19,40)}
 break
 case 4:case 15:case 29:
 for(let i=-2;i<=2;i++){let x=25*i,y=-65+15*Math.abs(i);tower(x-11,y,22,ink,k,i);box(x-1,y-17,2,14,k);dot(x,y-16,2,cream)}break
 case 6:case 7:case 9:
 for(let i=0;i<5;i++){box(-63+i*29,-24,11,65,ink);box(-63+i*29,-21,11,4,k);for(let j=0;j<6;j++){let q=(a*12+j*8+i*3)%48;dot(-58+i*29+q*.6,-25-q,Math.ceil(3+q*.14),'#a7939766')}}
 if(n===6){box(-71,-54,143,5,ink);line(-31,-53,43,-87,ink,3);line(43,-87,46,-53,ink,3);let x=Math.sin(a)*49;line(x,-51,x,0,gold);box(x-16,-5,32,17,k)}
 if(n===7)for(let j=0;j<4;j++)cog(j*32-47,9-j%2*15,15,(j%2?1:-1)*a);break
 case 10:case 11:case 14:case 16:case 26:vault(31+r*2);if(n===11){cog(-46,8,17,-a);cog(46,8,17,-a)}break
 case 12:case 18:case 21:case 25:
 tree(-41,-21,64);tree(44,-11,54);tree(3,-40,80)
 for(let i=0;i<27;i++)box(59*Math.sin(9*i+a*.4),-40+(i*17+a*11)%81,2,3,k);break
 case 13:case 28:
 box(-55,-21,110,58,ink);for(let i=0;i<10;i++){box(-55+i*11,-23,11,19,i%2?k:cream);dot(-50+i*11,-4,5,i%2?k:cream);box(-52+i*11,7,5,18,'#8a4f52')}break
 case 19:case 22:case 23:case 31:
 for(let i=-2;i<=2;i++){let x=i*24,y=-12+Math.sin(a+i)*8+Math.abs(i)*12;poly(ink,x,y-41,x+13,y-11,x,y+27,x-13,y-11);poly(k,x,y-35,x+10,y-10,x,y+20);poly('#368397',x,y-35,x-10,y-10,x,y+20);line(x,y-32,x,y+15,cream)}
 break
 default:vault(41);for(let x of [-54,54]){box(x,-56,6,98,ink);box(x,-60,6,6,k);line(x,-52,0,-20,k,2)}
 }
 box(-42,26,84,14,ink);box(-42,26,84,1,k);txt(landmarks[n],0,36,k,8)
 c.restore()
}
function insignia(id,t){
 let k=[mint,gold,red,iris,cream][id%5],row=Math.floor(id/12),y=-27+Math.sin(t/250)*2
 for(let z of [-1,1]){
  c.save();c.scale(z,1)
  if(row===1||row===6){for(let j=0;j<3;j++){line(14+j*4,-11,24+j*5,y-j*4,ink,4);dot(24+j*5,y-j*4,3,k)}}
  if(row===2||row===7){for(let j=0;j<4;j++){let x=15+j*5;poly(ink,x-2,15,x+6,14,x+11,33-j*2);box(x,16,3,4,k)}}
  if(row===3||row===8){for(let j=0;j<3;j++){let a=j*.5+t/500;dot(31+Math.cos(a)*8,Math.sin(a)*26,5,ink);dot(31+Math.cos(a)*8,Math.sin(a)*26,3,k)}}
  if(row===4||row===5){poly(ink,9,-18,22,y-9,24,-11,15,-6);line(14,-16,21,y-3,k,2)}
  c.restore()
 }
 if(row>=5){box(-9,13,18,8,ink);for(let i=0;i<6;i++)box(-8+i*3,14,1,1+((id>>(i%4))&3),k)}
 if(id>=108){for(let i=0;i<7;i++){let a=t/1450+i*.898;dot(52*Math.cos(a),39*Math.sin(a),4,ink);dot(52*Math.cos(a),39*Math.sin(a),2,gold)}}
}
let finalBeat=0,finalStart=0
function finale(t){
 let d=S.low?1:Math.min(1,(performance.now()-finalStart)/2200)
 if(finalBeat===0){
  place(315,76,1.1-d*.6);beast(141,t);c.restore()
  for(let i=0;i<40;i++){let a=i*2.4;box(314+Math.cos(a)*d*160,76+Math.sin(a)*d*118,5,3,i%2?gold:cream)}
  line(91,108,318,73,mint,3+18*d);line(91,108,318,73,cream,3);hero(70,140,t,1.5)
 }else if(finalBeat===1){
  for(let i=0;i<7;i++){place(84+i*51,113-i%2*11,.55);beast(i,t);c.restore();line(86+i*51,77-i%2*11,86+i*51,77-i%2*11-100*d,ink,3)}
  txt('END SHIFT',240,40,cream,18)
 }else{
  for(let i=0;i<11;i++){let x=i*48,y=137-(i%3*14+23)*d;box(x-2,y,4,142-y,'#3b2332');dot(x,y,14,'#268471');dot(x-5,y-8,9,'#56bf7f');dot(x+6,y-3,6,'#96e39e')}
  hero(200,138,t,1.35);hero(260,138,t,1.25);place(306,120,.5);beast(1,t);c.restore()
  txt(finalBeat===2?'A S T E R I A':'THE WORLD IS FREE.',240,46,cream,16)
 }
}
canvas.addEventListener('click',e=>{if(view!=='map')return;let r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)*480/r.width,y=(e.clientY-r.top)*168/r.height;for(let i=0;i<6;i++)if(Math.hypot(x-i*76-47,y-86-22*Math.sin(i*2))<24)map(i)})
