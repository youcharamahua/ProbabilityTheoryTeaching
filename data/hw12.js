HW[12]=[
  {
    "n": 1,
    "title": "掷一次硬币，选定整条轨道",
    "page": 321,
    "refs": [
      "12.1",
      "12.2"
    ],
    "tags": [
      "样本函数",
      "有限维分布",
      "示性函数"
    ],
    "question": "一枚公平硬币只掷一次。若正面朝上，取整条轨道 $X(t)=\\cos(\\pi t)$。若反面朝上，则取 $X(t)=2t$，$t\\in\\mathbb R$。求 $t=\\frac{1}{2}$ 和 $t=1$ 各自的一维分布函数，再求这两个时刻的联合分布函数。",
    "idea": "只用两行列出两次读数。两个时刻共用一次掷币结果，所以可能的读数对也只有两种。",
    "law": "记 $\\mathbf1\\{A\\}$ 为条件 $A$ 成立时取 1 的示性函数。联合分布函数 $F(u,v;s,t)=P(X(s)\\le u,X(t)\\le v)$，包括恰好落在边界上的点。",
    "steps": [
      "（1）先求两个时刻的一维分布函数。若硬币正面朝上，整条轨道都取 $X(t)=\\cos(\\pi t)$，两个时刻的读数依次为\n$$\\left(\\cos\\frac{\\pi}{2},\\cos\\pi\\right)=(0,-1).$$",
      "若硬币反面朝上，整条轨道都取 $X(t)=2t$，两个时刻的读数依次为\n$$\\left(2\\times\\frac{1}{2},2\\times1\\right)=(1,2).$$",
      "硬币公平，正面和反面出现的概率各为 $\\frac{1}{2}$。因此 $X(\\frac{1}{2})$ 取 $0,1$ 的概率各为 $\\frac{1}{2}$，而 $X(1)$ 取 $-1,2$ 的概率也各为 $\\frac{1}{2}$。",
      "计算 $P(X(\\frac{1}{2})\\le x)$ 时，$x<0$ 不包含任何取值，$0\\le x<1$ 只包含 $0$，$x\\ge1$ 包含两个取值。因此\n$$F\\left(x;\\frac{1}{2}\\right)=\\frac{1}{2}\\mathbf1\\{x\\ge0\\}+\\frac{1}{2}\\mathbf1\\{x\\ge1\\}.$$",
      "计算 $P(X(1)\\le x)$ 时，$x<-1$ 不包含任何取值，$-1\\le x<2$ 只包含 $-1$，$x\\ge2$ 包含两个取值。因此\n$$F(x;1)=\\frac{1}{2}\\mathbf1\\{x\\ge-1\\}+\\frac{1}{2}\\mathbf1\\{x\\ge2\\}.$$",
      "（2）求联合分布函数。两个时刻共用一次掷币结果，所以读数对只有 $(0,-1)$ 和 $(1,2)$ 两种，各以概率 $\\frac{1}{2}$ 出现，不能把两个时刻的取值任意搭配。",
      "事件 $\\{X(\\frac{1}{2})\\le u,X(1)\\le v\\}$ 要求读数对落在矩形 $(-\\infty,u]\\times(-\\infty,v]$ 内。正面的读数对要求 $u\\ge0,v\\ge-1$，反面的读数对要求 $u\\ge1,v\\ge2$。",
      "将矩形内各读数对的概率相加，边界上的点也计入，得到\n$$F\\left(u,v;\\frac{1}{2},1\\right)=\\frac{1}{2}\\mathbf1\\{u\\ge0,v\\ge-1\\}+\\frac{1}{2}\\mathbf1\\{u\\ge1,v\\ge2\\}.$$",
      "例如取 $u=0.5,v=1$，正面的读数对满足 $0\\le0.5,-1\\le1$，反面的读数对不满足要求，所以此时联合分布函数值为 $\\frac{1}{2}$。"
    ],
    "answer": "两个一维分布函数分别在 $0,1$ 及 $-1,2$ 由 0 跳到 $\\frac{1}{2}$ 再跳到 1。联合分布为\n$$F(u,v;\\frac{1}{2},1)=\\tfrac12\\mathbf1\\{u\\ge0,v\\ge-1\\}+\\tfrac12\\mathbf1\\{u\\ge1,v\\ge2\\}.$$",
    "check": "与书后第 421 页的分段结果等价。令 $v\\to+\\infty$ 或 $u\\to+\\infty$ 可分别还原两个边缘分布。"
  },
  {
    "n": 2,
    "title": "把是否越过阈值变成 0 和 1",
    "page": 321,
    "refs": [
      "12.2"
    ],
    "tags": [
      "示性函数",
      "均值函数",
      "自相关函数"
    ],
    "question": "给定随机过程 $X(t)$ 和固定实数 $x$，当 $X(t)\\le x$ 时令 $Y(t)=1$，其余时候令 $Y(t)=0$。用 $X$ 的一维及二维分布函数表示 $Y$ 的均值函数和自相关函数。",
    "idea": "0、1 变量的平均就是取到 1 的概率。两个 0、1 变量的乘积要等于 1，必须同时为 1。",
    "law": "$E[\\mathbf1_A]=P(A)$，$\\mathbf1_A\\mathbf1_B=\\mathbf1_{A\\cap B}$。过程的自相关为 $R_Y(s,t)=E[Y(s)Y(t)]$。",
    "steps": [
      "（1）求均值函数。固定时刻 $t$，记 $A_t=\\{X(t)\\le x\\}$。按照 $Y(t)$ 的定义，事件 $A_t$ 发生时 $Y(t)=1$，否则 $Y(t)=0$，因此 $Y(t)=\\mathbf1_{A_t}$。",
      "将 $Y(t)$ 的两个可能取值分别乘以对应概率再相加，得到\n$$\\begin{aligned}\n\\mu_Y(t)&=E[Y(t)]\\\\\n&=1\\cdot P(A_t)+0\\cdot P(A_t^c)\\\\\n&=P(X(t)\\le x)=F_X(x;t).\n\\end{aligned}$$",
      "（2）求自相关函数。再记 $A_s=\\{X(s)\\le x\\}$。由于两个读数都只能取 $0$ 或 $1$，只有 $A_s,A_t$ 同时发生时乘积才为 $1$，所以\n$$Y(s)Y(t)=\\mathbf1_{A_s}\\mathbf1_{A_t}=\\mathbf1_{A_s\\cap A_t}.$$",
      "对乘积取期望，示性函数的期望等于对应事件的概率。把两个时刻的阈值都取为 $x$，得到\n$$\\begin{aligned}\nR_Y(s,t)&=E[Y(s)Y(t)]\\\\\n&=P(A_s\\cap A_t)\\\\\n&=P(X(s)\\le x,X(t)\\le x)\\\\\n&=F_X(x,x;s,t).\n\\end{aligned}$$",
      "题中没有假设 $X(s)$ 与 $X(t)$ 独立，联合概率一般不能拆成两个边缘概率之积。特别地，取 $s=t$ 时，$Y(t)^2=Y(t)$，所以 $R_Y(t,t)=\\mu_Y(t)$。"
    ],
    "answer": "$\\mu_Y(t)=F_X(x;t)$，$R_Y(s,t)=F_X(x,x;s,t)$。",
    "check": "与书后第 421 页一致。取 $s=t$，由 $Y(t)^2=Y(t)$ 得 $R_Y(t,t)=\\mu_Y(t)$。一般不能将联合概率直接拆成两个边缘概率之积。"
  },
  {
    "n": 3,
    "title": "随机衰减率下的指数过程",
    "page": 321,
    "refs": [
      "12.2",
      "4.1"
    ],
    "tags": [
      "均匀分布",
      "均值函数",
      "自相关函数"
    ],
    "question": "先从 $(0,a)$ 均匀抽取一个 $A$，其中 $a>0$。此后各时刻共用它，令 $X(t)=e^{-At}$，$t>0$。计算该过程的均值函数和自相关函数。",
    "idea": "同一条曲线的两个读数相乘，指数中的时间可以直接相加。只需算一次对随机衰减率的平均。",
    "law": "若 $A\\sim U(0,a)$，则 $E[g(A)]=a^{-1}\\int_0^a g(u)\\,du$。自相关 $R_X(s,t)=E[X(s)X(t)]$。",
    "steps": [
      "（1）求均值函数。由于 $A\\sim U(0,a)$，其概率密度在 $(0,a)$ 内为 $\\frac{1}{a}$，在区间外为 $0$。固定 $t>0$，用 $u$ 表示 $A$ 的取值，则\n$$\\mu_X(t)=E[e^{-At}]=\\frac{1}{a}\\int_0^a e^{-ut}\\,du.$$",
      "积分变量是 $u$，此时 $t$ 是常数。因为 $\\frac{d}{du}e^{-ut}=-te^{-ut}$，所以 $e^{-ut}$ 的一个原函数为 $-\\frac{e^{-ut}}{t}$，于是\n$$\\mu_X(t)=\\frac{1}{a}\\left[-\\frac{e^{-ut}}{t}\\right]_0^a.$$",
      "先代入上限 $u=a$，再减去代入下限 $u=0$ 的值。利用 $e^0=1$，得到\n$$\\begin{aligned}\n\\mu_X(t)&=\\frac{1}{a}\\left(-\\frac{e^{-at}}{t}+\\frac{1}{t}\\right)\\\\\n&=\\frac{1}{a}\\cdot\\frac{1-e^{-at}}{t}\\\\\n&=\\frac{1-e^{-at}}{at}.\n\\end{aligned}$$",
      "（2）求自相关函数。同一条轨道在 $s,t$ 两个时刻使用同一个随机变量 $A$，因此可以直接按同底数幂的乘法法则合并指数：\n$$X(s)X(t)=e^{-As}e^{-At}=e^{-As-At}=e^{-A(s+t)}.$$",
      "由于 $s,t>0$，有 $s+t>0$，而 $e^{-A(s+t)}$ 正是 $X(s+t)$。将均值公式中的时间参数整体换成 $s+t$，得到\n$$\\begin{aligned}\nR_X(s,t)&=E[X(s)X(t)]\\\\\n&=E[e^{-A(s+t)}]=\\mu_X(s+t)\\\\\n&=\\frac{1-e^{-a(s+t)}}{a(s+t)}.\n\\end{aligned}$$"
    ],
    "answer": "$\\displaystyle \\mu_X(t)=\\frac{1-e^{-at}}{at}$，$\\displaystyle R_X(s,t)=\\frac{1-e^{-a(s+t)}}{a(s+t)}$，其中 $s,t>0$。",
    "check": "与书后第 421 页一致。当 $t$ 从右侧趋于 0，均值趋于 1，符合所有指数轨道都从 1 起步的特点。"
  },
  {
    "n": 4,
    "title": "读数不随时间变化，协方差会消失吗？",
    "page": 321,
    "refs": [
      "12.1",
      "12.2"
    ],
    "tags": [
      "随机常数",
      "自协方差函数"
    ],
    "question": "随机变量 $X$ 满足 $E(X)=a$、$D(X)=\\sigma^2$ 且 $\\sigma>0$。某过程的每一时刻都取这同一个变量，即 $X(t)\\equiv X$。求均值函数和协方差函数。",
    "idea": "一条轨道是水平线，不同试验中水平线的高度会变。知道同一条线上任何一个读数，就知道它的全部读数。",
    "law": "$\\mu_X(t)=E[X(t)]$，$C_X(s,t)=E[(X(s)-\\mu_X(s))(X(t)-\\mu_X(t))]$。",
    "steps": [
      "（1）求均值函数。每次试验得到一条高度为 $X$ 的水平线，沿着这条线在任意时刻 $t$ 读到的都是同一个 $X$，因此\n$$\\mu_X(t)=E[X(t)]=E(X)=a.$$",
      "（2）求协方差函数。任取两个时刻 $s,t$，它们的读数均为 $X$，均值也都为 $a$。分别减去各自的均值，得到\n$$X(s)-\\mu_X(s)=X-a,\\qquad X(t)-\\mu_X(t)=X-a.$$",
      "按照协方差的定义，将两个中心化后的读数相乘，再对所有试验结果取期望。由于两个因子完全相同，乘积就是平方：\n$$\\begin{aligned}\nC_X(s,t)&=E[(X(s)-\\mu_X(s))(X(t)-\\mu_X(t))]\\\\\n&=E[(X-a)(X-a)]\\\\\n&=E[(X-a)^2].\n\\end{aligned}$$",
      "利用 $a=E(X)$，上式正好是随机变量 $X$ 的方差。因此对任意 $s,t$ 都有\n$$C_X(s,t)=E[(X-E(X))^2]=D(X)=\\sigma^2.$$"
    ],
    "answer": "对所有时刻，$\\mu_X(t)=a$，$C_X(s,t)=\\sigma^2$。",
    "check": "与书后第 421 页一致。两个时刻的相关系数为 1。若改求自相关函数，则为 $E(X^2)=a^2+\\sigma^2$。"
  },
  {
    "n": 5,
    "title": "叠加确定趋势会改变哪些特征？",
    "page": 321,
    "refs": [
      "12.2"
    ],
    "tags": [
      "确定性趋势",
      "中心化",
      "协方差函数"
    ],
    "question": "对过程 $X(t)$，已知其均值 $\\mu_X(t)$ 和协方差 $C_X(s,t)$。把确定函数 $\\varphi(t)$ 加到每条轨道上，令 $Y(t)=X(t)+\\varphi(t)$。求 $Y$ 的均值与协方差函数。",
    "idea": "在固定时刻，所有试验结果都平移同一段距离。看一看减去新均值后，这段平移还剩多少。",
    "law": "期望具有线性性。若 $c,d$ 均为常数，则 $\\operatorname{Cov}(U+c,V+d)=\\operatorname{Cov}(U,V)$。固定时刻的确定函数值就是常数。",
    "steps": [
      "（1）求均值函数。固定时刻 $t$ 后，$\\varphi(t)$ 是一个确定的数，在每次试验中都相同，因此它的期望等于自身，即 $E[\\varphi(t)]=\\varphi(t)$。",
      "利用期望的线性性，将随机部分与确定部分分别取期望，得到\n$$\\begin{aligned}\n\\mu_Y(t)&=E[Y(t)]\\\\\n&=E[X(t)+\\varphi(t)]\\\\\n&=E[X(t)]+E[\\varphi(t)]\\\\\n&=\\mu_X(t)+\\varphi(t).\n\\end{aligned}$$",
      "（2）求协方差函数。先将 $Y(t)$ 减去它的新均值，展开括号后，读数和均值中增加的 $\\varphi(t)$ 恰好抵消：\n$$\\begin{aligned}\nY(t)-\\mu_Y(t)&=X(t)+\\varphi(t)-[\\mu_X(t)+\\varphi(t)]\\\\\n&=X(t)-\\mu_X(t).\n\\end{aligned}$$",
      "在时刻 $s$ 同样有 $Y(s)-\\mu_Y(s)=X(s)-\\mu_X(s)$。把两个时刻的中心化读数一起代入协方差定义，得到\n$$\\begin{aligned}\nC_Y(s,t)&=E[(Y(s)-\\mu_Y(s))(Y(t)-\\mu_Y(t))]\\\\\n&=E[(X(s)-\\mu_X(s))(X(t)-\\mu_X(t))]\\\\\n&=C_X(s,t).\n\\end{aligned}$$"
    ],
    "answer": "$\\mu_Y(t)=\\mu_X(t)+\\varphi(t)$，$C_Y(s,t)=C_X(s,t)$。",
    "check": "与书后第 421 页一致。自相关函数还包含 $\\mu_Y(s)\\mu_Y(t)$，通常会随趋势改变。"
  },
  {
    "n": 6,
    "title": "时间差分后的自相关",
    "page": 321,
    "refs": [
      "12.2"
    ],
    "tags": [
      "差分过程",
      "自相关函数"
    ],
    "question": "给定二阶过程 $X(t)$ 和常数 $a$，定义 $Y(t)=X(t+a)-X(t)$。对所有涉及的时刻均有定义的情形，仅用 $X$ 的自相关函数写出 $Y$ 的自相关函数。",
    "idea": "想象两支尺子分别量 $s$ 到 $s+a$ 和 $t$ 到 $t+a$ 的变化。两项差值相乘会出现四种端点配对。",
    "law": "$R_X(u,v)=E[X(u)X(v)]$。题中没有平稳性假设，因此两个时间参数都要保留。",
    "steps": [
      "分别把 $Y(t)=X(t+a)-X(t)$ 中的时间参数取为 $s$ 和 $t$，得到两个时刻的增量\n$$Y(s)=X(s+a)-X(s),\\qquad Y(t)=X(t+a)-X(t).$$",
      "自相关函数是两个时刻读数乘积的期望。代入上面的两个增量，注意每个差值都要作为一个整体参与乘法：\n$$R_Y(s,t)=E[(X(s+a)-X(s))(X(t+a)-X(t))].$$",
      "按乘法分配律逐项展开。两个被减项相乘取正号，只有一个被减项参与的两项取负号，因此\n$$\\begin{aligned}\nY(s)Y(t)={}&X(s+a)X(t+a)-X(s+a)X(t)\\\\\n&-X(s)X(t+a)+X(s)X(t).\n\\end{aligned}$$",
      "利用期望的线性性，把四项分别取期望，并保留展开时各项的正负号，得到\n$$\\begin{aligned}\nR_Y(s,t)={}&E[X(s+a)X(t+a)]-E[X(s+a)X(t)]\\\\\n&-E[X(s)X(t+a)]+E[X(s)X(t)].\n\\end{aligned}$$",
      "按照 $R_X(u,v)=E[X(u)X(v)]$，将每一项的两个时间参数依次填入 $R_X$。题中没有平稳性假设，不能同时消去两个参数中的 $a$，所以\n$$\\begin{aligned}\nR_Y(s,t)={}&R_X(s+a,t+a)-R_X(s+a,t)\\\\\n&-R_X(s,t+a)+R_X(s,t).\n\\end{aligned}$$"
    ],
    "answer": "$$R_Y(s,t)=R_X(s+a,t+a)-R_X(s+a,t)-R_X(s,t+a)+R_X(s,t).$$",
    "check": "与书后第 421 页一致。若 $a=0$，四项抵消得 0，与 $Y(t)\\equiv0$ 符合。"
  },
  {
    "n": 7,
    "title": "随机截距和斜率之间有相关性",
    "page": 322,
    "refs": [
      "12.2",
      "4.3"
    ],
    "tags": [
      "协方差矩阵",
      "随机直线",
      "双线性"
    ],
    "question": "随机直线 $Z(t)=X+tY$，$t\\in\\mathbb R$。已知 $D(X)=\\sigma_1^2$，$D(Y)=\\sigma_2^2$，$\\operatorname{Cov}(X,Y)=\\rho\\sigma_1\\sigma_2$。用这些协方差矩阵元素求 $C_Z(s,t)$。",
    "idea": "两个时刻共用同一个截距和斜率。斜率和截距的交叉项有两项，系数分别来自两个时刻。",
    "law": "协方差对两个输入都具有线性性。若 $\\Sigma$ 为 $(X,Y)$ 的协方差矩阵，则 $C_Z(s,t)=(1,s)\\Sigma(1,t)^\\mathsf T$。",
    "steps": [
      "同一条随机直线在时刻 $s,t$ 的读数分别为 $X+sY$ 和 $X+tY$，两者共用截距 $X$ 和斜率 $Y$。按照协方差函数的定义，\n$$C_Z(s,t)=\\operatorname{Cov}(X+sY,X+tY).$$",
      "先对协方差的第一个变量使用线性性。由于 $s$ 是确定的数，可以把它从协方差中提出，得到\n$$C_Z(s,t)=\\operatorname{Cov}(X,X+tY)+s\\operatorname{Cov}(Y,X+tY).$$",
      "再对第二个变量使用线性性，分别展开上式中的两个协方差。第二项外面已有系数 $s$，因此其中 $tY$ 对应的系数为 $st$：\n$$\\begin{aligned}\nC_Z(s,t)={}&\\operatorname{Cov}(X,X)+t\\operatorname{Cov}(X,Y)\\\\\n&+s\\operatorname{Cov}(Y,X)+st\\operatorname{Cov}(Y,Y).\n\\end{aligned}$$",
      "随机变量与自身的协方差就是它的方差，而协方差具有对称性，即 $\\operatorname{Cov}(Y,X)=\\operatorname{Cov}(X,Y)$。合并两个交叉项，得到\n$$C_Z(s,t)=D(X)+(s+t)\\operatorname{Cov}(X,Y)+stD(Y).$$",
      "将题给的两个方差 $D(X)=\\sigma_1^2$、$D(Y)=\\sigma_2^2$ 及交叉协方差 $\\operatorname{Cov}(X,Y)=\\rho\\sigma_1\\sigma_2$ 分别代入，得到\n$$C_Z(s,t)=\\sigma_1^2+(s+t)\\rho\\sigma_1\\sigma_2+st\\sigma_2^2.$$"
    ],
    "answer": "$C_Z(s,t)=\\sigma_1^2+(s+t)\\rho\\sigma_1\\sigma_2+st\\sigma_2^2$。",
    "check": "与书后第 421 页一致。取 $s=t=0$ 时只剩截距方差 $\\sigma_1^2$。"
  },
  {
    "n": 8,
    "title": "随机直线为什么是正态过程？",
    "page": 322,
    "refs": [
      "12.2",
      "4.4"
    ],
    "tags": [
      "正态过程",
      "有限维分布",
      "退化正态"
    ],
    "question": "设 $A,B$ 独立且都服从 $N(0,\\sigma^2)$，$X(t)=At+B$，$t\\in\\mathbb R$。证明 $X$ 是正态过程，并计算自相关函数及协方差函数。",
    "idea": "只检查每个单独的 $X(t)$ 服从正态还不够。把任意多个时刻的读数作任意线性组合，再看它由哪些随机变量构成。",
    "law": "任意有限组读数都具有联合正态分布（允许退化）时，过程是正态过程。可用任意线性组合均为正态变量或常数来判定。",
    "steps": [
      "（1）证明 $X$ 是正态过程。需要证明任意有限组读数都具有联合正态分布。根据联合正态分布的判定方法，只需证明这些读数的任意实线性组合都服从正态分布或退化为常数。",
      "任取正整数 $m$、时刻 $t_1,\\ldots,t_m$ 和实数 $c_1,\\ldots,c_m$，记线性组合为 $L$。将 $X(t_i)=At_i+B$ 逐项代入，得到\n$$\\begin{aligned}\nL&=\\sum_{i=1}^m c_iX(t_i)\\\\\n&=\\sum_{i=1}^m c_i(At_i+B)\\\\\n&=\\sum_{i=1}^m c_it_iA+\\sum_{i=1}^m c_iB.\n\\end{aligned}$$",
      "所有时刻共用同一对随机变量 $A,B$，可以分别将它们提出求和号。记 $\\alpha=\\sum_{i=1}^m c_it_i$、$\\beta=\\sum_{i=1}^m c_i$，则\n$$L=\\left(\\sum_{i=1}^m c_it_i\\right)A+\\left(\\sum_{i=1}^m c_i\\right)B=\\alpha A+\\beta B.$$",
      "由于 $A,B$ 相互独立且均服从正态分布，它们的线性组合仍为正态变量，允许退化情形。利用 $E(A)=E(B)=0$，其均值为\n$$E(L)=\\alpha E(A)+\\beta E(B)=\\alpha\\cdot0+\\beta\\cdot0=0.$$",
      "独立性还保证 $\\operatorname{Cov}(A,B)=0$。将 $D(A)=D(B)=\\sigma^2$ 代入线性组合的方差公式，得到\n$$\\begin{aligned}\nD(L)&=\\alpha^2D(A)+2\\alpha\\beta\\operatorname{Cov}(A,B)+\\beta^2D(B)\\\\\n&=\\alpha^2\\sigma^2+\\beta^2\\sigma^2\\\\\n&=\\sigma^2\\left[\\left(\\sum_{i=1}^m c_it_i\\right)^2+\\left(\\sum_{i=1}^m c_i\\right)^2\\right].\n\\end{aligned}$$",
      "当 $\\alpha=\\beta=0$ 时，$L=0$，属于退化情形。以上结论对任意选取的时刻和系数都成立，所以 $(X(t_1),\\ldots,X(t_m))$ 联合正态，$X$ 是正态过程。",
      "（2）求自相关函数。先写出两个时刻读数的乘积，利用乘法分配律展开，再将含 $AB$ 的两项合并：\n$$\\begin{aligned}\nX(s)X(t)&=(As+B)(At+B)\\\\\n&=stA^2+sAB+tAB+B^2\\\\\n&=stA^2+(s+t)AB+B^2.\n\\end{aligned}$$",
      "对乘积逐项取期望。由于 $s,t$ 都是确定的时间参数，可以直接提出期望号，得到\n$$R_X(s,t)=stE(A^2)+(s+t)E(AB)+E(B^2).$$",
      "由 $A,B$ 独立且均值均为零，有 $E(AB)=E(A)E(B)=0$。再利用二阶矩等于方差加均值的平方，得到\n$$E(A^2)=D(A)+[E(A)]^2=\\sigma^2+0^2=\\sigma^2,$$\n$$E(B^2)=D(B)+[E(B)]^2=\\sigma^2+0^2=\\sigma^2.$$",
      "将三个期望分别代回自相关函数，含 $AB$ 的交叉项为零，其余两项提出公因子 $\\sigma^2$，得到\n$$\\begin{aligned}\nR_X(s,t)&=st\\sigma^2+(s+t)\\cdot0+\\sigma^2\\\\\n&=st\\sigma^2+\\sigma^2=(1+st)\\sigma^2.\n\\end{aligned}$$",
      "（3）求协方差函数。先对任意时刻的读数取期望，利用 $A,B$ 的均值均为零，得到\n$$\\mu_X(t)=E(At+B)=tE(A)+E(B)=t\\cdot0+0=0.$$",
      "两个时刻的均值均为零，所以从自相关函数中减去均值的乘积后，结果保持不变：\n$$\\begin{aligned}\nC_X(s,t)&=R_X(s,t)-\\mu_X(s)\\mu_X(t)\\\\\n&=(1+st)\\sigma^2-0\\cdot0\\\\\n&=(1+st)\\sigma^2.\n\\end{aligned}$$"
    ],
    "answer": "$X$ 是零均值正态过程，$R_X(s,t)=C_X(s,t)=(1+st)\\sigma^2$。",
    "check": "与书后第 421 页一致。只有两个独立随机输入，超过两个时刻的联合协方差矩阵必然奇异，这正说明为何要允许退化情形。"
  },
  {
    "n": 9,
    "title": "两条不相关的信号如何合成？",
    "page": 322,
    "refs": [
      "12.2"
    ],
    "tags": [
      "不相关过程",
      "互协方差",
      "线性组合"
    ],
    "question": "过程 $X(t)$ 与 $Y(t)$ 不相关。对确定函数 $a,b,c$，令 $Z(t)=a(t)X(t)+b(t)Y(t)+c(t)$。用两个原过程各自的均值和自协方差函数表示合成后的均值与自协方差。",
    "idea": "先处理确定项，再看随机部分。合成前两过程不相关，意味着即使分别取不同时间，交叉协方差也为零。",
    "law": "对任意 $s,t$ 都有 $\\operatorname{Cov}(X(s),Y(t))=0$。期望是线性的，协方差是双线性的。",
    "steps": [
      "（1）求均值函数。固定时刻 $t$ 后，$a(t),b(t),c(t)$ 都是确定的数。利用期望的线性性，将两个随机变量前的系数提出期望号，得到\n$$\\begin{aligned}\n\\mu_Z(t)&=E[a(t)X(t)+b(t)Y(t)+c(t)]\\\\\n&=a(t)E[X(t)]+b(t)E[Y(t)]+c(t)\\\\\n&=a(t)\\mu_X(t)+b(t)\\mu_Y(t)+c(t).\n\\end{aligned}$$",
      "（2）求自协方差函数。为了看清各项减去均值后的形式，记\n$$\\widetilde X(t)=X(t)-\\mu_X(t),\\qquad \\widetilde Y(t)=Y(t)-\\mu_Y(t),$$\n$$\\widetilde Z(t)=Z(t)-\\mu_Z(t).$$",
      "将 $Z(t)$ 和刚求出的 $\\mu_Z(t)$ 代入，确定项 $c(t)$ 相互抵消，再分别提出 $a(t),b(t)$，得到\n$$\\begin{aligned}\n\\widetilde Z(t)={}&a(t)X(t)+b(t)Y(t)+c(t)\\\\\n&-a(t)\\mu_X(t)-b(t)\\mu_Y(t)-c(t)\\\\\n={}&a(t)[X(t)-\\mu_X(t)]+b(t)[Y(t)-\\mu_Y(t)]\\\\\n={}&a(t)\\widetilde X(t)+b(t)\\widetilde Y(t).\n\\end{aligned}$$",
      "在时刻 $s$ 同样有 $\\widetilde Z(s)=a(s)\\widetilde X(s)+b(s)\\widetilde Y(s)$。将两个时刻的中心化读数代入协方差定义，得到\n$$\\begin{aligned}\nC_Z(s,t)=E\\big[&\\big(a(s)\\widetilde X(s)+b(s)\\widetilde Y(s)\\big)\\\\\n&\\cdot\\big(a(t)\\widetilde X(t)+b(t)\\widetilde Y(t)\\big)\\big].\n\\end{aligned}$$",
      "将两个括号中的各项两两相乘，再把确定的系数提出期望号。展开后共有四项，其中两项来自同一过程，另外两项来自不同过程：\n$$\\begin{aligned}\nC_Z(s,t)={}&a(s)a(t)E[\\widetilde X(s)\\widetilde X(t)]\\\\\n&+a(s)b(t)E[\\widetilde X(s)\\widetilde Y(t)]\\\\\n&+b(s)a(t)E[\\widetilde Y(s)\\widetilde X(t)]\\\\\n&+b(s)b(t)E[\\widetilde Y(s)\\widetilde Y(t)].\n\\end{aligned}$$",
      "两个过程不相关，意味着任意两个时刻的交叉协方差均为零。因此第二项中的期望为\n$$E[\\widetilde X(s)\\widetilde Y(t)]=\\operatorname{Cov}(X(s),Y(t))=0.$$",
      "对于第三项，先利用协方差的对称性交换两个变量，再将不相关条件用于时刻 $t,s$，得到\n$$\\begin{aligned}\nE[\\widetilde Y(s)\\widetilde X(t)]&=\\operatorname{Cov}(Y(s),X(t))\\\\\n&=\\operatorname{Cov}(X(t),Y(s))=0.\n\\end{aligned}$$",
      "剩下的两个期望按定义分别为 $C_X(s,t)$ 和 $C_Y(s,t)$。保留各自对应的系数，得到\n$$\\begin{aligned}\nC_Z(s,t)&=a(s)a(t)C_X(s,t)+0+0+b(s)b(t)C_Y(s,t)\\\\\n&=a(s)a(t)C_X(s,t)+b(s)b(t)C_Y(s,t).\n\\end{aligned}$$"
    ],
    "answer": "$\\mu_Z(t)=a(t)\\mu_X(t)+b(t)\\mu_Y(t)+c(t)$，\n$$C_Z(s,t)=a(s)a(t)C_X(s,t)+b(s)b(t)C_Y(s,t).$$",
    "check": "与书后第 421 页一致。只知道同一时刻的协方差为零，无法消掉不同时刻产生的交叉项。"
  },
  {
    "n": 10,
    "title": "合并两个独立到达流",
    "page": 322,
    "refs": [
      "12.3",
      "3.5"
    ],
    "tags": [
      "泊松过程",
      "独立增量",
      "叠加"
    ],
    "question": "两个相互独立的泊松过程 $X(t),Y(t)$ 的强度分别为 $\\lambda,\\mu$。证明合计过程 $S(t)=X(t)+Y(t)$ 仍是泊松过程，求其强度。",
    "idea": "合并两处计数器时，要核实每段时间的总次数怎样分布，还要确认互不重叠的时间段之间仍然独立。",
    "law": "从零开始、具有独立增量且长度为 $h$ 的任意时间段内增量服从参数 $\\nu h$ 的泊松分布，即得到强度为 $\\nu$ 的泊松计数过程。",
    "steps": [
      "要证明 $S$ 是泊松过程，需要核实它从零开始，是非负整数值的非减计数过程，具有独立增量，并且任意长度为 $h$ 的区间内的增量都服从参数为 $\\nu h$ 的泊松分布。",
      "由于两个泊松过程都从零开始，有 $S(0)=X(0)+Y(0)=0+0=0$。又因为 $X(t),Y(t)$ 都取非负整数值，所以它们的和 $S(t)$ 也取非负整数值。",
      "任取 $0\\le s<t$，两个原过程的轨道均非减，因此 $X(t)-X(s)\\ge0$、$Y(t)-Y(s)\\ge0$。把两个增量相加，得到\n$$S(t)-S(s)=[X(t)-X(s)]+[Y(t)-Y(s)]\\ge0.$$",
      "下面验证独立增量。任取 $m$ 个互不相交的时间段 $(s_i,t_i]$，其中 $i=1,\\ldots,m$，分别记\n$$\\Delta X_i=X(t_i)-X(s_i),\\qquad \\Delta Y_i=Y(t_i)-Y(s_i).$$",
      "由于 $X$ 和 $Y$ 各自都是泊松过程，$\\Delta X_1,\\ldots,\\Delta X_m$ 相互独立，$\\Delta Y_1,\\ldots,\\Delta Y_m$ 也相互独立。又因两个过程相互独立，这两组增量作为整体也相互独立。",
      "结合组内独立和两组之间的独立性，全部 $2m$ 个增量相互独立。按时间段将它们分成 $(\\Delta X_i,\\Delta Y_i)$ 这 $m$ 对，每对使用不同的随机变量，所以各对之间相互独立。",
      "每个时间段内的合计增量为 $\\Delta S_i=\\Delta X_i+\\Delta Y_i$，它只由第 $i$ 对增量决定。对相互独立的各对随机变量分别取和，所得的 $\\Delta S_1,\\ldots,\\Delta S_m$ 仍相互独立。",
      "再求单个区间内的增量分布。任取 $t\\ge0,h>0$，记 $\\Delta X=X(t+h)-X(t)$、$\\Delta Y=Y(t+h)-Y(t)$。由原泊松过程的强度可知\n$$\\Delta X\\sim P(\\lambda h),\\qquad \\Delta Y\\sim P(\\mu h).$$",
      "两个过程相互独立，所以同一区间内的 $\\Delta X,\\Delta Y$ 也相互独立。由于 $\\Delta S=\\Delta X+\\Delta Y$，要使 $\\Delta S=k$，可以让 $\\Delta X=j$、$\\Delta Y=k-j$，其中 $j=0,1,\\ldots,k$。",
      "上述 $k+1$ 种情形互不相容，并且包含总次数为 $k$ 的全部可能。先将各情形的概率相加，再利用独立性拆开联合概率，得到\n$$\\begin{aligned}\nP(\\Delta S=k)&=\\sum_{j=0}^kP(\\Delta X=j,\\Delta Y=k-j)\\\\\n&=\\sum_{j=0}^kP(\\Delta X=j)P(\\Delta Y=k-j).\n\\end{aligned}$$",
      "分别代入两个泊松分布的概率公式，将与 $j$ 无关的指数因子提出求和号，并利用 $e^{-\\lambda h}e^{-\\mu h}=e^{-(\\lambda+\\mu)h}$，得到\n$$\\begin{aligned}\nP(\\Delta S=k)\n&=\\sum_{j=0}^k e^{-\\lambda h}\\frac{(\\lambda h)^j}{j!}\ne^{-\\mu h}\\frac{(\\mu h)^{k-j}}{(k-j)!}\\\\\n&=e^{-(\\lambda+\\mu)h}\\sum_{j=0}^k\n\\frac{(\\lambda h)^j(\\mu h)^{k-j}}{j!(k-j)!}.\n\\end{aligned}$$",
      "为了使用二项式定理，将分母中的两个阶乘改写成组合数。根据 $\\binom{k}{j}=\\frac{k!}{j!(k-j)!}$，有\n$$\\frac{1}{j!(k-j)!}=\\frac{1}{k!}\\binom{k}{j}.$$",
      "把上式代入求和式，再将与 $j$ 无关的 $\\frac{1}{k!}$ 提到求和号外，得到\n$$P(\\Delta S=k)=\\frac{e^{-(\\lambda+\\mu)h}}{k!}\n\\sum_{j=0}^k\\binom{k}{j}(\\lambda h)^j(\\mu h)^{k-j}.$$",
      "根据二项式定理，求和部分恰好是 $\\lambda h$ 与 $\\mu h$ 之和的 $k$ 次方。将两项中的公因子 $h$ 提出，得到\n$$\\begin{aligned}\n\\sum_{j=0}^k\\binom{k}{j}(\\lambda h)^j(\\mu h)^{k-j}\n&=(\\lambda h+\\mu h)^k\\\\\n&=[(\\lambda+\\mu)h]^k.\n\\end{aligned}$$",
      "把求和结果代回概率公式，对任意非负整数 $k$ 都有\n$$P(\\Delta S=k)=e^{-(\\lambda+\\mu)h}\\frac{[(\\lambda+\\mu)h]^k}{k!}.$$\n这正是参数为 $(\\lambda+\\mu)h$ 的泊松分布，且参数只与区间长度 $h$ 有关。",
      "综上，$S$ 从零开始，具有非负整数值的非减轨道和独立增量，长度为 $h$ 的区间内增量服从 $P((\\lambda+\\mu)h)$。比较参数 $\\nu h=(\\lambda+\\mu)h$，两边同除以 $h>0$，得到强度 $\\nu=\\lambda+\\mu$。"
    ],
    "answer": "$S$ 是强度 $\\lambda+\\mu$ 的泊松过程。长度为 $h$ 的区间内，平均到达数为 $(\\lambda+\\mu)h$。",
    "check": "书后第 421 页略去证明。独立复核无到达概率为 $e^{-\\lambda h}e^{-\\mu h}=e^{-(\\lambda+\\mu)h}$。若两流完全相同，则和只取偶数，说明独立性很关键。"
  },
  {
    "n": 11,
    "title": "给维纳过程加漂移，或改变时钟",
    "page": 322,
    "refs": [
      "12.3",
      "12.2"
    ],
    "tags": [
      "维纳过程",
      "协方差函数",
      "尺度变换"
    ],
    "question": "已知 $W(t)$ 是参数为 $\\sigma^2$ 的维纳过程，$t\\ge0$。分别求下列过程的协方差函数。\n1. $W(t)+At$，其中 $A$ 是常数。\n2. $W(t)+Xt$，其中 $X\\sim N(0,1)$，且 $X$ 独立于整个维纳过程。\n3. $aW(\\frac{t}{a^2})$，其中 $a>0$ 是常数。",
    "idea": "确定斜率只改变平均轨道，随机斜率会让两次读数多共享一个随机来源。最后一问同时缩放了幅度与时间。",
    "law": "$C_W(s,t)=\\sigma^2\\min(s,t)$。例如当 $s\\le t$ 时，$W(t)=W(s)+[W(t)-W(s)]$，后一增量独立于 $W(s)$，所以协方差为 $D(W(s))=\\sigma^2s$。",
    "steps": [
      "先求维纳过程本身的协方差函数。由参数为 $\\sigma^2$ 的维纳过程的性质，$W(0)=0$，且对任意 $t\\ge0$，有 $E[W(t)]=0$，$D(W(t))=\\sigma^2t$。",
      "当 $0\\le s\\le t$ 时，把 $W(t)$ 分成时刻 $s$ 的取值和此后的增量。利用协方差对加法的分配律，有\n$$\\begin{aligned}\nC_W(s,t)&=\\operatorname{Cov}(W(s),W(t))\\\\\n&=\\operatorname{Cov}(W(s),W(s)+[W(t)-W(s)])\\\\\n&=D(W(s))+\\operatorname{Cov}(W(s),W(t)-W(s)).\n\\end{aligned}$$",
      "由于 $W(s)=W(s)-W(0)$，由维纳过程的独立增量性，$W(s)$ 与 $W(t)-W(s)$ 相互独立，故上式中的交叉协方差为零。因此\n$$C_W(s,t)=D(W(s))+0=\\sigma^2s.$$",
      "当 $0\\le t<s$ 时，交换 $s,t$ 的位置，利用协方差的对称性，有 $C_W(s,t)=C_W(t,s)=\\sigma^2t$。两种情形合并为\n$$C_W(s,t)=\\sigma^2\\min(s,t),\\qquad s,t\\ge0.$$",
      "（1）记 $Y_1(t)=W(t)+At$。因为 $A$ 是常数，固定 $t$ 后，$At$ 也是常数，所以过程的均值为\n$$E[Y_1(t)]=E[W(t)]+At=0+At=At.$$",
      "分别将两个时刻的取值减去各自的均值，确定性的直线部分恰好抵消，得到\n$$\\begin{aligned}\nY_1(s)-E[Y_1(s)]&=W(s)+As-As=W(s),\\\\\nY_1(t)-E[Y_1(t)]&=W(t)+At-At=W(t).\n\\end{aligned}$$",
      "把中心化后的两个取值代入协方差的定义。由于 $W(s)$ 和 $W(t)$ 的均值均为零，有\n$$\\begin{aligned}\nC_{Y_1}(s,t)\n&=E[(Y_1(s)-E[Y_1(s)])(Y_1(t)-E[Y_1(t)])]\\\\\n&=E[W(s)W(t)]\\\\\n&=C_W(s,t)=\\sigma^2\\min(s,t).\n\\end{aligned}$$",
      "（2）记 $Y_2(t)=W(t)+Xt$。由 $X\\sim N(0,1)$ 知 $E(X)=0$，$D(X)=1$，所以过程的均值为\n$$E[Y_2(t)]=E[W(t)]+tE(X)=0+t\\cdot0=0.$$",
      "两个时刻的取值分别为 $W(s)+sX$ 和 $W(t)+tX$。利用协方差的双线性，将两项之和的协方差逐项展开，并把常数 $s,t$ 提到协方差外面，得到\n$$\\begin{aligned}\nC_{Y_2}(s,t)\n&=\\operatorname{Cov}(W(s)+sX,W(t)+tX)\\\\\n&=\\operatorname{Cov}(W(s),W(t))\\\\\n&\\quad+t\\operatorname{Cov}(W(s),X)\\\\\n&\\quad+s\\operatorname{Cov}(X,W(t))\\\\\n&\\quad+st\\operatorname{Cov}(X,X).\n\\end{aligned}$$",
      "因为 $X$ 独立于整个维纳过程，所以 $X$ 分别与 $W(s)$、$W(t)$ 独立。独立随机变量的协方差为零，故\n$$\\operatorname{Cov}(W(s),X)=0,\\qquad \\operatorname{Cov}(X,W(t))=0.$$",
      "两个时刻的随机直线部分使用的是同一个随机变量 $X$，因此它们的协方差要保留。利用随机变量与自身的协方差等于其方差，有\n$$\\operatorname{Cov}(sX,tX)=st\\operatorname{Cov}(X,X)=stD(X)=st\\cdot1=st.$$",
      "将维纳过程的协方差、两个交叉协方差以及随机直线部分的协方差分别代回展开式，得到\n$$\\begin{aligned}\nC_{Y_2}(s,t)\n&=\\sigma^2\\min(s,t)+t\\cdot0+s\\cdot0+st\\\\\n&=\\sigma^2\\min(s,t)+st.\n\\end{aligned}$$",
      "（3）记 $Y_3(t)=aW(\\frac{t}{a^2})$。因为 $a>0$，所以 $\\frac{s}{a^2}$ 和 $\\frac{t}{a^2}$ 均为非负时刻，可以直接使用维纳过程的协方差函数。",
      "两个时刻的取值都乘了常数 $a$。利用协方差的双线性，分别从两个变量中提出 $a$，再代入维纳过程的协方差公式，得到\n$$\\begin{aligned}\nC_{Y_3}(s,t)\n&=\\operatorname{Cov}\\left(aW\\left(\\frac{s}{a^2}\\right),aW\\left(\\frac{t}{a^2}\\right)\\right)\\\\\n&=a^2\\operatorname{Cov}\\left(W\\left(\\frac{s}{a^2}\\right),W\\left(\\frac{t}{a^2}\\right)\\right)\\\\\n&=a^2\\sigma^2\\min\\left(\\frac{s}{a^2},\\frac{t}{a^2}\\right).\n\\end{aligned}$$",
      "由于 $a^2>0$，将 $s,t$ 同时除以 $a^2$ 不会改变它们的大小关系。因此，两个新时刻中的较小者就是原来较小的时刻除以 $a^2$，即\n$$\\min\\left(\\frac{s}{a^2},\\frac{t}{a^2}\\right)=\\frac{\\min(s,t)}{a^2}.$$",
      "将最小值的表达式代回协方差函数，幅度缩放产生的因子 $a^2$ 与时间缩放产生的分母 $a^2$ 约去，得到\n$$\\begin{aligned}\nC_{Y_3}(s,t)\n&=a^2\\sigma^2\\frac{\\min(s,t)}{a^2}\\\\\n&=\\frac{a^2}{a^2}\\sigma^2\\min(s,t)\\\\\n&=\\sigma^2\\min(s,t).\n\\end{aligned}$$"
    ],
    "answer": "对 $s,t\\ge0$，三问依次为 $\\sigma^2\\min(s,t)$、$\\sigma^2\\min(s,t)+st$、$\\sigma^2\\min(s,t)$。",
    "check": "与书后第 421 页一致。取 $s=t$ 得方差 $\\sigma^2t,\\sigma^2t+t^2,\\sigma^2t$，恰与三种变换的方差直接计算一致。"
  }
];
