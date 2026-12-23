{
const r=String.raw;
HW[14]=[
{
n:1,title:'随机振幅的余弦波平稳吗？',page:354,refs:['14.1','12.2','4.2'],tags:['宽平稳','瑞利分布','随机相位'],
question:r`对所有实数 $t$，令 $X(t)=A\cos(\omega t+\Theta)$，$\omega$ 为常数。相位 $\Theta$ 在 $(0,2\pi)$ 上均匀分布，且独立于振幅 $A$。$A$ 的瑞利密度在 $u>0$ 时为 $\frac{u e^{-\frac{u^2}{2\sigma^2}}}{\sigma^2}$，在其余处为零，$\sigma>0$。判断过程是否平稳。`,
idea:r`对相位平均，相当于在一圈里均匀选角度。单个余弦平均为零，两个余弦相乘后，只有相位差那部分能保留下来。`,
law:r`本章的平稳指宽平稳，要求二阶矩有限、均值恒定，且 $R_X(t,t+\tau)=E[X(t)X(t+\tau)]$ 只依赖 $\tau$。积化和差公式为 $2\cos u\cos v=\cos(u-v)+\cos(u+v)$。`,
steps:[
r`取 $v=\frac{u^2}{2\sigma^2}$，有 $E(A^2)=\int_0^\infty \frac{u^3e^{-\frac{u^2}{2\sigma^2}}}{\sigma^2}du=2\sigma^2\int_0^\infty ve^{-v}dv=2\sigma^2$。故二阶矩有限。`,
r`独立性给 $E[X(t)]=E(A)\,E[\cos(\omega t+\Theta)]=0$，因为余弦在完整周期上积分为零。`,
r`将两时刻的余弦相乘，得到 $\tfrac12[\cos(\omega\tau)+\cos(2\omega t+\omega\tau+2\Theta)]$。第二项对相位求平均仍为零，再乘 $E(A^2)$ 即得自相关。`
],
answer:r`是平稳过程。$\mu_X=0$，$R_X(\tau)=\sigma^2\cos(\omega\tau)$。`,
check:r`与书后第 422 页一致。$R_X(0)=\sigma^2$，正好是振幅二阶矩的一半。`
},
{
n:2,title:'独立平稳过程相乘或相加',page:355,refs:['14.1','12.2'],tags:['独立过程','乘积过程','和过程'],
question:r`给定两个相互独立的平稳过程 $X(t),Y(t)$。分别证明乘积 $Z_1(t)=X(t)Y(t)$ 与和 $Z_2(t)=X(t)+Y(t)$ 也平稳。`,
idea:r`在乘积中把所有 $X$ 因子放在一起，把所有 $Y$ 因子放在一起。过程间独立允许拆开这两组，但同一过程不同时间的读数仍可能相关。`,
law:r`设原均值为 $m_X,m_Y$，自相关为 $R_X(\tau),R_Y(\tau)$。独立过程的任意两组有限维观测彼此独立，因而两组可积函数乘积的期望能分解。`,
steps:[
r`**乘积**。$E[Z_1(t)]=m_Xm_Y$。取同一时差 $\tau$，$E[X(t)X(t+\tau)Y(t)Y(t+\tau)]=R_X(\tau)R_Y(\tau)$。特别地，二阶矩 $R_X(0)R_Y(0)$ 有限。`,
r`**和**。$E[Z_2(t)]=m_X+m_Y$。展开 $E[Z_2(t)Z_2(t+\tau)]$，两项同源乘积给出 $R_X(\tau)+R_Y(\tau)$。两项交叉乘积的期望都为 $m_Xm_Y$，即便均值非零也只增加一个常数。`
],
answer:r`两者都平稳。$R_{Z_1}(\tau)=R_X(\tau)R_Y(\tau)$，$R_{Z_2}(\tau)=R_X(\tau)+R_Y(\tau)+2m_Xm_Y$，均与起始时刻无关。`,
check:r`书后第 422 页略去证明。令 $Y(t)\equiv c$，乘积的相关变成 $c^2R_X(\tau)$，和的相关多出 $2cm_X+c^2$，与直接展开相同。`
},
{
n:3,title:'平稳过程取固定间隔的差',page:355,refs:['14.1','12.2'],tags:['差分过程','宽平稳','自相关函数'],
question:r`平稳过程 $X(t)$ 定义在实轴上，自相关记为 $R_X(\tau)$。固定常数 $a$，构造 $Y(t)=X(t+a)-X(t)$。判断 $Y$ 是否平稳并说明理由。`,
idea:r`做差会消掉相同的平均水平。剩下的问题是，差分过程的自相关是否还含绝对时刻 $t$。`,
law:r`平稳性给 $E[X(t)]=m$，$E[X(u)X(v)]=R_X(v-u)$。判断新过程时对四个乘积分别求时间差。`,
steps:[
r`$E[Y(t)]=m-m=0$，且 $X$ 有有限二阶矩，所以差分也有有限二阶矩。`,
r`把 $Y(t)Y(t+\tau)$ 写成 $[X(t+a)-X(t)][X(t+\tau+a)-X(t+\tau)]$。两项同号乘积都相隔 $\tau$，两项异号乘积的时间差分别是 $\tau-a$ 与 $\tau+a$。`,
r`取期望后得 $R_Y(\tau)=2R_X(\tau)-R_X(\tau-a)-R_X(\tau+a)$。其中 $a$ 固定，没有 $t$。`
],
answer:r`$Y$ 平稳，均值为 0，自相关为 $2R_X(\tau)-R_X(\tau-a)-R_X(\tau+a)$。`,
check:r`与书后第 422 页一致。令 $\tau=0$，由自相关是偶函数得 $D(Y(t))=2[R_X(0)-R_X(a)]\ge0$。`
},
{
n:4,title:'滑动时间窗里的泊松计数',page:355,refs:['14.1','12.3'],tags:['平稳增量','泊松过程','区间重叠'],
question:r`强度 $\lambda$ 的泊松过程 $N(t)$ 从 $t=0$ 开始。用固定窗口 $L>0$ 记录 $Y(t)=N(t+L)-N(t)$，其中 $t\ge0$。求 $Y$ 的均值函数与自相关函数，并判断其平稳性。`,
idea:r`把两个长度相同的窗口放到时间线上。两次读数的关联只来自两窗口都覆盖到的那一段。`,
law:r`长度 $h$ 的区间内，泊松计数的均值和方差均为 $\lambda h$，不相交区间的增量相互独立。$R_Y(s,t)=C_Y(s,t)+\mu_Y(s)\mu_Y(t)$。`,
steps:[
r`每个 $Y(t)$ 都服从参数 $\lambda L$ 的泊松分布，故均值为 $\lambda L$，方差也为 $\lambda L$。`,
r`令 $\tau=t-s$。窗口 $(s,s+L]$ 与 $(t,t+L]$ 的重叠长度为 $d=\max(L-|\tau|,0)$。把两次计数写成 $U+V$ 与 $V+W$，其中 $V$ 数重叠段，$U,W$ 数两侧独占段。三者相互独立。`,
r`$C_Y(s,t)=\operatorname{Cov}(U+V,V+W)=D(V)=\lambda d$。加上两个均值的乘积即得自相关，它只与时间差有关。`
],
answer:r`$Y$ 是平稳过程，$\mu_Y=\lambda L$，
$$R_Y(\tau)=\lambda^2L^2+\lambda\max(L-|\tau|,0).$$`,
check:r`与书后第 422 页的分段式相同。窗口不相交时协方差为零，但自相关仍为 $\lambda^2L^2$。`
},
{
n:5,title:'指数衰减的相关能否保证均值各态历经？',page:355,refs:['14.2'],tags:['均值各态历经性','绝对可积'],
question:r`平稳过程 $X(t)$ 定义在实轴上，均值为零，$R_X(\tau)=e^{-a|\tau|}(1+a|\tau|)$，其中 $a>0$。它的均值是否具有各态历经性？给出理由。`,
idea:r`考察长时间平均的方差。若相关函数在正半轴上的总面积有限，除以不断增加的观察时间后就会趋于零。`,
law:r`按第 342 页式（2.7），均值各态历经的判据为
$$\lim_{T\to\infty}\frac1T\int_0^{2T}\left(1-\frac{u}{2T}\right)C_X(u)\,du=0,$$
其中 $C_X(u)=R_X(u)-\mu_X^2$。`,
steps:[
r`这里 $\mu_X=0$，故 $C_X=R_X$，且被积的协方差非负。令 $v=au$，$\int_0^\infty e^{-au}(1+au)\,du=\frac1a\int_0^\infty e^{-v}(1+v)\,dv=\frac{2}{a}$。`,
r`在 $0\le u\le2T$ 上权重 $1-\frac{u}{2T}$ 介于 0 和 1，所以上述判据中的有限 $T$ 表达式介于 0 与 $\frac{2}{aT}$ 之间。后者趋于零。`
],
answer:r`均值具有各态历经性。沿一条轨道计算的时间均值按本章的均方意义趋于 0。`,
check:r`与书后第 422 页一致。这里检验的是均值，尚未检验乘积过程，不能据此推出自相关也各态历经。`
},
{
n:6,title:'相位能平均掉，振幅呢？',page:355,refs:['14.2','14.1'],tags:['各态历经过程','随机振幅','均方值'],
question:r`沿用第 1 题的 $X(t)=A\cos(\omega t+\Theta)$。$\omega$ 为常数，相位 $\Theta\sim U(0,2\pi)$，独立的瑞利振幅 $A$ 在 $u>0$ 的密度为 $\frac{u e^{-\frac{u^2}{2\sigma^2}}}{\sigma^2}$，$\sigma>0$。判断 $X$ 是否为各态历经过程，并说明原因。`,
idea:r`同一条轨道不停振荡，但从头到尾共用同一个振幅。即使时间平均能消掉相位，平方后的平均仍会留下振幅信息。`,
law:r`按本章定义，均值与自相关都要具有各态历经性。只要在某个时差上，时间相关与集平均不一致，就足以否定。第 1 题给 $R_X(\tau)=\sigma^2\cos(\omega\tau)$。`,
steps:[
r`若 $\omega\ne0$，每条轨道的时间均值都为 0。利用积化和差，$X(t)X(t+\tau)=\frac{A^2}{2}[\cos(\omega\tau)+\cos(2\omega t+\omega\tau+2\Theta)]$。`,
r`长时间平均消去第二项。在 $\tau=0$，时间均方为 $\frac{A^2}{2}$。集平均却为 $R_X(0)=\frac{E(A^2)}{2}=\sigma^2$。瑞利振幅连续且非退化，恰有 $\frac{A^2}{2}=\sigma^2$ 的概率为 0。`,
r`题中也允许 $\omega=0$。这时每条轨道都是常数 $A\cos\Theta$，时间均值仍是这个随机数，不会以概率 1 等于总体均值 0。`
],
answer:r`不是各态历经过程。非零频率时均值各态历经，均方值和自相关不具备所要求的各态历经性。零频率时连均值也不满足。`,
check:r`与书后第 422 页一致。即使观察无限多个周期，单条轨道也只包含一次抽取的 $A$。`
},
{
n:7,title:'两条证明路线，衰减与周期',page:355,refs:['14.2','14.1'],tags:['均值各态历经定理','随机相位周期过程','充分条件'],
question:r`证明以下两点。
1. 平稳过程 $X$ 的协方差若满足 $\int_{-\infty}^{\infty}|C_X(u)|\,du<\infty$，则其均值具有各态历经性。
2. 第 338 页第 1 节例 1 中，$s$ 为周期 $T$ 的确定函数，$\Theta\sim U(0,T)$，$X(t)=s(t+\Theta)$。在本章二阶矩和积分存在的条件下，证明该过程各态历经。`,
idea:r`第一问用积分上界。第二问的相关可能一直周期性重复，直接利用每个完整周期的时间平均与起点无关更合适。`,
law:r`均值各态历经判据是长时间均值的方差趋于 0。过程各态历经还要求每个固定 $\tau$ 的时间相关等于 $R_X(\tau)$。对可积的周期函数，任一段完整周期的积分相同。`,
steps:[
r`**第一问**。将时间平均写为 $M_H=(2H)^{-1}\int_{-H}^H X(t)\,dt$。其均值为 $\mu_X$。在协方差二重积分中按时差合并，同一时差 $u$ 的重叠长度为 $2H-|u|$，于是
$$D(M_H)=\frac1H\int_0^{2H}\left(1-\frac u{2H}\right)C_X(u)\,du.$$`,
r`因权重介于 0 和 1，$0\le D(M_H)\le H^{-1}\int_0^\infty|C_X(u)|\,du\to0$。由教材的均值各态历经定理得证。`,
r`**第二问的集平均**。相位均匀，平移积分区间不改变整周期积分，所以 $\mu_X=T^{-1}\int_0^T s(u)\,du$，$R_X(\tau)=T^{-1}\int_0^T s(u)s(u+\tau)\,du$。后者只依赖时差，故过程平稳。`,
r`**第二问的时间平均**。固定任一相位，$s(t+\Theta)$ 与 $s(t+\Theta)s(t+\tau+\Theta)$ 都以 $T$ 为周期。把长区间分成若干完整周期和一段不足 $T$ 的余段。余段积分绝对值受一个周期的绝对值积分控制，除以总长度后趋于 0，完整周期平均恰为上一步两式。`
],
answer:r`绝对可积的协方差足以保证均值各态历经。均匀随机相位周期过程的时间均值与时间相关均等于对应集平均，故是各态历经过程。`,
check:r`书后第 422 页略。第二问允许周期相关函数不衰减，说明第一问的绝对可积条件是充分条件，不是必要条件。`
},
{
n:8,title:'三角脉冲列的平均值和均方值',page:355,refs:['14.1','14.2'],tags:['随机相位周期过程','三角脉冲','时间均值','均方值'],
question:r`一列周期为 $T>0$、峰高为 $A$ 的三角脉冲具有均匀随机起点 $t_0\sim U(0,T)$。每个周期从 $t_0+kT$ 开始，在前 $\frac{T}{8}$ 内由 0 线性升到 $A$，再用 $\frac{T}{8}$ 线性降回 0，剩余时间保持 0，$k$ 为整数。分别求
1. 固定时刻的总体均值 $\mu_X$ 与均方值 $\Psi_X^2$。
2. 一条样本轨道的时间平均 $\langle X(t)\rangle$ 与 $\langle X^2(t)\rangle$。`,
idea:r`均匀随机起点使固定时刻等可能落在一个周期的任何位置。均值看面积，均方值先把高度平方，再算面积。`,
law:r`若一个周期的波形记为 $s(u)$，则 $E[X^k(t)]=T^{-1}\int_0^T s^k(u)\,du$。对每条周期轨道，长时间平均同样等于一个周期内的平均。`,
steps:[
r`单个脉冲是底宽 $\frac{T}{4}$、高 $A$ 的三角形。其面积为 $\frac{(\frac{T}{4})A}{2}=\frac{AT}{8}$。除以整个周期 $T$ 得 $\mu_X=\frac{A}{8}$。`,
r`上升段 $s(u)=\frac{8Au}{T}$，其中 $0\le u\le \frac{T}{8}$。下降段对称，故
$$\Psi_X^2=\frac2T\int_0^{\frac{T}{8}}\left(\frac{8Au}{T}\right)^2du
=\frac{128A^2}{T^3}\frac{(\frac{T}{8})^3}{3}=\frac{A^2}{12}.$$`,
r`固定相位后，各个完整周期对 $X$ 和 $X^2$ 积分的贡献都相同。时间足够长时，头尾不足一周期部分的占比趋于 0，因此两项时间平均仍等于上述结果。`
],
answer:r`$\mu_X=\langle X(t)\rangle=\frac{A}{8}$，$\Psi_X^2=\langle X^2(t)\rangle=\frac{A^2}{12}$。`,
check:r`与书后第 422 页一致。另一种核算是固定时刻有 $\frac{1}{4}$ 的概率落在脉冲内，条件高度在 $0$ 到 $A$ 间均匀，因此均方为 $(\frac{1}{4})(\frac{A^2}{3})$。`
},
{
n:9,title:'用自相关限制短时间内的大变化',page:355,refs:['14.3','4.2'],tags:['切比雪夫不等式','增量','自相关函数'],
question:r`实平稳过程 $X(t)$ 的自相关为 $R_X(\tau)$。证明对于任意 $a>0$ 和允许的时差 $\tau$，间隔 $\tau$ 的读数之差满足
$$P\{|X(t+\tau)-X(t)|\ge a\}\le\frac{2[R_X(0)-R_X(\tau)]}{a^2}.$$`,
idea:r`把两次读数之差看作一个新的随机变量。它的均值为零，二阶矩能用自相关直接算出。`,
law:r`若 $D$ 有有限二阶矩，则 $D^2\ge a^2\mathbf1\{|D|\ge a\}$，所以 $P(|D|\ge a)\le \frac{E(D^2)}{a^2}$。均值为零时也就是切比雪夫不等式。`,
steps:[
r`令 $D=X(t+\tau)-X(t)$。平稳性给出 $E(D)=\mu_X-\mu_X=0$，且 $E[X^2(t+\tau)]=E[X^2(t)]=R_X(0)$。`,
r`展开平方可得 $E(D^2)=E[X^2(t+\tau)]+E[X^2(t)]-2E[X(t+\tau)X(t)]=2[R_X(0)-R_X(\tau)]$。`,
r`在事件 $|D|\ge a$ 上，平方至少为 $a^2$。对第一步的增量应用上面的不等式，即得到题设上界。`
],
answer:r`$P(|X(t+\tau)-X(t)|\ge a)\le \frac{2[R_X(0)-R_X(\tau)]}{a^2}$。相关越接近零时差的相关值，上界就越小。`,
check:r`书后第 422 页略。$\tau=0$ 时两边都为零。若上界大于 1，仍可与概率上界 1 取较小值。`
},
{
n:10,title:'由自相关的周期推出过程的周期',page:355,refs:['14.3'],tags:['周期平稳过程','均方差','几乎必然'],
question:r`已知 $X(t)$ 是平稳过程，而且自相关函数满足 $R_X(\tau+T_0)=R_X(\tau)$，其中 $T_0>0$。按本章定义证明 $T_0$ 也是该过程的一个周期。`,
idea:r`周期性首先给出 $R_X(T_0)=R_X(0)$。检查相隔恰好一个周期的两次读数，其差的平方期望还有多大。`,
law:r`若 $E(Z^2)=0$，则 $P(Z=0)=1$。教材以对每个固定 $t$ 都有 $P\{X(t+T_0)=X(t)\}=1$ 来定义这种周期性。`,
steps:[
r`令 $Z=X(t+T_0)-X(t)$。由平稳性，两个平方项的期望都等于 $R_X(0)$，交叉乘积的期望等于 $R_X(T_0)$。`,
r`因此 $E(Z^2)=2[R_X(0)-R_X(T_0)]=0$。由于平方非负，$Z$ 必以概率 1 为零。`
],
answer:r`对任意固定 $t$，$P\{X(t+T_0)=X(t)\}=1$。按教材定义，$X$ 是以 $T_0$ 为周期的平稳过程。`,
check:r`书后第 422 页略。第 345–346 页给出了反向性质。这里没有要求 $T_0$ 是最小正周期，也没有额外假设所有样本轨道连续。`
},
{
n:11,title:'从带噪声的雷达回波中找延迟',page:355,refs:['14.1','14.3'],tags:['互相关函数','平稳相关','时延'],
question:r`设雷达发射信号为 $X(t)$，回波的延迟为 $\tau_1$、衰减系数为很小的正数 $a$。实际接收信号为 $Y(t)=aX(t-\tau_1)+N(t)$，其中 $N$ 是噪声。
1. 若 $X$ 和 $N$ 平稳相关，证明 $X$ 和 $Y$ 也平稳相关。
2. 再假设 $N$ 的均值为零且与 $X$ 独立，求 $R_{XY}(\tau)$。`,
idea:r`先核对新信号自身的均值和自相关，再研究它与原信号的互相关。教材把时差加在第二个变量上，回波延迟应从这个时差中扣掉。`,
law:r`$R_{UV}(\tau)=E[U(t)V(t+\tau)]$。两个过程平稳相关，要求两者各自平稳，且互相关只依赖时差。对实过程 $R_{VU}(\tau)=R_{UV}(-\tau)$。`,
steps:[
r`$Y$ 的均值为 $a\mu_X+\mu_N$。展开 $E[Y(t)Y(t+\tau)]$，得到
$$R_Y(\tau)=a^2R_X(\tau)+R_N(\tau)+aR_{XN}(\tau+\tau_1)+aR_{NX}(\tau-\tau_1).$$
各项都只依赖 $\tau$，故 $Y$ 平稳。`,
r`再展开 $E[X(t)Y(t+\tau)]$。信号项为 $aE[X(t)X(t+\tau-\tau_1)]$，噪声项为 $E[X(t)N(t+\tau)]$。合并得到 $aR_X(\tau-\tau_1)+R_{XN}(\tau)$，与 $t$ 无关。`,
r`第二问中，独立给 $R_{XN}(\tau)=\mu_X\mu_N$，而 $\mu_N=0$，所以这项消失。`
],
answer:r`第一问中 $X,Y$ 平稳相关。第二问中 $R_{XY}(\tau)=aR_X(\tau-\tau_1)$，自相关的零时差峰移到了 $\tau_1$。`,
check:r`书后第 422 页第 1 问略，第 2 问一致。取 $\tau=\tau_1$ 可直接得到 $aE[X(t)^2]=aR_X(0)$，核对了时差的符号。`
},
{
n:12,title:'连续谱与两条离散谱线',page:356,refs:['14.4'],tags:['均方值','功率谱密度','频移','冲激函数'],
question:r`平稳过程的自相关函数为 $R_X(\tau)=4e^{-|\tau|}\cos(\pi\tau)+\cos(3\pi\tau)$。求该过程的均方值和功率谱密度。`,
idea:r`第一项是在指数衰减上叠加振荡，对应两个平滑的谱峰。第二项不衰减，对应两条冲激谱线。`,
law:r`本书取 $S_X(\omega)=\int_{\mathbb R}R_X(\tau)e^{-i\omega\tau}d\tau$，逆变换带 $\frac{1}{2\pi}$。$E[X^2(t)]=R_X(0)$。时域乘 $\cos(c\tau)$，频谱变为 $\frac12[S(\omega-c)+S(\omega+c)]$。`,
steps:[
r`令 $\tau=0$，得 $R_X(0)=4+1=5$。这是均方值，不需要先求均值。`,
r`$e^{-|\tau|}$ 的变换为 $2\int_0^\infty e^{-u}\cos(\omega u)\,du=\frac{2}{1+\omega^2}$。乘 $4\cos(\pi\tau)$ 后，频谱分别向 $\pi$ 和 $-\pi$ 平移，每份再乘 $\frac{4}{2}$。`,
r`把 $\cos(3\pi\tau)$ 写成两项复指数的平均。由于 $e^{ic\tau}$ 的变换为 $2\pi\delta(\omega-c)$，这项产生 $\pi[\delta(\omega-3\pi)+\delta(\omega+3\pi)]$。`
],
answer:r`均方值为 5，功率谱密度为
$$\begin{aligned}
S_X(\omega)={}&\frac4{1+(\omega-\pi)^2}+\frac4{1+(\omega+\pi)^2}\\
&+\pi[\delta(\omega-3\pi)+\delta(\omega+3\pi)].
\end{aligned}$$`,
check:r`与书后第 422 页一致。两个连续谱峰的总面积为 $8\pi$，两条冲激的总权重为 $2\pi$，合计除以 $2\pi$ 正好为 5。`
},
{
n:13,title:'从有理式功率谱读出均方值',page:356,refs:['14.4'],tags:['功率谱积分','部分分式','均方值'],
question:r`已知平稳过程的功率谱密度 $S_X(\omega)=\frac{\omega^2}{\omega^4+3\omega^2+2}$。求 $E[X^2(t)]$。`,
idea:r`均方值对应零时差。此时逆变换中的指数因子等于 1，只需积分整个功率谱。`,
law:r`$R_X(0)=\frac1{2\pi}\int_{-\infty}^{\infty}S_X(\omega)d\omega$。对 $c>0$，$\int_{\mathbb R}(\omega^2+c^2)^{-1}d\omega=\frac{\pi}{c}$，可由反正切求得。`,
steps:[
r`分母为 $(\omega^2+1)(\omega^2+2)$。设部分分式为 $\frac{A}{\omega^2+1}+\frac{B}{\omega^2+2}$，通分比较得 $A+B=1$，$2A+B=0$。`,
r`解得 $A=-1,B=2$。分别取 $c=1,\sqrt2$ 积分，$\int_{\mathbb R}S_X(\omega)d\omega=-\pi+\frac{2\pi}{\sqrt2}$。`,
r`按逆变换的归一化系数除以 $2\pi$，得 $R_X(0)=\frac{\sqrt2-1}{2}$。`
],
answer:r`均方值为 $\displaystyle\frac{\sqrt2-1}{2}\approx0.2071$。`,
check:r`与书后第 422 页一致。也可以分别逆变换为 $-\frac12e^{-|\tau|}+\frac1{\sqrt2}e^{-\sqrt2|\tau|}$，再代入 $\tau=0$。`
},
{
n:14,title:'三角形自相关对应怎样的谱？',page:356,refs:['14.4'],tags:['维纳－辛钦公式','三角函数','零频极限'],
question:r`平稳过程的自相关在 $|\tau|\le T$ 时为 $1-\frac{|\tau|}{T}$，在 $|\tau|>T$ 时为零，其中 $T>0$。求 $S_X(\omega)$。`,
idea:r`从图形看，自相关是以零点为中心、高 1、底宽 $2T$ 的三角形。利用偶性，把双边傅里叶积分变成单边余弦积分。`,
law:r`若自相关实偶且绝对可积，$S_X(\omega)=2\int_0^\infty R_X(u)\cos(\omega u)\,du$。在 $\omega=0$ 处，直接积分自相关即可。`,
steps:[
r`由于支撑区间有限，$S_X(\omega)=2\int_0^T(1-\frac{u}{T})\cos(\omega u)\,du$。`,
r`当 $\omega\ne0$，对余弦积分并对线性因子求导。边界项 $2[\frac{(1-\frac{u}{T})\sin(\omega u)}{\omega}]_0^T=0$，留下 $\frac2{T\omega}\int_0^T\sin(\omega u)\,du=\frac{2(1-\cos(\omega T))}{T\omega^2}$。`,
r`用 $1-\cos v=2\sin^2(\frac{v}{2})$ 改写。当 $\omega=0$，谱值等于三角形面积 $2T\times\frac{1}{2}=T$。`
],
answer:r`$$S_X(\omega)=\begin{cases}\dfrac4{T\omega^2}\sin^2(\frac{\omega T}{2}),&\omega\ne0,\\T,&\omega=0.\end{cases}$$`,
check:r`与书后第 422 页的非零频率公式一致，并补出零频值。由 $\frac{\sin u}{u}\to1$ 也可得 $S_X(0)=T$。`
},
{
n:15,title:'含零频冲激的三角形谱',page:356,refs:['14.4'],tags:['逆傅里叶变换','冲激函数','零时差'],
question:r`某平稳过程的谱由两部分组成。一部分为 $8\delta(\omega)$，另一部分在 $|\omega|<10$ 时为 $20(1-\frac{|\omega|}{10})$，在其余处为零。求自相关函数 $R_X(\tau)$。`,
idea:r`把零频尖峰单独处理。它在时间域贡献常数，剩下的三角形谱可直接用上题的积分结果。`,
law:r`$R_X(\tau)=\frac1{2\pi}\int_{\mathbb R}S_X(\omega)e^{i\omega\tau}d\omega$。冲激函数采样性质给 $\int_{\mathbb R}\delta(\omega)e^{i\omega\tau}d\omega=1$。`,
steps:[
r`零频冲激贡献 $\frac{8}{2\pi}=\frac{4}{\pi}$，对全部时差都相同。`,
r`对 $\tau\ne0$，利用偶性，三角形谱的贡献为
$$\frac{20}{\pi}\int_0^{10}(1-\frac{\omega}{10})\cos(\omega\tau)d\omega
=\frac{2(1-\cos(10\tau))}{\pi\tau^2}
=\frac{4\sin^2(5\tau)}{\pi\tau^2}.$$
中间等式由分部积分得到。`,
r`$\tau\to0$ 时 $\frac{\sin(5\tau)}{\tau}\to5$。故零时差的自相关为 $(\frac{4}{\pi})(1+25)=\frac{104}{\pi}$。`
],
answer:r`$\displaystyle R_X(\tau)=\frac4\pi\left(1+\frac{\sin^2(5\tau)}{\tau^2}\right)$（$\tau\ne0$），$R_X(0)=\frac{104}{\pi}$。`,
check:r`与书后第 422 页一致，并补上 $\tau=0$ 处的连续延拓。三角形谱面积为 200，加上冲激权重 8 后除以 $2\pi$，同样得到 $\frac{104}{\pi}$。`
},
{
n:16,title:'随机相位调制让功率谱分成两份',page:356,refs:['14.1','14.4'],tags:['随机相位','调制','频谱平移'],
question:r`平稳过程 $X(t)$ 的自相关和功率谱分别是 $R_X,S_X$。令 $Y(t)=X(t)\cos(\omega_0t+\Theta)$，其中 $\omega_0$ 为常数，$\Theta$ 在 $(0,2\pi)$ 上均匀分布并独立于整个 $X$。证明
1. $Y$ 平稳且 $R_Y(\tau)=\tfrac12R_X(\tau)\cos(\omega_0\tau)$。
2. $S_Y(\omega)=\tfrac14[S_X(\omega-\omega_0)+S_X(\omega+\omega_0)]$。`,
idea:r`第一个 $\frac{1}{2}$ 来自两个余弦相乘，第二个 $\frac{1}{2}$ 来自把余弦写成一对复指数。`,
law:r`相位均匀时 $E[\cos(c+\Theta)]=E[\cos(c+2\Theta)]=0$。若 $R_X$ 的傅里叶变换为 $S_X$，则 $R_X(\tau)e^{ic\tau}$ 的变换为 $S_X(\omega-c)$。`,
steps:[
r`由独立性，$E[Y(t)]=E[X(t)]E[\cos(\omega_0t+\Theta)]=0$，同时 $E[Y^2(t)]\le E[X^2(t)]<\infty$。`,
r`令 $u=\omega_0t+\Theta$。两时刻余弦的乘积为 $\frac12[\cos(\omega_0\tau)+\cos(2u+\omega_0\tau)]$。相位平均消去第二项。再乘 $E[X(t)X(t+\tau)]$ 即得 $R_Y(\tau)=\frac{R_X(\tau)\cos(\omega_0\tau)}{2}$，只依赖时差。`,
r`将结果改写为 $\tfrac14R_X(\tau)[e^{i\omega_0\tau}+e^{-i\omega_0\tau}]$。分别用频移公式取傅里叶变换，得到两份平移后的谱。`
],
answer:r`$Y$ 是零均值平稳过程，$R_Y(\tau)=\tfrac12R_X(\tau)\cos(\omega_0\tau)$，$S_Y(\omega)=\tfrac14[S_X(\omega-\omega_0)+S_X(\omega+\omega_0)]$。`,
check:r`书后第 422 页略。两份谱各保留原谱四分之一的面积，总面积减半，恰与 $R_Y(0)=\frac{R_X(0)}{2}$ 相符。`
},
{
n:17,title:'信号与延迟副本相加的频谱',page:356,refs:['14.3','14.4'],tags:['时间平移','功率谱密度','线性叠加'],
question:r`平稳过程 $X(t)$ 具有功率谱密度 $S_X(\omega)$。对固定延迟 $T$，令 $Y(t)=X(t)+X(t-T)$。证明 $S_Y(\omega)=2(1+\cos(\omega T))S_X(\omega)$。`,
idea:r`两路信号来自同一过程。展开自相关时不能丢掉交叉项，正是它们产生了频率相关的增益。`,
law:r`本章用 $R_X(\tau)=E[X(t)X(t+\tau)]$。若 $\mathcal F[R_X]=S_X$，则 $\mathcal F[R_X(\tau-T)]=e^{-i\omega T}S_X(\omega)$，反向平移时指数符号相反。`,
steps:[
r`均值为 $2\mu_X$。展开 $E[(X(t)+X(t-T))(X(t+\tau)+X(t+\tau-T))]$，两个同路项都是 $R_X(\tau)$，交叉项分别为 $R_X(\tau-T)$ 和 $R_X(\tau+T)$。`,
r`所以 $R_Y(\tau)=2R_X(\tau)+R_X(\tau-T)+R_X(\tau+T)$，仅依赖时差。对三项分别变换，得 $S_Y(\omega)=[2+e^{-i\omega T}+e^{i\omega T}]S_X(\omega)$。`,
r`由 $e^{iz}+e^{-iz}=2\cos z$，合并两个复指数。`
],
answer:r`$S_Y(\omega)=2[1+\cos(\omega T)]S_X(\omega)=4\cos^2(\frac{\omega T}{2})S_X(\omega)$。`,
check:r`书后第 422 页略。$T=0$ 时 $Y=2X$，谱为原来的 4 倍。若 $\omega T$ 为 $\pi$ 的奇数倍，则这一频率的两路信号恰好抵消。`
}
];
}
