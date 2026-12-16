const $=id=>document.getElementById(id),panel=$('panel'),hud=$('hud'),fx=$('fx'),modal=$('modal'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),btn=(s,f,k='')=>'<button class="'+k+'" onclick="'+f+'">'+s+'</button>'; let sleep=ms=>new Promise(y=>setTimeout(y,ms))
const regions=['Subscription City','The Factory Wasteland','The Debt Kingdom','The Algorithm Forest','The Golden Citadel','The Corporate Core'],lords=['The Subscription Emperor','The Industrial Devourer','The Eternal Creditor','The Algorithm God','The Golden Council','Emperor Aurum'],forms=['The CEO','The Market','The System','The Owner of Everything','The Last Resonance'],medals=['Locked','Bronze','Silver','Gold','Diamond','Perfect Clear'],threshold=[0,1,40,70,95,100],rank=h=>threshold.filter(n=>h>=n).length-1
const surnames='Toll Mirror Signal Patent Meter Echo Coupon Lantern Brass Phantom Banner Prism Audit Velvet Switch Cipher Static Prismatix Ember Clock Salary Hollow Vapor Ivory Ledger Cobalt Parcel'.split(' '),families='Jackal Warden Oracle Serpent Moth Curator Vulture Duchess Drone Broker Raven Baron'.split(' ')
function enemy(){return R.final?'Aurum · '+forms[phase]:R.boss?lords[world]:surnames[R.u-1]+' '+families[foe%12]}
let P,S,R,Q,locked=false,toastTimer,started=Date.now(),bankMode=false
const storeKey='asteria.jin.1'
function fresh(){return {v:1,name:'Traveler',best:{},ach:[],errors:{},stats:{},log:[],seconds:0,kills:0,deaths:0,max:0,save:null,j:{misses:0,seen:0,correct:0,attempts:0,run:0,record:0,heal:0,loss:0,deaths:0,words:{}},s:{py:true,trad:false,readPy:false,auto:true,slow:false,bullet:false,low:matchMedia('(prefers-reduced-motion: reduce)').matches,shake:true,num:true,perf:false,mute:false,master:.8,music:.38,sfx:.55,voice:.95,size:16,speed:1}}}
function valid(x){
 const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o)
 const num=(n,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 const unit=u=>num(u,27)&&u>0
 const text=t=>typeof t==='string'&&t.length<2000
 const question=q=>obj(q)&&unit(q.u)&&num(q.k,4)&&[q.ask,q.ans,q.say,q.help].every(text)&&Array.isArray(q.opts)&&q.opts.every(text)&&
 (q.k===2?q.opts.length>=3&&q.opts.length<=30:q.opts.length===6&&new Set(q.opts).size===6&&q.opts.includes(q.ans))&&(!q.hint||text(q.hint))
 if(x?.exposure&&(!obj(x.exposure)||!Object.entries(x.exposure).every(([k,m])=>/^[0-9]+[-:]/.test(k)&&obj(m)&&num(m.n)&&num(m.right,m.n)&&num(m.last))))return false
 if(!obj(x)||x.v!==1||!text(x.name)||!obj(x.j)||!obj(x.j.words)||!obj(x.stats)||!obj(x.errors)||!obj(x.best)||!obj(x.s)||!Array.isArray(x.log)||!Array.isArray(x.ach)||!x.ach.every(text))return false
 if(!Object.keys(fresh().s).every(k=>typeof x.s[k]===typeof fresh().s[k])||!['master','sfx','music','voice'].every(k=>x.s[k]>=0&&x.s[k]<=1)||![.1,.5,1,1.5].includes(x.s.speed)||!num(x.s.size,22)||x.s.size<14)return false
 if(!Object.entries(x.best).every(([k,a])=>num(+k,32)&&Array.isArray(a)&&a.length===2&&a.every(n=>num(n,100))))return false
 if(!Object.entries(x.stats).every(([u,r])=>unit(+u)&&Array.isArray(r)&&r.length===5&&r.every(a=>Array.isArray(a)&&a.length===2&&num(a[0],a[1])&&num(a[1]))))return false
 if(!Object.values(x.errors).every(e=>obj(e)&&question(e.q)&&num(e.run)&&num(e.count)&&num(e.last)&&num(e.right)&&text(e.wrong)))return false
 if(!Object.keys(fresh().j).every(k=>k==='words'||num(x.j[k]))||!Object.values(x.j.words).every(m=>obj(m)&&unit(m.u)&&['right','total','last','delayed','retained'].every(k=>num(m[k]))))return false
 if(![x.kills,x.max,x.deaths].every(n=>num(n))||!Number.isFinite(x.seconds)||x.seconds<0||x.j.correct>x.j.attempts)return false
 const r=x.save
 return r===null||(obj(r)&&num(r.stage,32)&&unit(r.u)&&num(r.mon,3)&&num(r.mode,1)&&num(r.hp,100)&&r.hp>0&&Array.isArray(r.deck)&&r.deck.length>0&&num(r.idx,r.deck.length)&&num(r.need,r.deck.length)&&num(r.won,r.need)&&r.deck.every(question)&&(!r.pending||(question(r.jq)&&r.jq.k===4&&historyFor(r.u,x).some(a=>a.id===r.jq.u)&&text(r.line))))
}
function save(){let now=Date.now();P.seconds+=(now-started)/1000;started=now;try{localStorage.setItem(storeKey,JSON.stringify(P))}catch{toast('Storage full · export your save')}}
function boot(){try{let raw=localStorage.getItem(storeKey);let x;try{x=JSON.parse(raw)}catch{x=null}if(valid(x))P=x;else if(raw){localStorage.setItem(storeKey+'.recovery.'+Date.now(),raw);toast('Unrecognized save backed up.')}}catch{toast('Storage unavailable or unreadable. Export your session.')}P??=fresh();S=P.s;apply();home();requestAnimationFrame(frame);setInterval(save,20000);addEventListener('pagehide',save)}
function best(i){return Math.max(...(P.best[i]||[0,0]))}
function unlocked(i){return i===0||best(i-1)>0}
function speed(){return S.low?.09:S.speed}
function toast(s){$('toast').innerHTML=s;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').innerHTML='',2700)}
function shake(){if(S.low||!S.shake)return;let e=$('scene');e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake')}
function award(s){if(!P.ach.includes(s)){P.ach.push(s);toast(badge(3,P.ach.length)+' '+s);fan(2)}}
function clearUI(){hud.innerHTML=fx.innerHTML='';Q=null;impact=null;locked=false;stopVoice()}
function home(){clearUI();view='home';tune(120);hud.innerHTML='<div class=hero><h1>MANDARIN<br><span>RESISTANCE</span></h1><small>THE FALL OF THE GOLDEN EMPIRE</small></div>';panel.innerHTML='<small>ASTERIA &nbsp; / &nbsp; PUBLIC NOTICE 001</small><h2>Your free trial of sunlight ends at midnight.</h2><p>The Golden Corporation owns your name, your sleep, even the sky. Your sister left you a broken meter. It beats like a heart.</p><div class=row><nav>'+(P.save?btn('Resume','resume()','go'):'')+btn(best(0)||P.save?'World map':'Begin resistance →',best(0)||P.save?'map()':'prologue()','go')+btn('Mistake Bank','bank()')+btn('Teacher Report','report()')+btn('Records','records()')+'</nav></div>'}
function prologue(){view='intro';foe=0;tune(121);panel.innerHTML='<small>CHAPTER 01 · THE LAST FREE MINUTE</small><h2>“If you can hear me, the meter is yours.”</h2><p>Mira’s voice cuts out. A word burns through the screen. RESONANCE. A thought, understood clearly enough, can crack the locks on this city.</p><label>Traveler name <input id=name maxlength=24 value="'+esc(P.name)+'"></label><p>Choose the right meaning to strike. Survive four encounters on one health bar.</p>'+btn('Enter Asteria','P.name=$(&quot;name&quot;).value||P.name;save();map(0)','go')}
function map(w){clearUI();view='map';world=w??Math.min(5,Math.floor(Object.keys(P.best).length/6));stage=world*6;tune(122+world)
 let tiles=''
 for(let j=0;j<(world===5?3:6);j++){let i=6*world+j,u=U[world*5+j],boss=j===(world===5?2:5),h=best(i)
 tiles+='<button class="tile '+(unlocked(i)&&!h?'selected':'')+'" '+(unlocked(i)?'':'disabled')+' onclick="start('+i+')"><small>'+(boss?'◆ BOSS':'UNIT '+String(u.id).padStart(2,'0'))+'</small><b>'+(boss?lords[world]:u.site)+'</b>'+(boss?'Review':zh(u.title,false))+'<br>'+(h?badge(rank(h))+' '+medals[rank(h)]:unlocked(i)?'Enter →':'Locked')+'</button>'}
 panel.innerHTML='<div class=row>'+btn('←','map('+(world+5)%6+')')+'<h2>'+regions[world]+'</h2>'+btn('→','map('+(world+1)%6+')')+'</div><div class=grid>'+tiles+'</div><nav>'+btn('Home','home()')+btn('Mistake Bank','bank()')+btn('Teacher Report','report()')+(P.save?btn('Resume','resume()','go'):'')+'</nav>'}
function start(i,retry=false){
 if(!unlocked(i)||(!retry&&P.save&&!confirm('Replace the unfinished run? Your records will stay.')))return
 stage=i;world=Math.floor(i/6);let boss=i%6===5||i===32,u=Math.min(27,5*world+Math.min(5,i%6+1))
 R=P.save={stage:i,u,boss,final:i===32,mon:0,hp:100,combo:0,mode:+S.bullet,plan:boss?0:planJ(u),deck:[],idx:0,won:0,pending:false}
 nextFoe(true)}
function resume(){if(!P.save)return;R=P.save;stage=R.stage;world=Math.floor(stage/6);if(R.pending){meet();return}if(!R.deck.length)nextFoe(true);else if(R.idx>=R.deck.length)finishFight();else play()}
function nextFoe(first=false){clearUI();if(!first)R.mon++;R.counted=false;R.deck=deck();R.idx=R.won=0;R.need=R.deck.length;foe=R.boss?108+world:(R.u-1)*4+R.mon;phase=0;view='intro';save();tune(foe)
 let a=U[R.u-1],lines=['Your first breath is free. Please return it.','I am everything you chose not to become.','A clause out of place and you belong to us.','I used to guard this street for the people who lived here.']
 panel.innerHTML='<small>'+(R.boss?regions[world]:a.site+' / '+(R.mon+1)+' OF 4')+' · '+R.hp+' HP</small><h2>'+enemy()+'</h2><p>'+(R.boss?['Cancel your account and I disappear. Please don’t.','Nobody ever programmed a lunch break for me.','I inherited your debt too.','I know how this ends. I bought the ending.','The motion to let you live has failed.','I bought the world to keep it safe. Have you seen what people do with freedom?'][world]:R.mon===0?a.plot:lines[R.mon])+'</p><small>'+R.need+' HITS · '+(R.boss?'MIXED REVIEW':types[R.mon].toUpperCase())+'</small><div class=row>'+btn('Fight →','play()','go')+(!R.boss?btn('Field manual','manual(R.u)'):'')+btn('Save & leave','retreat()')+'</div>'}
function play(){if(view==='intro')R.visited=true;view=R.practice?'review':'battle';foe=R.boss?108+world:(R.u-1)*4+R.mon;phase=R.final?Math.min(4,Math.floor(R.won/16)):R.boss?Math.min(2,Math.floor(R.won/14)):R.mon===3&&R.idx>=5?1:0
 tune(foe,phase);chosen=[];locked=false;Q=R.deck[R.idx];renderQuestion()}
function updateHUD(){
 if(view==='jin'){hud.innerHTML='<div class=player>'+R.hp+' HP '+bar(R.hp)+'</div>';return}
 hud.innerHTML='<div class=enemy>'+esc(enemy())+' · '+Math.max(0,R.need-R.won)*10+' HP'+bar(100*(1-R.won/R.need))+'</div><div class=player>'+esc(P.name)+' · '+R.hp+' HP'+bar(R.hp)+'</div>'}
function bar(h){return '<div class=bar><div style="width:'+Math.max(0,h)+'%"></div></div>'}
function logAnswer(q,ans,ok){
 P.exposure??={};let id=usageId(q),m=P.exposure[id]??={n:0,right:0,last:0}
 m.n++;m.right+=+ok;m.last=Date.now()
 let k=key(q),e=P.errors[k],a=(P.stats[q.u]??=Array.from({length:5},()=>[0,0]))[q.k];a[0]+=+ok;a[1]++
 P.log.push([Date.now(),q.u,q.k,ok,ans,q.ans,R.practice?'review':stage])
 if(!ok){e=P.errors[k]??={q,count:0,run:0,right:0};e.count++;e.run=0;e.last=Date.now();e.wrong=ans}
 else if(e){e.run++;e.right++}
}
async function answer(i){
 if(locked||!Q)return;locked=true;let q=Q,ans=i<0?chosen.map(j=>q.opts[j]).join(''):q.opts[i],ok=ans===q.ans||(q.k===2&&accepted(q,ans)),j=view==='jin',before=R.hp,loss=R.final?2:R.boss?3:[4,4,6,8][q.k],reply=''
 panel.querySelectorAll('button').forEach(b=>b.disabled=true);stopVoice();logAnswer(q,ans,ok)
 if(j){R.hp=Math.min(100,Math.max(0,R.hp+(ok?JIN.heal:-JIN.cost)));reply=jinMark(ok,R.hp-before);R.pending=false;R.afterJ=true;if(!ok)R.combo=0}
 else{
 R.idx++;R.combo=ok?R.combo+1:0;if(ok)R.won++;else if(!R.practice){R.hp=Math.max(0,R.hp-loss);let extra={...q,opts:shuffle(q.opts)};R.deck.push(extra)}
 P.max=Math.max(P.max,R.combo)
 if(P.kills>=4)award('Resistance Recruit')
 if(ok&&q.k<4){let n=Object.values(P.stats).reduce((s,r)=>s+r[q.k][0],0);if(n>=30)award(['Vocabulary Hunter','Mirror Walker','Grammar Warrior','Reading Guardian'][q.k])}
 if(R.combo>=10)award('Combo Master')
 impact={ok,k:q.k,t:performance.now(),ms:570*speed()};hit(ok,q.k);if(!ok)shake()
 if(R.mode&&!ok&&R.hp>0&&!R.practice)await dodge()
 }
 if(!R.hp){P.deaths++;P.save=null}
 save();updateHUD()
 let damage=R.hp-before
 fx.innerHTML=S.num?(j||!ok?(damage>0?'+':'')+damage+' HP':(R.combo>=20?'LEGENDARY ':R.combo>=10?'BURST ':R.combo>=5?'DOUBLE ':R.combo>=3?'CRITICAL ':'')+'−10'):''
 await sleep(610*speed());fx.innerHTML=''
 if(S.auto)speak(q.say)
 if(!R.hp){dead(q);return}
 panel.innerHTML='<small class="'+(ok?'good':'bad')+'">'+(ok?'RESONANCE HIT':'COUNTERATTACK')+' '+(damage?' · '+(damage>0?'+':'')+damage+' HP':'')+'</small>'+(reply?'<p class=quote>“'+reply+'”</p>':'')+(j?'<div class=jinFeedback><strong>'+ (ok?'Memory restored':'Correct answer')+' · '+displayQ(q.ans,q)+'</strong>'+(!ok?'<p>Your choice · '+displayQ(ans,q)+'</p>':'')+'</div>':'')+'<div class=card>'+zh(q.say)+' '+btn('▶','speak(Q.say)','mini')+'</div><p>'+explain(q)+'</p>'+btn(j?'Farewell →':'Continue →','advance()','go')
 locked=false}
async function advance(){if(locked)return;locked=true;panel.querySelectorAll('button').forEach(b=>b.disabled=true)
 if(view==='jin'){return leaveJ()}
 if(R.idx>=R.deck.length)return finishFight()
 if((R.mon===3&&R.idx===5)||(R.boss&&R.won>0&&R.won%(R.final?16:14)===0&&R.won!==R.changed)){
 R.changed=R.won;shake();fan(2);fx.innerHTML=R.final&&R.won===64?'MIRA & PIP · ONE LAST TIME':'PHASE SHIFT';await sleep(1000*speed());fx.innerHTML=''}
 play()}
async function finishFight(){
 if(R.practice){map();return}
 if(R.afterJ){R.afterJ=false;R.jq=null;nextFoe();return}
 if(!R.counted){P.kills++;R.counted=true;award('First Blood');save()}fan(1);view='clear';hud.innerHTML='';fx.innerHTML='SIGNAL BROKEN';await sleep(550*speed());fx.innerHTML=''
 if(!R.boss&&R.mon<3){
 if(R.plan===R.mon+1||(R.plan===4&&R.mon===2)){
 if(R.plan===4){panel.innerHTML='<p>A detour through the service tunnel…</p>';await sleep(770*speed())}
 R.pending=true;R.plan=-1;R.jq=chooseJ();R.line=pick(banter);P.j.misses=0;P.j.seen++;award(hidden[0]);save();return meet()}
 nextFoe();return}
 if(!R.boss&&R.u>=4&&R.plan===0)P.j.misses++
 let a=P.best[stage]??=[0,0];a[R.mode]=Math.max(a[R.mode],R.hp);P.save=null
 award('First Victory');if(Object.keys(P.best).filter(i=>best(i)>=95).length>=5)award('Diamond Collector');if(R.hp===100)award('Perfect Survivor');if(R.boss)award(['The Unsubscribed','Iron Holiday','Debt Destroyer','Algorithm Breaker','Corporate Nightmare','World Liberator'][world]);save()
 if(R.final)return ending()
 let m=rank(R.hp);tune(R.boss?130:129);fan(m);panel.innerHTML='<div class=rise><small>'+(R.boss?'REGION LIBERATED':'DISTRICT CLEAR')+'</small><h2>'+badge(m)+medals[m]+' · '+R.hp+' HP</h2><p>'+pick(['A window lights up. Nobody receives an invoice.','Pip sends you a receipt for zero.','Someone whistles a tune that used to cost a week’s wages.'])+'</p></div>'+btn('World map →','map()','go')+' '+btn('Replay','start(stage)')}
function retreat(){save();map(world)}
function dead(q){view='dead';hud.innerHTML='';tune(128);showJ=null;locked=false;panel.innerHTML='<h2>Your resistance subscription has expired.</h2>'+zh(q.say)+'<p>'+explain(q)+'</p><nav>'+btn('Retry Stage','start(stage,true)','go')+btn('Review Mistakes','bank()')+btn('Return to World Map','map()')+'</nav>'}
async function ending(){view='ending';finalBeat=-1;tune(131);award('The Last Resonance');save();for(let s of ['Mira pulls the meter apart. The last bill curls into ash.','At the factory, Pip presses END SHIFT. A thousand little machines go home.','A tree grows through the stock exchange. The first bird moves in rent-free.','“What time is it?” Mira asks. “Ours.”']){finalBeat++;finalStart=performance.now();world=[5,1,3,0][finalBeat];panel.innerHTML='<h2 class=rise>'+s+'</h2>';await sleep(3100*speed())}
 tune(132);panel.innerHTML='<h2>THE WORLD IS FREE.<br>NOT EVERYTHING HAS A PRICE.</h2><p>Mandarin Resistance · Asteria<br>Resonance by '+esc(P.name)+' · '+P.kills+' victories · '+P.max+' best combo</p>'+btn('Adventure record','report()','go')+' '+btn('World map','map()')}

