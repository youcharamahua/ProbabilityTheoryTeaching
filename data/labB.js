{
// Chapter 3 and chapters 12–15. Each SVG uses a 560 × 240 viewBox.
// Keep sampled paths stable when moving a slider. Change seed only on request.
const G='#087d70',O='#df873a',B='#598dc6',I='#244542',L='#93aba7',M='#d6e6e2',D='#a65419',F='#557570';
const count=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)), each=(n,fn)=>count(n,fn).join('');
const sum=a=>a.reduce((s,x)=>s+x,0), f=(x,n=2)=>(Math.abs(x)<.5*10**(-n)?0:Number(x)).toFixed(n), pct=x=>f(x*100,1)+'%';
const line=(x,y,u,v,c=L,w=1,d='none')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const rect=(x,y,w,h,c=G,r=3,a=1)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${Math.max(0,h)}" fill="${c}" rx="${r}" opacity="${a}"/>`;
const dot=(x,y,r,c=G,a=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${a}"/>`;
const txt=(x,y,v,c=I,anchor='middle',size=14,w=500)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" font-family="system-ui,sans-serif">${v}</text>`;
const head=(a,b)=>txt(20,23,a,I,'start',14,650)+txt(540,23,b,G,'end',14,650);
const shape=(pts,c=G,w=2.5,fill='none',a=1)=>`<path d="M${pts.map(([x,y])=>f(x)+','+f(y)).join('L')}" stroke="${c}" stroke-width="${w}" fill="${fill}" opacity="${a}" stroke-linejoin="round" stroke-linecap="round"/>`;
const fill=(pts,c,a=.16)=>shape(pts,'none',0,c,a);
const map=(x0,x1,y0,y1)=>x=>y0+(x-x0)*(y1-y0)/(x1-x0);
const pts=(lo,hi,x,y,fn,n=140)=>count(n+1,i=>{const u=lo+(hi-lo)*i/n;return [x(u),y(fn(u))]});
const trace=(lo,hi,x,y,fn,c=G,w=2.5)=>shape(pts(lo,hi,x,y,fn),c,w);
const axis=(x,y,vals)=>line(x(vals[0]),y,x(vals.at(-1)),y)+vals.map(v=>line(x(v),y,x(v),y+4)+txt(x(v),y+21,v,F)).join('');
const grid=(x1,x2,y,vals)=>vals.map(v=>line(x1,y(v),x2,y(v),v===0?L:M)+txt(x1-9,y(v)+5,v,F,'end')).join('');
const random=seed=>{let s=Math.imul(seed+7,0x9e3779b9);return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)+.5)/4294967296};
const normal=rand=>Math.sqrt(-2*Math.log(rand()))*Math.cos(2*Math.PI*rand());
const maxAbs=a=>a.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
const bar=(x,y,w,t,c=G,h=14)=>rect(x,y,w,h,M)+rect(x,y,w*t,h,c);
const stems=(a,x,y,c,r=3.4)=>a.map((v,i)=>line(x(i),y(0),x(i),y(v),c,2.5)+dot(x(i),y(v),r,c)).join('');
LAB['3.1']={
 title:'用两颗骰子框出联合概率',intro:'两颗公平骰子独立掷出。移动两个上界，看看哪些结果同时满足条件。',
 controls:[['X 上界',1,6,1,4],['Y 上界',1,6,1,3]],
 draw(a,b){
  const x=i=>53+28*i,y=j=>223-28*j;
  let g=head('纵轴 Y  ·  横轴 X','每个格子的概率都是 1/36');
  g+=each(6,i=>txt(x(i+1),229,i+1,F)+txt(48,y(i+1)+5,i+1,F)+each(6,j=>{
    const on=i<a&&j<b;
    return rect(x(i+1)-12.5,y(j+1)-12.5,25,25,on?G:M,4)+dot(x(i+1),y(j+1),3,on?'white':L)
  }));
  g+=line(66,y(b)-14,x(a)+14,y(b)-14,O,2)+line(x(a)+14,y(b)-14,x(a)+14,209,O,2);
  g+=txt(382,71,`P(X ≤ ${a}, Y ≤ ${b})`)+txt(382,115,`${a*b} / 36`,G,'middle',32,700);
  g+=bar(270,137,224,a*b/36)+txt(382,181,`命中 ${a*b} 格  ·  占 ${pct(a*b/36)}`,I);
  return [g,`图中有 **${a} 列、${b} 行** 同时满足条件。联合分布函数在这个点的值为 $F(${a},${b})=\\frac{${a*b}}{36}$。把任一上界调到 6，另一边的边缘概率就出现了。`]
 }
};
LAB['3.2']={
 title:'边缘完全一样，配对能有多不同',intro:'两枚硬币各自正反等可能。调整同面概率，观察四个格子和行列总和。',
 controls:[['同面概率',0,1,.05,.75]],
 draw(p){
  let g=head('两枚硬币的联合分布','横纵边缘都保持 0.50');
  const x=i=>140+i*100,y=j=>91+j*58;
  for(let i=0;i<2;i++){
    g+=txt(x(i),51,'X = '+i)+txt(55,y(i)+5,'Y = '+i)+txt(x(i),211,'0.50',G)+txt(333,y(i)+5,'0.50',G);
    for(let j=0;j<2;j++){
      let u=(i===j?p:1-p)/2;
      g+=rect(x(i)-46,y(j)-26,92,52,i===j?G:O,6,.07+1.8*u)+txt(x(i),y(j)+6,f(u,3),i===j&&u>.29?'white':I,'middle',16,650)
    }
  }
  g+=txt(333,51,'行和',F)+txt(55,211,'列和',F)+line(88,185,370,185,L)+line(298,58,298,219,L);
  g+=txt(452,80,'相关系数',F)+txt(452,125,f(2*p-1),G,'middle',29,650)+txt(452,165,p===.5?'相互独立':p>.5?'更常同面':'更常异面',D);
  return [g,`正面记 1，反面记 0。同面概率由左上和右下两格平分，其余概率由另外两格平分。$P(X=1,Y=1)=${f(p/2,3)}$，独立时应为 $0.5\\times0.5=0.25$。只有滑到 **0.50** 才独立。`]
 }
};
LAB['3.3']={
 title:'切开圆盘，看条件密度变高',intro:'在单位圆盘均匀撒点。固定纵坐标 y 后，观察横向弦长与右侧密度矩形。',
 controls:[['给定 y',-.95,.95,.05,.65]],
 draw(v){
  const h=Math.sqrt(1-v*v),a=1/(2*h),x=map(-1,1,298,528),y=map(0,1.75,198,47);
  let g=head('左图  ·  圆盘上的水平截线','右图  ·  X 的条件密度');
  g+=dot(128,126,87,G,.1)+`<circle cx="128" cy="126" r="87" fill="none" stroke="${G}" stroke-width="1.8"/>`;
  g+=line(32,126,224,126,L)+line(128,34,128,218,L);
  for(let s of [-1,1])g+=dot(128+s*87*h,126-87*v,4,O);
  g+=line(128-87*h,126-87*v,128+87*h,126-87*v,O,3)+txt(128,233,`弦长 ${f(2*h)}`,D);
  g+=grid(298,528,y,[0.5,1,1.5])+axis(x,198,[-1,0,1])+rect(x(-h),y(a),230*h,198-y(a),G,0,.18);
  g+=shape([[x(-h),198],[x(-h),y(a)],[x(h),y(a)],[x(h),198]])+txt(413,y(a)-10,`高度 ${f(a,3)}`,I);
  return [g,`给定 $Y=${f(v)}$，横坐标在 $(-${f(h,3)},${f(h,3)})$ 上均匀分布。条件密度等于弦长的倒数，约为 **${f(a,3)}**。截线越短，矩形越高，面积始终是 1。`]
 }
};
LAB['3.4']={
 title:'第一次取到次品以后',intro:'一箱有 12 只开关。改变次品数，比较第二次取到次品的概率。橙色表示不放回。',
 controls:[['次品只数',1,11,1,2]],
 draw(d){
  const p=d/12,r=(d-1)/11,s=d/11;
  let g=head('第 1 题与第 16 题','第二次取到次品的概率');
  g+=each(12,i=>rect(23+i*43,42,36,26,i<d?O:M,5)+txt(41+i*43,60,i<d?'次':'正',I));
  ['放回 · 任一结果','不放回 · 首次为次品','不放回 · 首次为正品'].forEach((t,i)=>{
    const y=98+38*i,h=[p,r,s][i];g+=txt(23,y+5,t,I,'start')+bar(180,y-7,280,h,i?O:G)+txt(534,y+5,pct(h),i?D:G,'end')
  });
  g+=line(180+280*p,84,180+280*p,191,I,1.3,'4 3')+txt(320,219,`无条件概率  ${d}/12 = ${pct(p)}`,F);
  return [g,`放回时次品比例保持 $\\frac{${d}}{12}$。不放回时，先取到次品便只剩 $\\frac{${d-1}}{11}$，先取到正品则剩 $\\frac{${d}}{11}$。两种条件下结果不同，说明 **不放回时不独立**。`]
 }
};
LAB['3.5']={
 title:'沿斜线累积两个均匀变量的和',intro:'独立的 X、Y 均在 (0,1) 均匀分布。调节 z，观察左图满足 X + Y ≤ z 的面积和右图相应的密度积分。',
 controls:[['和的上界 z',0,2,.025,.8]],
 draw(z){
  let a=Math.max(0,z-1),b=Math.min(1,z),p=z<=1?z*z/2:1-(2-z)**2/2;
  const xy=([u,v])=>[53+154*u,198-154*v],x=map(0,2,291,529),y=map(0,1,198,44);
  let g=head('单位正方形中的区域',`和的密度  ·  面积 ${f(p,3)}`);
  g+=rect(53,44,154,154,M,0)+fill((z<=1?[[0,0],[b,0],[0,b]]:[[0,0],[1,0],[1,a],[a,1],[0,1]]).map(xy),G,.34);
  g+=shape([[a,b],[b,a]].map(xy),O,3)+axis(u=>53+154*u,198,[0,1])+txt(37,49,'1',F)+txt(30,126,'Y',I)+txt(130,221,'X',I);
  g+=axis(x,198,[0,1,2])+grid(291,529,y,[.5,1])+fill([[0,0],...(z>1?[[1,1]]:[]),[z,b-a],[z,0]].map(([u,v])=>[x(u),y(v)]),G,.26);
  g+=shape([[x(0),198],[x(1),44],[x(2),198]])+line(x(z),198,x(z),y(b-a),O,2.4)+dot(x(z),y(b-a),4,O);
  return [g,`斜线在正方形内的**水平投影**从 $${f(a,3)}$ 到 $${f(b,3)}$，长度就是 $f_{X+Y}(z)=${f(b-a,3)}$。两边阴影面积相同，都等于 $P(X+Y\\le z)=${f(p,3)}$。`]
 }
};
LAB['12.1']={
 title:'同一串骰子，两条样本曲线',intro:'蓝色记录每次点数，橙色记录到目前为止出现的最大点数。改变观察时刻或重掷，分清时刻与样本。',
 controls:[['观察第几次',1,20,1,8]],action:'重新掷 20 次',
 draw(k,seed){
  const rand=random(seed),a=count(20,()=>1+Math.floor(6*rand())),b=a.map((_,i)=>Math.max(...a.slice(0,i+1)));
  const x=map(1,20,46,529),y=map(1,6,187,49);
  let g=head('蓝色 · 点数    橙色 · 纪录',`第 ${k} 次    点数 ${a[k-1]}    纪录 ${b[k-1]}`);
  g+=rect(x(k)-10,37,20,159,G,5,.1)+grid(46,529,y,[1,2,3,4,5,6])+axis(x,201,[1,5,10,15,20]);
  g+=shape(a.map((v,i)=>[x(i+1),y(v)]),B,1.7)+shape(b.map((v,i)=>[x(i+1),y(v)]),O,2.3);
  g+=each(20,i=>dot(x(i+1),y(b[i]),i===k-1?7:4.8,O)+dot(x(i+1),y(a[i]),i===k-1?4.5:3,B));
  return [g,`这一条路径上 $X_{${k}}=${a[k-1]}$，$Y_{${k}}=${b[k-1]}$。固定第 ${k} 次反复重掷，单次点数仍然均匀，纪录已经达到 6 的理论概率为 $1-\\left(\\frac{5}{6}\\right)^{${k}}\\approx${f(1-(5/6)**k,3)}$。`]
 }
};
LAB['12.2']={
 title:'平移一段波形，测量自相关',intro:'单位振幅、周期为 1 的余弦波有随机初相。蓝色是原波形，橙色是平移后的波形，底部曲线表示两者的逐点乘积。',
 controls:[['时差 τ',0,1,.025,.25]],action:'换一个初相',
 draw(t,seed){
  const p=2*Math.PI*random(seed)(),wave=u=>Math.cos(2*Math.PI*u+p),r=Math.cos(2*Math.PI*t)/2;
  const x=map(0,2,58,530),y=u=>76-34*u,z=u=>169-29*u;
  let g=head('两条曲线共用同一个初相',`乘积平均  ${f(Math.abs(r)<1e-9?0:r,3)}`);
  g+=line(58,76,530,76,L)+txt(28,81,'波形',F)+txt(28,174,'乘积',F);
  g+=trace(0,2,x,y,wave,B)+trace(0,2,x,y,u=>wave(u+t),O,1.9);
  g+=line(58,169,530,169,L)+trace(0,2,x,z,u=>wave(u)*wave(u+t),G,2)+line(58,z(r),530,z(r),I,1.7,'6 4')+axis(x,204,[0,.5,1,1.5,2]);
  return [g,`黑色虚线标出整周期的乘积平均 $R_X(\\tau)=\\frac12\\cos(2\\pi\\tau)$。${t===0||t===1?'两条波形重合，乘积平均等于均方值。':t===.5?'两条波形正好相反，相关函数达到最小值。':'换初相时，两曲线一起移动，整周期的乘积平均保持不变。'}`]
 }
};
LAB['12.3']={
 title:'同一条泊松流，数到达与等到达',intro:'到达事件用橙点标出。选择每分钟强度和观察时刻，读出截至该时刻的事件数，看看第二次到达需要等多久。',
 controls:[['每分钟强度 λ',.5,4,.25,2],['观察时刻 t',0,5,.1,2]],action:'重新模拟到达',
 draw(rate,t,seed){
  const rand=random(seed),times=[];let u=0;
  while(u<=5||times.length<2){u-=Math.log(rand())/rate;times.push(u)}
  const arr=times.filter(v=>v<=5),k=arr.filter(v=>v<=t).length,m=Math.max(4,arr.length),p=1-Math.exp(-rate*t)*(1+rate*t);
  const x=map(0,5,44,530),y=map(0,m,181,49);
  let arc=[[x(0),y(0)]];arr.forEach((u,i)=>arc.push([x(u),y(i)],[x(u),y(i+1)]));arc.push([530,y(arr.length)]);
  let g=head('横轴 · 分钟    纵轴 · 累计次数',`观测 ${k} 次    理论均值 ${f(rate*t)} 次`);
  g+=rect(44,40,x(t)-44,141,G,0,.055)+grid(44,530,y,[0,Math.floor(m/2),m])+shape(arc,G,2.4)+line(x(t),39,x(t),186,B,1.8,'4 3')+dot(x(t),y(k),4.8,B);
  g+=axis(x,202,[0,1,2,3,4,5])+arr.map((u,i)=>dot(x(u),193,i===1?5:3,i===1?D:O)).join('');
  return [g,`这次第二个事件在 **${f(times[1],3)} 分钟** 到达${times[1]>5?'，超出图中范围':''}。截止 ${f(t,1)} 分钟${k>=2?'已经':'还没'}等到它。理论上 $P(W_2\\le t)=P(N(t)\\ge2)=1-e^{-\\lambda t}(1+\\lambda t)\\approx${f(p,3)}$。`]
 }
};
LAB['13.1']={
 title:'两状态天气链，逐行读箭头',intro:'把晴转雨、雨转晴的两个概率分开调。回到同一状态的概率自动补足到 1。下方模拟 20 天，第一天为晴。',
 controls:[['晴转雨 a',0,1,.05,.25],['雨转晴 b',0,1,.05,.45]],action:'再模拟 20 天',
 draw(a,b,seed){
  const rand=random(seed),states=[0];for(let i=1;i<20;i++)states.push(rand()<(states[i-1]?1-b:a)?1:0);
  let g=head('出发状态决定读哪条箭头',`20 天中有 ${sum(states)} 个雨天`);
  g+=dot(153,98,34,O,.2)+dot(407,98,34,B,.19)+txt(153,104,'晴',D,'middle',19,700)+txt(407,104,'雨',I,'middle',19,700);
  const arrow=(x,y,dir,c)=>fill([[x,y],[x-10*dir,y-6],[x-10*dir,y+6]],c,1);
  g+=line(190,81,362,81,D,1.4+a*3)+arrow(371,81,1,D)+line(370,115,198,115,B,1.4+b*3)+arrow(189,115,-1,B);
  g+=txt(280,68,'转雨 '+f(a),D)+txt(280,140,'转晴 '+f(b),I);
  g+=txt(64,90,'仍晴',F)+txt(64,112,f(1-a),D)+txt(496,90,'仍雨',F)+txt(496,112,f(1-b),I);
  g+=each(20,i=>rect(21+i*26,168,23,28,states[i]?B:O,4,.5)+txt(32.5+i*26,187,states[i]?'雨':'晴',I));
  g+=txt(21,221,'第 1 天',F,'start')+txt(538,221,'第 20 天',F,'end');
  return [g,`按晴、雨排列，$P=\\begin{pmatrix}${f(1-a)}&${f(a)}\\\\${f(b)}&${f(1-b)}\\end{pmatrix}$。从晴出发，接下来两天**连续下雨**的概率为 $a(1-b)=${f(a*(1-b),4)}$。`]
 }
};
LAB['13.2']={
 title:'误码能不能被下一次翻转抵消？',intro:'每一级独立传输同一个二进制数字。对比最终正确的概率与每一级都传对的概率。',
 controls:[['单级传真率 p',0,1,.05,.85],['传输级数 n',1,15,1,4]],
 draw(p,n){
  const pr=k=>(1+(2*p-1)**k)/2,x=map(0,15,54,529),y=map(0,1,191,47);
  let g=head('绿色 · 最终正确    橙色 · 全程无误',`第 ${n} 级正确率 ${pct(pr(n))}`);
  g+=grid(54,529,y,[0,.5,1])+axis(x,203,[0,3,6,9,12,15])+rect(x(n)-10,37,20,163,G,3,.07);
  for(let [fn,c,r] of [[pr,G,4.5],[k=>p**k,O,3]]){
    g+=shape(count(16,i=>[x(i),y(fn(i))]),c,1.8)+each(16,i=>dot(x(i),y(fn(i)),i===n?r+2:r,c))
  }
  return [g,`第 ${n} 级后，偶数次翻转都能传回原值，概率为 $\\frac{1+(2p-1)^n}{2}=${f(pr(n),4)}$。全程无误的概率为 $p^n=${f(p**n,4)}$。两者相差 **${pct(Math.max(0,pr(n)-p**n))}**。`]
 }
};
LAB['13.3']={
 title:'多久会忘记初始状态？',intro:'比较从状态 0 与状态 1 出发时，下一步及以后处于状态 1 的概率。把两个滑块都调到 1 或 0，观察两种不收敛到共同极限的情形。',
 controls:[['0 到 1 的概率 a',0,1,.05,.2],['1 到 0 的概率 b',0,1,.05,.35]],
 draw(a,b){
  const pi=a+b>0?a/(a+b):0,x=map(0,20,54,530),y=map(0,1,191,48);
  const u=(n,start)=>pi+(start-pi)*(1-a-b)**n;
  let g=head('绿色 · 从 0 出发    橙色 · 从 1 出发',a+b===0?'两端吸收':a+b===2?'逐步交替':`共同极限  ${f(pi,3)}`);
  g+=grid(54,530,y,[0,.5,1])+axis(x,202,[0,5,10,15,20]);
  for(let i=0;i<2;i++){
    const ar=count(21,n=>[x(n),y(u(n,i))]),c=i?O:G;
    g+=shape(ar,c,2)+ar.map(([a,b])=>dot(a,b,i?2.5:3.8,c)).join('')
  }
  if(a+b>0)g+=line(54,y(pi),530,y(pi),I,1.3,'5 5');
  return [g,`第 20 步两条曲线相差 $|1-a-b|^{20}\\approx${f(Math.abs(1-a-b)**20,5)}$。`+(a+b===0?'两边都吸收，初态不同便永远不同。':a+b===2?'每一步都切换。平稳分布存在，两条路径的分布却都在振荡。':`虚线标出平稳概率 $\\frac{a}{a+b}$。${a+b>1?'两条曲线交替逼近。':a+b===1?'一步后就没有初态差异。':'两条曲线从两侧趋近。'}`)]
 }
};
LAB['14.1']={
 title:'变号越频繁，依赖消失得越快',intro:'随机电报在 +1 与 −1 间切换。改变每秒平均变号次数，灰蓝色竖线标出两个观测时刻。',
 controls:[['变号强度 λ',.1,4,.1,1.2],['时差 τ（秒）',0,3,.05,.5]],action:'换一条电报记录',
 draw(rate,t,seed){
  const rand=random(seed),x=map(0,6,54,530),y=v=>117-v*47;
  let sign=rand()<.5?1:-1,v=0,k=0,z=[[54,y(sign)]];
  while((v-=Math.log(rand())/rate)<=6){
    z.push([x(v),y(sign)],[x(v),y(-sign)]);sign=-sign;
    if(v>1&&v<=1+t)k++
  }
  z.push([530,y(sign)]);
  let g=head(`本段变号 ${k} 次  ·  ${k%2?'异号':'同号'}`,`理论自相关  ${f(Math.exp(-2*rate*t),3)}`);
  g+=rect(x(1),42,x(1+t)-x(1),144,B,0,.12)+grid(54,530,y,[-1,0,1])+shape(z,G,2.4);
  g+=line(x(1),40,x(1),188,B,2,'4 3')+line(x(1+t),40,x(1+t),188,B,2,'4 3');
  g+=axis(x,197,[0,1,2,3,4,5,6]);
  return [g,`图上这一段的两端乘积是 **${k%2?'−1':'1'}**。所有可能轨迹上的平均乘积是 $R(\\tau)=e^{-2\\lambda|\\tau|}\\approx${f(Math.exp(-2*rate*t),4)}$。换记录后单次结果可能改变，理论值不变。`]
 }
};
LAB['14.2']={
 title:'一条长记录能代表总体吗？',intro:'比较两个集均值都为 0 的平稳过程。绿色曲线有随机初相，橙色曲线只在开头随机选择 +1 或 −1。',
 controls:[['观察长度（周期）',.25,8,.25,2.75]],action:'重新选择一条轨迹',
 draw(t,seed){
  const rand=random(seed),a=2*Math.PI*rand(),q=rand()<.5?1:-1,x=map(0,8,52,526),y=v=>117-53*v;
  const wave=u=>Math.cos(2*Math.PI*u+a),mean=(Math.sin(2*Math.PI*t+a)-Math.sin(a))/(2*Math.PI*t);
  let g=head('绿色 · 随机相位波    橙色 · 随机常量',`时间均值  ${f(Math.abs(mean)<1e-10?0:mean,3)}  与  ${q}`);
  g+=grid(52,526,y,[-1,0,1])+rect(52,42,x(t)-52,149,G,0,.075)+axis(x,200,[0,1,2,3,4,5,6,7,8]);
  g+=line(52,y(q),526,y(q),O,2.2)+shape(pts(0,8,x,y,wave,300),G,2.1)+line(x(t),40,x(t),191,I,1.4,'4 3');
  g+=line(52,y(mean),x(t),y(mean),B,2.6,'6 3')+dot(x(t),y(mean),4.6,B);
  return [g,`阴影覆盖实际取平均的区间。蓝色虚线是波形的时间均值，整周期时恰为 0。橙线的时间均值始终是 **${q}**，无论观察多久都达不到它的集均值 0。`]
 }
};
LAB['14.3']={
 title:'从强噪声里认出周期',intro:'绿色为观测信号的自相关，橙色为周期部分，蓝色为噪声部分。试着让噪声功率远大于周期信号功率。',
 controls:[['噪声均方值',.5,8,.5,4],['衰减速度',.2,3,.1,1.2]],
 draw(v,a){
  const x=map(0,8,58,529),y=map(-1,v+1,187,47),s=t=>Math.cos(Math.PI*t),n=t=>v*Math.exp(-a*t);
  let g=head('横轴 · 时差    纵轴 · 自相关',`时差 8 的噪声贡献  ${f(n(8),3)}`);
  g+=grid(58,529,y,[-1,v+1])+line(58,y(0),529,y(0),L)+axis(x,202,[0,1,2,3,4,5,6,7,8]);
  g+=trace(0,8,x,y,s,O,2.9)+trace(0,8,x,y,n,B,2)+trace(0,8,x,y,t=>s(t)+n(t),G,2.2);
  g+=each(4,i=>dot(x(2*i+2),y(1),3.6,O));
  return [g,`零时差的总功率为 $1+${f(v,1)}=${f(1+v,1)}$。随时差增大，噪声项 $${f(v,1)}e^{-${f(a,1)}|\\tau|}$ 逐渐减小。橙点每隔 2 个时间单位出现一次，标出周期峰。`]
 }
};
LAB['14.4']={
 title:'衰减越慢，频谱为何越窄？',intro:'左图是指数型自相关，右图是对应的双边功率谱。改变衰减率，观察橙色半高宽。',
 controls:[['衰减率 a',.5,3,.05,1]],
 draw(a){
  const x=map(-5,5,42,256),y=map(0,1,194,53),u=map(-6,6,311,523),v=map(0,4,194,53);
  const r=t=>Math.exp(-a*Math.abs(t)),s=w=>2*a/(a*a+w*w);
  let g=head('时域 · 自相关 R(τ)','频域 · 功率谱 S(ω)');
  g+=grid(42,256,y,[.5,1])+axis(x,194,[-5,0,5])+grid(311,523,v,[1,2,3,4])+axis(u,194,[-6,0,6]);
  g+=fill([[42,194],...pts(-5,5,x,y,r),[256,194]],G,.12)+trace(-5,5,x,y,r,G);
  g+=fill([[311,194],...pts(-6,6,u,v,s,260),[523,194]],B,.16)+trace(-6,6,u,v,s,B);
  g+=line(u(-a),v(1/a),u(a),v(1/a),O,2.5)+dot(u(-a),v(1/a),3.7,O)+dot(u(a),v(1/a),3.7,O);
  g+=txt(227,75,'R(0) = 1',G)+txt(504,42,`峰高 ${f(2/a)}`,I,'end');
  return [g,`$R(\\tau)=e^{-a|\\tau|}$ 的谱为 $\\frac{2a}{a^2+\\omega^2}$。峰值为 **${f(2/a)}**，半高处左右两点间距为 **${f(2*a)}**。图只展示部分频率，全频谱面积始终为 $2\\pi$。`]
 }
};
LAB['15.1']={
 title:'错开几期，再看散点',intro:'左图模拟 90 期 AR(1) 记录。右图把相隔 k 期的读数配成点，改变滞后观察斜率与聚集程度。',
 controls:[['自回归系数 φ',-.95,.95,.05,.75],['滞后 k',1,10,1,1]],action:'换一条记录',
 draw(a,k,seed){
  const rand=random(seed),z=[normal(rand)];
  for(let i=1;i<90;i++)z.push(a*z.at(-1)+Math.sqrt(1-a*a)*normal(rand));
  const m=sum(z)/90,d=z.map(v=>v-m),r=sum(d.slice(k).map((v,i)=>v*d[i]))/sum(d.map(v=>v*v));
  const limit=Math.max(2,Math.ceil(maxAbs(d))),x=map(1,90,44,307),y=map(-limit,limit,194,46),u=map(-limit,limit,365,513);
  let g=head('中心化后的时间序列',`样本 ACF (${k}) = ${f(r,3)}`);
  g+=grid(44,307,y,[-limit,0,limit])+axis(x,202,[1,30,60,90])+shape(d.map((v,i)=>[x(i+1),y(v)]),G,1.9);
  g+=line(365,y(0),513,y(0),L)+line(u(0),46,u(0),194,L)+txt(439,223,'横轴为较早读数',F);
  g+=line(365,y(-limit*a**k),513,y(limit*a**k),O,2.2)+each(d.length-k,i=>dot(u(d[i]),y(d[i+k]),3.3,B,.72));
  return [g,`橙色参考线的斜率为理论值 $\\rho_{${k}}=\\varphi^{${k}}=${f(a**k,4)}$。图上有 ${90-k} 对点。样本 ACF 用中心化后相隔 ${k} 期的乘积和除以整条记录的平方和，有限样本会偏离理论值。`]
 }
};
LAB['15.2']={
 title:'AR 与 MA，哪一排会截尾？',intro:'比较两个一阶模型的理论 ACF 和 PACF。左边用 AR 正号写法，右边用教材 MA 减号写法。横轴均从滞后 1 开始。',
 controls:[['AR 系数 φ',-.95,.95,.05,.75],['MA 系数 θ',-.95,.95,.05,-.75]],
 draw(a,t){
  const lags=10,ar=count(lags,i=>a**(i+1)),ma=count(lags,i=>i?0:-t/(1+t*t));
  const ap=count(lags,i=>i?0:a),mp=count(lags,i=>-(t**(i+1))*(1-t*t)/(1-t**(2*i+4)));
  let g=txt(173,23,`AR(1)    φ = ${f(a)}`,G,'middle',15,650)+txt(419,23,`MA(1)    θ = ${f(t)}`,D,'middle',15,650);
  g+=txt(32,76,'ACF',I)+txt(32,171,'PACF',I);
  [ar,ma,ap,mp].forEach((v,i)=>{
    const x=map(0,9,71+246*(i%2),275+246*(i%2)),y=b=>71+95*Math.floor(i/2)-38*b;
    g+=line(x(0)-9,y(0),x(9)+9,y(0),L)+stems(v,x,y,i%2?O:G);
    if(i>=2)g+=each(10,j=>txt(x(j),225,j+1,F));
  });
  return [g,`AR(1) 的 PACF 只有第一项 $${f(a)}$ 可能非零。MA(1) 的 ACF 只有第一项 $-\\frac{\\theta}{1+\\theta^2}=${f(ma[0],3)}$ 可能非零。其余两排理论上通常会逐渐衰减。`]
 }
};
LAB['15.3']={
 title:'藏起未来，检验多步预报',intro:'零均值 AR(1) 过程的参数已知。绿色是历史，蓝线为预报，橙点为留出的未来观测。光带是各期约 95% 的预测区间。',
 controls:[['自回归系数 φ',-.95,.95,.05,.8],['向前预报期数',1,12,1,7]],action:'模拟另一段历史',
 draw(a,h,seed){
  const rand=random(seed),v=[normal(rand)/Math.sqrt(1-a*a)];
  for(let i=1;i<43;i++)v.push(a*v.at(-1)+normal(rand));
  const pred=i=>v[30]*a**i,sd=i=>Math.sqrt((1-a**(2*i))/(1-a*a)),range=i=>Math.abs(pred(i))+1.96*sd(i);
  const lim=Math.ceil(Math.max(maxAbs(v),...count(13,range))),x=map(0,42,47,528),y=map(-lim,lim,193,43);
  let g=head('第 30 期结束后开始预报',`第 ${30+h} 期    预报 ${f(pred(h))}    实际 ${f(v[30+h])}`);
  g+=grid(47,528,y,[-lim,0,lim])+axis(x,202,[0,10,20,30,36,42])+line(x(30),37,x(30),197,I,1.2,'4 3');
  const path=s=>count(h+1,i=>[x(i+30),y(pred(i)+s*1.96*sd(i))]);
  g+=fill([...path(1),...path(-1).reverse()],B,.23)+shape(v.slice(0,31).map((u,i)=>[x(i),y(u)]),G,2.1)+shape(path(0),B);
  g+=each(h,i=>dot(x(31+i),y(v[31+i]),3.9,O))+dot(x(30+h),y(pred(h)),4.4,B);
  return [g,`模拟冲击独立且为标准正态，末次观测 $x_{30}=${f(v[30],3)}$。向前 ${h} 期预报为 $\\varphi^{${h}}x_{30}=${f(pred(h),3)}$，误差方差为 $\\sum_{j=0}^{${h-1}}\\varphi^{2j}$。该期预测区间约为 **[${f(pred(h)-1.96*sd(h))}, ${f(pred(h)+1.96*sd(h))}]**。`]
 }
};
LAB['15.4']={
 title:'从特征根看差分方程的解',intro:'试着让一根为负，或让两根都很接近 1。两条淡色曲线各自以一个根为公比，深色是它们的和。',
 controls:[['特征根 α',.05,.95,.05,.8],['特征根 β',-.95,0,.05,-.65],['第一项权重 c',0,1,.05,.6]],
 draw(a,b,c){
  const x=map(0,15,52,529),y=map(-1,1,191,46),u=k=>c*a**k,v=k=>(1-c)*b**k,h=k=>u(k)+v(k);
  let g=head('横轴 · 递推步数',`初值 1    第 1 步 ${f(h(1),3)}    第 5 步 ${f(h(5),3)}`);
  g+=grid(52,529,y,[-1,0,1])+axis(x,202,[0,3,6,9,12,15]);
  for(let [fn,col,w] of [[u,B,1.6],[v,O,1.6],[h,G,2.5]]){
    let p=count(16,i=>[x(i),y(fn(i))]);
    g+=shape(p,col,w)+p.map(([a,b])=>dot(a,b,w+1,col)).join('')
  }
  return [g,`由 $r_k=c\\alpha^k+(1-c)\\beta^k$ 得 $r_k=(\\alpha+\\beta)r_{k-1}-\\alpha\\beta r_{k-2}$。两个递推系数分别是 **${f(a+b,3)}** 和 **${f(-a*b,3)}**。此处演示一般差分方程，初值并未限定为某个 AR 模型的自相关值。`]
 }
};
}
