HW[15]=[
  {
    "n": 1,
    "title": "把滞后写成多项式",
    "refs": [
      "15.2"
    ],
    "page": 374,
    "tags": [
      "延迟算子",
      "ARMA"
    ],
    "question": "用延迟算子表示下列五个方程，白噪声记为 $\\varepsilon_t$。\n\n1. $X_t-0.5X_{t-1}=\\varepsilon_t$\n2. $X_t=\\varepsilon_t-0.7\\varepsilon_{t-1}-0.24\\varepsilon_{t-2}$\n3. 左边同第 1 式，右边同第 2 式。\n4. $X_t-1.5X_{t-1}+0.5X_{t-2}=\\varepsilon_t$\n5. $X_t-X_{t-1}=\\varepsilon_t-0.5\\varepsilon_{t-1}$",
    "idea": "把时间下标的移动翻译成 B 的幂。",
    "law": "$B^kZ_t=Z_{t-k}$，对观测和噪声都适用。",
    "steps": [
      "延迟算子 $B$ 的作用是把时间下标向前移一期，即 $BZ_t=Z_{t-1}$。连续作用两次就有 $B^2Z_t=BZ_{t-1}=Z_{t-2}$。一般地，$B^kZ_t=Z_{t-k}$，其中 $B^0=1$ 表示保持当前项不变。",
      "（1）把 $X_{t-1}$ 写成 $BX_t$，再提取共同作用的对象 $X_t$，得到\n$$X_t-0.5BX_t=(1-0.5B)X_t=\\varepsilon_t.$$\n记 $A=1-0.5B$，第一式便写成 $AX_t=\\varepsilon_t$。",
      "（2）延迟算子对白噪声同样适用。分别用 $B\\varepsilon_t$ 和 $B^2\\varepsilon_t$ 替换落后一期和两期的噪声，得到\n$$X_t=(1-0.7B-0.24B^2)\\varepsilon_t.$$\n记 $C=1-0.7B-0.24B^2$，第二式便写成 $X_t=C\\varepsilon_t$。",
      "（3）左边沿用第（1）问的算子 $A$，右边沿用第（2）问的算子 $C$。把两边合在同一个方程中，得到\n$$(1-0.5B)X_t=(1-0.7B-0.24B^2)\\varepsilon_t,$$\n即 $AX_t=C\\varepsilon_t$。",
      "（4）将 $X_{t-1}$ 和 $X_{t-2}$ 分别写成 $BX_t$ 和 $B^2X_t$，原方程变为\n$$(1-1.5B+0.5B^2)X_t=\\varepsilon_t.$$\n为复用前面的 $A$，把一次项拆成 $-B-0.5B$。",
      "（4）将拆开后的四项分组，提取共同因式：\n$$\\begin{aligned}\n1-1.5B+0.5B^2\n&=1-0.5B-B+0.5B^2\\\\\n&=(1-0.5B)-B(1-0.5B)\\\\\n&=(1-B)A.\n\\end{aligned}$$\n所以第四式为 $(1-B)AX_t=\\varepsilon_t$。",
      "（5）左边的一阶差分为 $X_t-BX_t=(1-B)X_t$，右边为 $\\varepsilon_t-0.5B\\varepsilon_t=(1-0.5B)\\varepsilon_t$。代入 $A$ 的定义，得到 $(1-B)X_t=A\\varepsilon_t$。"
    ],
    "answer": "依次为 $AX_t=\\varepsilon_t$、$X_t=C\\varepsilon_t$、$AX_t=C\\varepsilon_t$、$(1-B)AX_t=\\varepsilon_t$、$(1-B)X_t=A\\varepsilon_t$。",
    "check": "将每个 B 展开，逐项检查下标和正负号。书后前四式见第 422 页，末式见第 423 页。"
  },
  {
    "n": 2,
    "title": "识别五个模型的阶数",
    "refs": [
      "15.2"
    ],
    "page": 374,
    "tags": [
      "ARMA",
      "单位根"
    ],
    "question": "按上题顺序，五组 AR 与 MA 多项式为 $(A,1),(1,C),(A,C),((1-B)A,1),(1-B,A)$，其中 $A=1-0.5B,C=1-0.7B-0.24B^2$。分别给出 ARMA 阶数。",
    "idea": "先看两边最高幂，再检查平稳性。",
    "law": "$\\Phi(B)X_t=\\Theta(B)\\varepsilon_t$，左右次数为 $p,q$。",
    "steps": [
      "将方程写成 $\\Phi(B)X_t=\\Theta(B)\\varepsilon_t$。先检查两边有没有可以约去的公共因式，再把左边多项式的次数记为 $p$，右边多项式的次数记为 $q$。非零常数多项式的次数为 $0$。",
      "（1）左边 $A=1-0.5B$ 的最高次项是 $-0.5B$，所以 $p=1$。右边只有常数 $1$，所以 $q=0$。第一组的阶数为 $\\operatorname{ARMA}(1,0)$，也就是 $\\operatorname{AR}(1)$。",
      "（2）左边是常数 $1$，所以 $p=0$。右边 $C=1-0.7B-0.24B^2$ 的二次项系数 $-0.24\\ne0$，所以 $q=2$。第二组为 $\\operatorname{ARMA}(0,2)$，也就是 $\\operatorname{MA}(2)$。",
      "（3）左边 $A$ 的次数为 $1$，右边 $C$ 的次数为 $2$。要判断能否约去公共因式，先解 $A=0$，即 $1-0.5B=0$，得到 $B=\\frac{1}{0.5}=2$。",
      "（3）把 $A$ 的唯一根代入 $C$，逐项计算：\n$$C(2)=1-0.7\\times2-0.24\\times2^2\n=1-1.4-0.96=-1.36\\ne0.$$\n因此两边没有公共根，次数保持不变，第三组为 $\\operatorname{ARMA}(1,2)$。",
      "检查前三组的平稳性。第一、三组的自回归多项式 $A$ 只有根 $2$，其绝对值大于 $1$。第二组没有自回归项，是白噪声的有限线性组合。因此前三组都可以按平稳因果模型处理。",
      "（4）左边展开为\n$$(1-B)A=(1-B)(1-0.5B)=1-1.5B+0.5B^2.$$\n最高次数为 $2$，右边常数 $1$ 的次数为 $0$，所以第四组形式上为 $\\operatorname{ARMA}(2,0)$。",
      "（4）左边含有因式 $1-B$，令它等于零得到单位根 $B=1$。定义一阶差分 $Y_t=(1-B)X_t=X_t-X_{t-1}$，利用多项式算子乘法可交换，原方程写成\n$$A(1-B)X_t=AY_t=\\varepsilon_t.$$",
      "（4）展开差分后的方程，得到 $Y_t-0.5Y_{t-1}=\\varepsilon_t$，这是平稳的 $\\operatorname{AR}(1)$ 模型。原序列经过一次差分，故 $p=1,d=1,q=0$，对应 $\\operatorname{ARIMA}(1,1,0)$。",
      "（5）左边 $1-B$ 和右边 $A=1-0.5B$ 都是一次多项式。左边的根为 $1$，而 $A(1)=1-0.5=0.5\\ne0$，两边不能约分。因此第五组形式上为 $\\operatorname{ARMA}(1,1)$。",
      "（5）再次令 $Y_t=(1-B)X_t$，原方程变为\n$$Y_t=A\\varepsilon_t=\\varepsilon_t-0.5\\varepsilon_{t-1}.$$\n差分后没有自回归项，只有一阶移动平均项，故原序列对应 $\\operatorname{ARIMA}(0,1,1)$。",
      "按题目要求，五组形式阶数依次为 $(1,0)$、$(0,2)$、$(1,2)$、$(2,0)$、$(1,1)$。后两组的自回归多项式含单位根，不能直接视为平稳因果模型，需区分形式阶数与差分后的模型阶数。"
    ],
    "answer": "按题目要求形式上为 ARMA(1,0)、(0,2)、(1,2)、(2,0)、(1,1)。最后两组按差分建模分别是 ARIMA(1,1,0) 和 ARIMA(0,1,1)。",
    "check": "书后列的是形式阶数。带单位根的后两式不能直接视为平稳因果模型。 书后索引见第 423 页。"
  },
  {
    "n": 3,
    "title": "自相关的镜像与上界",
    "refs": [
      "15.1"
    ],
    "page": 374,
    "tags": [
      "自相关",
      "平稳性"
    ],
    "question": "对实值弱平稳序列，设 $0<\\gamma_0<\\infty$，证明 $\\rho_k=\\rho_{-k}$ 且 $|\\rho_k|\\le1$。",
    "idea": "先证明协方差对称，再消去量纲。",
    "law": "$\\rho_k=\\frac{\\gamma_k}{\\gamma_0}$，Cauchy–Schwarz 不等式。",
    "steps": [
      "设实值弱平稳序列的均值为 $\\mu$。弱平稳性保证均值和方差不随时间变化，两个时点的协方差只取决于时间间隔。因此可以记\n$$\\gamma_k=\\operatorname{Cov}(X_t,X_{t+k}),\\qquad \\gamma_0=D(X_t).$$",
      "先考察负滞后 $-k$。按照定义，$\\gamma_{-k}=\\operatorname{Cov}(X_t,X_{t-k})$。把两个时间下标同时加上 $k$，它们的间隔保持不变，所以\n$$\\gamma_{-k}=\\operatorname{Cov}(X_{t+k},X_t).$$",
      "实值随机变量的协方差具有对称性，因为乘积 $(X_{t+k}-\\mu)(X_t-\\mu)$ 交换两个因子后数值不变。因此\n$$\\operatorname{Cov}(X_{t+k},X_t)\n=\\operatorname{Cov}(X_t,X_{t+k})=\\gamma_k.$$\n这就证明了 $\\gamma_{-k}=\\gamma_k$。",
      "两个时点的方差都等于 $\\gamma_0$，所以相关系数的分母为 $\\sqrt{\\gamma_0\\gamma_0}=\\gamma_0$。由于 $\\gamma_0>0$，可以同除以它，得到\n$$\\rho_{-k}=\\frac{\\gamma_{-k}}{\\gamma_0}\n=\\frac{\\gamma_k}{\\gamma_0}=\\rho_k.$$",
      "再证明绝对值不超过 $1$。令 $U=X_t-\\mu$，$V=X_{t+k}-\\mu$。两者都有有限的二阶矩，对它们使用 Cauchy–Schwarz 不等式：\n$$|E(UV)|\\le\\sqrt{E(U^2)E(V^2)}.$$",
      "左边的 $E(UV)$ 就是 $\\gamma_k$，右边的两个二阶矩分别是 $D(X_t)$ 和 $D(X_{t+k})$。利用方差不随时间变化，得到\n$$|\\gamma_k|\\le\\sqrt{D(X_t)D(X_{t+k})}\n=\\sqrt{\\gamma_0^2}=\\gamma_0.$$",
      "将不等式两边同除以正数 $\\gamma_0$，得到\n$$|\\rho_k|=\\frac{|\\gamma_k|}{\\gamma_0}\\le1.$$\n特别地，$\\rho_0=\\frac{\\gamma_0}{\\gamma_0}=1$。若方差为零，分母也为零，相关系数便没有定义。"
    ],
    "answer": "同除以 $\\gamma_0$，得到 $\\rho_{-k}=\\rho_k$ 和 $|\\rho_k|\\le1$。",
    "check": "零滞后时等于 1。方差为零时相关系数无定义。 书后索引见第 423 页。"
  },
  {
    "n": 4,
    "title": "MA(2) 自相关的两项",
    "refs": [
      "15.2"
    ],
    "page": 374,
    "tags": [
      "自相关",
      "MA"
    ],
    "question": "对白噪声驱动的 $X_t=\\varepsilon_t-0.5\\varepsilon_{t-1}-0.24\\varepsilon_{t-2}$ 求自相关函数。",
    "idea": "把两个时点的噪声下标对齐，只有重合的项贡献协方差。",
    "law": "系数 $c=(1,-0.5,-0.24)$，$\\gamma_k=\\sigma^2\\sum_{j=0}^{2-k}c_jc_{j+k}$（$0\\le k\\le2$）。",
    "steps": [
      "设白噪声满足 $E(\\varepsilon_t)=0$、$D(\\varepsilon_t)=\\sigma^2>0$，不同时点的噪声互不相关。因此\n$$E(\\varepsilon_r\\varepsilon_s)=\n\\begin{cases}\n\\sigma^2,&r=s,\\\\\n0,&r\\ne s.\n\\end{cases}$$\n计算协方差时，只需保留下标相同的噪声乘积。",
      "把模型写成 $X_t=\\sum_{j=0}^2c_j\\varepsilon_{t-j}$，其中 $c_0=1$、$c_1=-0.5$、$c_2=-0.24$。每个噪声项的均值都是零，所以 $E(X_t)=0$，从而 $\\gamma_k=E(X_tX_{t-k})$。",
      "先取 $k\\ge0$。在 $X_{t-k}$ 中，第 $j$ 项的噪声下标是 $t-k-j$。要在 $X_t$ 中找到相同的噪声，就要取第 $j+k$ 项，其系数为 $c_{j+k}$。",
      "两个系数的下标都必须介于 $0$ 和 $2$ 之间，因此 $j\\ge0$ 且 $j+k\\le2$，即 $0\\le j\\le2-k$。当 $0\\le k\\le2$ 时，所有重合项的贡献为\n$$\\gamma_k=\\sigma^2\\sum_{j=0}^{2-k}c_jc_{j+k}.$$",
      "当 $k=0$ 时，三个噪声项分别与自身重合，方差为各项系数平方乘以 $\\sigma^2$ 后相加：\n$$\\begin{aligned}\n\\frac{\\gamma_0}{\\sigma^2}\n&=c_0^2+c_1^2+c_2^2\\\\\n&=1^2+(-0.5)^2+(-0.24)^2\\\\\n&=1+0.25+0.0576=1.3076.\n\\end{aligned}$$",
      "当 $k=1$ 时，写出\n$$X_{t-1}=\\varepsilon_{t-1}-0.5\\varepsilon_{t-2}-0.24\\varepsilon_{t-3}.$$\n它与 $X_t$ 共有 $\\varepsilon_{t-1}$ 和 $\\varepsilon_{t-2}$ 两项，分别对应系数乘积 $1\\times(-0.5)$ 和 $(-0.5)\\times(-0.24)$。",
      "把这两对重合项的贡献相加，得到\n$$\\begin{aligned}\n\\frac{\\gamma_1}{\\sigma^2}\n&=c_0c_1+c_1c_2\\\\\n&=1\\times(-0.5)+(-0.5)\\times(-0.24)\\\\\n&=-0.5+0.12=-0.38.\n\\end{aligned}$$\n因此 $\\gamma_1=-0.38\\sigma^2$。",
      "当 $k=2$ 时，\n$$X_{t-2}=\\varepsilon_{t-2}-0.5\\varepsilon_{t-3}-0.24\\varepsilon_{t-4}.$$\n它与 $X_t$ 只共有 $\\varepsilon_{t-2}$，该项在两个式子中的系数分别为 $1$ 和 $-0.24$，所以 $\\gamma_2=-0.24\\sigma^2$。",
      "当 $k\\ge3$ 时，$X_{t-k}$ 中最新的噪声下标为 $t-k\\le t-3$，而 $X_t$ 中最早的噪声下标为 $t-2$。两个式子中的噪声完全错开，所有乘积的期望均为零，故 $\\gamma_k=0$。",
      "将各阶自协方差除以 $\\gamma_0=1.3076\\sigma^2$，约去共同因子 $\\sigma^2$，得到\n$$\\rho_0=1,\\qquad\n\\rho_1=-\\frac{0.38}{1.3076},\\qquad\n\\rho_2=-\\frac{0.24}{1.3076}.$$",
      "利用弱平稳序列自相关函数的对称性 $\\rho_{-k}=\\rho_k$，把结果扩展到所有整数滞后：\n$$\\rho_k=\n\\begin{cases}\n1,&k=0,\\\\\n-\\frac{0.38}{1.3076},&|k|=1,\\\\\n-\\frac{0.24}{1.3076},&|k|=2,\\\\\n0,&|k|>2.\n\\end{cases}$$\n书后未列出的二阶项来自共同的 $\\varepsilon_{t-2}$，不能漏掉。"
    ],
    "answer": "$\\rho_0=1,\\rho_{\\pm1}=-\\frac{0.38}{1.3076},\\rho_{\\pm2}=-\\frac{0.24}{1.3076}$，其余为 0。",
    "check": "书后仅印出一阶和 $k>2$ 的结果。补出的二阶项来自共同的 $\\varepsilon_{t-2}$。 书后索引见第 423 页。"
  },
  {
    "n": 5,
    "title": "模拟并比较 ACF 与 PACF",
    "refs": [
      "15.2",
      "15.3"
    ],
    "page": 374,
    "tags": [
      "R",
      "自相关",
      "偏自相关"
    ],
    "question": "沿用第 362–363 页的 200 项模拟作图流程。两模型为 $X_t=0.5X_{t-1}+\\varepsilon_t$ 和 $X_t=\\varepsilon_t-0.7\\varepsilon_{t-1}-0.24\\varepsilon_{t-2}$。",
    "idea": "先猜哪一张图会截尾，再看样本是否支持。",
    "law": "R 的 ma 参数按噪声项的实际符号填写。",
    "steps": [
      "（1）先分析第一个模型的理论自相关函数。由于自回归系数满足 $|0.5|<1$，可以采用平稳因果解。此时 $X_{t-k}$ 只含当前时点以前的噪声，所以当 $k\\ge1$ 时，$\\operatorname{Cov}(\\varepsilon_t,X_{t-k})=0$。",
      "（1）对方程 $X_t=0.5X_{t-1}+\\varepsilon_t$ 两边同时与 $X_{t-k}$ 求协方差，利用协方差的线性性质，得到\n$$\\begin{aligned}\n\\gamma_k\n&=0.5\\operatorname{Cov}(X_{t-1},X_{t-k})\n+\\operatorname{Cov}(\\varepsilon_t,X_{t-k})\\\\\n&=0.5\\gamma_{k-1}.\n\\end{aligned}$$",
      "（1）将递推式两边除以 $\\gamma_0$，得到 $\\rho_k=0.5\\rho_{k-1}$。从 $\\rho_0=1$ 开始，依次有 $\\rho_1=0.5$、$\\rho_2=0.25$、$\\rho_3=0.125$。结合对称性，理论 ACF 为 $\\rho_k=0.5^{|k|}$，呈几何衰减。",
      "（1）偏自相关考察控制中间各期后，两个时点还剩多少线性相关。给定 $X_{t-1}$ 后，$X_t$ 的线性预测误差就是 $\\varepsilon_t$，它与更早的观测不相关。因此理论 PACF 的一阶值为 $0.5$，从二阶起均为零。",
      "（2）第二个模型的移动平均系数为 $c_0=1$、$c_1=-0.7$、$c_2=-0.24$。设白噪声方差为 $\\sigma^2$，由于不同时点的噪声互不相关，方差为\n$$\\frac{\\gamma_0}{\\sigma^2}\n=1^2+(-0.7)^2+(-0.24)^2\n=1+0.49+0.0576=1.5476.$$",
      "（2）滞后一期时，两个观测共有 $\\varepsilon_{t-1}$ 和 $\\varepsilon_{t-2}$。将对应系数相乘后相加，得到\n$$\\frac{\\gamma_1}{\\sigma^2}\n=1\\times(-0.7)+(-0.7)\\times(-0.24)\n=-0.7+0.168=-0.532.$$",
      "（2）滞后两期时，只有 $\\varepsilon_{t-2}$ 同时出现，所以 $\\gamma_2=1\\times(-0.24)\\sigma^2=-0.24\\sigma^2$。滞后三期及以上时，两个观测没有共同的噪声项，因此 $\\gamma_k=0$。",
      "（2）各阶自协方差除以 $\\gamma_0$ 后，理论 ACF 为\n$$\\rho_1=-\\frac{0.532}{1.5476},\\qquad\n\\rho_2=-\\frac{0.24}{1.5476},\\qquad\n\\rho_k=0\\quad(k>2).$$\n因此预计样本 ACF 的前两阶为负，从第三阶起主要在零附近波动。",
      "（2）为说明 PACF 的拖尾性质，考察移动平均多项式 $C(B)=1-0.7B-0.24B^2$。令它等于零，按一元二次方程求根：\n$$B=\\frac{-0.7\\pm\\sqrt{0.7^2+4\\times0.24}}{2\\times0.24}\n=\\frac{-0.7\\pm\\sqrt{1.45}}{0.48}.$$",
      "（2）两个根约为 $1.0503$ 和 $-3.9670$，绝对值均大于 $1$，所以该模型可逆。将 $C(B)^{-1}$ 展开会得到无限阶自回归表示，偏自相关不会在某个有限阶后恒为零，预计 PACF 呈拖尾形态。",
      "（3）在 R 中固定随机种子，依次生成两段各含 $200$ 项的独立模拟序列。`ar` 填写右边滞后观测项的系数，`ma` 按右边噪声项的实际符号填写，因此第二个模型的两个参数都取负值。\n\n    set.seed(2026)\n    x <- arima.sim(list(ar=0.5), n=200)\n    y <- arima.sim(list(ma=c(-0.7,-0.24)), n=200)",
      "（3）将绘图区分成两行两列，第一行画第一个模型的 ACF 和 PACF，第二行画第二个模型的 ACF 和 PACF。四幅图的最大滞后阶数统一取 $20$，方便比较相同滞后范围内的变化。\n\n    par(mfrow=c(2,2))\n    acf(x, lag.max=20)\n    pacf(x, lag.max=20)\n    acf(y, lag.max=20)\n    pacf(y, lag.max=20)",
      "（3）理解样本 ACF 的计算方法。对任一模拟序列 $z_1,\\ldots,z_{200}$，先求样本均值 $\\bar z=\\frac{1}{200}\\sum_{t=1}^{200}z_t$，再用去均值后的总平方和归一化：\n$$\\widehat\\rho_k=\n\\frac{\\sum_{t=k+1}^{200}(z_t-\\bar z)(z_{t-k}-\\bar z)}\n{\\sum_{t=1}^{200}(z_t-\\bar z)^2}.$$",
      "（3）计算第 $k$ 阶样本 PACF 时，用前 $k$ 阶样本自相关建立 Yule–Walker 方程组：\n$$\\sum_{j=1}^{k}\\widehat\\rho_{|i-j|}\\widehat\\phi_{kj}\n=\\widehat\\rho_i,\\qquad i=1,\\ldots,k.$$\n解出各系数后，取最后一个系数 $\\widehat\\phi_{kk}$ 作为第 $k$ 阶样本偏自相关。",
      "（3）配套图采用另一次 NumPy 模拟，随机种子为 $2026$，先预热 $100$ 项，再保留 $200$ 项。图中的虚线按白噪声近似参考界限绘制，其数值为\n$$\\pm\\frac{1.96}{\\sqrt{200}}\n\\approx\\pm\\frac{1.96}{14.1421}\n\\approx\\pm0.1386.$$",
      "（4）读第一行图时，观察 ACF 是否随滞后阶数增加逐渐衰减，再检查 PACF 是否主要在第一阶出现明显峰值。这样的组合与 $\\operatorname{AR}(1)$ 的理论 ACF 拖尾、PACF 一阶截尾相符。",
      "（4）读第二行图时，检查 ACF 的前两阶是否接近理论值，二阶以后是否主要围绕零波动，再观察 PACF 是否逐渐衰减。这对应 $\\operatorname{MA}(2)$ 的理论 ACF 二阶截尾、PACF 拖尾。",
      "（4）截尾描述的是理论相关系数。样本只有 $200$ 项，即使理论值为零，估计值也会随机波动，个别滞后可能越过虚线。配套图为独立模拟结果，未在 R 中运行上述代码，具体峰值不必完全一致。"
    ],
    "answer": "AR(1) 的理论 ACF 为 $0.5^{|k|}$，PACF 在一阶后截尾。MA(2) 的 ACF 在二阶后截尾，PACF 拖尾。",
    "check": "样本图会有随机越界。MA(2) 的前两阶理论自相关分别是 $-\\frac{0.532}{1.5476}$ 与 $-\\frac{0.24}{1.5476}$。图为独立模拟，未在 R 中运行。 书后索引见第 423 页。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 650 395\" role=\"img\" aria-label=\"AR 和 MA 的样本自相关与偏自相关\"><rect width=\"650\" height=\"395\" fill=\"#f5faf9\" rx=\"12\"/><text x=\"30\" y=\"25\" fill=\"#25465a\">AR(1) · ACF</text><path d=\"M30 107h270\" stroke=\"#698189\"/><path d=\"M30 90.37h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M30 123.63h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M43 107v-69.94\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M56 107v-37.57\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M69 107v-18.13\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M82 107v6.59\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M95 107v2.30\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"88\" y=\"177\" font-size=\"13\">5</text><path d=\"M108 107v5.20\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M121 107v2.75\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M134 107v-2.49\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M147 107v5.25\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M160 107v7.26\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"153\" y=\"177\" font-size=\"13\">10</text><path d=\"M173 107v11.30\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M186 107v14.73\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M199 107v15.42\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M212 107v20.71\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M225 107v15.73\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"218\" y=\"177\" font-size=\"13\">15</text><path d=\"M238 107v10.40\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M251 107v1.36\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M264 107v-1.35\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M277 107v4.32\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M290 107v7.03\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"283\" y=\"177\" font-size=\"13\">20</text><text x=\"355\" y=\"25\" fill=\"#25465a\">AR(1) · PACF</text><path d=\"M355 107h270\" stroke=\"#698189\"/><path d=\"M355 90.37h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M355 123.63h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M368 107v-69.94\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M381 107v4.83\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M394 107v2.78\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M407 107v22.70\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M420 107v-18.92\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"413\" y=\"177\" font-size=\"13\">5</text><path d=\"M433 107v9.94\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M446 107v-6.91\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M459 107v1.97\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M472 107v8.04\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M485 107v4.23\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"478\" y=\"177\" font-size=\"13\">10</text><path d=\"M498 107v5.27\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M511 107v3.65\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M524 107v8.26\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M537 107v10.66\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M550 107v-2.51\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"543\" y=\"177\" font-size=\"13\">15</text><path d=\"M563 107v0.94\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M576 107v-9.08\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M589 107v8.52\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M602 107v6.86\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M615 107v6.00\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"608\" y=\"177\" font-size=\"13\">20</text><text x=\"30\" y=\"215\" fill=\"#25465a\">MA(2) · ACF</text><path d=\"M30 297h270\" stroke=\"#698189\"/><path d=\"M30 280.37h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M30 313.63h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M43 297v27.04\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M56 297v31.65\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M69 297v2.23\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M82 297v3.75\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M95 297v-6.49\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"88\" y=\"367\" font-size=\"13\">5</text><path d=\"M108 297v0.31\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M121 297v3.55\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M134 297v-6.99\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M147 297v4.73\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M160 297v9.41\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"153\" y=\"367\" font-size=\"13\">10</text><path d=\"M173 297v-6.49\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M186 297v-10.76\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M199 297v0.65\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M212 297v-4.53\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M225 297v18.08\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"218\" y=\"367\" font-size=\"13\">15</text><path d=\"M238 297v2.44\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M251 297v-17.93\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M264 297v11.49\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M277 297v-5.99\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M290 297v0.56\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"283\" y=\"367\" font-size=\"13\">20</text><text x=\"355\" y=\"215\" fill=\"#25465a\">MA(2) · PACF</text><path d=\"M355 297h270\" stroke=\"#698189\"/><path d=\"M355 280.37h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M355 313.63h270\" stroke=\"#db794c\" stroke-dasharray=\"4 3\"/><path d=\"M368 297v27.04\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M381 297v39.77\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M394 297v24.49\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M407 297v27.81\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M420 297v15.09\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"413\" y=\"367\" font-size=\"13\">5</text><path d=\"M433 297v16.64\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M446 297v16.27\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M459 297v5.74\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M472 297v12.00\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M485 297v20.19\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"478\" y=\"367\" font-size=\"13\">10</text><path d=\"M498 297v13.14\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M511 297v2.32\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M524 297v1.57\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M537 297v-12.20\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M550 297v8.90\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"543\" y=\"367\" font-size=\"13\">15</text><path d=\"M563 297v7.04\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M576 297v-8.66\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M589 297v8.61\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M602 297v-5.38\" stroke=\"#00776f\" stroke-width=\"4\"/><path d=\"M615 297v0.77\" stroke=\"#00776f\" stroke-width=\"4\"/><text x=\"608\" y=\"367\" font-size=\"13\">20</text></svg>"
  },
  {
    "n": 6,
    "title": "重复识别 ARMA 阶数",
    "refs": [
      "15.3"
    ],
    "page": 374,
    "tags": [
      "EACF",
      "模拟"
    ],
    "question": "按第 366–367 页例 2，重复至少 100 次，每次生成 120 项的 $X_t=0.3X_{t-1}-0.7X_{t-2}+\\varepsilon_t+0.5\\varepsilon_{t-1}$，用 EACF 辨阶。计算识别正确的频率并讨论稳定性。",
    "idea": "先约定同一种读表规则，才好比较不同批次。",
    "law": "以最大纯 O 上三角的左上角为估计。并列时先取阶数和较小者，再取 p 小者。",
    "steps": [
      "（1）先把模拟模型写成延迟算子形式，将右边的两个滞后观测项移到左边，得到\n$$(1-0.3B+0.7B^2)X_t=(1+0.5B)\\varepsilon_t.$$\n左边最高次数为 $2$，右边最高次数为 $1$，初步判断真实阶数为 $(2,1)$。",
      "（1）检查两边是否存在公共因式。右边多项式的根满足 $1+0.5B=0$，即 $B=-2$。代入左边得到\n$$1-0.3(-2)+0.7(-2)^2=1+0.6+2.8=4.4\\ne0.$$\n两边不能约分，所以正确识别的目标确实是 $\\operatorname{ARMA}(2,1)$。",
      "（1）自回归多项式的判别式为 $(-0.3)^2-4\\times0.7=-2.71<0$，两个根互为共轭复数。它们的乘积为 $\\frac{1}{0.7}$，所以每个根的模为 $\\sqrt{\\frac{1}{0.7}}>1$，可以模拟平稳因果序列。",
      "（2）EACF 表的行对应候选自回归阶数 $p$，列对应候选移动平均阶数 $q$。符号 O 表示相应的扩展样本自相关未显著偏离零。理论上，真实阶数附近应出现以 $(p,q)$ 为左上角的 O 上三角区域。",
      "（2）为使每次模拟都采用相同的判定标准，把候选范围固定为 $0\\le p,q\\le6$。对于每个候选顶点，寻找从该位置开始、内部全部为 O 的最大上三角形，以连续通过检查的列数作为三角形的大小。",
      "（2）从顶点 $(p,q)$ 开始，第一列只检查 $(p,q)$，第二列检查 $(p,q+1)$ 和 $(p+1,q+1)$。一般地，向右移动 $k$ 列时，检查第 $q+k$ 列中从第 $p$ 行到第 $p+k$ 行的全部符号。",
      "（2）由于行列阶数最大为 $6$，检查时必须同时满足 $p+k\\le6$ 和 $q+k\\le6$，合起来就是 $\\max(p,q)+k\\le6$。R 的矩阵下标从 $1$ 开始，因此实际访问的行号和列号都要在模型阶数上加 $1$。",
      "（2）若多个候选顶点的三角形同样大，先选 $p+q$ 较小的，再选 $p$ 较小的。下面的函数先把符号表转换为逻辑矩阵，再列出 $7\\times7=49$ 个候选顶点，逐一计算三角形大小。\n\n    pick <- function(tab) {\n      ok <- matrix(tolower(tab) == \"o\", nrow=nrow(tab))\n      a <- expand.grid(p=0:6, q=0:6)\n      size <- function(p,q) {\n        k <- 0\n        while (max(p,q)+k <= 6 &&\n               all(ok[(p+1):(p+1+k),q+1+k])) k <- k+1\n        k\n      }\n      s <- mapply(size, a[[\"p\"]], a[[\"q\"]])\n      i <- order(-s, rowSums(a), a[[\"p\"]])[1]\n      s[i]>0 && a[i,1]==2 && a[i,2]==1\n    }",
      "（2）代码中的 `-s` 使三角形大小按降序排列，`rowSums(a)` 和 `a[[\"p\"]]` 依次处理并列情况。最后检查最大三角形是否非空且顶点是否为 $(2,1)$，正确时返回 `TRUE`，否则返回 `FALSE`。",
      "（3）每次试验用 `arima.sim` 生成 $120$ 项观测。自回归参数按原方程右边的符号填写为 $0.3,-0.7$，移动平均参数填写为 $0.5$。再用已有的 TSA 包计算 EACF 表，并把符号矩阵交给 `pick` 判定。",
      "（3）固定随机种子后，每批独立重复 $100$ 次，共做五批。`capture.output` 用于收集辨阶过程中的打印内容，避免反复显示整张表。以下代码同时输出五批正确识别比例及其平均值。\n\n    set.seed(2026)\n    one <- function() {\n      x <- arima.sim(list(ar=c(.3,-.7),ma=.5),n=120)\n      invisible(capture.output(\n        z <- TSA::eacf(x,ar.max=6,ma.max=6)))\n      pick(z[[\"symbol\"]])\n    }\n    rates <- replicate(5, mean(replicate(100,one())))\n    print(rates)\n    print(mean(rates))",
      "（3）设第 $i$ 次模拟的识别结果为 $I_i$，正确时取 $1$，错误时取 $0$。R 对逻辑值求平均时会按这一规则转换，所以每批的正确识别频率为\n$$\\widehat P=\\frac{1}{100}\\sum_{i=1}^{100}I_i\n=\\frac{\\text{正确识别次数}}{100}.$$",
      "（4）项目中的 `tests/eacf_demo.py` 另有一套独立实现。它先用最小二乘法拟合各阶 AR 模型，再递推消去最高阶滞后项，在第 $q$ 列检查滤波残差的第 $q+1$ 阶样本相关。",
      "（4）该实现采用的显著性界限为 $\\frac{2}{\\sqrt{120-p-q-1}}$。例如在真实顶点 $(2,1)$ 处，检查的是残差的第二阶相关，所用界限为\n$$\\frac{2}{\\sqrt{120-2-1-1}}\n=\\frac{2}{\\sqrt{116}}\\approx0.1857.$$\n相关系数的绝对值未超过界限时记为 O。",
      "（4）独立实现已有五批模拟记录，每批 $100$ 次，正确识别次数依次为 $54$、$45$、$49$、$51$、$49$。分别除以每批试验次数，得到五批频率\n$$0.54,\\quad0.45,\\quad0.49,\\quad0.51,\\quad0.49.$$",
      "（4）五批试验总次数为 $5\\times100=500$，正确识别总次数为\n$$54+45+49+51+49=248.$$\n由于每批试验次数相同，五批频率的平均值等于合并后的正确识别频率：\n$$\\widehat P=\\frac{248}{500}=0.496.$$",
      "（5）把每次是否正确识别看成一次独立的伯努利试验，设正确识别概率为 $P$，则 $D(I_i)=P(1-P)$。独立试验的方差可以相加，因此 $N$ 次试验所得频率的方差为\n$$D\\left(\\frac{1}{N}\\sum_{i=1}^NI_i\\right)\n=\\frac{NP(1-P)}{N^2}\n=\\frac{P(1-P)}{N}.$$",
      "（5）用观察到的频率 $0.496$ 代替未知的 $P$，对方差开平方，估计 $500$ 次试验所得频率的标准误：\n$$\\begin{aligned}\n\\operatorname{SE}\n&\\approx\\sqrt{\\frac{0.496(1-0.496)}{500}}\\\\\n&=\\sqrt{\\frac{0.496\\times0.504}{500}}\\\\\n&=\\sqrt{0.000499968}\\approx0.0224.\n\\end{aligned}$$",
      "（5）若每批只做 $100$ 次，标准误约为\n$$\\sqrt{\\frac{0.496\\times0.504}{100}}\n=\\sqrt{0.00249984}\\approx0.05.$$\n五批频率从 $0.45$ 到 $0.54$，相对总体频率的最大偏差为 $0.046$，与这一随机波动尺度相符。",
      "（5）在该模拟条件和读表规则下，正确识别频率约为 $49.6\\%$，单次辨阶仍有较大不确定性。增加重复次数能减小频率估计的随机波动，但不会直接提高每段 $120$ 项序列本身的识别成功率。",
      "（5）上述数值来自独立实现，未在本机运行 R 的 TSA 包。两种实现的初始化、判断阈值和随机数可能不同，不能把 $0.496$ 当作上述 R 代码的实测输出。由于没有同学的观测记录，也无法进行班级间的实测比较。"
    ],
    "answer": "该独立实现的频率为 $\\frac{248}{500}=0.496$，标准误约 $\\sqrt{\\frac{0.496(1-0.496)}{500}}=0.0224$。每 100 次的标准误约 0.05，不能期待频率完全相同。",
    "check": "本机未运行 R 的 TSA 包，独立实现与包的初始化、阈值及随机数可能不同。没有同学的观测记录，无法做班级间实测比较。 书后索引见第 423 页。"
  },
  {
    "n": 7,
    "title": "国债利率差分适合哪种 MA",
    "refs": [
      "15.3",
      "15.2"
    ],
    "page": 374,
    "tags": [
      "MA",
      "模型诊断",
      "预测"
    ],
    "question": "用第 371–373 页例 3 的 2005–2014 年十年期国债月利率，讨论 MA(1) 和 MA(6) 对一阶差分的适用性。",
    "idea": "每个模型用完全相同的训练期与预测期。",
    "law": "残差 Ljung–Box 检验结合 AIC 与样本外 RMSE。",
    "steps": [
      "（1）将按月份先后排列的国债利率记为 $y_1,\\ldots,y_{120}$。从第二个月开始，用当月利率减去上月利率，定义一阶差分 $h_t=y_{t+1}-y_t$，其中 $t=1,\\ldots,119$。这样共有 $120-1=119$ 项差分。",
      "（1）为公平比较两个模型，统一用前 $114$ 项差分拟合，保留最后 $119-114=5$ 项检验预测效果。训练集为 $h_1,\\ldots,h_{114}$，测试集为 $h_{115},\\ldots,h_{119}$，拟合时不使用测试集。",
      "（1）从教材配套文件 `shuju.csv` 读取 `Yield` 列。先检查是否恰有 $120$ 个有限数值，再用 `diff` 依次计算相邻利率之差，最后按约定划分训练集和测试集。\n\n    y <- read.csv(\"shuju.csv\")[[\"Yield\"]]\n    stopifnot(length(y)==120, all(is.finite(y)))\n    h <- diff(y)\n    x <- h[1:114]\n    test <- h[115:119]",
      "（2）对已经差分的序列拟合 $\\operatorname{MA}(1)$ 模型，写成\n$$h_t=\\mu+\\varepsilon_t+\\theta_1\\varepsilon_{t-1}.$$\n其中 $\\mu$ 是差分序列的均值，$\\varepsilon_t$ 是均值为零的白噪声。模型只保留前一期随机冲击对当前差分的影响。",
      "（2）对同一段训练数据拟合 $\\operatorname{MA}(6)$ 模型，写成\n$$h_t=\\mu+\\varepsilon_t+\\sum_{j=1}^{6}\\theta_j\\varepsilon_{t-j}.$$\n它允许前六期的随机冲击影响当前差分，比 $\\operatorname{MA}(1)$ 多估计 $6-1=5$ 个移动平均系数。",
      "（2）R 中 `arima` 的 `order` 依次填写自回归阶数、差分次数和移动平均阶数。输入的 `x` 已经做过一次差分，不需要再次差分，所以两个模型分别填写 `c(0,0,1)` 和 `c(0,0,6)`，均采用极大似然法拟合。",
      "（3）拟合后，用实际观测值减去相应的一步预测值，得到残差序列。若模型已经充分解释了差分序列中的线性相关结构，残差在各个非零滞后处的自相关应接近零，因此可以进行 Ljung–Box 检验。",
      "（3）取最大检验滞后为 $12$，原假设为残差的前 $12$ 阶自相关系数全部等于零。记残差的第 $k$ 阶样本自相关为 $\\widehat r_k$，训练样本量为 $114$，检验统计量为\n$$Q=114(114+2)\\sum_{k=1}^{12}\n\\frac{\\widehat r_k^2}{114-k}\n=13224\\sum_{k=1}^{12}\\frac{\\widehat r_k^2}{114-k}.$$",
      "（3）由于拟合时估计了 $q$ 个移动平均参数，检验的近似卡方分布自由度取 $12-q$。对于 $\\operatorname{MA}(1)$，自由度为 $12-1=11$；对于 $\\operatorname{MA}(6)$，自由度为 $12-6=6$。代码中用 `fitdf=q` 完成扣除。",
      "（3）在显著性水平 $0.05$ 下，若检验的 $p$ 值大于 $0.05$，则不拒绝原假设，说明没有足够证据认为残差仍存在自相关。若 $p$ 值不超过 $0.05$，则需要进一步检查模型是否遗漏了相关结构。",
      "（4）在残差检验的基础上，用 AIC 比较拟合程度与参数数量。设极大似然值为 $\\widehat L$，估计参数总数为 $K$，则\n$$\\operatorname{AIC}=-2\\ln\\widehat L+2K.$$\n两个模型使用相同的训练数据和拟合方法，AIC 较小者在这一准则下更优。",
      "（4）按代码的默认设置，两个模型都估计均值和白噪声方差，因此 $\\operatorname{MA}(1)$ 有 $1+1+1=3$ 个参数，$\\operatorname{MA}(6)$ 有 $6+1+1=8$ 个参数。后者的 AIC 惩罚项多出 $2(8-3)=10$，需要更好的拟合才能抵消。",
      "（5）为理解预测差异，设训练期终点为 $T=114$。对于 $\\operatorname{MA}(1)$，下一期差分为\n$$h_{T+1}=\\mu+\\varepsilon_{T+1}+\\theta_1\\varepsilon_T.$$\n未来冲击的线性预测值为零，历史冲击可用拟合残差估计，所以一步预测为 $\\widehat\\mu+\\widehat\\theta_1\\widehat\\varepsilon_T$。",
      "（5）预测第二期时，\n$$h_{T+2}=\\mu+\\varepsilon_{T+2}+\\theta_1\\varepsilon_{T+1}.$$\n两个噪声项都发生在训练期之后，它们的线性预测值均为零。更远各期也具有相同性质，所以 $\\operatorname{MA}(1)$ 从第二步开始回到估计均值 $\\widehat\\mu$。",
      "（5）对于 $\\operatorname{MA}(6)$，第 $s$ 步预测涉及噪声 $\\varepsilon_{T+s-j}$。只有满足 $T+s-j\\le T$，即 $j\\ge s$ 的项属于历史冲击。因此在 $1\\le s\\le6$ 时，利用估计的历史冲击可写出预测式\n$$\\widehat h_{T+s\\mid T}\n=\\widehat\\mu+\\sum_{j=s}^{6}\n\\widehat\\theta_j\\widehat\\varepsilon_{T+s-j}.$$",
      "（5）例如预测第五期时，满足 $5\\le j\\le6$ 的只有 $j=5,6$，对应的预测式为\n$$\\widehat h_{T+5\\mid T}\n=\\widehat\\mu+\\widehat\\theta_5\\widehat\\varepsilon_T\n+\\widehat\\theta_6\\widehat\\varepsilon_{T-1}.$$\n所以在保留的五个预测期内，$\\operatorname{MA}(6)$ 仍可能受到历史冲击的影响。",
      "（6）对两个模型都从训练期末一次性向前预测五步。记第 $s$ 步预测误差为 $e_s=h_{114+s}-\\widehat h_{114+s\\mid114}$，将五个误差分别平方、取平均再开平方，得到\n$$\\operatorname{RMSE}\n=\\sqrt{\\frac{e_1^2+e_2^2+e_3^2+e_4^2+e_5^2}{5}}.$$\nRMSE 越小，说明这五期的预测误差总体越小。",
      "（6）把模型拟合、残差检验和五步预测写入同一个函数，分别令 $q=1$ 和 $q=6$。`test-as.numeric(pred)` 按月份逐项计算预测误差，`mean` 对五个平方误差取平均，`sqrt` 再求平方根。\n\n    fit <- function(q) {\n      m <- arima(x, order=c(0,0,q), method=\"ML\")\n      lb <- Box.test(residuals(m),lag=12,\n                     type=\"Ljung-Box\",fitdf=q)\n      pred <- predict(m,n.ahead=5)[[\"pred\"]]\n      c(q=q,AIC=AIC(m),p=lb[[\"p.value\"]],\n        RMSE=sqrt(mean((test-as.numeric(pred))^2)))\n    }\n    rbind(fit(1),fit(6))",
      "（7）比较输出时，先看两个模型的残差检验是否通过，再比较各自的 AIC 和五步 RMSE。若两者都通过检验，且预测误差接近，可以优先考虑参数较少的 $\\operatorname{MA}(1)$。若 $\\operatorname{MA}(6)$ 的预测误差明显更小，则应结合 AIC 判断增加参数是否值得。",
      "（7）教材第 373 页明确指出，$\\operatorname{MA}(1)$ 和 $\\operatorname{MA}(6)$ 均能通过考核且预报较好，说明两种模型都可用于该利率的一阶差分序列。由于样本外只有五期，模型间的预测误差差异仍需谨慎看待。",
      "（7）项目中缺少配套的 `shuju.csv`，因此尚未复算两组模型系数、Ljung–Box 检验量、AIC 和预测误差。教材第 372 页列出的 $0.312$ 属于 $\\operatorname{AR}(1)$ 模型的检验结果，不能作为这两个移动平均模型的检验值。"
    ],
    "answer": "教材第 373 页明确称两种模型均能通过考核且预报较好。若预测误差接近，可优先考虑参数较少的 MA(1)。",
    "check": "项目缺少配套 shuju.csv，未复算两组系数、检验量和预测误差。第 372 页的 0.312 是 AR(1) 的检验值，不能套给 MA。 书后索引见第 423 页。"
  }
];
