{
const ink='#244542',green='#087d70',blue='#437bb6',gray='#9db8b4',orange='#ce6a26',mist='#e4efed'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const all=(n,f)=>many(n,f).join('')
const label=(x,y,t,c=ink,a='middle',w=500,s=14)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${s}" font-weight="${w}">${t}</text>`
const line=(x,y,u,v,c=gray,w=1,d='none')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`
const dot=(x,y,r,c=green)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const curve=(points,c=green,w=2.4,f='none')=>`<path d="M${points.map(([x,y])=>x.toFixed(2)+' '+y.toFixed(2)).join('L')}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linejoin="round" stroke-linecap="round"/>`
const head=(a,b)=>label(21,25,a,ink,'start',650)+label(539,25,b,green,'end',650)
const sum=a=>a.reduce((x,y)=>x+y,0)
const mean=a=>sum(a)/a.length
const sq=x=>x*x
const fmt=(v,n=3)=>Number(v).toFixed(n)
function rng(seed){
 let x=(seed*937+5057)>>>0
 return ()=>{x=(1664525*x+1013904223)>>>0;return (x+.5)/4294967296}
}
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)
function cdf(x){
 let t=1/(1+.2316419*Math.abs(x))
 let v=phi(x)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+1.330274429*t))))
 return x===0?.5:x<0?v:1-v
}
const density=(a,b,mark,left,right,center=0)=>{
 const X=z=>280+z*58,Y=z=>195-136*Math.exp(-sq(z-center)/2)
 const plot=(a,b)=>many(141,i=>{let z=a+(b-a)*i/140;return [X(z),Y(z)]})
 const fill=(a,b,col)=>curve([[X(a),195],...plot(a,b),[X(b),195]],'none',0,col)
 return fill(-4,4,'#c4e8df')+(left?fill(-4,a,'#f7b170'):'')+(right?fill(b,4,'#f7b170'):'')+
 curve(plot(-4,4))+line(40,195,520,195)+all(9,i=>line(X(i-4),195,X(i-4),201)+label(X(i-4),220,i-4))+
 (left?line(X(a),195,X(a),58,orange,1.4,'4 4'):'')+(right?line(X(b),195,X(b),58,orange,1.4,'4 4'):'')+
 (mark===null?'':line(X(mark),195,X(mark),52,blue,2)+dot(X(mark),Y(mark),5,blue))
}
const bind=(key,title,intro,controls,draw,action)=>{LAB[key]={title,intro,controls,draw,action}}
bind('1.1','同一串硬币，两种记录','把每排硬币当作一轮试验。先读正反面的顺序，再只数每轮有几个正面。',[['试验轮数',1,4,1,3],['每轮抛掷次数',2,8,1,3],['正面概率',.1,.9,.05,.5]],(rounds,n,p,seed)=>{
 let rnd=rng(seed),total=0
 let s=head('逐次记录','正面次数')+all(4,j=>{
  let y=61+j*48,h=0
  let row=all(n,i=>{
    let x=73+i*51,a=rnd()<p
    if(j>=rounds)return dot(x,y,17,mist)
    h+=+a
    return dot(x,y,19,a?green:'#d88639')+dot(x,y,16,a?'#138d7c':'#eca558')+label(x,y+5,a?'正':'反','white','middle',700,15)
  })
  total+=h
  return row+label(23,y+5,j+1,j<rounds?ink:gray)+line(452,y-15,452,y+15,gray)+label(505,y+5,j<rounds?h+' / '+n:'·',j<rounds?green:gray,'middle',650)
 })
 return [s,`这次共出现 **${total} 个正面**。一轮有 ${2**n} 种可能的顺序，只记正面次数就剩 ${n+1} 种结果。试着找两排顺序不同、正面数相同的记录。`]
},'再抛一组')
bind('8.1','偏差有多反常','包装机标准差已知为 15 g，每次抽 9 袋。蓝线是观测结果，橙色是双侧拒绝域。',[['样本均值（g）',482,518,.5,511],['显著性水平（%）',1,10,1,5]],(x,a)=>{
 let z=(x-500)/5,c=[0,2.57583,2.32635,2.17009,2.05375,1.95996,1.88079,1.81191,1.75069,1.6954,1.64485][a]
 return [head('标准化后的样本均值','临界值 ±'+fmt(c))+density(-c,c,z,true,true),`$z=\\frac{${x}-500}{5}=${fmt(z,2)}$，在 ${a}% 水平下**${Math.abs(z)>=c?'拒绝':'不拒绝'}**均值为 500 g 的假设。右移蓝线，注意它何时穿过门槛。`]
})
bind('8.2','同样的均值差，样本越多越显著吗','固定样本均值差为 3，已知总体标准差为 10。看原假设下均值的分布怎样随样本量收窄。',[['样本量',4,100,1,36]],n=>{
 const e=10/Math.sqrt(n),X=x=>280+22*x,Y=x=>198-144/e*Math.exp(-.5*sq(x/e)),c=1.959964*e
 const pts=many(241,i=>[X(i/10-12),Y(i/10-12)])
 return [head('样本均值与假设值之差','标准误 '+fmt(e,2))+curve([[16,198],...pts,[544,198]],green,1.8,'#c2e8df')+
 line(16,198,544,198)+all(11,i=>label(X(2*i-10),221,2*i-10))+[-c,c].map(x=>line(X(x),47,X(x),198,orange,1.6,'5 5')).join('')+line(X(3),50,X(3),198,blue,2)+dot(X(3),Y(3),5,blue),`蓝线保持在 3，橙线是双侧 5% 门槛 ±${fmt(c,2)}。$z=\\frac{3}{${fmt(e,4)}}\\approx ${fmt(3/e,2)}$，${3>=c?'差异显著':'差异还不显著'}。统计显著性也受样本量影响。`]
})
bind('8.3','方差翻倍算不算异常','取 11 个独立正态观测，原假设边界方差为 4。把样本方差向右推，看卡方统计量落在哪里。',[['样本方差',.2,11,.2,6]],v=>{
 const x=2.5*v,c=18.307,X=x=>34+16.4*x,Y=x=>195-135*sq(sq(x/8))*Math.exp((8-x)/2)
 const pts=(a,b)=>many(121,i=>[X(a+(b-a)*i/120),Y(a+(b-a)*i/120)])
 return [head('χ² 分布 · 自由度 10','右侧 5% 分位点 18.307')+
 curve([[34,195],...pts(0,30),[526,195]],'none',0,'#c8e8df')+curve([[X(c),195],...pts(c,30),[526,195]],'none',0,'#f4ab6f')+
 curve(pts(0,30))+line(X(c),50,X(c),195,orange,1.4,'4 4')+line(X(x),50,X(x),195,blue,2)+dot(X(x),Y(x),5,blue)+line(34,195,526,195)+all(7,i=>label(X(i*5),218,i*5)),
 `蓝线 $Q=\\frac{10\\times ${v}}{4}=${fmt(x,2)}$，在 5% 水平下**${x>=c?'拒绝':'不拒绝'}**方差不超过 4 的假设。卡方曲线向右拖着长尾巴。`]
})
bind('8.4','把一串检验倒过来看','固定标准误为 0.25。上方是均值的 95% 置信区间，下方标出不同原假设的双侧检验结果。',[['样本均值',4.5,5.5,.05,5.2],['待检验的均值',4,6,.05,5.5]],(m,v)=>{
 const X=x=>48+(x-4)*232,c=.489990996
 let s=head('均值的置信区间','蓝点为待检验均值')+line(48,94,512,94,gray,1)+line(X(m-c),94,X(m+c),94,green,5)+dot(X(m),94,6)+line(X(v),47,X(v),183,blue,1.4,'5 4')+dot(X(v),94,6,blue)
 for(let x of [m-c,m+c])s+=line(X(x),83,X(x),105,green,3)+label(X(x),69,fmt(x,2),green)
 s+=all(41,i=>dot(X(4+i*.05),159,4,Math.abs(4+i*.05-m)<c?green:orange))+all(5,i=>label(X(4+i*.5),194,4+i*.5))+label(280,224,'橙色拒绝，绿色不拒绝')
 return [s,`假设值 ${v} 落在区间**${Math.abs(v-m)<c?'里面，所以不拒绝':'外面，所以拒绝'}**。区间里的每一个数都能通过相应检验。`]
})
bind('8.5','样本量和检验功效','右侧 Z 检验，显著性水平 5%，总体标准差 5。沿横轴读真实均值比原假设大多少。',[['样本量',5,180,1,54],['目标差异',.2,5,.1,2]],(n,d)=>{
 const prob=x=>cdf(1.644853627-x*Math.sqrt(n)/5),X=x=>49+94*x,Y=y=>197-143*y
 return [head('接受原假设的概率 · OC 曲线','功效 '+fmt((1-prob(d))*100,1)+'%')+
 all(5,i=>line(49,Y(i/4),519,Y(i/4),mist)+label(39,Y(i/4)+5,i*25+'%',ink,'end',400,12))+
 curve(many(151,i=>[X(i/30),Y(prob(i/30))]))+line(X(d),54,X(d),197,orange,1.4,'5 4')+dot(X(d),Y(prob(d)),6,orange)+all(6,i=>label(X(i),219,i)),
 `当真实差异为 ${d}，漏报概率约为 **${fmt(prob(d),4)}**。若希望漏报概率不超过 10%，按公式向上取整至少需 ${Math.ceil(sq((1.644853627+1.281551566)*5/d))} 个样本。`]
})
bind('8.6','骰子的六组频数','从点数 1 向点数 6 挪动观测次数，保持总计 120 次。虚线是公平骰子的理论频数。',[['挪动次数',0,20,1,9]],k=>{
 let v=[20-k,20,20,20,20,20+k],q=k*k/10
 return [head('观察次数','χ² = '+fmt(q,2)+'，自由度 5')+line(38,197,522,197)+all(6,i=>{
 const y=197-v[i]*3.35,x=80+i*80
 return rect(x-24,y,48,197-y,i===0||i===5?'#ec9d5c':'#56af9e',4)+label(x,y-7,v[i])+label(x,220,i+1)
 })+line(35,130,525,130,ink,1.5,'5 5'),`只有两格有偏差，$Q=\\frac{2\\times ${k}^2}{20}=${fmt(q,1)}$。5% 临界值约为 11.07，${q>=11.07?'拒绝':'不能拒绝'}等概率的假设。`]
})
bind('8.7','一尾还是两尾','固定观察值再换检验方向。橙色区域是标准正态曲线下与观察值一样极端或更极端的部分。',[['观察值 z',-3.5,3.5,.05,1.98],['方向（−1 左，0 双，1 右）',-1,1,1,0]],(z,d)=>{
 const v=d===0?2*cdf(-Math.abs(z)):cdf(-z*d)
 return [head(['左尾','双尾','右尾'][d+1]+'检验','p = '+fmt(v,5))+density(d?z:-Math.abs(z),d?z:Math.abs(z),z,d<=0,d>=0),`若事先选定此备择方向，$p\\approx ${fmt(v,5)}$，在 5% 水平下**${v<=.05?'拒绝':'不拒绝'}**原假设。`]
})
bind('9.1','把两种波动拆开','每组各有三个观测，短线是组均值，虚线是总均值。拉开组均值，或者让同组的点分得更散。',[['组均值间距',0,4,.25,2],['组内偏移',.5,3,.25,1.5]],(d,r)=>{
 const X=x=>295+x*32
 const a=6*d*d,e=6*r*r,f=3*a/e
 const s=head('三个水平的独立观测','组间平方和 '+fmt(a,2)+'　组内 '+fmt(e,2))+
 line(X(0),39,X(0),188,orange,1.5,'4 4')+all(3,i=>{
  const m=(i-1)*d,y=65+i*51
  return label(30,y+4,'ABC'[i])+line(62,y,524,y,mist,2)+line(X(m),y-15,X(m),y+15,blue,3)+all(3,j=>dot(X(m+(j-1)*r),y,6,green))
 })+line(63,199,527,199)+all(7,i=>label(X(i*2-6),219,2*i-6))
 return [s,`$F=\\frac{\\frac{${fmt(a,3)}}{2}}{\\frac{${fmt(e,3)}}{6}}\\approx ${fmt(f)}$。临界值 $F_{0.05}(2,6)\\approx5.143$，在 5% 水平下**${f>5.143?'有':'未见'}显著差异**。`]
})
bind('9.2','看两条线是否平行','两条线代表两种燃料，横轴是两台推进器。改变燃料优势和交互强度，比较哪条线在上方。',[['燃料 A 的主效应',-3,3,.5,0],['交互强度',-4,4,.5,2]],(a,d)=>{
 const Y=x=>122-10*x
 let s=head('平均射程','绿线为 A，橙线为 B')+all(5,i=>line(65,Y(i*3-6),495,Y(i*3-6),mist)+label(45,Y(i*3-6)+4,4+3*i))
 for(let i of [1,-1]){
  let col=i===1?green:orange,y=Y(i*(a-d)),z=Y(i*(a+d))
  s+=line(114,y,441,z,col,3)+dot(114,y,6,col)+dot(441,z,6,col)
 }
 s+=label(114,218,'推进器 1')+label(441,218,'推进器 2')
 return [s,`A 相对 B 的优势在两台推进器上分别为 **${2*(a-d)}** 和 **${2*(a+d)}**。${d===0?'差值相同，均值图里没有交互。':'差值变化了，存在交互模式。要判断统计显著性还需格内波动信息。'}`]
})
const demo=[2,4,3,6,7,7,9],xs=many(7,i=>i+1)
const slope=sum(xs.map((x,i)=>(x-4)*demo[i]))/28,intercept=mean(demo)-4*slope
const fit=x=>intercept+slope*x
const err=sum(demo.map((y,i)=>sq(y-fit(i+1))))
const sx=Math.sqrt(err/5)
const least=(f,band=false)=>{
 let X=x=>29+x*62,Y=y=>198-y*11.85
 let s=all(4,i=>line(48,Y(4*i),527,Y(4*i),mist)+label(33,Y(4*i)+5,i*4))
 if(band){
   for(let mode of [1,0]){
     const pts=sign=>many(121,i=>{let x=1+i/20;return [X(x),Y(fit(x)+sign*2.57058*sx*Math.sqrt(mode+1/7+sq(x-4)/28))]})
     s+=curve([...pts(1),...pts(-1).reverse()],'none',0,mode?'#cbdff2':'#83c9b8')
   }
 }
 s+=all(7,i=>{let x=i+1;return (band?'':line(X(x),Y(demo[i]),X(x),Y(f(x)),orange,2,'4 3'))+dot(X(x),Y(demo[i]),4.7,blue)+label(X(x),222,x)})
 return s+line(X(1),Y(f(1)),X(7),Y(f(7)),green,2.4)
}
bind('9.3','用手调出最小二乘直线','橙线是残差。试试把截距、斜率调到什么位置，才能让残差平方和尽量小。',[['截距',0,3,.05,1.8],['斜率',.3,1.5,.05,.65]],(a,b)=>{
 const f=x=>a+b*x,rss=sum(demo.map((y,i)=>sq(y-f(i+1))))
 return [head('观测点与拟合值','残差平方和 '+fmt(rss,2))+least(f),`你的直线为 $y=${a}+${b}x$。这组数据的最优截距约 ${fmt(intercept)}，斜率约 ${fmt(slope)}，最小残差平方和为 **${fmt(err)}**。`]
})
bind('9.4','一条弯曲的线性回归','用 1、x 和 x² 作三列，保持截距 2 不变。只调二次项系数，观察曲率怎样改变。',[['一次项系数',-1,1,.1,-.6],['二次项系数',-.25,.25,.01,.16]],(b,c)=>{
 const f=x=>2+b*x+c*x*x,X=x=>280+x*56,Y=y=>123-(y-2)*9
 return [head('两个解释变量 x、x²','截距 = 2')+all(5,i=>line(50,Y(4*i-6),510,Y(4*i-6),mist)+label(31,Y(4*i-6)+5,4*i-6))+line(X(0),43,X(0),202,gray)+line(46,Y(0),514,Y(0),gray)+curve(many(161,i=>[X(i/20-4),Y(f(i/20-4))]))+all(9,i=>dot(X(i-4),Y(f(i-4)),4.5,green)+label(X(i-4),222,i-4)),`把 $x=3$ 代入，拟合值为 $2+3\\times(${b})+9\\times(${c})=${fmt(f(3),2)}$。${c?'图是曲线，模型对系数依然线性。':'二次项消失，回到直线。'}`]
})
bind('9.5','新观测的区间为什么宽','绿色是各点均值的 95% 置信区间，蓝色是单次观测的 95% 预测区间。移动橙线，比较两个区间的半宽。',[['预测位置',1,7,.1,4]],x=>{
 const h=1/7+sq(x-4)/28,t=2.57058*sx
 return [head('区间在样本中心最窄','预测值 '+fmt(fit(x),2))+least(fit,true)+line(29+x*62,45,29+x*62,197,orange,1.8,'5 4'),
 `基于 7 个观测，残差自由度为 5。此处均值区间的半宽约为 **${fmt(t*Math.sqrt(h))}**，新观测区间的半宽约为 **${fmt(t*Math.sqrt(1+h))}**。`]
})
bind('16.1','传两次，错几次','每次传输独立地以概率 p 把 0 与 1 互换。从 0 出发，比较四条路径的概率。',[['翻转概率 p',0,1,.02,.1]],p=>{
 const q=1-p,vs=[q*q,q*p,p*q,p*p]
 return [head('发送 → 中转 → 接收','最终出错 '+fmt(2*p*q,4))+
 all(4,i=>label(26,64+i*46,['0 → 0 → 0','0 → 0 → 1','0 → 1 → 1','0 → 1 → 0'][i],ink,'start')+rect(137,50+i*46,309,18,mist,4)+rect(137,50+i*46,vs[i]*309,18,i===1||i===2?orange:green,4)+label(529,64+i*46,fmt(vs[i],4),ink,'end')),
 `橙色两条路径都只翻转了一次。若 $p=1$，每次都会翻转，经过两次反而一定回到原值。`]
})
bind('16.2','把均匀数变成等待时间','从纵轴上的均匀数 u 水平走到分布函数，再向下读等待时间。',[['均匀数 u',.01,.99,.01,.55],['尺度 θ',.5,3,.1,1.5]],(u,k)=>{
 const X=x=>50+x*33,Y=y=>201-151*y,x=-k*Math.log(1-u)
 return [head('指数分布的逆变换','等待时间 '+fmt(x))+
 all(5,i=>line(50,Y(i/4),512,Y(i/4),mist)+label(42,Y(i/4)+4,i/4,ink,'end'))+
 line(50,46,50,201)+line(50,201,518,201)+curve(many(141,i=>[X(i/10),Y(1-Math.exp(-i/(10*k)))]))+
 line(50,Y(u),X(x),Y(u),orange,2,'5 3')+line(X(x),Y(u),X(x),201,orange,2,'5 3')+dot(X(x),Y(u),5,orange)+all(8,i=>label(X(i*2),222,i*2)),
 `代入 $x=-${k}\\ln(1-${u})\\approx ${fmt(x)}$。当 u 接近 1 时，横坐标增长很快，这正是指数等待时间的右尾。`]
})
bind('16.3','用落点估计圆周率','在单位正方形内均匀撒点，绿色点落在四分之一圆内。增加点数，观察估计值。',[['落点个数',50,3000,50,500]],(n,seed)=>{
 const random=rng(seed);let hit=0
 const cloud=all(n,()=>{let x=random(),y=random(),a=x*x+y*y<=1;hit+=+a;return dot(26+188*x,214-188*y,n>1000?1.1:1.8,a?green:orange)})
 return [rect(26,26,188,188,'#fbe5d3')+`<path d="M26 26 A188 188 0 0 1 214 214 H26Z" fill="#d6eee9" stroke="${green}"/>`+cloud+
 label(262,57,'圆内落点',ink,'start')+label(262,89,hit+' / '+n,green,'start',650,23)+line(262,113,516,113)+label(262,148,'圆周率估计值',ink,'start')+label(262,190,fmt(4*hit/n,5),ink,'start',700,30),
 `估计值 $4\\times \\frac{${hit}}{${n}}=${fmt(4*hit/n,5)}$，与 $\\pi$ 相差约 ${fmt(Math.abs(4*hit/n-Math.PI),5)}。重抽后误差可能变大，也可能变小。`]
},'重新撒点')
bind('16.4','等到第几次成功','每次试验独立，成功概率 p 固定。柱高是第 r 次成功恰好落在第 k 次试验的概率。',[['目标成功次数 r',1,5,1,2],['成功概率 p',.2,.9,.05,.5]],(r,p)=>{
 let v=p**r,vs=many(26,i=>{let k=i+1;if(k<r)return 0;if(k>r)v*=((k-1)/(k-r))*(1-p);return v})
 let m=Math.max(...vs)
 return [head('负二项分布 · 橙线为均值','最高柱概率 '+fmt(m,4))+
 line(37,192,521,192)+all(vs.length,i=>rect(45+i*18,192-133*vs[i]/m,14,133*vs[i]/m,green,2)+(i%2===0?label(52+i*18,215,i+1):''))+line(52+(r/p-1)*18,52,52+(r/p-1)*18,195,orange,2,'5 3'),
 `平均要试 $\\frac{r}{p}=${fmt(r/p,2)}$ 次。图中只画前 26 次，还有约 ${fmt(Math.max(0,1-sum(vs))*100,2)}% 的概率需要更久。把 r 调为 1 试试。`]
})
bind('16.5','标准正态表，查的是哪一侧','绿色为左侧累积概率，橙色为右侧尾概率。调整 z，观察同一列数值的两种读法。',[['标准分数 z',-3.49,3.49,.01,1.96]],z=>[
 head('左侧 Φ(z) = '+fmt(cdf(z),4),'右侧 1 − Φ(z) = '+fmt(cdf(-z),4))+density(0,z,null,false,true),
 `按绝对值查 **${Math.floor(Math.round(Math.abs(z)*100)/10)/10} 行、${fmt((Math.round(Math.abs(z)*100)%10)/100,2)} 列**，得 ${fmt(cdf(Math.abs(z)),4)}。${z<0?'负值还要用 1 减去该数。':'这就是所需的累积概率。'}`])
}
