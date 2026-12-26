HW[7]=[
  {
    "n": 1,
    "title": "八只活塞环的直径",
    "page": 176,
    "refs": [
      "7.1",
      "6.3"
    ],
    "tags": [
      "矩估计",
      "样本方差"
    ],
    "question": "抽查 8 只活塞环，直径（毫米）为 74.001、74.005、74.003、74.001、74.000、73.998、74.006、74.002。用矩法估计总体均值和方差，再计算样本方差。",
    "idea": "先减去 74 毫米，再用千分之一毫米作单位，可把小数运算化成整数运算。",
    "law": "矩法用样本均值估计 $\\mu$，用二阶中心矩 $\\frac{\\sum(x_i-\\bar x)^2}{n}$ 估计 $\\sigma^2$。样本方差除以 $n-1$。",
    "steps": [
      "设第 $i$ 只活塞环的直径为 $x_i$，令 $y_i=1000(x_i-74)$，即先减去 $74$ 毫米，再以 $0.001$ 毫米为单位。变换后的数据为 $1,5,3,1,0,-2,6,2$。",
      "将变换后的数据相加，再除以观测个数 $8$，得到\n$$\\bar y=\\frac{1+5+3+1+0-2+6+2}{8}=\\frac{16}{8}=2.$$",
      "由 $x_i=74+10^{-3}y_i$，取平均得到 $\\bar x=74+10^{-3}\\bar y$。矩法令总体均值等于样本均值，因此\n$$\\hat\\mu=\\bar x=74+10^{-3}\\times2=74.002\\text{ 毫米}.$$",
      "各个 $y_i$ 减去均值 $2$，依次得到 $-1,3,1,-1,-2,-4,4,0$。将这些离差分别平方再相加，得到\n$$\\sum_{i=1}^8(y_i-\\bar y)^2=1+9+1+1+4+16+16+0=48.$$",
      "由于 $x_i-\\bar x=10^{-3}(y_i-\\bar y)$，平方后还原系数为 $(10^{-3})^2=10^{-6}$。原数据的离差平方和为\n$$\\sum_{i=1}^8(x_i-\\bar x)^2=10^{-6}\\times48=48\\times10^{-6}\\text{ 平方毫米}.$$",
      "矩法用样本二阶中心矩估计总体方差，分母取样本容量 $n=8$，所以\n$$\\hat\\sigma^2=\\frac{1}{8}\\sum_{i=1}^8(x_i-\\bar x)^2=\\frac{48\\times10^{-6}}{8}=6\\times10^{-6}\\text{ 平方毫米}.$$",
      "计算样本方差时，分母改为 $n-1=7$，因此\n$$s^2=\\frac{48\\times10^{-6}}{7}\\approx6.8571\\times10^{-6}\\text{ 平方毫米}.$$\n两种方差使用相同的离差平方和，故 $\\frac{s^2}{\\hat\\sigma^2}=\\frac{8}{7}$。"
    ],
    "answer": "$\\hat\\mu=74.002$ 毫米，$\\hat\\sigma^2=6\\times10^{-6}$ 平方毫米，$s^2\\approx6.8571\\times10^{-6}$ 平方毫米。",
    "check": "与书后第 419 页一致。两种方差之比 $\\frac{s^2}{\\hat\\sigma^2}=\\frac{8}{7}$，差别来自分母。"
  },
  {
    "n": 2,
    "title": "三类总体的矩法反解",
    "page": 176,
    "refs": [
      "7.1",
      "4.1"
    ],
    "tags": [
      "矩估计",
      "估计量",
      "估计值"
    ],
    "question": "对下列总体取独立样本 $X_1,\\ldots,X_n$，观测为 $x_i$，分别求未知参数的矩估计量和估计值。两种密度在所列区间外为零。（1）$f(x)=\\theta c^\\theta x^{-(\\theta+1)}$，$x>c$，已知 $c>0$，$\\theta>1$。（2）$f(x)=\\sqrt\\theta\\,x^{\\sqrt\\theta-1}$，$0\\le x\\le1$，$\\theta>0$。（3）总体 $b(m,p)$，$m$ 为已知正整数，$0<p<1$。",
    "idea": "每个模型只有一个待估参数，先求期望，再令它等于样本均值。",
    "law": "一阶矩方程为 $E_\\theta(X)=\\bar X$。在样本变量上解出的是估计量，代入实测值后得到估计值。",
    "steps": [
      "三个总体各有一个未知参数，用一阶矩方程 $E_\\theta(X)=\\bar X$ 求解。其中 $\\bar X=\\frac{1}{n}\\sum_{i=1}^nX_i$ 是样本均值，将它换成观测均值 $\\bar x=\\frac{1}{n}\\sum_{i=1}^nx_i$ 就得到估计值。",
      "（1）密度仅在 $x>c$ 时非零，计算期望时积分下限为 $c$，上限为 $+\\infty$。将 $x$ 与密度中的幂相乘，得到\n$$E(X)=\\int_c^\\infty x\\theta c^\\theta x^{-(\\theta+1)}\\,dx=\\theta c^\\theta\\int_c^\\infty x^{-\\theta}\\,dx.$$",
      "（1）$x^{-\\theta}$ 的原函数为 $\\frac{x^{1-\\theta}}{1-\\theta}$。因为 $\\theta>1$，所以 $1-\\theta<0$，当 $b\\to\\infty$ 时 $b^{1-\\theta}\\to0$，故\n$$\\int_c^\\infty x^{-\\theta}\\,dx=\\lim_{b\\to\\infty}\\frac{b^{1-\\theta}-c^{1-\\theta}}{1-\\theta}=\\frac{c^{1-\\theta}}{\\theta-1}.$$",
      "（1）将积分结果代回期望，利用 $c^\\theta c^{1-\\theta}=c$，得到\n$$E(X)=\\theta c^\\theta\\frac{c^{1-\\theta}}{\\theta-1}=\\frac{\\theta c}{\\theta-1}.$$\n令它等于 $\\bar X$，两边乘以 $\\theta-1$，得到 $\\theta c=\\theta\\bar X-\\bar X$。",
      "（1）把含 $\\theta$ 的项移到同一边，得到 $\\theta(\\bar X-c)=\\bar X$。每个观测均大于 $c$，故 $\\bar X-c>0$，解得矩估计量和估计值分别为\n$$\\hat\\theta=\\frac{\\bar X}{\\bar X-c},\\qquad \\frac{\\bar x}{\\bar x-c}.$$\n由于 $c>0$，所得结果大于 $1$。",
      "（2）令 $a=\\sqrt\\theta$，则 $a>0$，密度为 $ax^{a-1}$。在密度非零的区间 $[0,1]$ 上计算期望，得到\n$$E(X)=\\int_0^1x\\cdot ax^{a-1}\\,dx=a\\int_0^1x^a\\,dx.$$",
      "（2）$x^a$ 的原函数为 $\\frac{x^{a+1}}{a+1}$。由于 $a+1>0$，在下限 $0$ 处原函数取值为 $0$，因此\n$$E(X)=a\\left[\\frac{x^{a+1}}{a+1}\\right]_0^1=a\\frac{1^{a+1}-0^{a+1}}{a+1}=\\frac{a}{a+1}.$$",
      "（2）令 $\\frac{a}{a+1}=\\bar X$，两边乘以 $a+1$，得到 $a=a\\bar X+\\bar X$。移项并提取 $a$，得到 $a(1-\\bar X)=\\bar X$，所以 $a=\\frac{\\bar X}{1-\\bar X}$。",
      "（2）样本几乎必然满足 $0<\\bar X<1$，因此求出的 $a$ 为正。再利用 $\\theta=a^2$，得到矩估计量和估计值分别为\n$$\\hat\\theta=\\left(\\frac{\\bar X}{1-\\bar X}\\right)^2,\\qquad \\left(\\frac{\\bar x}{1-\\bar x}\\right)^2.$$",
      "（3）二项变量 $X$ 表示 $m$ 次独立伯努利试验中的成功次数。每次试验的成功指示变量期望为 $p$，将 $m$ 个指示变量的期望相加，得到 $E(X)=mp$。",
      "（3）令 $mp=\\bar X$，由于 $m$ 为已知正整数，两边同除以 $m$，得到矩估计量和估计值分别为\n$$\\hat p=\\frac{\\bar X}{m},\\qquad \\frac{\\bar x}{m}.$$",
      "（3）当所有观测均为 $0$ 时，$\\bar x=0$，矩方程给出 $p=0$；当所有观测均为 $m$ 时，$\\bar x=m$，矩方程给出 $p=1$。这两种情形在题设开区间 $0<p<1$ 内均无解。"
    ],
    "answer": "三项估计量依次为 $\\frac{\\bar X}{\\bar X-c},\\ [\\frac{\\bar X}{1-\\bar X}]^2,\\ \\frac{\\bar X}{m}$。估计值依次为 $\\frac{\\bar x}{\\bar x-c},\\ [\\frac{\\bar x}{1-\\bar x}]^2,\\ \\frac{\\bar x}{m}$。",
    "check": "书后第 419 页给出上述估计量。第（3）问全为 0 或全为 $m$ 时矩方程的解落在边界，严格开参数区间内无解。"
  },
  {
    "n": 3,
    "title": "对数似然的三个极大值",
    "page": 176,
    "refs": [
      "7.1",
      "6.1"
    ],
    "tags": [
      "最大似然估计",
      "对数似然函数"
    ],
    "question": "仍取 $n$ 个独立同分布的观测 $x_i$，分别求最大似然估计值和估计量。（1）$x>c$ 时密度为 $\\theta c^\\theta x^{-\\theta-1}$，$c>0$ 已知，$\\theta>1$。（2）$[0,1]$ 上密度为 $\\sqrt\\theta x^{\\sqrt\\theta-1}$，$\\theta>0$。两密度区间外均为零。（3）二项总体 $b(m,p)$，$m$ 已知，$0<p<1$。",
    "idea": "先保留所有含参数的因子，取对数后再求导，最后检查解能否落在题设参数范围内。",
    "law": "独立样本的对数似然是各项对数之和。严格凹函数的内部驻点为唯一极大点，若参数空间开边界被排除，可能只有上确界。",
    "steps": [
      "（1）由于样本相互独立，且各个 $x_i>c$，联合密度等于各密度的乘积。将相同的因子合并，得到似然函数\n$$L(\\theta)=\\prod_{i=1}^n\\theta c^\\theta x_i^{-\\theta-1}=\\theta^nc^{n\\theta}\\prod_{i=1}^nx_i^{-\\theta-1}.$$",
      "（1）取自然对数，将乘积变为求和，再把含 $\\theta$ 的项集中起来，得到\n$$\\begin{aligned}\n\\ell(\\theta)&=n\\ln\\theta+n\\theta\\ln c-(\\theta+1)\\sum_{i=1}^n\\ln x_i\\\\\n&=n\\ln\\theta-\\theta\\sum_{i=1}^n\\ln\\left(\\frac{x_i}{c}\\right)-\\sum_{i=1}^n\\ln x_i.\n\\end{aligned}$$",
      "（1）记 $A=\\sum_{i=1}^n\\ln\\left(\\frac{x_i}{c}\\right)$。每个 $\\frac{x_i}{c}>1$，所以 $A>0$。最后一项与 $\\theta$ 无关，求导得到\n$$\\ell'(\\theta)=\\frac{n}{\\theta}-A,\\qquad \\ell''(\\theta)=-\\frac{n}{\\theta^2}<0.$$",
      "（1）令 $\\ell'(\\theta)=0$，得到 $\\frac{n}{\\theta}=A$，即 $A\\theta=n$，解得 $\\theta=\\frac{n}{A}$。二阶导数恒负，故当 $\\frac{n}{A}>1$，即 $A<n$ 时，该驻点是唯一极大点。",
      "（1）当 $A<n$ 时，最大似然估计值和对应的估计量分别为\n$$\\frac{n}{\\sum_{i=1}^n\\ln\\left(\\frac{x_i}{c}\\right)},\\qquad \\hat\\theta=\\frac{n}{\\sum_{i=1}^n\\ln\\left(\\frac{X_i}{c}\\right)}.$$\n估计量公式适用于相应的随机样本满足内点条件时。",
      "（1）若 $A\\ge n$，则对任意 $\\theta>1$ 都有 $\\frac{n}{\\theta}<n\\le A$，故 $\\ell'(\\theta)<0$。似然随 $\\theta$ 增大而减小，只能在 $\\theta\\downarrow1$ 时逼近上确界，题设范围内不存在最大似然估计值。",
      "（2）令 $a=\\sqrt\\theta>0$。样本几乎必然满足 $0<x_i<1$，由独立性写出似然函数，再取对数，得到\n$$L(a)=a^n\\prod_{i=1}^nx_i^{a-1},\\qquad \\ell(a)=n\\ln a+(a-1)\\sum_{i=1}^n\\ln x_i.$$",
      "（2）记 $B=\\sum_{i=1}^n\\ln x_i$。因为每个 $\\ln x_i<0$，所以 $B<0$。对 $a$ 求一阶、二阶导数，得到\n$$\\ell'(a)=\\frac{n}{a}+B,\\qquad \\ell''(a)=-\\frac{n}{a^2}<0.$$",
      "（2）令 $\\frac{n}{a}+B=0$，两边乘以 $a$，得到 $n+aB=0$，所以 $\\hat a=-\\frac{n}{B}>0$。该驻点位于参数范围内，且对数似然严格凹，因此它给出唯一最大值。",
      "（2）由于 $\\theta=a^2$，且 $a>0$ 时这一变换一一对应，将 $\\hat a$ 平方，得到最大似然估计值和估计量分别为\n$$\\left(-\\frac{n}{B}\\right)^2=\\frac{n^2}{\\left(\\sum_{i=1}^n\\ln x_i\\right)^2},\\qquad \\hat\\theta=\\frac{n^2}{\\left(\\sum_{i=1}^n\\ln X_i\\right)^2}.$$",
      "（3）每个观测 $x_i$ 对应 $m$ 次试验中的 $x_i$ 次成功和 $m-x_i$ 次失败。由独立性，将各观测的概率相乘，得到\n$$L(p)=\\prod_{i=1}^n\\binom{m}{x_i}p^{x_i}(1-p)^{m-x_i}.$$",
      "（3）记总成功次数为 $K=\\sum_{i=1}^nx_i=n\\bar x$，则总失败次数为 $\\sum_{i=1}^n(m-x_i)=nm-K$。组合数与 $p$ 无关，取对数后将其合并为常数 $C$，得到\n$$\\ell(p)=K\\ln p+(nm-K)\\ln(1-p)+C.$$",
      "（3）利用 $\\ln(1-p)$ 对 $p$ 的导数为 $-\\frac{1}{1-p}$，求导并通分，得到\n$$\\begin{aligned}\n\\ell'(p)&=\\frac{K}{p}-\\frac{nm-K}{1-p}\\\\\n&=\\frac{K(1-p)-(nm-K)p}{p(1-p)}\\\\\n&=\\frac{K-Kp-nmp+Kp}{p(1-p)}=\\frac{K-nmp}{p(1-p)}.\n\\end{aligned}$$",
      "（3）当 $0<K<nm$ 时，令分子 $K-nmp=0$，解得 $p=\\frac{K}{nm}$。在 $0<p<1$ 内分母恒正，分子在该点左侧为正、右侧为负，因此该点使似然达到最大。",
      "（3）将 $K=n\\bar x$ 代入并约去 $n$，得到最大似然估计值和估计量分别为\n$$\\frac{K}{nm}=\\frac{n\\bar x}{nm}=\\frac{\\bar x}{m},\\qquad \\hat p=\\frac{\\bar X}{m}.$$\n上述公式在总成功次数严格介于 $0$ 与 $nm$ 之间时成立。",
      "（3）若 $K=0$，似然正比于 $(1-p)^{nm}$，随 $p$ 增大而减小；若 $K=nm$，似然正比于 $p^{nm}$，随 $p$ 增大而增大。因题设排除 $0$ 和 $1$，这两种情形均只有上确界。"
    ],
    "answer": "有内点解时，估计值依次为 $\\frac{n}{\\sum_i\\ln(\\frac{x_i}{c})},\\ \\frac{n^2}{(\\sum_i\\ln x_i)^2},\\ \\frac{\\bar x}{m}$。将 $x_i,\\bar x$ 换成 $X_i,\\bar X$ 即相应估计量。",
    "check": "书后第 419 页给出内点公式。第（1）问必须另验 $\\hat\\theta>1$，第（3）问须按题设剔除开区间外的解。"
  },
  {
    "n": 4,
    "title": "三种计数模型的参数",
    "page": 176,
    "refs": [
      "7.1",
      "2.2"
    ],
    "tags": [
      "矩估计",
      "最大似然估计",
      "负二项分布"
    ],
    "question": "（1）$X$ 在 1、2、3 上的概率分别是 $\\theta^2,2\\theta(1-\\theta),(1-\\theta)^2$，$0<\\theta<1$。样本为 1、2、1，求矩法与最大似然法的估计值。（2）对泊松总体的 $n$ 个样本，求参数 $\\lambda$ 的最大似然估计量及矩估计量。（3）负二项总体 $P(X=x)=\\binom{x-1}{r-1}p^r(1-p)^{x-r}$，$x=r,r+1,\\ldots$，$r$ 已知。观测为 $x_1,\\ldots,x_n$，求 $p$ 的最大似然估计值。",
    "idea": "伯努利成功和失败的幂次能直接读出似然中所含的次数。",
    "law": "矩法匹配期望，最大似然法最大化独立样本的联合概率。若 $L\\propto p^a(1-p)^b$ 且 $a,b>0$，对数求导得极大点 $p=\\frac{a}{a+b}$。",
    "steps": [
      "（1）按离散型随机变量的期望公式，将每个可能取值乘以对应概率，再相加，得到\n$$\\begin{aligned}\nE(X)&=1\\cdot\\theta^2+2\\cdot2\\theta(1-\\theta)+3(1-\\theta)^2\\\\\n&=\\theta^2+4\\theta-4\\theta^2+3-6\\theta+3\\theta^2\\\\\n&=(1-4+3)\\theta^2+(4-6)\\theta+3=3-2\\theta.\n\\end{aligned}$$",
      "（1）样本均值为 $\\bar x=\\frac{1+2+1}{3}=\\frac{4}{3}$。矩法令 $E(X)=\\bar x$，所以\n$$3-2\\theta=\\frac{4}{3},\\qquad 2\\theta=3-\\frac{4}{3}=\\frac{9-4}{3}=\\frac{5}{3}.$$\n两边除以 $2$，得到矩估计值 $\\hat\\theta=\\frac{5}{6}$。",
      "（1）样本中出现两次 $1$ 和一次 $2$。由独立性，三个观测的联合概率为\n$$L(\\theta)=\\theta^2\\cdot2\\theta(1-\\theta)\\cdot\\theta^2=2\\theta^{2+1+2}(1-\\theta)=2\\theta^5(1-\\theta).$$",
      "（1）取对数得到 $\\ell(\\theta)=\\ln2+5\\ln\\theta+\\ln(1-\\theta)$。求导并通分，得到\n$$\\ell'(\\theta)=\\frac{5}{\\theta}-\\frac{1}{1-\\theta}=\\frac{5(1-\\theta)-\\theta}{\\theta(1-\\theta)}=\\frac{5-6\\theta}{\\theta(1-\\theta)}.$$",
      "（1）在 $0<\\theta<1$ 内分母恒正。令分子 $5-6\\theta=0$，得到 $\\theta=\\frac{5}{6}$。导数在该点左侧为正、右侧为负，故最大似然估计值也是 $\\frac{5}{6}$。",
      "（2）泊松总体的期望为 $E(X)=\\lambda$。用样本均值代替总体的一阶矩，矩方程为 $\\lambda=\\bar X$，因此 $\\lambda$ 的矩估计量为 $\\hat\\lambda=\\bar X$。",
      "（2）泊松变量取值为 $x_i$ 的概率为 $\\frac{e^{-\\lambda}\\lambda^{x_i}}{x_i!}$。将 $n$ 个独立观测的概率相乘，得到\n$$L(\\lambda)=\\prod_{i=1}^n\\frac{e^{-\\lambda}\\lambda^{x_i}}{x_i!}=\\frac{e^{-n\\lambda}\\lambda^{\\sum_{i=1}^nx_i}}{\\prod_{i=1}^nx_i!}.$$",
      "（2）记 $K=\\sum_{i=1}^nx_i=n\\bar x$。取对数后，阶乘项与 $\\lambda$ 无关，将其记为常数 $C$，得到\n$$\\ell(\\lambda)=-n\\lambda+K\\ln\\lambda+C,\\qquad \\ell'(\\lambda)=-n+\\frac{K}{\\lambda}=\\frac{K-n\\lambda}{\\lambda}.$$",
      "（2）当 $K>0$ 时，令 $K-n\\lambda=0$，解得 $\\hat\\lambda=\\frac{K}{n}=\\bar x$。导数在 $\\bar x$ 左侧为正、右侧为负，故最大似然估计量为 $\\hat\\lambda=\\bar X$，与矩估计量相同。",
      "（2）若所有观测均为 $0$，则 $K=0$，似然为 $e^{-n\\lambda}$，随 $\\lambda$ 增大而减小。若允许 $\\lambda=0$，两法均取 $0$；若要求 $\\lambda>0$，似然只有上确界，矩方程也无正解。",
      "（3）负二项变量表示取得第 $r$ 次成功所需的试验次数。观测为 $x_i$ 时，共有 $r$ 次成功和 $x_i-r$ 次失败。由独立性，似然函数为\n$$L(p)=\\prod_{i=1}^n\\binom{x_i-1}{r-1}p^r(1-p)^{x_i-r}.$$",
      "（3）记 $S=\\sum_{i=1}^nx_i$。将各项指数相加，总成功次数为 $nr$，总失败次数为 $S-nr$。组合数与 $p$ 无关，所以\n$$L(p)\\propto p^{nr}(1-p)^{S-nr},\\qquad \\ell(p)=nr\\ln p+(S-nr)\\ln(1-p)+C.$$",
      "（3）对 $p$ 求导，将两项通分，得到\n$$\\begin{aligned}\n\\ell'(p)&=\\frac{nr}{p}-\\frac{S-nr}{1-p}\\\\\n&=\\frac{nr(1-p)-(S-nr)p}{p(1-p)}\\\\\n&=\\frac{nr-nrp-Sp+nrp}{p(1-p)}=\\frac{nr-Sp}{p(1-p)}.\n\\end{aligned}$$",
      "（3）当 $S>nr$ 时，令 $nr-Sp=0$，解得 $p=\\frac{nr}{S}\\in(0,1)$。导数在该点由正变负，所以最大似然估计值为\n$$\\hat p=\\frac{nr}{\\sum_{i=1}^nx_i}=\\frac{nr}{n\\bar x}=\\frac{r}{\\bar x}.$$",
      "（3）若所有观测均为 $r$，则 $S=nr$，似然正比于 $p^{nr}$，随 $p$ 增大而增大。若允许 $p=1$，最大似然估计值为 $1$；若要求 $p<1$，似然只能在 $p\\uparrow1$ 时逼近上确界。"
    ],
    "answer": "（1）两法都为 $\\frac{5}{6}$。（2）两法都为 $\\bar X$。（3）$\\frac{r}{\\bar x}$。",
    "check": "与书后第 419 页一致。第（2）问全零、第（3）问全为 $r$ 分别对应 $\\lambda=0,p=1$，若模型不含相应端点，似然只有上确界。"
  },
  {
    "n": 5,
    "title": "同时估计起点和尺度",
    "page": 176,
    "refs": [
      "7.1",
      "2.4"
    ],
    "tags": [
      "双参数指数分布",
      "最大似然估计",
      "矩估计"
    ],
    "question": "器件寿命 $T$ 的密度为 $\\theta^{-1}e^{-\\frac{t-c}{\\theta}}$（$t\\ge c$），其他位置为零，$c,\\theta>0$ 均未知。将随机抽到的 $n$ 件器件的寿命按小时排为 $x_1\\le\\cdots\\le x_n$。（1）求两参数的最大似然估计值。（2）求两参数的矩估计量。",
    "idea": "参数 $c$ 决定支持集，移动它时先保证所有数据仍在支持集内。",
    "law": "可行条件为 $0<c\\le x_1$。平移后的 $T-c$ 是均值为 $\\theta$ 的指数变量，故 $E(T)=c+\\theta,D(T)=\\theta^2$。",
    "steps": [
      "（1）密度在 $t<c$ 时为零。如果某个观测小于 $c$，整个似然就为零。由于 $x_1\\le\\cdots\\le x_n$，要使所有观测均满足 $x_i\\ge c$，只需满足 $0<c\\le x_1$。",
      "（1）在可行范围内，将独立观测的密度相乘。排序产生的因子与参数无关，因此似然可写成\n$$L(c,\\theta)\\propto\\prod_{i=1}^n\\theta^{-1}e^{-\\frac{x_i-c}{\\theta}}=\\theta^{-n}\\exp\\left(-\\frac{\\sum_{i=1}^n(x_i-c)}{\\theta}\\right).$$",
      "（1）利用 $\\sum_{i=1}^nx_i=n\\bar x$，将指数中的和写成 $\\sum_{i=1}^n(x_i-c)=n\\bar x-nc=n(\\bar x-c)$。取对数得到\n$$\\ell(c,\\theta)=-n\\ln\\theta-\\frac{n(\\bar x-c)}{\\theta}+C.$$",
      "（1）先固定任意 $\\theta>0$。对 $c$ 求偏导得到 $\\frac{\\partial\\ell}{\\partial c}=\\frac{n}{\\theta}>0$，说明对数似然随 $c$ 增大而增大。可行范围的右端点 $x_1$ 可以取到，所以 $\\hat c=x_1$。",
      "（1）将 $c=x_1$ 代入，此时只需对 $\\theta$ 求最大值。对数似然及其导数为\n$$\\begin{aligned}\n\\ell(x_1,\\theta)&=-n\\ln\\theta-\\frac{n(\\bar x-x_1)}{\\theta}+C,\\\\\n\\frac{d\\ell}{d\\theta}&=-\\frac{n}{\\theta}+\\frac{n(\\bar x-x_1)}{\\theta^2}\\\\\n&=\\frac{-n\\theta+n(\\bar x-x_1)}{\\theta^2}=\\frac{n(\\bar x-x_1-\\theta)}{\\theta^2}.\n\\end{aligned}$$",
      "（1）样本不全相等时，至少有一个 $x_i>x_1$，所以 $\\bar x>x_1$。令导数的分子为零，得到 $\\theta=\\bar x-x_1>0$。导数在该点由正变负，故最大似然估计值为\n$$(\\hat c,\\hat\\theta)=(x_1,\\bar x-x_1).$$",
      "（1）若所有寿命均相等，则 $\\bar x=x_1$。取 $c=x_1$ 后，似然正比于 $\\theta^{-n}e^0=\\theta^{-n}$，当 $\\theta\\downarrow0$ 时趋于无穷大，因此不存在使似然达到最大值的正参数 $\\theta$。",
      "（2）令 $Y=T-c$，则 $Y\\ge0$。把 $t=y+c$ 代入原密度，平移变换的导数为 $1$，得到\n$$f_Y(y)=\\frac{1}{\\theta}e^{-\\frac{y}{\\theta}},\\qquad y\\ge0.$$\n因此 $Y$ 服从均值为 $\\theta$、方差为 $\\theta^2$ 的指数分布。",
      "（2）由 $T=c+Y$，加上常数 $c$ 会使期望增加 $c$，方差保持不变。因此总体均值和方差分别为\n$$E(T)=c+E(Y)=c+\\theta,\\qquad D(T)=D(Y)=\\theta^2.$$",
      "（2）有两个未知参数，需要建立两个矩方程。分别用样本均值和样本二阶中心矩匹配总体均值和方差，记\n$$B_2=\\frac{1}{n}\\sum_{i=1}^n(X_i-\\bar X)^2,$$\n便得到 $c+\\theta=\\bar X$ 和 $\\theta^2=B_2$。",
      "（2）由 $\\theta^2=B_2$，结合 $\\theta>0$ 取正平方根，得到 $\\hat\\theta=\\sqrt{B_2}$。再将它代入 $c=\\bar X-\\theta$，得到 $\\hat c=\\bar X-\\sqrt{B_2}$，所以矩估计量为\n$$(\\hat c,\\hat\\theta)=\\left(\\bar X-\\sqrt{B_2},\\sqrt{B_2}\\right).$$",
      "（2）还需检查两个参数的正性。只有 $B_2>0$ 且 $\\bar X>\\sqrt{B_2}$ 时，上述结果才同时满足 $\\theta>0$ 和 $c>0$。若其中任一条件不成立，题设参数范围内没有相应的矩方程解。"
    ],
    "answer": "最大似然估计值为 $(x_1,\\bar x-x_1)$，矩估计量为 $(\\bar X-\\sqrt{B_2},\\sqrt{B_2})$，顺序均为 $(c,\\theta)$。",
    "check": "书后第 419 页给出相同公式。若寿命全相同，$\\theta\\downarrow0$ 时似然无界。若矩法结果不满足两参数均正，则题设范围内没有相应矩方程解。"
  },
  {
    "n": 6,
    "title": "从分组计数估计石灰石比例",
    "page": 176,
    "refs": [
      "7.1",
      "2.2"
    ],
    "tags": [
      "二项分布",
      "最大似然估计"
    ],
    "question": "在密歇根湖岸独立抽 100 组石子，每组 10 块。组内石灰石数量按 $b(10,p)$ 分布。按石灰石数 0 至 10 块的顺序，各组别的观测频数为 $0,1,6,7,23,26,21,12,3,1,0$。求单块是石灰石的概率 $p$ 的最大似然估计值。",
    "idea": "频数是有多少组，每组还要乘上其中石灰石的块数。",
    "law": "二项计数汇总后，若共观测 $N$ 块，其中 $K$ 块石灰石，似然中含 $p$ 的部分为 $p^K(1-p)^{N-K}$。",
    "steps": [
      "设 $f_i$ 为恰有 $i$ 块石灰石的组数。将各组别的频数相加，得到\n$$\\sum_{i=0}^{10}f_i=0+1+6+7+23+26+21+12+3+1+0=100.$$\n每组有 $10$ 块石子，故观测总块数为 $N=100\\times10=1000$。",
      "含有 $i$ 块石灰石的组共有 $f_i$ 组，这些组共贡献 $if_i$ 块石灰石。将各组别的贡献相加，得到\n$$\\begin{aligned}\nK&=\\sum_{i=0}^{10}if_i\\\\\n&=0\\times0+1\\times1+2\\times6+3\\times7+4\\times23\\\\\n&\\quad+5\\times26+6\\times21+7\\times12+8\\times3+9\\times1+10\\times0\\\\\n&=1+12+21+92+130+126+84+24+9=499.\n\\end{aligned}$$",
      "每组石灰石数服从 $b(10,p)$，恰有 $i$ 块的概率为 $\\binom{10}{i}p^i(1-p)^{10-i}$。各组相互独立，同一组别出现 $f_i$ 次，故似然为\n$$L(p)\\propto\\prod_{i=0}^{10}\\left[\\binom{10}{i}p^i(1-p)^{10-i}\\right]^{f_i}.$$",
      "将 $p$ 的指数相加得到 $\\sum if_i=499$，将 $1-p$ 的指数相加得到\n$$\\sum_{i=0}^{10}(10-i)f_i=10\\sum_{i=0}^{10}f_i-\\sum_{i=0}^{10}if_i=1000-499=501.$$\n略去与 $p$ 无关的因子，得到 $L(p)\\propto p^{499}(1-p)^{501}$。",
      "取对数得到 $\\ell(p)=499\\ln p+501\\ln(1-p)+C$。对 $p$ 求导并通分，得到\n$$\\ell'(p)=\\frac{499}{p}-\\frac{501}{1-p}=\\frac{499(1-p)-501p}{p(1-p)}=\\frac{499-1000p}{p(1-p)}.$$",
      "令导数为零，得到 $499-1000p=0$，即 $1000p=499$。又因\n$$\\ell''(p)=-\\frac{499}{p^2}-\\frac{501}{(1-p)^2}<0,$$\n该驻点使似然达到最大，故 $\\hat p=\\frac{499}{1000}=0.499$。",
      "用平均每组的石灰石块数核对。观测均值为 $\\bar x=\\frac{499}{100}=4.99$，每组有 $10$ 块石子，因此 $\\frac{\\bar x}{10}=\\frac{4.99}{10}=0.499$，与最大似然估计值一致。"
    ],
    "answer": "$\\hat p=\\frac{499}{1000}=0.499$。",
    "check": "与书后第 419 页一致。平均每组石灰石 4.99 块，除以 10 后相同。"
  },
  {
    "n": 7,
    "title": "估计五年无事故的概率",
    "page": 177,
    "refs": [
      "7.1",
      "2.2"
    ],
    "tags": [
      "泊松分布",
      "最大似然估计的不变性"
    ],
    "question": "（1）从泊松总体 $\\pi(\\lambda)$ 抽取 $n$ 个样本，求 $P(X=0)$ 的最大似然估计值。（2）某铁路局把扳道员五年内引起的严重事故数建模为泊松变量。122 人中，事故数从 0 至 5 对应人数分别为 44、42、21、9、4、2。估计单人五年无此类事故的概率。",
    "idea": "先用全部事故记录估计平均次数，再换成零次概率。",
    "law": "泊松分布有 $P(X=0)=e^{-\\lambda}$。由最大似然估计的不变性，若 $\\hat\\lambda$ 最大化似然，则 $e^{-\\hat\\lambda}$ 估计零概率。",
    "steps": [
      "（1）泊松总体的概率质量函数为 $P(X=k)=\\frac{e^{-\\lambda}\\lambda^k}{k!}$。令 $k=0$，利用 $\\lambda^0=1$ 和 $0!=1$，得到待估概率\n$$p=P(X=0)=\\frac{e^{-\\lambda}\\lambda^0}{0!}=e^{-\\lambda}.$$",
      "（1）为估计 $\\lambda$，将 $n$ 个独立观测的概率相乘。记 $K=\\sum_{i=1}^nx_i$，则似然函数和对数似然分别为\n$$L(\\lambda)=\\frac{e^{-n\\lambda}\\lambda^K}{\\prod_{i=1}^nx_i!},\\qquad \\ell(\\lambda)=-n\\lambda+K\\ln\\lambda+C.$$",
      "（1）对 $\\lambda$ 求导，得到 $\\ell'(\\lambda)=-n+\\frac{K}{\\lambda}=\\frac{K-n\\lambda}{\\lambda}$。当 $K>0$ 时，令分子等于零，得到\n$$\\hat\\lambda=\\frac{K}{n}=\\frac{1}{n}\\sum_{i=1}^nx_i=\\bar x.$$\n导数在该点由正变负，因此这里取得最大值。",
      "（1）由于 $p=e^{-\\lambda}$ 是 $\\lambda$ 的一一对应函数，根据最大似然估计的不变性，将使似然最大的 $\\hat\\lambda$ 代入待估概率，得到\n$$\\hat p=e^{-\\hat\\lambda}=e^{-\\bar x}.$$",
      "（1）若全部观测为零，则 $K=0$，似然为 $e^{-n\\lambda}$。若允许 $\\lambda=0$，最大值在该点取得，故 $\\hat p=e^0=1$；若仅允许 $\\lambda>0$，则似然只有上确界。",
      "（2）事故数为 $0,1,2,3,4,5$ 的人数分别为 $44,42,21,9,4,2$。将人数相加，得到样本容量\n$$n=44+42+21+9+4+2=122.$$\n每名扳道员五年内的事故数构成一个观测。",
      "（2）每类人员的事故总数等于每人事故数乘以该类人数，因此全部人员的事故总数为\n$$\\begin{aligned}\nK&=0\\times44+1\\times42+2\\times21+3\\times9+4\\times4+5\\times2\\\\\n&=0+42+42+27+16+10=137.\n\\end{aligned}$$",
      "（2）用总事故数除以总人数，得到单人五年内平均事故次数的最大似然估计值 $\\hat\\lambda=\\bar x=\\frac{137}{122}$。代入第（1）问的公式，得到\n$$\\hat p=e^{-\\frac{137}{122}}\\approx0.3253.$$",
      "（2）直接计算 $\\frac{44}{122}$ 得到的是样本中五年无事故人员的经验频率。题设采用泊松模型，因此先利用全部人员的事故次数估计 $\\lambda$，再计算零次事故的概率。"
    ],
    "answer": "（1）$e^{-\\bar x}$。（2）约 $0.3253$。",
    "check": "与书后第 419 页一致。直接用 $\\frac{44}{122}$ 得到的是经验频率，与题设泊松模型下的最大似然估计有别。"
  },
  {
    "n": 8,
    "title": "参数变换后怎样估计",
    "page": 177,
    "refs": [
      "7.1",
      "2.4"
    ],
    "tags": [
      "最大似然估计的不变性",
      "参数变换"
    ],
    "question": "各取 $n$ 个独立同分布的观察。（1）$0<x<1$ 上密度为 $\\theta x^{\\theta-1}$，其余为零，$\\theta>0$。求 $U=e^{-\\frac{1}{\\theta}}$ 的最大似然估计值。（2）总体 $N(\\mu,1)$，求 $\\theta=P(X>2)$ 的最大似然估计值。（3）总体 $b(m,\\theta)$，$m$ 已知且 $\\theta=\\frac{1+\\beta}{3}$，求 $\\beta$ 的最大似然估计值。",
    "idea": "每问先估计分布中直接出现的参数，再按题意作变换。",
    "law": "最大似然估计的不变性给出 $\\widehat{g(\\theta)}=g(\\hat\\theta)$。正态右尾可写成 $1-\\Phi(z)$。",
    "steps": [
      "（1）由于 $0<x_i<1$，各观测的密度均为 $\\theta x_i^{\\theta-1}$。利用样本独立性，将密度相乘，再取自然对数，得到\n$$L(\\theta)=\\theta^n\\prod_{i=1}^nx_i^{\\theta-1},\\qquad \\ell(\\theta)=n\\ln\\theta+(\\theta-1)\\sum_{i=1}^n\\ln x_i.$$",
      "（1）记 $B=\\sum_{i=1}^n\\ln x_i$。每个 $x_i$ 均在 $(0,1)$ 内，所以 $\\ln x_i<0$，从而 $B<0$。对 $\\theta$ 求导，得到\n$$\\ell'(\\theta)=\\frac{n}{\\theta}+B,\\qquad \\ell''(\\theta)=-\\frac{n}{\\theta^2}<0.$$",
      "（1）令 $\\frac{n}{\\theta}+B=0$，两边乘以 $\\theta$，得到 $n+B\\theta=0$，解得 $\\hat\\theta=-\\frac{n}{B}>0$。由于二阶导数恒负，该驻点使似然达到最大。",
      "（1）由 $\\hat\\theta=-\\frac{n}{B}$，取倒数得到 $\\frac{1}{\\hat\\theta}=-\\frac{B}{n}$。根据最大似然估计的不变性，将它代入 $U=e^{-\\frac{1}{\\theta}}$，得到\n$$\\hat U=\\exp\\left(-\\frac{1}{\\hat\\theta}\\right)=\\exp\\left(\\frac{B}{n}\\right)=\\exp\\left(\\frac{\\sum_{i=1}^n\\ln x_i}{n}\\right).$$",
      "（1）利用对数性质 $\\sum_{i=1}^n\\ln x_i=\\ln\\left(\\prod_{i=1}^nx_i\\right)$，将指数形式改写为\n$$\\hat U=\\exp\\left[\\frac{1}{n}\\ln\\left(\\prod_{i=1}^nx_i\\right)\\right]=\\left(\\prod_{i=1}^nx_i\\right)^{\\frac{1}{n}}.$$\n这正是样本的几何平均数，仍在 $(0,1)$ 内。",
      "（2）总体为 $N(\\mu,1)$，每个观测的密度为 $\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{(x_i-\\mu)^2}{2}}$。由独立性，联合似然为\n$$L(\\mu)=(2\\pi)^{-\\frac{n}{2}}\\exp\\left[-\\frac{1}{2}\\sum_{i=1}^n(x_i-\\mu)^2\\right].$$",
      "（2）前面的因子与 $\\mu$ 无关，指数函数严格递增，而平方和前的系数为负，因此最大化似然等价于最小化\n$$Q(\\mu)=\\sum_{i=1}^n(x_i-\\mu)^2.$$\n对 $\\mu$ 求导，得到 $Q'(\\mu)=-2\\sum_{i=1}^n(x_i-\\mu)$。",
      "（2）展开导数中的求和，得到\n$$Q'(\\mu)=-2\\left(\\sum_{i=1}^nx_i-n\\mu\\right)=-2(n\\bar x-n\\mu)=2n(\\mu-\\bar x).$$\n令它等于零，得到 $\\hat\\mu=\\bar x$。又因 $Q''(\\mu)=2n>0$，该点使平方和最小。",
      "（2）总体标准差为 $1$，故标准化变量 $Z=\\frac{X-\\mu}{1}=X-\\mu$ 服从 $N(0,1)$。将事件 $X>2$ 的两边同时减去 $\\mu$，得到\n$$\\theta=P(X>2)=P(Z>2-\\mu)=1-\\Phi(2-\\mu).$$",
      "（2）这里 $\\Phi$ 为标准正态分布函数。根据最大似然估计的不变性，将 $\\mu$ 的最大似然估计值 $\\hat\\mu=\\bar x$ 代入右尾概率，得到\n$$\\hat\\theta=1-\\Phi(2-\\hat\\mu)=1-\\Phi(2-\\bar x).$$",
      "（3）先把 $\\theta$ 作为二项分布的成功概率。各观测相互独立，总成功次数为 $\\sum_{i=1}^nx_i=n\\bar x$，总失败次数为 $nm-n\\bar x=n(m-\\bar x)$，故\n$$L(\\theta)=\\left[\\prod_{i=1}^n\\binom{m}{x_i}\\right]\\theta^{n\\bar x}(1-\\theta)^{n(m-\\bar x)}.$$",
      "（3）取对数，将与 $\\theta$ 无关的组合数项合并为常数 $C$，得到\n$$\\ell(\\theta)=n\\bar x\\ln\\theta+n(m-\\bar x)\\ln(1-\\theta)+C.$$\n对 $\\theta$ 求导，得到 $\\ell'(\\theta)=\\frac{n\\bar x}{\\theta}-\\frac{n(m-\\bar x)}{1-\\theta}$。",
      "（3）将导数通分，展开分子并抵消含 $\\bar x\\theta$ 的两项，得到\n$$\\begin{aligned}\n\\ell'(\\theta)&=\\frac{n\\bar x(1-\\theta)-n(m-\\bar x)\\theta}{\\theta(1-\\theta)}\\\\\n&=\\frac{n\\bar x-n\\bar x\\theta-nm\\theta+n\\bar x\\theta}{\\theta(1-\\theta)}\\\\\n&=\\frac{n(\\bar x-m\\theta)}{\\theta(1-\\theta)}.\n\\end{aligned}$$",
      "（3）当 $0<\\bar x<m$ 时，令 $\\bar x-m\\theta=0$，得到 $\\hat\\theta=\\frac{\\bar x}{m}$。在 $0<\\theta<1$ 内分母恒正，分子在该点由正变负，所以这里取得似然最大值。",
      "（3）由 $\\theta=\\frac{1+\\beta}{3}$，两边乘以 $3$，得到 $3\\theta=1+\\beta$，再移项得到 $\\beta=3\\theta-1$。利用最大似然估计的不变性，得到\n$$\\hat\\beta=3\\hat\\theta-1=3\\frac{\\bar x}{m}-1=\\frac{3\\bar x}{m}-1.$$",
      "（3）若二项参数允许取 $0$ 和 $1$，则由 $\\beta=3\\theta-1$ 知 $\\beta\\in[-1,2]$。全零样本对应 $\\hat\\beta=-1$，全为 $m$ 的样本对应 $\\hat\\beta=2$。若排除这两个端点，则相应情形只有似然上确界。"
    ],
    "answer": "（1）$\\hat U=(\\prod_i x_i)^{\\frac{1}{n}}$。（2）$\\hat\\theta=1-\\Phi(2-\\bar x)$。（3）$\\hat\\beta=\\frac{3\\bar x}{m}-1$。",
    "check": "与书后第 419 页一致。第一问估计值是几何平均数，仍在 $(0,1)$ 内。第三问若 $\\theta$ 可取 0 和 1，则 $\\beta$ 范围为 $[-1,2]$。"
  },
  {
    "n": 9,
    "title": "两类加权估计的无偏性",
    "page": 177,
    "refs": [
      "7.3",
      "6.3"
    ],
    "tags": [
      "无偏估计",
      "合并方差"
    ],
    "question": "（1）两份独立正态样本容量分别为 $n_1,n_2\\ge2$，总体有相同方差 $\\sigma^2$。验证 $S_w^2=\\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2}$ 是 $\\sigma^2$ 的无偏估计。（2）若样本来自均值为 $\\mu$ 的总体，$a_i$ 是常数且 $\\sum_i a_i\\ne0$，证明 $\\frac{\\sum_i a_iX_i}{\\sum_i a_i}$ 无偏估计 $\\mu$。",
    "idea": "两式都是将若干无偏的量按权重相加，分母把权重和归一化。",
    "law": "无偏意味着对任意允许的参数值，估计量的期望等于待估参数。样本方差按 $n-1$ 作分母时 $E(S^2)=\\sigma^2$。",
    "steps": [
      "（1）设第 $j$ 份样本为 $X_{j1},\\ldots,X_{jn_j}$，总体均值为 $\\mu_j$，其中 $j=1,2$。两总体均值可以不同，但方差同为 $\\sigma^2$。",
      "先说明各组样本方差为什么无偏。将 $X_{ji}-\\bar X_j$ 写成 $(X_{ji}-\\mu_j)-(\\bar X_j-\\mu_j)$，展开平方后求和：\n$$\n\\begin{aligned}\n\\sum_{i=1}^{n_j}(X_{ji}-\\bar X_j)^2\n&=\\sum_{i=1}^{n_j}(X_{ji}-\\mu_j)^2\\\\\n&\\quad-2(\\bar X_j-\\mu_j)\\sum_{i=1}^{n_j}(X_{ji}-\\mu_j)\\\\\n&\\quad+n_j(\\bar X_j-\\mu_j)^2.\n\\end{aligned}\n$$",
      "由于 $\\sum_{i=1}^{n_j}(X_{ji}-\\mu_j)=n_j(\\bar X_j-\\mu_j)$，上式后两项合并为 $-n_j(\\bar X_j-\\mu_j)^2$，所以\n$$\n(n_j-1)S_j^2=\\sum_{i=1}^{n_j}(X_{ji}-\\mu_j)^2-n_j(\\bar X_j-\\mu_j)^2.\n$$",
      "组内各观测独立同分布，故 $E(\\bar X_j)=\\mu_j$，$D(\\bar X_j)=\\frac{\\sigma^2}{n_j}$。对上式两边取期望：\n$$\n\\begin{aligned}\n(n_j-1)E(S_j^2)\n&=n_j\\sigma^2-n_j\\frac{\\sigma^2}{n_j}\\\\\n&=n_j\\sigma^2-\\sigma^2\\\\\n&=(n_j-1)\\sigma^2.\n\\end{aligned}\n$$",
      "因为 $n_1,n_2\\ge2$，可分别除以 $n_j-1$，得到 $E(S_1^2)=E(S_2^2)=\\sigma^2$。再利用期望的线性性计算合并方差的期望：\n$$\n\\begin{aligned}\nE(S_w^2)\n&=\\frac{(n_1-1)E(S_1^2)+(n_2-1)E(S_2^2)}{n_1+n_2-2}\\\\\n&=\\frac{(n_1-1)\\sigma^2+(n_2-1)\\sigma^2}{n_1+n_2-2}\\\\\n&=\\frac{(n_1+n_2-2)\\sigma^2}{n_1+n_2-2}\\\\\n&=\\sigma^2.\n\\end{aligned}\n$$",
      "（2）令 $A=\\sum_{i=1}^n a_i$。由于各 $a_i$ 都是常数且 $A\\ne0$，可以把分母提出期望号，再对分子逐项取期望：\n$$\nE\\left(\\frac{\\sum_{i=1}^n a_iX_i}{A}\\right)\n=\\frac{1}{A}\\sum_{i=1}^n a_iE(X_i).\n$$",
      "每个 $X_i$ 都来自均值为 $\\mu$ 的总体，故 $E(X_i)=\\mu$。代入并提出公因子 $\\mu$：\n$$\n\\frac{1}{A}\\sum_{i=1}^n a_i\\mu\n=\\frac{\\mu}{A}\\sum_{i=1}^n a_i\n=\\frac{\\mu A}{A}\n=\\mu.\n$$",
      "两问中估计量的期望都等于待估参数，因而都无偏。第二问只用到期望的线性性，允许部分权重为负，也无需利用各观测之间的独立性。"
    ],
    "answer": "两种估计都无偏。",
    "check": "书后第 419 页略。这里只用到期望的线性性及各自的无偏性，权重无需全部为正。"
  },
  {
    "n": 10,
    "title": "怎样校正估计量中的偏差",
    "page": 177,
    "refs": [
      "7.3",
      "4.2"
    ],
    "tags": [
      "无偏性",
      "相邻差"
    ],
    "question": "简单随机样本 $X_1,\\ldots,X_n$ 来自均值 $\\mu$、方差 $\\sigma^2$ 的总体，$n\\ge2$。分别求常数 $c$，使（1）$c\\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2$ 无偏估计 $\\sigma^2$，（2）$\\bar X^2-cS^2$ 无偏估计 $\\mu^2$。",
    "idea": "先求未经校正的表达式的期望，看多了哪个系数或附加项。",
    "law": "$E(Y^2)=D(Y)+[E(Y)]^2$。独立变量之差的方差相加，$D(\\bar X)=\\frac{\\sigma^2}{n}$，$E(S^2)=\\sigma^2$。",
    "steps": [
      "（1）对每个 $i=1,\\ldots,n-1$，记相邻两个观测之差为 $Y_i=X_{i+1}-X_i$。由于两个观测的均值都是 $\\mu$，所以\n$$\nE(Y_i)=E(X_{i+1})-E(X_i)=\\mu-\\mu=0.\n$$",
      "简单随机样本中的 $X_{i+1}$ 与 $X_i$ 相互独立，协方差为零。差的方差中负号要平方，因此\n$$\n\\begin{aligned}\nD(Y_i)\n&=D(X_{i+1})+(-1)^2D(X_i)\\\\\n&=\\sigma^2+\\sigma^2=2\\sigma^2.\n\\end{aligned}\n$$",
      "由方差的定义 $D(Y_i)=E(Y_i^2)-[E(Y_i)]^2$，把均值的平方移到等式右边，得到每个相邻差平方的期望：\n$$\nE(Y_i^2)=D(Y_i)+[E(Y_i)]^2=2\\sigma^2+0^2=2\\sigma^2.\n$$",
      "从 $i=1$ 到 $i=n-1$ 共有 $n-1$ 项。相邻两项虽然共享一个观测值，但求和的期望只需逐项相加：\n$$\n\\begin{aligned}\nE\\left[c\\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2\\right]\n&=c\\sum_{i=1}^{n-1}E(Y_i^2)\\\\\n&=c(n-1)\\cdot2\\sigma^2\\\\\n&=2c(n-1)\\sigma^2.\n\\end{aligned}\n$$",
      "要使这个期望对任意总体方差都等于 $\\sigma^2$，其系数必须为 $1$。因为 $n\\ge2$，可以解出\n$$\n2c(n-1)=1,\\qquad c=\\frac{1}{2(n-1)}.\n$$",
      "（2）先计算样本均值的期望与方差。利用各观测同分布且相互独立，有\n$$\n\\begin{aligned}\nE(\\bar X)&=\\frac{1}{n}\\sum_{i=1}^nE(X_i)\n=\\frac{n\\mu}{n}=\\mu,\\\\\nD(\\bar X)&=\\frac{1}{n^2}\\sum_{i=1}^nD(X_i)\n=\\frac{n\\sigma^2}{n^2}=\\frac{\\sigma^2}{n}.\n\\end{aligned}\n$$",
      "样本均值的平方与样本均值的期望的平方相差一个方差项。应用二阶矩与方差的关系：\n$$\nE(\\bar X^2)=D(\\bar X)+[E(\\bar X)]^2\n=\\frac{\\sigma^2}{n}+\\mu^2.\n$$",
      "利用以 $n-1$ 为分母的样本方差满足 $E(S^2)=\\sigma^2$，将两项的期望分别代入：\n$$\n\\begin{aligned}\nE(\\bar X^2-cS^2)\n&=E(\\bar X^2)-cE(S^2)\\\\\n&=\\mu^2+\\frac{\\sigma^2}{n}-c\\sigma^2\\\\\n&=\\mu^2+\\left(\\frac{1}{n}-c\\right)\\sigma^2.\n\\end{aligned}\n$$",
      "要使期望对任意总体方差都等于 $\\mu^2$，必须消去附加的方差项。因此令 $\\frac{1}{n}-c=0$，解得 $c=\\frac{1}{n}$。"
    ],
    "answer": "（1）$c=\\frac{1}{2(n-1)}$。（2）$c=\\frac{1}{n}$。",
    "check": "与书后第 419 页一致。相邻两项会共享观测值，求和的期望时无需假设各差相互独立。"
  },
  {
    "n": 11,
    "title": "对数把幂密度变成指数分布",
    "page": 177,
    "refs": [
      "7.1",
      "7.3",
      "2.5"
    ],
    "tags": [
      "最大似然估计",
      "无偏性",
      "变量变换"
    ],
    "question": "总体密度 $f(x;\\theta)=\\frac{x^{\\frac{1-\\theta}{\\theta}}}{\\theta}$（$0<x<1$），区间外为零，$\\theta>0$。取 $n$ 个样本。（1）验证 $\\hat\\theta=-\\frac{\\sum_i\\ln X_i}{n}$ 是最大似然估计量。（2）证明它无偏。",
    "idea": "把 $-\\ln X_i$ 看成一组新观测，既能帮你读出导数符号，也能求出期望。",
    "law": "独立样本的联合密度为乘积。单调变换可用分布函数或尾概率求分布，均值为 $\\theta$ 的指数分布尾函数是 $e^{-\\frac{y}{\\theta}}$。",
    "steps": [
      "（1）设样本观测值为 $x_1,\\ldots,x_n$。由于总体在区间 $(0,1)$ 外的密度为零，只需考虑所有 $0<x_i<1$ 的情形，此时参数的取值范围为 $\\theta>0$。",
      "各样本观测相互独立，联合密度等于各自密度的乘积。把每一项中的 $\\frac{1}{\\theta}$ 提出来，写出似然函数：\n$$\n\\begin{aligned}\nL(\\theta)\n&=\\prod_{i=1}^n\\left(\\frac{1}{\\theta}x_i^{\\frac{1-\\theta}{\\theta}}\\right)\\\\\n&=\\theta^{-n}\\prod_{i=1}^n x_i^{\\frac{1-\\theta}{\\theta}}.\n\\end{aligned}\n$$",
      "自然对数严格递增，取对数不会改变似然函数取得最大值的位置。利用乘积取对数变为求和，并拆开指数：\n$$\n\\begin{aligned}\n\\ell(\\theta)\n&=\\ln L(\\theta)\\\\\n&=-n\\ln\\theta+\\sum_{i=1}^n\\frac{1-\\theta}{\\theta}\\ln x_i\\\\\n&=-n\\ln\\theta+\\left(\\frac{1}{\\theta}-1\\right)\\sum_{i=1}^n\\ln x_i.\n\\end{aligned}\n$$",
      "因为 $0<x_i<1$，所以每个 $\\ln x_i<0$。令 $A=-\\sum_{i=1}^n\\ln x_i>0$，则对数似然可写为\n$$\n\\begin{aligned}\n\\ell(\\theta)\n&=-n\\ln\\theta+\\left(\\frac{1}{\\theta}-1\\right)(-A)\\\\\n&=-n\\ln\\theta-\\frac{A}{\\theta}+A.\n\\end{aligned}\n$$",
      "观测值给定后，$A$ 与 $\\theta$ 无关。对 $\\theta$ 逐项求导，再通分以便判断导数的正负：\n$$\n\\ell'(\\theta)\n=-\\frac{n}{\\theta}+\\frac{A}{\\theta^2}\n=\\frac{-n\\theta+A}{\\theta^2}\n=\\frac{A-n\\theta}{\\theta^2}.\n$$",
      "在 $\\theta>0$ 上，分母 $\\theta^2$ 恒正。当 $0<\\theta<\\frac{A}{n}$ 时导数为正，当 $\\theta>\\frac{A}{n}$ 时导数为负。因此对数似然先增后减，在 $\\theta=\\frac{A}{n}$ 处取得最大值。",
      "将 $A$ 的表达式代回，最大似然估计值为 $-\\frac{\\sum_{i=1}^n\\ln x_i}{n}$。再把观测值换回随机变量，得到最大似然估计量\n$$\n\\hat\\theta=-\\frac{1}{n}\\sum_{i=1}^n\\ln X_i.\n$$",
      "（2）为求 $-\\ln X_i$ 的期望，先求单个观测 $X$ 的分布函数。对 $0<x<1$，密度在 $0$ 左侧为零，因此从 $0$ 积到 $x$：\n$$\nF_X(x)=\\int_0^x\\frac{1}{\\theta}t^{\\frac{1-\\theta}{\\theta}}\\,dt\n=\\int_0^x\\frac{1}{\\theta}t^{\\frac{1}{\\theta}-1}\\,dt.\n$$",
      "被积函数恰好是 $t^{\\frac{1}{\\theta}}$ 的导数。因为 $\\theta>0$，原函数在 $t\\to0^+$ 时趋于零，故\n$$\nF_X(x)=\\left[t^{\\frac{1}{\\theta}}\\right]_0^x\n=x^{\\frac{1}{\\theta}}.\n$$",
      "令 $Y=-\\ln X$。由于 $0<X<1$，有 $Y>0$。对 $y\\ge0$，先将不等式两边乘以 $-1$，再取指数，得到\n$$\n\\begin{aligned}\nP(Y>y)\n&=P(-\\ln X>y)\\\\\n&=P(\\ln X<-y)\\\\\n&=P(X<e^{-y}).\n\\end{aligned}\n$$",
      "当 $y\\ge0$ 时，$0<e^{-y}\\le1$。又因 $X$ 连续，严格小于与小于等于的概率相同，故\n$$\nP(Y>y)=F_X(e^{-y})\n=(e^{-y})^{\\frac{1}{\\theta}}\n=e^{-\\frac{y}{\\theta}}.\n$$",
      "这正是均值为 $\\theta$ 的指数分布的尾函数。也可直接用非负随机变量的尾积分公式核算其期望：\n$$\n\\begin{aligned}\nE(Y)\n&=\\int_0^\\infty P(Y>y)\\,dy\\\\\n&=\\int_0^\\infty e^{-\\frac{y}{\\theta}}\\,dy\\\\\n&=\\left[-\\theta e^{-\\frac{y}{\\theta}}\\right]_0^\\infty\\\\\n&=0-(-\\theta)=\\theta.\n\\end{aligned}\n$$",
      "对每个样本令 $Y_i=-\\ln X_i$，则 $\\hat\\theta$ 恰好是这些新观测的算术平均。逐项取期望：\n$$\nE(\\hat\\theta)\n=E\\left(\\frac{1}{n}\\sum_{i=1}^nY_i\\right)\n=\\frac{1}{n}\\sum_{i=1}^nE(Y_i)\n=\\frac{n\\theta}{n}=\\theta.\n$$",
      "因此 $\\hat\\theta$ 也是无偏估计量。各 $Y_i$ 由独立的 $X_i$ 分别变换而来，仍相互独立，且指数分布的方差为 $\\theta^2$，所以\n$$\nD(\\hat\\theta)=\\frac{1}{n^2}\\sum_{i=1}^nD(Y_i)\n=\\frac{n\\theta^2}{n^2}\n=\\frac{\\theta^2}{n}.\n$$"
    ],
    "answer": "$\\hat\\theta=-\\frac1n\\sum_i\\ln X_i$ 既是最大似然估计量，又是无偏估计量。",
    "check": "书后第 419 页略。变换后还可得 $D(\\hat\\theta)=\\frac{\\theta^2}{n}$，说明样本越多时估计越稳定。"
  },
  {
    "n": 12,
    "title": "三种指数均值估计的比较",
    "page": 178,
    "refs": [
      "7.3",
      "4.2"
    ],
    "tags": [
      "无偏性",
      "有效性"
    ],
    "question": "从均值为 $\\theta$ 的指数总体取 4 个样本，设 $T_1=\\frac{X_1+X_2}{6}+\\frac{X_3+X_4}{3}$，$T_2=\\frac{X_1+2X_2+3X_3+4X_4}{5}$，$T_3=\\frac{X_1+X_2+X_3+X_4}{4}$。（1）哪些对 $\\theta$ 无偏？（2）无偏者中哪个较有效？",
    "idea": "期望看权重和，方差看权重的平方和。",
    "law": "对独立、均值 $\\theta$ 的指数样本，$E(\\sum a_iX_i)=\\theta\\sum a_i$，$D(\\sum a_iX_i)=\\theta^2\\sum a_i^2$。无偏估计中方差较小的较有效。",
    "steps": [
      "（1）均值为 $\\theta$ 的指数总体满足 $E(X_i)=\\theta$，$D(X_i)=\\theta^2$。对任意常数权重 $a_i$，由期望的线性性，\n$$\nE\\left(\\sum_{i=1}^4a_iX_i\\right)\n=\\sum_{i=1}^4a_i\\theta\n=\\theta\\sum_{i=1}^4a_i.\n$$",
      "因此只要检查各估计量的权重和是否为 $1$。在 $T_1$ 中，前两个观测的权重各为 $\\frac{1}{6}$，后两个各为 $\\frac{1}{3}$，于是\n$$\n\\begin{aligned}\nE(T_1)\n&=\\frac{\\theta+\\theta}{6}+\\frac{\\theta+\\theta}{3}\\\\\n&=\\left(\\frac{2}{6}+\\frac{2}{3}\\right)\\theta\\\\\n&=\\left(\\frac{1}{3}+\\frac{2}{3}\\right)\\theta=\\theta.\n\\end{aligned}\n$$",
      "在 $T_2$ 中，四个观测的系数依次为 $\\frac{1}{5},\\frac{2}{5},\\frac{3}{5},\\frac{4}{5}$。逐项取期望得到\n$$\nE(T_2)=\\frac{\\theta+2\\theta+3\\theta+4\\theta}{5}\n=\\frac{10\\theta}{5}=2\\theta.\n$$",
      "在 $T_3$ 中，每个观测的权重都是 $\\frac{1}{4}$，故\n$$\nE(T_3)=\\frac{\\theta+\\theta+\\theta+\\theta}{4}\n=\\frac{4\\theta}{4}=\\theta.\n$$",
      "比较三个期望，$T_1,T_3$ 的期望都等于 $\\theta$，所以它们无偏。由于指数分布的均值 $\\theta>0$，$T_2$ 的偏差为 $2\\theta-\\theta=\\theta>0$，故 $T_2$ 有偏。",
      "（2）只需比较两个无偏估计量 $T_1,T_3$ 的方差。四个观测相互独立，各协方差均为零，且常数乘到随机变量上时，方差要乘以该常数的平方：\n$$\nD\\left(\\sum_{i=1}^4a_iX_i\\right)\n=\\sum_{i=1}^4a_i^2D(X_i)\n=\\theta^2\\sum_{i=1}^4a_i^2.\n$$",
      "计算 $T_1$ 的方差。权重 $\\frac{1}{6}$ 和 $\\frac{1}{3}$ 各出现两次，分别平方后相加，再通分：\n$$\n\\begin{aligned}\nD(T_1)\n&=\\theta^2\\left[2\\left(\\frac{1}{6}\\right)^2\n+2\\left(\\frac{1}{3}\\right)^2\\right]\\\\\n&=\\theta^2\\left(\\frac{2}{36}+\\frac{2}{9}\\right)\\\\\n&=\\theta^2\\left(\\frac{1}{18}+\\frac{4}{18}\\right)\n=\\frac{5\\theta^2}{18}.\n\\end{aligned}\n$$",
      "计算 $T_3$ 的方差。四个权重都为 $\\frac{1}{4}$，所以权重的平方和为 $4\\left(\\frac{1}{4}\\right)^2$，即\n$$\nD(T_3)=\\theta^2\\cdot4\\left(\\frac{1}{4}\\right)^2\n=\\frac{4\\theta^2}{16}\n=\\frac{\\theta^2}{4}.\n$$",
      "将两个方差通分比较，$\\frac{\\theta^2}{4}=\\frac{9\\theta^2}{36}$，而 $\\frac{5\\theta^2}{18}=\\frac{10\\theta^2}{36}$。因此 $D(T_3)<D(T_1)$，等权平均 $T_3$ 较有效。",
      "进一步计算方差比，可看出等权平均使方差减少了多少：\n$$\n\\frac{D(T_3)}{D(T_1)}\n=\\frac{\\frac{\\theta^2}{4}}{\\frac{5\\theta^2}{18}}\n=\\frac{\\theta^2}{4}\\cdot\\frac{18}{5\\theta^2}\n=\\frac{18}{20}=0.9.\n$$",
      "也就是说，$T_3$ 的方差是 $T_1$ 的 $90\\%$，相对于 $T_1$ 减少了 $1-0.9=0.1$，即 $10\\%$。"
    ],
    "answer": "（1）$T_1,T_3$ 无偏。（2）$T_3$ 较有效。",
    "check": "与书后第 419 页一致。方差比 $\\frac{D(T_3)}{D(T_1)}=0.9$，等权方案的方差少 10%。"
  },
  {
    "n": 13,
    "title": "两个有偏估计的例子",
    "page": 178,
    "refs": [
      "7.1",
      "7.3",
      "3.5"
    ],
    "tags": [
      "估计偏差",
      "样本最大值"
    ],
    "question": "（1）若 $\\hat\\theta$ 无偏估计 $\\theta$，且 $D(\\hat\\theta)>0$，证明 $(\\hat\\theta)^2$ 有偏估计 $\\theta^2$。（2）在 $0<x\\le\\theta$ 上密度为 $\\frac{1}{\\theta}$、其他位置为零的总体中，证明 $\\theta$ 的最大似然估计量有偏。",
    "idea": "第一问看平方带来的额外项，第二问看样本最大值是否能平均达到区间端点。",
    "law": "偏差为 $E(\\hat\\theta)-\\theta$。独立样本的最大值 $M$ 的分布函数是单个分布函数的 $n$ 次方。",
    "steps": [
      "（1）由 $\\hat\\theta$ 是 $\\theta$ 的无偏估计量，知道 $E(\\hat\\theta)=\\theta$。要判断 $(\\hat\\theta)^2$ 是否无偏，需要计算它的期望，再与 $\\theta^2$ 比较。",
      "根据方差的定义，将平方展开并逐项取期望：\n$$\n\\begin{aligned}\nD(\\hat\\theta)\n&=E\\left[(\\hat\\theta-E(\\hat\\theta))^2\\right]\\\\\n&=E[(\\hat\\theta)^2]-2[E(\\hat\\theta)]^2+[E(\\hat\\theta)]^2\\\\\n&=E[(\\hat\\theta)^2]-[E(\\hat\\theta)]^2.\n\\end{aligned}\n$$",
      "将均值的平方移到等式另一边，再代入 $E(\\hat\\theta)=\\theta$，得到\n$$\nE[(\\hat\\theta)^2]\n=D(\\hat\\theta)+[E(\\hat\\theta)]^2\n=D(\\hat\\theta)+\\theta^2.\n$$",
      "用估计量的期望减去待估参数 $\\theta^2$，得到偏差\n$$\nE[(\\hat\\theta)^2]-\\theta^2\n=D(\\hat\\theta)+\\theta^2-\\theta^2\n=D(\\hat\\theta)>0.\n$$",
      "因此 $(\\hat\\theta)^2$ 的期望严格大于 $\\theta^2$，它是 $\\theta^2$ 的有偏估计量，偏差恰好等于原估计量的方差。",
      "（2）设正的样本观测值为 $x_1,\\ldots,x_n$，记 $m=\\max_i x_i$。每个观测都必须满足 $x_i\\le\\theta$，这组条件同时成立恰好等价于 $\\theta\\ge m$。",
      "样本相互独立。当 $\\theta\\ge m$ 时，联合密度是 $n$ 个 $\\frac{1}{\\theta}$ 的乘积。当 $0<\\theta<m$ 时，至少一个观测的密度为零。因此\n$$\nL(\\theta)=\n\\begin{cases}\n0,&0<\\theta<m,\\\\\n\\theta^{-n},&\\theta\\ge m.\n\\end{cases}\n$$",
      "在 $\\theta\\ge m$ 的范围内，$\\theta^{-n}$ 的导数为 $-n\\theta^{-n-1}<0$，似然随 $\\theta$ 增大而减小。题设包含右端点 $x=\\theta$，故最小可行值 $\\theta=m$ 可以取到。",
      "所以最大似然估计值为样本最大值 $m$，相应的最大似然估计量为 $M=\\max_iX_i$。要判断它是否无偏，下面求 $M$ 的分布及期望。",
      "对 $0<m<\\theta$，单个观测落在 $(0,m]$ 内的概率为\n$$\nP(X_i\\le m)=\\int_0^m\\frac{1}{\\theta}\\,dx\n=\\left[\\frac{x}{\\theta}\\right]_0^m\n=\\frac{m}{\\theta}.\n$$",
      "最大值不超过 $m$，等价于所有观测都不超过 $m$。利用样本独立性，将这些事件的概率相乘：\n$$\n\\begin{aligned}\nP(M\\le m)\n&=P(X_1\\le m,\\ldots,X_n\\le m)\\\\\n&=\\prod_{i=1}^nP(X_i\\le m)\n=\\left(\\frac{m}{\\theta}\\right)^n.\n\\end{aligned}\n$$",
      "当 $m\\le0$ 时分布函数为 $0$，当 $m\\ge\\theta$ 时为 $1$。在中间区间对分布函数求导，得到最大值的密度\n$$\nf_M(m)=\n\\begin{cases}\n\\frac{nm^{n-1}}{\\theta^n},&0<m<\\theta,\\\\\n0,&\\text{其他}.\n\\end{cases}\n$$",
      "由于密度只在 $(0,\\theta)$ 内非零，求期望时只需在这个区间积分。将常数提出积分号，并合并 $m$ 的幂次：\n$$\n\\begin{aligned}\nE(M)\n&=\\int_0^\\theta m\\cdot\\frac{nm^{n-1}}{\\theta^n}\\,dm\\\\\n&=\\frac{n}{\\theta^n}\\int_0^\\theta m^n\\,dm\\\\\n&=\\frac{n}{\\theta^n}\\left[\\frac{m^{n+1}}{n+1}\\right]_0^\\theta\\\\\n&=\\frac{n}{\\theta^n}\\cdot\\frac{\\theta^{n+1}}{n+1}\n=\\frac{n\\theta}{n+1}.\n\\end{aligned}\n$$",
      "用 $E(M)$ 减去待估参数 $\\theta$，通分后得到\n$$\nE(M)-\\theta\n=\\frac{n\\theta}{n+1}-\\frac{(n+1)\\theta}{n+1}\n=-\\frac{\\theta}{n+1}<0.\n$$",
      "因此最大似然估计量 $M$ 有偏，平均而言会低估区间右端点。若将它乘以 $\\frac{n+1}{n}$，则\n$$\nE\\left(\\frac{n+1}{n}M\\right)\n=\\frac{n+1}{n}\\cdot\\frac{n\\theta}{n+1}\n=\\theta,\n$$",
      "所以 $\\frac{n+1}{n}M$ 是消除上述偏差后的无偏估计量。"
    ],
    "answer": "（1）偏差为 $D(\\hat\\theta)>0$。（2）偏差为 $-\\frac{\\theta}{n+1}<0$。",
    "check": "书后第 419 页第一问略，第二问提示的期望与此一致。将 $M$ 乘以 $\\frac{n+1}{n}$ 即可消除偏差。"
  },
  {
    "n": 14,
    "title": "两份样本均值如何分配权重",
    "page": 178,
    "refs": [
      "7.3",
      "6.3"
    ],
    "tags": [
      "最小方差",
      "无偏估计"
    ],
    "question": "从同一均值 $\\mu$、方差 $\\sigma^2>0$ 的总体独立抽取容量 $n_1,n_2$ 的两份样本。证明只要 $a+b=1$，$Y=a\\bar X_1+b\\bar X_2$ 就无偏估计 $\\mu$，并求使 $D(Y)$ 最小的权重。",
    "idea": "把约束代入方差，只保留一个未知数。",
    "law": "两样本独立，故均值的协方差为 0，每个均值的方差为 $\\frac{\\sigma^2}{n_i}$。",
    "steps": [
      "设第 $j$ 份样本中的观测为 $X_{j1},\\ldots,X_{jn_j}$，其中 $j=1,2$。各观测的期望都是 $\\mu$，所以两份样本均值的期望分别为\n$$\nE(\\bar X_j)\n=\\frac{1}{n_j}\\sum_{i=1}^{n_j}E(X_{ji})\n=\\frac{n_j\\mu}{n_j}=\\mu.\n$$",
      "利用期望的线性性，对 $Y=a\\bar X_1+b\\bar X_2$ 取期望，并代入约束 $a+b=1$：\n$$\n\\begin{aligned}\nE(Y)&=aE(\\bar X_1)+bE(\\bar X_2)\\\\\n&=a\\mu+b\\mu=(a+b)\\mu=\\mu.\n\\end{aligned}\n$$",
      "这说明只要权重之和为 $1$，$Y$ 就无偏。下面计算方差。每份样本内部的观测相互独立，因此\n$$\nD(\\bar X_j)\n=\\frac{1}{n_j^2}\\sum_{i=1}^{n_j}D(X_{ji})\n=\\frac{n_j\\sigma^2}{n_j^2}\n=\\frac{\\sigma^2}{n_j}.\n$$",
      "两份样本是独立抽取的，所以 $\\bar X_1$ 与 $\\bar X_2$ 也独立，协方差为零。于是\n$$\n\\begin{aligned}\nD(Y)\n&=a^2D(\\bar X_1)+b^2D(\\bar X_2)\\\\\n&=\\frac{a^2\\sigma^2}{n_1}+\\frac{b^2\\sigma^2}{n_2}.\n\\end{aligned}\n$$",
      "由无偏条件 $a+b=1$ 写出 $b=1-a$，代入方差后只剩一个待定权重。记这个关于 $a$ 的函数为\n$$\ng(a)=D(Y)=\\sigma^2\\left[\\frac{a^2}{n_1}+\\frac{(1-a)^2}{n_2}\\right].\n$$",
      "对 $a$ 求导。第二项中 $1-a$ 的导数为 $-1$，所以平方求导后要带负号：\n$$\n\\begin{aligned}\ng'(a)\n&=\\sigma^2\\left[\\frac{2a}{n_1}-\\frac{2(1-a)}{n_2}\\right]\\\\\n&=2\\sigma^2\\left[\\frac{a}{n_1}-\\frac{1-a}{n_2}\\right].\n\\end{aligned}\n$$",
      "令 $g'(a)=0$。因为 $\\sigma^2>0$，可以先约去 $2\\sigma^2$，再将等式两边同乘 $n_1n_2$：\n$$\n\\begin{aligned}\n\\frac{a}{n_1}&=\\frac{1-a}{n_2},\\\\\nan_2&=n_1(1-a)=n_1-an_1,\\\\\na(n_1+n_2)&=n_1,\\\\\na&=\\frac{n_1}{n_1+n_2}.\n\\end{aligned}\n$$",
      "将求出的 $a$ 代回权重和约束，得到另一个权重\n$$\nb=1-a\n=\\frac{n_1+n_2}{n_1+n_2}-\\frac{n_1}{n_1+n_2}\n=\\frac{n_2}{n_1+n_2}.\n$$",
      "再对 $g'(a)$ 求导，得到\n$$\ng''(a)=2\\sigma^2\\left(\\frac{1}{n_1}+\\frac{1}{n_2}\\right)>0.\n$$",
      "二阶导数对所有 $a$ 都为正，说明方差函数是开口向上的二次函数。因此刚才求出的驻点是唯一的最小值点。",
      "将最优权重代回方差表达式，分别约去分子、分母中的 $n_1,n_2$，得到最小方差\n$$\n\\begin{aligned}\nD_{\\min}(Y)\n&=\\sigma^2\\left[\n\\frac{n_1^2}{n_1(n_1+n_2)^2}\n+\\frac{n_2^2}{n_2(n_1+n_2)^2}\\right]\\\\\n&=\\sigma^2\\frac{n_1+n_2}{(n_1+n_2)^2}\\\\\n&=\\frac{\\sigma^2}{n_1+n_2}.\n\\end{aligned}\n$$",
      "此时每份样本的权重与其容量成正比。将两个样本均值展开，可看出最优估计量恰好是把全部原始观测合在一起求平均：\n$$\nY=\\frac{n_1\\bar X_1+n_2\\bar X_2}{n_1+n_2}\n=\\frac{\\sum_{i=1}^{n_1}X_{1i}+\\sum_{i=1}^{n_2}X_{2i}}{n_1+n_2}.\n$$"
    ],
    "answer": "$a=\\frac{n_1}{n_1+n_2},\\ b=\\frac{n_2}{n_1+n_2}$，最小方差为 $\\frac{\\sigma^2}{n_1+n_2}$。",
    "check": "与书后第 419 页一致。代回后恰好是合并两份原始观测再求总平均。"
  },
  {
    "n": 15,
    "title": "精度不同的仪器怎样加权",
    "page": 178,
    "refs": [
      "7.3",
      "4.3"
    ],
    "tags": [
      "逆方差加权",
      "无偏估计"
    ],
    "question": "用 $k$ 台无系统误差的仪器各独立测量同一物理量一次，读数 $X_i$ 满足 $E(X_i)=\\theta$，已知标准差为 $\\sigma_i$。如何选择 $a_i$，使 $\\hat\\theta=\\sum_i a_iX_i$ 无偏且方差最小？",
    "idea": "读数越稳定，应给越多权重。用柯西－施瓦茨不等式一次得到下界和等号条件。",
    "law": "无偏要求 $\\sum_i a_i=1$。独立时方差为 $\\sum_i a_i^2\\sigma_i^2$，先设各 $\\sigma_i>0$。",
    "steps": [
      "先设所有仪器的标准差都满足 $\\sigma_i>0$。由于各台仪器没有系统误差，每个读数都满足 $E(X_i)=\\theta$。对加权估计量逐项取期望：\n$$\nE(\\hat\\theta)\n=\\sum_{i=1}^ka_iE(X_i)\n=\\sum_{i=1}^ka_i\\theta\n=\\theta\\sum_{i=1}^ka_i.\n$$",
      "要使 $E(\\hat\\theta)$ 对任意待测值 $\\theta$ 都等于 $\\theta$，权重之和必须等于 $1$。因此选择权重时应满足约束\n$$\n\\sum_{i=1}^ka_i=1.\n$$",
      "各台仪器独立测量，所以不同读数之间的协方差为零。又因为 $\\sigma_i$ 是标准差，$D(X_i)=\\sigma_i^2$，故\n$$\nD(\\hat\\theta)\n=D\\left(\\sum_{i=1}^ka_iX_i\\right)\n=\\sum_{i=1}^ka_i^2D(X_i)\n=\\sum_{i=1}^ka_i^2\\sigma_i^2.\n$$",
      "为了把权重和约束与方差联系起来，将每个 $a_i$ 写成 $(a_i\\sigma_i)\\left(\\frac{1}{\\sigma_i}\\right)$。这样第一个因子的平方恰好是方差中的一项：\n$$\n1=\\left(\\sum_{i=1}^ka_i\\right)^2\n=\\left[\\sum_{i=1}^k(a_i\\sigma_i)\\frac{1}{\\sigma_i}\\right]^2.\n$$",
      "对两组数 $a_i\\sigma_i$ 和 $\\frac{1}{\\sigma_i}$ 使用柯西－施瓦茨不等式，即两组数乘积之和的平方不超过各自平方和的乘积：\n$$\n\\begin{aligned}\n1\n&\\le\\left[\\sum_{i=1}^k(a_i\\sigma_i)^2\\right]\n\\left[\\sum_{i=1}^k\\left(\\frac{1}{\\sigma_i}\\right)^2\\right]\\\\\n&=\\left(\\sum_{i=1}^ka_i^2\\sigma_i^2\\right)\n\\left(\\sum_{i=1}^k\\frac{1}{\\sigma_i^2}\\right)\\\\\n&=D(\\hat\\theta)\\sum_{i=1}^k\\frac{1}{\\sigma_i^2}.\n\\end{aligned}\n$$",
      "因为 $\\sum_{i=1}^k\\frac{1}{\\sigma_i^2}>0$，两边同除以这个和，不等号方向不变。所有满足无偏条件的估计量都有方差下界\n$$\nD(\\hat\\theta)\\ge\\frac{1}{\\sum_{i=1}^k\\frac{1}{\\sigma_i^2}}.\n$$",
      "要让方差达到这个下界，柯西－施瓦茨不等式必须取等号。等号成立要求两组数成比例，即存在同一个常数 $c$，使每个 $i$ 都满足\n$$\na_i\\sigma_i=\\frac{c}{\\sigma_i},\n\\qquad a_i=\\frac{c}{\\sigma_i^2}.\n$$",
      "把上述权重代入无偏条件，提出与求和指标无关的常数 $c$：\n$$\n1=\\sum_{j=1}^ka_j\n=\\sum_{j=1}^k\\frac{c}{\\sigma_j^2}\n=c\\sum_{j=1}^k\\frac{1}{\\sigma_j^2}.\n$$",
      "解出 $c=\\frac{1}{\\sum_{j=1}^k\\sigma_j^{-2}}$，再代回 $a_i=\\frac{c}{\\sigma_i^2}$，得到最优权重\n$$\na_i=\\frac{\\sigma_i^{-2}}{\\sum_{j=1}^k\\sigma_j^{-2}},\n\\qquad i=1,\\ldots,k.\n$$",
      "这些权重之和为 $1$，同时满足不等式的等号条件，因此方差下界可以达到。将权重代回也可直接核算：\n$$\n\\begin{aligned}\nD_{\\min}(\\hat\\theta)\n&=\\sum_{i=1}^k\n\\frac{\\sigma_i^{-4}\\sigma_i^2}\n{\\left(\\sum_{j=1}^k\\sigma_j^{-2}\\right)^2}\\\\\n&=\\frac{\\sum_{i=1}^k\\sigma_i^{-2}}\n{\\left(\\sum_{j=1}^k\\sigma_j^{-2}\\right)^2}\\\\\n&=\\frac{1}{\\sum_{j=1}^k\\sigma_j^{-2}}.\n\\end{aligned}\n$$",
      "最优权重与各仪器方差的倒数成正比，标准差越小，权重越大。若所有仪器的标准差都等于同一个正数 $\\sigma$，则 $a_i=\\frac{\\sigma^{-2}}{k\\sigma^{-2}}=\\frac{1}{k}$，即取算术平均。",
      "最后考虑某台仪器满足 $\\sigma_r=0$ 的情形。此时 $D(X_r)=0$，且 $E(X_r)=\\theta$，所以 $X_r$ 以概率 $1$ 等于 $\\theta$。取 $a_r=1$，其余权重为 $0$，就能使估计量无偏且方差达到最小值 $0$。"
    ],
    "answer": "$a_i=\\frac{\\sigma_i^{-2}}{\\sum_j\\sigma_j^{-2}}$，最小方差为 $\\frac{1}{\\sum_j\\sigma_j^{-2}}$。若某台标准差为 0，可只采用该台，其方差为 0。",
    "check": "与书后第 419 页一致。若所有仪器标准差相同，便回到各占 $\\frac{1}{k}$ 的算术平均。"
  },
  {
    "n": 16,
    "title": "清漆多久能干",
    "page": 178,
    "refs": [
      "7.5",
      "7.4"
    ],
    "tags": [
      "正态均值置信区间",
      "t分布"
    ],
    "question": "9 份清漆样品的干燥时间（小时）为 6.0、5.7、5.8、6.5、7.0、6.3、5.6、6.1、5.0。假设是正态样本，分别在（1）已知 $\\sigma=0.6$ 小时，（2）$\\sigma$ 未知时求均值 $\\mu$ 的 95% 置信区间。",
    "idea": "两个区间的中心相同。已知标准差用正态分位点，未知时用样本标准差和 $t$ 分位点。",
    "law": "以下 $q_a$ 表示右尾概率为 $a$ 的分位点。正态均值双侧区间为 $\\bar x\\pm \\frac{z_{\\frac{\\alpha}{2}}\\sigma}{\\sqrt n}$ 或 $\\bar x\\pm \\frac{t_{\\frac{\\alpha}{2}}(n-1)s}{\\sqrt n}$。",
    "steps": [
      "先计算两问共用的样本均值。共有 $n=9$ 个干燥时间，将各观测值相加：\n$$\n\\begin{aligned}\n\\sum_{i=1}^9x_i\n&=6.0+5.7+5.8+6.5+7.0\\\\\n&\\quad+6.3+5.6+6.1+5.0\\\\\n&=54.0.\n\\end{aligned}\n$$",
      "用观测值之和除以样本容量，得到 $\\bar x=\\frac{54.0}{9}=6.0$ 小时。两问的置信区间都以这个样本均值为中心，且 $\\sqrt n=\\sqrt9=3$。",
      "置信水平为 $95\\%$，故 $\\alpha=1-0.95=0.05$。双侧等尾区间把区间外的概率平均分到两端，每端为 $\\frac{\\alpha}{2}=\\frac{0.05}{2}=0.025$。",
      "（1）已知总体标准差 $\\sigma=0.6$。由于总体正态，样本均值服从 $N\\left(\\mu,\\frac{\\sigma^2}{n}\\right)$，将它标准化得到\n$$\nZ=\\frac{\\bar X-\\mu}{\\frac{\\sigma}{\\sqrt n}}\\sim N(0,1).\n$$",
      "查标准正态分布表，右尾概率为 $0.025$ 的分位点为 $z_{0.025}=1.96$。利用标准正态分布关于零对称的性质，\n$$\nP\\left(-1.96<\\frac{\\bar X-\\mu}{\\frac{\\sigma}{\\sqrt n}}<1.96\\right)=0.95.\n$$",
      "将不等式各部分乘以正数 $\\frac{\\sigma}{\\sqrt n}$，再移项把 $\\mu$ 单独留在中间，得到\n$$\n\\begin{aligned}\n-1.96\\frac{\\sigma}{\\sqrt n}\n&<\\bar X-\\mu<1.96\\frac{\\sigma}{\\sqrt n},\\\\\n\\bar X-1.96\\frac{\\sigma}{\\sqrt n}\n&<\\mu<\\bar X+1.96\\frac{\\sigma}{\\sqrt n}.\n\\end{aligned}\n$$",
      "代入 $\\sigma=0.6$ 和 $\\sqrt n=3$，先求样本均值的标准差，再乘以正态分位点，得到区间半宽\n$$\n1.96\\cdot\\frac{0.6}{3}\n=1.96\\times0.2=0.392.\n$$",
      "用样本均值分别减去和加上半宽，得到下限 $6-0.392=5.608$，上限 $6+0.392=6.392$。因此 $\\mu$ 的 $95\\%$ 置信区间为 $(5.608,6.392)$ 小时。",
      "（2）总体标准差未知，需要根据样本计算 $s$。将每个观测值减去 $\\bar x=6$，依次得到离差\n$$\n0,\\ -0.3,\\ -0.2,\\ 0.5,\\ 1.0,\\ 0.3,\\ -0.4,\\ 0.1,\\ -1.0.\n$$",
      "将这些离差分别平方再相加，得到离差平方和\n$$\n\\begin{aligned}\n\\sum_{i=1}^9(x_i-\\bar x)^2\n&=0^2+(-0.3)^2+(-0.2)^2+0.5^2+1.0^2\\\\\n&\\quad+0.3^2+(-0.4)^2+0.1^2+(-1.0)^2\\\\\n&=0+0.09+0.04+0.25+1\\\\\n&\\quad+0.09+0.16+0.01+1\\\\\n&=2.64.\n\\end{aligned}\n$$",
      "样本方差以 $n-1=8$ 为分母，因此\n$$\ns^2=\\frac{2.64}{9-1}=\\frac{2.64}{8}=0.33,\n\\qquad s=\\sqrt{0.33}\\approx0.57446.\n$$",
      "正态总体的标准差未知时，用样本标准差 $S$ 代替 $\\sigma$，所得统计量服从自由度为 $n-1=8$ 的 $t$ 分布：\n$$\nT=\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}\\sim t(8).\n$$",
      "查 $t$ 分布表得 $t_{0.025}(8)=2.306$。由于 $t$ 分布关于零对称，中间概率为 $0.95$ 的范围是\n$$\nP\\left(-2.306<\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}<2.306\\right)=0.95.\n$$",
      "与第（1）问一样，将不等式乘以 $\\frac{S}{\\sqrt n}$ 并移项，得到区间形式 $\\bar x\\pm\\frac{2.306s}{\\sqrt n}$。代入样本标准差，计算半宽：\n$$\n\\frac{2.306\\sqrt{0.33}}{3}\n\\approx\\frac{2.306\\times0.574456}{3}\n\\approx0.44157.\n$$",
      "分别计算两个端点并保留三位小数：\n$$\n\\begin{aligned}\n6-0.44157&=5.55843\\approx5.558,\\\\\n6+0.44157&=6.44157\\approx6.442.\n\\end{aligned}\n$$",
      "因此未知 $\\sigma$ 时，$\\mu$ 的 $95\\%$ 置信区间为 $(5.558,6.442)$ 小时。虽然这次的 $s\\approx0.57446$ 略小于 $0.6$，但 $t$ 分位点 $2.306$ 大于 $1.96$，最终区间更宽。"
    ],
    "answer": "（1）$(5.608,6.392)$ 小时。（2）$(5.558,6.442)$ 小时。",
    "check": "与书后第 419 页一致。第二问样本标准差虽略小于 0.6，但 $t$ 临界值更大，所以这次得到的区间更宽。"
  },
  {
    "n": 17,
    "title": "两种球体测得的引力常数",
    "page": 178,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "均值置信区间",
      "方差置信区间",
      "卡方分布"
    ],
    "question": "用金球及铂球分别测量引力常数（以 $10^{-11}\\,\\mathrm{m^3\\,kg^{-1}\\,s^{-2}}$ 为单位）。（1）金球读数为 6.683、6.681、6.676、6.678、6.679、6.672。（2）铂球读数为 6.661、6.661、6.667、6.667、6.664。分别按未知均值与方差的正态总体处理，求每组 $\\mu$ 和 $\\sigma^2$ 各自的 90% 置信区间。",
    "idea": "每组先汇总均值与离差平方和。均值用 $t$，方差用卡方，两个区间共用同一自由度。",
    "law": "设 $Q=\\sum(x_i-\\bar x)^2,\\nu=n-1$，$s^2=\\frac{Q}{\\nu}$。用上分位点，均值区间为 $\\bar x\\pm \\frac{t_{0.05}(\\nu)s}{\\sqrt n}$，方差区间为 $(\\frac{Q}{\\chi^2_{0.05}(\\nu)},\\frac{Q}{\\chi^2_{0.95}(\\nu)})$。",
    "steps": [
      "两组数据都来自均值和方差未知的正态总体。分别对每组计算样本均值 $\\bar x$、离差平方和 $Q=\\sum_{i=1}^n(x_i-\\bar x)^2$ 及自由度 $\\nu=n-1$，样本方差为 $s^2=\\frac{Q}{\\nu}$。",
      "每个参数各自的置信水平都是 $90\\%$，故 $\\alpha=1-0.90=0.10$。采用双侧等尾区间时，两端的尾概率各为 $\\frac{\\alpha}{2}=0.05$。",
      "先确定均值区间的计算方法。正态总体方差未知时，统计量 $T=\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}$ 服从自由度为 $\\nu$ 的 $t$ 分布，因此\n$$\nP\\left(-t_{0.05}(\\nu)\n<\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}\n<t_{0.05}(\\nu)\\right)=0.90.\n$$",
      "将不等式各部分乘以 $\\frac{S}{\\sqrt n}$，再移项解出 $\\mu$，得到均值区间的两个端点为 $\\bar x\\pm\\frac{t_{0.05}(\\nu)s}{\\sqrt n}$。其中半宽可直接用 $Q$ 计算：\n$$\n\\frac{t_{0.05}(\\nu)s}{\\sqrt n}\n=t_{0.05}(\\nu)\\sqrt{\\frac{s^2}{n}}\n=t_{0.05}(\\nu)\\sqrt{\\frac{Q}{n\\nu}}.\n$$",
      "再确定方差区间的计算方法。对正态样本，$\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(\\nu)$。采用右尾分位点时，$\\chi^2_{0.95}(\\nu)$ 是较小的临界值，$\\chi^2_{0.05}(\\nu)$ 是较大的临界值，故\n$$\nP\\left(\\chi^2_{0.95}(\\nu)\n<\\frac{(n-1)S^2}{\\sigma^2}\n<\\chi^2_{0.05}(\\nu)\\right)=0.90.\n$$",
      "由于各量均为正，取倒数时不等号反向，再乘以 $(n-1)S^2$，便可把 $\\sigma^2$ 单独留在中间：\n$$\n\\begin{aligned}\n\\frac{1}{\\chi^2_{0.05}(\\nu)}\n&<\\frac{\\sigma^2}{(n-1)S^2}\n<\\frac{1}{\\chi^2_{0.95}(\\nu)},\\\\\n\\frac{(n-1)S^2}{\\chi^2_{0.05}(\\nu)}\n&<\\sigma^2\n<\\frac{(n-1)S^2}{\\chi^2_{0.95}(\\nu)}.\n\\end{aligned}\n$$",
      "代入观测值后，$(n-1)s^2=Q$，所以方差区间为 $\\left(\\frac{Q}{\\chi^2_{0.05}(\\nu)},\\frac{Q}{\\chi^2_{0.95}(\\nu)}\\right)$。注意下限使用较大的卡方分位点，上限使用较小的卡方分位点。",
      "（1）金球共有 $n=6$ 个读数，自由度为 $\\nu=6-1=5$。先把六个读数相加，再除以 $6$：\n$$\n\\begin{aligned}\n\\bar x\n&=\\frac{6.683+6.681+6.676+6.678+6.679+6.672}{6}\\\\\n&=\\frac{40.069}{6}\n\\approx6.678167.\n\\end{aligned}\n$$",
      "为避免用舍入后的均值逐项计算离差，取接近均值的 $6.678$ 为基准，记 $d_i=x_i-6.678$。六个差值依次为\n$$\n0.005,\\ 0.003,\\ -0.002,\\ 0,\\ 0.001,\\ -0.006.\n$$",
      "分别计算这些差值的和及平方和。各差值都是 $10^{-3}$ 的整数倍，平方后可统一提出 $10^{-6}$：\n$$\n\\begin{aligned}\n\\sum_{i=1}^6d_i\n&=(5+3-2+0+1-6)\\times10^{-3}\\\\\n&=0.001,\\\\\n\\sum_{i=1}^6d_i^2\n&=(25+9+4+0+1+36)\\times10^{-6}\\\\\n&=75\\times10^{-6}.\n\\end{aligned}\n$$",
      "因为 $\\bar d=\\bar x-6.678$，所以 $x_i-\\bar x=d_i-\\bar d$。展开平方并利用 $\\sum_{i=1}^6d_i=6\\bar d$，得到\n$$\n\\begin{aligned}\nQ\n&=\\sum_{i=1}^6(d_i-\\bar d)^2\\\\\n&=\\sum_{i=1}^6d_i^2-2\\bar d\\sum_{i=1}^6d_i+6\\bar d^2\\\\\n&=\\sum_{i=1}^6d_i^2-6\\bar d^2\\\\\n&=\\sum_{i=1}^6d_i^2-\\frac{\\left(\\sum_{i=1}^6d_i\\right)^2}{6}.\n\\end{aligned}\n$$",
      "代入刚才算出的两个和，得到金球读数的离差平方和及样本方差：\n$$\n\\begin{aligned}\nQ\n&=75\\times10^{-6}-\\frac{(0.001)^2}{6}\\\\\n&=\\left(75-\\frac{1}{6}\\right)\\times10^{-6}\\\\\n&=\\frac{449}{6}\\times10^{-6}\n\\approx7.48333\\times10^{-5},\\\\\ns^2&=\\frac{Q}{5}\\approx1.49667\\times10^{-5}.\n\\end{aligned}\n$$",
      "求金球总体均值的区间。查表得 $t_{0.05}(5)\\approx2.0150$，且 $n\\nu=6\\times5=30$。代入半宽公式，计算时保留分位点的更多有效数字：\n$$\n\\begin{aligned}\nh\n&=t_{0.05}(5)\\sqrt{\\frac{Q}{30}}\\\\\n&\\approx2.01505\\sqrt{\\frac{7.48333\\times10^{-5}}{30}}\\\\\n&\\approx2.01505\\times0.00157938\\\\\n&\\approx0.003183.\n\\end{aligned}\n$$",
      "用金球样本均值减去和加上半宽，分别计算区间端点：\n$$\n\\begin{aligned}\n\\bar x-h&\\approx6.678167-0.003183\n=6.674984\\approx6.67498,\\\\\n\\bar x+h&\\approx6.678167+0.003183\n=6.681350\\approx6.68135.\n\\end{aligned}\n$$",
      "因此金球总体均值 $\\mu$ 的 $90\\%$ 置信区间约为 $(6.67498,6.68135)$。下面求方差区间，查自由度为 $5$ 的卡方分布表得\n$$\n\\chi^2_{0.05}(5)\\approx11.0705,\\qquad\n\\chi^2_{0.95}(5)\\approx1.14548.\n$$",
      "将同一个离差平方和 $Q$ 分别除以这两个分位点，得到金球总体方差区间的下限和上限：\n$$\n\\begin{aligned}\n\\frac{Q}{\\chi^2_{0.05}(5)}\n&\\approx\\frac{7.48333\\times10^{-5}}{11.0705}\n\\approx6.760\\times10^{-6},\\\\\n\\frac{Q}{\\chi^2_{0.95}(5)}\n&\\approx\\frac{7.48333\\times10^{-5}}{1.14548}\n\\approx6.533\\times10^{-5}.\n\\end{aligned}\n$$",
      "因此金球总体方差 $\\sigma^2$ 的 $90\\%$ 置信区间约为\n$$\n(6.760\\times10^{-6},\\ 6.533\\times10^{-5}).\n$$",
      "（2）铂球共有 $n=5$ 个读数，自由度为 $\\nu=5-1=4$。将五个读数相加，再除以样本容量：\n$$\n\\begin{aligned}\n\\bar x\n&=\\frac{6.661+6.661+6.667+6.667+6.664}{5}\\\\\n&=\\frac{33.320}{5}=6.664.\n\\end{aligned}\n$$",
      "将每个读数减去 $6.664$，前两个离差均为 $-0.003$，接下来两个均为 $0.003$，最后一个为 $0$。因此离差平方和为\n$$\n\\begin{aligned}\nQ\n&=2(-0.003)^2+2(0.003)^2+0^2\\\\\n&=2\\times0.000009+2\\times0.000009\\\\\n&=0.000036=3.6\\times10^{-5}.\n\\end{aligned}\n$$",
      "用离差平方和除以自由度 $4$，得到样本方差。再开平方求出样本标准差：\n$$\ns^2=\\frac{3.6\\times10^{-5}}{4}\n=9\\times10^{-6},\n\\qquad s=\\sqrt{9\\times10^{-6}}=0.003.\n$$",
      "求铂球总体均值的区间。查表得 $t_{0.05}(4)\\approx2.13185$，且 $n\\nu=5\\times4=20$，所以区间半宽为\n$$\n\\begin{aligned}\nh\n&=t_{0.05}(4)\\sqrt{\\frac{Q}{20}}\\\\\n&\\approx2.13185\\sqrt{\\frac{3.6\\times10^{-5}}{20}}\\\\\n&=2.13185\\sqrt{1.8\\times10^{-6}}\\\\\n&\\approx2.13185\\times0.00134164\\\\\n&\\approx0.002860.\n\\end{aligned}\n$$",
      "以铂球样本均值 $6.664$ 为中心，分别向左、向右取一个半宽，得到\n$$\n\\begin{aligned}\n\\bar x-h&\\approx6.664-0.002860=6.66114,\\\\\n\\bar x+h&\\approx6.664+0.002860=6.66686.\n\\end{aligned}\n$$",
      "因此铂球总体均值 $\\mu$ 的 $90\\%$ 置信区间约为 $(6.66114,6.66686)$。求方差区间时，查自由度为 $4$ 的卡方分布表得\n$$\n\\chi^2_{0.05}(4)\\approx9.48773,\\qquad\n\\chi^2_{0.95}(4)\\approx0.710723.\n$$",
      "将铂球读数的离差平方和 $Q=3.6\\times10^{-5}$ 分别除以较大和较小的卡方分位点，得到\n$$\n\\begin{aligned}\n\\frac{Q}{\\chi^2_{0.05}(4)}\n&\\approx\\frac{3.6\\times10^{-5}}{9.48773}\n\\approx3.794\\times10^{-6},\\\\\n\\frac{Q}{\\chi^2_{0.95}(4)}\n&\\approx\\frac{3.6\\times10^{-5}}{0.710723}\n\\approx5.065\\times10^{-5}.\n\\end{aligned}\n$$",
      "因此铂球总体方差 $\\sigma^2$ 的 $90\\%$ 置信区间约为\n$$\n(3.794\\times10^{-6},\\ 5.065\\times10^{-5}).\n$$",
      "两组均值区间若保留三位小数，分别为 $(6.675,6.681)$ 和 $(6.661,6.667)$。均值区间采用题设的引力常数单位，方差区间采用该单位的平方。"
    ],
    "answer": "（1）金球 $\\mu$ 约 $(6.67498,6.68135)$，$\\sigma^2$ 约 $(6.760\\times10^{-6},6.533\\times10^{-5})$。（2）铂球 $\\mu$ 约 $(6.66114,6.66686)$，$\\sigma^2$ 约 $(3.794\\times10^{-6},5.065\\times10^{-5})$。",
    "check": "书后第 419 页将均值区间列为 $(6.675,6.681)$ 和 $(6.661,6.667)$，铂球方差上端列 $5.06\\times10^{-5}$，与保留分位点精度所得值末位略有差别。"
  },
  {
    "n": 18,
    "title": "用样本标准差推断总体标准差",
    "page": 179,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "卡方分布",
      "标准差置信区间"
    ],
    "question": "从正态分布的炮口速度中独立取得 9 个观测，样本标准差是 11 米/秒。求总体标准差 $\\sigma$ 的 95% 置信区间。",
    "idea": "先对方差定界，再给上下端开平方。",
    "law": "正态样本满足 $\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1)$。采用上分位点时，较大的卡方临界值对应较小的方差端点。",
    "steps": [
      "记样本容量为 $n=9$，样本标准差为 $s=11$。由于观测来自正态总体且相互独立，用样本均值计算离差时，离差平方和除以总体方差服从卡方分布，即\n$$\\frac{(n-1)S^2}{\\sigma^2}\\sim\\chi^2(n-1).$$",
      "计算离差平方和的观测值 $Q$。样本方差是 $s^2=11^2=121$，将它乘以自由度 $n-1=9-1=8$，得到\n$$Q=(n-1)s^2=8\\times121=968.$$",
      "置信水平为 $0.95$，两侧各留出 $\\frac{1-0.95}{2}=0.025$ 的概率。按右尾概率查自由度为 $8$ 的卡方分布表，得到\n$$\\chi^2_{0.025}(8)=17.5345,\\qquad \\chi^2_{0.975}(8)=2.17973.$$",
      "上分位点的下标越小，临界值越大。两个临界值之间的概率为 $0.975-0.025=0.95$，代入离差平方和的观测值，得到用于确定区间的不等式\n$$2.17973<\\frac{968}{\\sigma^2}<17.5345.$$",
      "因为 $\\sigma^2>0$，将不等式各部分同乘 $\\sigma^2$，得到 $2.17973\\sigma^2<968<17.5345\\sigma^2$。分别除以相应的正系数，得到\n$$\\frac{968}{17.5345}<\\sigma^2<\\frac{968}{2.17973}.$$",
      "标准差是方差的正平方根，且平方根函数在正数范围内递增。因此将方差区间的两个端点分别开平方，得到\n$$\\sqrt{\\frac{968}{17.5345}}<\\sigma<\\sqrt{\\frac{968}{2.17973}}.$$",
      "计算两个端点，分别约为 $\\sqrt{55.2055}\\approx7.43$ 和 $\\sqrt{444.0917}\\approx21.07$。故 $\\sigma$ 的 $95\\%$ 置信区间约为 $(7.43,21.07)$ 米每秒，保留一位小数为 $(7.4,21.1)$ 米每秒。"
    ],
    "answer": "$\\sigma$ 的 95% 置信区间约为 $(7.43,21.07)$ 米/秒。",
    "check": "书后第 419 页保留一位小数为 $(7.4,21.1)$。结果的单位与样本标准差相同。"
  },
  {
    "n": 19,
    "title": "已知总体均值时的方差区间",
    "page": 179,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "卡方分布",
      "自由度"
    ],
    "question": "正态样本 $X_1,\\ldots,X_n$ 的总体均值 $\\mu$ 已知、标准差 $\\sigma$ 未知。（1）证明 $\\frac{\\sum_i(X_i-\\mu)^2}{\\sigma^2}\\sim\\chi^2(n)$，构造 $\\sigma^2$ 的 $1-\\alpha$ 置信区间。（2）已知 $\\mu=6.5$，观测为 7.5、2.0、12.1、8.8、9.4、7.3、1.9、2.8、7.0、7.3。求 $\\sigma$ 的 95% 置信区间。",
    "idea": "用已知的总体中心计算离差，自由度保留为 $n$。",
    "law": "独立标准正态变量的平方和为卡方变量。下标表示右尾概率，中央 $1-\\alpha$ 的卡方区间是从 $\\chi^2_{1-\\frac{\\alpha}{2}}(n)$ 到 $\\chi^2_{\\frac{\\alpha}{2}}(n)$。",
    "steps": [
      "（1）由于 $X_1,\\ldots,X_n$ 是来自 $N(\\mu,\\sigma^2)$ 的独立样本，分别减去总体均值 $\\mu$，再除以总体标准差 $\\sigma$，得到标准化变量\n$$Z_i=\\frac{X_i-\\mu}{\\sigma},\\qquad i=1,\\ldots,n.$$",
      "每个 $Z_i$ 的均值为 $\\frac{\\mu-\\mu}{\\sigma}=0$，方差为 $\\frac{\\sigma^2}{\\sigma^2}=1$。正态变量经过这样的线性变换仍服从正态分布，所以 $Z_i\\sim N(0,1)$。",
      "每个 $Z_i$ 只由对应的 $X_i$ 和固定参数决定，因此 $Z_1,\\ldots,Z_n$ 仍相互独立。按卡方分布的定义，$n$ 个独立标准正态变量的平方和服从 $\\chi^2(n)$。",
      "记 $Q=\\sum_{i=1}^n(X_i-\\mu)^2$。将各个 $Z_i$ 的表达式代入平方和，得到\n$$\\sum_{i=1}^nZ_i^2=\\sum_{i=1}^n\\frac{(X_i-\\mu)^2}{\\sigma^2}=\\frac{\\sum_{i=1}^n(X_i-\\mu)^2}{\\sigma^2}=\\frac{Q}{\\sigma^2}\\sim\\chi^2(n).$$",
      "这里的 $\\mu$ 已知，无须用样本均值估计它，因而各个离差之间没有离差和必须为零的约束，参与平方求和的独立标准正态变量仍有 $n$ 个，自由度为 $n$。",
      "将总尾概率 $\\alpha$ 平分到卡方分布的两端。按上分位点的定义，左端点右侧的概率为 $1-\\frac{\\alpha}{2}$，右端点右侧的概率为 $\\frac{\\alpha}{2}$，因此\n$$P\\left\\{\\chi^2_{1-\\frac{\\alpha}{2}}(n)<\\frac{Q}{\\sigma^2}<\\chi^2_{\\frac{\\alpha}{2}}(n)\\right\\}=1-\\alpha.$$",
      "先解右边的不等式。因为 $\\sigma^2$ 和卡方临界值均为正数，可以依次乘以 $\\sigma^2$、除以临界值，得到\n$$\\frac{Q}{\\sigma^2}<\\chi^2_{\\frac{\\alpha}{2}}(n)\\quad\\Longrightarrow\\quad Q<\\sigma^2\\chi^2_{\\frac{\\alpha}{2}}(n)\\quad\\Longrightarrow\\quad \\sigma^2>\\frac{Q}{\\chi^2_{\\frac{\\alpha}{2}}(n)}.$$",
      "再解左边的不等式，同样先乘以 $\\sigma^2$，再除以相应的卡方临界值，得到\n$$\\chi^2_{1-\\frac{\\alpha}{2}}(n)<\\frac{Q}{\\sigma^2}\\quad\\Longrightarrow\\quad \\sigma^2\\chi^2_{1-\\frac{\\alpha}{2}}(n)<Q\\quad\\Longrightarrow\\quad \\sigma^2<\\frac{Q}{\\chi^2_{1-\\frac{\\alpha}{2}}(n)}.$$",
      "将这两个界限合在一起，原来的概率事件保持不变。因此 $\\sigma^2$ 的置信水平为 $1-\\alpha$ 的置信区间为\n$$\\left(\\frac{Q}{\\chi^2_{\\frac{\\alpha}{2}}(n)},\\,\\frac{Q}{\\chi^2_{1-\\frac{\\alpha}{2}}(n)}\\right).$$",
      "（2）已知总体均值 $\\mu=6.5$，将前五个观测值分别减去 $6.5$，得到\n$$7.5-6.5=1,\\quad 2.0-6.5=-4.5,\\quad 12.1-6.5=5.6,$$\n$$8.8-6.5=2.3,\\qquad 9.4-6.5=2.9.$$",
      "对后五个观测值也使用同一个总体均值计算离差，得到\n$$7.3-6.5=0.8,\\quad 1.9-6.5=-4.6,\\quad 2.8-6.5=-3.7,$$\n$$7.0-6.5=0.5,\\qquad 7.3-6.5=0.8.$$",
      "将十个离差逐个平方后相加。负离差平方后也取正值，前五项之和为 $66.31$，后五项之和为 $36.38$，所以\n$$\\begin{aligned}\nQ&=1+20.25+31.36+5.29+8.41\\\\\n&\\quad+0.64+21.16+13.69+0.25+0.64\\\\\n&=66.31+36.38=102.69.\n\\end{aligned}$$",
      "样本容量为 $10$，总体均值已知，故自由度为 $10$。取 $\\alpha=0.05$，两侧尾概率各为 $0.025$，查卡方分布表得到\n$$\\chi^2_{0.025}(10)=20.4832,\\qquad \\chi^2_{0.975}(10)=3.24697.$$",
      "把 $Q=102.69$ 和两个临界值代入第（1）问的方差区间公式，较大的临界值放在下端点的分母中，得到\n$$\\left(\\frac{102.69}{20.4832},\\,\\frac{102.69}{3.24697}\\right)\\approx(5.0134,31.6264).$$",
      "本问要求标准差 $\\sigma$ 的置信区间，对方差区间的两个正端点分别开平方，得到 $\\sigma$ 的 $95\\%$ 置信区间\n$$\\left(\\sqrt{\\frac{102.69}{20.4832}},\\,\\sqrt{\\frac{102.69}{3.24697}}\\right)\\approx(2.239,5.624).$$"
    ],
    "answer": "（1）$\\left(\\frac{Q}{\\chi^2_{\\frac{\\alpha}{2}}(n)},\\,\\frac{Q}{\\chi^2_{1-\\frac{\\alpha}{2}}(n)}\\right)$。（2）$(2.239,5.624)$。",
    "check": "与书后第 419 页一致。若用样本均值替代 6.5，离差平方和和自由度都会改变。"
  },
  {
    "n": 20,
    "title": "金球和铂球的平均测量差",
    "page": 179,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "合并样本方差",
      "均值差置信区间"
    ],
    "question": "沿用第 17 题的引力常数测量结果，金球组为 6.683、6.681、6.676、6.678、6.679、6.672，铂球组为 6.661、6.661、6.667、6.667、6.664，单位为 $10^{-11}\\,\\mathrm{m^3\\,kg^{-1}\\,s^{-2}}$。两正态总体方差相等，求金球组减铂球组的总体均值差的 90% 置信区间。",
    "idea": "把两组离差平方和合起来估计共同方差，再对均值差作 $t$ 区间。",
    "law": "按两组独立、正态且同方差的模型，令 $\\nu=n_1+n_2-2$，$s_w^2=\\frac{Q_1+Q_2}{\\nu}$。区间为 $\\bar x_1-\\bar x_2\\pm t_{0.05}(\\nu)s_w\\sqrt{\\frac{1}{n_1}+\\frac{1}{n_2}}$，使用上分位点。",
    "steps": [
      "记金球组和铂球组的总体均值分别为 $\\mu_1,\\mu_2$，样本容量分别为 $n_1=6,n_2=5$。以下计算统一使用题给的测量单位，最后给区间端点补上单位。",
      "将金球组的六个观测值相加，再除以观测次数 $6$，得到样本均值\n$$\\begin{aligned}\n\\bar x_1&=\\frac{6.683+6.681+6.676+6.678+6.679+6.672}{6}\\\\\n&=\\frac{40.069}{6}\\approx6.678167.\n\\end{aligned}$$",
      "铂球组有两个 $6.661$、两个 $6.667$ 和一个 $6.664$，因此样本均值为\n$$\\bar x_2=\\frac{2\\times6.661+2\\times6.667+6.664}{5}=\\frac{33.320}{5}=6.664.$$",
      "题目要求金球组减铂球组，按此顺序计算均值差的估计值。保留金球组均值的未舍入数值，得到\n$$\\bar x_1-\\bar x_2=\\frac{40.069-6\\times6.664}{6}=\\frac{0.085}{6}\\approx0.014167.$$",
      "为方便计算金球组离差平方和，先将各观测值减去 $6.678$，再乘以 $1000$，记所得数为 $d_i$。六个数依次为 $5,3,-2,0,1,-6$，其和为 $1$。",
      "由于 $x_i-\\bar x_1=10^{-3}(d_i-\\bar d)$，平方后需乘 $10^{-6}$。展开离差平方和，并利用 $\\sum d_i=6\\bar d$，得到\n$$\\sum_{i=1}^6(d_i-\\bar d)^2=\\sum_{i=1}^6d_i^2-2\\bar d\\sum_{i=1}^6d_i+6\\bar d^2=\\sum_{i=1}^6d_i^2-\\frac{(\\sum_{i=1}^6d_i)^2}{6}.$$",
      "将六个数的平方与它们的和代入上式，计算金球组的离差平方和\n$$\\begin{aligned}\nQ_1&=10^{-6}\\left(25+9+4+0+1+36-\\frac{1^2}{6}\\right)\\\\\n&=10^{-6}\\left(75-\\frac{1}{6}\\right)\\\\\n&=\\frac{449}{6}\\times10^{-6}\\approx7.48333\\times10^{-5}.\n\\end{aligned}$$",
      "铂球组均值为 $6.664$，五个离差依次为 $-0.003,-0.003,0.003,0.003,0$。其中四个非零离差的平方相等，所以\n$$Q_2=4\\times0.003^2+0^2=4\\times0.000009=3.6\\times10^{-5}.$$",
      "按两组样本相互独立、总体正态且方差相等的模型，两组离差平方和可以合并估计共同方差。每组各估计了一个均值，合并后的自由度为\n$$\\nu=(6-1)+(5-1)=5+4=9.$$",
      "将两组离差平方和相加，再除以合并自由度，得到共同方差的估计值\n$$\\begin{aligned}\ns_w^2&=\\frac{Q_1+Q_2}{9}\\\\\n&=\\frac{\\left(\\frac{449}{6}+36\\right)\\times10^{-6}}{9}\\\\\n&=\\frac{665}{54}\\times10^{-6}\\approx1.23148\\times10^{-5}.\n\\end{aligned}$$",
      "两组样本独立，所以均值差的方差等于两个样本均值的方差之和。记共同总体方差为 $\\sigma^2$，则\n$$\\operatorname{Var}(\\bar X_1-\\bar X_2)=\\frac{\\sigma^2}{6}+\\frac{\\sigma^2}{5}=\\sigma^2\\left(\\frac{1}{6}+\\frac{1}{5}\\right).$$",
      "用 $s_w^2$ 估计共同方差，再对均值差的估计方差开平方，得到标准误差\n$$\\begin{aligned}\ns_w\\sqrt{\\frac{1}{6}+\\frac{1}{5}}\n&=\\sqrt{1.23148\\times10^{-5}\\times\\frac{5+6}{30}}\\\\\n&\\approx\\sqrt{4.51543\\times10^{-6}}\\\\\n&\\approx0.002125.\n\\end{aligned}$$",
      "正态样本的均值与样本方差独立，两组样本之间也相互独立，因此用合并标准差进行标准化后，统计量服从自由度为 $9$ 的 $t$ 分布，即\n$$\\frac{(\\bar X_1-\\bar X_2)-(\\mu_1-\\mu_2)}{S_w\\sqrt{\\frac{1}{6}+\\frac{1}{5}}}\\sim t(9).$$",
      "双侧置信水平为 $90\\%$，每侧尾概率为 $\\frac{1-0.90}{2}=0.05$。查表得 $t_{0.05}(9)=1.83311$，区间半宽为\n$$h=1.83311\\times0.002125\\approx0.003895.$$",
      "将标准化不等式两边乘以正的标准误差，再对 $\\mu_1-\\mu_2$ 移项，得到区间下端为样本均值差减去 $h$，上端为样本均值差加上 $h$。代入数值得\n$$\\begin{aligned}\nL&\\approx0.014167-0.003895=0.010272,\\\\\nU&\\approx0.014167+0.003895=0.018062.\n\\end{aligned}$$",
      "因此 $\\mu_1-\\mu_2$ 的 $90\\%$ 置信区间约为 $(0.01027,0.01806)$，单位为 $10^{-11}\\,\\mathrm{m^3\\,kg^{-1}\\,s^{-2}}$。保留三位小数为 $(0.010,0.018)$。"
    ],
    "answer": "约为 $(0.01027,0.01806)$，单位同测量数据。",
    "check": "书后第 419 页列 $(0.010,0.018)$。题目给出同方差，此处按不同组之间独立计算。"
  },
  {
    "n": 21,
    "title": "两批导线的平均电阻差",
    "page": 179,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "合并样本方差",
      "双样本t区间"
    ],
    "question": "A 批导线抽到的电阻为 0.143、0.142、0.143、0.137，B 批为 0.140、0.142、0.136、0.138、0.140，单位为欧姆。两批分别是相互独立的正态样本，方差相同且未知。求 $\\mu_A-\\mu_B$ 的 95% 置信区间。",
    "idea": "先统一电阻单位，计算两份样本各自的均值与离差平方和。",
    "law": "独立、正态、等方差时，合并方差 $s_w^2=\\frac{Q_A+Q_B}{n_A+n_B-2}$，均值差用自由度 $n_A+n_B-2$ 的 $t$ 分布定界。",
    "steps": [
      "两批导线的电阻都以欧姆为单位。记两组样本容量为 $n_A=4,n_B=5$，先分别将各组观测值相加，再除以该组的样本容量。",
      "A 批的四个电阻之和为 $0.143+0.142+0.143+0.137=0.565$，因此\n$$\\bar x_A=\\frac{0.565}{4}=0.14125.$$",
      "B 批的五个电阻之和为 $0.140+0.142+0.136+0.138+0.140=0.696$，因此\n$$\\bar x_B=\\frac{0.696}{5}=0.13920.$$",
      "按题目中 $\\mu_A-\\mu_B$ 的顺序，用 A 批样本均值减去 B 批样本均值，得到置信区间的中心值\n$$\\bar x_A-\\bar x_B=0.14125-0.13920=0.00205.$$",
      "将 A 批的四个观测值分别减去 $0.14125$，所得离差依次为 $0.00175,0.00075,0.00175,-0.00425$。将它们分别平方后相加，得到\n$$\\begin{aligned}\nQ_A&=[2\\times1.75^2+0.75^2+(-4.25)^2]\\times10^{-6}\\\\\n&=(6.125+0.5625+18.0625)\\times10^{-6}\\\\\n&=24.75\\times10^{-6}.\n\\end{aligned}$$",
      "将 B 批的五个观测值分别减去 $0.13920$，所得离差依次为 $0.0008,0.0028,-0.0032,-0.0012,0.0008$。相应的离差平方和为\n$$\\begin{aligned}\nQ_B&=[2\\times0.8^2+2.8^2+(-3.2)^2+(-1.2)^2]\\times10^{-6}\\\\\n&=(1.28+7.84+10.24+1.44)\\times10^{-6}\\\\\n&=20.80\\times10^{-6}.\n\\end{aligned}$$",
      "两总体方差相同，可以把两组离差平方和合并起来估计共同方差。每组计算离差时各用掉一个自由度，因此合并自由度为\n$$\\nu=(4-1)+(5-1)=3+4=7.$$",
      "将两组离差平方和相加，再除以总自由度 $7$，得到合并样本方差\n$$s_w^2=\\frac{Q_A+Q_B}{7}=\\frac{(24.75+20.80)\\times10^{-6}}{7}=\\frac{45.55\\times10^{-6}}{7}\\approx6.50714\\times10^{-6}.$$",
      "由于两组样本相互独立，均值差的方差为 $\\frac{\\sigma^2}{4}+\\frac{\\sigma^2}{5}$。用 $s_w^2$ 代替共同方差 $\\sigma^2$，再开平方，得到标准误差\n$$\\begin{aligned}\ns_w\\sqrt{\\frac{1}{4}+\\frac{1}{5}}\n&=\\sqrt{6.50714\\times10^{-6}\\times\\frac{5+4}{20}}\\\\\n&\\approx\\sqrt{2.92821\\times10^{-6}}\\\\\n&\\approx0.0017112.\n\\end{aligned}$$",
      "两组总体均为正态分布，样本独立且总体方差相等，因此用合并标准差构造的统计量服从自由度为 $7$ 的 $t$ 分布，即\n$$\\frac{(\\bar X_A-\\bar X_B)-(\\mu_A-\\mu_B)}{S_w\\sqrt{\\frac{1}{4}+\\frac{1}{5}}}\\sim t(7).$$",
      "双侧 $95\\%$ 置信区间的两侧尾概率各为 $\\frac{0.05}{2}=0.025$。查表得 $t_{0.025}(7)=2.36462$，因此区间半宽为\n$$h=2.36462\\times0.0017112\\approx0.00404634.$$",
      "以样本均值差 $0.00205$ 为中心，分别减去和加上区间半宽，得到\n$$\\begin{aligned}\nL&\\approx0.00205-0.00404634=-0.00199634,\\\\\nU&\\approx0.00205+0.00404634=0.00609634.\n\\end{aligned}$$",
      "因此 $\\mu_A-\\mu_B$ 的 $95\\%$ 置信区间约为 $(-0.001996,0.006096)$ 欧姆，保留三位小数为 $(-0.002,0.006)$ 欧姆。区间包含 $0$，说明在这一置信水平下仍不能排除两批总体均值相同的可能。"
    ],
    "answer": "约为 $(-0.001996,0.006096)$ 欧姆，包含 0。",
    "check": "书后第 419 页列 $(-0.002,0.006)$。含零意味着这一水平下没有排除均值相同的可能。"
  },
  {
    "n": 22,
    "title": "已知两总体标准差时的均值差",
    "page": 179,
    "refs": [
      "7.5"
    ],
    "tags": [
      "正态分布",
      "均值差置信区间"
    ],
    "question": "两种固体燃料推进器的燃速均为正态变量，已知标准差都约为 0.05 厘米/秒。两份相互独立、各含 20 次观测的样本均值依次为 18 和 24 厘米/秒。求 $\\mu_1-\\mu_2$ 的 99% 置信区间。",
    "idea": "已知标准差，直接求均值差的正态标准误差。留意相减顺序。",
    "law": "独立正态样本均值差的方差为 $\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}$。双侧 99% 区间使用标准正态上 $0.005$ 分位点。",
    "steps": [
      "记两种推进器的总体平均燃速分别为 $\\mu_1,\\mu_2$。题目要求第一种减去第二种，因此均值差的估计值为\n$$\\bar x_1-\\bar x_2=18-24=-6.$$",
      "两总体均为正态分布，因此两个样本均值也都服从正态分布。两份样本相互独立，故其均值之差仍服从正态分布，且期望为\n$$E(\\bar X_1-\\bar X_2)=E(\\bar X_1)-E(\\bar X_2)=\\mu_1-\\mu_2.$$",
      "两个样本均值独立，协方差为零，所以作差时两个方差相加。将已知标准差均按 $0.05$ 代入，得到\n$$\\begin{aligned}\n\\operatorname{Var}(\\bar X_1-\\bar X_2)\n&=\\frac{0.05^2}{20}+\\frac{0.05^2}{20}\\\\\n&=\\frac{2\\times0.05^2}{20}=\\frac{0.05^2}{10}=0.00025.\n\\end{aligned}$$",
      "对均值差的方差开平方，得到标准误差 $\\frac{0.05}{\\sqrt{10}}\\approx0.0158114$。由于总体标准差已知，可直接用它进行标准化，即\n$$Z=\\frac{(\\bar X_1-\\bar X_2)-(\\mu_1-\\mu_2)}{\\frac{0.05}{\\sqrt{10}}}\\sim N(0,1).$$",
      "双侧置信水平为 $99\\%$，两侧各留出 $\\frac{1-0.99}{2}=0.005$ 的概率。查标准正态分布表得 $z_{0.005}\\approx2.57583$，区间半宽为\n$$h=2.57583\\times\\frac{0.05}{\\sqrt{10}}\\approx2.57583\\times0.0158114\\approx0.04073.$$",
      "将 $-2.57583<Z<2.57583$ 各部分乘以正的标准误差，代入样本均值差，得到 $-h<-6-(\\mu_1-\\mu_2)<h$。对未知均值差移项，得到\n$$-6-h<\\mu_1-\\mu_2<-6+h.$$",
      "下端点为 $-6-0.04073=-6.04073$，上端点为 $-6+0.04073=-5.95927$。因此所求区间约为 $(-6.04073,-5.95927)$ 厘米每秒，保留两位小数为 $(-6.04,-5.96)$，整个区间均在 $0$ 左侧。"
    ],
    "answer": "约为 $(-6.04073,-5.95927)$ 厘米/秒。",
    "check": "书后第 419 页列 $(-6.04,-5.96)$。区间完全在 0 左侧，方向与样本差一致。"
  },
  {
    "n": 23,
    "title": "两位化验员的精度比较",
    "page": 179,
    "refs": [
      "7.5",
      "6.3"
    ],
    "tags": [
      "方差比",
      "F分布"
    ],
    "question": "两名化验员 A、B 用相同方法独立测量一种聚合物的含氯量，各测 10 次。两组正态样本的方差依次是 $0.5419,0.6065$，两样本独立。求 $\\frac{\\sigma_A^2}{\\sigma_B^2}$ 的 95% 置信区间。",
    "idea": "将样本方差比除以总体方差比，得 $F$ 变量。反解时临界值的顺序倒转。",
    "law": "记 $R=\\frac{s_A^2}{s_B^2},\\ \\rho=\\frac{\\sigma_A^2}{\\sigma_B^2}$。独立正态总体下相应枢轴量服从 $F(9,9)$，此处 $F_a$ 指上分位点。",
    "steps": [
      "记待估计的总体方差比为 $\\rho=\\frac{\\sigma_A^2}{\\sigma_B^2}$。两组各测量 $10$ 次，计算样本方差时各使用一个样本均值，因此两组的自由度均为 $10-1=9$。",
      "由于两组样本都来自正态总体，根据正态样本方差的分布，有\n$$U=\\frac{9S_A^2}{\\sigma_A^2}\\sim\\chi^2(9),\\qquad V=\\frac{9S_B^2}{\\sigma_B^2}\\sim\\chi^2(9).$$",
      "两组样本相互独立，因此分别由两组样本计算的 $U,V$ 也相互独立。按照 $F$ 分布的定义，将两个卡方变量分别除以自己的自由度，再取比值，得到\n$$\\frac{\\frac{U}{9}}{\\frac{V}{9}}\\sim F(9,9).$$",
      "将 $U,V$ 的表达式代入，约去各自的自由度，再把总体方差比单独写出，得到\n$$\\begin{aligned}\n\\frac{\\frac{U}{9}}{\\frac{V}{9}}\n&=\\frac{\\frac{S_A^2}{\\sigma_A^2}}{\\frac{S_B^2}{\\sigma_B^2}}\\\\\n&=\\frac{S_A^2}{S_B^2}\\times\\frac{\\sigma_B^2}{\\sigma_A^2}\\\\\n&=\\frac{\\frac{S_A^2}{S_B^2}}{\\rho}.\n\\end{aligned}$$",
      "记样本方差比的观测值为 $R$。按照 A 组在分子、B 组在分母的顺序代入题给数据，得到\n$$R=\\frac{s_A^2}{s_B^2}=\\frac{0.5419}{0.6065}=\\frac{5419}{6065}\\approx0.893487.$$",
      "双侧置信水平为 $95\\%$，左右两侧尾概率各为 $0.025$。由于 $F_a$ 表示右尾概率为 $a$ 的分位点，左端临界值的下标为 $0.975$，所以用于确定区间的不等式为\n$$F_{0.975}(9,9)<\\frac{R}{\\rho}<F_{0.025}(9,9).$$",
      "总体方差比 $\\rho>0$，将不等式各部分同乘 $\\rho$，得到\n$$\\rho F_{0.975}(9,9)<R<\\rho F_{0.025}(9,9).$$",
      "右边的不等式给出 $\\rho>\\frac{R}{F_{0.025}(9,9)}$，左边的不等式给出 $\\rho<\\frac{R}{F_{0.975}(9,9)}$。将两个界限合在一起，得到置信区间\n$$\\left(\\frac{R}{F_{0.025}(9,9)},\\,\\frac{R}{F_{0.975}(9,9)}\\right).$$",
      "若一个变量服从 $F(9,9)$，其倒数交换分子和分母的自由度后仍服从 $F(9,9)$。因此两端临界值互为倒数，查表并计算得\n$$F_{0.025}(9,9)\\approx4.02599,\\qquad F_{0.975}(9,9)=\\frac{1}{4.02599}\\approx0.248386.$$",
      "将样本方差比和临界值代入区间公式。上端点除以一个数的倒数，等于乘以这个数，因此\n$$\\begin{aligned}\nL&\\approx\\frac{0.893487}{4.02599}\\approx0.22193,\\\\\nU&\\approx0.893487\\times4.02599\\approx3.59717.\n\\end{aligned}$$",
      "保留三位小数，$\\frac{\\sigma_A^2}{\\sigma_B^2}$ 的 $95\\%$ 置信区间约为 $(0.222,3.597)$。区间包含 $1$，说明两总体方差相等的可能仍未被排除。",
      "若按教材附表取 $F_{0.025}(9,9)=4.03$，则下端约为 $\\frac{0.893487}{4.03}\\approx0.222$，上端约为 $0.893487\\times4.03\\approx3.601$，得到书后所列的 $(0.222,3.601)$。"
    ],
    "answer": "约为 $(0.222,3.597)$。按表中 $F_{0.025}$ 取 4.03 时约为 $(0.222,3.601)$。",
    "check": "书后第 419 页列 $(0.222,3.601)$，上端差异来自临界值保留位数。区间覆盖 1。"
  },
  {
    "n": 24,
    "title": "百件检查中的次品率",
    "page": 179,
    "refs": [
      "7.6",
      "7.4"
    ],
    "tags": [
      "比例置信区间",
      "伯努利分布"
    ],
    "question": "抽检某批货物中的 100 件，有 16 件为次品。按伯努利抽样给出总体次品率的 95% 置信区间。",
    "idea": "把“次品”记为 1。教材在标准误差中保留未知的 $p$，再解二次不等式。",
    "law": "独立同分布且样本量足够大时，用 $|\\hat p-p|\\le z\\sqrt{\\frac{p(1-p)}{n}}$ 构造近似区间，$z$ 为正态上 $0.025$ 分位点。",
    "steps": [
      "记总体次品率为 $p$。令第 $i$ 件货物为次品时 $X_i=1$，为合格品时 $X_i=0$。按伯努利抽样假设，各个 $X_i$ 相互独立，且 $P(X_i=1)=p$。",
      "每件货物的次品指示变量满足 $E(X_i)=p$ 和 $\\operatorname{Var}(X_i)=p(1-p)$。样本次品率是这些变量的平均值，其观测值为\n$$\\hat p=\\frac{\\sum_{i=1}^{100}X_i}{100}=\\frac{16}{100}=0.16.$$",
      "由于各次抽检相互独立，样本次品率的期望为 $p$，方差为\n$$\\operatorname{Var}(\\hat p)=\\frac{1}{n^2}\\sum_{i=1}^n\\operatorname{Var}(X_i)=\\frac{np(1-p)}{n^2}=\\frac{p(1-p)}{n}.$$",
      "样本量较大时，由中心极限定理，标准化后的样本次品率近似服从标准正态分布。对 $0<p<1$，有\n$$\\frac{\\hat p-p}{\\sqrt{\\frac{p(1-p)}{n}}}\\approx N(0,1).$$",
      "双侧 $95\\%$ 置信区间的两侧尾概率各为 $0.025$，取 $z=z_{0.025}\\approx1.96$。将标准化变量限制在 $-z$ 与 $z$ 之间，并乘以正的标准误差，得到\n$$|\\hat p-p|\\le z\\sqrt{\\frac{p(1-p)}{n}}.$$",
      "教材在根号内保留未知的 $p$，因此需要解关于 $p$ 的不等式。两边均非负，可以同时平方，再同乘正数 $n$，得到\n$$(\\hat p-p)^2\\le\\frac{z^2p(1-p)}{n},$$\n$$n(\\hat p-p)^2\\le z^2p(1-p).$$",
      "将左边的完全平方和右边的乘积分别展开，得到\n$$n\\hat p^2-2n\\hat p\\,p+np^2\\le z^2p-z^2p^2.$$",
      "将右边的两项移到左边，按 $p$ 的次数合并同类项。二次项系数为 $n+z^2$，一次项系数为 $-(2n\\hat p+z^2)$，因此\n$$(n+z^2)p^2-(2n\\hat p+z^2)p+n\\hat p^2\\le0.$$",
      "二次项系数 $n+z^2>0$，对应抛物线开口向上，所以满足不等式的 $p$ 位于两个实根之间。应用一元二次方程求根公式，两个根为\n$$p_{1,2}=\\frac{2n\\hat p+z^2\\pm\\sqrt{(2n\\hat p+z^2)^2-4(n+z^2)n\\hat p^2}}{2(n+z^2)}.$$",
      "先展开根号内的判别式，消去相同的 $4n^2\\hat p^2$ 项，再提取公因子 $4z^2$，得到\n$$\\begin{aligned}\n\\Delta&=4n^2\\hat p^2+4n\\hat p z^2+z^4-4n^2\\hat p^2-4nz^2\\hat p^2\\\\\n&=4nz^2(\\hat p-\\hat p^2)+z^4\\\\\n&=4z^2\\left[n\\hat p(1-\\hat p)+\\frac{z^2}{4}\\right].\n\\end{aligned}$$",
      "因为 $z>0$，所以 $\\sqrt{4z^2}=2z$。将判别式的平方根代入求根公式，分子和分母同时约去 $2$，得到\n$$p_{1,2}=\\frac{n\\hat p+\\frac{z^2}{2}\\pm z\\sqrt{n\\hat p(1-\\hat p)+\\frac{z^2}{4}}}{n+z^2}.$$",
      "把两个根写成 $c-h$ 和 $c+h$，其中 $c$ 是两根的中点。代入 $n=100,\\hat p=0.16,z=1.96$，先算出 $z^2=3.8416$，于是\n$$c=\\frac{100\\times0.16+\\frac{3.8416}{2}}{100+3.8416}=\\frac{16+1.9208}{103.8416}=\\frac{17.9208}{103.8416}\\approx0.17258.$$",
      "再计算区间半宽 $h$。根号内第一项为 $100\\times0.16\\times0.84=13.44$，第二项为 $\\frac{3.8416}{4}=0.9604$，所以\n$$\\begin{aligned}\nh&=\\frac{1.96\\sqrt{13.44+0.9604}}{103.8416}\\\\\n&=\\frac{1.96\\sqrt{14.4004}}{103.8416}\\\\\n&\\approx\\frac{1.96\\times3.79479}{103.8416}\\approx0.07163.\n\\end{aligned}$$",
      "从中点分别减去和加上半宽，得到下端点约为 $0.17258-0.07163=0.10095$，上端点约为 $0.17258+0.07163=0.24421$。两个端点均在 $0$ 与 $1$ 之间，符合次品率的取值范围。",
      "因此总体次品率的近似 $95\\%$ 置信区间为 $(0.101,0.244)$，即约为 $10.1\\%$ 至 $24.4\\%$。区间中心约为 $0.17258$，比样本次品率 $0.16$ 略向 $0.5$ 靠近。"
    ],
    "answer": "约为 $(0.101,0.244)$，即次品率约在 10.1% 至 24.4% 之间。",
    "check": "与书后第 419 页一致。该近似区间的中心会从样本比例略向 0.5 移动。"
  },
  {
    "n": 25,
    "title": "三种单侧置信限",
    "page": 179,
    "refs": [
      "7.7",
      "7.5"
    ],
    "tags": [
      "单侧置信上限",
      "单侧置信下限"
    ],
    "question": "以下各问的置信水平都为 95%。（1）第 16 题清漆正态样本为 6.0、5.7、5.8、6.5、7.0、6.3、5.6、6.1、5.0 小时。在 $\\sigma=0.6$ 和 $\\sigma$ 未知时分别求均值上限。（2）第 21 题两独立等方差正态样本 A 为 0.143、0.142、0.143、0.137，B 为 0.140、0.142、0.136、0.138、0.140 欧姆，求 $\\mu_A-\\mu_B$ 的下限。（3）第 23 题两独立正态样本各有 10 个观测，$s_A^2=0.5419,s_B^2=0.6065$，求 $\\frac{\\sigma_A^2}{\\sigma_B^2}$ 的上限。",
    "idea": "把 5% 全部放在一侧。均值上限加误差，下限减误差。方差比上限要除以偏小的临界值。",
    "law": "以 $q_a$ 表示上分位点。正态均值或均值差用估计值加减 $q_{0.05}$ 倍标准误差。方差比上限为 $\\frac{\\frac{s_A^2}{s_B^2}}{F_{0.95}(n_A-1,n_B-1)}$。",
    "steps": [
      "本题各问均求单侧 $95\\%$ 置信限，因此将 $\\alpha=1-0.95=0.05$ 全部放在一侧。对称的正态分布和 $t$ 分布使用上 $0.05$ 分位点，求上限时加上误差，求下限时减去误差。",
      "（1）九次清漆干燥时间的总和为 $54$ 小时，样本容量为 $n=9$，所以样本均值为\n$$\\bar x=\\frac{6.0+5.7+5.8+6.5+7.0+6.3+5.6+6.1+5.0}{9}=\\frac{54}{9}=6.$$",
      "将九个观测值逐个减去样本均值 $6$，得到离差 $0,-0.3,-0.2,0.5,1.0,0.3,-0.4,0.1,-1.0$。分别平方后相加，得到\n$$Q=0+0.09+0.04+0.25+1+0.09+0.16+0.01+1=2.64.$$",
      "样本方差以 $n-1=8$ 为分母，因此样本方差和样本标准差分别为\n$$s^2=\\frac{Q}{n-1}=\\frac{2.64}{8}=0.33,\\qquad s=\\sqrt{0.33}\\approx0.57446.$$",
      "先考虑 $\\sigma=0.6$ 已知的情形。样本均值服从正态分布，其标准误差为 $\\frac{0.6}{\\sqrt9}=\\frac{0.6}{3}=0.2$，所以\n$$Z=\\frac{\\bar X-\\mu}{0.2}\\sim N(0,1).$$",
      "要求 $\\mu$ 的上限，应选取概率为 $0.95$ 的事件 $Z\\ge-z_{0.05}$。将标准化表达式代入并移项，得到\n$$\\frac{\\bar X-\\mu}{0.2}\\ge-z_{0.05}\\quad\\Longrightarrow\\quad\\bar X-\\mu\\ge-0.2z_{0.05}\\quad\\Longrightarrow\\quad\\mu\\le\\bar X+0.2z_{0.05}.$$",
      "查标准正态分布表得 $z_{0.05}\\approx1.64485$，代入样本均值和标准误差，得到总体标准差已知时的均值上限\n$$U=6+1.64485\\times\\frac{0.6}{3}=6+0.32897=6.32897\\approx6.329\\text{ 小时}.$$",
      "再考虑 $\\sigma$ 未知的情形。用样本标准差 $S$ 代替 $\\sigma$，由于总体服从正态分布，标准化统计量服从自由度为 $9-1=8$ 的 $t$ 分布，即\n$$T=\\frac{\\bar X-\\mu}{\\frac{S}{3}}\\sim t(8).$$",
      "利用 $t$ 分布的对称性，事件 $T\\ge-t_{0.05}(8)$ 的概率为 $0.95$。两边乘以正数 $\\frac{S}{3}$，再移项得到\n$$\\bar X-\\mu\\ge-\\frac{t_{0.05}(8)S}{3}\\quad\\Longrightarrow\\quad\\mu\\le\\bar X+\\frac{t_{0.05}(8)S}{3}.$$",
      "查表得 $t_{0.05}(8)\\approx1.85955$，样本均值的估计标准误差为 $\\frac{\\sqrt{0.33}}{3}\\approx0.19149$。代入上限公式，得到\n$$U=6+1.85955\\times\\frac{\\sqrt{0.33}}{3}\\approx6+1.85955\\times0.19149\\approx6.356\\text{ 小时}.$$",
      "（2）先计算两批导线的样本均值。A 批四个电阻之和为 $0.565$，B 批五个电阻之和为 $0.696$，所以\n$$\\bar x_A=\\frac{0.565}{4}=0.14125,\\qquad\\bar x_B=\\frac{0.696}{5}=0.13920.$$",
      "按 A 批减 B 批的顺序计算均值差，得到 $\\bar x_A-\\bar x_B=0.14125-0.13920=0.00205$。接下来需要用两组样本共同估计未知的总体方差。",
      "A 批的四个离差以 $10^{-3}$ 欧姆为单位依次为 $1.75,0.75,1.75,-4.25$，因此离差平方和为\n$$Q_A=(2\\times1.75^2+0.75^2+4.25^2)\\times10^{-6}=24.75\\times10^{-6}.$$",
      "B 批的五个离差以 $10^{-3}$ 欧姆为单位依次为 $0.8,2.8,-3.2,-1.2,0.8$，因此离差平方和为\n$$Q_B=(2\\times0.8^2+2.8^2+3.2^2+1.2^2)\\times10^{-6}=20.80\\times10^{-6}.$$",
      "两总体方差相等，合并自由度为 $\\nu=(4-1)+(5-1)=7$。将两组离差平方和相加并除以 $7$，得到\n$$s_w^2=\\frac{(24.75+20.80)\\times10^{-6}}{7}=\\frac{45.55\\times10^{-6}}{7}\\approx6.50714\\times10^{-6}.$$",
      "两组样本相互独立，所以均值差的方差等于两个样本均值的方差之和。用合并方差估计共同总体方差，得到标准误差\n$$s_w\\sqrt{\\frac{1}{4}+\\frac{1}{5}}=\\sqrt{6.50714\\times10^{-6}\\times\\frac{9}{20}}\\approx0.0017112.$$",
      "在独立、正态、等方差的条件下，均值差经合并标准差标准化后服从 $t(7)$。为求总体均值差的下限，取概率为 $0.95$ 的事件\n$$\\frac{(\\bar X_A-\\bar X_B)-(\\mu_A-\\mu_B)}{S_w\\sqrt{\\frac{1}{4}+\\frac{1}{5}}}\\le t_{0.05}(7).$$",
      "将不等式两边乘以正的标准误差，再把总体均值差移到右边、临界值项移到左边，得到\n$$\\mu_A-\\mu_B\\ge\\bar X_A-\\bar X_B-t_{0.05}(7)S_w\\sqrt{\\frac{1}{4}+\\frac{1}{5}}.$$",
      "查表得 $t_{0.05}(7)\\approx1.89458$。将均值差和标准误差的观测值代入，得到单侧 $95\\%$ 置信下限\n$$L\\approx0.00205-1.89458\\times0.0017112\\approx0.00205-0.003242=-0.001192\\approx-0.0012\\text{ 欧姆}.$$",
      "（3）记总体方差比为 $\\rho=\\frac{\\sigma_A^2}{\\sigma_B^2}$。两组样本各有 $10$ 个观测，样本方差对应的自由度均为 $9$，样本方差比的观测值为\n$$R=\\frac{0.5419}{0.6065}=\\frac{5419}{6065}\\approx0.893487.$$",
      "由于两组正态样本相互独立，$\\frac{9S_A^2}{\\sigma_A^2}$ 与 $\\frac{9S_B^2}{\\sigma_B^2}$ 是独立的卡方变量。各除以自由度 $9$ 后取比值，得到\n$$F=\\frac{\\frac{S_A^2}{\\sigma_A^2}}{\\frac{S_B^2}{\\sigma_B^2}}=\\frac{\\frac{S_A^2}{S_B^2}}{\\rho}\\sim F(9,9).$$",
      "为了给 $\\rho$ 确定上限，需要给含有 $\\rho$ 的比值确定下界。由于上分位点 $F_{0.95}(9,9)$ 右侧的概率为 $0.95$，应当选取事件\n$$\\frac{\\frac{S_A^2}{S_B^2}}{\\rho}\\ge F_{0.95}(9,9).$$",
      "将不等式两边乘以正数 $\\rho$，再除以正的临界值 $F_{0.95}(9,9)$，得到\n$$\\frac{S_A^2}{S_B^2}\\ge\\rho F_{0.95}(9,9)\\quad\\Longrightarrow\\quad\\rho\\le\\frac{\\frac{S_A^2}{S_B^2}}{F_{0.95}(9,9)}.$$",
      "两个自由度相同，利用 $F$ 分布的倒数关系，得到 $F_{0.95}(9,9)=\\frac{1}{F_{0.05}(9,9)}\\approx0.314575$。代入样本方差比，得到所求上限\n$$U=\\frac{\\frac{0.5419}{0.6065}}{0.314575}\\approx\\frac{0.893487}{0.314575}\\approx2.8403\\approx2.84.$$",
      "每个子问只在一侧留出 $0.05$ 的尾概率，具体方向取决于所求的是上限还是下限，以及枢轴量随待估参数如何变化。双侧 $90\\%$ 等尾区间的每侧尾概率也是 $\\frac{1-0.90}{2}=0.05$，因此相应方向的区间端点与这里的单侧 $95\\%$ 置信限相同。"
    ],
    "answer": "（1）已知和未知时上限分别为 $6.329,6.356$ 小时。（2）下限约 $-0.0012$ 欧姆。（3）上限约 $2.84$。",
    "check": "与书后第 419 页一致。单侧 95% 置信限和同方向的双侧 90% 等尾区间端点使用相同分位点。"
  },
  {
    "n": 26,
    "title": "轮胎的平均耐用里程",
    "page": 179,
    "refs": [
      "7.7",
      "7.5"
    ],
    "tags": [
      "单侧置信下限",
      "t分布"
    ],
    "question": "随机测试 16 只轮胎直至磨坏，里程（千米）依次为 41250、40187、43175、41010、39265、41872、42654、41287、38970、40200、42550、41095、40680、43500、39775、40400。假设为均值和方差未知的正态样本，求平均里程 $\\mu$ 的 95% 单侧置信下限。",
    "idea": "要给平均里程保留一个下界，用样本均值减去单侧误差。",
    "law": "正态样本的 $\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}$ 服从 $t(n-1)$。取其上 $0.05$ 分位点，得下限 $L=\\bar x-\\frac{t_{0.05}(n-1)s}{\\sqrt n}$。",
    "steps": [
      "记轮胎磨坏前的行驶里程为 $X$。总体服从正态分布，均值 $\\mu$ 和方差 $\\sigma^2$ 都未知，样本容量为 $n=16$，因此用样本标准差 $S$ 构造统计量\n$$T=\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt{16}}}\\sim t(15).$$",
      "求单侧 $95\\%$ 置信下限时，只需在 $t$ 分布右侧留出 $0.05$ 的概率。由上分位点的定义，有\n$$P\\left\\{\\frac{\\bar X-\\mu}{\\frac{S}{4}}\\le t_{0.05}(15)\\right\\}=0.95.$$",
      "将不等式两边乘以正数 $\\frac{S}{4}$，得到 $\\bar X-\\mu\\le\\frac{t_{0.05}(15)S}{4}$。将 $\\mu$ 移到右边，再将误差项移到左边，得到\n$$\\mu\\ge\\bar X-\\frac{t_{0.05}(15)S}{4}.$$",
      "为方便计算较大数值的均值和离差平方和，先从每个里程中减去 $41000$，记 $d_i=x_i-41000$。前八个观测值对应的差值依次为\n$$250,\\ -813,\\ 2175,\\ 10,\\ -1735,\\ 872,\\ 1654,\\ 287.$$",
      "后八个观测值也分别减去 $41000$，得到\n$$-2030,\\ -800,\\ 1550,\\ 95,\\ -320,\\ 2500,\\ -1225,\\ -600.$$",
      "将十六个差值按原顺序每四个分成一组求和，再将四个小计相加，得到\n$$\\begin{aligned}\n\\sum_{i=1}^{16}d_i\n&=(250-813+2175+10)\\\\\n&\\quad+(-1735+872+1654+287)\\\\\n&\\quad+(-2030-800+1550+95)\\\\\n&\\quad+(-320+2500-1225-600)\\\\\n&=1622+1078-1185+355=1870.\n\\end{aligned}$$",
      "每个原始观测值都等于 $41000+d_i$，所以原样本均值等于 $41000$ 加上这些差值的平均数，即\n$$\\bar x=41000+\\frac{\\sum_{i=1}^{16}d_i}{16}=41000+\\frac{1870}{16}=41000+116.875=41116.875.$$",
      "接下来计算差值的平方和。先对前八个差值逐个平方，仍按每四个一组相加，得到\n$$250^2+(-813)^2+2175^2+10^2=62500+660969+4730625+100=5454194,$$\n$$(-1735)^2+872^2+1654^2+287^2=3010225+760384+2735716+82369=6588694.$$",
      "对后八个差值采用同样的计算方法，得到另外两组平方和\n$$(-2030)^2+(-800)^2+1550^2+95^2=4120900+640000+2402500+9025=7172425,$$\n$$(-320)^2+2500^2+(-1225)^2+(-600)^2=102400+6250000+1500625+360000=8213025.$$",
      "将四组平方和相加，得到所有观测值相对于 $41000$ 的差值平方和\n$$\\sum_{i=1}^{16}d_i^2=5454194+6588694+7172425+8213025=27428338.$$",
      "所有观测值同时减去 $41000$ 不改变它们相对于样本均值的离差，因为 $x_i-\\bar x=(41000+d_i)-(41000+\\bar d)=d_i-\\bar d$。因此可以直接用差值计算离差平方和。",
      "展开平方，并利用 $\\sum_{i=1}^{16}d_i=16\\bar d$，将离差平方和写成已经算出的两个和式\n$$\\begin{aligned}\nQ&=\\sum_{i=1}^{16}(d_i-\\bar d)^2\\\\\n&=\\sum_{i=1}^{16}d_i^2-2\\bar d\\sum_{i=1}^{16}d_i+16\\bar d^2\\\\\n&=\\sum_{i=1}^{16}d_i^2-16\\bar d^2\\\\\n&=\\sum_{i=1}^{16}d_i^2-\\frac{(\\sum_{i=1}^{16}d_i)^2}{16}.\n\\end{aligned}$$",
      "代入差值之和 $1870$ 与差值平方和 $27428338$，先计算均值修正项，再做减法，得到\n$$\\begin{aligned}\nQ&=27428338-\\frac{1870^2}{16}\\\\\n&=27428338-\\frac{3496900}{16}\\\\\n&=27428338-218556.25\\\\\n&=27209781.75.\n\\end{aligned}$$",
      "由于总体均值未知，计算样本方差时用 $n-1=15$ 作分母。先求样本方差，再开平方求样本标准差，得到\n$$s^2=\\frac{27209781.75}{15}=1813985.45,$$\n$$s=\\sqrt{1813985.45}\\approx1346.843\\text{ 千米}.$$",
      "样本均值的估计标准误差等于样本标准差除以样本容量的平方根。因为 $\\sqrt{16}=4$，所以\n$$\\frac{s}{\\sqrt n}=\\frac{1346.843}{4}\\approx336.711\\text{ 千米}.$$",
      "查自由度为 $15$ 的 $t$ 分布表，得到上 $0.05$ 分位点 $t_{0.05}(15)\\approx1.75305$。将它乘以标准误差，得到单侧误差\n$$1.75305\\times336.711\\approx590.27\\text{ 千米}.$$",
      "将样本均值减去单侧误差，得到总体平均里程的 $95\\%$ 单侧置信下限\n$$L=41116.875-1.75305\\times336.711\\approx40526.60\\text{ 千米}.$$",
      "将下限取到整千米，得到约 $40527$ 千米。这个下限针对总体平均行驶里程 $\\mu$，单只轮胎的实际行驶里程仍可能低于这个数值。"
    ],
    "answer": "约 $40527$ 千米。",
    "check": "与书后第 420 页一致。这是对总体平均里程的下限，单只轮胎仍可能更早磨坏。"
  },
  {
    "n": 27,
    "title": "发现者平均年龄的上限",
    "page": 179,
    "refs": [
      "7.7",
      "7.5"
    ],
    "tags": [
      "单侧置信上限",
      "t分布"
    ],
    "question": "题表列出 16 世纪初至 20 世纪早期的 12 项科学发现。按年份顺序，发现者当时的年龄为 40、36、22、40、31、33、49、33、31、43、26、39 岁。按正态总体的样本计算，求平均年龄 $\\mu$ 的 95% 单侧置信上限。",
    "idea": "均值未知且没有给出总体标准差，选用单侧 $t$ 上限。",
    "law": "按独立正态样本模型，$U=\\bar x+\\frac{t_{0.05}(n-1)s}{\\sqrt n}$，其中 $t_{0.05}$ 取右尾面积 0.05 的分位点。",
    "steps": [
      "把这 $12$ 个年龄看作来自正态总体 $N(\\mu,\\sigma^2)$ 的独立样本。由于总体标准差 $\\sigma$ 未知，用样本标准差 $S$ 代替它，构造统计量\n$$T=\\frac{\\bar X-\\mu}{\\frac{S}{\\sqrt n}}\\sim t(n-1).$$",
      "所求的是 $95\\%$ 单侧置信上限，故 $\\alpha=1-0.95=0.05$。记 $t_{0.05}(n-1)$ 为右尾面积等于 $0.05$ 的分位点，利用 $t$ 分布的对称性，有\n$$P\\left\\{T\\ge -t_{0.05}(n-1)\\right\\}=0.95.$$",
      "将 $T$ 的表达式代入不等式，两边同乘正数 $\\frac{S}{\\sqrt n}$，再把 $\\mu$ 移到右边，得到\n$$\\bar X-\\mu\\ge -t_{0.05}(n-1)\\frac{S}{\\sqrt n},$$\n$$\\mu\\le \\bar X+t_{0.05}(n-1)\\frac{S}{\\sqrt n}.$$",
      "上式右端以 $0.95$ 的概率不小于 $\\mu$，所以代入样本观测值后，所求置信上限为\n$$U=\\bar x+\\frac{t_{0.05}(n-1)s}{\\sqrt n}.$$",
      "先将 $12$ 个年龄相加，再除以样本容量 $n=12$，求出样本均值\n$$\\sum_{i=1}^{12}x_i=40+36+22+40+31+33+49+33+31+43+26+39=423,$$\n$$\\bar x=\\frac{423}{12}=35.25.$$",
      "为计算离差平方和，先把各年龄分别平方后相加。其中 $40$、$31$、$33$ 各出现两次，合并相同的项，得\n$$\\begin{aligned}\n\\sum_{i=1}^{12}x_i^2\n&=2(40^2+31^2+33^2)+36^2+22^2+49^2+43^2+26^2+39^2\\\\\n&=2(1600+961+1089)+1296+484+2401+1849+676+1521\\\\\n&=7300+8227=15527.\n\\end{aligned}$$",
      "展开离差的平方，利用 $\\sum_{i=1}^{12}x_i=12\\bar x$ 合并后两项，再代入样本均值，得到\n$$\\begin{aligned}\n\\sum_{i=1}^{12}(x_i-\\bar x)^2\n&=\\sum_{i=1}^{12}x_i^2-2\\bar x\\sum_{i=1}^{12}x_i+12\\bar x^2\\\\\n&=15527-24\\bar x^2+12\\bar x^2\\\\\n&=15527-12\\times35.25^2\\\\\n&=15527-14910.75=616.25.\n\\end{aligned}$$",
      "用样本均值估计总体均值后，$12$ 个离差之和为零，只有 $11$ 个离差可以自由取值。因此用离差平方和除以 $11$，再开平方，求得样本标准差\n$$s=\\sqrt{\\frac{616.25}{12-1}}=\\sqrt{\\frac{616.25}{11}}\\approx7.48483.$$",
      "样本均值的标准误差估计值为\n$$\\frac{s}{\\sqrt n}=\\sqrt{\\frac{616.25}{11\\times12}}=\\sqrt{\\frac{616.25}{132}}\\approx2.16069.$$",
      "按自由度 $12-1=11$ 和右尾面积 $0.05$ 查 $t$ 分布表，取 $t_{0.05}(11)\\approx1.79588$。代入单侧置信上限公式，得\n$$\\begin{aligned}\nU&\\approx35.25+1.79588\\times2.16069\\\\\n&\\approx35.25+3.88034=39.13034\\text{（岁）}.\n\\end{aligned}$$",
      "因此，平均年龄 $\\mu$ 的 $95\\%$ 单侧置信上限约为 $39.13$ 岁。将不足一年的部分换算成月数，得\n$$(39.13034-39)\\times12=0.13034\\times12=1.56408\\text{（个月）}.$$",
      "上限约为 $39$ 岁零 $1.56$ 个月。若只计已满的月份，则为 $39$ 岁零 $1$ 个月，与书后第 $420$ 页的答案相符；若按最近的整数月四舍五入，则为 $39$ 岁零 $2$ 个月。",
      "上述置信水平以独立正态抽样为前提。题表列出的代表性科学发现未必是随机抽取的，因此将这一上限用于推断更广泛的科学发现者群体时，需注意抽样方式的限制。"
    ],
    "answer": "上限约 $39.13$ 岁，即 39 岁零约 1.56 个月。",
    "check": "书后第 420 页写作 39 岁零 1 个月，若只计已满月份则相符，按最近整数月舍入为 39 岁零 2 个月。这里沿用题设抽样模型，所列代表性发现未必是随机样本。"
  }
];
