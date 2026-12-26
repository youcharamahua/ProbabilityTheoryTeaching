// Run with local Node.js. No network, npm or build step required.
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict')
process.chdir(path.join(__dirname,'..'))
const katex=require('../vendor/katex.min.js')
const ctx={CH:{},HW:{},LAB:{}}, {CH,HW,LAB}=ctx
const chapters=[
 [1,2,5,9,15,21],[30,32,38,42,50],[61,65,69,74,77],[91,101,108,112],[121,123],
 [131,133,139],[151,158,160,163,166,170,171],[181,186,191,195,197,202,210],
 [221,231,241,255,261],[267,273,277],[283,285,286,288,293,296,305],[308,309,315],
 [323,327,330],[337,339,345,347],[357,358,364,374],[375,387,390,394,397]]
const js=fs.readdirSync('data').filter(x=>x.endsWith('.js'))
for(let f of js)vm.runInNewContext(fs.readFileSync('data/'+f,'utf8'),ctx,{filename:f})
const index=fs.readFileSync('index.html','utf8')
const sizes=JSON.parse(fs.readFileSync('tests/coverage.json','utf8'))
assert.equal(sizes.length,16)
assert.equal(sizes.reduce((a,b)=>a+b),375)
assert.equal(Object.keys(HW).length,16)
const spans=[[25,29],[55,60],[86,90],[115,120],[128,130],[149,150],[176,180],[215,220],[261,266],[280,282],[307,307],[321,322],[335,336],[354,356],[374,374],[375,386]]
const exercises=sizes.map((n,i)=>Array.from({length:n},(_,k)=>k+1))
const fail=[],math=new Set()
let eqs=0,words=0,checks=0
function check(s,who){
 if(Array.isArray(s))return s.forEach(x=>check(x,who))
 if(s&&typeof s==='object')return Object.entries(s).forEach(([k,v])=>{check(k,who);check(v,who)})
 if(typeof s!=='string')return
 let raw=s.replace(/(\${1,2})([^$]+?)\1/g,(_,t,eq)=>{
  eqs++;math.add(eq)
  if(/[\/÷／]|\\div\b/.test(eq))fail.push([who,eq,'use a stacked fraction'])
  try{katex.renderToString(eq.trim(),{throwOnError:true,displayMode:t==='$$',strict:'ignore'})}
  catch(err){fail.push([who,eq,err.message])}
  return ''
 })
 if(raw.includes('$')||/[\x00-\x08\x0b-\x1f]/.test(raw))fail.push([who,raw,'check literal characters'])
}
const ids=[]
const {Bridges,QuizHints}=vm.runInNewContext(['bridges','hints'].map(n=>fs.readFileSync('data/'+n+'.js','utf8')).join('\n')+'\n;({Bridges,QuizHints})')
chapters.forEach((pages,n)=>{
 const c=n+1,x=CH[c]
 assert.deepEqual(Array.from(x,l=>l.page),pages)
 x.forEach((l,i)=>{
  const id=c+'.'+(i+1)
  const rec=Bridges[id],feedback=QuizHints[id]
  assert(rec?.symbol&&rec.meaning&&rec.example&&(!rec.previous?id==='1.1':ids.includes(rec.previous)),id)
  assert(feedback?.length===l.quiz[1].length-1&&feedback.every(Boolean)&&new Set(feedback).size===feedback.length,id)
  check(['$'+rec.symbol+'$',rec.example,...feedback],id+' starter')
  ids.push(id);words+=Object.keys(l.terms).length
  assert(l.lead&&l.parts.length>=2&&l.parts.every(p=>p.length===2&&p.every(Boolean))&&l.example&&l.tip&&l.title&&l.quiz.length===4&&l.quiz[1][l.quiz[2]]&&l.quiz[3]&&Object.keys(l.terms).length,id)
  check(l,id)
 })
})
assert.equal(Object.keys(Bridges).length,ids.length)
assert.equal(Object.keys(QuizHints).length,ids.length)
exercises.forEach((set,i)=>{
 const c=i+1,hw=HW[c]
 assert(index.includes('data/hw'+c+'.js'))
 assert.deepEqual(Array.from(hw,t=>t.n),set)
 for(const q of hw){
  let id=c+'-'+q.n
  assert(q.question && q.page>=spans[i][0]&&q.page<=spans[i][1],id)
  assert(q.n===1||q.page>=hw[q.n-2].page,id)
  assert(q.refs.length&&q.refs.every(x=>ids.includes(x))&&q.tags.length&&q.title&&q.law&&q.idea&&q.steps.length>=4&&q.steps.every(s=>s.trim())&&q.answer&&q.check,id)
  check(q,id)
 }
})
console.log('Derivation steps',Object.values(HW).flat().reduce((n,q)=>n+q.steps.length,0))
const base=eqs
const formulas=vm.runInNewContext(fs.readFileSync('assets/formulas.js','utf8')+'\nFORMULAS')
for(const [id,name,eq,use] of formulas){
 assert(ids.includes(id)&&name&&eq&&use,id)
 check('$$'+eq+'$$','formula '+id+' '+name)
}
console.log('Reference cards',formulas.length)
for(let [id,x] of Object.entries(LAB)){
 assert(ids.includes(id)&&x.title&&x.intro&&x.controls&&x.draw,id)
 check(x,id)
 const vals=x.controls.map(c=>[c[4],c[1],c[2]])
 const choices=vals.reduce((a,vs)=>a.flatMap(t=>vs.map(v=>[...t,v])),[[]])
 for(const [i,params] of choices.entries()){
  const [svg,txt]=x.draw(...params,i+1)
  if(!svg||!txt||/NaN|Infinity|undefined/.test(svg+txt))fail.push([id,params,'invalid lab'])
  check(txt,id)
  checks++
 }
}
console.log({lessons:ids.length,terms:words,exercises:exercises.flat().length,equations:base,labs:Object.keys(LAB).length,settings:checks,allEquations:eqs,uniqueEquations:math.size})
if(fail.length){console.error(fail.slice(0,20));process.exitCode=1}
const missing=ids.filter(id=>!LAB[id])
const plots=vm.runInNewContext(fs.readFileSync('assets/discrete.js','utf8')+'\nDiscrete.plots')
const models=CH[2][1].models
assert.equal(models.length,7)
let distChecks=0
for(const m of models){
 assert.equal(m.cases.length,2)
 const spec=plots[m.key]
 const grid=spec.controls.reduce((sets,[,a,b,h])=>sets.flatMap(s=>
  Array.from({length:Math.round((b-a)/h)+1},(_,i)=>s.concat(+(a+i*h).toFixed(4)))),[[]])
 for(const args of grid){
  const [lo,hi,pmf,mean,variance,infinite]=spec.model(...args)
  let sum=0,ex=0,v=0
  for(let k=lo;k<=(infinite?800:hi);k++){
   const p=pmf(k)
   assert(p>=0&&p<=1)
   sum+=p
   ex+=k*p
   v+=(k-mean)**2*p
  }
  assert(Math.abs(sum-1)<1e-10&&Math.abs(ex-mean)<1e-9&&Math.abs(v-variance)<1e-8,m.key+' '+args)
  distChecks++
 }
}
console.log('Section 2.2 probability and moment checks',distChecks)
if(missing.length){console.error('Missing labs',missing);process.exitCode=1}
const pages=['index.html']
const taskIds=exercises.flatMap((qs,i)=>qs.map(n=>(i+1)+'-'+n))
let links=0
for(const page of pages){
 const html=fs.readFileSync(page,'utf8')
 for(const link of html.matchAll(/(?:href|src)="([^"]+)"/g)){
   const [file,hash]=link[1].split('#')
   if(file)assert(fs.existsSync(file),file)
   if(hash?.startsWith('learn/'))assert(ids.includes(hash.slice(6)),hash)
   if(hash?.startsWith('task/'))assert(taskIds.includes(hash.slice(5)),hash)
   if(!file&&hash)assert(html.includes('id="'+hash+'"'),hash)
   links++
 }
}
console.log('Local resource and navigation references',links)
