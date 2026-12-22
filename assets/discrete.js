// Section 2.2. Parameters are intentionally small enough to inspect individual bars.
const Discrete=(()=>{
 const choose=(n,k)=>{
  let c=1
  for(let j=1;j<=k;j++)c=c*(n-j+1)/j
  return c
 }
 const prob=['成功率 p',.1,.9,.05,.4]
 // A plot returns the displayed support, mass function, and exact population moments.
 const plots={
  bern:{controls:[prob],k:1,model:p=>[0,1,x=>x?p:1-p,p,p*(1-p)],hint:'把 p 调到 0.5，两根柱一样高。再向两侧拖，看看方差怎样变。'},
  bin:{controls:[prob,['试验次数 n',1,12,1,5]],k:2,model:(p,n)=>[0,n,x=>choose(n,x)*p**x*(1-p)**(n-x),n*p,n*p*(1-p)],hint:'固定 n，增大 p，观察最高的柱子向哪边移动。把 n 调到 1，再和上一张图比较。'},
  pois:{controls:[['窗口内平均次数 λ',.5,8,.5,2]],k:2,model:a=>[0,15,x=>{
    let v=Math.exp(-a)
    for(let j=1;j<=x;j++)v*=a/j
    return v
   },a,a,true],hint:'把 λ 从 2 调到 4，观察分布如何向右移动。均值与方差始终同步。'},
  geo:{controls:[prob],k:3,model:p=>[1,15,x=>(1-p)**(x-1)*p,1/p,(1-p)/p**2,true],hint:'比较相邻两根柱子，后一根总是前一根的 1−p 倍。成功率越小，等待通常越久。'},
  pascal:{controls:[prob,['目标成功次数 r',1,5,1,2]],k:5,model:(p,r)=>[r,r+14,x=>choose(x-1,r-1)*p**r*(1-p)**(x-r),r/p,r*(1-p)/p**2,true],hint:'把 r 调到 1，和几何分布对照。再增加 r，注意最早可以结束的时刻也在变化。'},
  hyper:{controls:[['目标数 M',0,10,1,4],['抽取数 n',1,10,1,3]],k:2,model:(m,n)=>{
    const p=m/10
    return [Math.max(0,n+m-10),Math.min(m,n),x=>choose(m,x)*choose(10-m,n-x)/choose(10,n),n*p,n*p*(1-p)*(10-n)/9]
   },hint:'固定总体 N = 10。把抽取数调到 10，只剩一根概率为 1 的柱子，方差降到 0。'},
  unif:{controls:[['起点 a',0,12,1,1],['整数个数 m',1,10,1,6]],k:5,model:(a,m)=>[a,a+m-1,()=>1/m,a+(m-1)/2,(m*m-1)/12],hint:'固定整数个数，只移动起点。均值跟着变化，所有柱高和方差都保持不变。'}
 }
 function guide(l){
  return `<div class="dist-guide"><strong>先选情境，再看分布</strong><div>${l.models.map((m,i)=>`<button data-jump="s${i+1}"><span>${m.cue}</span>${l.parts[i+1][0].split('（')[0]} ${icons('arrow-right',14)}</button>`).join('')}</div><small>前三种见教材正文，其余四种来自习题和附表。记号中 b 和 π 沿用教材，其余英文缩写为常见写法。</small></div>`
 }
 function block(m,i){
  const spec=plots[m.key]
  return `<div class="dist-panel">
  <div class="dist-sign">${md(m.sign)}<small>${m.page}</small></div>
  ${prose(m.law)}
  <div class="dist-range">${md(m.range)}</div>
  <div class="dist-moments"><div>均值 E(X) ${md(m.mean)}</div><div>方差 D(X) ${md(m.variance)}</div></div></div>
  ${prose(m.proof)}
  <figure class="dist-chart" data-dist="${m.key}">
   <div class="dist-header"><b>${m.key==='hyper'?'N = 10 · ':''}P(X = k)</b><button type="button" class="plain" data-reset-dist>${icons('rotate-ccw',15)} 恢复初值</button></div>
   <div class="dist-plot"></div>
   <div class="dist-tail"></div>
   <div class="dist-input">${spec.controls.map(([label,min,max,step,v])=>`<label><span>${label}<output>${v}</output></span><input type="range" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${label}"></label>`).join('')}</div>
   <div class="dist-values" aria-live="polite"></div>
   <figcaption>图 2.2-${i}　点选柱子读概率，读数取近似值。${spec.hint}</figcaption>
  </figure>
  ${m.cases.map(([h,q,a],j)=>`<div class="dist-case"><b>例 ${i}.${j+1}　${esc(h)}</b>${prose(q)}<details><summary><span class="when-closed">展开思路与解答</span><span class="when-open">收起解答</span> ${icons('plus',16)}</summary>${prose(a)}</details></div>`).join('')}`
 }
 function mount(el){
  const spec=plots[el.dataset.dist],inputs=[...el.querySelectorAll('input')]
  const plot=el.querySelector('.dist-plot')
  let k=spec.k
  const fmt=x=>x>0&&x<.00005?x.toExponential(2):String(+x.toFixed(4))
  function draw(){
   const params=inputs.map(t=>{
    t.parentElement.querySelector('output').value=t.value
    return +t.value
   })
   const [lo,hi,pmf,mean,variance,infinite]=spec.model(...params)
   const mass=Array.from({length:hi-lo+1},(_,i)=>pmf(lo+i))
   k=Math.min(hi,Math.max(lo,k))
   const peak=Math.max(...mass)
   const ceiling=Math.min(1,Math.ceil(peak*10)/10)
   const sum=arr=>arr.reduce((a,b)=>a+b,0)
   const tail=infinite?Math.max(0,1-sum(mass)):0
   const axis=`<div class="dist-axis"><span>${ceiling}</span><span>${fmt(ceiling/2)}</span><span>0</span></div>`
   plot.innerHTML=axis+`<div class="dist-bars">${mass.map((v,j)=>`<button type="button" data-k="${lo+j}" aria-pressed="${k===lo+j}" aria-label="X 等于 ${lo+j} 的概率为 ${fmt(v)}" title="P(X = ${lo+j}) ≈ ${fmt(v)}"><i style="height:${100*v/ceiling}%"></i><span>${lo+j}</span></button>`).join('')}</div>`
   el.querySelector('.dist-tail').textContent=infinite?'图示至 '+hi+'，右侧 P(X > '+hi+') '+(tail<.00005?'小于 0.00005':'≈ '+fmt(tail)):'横轴为取值 k，柱高之和为 1'
   const left=sum(mass.slice(0,k-lo+1)),right=sum(mass.slice(k-lo))+tail
   el.querySelector('.dist-values').innerHTML=`<span>P(X ≤ ${k})<b>${fmt(left)}</b></span><span>P(X = ${k})<b>${fmt(pmf(k))}</b></span><span>P(X ≥ ${k})<b>${fmt(right)}</b></span><small>均值 ${fmt(mean)}　 ·　 方差 ${fmt(variance)}</small>`
  }
  plot.onclick=e=>{
   const b=e.target.closest('[data-k]')
   if(!b)return
   k=+b.dataset.k
   draw()
   plot.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  inputs.forEach(t=>t.oninput=draw)
  el.querySelector('[data-reset-dist]').onclick=()=>{
   inputs.forEach(t=>t.value=t.defaultValue)
   k=spec.k
   draw()
  }
  draw()
 }
 return {guide,block,mount,plots}
})()
