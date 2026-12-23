{
const r=String.raw;
HW[12]=[
{
n:1,title:'掷一次硬币，选定整条轨道',page:321,refs:['12.1','12.2'],tags:['样本函数','有限维分布','示性函数'],
question:r`一枚公平硬币只掷一次。若正面朝上，取整条轨道 $X(t)=\cos(\pi t)$。若反面朝上，则取 $X(t)=2t$，$t\in\mathbb R$。求 $t=\frac{1}{2}$ 和 $t=1$ 各自的一维分布函数，再求这两个时刻的联合分布函数。`,
idea:r`只用两行列出两次读数。两个时刻共用一次掷币结果，所以可能的读数对也只有两种。`,
law:r`记 $\mathbf1\{A\}$ 为条件 $A$ 成立时取 1 的示性函数。联合分布函数 $F(u,v;s,t)=P(X(s)\le u,X(t)\le v)$，包括恰好落在边界上的点。`,
steps:[
r`正面时读数为 $(\cos(\frac{\pi}{2}),\cos\pi)=(0,-1)$，反面时为 $(1,2)$，每对的概率都是 $\frac{1}{2}$。`,
r`第一个读数在 0、1 处各跳半个单位，第二个在 $-1,2$ 处各跳半个单位。因此
$$F(x;\frac{1}{2})=\tfrac12\mathbf1\{x\ge0\}+\tfrac12\mathbf1\{x\ge1\},$$
$$F(x;1)=\tfrac12\mathbf1\{x\ge-1\}+\tfrac12\mathbf1\{x\ge2\}.$$`,
r`联合分布按矩形 $(-\infty,u]\times(-\infty,v]$ 包含几个点计数。例如 $u=0.5,v=1$ 时，只包含正面的读数对，概率为 $\frac{1}{2}$。`
],
answer:r`两个一维分布函数分别在 $0,1$ 及 $-1,2$ 由 0 跳到 $\frac{1}{2}$ 再跳到 1。联合分布为
$$F(u,v;\frac{1}{2},1)=\tfrac12\mathbf1\{u\ge0,v\ge-1\}+\tfrac12\mathbf1\{u\ge1,v\ge2\}.$$`,
check:r`与书后第 421 页的分段结果等价。令 $v\to+\infty$ 或 $u\to+\infty$ 可分别还原两个边缘分布。`
},
{
n:2,title:'把是否越过阈值变成 0 和 1',page:321,refs:['12.2'],tags:['示性函数','均值函数','自相关函数'],
question:r`给定随机过程 $X(t)$ 和固定实数 $x$，当 $X(t)\le x$ 时令 $Y(t)=1$，其余时候令 $Y(t)=0$。用 $X$ 的一维及二维分布函数表示 $Y$ 的均值函数和自相关函数。`,
idea:r`0、1 变量的平均就是取到 1 的概率。两个 0、1 变量的乘积要等于 1，必须同时为 1。`,
law:r`$E[\mathbf1_A]=P(A)$，$\mathbf1_A\mathbf1_B=\mathbf1_{A\cap B}$。过程的自相关为 $R_Y(s,t)=E[Y(s)Y(t)]$。`,
steps:[
r`取 $A_t=\{X(t)\le x\}$，则 $Y(t)=\mathbf1_{A_t}$，故 $\mu_Y(t)=P(A_t)=F_X(x;t)$。`,
r`$Y(s)Y(t)$ 只在 $A_s\cap A_t$ 发生时为 1，所以 $R_Y(s,t)=P(X(s)\le x,X(t)\le x)$。这正是两个阈值都取 $x$ 的二维分布函数。`
],
answer:r`$\mu_Y(t)=F_X(x;t)$，$R_Y(s,t)=F_X(x,x;s,t)$。`,
check:r`与书后第 421 页一致。取 $s=t$，由 $Y(t)^2=Y(t)$ 得 $R_Y(t,t)=\mu_Y(t)$。一般不能将联合概率直接拆成两个边缘概率之积。`
},
{
n:3,title:'随机衰减率下的指数过程',page:321,refs:['12.2','4.1'],tags:['均匀分布','均值函数','自相关函数'],
question:r`先从 $(0,a)$ 均匀抽取一个 $A$，其中 $a>0$。此后各时刻共用它，令 $X(t)=e^{-At}$，$t>0$。计算该过程的均值函数和自相关函数。`,
idea:r`同一条曲线的两个读数相乘，指数中的时间可以直接相加。只需算一次对随机衰减率的平均。`,
law:r`若 $A\sim U(0,a)$，则 $E[g(A)]=a^{-1}\int_0^a g(u)\,du$。自相关 $R_X(s,t)=E[X(s)X(t)]$。`,
steps:[
r`对固定 $t>0$，$\mu_X(t)=\frac1a\int_0^a e^{-ut}\,du=\frac1a[-\frac{e^{-ut}}{t}]_0^a=\frac{1-e^{-at}}{at}$。`,
r`因为 $X(s)X(t)=e^{-A(s+t)}$，所以 $R_X(s,t)=\mu_X(s+t)$。把上式中的 $t$ 整体换成 $s+t$。`
],
answer:r`$\displaystyle \mu_X(t)=\frac{1-e^{-at}}{at}$，$\displaystyle R_X(s,t)=\frac{1-e^{-a(s+t)}}{a(s+t)}$，其中 $s,t>0$。`,
check:r`与书后第 421 页一致。当 $t$ 从右侧趋于 0，均值趋于 1，符合所有指数轨道都从 1 起步的特点。`
},
{
n:4,title:'读数不随时间变化，协方差会消失吗？',page:321,refs:['12.1','12.2'],tags:['随机常数','自协方差函数'],
question:r`随机变量 $X$ 满足 $E(X)=a$、$D(X)=\sigma^2$ 且 $\sigma>0$。某过程的每一时刻都取这同一个变量，即 $X(t)\equiv X$。求均值函数和协方差函数。`,
idea:r`一条轨道是水平线，不同试验中水平线的高度会变。知道同一条线上任何一个读数，就知道它的全部读数。`,
law:r`$\mu_X(t)=E[X(t)]$，$C_X(s,t)=E[(X(s)-\mu_X(s))(X(t)-\mu_X(t))]$。`,
steps:[
r`任取时刻 $t$，读数就是 $X$，因而 $\mu_X(t)=a$。`,
r`两个中心化读数都是 $X-a$。将它们相乘并取期望，$C_X(s,t)=E[(X-a)^2]=D(X)$。`
],
answer:r`对所有时刻，$\mu_X(t)=a$，$C_X(s,t)=\sigma^2$。`,
check:r`与书后第 421 页一致。两个时刻的相关系数为 1。若改求自相关函数，则为 $E(X^2)=a^2+\sigma^2$。`
},
{
n:5,title:'叠加确定趋势会改变哪些特征？',page:321,refs:['12.2'],tags:['确定性趋势','中心化','协方差函数'],
question:r`对过程 $X(t)$，已知其均值 $\mu_X(t)$ 和协方差 $C_X(s,t)$。把确定函数 $\varphi(t)$ 加到每条轨道上，令 $Y(t)=X(t)+\varphi(t)$。求 $Y$ 的均值与协方差函数。`,
idea:r`在固定时刻，所有试验结果都平移同一段距离。看一看减去新均值后，这段平移还剩多少。`,
law:r`期望具有线性性。若 $c,d$ 均为常数，则 $\operatorname{Cov}(U+c,V+d)=\operatorname{Cov}(U,V)$。固定时刻的确定函数值就是常数。`,
steps:[
r`$\mu_Y(t)=E[X(t)]+E[\varphi(t)]=\mu_X(t)+\varphi(t)$。`,
r`$Y(t)-\mu_Y(t)=X(t)-\mu_X(t)$。在 $s$ 处也有相同的抵消，两边各取两个时刻中心化读数的乘积再求期望，即得 $C_Y(s,t)=C_X(s,t)$。`
],
answer:r`$\mu_Y(t)=\mu_X(t)+\varphi(t)$，$C_Y(s,t)=C_X(s,t)$。`,
check:r`与书后第 421 页一致。自相关函数还包含 $\mu_Y(s)\mu_Y(t)$，通常会随趋势改变。`
},
{
n:6,title:'时间差分后的自相关',page:321,refs:['12.2'],tags:['差分过程','自相关函数'],
question:r`给定二阶过程 $X(t)$ 和常数 $a$，定义 $Y(t)=X(t+a)-X(t)$。对所有涉及的时刻均有定义的情形，仅用 $X$ 的自相关函数写出 $Y$ 的自相关函数。`,
idea:r`想象两支尺子分别量 $s$ 到 $s+a$ 和 $t$ 到 $t+a$ 的变化。两项差值相乘会出现四种端点配对。`,
law:r`$R_X(u,v)=E[X(u)X(v)]$。题中没有平稳性假设，因此两个时间参数都要保留。`,
steps:[
r`代入定义，$R_Y(s,t)=E[(X(s+a)-X(s))(X(t+a)-X(t))]$。`,
r`展开乘积。同为右端或同为左端的两项取正号，分别为 $R_X(s+a,t+a),R_X(s,t)$。一左一右的两项取负号，分别为 $R_X(s+a,t),R_X(s,t+a)$。`
],
answer:r`$$R_Y(s,t)=R_X(s+a,t+a)-R_X(s+a,t)-R_X(s,t+a)+R_X(s,t).$$`,
check:r`与书后第 421 页一致。若 $a=0$，四项抵消得 0，与 $Y(t)\equiv0$ 符合。`
},
{
n:7,title:'随机截距和斜率之间有相关性',page:322,refs:['12.2','4.3'],tags:['协方差矩阵','随机直线','双线性'],
question:r`随机直线 $Z(t)=X+tY$，$t\in\mathbb R$。已知 $D(X)=\sigma_1^2$，$D(Y)=\sigma_2^2$，$\operatorname{Cov}(X,Y)=\rho\sigma_1\sigma_2$。用这些协方差矩阵元素求 $C_Z(s,t)$。`,
idea:r`两个时刻共用同一个截距和斜率。斜率和截距的交叉项有两项，系数分别来自两个时刻。`,
law:r`协方差对两个输入都具有线性性。若 $\Sigma$ 为 $(X,Y)$ 的协方差矩阵，则 $C_Z(s,t)=(1,s)\Sigma(1,t)^\mathsf T$。`,
steps:[
r`展开 $\operatorname{Cov}(X+sY,X+tY)$，得到 $D(X)+t\operatorname{Cov}(X,Y)+s\operatorname{Cov}(Y,X)+stD(Y)$。`,
r`利用协方差的对称性，两项交叉部分合并为 $(s+t)\rho\sigma_1\sigma_2$。其余两项由矩阵对角元直接给出。`
],
answer:r`$C_Z(s,t)=\sigma_1^2+(s+t)\rho\sigma_1\sigma_2+st\sigma_2^2$。`,
check:r`与书后第 421 页一致。取 $s=t=0$ 时只剩截距方差 $\sigma_1^2$。`
},
{
n:8,title:'随机直线为什么是正态过程？',page:322,refs:['12.2','4.4'],tags:['正态过程','有限维分布','退化正态'],
question:r`设 $A,B$ 独立且都服从 $N(0,\sigma^2)$，$X(t)=At+B$，$t\in\mathbb R$。证明 $X$ 是正态过程，并计算自相关函数及协方差函数。`,
idea:r`只检查每个单独的 $X(t)$ 服从正态还不够。把任意多个时刻的读数作任意线性组合，再看它由哪些随机变量构成。`,
law:r`任意有限组读数都具有联合正态分布（允许退化）时，过程是正态过程。可用任意线性组合均为正态变量或常数来判定。`,
steps:[
r`任取 $t_1,\ldots,t_m$ 和实数 $c_i$，$\sum_i c_iX(t_i)=(\sum_i c_it_i)A+(\sum_i c_i)B$。这是两个独立正态变量的线性组合，均值为 0，方差为 $\sigma^2[(\sum c_it_i)^2+(\sum c_i)^2]$。两系数同时为零时退化为零。`,
r`上述结论对每组时刻及系数都成立，因此任意有限维向量都联合正态。过程均值为零，故 $C_X=R_X$。`,
r`展开得 $E[(As+B)(At+B)]=stE(A^2)+(s+t)E(AB)+E(B^2)$。独立且零均值使 $E(AB)=0$，另两项给出 $st\sigma^2+\sigma^2$。`
],
answer:r`$X$ 是零均值正态过程，$R_X(s,t)=C_X(s,t)=(1+st)\sigma^2$。`,
check:r`与书后第 421 页一致。只有两个独立随机输入，超过两个时刻的联合协方差矩阵必然奇异，这正说明为何要允许退化情形。`
},
{
n:9,title:'两条不相关的信号如何合成？',page:322,refs:['12.2'],tags:['不相关过程','互协方差','线性组合'],
question:r`过程 $X(t)$ 与 $Y(t)$ 不相关。对确定函数 $a,b,c$，令 $Z(t)=a(t)X(t)+b(t)Y(t)+c(t)$。用两个原过程各自的均值和自协方差函数表示合成后的均值与自协方差。`,
idea:r`先处理确定项，再看随机部分。合成前两过程不相关，意味着即使分别取不同时间，交叉协方差也为零。`,
law:r`对任意 $s,t$ 都有 $\operatorname{Cov}(X(s),Y(t))=0$。期望是线性的，协方差是双线性的。`,
steps:[
r`逐项取期望，得 $\mu_Z(t)=a(t)\mu_X(t)+b(t)\mu_Y(t)+c(t)$。`,
r`记 $\widetilde X=X-\mu_X,\widetilde Y=Y-\mu_Y$，有 $\widetilde Z(t)=a(t)\widetilde X(t)+b(t)\widetilde Y(t)$。计算 $E[\widetilde Z(s)\widetilde Z(t)]$。`,
r`四项中 $E[\widetilde X(s)\widetilde Y(t)]$ 和 $E[\widetilde Y(s)\widetilde X(t)]$ 都是零。两个同源项分别留下原过程协方差乘相应时刻的权重。`
],
answer:r`$\mu_Z(t)=a(t)\mu_X(t)+b(t)\mu_Y(t)+c(t)$，
$$C_Z(s,t)=a(s)a(t)C_X(s,t)+b(s)b(t)C_Y(s,t).$$`,
check:r`与书后第 421 页一致。只知道同一时刻的协方差为零，无法消掉不同时刻产生的交叉项。`
},
{
n:10,title:'合并两个独立到达流',page:322,refs:['12.3','3.5'],tags:['泊松过程','独立增量','叠加'],
question:r`两个相互独立的泊松过程 $X(t),Y(t)$ 的强度分别为 $\lambda,\mu$。证明合计过程 $S(t)=X(t)+Y(t)$ 仍是泊松过程，求其强度。`,
idea:r`合并两处计数器时，要核实每段时间的总次数怎样分布，还要确认互不重叠的时间段之间仍然独立。`,
law:r`从零开始、具有独立增量且长度为 $h$ 的任意时间段内增量服从参数 $\nu h$ 的泊松分布，即得到强度为 $\nu$ 的泊松计数过程。`,
steps:[
r`$S(0)=X(0)+Y(0)=0$。两条计数轨道相加仍非减，取非负整数。`,
r`对任意一组不相交时间段，$X$ 的各增量相互独立，$Y$ 也一样，且两整组独立。因此按时间段配对后，各对增量之间独立。对每一对取和便得到 $S$ 的独立增量。`,
r`在同一长度为 $h$ 的区间内，$\Delta X,\Delta Y$ 独立，参数分别为 $\lambda h,\mu h$。卷积得
$$P(\Delta S=k)=e^{-(\lambda+\mu)h}\sum_{j=0}^k\frac{(\lambda h)^j(\mu h)^{k-j}}{j!(k-j)!}
=e^{-(\lambda+\mu)h}\frac{[(\lambda+\mu)h]^k}{k!}.$$
最后一步用了二项式定理。`
],
answer:r`$S$ 是强度 $\lambda+\mu$ 的泊松过程。长度为 $h$ 的区间内，平均到达数为 $(\lambda+\mu)h$。`,
check:r`书后第 421 页略去证明。独立复核无到达概率为 $e^{-\lambda h}e^{-\mu h}=e^{-(\lambda+\mu)h}$。若两流完全相同，则和只取偶数，说明独立性很关键。`
},
{
n:11,title:'给维纳过程加漂移，或改变时钟',page:322,refs:['12.3','12.2'],tags:['维纳过程','协方差函数','尺度变换'],
question:r`已知 $W(t)$ 是参数为 $\sigma^2$ 的维纳过程，$t\ge0$。分别求下列过程的协方差函数。
1. $W(t)+At$，其中 $A$ 是常数。
2. $W(t)+Xt$，其中 $X\sim N(0,1)$，且 $X$ 独立于整个维纳过程。
3. $aW(\frac{t}{a^2})$，其中 $a>0$ 是常数。`,
idea:r`确定斜率只改变平均轨道，随机斜率会让两次读数多共享一个随机来源。最后一问同时缩放了幅度与时间。`,
law:r`$C_W(s,t)=\sigma^2\min(s,t)$。例如当 $s\le t$ 时，$W(t)=W(s)+[W(t)-W(s)]$，后一增量独立于 $W(s)$，所以协方差为 $D(W(s))=\sigma^2s$。`,
steps:[
r`第一问的均值是 $At$，中心化后只剩 $W(t)$。因此原协方差不变。`,
r`第二问的交叉协方差由独立性变为零。随机直线部分贡献 $\operatorname{Cov}(sX,tX)=stD(X)=st$，需与原协方差相加。`,
r`第三问将两处幅度各乘 $a$，协方差变为 $a^2\sigma^2\min(\frac{s}{a^2},\frac{t}{a^2})$。因为 $a^2>0$，最小值中的公共因子提出后抵消。`
],
answer:r`对 $s,t\ge0$，三问依次为 $\sigma^2\min(s,t)$、$\sigma^2\min(s,t)+st$、$\sigma^2\min(s,t)$。`,
check:r`与书后第 421 页一致。取 $s=t$ 得方差 $\sigma^2t,\sigma^2t+t^2,\sigma^2t$，恰与三种变换的方差直接计算一致。`
}
];
}
