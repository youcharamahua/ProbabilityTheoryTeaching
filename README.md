<p align="center">
  <a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/"><img src="assets/mark.svg" width="64" alt="概率手记"></a>
</p>

<h1 align="center">概率手记</h1>

<p align="center">配合浙江大学盛骤、谢式千、潘承毅编《概率论与数理统计》第五版使用的交互式中文教程</p>

<p align="center">
  <strong><a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/">在线学习 ↗</a></strong>　·　
  <a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/#start">零基础入门</a>　·　
  <a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/#labs">互动实验</a>　·　
  <a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work">课后题库</a>　·　
  <a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/#formula">公式速查</a>　·　
  <a href="https://github.com/youcharamahua/ProbabilityTheoryTeaching/archive/refs/heads/main.zip">离线下载</a>
</p>

[![打开概率手记，进入章节导览](docs/home.png)](https://youcharamahua.github.io/ProbabilityTheoryTeaching/)

<p align="center"><strong>15 章讲义　 ·　 73 个互动实验　 ·　 375 道分步题解　 ·　 689 条术语释义　 ·　 66 张公式卡</strong></p>

## 第一次接触概率？

先打开[两次抛硬币的小实验](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#start)。从四张卡里挑出恰好一次正面，再加上「至少一次正面」的条件，看看为什么计算概率的分母会变。做完三题，可以按五段学习路线继续。求和、阶乘、导数与积分的读法在路线下方。

73 个学习单元都配了一个符号读法和小例子。点击「看例子」可跳转到对应的基础知识，遇到习题也能在题干下先看例子。随堂自测对 146 个错误选项分别给出提示，完整思路按需展开。随机练习默认从最近阅读的章节抽题，第一次使用从第一章开始。也可只练已学小节或错题。

![抛硬币入门课，点选满足条件的记录](docs/start.png)

## 今天想学什么？

| 学习目标 | 从这里开始 | 试着回答 |
| :--- | :--- | :--- |
| 建立直觉 | [生日相遇实验](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#lab/1.4) | 班里有多少人时，两人生日相同的概率会超过一半？ |
| 理解公式 | [条件概率讲义](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/1.5) | 已知拿到了次品，怎样反推它来自哪家工厂？ |
| 练习解题 | [桥式电路分步题解](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#task/16-8) | 已知电路导通，中间开关闭合的概率是多少？ |
| 考前复习 | [术语记忆卡](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#terms) · [选做习题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/16) | 遮住定义后，还记得每个公式的适用条件吗？ |

> **快速找题**　进入网站后按 **Ctrl + K** 或 **⌘ + K**，输入 `3-18` 直达第三章第 18 题。输入 `16-8` 则打开书末选做第 8 题。

[按章节查题](#章节与题量)　·　[离线使用](#离线使用)　·　[教材核对记录](docs/verification.md)　·　[反馈问题](https://github.com/youcharamahua/ProbabilityTheoryTeaching/issues)

## 十分钟看懂贝叶斯公式

假如两家工厂供货，乙厂次品率更高。随机拿到一个次品，它更可能来自乙厂吗？

1. **先猜。** 打开第 1 章第 5 节「条件概率」，想想供货量会不会影响判断。
2. **再试。** 在「拿到次品，倒推供货厂」实验里改变两家的供货份额，观察每千件中的次品从哪来。试着让次品率较低的工厂贡献更多次品。
3. **写出分母。** 设两厂为 $A,B$，次品事件为 $D$。分母要把所有可能的次品来源加起来。当 $P(D)>0$ 时，有

$$
P(B\mid D)=\frac{P(B)P(D\mid B)}{P(A)P(D\mid A)+P(B)P(D\mid B)}.
$$

4. **换一个情境。** 搜索 `16-8`，试着把桥式电路按开关状态拆开。先只看「从哪里入手」，自己做完再展开答案。

[![贝叶斯实验，拖动供货份额和次品率，观察后验概率](docs/lab.png)](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#lab/1.5)

图中甲厂供货 800 件，次品率只有 2%，却贡献了 16 件次品。乙厂供货 200 件，次品率为 5%，只贡献了 10 件。所以在这 26 件次品中，来自乙厂的占 **38.46%**。[拖动滑块，试着让乙厂的占比超过一半 →](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#lab/1.5)

## 怎样使用题库

- 在顶部「组合数」处选择 $\binom{n}{k}$ 或 $C_n^k$。两者都表示从 $n$ 个对象中选出 $k$ 个，切换后讲义、习题和公式卡会同步更新，浏览器会保留选择。
- 在「课后习题」选章节，再选未掌握、已掌握或稍后再练。点「抽一题」会从当前筛选结果里随机选择。想从基础题开始，可选「精选 63 题」。
- 375 道题共拆成 **4,100 步推导**。从题目给出的条件出发，解释为什么选这个公式、怎么代入、怎样化简，最后核对结果。题目保留教材页码和题意重述。点击知识标签能找相似题，文末的小节链接可以回到讲义。
- 「给我提示」先展示思路与公式，再按步展开推导。进度条只统计推导步骤。用「上一步」可以暂时遮住刚看到的结果，自己重算一次，再展开对照。「查看完整解答」会一次展示余下步骤。
- 收藏容易混淆的题，或用 Markdown 写下自己的解法。笔记支持 `$P(A\mid B)$` 等行内公式和 `$$...$$` 独立公式，编辑时可即时预览。

| [挑选练习](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work) | [打开第一步提示](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#task/16-8) |
| :---: | :---: |
| [![按章节和掌握状态筛题](docs/work.png)](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work) | [![重绘电路和解题提示](docs/exercise.png)](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#task/16-8) |

## 章节与题量

每个大题按书中的编号计一次，各小问在同一题内讲解。原先的 63 道精选题已包含在下表中。页码使用教材正文印刷页码。

| 章节 | 点击主题读讲义 | 习题页 | 点击题数练习 |
| --- | --- | ---: | ---: |
| 1 | [概率论的基本概念](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/1.1) | 25–29 | [40 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/1) |
| 2 | [随机变量及其分布](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/2.1) | 55–60 | [39 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/2) |
| 3 | [多维随机变量及其分布](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/3.1) | 86–90 | [36 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/3) |
| 4 | [随机变量的数字特征](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/4.1) | 115–120 | [38 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/4) |
| 5 | [大数定律及中心极限定理](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/5.1) | 128–130 | [14 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/5) |
| 6 | [样本及抽样分布](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/6.1) | 149–150 | [11 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/6) |
| 7 | [参数估计](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/7.1) | 176–180 | [27 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/7) |
| 8 | [假设检验](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/8.1) | 215–220 | [29 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/8) |
| 9 | [方差分析及回归分析](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/9.1) | 261–266 | [16 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/9) |
| 10 | [bootstrap 方法（自助法）](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/10.1) | 280–282 | [8 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/10) |
| 11 | [在数理统计中应用 R 软件](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/11.1) | 307 | [3 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/11) |
| 12 | [随机过程](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/12.1) | 321–322 | [11 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/12) |
| 13 | [马尔可夫链](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/13.1) | 335–336 | [11 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/13) |
| 14 | [平稳随机过程](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/14.1) | 354–356 | [17 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/14) |
| 15 | [时间序列分析](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/15.1) | 374 | [7 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/15) |
| 选做 | [全书综合练习](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#learn/16.1) | 375–386 | [68 题](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#work/16) |
| **合计** | **章末 307 题，选做 68 题** | | **375** |

讲义含 65 个正文小节、3 个章内附录和 5 个补充单元。补充单元提供选做题导读、随机数生成、蒙特卡罗方法、常用分布和查表指南。学习进度按正文小节与章内附录共 68 节计算，习题单独记录。

## 实验与复习

移动标准差滑块时，先别动分界点，看看阴影面积怎么变。再把标准差和分界点同时扩大一倍，观察标准化之后的概率。类似的实验还包括生日相遇、二项投篮、重抽样、马尔可夫链和时间序列。

[![深色模式下调整正态分布的标准差与分界点](docs/distribution.png)](https://youcharamahua.github.io/ProbabilityTheoryTeaching/#lab/2.4)

「公式与术语」可按章节检索。切换至记忆卡片，先复述定义再翻面。手机上遇到长公式，可以横向滚动或点开放大。

<details>
<summary>查看手机上的分步解答与分布函数图</summary>

<p align="center"><img src="docs/mobile.png" width="300" alt="手机深色模式下的混合分布题解、分布函数图和结果核对"></p>

</details>

## 离线使用

1. [下载 ZIP](https://github.com/youcharamahua/ProbabilityTheoryTeaching/archive/refs/heads/main.zip) 并解压，保留目录结构。
2. 用现代浏览器打开根目录的 `index.html`，建议使用 Chrome 或 Edge。
3. 打开后点击「开始学习」，后续学习可以从上次阅读的小节继续。

网页使用原生 HTML、CSS 和 JavaScript。Markdown、KaTeX、图标、字体都随项目提供，断网也能学习。无需注册、安装依赖或启动后端。

如果已安装 Git，可以直接克隆。

```sh
git clone https://github.com/youcharamahua/ProbabilityTheoryTeaching.git
cd ProbabilityTheoryTeaching
```

如需通过本机 HTTP 预览，且已有 Python 3，可在项目根目录运行下面的命令，再打开 [本机预览](http://127.0.0.1:8000/)。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

## 教材对照与使用边界

[查看重点核对记录](docs/verification.md) · 包含条件假设、题号歧义、近似误差和软件复算范围。

- 本项目是独立编写的配套学习资料。题意采用重述，部分数据以频数、配对差值等便于计算的等价形式呈现。完整措辞、原图及印刷页码请以第五版教材为准。仓库不包含教材 PDF、扫描页或书后答案图片。
- 点击「教材对照」可选择自己的本地 PDF。将「正文第 1 页在 PDF 中的序号」设为对应文件的实际序号，默认 16。浏览器若未响应页码链接，可按提示手动翻页。文件只在本机打开，刷新后需要重新选择。
- 收藏、进度和笔记写入浏览器本地存储，不做云同步。更换浏览器、移动文件、从本地文件改用 HTTP 或清理缓存可能导致原记录不可见。重要笔记请另存。
- 数值解尽量保留计算精度，查表、连续性校正和模拟随机性会造成差异。例如选做第 44 题的精确二项尾概率约为 0.12467，书后按正态近似得到 0.1469。题解中列出两种算法。
- R 示例供读者在本地 R 环境复现，网页不会执行 R 代码。制作环境未安装 R，相关示例未在 R 中逐行运行。模拟输出会随随机种子和软件版本变化。
- 第十五章第 6 题另外提供 [Python 模拟脚本](tests/eacf_demo.py)，用 NumPy 独立演示 500 次模型识别。该结果不等同于运行 R 的 TSA 包。第 7 题缺少教材配套的 `shuju.csv`，给出书中结论和复算代码，未独立验证两种模型的拟合数值。
- 校验覆盖编号连续性、题目结构、知识链接、公式语法、实验参数和页面交互。自动检查无法证明所有推导都正确，欢迎带着复算过程反馈。

## 项目结构与二次开发

| 路径 | 内容 |
| --- | --- |
| `index.html` | 离线入口与脚本加载顺序 |
| `assets/app.js`、`assets/style.css` | 页面路由、搜索、笔记、题解和样式 |
| `assets/figures.js`、`assets/formulas.js` | 章节图形与公式卡 |
| `assets/solutions/` | 题解配图，部分图形直接嵌入题目数据 |
| `data/ch*.js` | 讲义、术语、例题和自测 |
| `data/hw*.js` | 题目与解析，`hw16.js` 对应书末选做 |
| `data/lab*.js` | 互动控件、绘图与即时计算 |
| `vendor/` | 离线依赖及各自许可 |
| `tests/` | 题量基准、内容检查和浏览器回归测试 |

站内使用哈希路由。例如在 `index.html` 后加 `#learn/1.5` 打开讲义，`#lab/1.5` 打开实验，`#work/16` 进入选做题库，`#task/16-8` 打开单题。路由中的 16 是补充内容的内部编号。

修改题目时，保留原有章节和题号，避免已有收藏失效。用 `refs` 关联讲义编号，`steps` 每个元素对应一步，`check` 写明核算方法、前提或与参考值的差异。提交前可在项目根目录运行以下检查。

```sh
node tests/verify.cjs
python tests/check_ui.py
python tests/first_steps.py
```

第一项需要 Node.js，使用仓库内置 KaTeX。后两项需要已有的 Python、Playwright 和 Chrome，分别检查全站布局及交互、入门课和错题重练。普通学习无需这些开发工具。

## 反馈与许可

发现问题时，请在 [Issues](https://github.com/youcharamahua/ProbabilityTheoryTeaching/issues) 写明章号、题号或页面路径、出现问题的步骤和复算依据。界面问题请附浏览器版本及屏幕宽度。请勿上传整本教材或含个人信息的截图。

项目原创程序代码采用 [MIT 许可](LICENSE)。教材及相关第三方资料的权利归原权利人所有。离线组件分别遵循 [KaTeX](vendor/LICENSE-katex.txt)、[markdown-it](vendor/LICENSE-markdown-it.txt) 和 [Lucide](vendor/LICENSE-icons.txt) 的许可。项目与教材编者及出版社无隶属关系。

---

<p align="center"><a href="https://youcharamahua.github.io/ProbabilityTheoryTeaching/"><strong>打开概率手记，开始学习 ↗</strong></a></p>
