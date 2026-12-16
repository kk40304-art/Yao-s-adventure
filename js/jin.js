const JIN={rates:[[3,0],[5,.15],[15,.2],[25,.25],[27,.30]],pity:5,heal:5,cost:10}
const banter=`Lovely pulse. Is it spoken for?
I sell second chances. The first was a free sample.
My accountant says you have a very liquid future.
The last customer loved it. His heirs wrote to me.
A free spin! I even waived the fee for saying free.
You look prosperous from the neck up.
I accept coins, secrets and small portions of tomorrow.
The Empire wants your loyalty. I settle for a minute.
That sound? Just the interest compounding.
The fine print is much friendlier in the dark.
This is my lucky machine. I never said whose luck.
Relax. I have insured myself against your failure.
The best things in life are free until I arrive.
I asked the oracle about you. She paid in advance.
No need to sign. Your shadow already did.
A little risk keeps the undertaker in business.
A bargain so good I had to outlaw it twice.
Aurum buys everything. I rent him the idea.
Do you hear coins? Good. The bait still works.
This antique runs on regret. Very sustainable.
My competitors offer lower prices. Ask their ghosts.
Our loyalty program lasts a lifetime. Sometimes less.
I deal in memories. Yours look barely used.
Pip tried to recycle me. I charged a handling fee.
Please keep your fingers outside the profit margin.
Today’s prize is the continued use of your knees.
No cash? Wonderful. Cash is so hard to haunt.
Three reels, one question, absolutely no refunds.
I escaped the algorithm by charging it rent.
If anyone asks, we met at a charity auction.
You bring the courage. I brought the paperwork.
I sell certainty. The machine is from another department.`.split('\n')
const hidden=['A Suspicious Encounter',"Beginner’s Luck",'The House Always Wins','Beating the System','Merchant’s Nightmare','Financial Disaster','Fortune Master','The Unprofitable Customer']
function historyFor(u,p=P){return DB.units.filter(a=>a.id<u&&p.best[a.id-1+Math.floor((a.id-1)/5)]?.some(x=>x>0))}
function planJ(u,p=P,r=Math.random){if(u<4||!historyFor(u,p).length)return 0
 let yes=p.j.misses>=JIN.pity||r()<JIN.rates.find(x=>u<=x[0])[1]
 return yes?1+Math.floor(r()*4):0}
function jinWeight(m,e,miss,now){
 const last=Math.max(m?.last||0,e?.last||0)
 const gap=last?Math.max(0,now-last)/86400000:Infinity
 const age=last?1+Math.min(5,Math.sqrt(gap)):4
 return age*(miss?4:1)
}
function chooseJ(){let pool=historyFor(R.u),now=Date.now(),j=P.j
 const unresolved=new Set(Object.values(P.errors).filter(e=>e.run<3&&e.q.word).map(e=>usageId(e.q)))
 let ranked=pool.map(a=>{let w=a.words.map(v=>{let old=j.words[v.z],m=j.words[v.key]||(old?.u===a.id?old:null),miss=unresolved.has(v.key)
 return [v,jinWeight(m,P.exposure?.[v.key],miss,now)]})
 return [a,w,w.reduce((s,x)=>s+x[1],0)]})
 function weighted(a){let r=Math.random()*a.reduce((s,x)=>s+x.at(-1),0);return a.find(x=>(r-=x.at(-1))<0)||a.at(-1)}
 let [a,w]=weighted(ranked);return makeQ(a,4,weighted(w)[0])}
function jinArt(t,mood){
 let robe='#831c3b',skin='#ea995d'
 poly(ink,-19,-6,19,-6,31,46,-32,46);poly(robe,-15,-5,16,-5,27,43,-27,43);poly('#be3844',-13,0,11,0,20,42,-14,42);line(-11,-4,9,14,gold,3);line(9,14,9,44,gold,3);box(-21,21,44,6,ink);dot(5,24,5,gold);dot(5,24,3,mint)
 for(let i=0;i<4;i++)box(5,5+i*5,8,2,cream)
 for(let s of [-1,1]){c.save();c.scale(s,1);let lift=Math.max(0,1-Math.abs(t-2780)/460),a=s===1?Math.sin(t/140)*5-39*lift:0;poly(ink,12,0,38,-10+a,45,15+a,16,23);poly(robe,17,1,36,-7+a,41,12+a,18,20);line(34,-7+a,39,12+a,gold,3);dot(42,-6+a,5,skin);box(12,44+(t<2000&&t?Math.round(Math.sin(t/82)*s*4):0),16,5,ink);c.restore()}
 box(-46,-6,24,18,gold);box(-44,-4,20,14,ink);for(let i=0;i<5;i++){box(-43+i*4,-4,1,13,cream);box(-44+i*4,(i%3)-3,3,5,gold);box(-44+i*4,6-i%3,3,3,gold)}
 c.save();c.translate(0,-39*Math.max(0,1-Math.abs(t-2780)/460));box(34,-26,12,23,cream);box(32,-27,16,4,gold);box(32,-6,16,4,gold);box(38,-14,5,5,red);c.restore()
 dot(0,-19,21,ink);dot(0,-17,17,skin);box(-17,-23,34,9,'#973f39')
 for(let x of [-10,9]){line(x-5,-24,x+5,-22,ink,2);if(mood>0)dot(x,-19,4,cream);else line(x-4,-18,x+4,-20,mint,2);dot(x,-19,1,ink)}
 line(-16,-15,-6,-10,ink,2);line(16,-15,6,-10,ink,2);poly(ink,-9,-12,10,-14,4,-5,-3,-5);if(mood>0)dot(0,-9,4,ink);else if(t&&t<1720)line(-6,-10,6,-10,cream,1);else poly(cream,-8,-11,9,-13,1,-8)
 poly(ink,-5,-3,6,-3,1,13);box(-24,-34,48,6,ink);box(-17,-44,34,12,ink);box(-12,-47,24,5,ink);box(-18,-37,36,3,gold);dot(0,-36,5,gold);dot(0,-36,3,mint);box(20,-30,2,19,gold);box(19,-12,4,9,red)}
function machine(t,j){
 let bad=j.result===-1,k=bad?red:gold,age=(t-j.start)/j.speed-3300
 for(let x of [-76,76]){dot(x,7,19,ink);dot(x,7,16,k);dot(x,7,11,ink);for(let i=0;i<8;i++){let a=(bad?0:t/360)+i*.785;box(x+15*Math.cos(a)-3,5+15*Math.sin(a),6,6,k)}}
 box(-78,-39,156,90,ink);box(-74,-36,148,84,k);box(-71,-33,142,76,'#891444');box(-80,40,160,12,ink);box(-77,41,154,4,k)
 poly(ink,-84,-28,-59,-51,0,-62,59,-51,84,-28);line(-79,-33,0,-59,k,3);line(0,-59,79,-33,k,3);txt('FORTUNE',0,-38,k,15)
 box(-64,-26,128,49,ink)
 for(let i=0;i<3;i++){let x=i*41-41,z=Math.max(0,2350+i*400-age),val=z>0?j.pool[Math.floor(z*z/360000+i)%j.pool.length]:j.target
 box(x-18,-22,36,40,bad?'#6f0d24':'#ffe3a3');box(x-18,-22,36,5,'#b47444');box(x-18,14,36,4,'#d49053');txt(bad?'×':('0'+val).slice(-2),x,5,bad?cream:ink,21)}
 for(let x of [-67,67]){for(let y of [-16,1,18]){line(x,y-4,x+4,y,k,1);line(x+4,y,x,y+4,k,1);line(x,y+4,x-4,y,k,1);line(x-4,y,x,y-4,k,1)}dot(x,-32,7,k);box(x-2,-34,4,4,ink)}
 for(let i=-6;i<=6;i++)dot(i*11,32,3,bad?red:(Math.floor(t/110)+i)%2?k:cream)
 let y=-28+Math.sin(Math.min(Math.PI,Math.max(0,age/230)))*48;line(76,12,100,y,ink,8);line(76,12,100,y,gold,3);dot(100,y,9,ink);dot(100,y,7,red);dot(98,y-2,2,cream)
 if(bad){let p=S.low?1:Math.min(1,(t-j.reward)/j.speed/360);for(let x of [-29,29]){dot(x,-8,17,ink);dot(x,-8,9,red);dot(x,-8,4,cream)}box(-57,20,114,20,ink);for(let x=-54;x<55;x+=11)poly(cream,x,20,x+10,20,x+5,34);line(-18,32,-18-208*p,32-14*p,red,7);line(-18,32,-18-208*p,32-14*p,cream,2)}
}
function drawJin(now){let j=showJ;if(!j)return;let t=S.low?7000:(now-j.start)/j.speed,exit=j.exit?(now-j.exit)/j.speed:0
 box(0,0,480,168,'rgba(6,3,20,'+Math.min(.8,t/850)+')')
 if(t>1040){for(let i=0;i<18;i++)dot(102+Math.sin(i*7+t/900)*68,143-(i*33+t/18)%77,12+i%11,'#9f85ac32')
 place(120-Math.max(0,2000-t)*.18-exit*.24,86+Math.sin(Math.min(t,2020)/75)*2,1.26);jinArt(S.low?0:t,j.result);c.restore()}
 if(t>2640&&exit<460){
 let u=Math.min(1,(t-2640)/580),lift=Math.sin(u*Math.PI)
 place(150+155*u,91-77*lift,1.18*(.24+.76*u)*(1-exit/460));c.rotate(-.33*lift)
 machine(S.low?j.start+6700*j.speed:now,j);c.restore()
 if(!S.low&&t>=3220&&t<3650)for(let i=0;i<22;i++){let a=(t-3220)/430;dot(305+(i%2?1:-1)*(68+a*(i*3+13)),149-Math.sin(a*3)*(i%5)*4,6*(1-a),'#ffcb7655')}
 }
 for(let i=0;i<(S.low?8:j.result>0?92:31);i++){let x=(i*71)%480,y=(i*23+t/10)%168;
 if(j.result>0&&!S.low){let u=((now-j.reward+i*13)%1300)/1300;x=305+Math.sin(i*53)*u*237;y=91-340*u*(1-u)+110*u*u;dot(x,y,4,'#a3621a')}dot(x,y,j.result>0?3:1,gold);box(x,y-1,1,2,cream)}
 if(exit>0&&!S.low)for(let i=0;i<36;i++){let a=exit/950;dot(100+Math.cos(i*2.1)*a*101,103-a*(i*4%109),Math.max(0,15*(1-a)),i%4?'#d1a5ba61':gold)}
 if(t>6500&&!j.result)txt('MEMORY CHALLENGE!',305,163,cream,11)}
async function meet(){
 view='jin';locked=true;Q=null;let j=showJ={start:performance.now(),speed:S.low?.08:speed(),pool:historyFor(R.u).map(x=>x.id),target:R.jq.u,result:0},wait=n=>sleep(n*j.speed)
 hud.innerHTML='';panel.innerHTML='<small>◈ &nbsp; AN UNLISTED TRANSACTION</small>';stopVoice();fadeMusic()
 await wait(480);coin();for(let i=0;i<10;i++)note(730+i*24,.065,'triangle',.18,i*.048,222)
 await wait(350);tune(140);await wait(1100);panel.innerHTML='<h2>Mr. Jin — The Merchant of Fortune · '+textOf('金老闆')+'</h2><p class=quote>“'+esc(R.line)+'”</p>'
 await wait(1290);hit(false);shake();await wait(80)
 for(let i=0;i<26;i++)note(430+i%3*120,.07,'square',.045,j.speed*(.0029*i*i+.024*i),106)
 for(let i=0;i<3;i++){await wait(i?400:2350);note(215,.26,'sawtooth',.14,0,42);coin()}
 await wait(130);locked=false;Q=R.jq;renderQuestion()}
function jinMark(ok,delta){
 let j=P.j;j.attempts++;j.correct+=+ok;j.run=ok?j.run+1:0;j.record=Math.max(j.run,j.record);j.heal+=Math.max(0,delta);j.loss+=Math.max(0,-delta)
 let id=usageId(Q)
 if(!j.words[id]&&j.words[Q.word]?.u===Q.u){j.words[id]=j.words[Q.word];delete j.words[Q.word]}
 let m=j.words[id]??={right:0,total:0,last:0,delayed:0,retained:0,u:Q.u}
 m.z=Q.word
 if(m.last&&Date.now()-m.last>=86400000){m.delayed++;m.retained+=+ok}
 m.total++;m.right+=+ok;m.last=Date.now()
 if(!R.hp)j.deaths++;showJ.reward=performance.now();showJ.result=ok?1:-1
 if(ok){coin();fan(4)}else{hit(false);shake()}
 ;[j.seen,j.correct,j.loss,j.correct>=10,j.correct>=25,j.deaths,j.run>=10,j.correct>=50].forEach((v,i)=>v&&award(hidden[i]))
 return pick(ok?['That was not in my forecast.','Keep the change. Forget my address.','I really must fire the oracle.']:['An excellent donation.','The house sends its regards.','We also sell survival plans.'])}
async function leaveJ(){showJ.exit=performance.now();coin();panel.innerHTML='<p class=quote>“'+pick(['My next visit will be even freer.','Tell Aurum I still have his receipt.','Until our accounts cross again.','You never saw me. That costs extra.'])+'”</p>';await sleep(900*showJ.speed);fadeMusic();await sleep(340*showJ.speed);showJ=null;R.jq=null;R.pending=false;R.afterJ=false;nextFoe()}

