const U=DB.units,all=U.flatMap(a=>a.words),pick=a=>a[Math.floor(Math.random()*a.length)],types=['Vocabulary','Antonyms','Translation','Reading','Vocabulary Cloze']
const byWord=new Map(all.map(w=>[w.z,w])),byKey=new Map(all.map(w=>[w.key,w]))
const ambiguous=new Set(all.filter(w=>byWord.get(w.z)!==w).map(w=>w.z))
function displayQ(t,q){return zh(t,S.py,q.word===t?byKey.get(q.wordId)?.py:null)}
function shuffle(a){a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function six(ans,pool){let a=[...new Set([ans,...pool])].slice(0,6);if(a.length!==6)throw Error(ans);return shuffle(a)}
function accepted(q,ans){
 let s=q.ans
 if(q.u===4)return ans===s.replace('除了中文我','我除了中文')
 if(q.u===16)return ans===s.replace('的話就通知我','的話通知我')
 if(q.u===18)return ans===s.replace('我帶了','我帶')
 if(q.u===21)return ans===s.replace(/^因為(.+)我才/,'我因為$1才')
 if(q.u===26)return ans===s.replace(/^(.+)到底在/,'到底$1在')
 return false
}
function usageId(q){return q.wordId||(q.word?U[q.u-1]?.words.find(v=>v.z===q.word)?.key:null)||key(q)}
function makeQ(a,k,x){
 let q={u:a.id,k},pool=[],v=x||pick(a.words)
 if(k===0||k===4){
 let zh=k===4||Math.random()<.5,field=zh?'z':'en',others=a.words.filter(w=>w.z!==v.z&&w.en!==v.en)
 q.word=v.z;q.wordId=v.key;if(k===0&&!zh&&ambiguous.has(v.z))q.hint=v.collocation
 if(k===0&&!zh&&['走','過','下','地','早','著','當'].includes(v.z))q.hint=v.collocation
 q.ask=k===4?v.cl:zh?v.en:v.z;q.ans=v[field];q.say=k===4?v.full:v.py?v.collocation:v.z;q.help=v.z+' means “'+v.en+'”. '+(k===4?''+v.reason:'')
 pool=shuffle(v.near).map(z=>byWord.get(z)).filter(w=>w&&w.en!==v.en&&w.z!==v.z).map(w=>w[field])
 if(new Set(pool).size<5)pool.push(...shuffle(others).map(w=>w[field]),...shuffle(all).filter(w=>w.en!==v.en&&w.z!==v.z).map(w=>w[field]))}
 if(k===1){let [z,b,en]=x||pick(DB.pairs);q.ask=z;q.ans=b;q.say=z+'，'+b;q.help='The opposite of '+en+' ('+z+') is '+b+'.';q.hint=en.replaceAll('_',' ')+' · extra practice';pool=shuffle(DB.pairs.map(v=>v[1])).filter(v=>v!==z)}
 if(k===2){let g=x||pick(a.grammar);q.ask=g.en;q.say=g.full;q.ans=g.tok.join('');q.help=g.rule||a.rule;q.pattern=g.pattern||a.formula;q.opts=shuffle([...g.tok,...shuffle(['了','沒','過','也','才','就','在','的','是'].filter(w=>!g.tok.includes(w))).slice(0,2)]);return q}
 if(k===3){let [p,i]=x||[pick(a.passages),Math.floor(Math.random()*5)];q.body=p.body;q.ask=p.q[i];q.ans=q.say=p.ans[i];q.help=p.hints[i];pool=shuffle(p.choices[i])}
 q.opts=six(q.ans,pool);return q}
function key(q){return [q.u,q.k,q.ask,q.body||''].join(':')}
function usage(q){return P.exposure?.[q.wordId||key(q)]?.n||0}
function priority(q){let e=P.errors[key(q)];return e&&e.run<3?1:0}
function deck(){
 let a=U[R.u-1],order=list=>shuffle(list).sort((x,y)=>priority(y)-priority(x)||usage(x)-usage(y))
 if(!R.boss){let k=R.mon
 if(k===3)return a.passages.flatMap(p=>p.q.map((_,i)=>makeQ(a,3,[p,i])))
 let items=[a.words,shuffle(DB.pairs).sort((x,y)=>+a.words.some(v=>y.includes(v.z))-+a.words.some(v=>x.includes(v.z))),a.grammar][k]
 let sorted=order(items.map(v=>makeQ(a,k,v)))
 if(k===2){let seen=new Set(),oneEach=sorted.filter(q=>{if(seen.has(q.pattern))return false;seen.add(q.pattern);return true})
 return oneEach.concat(sorted.filter(q=>!oneEach.includes(q))).slice(0,Math.max(5,oneEach.length))}
 return sorted.slice(0,k===1?5:6)}
 let scope=R.final?U:U.slice(R.u-5,R.u),count=R.final?81:40,qs=[]
 for(let i=0;i<count;i++){let b=scope[i%scope.length],k=R.final?(i<16?i%2:i<32?2:i<48?3:i%4):Math.floor(i/5)%4
 let opts=Array.from({length:6},()=>makeQ(b,k));qs.push(order(opts).find(q=>!qs.some(other=>key(q)===key(other)))||opts[0])}
 return R.final?qs:shuffle(qs)}
function textOf(t){return S.trad?t:DB.lex[t]?.[0]||t}
function zh(t,py=S.py,pron=null){let e=DB.lex[t];if(!e)return esc(t)
 return '<span class=zh>'+esc(textOf(t)).replace('_','＿＿')+(py?'<i>'+esc(pron||e[1]).replace('_','＿')+'</i>':'')+'</span>'}
function explain(q){return esc(q.help).replace(/[一-鿿]+/g,z=>esc(textOf(z)))}
function askHTML(q){return (q.body?'<article>'+btn('▶ Read','speak(Q.body)','mini')+' '+zh(q.body,S.readPy&&S.py)+'</article>':'')+'<div class=prompt>'+displayQ(q.ask,q)+(q.hint?'<br><small>'+zh(q.hint)+'</small>':'')+'</div>'}
let chosen=[],drag=null
function renderQuestion(){
 if(!Q)return;let j=view==='jin',q=Q,k=q.k
 updateHUD()
 panel.innerHTML='<div class=row><small>'+(j?'MEMORY CHALLENGE! · '+zh(U[q.u-1].title):types[k].toUpperCase()+' · '+(R.idx+1)+' / '+R.deck.length)+' </small><small>'+ (j?'THE FORTUNE MACHINE · '+R.hp+' HP':view==='review'?'MEMORY REALM':'COMBO × '+R.combo)+'</small></div>'+askHTML(q)+
 (k===2?'<div id=tiles></div>':'<div class="grid answers">'+q.opts.map((v,i)=>btn(displayQ(v,q),'answer('+i+')')).join('')+'</div>')+
 '<div class=row>'+(DB.lex[q.ask]&&k!==4?btn('▶ Prompt','speak(Q.word===Q.ask&&byKey.get(Q.wordId)?.py?Q.say:Q.ask)','mini'):'')+(q.opts.some(x=>DB.lex[x])?btn('▶ Listen to choices','listen()','mini'):'')+(!j?btn('Save & leave','retreat()','mini'):'')+'</div>'
 if(k===2)tiles()}
function listen(){pop('Pronunciation',Q.opts.filter(x=>DB.lex[x]).map((x,i)=>btn('▶ '+displayQ(x,Q),'speak(Q.opts['+Q.opts.indexOf(x)+'])')).join(' '))}
let touchHandled=false
document.addEventListener('pointerdown',()=>touchHandled=false,true)
document.addEventListener('click',e=>{if(touchHandled&&e.detail>0){e.preventDefault();e.stopImmediatePropagation();touchHandled=false}},true)
function tiles(){let el=$('tiles');if(!el)return
 function tile(i){return '<button data-n="'+i+'" onclick="moveTile('+i+')" >'+zh(Q.opts[i])+'</button>'}
 el.innerHTML='<div class="tiles tray">'+(chosen.map(tile).join('')||'Build your answer here')+'</div><div class=tiles>'+Q.opts.map((v,i)=>chosen.includes(i)?'':tile(i)).join('')+'</div><div class=row>'+btn('Clear','chosen=[];tiles()')+btn('Confirm','answer(-1)','go')+'</div>'
 el.querySelectorAll('.row button').forEach(b=>b.onpointerup=e=>{
  if(e.pointerType==='touch'&&e.isPrimary&&document.elementFromPoint(e.clientX,e.clientY)===b){
   touchHandled=true;b.click()
  }
 })
 el.querySelectorAll('[data-n]').forEach(b=>{
  b.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return
   drag={i:+b.dataset.n,x:e.clientX,y:e.clientY,id:e.pointerId}
   b.setPointerCapture(e.pointerId)
  }
  b.onpointermove=m=>{
   if(!drag||m.pointerId!==drag.id)return
   b.style.transform='translate('+(m.clientX-drag.x)+'px,'+(m.clientY-drag.y)+'px)'
   b.style.position='relative';b.style.zIndex=3
  }
  b.onpointercancel=()=>{drag=null;b.removeAttribute('style')}
  b.onpointerup=m=>{
   if(!drag||m.pointerId!==drag.id)return
   let d=drag;drag=null;b.removeAttribute('style')
   if(m.pointerType==='touch')touchHandled=true
   if(Math.hypot(m.clientX-d.x,m.clientY-d.y)<9){if(m.pointerType==='touch')moveTile(d.i);return}
   m.preventDefault()
   b.style.pointerEvents='none'
   let dst=document.elementFromPoint(m.clientX,m.clientY),n=dst?.closest('[data-n]')
   let ix=chosen.indexOf(d.i)
   if(dst?.closest('.tray')){
     let target=n?chosen.indexOf(+n.dataset.n):chosen.length
     if(n&&m.clientX>n.getBoundingClientRect().left+n.offsetWidth/2)target++
     if(ix>=0){chosen.splice(ix,1);if(ix<target)target--}
     chosen.splice(target,0,d.i)
   }else if(ix>=0&&dst?.closest('.tiles'))chosen.splice(ix,1)
   note(530,.11);tiles()
  }
 })
}
function moveTile(i){if(locked)return;note(530,.11);chosen.includes(i)?chosen.splice(chosen.indexOf(i),1):chosen.push(i);tiles()}
