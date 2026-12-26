HW[14]=[
  {
    "n": 1,
    "title": "随机振幅的余弦波平稳吗？",
    "page": 354,
    "refs": [
      "14.1",
      "12.2",
      "4.2"
    ],
    "tags": [
      "宽平稳",
      "瑞利分布",
      "随机相位"
    ],
    "question": "对所有实数 $t$，令 $X(t)=A\\cos(\\omega t+\\Theta)$，$\\omega$ 为常数。相位 $\\Theta$ 在 $(0,2\\pi)$ 上均匀分布，且独立于振幅 $A$。$A$ 的瑞利密度在 $u>0$ 时为 $\\frac{u e^{-\\frac{u^2}{2\\sigma^2}}}{\\sigma^2}$，在其余处为零，$\\sigma>0$。判断过程是否平稳。",
    "idea": "对相位平均，相当于在一圈里均匀选角度。单个余弦平均为零，两个余弦相乘后，只有相位差那部分能保留下来。",
    "law": "本章的平稳指宽平稳，要求二阶矩有限、均值恒定，且 $R_X(t,t+\\tau)=E[X(t)X(t+\\tau)]$ 只依赖 $\\tau$。积化和差公式为 $2\\cos u\\cos v=\\cos(u-v)+\\cos(u+v)$。",
    "steps": [
      "按宽平稳的定义，先检查 $X(t)$ 的二阶矩是否有限。因为 $|\\cos(\\omega t+\\Theta)|\\le 1$，所以 $X^2(t)\\le A^2$，只需先求振幅的二阶矩 $E(A^2)$。",
      "振幅 $A$ 的密度在 $u\\le 0$ 时为零，因此只在正半轴上积分。将 $u^2$ 乘以密度，得到\n$$E(A^2)=\\int_0^\\infty u^2\\frac{ue^{-\\frac{u^2}{2\\sigma^2}}}{\\sigma^2}\\,du=\\int_0^\\infty\\frac{u^3}{\\sigma^2}e^{-\\frac{u^2}{2\\sigma^2}}\\,du.$$",
      "令 $v=\\frac{u^2}{2\\sigma^2}$，则 $dv=\\frac{u}{\\sigma^2}\\,du$，$u^2=2\\sigma^2v$。当 $u$ 从 $0$ 增至 $\\infty$ 时，$v$ 也从 $0$ 增至 $\\infty$，所以\n$$E(A^2)=2\\sigma^2\\int_0^\\infty ve^{-v}\\,dv.$$",
      "对上式分部积分，注意 $\\lim_{v\\to\\infty}ve^{-v}=0$，有\n$$\\int_0^\\infty ve^{-v}\\,dv=[-ve^{-v}]_0^\\infty+\\int_0^\\infty e^{-v}\\,dv=0+[-e^{-v}]_0^\\infty=1.$$\n故 $E(A^2)=2\\sigma^2$，从而 $E[X^2(t)]\\le 2\\sigma^2<\\infty$。",
      "由 $E(A^2)<\\infty$ 知 $E(A)$ 存在。又因为 $A$ 与 $\\Theta$ 独立，$A$ 与相位的函数 $\\cos(\\omega t+\\Theta)$ 也独立，故\n$$E[X(t)]=E(A)E[\\cos(\\omega t+\\Theta)].$$",
      "相位 $\\Theta$ 在 $(0,2\\pi)$ 上的密度为 $\\frac{1}{2\\pi}$。固定 $t$，对相位积分，得到\n$$E[\\cos(\\omega t+\\Theta)]=\\frac{1}{2\\pi}[\\sin(\\omega t+\\theta)]_0^{2\\pi}=\\frac{\\sin(\\omega t+2\\pi)-\\sin(\\omega t)}{2\\pi}=0.$$\n因此 $\\mu_X(t)=0$，与 $t$ 无关。",
      "计算自相关时，两个时刻共用同一个振幅 $A$ 和相位 $\\Theta$。将振幅因子提出，再利用独立性分解期望，得到\n$$R_X(t,t+\\tau)=E(A^2)E[\\cos(\\omega t+\\Theta)\\cos(\\omega t+\\omega\\tau+\\Theta)].$$",
      "令 $u=\\omega t+\\Theta$，$v=\\omega t+\\omega\\tau+\\Theta$，则 $u-v=-\\omega\\tau$，$u+v=2\\omega t+\\omega\\tau+2\\Theta$。利用积化和差公式及余弦的偶性，得到\n$$\\cos u\\cos v=\\frac{1}{2}[\\cos(\\omega\\tau)+\\cos(2\\omega t+\\omega\\tau+2\\Theta)].$$",
      "第一项不含随机相位。对第二项，记 $b=2\\omega t+\\omega\\tau$，积分时注意角度中 $\\theta$ 的系数为 $2$，故\n$$E[\\cos(b+2\\Theta)]=\\frac{1}{2\\pi}\\int_0^{2\\pi}\\cos(b+2\\theta)\\,d\\theta=\\frac{1}{4\\pi}[\\sin(b+2\\theta)]_0^{2\\pi}=0.$$",
      "代入振幅二阶矩和相位平均的结果，得到\n$$R_X(t,t+\\tau)=2\\sigma^2\\cdot\\frac{1}{2}[\\cos(\\omega\\tau)+0]=\\sigma^2\\cos(\\omega\\tau).$$\n自相关只依赖时差 $\\tau$，且均值恒为零、二阶矩有限，所以 $X(t)$ 是平稳过程。"
    ],
    "answer": "是平稳过程。$\\mu_X=0$，$R_X(\\tau)=\\sigma^2\\cos(\\omega\\tau)$。",
    "check": "与书后第 422 页一致。$R_X(0)=\\sigma^2$，正好是振幅二阶矩的一半。"
  },
  {
    "n": 2,
    "title": "独立平稳过程相乘或相加",
    "page": 355,
    "refs": [
      "14.1",
      "12.2"
    ],
    "tags": [
      "独立过程",
      "乘积过程",
      "和过程"
    ],
    "question": "给定两个相互独立的平稳过程 $X(t),Y(t)$。分别证明乘积 $Z_1(t)=X(t)Y(t)$ 与和 $Z_2(t)=X(t)+Y(t)$ 也平稳。",
    "idea": "在乘积中把所有 $X$ 因子放在一起，把所有 $Y$ 因子放在一起。过程间独立允许拆开这两组，但同一过程不同时间的读数仍可能相关。",
    "law": "设原均值为 $m_X,m_Y$，自相关为 $R_X(\\tau),R_Y(\\tau)$。独立过程的任意两组有限维观测彼此独立，因而两组可积函数乘积的期望能分解。",
    "steps": [
      "设 $X,Y$ 的均值分别为 $m_X,m_Y$，自相关分别为 $R_X(\\tau),R_Y(\\tau)$。由两过程平稳，任意时刻的二阶矩分别为 $R_X(0),R_Y(0)$，且两者都有限。",
      "两过程相互独立，意味着任取时差 $\\tau$，随机向量 $(X(t),X(t+\\tau))$ 与 $(Y(t),Y(t+\\tau))$ 相互独立。因此可以把所有 $X$ 因子和所有 $Y$ 因子分组求期望，同一过程内部的两个读数则未必独立。",
      "（1）先求乘积过程的均值。由于 $X(t)$ 与 $Y(t)$ 独立，乘积的期望等于各自期望的乘积，故\n$$E[Z_1(t)]=E[X(t)Y(t)]=E[X(t)]E[Y(t)]=m_Xm_Y.$$\n这是与 $t$ 无关的常数。",
      "（1）再检查乘积过程的二阶矩。$X^2(t)$ 与 $Y^2(t)$ 仍相互独立，所以\n$$E[Z_1^2(t)]=E[X^2(t)Y^2(t)]=E[X^2(t)]E[Y^2(t)]=R_X(0)R_Y(0)<\\infty.$$",
      "（1）将两个时刻的乘积展开，交换各因子的次序，使来自同一过程的读数放在一起，得到\n$$\\begin{aligned}\nZ_1(t)Z_1(t+\\tau)\n&=X(t)Y(t)X(t+\\tau)Y(t+\\tau)\\\\\n&=[X(t)X(t+\\tau)][Y(t)Y(t+\\tau)].\n\\end{aligned}$$",
      "（1）两个方括号内的随机变量分别是两个独立随机向量的函数，因而相互独立。分别利用原过程的自相关定义，得到\n$$\\begin{aligned}\nR_{Z_1}(t,t+\\tau)\n&=E[X(t)X(t+\\tau)]E[Y(t)Y(t+\\tau)]\\\\\n&=R_X(\\tau)R_Y(\\tau).\n\\end{aligned}$$\n该式只依赖 $\\tau$，故 $Z_1$ 平稳。",
      "（2）对和过程利用期望的线性性质，得到\n$$E[Z_2(t)]=E[X(t)+Y(t)]=E[X(t)]+E[Y(t)]=m_X+m_Y.$$\n两个原过程的均值都是常数，所以和过程的均值也是常数。",
      "（2）利用不等式 $(x+y)^2\\le 2x^2+2y^2$ 检查二阶矩，有\n$$E[Z_2^2(t)]\\le 2E[X^2(t)]+2E[Y^2(t)]=2R_X(0)+2R_Y(0)<\\infty.$$",
      "（2）将两个时刻的和相乘，按分配律逐项展开，再分别取期望，得到\n$$\\begin{aligned}\nR_{Z_2}(t,t+\\tau)\n={}&E[X(t)X(t+\\tau)]+E[X(t)Y(t+\\tau)]\\\\\n&+E[Y(t)X(t+\\tau)]+E[Y(t)Y(t+\\tau)].\n\\end{aligned}$$",
      "（2）第一项和第四项分别为 $R_X(\\tau)$ 和 $R_Y(\\tau)$。另两项中的读数来自独立过程，即使时刻不同也相互独立，因此\n$$\\begin{aligned}\nE[X(t)Y(t+\\tau)]&=m_Xm_Y,\\\\\nE[Y(t)X(t+\\tau)]&=m_Ym_X=m_Xm_Y.\n\\end{aligned}$$",
      "（2）将四项相加，得到\n$$\\begin{aligned}\nR_{Z_2}(t,t+\\tau)\n&=R_X(\\tau)+m_Xm_Y+m_Xm_Y+R_Y(\\tau)\\\\\n&=R_X(\\tau)+R_Y(\\tau)+2m_Xm_Y.\n\\end{aligned}$$\n即使原均值非零，交叉项也只增加一个常数，故自相关只依赖 $\\tau$，$Z_2$ 也平稳。"
    ],
    "answer": "两者都平稳。$R_{Z_1}(\\tau)=R_X(\\tau)R_Y(\\tau)$，$R_{Z_2}(\\tau)=R_X(\\tau)+R_Y(\\tau)+2m_Xm_Y$，均与起始时刻无关。",
    "check": "书后第 422 页略去证明。令 $Y(t)\\equiv c$，乘积的相关变成 $c^2R_X(\\tau)$，和的相关多出 $2cm_X+c^2$，与直接展开相同。"
  },
  {
    "n": 3,
    "title": "平稳过程取固定间隔的差",
    "page": 355,
    "refs": [
      "14.1",
      "12.2"
    ],
    "tags": [
      "差分过程",
      "宽平稳",
      "自相关函数"
    ],
    "question": "平稳过程 $X(t)$ 定义在实轴上，自相关记为 $R_X(\\tau)$。固定常数 $a$，构造 $Y(t)=X(t+a)-X(t)$。判断 $Y$ 是否平稳并说明理由。",
    "idea": "做差会消掉相同的平均水平。剩下的问题是，差分过程的自相关是否还含绝对时刻 $t$。",
    "law": "平稳性给 $E[X(t)]=m$，$E[X(u)X(v)]=R_X(v-u)$。判断新过程时对四个乘积分别求时间差。",
    "steps": [
      "设平稳过程 $X$ 的均值为 $m$。由于 $t+a$ 和 $t$ 两个时刻的均值相同，利用期望的线性性质，得到\n$$E[Y(t)]=E[X(t+a)]-E[X(t)]=m-m=0.$$",
      "利用不等式 $(x-y)^2\\le 2x^2+2y^2$，再由平稳性知两个时刻的二阶矩均为 $R_X(0)$，所以\n$$E[Y^2(t)]\\le 2E[X^2(t+a)]+2E[X^2(t)]=4R_X(0)<\\infty.$$",
      "计算自相关时，先将 $Y(t+\\tau)=X(t+\\tau+a)-X(t+\\tau)$ 代入，再逐项展开两个差的乘积，得到\n$$\\begin{aligned}\nY(t)Y(t+\\tau)\n={}&X(t+a)X(t+\\tau+a)-X(t+a)X(t+\\tau)\\\\\n&-X(t)X(t+\\tau+a)+X(t)X(t+\\tau).\n\\end{aligned}$$",
      "由平稳性，$E[X(u)X(v)]=R_X(v-u)$。两项带正号的乘积中，后一时刻减去前一时刻分别为 $(t+\\tau+a)-(t+a)=\\tau$ 和 $(t+\\tau)-t=\\tau$，故两项期望均为 $R_X(\\tau)$。",
      "两项带负号的乘积要分别计算时差。第一项的时差为 $(t+\\tau)-(t+a)=\\tau-a$，第二项的时差为 $(t+\\tau+a)-t=\\tau+a$，因此\n$$\\begin{aligned}\nE[X(t+a)X(t+\\tau)]&=R_X(\\tau-a),\\\\\nE[X(t)X(t+\\tau+a)]&=R_X(\\tau+a).\n\\end{aligned}$$",
      "按展开式中的正负号合并四项期望，得到\n$$\\begin{aligned}\nR_Y(t,t+\\tau)\n&=R_X(\\tau)-R_X(\\tau-a)-R_X(\\tau+a)+R_X(\\tau)\\\\\n&=2R_X(\\tau)-R_X(\\tau-a)-R_X(\\tau+a).\n\\end{aligned}$$\n由于 $a$ 固定，式中没有起始时刻 $t$，结合均值恒为零和二阶矩有限，知 $Y$ 平稳。"
    ],
    "answer": "$Y$ 平稳，均值为 0，自相关为 $2R_X(\\tau)-R_X(\\tau-a)-R_X(\\tau+a)$。",
    "check": "与书后第 422 页一致。令 $\\tau=0$，由自相关是偶函数得 $D(Y(t))=2[R_X(0)-R_X(a)]\\ge0$。"
  },
  {
    "n": 4,
    "title": "滑动时间窗里的泊松计数",
    "page": 355,
    "refs": [
      "14.1",
      "12.3"
    ],
    "tags": [
      "平稳增量",
      "泊松过程",
      "区间重叠"
    ],
    "question": "强度 $\\lambda$ 的泊松过程 $N(t)$ 从 $t=0$ 开始。用固定窗口 $L>0$ 记录 $Y(t)=N(t+L)-N(t)$，其中 $t\\ge0$。求 $Y$ 的均值函数与自相关函数，并判断其平稳性。",
    "idea": "把两个长度相同的窗口放到时间线上。两次读数的关联只来自两窗口都覆盖到的那一段。",
    "law": "长度 $h$ 的区间内，泊松计数的均值和方差均为 $\\lambda h$，不相交区间的增量相互独立。$R_Y(s,t)=C_Y(s,t)+\\mu_Y(s)\\mu_Y(t)$。",
    "steps": [
      "$Y(t)=N(t+L)-N(t)$ 表示区间 $(t,t+L]$ 内的事件数。该区间长度为 $(t+L)-t=L$，由泊松过程的平稳增量性质，知 $Y(t)$ 服从参数为 $\\lambda L$ 的泊松分布。",
      "泊松分布的均值和方差都等于其参数，因此\n$$\\mu_Y(t)=E[Y(t)]=\\lambda L,\\qquad D(Y(t))=\\lambda L.$$\n利用 $E[Y^2(t)]=D(Y(t))+(E[Y(t)])^2$，得到二阶矩为 $\\lambda L+\\lambda^2L^2<\\infty$。",
      "取任意 $s,t\\ge 0$，记 $\\tau=t-s$。先考虑 $s\\le t$，此时两个窗口为 $(s,s+L]$ 和 $(t,t+L]$。若 $t<s+L$，重叠段为 $(t,s+L]$，长度为 $s+L-t=L-\\tau$。",
      "若 $t\\ge s+L$，两个窗口不相交，重叠长度为零。若 $t<s$，交换两个窗口的位置，起点间距变为 $s-t=|\\tau|$。故各种情况下的重叠长度统一写为\n$$d=\\begin{cases}L-|\\tau|,&|\\tau|<L,\\\\0,&|\\tau|\\ge L,\\end{cases}\n=\\max(L-|\\tau|,0).$$",
      "用 $V$ 表示重叠段内的事件数，$U,W$ 分别表示第一个和第二个窗口独占部分的事件数。每个窗口都由独占部分和重叠部分组成，因此 $Y(s)=U+V$，$Y(t)=V+W$。",
      "这三个部分互不相交，由泊松过程的独立增量性质，$U,V,W$ 相互独立。其中重叠段长度为 $d$，所以 $D(V)=\\lambda d$。当 $d=0$ 时，$V$ 恒为零，该方差公式仍成立。",
      "利用协方差对两个变量的可加性，把两次计数的协方差展开为四项，得到\n$$\\begin{aligned}\nC_Y(s,t)&=\\operatorname{Cov}(U+V,V+W)\\\\\n&=\\operatorname{Cov}(U,V)+\\operatorname{Cov}(U,W)\\\\\n&\\quad+\\operatorname{Cov}(V,V)+\\operatorname{Cov}(V,W).\n\\end{aligned}$$",
      "不同部分的计数相互独立，故它们之间的协方差都为零。同一计数与自身的协方差等于其方差，所以\n$$C_Y(s,t)=0+0+D(V)+0=\\lambda d=\\lambda\\max(L-|\\tau|,0).$$",
      "由协方差的定义，$C_Y(s,t)=R_Y(s,t)-\\mu_Y(s)\\mu_Y(t)$。移项并代入两个时刻的均值，得到\n$$\\begin{aligned}\nR_Y(s,t)&=C_Y(s,t)+\\mu_Y(s)\\mu_Y(t)\\\\\n&=\\lambda\\max(L-|\\tau|,0)+(\\lambda L)(\\lambda L)\\\\\n&=\\lambda^2L^2+\\lambda\\max(L-|\\tau|,0).\n\\end{aligned}$$",
      "将自相关按窗口是否重叠写成分段式，得到\n$$R_Y(\\tau)=\\begin{cases}\n\\lambda^2L^2+\\lambda(L-|\\tau|),&|\\tau|<L,\\\\\n\\lambda^2L^2,&|\\tau|\\ge L.\n\\end{cases}$$\n窗口不相交时协方差为零，自相关仍保留均值的乘积。由于均值恒定、二阶矩有限且自相关只依赖时差，故 $Y$ 平稳。"
    ],
    "answer": "$Y$ 是平稳过程，$\\mu_Y=\\lambda L$，\n$$R_Y(\\tau)=\\lambda^2L^2+\\lambda\\max(L-|\\tau|,0).$$",
    "check": "与书后第 422 页的分段式相同。窗口不相交时协方差为零，但自相关仍为 $\\lambda^2L^2$。"
  },
  {
    "n": 5,
    "title": "指数衰减的相关能否保证均值各态历经？",
    "page": 355,
    "refs": [
      "14.2"
    ],
    "tags": [
      "均值各态历经性",
      "绝对可积"
    ],
    "question": "平稳过程 $X(t)$ 定义在实轴上，均值为零，$R_X(\\tau)=e^{-a|\\tau|}(1+a|\\tau|)$，其中 $a>0$。它的均值是否具有各态历经性？给出理由。",
    "idea": "考察长时间平均的方差。若相关函数在正半轴上的总面积有限，除以不断增加的观察时间后就会趋于零。",
    "law": "按第 342 页式（2.7），均值各态历经的判据为\n$$\\lim_{T\\to\\infty}\\frac1T\\int_0^{2T}\\left(1-\\frac{u}{2T}\\right)C_X(u)\\,du=0,$$\n其中 $C_X(u)=R_X(u)-\\mu_X^2$。",
    "steps": [
      "记观察区间 $[-T,T]$ 上的时间均值为 $M_T=\\frac{1}{2T}\\int_{-T}^T X(t)\\,dt$。因为 $E[X(t)]=0$，所以\n$$E(M_T)=\\frac{1}{2T}\\int_{-T}^T E[X(t)]\\,dt=0.$$\n要证明 $M_T$ 均方收敛于零，只需证明 $D(M_T)\\to 0$。",
      "按第 342 页式（2.7），平稳过程时间均值的方差为\n$$D(M_T)=\\frac{1}{T}\\int_0^{2T}\\left(1-\\frac{u}{2T}\\right)C_X(u)\\,du.$$\n这里 $\\mu_X=0$，故 $C_X(u)=R_X(u)-\\mu_X^2=R_X(u)$。",
      "积分区间内 $u\\ge 0$，所以 $|u|=u$，从而 $C_X(u)=e^{-au}(1+au)$。由于 $a>0$，指数因子和 $1+au$ 均为正，故可以用正半轴上的总积分估计该方差。",
      "先计算协方差在正半轴上的积分。令 $v=au$，则 $du=\\frac{1}{a}\\,dv$。因 $a>0$，积分上下限仍为 $0$ 和 $\\infty$，于是\n$$\\int_0^\\infty e^{-au}(1+au)\\,du=\\frac{1}{a}\\left(\\int_0^\\infty e^{-v}\\,dv+\\int_0^\\infty ve^{-v}\\,dv\\right).$$",
      "第一项为 $[-e^{-v}]_0^\\infty=1$。第二项用分部积分，注意 $\\lim_{v\\to\\infty}ve^{-v}=0$，得到\n$$\\int_0^\\infty ve^{-v}\\,dv=[-ve^{-v}]_0^\\infty+\\int_0^\\infty e^{-v}\\,dv=0+1=1.$$\n因此 $\\int_0^\\infty C_X(u)\\,du=\\frac{1}{a}(1+1)=\\frac{2}{a}$。",
      "当 $0\\le u\\le 2T$ 时，$0\\le 1-\\frac{u}{2T}\\le 1$。由于协方差非负，去掉权重并将积分上限扩大到 $\\infty$，都不会使积分减小，所以\n$$0\\le D(M_T)\\le\\frac{1}{T}\\int_0^{2T}C_X(u)\\,du\\le\\frac{1}{T}\\int_0^\\infty C_X(u)\\,du=\\frac{2}{aT}.$$",
      "固定 $a>0$，当 $T\\to\\infty$ 时，$\\frac{2}{aT}\\to 0$。由夹逼定理，$D(M_T)\\to 0$，即 $E[(M_T-0)^2]\\to 0$。因此时间均值按均方意义趋于总体均值零，$X$ 的均值具有各态历经性。"
    ],
    "answer": "均值具有各态历经性。沿一条轨道计算的时间均值按本章的均方意义趋于 0。",
    "check": "与书后第 422 页一致。这里检验的是均值，尚未检验乘积过程，不能据此推出自相关也各态历经。"
  },
  {
    "n": 6,
    "title": "相位能平均掉，振幅呢？",
    "page": 355,
    "refs": [
      "14.2",
      "14.1"
    ],
    "tags": [
      "各态历经过程",
      "随机振幅",
      "均方值"
    ],
    "question": "沿用第 1 题的 $X(t)=A\\cos(\\omega t+\\Theta)$。$\\omega$ 为常数，相位 $\\Theta\\sim U(0,2\\pi)$，独立的瑞利振幅 $A$ 在 $u>0$ 的密度为 $\\frac{u e^{-\\frac{u^2}{2\\sigma^2}}}{\\sigma^2}$，$\\sigma>0$。判断 $X$ 是否为各态历经过程，并说明原因。",
    "idea": "同一条轨道不停振荡，但从头到尾共用同一个振幅。即使时间平均能消掉相位，平方后的平均仍会留下振幅信息。",
    "law": "按本章定义，均值与自相关都要具有各态历经性。只要在某个时差上，时间相关与集平均不一致，就足以否定。第 1 题给 $R_X(\\tau)=\\sigma^2\\cos(\\omega\\tau)$。",
    "steps": [
      "按本章定义，过程各态历经要求均值和自相关都具有各态历经性。第 1 题已求得\n$$\\mu_X=0,\\qquad R_X(\\tau)=\\sigma^2\\cos(\\omega\\tau),\\qquad E(A^2)=2\\sigma^2.$$\n只要找到一个时差，使时间相关不能均方收敛于相应的总体自相关，就能否定过程的各态历经性。",
      "先考虑 $\\omega\\ne 0$。固定一条样本轨道后，$A$ 和 $\\Theta$ 在整个观察期间保持不变。对时间积分，得到\n$$\\begin{aligned}\nM_T&=\\frac{1}{2T}\\int_{-T}^T A\\cos(\\omega t+\\Theta)\\,dt\\\\\n&=\\frac{A}{2T\\omega}[\\sin(\\omega t+\\Theta)]_{-T}^T\\\\\n&=\\frac{A}{2T\\omega}[\\sin(\\omega T+\\Theta)-\\sin(-\\omega T+\\Theta)].\n\\end{aligned}$$",
      "两个正弦值之差的绝对值不超过 $2$，所以 $|M_T|\\le\\frac{A}{T|\\omega|}$。每条振幅有限的轨道都有 $M_T\\to 0$，并且\n$$0\\le E[(M_T-0)^2]\\le\\frac{E(A^2)}{T^2\\omega^2}=\\frac{2\\sigma^2}{T^2\\omega^2}\\to 0.$$\n故非零频率时均值具有各态历经性。",
      "再考察固定时差 $\\tau$ 下的时间相关。两个余弦的角度之差为 $-\\omega\\tau$，角度之和为 $2\\omega t+\\omega\\tau+2\\Theta$，用积化和差公式得到\n$$X(t)X(t+\\tau)=\\frac{A^2}{2}[\\cos(\\omega\\tau)+\\cos(2\\omega t+\\omega\\tau+2\\Theta)].$$",
      "记 $b=\\omega\\tau+2\\Theta$。第一项不随时间变化，第二项对时间的原函数为 $\\frac{1}{2\\omega}\\sin(2\\omega t+b)$，所以时间相关为\n$$\\begin{aligned}\n\\widehat R_T(\\tau)\n&=\\frac{1}{2T}\\int_{-T}^T X(t)X(t+\\tau)\\,dt\\\\\n&=\\frac{A^2}{2}\\cos(\\omega\\tau)+\\frac{A^2}{8T\\omega}[\\sin(2\\omega t+b)]_{-T}^T.\n\\end{aligned}$$",
      "上式末项的绝对值不超过 $\\frac{A^2}{4T|\\omega|}$，对每条振幅有限的轨道都趋于零。因此\n$$\\lim_{T\\to\\infty}\\widehat R_T(\\tau)=\\frac{A^2}{2}\\cos(\\omega\\tau).$$\n时间平均消去了随时间振荡的部分，仍保留了该条轨道的振幅。",
      "特别取 $\\tau=0$，此时 $\\cos 0=1$，时间相关就是时间均方值，其极限与总体均方值分别为\n$$\\lim_{T\\to\\infty}\\widehat R_T(0)=\\frac{A^2}{2},\\qquad R_X(0)=\\frac{E(A^2)}{2}=\\frac{2\\sigma^2}{2}=\\sigma^2.$$",
      "由于 $A>0$ 的概率为 $1$，等式 $\\frac{A^2}{2}=\\sigma^2$ 要求 $A=\\sqrt{2}\\sigma$。瑞利分布是连续分布，取任何指定值的概率均为零，因此\n$$P\\left\\{\\frac{A^2}{2}=\\sigma^2\\right\\}=P\\{A=\\sqrt{2}\\sigma\\}=0.$$",
      "若 $\\widehat R_T(0)$ 均方收敛于 $\\sigma^2$，它也必依概率收敛于 $\\sigma^2$。但它已以概率 $1$ 收敛于 $\\frac{A^2}{2}$，因而也依概率收敛于该随机变量。依概率极限具有唯一性，而两者几乎必然不同，故自相关不具有各态历经性。",
      "再考虑 $\\omega=0$。这时 $X(t)=A\\cos\\Theta$ 与时间无关，每条轨道都是一条水平直线。对任意 $T>0$，时间均值均为\n$$M_T=\\frac{1}{2T}\\int_{-T}^T A\\cos\\Theta\\,dt=\\frac{1}{2T}\\cdot 2T A\\cos\\Theta=A\\cos\\Theta.$$",
      "由于 $A>0$ 几乎必然成立，而 $\\cos\\Theta=0$ 仅在 $\\Theta=\\frac{\\pi}{2},\\frac{3\\pi}{2}$ 时成立，这两个相位的概率均为零，故时间均值几乎必然不等于零。其均方误差为\n$$E[(M_T-0)^2]=E[A^2\\cos^2\\Theta]=E[X^2(0)]=R_X(0)=\\sigma^2>0.$$",
      "综上，$\\omega\\ne 0$ 时，均值具有各态历经性，但零时差的时间相关不满足要求。$\\omega=0$ 时，连均值也不具有各态历经性。因此无论常数 $\\omega$ 取何值，$X$ 都不是各态历经过程。"
    ],
    "answer": "不是各态历经过程。非零频率时均值各态历经，均方值和自相关不具备所要求的各态历经性。零频率时连均值也不满足。",
    "check": "与书后第 422 页一致。即使观察无限多个周期，单条轨道也只包含一次抽取的 $A$。"
  },
  {
    "n": 7,
    "title": "两条证明路线，衰减与周期",
    "page": 355,
    "refs": [
      "14.2",
      "14.1"
    ],
    "tags": [
      "均值各态历经定理",
      "随机相位周期过程",
      "充分条件"
    ],
    "question": "证明以下两点。\n1. 平稳过程 $X$ 的协方差若满足 $\\int_{-\\infty}^{\\infty}|C_X(u)|\\,du<\\infty$，则其均值具有各态历经性。\n2. 第 338 页第 1 节例 1 中，$s$ 为周期 $T$ 的确定函数，$\\Theta\\sim U(0,T)$，$X(t)=s(t+\\Theta)$。在本章二阶矩和积分存在的条件下，证明该过程各态历经。",
    "idea": "第一问用积分上界。第二问的相关可能一直周期性重复，直接利用每个完整周期的时间平均与起点无关更合适。",
    "law": "均值各态历经判据是长时间均值的方差趋于 0。过程各态历经还要求每个固定 $\\tau$ 的时间相关等于 $R_X(\\tau)$。对可积的周期函数，任一段完整周期的积分相同。",
    "steps": [
      "（1）记平稳过程的均值为 $\\mu_X$，在区间 $[-H,H]$ 上取时间平均\n$$M_H=\\frac{1}{2H}\\int_{-H}^H X(t)\\,dt.$$\n由于各时刻均值相同，$E(M_H)=\\frac{1}{2H}\\int_{-H}^H\\mu_X\\,dt=\\frac{2H\\mu_X}{2H}=\\mu_X$。",
      "（1）要证明 $M_H$ 均方收敛于 $\\mu_X$，只需证明 $D(M_H)\\to 0$。将常数 $\\mu_X$ 写成区间上的平均，得到\n$$M_H-\\mu_X=\\frac{1}{2H}\\int_{-H}^H[X(t)-\\mu_X]\\,dt.$$",
      "（1）将上式平方，用 $s,t$ 分别表示两个积分变量，再把期望移入积分。由平稳性，两个中心化读数乘积的期望为 $C_X(t-s)$，故\n$$\\begin{aligned}\nD(M_H)\n&=\\frac{1}{4H^2}\\int_{-H}^H\\int_{-H}^H E[(X(s)-\\mu_X)(X(t)-\\mu_X)]\\,dt\\,ds\\\\\n&=\\frac{1}{4H^2}\\int_{-H}^H\\int_{-H}^H C_X(t-s)\\,dt\\,ds.\n\\end{aligned}$$",
      "（1）令 $u=t-s$，则 $t=s+u$，固定 $s$ 时有 $dt=du$。由于 $s,t$ 都在 $[-H,H]$ 内，最小时间差为 $-H-H=-2H$，最大时间差为 $H-(-H)=2H$。",
      "（1）固定时差 $u$ 后，$s$ 必须同时满足 $-H\\le s\\le H$ 和 $-H\\le s+u\\le H$。将后一组不等式各项减去 $u$，得到 $-H-u\\le s\\le H-u$，故 $s$ 的范围为两个区间的交集。",
      "（1）若 $0\\le u\\le 2H$，交集为 $[-H,H-u]$，长度为 $2H-u$。若 $-2H\\le u<0$，交集为 $[-H-u,H]$，长度为 $2H+u$。两种情形下的长度都可以写成 $2H-|u|$。",
      "（1）在固定 $u$ 的交集内，$C_X(u)$ 不随 $s$ 变化，因此对 $s$ 积分就等于乘以交集长度。按时差合并二重积分，得到\n$$D(M_H)=\\frac{1}{4H^2}\\int_{-2H}^{2H}(2H-|u|)C_X(u)\\,du.$$",
      "（1）实平稳过程的协方差满足 $C_X(-u)=C_X(u)$，而 $2H-|u|$ 也是偶函数。因此负半轴和正半轴上的积分相等，得到\n$$\\begin{aligned}\nD(M_H)\n&=\\frac{2}{4H^2}\\int_0^{2H}(2H-u)C_X(u)\\,du\\\\\n&=\\frac{1}{H}\\int_0^{2H}\\left(1-\\frac{u}{2H}\\right)C_X(u)\\,du.\n\\end{aligned}$$",
      "（1）协方差可能取负值，先用其绝对值估计积分。再利用 $0\\le 1-\\frac{u}{2H}\\le 1$，并将积分上限扩大到 $\\infty$，得到\n$$0\\le D(M_H)\\le\\frac{1}{H}\\int_0^{2H}|C_X(u)|\\,du\\le\\frac{1}{H}\\int_0^\\infty|C_X(u)|\\,du.$$",
      "（1）由题设，$K=\\int_0^\\infty|C_X(u)|\\,du\\le\\int_{-\\infty}^\\infty|C_X(u)|\\,du<\\infty$。常数 $K$ 与 $H$ 无关，故 $0\\le D(M_H)\\le\\frac{K}{H}\\to 0$。因此 $E[(M_H-\\mu_X)^2]\\to 0$，均值具有各态历经性。",
      "（2）先说明周期积分与起点无关。设 $f$ 是周期为 $T$ 的可积函数。把任意起点写成 $b=kT+r$，其中 $k$ 为整数，$0\\le r<T$。利用周期性平移 $kT$，得到\n$$\\int_b^{b+T}f(u)\\,du=\\int_r^{r+T}f(u)\\,du.$$",
      "（2）将右侧积分在 $T$ 处分开，后一段令 $v=u-T$，利用 $f(v+T)=f(v)$，得到\n$$\\begin{aligned}\n\\int_r^{r+T}f(u)\\,du\n&=\\int_r^T f(u)\\,du+\\int_T^{T+r}f(u)\\,du\\\\\n&=\\int_r^T f(u)\\,du+\\int_0^r f(v)\\,dv\\\\\n&=\\int_0^T f(u)\\,du.\n\\end{aligned}$$\n因此任意连续一个完整周期的积分都相同。",
      "（2）先求总体均值。由于 $\\Theta$ 在 $(0,T)$ 上均匀分布，其密度为 $\\frac{1}{T}$。令 $u=t+\\theta$，当 $\\theta$ 从 $0$ 变到 $T$ 时，$u$ 从 $t$ 变到 $t+T$，于是\n$$\\begin{aligned}\nE[X(t)]\n&=\\frac{1}{T}\\int_0^T s(t+\\theta)\\,d\\theta\\\\\n&=\\frac{1}{T}\\int_t^{t+T}s(u)\\,du\n=\\frac{1}{T}\\int_0^T s(u)\\,du=\\mu_X.\n\\end{aligned}$$",
      "（2）两个时刻共用同一个随机相位 $\\Theta$。仍令 $u=t+\\theta$，则另一个时刻对应的函数自变量为 $u+\\tau$，故\n$$\\begin{aligned}\nR_X(t,t+\\tau)\n&=\\frac{1}{T}\\int_0^T s(t+\\theta)s(t+\\tau+\\theta)\\,d\\theta\\\\\n&=\\frac{1}{T}\\int_t^{t+T}s(u)s(u+\\tau)\\,du.\n\\end{aligned}$$",
      "（2）固定 $\\tau$，由 $s(u+T)=s(u)$ 和 $s(u+\\tau+T)=s(u+\\tau)$，知乘积 $s(u)s(u+\\tau)$ 也以 $T$ 为周期。因此\n$$R_X(t,t+\\tau)=\\frac{1}{T}\\int_0^T s(u)s(u+\\tau)\\,du=R_X(\\tau).$$\n取 $\\tau=0$，得到 $E[X^2(t)]=\\frac{1}{T}\\int_0^T s^2(u)\\,du<\\infty$，故过程平稳。",
      "（2）下面求时间平均。固定任一相位 $\\Theta=\\theta$，分别取 $f(u)=s(u)$ 和 $f(u)=s(u)s(u+\\tau)$。两种 $f$ 均以 $T$ 为周期，其对应的时间平均可统一写成\n$$\\frac{1}{2H}\\int_{-H}^H f(t+\\theta)\\,dt=\\frac{1}{2H}\\int_{-H+\\theta}^{H+\\theta}f(u)\\,du.$$",
      "（2）把观察长度写成 $2H=nT+r$，其中 $n$ 为非负整数，$0\\le r<T$。从区间左端开始分出 $n$ 个完整周期，剩下一段长度为 $r$ 的区间。记余段积分为 $B_H(\\theta)$，则\n$$\\frac{1}{2H}\\int_{-H+\\theta}^{H+\\theta}f(u)\\,du=\\frac{n}{2H}\\int_0^T f(u)\\,du+\\frac{B_H(\\theta)}{2H}.$$",
      "（2）由 $nT=2H-r$，完整周期部分可以写成\n$$\\frac{n}{2H}\\int_0^T f(u)\\,du=\\left(1-\\frac{r}{2H}\\right)\\frac{1}{T}\\int_0^T f(u)\\,du.$$\n因为 $0\\le r<T$，所以 $0\\le\\frac{r}{2H}<\\frac{T}{2H}\\to 0$，完整周期部分趋于一个周期的平均值。",
      "（2）余段长度小于 $T$，其绝对值积分不超过从同一起点算起的一个完整周期的绝对值积分。因此\n$$\\left|\\frac{B_H(\\theta)}{2H}\\right|\\le\\frac{1}{2H}\\int_0^T|f(u)|\\,du\\to 0.$$\n上界与相位 $\\theta$ 无关，故余段对时间平均的影响随观察时间增大而消失。",
      "（2）记 $\\bar f=\\frac{1}{T}\\int_0^T f(u)\\,du$。合并完整周期和余段的误差，得到\n$$\\left|\\frac{1}{2H}\\int_{-H}^H f(t+\\theta)\\,dt-\\bar f\\right|\\le\\frac{T|\\bar f|+\\int_0^T|f(u)|\\,du}{2H}.$$\n右侧是趋于零的确定量，两边平方再对随机相位取期望，说明时间平均也按均方意义收敛于 $\\bar f$。",
      "（2）分别代入 $f(u)=s(u)$ 和 $f(u)=s(u)s(u+\\tau)$，得到\n$$\\begin{aligned}\n\\lim_{H\\to\\infty}\\frac{1}{2H}\\int_{-H}^H X(t)\\,dt\n&=\\frac{1}{T}\\int_0^T s(u)\\,du=\\mu_X,\\\\\n\\lim_{H\\to\\infty}\\frac{1}{2H}\\int_{-H}^H X(t)X(t+\\tau)\\,dt\n&=\\frac{1}{T}\\int_0^T s(u)s(u+\\tau)\\,du=R_X(\\tau).\n\\end{aligned}$$\n对每个固定的 $\\tau$，时间相关都等于相应的总体自相关，且时间均值等于总体均值，故 $X$ 是各态历经过程。"
    ],
    "answer": "绝对可积的协方差足以保证均值各态历经。均匀随机相位周期过程的时间均值与时间相关均等于对应集平均，故是各态历经过程。",
    "check": "书后第 422 页略。第二问允许周期相关函数不衰减，说明第一问的绝对可积条件是充分条件，不是必要条件。"
  },
  {
    "n": 8,
    "title": "三角脉冲列的平均值和均方值",
    "page": 355,
    "refs": [
      "14.1",
      "14.2"
    ],
    "tags": [
      "随机相位周期过程",
      "三角脉冲",
      "时间均值",
      "均方值"
    ],
    "question": "一列周期为 $T>0$、峰高为 $A$ 的三角脉冲具有均匀随机起点 $t_0\\sim U(0,T)$。每个周期从 $t_0+kT$ 开始，在前 $\\frac{T}{8}$ 内由 0 线性升到 $A$，再用 $\\frac{T}{8}$ 线性降回 0，剩余时间保持 0，$k$ 为整数。分别求\n1. 固定时刻的总体均值 $\\mu_X$ 与均方值 $\\Psi_X^2$。\n2. 一条样本轨道的时间平均 $\\langle X(t)\\rangle$ 与 $\\langle X^2(t)\\rangle$。",
    "idea": "均匀随机起点使固定时刻等可能落在一个周期的任何位置。均值看面积，均方值先把高度平方，再算面积。",
    "law": "若一个周期的波形记为 $s(u)$，则 $E[X^k(t)]=T^{-1}\\int_0^T s^k(u)\\,du$。对每条周期轨道，长时间平均同样等于一个周期内的平均。",
    "steps": [
      "（1）以一个脉冲的起点为时间原点，记周期波形为 $s(u)$，则随机起点对应的过程为 $X(t)=s(t-t_0)$。上升段历时 $\\frac{T}{8}$，高度从 $0$ 增至 $A$，故斜率为 $\\frac{A}{\\frac{T}{8}}=\\frac{8A}{T}$。",
      "（1）下降段与上升段等长，斜率为 $-\\frac{8A}{T}$，并在 $u=\\frac{T}{4}$ 处降至零。因此一个周期内的波形可写为\n$$s(u)=\\begin{cases}\n\\frac{8Au}{T},&0\\le u\\le\\frac{T}{8},\\\\\n\\frac{8A}{T}\\left(\\frac{T}{4}-u\\right),&\\frac{T}{8}<u\\le\\frac{T}{4},\\\\\n0,&\\frac{T}{4}<u<T.\n\\end{cases}$$\n其余各周期按 $s(u+T)=s(u)$ 延拓。",
      "（1）固定时刻 $t$，由于 $t_0$ 在 $(0,T)$ 上均匀分布，对 $k=1,2$ 均有\n$$E[X^k(t)]=\\frac{1}{T}\\int_0^T s^k(t-v)\\,dv.$$\n令 $u=t-v$，则 $du=-dv$。当 $v$ 从 $0$ 增至 $T$ 时，$u$ 从 $t$ 减至 $t-T$。",
      "（1）换元后交换积分上下限以消去负号。又因为 $s^k(u)$ 以 $T$ 为周期，任意完整周期的积分相同，所以\n$$E[X^k(t)]=-\\frac{1}{T}\\int_t^{t-T}s^k(u)\\,du=\\frac{1}{T}\\int_{t-T}^t s^k(u)\\,du=\\frac{1}{T}\\int_0^T s^k(u)\\,du.$$",
      "（1）取 $k=1$，一个周期内只有前 $\\frac{T}{4}$ 的波形非零。两段直线围成底宽 $\\frac{T}{4}$、高为 $A$ 的三角形，其面积为\n$$\\int_0^T s(u)\\,du=\\frac{1}{2}\\cdot\\frac{T}{4}\\cdot A=\\frac{AT}{8}.$$\n因此总体均值为 $\\mu_X=\\frac{1}{T}\\cdot\\frac{AT}{8}=\\frac{A}{8}$。",
      "（1）取 $k=2$ 求总体均方值。下降段令 $v=\\frac{T}{4}-u$，则 $du=-dv$，积分上下限由 $\\frac{T}{8},\\frac{T}{4}$ 变为 $\\frac{T}{8},0$，所以\n$$\\int_{\\frac{T}{8}}^{\\frac{T}{4}}\\left[\\frac{8A}{T}\\left(\\frac{T}{4}-u\\right)\\right]^2du=\\int_0^{\\frac{T}{8}}\\left(\\frac{8Av}{T}\\right)^2dv.$$\n这说明上升段和下降段的平方积分相等。",
      "（1）其余时间波形为零，平方积分也为零。因此只需将上升段的平方积分乘以 $2$，再除以整个周期 $T$，得到\n$$\\begin{aligned}\n\\Psi_X^2\n&=\\frac{2}{T}\\int_0^{\\frac{T}{8}}\\left(\\frac{8Au}{T}\\right)^2du\\\\\n&=\\frac{2}{T}\\cdot\\frac{64A^2}{T^2}\\int_0^{\\frac{T}{8}}u^2\\,du\n=\\frac{128A^2}{T^3}\\left[\\frac{u^3}{3}\\right]_0^{\\frac{T}{8}}.\n\\end{aligned}$$",
      "（1）代入积分上下限，注意 $\\left(\\frac{T}{8}\\right)^3=\\frac{T^3}{512}$，于是\n$$\\begin{aligned}\n\\Psi_X^2\n&=\\frac{128A^2}{T^3}\\cdot\\frac{1}{3}\\left[\\left(\\frac{T}{8}\\right)^3-0^3\\right]\\\\\n&=\\frac{128A^2}{T^3}\\cdot\\frac{T^3}{1536}\n=\\frac{128A^2}{1536}=\\frac{A^2}{12}.\n\\end{aligned}$$",
      "（2）固定一次抽取的起点 $t_0$ 后，$X(t)$ 与 $X^2(t)$ 都是周期为 $T$ 的确定函数。平移起点只改变脉冲在时间轴上的位置，因此每个完整周期内的积分分别为\n$$\\int_{t_0}^{t_0+T}X(t)\\,dt=\\frac{AT}{8},\\qquad \\int_{t_0}^{t_0+T}X^2(t)\\,dt=T\\Psi_X^2=\\frac{A^2T}{12}.$$",
      "（2）将观察区间 $[-H,H]$ 的长度写成 $2H=nT+r$，其中 $n$ 为非负整数，$0\\le r<T$。从左端依次取出 $n$ 个完整周期，记剩余部分对 $X(t)$ 和 $X^2(t)$ 的积分分别为 $B_1,B_2$，则\n$$\\begin{aligned}\n\\int_{-H}^H X(t)\\,dt&=n\\frac{AT}{8}+B_1,\\\\\n\\int_{-H}^H X^2(t)\\,dt&=n\\frac{A^2T}{12}+B_2.\n\\end{aligned}$$",
      "（2）由于 $|X(t)|\\le |A|$，余段长度小于 $T$，所以 $|B_1|\\le |A|T$，$0\\le B_2\\le A^2T$。两项分别除以 $2H$ 后都趋于零。同时 $\\frac{nT}{2H}=\\frac{2H-r}{2H}=1-\\frac{r}{2H}\\to 1$。",
      "（2）将两个积分分别除以观察长度 $2H$，再令 $H\\to\\infty$，得到\n$$\\begin{aligned}\n\\langle X(t)\\rangle\n&=\\lim_{H\\to\\infty}\\left(\\frac{nT}{2H}\\cdot\\frac{A}{8}+\\frac{B_1}{2H}\\right)=\\frac{A}{8},\\\\\n\\langle X^2(t)\\rangle\n&=\\lim_{H\\to\\infty}\\left(\\frac{nT}{2H}\\cdot\\frac{A^2}{12}+\\frac{B_2}{2H}\\right)=\\frac{A^2}{12}.\n\\end{aligned}$$\n两项时间平均都与随机起点无关，分别等于第（1）问求出的总体均值和总体均方值。"
    ],
    "answer": "$\\mu_X=\\langle X(t)\\rangle=\\frac{A}{8}$，$\\Psi_X^2=\\langle X^2(t)\\rangle=\\frac{A^2}{12}$。",
    "check": "与书后第 422 页一致。另一种核算是固定时刻有 $\\frac{1}{4}$ 的概率落在脉冲内，条件高度在 $0$ 到 $A$ 间均匀，因此均方为 $(\\frac{1}{4})(\\frac{A^2}{3})$。"
  },
  {
    "n": 9,
    "title": "用自相关限制短时间内的大变化",
    "page": 355,
    "refs": [
      "14.3",
      "4.2"
    ],
    "tags": [
      "切比雪夫不等式",
      "增量",
      "自相关函数"
    ],
    "question": "实平稳过程 $X(t)$ 的自相关为 $R_X(\\tau)$。证明对于任意 $a>0$ 和允许的时差 $\\tau$，间隔 $\\tau$ 的读数之差满足\n$$P\\{|X(t+\\tau)-X(t)|\\ge a\\}\\le\\frac{2[R_X(0)-R_X(\\tau)]}{a^2}.$$",
    "idea": "把两次读数之差看作一个新的随机变量。它的均值为零，二阶矩能用自相关直接算出。",
    "law": "若 $D$ 有有限二阶矩，则 $D^2\\ge a^2\\mathbf1\\{|D|\\ge a\\}$，所以 $P(|D|\\ge a)\\le \\frac{E(D^2)}{a^2}$。均值为零时也就是切比雪夫不等式。",
    "steps": [
      "把相隔 $\\tau$ 的两次读数之差记为 $D=X(t+\\tau)-X(t)$。由于 $X$ 平稳，两个时刻的均值都是 $\\mu_X$，所以\n$$E(D)=E[X(t+\\tau)]-E[X(t)]=\\mu_X-\\mu_X=0.$$",
      "按自相关函数的定义，时差为零时，两个因子是同一时刻的读数。再利用平稳性，两个时刻的二阶矩分别为\n$$E[X^2(t+\\tau)]=R_X(0),\\qquad E[X^2(t)]=R_X(0).$$",
      "将 $D$ 的平方按完全平方公式展开。交叉项中两个读数的时差为 $\\tau$，所以 $E[X(t)X(t+\\tau)]=R_X(\\tau)$。逐项取期望得\n$$\\begin{aligned}\nE(D^2)\n&=E[X^2(t+\\tau)]+E[X^2(t)]-2E[X(t)X(t+\\tau)]\\\\\n&=R_X(0)+R_X(0)-2R_X(\\tau)\\\\\n&=2[R_X(0)-R_X(\\tau)].\n\\end{aligned}$$",
      "当 $|D|\\ge a$ 时，有 $D^2\\ge a^2$；当 $|D|<a$ 时，仍有 $D^2\\ge0$。用示性函数把这两种情形合写为\n$$D^2\\ge a^2\\mathbf1\\{|D|\\ge a\\}.$$",
      "对不等式两边取期望。由于示性函数的期望等于相应事件的概率，有\n$$E(D^2)\\ge a^2E[\\mathbf1\\{|D|\\ge a\\}]=a^2P(|D|\\ge a).$$",
      "因为 $a>0$，两边同除以 $a^2$ 不改变不等号方向。代入 $D$ 及其二阶矩，得到\n$$P\\{|X(t+\\tau)-X(t)|\\ge a\\}\n\\le\\frac{E(D^2)}{a^2}\n=\\frac{2[R_X(0)-R_X(\\tau)]}{a^2}.$$",
      "当 $\\tau=0$ 时，读数之差恒为零，不等式两边都为零。对固定的 $a$，$R_X(\\tau)$ 越接近 $R_X(0)$，所得上界越小。若上界超过 $1$，还可以与 $1$ 取较小值。"
    ],
    "answer": "$P(|X(t+\\tau)-X(t)|\\ge a)\\le \\frac{2[R_X(0)-R_X(\\tau)]}{a^2}$。相关越接近零时差的相关值，上界就越小。",
    "check": "书后第 422 页略。$\\tau=0$ 时两边都为零。若上界大于 1，仍可与概率上界 1 取较小值。"
  },
  {
    "n": 10,
    "title": "由自相关的周期推出过程的周期",
    "page": 355,
    "refs": [
      "14.3"
    ],
    "tags": [
      "周期平稳过程",
      "均方差",
      "几乎必然"
    ],
    "question": "已知 $X(t)$ 是平稳过程，而且自相关函数满足 $R_X(\\tau+T_0)=R_X(\\tau)$，其中 $T_0>0$。按本章定义证明 $T_0$ 也是该过程的一个周期。",
    "idea": "周期性首先给出 $R_X(T_0)=R_X(0)$。检查相隔恰好一个周期的两次读数，其差的平方期望还有多大。",
    "law": "若 $E(Z^2)=0$，则 $P(Z=0)=1$。教材以对每个固定 $t$ 都有 $P\\{X(t+T_0)=X(t)\\}=1$ 来定义这种周期性。",
    "steps": [
      "已知对任意允许的时差 $\\tau$ 都有 $R_X(\\tau+T_0)=R_X(\\tau)$。特别取 $\\tau=0$，便有\n$$R_X(T_0)=R_X(0).$$",
      "任取一个固定时刻 $t$，令 $Z=X(t+T_0)-X(t)$。要证明这两个时刻的读数以概率 $1$ 相等，只需证明 $P(Z=0)=1$。",
      "先计算 $Z$ 的二阶矩。将差的平方展开，再利用期望的线性性质，得到\n$$\\begin{aligned}\nE(Z^2)\n={}&E[X^2(t+T_0)]+E[X^2(t)]\\\\\n&-2E[X(t)X(t+T_0)].\n\\end{aligned}$$",
      "由平稳性，两个平方项的期望都是 $R_X(0)$，交叉乘积的期望是 $R_X(T_0)$。代入前面得到的周期关系，便有\n$$\\begin{aligned}\nE(Z^2)\n&=R_X(0)+R_X(0)-2R_X(T_0)\\\\\n&=2[R_X(0)-R_X(T_0)]\\\\\n&=2[R_X(0)-R_X(0)]=0.\n\\end{aligned}$$",
      "由于 $Z^2\\ge0$，而非负随机变量的期望为零时，它必以概率 $1$ 取零值。因此 $P(Z^2=0)=1$。又因 $Z^2=0$ 与 $Z=0$ 等价，故 $P(Z=0)=1$。",
      "将 $Z$ 换回原来的读数之差，对每个固定的 $t$ 都有\n$$P\\{X(t+T_0)=X(t)\\}=1.$$\n按教材定义，$T_0$ 是平稳过程 $X$ 的一个周期，无须证明它是最小正周期，也无须假设样本轨道连续。"
    ],
    "answer": "对任意固定 $t$，$P\\{X(t+T_0)=X(t)\\}=1$。按教材定义，$X$ 是以 $T_0$ 为周期的平稳过程。",
    "check": "书后第 422 页略。第 345–346 页给出了反向性质。这里没有要求 $T_0$ 是最小正周期，也没有额外假设所有样本轨道连续。"
  },
  {
    "n": 11,
    "title": "从带噪声的雷达回波中找延迟",
    "page": 355,
    "refs": [
      "14.1",
      "14.3"
    ],
    "tags": [
      "互相关函数",
      "平稳相关",
      "时延"
    ],
    "question": "设雷达发射信号为 $X(t)$，回波的延迟为 $\\tau_1$、衰减系数为很小的正数 $a$。实际接收信号为 $Y(t)=aX(t-\\tau_1)+N(t)$，其中 $N$ 是噪声。\n1. 若 $X$ 和 $N$ 平稳相关，证明 $X$ 和 $Y$ 也平稳相关。\n2. 再假设 $N$ 的均值为零且与 $X$ 独立，求 $R_{XY}(\\tau)$。",
    "idea": "先核对新信号自身的均值和自相关，再研究它与原信号的互相关。教材把时差加在第二个变量上，回波延迟应从这个时差中扣掉。",
    "law": "$R_{UV}(\\tau)=E[U(t)V(t+\\tau)]$。两个过程平稳相关，要求两者各自平稳，且互相关只依赖时差。对实过程 $R_{VU}(\\tau)=R_{UV}(-\\tau)$。",
    "steps": [
      "第（1）问。已知 $X$ 和 $N$ 平稳相关，因此它们各自平稳，均值分别记为 $\\mu_X,\\mu_N$。对任意两个时刻 $s,r$，按教材的互相关定义有\n$$E[X(s)N(r)]=R_{XN}(r-s).$$",
      "先检查 $Y$ 的均值。由于 $X$ 的均值不随时间改变，把观测时刻从 $t$ 移到 $t-\\tau_1$ 不影响其均值，所以\n$$\\begin{aligned}\nE[Y(t)]\n&=aE[X(t-\\tau_1)]+E[N(t)]\\\\\n&=a\\mu_X+\\mu_N.\n\\end{aligned}$$\n这个结果与 $t$ 无关。",
      "再检查 $Y$ 的二阶矩是否有限。利用 $(u+v)^2\\le2u^2+2v^2$，以及 $X,N$ 各自平稳，有\n$$\\begin{aligned}\nE[Y^2(t)]\n&\\le2a^2E[X^2(t-\\tau_1)]+2E[N^2(t)]\\\\\n&=2a^2R_X(0)+2R_N(0)<\\infty.\n\\end{aligned}$$",
      "计算 $Y$ 的自相关时，第二个时刻的读数为 $Y(t+\\tau)=aX(t+\\tau-\\tau_1)+N(t+\\tau)$。将两个时刻的读数相乘，逐项取期望，得到\n$$\\begin{aligned}\nE[Y(t)Y(t+\\tau)]\n={}&a^2E[X(t-\\tau_1)X(t+\\tau-\\tau_1)]\\\\\n&+aE[X(t-\\tau_1)N(t+\\tau)]\\\\\n&+aE[N(t)X(t+\\tau-\\tau_1)]\\\\\n&+E[N(t)N(t+\\tau)].\n\\end{aligned}$$",
      "先看两个同类过程相乘的项。两个信号读数的时差是 $(t+\\tau-\\tau_1)-(t-\\tau_1)=\\tau$，两个噪声读数的时差也是 $\\tau$，因此\n$$\\begin{aligned}\nE[X(t-\\tau_1)X(t+\\tau-\\tau_1)]&=R_X(\\tau),\\\\\nE[N(t)N(t+\\tau)]&=R_N(\\tau).\n\\end{aligned}$$",
      "再看第一个交叉项。第一个因子是时刻 $t-\\tau_1$ 的信号，第二个因子是时刻 $t+\\tau$ 的噪声。用第二个时刻减去第一个时刻，得到\n$$\\begin{aligned}\nE[X(t-\\tau_1)N(t+\\tau)]\n&=R_{XN}((t+\\tau)-(t-\\tau_1))\\\\\n&=R_{XN}(\\tau+\\tau_1).\n\\end{aligned}$$",
      "另一个交叉项中，噪声在前，信号在后，应使用 $R_{NX}$。两者的时差为 $(t+\\tau-\\tau_1)-t=\\tau-\\tau_1$，所以\n$$E[N(t)X(t+\\tau-\\tau_1)]=R_{NX}(\\tau-\\tau_1).$$\n这里也可利用实过程的关系 $R_{NX}(u)=R_{XN}(-u)$。",
      "将四项分别代回自相关的展开式，得到\n$$\\begin{aligned}\nR_Y(\\tau)\n={}&a^2R_X(\\tau)+R_N(\\tau)\\\\\n&+aR_{XN}(\\tau+\\tau_1)+aR_{NX}(\\tau-\\tau_1).\n\\end{aligned}$$\n各项都只依赖时差 $\\tau$。结合均值为常数、二阶矩有限，说明 $Y$ 平稳。",
      "接着检查 $X$ 与 $Y$ 的互相关。将 $Y(t+\\tau)$ 代入定义，并把信号项与噪声项分开，得到\n$$\\begin{aligned}\nE[X(t)Y(t+\\tau)]\n={}&aE[X(t)X(t+\\tau-\\tau_1)]\\\\\n&+E[X(t)N(t+\\tau)].\n\\end{aligned}$$",
      "第一项中两个信号读数的时差为 $(t+\\tau-\\tau_1)-t=\\tau-\\tau_1$，第二项中信号与噪声的时差为 $\\tau$。因此\n$$R_{XY}(\\tau)=aR_X(\\tau-\\tau_1)+R_{XN}(\\tau).$$\n它与 $t$ 无关，且 $X,Y$ 各自平稳，故两者平稳相关。",
      "第（2）问。由于过程 $X$ 与 $N$ 独立，对任意 $t,\\tau$，随机变量 $X(t)$ 与 $N(t+\\tau)$ 都独立，乘积的期望可以拆成两个期望的乘积，即\n$$\\begin{aligned}\nR_{XN}(\\tau)\n&=E[X(t)N(t+\\tau)]\\\\\n&=E[X(t)]E[N(t+\\tau)]\\\\\n&=\\mu_X\\mu_N.\n\\end{aligned}$$",
      "再利用噪声均值 $\\mu_N=0$，有 $R_{XN}(\\tau)=\\mu_X\\cdot0=0$。代入第（1）问的互相关公式，得到\n$$R_{XY}(\\tau)=aR_X(\\tau-\\tau_1)+0=aR_X(\\tau-\\tau_1).$$",
      "取 $\\tau=\\tau_1$，此时 $Y(t+\\tau_1)=aX(t)+N(t+\\tau_1)$，信号部分恰与 $X(t)$ 对齐，故\n$$R_{XY}(\\tau_1)=aE[X^2(t)]=aR_X(0).$$\n这也说明自相关的零时差峰移到了 $\\tau_1$，核对了延迟项的符号。"
    ],
    "answer": "第一问中 $X,Y$ 平稳相关。第二问中 $R_{XY}(\\tau)=aR_X(\\tau-\\tau_1)$，自相关的零时差峰移到了 $\\tau_1$。",
    "check": "书后第 422 页第 1 问略，第 2 问一致。取 $\\tau=\\tau_1$ 可直接得到 $aE[X(t)^2]=aR_X(0)$，核对了时差的符号。"
  },
  {
    "n": 12,
    "title": "连续谱与两条离散谱线",
    "page": 356,
    "refs": [
      "14.4"
    ],
    "tags": [
      "均方值",
      "功率谱密度",
      "频移",
      "冲激函数"
    ],
    "question": "平稳过程的自相关函数为 $R_X(\\tau)=4e^{-|\\tau|}\\cos(\\pi\\tau)+\\cos(3\\pi\\tau)$。求该过程的均方值和功率谱密度。",
    "idea": "第一项是在指数衰减上叠加振荡，对应两个平滑的谱峰。第二项不衰减，对应两条冲激谱线。",
    "law": "本书取 $S_X(\\omega)=\\int_{\\mathbb R}R_X(\\tau)e^{-i\\omega\\tau}d\\tau$，逆变换带 $\\frac{1}{2\\pi}$。$E[X^2(t)]=R_X(0)$。时域乘 $\\cos(c\\tau)$，频谱变为 $\\frac12[S(\\omega-c)+S(\\omega+c)]$。",
    "steps": [
      "先求均方值。按自相关函数的定义，令 $\\tau=0$，两个因子就都是 $X(t)$，因此无须先求均值，直接计算\n$$\\begin{aligned}\nE[X^2(t)]&=R_X(0)\\\\\n&=4e^{-|0|}\\cos0+\\cos0\\\\\n&=4\\cdot1\\cdot1+1=5.\n\\end{aligned}$$",
      "再求功率谱密度。按本书的傅里叶变换约定，\n$$S_X(\\omega)=\\int_{-\\infty}^{\\infty}R_X(\\tau)e^{-i\\omega\\tau}\\,d\\tau.$$\n利用积分的线性性质，可以分别求 $4e^{-|\\tau|}\\cos(\\pi\\tau)$ 和 $\\cos(3\\pi\\tau)$ 的变换，再将结果相加。",
      "先把 $e^{-|\\tau|}$ 的傅里叶变换记为 $F(\\omega)$。将复指数展开为余弦项和正弦项，由于 $e^{-|\\tau|}$ 为偶函数，正弦项在对称区间上的积分为零，故\n$$\\begin{aligned}\nF(\\omega)\n&=\\int_{-\\infty}^{\\infty}e^{-|\\tau|}\\cos(\\omega\\tau)\\,d\\tau\\\\\n&=2\\int_0^\\infty e^{-u}\\cos(\\omega u)\\,du.\n\\end{aligned}$$",
      "计算右端积分时，利用复指数的实部等于余弦，先求指数函数的原函数。由于 $|e^{(-1+i\\omega)u}|=e^{-u}\\to0$，上限处的值为零，所以\n$$\\begin{aligned}\n\\int_0^\\infty e^{-u}\\cos(\\omega u)\\,du\n&=\\operatorname{Re}\\left[\\frac{e^{(-1+i\\omega)u}}{-1+i\\omega}\\right]_0^\\infty\\\\\n&=\\operatorname{Re}\\frac{1}{1-i\\omega}.\n\\end{aligned}$$",
      "为取出实部，将分子、分母同乘 $1+i\\omega$。利用 $i^2=-1$，得到\n$$\\frac{1}{1-i\\omega}\n=\\frac{1+i\\omega}{(1-i\\omega)(1+i\\omega)}\n=\\frac{1+i\\omega}{1+\\omega^2}.$$\n其实部为 $\\frac{1}{1+\\omega^2}$，故 $F(\\omega)=\\frac{2}{1+\\omega^2}$。",
      "把第一项中的余弦写成两个复指数的平均，得到\n$$4e^{-|\\tau|}\\cos(\\pi\\tau)\n=2e^{-|\\tau|}e^{i\\pi\\tau}+2e^{-|\\tau|}e^{-i\\pi\\tau}.$$\n与变换中的 $e^{-i\\omega\\tau}$ 相乘后，两个指数分别变为 $e^{-i(\\omega-\\pi)\\tau}$ 和 $e^{-i(\\omega+\\pi)\\tau}$。",
      "因此第一项的频谱由 $F(\\omega)$ 分别向 $\\pi$ 和 $-\\pi$ 平移得到，每份的系数都是 $\\frac{4}{2}=2$。代入 $F$ 的表达式，有\n$$\\begin{aligned}\nS_1(\\omega)\n&=2F(\\omega-\\pi)+2F(\\omega+\\pi)\\\\\n&=2\\cdot\\frac{2}{1+(\\omega-\\pi)^2}\n+2\\cdot\\frac{2}{1+(\\omega+\\pi)^2}\\\\\n&=\\frac{4}{1+(\\omega-\\pi)^2}\n+\\frac{4}{1+(\\omega+\\pi)^2}.\n\\end{aligned}$$",
      "第二项 $\\cos(3\\pi\\tau)$ 不随时差增大而衰减，要用冲激函数表示它的频谱。先写成\n$$\\cos(3\\pi\\tau)=\\frac{1}{2}e^{i3\\pi\\tau}+\\frac{1}{2}e^{-i3\\pi\\tau}.$$\n在本书的变换约定下，$e^{ic\\tau}$ 的傅里叶变换为 $2\\pi\\delta(\\omega-c)$。",
      "分别取 $c=3\\pi$ 和 $c=-3\\pi$，再乘上各自的系数 $\\frac{1}{2}$，第二项的频谱为\n$$\\begin{aligned}\nS_2(\\omega)\n&=\\frac{1}{2}\\cdot2\\pi\\delta(\\omega-3\\pi)\n+\\frac{1}{2}\\cdot2\\pi\\delta(\\omega+3\\pi)\\\\\n&=\\pi[\\delta(\\omega-3\\pi)+\\delta(\\omega+3\\pi)].\n\\end{aligned}$$",
      "将连续谱 $S_1(\\omega)$ 与冲激谱 $S_2(\\omega)$ 相加，得到所求功率谱密度\n$$\\begin{aligned}\nS_X(\\omega)={}&\\frac{4}{1+(\\omega-\\pi)^2}\n+\\frac{4}{1+(\\omega+\\pi)^2}\\\\\n&+\\pi[\\delta(\\omega-3\\pi)+\\delta(\\omega+3\\pi)].\n\\end{aligned}$$",
      "核对均方值。每个连续谱峰的面积都是 $4[\\arctan u]_{-\\infty}^{\\infty}=4\\pi$，两条冲激的权重各为 $\\pi$。按逆变换公式，\n$$R_X(0)=\\frac{4\\pi+4\\pi+\\pi+\\pi}{2\\pi}\n=\\frac{10\\pi}{2\\pi}=5,$$\n与直接代入零时差的结果一致。"
    ],
    "answer": "均方值为 5，功率谱密度为\n$$\\begin{aligned}\nS_X(\\omega)={}&\\frac4{1+(\\omega-\\pi)^2}+\\frac4{1+(\\omega+\\pi)^2}\\\\\n&+\\pi[\\delta(\\omega-3\\pi)+\\delta(\\omega+3\\pi)].\n\\end{aligned}$$",
    "check": "与书后第 422 页一致。两个连续谱峰的总面积为 $8\\pi$，两条冲激的总权重为 $2\\pi$，合计除以 $2\\pi$ 正好为 5。"
  },
  {
    "n": 13,
    "title": "从有理式功率谱读出均方值",
    "page": 356,
    "refs": [
      "14.4"
    ],
    "tags": [
      "功率谱积分",
      "部分分式",
      "均方值"
    ],
    "question": "已知平稳过程的功率谱密度 $S_X(\\omega)=\\frac{\\omega^2}{\\omega^4+3\\omega^2+2}$。求 $E[X^2(t)]$。",
    "idea": "均方值对应零时差。此时逆变换中的指数因子等于 1，只需积分整个功率谱。",
    "law": "$R_X(0)=\\frac1{2\\pi}\\int_{-\\infty}^{\\infty}S_X(\\omega)d\\omega$。对 $c>0$，$\\int_{\\mathbb R}(\\omega^2+c^2)^{-1}d\\omega=\\frac{\\pi}{c}$，可由反正切求得。",
    "steps": [
      "均方值等于自相关函数在零时差处的值。按功率谱密度的逆变换公式，\n$$R_X(\\tau)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}S_X(\\omega)e^{i\\omega\\tau}\\,d\\omega.$$\n令 $\\tau=0$，指数因子为 $1$，所以\n$$E[X^2(t)]=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\n\\frac{\\omega^2}{\\omega^4+3\\omega^2+2}\\,d\\omega.$$",
      "把分母看成关于 $\\omega^2$ 的二次多项式。由于 $1+2=3$，$1\\cdot2=2$，可以分解为\n$$\\omega^4+3\\omega^2+2=(\\omega^2+1)(\\omega^2+2).$$\n为便于分别积分，设\n$$\\frac{\\omega^2}{(\\omega^2+1)(\\omega^2+2)}\n=\\frac{A}{\\omega^2+1}+\\frac{B}{\\omega^2+2}.$$",
      "等式两边同乘 $(\\omega^2+1)(\\omega^2+2)$，再把右端按 $\\omega^2$ 的次数合并，得到\n$$\\begin{aligned}\n\\omega^2\n&=A(\\omega^2+2)+B(\\omega^2+1)\\\\\n&=(A+B)\\omega^2+(2A+B).\n\\end{aligned}$$\n比较 $\\omega^2$ 的系数和常数项，分别有 $A+B=1$，$2A+B=0$。",
      "用第二个方程减去第一个方程，得到 $A=0-1=-1$。再代回 $A+B=1$，有 $B=1-(-1)=2$。于是\n$$S_X(\\omega)=-\\frac{1}{\\omega^2+1}+\\frac{2}{\\omega^2+2}.$$",
      "对任意 $c>0$，令 $u=\\frac{\\omega}{c}$，则 $d\\omega=c\\,du$，且 $\\omega^2+c^2=c^2(1+u^2)$。积分上下限仍为负无穷和正无穷，因此\n$$\\begin{aligned}\n\\int_{-\\infty}^{\\infty}\\frac{1}{\\omega^2+c^2}\\,d\\omega\n&=\\frac{1}{c}\\int_{-\\infty}^{\\infty}\\frac{1}{1+u^2}\\,du\\\\\n&=\\frac{1}{c}[\\arctan u]_{-\\infty}^{\\infty}\\\\\n&=\\frac{1}{c}\\left(\\frac{\\pi}{2}+\\frac{\\pi}{2}\\right)\n=\\frac{\\pi}{c}.\n\\end{aligned}$$",
      "第一项分母中的 $1=1^2$，第二项分母中的 $2=(\\sqrt2)^2$，所以分别取 $c=1$ 和 $c=\\sqrt2$。保留两项原有的系数，得到\n$$\\begin{aligned}\n\\int_{-\\infty}^{\\infty}S_X(\\omega)\\,d\\omega\n&=-\\frac{\\pi}{1}+2\\cdot\\frac{\\pi}{\\sqrt2}\\\\\n&=-\\pi+\\frac{2\\pi}{\\sqrt2}\\\\\n&=-\\pi+\\sqrt2\\pi=\\pi(\\sqrt2-1).\n\\end{aligned}$$",
      "最后乘上逆变换中的系数 $\\frac{1}{2\\pi}$，将分子、分母中的 $\\pi$ 约去，得到均方值\n$$E[X^2(t)]=R_X(0)\n=\\frac{\\pi(\\sqrt2-1)}{2\\pi}\n=\\frac{\\sqrt2-1}{2}\\approx0.2071.$$"
    ],
    "answer": "均方值为 $\\displaystyle\\frac{\\sqrt2-1}{2}\\approx0.2071$。",
    "check": "与书后第 422 页一致。也可以分别逆变换为 $-\\frac12e^{-|\\tau|}+\\frac1{\\sqrt2}e^{-\\sqrt2|\\tau|}$，再代入 $\\tau=0$。"
  },
  {
    "n": 14,
    "title": "三角形自相关对应怎样的谱？",
    "page": 356,
    "refs": [
      "14.4"
    ],
    "tags": [
      "维纳－辛钦公式",
      "三角函数",
      "零频极限"
    ],
    "question": "平稳过程的自相关在 $|\\tau|\\le T$ 时为 $1-\\frac{|\\tau|}{T}$，在 $|\\tau|>T$ 时为零，其中 $T>0$。求 $S_X(\\omega)$。",
    "idea": "从图形看，自相关是以零点为中心、高 1、底宽 $2T$ 的三角形。利用偶性，把双边傅里叶积分变成单边余弦积分。",
    "law": "若自相关实偶且绝对可积，$S_X(\\omega)=2\\int_0^\\infty R_X(u)\\cos(\\omega u)\\,du$。在 $\\omega=0$ 处，直接积分自相关即可。",
    "steps": [
      "由题设，$R_X(\\tau)$ 在区间 $[-T,T]$ 外为零，因此傅里叶积分只需在该区间内计算，即\n$$S_X(\\omega)=\\int_{-T}^{T}\n\\left(1-\\frac{|\\tau|}{T}\\right)e^{-i\\omega\\tau}\\,d\\tau.$$",
      "将复指数写成 $\\cos(\\omega\\tau)-i\\sin(\\omega\\tau)$。由于 $R_X(\\tau)$ 是偶函数，它与正弦相乘为奇函数，在 $[-T,T]$ 上积分为零；与余弦相乘为偶函数，故\n$$S_X(\\omega)=2\\int_0^T\\left(1-\\frac{u}{T}\\right)\\cos(\\omega u)\\,du.$$",
      "先考虑 $\\omega\\ne0$。对上式作分部积分，取\n$$f(u)=1-\\frac{u}{T},\\qquad g'(u)=\\cos(\\omega u).$$\n线性因子的导数为 $f'(u)=-\\frac{1}{T}$，余弦的一个原函数为 $g(u)=\\frac{\\sin(\\omega u)}{\\omega}$。",
      "代入分部积分公式 $\\int f g'=fg-\\int f'g$。由于 $f'(u)$ 带负号，剩余积分前的符号变为正号，得到\n$$\\begin{aligned}\nS_X(\\omega)\n={}&2\\left[\\left(1-\\frac{u}{T}\\right)\n\\frac{\\sin(\\omega u)}{\\omega}\\right]_0^T\\\\\n&+\\frac{2}{T\\omega}\\int_0^T\\sin(\\omega u)\\,du.\n\\end{aligned}$$",
      "在上限 $u=T$ 处，线性因子 $1-\\frac{T}{T}=0$；在下限 $u=0$ 处，$\\sin0=0$。因此边界项两端都为零，只剩下\n$$S_X(\\omega)=\\frac{2}{T\\omega}\\int_0^T\\sin(\\omega u)\\,du.$$",
      "正弦函数的一个原函数为 $-\\frac{\\cos(\\omega u)}{\\omega}$。依次代入上限 $T$ 和下限 $0$，得到\n$$\\begin{aligned}\nS_X(\\omega)\n&=\\frac{2}{T\\omega}\\left[-\\frac{\\cos(\\omega u)}{\\omega}\\right]_0^T\\\\\n&=\\frac{2}{T\\omega}\\left(-\\frac{\\cos(\\omega T)}{\\omega}\n+\\frac{\\cos0}{\\omega}\\right)\\\\\n&=\\frac{2(1-\\cos(\\omega T))}{T\\omega^2}.\n\\end{aligned}$$",
      "利用半角公式 $1-\\cos v=2\\sin^2\\left(\\frac{v}{2}\\right)$，取 $v=\\omega T$，将分子中的余弦改写为正弦平方，便有\n$$S_X(\\omega)=\\frac{2\\cdot2\\sin^2\\left(\\frac{\\omega T}{2}\\right)}{T\\omega^2}\n=\\frac{4}{T\\omega^2}\\sin^2\\left(\\frac{\\omega T}{2}\\right),\n\\qquad\\omega\\ne0.$$",
      "当 $\\omega=0$ 时，前面的分部积分含有零分母，需回到原积分。此时 $\\cos(0u)=1$，所以\n$$\\begin{aligned}\nS_X(0)\n&=2\\int_0^T\\left(1-\\frac{u}{T}\\right)\\,du\\\\\n&=2\\left[u-\\frac{u^2}{2T}\\right]_0^T\\\\\n&=2\\left(T-\\frac{T^2}{2T}\\right)\n=2\\left(T-\\frac{T}{2}\\right)=T.\n\\end{aligned}$$\n这也等于底宽为 $2T$、高为 $1$ 的三角形面积。",
      "合并零频率与非零频率两种情形，得到\n$$S_X(\\omega)=\n\\begin{cases}\n\\frac{4}{T\\omega^2}\\sin^2\\left(\\frac{\\omega T}{2}\\right),&\\omega\\ne0,\\\\\nT,&\\omega=0.\n\\end{cases}$$\n非零频率的表达式也可写成 $T\\left(\\frac{\\sin(\\frac{\\omega T}{2})}{\\frac{\\omega T}{2}}\\right)^2$，由 $\\frac{\\sin u}{u}\\to1$ 可检验其零频极限为 $T$。"
    ],
    "answer": "$$S_X(\\omega)=\\begin{cases}\\dfrac4{T\\omega^2}\\sin^2(\\frac{\\omega T}{2}),&\\omega\\ne0,\\\\T,&\\omega=0.\\end{cases}$$",
    "check": "与书后第 422 页的非零频率公式一致，并补出零频值。由 $\\frac{\\sin u}{u}\\to1$ 也可得 $S_X(0)=T$。"
  },
  {
    "n": 15,
    "title": "含零频冲激的三角形谱",
    "page": 356,
    "refs": [
      "14.4"
    ],
    "tags": [
      "逆傅里叶变换",
      "冲激函数",
      "零时差"
    ],
    "question": "某平稳过程的谱由两部分组成。一部分为 $8\\delta(\\omega)$，另一部分在 $|\\omega|<10$ 时为 $20(1-\\frac{|\\omega|}{10})$，在其余处为零。求自相关函数 $R_X(\\tau)$。",
    "idea": "把零频尖峰单独处理。它在时间域贡献常数，剩下的三角形谱可直接用上题的积分结果。",
    "law": "$R_X(\\tau)=\\frac1{2\\pi}\\int_{\\mathbb R}S_X(\\omega)e^{i\\omega\\tau}d\\omega$。冲激函数采样性质给 $\\int_{\\mathbb R}\\delta(\\omega)e^{i\\omega\\tau}d\\omega=1$。",
    "steps": [
      "按功率谱密度的逆变换公式，\n$$R_X(\\tau)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\nS_X(\\omega)e^{i\\omega\\tau}\\,d\\omega.$$\n把零频冲激和三角形谱分别对应的自相关记为 $R_1(\\tau)$ 和 $R_2(\\tau)$，则 $R_X(\\tau)=R_1(\\tau)+R_2(\\tau)$。",
      "先计算零频冲激的贡献。根据冲激函数的采样性质，积分中的指数因子只需取 $\\omega=0$ 时的值，因此\n$$\\begin{aligned}\nR_1(\\tau)\n&=\\frac{8}{2\\pi}\\int_{-\\infty}^{\\infty}\n\\delta(\\omega)e^{i\\omega\\tau}\\,d\\omega\\\\\n&=\\frac{8}{2\\pi}e^{i0\\tau}\n=\\frac{8}{2\\pi}=\\frac{4}{\\pi}.\n\\end{aligned}$$\n这部分对所有时差都相同。",
      "三角形谱只在 $-10<\\omega<10$ 内非零，因此第二部分的积分为\n$$R_2(\\tau)=\\frac{20}{2\\pi}\\int_{-10}^{10}\n\\left(1-\\frac{|\\omega|}{10}\\right)e^{i\\omega\\tau}\\,d\\omega.$$\n两个端点处谱值为零，积分区间取为 $[-10,10]$ 不影响结果。",
      "三角形谱是偶函数，与 $\\sin(\\omega\\tau)$ 相乘后的积分为零，与 $\\cos(\\omega\\tau)$ 相乘后的积分等于正半轴积分的两倍。于是\n$$\\begin{aligned}\nR_2(\\tau)\n&=\\frac{20\\cdot2}{2\\pi}\\int_0^{10}\n\\left(1-\\frac{\\omega}{10}\\right)\\cos(\\omega\\tau)\\,d\\omega\\\\\n&=\\frac{20}{\\pi}\\int_0^{10}\n\\left(1-\\frac{\\omega}{10}\\right)\\cos(\\omega\\tau)\\,d\\omega.\n\\end{aligned}$$",
      "先考虑 $\\tau\\ne0$。对线性因子求导得到 $-\\frac{1}{10}$，对余弦因子关于 $\\omega$ 积分得到 $\\frac{\\sin(\\omega\\tau)}{\\tau}$。利用分部积分公式，\n$$\\begin{aligned}\nR_2(\\tau)=\\frac{20}{\\pi}\\Bigg\\{\n&\\left[\\left(1-\\frac{\\omega}{10}\\right)\n\\frac{\\sin(\\omega\\tau)}{\\tau}\\right]_0^{10}\\\\\n&+\\frac{1}{10\\tau}\\int_0^{10}\\sin(\\omega\\tau)\\,d\\omega\n\\Bigg\\}.\n\\end{aligned}$$",
      "在上限 $\\omega=10$ 处，$1-\\frac{10}{10}=0$；在下限 $\\omega=0$ 处，$\\sin0=0$。边界项为零，剩余积分前的系数为 $\\frac{20}{\\pi}\\cdot\\frac{1}{10\\tau}=\\frac{2}{\\pi\\tau}$，故\n$$R_2(\\tau)=\\frac{2}{\\pi\\tau}\\int_0^{10}\\sin(\\omega\\tau)\\,d\\omega.$$",
      "对正弦函数积分，再将上下限代入原函数，得到\n$$\\begin{aligned}\nR_2(\\tau)\n&=\\frac{2}{\\pi\\tau}\\left[-\\frac{\\cos(\\omega\\tau)}{\\tau}\\right]_0^{10}\\\\\n&=\\frac{2}{\\pi\\tau}\\left(-\\frac{\\cos(10\\tau)}{\\tau}\n+\\frac{\\cos0}{\\tau}\\right)\\\\\n&=\\frac{2(1-\\cos(10\\tau))}{\\pi\\tau^2}.\n\\end{aligned}$$",
      "利用半角公式 $1-\\cos(10\\tau)=2\\sin^2(5\\tau)$，有 $R_2(\\tau)=\\frac{4\\sin^2(5\\tau)}{\\pi\\tau^2}$。再加上零频冲激的贡献，得到\n$$\\begin{aligned}\nR_X(\\tau)\n&=\\frac{4}{\\pi}+\\frac{4\\sin^2(5\\tau)}{\\pi\\tau^2}\\\\\n&=\\frac{4}{\\pi}\\left(1+\\frac{\\sin^2(5\\tau)}{\\tau^2}\\right),\n\\qquad\\tau\\ne0.\n\\end{aligned}$$",
      "当 $\\tau=0$ 时，逆变换中的指数因子为 $1$。三角形谱的底宽为 $10-(-10)=20$，高为 $20$，面积为 $\\frac{1}{2}\\cdot20\\cdot20=200$。再加上冲激权重 $8$，得到\n$$R_X(0)=\\frac{200+8}{2\\pi}=\\frac{208}{2\\pi}=\\frac{104}{\\pi}.$$",
      "也可以用极限核对零时差处的取值。由于\n$$\\lim_{\\tau\\to0}\\frac{\\sin(5\\tau)}{\\tau}\n=5\\lim_{\\tau\\to0}\\frac{\\sin(5\\tau)}{5\\tau}=5,$$\n所以 $\\lim_{\\tau\\to0}R_X(\\tau)=\\frac{4}{\\pi}(1+5^2)=\\frac{104}{\\pi}$，与直接积分的结果一致。"
    ],
    "answer": "$\\displaystyle R_X(\\tau)=\\frac4\\pi\\left(1+\\frac{\\sin^2(5\\tau)}{\\tau^2}\\right)$（$\\tau\\ne0$），$R_X(0)=\\frac{104}{\\pi}$。",
    "check": "与书后第 422 页一致，并补上 $\\tau=0$ 处的连续延拓。三角形谱面积为 200，加上冲激权重 8 后除以 $2\\pi$，同样得到 $\\frac{104}{\\pi}$。"
  },
  {
    "n": 16,
    "title": "随机相位调制让功率谱分成两份",
    "page": 356,
    "refs": [
      "14.1",
      "14.4"
    ],
    "tags": [
      "随机相位",
      "调制",
      "频谱平移"
    ],
    "question": "平稳过程 $X(t)$ 的自相关和功率谱分别是 $R_X,S_X$。令 $Y(t)=X(t)\\cos(\\omega_0t+\\Theta)$，其中 $\\omega_0$ 为常数，$\\Theta$ 在 $(0,2\\pi)$ 上均匀分布并独立于整个 $X$。证明\n1. $Y$ 平稳且 $R_Y(\\tau)=\\tfrac12R_X(\\tau)\\cos(\\omega_0\\tau)$。\n2. $S_Y(\\omega)=\\tfrac14[S_X(\\omega-\\omega_0)+S_X(\\omega+\\omega_0)]$。",
    "idea": "第一个 $\\frac{1}{2}$ 来自两个余弦相乘，第二个 $\\frac{1}{2}$ 来自把余弦写成一对复指数。",
    "law": "相位均匀时 $E[\\cos(c+\\Theta)]=E[\\cos(c+2\\Theta)]=0$。若 $R_X$ 的傅里叶变换为 $S_X$，则 $R_X(\\tau)e^{ic\\tau}$ 的变换为 $S_X(\\omega-c)$。",
    "steps": [
      "第（1）问。先求随机相位对应的余弦均值。由于 $\\Theta$ 在 $(0,2\\pi)$ 上均匀分布，其概率密度为 $\\frac{1}{2\\pi}$。对任意常数 $c$，有\n$$\\begin{aligned}\nE[\\cos(c+\\Theta)]\n&=\\frac{1}{2\\pi}\\int_0^{2\\pi}\\cos(c+\\theta)\\,d\\theta\\\\\n&=\\frac{1}{2\\pi}[\\sin(c+\\theta)]_0^{2\\pi}\\\\\n&=\\frac{\\sin(c+2\\pi)-\\sin c}{2\\pi}=0.\n\\end{aligned}$$",
      "由于 $\\Theta$ 独立于整个过程 $X$，对固定的 $t$，$X(t)$ 与 $\\cos(\\omega_0t+\\Theta)$ 独立。取上一步中的 $c=\\omega_0t$，得到\n$$\\begin{aligned}\nE[Y(t)]\n&=E[X(t)]E[\\cos(\\omega_0t+\\Theta)]\\\\\n&=\\mu_X\\cdot0=0.\n\\end{aligned}$$\n因此 $Y$ 的均值与时间无关。",
      "检查二阶矩。因为对任意实数 $v$ 都有 $0\\le\\cos^2v\\le1$，所以\n$$\\begin{aligned}\nE[Y^2(t)]\n&=E[X^2(t)\\cos^2(\\omega_0t+\\Theta)]\\\\\n&\\le E[X^2(t)]=R_X(0)<\\infty.\n\\end{aligned}$$\n最后的不等式利用了 $X$ 是平稳过程这一条件。",
      "为计算两个时刻的乘积，令 $u=\\omega_0t+\\Theta$，则第二个时刻的相位为 $\\omega_0(t+\\tau)+\\Theta=u+\\omega_0\\tau$。因此\n$$Y(t)Y(t+\\tau)\n=X(t)X(t+\\tau)\\cos u\\cos(u+\\omega_0\\tau).$$",
      "由于 $\\Theta$ 与整个 $X$ 独立，它也与随机向量 $(X(t),X(t+\\tau))$ 独立。因此信号乘积与余弦乘积的期望可以分开计算，即\n$$\\begin{aligned}\nE[Y(t)Y(t+\\tau)]\n&=E[X(t)X(t+\\tau)]E[\\cos u\\cos(u+\\omega_0\\tau)]\\\\\n&=R_X(\\tau)E[\\cos u\\cos(u+\\omega_0\\tau)].\n\\end{aligned}$$",
      "利用积化和差公式 $\\cos A\\cos B=\\frac{1}{2}[\\cos(A-B)+\\cos(A+B)]$，取 $A=u$，$B=u+\\omega_0\\tau$。再利用余弦的偶性，得到\n$$\\begin{aligned}\n\\cos u\\cos(u+\\omega_0\\tau)\n&=\\frac{1}{2}[\\cos(-\\omega_0\\tau)+\\cos(2u+\\omega_0\\tau)]\\\\\n&=\\frac{1}{2}[\\cos(\\omega_0\\tau)+\\cos(2u+\\omega_0\\tau)].\n\\end{aligned}$$",
      "第一项不含随机相位。第二项中 $2u+\\omega_0\\tau=2\\omega_0t+\\omega_0\\tau+2\\Theta$，记 $c=2\\omega_0t+\\omega_0\\tau$。对均匀相位取期望，有\n$$\\begin{aligned}\nE[\\cos(c+2\\Theta)]\n&=\\frac{1}{2\\pi}\\int_0^{2\\pi}\\cos(c+2\\theta)\\,d\\theta\\\\\n&=\\frac{1}{2\\pi}\\left[\\frac{\\sin(c+2\\theta)}{2}\\right]_0^{2\\pi}\\\\\n&=\\frac{\\sin(c+4\\pi)-\\sin c}{4\\pi}=0.\n\\end{aligned}$$",
      "将相位平均的结果代回积化和差公式，得到\n$$E[\\cos u\\cos(u+\\omega_0\\tau)]\n=\\frac{1}{2}[\\cos(\\omega_0\\tau)+0]\n=\\frac{1}{2}\\cos(\\omega_0\\tau).$$\n再乘上信号部分的自相关 $R_X(\\tau)$，便有\n$$R_Y(\\tau)=\\frac{1}{2}R_X(\\tau)\\cos(\\omega_0\\tau).$$",
      "上式只含时差 $\\tau$，与起始时刻 $t$ 无关。结合已经证明的均值恒为零、二阶矩有限，按平稳过程的定义，$Y$ 是零均值平稳过程。",
      "第（2）问。为求 $R_Y(\\tau)$ 的傅里叶变换，先用欧拉公式将余弦写成两个复指数的平均。注意第（1）问已有一个系数 $\\frac{1}{2}$，因此\n$$\\begin{aligned}\nR_Y(\\tau)\n&=\\frac{1}{2}R_X(\\tau)\n\\frac{e^{i\\omega_0\\tau}+e^{-i\\omega_0\\tau}}{2}\\\\\n&=\\frac{1}{4}R_X(\\tau)e^{i\\omega_0\\tau}\n+\\frac{1}{4}R_X(\\tau)e^{-i\\omega_0\\tau}.\n\\end{aligned}$$",
      "先计算含正指数的第一项。将 $e^{i\\omega_0\\tau}$ 与傅里叶变换中的 $e^{-i\\omega\\tau}$ 相乘，指数相加后为 $-i(\\omega-\\omega_0)\\tau$，所以\n$$\\begin{aligned}\n\\int_{-\\infty}^{\\infty}R_X(\\tau)e^{i\\omega_0\\tau}e^{-i\\omega\\tau}\\,d\\tau\n&=\\int_{-\\infty}^{\\infty}R_X(\\tau)e^{-i(\\omega-\\omega_0)\\tau}\\,d\\tau\\\\\n&=S_X(\\omega-\\omega_0).\n\\end{aligned}$$",
      "再计算含负指数的第二项。此时两个指数相加后为 $-i(\\omega+\\omega_0)\\tau$，所以\n$$\\begin{aligned}\n\\int_{-\\infty}^{\\infty}R_X(\\tau)e^{-i\\omega_0\\tau}e^{-i\\omega\\tau}\\,d\\tau\n&=\\int_{-\\infty}^{\\infty}R_X(\\tau)e^{-i(\\omega+\\omega_0)\\tau}\\,d\\tau\\\\\n&=S_X(\\omega+\\omega_0).\n\\end{aligned}$$",
      "利用傅里叶变换的线性性质，将两项分别乘以原来的系数 $\\frac{1}{4}$ 后相加，得到\n$$\\begin{aligned}\nS_Y(\\omega)\n&=\\frac{1}{4}S_X(\\omega-\\omega_0)+\\frac{1}{4}S_X(\\omega+\\omega_0)\\\\\n&=\\frac{1}{4}[S_X(\\omega-\\omega_0)+S_X(\\omega+\\omega_0)].\n\\end{aligned}$$",
      "最后核对总功率。频谱平移不改变积分面积，两份平移后的谱各保留原谱面积的 $\\frac{1}{4}$，合计为原来的 $\\frac{1}{2}$。第（1）问中令 $\\tau=0$，也有\n$$R_Y(0)=\\frac{1}{2}R_X(0)\\cos0=\\frac{1}{2}R_X(0),$$\n两种计算结果相符。"
    ],
    "answer": "$Y$ 是零均值平稳过程，$R_Y(\\tau)=\\tfrac12R_X(\\tau)\\cos(\\omega_0\\tau)$，$S_Y(\\omega)=\\tfrac14[S_X(\\omega-\\omega_0)+S_X(\\omega+\\omega_0)]$。",
    "check": "书后第 422 页略。两份谱各保留原谱四分之一的面积，总面积减半，恰与 $R_Y(0)=\\frac{R_X(0)}{2}$ 相符。"
  },
  {
    "n": 17,
    "title": "信号与延迟副本相加的频谱",
    "page": 356,
    "refs": [
      "14.3",
      "14.4"
    ],
    "tags": [
      "时间平移",
      "功率谱密度",
      "线性叠加"
    ],
    "question": "平稳过程 $X(t)$ 具有功率谱密度 $S_X(\\omega)$。对固定延迟 $T$，令 $Y(t)=X(t)+X(t-T)$。证明 $S_Y(\\omega)=2(1+\\cos(\\omega T))S_X(\\omega)$。",
    "idea": "两路信号来自同一过程。展开自相关时不能丢掉交叉项，正是它们产生了频率相关的增益。",
    "law": "本章用 $R_X(\\tau)=E[X(t)X(t+\\tau)]$。若 $\\mathcal F[R_X]=S_X$，则 $\\mathcal F[R_X(\\tau-T)]=e^{-i\\omega T}S_X(\\omega)$，反向平移时指数符号相反。",
    "steps": [
      "设平稳过程 $X(t)$ 的均值为 $\\mu_X$。由于均值与时刻无关，$E[X(t-T)]=\\mu_X$，所以\n$$E[Y(t)]=E[X(t)]+E[X(t-T)]=2\\mu_X,$$\n也是与时刻无关的常数。",
      "计算 $Y(t)$ 的自相关函数。将定义中的 $t$ 换成 $t+\\tau$，有 $Y(t+\\tau)=X(t+\\tau)+X(t+\\tau-T)$，因此\n$$R_Y(\\tau)=E[(X(t)+X(t-T))(X(t+\\tau)+X(t+\\tau-T))].$$",
      "将括号相乘，再利用期望的线性性质拆成四项。两路信号来自同一过程，不能假定它们相互独立，也不能直接舍去交叉项。\n$$\\begin{aligned}\nR_Y(\\tau)={}&E[X(t)X(t+\\tau)]\\\\\n&+E[X(t)X(t+\\tau-T)]\\\\\n&+E[X(t-T)X(t+\\tau)]\\\\\n&+E[X(t-T)X(t+\\tau-T)].\n\\end{aligned}$$",
      "由 $X(t)$ 的平稳性，每一项只需计算后一个时刻减去前一个时刻的差。第一项的时差为 $\\tau$，第四项的时差为\n$$(t+\\tau-T)-(t-T)=\\tau,$$\n所以这两个同路项都等于 $R_X(\\tau)$。",
      "再计算两个交叉项。第二项的时差为 $(t+\\tau-T)-t=\\tau-T$，第三项的时差为 $(t+\\tau)-(t-T)=\\tau+T$，所以它们分别等于 $R_X(\\tau-T)$ 和 $R_X(\\tau+T)$。",
      "将四项相加，合并两个相同的同路项，得到\n$$R_Y(\\tau)=2R_X(\\tau)+R_X(\\tau-T)+R_X(\\tau+T).$$\n自相关函数仅依赖时差 $\\tau$，又已知均值为常数，因此 $Y(t)$ 是平稳过程。",
      "对自相关函数作傅里叶变换。已知 $\\mathcal F[R_X(\\tau)]=S_X(\\omega)$，利用时移性质，分别取平移量为 $T$ 和 $-T$，有\n$$\\begin{aligned}\n\\mathcal F[R_X(\\tau-T)]&=e^{-i\\omega T}S_X(\\omega),\\\\\n\\mathcal F[R_X(\\tau+T)]&=e^{-i\\omega(-T)}S_X(\\omega)\\\\\n&=e^{i\\omega T}S_X(\\omega).\n\\end{aligned}$$",
      "利用傅里叶变换的线性性质，将三项的变换相加，再提出公因子 $S_X(\\omega)$，得到\n$$\\begin{aligned}\nS_Y(\\omega)\n&=2S_X(\\omega)+e^{-i\\omega T}S_X(\\omega)+e^{i\\omega T}S_X(\\omega)\\\\\n&=[2+e^{-i\\omega T}+e^{i\\omega T}]S_X(\\omega).\n\\end{aligned}$$",
      "利用欧拉公式 $e^{iz}+e^{-iz}=2\\cos z$，取 $z=\\omega T$，将两个复指数合并，再提出公因子 $2$，得到\n$$\\begin{aligned}\nS_Y(\\omega)\n&=[2+2\\cos(\\omega T)]S_X(\\omega)\\\\\n&=2[1+\\cos(\\omega T)]S_X(\\omega).\n\\end{aligned}$$\n这就证明了题中的等式。",
      "利用半角公式 $1+\\cos z=2\\cos^2(\\frac{z}{2})$，还可将功率谱密度写成\n$$S_Y(\\omega)=4\\cos^2\\left(\\frac{\\omega T}{2}\\right)S_X(\\omega).$$\n当 $T=0$ 时，谱为原来的 $4$ 倍，与 $Y=2X$ 一致。当 $\\omega T$ 为 $\\pi$ 的奇数倍时，余弦平方为零，两路信号在该频率恰好抵消。"
    ],
    "answer": "$S_Y(\\omega)=2[1+\\cos(\\omega T)]S_X(\\omega)=4\\cos^2(\\frac{\\omega T}{2})S_X(\\omega)$。",
    "check": "书后第 422 页略。$T=0$ 时 $Y=2X$，谱为原来的 4 倍。若 $\\omega T$ 为 $\\pi$ 的奇数倍，则这一频率的两路信号恰好抵消。"
  }
];
