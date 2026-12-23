HW[3]=[
  {
    "n": 1,
    "title": "两次抽开关，放回有何不同？",
    "page": 86,
    "refs": [
      "3.1",
      "3.4"
    ],
    "tags": [
      "联合分布律",
      "放回抽样",
      "不放回抽样"
    ],
    "idea": "沿着抽取顺序算。若第一只取到了次品，第二次还能抽到几只次品中的一只？这个数决定两张表的差别。",
    "law": "乘法公式 $p_{ij}=P(X=i)P(Y=j\\mid X=i)$。一次抽到正品、次品的概率分别为 $\\frac{10}{12},\\frac{2}{12}$。下表都用行表示 $Y=0,1$，列表示 $X=0,1$。",
    "steps": [
      "**放回**后仍有 10 正、2 次。以第一只正、第二只次为例，$p_{01}=(\\frac{10}{12})(\\frac{2}{12})=\\frac{5}{36}$。四格按同样方法相乘，得到 $\\frac1{144}\\begin{pmatrix}10\\cdot10&2\\cdot10\\\\10\\cdot2&2\\cdot2\\end{pmatrix}$。",
      "**不放回**时，先取正品后还剩 9 正、2 次，先取次品后还剩 10 正、1 次。第一列乘 $\\frac{10}{12}$，第二列乘 $\\frac{2}{12}$，各列第二次抽取的分母都为 11。故表为 $\\frac1{132}\\begin{pmatrix}10\\cdot9&2\\cdot10\\\\10\\cdot2&2\\cdot1\\end{pmatrix}$。"
    ],
    "answer": "按行 $Y$、列 $X$ 的顺序，两张联合分布表分别为\n$$P_{\\text{放回}}=\\frac1{36}\\begin{pmatrix}25&5\\\\5&1\\end{pmatrix},\\qquad P_{\\text{不放回}}=\\frac1{66}\\begin{pmatrix}45&10\\\\10&1\\end{pmatrix}.$$",
    "check": "与书后第 412 页一致。两表总和都为 1，第二次抽到次品的概率都是 $\\frac{1}{6}$，但连续两次抽到次品的概率不同。",
    "question": "箱内 12 只开关中有 2 只次品，随机取一只，再随机取第二只。每次把正品记作 0、次品记作 1，依次得到 $X,Y$。① 取完第一只先放回。② 取完第一只不放回。对这两种方案分别列出 $(X,Y)$ 的联合分布律。"
  },
  {
    "n": 2,
    "title": "三色球的联合计数",
    "page": 86,
    "refs": [
      "3.1",
      "1.4"
    ],
    "tags": [
      "联合分布律",
      "组合数",
      "古典概型"
    ],
    "idea": "先决定黑球和红球各取几只，余下的名额只好由白球补足。把联合分布表涂上颜色，每个事件就是一组格子。",
    "law": "7 只球中等可能地取 4 只，有 $\\binom74=35$ 组。不同颜色分别选取，方案数相乘。每一格的概率是方案数除以 35，选球数不合法的格子填 0。",
    "steps": [
      "设 $X=x,Y=y$，则白球数为 $4-x-y$。要求 $0\\le x\\le3,0\\le y\\le2,0\\le4-x-y\\le2$，均为整数。故\n$$p_{xy}=\\frac{\\binom3x\\binom2y\\binom2{4-x-y}}{35}.$$\n例如 $(2,1)$ 对应 $3\\cdot2\\cdot2=12$ 组。",
      "以 $Y=0,1,2$ 为行、$X=0,1,2,3$ 为列，列出方案数\n$$\\begin{array}{c|rrrr}Y\\backslash X&0&1&2&3\\\\\\hline 0&0&0&3&2\\\\1&0&6&12&2\\\\2&1&6&3&0\\end{array}.$$\n全表除以 35 即为联合分布律。",
      "$X>Y$ 时，逐行相加得到 $(3+2)+(12+2)+0=19$ 组。$Y=2X$ 时只有 $(1,2)$ 有效，共 6 组。",
      "$X+Y=3$ 等于取 1 只白球，方案数为 $\\binom21\\binom53=20$。$X<3-Y$ 即 $X+Y<3$，必须取满 2 只白球，共 $\\binom22\\binom52=10$ 组。"
    ],
    "answer": "联合分布表为 $\\frac1{35}\\begin{pmatrix}0&0&3&2\\\\0&6&12&2\\\\1&6&3&0\\end{pmatrix}$，按原题顺序四个概率依次为 $\\frac{19}{35},\\frac6{35},\\frac47,\\frac27$。",
    "check": "与书后第 413 页一致。表中各行的组数 $5+20+10=35$，没有漏计。",
    "question": "七只球中黑色 3 只、红色 2 只、白色 2 只，随机选出 4 只，不放回。用 $X,Y$ 分别记录黑球数和红球数。① 求联合分布律。② 依次求 $P(X>Y),P(Y=2X),P(X+Y=3),P(X<3-Y)$。"
  },
  {
    "n": 3,
    "title": "矩形与三角形上的密度积分",
    "page": 86,
    "refs": [
      "3.1",
      "3.2"
    ],
    "tags": [
      "归一化",
      "联合概率密度",
      "二重积分"
    ],
    "idea": "把题中的矩形画出来，横向为 $0<x<2$，纵向从 $y=2$ 才开始。每问都先把所求区域与这个矩形取交集。",
    "law": "密度非负，整个平面上的积分为 1。区域 $D$ 的概率等于 $\\iint_D f(x,y)\\,dx\\,dy$。直线边界在这里的概率为 0。",
    "steps": [
      "**定常数。** 对 $y$ 积分后有 $\\int_2^4(6-x-y)\\,dy=6-2x$。所以 $1=k\\int_0^2(6-2x)\\,dx=8k$，得 $k=\\frac{1}{8}$。",
      "**左下小矩形。** $X<1,Y<3$ 对应 $0<x<1,2<y<3$。\n$$P=\\frac18\\int_0^1\\!\\int_2^3(6-x-y)\\,dy\\,dx\n=\\frac18\\int_0^1(\\frac{7}{2}-x)\\,dx=\\frac38.$$",
      "**竖直长条。** 只限制 $X$，$Y$ 仍走完整高度。故\n$$P(X<1.5)=\\frac18[6x-x^2]_0^{\\frac{3}{2}}=\\frac{27}{32}.$$",
      "**斜线下的三角形。** 对固定的 $x$，从下沿 $y=2$ 积到斜线 $y=4-x$。\n$$\\begin{aligned}\nP(X+Y\\le4)&=\\frac18\\int_0^2\\!\\int_2^{4-x}(6-x-y)\\,dy\\,dx\\\\\n&=\\frac18\\int_0^2(6-4x+\\frac{x^2}{2})\\,dx\\\\\n&=\\frac18(12-8+\\frac{4}{3})=\\frac23.\n\\end{aligned}$$"
    ],
    "answer": "（1）$k=\\frac{1}{8}$。（2）$\\frac{3}{8}$。（3）$\\frac{27}{32}$。（4）$\\frac{2}{3}$。",
    "check": "与书后第 413 页一致。斜线下方虽只占一半面积，左下的密度较大，所得概率会超过一半。",
    "question": "$(X,Y)$ 在矩形 $0<x<2,\\ 2<y<4$ 上的联合密度为 $k(6-x-y)$，其他位置取零。① 求 $k$。② 求 $P(X<1,Y<3)$。③ 求 $P(X<1.5)$。④ 求 $P(X+Y\\le4)$。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 225\" width=\"100%\" role=\"img\" aria-label=\"积分区域依次是左下角小矩形、左侧宽为 1.5 的竖条和斜线 x+y=4 下的三角形。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>积分区域依次是左下角小矩形、左侧宽为 1.5 的竖条和斜线 x+y=4 下的三角形。</title><rect width=\"540\" height=\"225\" rx=\"14\" fill=\"#f6faf9\"/><g transform=\"translate(103 0)\"><text x=\"0\" y=\"27\" fill=\"#1f4444\" text-anchor=\"middle\">② X < 1，Y < 3</text><path d=\"M-64 53H64V181H-64Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"-72\" y=\"59\" fill=\"#1f4444\" text-anchor=\"end\">4</text><text x=\"-72\" y=\"185\" fill=\"#1f4444\" text-anchor=\"end\">2</text><text x=\"-64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">2</text></g><g transform=\"translate(278 0)\"><text x=\"0\" y=\"27\" fill=\"#1f4444\" text-anchor=\"middle\">③ X < 1.5</text><path d=\"M-64 53H64V181H-64Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"-72\" y=\"59\" fill=\"#1f4444\" text-anchor=\"end\">4</text><text x=\"-72\" y=\"185\" fill=\"#1f4444\" text-anchor=\"end\">2</text><text x=\"-64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">2</text></g><g transform=\"translate(453 0)\"><text x=\"0\" y=\"27\" fill=\"#1f4444\" text-anchor=\"middle\">④ X + Y ≤ 4</text><path d=\"M-64 53H64V181H-64Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"-72\" y=\"59\" fill=\"#1f4444\" text-anchor=\"end\">4</text><text x=\"-72\" y=\"185\" fill=\"#1f4444\" text-anchor=\"end\">2</text><text x=\"-64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"64\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">2</text></g><rect x=\"39\" y=\"117\" width=\"64\" height=\"64\" fill=\"#087d70\" fill-opacity=\".16\" stroke=\"#087d70\" stroke-width=\"1.8\" rx=\"1\"/><rect x=\"214\" y=\"53\" width=\"96\" height=\"128\" fill=\"#087d70\" fill-opacity=\".16\" stroke=\"#087d70\" stroke-width=\"1.8\" rx=\"1\"/><path d=\"M389 53L517 181H389Z\" stroke=\"none\" fill=\"#f7dabb\"/><path d=\"M389 53L517 181\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"103\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"31\" y=\"122\" fill=\"#1f4444\" text-anchor=\"end\">3</text><text x=\"310\" y=\"205\" fill=\"#1f4444\" text-anchor=\"middle\">1.5</text></svg>"
  },
  {
    "n": 4,
    "title": "两个等待时间谁更短",
    "page": 86,
    "refs": [
      "3.1",
      "3.4"
    ],
    "tags": [
      "联合密度",
      "独立性",
      "指数分布"
    ],
    "question": "$X,Y$ 是相互独立、非负的连续型随机变量。① 记 $X$ 的分布函数为 $F_X$，$Y$ 的密度为 $f_Y$，证明 $P(X<Y)=\\int_0^\\infty F_X(t)f_Y(t)\\,dt$。② 若二者在正半轴的密度分别为 $\\lambda_1 e^{-\\lambda_1x},\\lambda_2 e^{-\\lambda_2y}$，在其余位置为零，且两参数均为正，求该概率。",
    "idea": "固定第二个等待时间 $Y=t$。第一个等待时间只需要落在 $0$ 和 $t$ 之间。",
    "law": "独立性给出联合密度 $f_X(x)f_Y(y)$。连续型变量的严格小于与小于等于在固定界点概率相同。",
    "steps": [
      "① 对 $0\\le x<y$ 积分，$P(X<Y)=\\int_0^\\infty f_Y(y)\\left(\\int_0^yf_X(x)\\,dx\\right)dy$。括号中正是 $F_X(y)$，换个积分字母即得公式。",
      "② 对 $t>0$，$F_X(t)=1-e^{-\\lambda_1 t}$。代入得 $\\int_0^\\infty[\\lambda_2 e^{-\\lambda_2t}-\\lambda_2 e^{-(\\lambda_1+\\lambda_2)t}]\\,dt$。",
      "第一项积分为 1，第二项为 $\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}$。相减并通分。"
    ],
    "answer": "① $P(X<Y)=\\int_0^\\infty F_X(t)f_Y(t)\\,dt$。② $P(X<Y)=\\frac{\\lambda_1}{\\lambda_1+\\lambda_2}$。",
    "check": "第 413 页省略①，② 与计算相符。两率相等时对称性也给出 $\\frac{1}{2}$。"
  },
  {
    "n": 5,
    "title": "把另一个坐标放到无穷远",
    "page": 86,
    "refs": [
      "3.1",
      "3.2"
    ],
    "tags": [
      "边缘分布函数",
      "联合分布函数"
    ],
    "question": "当 $x>0,y>0$ 时，二维分布函数为 $F(x,y)=1-e^{-x}-e^{-y}+e^{-(x+y)}$，其余位置为 0。求 $X,Y$ 各自的分布函数。",
    "idea": "想单独知道 $P(X\\le x)$，就要让对 $Y$ 的上限不再起作用。",
    "law": "$F_X(x)=\\lim_{y\\to\\infty}F(x,y)$，$F_Y(y)=\\lim_{x\\to\\infty}F(x,y)$。",
    "steps": [
      "$x>0$ 时令 $y\\to\\infty$，含 $e^{-y}$ 的两项都消失，得 $1-e^{-x}$。$x\\le0$ 时始终为零。",
      "同理 $y>0$ 时令 $x\\to\\infty$，剩下 $1-e^{-y}$。$y\\le0$ 时为零。"
    ],
    "answer": "$F_X(t)=F_Y(t)=\\begin{cases}1-e^{-t}&t>0\\\\0&t\\le0.\\end{cases}$",
    "check": "两边缘与第 413 页相同。它们的乘积还能还原给定的联合分布函数，因此两变量恰好独立。"
  },
  {
    "n": 6,
    "title": "三次抛硬币，前两次和总次数",
    "page": 86,
    "refs": [
      "3.1",
      "3.2",
      "2.2"
    ],
    "tags": [
      "联合分布律",
      "边缘分布律",
      "二项分布"
    ],
    "idea": "第三次只可能让正面次数增加 0 或 1。由此判断哪几格一定是零，再数其他格的序列数。",
    "law": "按教材习惯，假设硬币均匀且各次独立。8 个正反面序列等可能，$X$ 是前两次正面数，$Y=X+I$，其中 $I$ 为第三次正面的指示变量。",
    "steps": [
      "固定 $X=i$，前两次有 $\\binom2i$ 种排法。若 $Y=i$，最后一次必须反面，若 $Y=i+1$，最后一次必须正面。故 $p_{ij}=\\frac{\\binom2i}{8}$（$i=0,1,2$ 且 $j=i$ 或 $i+1$），其余为零。",
      "按 $Y$ 排行、$X$ 排列。比如 $Y=1$ 这一行，序列 $TTH$ 贡献给 $X=0$，$HTT,THT$ 贡献给 $X=1$。\n$$\\begin{array}{c|rrr|r}8p_{ij}&X=0&1&2&\\text{行和}\\\\\\hline\nY=0&1&0&0&1\\\\1&1&2&0&3\\\\2&0&2&1&3\\\\3&0&0&1&1\\\\\\hline\n\\text{列和}&2&4&2&8\\end{array}$$",
      "列和除以 8 给出 $X$ 的概率，行和除以 8 给出 $Y$ 的概率，分别符合 $b(2,\\frac{1}{2})$ 与 $b(3,\\frac{1}{2})$。"
    ],
    "answer": "联合表为 $\\frac18\\begin{pmatrix}1&0&0\\\\1&2&0\\\\0&2&1\\\\0&0&1\\end{pmatrix}$。按取值升序，$X$ 的边缘分布为 $\\frac{(1,2,1)}{4}$，$Y$ 为 $\\frac{(1,3,3,1)}{8}$。",
    "check": "与书后第 413 页一致。注意 $X,Y$ 共享前两次结果，不能直接把两个边缘相乘。",
    "question": "连续独立掷一枚公平硬币三次。$X$ 统计前两次出现正面 H 的次数，$Y$ 统计全部三次出现 H 的次数。求 $(X,Y)$ 的联合分布律，以及 $X$ 和 $Y$ 各自的边缘分布律。"
  },
  {
    "n": 7,
    "title": "三角形内的两种切片",
    "page": 87,
    "refs": [
      "3.1",
      "3.2"
    ],
    "tags": [
      "边缘密度",
      "积分区域"
    ],
    "question": "给定联合密度 $f(x,y)=4.8y(2-x)$，适用范围为 $0\\le y\\le x\\le1$，其余地方为 0。求两个坐标的边缘概率密度。",
    "idea": "把链式不等式拆成竖线和横线上的范围。求 $Y$ 的密度时，横线起点随 $y$ 移动。",
    "law": "$f_X(x)=\\int_{\\mathbb R} f(x,y)\\,dy$，$f_Y(y)=\\int_{\\mathbb R} f(x,y)\\,dx$。只需积分到对应切片两端。",
    "steps": [
      "固定 $x\\in[0,1]$，有 $0\\le y\\le x$。$f_X(x)=4.8(2-x)[\\frac{y^2}{2}]_0^x=2.4(2-x)x^2$。",
      "固定 $y\\in[0,1]$，有 $y\\le x\\le1$。$f_Y(y)=4.8y[2x-\\frac{x^2}{2}]_y^1=2.4y(3-4y+y^2)$。"
    ],
    "answer": "$f_X(x)=2.4(2-x)x^2$，$0\\le x\\le1$。$f_Y(y)=2.4y(3-4y+y^2)$，$0\\le y\\le1$。各区间外均为零。",
    "check": "与第 413 页一致。第一式积分为 $2.4(\\frac{2}{3}-\\frac{1}{4})=1$，第二式为 $2.4(\\frac{3}{2}-\\frac{4}{3}+\\frac{1}{4})=1$。"
  },
  {
    "n": 8,
    "title": "三角区域没有上界时",
    "page": 87,
    "refs": [
      "3.1",
      "3.2"
    ],
    "tags": [
      "边缘密度",
      "无穷积分"
    ],
    "question": "设联合密度在 $0<x<y$ 上等于 $e^{-y}$，在其余位置等于 0。分别求 $f_X$ 与 $f_Y$。",
    "idea": "密度表达式里没有 $x$，但每条水平线上的有效长度随 $y$ 变化，这个长度也会进入答案。",
    "law": "把联合密度对另一个坐标积分，积分区间由 $0<x<y$ 决定。",
    "steps": [
      "若 $x>0$，竖线上的 $y$ 从 $x$ 延伸到无穷，$f_X(x)=\\int_x^\\infty e^{-y}\\,dy=e^{-x}$。",
      "若 $y>0$，横线上 $x$ 从 0 到 $y$，$f_Y(y)=\\int_0^y e^{-y}\\,dx=ye^{-y}$。"
    ],
    "answer": "$f_X(x)=e^{-x}$（$x>0$），$f_Y(y)=ye^{-y}$（$y>0$）。两者在非正半轴均为零。",
    "check": "与第 413 页相同。分部积分给出 $\\int_0^\\infty ye^{-y}dy=1$，确认第二个密度归一化。"
  },
  {
    "n": 9,
    "title": "抛物线围成的区域怎样切片？",
    "page": 87,
    "refs": [
      "3.1",
      "3.2"
    ],
    "tags": [
      "边缘概率密度",
      "归一化",
      "积分限"
    ],
    "idea": "条件 $x^2\\le y\\le1$ 允许 $x$ 取负值。固定 $y$ 后，左右两侧都要算进来。",
    "law": "对另一个坐标积分得到边缘密度，如 $f_X(x)=\\int_{\\mathbb R}f(x,y)\\,dy$，再用 $\\int_{\\mathbb R}f_X(x)\\,dx=1$ 定常数。",
    "steps": [
      "固定 $x$，竖线与区域相交须 $-1\\le x\\le1$。于是\n$$f_X(x)=cx^2\\int_{x^2}^1y\\,dy=\\frac c2x^2(1-x^4).$$",
      "边缘密度是偶函数。利用对称性，$1=c\\int_0^1(x^2-x^6)\\,dx=c(\\frac{1}{3}-\\frac{1}{7})=\\frac{4c}{21}$，解得 $c=\\frac{21}{4}$。",
      "固定 $0\\le y\\le1$，横线的范围是 $-\\sqrt y\\le x\\le\\sqrt y$。故\n$$f_Y(y)=cy\\int_{-\\sqrt y}^{\\sqrt y}x^2\\,dx\n=\\frac{2c}{3}y^{\\frac{5}{2}}=\\frac72y^{\\frac{5}{2}}.$$"
    ],
    "answer": "$c=\\frac{21}{4}$。在 $-1\\le x\\le1$ 上 $f_X(x)=\\frac{21}8x^2(1-x^4)$，在 $0\\le y\\le1$ 上 $f_Y(y)=\\frac72y^{\\frac{5}{2}}$，各自区间外取 0。",
    "check": "与书后第 413 页一致。独立复算 $\\int_0^1(\\frac{7}{2})y^{\\frac{5}{2}}\\,dy=1$。",
    "question": "在抛物线与水平线围成的区域 $x^2\\le y\\le1$ 中，$(X,Y)$ 的联合密度为 $cx^2y$，其余处为零。① 使它成为合法密度的常数 $c$ 是多少？② 求 $f_X$ 和 $f_Y$。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"支持区域为抛物线以上、水平线以下。横线范围为正负根号 y 之间，竖线范围为 x 平方到 1。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>支持区域为抛物线以上、水平线以下。横线范围为正负根号 y 之间，竖线范围为 x 平方到 1。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M43 47 Q174 327 305 47 Z\" stroke=\"none\" fill=\"#d1ede8\"/><path d=\"M43 47 Q174 327 305 47Z\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M26 187 H329 M174 25 V201\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"174\" y=\"17\" fill=\"#1f4444\" text-anchor=\"middle\">y</text><text x=\"338\" y=\"193\" fill=\"#1f4444\" text-anchor=\"middle\">x</text><text x=\"43\" y=\"212\" fill=\"#1f4444\" text-anchor=\"middle\">−1</text><text x=\"305\" y=\"212\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"175\" y=\"220\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"201\" y=\"33\" fill=\"#087d70\" text-anchor=\"start\">y = 1</text><text x=\"257\" y=\"165\" fill=\"#087d70\" text-anchor=\"start\">y = x²</text><path d=\"M43 47V187M305 47V187\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M82.4 118H265.6\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3.3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M239.5 152V47\" fill=\"none\" stroke=\"#1f4444\" stroke-width=\"3.3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"426\" y=\"58\" fill=\"#1f4444\" text-anchor=\"middle\">固定 x · 竖切</text><text x=\"426\" y=\"85\" fill=\"#1f4444\" text-anchor=\"middle\">x² ≤ y ≤ 1</text><text x=\"426\" y=\"143\" fill=\"#ba5818\" text-anchor=\"middle\">固定 y · 横切</text><text x=\"426\" y=\"170\" fill=\"#1f4444\" text-anchor=\"middle\">−√y ≤ x ≤ √y</text></svg>"
  },
  {
    "n": 10,
    "title": "由八月订单预测九月的分布",
    "page": 87,
    "refs": [
      "3.2",
      "3.3"
    ],
    "tags": [
      "边缘分布律",
      "条件分布律",
      "联合分布表"
    ],
    "idea": "表头的 $X$ 代表 8 月。已知 8 月订货单数为 51 后，只看第一列，把这列的总概率看成新的 1。",
    "law": "$P(X=x)=\\sum_y p_{xy}$，$P(Y=y)=\\sum_xp_{xy}$。只在 $P(X=51)>0$ 时才用 $P(Y=y\\mid X=51)=\\frac{p_{51,y}}{P(X=51)}$。",
    "steps": [
      "逐列相加。例如 $P(X=51)=0.06+0.07+0.05+0.05+0.05=0.28$。其余四列总和依次是 $0.28,0.22,0.09,0.13$。",
      "逐行相加。例如 $P(Y=51)=0.06+0.05+0.05+0.01+0.01=0.18$。其余四行总和依次是 $0.15,0.35,0.12,0.20$。",
      "第一列各格除以 0.28。例如 $P(Y=52\\mid X=51)=\\frac{0.07}{0.28}=\\frac{1}{4}$。这一列的五个联合概率变成 $\\frac{(6,7,5,5,5)}{28}$。"
    ],
    "answer": "取值均按 $51,52,53,54,55$ 排列。\n$$\\begin{aligned}p_X&=\\frac{(28,28,22,9,13)}{100},\\\\p_Y&=\\frac{(18,15,35,12,20)}{100},\\\\p_{Y\\mid X=51}&=\\frac{(6,7,5,5,5)}{28}.\\end{aligned}$$",
    "check": "与书后第 414 页一致。三组概率分别相加都是 1。",
    "question": "药企 8 月、9 月收到的青霉素针剂订单数依次为 $X,Y$，均取 $51,52,53,54,55$。以此顺序按 $Y$ 排行、$X$ 排列，联合概率矩阵为$$\\frac1{100}\\begin{pmatrix}6&5&5&1&1\\\\7&5&1&1&1\\\\5&10&10&5&5\\\\5&2&1&1&3\\\\5&6&5&1&3\\end{pmatrix}.$$① 求两个月各自的边缘分布律。② 如果 8 月收到 51 单，9 月的条件分布律是什么？"
  },
  {
    "n": 11,
    "title": "出生总数与男婴数的条件分布",
    "page": 87,
    "refs": [
      "3.2",
      "3.3",
      "2.2"
    ],
    "tags": [
      "泊松分布",
      "二项分布",
      "条件分布律",
      "边缘分布律"
    ],
    "idea": "总人数固定时，男婴数只能从 0 取到总人数。男婴数固定时，总人数还可以一直增大。两个方向的求和范围正好不同。",
    "law": "边缘分布要把不关心的下标求和消去。用二项式定理和 $\\sum_{j=0}^\\infty\\frac{t^j}{j!}=e^t$。条件概率等于联合概率除以已知条件的概率。",
    "steps": [
      "固定 $X=n$，把 $m$ 从 0 加到 $n$。将 $n!$ 提至分母得到\n$$\\begin{aligned}\nP(X=n)&=\\frac{e^{-14}}{n!}\\sum_{m=0}^n\\binom nm7.14^m6.86^{n-m}\\\\\n&=e^{-14}\\frac{14^n}{n!},\\quad n=0,1,\\ldots\n\\end{aligned}$$",
      "固定 $Y=m$，令女婴数 $j=n-m$，使 $j$ 从 0 起求和。\n$$P(Y=m)=\\frac{e^{-14}7.14^m}{m!}\\sum_{j=0}^\\infty\\frac{6.86^j}{j!}\n=e^{-7.14}\\frac{7.14^m}{m!},\\quad m=0,1,\\ldots$$",
      "联合概率除以 $P(Y=m)$，含 $7.14$ 的因子约去，剩下\n$$P(X=n\\mid Y=m)=e^{-6.86}\\frac{6.86^{n-m}}{(n-m)!},\\quad n=m,m+1,\\ldots$$\n这就是已知的 $m$ 加上泊松分布的女婴数。",
      "反向除以 $P(X=n)$，用 $\\frac{7.14}{14}=0.51$ 和 $\\frac{6.86}{14}=0.49$，得到\n$$P(Y=m\\mid X=n)=\\binom nm0.51^m0.49^{n-m},\\quad 0\\le m\\le n.$$\n最后把 $n$ 换成 20 即可。"
    ],
    "answer": "$X\\sim\\pi(14)$，$Y\\sim\\pi(7.14)$。给定 $Y=m$，$X-m\\sim\\pi(6.86)$。给定 $X=n$，$Y\\sim b(n,0.51)$。特别地\n$$P(Y=m\\mid X=20)=\\binom{20}m0.51^m0.49^{20-m},\\quad m=0,\\ldots,20.$$\n各分布在取值范围外概率为 0。",
    "check": "与书后第 414 页一致。固定总人数后条件分布有上界，反向则没有。",
    "question": "记录医院一天内全部新生儿数 $X$ 和其中的男婴数 $Y$。在整数 $n\\ge0,\\ 0\\le m\\le n$ 上，联合概率为$$P(X=n,Y=m)=\\frac{e^{-14}(7.14)^m(6.86)^{n-m}}{m!(n-m)!},$$其余为 0。① 求两边缘分布律。② 求给定 $Y=m$ 时 $X$ 的分布及给定 $X=n$ 时 $Y$ 的分布。③ 单独写出总人数为 20 时男婴数的条件分布律。"
  },
  {
    "n": 12,
    "title": "上限随机的第二次选择",
    "page": 87,
    "refs": [
      "3.1",
      "3.3"
    ],
    "tags": [
      "条件分布律",
      "离散均匀分布"
    ],
    "question": "回到本章第 1 节例 1（第 63 页）。先从 1 至 4 的整数中等概率选 $X$，再在不超过 $X$ 的正整数中等概率选 $Y$。对所有允许的 $i,k$ 求 $P(Y=k\\mid X=i)$。",
    "idea": "已知第一步结果，第二步的选项个数也就确定了。可直接读题，再用联合分布核算。",
    "law": "$P(Y=k\\mid X=i)=\\frac{P(X=i,Y=k)}{P(X=i)}$，要求分母为正。",
    "steps": [
      "第一步有四种等可能结果，$P(X=i)=\\frac{1}{4}$。若 $1\\le k\\le i$，联合概率为 $(\\frac{1}{4})(\\frac{1}{i})$。超过这个范围时概率为 0。",
      "每一列的联合概率除以 $\\frac{1}{4}$ 后，前 $i$ 个位置均为 $\\frac{1}{i}$。因此 $i=1,2,3,4$ 时对应的等可能结果分别有 $1,2,3,4$ 个。"
    ],
    "answer": "当 $i=1,2,3,4$ 时，$P(Y=k\\mid X=i)=\\frac{1}{i}$（$k=1,\\ldots,i$），其他 $k$ 的概率为 0。",
    "check": "第 414 页逐列列出的数值与此相符。每个条件分布的概率和都是 $i\\cdot(\\frac{1}{i})=1$。"
  },
  {
    "n": 13,
    "title": "在抛物线区域内固定一个坐标",
    "page": 87,
    "refs": [
      "3.2",
      "3.3"
    ],
    "tags": [
      "条件密度",
      "归一化"
    ],
    "question": "沿用第 9 题的密度，$f(x,y)=(\\frac{21}{4})x^2y$（$x^2\\le y\\le1$），其余为零。① 求 $f_{X\\mid Y}(x\\mid y)$，并代入 $y=\\frac{1}{2}$。② 求 $f_{Y\\mid X}(y\\mid x)$，分别代入 $x=\\frac{1}{3},\\frac{1}{2}$。③ 给定 $X=\\frac{1}{2}$ 时，求 $Y$ 不小于 $\\frac{1}{4}$ 和不小于 $\\frac{3}{4}$ 的两个概率。",
    "idea": "固定一个坐标后，先确定另一个坐标还能在哪段上变化，再让这一段的总概率为 1。",
    "law": "在相应边缘密度为正的位置，条件密度为联合密度除以该边缘密度。这里 $f_Y(y)=\\tfrac72y^{\\frac{5}{2}}$（$0<y\\le1$），$f_X(x)=\\tfrac{21}8 x^2(1-x^4)$（$|x|<1$）。",
    "steps": [
      "① 固定 $0<y\\le1$，$x$ 在 $-\\sqrt y$ 至 $\\sqrt y$ 之间。两密度相除得 $\\frac{3x^2}{2y^{\\frac{3}{2}}}$。若 $y=\\frac{1}{2}$，即 $3\\sqrt2\\,x^2$，$|x|<\\frac{1}{\\sqrt2}$。",
      "② 固定 $0<|x|<1$，$x^2<y<1$ 上有 $f_{Y\\mid X}=\\frac{2y}{1-x^4}$。代入 $x=\\frac{1}{3}$ 得 $\\frac{81y}{40}$，$\\frac{1}{9}<y<1$。代入 $x=\\frac{1}{2}$ 得 $\\frac{32y}{15}$，$\\frac{1}{4}<y<1$。",
      "③ 给定 $X=\\frac{1}{2}$，下端已经是 $\\frac{1}{4}$，故第一个概率为 1。第二个为 $\\int_{\\frac{3}{4}}^1(\\frac{32y}{15})\\,dy=(\\frac{16}{15})[1-(\\frac{3}{4})^2]=\\frac{7}{15}$。"
    ],
    "answer": "① $f_{X\\mid Y}=\\frac{3x^2}{2y^{\\frac{3}{2}}}$（$|x|<\\sqrt y$），特例为 $3\\sqrt2 x^2$。② $f_{Y\\mid X}=\\frac{2y}{1-x^4}$（$x^2<y<1$），两个特例为 $\\frac{81y}{40},\\ \\frac{32y}{15}$。各式均限于步骤所列区间，之外取零。③ $1,\\ \\frac{7}{15}$。",
    "check": "与第 414 页、第 415 页的计算一致。第 414 页把②写在 $-1<x<1$。注意 $f_X(0)=0$，不能直接在该点相除。若按公式的连续延拓，可选 $x=0$ 时密度为 $2y$（$0<y<1$），这一点的取法不由联合分布唯一决定。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"给定 x=1/2，竖线从 y=1/4 延伸至 1。最上段表示 y 至少为 3/4 的事件。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>给定 x=1/2，竖线从 y=1/4 延伸至 1。最上段表示 y 至少为 3/4 的事件。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M43 47 Q174 327 305 47 Z\" stroke=\"none\" fill=\"#d1ede8\"/><path d=\"M43 47 Q174 327 305 47Z\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M26 187 H329 M174 25 V201\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"174\" y=\"17\" fill=\"#1f4444\" text-anchor=\"middle\">y</text><text x=\"338\" y=\"193\" fill=\"#1f4444\" text-anchor=\"middle\">x</text><text x=\"43\" y=\"212\" fill=\"#1f4444\" text-anchor=\"middle\">−1</text><text x=\"305\" y=\"212\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"175\" y=\"220\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"201\" y=\"33\" fill=\"#087d70\" text-anchor=\"start\">y = 1</text><text x=\"257\" y=\"165\" fill=\"#087d70\" text-anchor=\"start\">y = x²</text><path d=\"M43 47V187M305 47V187\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M239.5 152V47\" fill=\"none\" stroke=\"#1f4444\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M239.5 82V47\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M174 82 H239.5 M174 152 H239.5M239.5 152V187\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><text x=\"163\" y=\"88\" fill=\"#1f4444\" text-anchor=\"end\">¾</text><text x=\"163\" y=\"158\" fill=\"#1f4444\" text-anchor=\"end\">¼</text><text x=\"239.5\" y=\"212\" fill=\"#1f4444\" text-anchor=\"middle\">½</text><text x=\"425\" y=\"60\" fill=\"#1f4444\" text-anchor=\"middle\">已知 x = 1/2</text><text x=\"425\" y=\"114\" fill=\"#ba5818\" text-anchor=\"middle\">橙色段为 y ≥ 3/4</text><text x=\"425\" y=\"156\" fill=\"#1f4444\" text-anchor=\"middle\">按密度加权</text><text x=\"425\" y=\"182\" fill=\"#1f4444\" text-anchor=\"middle\">概率为 7/15</text></svg>"
  },
  {
    "n": 14,
    "title": "三角形上的两种条件密度",
    "page": 88,
    "refs": [
      "3.2",
      "3.3"
    ],
    "tags": [
      "条件概率密度",
      "边缘概率密度",
      "均匀分布"
    ],
    "idea": "在三角形 $|y|<x<1$ 内密度处处为 1。沿某个方向切一刀，条件密度就是切出线段长度的倒数。",
    "law": "仅在 $f_X(x)>0$ 处用 $f_{Y\\mid X}(y\\mid x)=\\frac{f(x,y)}{f_X(x)}$。交换 $X,Y$ 可得另一方向。连续情形用密度比，单点事件的概率为 0。",
    "steps": [
      "给定 $0<x<1$，竖线从 $-x$ 到 $x$。于是 $f_X(x)=\\int_{-x}^x1\\,dy=2x$。用 1 除以 $2x$，得到该线段上的均匀密度。",
      "给定 $|y|<1$，横线从 $|y|$ 到 1。于是 $f_Y(y)=\\int_{|y|}^1 1\\,dx=1-|y|$，条件密度为 $\\frac{1}{1-|y|}$。",
      "例如 $x=\\frac{1}{4}$ 时，$Y$ 条件下只落在 $(-\\frac{1}{4},\\frac{1}{4})$，密度为 2。密度可以大于 1，沿线段积分才是概率。"
    ],
    "answer": "对 $0<x<1$，\n$$f_{Y\\mid X}(y\\mid x)=\\begin{cases}\\frac{1}{2x},&|y|<x,\\\\0,&\\text{其余 } y.\\end{cases}$$\n对 $|y|<1$，\n$$f_{X\\mid Y}(x\\mid y)=\\begin{cases}\\frac{1}{1-|y|},&|y|<x<1,\\\\0,&\\text{其余 }x.\\end{cases}$$",
    "check": "与书后第 415 页一致。两种密度分别乘各自的线段长度都得到 1。",
    "question": "在 $0<x<1,\\ |y|<x$ 围成的三角形内，$(X,Y)$ 的密度恒为 1，其他位置为 0。分别求给定 $X=x$ 时 $Y$ 的条件密度，以及给定 $Y=y$ 时 $X$ 的条件密度。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"三角形顶点是 (0,0)、(1,1) 与 (1,−1)。竖切长度为 2x，横切长度为 1−|y|。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>三角形顶点是 (0,0)、(1,1) 与 (1,−1)。竖切长度为 2x，横切长度为 1−|y|。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M44 116L261 30V202Z\" stroke=\"none\" fill=\"#d1ede8\"/><path d=\"M44 116L261 30V202Z\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M44 20V210M21 116H292\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"44\" y=\"16\" fill=\"#1f4444\" text-anchor=\"middle\">y</text><text x=\"303\" y=\"123\" fill=\"#1f4444\" text-anchor=\"middle\">x</text><text x=\"27\" y=\"137\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"276\" y=\"135\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"28\" y=\"36\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"24\" y=\"207\" fill=\"#1f4444\" text-anchor=\"middle\">−1</text><path d=\"M44 30H261M44 202H261\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M196 55.75V176.25\" fill=\"none\" stroke=\"#1f4444\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M130.8 81.6H261\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"418\" y=\"62\" fill=\"#1f4444\" text-anchor=\"middle\">竖切 · 给定 x</text><text x=\"418\" y=\"87\" fill=\"#1f4444\" text-anchor=\"middle\">长度为 2x</text><text x=\"418\" y=\"145\" fill=\"#ba5818\" text-anchor=\"middle\">横切 · 给定 y</text><text x=\"418\" y=\"170\" fill=\"#1f4444\" text-anchor=\"middle\">长度为 1 − |y|</text></svg>"
  },
  {
    "n": 15,
    "title": "已知条件分布怎样拼回联合密度",
    "page": 88,
    "refs": [
      "3.1",
      "3.2",
      "3.3"
    ],
    "tags": [
      "条件密度",
      "边缘密度"
    ],
    "question": "设 $X\\sim U(0,1)$。给定 $X=x$，$Y$ 的密度在 $0<y<\\frac{1}{x}$ 内为 $x$，其余为 0。① 求联合密度。② 求 $Y$ 的边缘密度并作图。③ 求 $P(X>Y)$。",
    "idea": "固定 $y$ 后，$x$ 同时受 $x<1$ 和 $x<\\frac{1}{y}$ 限制。哪个上界更小，取决于 $y$ 是否超过 1。",
    "law": "$f(x,y)=f_X(x)f_{Y\\mid X}(y\\mid x)$。消去 $x$ 得 $f_Y(y)$。事件概率在相应区域上积分。",
    "steps": [
      "① $0<x<1$ 时 $f_X(x)=1$，乘以条件密度得 $f(x,y)=x$（$0<x<1,\\ 0<y<\\frac{1}{x}$），域外为零。",
      "② $0<y<1$ 时 $f_Y(y)=\\int_0^1x\\,dx=\\frac{1}{2}$。$y\\ge1$ 时 $f_Y(y)=\\int_0^{\\frac{1}{y}}x\\,dx=\\frac{1}{2y^2}$。图像先在 $\\frac{1}{2}$ 处水平延伸到 $y=1$，再按平方反比下降。",
      "③ 在 $0<x<1$ 上，$x<\\frac{1}{x}$。事件 $X>Y$ 只需截取 $0<y<x$ 的区域，$P(X>Y)=\\int_0^1\\int_0^x x\\,dy\\,dx=\\int_0^1x^2\\,dx=\\frac{1}{3}$。"
    ],
    "answer": "① 在 $0<x<1,\\ 0<y<\\frac{1}{x}$ 上 $f(x,y)=x$，其余为 0。② $f_Y(y)=\\begin{cases}0&y\\le0\\\\\\frac{1}{2}&0<y<1\\\\\\frac{1}{2y^2}&y\\ge1.\\end{cases}$ ③ $\\frac{1}{3}$。",
    "check": "与第 415 页一致。图中 $0<y<1$ 与 $y\\ge1$ 的两块面积各为 $\\frac{1}{2}$，总面积为 1。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"Y 的边缘密度。y 从 0 到 1 是高度 1/2 的水平段，超过 1 后按 1/(2y²) 衰减。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>Y 的边缘密度。y 从 0 到 1 是高度 1/2 的水平段，超过 1 后按 1/(2y²) 衰减。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M100 188V52H200L200.0 52.0L203.4 60.8L206.8 68.8L210.2 76.1L213.6 82.7L217.0 88.7L220.5 94.3L223.9 99.4L227.3 104.0L230.7 108.4L234.1 112.4L237.5 116.1L240.9 119.5L244.3 122.7L247.7 125.7L251.1 128.5L254.5 131.1L258.0 133.5L261.4 135.8L264.8 137.9L268.2 139.9L271.6 141.8L275.0 143.6L278.4 145.3L281.8 146.9L285.2 148.4L288.6 149.8L292.0 151.1L295.5 152.4L298.9 153.6L302.3 154.8L305.7 155.9L309.1 156.9L312.5 157.9L315.9 158.8L319.3 159.7L322.7 160.6L326.1 161.4L329.5 162.2L333.0 162.9L336.4 163.7L339.8 164.3L343.2 165.0L346.6 165.6L350.0 166.2L353.4 166.8L356.8 167.4L360.2 167.9L363.6 168.4L367.0 168.9L370.5 169.4L373.9 169.9L377.3 170.3L380.7 170.7L384.1 171.1L387.5 171.5L390.9 171.9L394.3 172.3L397.7 172.7L401.1 173.0L404.5 173.3L408.0 173.7L411.4 174.0L414.8 174.3L418.2 174.6L421.6 174.8L425.0 175.1L428.4 175.4L431.8 175.6L435.2 175.9L438.6 176.1L442.0 176.4L445.5 176.6L448.9 176.8L452.3 177.0L455.7 177.2L459.1 177.5L462.5 177.7L465.9 177.8L469.3 178.0L472.7 178.2L476.1 178.4L479.5 178.6L483.0 178.7L486.4 178.9L489.8 179.0L493.2 179.2L496.6 179.4L500.0 179.5V188Z\" stroke=\"none\" fill=\"#d1ede8\"/><path d=\"M24 188 H510 m-7 -4 l7 4 -7 4 M100 199 V25 m-4 7 l4 -7 4 7\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"523\" y=\"194\" fill=\"#1f4444\" text-anchor=\"middle\">y</text><text x=\"100\" y=\"18\" fill=\"#1f4444\" text-anchor=\"middle\">fᵧ(y)</text><path d=\"M200 52V188 M300 154V188 M100 154H300\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><path d=\"M30 188H100M100 52H200L200.0 52.0L203.4 60.8L206.8 68.8L210.2 76.1L213.6 82.7L217.0 88.7L220.5 94.3L223.9 99.4L227.3 104.0L230.7 108.4L234.1 112.4L237.5 116.1L240.9 119.5L244.3 122.7L247.7 125.7L251.1 128.5L254.5 131.1L258.0 133.5L261.4 135.8L264.8 137.9L268.2 139.9L271.6 141.8L275.0 143.6L278.4 145.3L281.8 146.9L285.2 148.4L288.6 149.8L292.0 151.1L295.5 152.4L298.9 153.6L302.3 154.8L305.7 155.9L309.1 156.9L312.5 157.9L315.9 158.8L319.3 159.7L322.7 160.6L326.1 161.4L329.5 162.2L333.0 162.9L336.4 163.7L339.8 164.3L343.2 165.0L346.6 165.6L350.0 166.2L353.4 166.8L356.8 167.4L360.2 167.9L363.6 168.4L367.0 168.9L370.5 169.4L373.9 169.9L377.3 170.3L380.7 170.7L384.1 171.1L387.5 171.5L390.9 171.9L394.3 172.3L397.7 172.7L401.1 173.0L404.5 173.3L408.0 173.7L411.4 174.0L414.8 174.3L418.2 174.6L421.6 174.8L425.0 175.1L428.4 175.4L431.8 175.6L435.2 175.9L438.6 176.1L442.0 176.4L445.5 176.6L448.9 176.8L452.3 177.0L455.7 177.2L459.1 177.5L462.5 177.7L465.9 177.8L469.3 178.0L472.7 178.2L476.1 178.4L479.5 178.6L483.0 178.7L486.4 178.9L489.8 179.0L493.2 179.2L496.6 179.4L500.0 179.5\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><circle cx=\"100\" cy=\"52\" r=\"5\" stroke=\"#087d70\" fill=\"#f6faf9\" stroke-width=\"2.5\"/><circle cx=\"100\" cy=\"188\" r=\"5\" stroke=\"#087d70\" fill=\"#087d70\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"52\" r=\"5\" stroke=\"#087d70\" fill=\"#087d70\" stroke-width=\"2.5\"/><text x=\"80\" y=\"57\" fill=\"#1f4444\" text-anchor=\"middle\">½</text><text x=\"76\" y=\"159\" fill=\"#1f4444\" text-anchor=\"middle\">⅛</text><text x=\"100\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"200\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"300\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">2</text><text x=\"400\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">3</text><text x=\"500\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">4</text><text x=\"362\" y=\"72\" fill=\"#087d70\" text-anchor=\"middle\">右尾按 1 / (2y²) 衰减</text><text x=\"150\" y=\"124\" fill=\"#1f4444\" text-anchor=\"middle\">面积</text><text x=\"150\" y=\"146\" fill=\"#1f4444\" text-anchor=\"middle\">1 / 2</text></svg>"
  },
  {
    "n": 16,
    "title": "用前题结果检验独立性",
    "page": 88,
    "refs": [
      "3.4",
      "3.3"
    ],
    "tags": [
      "相互独立",
      "条件分布",
      "反例"
    ],
    "idea": "独立要求知道一边的结果后，另一边的分布完全不变。要否定它，只需找到一对事件，让乘法关系失效。",
    "law": "独立当且仅当任意两边事件的交概率等于各自概率的乘积。离散型只需逐格检验 $p_{ij}=P(X=i)P(Y=j)$。",
    "steps": [
      "**第 1 题放回抽样。** 12 只开关有 2 只次品，$X,Y$ 分别指示第一、二次是否次品。放回后两次各有概率向量 $(\\frac{5}{6},\\frac{1}{6})$。将两个向量对应分量两两相乘，得 $\\frac1{36}\\begin{pmatrix}25&5\\\\5&1\\end{pmatrix}$，与全部联合概率吻合。",
      "**第 1 题不放回抽样。** 两次各自取到次品的概率仍是 $\\frac{1}{6}$。但 $P(X=1,Y=1)=(\\frac{2}{12})(\\frac{1}{11})=\\frac{1}{66}\\ne\\frac{1}{36}$，故不独立。",
      "**第 14 题。** 点均匀落在 $|y|<x<1$。若 $X<\\frac{1}{2}$，就绝不可能有 $Y>\\frac{1}{2}$。可两件事各自都有正概率。\n$$P(X<\\frac{1}{2})=\\int_0^{\\frac{1}{2}}2x\\,dx=\\frac14,\\qquad P(Y>\\frac{1}{2})=\\int_{\\frac{1}{2}}^1(1-y)\\,dy=\\frac18.$$\n交概率为 0，乘积为 $\\frac{1}{32}$，故不独立。"
    ],
    "answer": "（1）放回时独立，不放回时不独立。（2）不独立。",
    "check": "与书后第 415 页一致。连续型的反例用一块有面积的区域，避免只比较一个点的密度。",
    "question": "分别判断两组变量是否独立，并说明理由。① 第 1 题中从 12 只开关（含 2 只次品）连续选两只，$X,Y$ 指示两次是否次品。分别考查放回与不放回方案。② 第 14 题中 $(X,Y)$ 在 $0<x<1,\\ |y|<x$ 上的密度为 1，区域外为 0。"
  },
  {
    "n": 17,
    "title": "从分布函数和分布律分别证明独立",
    "page": 88,
    "refs": [
      "3.4",
      "3.2"
    ],
    "tags": [
      "联合分布函数",
      "几何分布",
      "相互独立"
    ],
    "idea": "先找出两个边缘，再把它们乘回去。第（1）问还要检查区间外的分段，第（2）问要注意取值从 1 开始。",
    "law": "对所有实数 $x,y$ 成立 $F(x,y)=F_X(x)F_Y(y)$ 等价于独立。离散型也可检验每一个点的概率是否等于两个边缘概率之积。",
    "steps": [
      "（1）令 $y\\to+\\infty$ 得 $F_X(x)=1-e^{-\\alpha x}$（$x\\ge0$），负半轴取 0。令 $x\\to+\\infty$，因 $\\alpha>0$，得到\n$$F_Y(y)=\\begin{cases}0,&y<0,\\\\ y,&0\\le y\\le1,\\\\1,&y>1.\\end{cases}$$",
      "当 $x\\ge0$ 且 $y$ 在 $[0,1]$ 内，两函数相乘为 $(1-e^{-\\alpha x})y$，当 $x\\ge0,y>1$ 时乘积为 $1-e^{-\\alpha x}$。若 $x<0$ 或 $y<0$，乘积为零。完全重现原来的三段，故独立。",
      "（2）令 $q=1-p\\in(0,1)$。固定正整数 $x$，对 $y$ 求和，\n$$P(X=x)=p^2q^{x-1}\\sum_{y=1}^\\infty q^{y-1}=pq^{x-1}.$$\n对称地 $P(Y=y)=pq^{y-1}$。",
      "两个边缘相乘恰是 $p^2q^{x+y-2}$。正整数格点以外双方同为零，因此也独立。"
    ],
    "answer": "两问的 $X,Y$ 均相互独立。第一问的边缘是率为 $\\alpha$ 的指数分布与 $U(0,1)$，第二问的两个边缘都是参数 $p$、从 1 起算的几何分布。",
    "check": "书后第 415 页第（1）问略，已按所有分段证明。第（2）问与书后结论一致。",
    "question": "① 给定 $\\alpha>0$，联合分布函数 $F(x,y)$ 在 $x\\ge0,0\\le y\\le1$ 时为 $(1-e^{-\\alpha x})y$，在 $x\\ge0,y>1$ 时为 $1-e^{-\\alpha x}$，其余地方为零。证明 $X,Y$ 独立。\n\n② 另一对变量只取正整数，$P(X=x,Y=y)=p^2(1-p)^{x+y-2}$，$0<p<1$。判断两者是否独立。"
  },
  {
    "n": 18,
    "title": "随机系数方程什么时候有实根？",
    "page": 88,
    "refs": [
      "3.1",
      "3.4",
      "2.4"
    ],
    "tags": [
      "联合概率密度",
      "判别式",
      "标准正态分布"
    ],
    "idea": "把实根条件译成 $(X,Y)$ 落在某块区域，画出抛物线后再积分。",
    "law": "独立时联合密度为 $f_X(x)f_Y(y)$。二次方程有实根等价于判别式非负。标准正态分布函数记作 $\\Phi$，其导数为 $\\frac{e^{-\\frac{x^2}{2}}}{\\sqrt{2\\pi}}$。",
    "steps": [
      "（1）$X$ 在 $(0,1)$ 上均匀，密度为 1。乘上 $Y$ 的密度后，$f(x,y)=\\frac12 e^{-\\frac{y}{2}}$（$0<x<1,y>0$），其他位置为 0。",
      "（2）未知数是 $a$。判别式 $\\Delta=(2X)^2-4Y\\ge0$ 等价于 $Y\\le X^2$。固定 $0<x<1$，从 $y=0$ 积到 $x^2$。",
      "先对 $y$ 积分，\n$$P=\\int_0^1\\int_0^{x^2}\\frac12e^{-\\frac{y}{2}}\\,dy\\,dx\n=\\int_0^1(1-e^{-\\frac{x^2}{2}})\\,dx.$$\n剩下的指数项恰好是标准正态密度的 $\\sqrt{2\\pi}$ 倍，因此 $P=1-\\sqrt{2\\pi}\\,[\\Phi(1)-\\Phi(0)]$。"
    ],
    "answer": "联合密度在 $0<x<1,y>0$ 上为 $\\tfrac12e^{-\\frac{y}{2}}$，其余为 0。有实根的概率是 $1-\\sqrt{2\\pi}\\,[\\Phi(1)-\\frac{1}{2}]\\approx0.1444$。",
    "check": "书后第 415 页公式相同，近似值列为 $0.1445$。先把 $\\Phi(1)$ 取成表值 $0.8413$ 会得到该数。直接数值积分得到 $0.1443756081$，保留四位小数为 $0.1444$。",
    "question": "两个变量相互独立，$X$ 在 $(0,1)$ 上均匀，$Y$ 在正半轴的密度为 $\\tfrac12e^{-\\frac{y}{2}}$，其他位置为零。① 求联合密度。② 以 $a$ 为未知数，方程 $a^2+2Xa+Y=0$ 存在实根的概率有多大？",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"横坐标 0 到 1 之间，满足实根条件的区域是横轴上方、抛物线 y=x² 下方。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>横坐标 0 到 1 之间，满足实根条件的区域是横轴上方、抛物线 y=x² 下方。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M70 191Q185 191 300 41V191Z\" stroke=\"none\" fill=\"#d1ede8\"/><path d=\"M70 191Q185 191 300 41\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M70 24V191H331\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M70 41 H300 V191\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><text x=\"70\" y=\"17\" fill=\"#1f4444\" text-anchor=\"middle\">y</text><text x=\"345\" y=\"197\" fill=\"#1f4444\" text-anchor=\"middle\">x</text><text x=\"70\" y=\"213\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"300\" y=\"213\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"55\" y=\"47\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"220\" y=\"73\" fill=\"#087d70\" text-anchor=\"middle\">y = x²</text><path d=\"M231 191V117.5\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"422\" y=\"86\" fill=\"#1f4444\" text-anchor=\"middle\">有实根的区域</text><text x=\"422\" y=\"118\" fill=\"#1f4444\" text-anchor=\"middle\">0 < x < 1</text><text x=\"422\" y=\"146\" fill=\"#ba5818\" text-anchor=\"middle\">0 < y ≤ x²</text></svg>"
  },
  {
    "n": 19,
    "title": "靶上的落点怎样换成得分",
    "page": 88,
    "refs": [
      "3.1",
      "3.4",
      "3.5"
    ],
    "tags": [
      "独立正态变量",
      "极坐标",
      "离散化"
    ],
    "question": "设落点 $(X,Y)$ 的两个坐标独立且均为标准正态。令 $R^2=X^2+Y^2$，当 $R^2\\le1$ 记 2 分，当 $1<R^2\\le4$ 记 1 分，超过 4 记 0 分。求落点的联合密度以及得分 $Z$ 的分布律。",
    "idea": "分数只由到中心的距离决定。换成极坐标，同一圆环上的密度都一样。",
    "law": "独立变量的联合密度是边缘密度的乘积。极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta$ 时，面积元为 $r\\,dr\\,d\\theta$。",
    "steps": [
      "先乘标准正态密度，得到 $f(x,y)=(2\\pi)^{-1}\\exp[-\\frac{x^2+y^2}{2}]$，$(x,y)\\in\\mathbb R^2$。",
      "对半径 $a\\ge0$ 的圆盘积分，$P(R\\le a)=\\int_0^{2\\pi}\\int_0^a \\frac{1}{2\\pi}e^{-\\frac{r^2}{2}}r\\,dr\\,d\\theta=1-e^{-\\frac{a^2}{2}}$。",
      "内圆半径为 1，外圆半径为 2。2 分概率是内圆概率，1 分概率是外圆概率减内圆概率，0 分概率取外圆的补。"
    ],
    "answer": "$f(x,y)=\\dfrac1{2\\pi}e^{-\\frac{x^2+y^2}{2}}$。得分 $0,1,2$ 的概率依次为 $e^{-2},\\ e^{-\\frac{1}{2}}-e^{-2},\\ 1-e^{-\\frac{1}{2}}$。",
    "check": "与第 415 页一致。三种得分约占 $13.53\\%,47.12\\%,39.35\\%$，合计 100%。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"半径 1 的内圆中得 2 分，半径 1 至 2 的环带得 1 分，外侧得 0 分。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>半径 1 的内圆中得 2 分，半径 1 至 2 的环带得 1 分，外侧得 0 分。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><circle cx=\"145\" cy=\"117\" r=\"95\" fill=\"#fce3c6\" stroke=\"#ba5818\" stroke-width=\"2\"/><circle cx=\"145\" cy=\"117\" r=\"47.5\" fill=\"#cae9e2\" stroke=\"#087d70\" stroke-width=\"2\"/><circle cx=\"145\" cy=\"117\" r=\"5\" stroke=\"#1f4444\" fill=\"#1f4444\" stroke-width=\"2.5\"/><path d=\"M145 117H240\" fill=\"none\" stroke=\"#1f4444\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"159\" y=\"107\" fill=\"#1f4444\" text-anchor=\"middle\">r</text><text x=\"179\" y=\"135\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"227\" y=\"135\" fill=\"#1f4444\" text-anchor=\"middle\">2</text><text x=\"367\" y=\"57\" fill=\"#087d70\" text-anchor=\"middle\">2 分   ·   39.35%</text><text x=\"367\" y=\"118\" fill=\"#ba5818\" text-anchor=\"middle\">1 分   ·   47.12%</text><text x=\"367\" y=\"183\" fill=\"#1f4444\" text-anchor=\"middle\">0 分   ·   13.53%</text><path d=\"M150 88L258 51H289\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M204 86L254 112H289\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M232 171L260 177H289\" fill=\"none\" stroke=\"#1f4444\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/></svg>"
  },
  {
    "n": 20,
    "title": "两种等待时间的胜负指标",
    "page": 88,
    "refs": [
      "3.3",
      "3.4",
      "3.5"
    ],
    "tags": [
      "条件密度",
      "独立性",
      "指示变量"
    ],
    "question": "独立的 $X,Y$ 分别以 $\\lambda,\\mu>0$ 为率参数，密度在正半轴上为 $\\lambda e^{-\\lambda x},\\mu e^{-\\mu y}$，其余位置为 0。若 $X\\le Y$ 则记 $Z=1$，否则 $Z=0$。① 求 $f_{X\\mid Y}(x\\mid y)$。② 求 $Z$ 的分布律及分布函数。",
    "idea": "知道 $Y$ 的数值并不改变独立的 $X$。把 $Z=1$ 翻译为两个等待时间的比较，再对其中一个积分。",
    "law": "$f_{X\\mid Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}$，要求 $f_Y(y)>0$。若 $Z$ 只取 0、1，分布函数在 $[0,1)$ 上等于 $P(Z=0)$。",
    "steps": [
      "① 对 $y>0$，联合密度中的 $f_Y(y)$ 与分母约去，故条件密度就是 $f_X(x)$。",
      "② 当 $X=x>0$ 时，$P(Y\\ge x)=e^{-\\mu x}$。因此 $P(Z=1)=\\int_0^\\infty\\lambda e^{-(\\lambda+\\mu)x}\\,dx=\\frac{\\lambda}{\\lambda+\\mu}$。",
      "剩下 $P(Z=0)=\\frac{\\mu}{\\lambda+\\mu}$。从小到大累计两点上的概率即得分布函数。"
    ],
    "answer": "① 对 $y>0$，$f_{X\\mid Y}(x\\mid y)=\\lambda e^{-\\lambda x}$（$x>0$），其余 $x$ 上取零。② $P(Z=0)=\\frac{\\mu}{\\lambda+\\mu},\\ P(Z=1)=\\frac{\\lambda}{\\lambda+\\mu}$，$$F_Z(z)=\\begin{cases}0&z<0\\\\\\frac{\\mu}{\\lambda+\\mu}&0\\le z<1\\\\1&z\\ge1.\\end{cases}$$",
    "check": "与第 415 页相符。两率相同就各占一半。第 4 题得到同一胜出概率，因为连续独立时平局的概率为零。"
  },
  {
    "n": 21,
    "title": "同一张密度图，分别求和与积",
    "page": 89,
    "refs": [
      "3.5",
      "3.1"
    ],
    "tags": [
      "和的分布",
      "积的分布",
      "联合概率密度"
    ],
    "idea": "在单位正方形里画 $y=z-x$ 和 $y=\\frac{z}{x}$。直线和双曲线在方形内走多远，决定了两问各自的积分限。",
    "law": "保留 $x$，把 $y$ 改为由 $x,z$ 表示。求和时 $dy=dz$，求积时 $x>0$，$dy=\\frac{dz}{x}$。用原联合密度积分即可，两问都不要求独立。",
    "steps": [
      "**和。** $0<z-x<1$ 与 $0<x<1$ 一同给出 $\\max(0,z-1)<x<\\min(1,z)$。代入后 $f(x,z-x)=z$。",
      "若 $0<z<1$，积分为 $\\int_0^z z\\,dx=z^2$。若 $1\\le z<2$，积分为 $\\int_{z-1}^1 z\\,dx=z(2-z)$。区间外为 0。",
      "**积。** $0<\\frac{z}{x}<1$ 和 $0<x<1$ 要求 $0<z<1$ 且 $z<x<1$。乘上变换系数 $\\frac{1}{x}$，\n$$\\begin{aligned}\nf_{XY}(z)\\ \\text{（积的密度）}&=\\int_z^1\\left(x+\\frac zx\\right)\\frac{dx}x\\\\\n&=[x-\\frac{z}{x}]_z^1=2(1-z).\n\\end{aligned}$$"
    ],
    "answer": "（1）$X+Y$ 的密度为\n$$\\begin{cases}z^2,&0<z<1,\\\\2z-z^2,&1\\le z<2,\\\\0,&\\text{其他}.\\end{cases}$$\n（2）$XY$ 的密度在 $0<z<1$ 上为 $2(1-z)$，其他位置取 0。",
    "check": "与书后第 415 页一致。和的两段面积为 $\\frac{1}{3},\\frac{2}{3}$，积的密度在 $(0,1)$ 上的积分也为 1。",
    "question": "单位正方形 $0<x<1,\\ 0<y<1$ 上给定联合密度 $f(x,y)=x+y$，其余为 0。分别求① $Z=X+Y$ 和② $Z=XY$ 的概率密度。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"横轴和纵轴均取 0 到 1。和等于给定数时为直线段，积等于给定数时为双曲线段。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>横轴和纵轴均取 0 到 1。和等于给定数时为直线段，积等于给定数时为双曲线段。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><path d=\"M61 48h148v148h-148Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"135\" y=\"28\" fill=\"#1f4444\" text-anchor=\"middle\">求和 · x + y = z</text><text x=\"47\" y=\"53\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"61\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"209\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><path d=\"M333 48h148v148h-148Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"407\" y=\"28\" fill=\"#1f4444\" text-anchor=\"middle\">求积 · xy = z</text><text x=\"319\" y=\"53\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"333\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"481\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><path d=\"M61 99.8L157.2 196\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M112.8 48L209 144.2\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"107\" y=\"179\" fill=\"#087d70\" text-anchor=\"middle\">0.65</text><text x=\"176\" y=\"77\" fill=\"#ba5818\" text-anchor=\"middle\">1.35</text><path d=\"M370.0 48.0L371.3 52.9L372.5 57.4L373.8 61.7L375.0 65.8L376.3 69.6L377.6 73.1L378.8 76.5L380.1 79.7L381.4 82.7L382.6 85.6L383.9 88.4L385.1 91.0L386.4 93.4L387.7 95.8L388.9 98.1L390.2 100.2L391.4 102.3L392.7 104.3L394.0 106.2L395.2 108.0L396.5 109.7L397.8 111.4L399.0 113.0L400.3 114.6L401.5 116.1L402.8 117.5L404.1 118.9L405.3 120.3L406.6 121.6L407.8 122.8L409.1 124.0L410.4 125.2L411.6 126.4L412.9 127.5L414.1 128.5L415.4 129.6L416.7 130.6L417.9 131.5L419.2 132.5L420.5 133.4L421.7 134.3L423.0 135.1L424.2 136.0L425.5 136.8L426.8 137.6L428.0 138.4L429.3 139.1L430.5 139.9L431.8 140.6L433.1 141.3L434.3 142.0L435.6 142.6L436.9 143.3L438.1 143.9L439.4 144.5L440.6 145.1L441.9 145.7L443.2 146.3L444.4 146.9L445.7 147.4L446.9 147.9L448.2 148.5L449.5 149.0L450.7 149.5L452.0 150.0L453.3 150.5L454.5 150.9L455.8 151.4L457.0 151.9L458.3 152.3L459.6 152.7L460.8 153.2L462.1 153.6L463.3 154.0L464.6 154.4L465.9 154.8L467.1 155.2L468.4 155.6L469.6 155.9L470.9 156.3L472.2 156.7L473.4 157.0L474.7 157.4L476.0 157.7L477.2 158.0L478.5 158.4L479.7 158.7L481.0 159.0\" fill=\"none\" stroke=\"#087d70\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"427\" y=\"97\" fill=\"#087d70\" text-anchor=\"middle\">z = 0.25</text><path d=\"M370 48V196\" fill=\"none\" stroke=\"#c7dcda\" stroke-width=\"1.6\" stroke-linejoin=\"round\" stroke-dasharray=\"5 4\"/><text x=\"377\" y=\"216\" fill=\"#1f4444\" text-anchor=\"middle\">0.25</text></svg>"
  },
  {
    "n": 22,
    "title": "均匀时间加指数时间",
    "page": 89,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "卷积",
      "均匀分布",
      "指数分布"
    ],
    "question": "设 $X$ 在 $[0,1]$ 上均匀，$Y$ 在 $y>0$ 上有密度 $e^{-y}$、其他地方为零，且两者相互独立。求总和 $Z=X+Y$ 的密度。",
    "idea": "代入 $y=z-x$ 后必须保持 $y>0$，所以 $x$ 的上端点不能一概写成 1。",
    "law": "独立连续变量的和用卷积 $f_Z(z)=\\int_{\\mathbb R}f_X(x)f_Y(z-x)\\,dx$。",
    "steps": [
      "当 $z\\le0$，没有同时满足 $0<x<1$ 和 $x<z$ 的 $x$，故密度为 0。",
      "当 $0<z<1$，积分上限为 $z$，得 $\\int_0^ze^{-(z-x)}dx=e^{-z}(e^z-1)=1-e^{-z}$。",
      "当 $z\\ge1$，积分上限为 1，得 $\\int_0^1e^{-(z-x)}dx=(e-1)e^{-z}$。"
    ],
    "answer": "$f_Z(z)=\\begin{cases}0&z\\le0\\\\1-e^{-z}&0<z<1\\\\(e-1)e^{-z}&z\\ge1.\\end{cases}$",
    "check": "与第 416 页一致。两段在 1 处同为 $1-e^{-1}$，对应面积分别为 $e^{-1}$ 和 $1-e^{-1}$。"
  },
  {
    "n": 23,
    "title": "多周累计需求量",
    "page": 89,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "卷积",
      "伽马分布"
    ],
    "question": "某商品每周需求量的密度在 $t>0$ 时为 $te^{-t}$，其余为 0。若各周的需求量相互独立，求① 两周需求总量和② 三周需求总量的概率密度。",
    "idea": "先卷积两周的密度，再把得到的总量与第三周卷积。相乘时指数中的变量会抵消。",
    "law": "两个正值独立变量之和在 $z>0$ 上的密度为 $\\int_0^z f_1(t)f_2(z-t)\\,dt$。卷积时总和固定为 $z$。",
    "steps": [
      "① 两周总量的密度为 $\\int_0^z te^{-t}(z-t)e^{-(z-t)}dt=e^{-z}\\int_0^z(zt-t^2)dt=\\frac{z^3e^{-z}}{6}$。",
      "② 前两周之和独立于第三周。卷积得 $\\dfrac{e^{-z}}6\\int_0^zt^3(z-t)dt=\\dfrac{e^{-z}}6(\\frac{z^5}{4}-\\frac{z^5}{5})=\\frac{z^5e^{-z}}{120}$。",
      "两种总量都不会为负，非正半轴可取密度为 0。"
    ],
    "answer": "① $f_{S_2}(z)=\\frac{z^3e^{-z}}{3!}$。② $f_{S_3}(z)=\\frac{z^5e^{-z}}{5!}$。两式适用于 $z>0$，其他位置为 0。",
    "check": "与第 416 页一样。由分部积分递推 $\\int_0^\\infty z^me^{-z}dz=m!$，两式总面积均为 1。"
  },
  {
    "n": 24,
    "title": "不能拆成边缘乘积时怎样求和？",
    "page": 89,
    "refs": [
      "3.2",
      "3.4",
      "3.5"
    ],
    "tags": [
      "独立性",
      "和的分布",
      "边缘概率密度"
    ],
    "idea": "指数中的和可以拆开，但前面的 $x+y$ 也要检验。求和时，沿着 $x+y=z$ 走一遍，反而会发现被积函数是常数。",
    "law": "有联合密度时，独立要求 $f(x,y)=f_X(x)f_Y(y)$ 几乎处处成立。无论是否独立，都可以用 $f_Z(z)=\\int_{-\\infty}^\\infty f(x,z-x)\\,dx$。",
    "steps": [
      "当 $x>0$ 时，\n$$f_X(x)=\\frac12e^{-x}\\int_0^\\infty(x+y)e^{-y}\\,dy=\\frac{x+1}{2}e^{-x},$$\n因为 $\\int_0^\\infty ye^{-y}\\,dy=1$。由对称性，$f_Y(y)=\\tfrac12(y+1)e^{-y}$（$y>0$）。",
      "在第一象限，两边之差是\n$$f_X(x)f_Y(y)-f(x,y)=\\tfrac14(x-1)(y-1)e^{-(x+y)}.$$\n在整个 $(0,1)^2$ 内此差为正，故不独立。",
      "令 $Z=X+Y$。由 $x>0,z-x>0$ 知 $z>0,0<x<z$，于是\n$$f_Z(z)=\\int_0^z\\frac12ze^{-z}\\,dx=\\frac12z^2e^{-z}.$$\n当 $z\\le0$ 时取 0。"
    ],
    "answer": "（1）$X$ 与 $Y$ 不独立。（2）$f_Z(z)=\\tfrac12 z^2e^{-z}$（$z>0$），其余为 0。",
    "check": "与书后第 416 页一致。两次分部积分得 $\\int_0^\\infty z^2e^{-z}\\,dz=2$，恰好抵消因子 $\\frac{1}{2}$。",
    "question": "第一象限 $x>0,y>0$ 内的联合密度为 $f(x,y)=\\tfrac12(x+y)e^{-(x+y)}$，其他位置取 0。① 判断 $X,Y$ 是否独立。② 求总和 $Z=X+Y$ 的密度。"
  },
  {
    "n": 25,
    "title": "先移一格再求和",
    "page": 89,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "卷积",
      "平移"
    ],
    "question": "$X,Y$ 相互独立，且具有相同的密度 $f(t)=e^{1-t}$（$t>1$），其他位置为 0。求 $Z=X+Y$ 的密度。",
    "idea": "两个变量各自的起点都是 1，所以它们的和只能超过 2。卷积的上下限都要相应改变。",
    "law": "独立时 $f_Z(z)=\\int f_X(x)f_Y(z-x)dx$。要让两个因子都非零，需要 $x>1,\\ z-x>1$。",
    "steps": [
      "两个不等式合并为 $1<x<z-1$，只有 $z>2$ 时存在可行区间。",
      "在该区间内 $e^{1-x}e^{1-(z-x)}=e^{2-z}$ 与 $x$ 无关。积分就是乘以区间长度 $z-2$。"
    ],
    "answer": "$f_Z(z)=(z-2)e^{2-z}$（$z>2$），$z\\le2$ 时为 0。",
    "check": "与第 416 页一致。令 $U=X-1,V=Y-1$，两者均为率 1 的指数变量，$Z=2+U+V$，也能得到同一平移结果。"
  },
  {
    "n": 26,
    "title": "两个独立指数变量的比值",
    "page": 89,
    "refs": [
      "3.5",
      "3.4"
    ],
    "tags": [
      "商的分布",
      "指数分布",
      "分布函数法"
    ],
    "idea": "分母 $X$ 总是正的，先把 $\\frac{Y}{X}\\le z$ 写成 $Y\\le zx$。直线 $y=zx$ 下方的概率是分布函数。",
    "law": "独立给出 $f(x,y)=e^{-x-y}$（$x,y>0$）。先求 $F_Z(z)=P(Z\\le z)$，再在可导处对 $z$ 求导得到密度。",
    "steps": [
      "$X,Y$ 几乎必然为正，因此 $z\\le0$ 时 $F_Z(z)=0$。",
      "$z>0$ 时，先固定 $x$，\n$$F_Z(z)=\\int_0^\\infty e^{-x}\\int_0^{zx}e^{-y}\\,dy\\,dx\n=\\int_0^\\infty(e^{-x}-e^{-(1+z)x})\\,dx.$$",
      "分别积分得 $F_Z(z)=1-\\frac1{1+z}=\\frac z{1+z}$。求导即得 $f_Z(z)=\\frac{1}{(1+z)^2}$。"
    ],
    "answer": "$$f_Z(z)=\\begin{cases}(1+z)^{-2},&z>0,\\\\0,&z\\le0.\\end{cases}$$",
    "check": "与书后第 416 页一致。$F_Z(1)=\\frac{1}{2}$，这与两个同分布、独立连续变量各有一半机会较小相符。",
    "question": "设 $X,Y$ 独立且都服从率参数为 1 的指数分布，即密度在正半轴为 $e^{-t}$，其他位置为 0。求比值 $Z=\\frac{Y}{X}$ 的概率密度。"
  },
  {
    "n": 27,
    "title": "随机矩形的面积",
    "page": 89,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "乘积分布",
      "双曲线"
    ],
    "question": "独立地从 $(0,1)$ 上均匀抽取 $X,Y$ 作为矩形的两条边长。求面积 $A$ 的概率密度。",
    "idea": "在单位正方形里画 $xy=a$。当 $x\\le a$ 时，整条竖线上的点都满足面积不超过 $a$。",
    "law": "$A=XY$。联合密度在单位方形内为 1，故 $F_A(a)$ 等于方形内满足 $xy\\le a$ 的面积。",
    "steps": [
      "若 $0<a<1$，先从 0 积到 $a$，每条切片长为 1。再从 $a$ 积到 1，切片长为 $\\frac{a}{x}$。故 $F_A(a)=\\int_0^a1\\,dx+\\int_a^1(\\frac{a}{x})\\,dx=a-a\\ln a$。",
      "对 $a$ 求导得到 $1-(\\ln a+1)=-\\ln a$。在 $(0,1)$ 外分布函数为常数，密度可取零。"
    ],
    "answer": "$f_A(a)=-\\ln a$，$0<a<1$，其他位置取 0。",
    "check": "第 416 页用 $z$ 记面积，结果相符。由 $\\lim_{a\\downarrow0}a\\ln a=0$ 知 $F_A(0)=0$，且 $F_A(1)=1$。",
    "diagram": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 540 235\" width=\"100%\" role=\"img\" aria-label=\"面积不超过四分之一对应单位正方形中双曲线下方的区域，可分为左侧整条和右侧曲边区域。\" style=\"display:block;max-width:660px;margin:1em auto;border-radius:14px;background:#f6faf9;color-scheme:light\" font-family=\"system-ui,sans-serif\" font-size=\"16\"><title>面积不超过四分之一对应单位正方形中双曲线下方的区域，可分为左侧整条和右侧曲边区域。</title><rect width=\"540\" height=\"235\" rx=\"14\" fill=\"#f6faf9\"/><rect x=\"68\" y=\"48\" width=\"45\" height=\"148\" fill=\"#087d70\" fill-opacity=\".16\" stroke=\"#087d70\" stroke-width=\"1.8\" rx=\"1\"/><path d=\"M113.0 48.0L114.5 52.9L116.1 57.4L117.6 61.7L119.1 65.8L120.7 69.6L122.2 73.1L123.7 76.5L125.3 79.7L126.8 82.7L128.3 85.6L129.9 88.4L131.4 91.0L132.9 93.4L134.5 95.8L136.0 98.1L137.5 100.2L139.1 102.3L140.6 104.3L142.1 106.2L143.7 108.0L145.2 109.7L146.8 111.4L148.3 113.0L149.8 114.6L151.4 116.1L152.9 117.5L154.4 118.9L156.0 120.3L157.5 121.6L159.0 122.8L160.6 124.0L162.1 125.2L163.6 126.4L165.2 127.5L166.7 128.5L168.2 129.6L169.8 130.6L171.3 131.5L172.8 132.5L174.4 133.4L175.9 134.3L177.4 135.1L179.0 136.0L180.5 136.8L182.0 137.6L183.6 138.4L185.1 139.1L186.6 139.9L188.2 140.6L189.7 141.3L191.2 142.0L192.8 142.6L194.3 143.3L195.8 143.9L197.4 144.5L198.9 145.1L200.4 145.7L202.0 146.3L203.5 146.9L205.0 147.4L206.6 147.9L208.1 148.5L209.6 149.0L211.2 149.5L212.7 150.0L214.3 150.5L215.8 150.9L217.3 151.4L218.9 151.9L220.4 152.3L221.9 152.7L223.5 153.2L225.0 153.6L226.5 154.0L228.1 154.4L229.6 154.8L231.1 155.2L232.7 155.6L234.2 155.9L235.7 156.3L237.3 156.7L238.8 157.0L240.3 157.4L241.9 157.7L243.4 158.0L244.9 158.4L246.5 158.7L248.0 159.0V196H113Z\" stroke=\"none\" fill=\"#f7dabb\"/><path d=\"M113.0 48.0L114.5 52.9L116.1 57.4L117.6 61.7L119.1 65.8L120.7 69.6L122.2 73.1L123.7 76.5L125.3 79.7L126.8 82.7L128.3 85.6L129.9 88.4L131.4 91.0L132.9 93.4L134.5 95.8L136.0 98.1L137.5 100.2L139.1 102.3L140.6 104.3L142.1 106.2L143.7 108.0L145.2 109.7L146.8 111.4L148.3 113.0L149.8 114.6L151.4 116.1L152.9 117.5L154.4 118.9L156.0 120.3L157.5 121.6L159.0 122.8L160.6 124.0L162.1 125.2L163.6 126.4L165.2 127.5L166.7 128.5L168.2 129.6L169.8 130.6L171.3 131.5L172.8 132.5L174.4 133.4L175.9 134.3L177.4 135.1L179.0 136.0L180.5 136.8L182.0 137.6L183.6 138.4L185.1 139.1L186.6 139.9L188.2 140.6L189.7 141.3L191.2 142.0L192.8 142.6L194.3 143.3L195.8 143.9L197.4 144.5L198.9 145.1L200.4 145.7L202.0 146.3L203.5 146.9L205.0 147.4L206.6 147.9L208.1 148.5L209.6 149.0L211.2 149.5L212.7 150.0L214.3 150.5L215.8 150.9L217.3 151.4L218.9 151.9L220.4 152.3L221.9 152.7L223.5 153.2L225.0 153.6L226.5 154.0L228.1 154.4L229.6 154.8L231.1 155.2L232.7 155.6L234.2 155.9L235.7 156.3L237.3 156.7L238.8 157.0L240.3 157.4L241.9 157.7L243.4 158.0L244.9 158.4L246.5 158.7L248.0 159.0\" fill=\"none\" stroke=\"#ba5818\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><path d=\"M68 48H248V196H68Z\" fill=\"none\" stroke=\"#779b9a\" stroke-width=\"1.5\" stroke-linejoin=\"round\" stroke-dasharray=\"\"/><text x=\"158\" y=\"27\" fill=\"#1f4444\" text-anchor=\"middle\">示例 · a = 1/4</text><text x=\"52\" y=\"54\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"68\" y=\"217\" fill=\"#1f4444\" text-anchor=\"middle\">0</text><text x=\"113\" y=\"217\" fill=\"#1f4444\" text-anchor=\"middle\">¼</text><text x=\"248\" y=\"217\" fill=\"#1f4444\" text-anchor=\"middle\">1</text><text x=\"391\" y=\"65\" fill=\"#087d70\" text-anchor=\"middle\">左侧 · 0 < x ≤ a</text><text x=\"391\" y=\"90\" fill=\"#1f4444\" text-anchor=\"middle\">整段高度为 1</text><text x=\"391\" y=\"148\" fill=\"#ba5818\" text-anchor=\"middle\">右侧 · a < x < 1</text><text x=\"391\" y=\"173\" fill=\"#1f4444\" text-anchor=\"middle\">积分高度为 a / x</text></svg>"
  },
  {
    "n": 28,
    "title": "两个正态坐标到原点的距离",
    "page": 89,
    "refs": [
      "3.1",
      "3.4",
      "3.5"
    ],
    "tags": [
      "瑞利分布",
      "二维正态分布",
      "极坐标"
    ],
    "question": "独立的 $X,Y$ 都服从 $N(0,\\sigma^2)$，$\\sigma>0$。验证距离 $Z=\\sqrt{X^2+Y^2}$ 服从参数为 $\\sigma$ 的瑞利分布，即 $z>0$ 时密度为 $(\\frac{z}{\\sigma^2})e^{-\\frac{z^2}{2\\sigma^2}}$，其他地方为 0。",
    "idea": "求距离不超过 $z$ 的概率，相当于把联合密度在半径 $z$ 的圆盘内积起来。极坐标可把角度直接消去。",
    "law": "独立性使联合密度为两项正态密度之积。极坐标的面积元是 $r\\,dr\\,d\\theta$，不能漏掉半径因子。",
    "steps": [
      "$f_{X,Y}(x,y)=\\dfrac1{2\\pi\\sigma^2}\\exp[-\\frac{x^2+y^2}{2\\sigma^2}]$，故每个半径上的密度与角度无关。",
      "若 $z>0$，对角度从 0 积到 $2\\pi$ 后，$F_Z(z)=\\int_0^z(\\frac{r}{\\sigma^2})e^{-\\frac{r^2}{2\\sigma^2}}dr=1-e^{-\\frac{z^2}{2\\sigma^2}}$。",
      "距离不能为负，且恰好在原点的概率是零，所以 $z\\le0$ 时 $F_Z(z)=0$。对正半轴上的表达式求导。"
    ],
    "answer": "$f_Z(z)=\\begin{cases}\\dfrac z{\\sigma^2}e^{-\\frac{z^2}{2\\sigma^2}}&z>0\\\\0&z\\le0.\\end{cases}$ 因此 $Z$ 服从瑞利分布。",
    "check": "第 416 页略去证明。取 $\\sigma=1$，所得分布函数与第 19 题用来划分靶区的半径分布完全吻合。"
  },
  {
    "n": 29,
    "title": "两个取值范围不同的变量取最大值",
    "page": 90,
    "refs": [
      "3.2",
      "3.4",
      "3.5"
    ],
    "tags": [
      "归一化",
      "边缘概率密度",
      "最大值的分布"
    ],
    "idea": "最大值不过线，意味着两个数都不过线。注意 $X$ 有上限 1，过了这个上限，只有 $Y$ 还会影响结果。",
    "law": "先用密度积分为 1 确定 $b$。总有 $P(\\max(X,Y)\\le u)=F(u,u)$，只有验证独立后才可直接乘边缘分布函数。",
    "steps": [
      "（1）正密度区域是 $(0,1)\\times(0,\\infty)$，故\n$$1=b\\int_0^1e^{-x}\\,dx\\int_0^\\infty e^{-y}\\,dy=b(1-e^{-1}).$$",
      "（2）消去 $y$ 得 $f_X(x)=\\frac{e^{-x}}{1-e^{-1}}$（$0<x<1$），消去 $x$ 得 $f_Y(y)=e^{-y}$（$y>0$）。二者各自在其余处取 0。它们的乘积在整个平面重现联合密度，可知 $X,Y$ 独立。",
      "（3）$u<0$ 时概率为 0。若 $0\\le u<1$，$F_X(u)=\\frac{1-e^{-u}}{1-e^{-1}}$，$F_Y(u)=1-e^{-u}$，把两式相乘。若 $u\\ge1$ 则 $F_X(u)=1$，只剩 $F_Y(u)$。"
    ],
    "answer": "$b=(1-e^{-1})^{-1}$，两边缘密度分别为 $be^{-x}$（$0<x<1$）和 $e^{-y}$（$y>0$），其余为 0。\n$$F_U(u)=\\begin{cases}0,&u<0,\\\\\\dfrac{(1-e^{-u})^2}{1-e^{-1}},&0\\le u<1,\\\\1-e^{-u},&u\\ge1.\\end{cases}$$",
    "check": "与书后第 416 页一致。在 $u=1$ 处两段都给出 $1-e^{-1}$，且 $u\\to+\\infty$ 时极限为 1。",
    "question": "设 $(X,Y)$ 在 $0<x<1,\\ y>0$ 的联合密度为 $be^{-(x+y)}$，其他位置取 0。① 求常数 $b$。② 分别求 $X,Y$ 的边缘密度。③ 设 $U$ 是 $X,Y$ 中较大的数，求 $F_U$。"
  },
  {
    "n": 30,
    "title": "四只元件都要达到寿命要求",
    "page": 90,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "正态分布",
      "最小值"
    ],
    "question": "某型号电子元件的寿命（小时）近似服从 $N(160,20^2)$。随机选 4 只，求没有任何一只寿命短于 180 小时的概率。",
    "idea": "把“没有一只低于”读作“四只全都达到”。这等价于最小寿命达到 180。",
    "law": "按题后答案使用独立同分布抽样。若单只达到门槛的概率为 $p$，则四只全部达到的概率为 $p^4$。",
    "steps": [
      "单只寿命记作 $X$，标准化后 $P(X\\ge180)=1-\\Phi(\\frac{180-160}{20})=1-\\Phi(1)\\approx0.158655$。",
      "设 $M=\\min_iX_i$。由独立性，$P(M\\ge180)=\\prod_{i=1}^4P(X_i\\ge180)=[1-\\Phi(1)]^4$。"
    ],
    "answer": "约为 $0.000634$，即约 $0.0634\\%$。",
    "check": "第 416 页近似为 $0.00063$。这里按四只独立计算，只有边缘寿命分布无法确定相关元件全部达到门槛的概率。"
  },
  {
    "n": 31,
    "title": "五次输出中的峰值",
    "page": 90,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "瑞利分布",
      "最大值"
    ],
    "question": "某装置五次读数 $X_1,\\ldots,X_5$ 相互独立，都服从尺度参数 $\\sigma=2$ 的瑞利分布。① 求最大读数 $Z$ 的分布函数。② 求出现 $Z>4$ 的概率。",
    "idea": "峰值不超过某数，意味着所有读数都没有超过。求峰值超过阈值的概率可以最后取补。",
    "law": "瑞利变量在 $z\\ge0$ 时的分布函数为 $1-e^{-\\frac{z^2}{2\\sigma^2}}$。独立时各读数不超过 $z$ 的概率相乘。",
    "steps": [
      "代入 $\\sigma=2$，得单次 $F_X(z)=1-e^{-\\frac{z^2}{8}}$（$z\\ge0$），负半轴为零。",
      "① $F_Z(z)=P(X_1\\le z,\\ldots,X_5\\le z)=[F_X(z)]^5$。",
      "② 取 $z=4$，单次不超过 4 的概率为 $1-e^{-2}$，至少一次超过 4 的概率为 $1-(1-e^{-2})^5$。"
    ],
    "answer": "① $F_Z(z)=0$（$z<0$），$F_Z(z)=(1-e^{-\\frac{z^2}{8}})^5$（$z\\ge0$）。② 约 $0.5167$。",
    "check": "与第 416 页相符。单次超过的概率约 $0.1353$，五次最大值超过的概率应当更高。"
  },
  {
    "n": 32,
    "title": "最小值落在半开区间",
    "page": 90,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "独立同分布",
      "最小值",
      "尾概率"
    ],
    "question": "设 $X,Y$ 独立且同分布，给定 $a\\le b$。证明 $P(a<\\min(X,Y)\\le b)=P(X>a)^2-P(X>b)^2$。",
    "idea": "用“最小值大于某数”表达两个变量必须同时满足的条件，再减去更严的条件。",
    "law": "令 $M=\\min(X,Y)$。$\\{M>b\\}\\subseteq\\{M>a\\}$，所以 $P(a<M\\le b)=P(M>a)-P(M>b)$。",
    "steps": [
      "任取实数 $t$，$\\{M>t\\}=\\{X>t\\}\\cap\\{Y>t\\}$。独立性给出 $P(M>t)=P(X>t)P(Y>t)$。",
      "两者分布相同，因此 $P(M>t)=P(X>t)^2$。分别令 $t=a,b$ 再相减。"
    ],
    "answer": "$P(a<M\\le b)=P(X>a)^2-P(X>b)^2$，结论得证。",
    "check": "第 416 页省略证明。$a=b$ 时两边同为零。证明一直保留严格大于，所以离散分布有跳点时也成立。"
  },
  {
    "n": 33,
    "title": "给定总数有多少种拆法",
    "page": 90,
    "refs": [
      "3.4",
      "3.5"
    ],
    "tags": [
      "离散卷积",
      "互斥分解"
    ],
    "question": "独立的 $X,Y$ 都只取非负整数，分别有 $P(X=k)=p(k),P(Y=r)=q(r)$。令 $Z=X+Y$，证明对任意整数 $i\\ge0$，$P(Z=i)=\\sum_{k=0}^i p(k)q(i-k)$。",
    "idea": "总数是 $i$ 时，知道第一项就确定了第二项。按第一项从 0 到 $i$ 逐一列出，不会出现重复。",
    "law": "互斥事件的并概率等于各自概率之和。独立变量取指定值的联合概率等于两个边缘概率的乘积。",
    "steps": [
      "设 $A_k=\\{X=k,Y=i-k\\}$。由于两变量非负，$k$ 的范围恰为 $0,\\ldots,i$。不同 $k$ 的事件不相交，它们的并是 $\\{Z=i\\}$。",
      "由独立性得 $P(A_k)=P(X=k)P(Y=i-k)=p(k)q(i-k)$。把各项相加即得。"
    ],
    "answer": "$P(Z=i)=\\sum_{k=0}^i p(k)q(i-k)$（$i=0,1,\\ldots$），其他取值概率为 0。",
    "check": "第 416 页略。对 $i$ 从 0 到无穷求和，相当于遍历全部非负整数对，故总概率为 $(\\sum_k p(k))(\\sum_r q(r))=1$。"
  },
  {
    "n": 34,
    "title": "泊松分布的可加性",
    "page": 90,
    "refs": [
      "3.5",
      "3.4",
      "2.2"
    ],
    "tags": [
      "泊松分布",
      "离散卷积",
      "二项式定理"
    ],
    "idea": "总数为 $k$ 时，可以是 $0+k,1+(k-1),\\ldots,k+0$。把每种拆法的概率相加，让阶乘凑成组合数。",
    "law": "若 $X,Y$ 相互独立且取非负整数，则 $P(X+Y=k)=\\sum_{i=0}^k P(X=i)P(Y=k-i)$。泊松概率为 $\\frac{e^{-\\lambda}\\lambda^i}{i!}$。",
    "steps": [
      "固定非负整数 $k$，所有拆法对应互斥事件。代入两个泊松分布律得\n$$P(Z=k)=\\sum_{i=0}^k e^{-\\lambda_1}\\frac{\\lambda_1^i}{i!}\\,e^{-\\lambda_2}\\frac{\\lambda_2^{k-i}}{(k-i)!}.$$",
      "提出与 $i$ 无关的指数因子，并把每一项的分子、分母同乘 $k!$，\n$$P(Z=k)=\\frac{e^{-(\\lambda_1+\\lambda_2)}}{k!}\\sum_{i=0}^k\\binom ki\\lambda_1^i\\lambda_2^{k-i}.$$",
      "二项式定理把和式变成 $(\\lambda_1+\\lambda_2)^k$。$Z$ 不可能取负数或非整数，这就给出了它的整个分布。"
    ],
    "answer": "$P(Z=k)=\\frac{e^{-(\\lambda_1+\\lambda_2)}(\\lambda_1+\\lambda_2)^k}{k!}$，$k=0,1,\\ldots$，所以 $Z\\sim\\pi(\\lambda_1+\\lambda_2)$。",
    "check": "书后第 416 页略。代入 $k=0$，结果为 $e^{-\\lambda_1}e^{-\\lambda_2}$，恰好是两边都为零的概率。",
    "question": "若 $X,Y$ 独立，并分别服从参数为 $\\lambda_1$ 和 $\\lambda_2$ 的泊松分布，证明 $Z=X+Y$ 仍为泊松变量且参数等于 $\\lambda_1+\\lambda_2$。"
  },
  {
    "n": 35,
    "title": "为什么同一成功率的二项分布能相加？",
    "page": 90,
    "refs": [
      "3.5",
      "3.4",
      "2.2"
    ],
    "tags": [
      "二项分布",
      "离散卷积",
      "组合恒等式"
    ],
    "idea": "把总成功数 $k$ 分配给两组。相同的成功率让每种分配都带着同一因子，只需数出所有分配的方案总数。",
    "law": "设 $q=1-p$，二项分布的概率是 $\\binom ni p^iq^{n-i}$。独立使拆分后每项可相乘。可用组合恒等式 $\\sum_i\\binom{n_1}i\\binom{n_2}{k-i}=\\binom{n_1+n_2}k$。",
    "steps": [
      "记 $N=n_1+n_2$。若 $0\\le k\\le N$，让第一组贡献 $i$，约束 $0\\le i\\le n_1$ 和 $0\\le k-i\\le n_2$ 合起来为 $L=\\max(0,k-n_2)\\le i\\le H=\\min(k,n_1)$。",
      "用独立性作卷积，合并 $p,q$ 的指数，\n$$\\begin{aligned}\nP(Z=k)&=\\sum_{i=L}^H\\binom{n_1}i p^iq^{n_1-i}\\binom{n_2}{k-i}p^{k-i}q^{n_2-k+i}\\\\\n&=p^kq^{N-k}\\sum_{i=L}^H\\binom{n_1}i\\binom{n_2}{k-i}.\n\\end{aligned}$$",
      "从 $N$ 个位置中选 $k$ 个成功位置，直接选有 $\\binom Nk$ 种。按第一组里选了几个分类计数正是上式的和，故两者相等。若 $p=0$ 或 $1$，总数恒为 $0$ 或 $N$，结论也成立。"
    ],
    "answer": "$P(Z=k)=\\binom{n_1+n_2}k p^k(1-p)^{n_1+n_2-k}$（$k=0,\\ldots,n_1+n_2$），所以 $Z\\sim b(n_1+n_2,p)$。",
    "check": "书后第 416 页略。取 $n_1=n_2=1$，得到 $(q^2,2pq,p^2)$，符合独立做两次试验的结果。若两组成功率不同，第二步一般无法提出公因子。",
    "question": "设 $X\\sim b(n_1,p)$，$Y\\sim b(n_2,p)$，二者相互独立。证明把这两个成功次数加在一起，$Z=X+Y$ 服从 $b(n_1+n_2,p)$。"
  },
  {
    "n": 36,
    "title": "从联合表读出最大值、最小值与和",
    "page": 90,
    "refs": [
      "3.1",
      "3.3",
      "3.5"
    ],
    "tags": [
      "条件分布律",
      "最大值的分布",
      "最小值的分布",
      "和的分布"
    ],
    "idea": "把表中每个数乘以 100，按整数计数。求最大值和最小值时沿折角收集，求和时沿斜线收集。",
    "law": "记 $a_{xy}=100P(X=x,Y=y)$，$x$ 是列，$y$ 是行。条件概率用指定格除以对应行和或列和。对任一函数 $g$，$P(g(X,Y)=k)=\\frac{\\sum_{g(x,y)=k}a_{xy}}{100}$，无需独立。",
    "steps": [
      "**固定一行或一列。** $Y=2$ 行和为 $1+3+5+5+5+6=25$，其中 $X=2$ 占 5，故概率 $\\frac{5}{25}=0.2$。$X=0$ 列和为 $0+1+1+1=3$，其中 $Y=3$ 占 1，故概率 $\\frac{1}{3}$。",
      "**最大值。** $V=k$ 时取 $x=k,y\\le k$ 的格，再取 $y=k,x<k$ 的格。对角格只取一次。例如 $k=2$ 得 $(3+4+5)+(1+3)=16$。$k=3$ 得 $(5+5+5+6)+(1+2+4)=28$。$k=4,5$ 只剩相应整列。逐个得到 $(0,4,16,28,24,28)$。",
      "**最小值。** $U=k$ 时取 $y=k,x\\ge k$ 及 $x=k,y>k$。例如 $k=0$ 得 $25+3=28$，$k=1$ 得 $25+5=30$，$k=2$ 得 $(5+5+5+6)+4=25$，$k=3$ 得 $6+6+5=17$。",
      "**和。** $W=k$ 沿 $x+y=k$ 的斜线相加。$k=0,1,2,3$ 时依次为 $0,1+1,3+2+1,5+4+3+1$。$k=4,5$ 时为 $7+5+5+2=19$ 和 $9+6+5+4=24$。最后三项为 $8+5+6=19$、$6+6=12$、$5$。"
    ],
    "answer": "（1）$0.2,\\ \\frac{1}{3}$。其余各分布从 0 起按整数递增排列，以下向量都须除以 100。\n$$\\begin{aligned}\n100p_V&=(0,4,16,28,24,28),\\\\\n100p_U&=(28,30,25,17),\\\\\n100p_W&=(0,2,6,13,19,24,19,12,5).\n\\end{aligned}$$",
    "check": "与书后第 416 页一致。逐格枚举复算，三个向量各自合计 100。利用 $U+V=W$ 还可验算均值 $1.31+3.56=4.87$。",
    "question": "$X$ 的列依次对应 $0,1,2,3,4,5$，$Y$ 的行依次对应 $0,1,2,3$。将联合概率放大 100 倍后所得矩阵为$$\\begin{pmatrix}0&1&3&5&7&9\\\\1&2&4&5&6&8\\\\1&3&5&5&5&6\\\\1&2&4&6&6&5\\end{pmatrix}.$$① 求 $P(X=2\\mid Y=2)$ 及 $P(Y=3\\mid X=0)$。②③④ 分别求 $V=\\max(X,Y)$、$U=\\min(X,Y)$、$W=X+Y$ 的分布律。"
  }
];
