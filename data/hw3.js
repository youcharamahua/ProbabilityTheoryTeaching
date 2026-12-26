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
      "箱内有 $12-2=10$ 只正品、$2$ 只次品。两种方案的第一次抽取都从这 $12$ 只中随机选一只，因此\n$$P(X=0)=\\frac{10}{12},\\qquad P(X=1)=\\frac{2}{12}.$$",
      "记 $p_{ij}=P(X=i,Y=j)$。按抽取顺序使用乘法公式，每格的概率等于第一次抽到相应开关的概率乘以此时第二次抽到相应开关的条件概率，即\n$$p_{ij}=P(X=i)P(Y=j\\mid X=i).$$",
      "① 放回第一只后，箱内仍有 $10$ 只正品、$2$ 只次品。无论第一次抽到哪一种，第二次抽到正品、次品的条件概率分别为 $\\frac{10}{12}$、$\\frac{2}{12}$。",
      "第一次抽到正品时，第二次可能抽到正品，也可能抽到次品。分别计算 $X=0$ 这一列的两个概率，\n$$\\begin{aligned}\np_{00}&=\\frac{10}{12}\\cdot\\frac{10}{12}=\\frac{100}{144}=\\frac{25}{36},\\\\\np_{01}&=\\frac{10}{12}\\cdot\\frac{2}{12}=\\frac{20}{144}=\\frac{5}{36}.\n\\end{aligned}$$",
      "第一次抽到次品时，第一次的概率改为 $\\frac{2}{12}$，第二次的条件概率保持不变。计算 $X=1$ 这一列，\n$$\\begin{aligned}\np_{10}&=\\frac{2}{12}\\cdot\\frac{10}{12}=\\frac{20}{144}=\\frac{5}{36},\\\\\np_{11}&=\\frac{2}{12}\\cdot\\frac{2}{12}=\\frac{4}{144}=\\frac{1}{36}.\n\\end{aligned}$$",
      "以 $Y=0,1$ 为行、$X=0,1$ 为列，把四个概率放入对应位置。放回抽取的联合分布律为\n$$P_{\\text{放回}}=\\frac{1}{144}\n\\begin{pmatrix}10\\cdot10&2\\cdot10\\\\10\\cdot2&2\\cdot2\\end{pmatrix}\n=\\frac{1}{36}\\begin{pmatrix}25&5\\\\5&1\\end{pmatrix}.$$",
      "② 不放回时，若第一只为正品，箱内还剩 $9$ 只正品、$2$ 只次品，共 $11$ 只。第二次从这 $11$ 只中抽取，因此\n$$\\begin{aligned}\np_{00}&=\\frac{10}{12}\\cdot\\frac{9}{11}=\\frac{90}{132}=\\frac{45}{66},\\\\\np_{01}&=\\frac{10}{12}\\cdot\\frac{2}{11}=\\frac{20}{132}=\\frac{10}{66}.\n\\end{aligned}$$",
      "若第一只为次品，箱内还剩 $10$ 只正品、$1$ 只次品，共 $11$ 只。此时第二次抽到次品的条件概率降为 $\\frac{1}{11}$，因此\n$$\\begin{aligned}\np_{10}&=\\frac{2}{12}\\cdot\\frac{10}{11}=\\frac{20}{132}=\\frac{10}{66},\\\\\np_{11}&=\\frac{2}{12}\\cdot\\frac{1}{11}=\\frac{2}{132}=\\frac{1}{66}.\n\\end{aligned}$$",
      "仍以 $Y=0,1$ 为行、$X=0,1$ 为列，将两个条件下算出的概率分别填入第一列和第二列。不放回抽取的联合分布律为\n$$P_{\\text{不放回}}=\\frac{1}{132}\n\\begin{pmatrix}10\\cdot9&2\\cdot10\\\\10\\cdot2&2\\cdot1\\end{pmatrix}\n=\\frac{1}{66}\\begin{pmatrix}45&10\\\\10&1\\end{pmatrix}.$$"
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
      "① 把同色的球也看作各自不同的球。取出的 $4$ 只球不计先后顺序，每组被选中的机会相同，因此全部可能的选法共有\n$$\\binom{7}{4}=\\frac{7\\cdot6\\cdot5\\cdot4}{4\\cdot3\\cdot2\\cdot1}=35\\text{ 组}.$$",
      "若取到 $x$ 只黑球、$y$ 只红球，剩下的 $4-x-y$ 只必须是白球。各色球的取出数都不能超过原有数量，因此 $x,y$ 必须是整数，且满足\n$$0\\le x\\le3,\\qquad 0\\le y\\le2,\\qquad 0\\le4-x-y\\le2.$$",
      "从 $3$ 只黑球中选 $x$ 只，从 $2$ 只红球中选 $y$ 只，再从 $2$ 只白球中选 $4-x-y$ 只。三种选法可以任意搭配，故符合条件时\n$$p_{xy}=P(X=x,Y=y)=\\frac{\\binom{3}{x}\\binom{2}{y}\\binom{2}{4-x-y}}{35}.$$",
      "先算 $Y=0$ 这一行。此时要取 $4-x$ 只白球，白球最多只有 $2$ 只，故 $x=0,1$ 均不可能。其余两格的方案数为\n$$\\begin{aligned}\n35p_{20}&=\\binom{3}{2}\\binom{2}{0}\\binom{2}{2}=3\\cdot1\\cdot1=3,\\\\\n35p_{30}&=\\binom{3}{3}\\binom{2}{0}\\binom{2}{1}=1\\cdot1\\cdot2=2.\n\\end{aligned}$$",
      "再算 $Y=1$ 这一行。此时要取 $3-x$ 只白球，$x=0$ 时白球不够，$x=1,2,3$ 时分别要取 $2,1,0$ 只白球。对应的方案数为\n$$\\begin{aligned}\n35p_{11}&=\\binom{3}{1}\\binom{2}{1}\\binom{2}{2}=3\\cdot2\\cdot1=6,\\\\\n35p_{21}&=\\binom{3}{2}\\binom{2}{1}\\binom{2}{1}=3\\cdot2\\cdot2=12,\\\\\n35p_{31}&=\\binom{3}{3}\\binom{2}{1}\\binom{2}{0}=1\\cdot2\\cdot1=2.\n\\end{aligned}$$",
      "最后算 $Y=2$ 这一行。取出两只红球后只剩两个名额，故 $x=3$ 不可能。$x=0,1,2$ 时分别要取 $2,1,0$ 只白球，对应的方案数为\n$$\\begin{aligned}\n35p_{02}&=\\binom{3}{0}\\binom{2}{2}\\binom{2}{2}=1\\cdot1\\cdot1=1,\\\\\n35p_{12}&=\\binom{3}{1}\\binom{2}{2}\\binom{2}{1}=3\\cdot1\\cdot2=6,\\\\\n35p_{22}&=\\binom{3}{2}\\binom{2}{2}\\binom{2}{0}=3\\cdot1\\cdot1=3.\n\\end{aligned}$$",
      "以 $Y$ 为行、$X$ 为列，不可能出现的格子填 $0$，其余格子填入刚算出的方案数。各行分别有 $5,20,10$ 组，合计 $5+20+10=35$ 组。\n$$\\begin{array}{c|rrrr}\nY\\backslash X&0&1&2&3\\\\\\hline\n0&0&0&3&2\\\\\n1&0&6&12&2\\\\\n2&1&6&3&0\n\\end{array}$$",
      "每组的概率都是 $\\frac{1}{35}$，故将表中每个方案数乘以 $\\frac{1}{35}$，保持行列顺序不变，得到联合分布律\n$$P=\\frac{1}{35}\\begin{pmatrix}0&0&3&2\\\\0&6&12&2\\\\1&6&3&0\\end{pmatrix}.$$",
      "② 求 $P(X>Y)$。当 $Y=0$ 时取 $X=1,2,3$ 三格，当 $Y=1$ 时取 $X=2,3$ 两格，当 $Y=2$ 时只取 $X=3$ 一格。各格互斥，概率相加，\n$$P(X>Y)=\\frac{(0+3+2)+(12+2)+0}{35}=\\frac{19}{35}.$$",
      "求 $P(Y=2X)$。由于 $Y\\le2$，必须有 $2X\\le2$，所以 $X$ 只能取 $0,1$。对应的 $(X,Y)$ 为 $(0,0),(1,2)$，其中前者需要取出 $4$ 只白球，无法实现。因此\n$$P(Y=2X)=p_{00}+p_{12}=\\frac{0+6}{35}=\\frac{6}{35}.$$",
      "求 $P(X+Y=3)$。黑球与红球共取 $3$ 只，白球恰好取 $1$ 只。从 $2$ 只白球中选 $1$ 只，再从 $3+2=5$ 只非白球中选 $3$ 只，因此\n$$P(X+Y=3)=\\frac{\\binom{2}{1}\\binom{5}{3}}{35}\n=\\frac{2\\cdot10}{35}=\\frac{20}{35}=\\frac{4}{7}.$$",
      "求 $P(X<3-Y)$。两边加上 $Y$ 得 $X+Y<3$。由于 $X+Y$ 为整数，故 $X+Y\\le2$。又因白球最多取 $2$ 只，必有 $X+Y\\ge4-2=2$，所以只能是 $X+Y=2$。",
      "此时必须把 $2$ 只白球全部取出，另外 $2$ 只从 $5$ 只非白球中任选。符合条件的选法共有 $\\binom{2}{2}\\binom{5}{2}$ 组，因此\n$$P(X<3-Y)=\\frac{\\binom{2}{2}\\binom{5}{2}}{35}\n=\\frac{1\\cdot10}{35}=\\frac{10}{35}=\\frac{2}{7}.$$"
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
      "① 密度只在矩形 $0<x<2,\\ 2<y<4$ 内非零。矩形内有 $x+y<2+4=6$，故 $6-x-y>0$。利用密度在整个平面上的积分为 $1$，列出\n$$1=k\\int_0^2\\int_2^4(6-x-y)\\,dy\\,dx.$$",
      "先固定 $x$，把 $6-x$ 看作常数，对 $y$ 积分。将上限 $4$ 和下限 $2$ 分别代入原函数，再用上限处的值减去下限处的值，\n$$\\begin{aligned}\n\\int_2^4(6-x-y)\\,dy\n&=\\left[(6-x)y-\\frac{y^2}{2}\\right]_2^4\\\\\n&=(24-4x-8)-(12-2x-2)\\\\\n&=16-4x-10+2x=6-2x.\n\\end{aligned}$$",
      "将内层积分代回归一化条件，对 $x$ 从 $0$ 积到 $2$。由于 $6-2x$ 的原函数为 $6x-x^2$，所以\n$$1=k\\int_0^2(6-2x)\\,dx\n=k[6x-x^2]_0^2=k(12-4)=8k.$$",
      "等式 $8k=1$ 两边同时除以 $8$，得到 $k=\\frac{1}{8}$。这个值为正，满足密度非负的要求。以下各问在矩形内都使用密度 $\\frac{1}{8}(6-x-y)$。",
      "② 将 $X<1,Y<3$ 与原矩形取交集，横向范围缩为 $0<x<1$，纵向范围缩为 $2<y<3$。所求概率为\n$$P(X<1,Y<3)=\\frac{1}{8}\\int_0^1\\int_2^3(6-x-y)\\,dy\\,dx.$$",
      "先对 $y$ 积分。这次上限为 $3$，下限仍为 $2$，将它们代入原函数，\n$$\\begin{aligned}\n\\int_2^3(6-x-y)\\,dy\n&=\\left[(6-x)y-\\frac{y^2}{2}\\right]_2^3\\\\\n&=\\left(18-3x-\\frac{9}{2}\\right)-(12-2x-2)\\\\\n&=8-\\frac{9}{2}-x=\\frac{7}{2}-x.\n\\end{aligned}$$",
      "再对 $x$ 从 $0$ 积到 $1$，分别求常数项与一次项的原函数，并代入上下限，\n$$\\begin{aligned}\nP(X<1,Y<3)\n&=\\frac{1}{8}\\int_0^1\\left(\\frac{7}{2}-x\\right)\\,dx\\\\\n&=\\frac{1}{8}\\left[\\frac{7x}{2}-\\frac{x^2}{2}\\right]_0^1\\\\\n&=\\frac{1}{8}\\left(\\frac{7}{2}-\\frac{1}{2}\\right)\n=\\frac{1}{8}\\cdot3=\\frac{3}{8}.\n\\end{aligned}$$",
      "③ 条件 $X<1.5$ 只限制横坐标，故 $0<x<\\frac{3}{2}$。对每个这样的 $x$，纵坐标仍可从 $2$ 取到 $4$，可以直接使用第①问算出的内层积分，\n$$P(X<1.5)=\\frac{1}{8}\\int_0^{\\frac{3}{2}}(6-2x)\\,dx.$$",
      "把 $x=\\frac{3}{2}$ 和 $x=0$ 代入原函数 $6x-x^2$，先算平方，再将括号内的两项通分，\n$$\\begin{aligned}\nP(X<1.5)\n&=\\frac{1}{8}[6x-x^2]_0^{\\frac{3}{2}}\\\\\n&=\\frac{1}{8}\\left(6\\cdot\\frac{3}{2}-\\frac{9}{4}\\right)\\\\\n&=\\frac{1}{8}\\left(\\frac{36}{4}-\\frac{9}{4}\\right)\n=\\frac{1}{8}\\cdot\\frac{27}{4}=\\frac{27}{32}.\n\\end{aligned}$$",
      "④ 将 $x+y\\le4$ 改写为 $y\\le4-x$。原矩形要求 $y>2$，故要使纵向区间非空，必须有 $4-x>2$，即 $x<2$。结合 $x>0$，横向范围为 $0<x<2$。",
      "在 $0<x<2$ 内有 $2<4-x<4$，故固定 $x$ 后，$y$ 从矩形下沿 $2$ 积到斜线 $4-x$。直线边界的概率为零，积分区域为\n$$P(X+Y\\le4)=\\frac{1}{8}\\int_0^2\\int_2^{4-x}(6-x-y)\\,dy\\,dx.$$",
      "先对 $y$ 积分，把随 $x$ 变化的上限 $4-x$ 整体代入原函数。下限 $2$ 对应的值为 $2(6-x)-2=10-2x$，因此\n$$\\begin{aligned}\n\\int_2^{4-x}(6-x-y)\\,dy\n&=\\left[(6-x)y-\\frac{y^2}{2}\\right]_2^{4-x}\\\\\n&=(6-x)(4-x)-\\frac{(4-x)^2}{2}-(10-2x).\n\\end{aligned}$$",
      "分别展开乘积与平方，注意减去下限处的值时，括号内的两项都要变号。合并常数项、一次项和二次项，\n$$\\begin{aligned}\n&24-10x+x^2-\\frac{16-8x+x^2}{2}-10+2x\\\\\n&=24-10x+x^2-8+4x-\\frac{x^2}{2}-10+2x\\\\\n&=(24-8-10)+(-10+4+2)x+\\frac{x^2}{2}\\\\\n&=6-4x+\\frac{x^2}{2}.\n\\end{aligned}$$",
      "最后对 $x$ 从 $0$ 积到 $2$，其中 $\\frac{x^2}{2}$ 的原函数为 $\\frac{x^3}{6}$。代入上下限并通分，\n$$\\begin{aligned}\nP(X+Y\\le4)\n&=\\frac{1}{8}\\int_0^2\\left(6-4x+\\frac{x^2}{2}\\right)\\,dx\\\\\n&=\\frac{1}{8}\\left[6x-2x^2+\\frac{x^3}{6}\\right]_0^2\\\\\n&=\\frac{1}{8}\\left(12-8+\\frac{8}{6}\\right)\\\\\n&=\\frac{1}{8}\\left(4+\\frac{4}{3}\\right)\n=\\frac{1}{8}\\cdot\\frac{16}{3}=\\frac{2}{3}.\n\\end{aligned}$$"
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
      "① 记 $X$ 的概率密度为 $f_X(x)$。由于 $X,Y$ 相互独立，联合密度可以写成两个边缘密度的乘积，\n$$f(x,y)=f_X(x)f_Y(y).$$",
      "由于 $X,Y$ 均非负，事件 $X<Y$ 对应第一象限内满足 $0\\le x<y$ 的区域。先固定 $y$，则 $x$ 从 $0$ 取到 $y$，而 $y$ 可以从 $0$ 取到无穷大。",
      "在上述区域上对联合密度积分。计算内层积分时，$f_Y(y)$ 与积分变量 $x$ 无关，可以提到内层积分号外，\n$$\\begin{aligned}\nP(X<Y)\n&=\\int_0^\\infty\\int_0^y f_X(x)f_Y(y)\\,dx\\,dy\\\\\n&=\\int_0^\\infty f_Y(y)\\left(\\int_0^y f_X(x)\\,dx\\right)dy.\n\\end{aligned}$$",
      "因为 $X$ 非负，负半轴上的概率为零。又因为 $X$ 是连续型随机变量，对固定的 $y$ 有 $P(X=y)=0$。所以当 $y\\ge0$ 时，\n$$\\int_0^y f_X(x)\\,dx=P(0\\le X<y)=P(X\\le y)=F_X(y).$$",
      "将括号中的积分换成 $F_X(y)$。积分变量的字母不影响积分值，把 $y$ 改记为 $t$，便证明了\n$$P(X<Y)=\\int_0^\\infty F_X(y)f_Y(y)\\,dy\n=\\int_0^\\infty F_X(t)f_Y(t)\\,dt.$$",
      "② 先求 $X$ 的分布函数。对 $t>0$，将给定密度从 $0$ 积到 $t$。由于 $-e^{-\\lambda_1x}$ 的导数为 $\\lambda_1e^{-\\lambda_1x}$，所以\n$$F_X(t)=\\int_0^t\\lambda_1e^{-\\lambda_1x}\\,dx\n=[-e^{-\\lambda_1x}]_0^t\n=-e^{-\\lambda_1t}+1=1-e^{-\\lambda_1t}.$$",
      "将 $F_X(t)$ 和 $f_Y(t)=\\lambda_2e^{-\\lambda_2t}$ 代入第①问的公式。展开乘积时，两个指数函数相乘，指数相加，\n$$\\begin{aligned}\nP(X<Y)\n&=\\int_0^\\infty(1-e^{-\\lambda_1t})\\lambda_2e^{-\\lambda_2t}\\,dt\\\\\n&=\\int_0^\\infty\\left[\\lambda_2e^{-\\lambda_2t}\n-\\lambda_2e^{-(\\lambda_1+\\lambda_2)t}\\right]dt.\n\\end{aligned}$$",
      "先计算第一项。由于 $\\lambda_2>0$，当 $t\\to\\infty$ 时 $e^{-\\lambda_2t}\\to0$，在下限 $t=0$ 处指数函数的值为 $1$，故\n$$\\int_0^\\infty\\lambda_2e^{-\\lambda_2t}\\,dt\n=[-e^{-\\lambda_2t}]_0^\\infty=0-(-1)=1.$$",
      "再计算第二项。指数中 $t$ 的系数为 $-(\\lambda_1+\\lambda_2)$，求原函数时要除以这个系数。由于 $\\lambda_1+\\lambda_2>0$，上限处的指数函数趋于零，\n$$\\begin{aligned}\n\\int_0^\\infty\\lambda_2e^{-(\\lambda_1+\\lambda_2)t}\\,dt\n&=\\left[-\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\ne^{-(\\lambda_1+\\lambda_2)t}\\right]_0^\\infty\\\\\n&=0-\\left(-\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\right)\n=\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}.\n\\end{aligned}$$",
      "将两项积分相减，把 $1$ 写成分子、分母均为 $\\lambda_1+\\lambda_2$ 的分数，再合并分子，\n$$\\begin{aligned}\nP(X<Y)\n&=1-\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\\\\n&=\\frac{\\lambda_1+\\lambda_2}{\\lambda_1+\\lambda_2}\n-\\frac{\\lambda_2}{\\lambda_1+\\lambda_2}\\\\\n&=\\frac{\\lambda_1+\\lambda_2-\\lambda_2}{\\lambda_1+\\lambda_2}\n=\\frac{\\lambda_1}{\\lambda_1+\\lambda_2}.\n\\end{aligned}$$"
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
      "联合分布函数 $F(x,y)=P(X\\le x,Y\\le y)$ 同时限制两个变量。固定 $x$，让 $y$ 趋于正无穷，事件 $\\{X\\le x,Y\\le y\\}$ 逐渐扩大到 $\\{X\\le x\\}$，所以\n$$F_X(x)=P(X\\le x)=\\lim_{y\\to\\infty}F(x,y).$$",
      "当 $x>0$ 时，取充分大的 $y$ 就可以使用题中第一段表达式。把 $e^{-(x+y)}$ 写成 $e^{-x}e^{-y}$，其中 $e^{-x}$ 为常数，而 $e^{-y}\\to0$，故\n$$\\begin{aligned}\nF_X(x)\n&=\\lim_{y\\to\\infty}(1-e^{-x}-e^{-y}+e^{-x}e^{-y})\\\\\n&=1-e^{-x}-0+e^{-x}\\cdot0=1-e^{-x}.\n\\end{aligned}$$",
      "当 $x\\le0$ 时，无论 $y$ 取多大，都不满足 $x>0,y>0$，所以 $F(x,y)$ 始终为 $0$，其极限也为 $0$。合并两种情况，\n$$F_X(x)=\\begin{cases}\n1-e^{-x},&x>0,\\\\\n0,&x\\le0.\n\\end{cases}$$",
      "求 $Y$ 的分布函数时，固定 $y$，让 $x$ 趋于正无穷，使事件 $\\{X\\le x,Y\\le y\\}$ 逐渐扩大到 $\\{Y\\le y\\}$。因此\n$$F_Y(y)=P(Y\\le y)=\\lim_{x\\to\\infty}F(x,y).$$",
      "当 $y>0$ 时，$e^{-y}$ 是常数。当 $x\\to\\infty$ 时，$e^{-x}\\to0$，含有因子 $e^{-x}$ 的两项都趋于零，因此\n$$\\begin{aligned}\nF_Y(y)\n&=\\lim_{x\\to\\infty}(1-e^{-x}-e^{-y}+e^{-x}e^{-y})\\\\\n&=1-0-e^{-y}+0\\cdot e^{-y}=1-e^{-y}.\n\\end{aligned}$$",
      "当 $y\\le0$ 时，对任意 $x$ 都有 $F(x,y)=0$，故 $F_Y(y)=0$。将两个边缘分布函数的自变量统一记为 $t$，可见它们具有相同的表达式，\n$$F_X(t)=F_Y(t)=\\begin{cases}\n1-e^{-t},&t>0,\\\\\n0,&t\\le0.\n\\end{cases}$$"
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
      "每次投掷有正面 $\\mathrm H$、反面 $\\mathrm T$ 两种结果，三次共形成 $2^3=8$ 个序列。硬币公平且各次投掷独立，所以每个序列的概率都是\n$$\\frac{1}{2}\\cdot\\frac{1}{2}\\cdot\\frac{1}{2}=\\frac{1}{8}.$$",
      "令 $I$ 表示第三次是否出现正面，正面时 $I=1$，反面时 $I=0$。由于 $Y=X+I$，当 $X=i$ 时，$Y$ 只能取 $i$ 或 $i+1$，其余组合的联合概率均为零。",
      "固定 $X=i$，需要从前两次投掷中选出 $i$ 个位置放正面，共有 $\\binom{2}{i}$ 种排法。当 $i=0,1,2$ 时，排法数分别为 $\\binom{2}{0}=1,\\binom{2}{1}=2,\\binom{2}{2}=1$。",
      "若 $Y=i$，第三次必须为反面。若 $Y=i+1$，第三次必须为正面。两种情形下，第三次的结果都已确定，故每个允许的组合都对应 $\\binom{2}{i}$ 个序列，\n$$p_{ij}=P(X=i,Y=j)=\n\\begin{cases}\n\\frac{\\binom{2}{i}}{8},&i=0,1,2,\\quad j=i\\text{ 或 }i+1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "按 $Y$ 排行、$X$ 排列。以 $Y=1$ 这一行为例，$\\mathrm{TTH}$ 的前两次均为反面，计入 $X=0$。$\\mathrm{HTT},\\mathrm{THT}$ 的前两次各有一个正面，计入 $X=1$，故这一行的序列数为 $1,2,0$。",
      "当 $Y=0$ 时，只有 $\\mathrm{TTT}$，对应 $X=0$。当 $Y=2$ 时，$\\mathrm{HTH},\\mathrm{THH}$ 对应 $X=1$，$\\mathrm{HHT}$ 对应 $X=2$。当 $Y=3$ 时，只有 $\\mathrm{HHH}$，对应 $X=2$。",
      "将各格的序列数填入表中，并分别求行和与列和。因为每个序列的概率均为 $\\frac{1}{8}$，表中各格的序列数正好等于 $8p_{ij}$。\n$$\\begin{array}{c|rrr|r}\n8p_{ij}&X=0&1&2&\\text{行和}\\\\\\hline\nY=0&1&0&0&1\\\\\n1&1&2&0&3\\\\\n2&0&2&1&3\\\\\n3&0&0&1&1\\\\\\hline\n\\text{列和}&2&4&2&8\n\\end{array}$$",
      "将表中间的每个序列数除以 $8$，就得到 $(X,Y)$ 的联合分布律。行依次对应 $Y=0,1,2,3$，列依次对应 $X=0,1,2$，\n$$P=\\frac{1}{8}\\begin{pmatrix}\n1&0&0\\\\\n1&2&0\\\\\n0&2&1\\\\\n0&0&1\n\\end{pmatrix}.$$",
      "求 $X$ 的边缘分布时，固定一列，将 $Y$ 的所有可能取值对应的概率相加。按 $X=0,1,2$ 的顺序分别计算，\n$$\\begin{aligned}\nP(X=0)&=\\frac{1+1+0+0}{8}=\\frac{2}{8}=\\frac{1}{4},\\\\\nP(X=1)&=\\frac{0+2+2+0}{8}=\\frac{4}{8}=\\frac{1}{2},\\\\\nP(X=2)&=\\frac{0+0+1+1}{8}=\\frac{2}{8}=\\frac{1}{4}.\n\\end{aligned}$$",
      "求 $Y$ 的边缘分布时，固定一行，将 $X$ 的所有可能取值对应的概率相加。按 $Y=0,1,2,3$ 的顺序分别计算，\n$$\\begin{aligned}\nP(Y=0)&=\\frac{1+0+0}{8}=\\frac{1}{8},\\\\\nP(Y=1)&=\\frac{1+2+0}{8}=\\frac{3}{8},\\\\\nP(Y=2)&=\\frac{0+2+1}{8}=\\frac{3}{8},\\\\\nP(Y=3)&=\\frac{0+0+1}{8}=\\frac{1}{8}.\n\\end{aligned}$$",
      "因此 $X$ 的边缘分布为 $\\frac{(1,2,1)}{4}$，符合 $b(2,\\frac{1}{2})$。$Y$ 的边缘分布为 $\\frac{(1,3,3,1)}{8}$，符合 $b(3,\\frac{1}{2})$。两者共享前两次投掷结果，不能将这两个边缘分布直接相乘求联合分布律。"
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
      "先求 $X$ 的边缘密度。固定 $x$，由 $0\\le y\\le x\\le1$ 可知，只有 $0\\le x\\le1$ 时才有符合条件的 $y$，且 $y$ 的下限为 $0$、上限为 $x$。因此\n$$f_X(x)=\\int_0^x4.8y(2-x)\\,dy,\\qquad 0\\le x\\le1.$$",
      "对 $y$ 积分时，$4.8(2-x)$ 是常数，可以提到积分号外。利用 $y$ 的原函数 $\\frac{y^2}{2}$，代入上下限，\n$$\\begin{aligned}\nf_X(x)&=4.8(2-x)\\int_0^x y\\,dy\\\\\n&=4.8(2-x)\\left[\\frac{y^2}{2}\\right]_0^x\\\\\n&=4.8(2-x)\\cdot\\frac{x^2}{2}\n=2.4(2-x)x^2.\n\\end{aligned}$$",
      "当 $x<0$ 或 $x>1$ 时，对任意 $y$ 都有 $f(x,y)=0$，故此时 $f_X(x)=0$。合并区间内外的结果，\n$$f_X(x)=\\begin{cases}\n2.4(2-x)x^2,&0\\le x\\le1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "再求 $Y$ 的边缘密度。固定 $y$，由 $0\\le y\\le x\\le1$ 可知 $0\\le y\\le1$。此时 $x$ 至少要达到 $y$，最大可取 $1$，所以\n$$f_Y(y)=\\int_y^1 4.8y(2-x)\\,dx,\\qquad 0\\le y\\le1.$$",
      "对 $x$ 积分时，$4.8y$ 是常数。分别对 $2$ 和 $-x$ 求原函数，再将上限 $1$ 与下限 $y$ 代入，\n$$\\begin{aligned}\nf_Y(y)\n&=4.8y\\left[2x-\\frac{x^2}{2}\\right]_y^1\\\\\n&=4.8y\\left[\\left(2-\\frac{1}{2}\\right)\n-\\left(2y-\\frac{y^2}{2}\\right)\\right]\\\\\n&=4.8y\\left(\\frac{3}{2}-2y+\\frac{y^2}{2}\\right).\n\\end{aligned}$$",
      "把括号中的 $-2y$ 写成 $-\\frac{4y}{2}$，使三项具有相同的分母。提出公因子 $\\frac{1}{2}$，与外面的 $4.8$ 相乘，\n$$f_Y(y)=4.8y\\cdot\\frac{3-4y+y^2}{2}\n=2.4y(3-4y+y^2).$$",
      "当 $y<0$ 或 $y>1$ 时，不存在满足 $0\\le y\\le x\\le1$ 的 $x$，所以积分为零。将这部分也写入分段表达式，\n$$f_Y(y)=\\begin{cases}\n2.4y(3-4y+y^2),&0\\le y\\le1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$"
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
      "先求 $X$ 的边缘密度。固定 $x>0$，由 $0<x<y$ 可知 $y$ 必须大于 $x$，没有有限的上界。由于其余位置的联合密度为零，故\n$$f_X(x)=\\int_{-\\infty}^{\\infty}f(x,y)\\,dy\n=\\int_x^\\infty e^{-y}\\,dy.$$",
      "$e^{-y}$ 关于 $y$ 的原函数为 $-e^{-y}$。先把积分上限写成有限的 $b$，再令 $b\\to\\infty$，利用 $e^{-b}\\to0$，得到\n$$\\begin{aligned}\nf_X(x)&=\\lim_{b\\to\\infty}[-e^{-y}]_x^b\\\\\n&=\\lim_{b\\to\\infty}(-e^{-b}+e^{-x})\n=0+e^{-x}=e^{-x}.\n\\end{aligned}$$",
      "若 $x\\le0$，则无论 $y$ 取何值，都不满足 $0<x<y$，所以联合密度沿这条竖线处处为零。合并两种情况，\n$$f_X(x)=\\begin{cases}\ne^{-x},&x>0,\\\\\n0,&x\\le0.\n\\end{cases}$$",
      "再求 $Y$ 的边缘密度。固定 $y>0$，由 $0<x<y$ 可知 $x$ 只能在 $0$ 与 $y$ 之间变化，因此应对 $x$ 从 $0$ 积到 $y$，\n$$f_Y(y)=\\int_{-\\infty}^{\\infty}f(x,y)\\,dx\n=\\int_0^y e^{-y}\\,dx.$$",
      "对 $x$ 积分时，$e^{-y}$ 与 $x$ 无关，可以作为常数提出。剩下的积分恰好等于区间 $(0,y)$ 的长度，\n$$f_Y(y)=e^{-y}\\int_0^y1\\,dx\n=e^{-y}[x]_0^y=e^{-y}(y-0)=ye^{-y}.$$",
      "若 $y\\le0$，则不可能同时满足 $x>0$ 和 $x<y$，所以此时 $f_Y(y)=0$。将正半轴与非正半轴上的结果合并，\n$$f_Y(y)=\\begin{cases}\nye^{-y},&y>0,\\\\\n0,&y\\le0.\n\\end{cases}$$"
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
      "① 先固定 $x$，对 $y$ 积分。要使 $x^2\\le y\\le1$ 中至少有一个可取的 $y$，必须有 $x^2\\le1$，即 $-1\\le x\\le1$。在这个区间外，$f_X(x)=0$。",
      "当 $-1\\le x\\le1$ 时，$y$ 的下限是 $x^2$，上限是 $1$。对 $y$ 积分时，$cx^2$ 是常数，故\n$$f_X(x)=\\int_{x^2}^1cx^2y\\,dy=cx^2\\left[\\frac{y^2}{2}\\right]_{x^2}^1\n=\\frac{c}{2}x^2\\bigl[1-(x^2)^2\\bigr]\n=\\frac{c}{2}x^2(1-x^4).$$",
      "联合密度在整个平面上的积分应为 $1$。前面已经对 $y$ 积过分，再对 $x$ 积分，就有\n$$1=\\int_{-1}^1f_X(x)\\,dx\n=\\frac{c}{2}\\int_{-1}^1(x^2-x^6)\\,dx.$$",
      "因为 $x^2-x^6$ 是偶函数，区间 $[-1,0]$ 与 $[0,1]$ 上的积分相等。把右半段的积分乘以 $2$，恰好抵消系数中的 $2$，于是\n$$1=\\frac{c}{2}\\cdot2\\int_0^1(x^2-x^6)\\,dx\n=c\\left[\\frac{x^3}{3}-\\frac{x^7}{7}\\right]_0^1.$$",
      "代入上下限并通分，得到\n$$1=c\\left(\\frac{1}{3}-\\frac{1}{7}\\right)\n=c\\left(\\frac{7}{21}-\\frac{3}{21}\\right)\n=\\frac{4c}{21},\\qquad c=\\frac{21}{4}.$$",
      "这个 $c$ 为正，区域内又有 $y\\ge x^2\\ge0$，所以 $cx^2y\\ge0$。非负性和总积分为 $1$ 两个条件都满足，联合密度合法。",
      "② 将 $c=\\frac{21}{4}$ 代回第一问算出的 $f_X(x)$，其中 $\\frac{c}{2}=\\frac{21}{4}\\cdot\\frac{1}{2}=\\frac{21}{8}$，故\n$$f_X(x)=\\begin{cases}\n\\frac{21}{8}x^2(1-x^4),&-1\\le x\\le1,\\\\\n0,&\\text{其余 }x.\n\\end{cases}$$",
      "求 $f_Y(y)$ 时改为固定 $y$。因为 $0\\le x^2\\le y\\le1$，所以 $0\\le y\\le1$。对这样的 $y$，由 $x^2\\le y$ 得 $-\\sqrt y\\le x\\le\\sqrt y$，负半轴上的部分也要计入。",
      "对 $x$ 积分时，$cy$ 是常数。把左右两个端点分别代入 $x^2$ 的原函数，得到\n$$\\begin{aligned}\nf_Y(y)&=cy\\int_{-\\sqrt y}^{\\sqrt y}x^2\\,dx\n=cy\\left[\\frac{x^3}{3}\\right]_{-\\sqrt y}^{\\sqrt y}\\\\\n&=\\frac{cy}{3}\\bigl[(\\sqrt y)^3-(-\\sqrt y)^3\\bigr]\n=\\frac{cy}{3}\\cdot2y^{\\frac{3}{2}}\n=\\frac{2c}{3}y^{\\frac{5}{2}}.\n\\end{aligned}$$",
      "代入 $c=\\frac{21}{4}$，系数为 $\\frac{2c}{3}=\\frac{2}{3}\\cdot\\frac{21}{4}=\\frac{7}{2}$。在 $[0,1]$ 外，横线与区域没有交点，因此\n$$f_Y(y)=\\begin{cases}\n\\frac{7}{2}y^{\\frac{5}{2}},&0\\le y\\le1,\\\\\n0,&\\text{其余 }y.\n\\end{cases}$$",
      "用 $f_Y$ 的总积分核对横向积分是否遗漏了部分区域。因为 $y^{\\frac{5}{2}}$ 的原函数为 $\\frac{2}{7}y^{\\frac{7}{2}}$，所以\n$$\\int_0^1\\frac{7}{2}y^{\\frac{5}{2}}\\,dy\n=\\frac{7}{2}\\left[\\frac{2}{7}y^{\\frac{7}{2}}\\right]_0^1\n=\\frac{7}{2}\\cdot\\frac{2}{7}(1-0)=1.$$"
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
      "① 矩阵的列对应 $X$，行对应 $Y$，每格中的整数都要乘以 $\\frac{1}{100}$。固定 $X=x$ 后，五种 $Y$ 的取值互不相容，又包含全部可能，所以 $P(X=x)$ 等于第 $x$ 个取值所对应的列的概率之和。",
      "先算第一列。$X=51$ 时，$Y$ 从 $51$ 到 $55$ 的五个联合概率依次为 $0.06,0.07,0.05,0.05,0.05$，因此\n$$P(X=51)=0.06+0.07+0.05+0.05+0.05\n=\\frac{28}{100}=0.28.$$",
      "其余四列也分别从上往下相加。各格的分母都是 $100$，可以先把分子相加，再除以 $100$，得到\n$$\\begin{aligned}\nP(X=52)&=\\frac{5+5+10+2+6}{100}=\\frac{28}{100}=0.28,\\\\\nP(X=53)&=\\frac{5+1+10+1+5}{100}=\\frac{22}{100}=0.22,\\\\\nP(X=54)&=\\frac{1+1+5+1+1}{100}=\\frac{9}{100}=0.09,\\\\\nP(X=55)&=\\frac{1+1+5+3+3}{100}=\\frac{13}{100}=0.13.\n\\end{aligned}$$",
      "求 $Y$ 的边缘分布时，固定一行，把五种 $X$ 的取值对应的概率相加。例如第一行对应 $Y=51$，故\n$$P(Y=51)=0.06+0.05+0.05+0.01+0.01\n=\\frac{18}{100}=0.18.$$",
      "从第二行到第五行，分别把同一行中的五个分子相加，得到其余四个取值的概率\n$$\\begin{aligned}\nP(Y=52)&=\\frac{7+5+1+1+1}{100}=\\frac{15}{100}=0.15,\\\\\nP(Y=53)&=\\frac{5+10+10+5+5}{100}=\\frac{35}{100}=0.35,\\\\\nP(Y=54)&=\\frac{5+2+1+1+3}{100}=\\frac{12}{100}=0.12,\\\\\nP(Y=55)&=\\frac{5+6+5+1+3}{100}=\\frac{20}{100}=0.20.\n\\end{aligned}$$",
      "按 $51,52,53,54,55$ 的顺序排列，两个月的边缘分布律分别为\n$$p_X=\\frac{(28,28,22,9,13)}{100},\\qquad\np_Y=\\frac{(18,15,35,12,20)}{100}.$$",
      "② 已知 $X=51$，只保留矩阵第一列。这一列的总概率为 $P(X=51)=0.28>0$，因此可以把每格的联合概率除以 $0.28$，使这一列的条件概率之和为 $1$。",
      "例如 $Y=52$ 对应第一列第二行，该格的联合概率为 $0.07$。代入条件概率公式并约分，得到\n$$P(Y=52\\mid X=51)\n=\\frac{P(X=51,Y=52)}{P(X=51)}\n=\\frac{0.07}{0.28}\n=\\frac{7}{28}=\\frac{1}{4}.$$",
      "第一列各格的分子依次为 $6,7,5,5,5$。若某格的分子为 $a$，则该格的条件概率为 $\\frac{a}{100}\\cdot\\frac{100}{28}=\\frac{a}{28}$。因此按原取值顺序有\n$$p_{Y\\mid X=51}=\\frac{(6,7,5,5,5)}{28}.$$",
      "核对三组概率的总和。两组边缘分布的分子之和分别为 $28+28+22+9+13=100$ 和 $18+15+35+12+20=100$，条件分布的分子之和为 $6+7+5+5+5=28$，都与各自的分母相等。"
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
      "① 固定总人数 $X=n$ 后，男婴数 $Y$ 只能取 $0,1,\\ldots,n$。将这些互不相容的情形的概率相加，得到\n$$P(X=n)=\\sum_{m=0}^nP(X=n,Y=m)\n=\\sum_{m=0}^n\\frac{e^{-14}(7.14)^m(6.86)^{n-m}}{m!(n-m)!}.$$",
      "为了使用二项式定理，把每项的分子、分母同时乘以 $n!$。根据组合数的定义，\n$$\\frac{1}{m!(n-m)!}\n=\\frac{1}{n!}\\cdot\\frac{n!}{m!(n-m)!}\n=\\frac{1}{n!}\\binom{n}{m}.$$",
      "把与 $m$ 无关的因子 $\\frac{e^{-14}}{n!}$ 提到求和号外。剩下的和正是 $(7.14+6.86)^n$ 的二项展开式，因此\n$$\\begin{aligned}\nP(X=n)&=\\frac{e^{-14}}{n!}\\sum_{m=0}^n\\binom{n}{m}(7.14)^m(6.86)^{n-m}\\\\\n&=\\frac{e^{-14}}{n!}(7.14+6.86)^n\n=e^{-14}\\frac{14^n}{n!},\\qquad n=0,1,\\ldots\n\\end{aligned}$$",
      "这正是参数为 $14$ 的泊松分布律，故 $X\\sim\\pi(14)$。再固定男婴数 $Y=m$，此时总人数至少为 $m$，没有固定的上界，所以应从 $n=m$ 起一直加到无穷。",
      "在对 $n$ 求和时，$\\frac{e^{-14}(7.14)^m}{m!}$ 不随 $n$ 改变，把它提到求和号外，得到\n$$\\begin{aligned}\nP(Y=m)&=\\sum_{n=m}^{\\infty}P(X=n,Y=m)\\\\\n&=\\frac{e^{-14}(7.14)^m}{m!}\n\\sum_{n=m}^{\\infty}\\frac{(6.86)^{n-m}}{(n-m)!}.\n\\end{aligned}$$",
      "令女婴数 $j=n-m$。当 $n=m,m+1,\\ldots$ 时，$j=0,1,\\ldots$。利用指数函数的幂级数展开式，求和部分等于\n$$\\sum_{n=m}^{\\infty}\\frac{(6.86)^{n-m}}{(n-m)!}\n=\\sum_{j=0}^{\\infty}\\frac{(6.86)^j}{j!}=e^{6.86}.$$",
      "把这个和代回去，利用同底数幂相乘时指数相加，得到\n$$P(Y=m)=\\frac{e^{-14}(7.14)^m}{m!}e^{6.86}\n=e^{-14+6.86}\\frac{(7.14)^m}{m!}\n=e^{-7.14}\\frac{(7.14)^m}{m!},\\qquad m=0,1,\\ldots$$",
      "因此 $Y\\sim\\pi(7.14)$。两个边缘分布在非负整数处的概率都大于 $0$，所以第二问中给定任意非负整数 $m$ 或 $n$ 时，都可以使用条件概率公式。",
      "② 先求给定 $Y=m$ 时 $X$ 的分布。若 $n<m$，总人数少于男婴数，条件概率为 $0$。若 $n\\ge m$，将联合概率除以 $P(Y=m)$，即\n$$\\begin{aligned}\nP(X=n\\mid Y=m)\n&=\\frac{P(X=n,Y=m)}{P(Y=m)}\\\\\n&=\\frac{e^{-14}(7.14)^m(6.86)^{n-m}}{m!(n-m)!}\n\\cdot\\frac{m!}{e^{-7.14}(7.14)^m}.\n\\end{aligned}$$",
      "约去分子、分母中的 $m!$ 和 $(7.14)^m$，再用 $\\frac{e^{-14}}{e^{-7.14}}=e^{-14+7.14}=e^{-6.86}$，得到\n$$P(X=n\\mid Y=m)=e^{-6.86}\\frac{(6.86)^{n-m}}{(n-m)!},\n\\qquad n=m,m+1,\\ldots$$",
      "令 $j=n-m$，则给定 $Y=m$ 时，\n$$P(X-m=j\\mid Y=m)=e^{-6.86}\\frac{(6.86)^j}{j!},\\qquad j=0,1,\\ldots$$",
      "这说明给定 $Y=m$ 后，女婴数 $X-m\\sim\\pi(6.86)$。总人数 $X$ 等于已知的男婴数 $m$ 加上这个服从泊松分布的女婴数。",
      "再求给定 $X=n$ 时 $Y$ 的分布。此时 $0\\le m\\le n$，用联合概率除以第一问求出的 $P(X=n)$，得到\n$$\\begin{aligned}\nP(Y=m\\mid X=n)\n&=\\frac{P(X=n,Y=m)}{P(X=n)}\\\\\n&=\\frac{e^{-14}(7.14)^m(6.86)^{n-m}}{m!(n-m)!}\n\\cdot\\frac{n!}{e^{-14}14^n}.\n\\end{aligned}$$",
      "约去 $e^{-14}$，把阶乘部分写成 $\\binom{n}{m}$。又因为 $14^n=14^m14^{n-m}$，所以两个幂可以分别与分母中对应的幂相除，得到\n$$\\begin{aligned}\nP(Y=m\\mid X=n)\n&=\\frac{n!}{m!(n-m)!}\\cdot\n\\frac{(7.14)^m(6.86)^{n-m}}{14^m14^{n-m}}\\\\\n&=\\binom{n}{m}\\left(\\frac{7.14}{14}\\right)^m\n\\left(\\frac{6.86}{14}\\right)^{n-m}.\n\\end{aligned}$$",
      "因为 $\\frac{7.14}{14}=0.51$，$\\frac{6.86}{14}=0.49=1-0.51$，所以\n$$P(Y=m\\mid X=n)=\\binom{n}{m}0.51^m0.49^{n-m},\n\\qquad m=0,1,\\ldots,n.$$",
      "这个概率与二项分布的分布律一致，因此给定 $X=n$ 时，$Y\\sim b(n,0.51)$。与前一种条件分布不同，这里的男婴数有上界 $n$。",
      "③ 总人数为 $20$ 时，把上式中的 $n$ 全部换成 $20$。男婴数最多为 $20$，对应的女婴数为 $20-m$，故\n$$P(Y=m\\mid X=20)=\n\\begin{cases}\n\\binom{20}{m}0.51^m0.49^{20-m},&m=0,1,\\ldots,20,\\\\\n0,&\\text{其余 }m.\n\\end{cases}$$",
      "核对第三问的概率和。由二项式定理，\n$$\\sum_{m=0}^{20}\\binom{20}{m}0.51^m0.49^{20-m}\n=(0.51+0.49)^{20}=1.$$",
      "以上各分布均只在所列整数范围内取相应的概率，范围外的概率为 $0$。特别地，给定 $Y=m$ 时要从 $n=m$ 起算，给定 $X=n$ 时只算到 $m=n$。"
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
      "第一步从 $1,2,3,4$ 中等概率选一个整数，共有四种可能。对 $i=1,2,3,4$，都有 $P(X=i)=\\frac{1}{4}>0$，因此可以分别求给定 $X=i$ 时的条件分布。",
      "已知第一步选中了 $i$，第二步可选的正整数为 $1,2,\\ldots,i$，共 $i$ 个。它们等可能，概率之和为 $1$，所以每个数被选中的条件概率都是 $\\frac{1}{i}$。",
      "再用联合分布核算。要使 $X=i,Y=k$ 同时发生，第一步要选中 $i$，第二步还要从这 $i$ 个整数中选中 $k$。当 $1\\le k\\le i$ 时，按乘法公式有\n$$P(X=i,Y=k)=\\frac{1}{4}\\cdot\\frac{1}{i}=\\frac{1}{4i}.$$",
      "若 $k$ 不是 $1,\\ldots,i$ 中的整数，第二步就不可能选中它，联合概率为 $0$。对允许的 $k$，用联合概率除以第一步选中 $i$ 的概率，得到\n$$P(Y=k\\mid X=i)\n=\\frac{P(X=i,Y=k)}{P(X=i)}\n=\\frac{1}{4i}\\cdot4=\\frac{1}{i}.$$",
      "按 $k=1,2,3,4$ 的顺序，把每一列的联合概率都除以 $\\frac{1}{4}$。第 $i$ 列只有前 $i$ 个位置非零，四个条件分布分别为\n$$\\begin{aligned}\ni=1&:\\quad (1,0,0,0),\\\\\ni=2&:\\quad \\left(\\frac{1}{2},\\frac{1}{2},0,0\\right),\\\\\ni=3&:\\quad \\left(\\frac{1}{3},\\frac{1}{3},\\frac{1}{3},0\\right),\\\\\ni=4&:\\quad \\left(\\frac{1}{4},\\frac{1}{4},\\frac{1}{4},\\frac{1}{4}\\right).\n\\end{aligned}$$",
      "统一写成分段形式，对 $i=1,2,3,4$ 有\n$$P(Y=k\\mid X=i)=\n\\begin{cases}\n\\frac{1}{i},&k=1,\\ldots,i,\\\\\n0,&\\text{其余 }k.\n\\end{cases}$$",
      "每个条件分布恰有 $i$ 个非零概率，且每个都等于 $\\frac{1}{i}$，所以概率之和为 $i\\cdot\\frac{1}{i}=1$。"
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
      "① 固定 $Y=y$，由第 $9$ 题知 $f_Y(y)=\\frac{7}{2}y^{\\frac{5}{2}}$，在 $0<y\\le1$ 时为正。此时 $x^2\\le y$ 等价于 $-\\sqrt y\\le x\\le\\sqrt y$。",
      "在这段区间内，用联合密度除以 $Y$ 的边缘密度。把除以边缘密度改写为乘以它的倒数，得到\n$$\\begin{aligned}\nf_{X\\mid Y}(x\\mid y)\n&=\\frac{f(x,y)}{f_Y(y)}\n=\\frac{21}{4}x^2y\\cdot\\frac{2}{7y^{\\frac{5}{2}}}\\\\\n&=\\frac{21\\cdot2}{4\\cdot7}x^2\\cdot\\frac{y}{y^{\\frac{5}{2}}}\n=\\frac{3}{2}x^2\\cdot\\frac{1}{y^{\\frac{3}{2}}}.\n\\end{aligned}$$",
      "连续型密度在区间端点处的取值不影响积分，以下把端点处的密度取为 $0$。因此对 $0<y\\le1$，\n$$f_{X\\mid Y}(x\\mid y)=\n\\begin{cases}\n\\frac{3x^2}{2y^{\\frac{3}{2}}},&|x|<\\sqrt y,\\\\\n0,&\\text{其余 }x.\n\\end{cases}$$",
      "代入 $y=\\frac{1}{2}$，区间端点的绝对值为 $\\sqrt{\\frac{1}{2}}=\\frac{1}{\\sqrt2}$。分母中的幂可以拆成\n$$\\left(\\frac{1}{2}\\right)^{\\frac{3}{2}}\n=\\frac{1}{2}\\sqrt{\\frac{1}{2}}\n=\\frac{1}{2\\sqrt2}.$$",
      "此时 $2y^{\\frac{3}{2}}=2\\cdot\\frac{1}{2\\sqrt2}=\\frac{1}{\\sqrt2}$，所以区间内的密度为 $3x^2\\cdot\\sqrt2$。写出完整的条件密度为\n$$f_{X\\mid Y}\\left(x\\mid\\frac{1}{2}\\right)=\n\\begin{cases}\n3\\sqrt2\\,x^2,&|x|<\\frac{1}{\\sqrt2},\\\\\n0,&\\text{其余 }x.\n\\end{cases}$$",
      "② 固定 $X=x$，由第 $9$ 题知 $f_X(x)=\\frac{21}{8}x^2(1-x^4)$。要使它为正，既要有 $x^2>0$，又要有 $1-x^4>0$，所以可以直接求密度比的范围为 $0<|x|<1$。",
      "对这样的 $x$，由联合密度的非零区域可知 $y$ 在 $x^2$ 与 $1$ 之间。区间内用联合密度除以 $f_X(x)$，约去非零因子 $21x^2$，得到\n$$\\begin{aligned}\nf_{Y\\mid X}(y\\mid x)\n&=\\frac{f(x,y)}{f_X(x)}\n=\\frac{21}{4}x^2y\\cdot\\frac{8}{21x^2(1-x^4)}\\\\\n&=\\frac{8}{4}\\cdot\\frac{y}{1-x^4}\n=\\frac{2y}{1-x^4}.\n\\end{aligned}$$",
      "在 $x^2<y<1$ 以外，条件密度取 $0$。因此对 $0<|x|<1$，\n$$f_{Y\\mid X}(y\\mid x)=\n\\begin{cases}\n\\frac{2y}{1-x^4},&x^2<y<1,\\\\\n0,&\\text{其余 }y.\n\\end{cases}$$",
      "特别要注意 $f_X(0)=0$，在 $x=0$ 处不能直接相除。若将上式按 $x$ 连续延拓到 $0$，可选 $0<y<1$ 上的密度为 $\\frac{2y}{1-0^4}=2y$，但这一点的取法不由联合分布唯一决定。",
      "代入 $x=\\frac{1}{3}$，下限为 $x^2=\\frac{1}{9}$，又有 $x^4=\\frac{1}{81}$。因此区间内的条件密度为\n$$\\frac{2y}{1-x^4}\n=\\frac{2y}{1-\\frac{1}{81}}\n=\\frac{2y}{\\frac{80}{81}}\n=2y\\cdot\\frac{81}{80}\n=\\frac{81y}{40}.$$",
      "把代入后得到的密度与相应的取值区间合在一起，得到\n$$f_{Y\\mid X}\\left(y\\mid\\frac{1}{3}\\right)=\n\\begin{cases}\n\\frac{81y}{40},&\\frac{1}{9}<y<1,\\\\\n0,&\\text{其余 }y.\n\\end{cases}$$",
      "代入 $x=\\frac{1}{2}$，下限变为 $x^2=\\frac{1}{4}$，又有 $x^4=\\frac{1}{16}$。因此区间内的条件密度为\n$$\\frac{2y}{1-x^4}\n=\\frac{2y}{1-\\frac{1}{16}}\n=\\frac{2y}{\\frac{15}{16}}\n=2y\\cdot\\frac{16}{15}\n=\\frac{32y}{15}.$$",
      "所以第三问所需的条件密度为\n$$f_{Y\\mid X}\\left(y\\mid\\frac{1}{2}\\right)=\n\\begin{cases}\n\\frac{32y}{15},&\\frac{1}{4}<y<1,\\\\\n0,&\\text{其余 }y.\n\\end{cases}$$",
      "③ 给定 $X=\\frac{1}{2}$ 后，条件密度只在 $\\frac{1}{4}<y<1$ 上非零。事件 $Y\\ge\\frac{1}{4}$ 包含整个区间，因此第一个概率为 $1$。直接积分核算如下\n$$\\begin{aligned}\nP\\left(Y\\ge\\frac{1}{4}\\mid X=\\frac{1}{2}\\right)\n&=\\int_{\\frac{1}{4}}^1\\frac{32y}{15}\\,dy\n=\\left[\\frac{16y^2}{15}\\right]_{\\frac{1}{4}}^1\\\\\n&=\\frac{16}{15}\\left(1-\\frac{1}{16}\\right)\n=\\frac{16}{15}\\cdot\\frac{15}{16}=1.\n\\end{aligned}$$",
      "事件 $Y\\ge\\frac{3}{4}$ 只包含上述区间中从 $\\frac{3}{4}$ 到 $1$ 的部分。把积分下限改为 $\\frac{3}{4}$，上限仍为 $1$，得到\n$$\\begin{aligned}\nP\\left(Y\\ge\\frac{3}{4}\\mid X=\\frac{1}{2}\\right)\n&=\\int_{\\frac{3}{4}}^1\\frac{32y}{15}\\,dy\n=\\left[\\frac{16y^2}{15}\\right]_{\\frac{3}{4}}^1\\\\\n&=\\frac{16}{15}\\left[1-\\left(\\frac{3}{4}\\right)^2\\right]\n=\\frac{16}{15}\\left(1-\\frac{9}{16}\\right)\\\\\n&=\\frac{16}{15}\\cdot\\frac{7}{16}\n=\\frac{7}{15}.\n\\end{aligned}$$"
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
      "① 先求给定 $X=x$ 时 $Y$ 的条件密度。固定 $0<x<1$，把 $|y|<x$ 写成 $-x<y<x$，可见竖线在三角形内截出的线段从 $-x$ 延伸到 $x$。",
      "沿这条线段对 $y$ 积分。因为线段内的联合密度恒为 $1$，所以边缘密度恰好等于线段长度，即\n$$f_X(x)=\\int_{-x}^x1\\,dy=[y]_{-x}^x=x-(-x)=2x,\\qquad 0<x<1.$$",
      "连续型随机变量有 $P(X=x)=0$，这里使用密度比。对 $0<x<1$，有 $f_X(x)=2x>0$，在 $|y|<x$ 时，联合密度为 $1$，故\n$$f_{Y\\mid X}(y\\mid x)=\\frac{f(x,y)}{f_X(x)}\n=\\begin{cases}\n\\frac{1}{2x},&|y|<x,\\\\\n0,&\\text{其余 }y.\n\\end{cases}$$",
      "这说明给定 $X=x$ 时，$Y$ 在 $(-x,x)$ 上服从均匀分布。区间长度为 $2x$，乘以区间内的密度 $\\frac{1}{2x}$，总概率为 $2x\\cdot\\frac{1}{2x}=1$。",
      "例如 $x=\\frac{1}{4}$ 时，$Y$ 只落在 $\\left(-\\frac{1}{4},\\frac{1}{4}\\right)$ 内，密度为 $\\frac{1}{2\\cdot\\frac{1}{4}}=2$。密度可以大于 $1$，沿区间积分得到的概率仍为 $2\\cdot\\frac{1}{2}=1$。",
      "② 再求给定 $Y=y$ 时 $X$ 的条件密度。固定 $y$ 后，$x$ 必须同时满足 $x>|y|$ 和 $x<1$。要使这个区间非空，必须有 $|y|<1$，即 $-1<y<1$。",
      "对 $|y|<1$，横线在三角形内截出的线段以 $|y|$ 为左端点、$1$ 为右端点。沿这条线段对 $x$ 积分，得到\n$$f_Y(y)=\\int_{|y|}^1 1\\,dx=[x]_{|y|}^1=1-|y|.$$",
      "因为 $|y|<1$ 时 $1-|y|>0$，所以可以用联合密度除以 $f_Y(y)$。在 $|y|<x<1$ 内分子为 $1$，其余位置分子为 $0$，故\n$$f_{X\\mid Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}\n=\\begin{cases}\n\\frac{1}{1-|y|},&|y|<x<1,\\\\\n0,&\\text{其余 }x.\n\\end{cases}$$",
      "给定 $Y=y$ 时，$X$ 在 $(|y|,1)$ 上服从均匀分布。将密度乘以区间长度，得到 $\\frac{1}{1-|y|}(1-|y|)=1$，第二个条件密度也满足归一化要求。"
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
      "① 因为 $X\\sim U(0,1)$，所以在 $0<x<1$ 上，$f_X(x)=\\frac{1}{1-0}=1$，区间外为 $0$。给定这样的 $x$，条件密度 $f_{Y\\mid X}(y\\mid x)$ 只在 $0<y<\\frac{1}{x}$ 上等于 $x$。",
      "将条件密度公式 $f_{Y\\mid X}(y\\mid x)=\\frac{f(x,y)}{f_X(x)}$ 两边同乘 $f_X(x)$。在两个密度都非零的区域内，乘积为 $1\\cdot x=x$，故\n$$f(x,y)=f_X(x)f_{Y\\mid X}(y\\mid x)\n=\\begin{cases}\nx,&0<x<1,\\quad 0<y<\\frac{1}{x},\\\\\n0,&\\text{其余位置}.\n\\end{cases}$$",
      "② 求 $f_Y(y)$ 时要固定 $y$，对 $x$ 积分。联合密度非零要求 $y>0$，所以当 $y\\le0$ 时，所有 $x$ 对应的联合密度都为 $0$，即 $f_Y(y)=0$。",
      "当 $y>0$ 时，因为 $x>0$，不等式 $y<\\frac{1}{x}$ 两边乘以 $x$ 得 $xy<1$，再除以正数 $y$ 得 $x<\\frac{1}{y}$。结合 $x<1$，积分范围为\n$$0<x<\\min\\left\\{1,\\frac{1}{y}\\right\\}.$$",
      "若 $0<y<1$，则 $\\frac{1}{y}>1$，两个上界中较小的是 $1$。此时 $x$ 可以从 $0$ 取到 $1$，所以\n$$f_Y(y)=\\int_0^1x\\,dx\n=\\left[\\frac{x^2}{2}\\right]_0^1\n=\\frac{1^2}{2}-\\frac{0^2}{2}\n=\\frac{1}{2}.$$",
      "若 $y\\ge1$，则 $\\frac{1}{y}\\le1$，应取 $\\frac{1}{y}$ 为积分上限。把这个上限代入原函数，得到\n$$f_Y(y)=\\int_0^{\\frac{1}{y}}x\\,dx\n=\\left[\\frac{x^2}{2}\\right]_0^{\\frac{1}{y}}\n=\\frac{1}{2}\\left(\\frac{1}{y}\\right)^2-0\n=\\frac{1}{2y^2}.$$",
      "把三种情形合在一起，得到 $Y$ 的边缘密度\n$$f_Y(y)=\\begin{cases}\n0,&y\\le0,\\\\\n\\frac{1}{2},&0<y<1,\\\\\n\\frac{1}{2y^2},&y\\ge1.\n\\end{cases}$$",
      "作图时以 $y$ 为横坐标、$f_Y(y)$ 为纵坐标。先在 $y\\le0$ 的部分沿横轴画线，在 $(0,0)$ 处画实心点。再从 $\\left(0,\\frac{1}{2}\\right)$ 处的空心点向右画水平线，直到 $y=1$。",
      "在 $y=1$ 处，第三段给出 $f_Y(1)=\\frac{1}{2\\cdot1^2}=\\frac{1}{2}$，所以两段在 $\\left(1,\\frac{1}{2}\\right)$ 处相接。从该点向右画经过 $\\left(2,\\frac{1}{8}\\right)$、$\\left(3,\\frac{1}{18}\\right)$ 的下降曲线，逐渐趋近横轴。",
      "核对图像下方的面积。水平线下方是宽为 $1$、高为 $\\frac{1}{2}$ 的矩形，面积为 $\\frac{1}{2}$。右侧曲线下方的面积为\n$$\\begin{aligned}\n\\int_1^\\infty\\frac{1}{2y^2}\\,dy\n&=\\lim_{b\\to\\infty}\\left[-\\frac{1}{2y}\\right]_1^b\\\\\n&=\\lim_{b\\to\\infty}\\left(-\\frac{1}{2b}+\\frac{1}{2}\\right)\n=\\frac{1}{2}.\n\\end{aligned}$$",
      "两块面积相加为 $\\frac{1}{2}+\\frac{1}{2}=1$，与边缘密度的总积分应为 $1$ 相符。",
      "③ 事件 $X>Y$ 要求 $y<x$，而联合密度非零还要求 $0<y<\\frac{1}{x}$。固定 $0<x<1$，因为 $x^2<1$，两边除以正数 $x$ 得 $x<\\frac{1}{x}$，所以两个上界中较小的是 $x$。",
      "因此所求事件在联合密度非零区域内对应 $0<x<1,\\ 0<y<x$。先固定 $x$ 对 $y$ 积分，此时被积函数 $x$ 是常数，故\n$$\\begin{aligned}\nP(X>Y)&=\\int_0^1\\int_0^x x\\,dy\\,dx\\\\\n&=\\int_0^1[xy]_0^x\\,dx\n=\\int_0^1(x\\cdot x-x\\cdot0)\\,dx\n=\\int_0^1x^2\\,dx.\n\\end{aligned}$$",
      "最后对 $x$ 积分。$x^2$ 的原函数为 $\\frac{x^3}{3}$，代入上下限，得到\n$$P(X>Y)=\\left[\\frac{x^3}{3}\\right]_0^1\n=\\frac{1^3}{3}-\\frac{0^3}{3}\n=\\frac{1}{3}.$$"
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
      "（1）放回抽样。规定取到次品记为 $1$，取到正品记为 $0$。12 只开关中有 2 只次品、$12-2=10$ 只正品，因此第一次抽取时\n$$P(X=0)=\\frac{10}{12}=\\frac{5}{6},\\qquad P(X=1)=\\frac{2}{12}=\\frac{1}{6}.$$",
      "第一次取出的开关放回后，第二次仍从原来的 12 只中随机抽取。无论第一次取到哪一种，第二次取到正品、次品的概率都分别为 $\\frac{5}{6}$、$\\frac{1}{6}$，这也是 $Y$ 的边缘概率。",
      "按先后两次抽取的顺序使用概率乘法公式，将第一次的概率乘以第二次的条件概率，逐格计算联合概率：\n$$\\begin{aligned}\nP(X=0,Y=0)&=\\frac{5}{6}\\cdot\\frac{5}{6}=\\frac{25}{36},\\\\\nP(X=0,Y=1)&=\\frac{5}{6}\\cdot\\frac{1}{6}=\\frac{5}{36},\\\\\nP(X=1,Y=0)&=\\frac{1}{6}\\cdot\\frac{5}{6}=\\frac{5}{36},\\\\\nP(X=1,Y=1)&=\\frac{1}{6}\\cdot\\frac{1}{6}=\\frac{1}{36}.\n\\end{aligned}$$",
      "按 $X=0,1$ 排列各行、$Y=0,1$ 排列各列，两个边缘概率向量的分量两两相乘，得到\n$$\\begin{pmatrix}\\frac{5}{6}\\\\[2pt]\\frac{1}{6}\\end{pmatrix}\n\\begin{pmatrix}\\frac{5}{6}&\\frac{1}{6}\\end{pmatrix}\n=\\frac{1}{36}\\begin{pmatrix}25&5\\\\5&1\\end{pmatrix}.$$\n它与上面四个联合概率逐格相同，故放回时 $X,Y$ 独立。",
      "（1）不放回抽样。第一次取到次品的概率仍为 $\\frac{2}{12}=\\frac{1}{6}$。若第一次取到正品，剩下 11 只中有 2 只次品；若第一次取到次品，剩下 11 只中只有 1 只次品。",
      "按第一次取到正品或次品这两种互斥情形，用全概率公式计算第二次取到次品的概率：\n$$\\begin{aligned}\nP(Y=1)&=\\frac{10}{12}\\cdot\\frac{2}{11}\n+\\frac{2}{12}\\cdot\\frac{1}{11}\\\\\n&=\\frac{20+2}{132}=\\frac{22}{132}=\\frac{1}{6}.\n\\end{aligned}$$",
      "两次都取到次品时，第一次取出的次品不能再参加第二次抽取，因此\n$$P(X=1,Y=1)=\\frac{2}{12}\\cdot\\frac{1}{11}\n=\\frac{1}{66}\\ne\\frac{1}{36}\n=P(X=1)P(Y=1).$$\n已有一个格子不满足乘法关系，故不放回时 $X,Y$ 不独立。",
      "（2）联合密度只在 $0<x<1,\\ -x<y<x$ 内为 $1$。取事件 $A=\\{X<\\frac{1}{2}\\}$、$B=\\{Y>\\frac{1}{2}\\}$。在这一区域内，若 $x<\\frac{1}{2}$，必有 $y<x<\\frac{1}{2}$，故 $P(A\\cap B)=0$。",
      "计算 $P(A)$ 时，固定 $0<x<\\frac{1}{2}$，纵坐标从 $-x$ 变化到 $x$。密度为 $1$，先对 $y$ 积分得到这条纵截线的长度：\n$$\\begin{aligned}\nP(A)&=\\int_0^{\\frac{1}{2}}\\int_{-x}^{x}1\\,dy\\,dx\\\\\n&=\\int_0^{\\frac{1}{2}}[y]_{-x}^{x}\\,dx\n=\\int_0^{\\frac{1}{2}}2x\\,dx\\\\\n&=[x^2]_0^{\\frac{1}{2}}=\\frac{1}{4}.\n\\end{aligned}$$",
      "计算 $P(B)$ 时，因 $y>\\frac{1}{2}>0$，条件 $|y|<x<1$ 就是 $y<x<1$。所以 $y$ 从 $\\frac{1}{2}$ 取到 $1$，固定 $y$ 后，$x$ 从 $y$ 取到 $1$：\n$$P(B)=\\int_{\\frac{1}{2}}^1\\int_y^1 1\\,dx\\,dy\n=\\int_{\\frac{1}{2}}^1(1-y)\\,dy.$$",
      "将被积函数 $1-y$ 逐项积分，再代入上下限：\n$$\\begin{aligned}\nP(B)&=\\left[y-\\frac{y^2}{2}\\right]_{\\frac{1}{2}}^1\\\\\n&=\\left(1-\\frac{1}{2}\\right)\n-\\left(\\frac{1}{2}-\\frac{1}{8}\\right)\n=\\frac{1}{8}.\n\\end{aligned}$$",
      "两个事件各自都有正概率，但不能同时发生，因而\n$$P(A\\cap B)=0\\ne\\frac{1}{4}\\cdot\\frac{1}{8}\n=\\frac{1}{32}=P(A)P(B).$$\n这两个事件分别只涉及 $X$ 和 $Y$，已经足以说明 $X,Y$ 不独立。"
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
      "（1）联合分布函数为 $F(x,y)=P(X\\le x,Y\\le y)$。令 $y\\to+\\infty$，条件 $Y\\le y$ 的限制逐渐消失，剩下的就是 $X$ 的边缘分布函数 $F_X(x)$。",
      "当 $x\\ge0$ 时，令 $y\\to+\\infty$ 必然进入 $y>1$ 的一段，此时 $F(x,y)=1-e^{-\\alpha x}$。当 $x<0$ 时，原函数始终为零。因此\n$$F_X(x)=\\lim_{y\\to+\\infty}F(x,y)\n=\\begin{cases}\n0,&x<0,\\\\\n1-e^{-\\alpha x},&x\\ge0.\n\\end{cases}$$",
      "同样，令 $x\\to+\\infty$ 求 $F_Y(y)$。因为 $\\alpha>0$，所以 $-\\alpha x\\to-\\infty$，从而 $e^{-\\alpha x}\\to0$，因子 $1-e^{-\\alpha x}$ 的极限为 $1$。",
      "固定 $y$ 分段取极限。当 $y<0$ 时原函数为零；当 $0\\le y\\le1$ 时极限为 $1\\cdot y=y$；当 $y>1$ 时极限为 $1$。于是\n$$F_Y(y)=\\lim_{x\\to+\\infty}F(x,y)\n=\\begin{cases}\n0,&y<0,\\\\\ny,&0\\le y\\le1,\\\\\n1,&y>1.\n\\end{cases}$$",
      "现在检验两个边缘分布函数的乘积。当 $x\\ge0,\\ 0\\le y\\le1$ 时，分别代入对应的分段，得到\n$$F_X(x)F_Y(y)=(1-e^{-\\alpha x})y=F(x,y).$$\n其中 $y=0$ 和 $y=1$ 两个端点也包含在这一段内。",
      "当 $x\\ge0,\\ y>1$ 时，$F_Y(y)=1$，所以\n$$F_X(x)F_Y(y)=(1-e^{-\\alpha x})\\cdot1\n=1-e^{-\\alpha x}=F(x,y).$$\n若 $x<0$ 或 $y<0$，至少一个边缘分布函数为零，乘积也与原函数相同。",
      "以上情形覆盖了所有实数 $x,y$，处处满足 $F(x,y)=F_X(x)F_Y(y)$，故 $X,Y$ 独立。其中 $X$ 服从率参数为 $\\alpha$ 的指数分布，$Y$ 服从 $U(0,1)$。",
      "（2）记 $q=1-p$。由于 $0<p<1$，有 $0<q<1$。把指数拆成 $x+y-2=(x-1)+(y-1)$，联合概率就可以写成\n$$P(X=x,Y=y)=p^2q^{x-1}q^{y-1},\\qquad x,y=1,2,\\ldots.$$",
      "固定正整数 $x$，将 $Y$ 所有可能取值对应的联合概率相加。求和时 $p^2q^{x-1}$ 与 $y$ 无关，可以提到求和号外：\n$$\\begin{aligned}\nP(X=x)&=\\sum_{y=1}^{\\infty}p^2q^{x-1}q^{y-1}\\\\\n&=p^2q^{x-1}\\sum_{y=1}^{\\infty}q^{y-1}.\n\\end{aligned}$$",
      "由于 $y$ 从 $1$ 开始，等比级数的首项为 $q^0=1$，公比为 $q$。利用 $0<q<1$ 和 $1-q=p$，有\n$$\\sum_{y=1}^{\\infty}q^{y-1}\n=1+q+q^2+\\cdots\n=\\frac{1}{1-q}=\\frac{1}{p}.$$",
      "将级数的和代回，约去一个因子 $p$，得到 $X$ 的边缘分布律：\n$$P(X=x)=p^2q^{x-1}\\cdot\\frac{1}{p}\n=pq^{x-1},\\qquad x=1,2,\\ldots.$$",
      "再固定正整数 $y$，对 $x$ 从 $1$ 到无穷求和。此时可以提出因子 $p^2q^{y-1}$，余下的仍是首项为 $1$、公比为 $q$ 的等比级数：\n$$\\begin{aligned}\nP(Y=y)&=p^2q^{y-1}\\sum_{x=1}^{\\infty}q^{x-1}\\\\\n&=p^2q^{y-1}\\cdot\\frac{1}{p}\n=pq^{y-1}.\n\\end{aligned}$$",
      "对任意正整数 $x,y$，将两个边缘概率相乘，同底数幂相乘时指数相加：\n$$\\begin{aligned}\nP(X=x)P(Y=y)\n&=pq^{x-1}\\cdot pq^{y-1}\\\\\n&=p^2q^{x+y-2}\\\\\n&=p^2(1-p)^{x+y-2}\\\\\n&=P(X=x,Y=y).\n\\end{aligned}$$",
      "若 $x,y$ 中至少一个不是正整数，联合概率为零，相应的边缘概率也为零，乘法关系仍成立。因此 $X,Y$ 独立，且都服从参数为 $p$、从 $1$ 起算的几何分布。"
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
      "（1）$X$ 在 $(0,1)$ 上均匀分布，其密度在该区间内为区间长度的倒数。因为 $1-0=1$，所以\n$$f_X(x)=\\begin{cases}\n1,&0<x<1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "由于 $X,Y$ 相互独立，联合密度等于两个边缘密度的乘积。只有当 $0<x<1$ 且 $y>0$ 时，两个因子才同时非零，所以\n$$f(x,y)=f_X(x)f_Y(y)\n=\\begin{cases}\n\\frac{1}{2}e^{-\\frac{y}{2}},&0<x<1,\\ y>0,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "（2）方程以 $a$ 为未知数，二次项系数为 $1$，一次项系数为 $2X$，常数项为 $Y$。有实根包括有两个相等实根的情形，因此要求判别式非负：\n$$\\Delta=(2X)^2-4\\cdot1\\cdot Y=4X^2-4Y\\ge0.$$",
      "将不等式两边同时除以正数 $4$，不等号方向不变，得到 $X^2-Y\\ge0$，即 $Y\\le X^2$。所求概率就是点 $(X,Y)$ 落在抛物线 $y=x^2$ 下方及其边界上的概率。",
      "结合联合密度的非零范围，横坐标必须满足 $0<x<1$。固定这样的 $x$，纵坐标还要同时满足 $y>0$ 和 $y\\le x^2$，故积分区域为 $0<x<1,\\ 0<y\\le x^2$。",
      "在上述区域内对联合密度积分。抛物线边界的面积为零，不影响积分值。记有实根的概率为 $P$，先对 $y$ 积分，再对 $x$ 积分：\n$$P=P(Y\\le X^2)\n=\\int_0^1\\int_0^{x^2}\\frac{1}{2}e^{-\\frac{y}{2}}\\,dy\\,dx.$$",
      "计算内层积分时将 $x$ 看作常数。由于 $e^{-\\frac{y}{2}}$ 的导数为 $-\\frac{1}{2}e^{-\\frac{y}{2}}$，被积函数的原函数为 $-e^{-\\frac{y}{2}}$，所以\n$$\\begin{aligned}\n\\int_0^{x^2}\\frac{1}{2}e^{-\\frac{y}{2}}\\,dy\n&=\\left[-e^{-\\frac{y}{2}}\\right]_0^{x^2}\\\\\n&=-e^{-\\frac{x^2}{2}}+e^0\n=1-e^{-\\frac{x^2}{2}}.\n\\end{aligned}$$",
      "把内层积分的结果代回，将常数项和指数项分开积分：\n$$\\begin{aligned}\nP&=\\int_0^1(1-e^{-\\frac{x^2}{2}})\\,dx\\\\\n&=[x]_0^1-\\int_0^1e^{-\\frac{x^2}{2}}\\,dx\\\\\n&=1-\\int_0^1e^{-\\frac{x^2}{2}}\\,dx.\n\\end{aligned}$$",
      "标准正态分布函数满足 $\\Phi'(x)=\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{x^2}{2}}$。将指数项写成 $\\sqrt{2\\pi}\\,\\Phi'(x)$，便可利用分布函数计算积分：\n$$\\begin{aligned}\n\\int_0^1e^{-\\frac{x^2}{2}}\\,dx\n&=\\sqrt{2\\pi}\\int_0^1\\Phi'(x)\\,dx\\\\\n&=\\sqrt{2\\pi}\\,[\\Phi(1)-\\Phi(0)].\n\\end{aligned}$$",
      "标准正态密度关于原点对称，故 $\\Phi(0)=\\frac{1}{2}$。代入 $\\Phi(1)\\approx0.8413447461$，得到\n$$\\begin{aligned}\nP&=1-\\sqrt{2\\pi}\\left[\\Phi(1)-\\frac{1}{2}\\right]\\\\\n&\\approx1-2.5066282746(0.8413447461-0.5)\\\\\n&\\approx0.1443756081\\approx0.1444.\n\\end{aligned}$$",
      "若先将 $\\Phi(1)$ 取为正态分布表中的四位小数 $0.8413$，则 $1-\\sqrt{2\\pi}(0.8413-0.5)\\approx0.1445$。书后近似值与直接计算的差别来自中间取舍精度。"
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
      "（1）$X,Y$ 都服从标准正态分布，因此两个坐标的边缘密度分别为\n$$f_X(x)=\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{x^2}{2}},\n\\qquad\nf_Y(y)=\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{y^2}{2}},\n\\qquad x,y\\in\\mathbb R.$$",
      "由于两个坐标独立，联合密度等于边缘密度之积。将分母相乘，并把两个指数相加，得到\n$$\\begin{aligned}\nf(x,y)&=\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{x^2}{2}}\n\\cdot\\frac{1}{\\sqrt{2\\pi}}e^{-\\frac{y^2}{2}}\\\\\n&=\\frac{1}{2\\pi}e^{-\\frac{x^2+y^2}{2}},\n\\qquad (x,y)\\in\\mathbb R^2.\n\\end{aligned}$$",
      "（2）令 $R=\\sqrt{X^2+Y^2}$ 表示落点到原点的距离。因为 $R\\ge0$，所以 $R^2\\le1$ 等价于 $R\\le1$，而 $1<R^2\\le4$ 等价于 $1<R\\le2$。",
      "三种得分分别对应内圆盘、两个圆之间的圆环和外圆盘之外的区域。先统一计算半径为 $a\\ge0$ 的圆盘概率：\n$$P(R\\le a)=\\iint_{x^2+y^2\\le a^2}\n\\frac{1}{2\\pi}e^{-\\frac{x^2+y^2}{2}}\\,dx\\,dy.$$",
      "作极坐标变换 $x=r\\cos\\theta,\\ y=r\\sin\\theta$，则 $x^2+y^2=r^2$，面积元为 $r\\,dr\\,d\\theta$。要覆盖整个圆盘，半径从 $0$ 取到 $a$，极角从 $0$ 取到 $2\\pi$。",
      "把极坐标表达式代入。由于被积函数与 $\\theta$ 无关，角度积分可以单独计算：\n$$\\begin{aligned}\nP(R\\le a)\n&=\\int_0^{2\\pi}\\int_0^a\n\\frac{1}{2\\pi}e^{-\\frac{r^2}{2}}r\\,dr\\,d\\theta\\\\\n&=\\frac{1}{2\\pi}\\int_0^{2\\pi}d\\theta\n\\int_0^a re^{-\\frac{r^2}{2}}\\,dr\\\\\n&=\\frac{2\\pi}{2\\pi}\\int_0^a re^{-\\frac{r^2}{2}}\\,dr.\n\\end{aligned}$$",
      "径向积分中，指数 $-\\frac{r^2}{2}$ 的导数为 $-r$，因此 $re^{-\\frac{r^2}{2}}$ 的原函数是 $-e^{-\\frac{r^2}{2}}$。代入上下限得到\n$$P(R\\le a)=\\left[-e^{-\\frac{r^2}{2}}\\right]_0^a\n=-e^{-\\frac{a^2}{2}}+1\n=1-e^{-\\frac{a^2}{2}}.$$",
      "得 2 分要求落点在半径为 $1$ 的内圆盘中。将 $a=1$ 代入圆盘概率公式：\n$$P(Z=2)=P(R\\le1)\n=1-e^{-\\frac{1^2}{2}}\n=1-e^{-\\frac{1}{2}}.$$",
      "得 1 分要求落点在半径为 $2$ 的圆盘内，同时排除半径为 $1$ 的圆盘。由于内圆盘包含在外圆盘中，两个概率直接相减：\n$$\\begin{aligned}\nP(Z=1)&=P(R\\le2)-P(R\\le1)\\\\\n&=(1-e^{-\\frac{2^2}{2}})-(1-e^{-\\frac{1}{2}})\\\\\n&=1-e^{-2}-1+e^{-\\frac{1}{2}}\\\\\n&=e^{-\\frac{1}{2}}-e^{-2}.\n\\end{aligned}$$",
      "得 0 分对应 $R>2$，恰好是事件 $R\\le2$ 的补事件，因此\n$$P(Z=0)=1-P(R\\le2)\n=1-(1-e^{-2})=e^{-2}.$$\n按得分从小到大排列，分布律为\n$$\\begin{array}{c|ccc}\nZ&0&1&2\\\\ \\hline\nP&e^{-2}&e^{-\\frac{1}{2}}-e^{-2}&1-e^{-\\frac{1}{2}}\n\\end{array}$$",
      "检查三个概率的总和：\n$$e^{-2}+(e^{-\\frac{1}{2}}-e^{-2})+(1-e^{-\\frac{1}{2}})=1.$$\n取 $e^{-2}\\approx0.135335$、$e^{-\\frac{1}{2}}\\approx0.606531$，三种得分的概率依次约为 $13.53\\%,47.12\\%,39.35\\%$。"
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
      "（1）由于 $X,Y$ 独立，联合密度等于两个指数密度的乘积。只有 $x>0,\\ y>0$ 时乘积非零，因此\n$$f(x,y)=\\begin{cases}\n\\lambda\\mu e^{-\\lambda x-\\mu y},&x>0,\\ y>0,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "条件密度公式要求分母 $f_Y(y)>0$。因为 $\\mu>0$，当 $y>0$ 时有 $f_Y(y)=\\mu e^{-\\mu y}>0$，所以可以在这一范围内使用\n$$f_{X\\mid Y}(x\\mid y)=\\frac{f(x,y)}{f_Y(y)}.$$",
      "固定 $y>0$。当 $x>0$ 时，把联合密度中的指数拆成两个因子，再约去分子和分母共有的 $\\mu e^{-\\mu y}$：\n$$\\begin{aligned}\nf_{X\\mid Y}(x\\mid y)\n&=\\frac{\\lambda e^{-\\lambda x}\\mu e^{-\\mu y}}\n{\\mu e^{-\\mu y}}\\\\\n&=\\lambda e^{-\\lambda x}.\n\\end{aligned}$$",
      "当 $x\\le0$ 时，联合密度为零，而分母仍为正，条件密度也为零。合并两种情形，对每个 $y>0$，\n$$f_{X\\mid Y}(x\\mid y)=\\begin{cases}\n\\lambda e^{-\\lambda x},&x>0,\\\\\n0,&x\\le0.\n\\end{cases}$$\n这与 $f_X(x)$ 相同，体现了独立性。",
      "（2）$Z=1$ 对应事件 $X\\le Y$。在联合密度非零的第一象限内，固定 $x>0$ 后，满足条件的 $y$ 从 $x$ 取到正无穷，因此\n$$P(Z=1)=\\int_0^\\infty\\int_x^\\infty\n\\lambda e^{-\\lambda x}\\mu e^{-\\mu y}\\,dy\\,dx.$$",
      "先计算关于 $y$ 的积分。由于 $X,Y$ 独立，给定 $X=x$ 后，$Y$ 仍服从原来的指数分布。利用 $\\mu>0$，有\n$$\\begin{aligned}\nP(Y\\ge x)&=\\int_x^\\infty\\mu e^{-\\mu y}\\,dy\\\\\n&=\\left[-e^{-\\mu y}\\right]_x^\\infty\\\\\n&=0-(-e^{-\\mu x})=e^{-\\mu x}.\n\\end{aligned}$$",
      "内层积分中的 $\\lambda e^{-\\lambda x}$ 与 $y$ 无关，可以提出。将刚求出的尾概率代入，再把指数相加：\n$$\\begin{aligned}\nP(Z=1)&=\\int_0^\\infty\\lambda e^{-\\lambda x}e^{-\\mu x}\\,dx\\\\\n&=\\int_0^\\infty\\lambda e^{-(\\lambda+\\mu)x}\\,dx.\n\\end{aligned}$$",
      "由于 $\\lambda+\\mu>0$，当 $x\\to+\\infty$ 时指数项趋于零。写出原函数并代入上下限：\n$$\\begin{aligned}\nP(Z=1)\n&=\\left[-\\frac{\\lambda}{\\lambda+\\mu}\ne^{-(\\lambda+\\mu)x}\\right]_0^\\infty\\\\\n&=0-\\left(-\\frac{\\lambda}{\\lambda+\\mu}\\right)\n=\\frac{\\lambda}{\\lambda+\\mu}.\n\\end{aligned}$$",
      "$Z$ 只取 $0,1$，事件 $Z=0$ 与 $Z=1$ 互为补事件。因此\n$$\\begin{aligned}\nP(Z=0)&=1-\\frac{\\lambda}{\\lambda+\\mu}\\\\\n&=\\frac{\\lambda+\\mu-\\lambda}{\\lambda+\\mu}\n=\\frac{\\mu}{\\lambda+\\mu}.\n\\end{aligned}$$\n这两个概率就给出了 $Z$ 的分布律。",
      "按定义 $F_Z(z)=P(Z\\le z)$。当 $z<0$ 时，两个可能取值都大于 $z$，概率为零；当 $0\\le z<1$ 时，只有 $Z=0$ 满足条件，故概率为 $\\frac{\\mu}{\\lambda+\\mu}$。",
      "当 $z\\ge1$ 时，$0,1$ 两个取值都不超过 $z$，累计概率为 $\\frac{\\mu}{\\lambda+\\mu}+\\frac{\\lambda}{\\lambda+\\mu}=1$。合并三个区间得到\n$$F_Z(z)=\\begin{cases}\n0,&z<0,\\\\\n\\frac{\\mu}{\\lambda+\\mu},&0\\le z<1,\\\\\n1,&z\\ge1.\n\\end{cases}$$",
      "若 $\\lambda=\\mu$，则两个概率都等于 $\\frac{\\lambda}{2\\lambda}=\\frac{1}{2}$。此外，事件 $X=Y$ 对应平面上的一条直线，面积为零，故平局概率为零，与第 4 题的胜出概率一致。"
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
      "（1）求 $Z=X+Y$ 的密度。已知的是 $X,Y$ 的联合密度，可以直接作变量变换，无须假设两者独立。保留变量 $x$，用 $z=x+y$ 代替 $y$，则 $y=z-x$。",
      "固定 $x$ 时，$y=z-x$ 对 $z$ 的导数为 $1$，所以 $dy=dz$。将 $y=z-x$ 代回原联合密度，在满足原取值条件的范围内有\n$$f(x,z-x)=x+(z-x)=z.$$",
      "确定积分限时，原来的条件 $0<y<1$ 变为 $0<z-x<1$。分别解这两个不等式：\n$$z-x>0\\ \\Longrightarrow\\ x<z,\\qquad\nz-x<1\\ \\Longrightarrow\\ x>z-1.$$\n因此还必须满足 $z-1<x<z$。",
      "将 $z-1<x<z$ 与原条件 $0<x<1$ 取交集。下限取两个下限中较大的一个，上限取两个上限中较小的一个，得到\n$$\\max(0,z-1)<x<\\min(1,z).$$\n由于 $0<X<1,\\ 0<Y<1$，总和只能落在 $(0,2)$ 内。",
      "当 $0<z<1$ 时，$z-1<0$ 且 $z<1$，所以积分下限为 $0$、上限为 $z$。对 $x$ 积分时 $z$ 是常数，因此\n$$f_Z(z)=\\int_0^z z\\,dx\n=[zx]_0^z=z\\cdot z-z\\cdot0=z^2.$$",
      "当 $1\\le z<2$ 时，$z-1\\ge0$ 且 $z\\ge1$，所以积分下限为 $z-1$、上限为 $1$。此时\n$$\\begin{aligned}\nf_Z(z)&=\\int_{z-1}^1z\\,dx=[zx]_{z-1}^1\\\\\n&=z-z(z-1)=z-z^2+z\\\\\n&=2z-z^2=z(2-z).\n\\end{aligned}$$",
      "当 $z\\le0$ 或 $z\\ge2$ 时，单位正方形内没有满足 $x+y=z$ 的点，密度取零。合并各段，和的密度为\n$$f_Z(z)=\\begin{cases}\nz^2,&0<z<1,\\\\\n2z-z^2,&1\\le z<2,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "核对和的密度。第一段的积分为 $[\\frac{z^3}{3}]_0^1=\\frac{1}{3}$，第二段的积分为\n$$\\begin{aligned}\n\\int_1^2(2z-z^2)\\,dz\n&=\\left[z^2-\\frac{z^3}{3}\\right]_1^2\\\\\n&=\\left(4-\\frac{8}{3}\\right)-\\left(1-\\frac{1}{3}\\right)\n=\\frac{2}{3}.\n\\end{aligned}$$\n两段面积之和为 $\\frac{1}{3}+\\frac{2}{3}=1$。",
      "（2）求 $Z=XY$ 的密度。仍保留变量 $x$，这次用 $z=xy$ 代替 $y$。因为原区域内 $x>0$，可以将等式两边除以 $x$，得到 $y=\\frac{z}{x}$。",
      "固定 $x$ 时，$y=\\frac{z}{x}$ 对 $z$ 的导数为 $\\frac{1}{x}>0$，所以 $dy=\\frac{1}{x}\\,dz$。原来的面积元变为 $\\frac{1}{x}\\,dx\\,dz$，计算密度时必须乘上这个变换系数。",
      "将 $y=\\frac{z}{x}$ 代入条件 $0<y<1$，得到 $0<\\frac{z}{x}<1$。由于 $x>0$，各边同乘 $x$ 后不等号方向不变，得到 $0<z<x$。再结合 $x<1$，便有 $0<z<1,\\ z<x<1$。",
      "固定 $0<z<1$，沿 $x$ 从 $z$ 到 $1$ 积分。将原联合密度中的 $y$ 换成 $\\frac{z}{x}$，再乘以变换系数 $\\frac{1}{x}$：\n$$\\begin{aligned}\nf_{XY}(z)&=\\int_z^1f\\left(x,\\frac{z}{x}\\right)\\frac{1}{x}\\,dx\\\\\n&=\\int_z^1\\left(x+\\frac{z}{x}\\right)\\frac{1}{x}\\,dx\\\\\n&=\\int_z^1\\left(1+\\frac{z}{x^2}\\right)\\,dx.\n\\end{aligned}$$",
      "积分时 $z$ 是常数。由于 $-\\frac{z}{x}$ 对 $x$ 的导数为 $\\frac{z}{x^2}$，被积函数的原函数为 $x-\\frac{z}{x}$。代入上下限：\n$$\\begin{aligned}\nf_{XY}(z)&=\\left[x-\\frac{z}{x}\\right]_z^1\\\\\n&=\\left(1-\\frac{z}{1}\\right)\n-\\left(z-\\frac{z}{z}\\right)\\\\\n&=(1-z)-(z-1)\\\\\n&=2-2z=2(1-z).\n\\end{aligned}$$",
      "当 $z\\le0$ 或 $z\\ge1$ 时，不存在满足 $0<z<x<1$ 的 $x$，密度取零。因此积 $Z=XY$ 的密度为\n$$f_Z(z)=\\begin{cases}\n2(1-z),&0<z<1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$",
      "核对积的密度。在 $(0,1)$ 内有 $2(1-z)>0$，并且\n$$\\int_0^12(1-z)\\,dz\n=[2z-z^2]_0^1=(2-1)-0=1.$$\n因此所得密度满足非负性和总面积为 $1$ 的要求。"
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
      "$X$ 在 $[0,1]$ 上均匀分布，区间长度为 $1$，所以密度在区间内部为 $1$。又因 $X,Y$ 独立，令 $y=z-x$ 后，和的密度可用卷积公式计算：\n$$f_Z(z)=\\int_{-\\infty}^{+\\infty}f_X(x)f_Y(z-x)\\,dx.$$",
      "要使被积函数非零，$f_X(x)$ 要求 $0<x<1$，而 $f_Y(z-x)$ 要求 $z-x>0$，即 $x<z$。两个条件合在一起就是 $0<x<\\min(1,z)$，端点取舍不影响积分。",
      "当 $z\\le0$ 时，条件 $x<z$ 要求 $x\\le0$，这与 $x>0$ 矛盾，没有可供积分的区间。因此 $f_Z(z)=0$。",
      "当 $0<z<1$ 时，$z$ 比 $1$ 小，积分范围为 $0<x<z$。在这个范围内 $f_X(x)=1$，而 $f_Y(z-x)=e^{-(z-x)}$，所以\n$$f_Z(z)=\\int_0^z e^{-(z-x)}\\,dx\n=e^{-z}\\int_0^z e^x\\,dx.$$",
      "对 $x$ 积分时 $e^{-z}$ 是常数，$e^x$ 的原函数仍为 $e^x$。代入上下限并利用 $e^{-z}e^z=1$，得到\n$$\\begin{aligned}\nf_Z(z)&=e^{-z}[e^x]_0^z\\\\\n&=e^{-z}(e^z-1)\\\\\n&=1-e^{-z},\\qquad 0<z<1.\n\\end{aligned}$$",
      "当 $z\\ge1$ 时，所有满足 $0<x<1$ 的 $x$ 都满足 $x<z$，积分上限改为 $1$。因此\n$$\\begin{aligned}\nf_Z(z)&=\\int_0^1e^{-(z-x)}\\,dx\\\\\n&=e^{-z}\\int_0^1e^x\\,dx\\\\\n&=e^{-z}[e^x]_0^1\\\\\n&=e^{-z}(e-1)=(e-1)e^{-z}.\n\\end{aligned}$$",
      "合并三个区间，得到总和 $Z=X+Y$ 的密度：\n$$f_Z(z)=\\begin{cases}\n0,&z\\le0,\\\\\n1-e^{-z},&0<z<1,\\\\\n(e-1)e^{-z},&z\\ge1.\n\\end{cases}$$\n在分界点 $z=1$，后一段给出 $(e-1)e^{-1}=1-e^{-1}$，恰好与前一段的左极限相同。",
      "检查两个非零区间的面积。第一段利用原函数 $z+e^{-z}$，第二段利用原函数 $-(e-1)e^{-z}$，分别得到\n$$\\begin{aligned}\n\\int_0^1(1-e^{-z})\\,dz\n&=[z+e^{-z}]_0^1\\\\\n&=1+e^{-1}-1=e^{-1},\\\\\n\\int_1^\\infty(e-1)e^{-z}\\,dz\n&=[-(e-1)e^{-z}]_1^\\infty\\\\\n&=(e-1)e^{-1}=1-e^{-1}.\n\\end{aligned}$$\n两段面积之和为 $1$。"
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
      "（1）记前三周的需求量分别为 $X_1,X_2,X_3$，每周的密度均为\n$$f(t)=\\begin{cases}\nte^{-t},&t>0,\\\\\n0,&t\\le0.\n\\end{cases}$$\n两周需求总量记为 $S_2=X_1+X_2$。由于两周需求量独立，可以用卷积公式求和的密度。",
      "固定两周总量为 $z$，若第一周需求量为 $t$，第二周就应为 $z-t$。两周需求量都必须为正，故要求 $t>0$ 且 $z-t>0$，即 $0<t<z$。当 $z\\le0$ 时没有这样的 $t$，密度为零。",
      "当 $z>0$ 时，按上述范围对第一周需求量 $t$ 积分。将两周各自的密度代入卷积公式：\n$$\\begin{aligned}\nf_{S_2}(z)&=\\int_0^z f(t)f(z-t)\\,dt\\\\\n&=\\int_0^z te^{-t}(z-t)e^{-(z-t)}\\,dt.\n\\end{aligned}$$",
      "两个指数因子的乘积为 $e^{-t}e^{-(z-t)}=e^{-t-z+t}=e^{-z}$，与积分变量 $t$ 无关。将它提出积分号，再展开 $t(z-t)=zt-t^2$：\n$$f_{S_2}(z)=e^{-z}\\int_0^z(zt-t^2)\\,dt.$$",
      "积分时 $z$ 是常数，$zt$ 的原函数为 $\\frac{zt^2}{2}$，$t^2$ 的原函数为 $\\frac{t^3}{3}$。代入上下限：\n$$\\begin{aligned}\nf_{S_2}(z)\n&=e^{-z}\\left[\\frac{zt^2}{2}-\\frac{t^3}{3}\\right]_0^z\\\\\n&=e^{-z}\\left(\\frac{z\\cdot z^2}{2}-\\frac{z^3}{3}\\right)\\\\\n&=z^3e^{-z}\\left(\\frac{1}{2}-\\frac{1}{3}\\right).\n\\end{aligned}$$",
      "将括号中的分数通分，$\\frac{1}{2}-\\frac{1}{3}=\\frac{3-2}{6}=\\frac{1}{6}$。又因为 $3!=3\\cdot2\\cdot1=6$，所以两周需求总量的密度为\n$$f_{S_2}(z)=\\begin{cases}\n\\frac{z^3e^{-z}}{6}=\\frac{z^3e^{-z}}{3!},&z>0,\\\\\n0,&z\\le0.\n\\end{cases}$$",
      "（2）记三周需求总量为 $S_3=X_1+X_2+X_3=S_2+X_3$。由于各周需求量相互独立，第三周需求量 $X_3$ 与前两周组成的随机向量 $(X_1,X_2)$ 独立，因而也与它们的和 $S_2$ 独立。",
      "固定三周总量为 $z$，若前两周总量为 $t$，第三周需求量就为 $z-t$。要求 $t>0$ 且 $z-t>0$，积分范围仍为 $0<t<z$。当 $z\\le0$ 时，这个范围为空，故 $f_{S_3}(z)=0$。",
      "当 $z>0$ 时，将第（1）问求出的两周总量密度与第三周需求量密度卷积，得到\n$$\\begin{aligned}\nf_{S_3}(z)\n&=\\int_0^z f_{S_2}(t)f(z-t)\\,dt\\\\\n&=\\int_0^z\\frac{t^3e^{-t}}{6}(z-t)e^{-(z-t)}\\,dt.\n\\end{aligned}$$",
      "与第（1）问一样，指数因子相乘后为 $e^{-z}$。将常数因子 $\\frac{e^{-z}}{6}$ 提到积分号外，再展开 $t^3(z-t)$：\n$$\\begin{aligned}\nf_{S_3}(z)\n&=\\frac{e^{-z}}{6}\\int_0^z t^3(z-t)\\,dt\\\\\n&=\\frac{e^{-z}}{6}\\int_0^z(zt^3-t^4)\\,dt.\n\\end{aligned}$$",
      "逐项积分时，$zt^3$ 的原函数为 $\\frac{zt^4}{4}$，$t^4$ 的原函数为 $\\frac{t^5}{5}$。将上限 $t=z$ 和下限 $t=0$ 分别代入：\n$$\\begin{aligned}\nf_{S_3}(z)\n&=\\frac{e^{-z}}{6}\\left[\\frac{zt^4}{4}-\\frac{t^5}{5}\\right]_0^z\\\\\n&=\\frac{e^{-z}}{6}\\left(\\frac{z\\cdot z^4}{4}-\\frac{z^5}{5}\\right)\\\\\n&=\\frac{z^5e^{-z}}{6}\\left(\\frac{1}{4}-\\frac{1}{5}\\right).\n\\end{aligned}$$",
      "括号中的差为 $\\frac{1}{4}-\\frac{1}{5}=\\frac{5-4}{20}=\\frac{1}{20}$。因此总分母为 $6\\cdot20=120=5!$，三周需求总量的密度为\n$$f_{S_3}(z)=\\begin{cases}\n\\frac{z^5e^{-z}}{120}=\\frac{z^5e^{-z}}{5!},&z>0,\\\\\n0,&z\\le0.\n\\end{cases}$$",
      "核对两个密度的总面积。记 $I_m=\\int_0^\\infty z^me^{-z}\\,dz$。对于正整数 $m$，取 $u=z^m$、$dv=e^{-z}\\,dz$，则 $du=mz^{m-1}\\,dz$、$v=-e^{-z}$。分部积分得到\n$$I_m=[-z^me^{-z}]_0^\\infty\n+m\\int_0^\\infty z^{m-1}e^{-z}\\,dz.$$",
      "当 $z\\to+\\infty$ 时，指数衰减快于多项式增长，故 $z^me^{-z}\\to0$；当 $z=0$ 且 $m\\ge1$ 时，该项也为零。因此 $I_m=mI_{m-1}$，而\n$$I_0=\\int_0^\\infty e^{-z}\\,dz=[-e^{-z}]_0^\\infty=1.$$",
      "反复使用递推式，得到 $I_m=m(m-1)\\cdots1\\cdot I_0=m!$。分别取 $m=3$ 和 $m=5$，便可验证\n$$\\begin{aligned}\n\\int_0^\\infty f_{S_2}(z)\\,dz&=\\frac{I_3}{3!}=\\frac{3!}{3!}=1,\\\\\n\\int_0^\\infty f_{S_3}(z)\\,dz&=\\frac{I_5}{5!}=\\frac{5!}{5!}=1.\n\\end{aligned}$$"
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
      "（1）判断独立性，先求两个边缘密度。固定 $x>0$ 时，联合密度在 $y>0$ 上非零。把与 $y$ 无关的因子提出积分号，写成\n$$f_X(x)=\\int_0^\\infty\\frac{1}{2}(x+y)e^{-x}e^{-y}\\,dy\n=\\frac{1}{2}e^{-x}\\int_0^\\infty(x+y)e^{-y}\\,dy.$$",
      "把积分拆成两项。由于积分变量是 $y$，第一项中的 $x$ 可以提出积分号，因此\n$$\\int_0^\\infty(x+y)e^{-y}\\,dy\n=x\\int_0^\\infty e^{-y}\\,dy+\\int_0^\\infty ye^{-y}\\,dy.$$\n其中 $\\int_0^\\infty e^{-y}\\,dy=[-e^{-y}]_0^\\infty=0-(-1)=1$。",
      "第二项用分部积分，取 $u=y$，$dv=e^{-y}\\,dy$，则 $du=dy$，$v=-e^{-y}$。由于 $\\lim_{y\\to\\infty}ye^{-y}=0$，有\n$$\\int_0^\\infty ye^{-y}\\,dy\n=[-ye^{-y}]_0^\\infty+\\int_0^\\infty e^{-y}\\,dy\n=0+1=1.$$",
      "把两项积分的值代回，得到\n$$f_X(x)=\\frac{1}{2}e^{-x}(x\\cdot1+1)\n=\\frac{x+1}{2}e^{-x},\\qquad x>0.$$\n交换 $x,y$ 后联合密度及其非零区域均不变，故 $f_Y(y)=\\frac{y+1}{2}e^{-y}$（$y>0$）。两个边缘密度在各自其余位置均为 $0$。",
      "若 $X,Y$ 独立，联合密度应几乎处处等于两个边缘密度的乘积。在第一象限内先算乘积，再减去联合密度，得到\n$$\\begin{aligned}\nf_X(x)f_Y(y)-f(x,y)\n&=\\frac{(x+1)(y+1)}{4}e^{-(x+y)}\n-\\frac{x+y}{2}e^{-(x+y)}\\\\\n&=\\frac{1}{4}\\big[(x+1)(y+1)-2(x+y)\\big]e^{-(x+y)}.\n\\end{aligned}$$",
      "展开括号并分组提取公因子，有\n$$\\begin{aligned}\n(x+1)(y+1)-2(x+y)\n&=xy+x+y+1-2x-2y\\\\\n&=xy-x-y+1\\\\\n&=x(y-1)-(y-1)\\\\\n&=(x-1)(y-1).\n\\end{aligned}$$\n所以两密度之差为 $\\frac{1}{4}(x-1)(y-1)e^{-(x+y)}$。",
      "在整个 $(0,1)^2$ 内，$x-1$ 与 $y-1$ 都小于 $0$，两者相乘为正，指数因子也为正。因此两密度在一个面积为 $1$ 的区域内不相等，不满足几乎处处相等的要求，故 $X,Y$ 不独立。",
      "（2）令 $Z=X+Y$。即使 $X,Y$ 不独立，仍可沿着 $x+y=z$ 对联合密度积分。把 $y$ 写成 $z-x$，用和的密度公式\n$$f_Z(z)=\\int_{-\\infty}^{\\infty}f(x,z-x)\\,dx.$$",
      "要使被积函数非零，必须同时有 $x>0$ 和 $z-x>0$。第二个条件等价于 $x<z$，故积分区间为 $0<x<z$。只有 $z>0$ 时这个区间才存在，$z\\le0$ 时 $f_Z(z)=0$。",
      "当 $z>0$ 时，将 $y=z-x$ 代入联合密度。由于 $x+(z-x)=z$，被积函数与 $x$ 无关，因此\n$$\\begin{aligned}\nf_Z(z)\n&=\\int_0^z\\frac{1}{2}[x+(z-x)]e^{-[x+(z-x)]}\\,dx\\\\\n&=\\frac{1}{2}ze^{-z}[x]_0^z\\\\\n&=\\frac{1}{2}ze^{-z}(z-0)\n=\\frac{1}{2}z^2e^{-z}.\n\\end{aligned}$$",
      "把两个取值范围合并，得到总和的概率密度\n$$f_Z(z)=\n\\begin{cases}\n\\frac{1}{2}z^2e^{-z},&z>0,\\\\\n0,&z\\le0.\n\\end{cases}$$"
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
      "由于 $X,Y$ 相互独立，联合密度可以写成 $f_X(x)f_Y(y)$。令 $Z=X+Y$，把 $y=z-x$ 代入，使用卷积公式\n$$f_Z(z)=\\int_{-\\infty}^{\\infty}f_X(x)f_Y(z-x)\\,dx.$$",
      "第一个密度因子非零要求 $x>1$，第二个密度因子非零要求 $z-x>1$。把后一个不等式移项得到 $x<z-1$，所以两个因子同时非零的范围是 $1<x<z-1$。",
      "积分区间的右端点必须大于左端点，即 $z-1>1$，也就是 $z>2$。当 $z=2$ 时两端点重合，当 $z<2$ 时没有满足条件的 $x$，因此 $z\\le2$ 时 $f_Z(z)=0$。",
      "当 $z>2$ 且 $1<x<z-1$ 时，两个密度因子都可以使用题给的指数表达式。将指数相加，得到\n$$\\begin{aligned}\nf_X(x)f_Y(z-x)\n&=e^{1-x}e^{1-(z-x)}\\\\\n&=e^{1-x+1-z+x}\\\\\n&=e^{2-z}.\n\\end{aligned}$$",
      "对固定的 $z$，$e^{2-z}$ 与积分变量 $x$ 无关，可以提出积分号。剩下的积分就是区间长度，因此\n$$\\begin{aligned}\nf_Z(z)\n&=\\int_1^{z-1}e^{2-z}\\,dx\\\\\n&=e^{2-z}[x]_1^{z-1}\\\\\n&=e^{2-z}[(z-1)-1]\\\\\n&=(z-2)e^{2-z}.\n\\end{aligned}$$",
      "合并 $z>2$ 和 $z\\le2$ 两种情形，得到\n$$f_Z(z)=\n\\begin{cases}\n(z-2)e^{2-z},&z>2,\\\\\n0,&z\\le2.\n\\end{cases}$$"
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
      "由于 $X,Y$ 独立，且两者在正半轴上的密度都是 $e^{-t}$，故联合密度为\n$$f(x,y)=\n\\begin{cases}\ne^{-x}e^{-y}=e^{-(x+y)},&x>0,\\ y>0,\\\\\n0,&\\text{其他}.\n\\end{cases}$$\n两者几乎必然为正，所以比值 $Z=\\frac{Y}{X}$ 也几乎必然为正。",
      "先求分布函数 $F_Z(z)=P(Z\\le z)$。当 $z\\le0$ 时，$F_Z(z)=0$。当 $z>0$ 时，由于分母 $X>0$ 几乎必然成立，不等式两边乘以 $X$ 不改变方向，故\n$$F_Z(z)=P\\left(\\frac{Y}{X}\\le z\\right)=P(Y\\le zX).$$",
      "在第一象限内，事件 $Y\\le zX$ 对应直线 $y=zx$ 下方的区域。固定任意 $x>0$，$y$ 从 $0$ 取到 $zx$，而 $x$ 没有有限的上界，因此\n$$F_Z(z)=\\int_0^\\infty\\int_0^{zx}e^{-x}e^{-y}\\,dy\\,dx.$$",
      "先对 $y$ 积分，此时 $x,z$ 都视为常数。利用 $e^{-y}$ 的原函数 $-e^{-y}$，得到\n$$\\int_0^{zx}e^{-y}\\,dy\n=[-e^{-y}]_0^{zx}\n=-e^{-zx}-(-1)\n=1-e^{-zx}.$$",
      "将内层积分代回，展开乘积，并利用 $e^{-x}e^{-zx}=e^{-(1+z)x}$，把外层积分拆开：\n$$\\begin{aligned}\nF_Z(z)\n&=\\int_0^\\infty e^{-x}(1-e^{-zx})\\,dx\\\\\n&=\\int_0^\\infty e^{-x}\\,dx-\\int_0^\\infty e^{-(1+z)x}\\,dx.\n\\end{aligned}$$",
      "第一项为 $[-e^{-x}]_0^\\infty=1$。第二项中 $1+z>0$，所以当 $x\\to\\infty$ 时指数项趋于 $0$，从而\n$$\\int_0^\\infty e^{-(1+z)x}\\,dx\n=\\left[-\\frac{e^{-(1+z)x}}{1+z}\\right]_0^\\infty\n=0-\\left(-\\frac{1}{1+z}\\right)\n=\\frac{1}{1+z}.$$",
      "两项相减并通分，得到正半轴上的分布函数\n$$F_Z(z)=1-\\frac{1}{1+z}\n=\\frac{1+z-1}{1+z}\n=\\frac{z}{1+z},\\qquad z>0.$$\n当 $z\\downarrow0$ 时该式趋于 $0$，与 $z\\le0$ 时的分布函数衔接。",
      "在 $z>0$ 时使用商的求导法则，得到\n$$F_Z'(z)=\\frac{1\\cdot(1+z)-z\\cdot1}{(1+z)^2}\n=\\frac{1}{(1+z)^2}.$$\n负半轴上分布函数恒为 $0$，在单点 $z=0$ 处密度也可取 $0$，因此\n$$f_Z(z)=\n\\begin{cases}\n\\frac{1}{(1+z)^2},&z>0,\\\\\n0,&z\\le0.\n\\end{cases}$$"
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
      "矩形面积为 $A=XY$。由于 $X,Y$ 独立，且各自在 $(0,1)$ 内的密度均为 $1$，联合密度在单位正方形 $0<x<1,\\ 0<y<1$ 内等于 $1\\cdot1=1$，在方形外为 $0$。",
      "由 $0<X<1$ 和 $0<Y<1$ 知 $0<A<1$ 几乎必然成立。因此 $a\\le0$ 时 $F_A(a)=0$，$a\\ge1$ 时 $F_A(a)=1$，只需计算 $0<a<1$ 时的分布函数。",
      "当 $0<a<1$ 时，$F_A(a)=P(XY\\le a)$ 等于单位正方形内满足 $xy\\le a$ 的区域面积。固定 $x>0$，将不等式两边除以 $x$，得到 $y\\le\\frac{a}{x}$，同时还要求 $y<1$。",
      "当 $0<x\\le a$ 时，$\\frac{a}{x}\\ge1$，所以从 $y=0$ 到 $y=1$ 的整条竖直切片都满足条件。这部分面积为\n$$\\int_0^a\\int_0^1 1\\,dy\\,dx\n=\\int_0^a1\\,dx=[x]_0^a=a.$$",
      "当 $a<x<1$ 时，$0<\\frac{a}{x}<1$，竖直切片的上端落在曲线 $y=\\frac{a}{x}$ 上。先对 $y$ 积分，得到这部分面积为\n$$\\int_a^1\\int_0^{\\frac{a}{x}}1\\,dy\\,dx\n=\\int_a^1\\frac{a}{x}\\,dx.$$",
      "对 $x$ 积分时 $a$ 是常数，且 $x>0$ 时 $\\frac{1}{x}$ 的原函数为 $\\ln x$。因此第二部分面积为\n$$\\int_a^1\\frac{a}{x}\\,dx\n=a[\\ln x]_a^1\n=a(\\ln1-\\ln a)\n=-a\\ln a.$$",
      "把两部分面积相加，得到 $F_A(a)=a-a\\ln a$（$0<a<1$）。由于 $\\lim_{a\\downarrow0}a\\ln a=0$，且 $1-1\\cdot\\ln1=1$，所以这一段在两端分别与分布函数的值 $0$ 和 $1$ 衔接。",
      "对 $0<a<1$ 内的分布函数求导。用乘积求导法则计算 $a\\ln a$ 的导数，得到\n$$\\begin{aligned}\nf_A(a)\n&=1-\\left(1\\cdot\\ln a+a\\cdot\\frac{1}{a}\\right)\\\\\n&=1-(\\ln a+1)\\\\\n&=-\\ln a.\n\\end{aligned}$$",
      "在 $a<0$ 和 $a>1$ 时，分布函数分别恒为 $0$ 和 $1$，导数均为 $0$。两个端点处的密度也可取 $0$，故面积的概率密度为\n$$f_A(a)=\n\\begin{cases}\n-\\ln a,&0<a<1,\\\\\n0,&\\text{其他}.\n\\end{cases}$$"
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
      "由于 $X,Y$ 都服从 $N(0,\\sigma^2)$，它们的密度分别为\n$$f_X(x)=\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{x^2}{2\\sigma^2}},\n\\qquad\nf_Y(y)=\\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-\\frac{y^2}{2\\sigma^2}}.$$\n又因为 $X,Y$ 独立，联合密度等于这两个边缘密度的乘积。",
      "将两个密度的系数相乘、指数相加，得到\n$$\\begin{aligned}\nf_{X,Y}(x,y)\n&=\\frac{1}{(\\sqrt{2\\pi}\\sigma)^2}\ne^{-\\frac{x^2}{2\\sigma^2}-\\frac{y^2}{2\\sigma^2}}\\\\\n&=\\frac{1}{2\\pi\\sigma^2}\ne^{-\\frac{x^2+y^2}{2\\sigma^2}}.\n\\end{aligned}$$\n联合密度只随 $x^2+y^2$ 变化，所以在以原点为圆心的同一圆周上处处相等。",
      "距离 $Z=\\sqrt{X^2+Y^2}$ 不可能为负，故 $z<0$ 时 $F_Z(z)=0$。当 $z=0$ 时，只有 $X=Y=0$ 才满足 $Z\\le0$，而连续型随机向量落在单点的概率为 $0$，所以 $F_Z(0)=0$。",
      "当 $z>0$ 时，不等式 $\\sqrt{X^2+Y^2}\\le z$ 两边均非负，可以同时平方。因此所求概率等于联合密度在半径为 $z$ 的圆盘上的积分：\n$$F_Z(z)=P(X^2+Y^2\\le z^2)\n=\\iint_{x^2+y^2\\le z^2}\n\\frac{1}{2\\pi\\sigma^2}e^{-\\frac{x^2+y^2}{2\\sigma^2}}\\,dx\\,dy.$$",
      "采用极坐标 $x=r\\cos\\theta$，$y=r\\sin\\theta$，则\n$$x^2+y^2=r^2(\\cos^2\\theta+\\sin^2\\theta)=r^2.$$\n为覆盖整个圆盘，半径取 $0\\le r\\le z$，角度取 $0\\le\\theta<2\\pi$。",
      "极坐标变换的雅可比行列式为\n$$\\begin{vmatrix}\n\\cos\\theta&-r\\sin\\theta\\\\\n\\sin\\theta&r\\cos\\theta\n\\end{vmatrix}\n=r\\cos^2\\theta+r\\sin^2\\theta=r.$$\n由于 $r\\ge0$，其绝对值仍为 $r$，所以面积元应写成 $dx\\,dy=r\\,dr\\,d\\theta$。",
      "将积分区域、被积函数和面积元一起换成极坐标。由于被积函数与 $\\theta$ 无关，可以把角度积分单独写出：\n$$\\begin{aligned}\nF_Z(z)\n&=\\int_0^{2\\pi}\\int_0^z\n\\frac{1}{2\\pi\\sigma^2}e^{-\\frac{r^2}{2\\sigma^2}}r\\,dr\\,d\\theta\\\\\n&=\\frac{1}{2\\pi\\sigma^2}\n\\int_0^{2\\pi}d\\theta\n\\int_0^z re^{-\\frac{r^2}{2\\sigma^2}}\\,dr.\n\\end{aligned}$$",
      "角度积分为 $[\\theta]_0^{2\\pi}=2\\pi$，恰好与系数分母中的 $2\\pi$ 约去，剩下\n$$F_Z(z)=\\frac{2\\pi}{2\\pi\\sigma^2}\n\\int_0^z re^{-\\frac{r^2}{2\\sigma^2}}\\,dr\n=\\int_0^z\\frac{r}{\\sigma^2}e^{-\\frac{r^2}{2\\sigma^2}}\\,dr.$$",
      "注意指数 $-\\frac{r^2}{2\\sigma^2}$ 对 $r$ 的导数为 $-\\frac{r}{\\sigma^2}$，所以被积函数的原函数是 $-e^{-\\frac{r^2}{2\\sigma^2}}$。代入上下限，得到\n$$F_Z(z)=\\left[-e^{-\\frac{r^2}{2\\sigma^2}}\\right]_0^z\n=-e^{-\\frac{z^2}{2\\sigma^2}}+e^0\n=1-e^{-\\frac{z^2}{2\\sigma^2}}.$$",
      "当 $z>0$ 时，对分布函数应用复合函数求导法则，得到\n$$\\begin{aligned}\nF_Z'(z)\n&=-e^{-\\frac{z^2}{2\\sigma^2}}\n\\left(-\\frac{2z}{2\\sigma^2}\\right)\\\\\n&=\\frac{z}{\\sigma^2}e^{-\\frac{z^2}{2\\sigma^2}}.\n\\end{aligned}$$\n当 $z<0$ 时分布函数恒为 $0$，密度为 $0$。",
      "将 $z=0$ 处的密度也取为 $0$，得到\n$$f_Z(z)=\n\\begin{cases}\n\\frac{z}{\\sigma^2}e^{-\\frac{z^2}{2\\sigma^2}},&z>0,\\\\\n0,&z\\le0.\n\\end{cases}$$\n这与参数为 $\\sigma$ 的瑞利分布密度完全一致，故 $Z$ 服从该瑞利分布。"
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
      "（1）联合密度在整个平面上的积分必须等于 $1$。题给非零区域为 $0<x<1,\\ y>0$，两个变量的积分范围互不依赖，因此\n$$\\begin{aligned}\n1&=\\int_0^1\\int_0^\\infty be^{-(x+y)}\\,dy\\,dx\\\\\n&=b\\int_0^1e^{-x}\\,dx\\int_0^\\infty e^{-y}\\,dy.\n\\end{aligned}$$",
      "利用指数函数的原函数，分别计算两个积分：\n$$\\int_0^1e^{-x}\\,dx\n=[-e^{-x}]_0^1\n=-e^{-1}+1=1-e^{-1},$$\n$$\\int_0^\\infty e^{-y}\\,dy\n=[-e^{-y}]_0^\\infty\n=0-(-1)=1.$$",
      "代入归一化条件，得到 $1=b(1-e^{-1})\\cdot1$。由于 $1-e^{-1}>0$，等式两边同除以 $1-e^{-1}$，得到\n$$b=\\frac{1}{1-e^{-1}}.$$",
      "（2）求 $X$ 的边缘密度时，固定 $0<x<1$，对 $y$ 在正半轴上积分。利用第（1）问算出的积分值，得到\n$$\\begin{aligned}\nf_X(x)\n&=\\int_0^\\infty be^{-(x+y)}\\,dy\\\\\n&=be^{-x}\\int_0^\\infty e^{-y}\\,dy\\\\\n&=be^{-x}=\\frac{e^{-x}}{1-e^{-1}}.\n\\end{aligned}$$\n当 $x\\le0$ 或 $x\\ge1$ 时，$f_X(x)=0$。",
      "求 $Y$ 的边缘密度时，固定 $y>0$，对 $x$ 从 $0$ 积到 $1$，得到\n$$\\begin{aligned}\nf_Y(y)\n&=\\int_0^1be^{-(x+y)}\\,dx\\\\\n&=be^{-y}\\int_0^1e^{-x}\\,dx\\\\\n&=\\frac{e^{-y}}{1-e^{-1}}(1-e^{-1})\\\\\n&=e^{-y}.\n\\end{aligned}$$\n当 $y\\le0$ 时，$f_Y(y)=0$。",
      "为了在第（3）问中使用独立性，先检验两边缘密度的乘积。在 $0<x<1,\\ y>0$ 内，\n$$f_X(x)f_Y(y)\n=\\frac{e^{-x}}{1-e^{-1}}e^{-y}\n=be^{-(x+y)}\n=f(x,y).$$\n在该区域外至少有一个边缘密度为 $0$，乘积仍等于联合密度，故 $X,Y$ 独立。",
      "（3）令 $U=\\max(X,Y)$。最大值不超过 $u$，等价于 $X,Y$ 同时不超过 $u$。利用刚刚验证的独立性，得到\n$$\\begin{aligned}\nF_U(u)\n&=P(X\\le u,Y\\le u)\\\\\n&=P(X\\le u)P(Y\\le u)\\\\\n&=F_X(u)F_Y(u).\n\\end{aligned}$$",
      "当 $u<0$ 时，$X,Y$ 几乎必然为正，故 $F_U(u)=0$。当 $0\\le u<1$ 时，$u$ 落在 $X$ 的取值范围内，对其边缘密度积分得到\n$$F_X(u)=\\int_0^u\\frac{e^{-x}}{1-e^{-1}}\\,dx\n=\\frac{[-e^{-x}]_0^u}{1-e^{-1}}\n=\\frac{1-e^{-u}}{1-e^{-1}}.$$",
      "对任意 $u\\ge0$，由于 $Y$ 的密度在整个正半轴上都是 $e^{-y}$，其分布函数为\n$$F_Y(u)=\\int_0^u e^{-y}\\,dy\n=[-e^{-y}]_0^u\n=-e^{-u}+1=1-e^{-u}.$$",
      "当 $0\\le u<1$ 时，将两个边缘分布函数相乘，得到\n$$F_U(u)=\\frac{1-e^{-u}}{1-e^{-1}}(1-e^{-u})\n=\\frac{(1-e^{-u})^2}{1-e^{-1}}.$$\n特别地，代入 $u=0$ 时分子为 $(1-1)^2=0$，所以 $F_U(0)=0$。",
      "当 $u\\ge1$ 时，由于 $X<1$ 几乎必然成立，事件 $X\\le u$ 的概率为 $1$。此时只需考虑 $Y$ 是否超过 $u$，因此\n$$F_U(u)=1\\cdot F_Y(u)=1-e^{-u}.$$",
      "合并三个取值范围，得到\n$$F_U(u)=\n\\begin{cases}\n0,&u<0,\\\\\n\\frac{(1-e^{-u})^2}{1-e^{-1}},&0\\le u<1,\\\\\n1-e^{-u},&u\\ge1.\n\\end{cases}$$\n在 $u=1$ 处，左侧极限为 $\\frac{(1-e^{-1})^2}{1-e^{-1}}=1-e^{-1}$，与 $F_U(1)$ 相等。"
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
      "记四只元件的寿命为 $X_1,X_2,X_3,X_4$，最小寿命为 $M=\\min_{1\\le i\\le4}X_i$。“没有任何一只寿命短于 $180$ 小时”要求每只寿命都至少为 $180$ 小时，即\n$$\\{M\\ge180\\}=\\bigcap_{i=1}^4\\{X_i\\ge180\\}.$$",
      "先求单只元件达到这一寿命的概率。记单只寿命为 $X$，其均值为 $160$，标准差为 $\\sqrt{20^2}=20$。将 $X$ 标准化，令\n$$T=\\frac{X-160}{20},$$\n则 $T$ 近似服从标准正态分布 $N(0,1)$。",
      "对寿命门槛做相同的标准化。由于标准差 $20$ 为正，不等号方向不变，因此\n$$\\begin{aligned}\np=P(X\\ge180)\n&=P\\left(T\\ge\\frac{180-160}{20}\\right)\\\\\n&=P\\left(T\\ge\\frac{20}{20}\\right)\\\\\n&=P(T\\ge1).\n\\end{aligned}$$",
      "标准正态分布是连续分布，恰好取 $1$ 的概率为 $0$。用 $\\Phi$ 表示其分布函数，查标准正态分布表或计算得到 $\\Phi(1)\\approx0.841345$，故\n$$p\\approx1-\\Phi(1)\\approx1-0.841345=0.158655.$$",
      "按独立同分布抽样处理，四只元件达到门槛的事件相互独立，每个事件的概率都是 $p$，所以交事件的概率为\n$$\\begin{aligned}\nP(M\\ge180)\n&=\\prod_{i=1}^4P(X_i\\ge180)\\\\\n&=p\\cdot p\\cdot p\\cdot p\\\\\n&\\approx[1-\\Phi(1)]^4.\n\\end{aligned}$$",
      "代入单只元件达到门槛的概率，先平方再平方，得到\n$$P(M\\ge180)\\approx(0.158655)^4\n\\approx(0.0251714)^2\n\\approx0.000634.$$\n换算成百分数约为 $0.0634\\%$。这里使用了四只寿命相互独立的假设，仅知道各自的寿命分布不能确定该交事件的概率。"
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
      "（1）先求单次读数的分布函数。瑞利分布在 $z\\ge0$ 时有 $F_X(z)=1-e^{-\\frac{z^2}{2\\sigma^2}}$。代入尺度参数 $\\sigma=2$，分母为 $2\\sigma^2=2\\cdot2^2=8$，因此\n$$F_X(z)=\n\\begin{cases}\n0,&z<0,\\\\\n1-e^{-\\frac{z^2}{8}},&z\\ge0.\n\\end{cases}$$",
      "令 $Z=\\max(X_1,\\ldots,X_5)$。只要有一次读数超过 $z$，最大读数就会超过 $z$，所以最大读数不超过 $z$ 等价于五次读数全部不超过 $z$，即\n$$\\{Z\\le z\\}=\\bigcap_{i=1}^5\\{X_i\\le z\\}.$$",
      "五次读数相互独立，因此上述五个事件的交概率等于各自概率的乘积。又因为五次读数同分布，每个因子都为 $F_X(z)$，故\n$$F_Z(z)=P(X_1\\le z,\\ldots,X_5\\le z)\n=\\prod_{i=1}^5F_X(z)\n=[F_X(z)]^5.$$",
      "当 $z<0$ 时，$F_X(z)=0$，所以 $F_Z(z)=0^5=0$。当 $z\\ge0$ 时，将单次读数的分布函数代入五次方，得到\n$$F_Z(z)=\n\\begin{cases}\n0,&z<0,\\\\\n\\left(1-e^{-\\frac{z^2}{8}}\\right)^5,&z\\ge0.\n\\end{cases}$$",
      "（2）最大读数超过 $4$ 的对立事件是五次读数全部不超过 $4$。先计算单次读数不超过 $4$ 的概率：\n$$F_X(4)=1-e^{-\\frac{4^2}{8}}\n=1-e^{-\\frac{16}{8}}\n=1-e^{-2}\n\\approx1-0.135335=0.864665.$$",
      "利用第（1）问的分布函数取补概率，得到\n$$\\begin{aligned}\nP(Z>4)\n&=1-P(Z\\le4)\\\\\n&=1-F_Z(4)\\\\\n&=1-(1-e^{-2})^5\\\\\n&\\approx1-0.4833\\\\\n&=0.5167.\n\\end{aligned}$$"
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
      "令 $M=\\min(X,Y)$。由于 $a\\le b$，只要 $M>b$，就一定有 $M>a$，所以 $\\{M>b\\}\\subseteq\\{M>a\\}$。从 $\\{M>a\\}$ 中去掉 $\\{M>b\\}$，剩下的正是 $\\{a<M\\le b\\}$。",
      "上述两个部分互不相交，因此\n$$P(M>a)=P(a<M\\le b)+P(M>b).$$\n将最后一项移到等号左边，便把所求区间概率写成两个尾概率之差：\n$$P(a<M\\le b)=P(M>a)-P(M>b).$$",
      "对任意实数 $t$，两个数中较小的一个大于 $t$，要求两个数都大于 $t$。反过来，若二者都大于 $t$，最小值也必然大于 $t$，故\n$$\\{M>t\\}=\\{X>t\\}\\cap\\{Y>t\\}.$$",
      "由于 $X,Y$ 相互独立，事件 $\\{X>t\\}$ 和 $\\{Y>t\\}$ 也相互独立。再利用两变量同分布，即 $P(Y>t)=P(X>t)$，得到\n$$\\begin{aligned}\nP(M>t)\n&=P(X>t)P(Y>t)\\\\\n&=P(X>t)P(X>t)\\\\\n&=P(X>t)^2.\n\\end{aligned}$$",
      "分别取 $t=a$ 和 $t=b$，得到 $P(M>a)=P(X>a)^2$ 与 $P(M>b)=P(X>b)^2$。代回区间概率的表达式，便有\n$$P(a<\\min(X,Y)\\le b)\n=P(X>a)^2-P(X>b)^2.$$",
      "当 $a=b$ 时，左边对应空事件，右边是两个相同的概率平方之差，两边均为 $0$。证明中始终使用严格大于，保留了 $M=b$ 这一可能情形，因此结论对有跳点的离散分布也成立。"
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
      "固定任意非负整数 $i$，考虑事件 $\\{Z=i\\}=\\{X+Y=i\\}$。若其中 $X=k$，则为使两者之和等于 $i$，必须有 $Y=i-k$，所以确定第一项的取值后，第二项的取值也随之确定。",
      "由于 $X,Y$ 都只取非负整数，必须同时满足 $k\\ge0$ 和 $i-k\\ge0$。后一个不等式等价于 $k\\le i$，故 $k$ 可依次取 $0,1,\\ldots,i$，共有 $i-0+1=i+1$ 种取值组合。",
      "对每个 $k=0,1,\\ldots,i$，记 $A_k=\\{X=k,Y=i-k\\}$。每个 $A_k$ 都使 $X+Y=k+(i-k)=i$，而任何满足 $X+Y=i$ 的结果也必然落入其中一个 $A_k$，因此\n$$\\{Z=i\\}=\\bigcup_{k=0}^i A_k.$$",
      "若 $k\\ne j$，事件 $A_k$ 要求 $X=k$，事件 $A_j$ 要求 $X=j$。同一个随机变量不可能同时取两个不同的值，所以 $A_k$ 与 $A_j$ 互斥。利用互斥事件的概率加法公式，得到\n$$P(Z=i)=\\sum_{k=0}^iP(A_k).$$",
      "由于 $X,Y$ 独立，事件 $\\{X=k\\}$ 与 $\\{Y=i-k\\}$ 相互独立。利用题给的两个概率质量函数，逐项计算\n$$\\begin{aligned}\nP(A_k)\n&=P(X=k,Y=i-k)\\\\\n&=P(X=k)P(Y=i-k)\\\\\n&=p(k)q(i-k).\n\\end{aligned}$$",
      "将每一项的概率代回求和式，得到\n$$\\begin{aligned}\nP(Z=i)\n&=p(0)q(i)+p(1)q(i-1)+\\cdots+p(i)q(0)\\\\\n&=\\sum_{k=0}^i p(k)q(i-k),\\qquad i=0,1,\\ldots.\n\\end{aligned}$$\n当 $i=0$ 时求和只有 $p(0)q(0)$ 一项。由于两个非负整数之和仍是非负整数，$Z$ 取其他值的概率均为 $0$。",
      "核对总概率时，令 $r=i-k$。每一对非负整数 $(k,r)$ 都唯一对应 $i=k+r$，所以对 $i$ 和 $k$ 求和恰好遍历所有非负整数对。各项非负，可以重新排列求和次序，得到\n$$\\begin{aligned}\n\\sum_{i=0}^\\infty P(Z=i)\n&=\\sum_{i=0}^\\infty\\sum_{k=0}^i p(k)q(i-k)\\\\\n&=\\sum_{k=0}^\\infty\\sum_{r=0}^\\infty p(k)q(r)\\\\\n&=\\left(\\sum_{k=0}^\\infty p(k)\\right)\n\\left(\\sum_{r=0}^\\infty q(r)\\right)\\\\\n&=1\\cdot1=1.\n\\end{aligned}$$"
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
      "因为 $X,Y$ 都只能取非负整数，所以 $Z=X+Y$ 也只能取非负整数。固定 $k=0,1,2,\\ldots$，若 $X=i$，要使 $Z=k$，就必须有 $Y=k-i$，其中 $0\\le i\\le k$。",
      "当 $i$ 依次取 $0,1,\\ldots,k$ 时，各种拆法包含了 $Z=k$ 的全部可能。不同拆法要求 $X$ 取不同的值，因而对应的事件互斥，可以把概率相加：\n$$P(Z=k)=\\sum_{i=0}^k P(X=i,Y=k-i).$$",
      "由于 $X,Y$ 相互独立，每种拆法的联合概率等于两个边缘概率的乘积。分别代入参数为 $\\lambda_1,\\lambda_2$ 的泊松分布律，得到\n$$\\begin{aligned}\nP(Z=k)\n&=\\sum_{i=0}^k P(X=i)P(Y=k-i)\\\\\n&=\\sum_{i=0}^k e^{-\\lambda_1}\\frac{\\lambda_1^i}{i!}\\,e^{-\\lambda_2}\\frac{\\lambda_2^{k-i}}{(k-i)!}.\n\\end{aligned}$$",
      "两个指数因子的乘积为 $e^{-\\lambda_1}e^{-\\lambda_2}=e^{-(\\lambda_1+\\lambda_2)}$，与求和指标 $i$ 无关，可以提出求和号：\n$$P(Z=k)=e^{-(\\lambda_1+\\lambda_2)}\\sum_{i=0}^k\\frac{\\lambda_1^i\\lambda_2^{k-i}}{i!(k-i)!}.$$",
      "为了把分母中的两个阶乘凑成组合数，将每一项的分子、分母同乘 $k!$。利用组合数的定义，有\n$$\\frac{1}{i!(k-i)!}=\\frac{1}{k!}\\cdot\\frac{k!}{i!(k-i)!}=\\frac{1}{k!}\\binom{k}{i}.$$",
      "把 $\\frac{1}{k!}$ 提到求和号外。余下的和式恰好是 $(\\lambda_1+\\lambda_2)^k$ 的二项式展开式，因此\n$$\\begin{aligned}\nP(Z=k)\n&=\\frac{e^{-(\\lambda_1+\\lambda_2)}}{k!}\\sum_{i=0}^k\\binom{k}{i}\\lambda_1^i\\lambda_2^{k-i}\\\\\n&=\\frac{e^{-(\\lambda_1+\\lambda_2)}(\\lambda_1+\\lambda_2)^k}{k!}.\n\\end{aligned}$$",
      "上式对每个非负整数 $k$ 都成立，而 $Z$ 取负数或非整数的概率为零。这就给出了 $Z$ 的整个分布律，与参数为 $\\lambda_1+\\lambda_2$ 的泊松分布律一致，故 $Z\\sim\\pi(\\lambda_1+\\lambda_2)$。"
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
      "记 $N=n_1+n_2$，$q=1-p$，先考虑 $0<p<1$。由于 $X$ 最多取 $n_1$，$Y$ 最多取 $n_2$，且两者均为非负整数，所以 $Z$ 的取值范围是 $0,1,\\ldots,N$。",
      "固定整数 $k$，其中 $0\\le k\\le N$。若第一组成功 $i$ 次，第二组就必须成功 $k-i$ 次。两组的成功次数都不能超过各自的试验次数，故\n$$0\\le i\\le n_1,\\qquad 0\\le k-i\\le n_2.$$",
      "由 $k-i\\ge0$ 知 $i\\le k$，由 $k-i\\le n_2$ 知 $i\\ge k-n_2$。把这两个条件与 $0\\le i\\le n_1$ 合并，得到求和的上下限\n$$L=\\max(0,k-n_2)\\le i\\le\\min(k,n_1)=H.$$",
      "不同的 $i$ 对应互斥事件，而 $X,Y$ 相互独立，所以每个事件的联合概率可以写成两个边缘概率的乘积：\n$$\\begin{aligned}\nP(Z=k)\n&=\\sum_{i=L}^H P(X=i,Y=k-i)\\\\\n&=\\sum_{i=L}^H P(X=i)P(Y=k-i).\n\\end{aligned}$$",
      "第一组成功 $i$ 次，失败 $n_1-i$ 次；第二组成功 $k-i$ 次，失败 $n_2-(k-i)=n_2-k+i$ 次。分别代入二项分布律，得到\n$$P(Z=k)=\\sum_{i=L}^H\\binom{n_1}{i}p^iq^{n_1-i}\\binom{n_2}{k-i}p^{k-i}q^{n_2-k+i}.$$",
      "两组的成功率都是 $p$，失败率都是 $q$，所以可以分别合并同底数的幂。成功次数和失败次数的总和分别为\n$$\\begin{aligned}\np^ip^{k-i}&=p^{i+k-i}=p^k,\\\\\nq^{n_1-i}q^{n_2-k+i}&=q^{n_1-i+n_2-k+i}=q^{N-k}.\n\\end{aligned}$$",
      "合并后的 $p^kq^{N-k}$ 与 $i$ 无关，将它提出求和号，剩下的和式只涉及两组成功位置的选法：\n$$P(Z=k)=p^kq^{N-k}\\sum_{i=L}^H\\binom{n_1}{i}\\binom{n_2}{k-i}.$$",
      "从全部 $N$ 个试验位置中选出 $k$ 个成功位置，直接选共有 $\\binom{N}{k}$ 种。若规定第一组选出 $i$ 个位置，则第一组有 $\\binom{n_1}{i}$ 种选法，第二组有 $\\binom{n_2}{k-i}$ 种选法，两者相乘就是这一类的选法数。",
      "每种选法在第一组中选出的位置数都是唯一的，所以按 $i=L,\\ldots,H$ 分类，既不重复也不遗漏。两种计数方法给出同一总数，即\n$$\\sum_{i=L}^H\\binom{n_1}{i}\\binom{n_2}{k-i}=\\binom{N}{k}.$$",
      "把这个组合恒等式代回概率表达式，再将 $N=n_1+n_2$ 和 $q=1-p$ 代入，得到\n$$\\begin{aligned}\nP(Z=k)\n&=\\binom{N}{k}p^kq^{N-k}\\\\\n&=\\binom{n_1+n_2}{k}p^k(1-p)^{n_1+n_2-k},\n\\quad k=0,1,\\ldots,n_1+n_2.\n\\end{aligned}$$",
      "当 $p=0$ 时，两组都必定没有成功，故 $Z=0$；当 $p=1$ 时，两组试验都必定成功，故 $Z=n_1+n_2$。这也符合相应的二项分布，所以对所有 $0\\le p\\le1$，均有 $Z\\sim b(n_1+n_2,p)$。"
    ],
    "answer": "$P(Z=k)=\\binom{n_1+n_2}k p^k(1-p)^{n_1+n_2-k}$（$k=0,\\ldots,n_1+n_2$），所以 $Z\\sim b(n_1+n_2,p)$。",
    "check": "书后第 416 页略。取 $n_1=n_2=1$，得到 $(q^2,2pq,p^2)$，符合独立做两次试验的结果。若两组成功率不同，卷积求和时一般无法提出与 $i$ 无关的公因子 $p^kq^{N-k}$。",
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
      "记 $a_{xy}=100P(X=x,Y=y)$，其中 $x$ 对应列，$y$ 对应行。矩阵中的数已经是实际概率的 $100$ 倍，因此可以先把符合条件的格子中的数相加，再将总和除以 $100$。",
      "（1）求 $P(X=2\\mid Y=2)$ 时，已知 $Y=2$，只看 $Y=2$ 这一行。该行的数字之和为 $1+3+5+5+5+6=25$，其中 $X=2$ 对应的格子为 $5$，故\n$$P(X=2\\mid Y=2)=\\frac{P(X=2,Y=2)}{P(Y=2)}=\\frac{\\frac{5}{100}}{\\frac{25}{100}}=\\frac{5}{25}=0.2.$$",
      "（1）求 $P(Y=3\\mid X=0)$ 时，已知 $X=0$，只看 $X=0$ 这一列。该列的数字之和为 $0+1+1+1=3$，其中 $Y=3$ 对应的格子为 $1$，故\n$$P(Y=3\\mid X=0)=\\frac{P(X=0,Y=3)}{P(X=0)}=\\frac{\\frac{1}{100}}{\\frac{3}{100}}=\\frac{1}{3}.$$",
      "（2）令 $V=\\max(X,Y)$。要使 $V=k$，两个数都不能超过 $k$，且至少有一个等于 $k$。先取 $x=k,y\\le k$ 的格子，再取 $y=k,x<k$ 的格子，这样对角格 $(k,k)$ 只计算一次。",
      "（2）当 $k=0$ 时，只有 $(0,0)$ 一个格子。当 $k=1$ 时，先取 $X=1$ 列中 $Y=0,1$ 的两格，再取 $Y=1$ 行中 $X=0$ 的一格，得到\n$$\\begin{aligned}\n100P(V=0)&=0,\\\\\n100P(V=1)&=(1+2)+1=4.\n\\end{aligned}$$",
      "（2）当 $k=2$ 时，先取 $X=2$ 列的前三格，再取 $Y=2$ 行的前两格。当 $k=3$ 时，先取 $X=3$ 整列，再取 $Y=3$ 行的前三格，得到\n$$\\begin{aligned}\n100P(V=2)&=(3+4+5)+(1+3)=12+4=16,\\\\\n100P(V=3)&=(5+5+5+6)+(1+2+4)=21+7=28.\n\\end{aligned}$$",
      "（2）因为 $Y$ 最大只能取 $3$，所以最大值为 $4$ 或 $5$ 时，只能由 $X$ 取得这个最大值，而 $Y$ 可以取遍 $0,1,2,3$。分别将对应的整列相加：\n$$\\begin{aligned}\n100P(V=4)&=7+6+5+6=24,\\\\\n100P(V=5)&=9+8+6+5=28.\n\\end{aligned}$$",
      "（2）按 $V=0,1,2,3,4,5$ 的顺序排列，把各项除以 $100$，得到最大值的分布律\n$$p_V=\\frac{1}{100}(0,4,16,28,24,28).$$\n各项分子之和为 $0+4+16+28+24+28=100$，概率之和为 $1$。",
      "（3）令 $U=\\min(X,Y)$。因为 $Y\\le3$，所以 $U$ 只能取 $0,1,2,3$。要使 $U=k$，两个数都不能小于 $k$，且至少有一个等于 $k$。先取 $y=k,x\\ge k$ 的格子，再取 $x=k,y>k$ 的格子。",
      "（3）当 $k=0$ 时，取 $Y=0$ 整行，再取 $X=0$ 列中 $Y=1,2,3$ 的三格。这样既包括了所有至少有一个数为零的情形，又避免重复计算 $(0,0)$：\n$$\\begin{aligned}\n100P(U=0)\n&=(0+1+3+5+7+9)+(1+1+1)\\\\\n&=25+3=28.\n\\end{aligned}$$",
      "（3）当 $k=1$ 时，取 $Y=1$ 行中 $X=1,2,3,4,5$ 的五格，再取 $X=1$ 列中 $Y=2,3$ 的两格。凡是含有零的格子都不符合条件，因此\n$$\\begin{aligned}\n100P(U=1)\n&=(2+4+5+6+8)+(3+2)\\\\\n&=25+5=30.\n\\end{aligned}$$",
      "（3）当 $k=2$ 时，取 $Y=2$ 行中 $X\\ge2$ 的四格，再取 $(2,3)$ 一格。当 $k=3$ 时，因 $Y$ 不可能大于 $3$，只取 $Y=3$ 行中 $X\\ge3$ 的三格：\n$$\\begin{aligned}\n100P(U=2)&=(5+5+5+6)+4=21+4=25,\\\\\n100P(U=3)&=6+6+5=17.\n\\end{aligned}$$",
      "（3）按 $U=0,1,2,3$ 的顺序排列，把各项除以 $100$，得到最小值的分布律\n$$p_U=\\frac{1}{100}(28,30,25,17).$$\n各项分子之和为 $28+30+25+17=100$，概率之和为 $1$。",
      "（4）令 $W=X+Y$，其最小可能值为 $0+0=0$，最大可能值为 $5+3=8$。固定 $W=k$ 后，若 $Y=y$，则 $X=k-y$。因此 $y$ 每增加 $1$，对应的 $x$ 就减少 $1$，在表中沿斜线取格。",
      "（4）由于 $0\\le x=k-y\\le5$，所以 $k-5\\le y\\le k$。再结合 $0\\le y\\le3$，得到 $\\max(0,k-5)\\le y\\le\\min(3,k)$。各格对应互斥事件，故\n$$100P(W=k)=\\sum_{y=\\max(0,k-5)}^{\\min(3,k)}a_{k-y,y}.$$",
      "（4）当 $k=0,1,2,3$ 时，$y$ 从 $0$ 取到 $k$，相应的 $x$ 从 $k$ 减到 $0$。例如 $k=2$ 时依次取 $(2,0),(1,1),(0,2)$。逐条斜线相加，得到\n$$\\begin{aligned}\n100P(W=0)&=0,\\\\\n100P(W=1)&=1+1=2,\\\\\n100P(W=2)&=3+2+1=6,\\\\\n100P(W=3)&=5+4+3+1=13.\n\\end{aligned}$$",
      "（4）当 $k=4,5$ 时，$y$ 都可以取 $0,1,2,3$。此时 $k=4$ 对应的 $x$ 依次为 $4,3,2,1$，$k=5$ 对应的 $x$ 依次为 $5,4,3,2$，所以\n$$\\begin{aligned}\n100P(W=4)&=7+5+5+2=19,\\\\\n100P(W=5)&=9+6+5+4=24.\n\\end{aligned}$$",
      "（4）当 $k=6,7,8$ 时，因 $X\\le5$，$y$ 必须分别从 $1,2,3$ 开始取，且最多取到 $3$。因此三条斜线依次只剩三格、两格和一格：\n$$\\begin{aligned}\n100P(W=6)&=8+5+6=19,\\\\\n100P(W=7)&=6+6=12,\\\\\n100P(W=8)&=5.\n\\end{aligned}$$",
      "（4）按 $W=0,1,\\ldots,8$ 的顺序排列，把各项除以 $100$，得到和的分布律\n$$p_W=\\frac{1}{100}(0,2,6,13,19,24,19,12,5).$$\n各项分子之和为 $0+2+6+13+19+24+19+12+5=100$，概率之和为 $1$。"
    ],
    "answer": "（1）$0.2,\\ \\frac{1}{3}$。其余各分布从 0 起按整数递增排列，以下向量都须除以 100。\n$$\\begin{aligned}\n100p_V&=(0,4,16,28,24,28),\\\\\n100p_U&=(28,30,25,17),\\\\\n100p_W&=(0,2,6,13,19,24,19,12,5).\n\\end{aligned}$$",
    "check": "与书后第 416 页一致。逐格枚举复算，三个向量各自合计 100。利用 $U+V=W$ 还可验算均值 $1.31+3.56=4.87$。",
    "question": "$X$ 的列依次对应 $0,1,2,3,4,5$，$Y$ 的行依次对应 $0,1,2,3$。将联合概率放大 100 倍后所得矩阵为$$\\begin{pmatrix}0&1&3&5&7&9\\\\1&2&4&5&6&8\\\\1&3&5&5&5&6\\\\1&2&4&6&6&5\\end{pmatrix}.$$① 求 $P(X=2\\mid Y=2)$ 及 $P(Y=3\\mid X=0)$。②③④ 分别求 $V=\\max(X,Y)$、$U=\\min(X,Y)$、$W=X+Y$ 的分布律。"
  }
];
