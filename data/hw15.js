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
      "当前项对应 1，落后一期对应 B，落后两期对应 $B^2$。前两式的非常数多项式分别为 $A=1-0.5B$ 和 $C=1-0.7B-0.24B^2$。",
      "第三式同时用 A 和 C。第四式左侧可因式分解为 $(1-B)A$，末式则把一阶差分写作 $1-B$。"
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
      "A 的次数 1，C 的次数 2。两者没有公共根，因 $C(2)\\ne0$。故前三组为 $(1,0),(0,2),(1,2)$。",
      "第四组左边二次，右边常数。第五组两边一次。两组都含单位根 $B=1$，将 $Y_t=(1-B)X_t$ 代入可看出差分后的结构。"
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
      "$\\gamma_{-k}=\\operatorname{Cov}(X_t,X_{t-k})=\\operatorname{Cov}(X_{t+k},X_t)=\\gamma_k$。中间一步将两个时间一起平移。",
      "$|\\gamma_k|\\le\\sqrt{D(X_t)D(X_{t+k})}=\\gamma_0$，最后一步来自方差不随时间变化。"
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
      "$\\frac{\\gamma_0}{\\sigma^2}=1+0.25+0.0576=1.3076$。滞后 1 有两对重合，$\\frac{\\gamma_1}{\\sigma^2}=-0.5+0.12=-0.38$。",
      "滞后 2 仍有一对重合，$\\frac{\\gamma_2}{\\sigma^2}=-0.24$。从 3 开始才完全错开。"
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
      "在 R 里分别生成两段独立的模拟序列。\n\n    set.seed(2026)\n    x <- arima.sim(list(ar=0.5), n=200)\n    y <- arima.sim(list(ma=c(-0.7,-0.24)), n=200)",
      "固定最大滞后阶数，使四图可比。\n\n    par(mfrow=c(2,2))\n    acf(x, lag.max=20)\n    pacf(x, lag.max=20)\n    acf(y, lag.max=20)\n    pacf(y, lag.max=20)",
      "下图是另用 NumPy、种子 2026、预热 100 项后保留 200 项的模拟，虚线为 $\\pm\\frac{1.96}{\\sqrt{200}}$。ACF 以去均值后的总平方和归一化，PACF 解各阶 Yule–Walker 方程。"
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
      "以下 R 示例需要已有 TSA 包。把每个候选位置作为顶点，逐列检查三角形，矩阵序号比模型阶数大 1。\n\n    pick <- function(tab) {\n      ok <- matrix(tolower(tab) == \"o\", nrow=nrow(tab))\n      a <- expand.grid(p=0:6, q=0:6)\n      size <- function(p,q) {\n        k <- 0\n        while (max(p,q)+k <= 6 &&\n               all(ok[(p+1):(p+1+k),q+1+k])) k <- k+1\n        k\n      }\n      s <- mapply(size, a[[\"p\"]], a[[\"q\"]])\n      i <- order(-s, rowSums(a), a[[\"p\"]])[1]\n      s[i]>0 && a[i,1]==2 && a[i,2]==1\n    }",
      "每批 100 次，取五批。输出的每个值都是该批正确识别比例。\n\n    set.seed(2026)\n    one <- function() {\n      x <- arima.sim(list(ar=c(.3,-.7),ma=.5),n=120)\n      invisible(capture.output(\n        z <- TSA::eacf(x,ar.max=6,ma.max=6)))\n      pick(z[[\"symbol\"]])\n    }\n    rates <- replicate(5, mean(replicate(100,one())))\n    print(rates)\n    print(mean(rates))",
      "另用项目中的 `tests/eacf_demo.py` 独立做了 500 次模拟。用最小二乘拟合各阶 AR，递推消去最高阶滞后项，在第 q 列检查滤波残差的 $q+1$ 阶相关，界限取 $\\frac{2}{\\sqrt{120-p-q-1}}$。五批命中数为 54、45、49、51、49。"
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
      "120 个利率作一次差分得到 119 项。前 114 项用于拟合，保留末 5 项。以下 R 代码从教材配套文件读取 Yield 列。\n\n    y <- read.csv(\"shuju.csv\")[[\"Yield\"]]\n    stopifnot(length(y)==120, all(is.finite(y)))\n    h <- diff(y)\n    x <- h[1:114]\n    test <- h[115:119]",
      "分别拟合两个模型。取滞后 12，扣除已拟合的 q 个 MA 参数，检验自由度为 11 和 6。\n\n    fit <- function(q) {\n      m <- arima(x, order=c(0,0,q), method=\"ML\")\n      lb <- Box.test(residuals(m),lag=12,\n                     type=\"Ljung-Box\",fitdf=q)\n      pred <- predict(m,n.ahead=5)[[\"pred\"]]\n      c(q=q,AIC=AIC(m),p=lb[[\"p.value\"]],\n        RMSE=sqrt(mean((test-as.numeric(pred))^2)))\n    }\n    rbind(fit(1),fit(6))",
      "若残差检验 $p>0.05$，没有足够证据认为仍有自相关。再看 AIC 和五步 RMSE。MA(1) 超过一步后回到过程均值，MA(6) 在这五步里仍可能受历史冲击影响。"
    ],
    "answer": "教材第 373 页明确称两种模型均能通过考核且预报较好。若预测误差接近，可优先考虑参数较少的 MA(1)。",
    "check": "项目缺少配套 shuju.csv，未复算两组系数、检验量和预测误差。第 372 页的 0.312 是 AR(1) 的检验值，不能套给 MA。 书后索引见第 423 页。"
  }
];
