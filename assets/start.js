'use strict';
// The primer is independent from course completion. Replaying never resets a lesson.
const FirstSteps=(()=>{
 const pairs=['正正','正反','反正','反反']
 const coins=s=>[...s].map(side=>`<span class="coin ${side==='正'?'heads':'tails'}">${side}</span>`).join('')
 const from=()=>Number.isInteger(state.warm)&&state.warm>=0&&state.warm<=3?state.warm:0
 function welcome(){
  const k=from(),wrong=lessons.filter(l=>state.quiz[l.id]===false)
  return `<div class="intro-links"><a href="#start" class="start-link">
    <span class="coin-mini" aria-hidden="true">${coins('正反')}</span>
    <span><strong>${k===3?'回看入门课与学习路线':k?'接着做抛硬币实验':'第一次学？先抛两次硬币'}</strong><small>${k===3?'已完成 3 个小问题，可随时再玩一次':k?'已通过 '+k+' 题，继续上次的进度':'从四种结果看懂概率 · 3 个小问题'}</small></span>${icons('arrow-right',19)}</a>
    ${wrong.length?`<button data-act="missed" class="miss-link">${icons('rotate-ccw',16)} 重做 ${wrong.length} 道错题</button>`:''}</div>`
 }
 const stages=[
  ['哪些结果恰好有一次正面？','每张卡都是一种完整的结果。左边是第一次，右边是第二次。点选所有符合条件的卡片。'],
  ['恰好有一次正面的概率是多少？','每种结果的机会相同。先数选中的卡，再数全部的卡。'],
  ['已知至少一次正面，两次都正面的概率呢？','现在排除“反反”。其余结果依然等可能，请在留下的卡里找“两次正面”。']
 ]
 const solved=[
  '正反和反正的顺序不同，两个都要保留。所有可能的结果放在一起叫**样本空间**，其中满足条件的一组结果就是一个**事件**。',
  '我们把“恰好一次正面”叫作事件 $A$。因为四种结果等可能，$P(A)=\\frac{2}{4}=\\frac12$。如果硬币偏向某一面，就不能直接用卡片张数算。',
  '“至少一次正面”留下了正正、正反、反正三种结果。正正占其中一种，所以答案为 $\\frac13$。**条件概率**的第一步，是找出已知信息让哪些结果退出了。'
 ]
 const wrong=[
  [],
  ['你可能把正面次数 0、1、2 当成了三个等可能的结果。看看有几张卡都只出现一次正面。','','三张有正面的卡里，正正有两次正面。“恰好一次”不包括它。'],
  ['已知有正面后，反反不再可能。分母里还要算进它吗？','','至少有一次正面，并没有说一定是第一次。反正也仍有可能。']
 ]
 function routeStart(){
  let k=from(),marks=new Set(),passed=false
  main.innerHTML=crumb([['','零基础入门']])+`<div class="start-wrap"><section class="coin-lab" aria-label="抛硬币入门实验"><div class="coin-status"><strong>零基础入门</strong><span id="coin-count"></span></div><div id="coin-stage"></div></section>
  <h2>接下来学什么？</h2><div class="course-trail">${[
   ['1.1','先把可能结果列全','第 1 章 · 从随机试验到条件概率'],
   ['2.1','用数字记录结果','第 2、3 章 · 一个量的分布、两个量的关系'],
   ['4.1','算平均，再看波动','第 4、5 章 · 期望、方差和大量试验的规律'],
   ['6.1','从一小批数据推测整体','第 6 至 11 章 · 抽样、估计、检验与数据分析'],
   ['12.1','跟踪一个量随时间的变化','第 12 至 15 章 · 随机过程与时间序列']
  ].map(([id,title,sub],i)=>`<a href="#learn/${id}"><b>${no(i+1)}</b><span>${title}<small>${sub}</small></span>${icons('arrow-right',16)}</a>`).join('')}</div>
  <details class="math-tools"><summary>求和、阶乘、导数和积分怎么读？${icons('plus')}</summary>${prose(String.raw`**求和** $\sum_{i=1}^3 i=1+2+3=6$。让下标从 1 走到 3，每走一次就把这一项加进来。

**阶乘** $4!=4\times3\times2\times1=24$。四个人排队，第一位有四种选法，第二位还剩三种，依次相乘。约定 $0!=1$。

**导数** $F'(x)$ 表示函数在这一点附近的变化快慢。斜率越大，累计概率增加越快。比如在 0 与 1 之间，$F(x)=x^2$，对应的密度是 $2x$。

**积分** $\int_a^b f(x)\,dx$ 在密度曲线里代表从 $a$ 到 $b$ 的面积。例如一块宽 2、高 0.3 的矩形，对应的概率为 $2\times0.3=0.6$。`)}</details></div>`
  const stage=$('#coin-stage')
  function render(focus=false){
   $('#coin-count').textContent=k===3?'3 题已完成':`第 ${k+1} 题，共 3 题`
   passed=false;marks=new Set()
   if(k===3){
    stage.innerHTML=`<h1 tabindex="-1">你已经会算条件概率了</h1><p>刚才有两种不同的分母。先问“哪些结果还可能出现”，再问“其中有几个符合要求”。</p>
    <div class="compare-cases"><div>所有结果中，恰好一次正面<b>${md('$\\frac24=\\frac12$')}</b></div><div>至少一次正面时，两次都正面<b>${md('$\\frac13$')}</b></div></div>
    <p>试着换一个条件。若明确知道第一次是正面，就只剩正正、正反两张卡，两次都是正面的机会又变成了一半。</p>
    <div class="row"><a class="primary" href="#learn/1.1">开始第一节 ${icons('arrow-right',16)}</a><button class="plain" data-coins="reset">再做一遍</button></div>`
   }else{
    const options=k===1?['13','12','34']:['14','13','12']
    stage.innerHTML=`<h1 tabindex="-1">${stages[k][0]}</h1><p>抛一枚公平硬币两次。正反面机会一样大，两次结果互不影响。</p>
     <div class="coin-board">${pairs.map((s,i)=>{
      const label=k===2?i===3?'已排除':'仍可能':k===1?i===1||i===2?'符合条件':'其他结果':'点选'
      const inside=`<span class="coin-duo">${coins(s)}</span><small>${label}</small>`
      return k===0?`<button data-pair="${i}" aria-pressed="false" aria-label="第一次${s[0]}面，第二次${s[1]}面">${inside}</button>`:
       `<div class="${k===2&&i===3?'excluded':k===1&&[1,2].includes(i)?'chosen':''}">${inside}</div>`
     }).join('')}</div>
     <p>${stages[k][1]}</p>
     <div class="coin-actions">${!k?'':options.map((v,j)=>`<button class="outline" data-guess="${j}">${md('$\\displaystyle\\frac{'+v[0]+'}{'+v[1]+'}$')}</button>`).join('')}</div>
     <div id="coin-note" role="status"></div>
     <div class="row"><button class="primary" data-coins="check" ${k?'hidden':''}>核对选择</button>${k?'<button class="plain" data-coins="prev">上一题</button>':''}<a href="#learn/1.1" class="plain">直接读讲义</a></div>`
   }
   if(focus)stage.querySelector('h1').focus({preventScroll:true})
  }
  function explain(ok,hint){
   $('#coin-note').className=ok?'right':'again'
   $('#coin-note').innerHTML=`<b>${ok?'答对了':'再想想'}</b>${prose(ok?solved[k]:hint)}`
   if(!ok)return
   passed=true
   state.warm=Math.max(from(),k+1);persist()
   stage.querySelectorAll('[data-pair],[data-guess]').forEach(x=>x.disabled=true)
   const next=$('[data-coins="check"]')
   next.hidden=false;next.textContent=k===2?'看两种算法的区别':'下一题'
  }
  stage.onclick=e=>{
   const b=e.target.closest('button')
   if(!b)return
   const {pair,guess,coins:act}=b.dataset
   if(pair!=null&&!passed){
    const i=Number(pair)
    if(marks.has(i))marks.delete(i);else marks.add(i)
    b.setAttribute('aria-pressed',String(marks.has(i)))
    b.querySelector('small').textContent=marks.has(i)?'✓ 已选':'点选'
    $('#coin-note').replaceChildren()
   }else if(guess!=null&&!passed){
    stage.querySelectorAll('[data-guess]').forEach(x=>{
     x.classList.toggle('chosen',x===b&&guess==='1')
     x.classList.toggle('try-again',x===b&&guess!=='1')
    })
    explain(guess==='1',wrong[k][guess])
   }else if(act==='check'&&!passed&&k===0){
    explain(marks.size===2&&marks.has(1)&&marks.has(2),marks.has(0)?'正正有两次正面，多了一次。再点一次可以取消选择。':marks.has(3)?'反反没有出现正面。再点一次可以取消选择。':marks.size?'还有一种结果，把两枚硬币调换顺序看看。':'先找一张同时有正面和反面的卡。')
   }else if(act==='reset'||act==='prev'||act==='check'&&passed){
    if(act==='reset'){state.warm=0;persist()}
    k=act==='reset'?0:k+(act==='prev'?-1:1);render(true)
    $('.coin-lab').scrollIntoView({block:'nearest'})
   }
  }
  render()
 }
 function bridge(l,inline=false){
  const {previous,symbol,meaning,example}=Bridges[l.id]
  const prev=byID(previous)
  return `<details class="bridge"><summary>${inline?'先看 '+esc(l.title)+' 的小例子':`<span>${md('$'+symbol+'$')} <em>${esc(meaning)}</em></span><small>看例子</small>`}${icons('plus',15)}</summary>
    ${prose(example)}
    <div class="bridge-foot">${inline?topicLink(l.id):`<a href="${prev?.url||'#start'}">${icons('book-open',15)} ${prev?'先补 '+esc(prev.code)+' '+esc(prev.title):'先试试抛硬币'}</a><a href="#learn/${l.id}/quiz">试一道自测 ${icons('arrow-right',14)}</a>`}</div></details>`
 }
 return {welcome,routeStart,bridge}
})()
