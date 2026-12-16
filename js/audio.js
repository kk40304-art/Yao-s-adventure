let ac,bus,musicBus,track=-1,beat=0,timer,duck=1,playing,voiceToken=0
const samples={},chunks={},scores=Array.from({length:150},(_,n)=>{
 let seed=n*309+43,r=m=>(seed=seed*16807%2147483647)%m,scale=[[0,2,3,5,7,8,10],[0,2,4,7,9,12,14],[0,1,4,5,7,8,11],[0,3,5,6,7,10,12]][n%4],mot=Array.from({length:8},()=>r(7)),ch=[0,-r(6),r(6),-r(8)]
 return {root:47+n%9,lead:Array.from({length:32},(_,i)=>r(8)<2?-99:scale[(mot[i%8]+(i>15?r(4):0))%7]+ch[i>>3]),ch,step:125+r(75),type:['triangle','square','sine','sawtooth'][r(4)]}})
function init(){if(!window.AudioContext)return;if(!ac){ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination);musicBus=ac.createGain();musicBus.connect(bus);mix()}ac.resume()}
function mix(){if(bus)bus.gain.setTargetAtTime(S.mute?0:S.master,ac.currentTime,.04)}
function note(f,d=.18,type='sine',v=.1,delay=0,end=f,music=false){
 if(!ac)return;let a=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay
 a.type=type;a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(Math.max(1,end),t+d)
 g.gain.setValueAtTime(.00001,t);g.gain.exponentialRampToValueAtTime(Math.max(.00001,v*(music?S.music*duck:S.sfx)),t+.008);g.gain.exponentialRampToValueAtTime(.00001,t+d);a.connect(g).connect(music?musicBus:bus);a.start(t);a.stop(t+d+.01)}
function fadeMusic(){clearTimeout(timer);track=-1;if(musicBus)musicBus.gain.setTargetAtTime(.001,ac.currentTime,.11)}
function tune(id,phase=0){if(musicBus)musicBus.gain.setTargetAtTime(1,ac.currentTime,.18);if(track===id+phase/10)return;track=id+phase/10;clearTimeout(timer);beat=0;if(id<0)return
 function pulse(){let i=beat++%32,j=id===140,s=scores[id],f=n=>440*2**((n-69)/12),root=j?55:s.root,mel=j?[12,15,19,-99,22,19,18,19,12,-99,10,7,3,6,7,-99,19,22,24,27,22,-99,19,15,18,19,10,12,6,7,11,-99][i]:s.lead[i]+12,play=(n,d,t,v,end)=>note(f(root+n),d,t,v,0,f(root+(end??n)),true)
 if(mel>-50){play(mel,.44,j?'triangle':s.type,.068);if(j||phase)play(mel+12,.11,'square',.021);if(j&&i%4===0)play(mel-12,.68,'sawtooth',.035,mel-11.6)}
 if(i%4===0)play((j?[0,-5,-2,-1]:s.ch)[i>>3]-12,.48,'triangle',.17)
 if(i%4===2)play(j?3:s.ch[i>>3]+7,.14,'square',.028)
 if(!(i%(phase?2:4)))note(125,.14,'sine',.15,0,37,true)
 if(j&&i%8===6)for(let [n,l] of [[0,0],[7,.034],[14,.072],[15,.103]])note(f(root+n),.48,'triangle',.043,l,f(root+n-.18),true)
 if(j&&i%8===1)for(let h of [0,.043,.135])note(910,.041,'triangle',.043,h,310,true)
 if(j&&i%8===3)note(1570,.07,'triangle',.04,0,820,true)
 timer=setTimeout(pulse,(j?(i%2?112:212):s.step-phase*9))}
 pulse()}
function coin(){[1180,1820,2430].forEach((f,i)=>note(f,.33,'sine',.11,i*.055))}
function hit(ok,k=0){note(ok?240:175,.33,ok?'triangle':'sawtooth',.22,0,ok?880+k*150:34);note(92,.32,'square',.1,.15,30);if(ok)for(let i=0;i<=k;i++)note(450+155*i,.21,'sine',.1,.1+i*.045)}
function fan(n){[0,4,7,12,16,19,24].slice(0,n+3).forEach((v,i)=>note(330*2**(v/12),.56,'triangle',.17,i*.085))}
function stopVoice(){voiceToken++;playing?.stop();playing=null;window.speechSynthesis?.cancel();duck=1}
async function speak(z){stopVoice();if(!z||S.mute||!S.voice)return;init();let token=voiceToken,id=DB.lex[z]?.[2],n=Math.floor(id/24)
 try{if(!id||!ac)throw 0
 if(!samples[id])await(chunks[n]??=new Promise((yes,no)=>{let a=document.createElement('script');a.src='voice/'+n+'.js';a.onload=yes;a.onerror=no;document.head.append(a)}))
 if(token!==voiceToken)return
 let raw=atob(samples[id]),b=ac.createBuffer(1,raw.length,16000),dest=b.getChannelData(0)
 for(let i=0;i<raw.length;i++){let y=raw.charCodeAt(i)-128;dest[i]=Math.sign(y)*(256**(Math.abs(y)/127)-1)/255}
 let s=ac.createBufferSource(),g=ac.createGain();playing=s;s.buffer=b;s.playbackRate.value=S.slow?.8:1;g.gain.value=S.voice;s.connect(g).connect(bus);duck=.22;s.onended=()=>{if(token===voiceToken){duck=1;playing=null}};s.start()
 }catch{if(token!==voiceToken||!window.speechSynthesis)return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(z);u.lang='zh-CN';u.volume=S.master*S.voice;u.rate=S.slow?.7:1;speechSynthesis.speak(u)}}
document.addEventListener('pointerdown',()=>{init();if(track<0)tune(120)},{once:true})
