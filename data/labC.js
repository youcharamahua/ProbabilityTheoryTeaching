{
// Shared SVG plotting helpers. Geometry is in a 560 × 240 viewBox.
const ink='#244542', muted='#557570',grid='#cddfda',gray='#93aba7',teal='#087d70',blue='#497eb2',orange='#e49044',rust='#a65419';
const line=(x,y,x2,y2,c=gray,w=1,d='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`;
const rect=(x,y,w,h,c,o=1,rx=0)=>`<rect x="${x}" y="${y}" width="${Math.max(w,0)}" height="${Math.max(h,0)}" rx="${rx}" fill="${c}" opacity="${o}"/>`;
const dot=(x,y,r,c=teal,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const txt=(x,y,t,c=ink,a='middle',sz=14,b=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${sz}" font-weight="${b}" font-family="system-ui, sans-serif">${t}</text>`;
const path=(points,c=teal,w=2.4,fill='none',o=1)=>`<path d="M${points.map(p=>p.map(z=>z.toFixed(2)).join(',')).join('L')}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const head=(a,b)=>txt(22,23,a,ink,'start',14,650)+txt(538,23,b,teal,'end',14,650);
const map=(a,b,c,d)=>x=>c+(d-c)*(x-a)/(b-a);
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const points=(a,b,x,y,f,n=160)=>seq(n+1,i=>{const t=a+(b-a)*i/n;return [x(t),y(f(t))]});
const trace=(a,b,x,y,f,c=teal,w=2.4)=>path(points(a,b,x,y,f),c,w);
const shade=(a,b,x,y,f,c=teal,o=.17)=>path([[x(a),y(0)],...points(a,b,x,y,f),[x(b),y(0)]],'none',0,c,o);
const ticks=(vals,x,y=202)=>line(x(vals[0]),y,x(vals.at(-1)),y)+vals.map(v=>line(x(v),y,x(v),y+5)+txt(x(v),y+22,v,muted)).join('');
const rng=seed=>{let n=(1+seed)>>>0;n=Math.imul(n^(n>>>16),0x7feb352d);n=Math.imul(n^(n>>>15),0x846ca68b);n=(n^(n>>>16))>>>0;return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)+.5)/4294967296};
const normal=rand=>Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand());
const phi=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
const Phi=x=>{const t=1/(1+.2316419*Math.abs(x)),q=phi(x)*t*(.319381530+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return x>=0?1-q:q};
const f=(x,d=2)=>x.toFixed(d);
const pct=x=>x>0&&x<.0005?'不足 0.05%':x>.9995&&x<1?'超过 99.95%':f(x*100,1)+'%';
const sum=a=>a.reduce((s,z)=>s+z,0);
const quant=(a,p)=>{const t=a.length*p;return Number.isInteger(t)?(a[t-1]+a[t])/2:a[Math.floor(t)]};
LAB['4.1']={
 title:'一张抽奖券的公平价格',intro:'调中奖率和奖金。横条的长度代表概率，看看票价越过哪一点时，长期净收益转负。',controls:[['中奖率（%）',0,100,1,30],['奖金（元）',5,50,1,20],['票价（元）',0,20,1,5]],
 draw(p,b,c){
  const q=p/100,e=q*b;
  let g=head('每次抽奖 · 两种结果',`平均奖金  ${f(e)} 元`);
  g+=txt(40,57,`中奖  ${p}%`,teal,'start')+txt(520,57,`未中奖  ${100-p}%`,muted,'end');
  g+=rect(40,68,480,24,grid)+rect(40,68,480*q,24,teal);
  g+=txt(40,135,'平均奖金',teal,'start')+rect(133,122,385,14,grid,.45,4)+rect(133,122,e*7.7,14,teal,1,4);
  g+=txt(40,168,'单张票价',rust,'start')+rect(133,155,385,14,grid,.45,4)+rect(133,155,c*7.7,14,orange,1,4);
  g+=ticks([0,10,20,30,40,50],map(0,50,133,518),194)+txt(40,214,'单位 · 元',muted,'start');
  return [g,`按概率加权，平均每次奖金 $${f(q)}\\times ${b}=${f(e)}$ 元。净收益期望为 **${f(e-c)} 元**。按期望定价，公平票价为 ${f(e)} 元。`];
 }
};
LAB['4.2']={
 title:'均值不变，波动能有多大',intro:'观察两条均值都为 0 的正态曲线。调节绿色分布的标准差，比较固定容差内的面积与切比雪夫下界。',controls:[['标准差',0.5,2.5,.1,1.4],['容差',0.5,4,.1,2]],
 draw(s,t){
  const x=map(-5,5,37,523),y=map(0,Math.max(1,1/s)*.4,202,48),pdf=z=>phi(z/s)/s;
  const prob=2*Phi(t/s)-1,bound=Math.max(0,1-s*s/t**2);
  let g=head('蓝线 · 标准正态',`绿色区域概率  ${pct(prob)}`);
  g+=ticks([-5,-4,-3,-2,-1,0,1,2,3,4,5],x)+line(x(0),40,x(0),202,grid,1,'3 4');
  g+=shade(-t,t,x,y,pdf)+trace(-5,5,x,y,phi,blue,1.8)+trace(-5,5,x,y,pdf);
  for(const u of [-t,t])g+=line(x(u),202,x(u),y(pdf(u)),orange,1.7,'4 3')+dot(x(u),y(pdf(u)),3.8,orange);
  return [g,`当前方差 **${f(s*s)}**。正态模型下 $P(|X|<${f(t,1)})$ 约为 **${pct(prob)}**。若只知道均值和方差，切比雪夫下界（至少取 0）为 **${pct(bound)}**。`];
 }
};
LAB['4.3']={
 title:'相关系数与最佳预测直线',intro:'拖动总体相关系数，再换一批观察点。橙线给出用 X 预测 Y 的最佳直线，观察点到直线的距离。',controls:[['相关系数',-1,1,.05,.65]],action:'换一批点',
 draw(r,seed){
  const rand=rng(seed),x=map(-3,3,56,504),y=map(-3,3,205,39),h=Math.sqrt(1-r*r);
  let g=head('二维正态 · 180 对观测',`总体 ρ = ${f(r)}`);
  for(let i=-3;i<=3;i++)g+=line(x(i),39,x(i),205,i?grid:gray)+line(56,y(i),504,y(i),i?grid:gray)+txt(x(i),225,i,muted)+txt(40,y(i)+5,i,muted,'end');
  for(let i=0;i<180;i++){
    const a=normal(rand),b=r*a+h*normal(rand);
    if(Math.abs(a)<=3&&Math.abs(b)<=3)g+=dot(x(a),y(b),3.1,teal,.58);
  }
  g+=line(x(-3),y(-3*r),x(3),y(3*r),orange,2.7)+txt(527,y(0)+5,'X')+txt(14,y(0)+5,'Y',ink);
  return [g,`横轴 $X$、纵轴 $Y$ 均为标准正态。最佳线性预测为 $\\hat Y=${f(r)}X$，最小均方误差 $1-\\rho^2=${f(1-r*r,4)}$。图中只显示两个坐标均在 $[-3,3]$ 内的点。`];
 }
};
LAB['4.4']={
 title:'协方差矩阵怎样改变等密度线',intro:'改变两个标准差和相关系数，比较椭圆沿横纵轴的宽度、倾斜方向与面积。',controls:[['横向标准差',.5,2,.1,1.4],['纵向标准差',.5,2,.1,.9],['相关系数',-.95,.95,.05,.6]],
 draw(a,b,r){
  const d=a*b*r,z=Math.sqrt(1-r*r),x=t=>150+21*t,y=t=>130-21*t;
  let g=head('二维正态 · 等密度线','横纵坐标等比例');
  for(let i=-4;i<=4;i+=2)g+=line(x(i),y(-4),x(i),y(4),i?grid:gray)+line(x(-4),y(i),x(4),y(i),i?grid:gray)+txt(x(i),233,i,muted)+txt(52,y(i)+5,i,muted,'end');
  for(const k of [2,1.5,1,.5])g+=path(seq(121,i=>{let t=i*Math.PI/60;return [x(k*a*Math.cos(t)),y(k*b*(r*Math.cos(t)+z*Math.sin(t)))]}),teal,1.5,'#087d7017');
  g+=dot(150,130,3.5,orange)+line(274,44,274,216,grid)+txt(402,64,'协方差矩阵 C');
  for(const i of [0,1])for(const j of [0,1]){
    const u=317+j*88,v=81+i*48;
    g+=rect(u,v,83,43,i===j?teal:orange,.11,5)+txt(u+41.5,v+27,f(i===j?(i?b*b:a*a):d,3),i===j?teal:rust,'middle',15,650);
  }
  g+=txt(402,208,`det C = ${f(a*a*b*b*z*z,3)}`,ink);
  return [g,`对角线是方差，另两格都为 $\\rho\\sigma_1\\sigma_2=${f(d,3)}$。固定两个标准差时，相关系数绝对值越接近 1，椭圆越扁，行列式越接近 0。`];
 }
};
LAB['5.1']={
 title:'一枚硬币的三条频率轨迹',intro:'先把试验次数调小，再逐渐拉大。三组试验彼此独立，浅绿色带表示真实概率上下 0.05 的容差。',controls:[['正面概率（%）',10,90,5,50],['试验次数',20,2000,20,500]],action:'重新抛掷',
 draw(p,n,seed){
  const q=p/100,x=map(1,n,57,519),y=map(0,1,204,41),end=[];
  let g=head('累计正面频率',`真实概率  ${f(q)}`);
  for(let i=0;i<=4;i++)g+=line(57,y(i/4),519,y(i/4),grid)+txt(48,y(i/4)+5,f(i/4),muted,'end');
  g+=rect(57,y(q+.05),462,16.3,teal,.14)+line(57,y(q),519,y(q),ink,1.15,'4 4');
  for(const [j,c] of [blue,orange,teal].entries()){
    let k=0,rand=rng(7*seed+j);
    const a=seq(n,i=>{k+=Number(rand()<q);return [x(i+1),y(k/(i+1))]});
    g+=path(a,c,1.8)+dot(519,y(k/n),3,c);end.push(f(k/n,3));
  }
  g+=ticks([1,n/4,n/2,n*3/4,n],x,204);
  return [g,`抛到第 **${n}** 次，蓝、橙、绿三条轨迹的频率依次为 ${end.join('、')}。这一样本容量下频率的标准差 $\\sqrt{\\frac{p(1-p)}{n}}$ 为 **${f(Math.sqrt(q*(1-q)/n),4)}**。路径会反复进出容差带。`];
 }
};
LAB['5.2']={
 title:'把偏斜的等待时间加起来',intro:'每组独立抽取 n 个均值为 1 的指数等待时间。把每组总时间标准化，比较 2500 组的直方图与标准正态曲线。',controls:[['每组个数 n',1,80,1,3]],action:'再抽 2500 组',
 draw(n,seed){
  const bins=36,dx=9/bins,count=Array(bins).fill(0),N=2500;
  let outside=0;
  for(let j=0;j<N;j++){
    const rand=rng(seed*11003+j*7919);
    let s=0;
    for(let i=0;i<n;i++)s-=Math.log(rand());
    const z=(s-n)/Math.sqrt(n),k=Math.floor((z+4)/dx);
    if(k>=0&&k<bins)count[k]++;
    if(Math.abs(z)>1.96)outside++;
  }
  const x=map(-4,5,53,521),y=map(0,Math.max(.46,...count.map(v=>v/N/dx)),202,46);
  let g=head('绿色 · 模拟频率密度','橙线 · 标准正态');
  for(const h of [.2,.4])g+=line(53,y(h),521,y(h),grid,1,'3 5')+txt(44,y(h)+5,h,muted,'end');
  count.forEach((k,i)=>{let v=y(k/N/dx);g+=rect(x(-4+i*dx)+.45,v,12.1,202-v,teal,.61,1.6)});
  g+=trace(-4,5,x,y,phi,orange,2.7)+ticks([-4,-3,-2,-1,0,1,2,3,4,5],x);
  return [g,`$Z=\\frac{S_n-n}{\\sqrt n}$。落在 $[-1.96,1.96]$ 内的比例为 **${pct(1-outside/N)}**，标准正态约为 95%。图仅显示 $[-4,5]$，比例按所有组计算。留意峰顶向中心移动的过程。`];
 }
};

LAB['6.1']={
 title:'抽完第一件，放回还是不放回',intro:'12 件产品里绿色为合格品，橙色为次品。调整次品数，比较第一次抽到次品后，两种规则如何改变第二次的概率。',controls:[['次品数',1,11,1,3]],
 draw(k){
  let g=head('已知首抽为次品','第二次也抽到次品的概率');
  for(const j of [0,1]){
    const y=60+89*j,n=12-j,m=k-j;
    g+=txt(25,y+19,j?'不放回':'放回',ink,'start',15,650);
    for(let i=0;i<12;i++){
      const x=113+25*i;
      if(j&&i===0)g+=dot(x,y+13,9,grid)+line(x-6,y+19,x+6,y+7,muted,1.3);
      else g+=dot(x,y+13,9,i<k?orange:teal,.85);
    }
    g+=txt(528,y+19,`${m}/${n} = ${pct(m/n)}`,j?rust:teal,'end',15,650);
    g+=rect(104,y+37,293,5,grid,1,2)+rect(104,y+37,293*m/n,5,j?orange:teal,1,2);
  }
  g+=line(25,127,533,127,grid);
  const a=k/12,b=(k-1)/11;
  return [g,`若还没有抽第一件，连续两次抽到次品的概率分别为 **${pct(a*a)}** 与 **${pct(a*b)}**。不放回时，第二次的条件概率已经从 $\\frac{${k}}{12}$ 变为 $\\frac{${k-1}}{11}$。`];
 }
};
LAB['6.2']={
 title:'一个远处的点会怎样改变箱线图',intro:'移动第 8 个通勤时间，其他 7 个观测保持不变。比较均值、中位数和修正箱线图右须的变化。',controls:[['第 8 人用时（分）',20,60,1,48]],
 draw(v){
  const a=[10,12,14,15,17,18,20,v],m=quant(a,.5),q=quant(a,.25),r=quant(a,.75),upper=r+1.5*(r-q),mean=sum(a)/8,hi=v>upper?20:v;
  const x=map(0,60,40,520);
  let g=head(`中位数 ${m}  ·  均值 ${f(mean)}`,`上界 ${upper} 分钟`);
  g+=ticks([0,10,20,30,40,50,60],x)+line(x(upper),48,x(upper),201,orange,1.4,'5 4')+txt(x(upper)+9,56,'疑似异常值界限',rust,'start');
  g+=line(x(a[0]),102,x(q),102,ink,1.8)+line(x(r),102,x(hi),102,ink,1.8);
  for(const u of [a[0],hi])g+=line(x(u),87,x(u),117,ink,1.8);
  g+=rect(x(q),79,x(r)-x(q),46,teal,.14)+path([[x(q),79],[x(r),79],[x(r),125],[x(q),125],[x(q),79]],teal,1.8)+line(x(m),79,x(m),125,teal,3);
  if(v>upper)g+=dot(x(v),102,5.8,orange);
  a.forEach((u,i)=>{g+=dot(x(u),i%2?163:177,5.2,i===7?orange:teal,.9)});
  g+=txt(24,171,'值',muted)+txt(x(m),66,'M',teal)+txt(x(q)-9,145,'Q₁',muted)+txt(x(r)+9,145,'Q₃',muted);
  return [g,`按教材的分位数算法，$Q_1=${q},Q_3=${r}$，$IQR=${r-q}$。当前 **${v>upper?'第 8 个观测单独标出，右须停在 20':'无越界值，右须延至 '+v}**。下方点为原始观测，竖向错开便于区分。`];
 }
};
// Standard t density via the exact recurrence of its normalizing constant for integer degrees of freedom.
function student(n){
 let k=n%2?1/Math.PI:1/(2*Math.SQRT2);
 for(let d=n%2?1:2;d<n;d+=2)k*=(d+1)/Math.sqrt(d*(d+2));
 return t=>k*(1+t*t/n)**(-(n+1)/2);
}
function tTail(n,t){
 const pdf=student(n),h=t/200;
 let s=pdf(0)+pdf(t);
 for(let i=1;i<200;i++)s+=(i%2?4:2)*pdf(i*h);
 return .5-s*h/3;
}
function tQuant(n,p){
 let l=0,h=16;
 for(let i=0;i<25;i++){let m=(l+h)/2;if(tTail(n,m)>p)l=m;else h=m}
 return (l+h)/2;
}
LAB['6.3']={
 title:'t 分布的尾巴有多厚',intro:'橙线是标准正态密度，绿线是 t 密度。先把自由度降到 1，看两侧阴影，再逐渐增大自由度。',controls:[['自由度',1,60,1,4],['双侧阈值',1,3,.1,2]],
 draw(n,t){
  const x=map(-5,5,38,522),y=map(0,.4,202,46),pdf=student(n);
  let g=head(`t 分布  ·  自由度 ${n}`,'橙线 · 标准正态');
  g+=shade(-5,-t,x,y,pdf,teal,.25)+shade(t,5,x,y,pdf,teal,.25)+ticks([-5,-4,-3,-2,-1,0,1,2,3,4,5],x);
  for(let i of [-t,t])g+=line(x(i),202,x(i),y(pdf(i)),teal,1.6);
  g+=trace(-5,5,x,y,phi,orange,2)+trace(-5,5,x,y,pdf)+txt(36,52,'密度',muted,'start');
  return [g,`超出 $[-${f(t,1)},${f(t,1)}]$ 的概率，$t(${n})$ 为 **${pct(2*tTail(n,t))}**，标准正态为 **${pct(2*(1-Phi(t)))}**。数值包含画面外的两尾。`];
 }
};
LAB['7.1']={
 title:'调一调硬币的似然函数',intro:'固定 20 次试验，改变正面次数。蓝点是假设的正面概率，橙点是观测数据最支持的位置。',controls:[['正面次数',0,20,1,13],['假设的正面概率',0,1,.01,.4]],
 draw(k,p){
  const m=k/20,L=t=>t**k*(1-t)**(20-k),rel=t=>L(t)/L(m),x=map(0,1,52,520),y=map(0,1,202,48);
  let g=head('相对似然 · 峰值归一为 1',`最大似然估计  ${f(m)}`);
  for(let i of [0,.5,1])g+=line(52,y(i),520,y(i),grid)+txt(40,y(i)+5,i,muted,'end');
  g+=shade(0,1,x,y,rel)+trace(0,1,x,y,rel)+ticks([0,.2,.4,.6,.8,1],x);
  for(const [q,c] of [[m,orange],[p,blue]])g+=line(x(q),202,x(q),y(rel(q)),c,1.8,'3 3')+dot(x(q),y(rel(q)),q===m&&c===orange?6:4,c);
  return [g,`$L(p)=p^{${k}}(1-p)^{${20-k}}$。在 $p=${f(p)}$ 处，似然为峰值的 **${pct(rel(p))}**。${k===0||k===20?'这里零次幂对应的因子按 1 处理，最大值在边界。':'固定数据后，参数越靠近样本比例，似然越大。'}`];
 }
};
LAB['7.2']={
 title:'何时停止寿命试验',intro:'8 件产品同时试验。拖动定时截尾线，看每个未失效产品贡献的观察时间，以及新失效对估计的影响。',controls:[['截止时间（小时）',1,20,1,10]],
 draw(c){
  const a=[3,5,6,9,11,14,17,19],m=a.filter(z=>z<=c).length,s=sum(a.map(z=>Math.min(z,c))),x=map(0,20,66,518);
  let g=head('绿点 · 已失效    橙线 · 截尾',`累计 ${s} 产品小时`);
  for(let j=0;j<a.length;j++){
    const t=a[j],v=46+j*20;
    g+=txt(44,v+5,`#${j+1}`,muted,'end')+line(x(0),v,x(20),v,grid,1,'3 5')+line(x(0),v,x(Math.min(t,c)),v,t<=c?teal:blue,4);
    if(t<=c)g+=dot(x(t),v,4.7,teal);
  }
  g+=line(x(c),34,x(c),197,orange,2.2)+ticks([0,5,10,15,20],x,204);
  return [g,`失效 **${m}** 件，仍运行 **${8-m}** 件。${m?`指数模型下平均寿命的最大似然估计为 $\\frac{${s}}{${m}}\\approx ${f(s/m)}$ 小时。继续观察时，分子随时间增加，分母只在新失效出现时跳变。`:'目前没有失效。只能知道所有寿命都超过截止时间，平均寿命没有有限的最大似然估计值。'}`];
 }
};
LAB['7.3']={
 title:'同样无偏，谁更稳定',intro:'设平均寿命为 10 小时，比较同一份指数样本算出的样本均值与 n 倍最小寿命。每行显示 100 次估计。',controls:[['每份样本容量 n',2,100,1,12]],action:'换 100 份样本',
 draw(n,seed){
  const x=map(0,50,50,525),a=[],b=[];
  for(let j=0;j<100;j++){
    const rand=rng(seed*2039+j*3571),s=seq(n,()=>-10*Math.log(rand()));
    a.push(sum(s)/n);b.push(n*Math.min(...s));
  }
  let g=head('橙线 · 平均寿命真值 10','单位 · 小时');
  for(const [i,data] of [a,b].entries()){
    const y=84+i*88,c=i===0?teal:blue;
    g+=txt(50,y-33,i?'n 倍最小值':'样本均值',c,'start',14,650)+txt(525,y-33,`理论方差  ${f(i?100:100/n)}`,c,'end');
    g+=line(50,y,525,y,grid);
    data.forEach((z,k)=>{if(z<=50)g+=dot(x(z),y+(k%9-4)*4.3,2.9,c,.62)});
  }
  g+=line(x(10),38,x(10),200,orange,1.9,'5 3')+ticks([0,10,20,30,40,50],x);
  const off=[...a,...b].filter(z=>z>50).length;
  return [g,`两种方法的期望同为 10。随着 $n$ 增大，样本均值方差 $\\frac{100}{n}$ 逐渐减小，$n\\min X_i$ 的方差仍是 100。竖向错开点仅为方便阅读。${off?`另有 ${off} 个估计超过图中 50 小时的范围。`:''}`];
 }
};


const levelZ={90:1.64485362695,95:1.95996398454,99:2.57582930355};
function zQuant(level){
 if(levelZ[level])return levelZ[level];
 let a=0,b=4;
 for(let i=0;i<25;i++){let m=(a+b)/2;if(Phi(m)<.5+level/200)a=m;else b=m}
 return (a+b)/2;
}
LAB['7.4']={
 title:'重复抽样，数一数谁覆盖真值',intro:'总体为标准正态。每一列表示一组独立样本得到的均值置信区间。拖动置信水平，观察漏掉真值的橙色区间。',controls:[['置信水平（%）',80,99,1,95],['每组样本量',4,100,4,16]],action:'再抽 40 组',
 draw(q,n,seed){
  const rand=rng(seed),samples=seq(40,()=>normal(rand)/Math.sqrt(n)),h=zQuant(q)/Math.sqrt(n);
  const extent=Math.max(1,Math.ceil((Math.max(...samples.map(Math.abs))+h)*2)/2),y=map(-extent,extent,205,40);
  let g=head('横线 · 总体均值 0',`区间半宽  ${f(h,3)}`),cover=0;
  for(const t of [-extent,0,extent])g+=line(58,y(t),534,y(t),t===0?ink:grid,t===0?1.7:1)+txt(48,y(t)+4,t,muted,'end');
  samples.forEach((t,i)=>{
    const x=62+12*i,inside=Math.abs(t)<h,c=inside?teal:orange;
    cover+=Number(inside);
    g+=line(x,y(t-h),x,y(t+h),c,inside?1.7:2.6)+dot(x,y(t),2.8,c);
  });
  g+=txt(295,229,`覆盖 ${cover} 组    ·    未覆盖 ${40-cover} 组`);
  return [g,`本轮覆盖 $\\frac{${cover}}{40}$ = **${pct(cover/40)}**。置信水平 ${q}% 是长期覆盖率，每轮结果会波动。这里固定标准化抽样误差，改变 $n$ 时区间和中心偏差会一起缩放。`];
 }
};
LAB['7.5']={
 title:'标准差已知与未知，区间差多远',intro:'设正态样本均值固定为 50。假设已知的总体标准差和另一个场景中算出的样本标准差恰好都等于 8，比较两种均值区间。',controls:[['样本量',4,100,1,9],['置信水平（%）',90,99,1,95]],
 draw(n,q){
  const z=zQuant(q),t=tQuant(n-1,(100-q)/200),d=8/Math.sqrt(n),w=Math.ceil(t*d*1.4),x=map(50-w,50+w,49,511);
  let g=head('正态总体均值 · 双侧区间',`自由度  ${n-1}`);
  g+=line(280,40,280,199,gray,1.5,'5 4')+ticks([50-w,50,50+w],x);
  for(const [j,c] of [teal,blue].entries()){
    const y=79+80*j,h=(j?t:z)*d,l=x(50-h),u=x(50+h);
    g+=txt(32,y-28,j?'标准差未知 · t':'标准差已知 · z',c,'start',14,650)+txt(528,y-28,`临界值  ${f(j?t:z,3)}`,c,'end');
    g+=line(l,y,u,y,c,4.2)+line(l,y-9,l,y+9,c,2)+line(u,y-9,u,y+9,c,2)+dot(280,y,4.7,c);
    g+=txt(l,y+24,f(50-h),c)+txt(u,y+24,f(50+h),c);
  }
  return [g,`已知标准差时半宽 **${f(z*d)}**，未知时半宽 **${f(t*d)}**。在两种标准误恰好相同的比较下，用 $t$ 分位点给出的区间宽了 **${pct(t/z-1)}**。`];
 }
};
LAB['7.6']={
 title:'哪些总体比例与样本相容',intro:'样本量固定为 100。改变观察到的一级品数，绿色横线显示教材二次不等式给出的近似区间。',controls:[['一级品数',0,100,1,60],['置信水平（%）',90,99,1,95]],
 draw(k,q){
  const p=k/100,z=zQuant(q),d=1+z*z/100,m=(p+z*z/200)/d,h=z*Math.sqrt(p*(1-p)/100+z*z/40000)/d,l=Math.max(0,m-h),u=Math.min(1,m+h),x=map(0,1,43,519);
  let g=head(`样本比例  ${pct(p)}`,`近似区间  ${pct(l)} 至 ${pct(u)}`);
  for(let j=0;j<100;j++)g+=dot(47+24.45*(j%20),47+15*Math.floor(j/20),4.6,j<k?teal:grid);
  g+=rect(x(l),142,x(u)-x(l),49,teal,.13,1)+line(x(l),166,x(u),166,teal,4);
  for(const v of [l,u])g+=line(x(v),157,x(v),175,teal,2);
  g+=dot(x(p),166,5,orange)+ticks([0,.2,.4,.6,.8,1],x);
  return [g,`橙点是样本比例 $\\frac{${k}}{100}$。上、下限之差为 **${f(u-l,3)}**。${k<10||k>90?'有一类的观测次数很少，应谨慎解释正态近似。':'把未知比例留在标准误中求根，所得区间一般不以样本比例为正中心。'}`];
 }
};
LAB['7.7']={
 title:'同样的置信水平，尾部怎样分配',intro:'假设正态总体标准差已知。比较双侧均值区间与只给出下限的区间，橙色面积表示留在区间外的总概率。',controls:[['置信水平（%）',80,99,1,95]],
 draw(q){
  const h=zQuant(q),k=zQuant(2*q-100),x=map(-3.8,3.8,160,522);
  let g=head('标准正态枢轴量',`两种方法都留下  ${100-q}%`);
  for(let j=0;j<2;j++){
    const low=j?-3.8:-h,high=j?k:h,v=101+j*102,y=map(0,.4,v,v-62);
    g+=txt(24,v-38,j?'单侧下限':'双侧区间',ink,'start',15,650)+txt(24,v-15,j?`右尾 ${100-q}%`:`每尾 ${(100-q)/2}%`,rust,'start');
    g+=line(x(-3.8),v,x(3.8),v,gray)+shade(low,high,x,y,phi)+shade(high,3.8,x,y,phi,orange,.85);
    if(!j)g+=shade(-3.8,low,x,y,phi,orange,.85);
    g+=trace(-3.8,3.8,x,y,phi,teal,1.9)+txt(x(0),v+19,'0',muted);
    for(const a of (j?[high]:[low,high]))g+=line(x(a),v,x(a),v-43,orange,1.5,'4 3')+txt(x(a),v+19,f(a,3),rust);
  }
  return [g,`设标准误为 $s_e=\\frac{\\sigma}{\\sqrt n}$。双侧区间的下端为 $\\bar X-${f(h,3)}s_e$，单侧下限为 $\\bar X-${f(k,3)}s_e$。只关心下限时，事先选择单侧方法可以得到更高的下限。`];
 }
};
}
