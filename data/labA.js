{
  // Fixed random stream while sliders move. Reroll only on demand.
  const G='#087d70',O='#e49044',B='#598dc6',I='#244542',L='#93aba7',M='#dcebe8',D='#a45412',F='#52746f',BG='#f6faf9';
  const nlist=(n,f)=>Array.from({length:n},(_,i)=>f(i)), each=(n,f)=>nlist(n,f).join('');
  const fix=(a,b=2)=>Number(a).toFixed(b), pct=(a,b=1)=>fix(100*a,b)+'%', add=a=>a.reduce((x,y)=>x+y,0), mean=a=>add(a)/a.length;
  const median=a=>{const s=[...a].sort((a,b)=>a-b);return(s[Math.floor(s.length/2)]+s[Math.floor((s.length-1)/2)])/2};
  const sd=a=>{const m=mean(a);return Math.sqrt(add(a.map(x=>(x-m)**2))/(a.length-1))};
  const gen=seed=>{let state=(Math.imul(seed,2654435761)+70001)>>>0;return ()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)+0.5)/4294967296};
  const text=(x,y,s,c=I,a='middle',z=14,b=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}" font-size="${z}" font-weight="${b}">${s}</text>`;
  const ttl=(a,b)=>text(18,23,a,I,'start',14,650)+text(542,23,b,G,'end',14,650);
  const line=(x,y,u,v,c=L,w=1,d='none')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
  const rect=(x,y,w,h,c=G,r=3,opacity=1)=>`<rect x="${x}" y="${y}" width="${Math.max(w,0)}" height="${Math.max(h,0)}" fill="${c}" rx="${r}" opacity="${opacity}"/>`;
  const dot=(x,y,r=4,c=G,s='none',w=0)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
  const path=(pts,c=G,w=2.4,fill='none',alpha=1)=>`<path d="M${pts.map(([x,y])=>fix(x)+','+fix(y)).join('L')}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" fill="${fill}" opacity="${alpha}"/>`;
  const pill=(x,y,w,s,bg=M,fg=I)=>rect(x,y,w,30,bg,7)+text(x+w/2,y+20,s,fg);
  const map=(a,b,p,q)=>v=>p+(q-p)*(v-a)/(b-a);
  const axis=(X,v,y=199)=>line(X(v[0]),y,X(v.at(-1)),y)+v.map(a=>line(X(a),y,X(a),y+5)+text(X(a),y+22,a,F)).join('');
  const ygrid=(x0,x1,Y,labels,fmt=String)=>labels.map(k=>line(x0,Y(k),x1,Y(k),M)+text(x0-8,Y(k)+5,fmt(k),F,'end',13)).join('');
  const curve=(l,h,X,Y,f,n=180)=>nlist(n+1,i=>{let x=l+(h-l)*i/n;return[X(x),Y(f(x))]});
  const shade=(l,h,X,Y,f,c)=>path([[X(l),Y(0)],...curve(l,h,X,Y,f),[X(h),Y(0)]],'none',0,c,.24);
  const numInt=(f,a,b,n=320)=>{const dx=(b-a)/n;let s=f(a)+f(b);for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+i*dx);return s*dx/3};
  function normal(x){return Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)}
  function cdf(z){return .5+numInt(normal,0,z)}
  LAB['1.2']={
    title:'骰子的两场游戏',intro:'A 表示偶数，B 表示大于 3。切换运算，观察哪些样本点被选中。',
    controls:[['事件编号',1,6,1,2]],
    draw(k){
      const ops=['并集','交集','只在 A','只在 B','恰好一个','都不发生'], chosen=[[2,4,5,6],[4,6],[2],[5],[2,5],[1,3]][k-1];
      const [a,b,c,d]=[[1,1,1,0],[0,1,0,0],[1,0,0,0],[0,0,1,0],[1,0,1,0],[0,0,0,1]][k-1];
      const active='#b8e6da';
      let svg=ttl('六种等可能的点数','P = '+chosen.length+'/6  ≈  '+pct(chosen.length/6));
      svg+=rect(14,40,320,185,d?active:'#fff',10)+text(30,62,'S',F);
      svg+=dot(132,134,78,a?active:'#fff')+dot(216,134,78,c?active:'#fff');
      const dy=Math.sqrt(78*78-42*42);
      svg+=`<path d="M174 ${134-dy} A78 78 0 0 1 174 ${134+dy} A78 78 0 0 1 174 ${134-dy}" fill="${b?active:'#fff'}"/>`;
      svg+=dot(132,134,78,'none',G,1.7)+dot(216,134,78,'none',B,1.7)+text(106,86,'A',G,'middle',16,700)+text(242,86,'B','#356699','middle',16,700);
      [[1,42,199],[2,107,140],[3,306,199],[4,174,110],[5,241,140],[6,174,158]].forEach(([i,x,y])=>{const v=chosen.includes(i);svg+=dot(x,y,14,v?G:M)+text(x,y+5,i,v?'white':I)});
      svg+=each(6,i=>{let x=353,y=38+i*32,on=i===k-1;return rect(x,y,185,28,on?G:'none',6)+text(x+15,y+19,(i+1)+'   '+ops[i],on?'white':F,'start')});
      return [svg,'当前满足“'+ops[k-1]+'”的点数为 **'+chosen.join('、')+'**。' + ['4 和 6 处在重叠区域，计算并集时各数一次。','只有同时满足两个条件的点数才留下。','从偶数中去掉所有大于 3 的点数。','从大于 3 的点数中去掉偶数。','两边都能赢的点数不计入。','这是并集的对立事件。'][k-1]];
    }
  };
  LAB['1.3']={
    title:'把重复计算的部分扣掉',intro:'40 张等可能票中，A 有 16 张、B 有 14 张。改变同时中奖的票数，比较并集与两个概率的和。',
    controls:[['同时中奖的票数',0,14,1,6]],
    draw(t){
      let svg=ttl('一格代表一张票','至少中一次  '+(30-t)+' / 40');
      const cs=[G,O,B,M],nums=[16-t,t,14-t,10+t];
      svg+=each(40,i=>{const k=i<16-t?0:i<16?1:i<30-t?2:3,x=21+i%10*31,y=51+Math.floor(i/10)*35;return rect(x,y,26,28,cs[k],4)+(k===1?line(x+6,y+22,x+20,y+6,'white',2):'')});
      svg+=each(4,i=>rect(365,57+i*34,15,15,cs[i])+text(390,70+i*34,['仅 A','A 与 B','仅 B','未中奖'][i],I,'start')+text(530,70+i*34,nums[i]+' 张',I,'end'));
      svg+=text(280,218,'P(A ∪ B) = 0.40 + 0.35 − '+fix(t/40,3)+' = '+fix((30-t)/40,3),G,'middle',16,650);
      return [svg,'两张中奖名单一共有 30 个名额，'+(t?'其中 '+t+' 张票同时出现在两张名单里，每张要减去一次。':'此时两张名单没有重叠，概率可以直接相加。')];
    }
  };
  LAB['1.4']={
    title:'生日相遇的机会',intro:'先猜多少人能让概率超过一半。假设生日独立且均匀落在 365 天，拖动人数验证。',
    controls:[['人数',2,70,1,23]],
    draw(n){
      const X=map(0,70,57,530),Y=map(0,1,198,47),p=[0,0];let distinct=1;
      for(let k=2;k<=70;k++){distinct*=1-(k-1)/365;p.push(1-distinct)}
      let svg=ttl('至少一对同生日',n+' 人  ·  '+pct(p[n],2))+ygrid(57,530,Y,[0,.25,.5,.75,1],v=>pct(v,0))+axis(X,[0,10,20,30,40,50,60,70],198);
      const coords=p.map((v,k)=>[X(k),Y(v)]);
      svg+=path([...coords.slice(0,n+1),[X(n),Y(0)]],'none',0,G,.13)+line(57,Y(.5),530,Y(.5),O,1.8,'5 5')+path(coords)+line(X(n),Y(0),X(n),Y(p[n]),G,1.4,'3 3')+dot(X(n),Y(p[n]),5,O,'white',2);
      svg+=text(524,Y(.5)-8,'一半',D,'end');
      return [svg,n+' 人中有 **'+n*(n-1)/2+' 对**可以比较。所有人生日都不同的概率为 '+pct(1-p[n],3)+'。'+(n===23?'23 人是第一次超过 50% 的位置。':n<23?'继续增加人数，曲线会跨过橙色虚线。':'把人数调到 22 和 23，比较两次的概率。')];
    }
  };
  LAB['1.5']={
    title:'拿到次品，倒推供货厂',intro:'拖动供货份额与乙厂次品率。每批按 1000 件折算，先看来源，再看次品中的构成。',
    controls:[['甲厂供货占比（%）',10,90,5,80],['乙厂次品率（%）',1,10,1,5]],
    draw(share,rate){
      const a=10*share,b=1000-a,u=a*.02,v=b*rate/100,p=u/(u+v);
      let svg=ttl('甲厂次品率固定为 2%','次品中甲厂占 '+pct(p));
      svg+=line(112,99,178,65,G,2)+line(112,99,178,138,B,2);
      svg+=pill(18,84,98,'共 1000 件');
      [[a,u,2,G],[b,v,rate,B]].forEach(([n,d,r,c],i)=>{
        const y=65+i*73;
        svg+=pill(173,y-15,119,(i?'乙':'甲')+'厂 '+n+' 件',c,'white')+line(292,y,410,y,c,2)+text(351,y-8,r+'%',I)+dot(410,y,3,c)+pill(413,y-15,128,'次品 '+Number(fix(d,1))+' 件',M);
      });
      svg+=rect(22,181,516,13,B,0)+rect(22,181,516*p,13,G,0)+text(22,218,'甲厂  '+pct(p),G,'start',14,700)+text(538,218,'乙厂  '+pct(1-p),'#356699','end',14,700);
      return [svg,'折算平均次品数为 '+Number(fix(u,1))+' + '+Number(fix(v,1))+' = '+Number(fix(u+v,1))+' 件。已知次品后，分母就变成次品总数，甲厂所占比例为 **'+pct(p,2)+'**。'];
    }
  };
  LAB['1.6']={
    title:'两条供电线路的共同风险',intro:'共用电源正常时，两条线路独立工作。先把共用电源的故障率设为零，再观察它对并联的影响。',
    controls:[['单条线路可靠性（%）',50,100,1,90],['共用电源故障率（%）',0,50,1,10]],
    draw(q,t){
      const p=q/100,h=1-t/100,r=1-(1-p)**2;
      let svg=ttl('电源与并联支路串联','整体可靠性  '+pct(h*r,2));
      svg+=line(31,104,190,104,F,2)+line(190,65,190,142,F,2)+line(404,65,404,142,F,2)+line(404,104,511,104,F,2);
      svg+=dot(31,104,5,F)+dot(190,104,5,F)+dot(404,104,5,F)+dot(511,104,5,F)+pill(52,89,110,'电源 '+pct(h,0),O,I);
      for(let j=0;j<2;j++){const y=65+j*77;svg+=line(190,y,404,y,F,2)+pill(234,y-15,126,'支路'+(j?'乙':'甲')+' · '+q+'%',G,'white')}
      svg+=text(298,108,'并联部分  '+pct(r,2),G);
      const bars=[h*p,h*r];
      bars.forEach((v,i)=>{const y=177+i*29;svg+=text(85,y+11,i?'并联':'单线',I,'end')+rect(100,y,343,12,M)+rect(100,y,343*v,12,i?G:B)+text(527,y+11,pct(v,2),I,'end')});
      return [svg,'电源正常时两条线路同时失效的概率为 '+pct((1-p)**2,2)+'。整体可靠性还要乘电源正常的概率 **'+pct(h,0)+'**。'+(t?'共用电源一旦出故障，两条路径都无法供电。':'此时无需担心共同电源失效。')];
    }
  };

  LAB['2.1']={
    title:'把 36 个结果压缩为 11 个数',intro:'两颗均匀骰子独立掷出。滑动目标点数和，对照左边的样本点与右边的频数。',
    controls:[['点数和',2,12,1,7]],
    draw(k){
      const cnt=6-Math.abs(k-7);
      let svg=ttl('行和列是两颗骰子的点数','P(X = '+k+') = '+cnt+'/36');
      svg+=each(6,i=>text(59+i*30,50,i+1,F)+text(28,73+i*28,i+1,F));
      svg+=each(36,i=>{
        const a=i%6,b=Math.floor(i/6),s=a+b+2,x=46+a*30,y=55+b*28;
        return rect(x,y,26,24,s===k?G:M,4)+text(x+13,y+17,s,s===k?'white':I);
      });
      svg+=line(247,47,247,217,M)+line(275,193,541,193,L);
      svg+=each(11,i=>{
        const x=287+i*24,c=6-Math.abs(i-5),sel=i+2===k;
        return rect(x-8,193-c*21,16,c*21,sel?G:'#b4d9d4')+text(x,183-c*21,c,sel?G:F)+text(x,214,i+2,sel?G:I);
      });
      return [svg,`有 **${cnt}** 个有序点数对能得到 ${k}。36 个样本点等可能，映射后每个点数和的概率取决于它接收了多少个样本点。`];
    }
  };
  LAB['2.2']={
    title:'十二次投篮，至少进几个',intro:'每次投篮独立且命中率不变。调整命中率和目标，看看绿色区域里合计有多少概率。',
    controls:[['命中率',0.05,0.95,0.05,0.4],['至少命中',0,12,1,6]],
    draw(p,t){
      const pmf=[(1-p)**12];
      for(let i=1;i<=12;i++)pmf.push(pmf[i-1]*(13-i)/i*p/(1-p));
      const tail=add(pmf.slice(t)),X=map(0,12,75,517),Y=map(0,.55,196,45);
      let svg=ttl('横轴为命中次数','P(X ≥ '+t+') = '+(tail<.00005?tail.toExponential(2):fix(tail,4)));
      svg+=ygrid(54,540,Y,[0,.1,.2,.3,.4,.5],v=>pct(v,0));
      svg+=each(13,i=>rect(X(i)-12,Y(pmf[i]),24,Y(0)-Y(pmf[i]),i>=t?G:'#a3c7db')+text(X(i),218,i,i>=t?G:F));
      svg+=line(X(t)-18,36,X(t)-18,196,O,1.6,'4 4');
      const peak=pmf.indexOf(Math.max(...pmf));
      return [svg,'恰好命中 '+t+' 次对应单根柱，概率为 '+(pmf[t]<1e-5?pmf[t].toExponential(2):fix(pmf[t],5))+'。从该柱向右累加才是“至少”。最高的柱在 **'+peak+' 次**。'];
    }
  };
  LAB['2.3']={
    title:'分布函数的台阶',intro:'用正文里的三个取值 −1、2、3。把橙色竖线推过跳点，对比分布律与累计概率。',
    controls:[['分界点 x',-2,4,.1,2]],
    draw(k){
      const X=map(-2,4,62,530),Y=map(0,1,153,48),xs=[-1,2,3],ps=[.25,.5,.25];
      const cum=[0,.25,.75,1],v=add(ps.map((p,i)=>xs[i]<=k?p:0));
      let svg=ttl('上图为累计概率，下图为单点概率','F('+k+') = '+fix(v));
      svg+=ygrid(62,530,Y,[0,.25,.5,.75,1])+line(62,198,530,198);
      svg+=each(4,i=>line(X([-2,...xs][i]),Y(cum[i]),X([...xs,4][i]),Y(cum[i]),G,2.6));
      svg+=line(X(k),38,X(k),201,O,1.6,'5 4');
      svg+=each(3,i=>{
        const x=X(xs[i]),c=xs[i]<=k?G:B;
        return dot(x,Y(cum[i]),4,BG,G,1.7)+dot(x,Y(cum[i+1]),4,G)+line(x,198,x,198-64*ps[i],c,2)+dot(x,198-64*ps[i],4,c);
      });
      svg+=dot(X(k),Y(v),5,O,'white',1.3)+each(7,i=>text(X(i-2),220,i-2,F));
      const j=xs.indexOf(k);
      return [svg,j<0?'竖线落在平坦部分，当前位置的单点概率为 0。分布函数累计到这里是 **'+v+'**。':'恰好到达跳点，实心点给出当前函数值。跳起的高度为 **'+ps[j]+'**，正是 $P(X='+k+')$。'];
    }
  };
  LAB['2.4']={
    title:'移动正态曲线的分界线',intro:'均值固定为 0。拖动标准差和橙色分界点，观察同一段距离能覆盖多少面积。',
    controls:[['标准差 σ',.5,2,.1,1],['分界点 x',-3,3,.1,1]],
    draw(s,a){
      const X=map(-6,6,55,533),Y=map(0,.8,194,46),f=x=>normal(x/s)/s,v=cdf(a/s);
      let svg=ttl('浅绿色为分界点左侧的面积','P(X ≤ '+a+') ≈ '+fix(v,5));
      svg+=ygrid(55,533,Y,[0,.2,.4,.6,.8])+axis(X,[-6,-4,-2,0,2,4,6],194);
      svg+=shade(-6,a,X,Y,f,G)+line(X(0),42,X(0),Y(0),L,1.2,'4 4')+path(curve(-6,6,X,Y,f,300));
      svg+=line(X(a),40,X(a),194,O,2)+dot(X(a),Y(f(a)),4.5,O,'white',1.5);
      return [svg,'标准化后 $z=\\frac{x}{\\sigma}='+fix(a/s,3)+'$。左侧累计概率约为 **'+pct(v,4)+'**，曲线在分界点的高度为 '+fix(f(a),4)+'。图仅显示 −6 至 6，概率计入两侧未画出的尾部。'];
    }
  };
  LAB['2.5']={
    title:'平方以后，正负两边去哪里了',intro:'让 X 在 −2 至 2 上均匀分布。移动 y，找到所有满足平方不超过 y 的原值。',
    controls:[['上限 y',0,4,.05,1]],
    draw(y){
      const a=Math.sqrt(y),X=map(-2,2,67,513),Y=map(0,4,174,47);
      let svg=ttl('Y = X²','P(Y ≤ '+y+') ≈ '+fix(a/2,4));
      svg+=ygrid(67,513,Y,[0,1,2,3,4])+line(X(0),37,X(0),174,L)+path(curve(-2,2,X,Y,x=>x*x),B);
      svg+=line(67,Y(y),513,Y(y),O,1.8,'5 4')+path(curve(-a,a,X,Y,x=>x*x),G,3);
      for(const u of [-a,a]) svg+=line(X(u),Y(y),X(u),191,G,1.4,'4 4')+dot(X(u),Y(y),4.3,O,'white',1);
      svg+=line(67,193,513,193,M,8)+line(X(-a),193,X(a),193,G,8)+dot(X(-a),193,4,G)+dot(X(a),193,4,G);
      svg+=each(5,i=>text(X(i-2),220,i-2,F));
      return [svg,'原值区间为 $[-\\sqrt{y},\\sqrt{y}]$，长度约 '+fix(2*a,4)+'。除以总长度 4 即得 **'+pct(a/2,2)+'**。'+(y>0?'只用正分支会漏掉一半。':'单点没有长度，概率为 0。')];
    }
  };

  const ordered=(arr)=>[...arr].sort((a,b)=>a-b);
  function percentileCI(values,confidence){
    const a=ordered(values),m=Math.max(1,Math.floor(a.length*(100-confidence)/200));
    return [a[m-1],a[a.length-m-1]];
  }
  function hist(a,lo,hi,n){
    const bins=Array(n).fill(0);
    for(const t of a){if(t>=lo&&t<=hi)bins[Math.min(n-1,Math.floor((t-lo)*n/(hi-lo)))]++}
    return bins;
  }
  LAB['10.1']={
    title:'看清一次有放回重抽',intro:'每次选中一条记录后再把它放回。拖动进度或重新抽取，看看同一条记录会出现几次。',
    controls:[['本轮已抽取的个数',1,6,1,6]],action:'重新抽取',
    draw(n,seed){
      const rand=gen(seed),a=[2,3,5,7,8,11],ix=nlist(n,()=>Math.floor(rand()*a.length)),sample=ix.map(i=>a[i]);
      let svg=ttl('原始样本  ·  均值 6','已抽 '+n+' 次，共 6 次');
      const x=i=>65+86*i;
      ix.forEach((idx,i)=>{svg+=`<path d="M${x(idx)} 79 C${x(idx)} 111,${x(i)} 117,${x(i)} 149" fill="none" stroke="${i===n-1?O:G}" opacity="${i===n-1?1:.48}" stroke-width="2"/>`});
      svg+=each(6,i=>{
        const s=ix.filter(j=>j===i).length;
        let v=pill(x(i)-28,48,56,a[i],s?G:M,s?'white':I);
        v+=pill(x(i)-28,150,56,i<n?sample[i]:'·',i===n-1?'#f9dcbb':M);
        return v;
      });
      svg+=text(23,214,n<6?'本轮尚未抽满':'重抽样本均值  '+fix(mean(sample)),G,'start',15,650)+text(537,214,'已涉及 '+new Set(ix).size+' 条不同记录',F,'end');
      return [svg,'橙色连线是本次抽到的 **'+sample.at(-1)+'**。'+(n<6?'下一次仍从原有 6 条记录中等可能抽取。':'这一轮共抽了 6 次。把这样的操作重复很多轮，每轮算出的均值就构成均值的重抽分布。')];
    }
  };
  LAB['10.2']={
    title:'同一组销量，两种重抽方式',intro:'复现第 275 页月销量例。比较从拟合泊松模型生成数据与直接重抽原始记录得到的均值区间。',
    controls:[['重抽轮数',200,2000,200,1000],['置信水平（%）',80,98,2,90]],action:'换一批模拟',
    draw(b,c,seed){
      const rand=gen(seed),a=[1,6,13,12,9,4,2,1].flatMap((v,i)=>Array(v).fill(9+i)),lambda=mean(a);
      const sim=[],non=[],pmf=[Math.exp(-lambda)];let sum=pmf[0];
      for(let k=1;k<=60;k++){pmf.push(pmf[k-1]*lambda/k);sum+=pmf[k]}
      const pCum=[];sum=0;for(const v of pmf)pCum.push(sum+=v);
      for(let j=0;j<b;j++){
        let s=0,t=0;
        for(let i=0;i<a.length;i++){
          const u=rand();let k=0;while(k<60&&u>pCum[k])k++;s+=k;t+=a[Math.floor(rand()*a.length)];
        }
        sim.push(s/a.length);non.push(t/a.length);
      }
      const ci=[sim,non].map(t=>percentileCI(t,c)),X=map(10,14,129,527);
      let svg=ttl('重抽均值的分布   ·   每轮 48 条','原均值 '+fix(lambda,3))+axis(X,[10,11,12,13,14],200);
      [sim,non].forEach((a,i)=>{
        let y=97+i*83,color=i?G:B,h=hist(a,10,14,40),scale=48/Math.max(...h);
        svg+=text(16,y-28,i?'非参数':'泊松参数',I,'start',14,650)+text(16,y-6,fix(ci[i][0])+' ~ '+fix(ci[i][1]),F,'start',13);
        svg+=each(40,j=>rect(X(10+j*.1),y-h[j]*scale,8.8,h[j]*scale,color,1,.8));
        svg+=line(129,y,527,y,L)+line(X(ci[i][0]),y+5,X(ci[i][1]),y+5,O,3);
        for(const v of ci[i])svg+=dot(X(v),y+5,3.5,D);
      });
      svg+=line(X(lambda),37,X(lambda),192,I,1.4,'4 4');
      return [svg,'橙线表示 **'+c+'% 分位数区间**。两幅小图按各自最高柱缩放，横轴相同，仅展示 10 至 14 区间，端点使用全部模拟结果。泊松模型允许原数据里没出现过的销量。'];
    }
  };
  LAB['10.3']={
    title:'检验时，应该数哪一侧',intro:'把第 280 页的 29 个观测平移到原假设中心后重抽。切换尾部方向，看哪些均值至少同样极端。',
    controls:[['尾部（1 左 / 2 双 / 3 右）',1,3,1,2],['重抽轮数',500,10000,500,5000]],action:'重新模拟',
    draw(mode,b,seed){
      const rand=gen(seed),a=[407,488,510,526,527,529,529,530,534,534,536,539,542,544,546,547,550,553,555,557,558,561,562,563,565,575,579,585,586];
      const threshold=add(a)-551*a.length, obs=mean(a)/100;
      const norm=[],tail=[];
      for(let j=0;j<b;j++){
        let total=0;
        for(let i=0;i<a.length;i++)total+=a[Math.floor(rand()*a.length)];
        const d=total-add(a),yes=mode===1?d<=threshold:mode===3?d>=threshold:Math.abs(d)>=Math.abs(threshold);
        (yes?tail:norm).push(5.51+d/(100*a.length));
      }
      const X=map(5.16,5.86,57,530),counts=[norm,tail].map(a=>hist(a,5.16,5.86,70)),base=counts[0],top=counts[1];
      const max=Math.max(...base.map((v,i)=>v+top[i]));
      let svg=ttl(['','左尾','双侧','右尾'][mode]+'检验   ·   橙色为计入结果','模拟 p ≈ '+fix(tail.length/b,4));
      svg+=axis(X,[5.16,5.26,5.36,5.46,5.56,5.66,5.76,5.86],194);
      svg+=each(70,i=>{const x=X(5.16+.01*i),a=base[i]*130/max,b=top[i]*130/max;return rect(x,194-a,6,a,G,0,.76)+rect(x,194-a-b,6,b,O,0)});
      svg+=line(X(obs),51,X(obs),194,D,1.6,'4 4')+text(X(obs)-4,48,'观测 5.420',D,'end',13);
      svg+=line(X(5.51),51,X(5.51),194,F,1.2,'3 4')+text(X(5.51),48,'5.51',F);
      if(mode===2)svg+=line(X(11.02-obs),51,X(11.02-obs),194,D,1.6,'4 4')+text(X(11.02-obs)+4,48,'对称位置',D,'start',13);
      return [svg,'本轮 '+b+' 次模拟中有 **'+tail.length+' 次**计入。'+['','左尾只比较小于或等于观测均值的部分。','双侧以 5.51 为中心，比较绝对偏差。精确重抽法计算的参照值约为 0.1390。','右尾面积很大，因为观测均值在原假设中心左侧。'][mode]+'区间外的值也参与计数。'];
    }
  };

  LAB['11.1']={
    title:'看懂控制台中的两个数',intro:'把最后一个观测拉远，观察 mean() 和 median() 哪个更容易被极端值影响。',
    controls:[['第三个观测',4,25,1,9]],
    draw(k){
      const a=[2,4,k],m=mean(a),v=median(a),X=map(0,26,35,526);
      let svg=ttl('R 表达式的等价演示','x ← c(2, 4, '+k+')');
      svg+=axis(X,[0,5,10,15,20,25],135);
      svg+=line(X(m),83,X(m),135,O,1.8,'3 3');
      svg+=each(3,i=>{const x=X(a[i]);return dot(x,i===2&&k===4?95:119,10,G)+text(x,(i===2&&k===4?95:119)+4,a[i],'white','middle',12,700)});
      svg+=dot(X(m),83,4,O)+text(X(m),72,'平均值 '+fix(m),D);
      svg+=pill(19,180,250,'mean(x)   →   '+fix(m),'#fae7d1',D)+pill(289,180,250,'median(x)   →   '+v,M,G);
      return [svg,'三项和为 '+add(a)+'，平均值为 '+fix(m)+'。排序后中间的位置一直是 **4**。'+(k===4?'两个 4 在数轴上重叠，图中把它们上下分开。':'继续增加最后一个值，看看平均值向哪里移动。')];
    }
  };
  LAB['11.2']={
    title:'什么时候才是离群点',intro:'前六个数依次是 1 到 6。改变最后一个数，比较上界限与实际箱须的位置。',
    controls:[['最后一个观测',6,22,1,13]],
    draw(k){
      const a=[1,2,3,4,5,6,k],hi=k>10?6:k,X=map(0,22,35,524);
      let svg=ttl('R 默认箱线图规则','箱长 3   ·   上界限 10');
      svg+=axis(X,[0,2,4,6,8,10,12,14,16,18,20,22],185);
      svg+=line(X(10),56,X(10),184,O,1.6,'5 3')+text(X(10),46,'上界限',D);
      svg+=line(X(1),105,X(hi),105,F,2)+line(X(1),91,X(1),119,F,2)+line(X(hi),91,X(hi),119,F,2);
      svg+=rect(X(2.5),78,X(5.5)-X(2.5),54,'#bce3dc',2)+line(X(4),78,X(4),132,G,3);
      svg+=text(X(4),66,'中位数 4',G)+text(X(2.5),148,'2.5',F)+text(X(5.5),148,'5.5',F);
      if(k>10)svg+=dot(X(k),105,6,BG,D,2);
      svg+=each(7,i=>dot(X(a[i]),i===6&&k===6?158:172,4.5,i===6?O:G));
      svg+=text(535,69,'上须到 '+hi,I,'end',15,650);
      return [svg,'上界限为 $5.5+1.5\\times3=10$。'+(k>10?'观测 '+k+' 超出了界限，上须只到 **6**，离群值另画圆点。':'观测 '+k+' 尚未超出界限，上须到 **'+hi+'**。')];
    }
  };
  LAB['11.3']={
    title:'目标寿命改了，结论会变吗',intro:'固定第 287 页的 16 个寿命值，调整原假设均值。备择方向为总体平均寿命更大。',
    controls:[['假设均值（小时）',160,300,1,225]],
    draw(mu){
      const a=[159,280,101,212,224,379,179,264,222,362,168,250,149,260,485,170],se=sd(a)/4,t=(mean(a)-mu)/se;
      // t with 15 df. Gamma(8) / (sqrt(15*pi)*Gamma(7.5))
      let cf=5040/(Math.PI*Math.sqrt(15));for(let i=0;i<7;i++)cf/=(i+.5);
      const f=x=>cf*(1+x*x/15)**(-8),p=.5-numInt(f,0,t);
      const X=map(-4,4,39,525),Y=map(0,.4,194,54);
      let svg=ttl('单样本 t 检验   ·   自由度 15','t = '+fix(t,3)+'    p = '+fix(p,4));
      svg+=axis(X,[-4,-3,-2,-1,0,1,2,3,4],194)+shade(t,4,X,Y,f,O)+path(curve(-4,4,X,Y,f));
      svg+=line(X(1.75305),75,X(1.75305),194,F,1.3,'4 4')+text(X(1.75305),60,'5% 临界值 1.753',F);
      svg+=line(X(t),Math.min(Y(f(t)),85),X(t),194,O,2)+dot(X(t),Y(f(t)),5,O,'white',1.3);
      return [svg,'样本均值 241.5，标准误约 '+fix(se)+'。橙色为观测统计量的右尾，数值含图外尾部。在 5% 水平下，**'+(p<=.05?'拒绝原假设':'不拒绝原假设')+'**。临界值附近用未舍入概率判断。'];
    }
  };
  LAB['11.4']={
    title:'放大组间差异与组内波动',intro:'保持每组 5 个观测，改变相邻组均值的距离与组内波动。看看方差分析中的 F 比值怎样变化。',
    controls:[['均值间距',0,5,.25,2],['组内缩放',.5,2,.1,1]],
    draw(g,s){
      const groups=[10-g,10,10+g].map(m=>[-2,-1,0,1,2].map(x=>m+x*s));
      const gm=mean(groups.flat()),ss1=add(groups.map(a=>a.length*(mean(a)-gm)**2)),ss2=add(groups.map(a=>add(a.map(v=>(v-mean(a))**2))));
      const f=(ss1/2)/(ss2/12),Y=map(0,20,194,43);
      let svg=ttl('单因素方差分析  ·  三组样本','F = '+fix(f,3));
      svg+=ygrid(45,308,Y,[0,5,10,15,20])+line(45,Y(10),308,Y(10),L,1.3,'4 3');
      svg+=each(3,i=>{
        const a=groups[i],x=88+i*88;
        return each(5,j=>dot(x-20+j*10,Y(a[j]),4.2,G,'white',1))+line(x-32,Y(mean(a)),x+32,Y(mean(a)),O,2.1)+text(x,218,'组 '+(i+1),I);
      });
      svg+=text(350,65,'组间均方',F,'start')+text(531,65,fix(ss1/2),G,'end',16,650)+text(350,103,'组内均方',F,'start')+text(531,103,fix(ss2/12),G,'end',16,650);
      svg+=line(347,121,530,121,M)+text(350,152,'自由度',F,'start')+text(531,152,'2，12',I,'end')+line(350,191,376,191,O,2)+text(383,196,'各组均值',F,'start');
      return [svg,'组间平方和除以 2，得到 '+fix(ss1/2)+'。组内平方和除以 12，得到 '+fix(ss2/12)+'。两者相除即得 **F = '+fix(f,3)+'**。均值间距不动时，增大组内波动会压低非零 F 值。'];
    }
  };
  LAB['11.5']={
    title:'试着找出最小二乘直线',intro:'改变候选直线的斜率，它始终经过样本中心。让橙色残差的平方和尽可能小。',
    controls:[['候选斜率',-.5,2.5,.05,.5]],
    draw(b){
      const x=[1,2,3,4,5,6,7],y=[2,5,4,8,7,9,10],mx=mean(x),my=mean(y),slope=add(x.map((v,i)=>(v-mx)*(y[i]-my)))/add(x.map(v=>(v-mx)**2));
      const fit=(v,b)=>my+b*(v-mx),sse=b=>add(y.map((u,i)=>(u-fit(x[i],b))**2));
      const X=map(1,7,60,522),Y=map(-2,15,194,46);
      let svg=ttl('教学数据   ·   橙线表示残差','残差平方和 '+fix(sse(b)));
      svg+=ygrid(58,523,Y,[0,5,10,15])+axis(X,x,194);
      svg+=each(7,i=>line(X(x[i]),Y(y[i]),X(x[i]),Y(fit(x[i],b)),O,2));
      svg+=line(X(1),Y(fit(1,b)),X(7),Y(fit(7,b)),G,2.5)+each(7,i=>dot(X(x[i]),Y(y[i]),5,B,'white',1.2))+dot(X(mx),Y(my),4,G,'white',1);
      return [svg,'当前拟合式为 $\\hat y='+fix(my-b*mx)+(b>=0?'+':'')+fix(b,2)+'x$。最小二乘斜率约为 **'+fix(slope,3)+'**，最小残差平方和约为 '+fix(sse(slope),3)+'。'+(Math.abs(b-slope)<1e-6?'已达到最优值。':'再移动滑块，试着让两者相等。')];
    }
  };
  LAB['11.6']={
    title:'重抽 13 条年回报率记录',intro:'复现第 296 页的中位数模拟。增加重抽轮数，比较各个中位数的出现比例和估计出的标准误差。',
    controls:[['重抽轮数',100,10000,100,2000]],action:'换一批重抽',
    draw(b,seed){
      const raw=[9.5,21.1,12,10.2,12,21.1,10.2,18.2,12,9.5,18,10.2,18.2],rand=gen(seed);
      const vals=[9.5,10.2,12,18,18.2,21.1],counts=Array(vals.length).fill(0),med=[];
      for(let i=0;i<b;i++){
        const m=median(nlist(13,()=>raw[Math.floor(rand()*13)]));counts[vals.indexOf(m)]++;med.push(m);
      }
      const Y=map(0,1,195,42);
      let svg=ttl('各中位数出现的比例','标准误差 '+fix(sd(med),4));
      svg+=ygrid(61,534,Y,[0,.25,.5,.75,1],v=>pct(v,0));
      svg+=each(6,i=>{
        const x=102+i*78,p=counts[i]/b,y=Y(p);
        return rect(x-22,y,44,Y(0)-y,i===2?G:B,3)+text(x,y-7,pct(p),I,'middle',13)+text(x,218,vals[i]+'%',F);
      });
      return [svg,'原样本中位数为 **12%**，模拟中位数的平均值为 '+fix(mean(med),3)+'%。标准误差是这些中位数的样本标准差，单位为百分点。教材一次重抽得到 2.676131，随机序列不同时通常略有变化。'];
    }
  };
  LAB['11.7']={
    title:'逐步运行一个 for 循环',intro:'向量 x 中有几个值不小于 4？向右拖动执行下一轮，查看索引 i 和计数器 k。',
    controls:[['执行轮数',0,6,1,3]],
    draw(n){
      const x=[2,4,9,3,7,1],hits=x.slice(0,n).filter(a=>a>=4).length;
      let svg=ttl('if (x[i] ≥ 4)   k ← k + 1','已经计入 '+hits+' 个值');
      svg+=each(6,i=>{
        const left=24+87*i,on=i<n,yes=x[i]>=4;
        return text(left+36,61,'i = '+(i+1),i===n-1?D:F)+rect(left,73,72,52,!on?M:yes?G:'#c9dcef',6)+text(left+36,106,x[i],on&&yes?'white':I,'middle',20,650)+text(left+36,151,!on?'待检查':yes?'计入':'跳过',!on?F:yes?G:I);
      });
      if(n>0)svg+=line(24+87*(n-1),161,96+87*(n-1),161,O,2.6);
      svg+=text(22,207,'k',G,'start',17,650)+each(6,i=>rect(48+44*i,186,37,30,i<hits?G:M,4))+text(536,207,'k = '+hits,I,'end',17,650);
      return [svg,n===0?'循环尚未开始，先把计数器初始化为 0。':'刚刚检查 $x['+n+']='+x[n-1]+'$，'+(x[n-1]>=4?'达到门槛，计数器加 1。':'低于门槛，计数器不变。')+(n===6?'遍历完成，满足条件的是 4、9、7。':'')];
    }
  };

}
