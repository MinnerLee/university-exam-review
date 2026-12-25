# 工科数学分析第三章习题精讲

按《第三章习题(2).pdf》84 页整理习题 3.1、3.2、3.3，共 **71 个作答项**。前 77 页沿用上一版的 66 项，新增习题 3.3（B）5 题。末节为《304.pdf》的 **13 道定积分应用例题**，按课件出现顺序编号，页码单独计算。各不定积分在被积函数有定义的连续区间内求解。$[a,b]$ 作为普通积分区间时，默认 $a<b$。

| 看到的题面线索 | 第一笔写什么 |
| --- | --- |
| 圆根式、绝对值 | 先识别图形，或在变号点处分段 |
| 可积性、判断命题 | 先看有界性、单调性，再决定用判定定理还是举反例 |
| 两个定积分比大小 | 比被积函数。要证严格不等，再找一段严格为正的区间 |
| 积分平方、积分乘积 | 想到平方非负与积分柯西不等式 |
| 变上限、变下限、括号里还有 $x$ | 写清是对哪个变量求导。上限加、下限减、积分内部含 $x$ 的一项也保留 |
| 求某个点使导数或两项之差为零 | 凑出同值端点，用罗尔定理 |
| 三角幂、嵌套根式 | 先留出一个微分，再把其余各项改写成同一个变量 |
| 截面、变力、水压 | 画出一片，写清厚度、面积和随位置变化的量 |

## 习题 3.1（A）｜定积分的概念、存在条件与性质

### 4（3） 圆的四分之一（第 1 页）

<!-- topic: textbook-riemann -->

**题目**　用几何意义求 $\int_0^a\sqrt{a^2-x^2}\,\mathrm dx$，其中 $a>0$。

**答案**　$\pi a^2/4$。

**解析**　令 $y=\sqrt{a^2-x^2}$。根号给出 $y\ge 0$，平方得到 $x^2+y^2=a^2$，所以这段曲线是半径为 $a$ 的圆在第一象限的圆弧。横坐标从 $0$ 走到 $a$，曲线和坐标轴围出四分之一圆。圆面积是 $\pi a^2$，取四分之一即可。讲义在解答文字里把右端点写成了 $1$，题设的右端点为 $a$。

### 8（3） 区间内部有极点（第 2 页）

<!-- topic: darboux-integrability -->

**题目**　判断 $1/(x^2-1)$ 在 $[-2,2]$ 上是否可积。教材第 179 页的分母是 $x^2-2$。

**答案**　两版都不黎曼可积。讲义的极点是 $\pm1$，教材的极点是 $\pm\sqrt2$。

**解析**　设分母为 $x^2-c$，其中 $c=1$ 或 $2$。当 $x$ 从右侧趋近 $\sqrt c$ 时，$(x-\sqrt c)(x+\sqrt c)$ 的第一项趋于 $0^+$，第二项趋于 $2\sqrt c>0$。因此分式趋于 $+\infty$。闭区间上黎曼可积的函数必须有界，即使给极点补一个函数值，其附近依旧无界。

### 8（6） 无限阶梯也可以可积（第 2 页）

<!-- topic: darboux-integrability -->

**题目**　设 $f(0)=0$，在 $\bigl(1/(n+1),1/n\bigr]$ 上令 $f(x)=1/n$，其中 $n=1,2,\ldots$。判断它在 $[0,1]$ 上的可积性。

**答案**　可积。

**解析**　讲义把阶梯区间两端写反，以上按教材第 179 页。$x$ 从 $0$ 向右移动时，所在阶梯的编号 $n$ 逐渐变小，阶梯高度 $1/n$ 逐渐变大。例如 $\bigl(1/3,1/2\bigr]$ 上的高度是 $1/2$，接下来 $\bigl(1/2,1\bigr]$ 上的高度是 $1$。所以 $f$ 在整个 $[0,1]$ 上单调不减。有限闭区间上的单调函数黎曼可积。

### 9（2） 可积就只有有限个间断点吗（第 3 页）

<!-- topic: darboux-integrability -->

**题目**　判断并说明理由。若 $f$ 在 $[a,b]$ 上黎曼可积，它是否至多只有有限个间断点？

**答案**　命题错误。

**解析**　用 8（6）的阶梯函数。在 $[0,1]$ 上令 $f(0)=0$，在 $(1/(n+1),1/n]$ 上取 $f(x)=1/n$。它单调不减，因而可积。对每个 $n\ge 2$，在 $x=1/n$ 处从左边靠近得到左极限 $1/n$，从右边靠近得到右极限 $1/(n-1)$。两侧不等，所以每个 $1/n$ 都是跳跃间断点。这样的点无限多，而上题已证明该函数可积。

### 9（3） 绝对值可积就能推出函数本身可积吗（第 3 页）

<!-- topic: darboux-integrability -->

**题目**　判断并说明理由。若 $|f|$ 在 $[a,b]$ 上黎曼可积，能否推出 $f$ 也黎曼可积？

**答案**　命题错误。

**解析**　在 $[0,1]$ 上，令 $f(x)$ 在有理数点等于 $1$，在无理数点等于 $-1$。于是 $|f(x)|\equiv 1$，当然可积。但任一正长度的小区间都同时含有两类点，上确界为 $1$，下确界为 $-1$。无论怎样分割，达布上和总是 $1$，下和总是 $-1$，两者的差一直等于 $2$。因此 $f$ 不可积。讲义最后一行应写 $f\notin\mathcal R[0,1]$。

### 10（1） 连续非负且有一点为正（第 4 页）

<!-- topic: integral-properties -->

**题目**　设 $f\in C[a,b]$，$f(x)\ge 0$ 且 $f\not\equiv 0$，证明 $\int_a^b f(x)\,\mathrm dx>0$。

**答案**　积分严格为正。

**解析**　先取一点 $x_0$ 使 $f(x_0)>0$，再设 $m=f(x_0)/2>0$。连续性保证在 $x_0$ 附近、仍属于 $[a,b]$ 的一段正长度区间 $[c,d]$ 上有 $f(x)\ge m$。若 $x_0$ 是端点，从区间内部一侧取这一段即可。于是

$$
\int_a^b f(x)\,\mathrm dx\ge\int_c^d f(x)\,\mathrm dx\ge m(d-c)>0.
$$

连续性让一个正值扩展成一整段有正面积的区域，这一步给出了严格大于号。

### 10（2） 连续非负且积分为零（第 5 页）

<!-- topic: integral-properties -->

**题目**　设 $f\in C[a,b]$，$f(x)\ge0$ 且 $\int_a^b f(x)\,\mathrm dx=0$，证明 $f\equiv0$。

**答案**　$[a,b]$ 上每一点的函数值都为 $0$。

**解析**　假设有一点 $f(x_0)\ne0$。由非负性，它就是一个正值。用第 10（1）题的连续性论证，附近一小段产生严格的正积分，其他区间又都不能贡献负值，所以全段积分大于零。这与题设矛盾。

### 11（3） 比较对数和反正切的积分（第 6 页）

<!-- topic: integral-properties -->

**题目**　比较 $\int_0^1\ln(1+x)\,dx$ 和 $\int_0^1\frac{\arctan x}{1+x}\,dx$ 的大小。

**答案**　$\int_0^1\ln(1+x)\,\mathrm dx>\int_0^1\frac{\arctan x}{1+x}\,\mathrm dx$。

**解析**　两边被积函数相减，乘正数 $1+x$ 可消去分母。因此构造 $H(x)=(1+x)\ln(1+x)-\arctan x$。有 $H(0)=0$，且

$$
H'(x)=\ln(1+x)+1-\frac1{1+x^2}
=\ln(1+x)+\frac{x^2}{1+x^2}>0\qquad(0<x\le1).
$$

于是 $H(x)>0$，除回 $1+x$ 得原来的被积函数差在 $(0,1]$ 上为正。它连续，所以积分差严格为正。

### 12（2） 用常数上下夹住积分（第 7 页）

<!-- topic: integral-properties -->

**题目**　证明 $84<\int_{-6}^{8}\sqrt{100-x^2}\,dx<140$。

**答案**　$84<\int_{-6}^{8}\sqrt{100-x^2}\,\mathrm dx<140$。

**解析**　对 $x\in[-6,8]$，有 $|x|\le8$，所以 $36\le100-x^2\le100$，开平方得到 $6\le\sqrt{100-x^2}\le10$。积分区间长度为 $8-(-6)=14$，常数上下界积分分别是 $84$ 和 $140$。要证严格大于下界与严格小于上界，可看 $x\in[1,2]$，这一整段上 $6<\sqrt{100-x^2}<10$。分别对两个非负差用 10（1），得到两个严格不等式。

### 14 单调性给下界，弦线给上界（第 8–9 页）

<!-- topic: integral-properties -->

**题目**　设 $f$ 二阶可导且 $f'>0$、$f''>0$，证明 $(b-a)f(a)<\int_a^b f(x)\,dx<\frac{b-a}{2}[f(a)+f(b)]$。

**答案**

$$
(b-a)f(a)<\int_a^b f(x)\,\mathrm dx
<\frac{b-a}{2}[f(a)+f(b)].
$$

**解析**　由 $f'>0$，对 $a<x<b$ 有 $f(x)>f(a)$。积分得到左侧。求上界时记连接曲线两端点的直线为

$$
L(x)=f(a)+\frac{f(b)-f(a)}{b-a}(x-a).
$$

由 $f''>0$，$f$ 严格凸，图像在两端点连线下方，因此 $f(x)<L(x)$ 对 $a<x<b$ 成立。最后

$$
\int_a^b L(x)\,\mathrm dx
=(b-a)f(a)+\frac{f(b)-f(a)}{b-a}\cdot\frac{(b-a)^2}{2}
=\frac{b-a}{2}[f(a)+f(b)].
$$

两侧差在区间内部严格为正，即使在端点取等号，积分仍为严格不等式。

| 三角幂、嵌套根式 | 先留出一个微分，再把其余各项改写成同一个变量 |
| 截面、变力、水压 | 画出一片，写清厚度、面积和随位置变化的量 |

## 习题 3.1（B）｜积分中值与积分不等式

### 3 先找到两个同高点（第 10 页）

<!-- topic: integral-properties -->

**题目**　设 $a>0$，$f$ 在 $[0,a]$ 连续、在 $(0,a)$ 可导，且 $3\int_{2a/3}^a f(x)\,\mathrm dx=af(0)$。证明某个 $\xi\in(0,a)$ 满足 $f'(\xi)=0$。

**答案**　结论成立。

**解析**　区间 $[2a/3,a]$ 的长度是 $a/3$。用积分中值定理，存在 $c\in[2a/3,a]$，使 $3\int_{2a/3}^a f(x)\,\mathrm dx=3(a/3)f(c)=af(c)$。与题设比较并除以 $a$，得到 $f(c)=f(0)$。因为 $c\ge2a/3>0$，所以在非退化区间 $[0,c]$ 上用罗尔定理，得到所求的 $\xi\in(0,c)\subset(0,a)$。

### 4 积分柯西不等式（第 11–13 页）

<!-- topic: integral-properties -->

**题目**　设 $f,g$ 在 $[a,b]$ 连续，证明 $(\int_a^b fg)^2\le(\int_a^b f^2)(\int_a^b g^2)$。

**答案**　不等式成立。若 $f$ 不恒为零，等号当且仅当 $g$ 是 $f$ 的常数倍。若 $f$ 恒为零，自动取等号。

**解析**　记 $A=\int_a^b f^2(x)\,\mathrm dx$、$B=\int_a^b f(x)g(x)\,\mathrm dx$、$C=\int_a^b g^2(x)\,\mathrm dx$。若 $A=0$，由 10（2）知 $f^2\equiv0$，所以 $B=0$。若 $A>0$，对任意实数 $\lambda$ 都有

$$
0\le\int_a^b[\lambda f(x)+g(x)]^2\,\mathrm dx=A\lambda^2+2B\lambda+C.
$$

取 $\lambda=-B/A$，得到 $0\le C-B^2/A$。乘上 $A$ 得 $B^2\le AC$。等号时平方的积分为零，连续性保证平方处处为零，故 $g=(B/A)f$。教材将结论写成 $\int_a^b fg\le\sqrt{AC}$，用 $\sqrt{B^2}=|B|$ 就能从讲义的平方形式得到它。

### 5 积分平方根的三角不等式（第 14–15 页）

<!-- topic: integral-properties -->

**题目**　对在 $[a,b]$ 上连续的 $f,g$ 证明 $\bigl(\int_a^b(f+g)^2\bigr)^{1/2}\le\bigl(\int_a^b f^2\bigr)^{1/2}+\bigl(\int_a^b g^2\bigr)^{1/2}$。

**答案**　不等式成立。

**解析**　沿用前题的 $A,B,C$。先展开左边根号内的平方，得到 $A+2B+C$。柯西不等式给出 $B\le\sqrt{AC}$，因此

$$
\int_a^b[f(x)+g(x)]^2\,\mathrm dx
\le A+2\sqrt{AC}+C=(\sqrt A+\sqrt C)^2.
$$

两边非负，开平方便得到结论。交叉项用的是 $B\le\sqrt{AC}$，即使 $B<0$，这个上界仍成立。

### 6 指数互为倒数（第 16 页）

<!-- topic: integral-properties -->

**题目**　$f$ 在 $[a,b]$ 连续，证明 $\left(\int_a^b e^{f(x)}\,\mathrm dx\right)\left(\int_a^b e^{-f(x)}\,\mathrm dx\right)\ge(b-a)^2$。

**答案**　不等式成立，等号当且仅当 $f$ 是常函数。

**解析**　把两个指数当作平方，取 $u=e^{f/2}$、$v=e^{-f/2}$。柯西不等式给出 $\int_a^b u^2\int_a^b v^2\ge(\int_a^b uv)^2$。因 $uv=1$，右边就是 $(b-a)^2$。若取等号，$u,v$ 成比例，故 $u/v=e^f$ 是常数，推出 $f$ 是常函数。把常函数代回也确实得到等号。

## 习题 3.2（A）｜计算、求导与单调性

### 3（4） 在绝对值的变号点处分段（第 17 页）

<!-- topic: piecewise-integrals -->

**题目**　求 $\int_{-1}^{1}|x|\,\mathrm dx$。

**答案**　$1$。

**解析**　$x<0$ 时 $|x|=-x$，$x\ge0$ 时 $|x|=x$。所以

$$
\int_{-1}^{1}|x|\,\mathrm dx
=\int_{-1}^0(-x)\,\mathrm dx+\int_0^1 x\,\mathrm dx
=\left[-\frac{x^2}{2}\right]_{-1}^{0}
+\left[\frac{x^2}{2}\right]_{0}^{1}
=\frac12+\frac12=1.
$$

左右两块都在横轴上方。也可用偶函数性质，直接把右半区间的积分乘 $2$。

### 3（8） 正切平方先拆出正割平方（第 18 页）

<!-- topic: fundamental-integral-theorem -->

**题目**　求 $\int_0^{\pi/4}\tan^2x\,\mathrm dx$。

**答案**　$1-\pi/4$。

**解析**　由 $1+\tan^2x=\sec^2x$，有 $\tan^2x=\sec^2x-1$。因为 $(\tan x)'=\sec^2x$，原函数为 $\tan x-x$，故

$$
\int_0^{\pi/4}\tan^2x\,\mathrm dx
=[\tan x-x]_0^{\pi/4}=(1-\pi/4)-(0-0)=1-\pi/4.
$$

### 4（6） 上下限都含有外部变量（第 19 页）

<!-- topic: variable-integral-derivative -->

**题目**　求 $y=\int_{\sin x}^{\cos x}\cos(\pi t^2)\,\mathrm dt$ 的导数。

**答案**　$y'=-\sin x\,\cos(\pi\cos^2x)-\cos x\,\cos(\pi\sin^2x)$。

**解析**　令 $G(s)=\int_0^s\cos(\pi t^2)\,\mathrm dt$，则 $G'(s)=\cos(\pi s^2)$。按积分区间的可加性，$y=G(\cos x)-G(\sin x)$。对第一项求导要乘 $(\cos x)'=-\sin x$，对第二项求导要乘 $(\sin x)'=\cos x$，同时保留两项之间的减号，得到答案。当 $\sin x>\cos x$ 时，带方向的积分仍满足这个等式。

### 4（7） 上下限和被积表达式都含变量（第 20 页）

<!-- topic: variable-integral-derivative -->

**题目**　$\varphi$ 连续，求 $y=\int_{x^2}^{x^3}(x+t)\varphi(t)\,\mathrm dt$ 的导数。

**答案**

$$
y'=\int_{x^2}^{x^3}\varphi(t)\,\mathrm dt
+3x^2(x+x^3)\varphi(x^3)-2x(x+x^2)\varphi(x^2).
$$

**解析**　积分变量是 $t$。积分时，外面的 $x$ 可以提出，所以令

$$
A(x)=\int_{x^2}^{x^3}\varphi(t)\,\mathrm dt,\qquad
B(x)=\int_{x^2}^{x^3}t\varphi(t)\,\mathrm dt,
\qquad y=xA(x)+B(x).
$$

由乘积法则 $y'=A+xA'+B'$。变限求导分别给出 $A'=3x^2\varphi(x^3)-2x\varphi(x^2)$ 和 $B'=3x^2x^3\varphi(x^3)-2xx^2\varphi(x^2)$。代入并收集上限项、下限项就得到答案。保留下来的积分 $A$ 正是对前面的乘子 $x$ 求导产生的。

### 7 变上限积分确定的隐函数（第 21 页）

<!-- topic: variable-integral-applications -->

**题目**　由 $\int_0^{y}e^{t^2}\,\mathrm dt+\int_0^{x^2}te^t\,\mathrm dt=0$ 确定 $y=f(x)$，求 $y'$。

**答案**　$y'=-2x^3e^{x^2-y^2}$。

**解析**　等式两边都对 $x$ 求导。第一个上限 $y=y(x)$，贡献 $e^{y^2}y'$。第二个上限 $x^2$，先把 $t=x^2$ 代进 $te^t$，再乘 $(x^2)'=2x$，得到 $2x^3e^{x^2}$。于是 $e^{y^2}y'+2x^3e^{x^2}=0$。因为 $e^{y^2}>0$，移项并除以它即可。

### 9（2） 先判断型别，再用洛必达（第 22 页）

<!-- topic: variable-integral-applications -->

**题目**　求 $\lim_{x\to+\infty}\frac{\int_0^x(\arctan t)^2\,\mathrm dt}{\sqrt{x^2+1}}$。

**答案**　$\pi^2/4$。

**解析**　当 $t\ge1$，$\arctan t\ge\pi/4$，所以分子至少是 $(x-1)(\pi/4)^2$（$x\ge1$），随 $x$ 趋于无穷。分母也趋于无穷，且对 $x>0$ 的导数为 $x/\sqrt{x^2+1}\ne0$。由洛必达法则，原极限等于

$$
\lim_{x\to+\infty}\frac{(\arctan x)^2}{x/\sqrt{x^2+1}}
=\frac{(\pi/2)^2}{1}=\frac{\pi^2}{4}.
$$

### 13（6） 用二倍角拆开不定积分（第 23–24 页）

<!-- topic: antiderivative-calculations -->

**题目**　求 $\int\frac{\cos 2t}{\cos^2t\sin^2t}\,\mathrm dt$。

**答案**　$-\cot t-\tan t+C$，在每个不含 $k\pi/2$ 的连通区间上使用。

**解析**　旧版讲义误带了前一页关于洛必达的说明，新版已更正。先写 $\cos 2t=\cos^2t-\sin^2t$，拆分后分别约去一个平方因子

$$
\frac{\cos^2t-\sin^2t}{\cos^2t\sin^2t}
=\frac1{\sin^2t}-\frac1{\cos^2t}
=\csc^2t-\sec^2t.
$$

因为 $(\cot t)'=-\csc^2t$、$(\tan t)'=\sec^2t$，积分后两项前面都带负号。

**第二种解法**　令 $u=\tan t$，$dt=du/(1+u^2)$，$\sin^2t=u^2/(1+u^2)$，$\cos^2t=1/(1+u^2)$。代入后得到 $\int(1/u^2-1)\,du=-1/u-u+C$，代回即得相同结果。

### 14 区间越往右延长，平均值越低（第 25–26 页）

<!-- topic: variable-integral-applications -->

**题目**　设 $f$ 在 $[a,b]$ 连续、在 $(a,b)$ 可导且 $f'\le0$。证明 $F(x)=\frac1{x-a}\int_a^x f(t)\,\mathrm dt$ 在 $(a,b)$ 上单调递减。

**答案**　$F$ 单调不增。题设允许 $f$ 为常函数，因而允许 $F$ 恒定。

**解析**　由 $f'\le0$，$f$ 单调不增。当 $a\le t\le x$，右端点高度 $f(x)$ 不超过 $f(t)$，积分得 $(x-a)f(x)\le\int_a^x f(t)\,\mathrm dt$。用商法则

$$
F'(x)=\frac{(x-a)f(x)-\int_a^x f(t)\,\mathrm dt}{(x-a)^2}\le0.
$$

分子正是「右端点高度乘区间长度」减去「这段的累计值」，因此非正。

## 习题 3.2（B）｜变限积分与存在性证明

### 1 只假设可积，怎样证明变限积分连续（第 27 页）

<!-- topic: fundamental-integral-theorem -->

**题目**　设 $f$ 在 $[a,b]$ 上黎曼可积，证明 $F(x)=\int_a^x f(t)\,\mathrm dt$ 在 $[a,b]$ 上连续。

**答案**　$F$ 连续，而且满足 $|F(x)-F(x_0)|\le M|x-x_0|$，其中 $M$ 是 $|f|$ 的上界。

**解析**　从 $a$ 积到 $x$ 与从 $a$ 积到 $x_0$ 的公共部分相消，只剩 $F(x)-F(x_0)=\int_{x_0}^{x}f(t)\,\mathrm dt$。黎曼可积保证 $f$ 有界，因此

$$
\left|\int_{x_0}^{x}f(t)\,\mathrm dt\right|
\le \int_{\min(x_0,x)}^{\max(x_0,x)}|f(t)|\,\mathrm dt
\le M|x-x_0|.
$$

中间一项把积分端点按从小到大排列，因此 $x<x_0$ 时也成立。区间长度趋于零，右端就趋于零。

### 2 先配同阶，再配首项系数（第 28–29 页）

<!-- topic: variable-integral-applications -->

**题目**　确定实数 $a,b$，使 $\lim_{x\to0}\frac{\int_0^x t^2/\sqrt{a+t}\,\mathrm dt}{bx-\sin x}=1$。

**答案**　$a=4,\ b=1$。

**解析**　第一步检查实数范围内的双侧极限。$a>0$ 才能让任意充分小的正、负 $x$ 对应的积分区间内都有 $a+t>0$。此时原式为 $0/0$ 型，求分子分母的导数得到

$$
\frac{x^2/\sqrt{a+x}}{b-\cos x}.
$$

若 $b\ne1$，分母趋于非零的 $b-1$，导数比趋于 $0$，原极限也为 $0$。所以必须 $b=1$。此时 $1-\cos x\sim x^2/2$，且分母导数 $1-\cos x$ 在充分小的去心邻域内为正，故由洛必达法则，原极限等于 $2/\sqrt a$。令它等于 $1$，得 $a=4$。代回后上述条件都成立。

### 3 一层一层求导，别漏乘积项（第 30 页）

<!-- topic: variable-integral-applications -->

**题目**　设 $f$ 在 $1$ 的邻域内可导，$f(1)=0$、$\lim_{x\to1}f'(x)=1$，求

$$
\lim_{x\to1}\frac{\displaystyle\int_1^x t\left(\int_t^1 f(u)\,\mathrm du\right)\mathrm dt}{(1-x)^3}.
$$

**答案**　$1/6$。

**解析**　导数条件按教材第 189 页的 $f'(x)$。记 $I(x)=\int_x^1 f(u)\,\mathrm du$。因为 $x$ 是下限，所以 $I'(x)=-f(x)$。外层积分先用基本定理求导，取到 $xI(x)$。再用乘积法则，$(xI(x))'=I(x)-xf(x)$。第三次求导得到 $I'(x)-f(x)-xf'(x)=-2f(x)-xf'(x)$。分母连续三次求导依次为 $-3(1-x)^2$、$6(1-x)$、$-6$。

原分子与前两次求导后的分子都趋于零，因为 $I(x)\to0$ 且 $f(x)\to f(1)=0$。前两次求导后的分母在 $x\ne1$ 时非零。因此分三次使用洛必达法则，最终为

$$
\lim_{x\to1}\frac{-2f(x)-xf'(x)}{-6}
=\frac{0-1}{-6}=\frac16.
$$

### 4 积分中值点为什么能取在内部（第 31 页）

<!-- topic: integral-properties -->

**题目**　设 $f\in C[a,b]$，证明存在 $\xi\in(a,b)$ 使 $\int_a^b f(x)\,\mathrm dx=f(\xi)(b-a)$。

**答案**　这样的 $\xi$ 一定存在于开区间内。

**解析**　设 $F(x)=\int_a^x f(t)\,\mathrm dt$。它在 $[a,b]$ 连续，在 $(a,b)$ 可导且 $F'(x)=f(x)$。对 $F$ 应用拉格朗日中值定理，中值点天然落在开区间 $(a,b)$，并满足

$$
\frac{F(b)-F(a)}{b-a}=F'(\xi)=f(\xi).
$$

把 $F(b)-F(a)$ 还原为题设的积分，再乘 $b-a$，即得结论。

### 6 把两个变限积分相乘（第 32 页）

<!-- topic: variable-integral-applications -->

**题目**　设 $f,g\in C[a,b]$。按教材第 190 页，证明存在 $\xi\in(a,b)$ 使

$$
f(\xi)\int_{\xi}^{b}g(x)\,\mathrm dx
=g(\xi)\int_a^{\xi}f(x)\,\mathrm dx.
$$

**答案**　教材版本成立。讲义把左侧积分的上限印成 $a$。若照这个版本取 $f=g=1$，会要求 $a-\xi=\xi-a$，只能得到端点 $\xi=a$，因此其原式不成立。

**解析**　观察目标是两项相减后为零，每项恰好是一个函数值乘上另一个积分。于是构造

$$
H(t)=\left(\int_a^t f(x)\,\mathrm dx\right)
\left(\int_t^b g(x)\,\mathrm dx\right).
$$

$t=a$ 时第一因子为零，$t=b$ 时第二因子为零，所以 $H(a)=H(b)=0$。两因子连续且在内部可导，罗尔定理给出 $\xi\in(a,b)$ 使 $H'(\xi)=0$。用乘积法则和变限求导，得到

$$
H'(t)=f(t)\int_t^b g(x)\,\mathrm dx
-g(t)\int_a^t f(x)\,\mathrm dx.
$$

减号来自第二个积分的可变下限。令 $t=\xi$ 并移项，得到教材结论。

<a id="textbook-integral-methods"></a>

## 习题 3.3（A）｜换元、分部与有理积分

### 1（6） 根号套根号（第 33 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{\sqrt{1+\sqrt x}}{\sqrt x}\,dx$。

**答案**　$\frac43(1+\sqrt x)^{3/2}+C$。

**解析**　根号最里面是 $\sqrt x$，其导数为 $1/(2\sqrt x)$。令 $u=1+\sqrt x$，于是 $dx/\sqrt x=2\,du$。原式为 $2\int u^{1/2}\,du=2u^{3/2}/(3/2)+C$，代回即可。系数 2 来自微分。

### 1（9） 余弦奇次幂留一项（第 34 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{\cos^3 x}{\sin^2 x}\,dx$。

**答案**　$-\frac1{\sin x}-\sin x+C$。

**解析**　分子写成 $(1-\sin^2 x)\cos x$，留下的 $\cos x\,dx$ 正好是 $d(\sin x)$。令 $u=\sin x$，得到 $\int(u^{-2}-1)\,du=-u^{-1}-u+C$。原分母要求 $\sin x\ne0$。

### 1（12） 从正割四次幂中留出微分（第 35 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\sec^4 x\,dx$。

**答案**　$\tan x+\frac13\tan^3 x+C$。

**解析**　因为 $(\tan x)'=\sec^2 x$，将两个 $\sec^2 x$ 中的一个留给微分，另一个换成 $1+\tan^2 x$。取 $u=\tan x$ 得 $\int(1+u^2)\,du=u+u^3/3+C$。

### 1（14） 指数分母缺少导数（第 36 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{e^x+1}$。

**答案**　$-\ln(1+e^{-x})+C$。

**解析**　直接对 $\ln(e^x+1)$ 求导会多出分子 $e^x$。分子分母同乘 $e^{-x}$，再令 $u=1+e^{-x}$，则 $du=-e^{-x}dx$，得到 $-\int du/u$。因 $u>0$ 可去掉绝对值。

### 1（18） 识别反余弦的对数导数（第 37 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{\sqrt{4-x^2}\,\arccos(x/2)}$。

**答案**　$-\ln|\arccos(x/2)|+C$。

**解析**　令 $u=\arccos(x/2)$。链式法则给出 $u'=-(1/2)/\sqrt{1-x^2/4}=-1/\sqrt{4-x^2}$。所以原式等于 $-\int du/u$。根号化简抵消了 $1/2$，负号仍要保留。

### 1（20） 配方得到反正切（第 38 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{x^2-2x+3}$。

**答案**　$\frac1{\sqrt2}\arctan\frac{x-1}{\sqrt2}+C$。

**解析**　分母配成 $(x-1)^2+2$。令 $u=(x-1)/\sqrt2$，分母变为 $2(1+u^2)$，而 $dx=\sqrt2\,du$。故前面的倍数为 $\sqrt2/2$，剩下 $\int du/(1+u^2)=\arctan u+C$。

### 1（21） 配方得到反正弦（第 39 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{\sqrt{1+x-x^2}}$。

**答案**　$\arcsin\frac{2x-1}{\sqrt5}+C$。

**解析**　根号内为 $5/4-(x-1/2)^2$。取 $u=(2x-1)/\sqrt5$，分母为 $(\sqrt5/2)\sqrt{1-u^2}$，分子为 $(\sqrt5/2)\,du$。约去系数，得到 $\int du/\sqrt{1-u^2}$。

### 1（24） 用半指数统一两种幂（第 40 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{e^x+e^{x/2}}$。

**答案**　$2\ln(1+e^{-x/2})-2e^{-x/2}+C$。

**解析**　令 $u=e^{-x/2}>0$，则 $e^x=u^{-2}$，$dx=-2\,du/u$。通分后原式为 $-2\int u/(1+u)\,du$。把 $u$ 写成 $(1+u)-1$，积分得 $-2u+2\ln(1+u)+C$。

### 2（1） 正弦函数的正交性（第 41 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $m,n$ 为正整数，分两种情况求 $\int_{-\pi}^{\pi}\sin(mx)\sin(nx)\,dx$。

**答案**　$m\ne n$ 时为 $0$，$m=n$ 时为 $\pi$。

**解析**　积化和差得 $\frac12[\cos((m-n)x)-\cos((m+n)x)]$。非零整数 $k$ 对应的余弦积分为 $[\sin(kx)/k]_{-\pi}^{\pi}=0$。当 $m=n$，第一项变成常数 $1$，积分乘 $1/2$ 得 $\pi$。此时不能除以 $m-n$。

### 3（1） 三角换元后怎样还原角（第 42 页）

<!-- topic: textbook-substitution -->

**题目**　设 $a>0$，求 $\int\frac{x^2}{\sqrt{a^2-x^2}}\,dx$。

**答案**　$\frac{a^2}2\arcsin\frac{x}{a}-\frac{x}2\sqrt{a^2-x^2}+C$。

**解析**　取 $x=a\sin t$，$-\pi/2<t<\pi/2$，于是 $\cos t>0$，根号等于 $a\cos t$，与 $dx$ 中的因子抵消。积分化为 $a^2\int(1-\cos 2t)\,dt/2=a^2(t-\sin t\cos t)/2+C$。代入 $\sin t=x/a$、$\cos t=\sqrt{a^2-x^2}/a$。讲义末行的反正弦自变量应为 $x/a$。

### 3（8） 把整个二次根式当新变量（第 43–44 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{(x+1)\sqrt{x^2+2x+3}}$。

**答案**　令 $u=\sqrt{x^2+2x+3}$，结果为 $\frac1{2\sqrt2}\ln\left|\frac{u-\sqrt2}{u+\sqrt2}\right|+C$。

**解析**　由 $u^2=(x+1)^2+2$ 得 $u\,du=(x+1)\,dx$，原积分变成 $\int du/(u^2-2)$。分母是平方差，拆成 $\frac1{2\sqrt2}[\frac1{u-\sqrt2}-\frac1{u+\sqrt2}]$，分别积分再合并对数。区间不能跨过 $x=-1$。

### 3（9） 对数根式化为有理式（第 45 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{\sqrt{1+\ln x}}{x\ln x}\,dx$。

**答案**　令 $t=\sqrt{1+\ln x}$，结果为 $2t+\ln\left|\frac{t-1}{t+1}\right|+C$。

**解析**　由 $\ln x=t^2-1$ 得 $dx/x=2t\,dt$。原式为 $2\int t^2/(t^2-1)\,dt$。先除再拆，得到 $\int[2+1/(t-1)-1/(t+1)]\,dt$。逐项积分。$x=1$ 时分母为零，两侧分别取原函数。

### 3（10） 看清系数在根号内还是外（第 46 页）

<!-- topic: textbook-substitution -->

**题目**　按题面求 $\int\frac{e^{2x}}{3\sqrt{e^x-2}}\,dx$，其中 $x>\ln2$。

**答案**　$\frac29(e^x-2)^{3/2}+\frac43\sqrt{e^x-2}+C$。

**解析**　令 $t=\sqrt{e^x-2}$，则 $e^x=t^2+2$，$e^x dx=2t\,dt$。将分子拆成 $e^x(e^x dx)$，得到 $\frac23\int(t^2+2)\,dt$。积分后代回。

**辨析**　讲义解答用的是另一分母 $\sqrt{3e^x-2}$。此时取 $v=\sqrt{3e^x-2}$，有 $e^x=(v^2+2)/3$、$e^x dx=2v\,dv/3$，结果才是 $2v^3/27+4v/9+C$。两式不能混用。

### 3（11） 半角代换把三角式变成一次式（第 47 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{dx}{1+\sin x+\cos x}$。

**答案**　$\ln|1+\tan(x/2)|+C$。

**解析**　令 $t=\tan(x/2)$，则 $\sin x=2t/(1+t^2)$、$\cos x=(1-t^2)/(1+t^2)$、$dx=2\,dt/(1+t^2)$。分母通分为 $2(1+t)/(1+t^2)$，与微分约去公因子后只剩 $\int dt/(1+t)$。

### 3（12） 同乘根式后拆分（第 48–49 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int x\sqrt{\frac{1-x}{1+x}}\,dx$，$-1<x<1$。

**答案**　$(\frac x2-1)\sqrt{1-x^2}-\frac12\arcsin x+C$。

**解析**　因为 $1-x>0$，根式等于 $(1-x)/\sqrt{1-x^2}$。把分子 $x-x^2$ 写成 $(1-x^2)+x-1$，得到三项 $\sqrt{1-x^2}$、$x/\sqrt{1-x^2}$、$-1/\sqrt{1-x^2}$。第一项取 $x=\sin t$，积分为 $\int\cos^2t\,dt=(t+\sin t\cos t)/2$。第二项令 $u=1-x^2$ 得 $-\sqrt{1-x^2}$，第三项得 $-\arcsin x$。代回合并即可。

### 3（13） 指数平方加常数开根（第 50 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\sqrt{e^{2x}+5}\,dx$。

**答案**　令 $t=\sqrt{e^{2x}+5}$，结果为 $t+\frac{\sqrt5}{2}\ln\frac{t-\sqrt5}{t+\sqrt5}+C$。

**解析**　对 $t^2=e^{2x}+5$ 求微分得 $dx=t\,dt/(t^2-5)$，于是积分为 $\int[1+5/(t^2-5)]\,dt$。利用平方差拆分第二项，系数为 $5/(2\sqrt5)$。因 $t>\sqrt5$，对数真数恒正。

### 4（2） 指数换元同步换限（第 51 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int_0^1\frac{dx}{e^x+e^{-x}}$。

**答案**　$\arctan e-\frac\pi4$。

**解析**　分子分母乘 $e^x$ 得 $e^x dx/(1+e^{2x})$。取 $u=e^x$，上下限由 $0,1$ 变为 $1,e$，于是结果为 $[\arctan u]_1^e$。定积分两端相减，讲义末尾的 $+C$ 应删去。

### 4（6） 根式化为余切平方（第 52 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int_{1/\sqrt2}^1\frac{\sqrt{1-x^2}}{x^2}\,dx$。

**答案**　$1-\frac\pi4$。

**解析**　取 $x=\sin t$，$t$ 从 $\pi/4$ 到 $\pi/2$。根号为 $\cos t$，乘上 $dx=\cos t\,dt$，再除以 $\sin^2t$ 得 $\cot^2t\,dt$。利用 $\cot^2t=\csc^2t-1$，积分为 $[-\cot t-t]_{\pi/4}^{\pi/2}=-\pi/2+1+\pi/4$。

### 5（1） 偶函数在对称区间上的积分（第 53–54 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $a>0$，$f$ 在 $[-a,a]$ 连续且为偶函数，证明 $\int_{-a}^a f(x)\,dx=2\int_0^a f(x)\,dx$。

**答案**　等式成立，左右两半贡献相等。

**解析**　在 $0$ 处分开。左半令 $x=-t$，有 $\int_{-a}^0 f(x)\,dx=-\int_a^0 f(-t)\,dt=\int_0^a f(-t)\,dt$。偶性给出 $f(-t)=f(t)$，与右半相加得到两倍。

### 5（2） 奇函数的抵消条件（第 53–54 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $a>0$，$f$ 在 $[-a,a]$ 连续且为奇函数，证明 $\int_{-a}^a f(x)\,dx=0$。

**答案**　积分为 $0$。

**解析**　把左半的变量改成 $t=-x$，换限后与右半合为 $\int_0^a[f(-t)+f(t)]\,dt$。由奇性，方括号逐点为零。连续性保证两半各自可积，含奇点时不能跳过这一步。

### 5（3） 绝对值与奇偶拆项（第 55 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int_{-1}^1|x|\left(x^2+\frac{\sin^3x}{1+\cos x}\right)\,dx$。

**答案**　$\frac12$。

**解析**　$|x|$ 为偶函数，$\sin^3x$ 为奇函数，$1+\cos x$ 为非零偶函数，故第二项在对称区间积分为零。第一项为偶函数，只算右半，此时 $|x|=x$，得到 $2\int_0^1 x^3\,dx=2[x^4/4]_0^1$。

### 6 一整周期的积分与起点无关（第 56–57 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　连续函数 $f$ 以 $T>0$ 为周期，证明 $\int_a^{a+T}f(x)\,dx=\int_0^T f(x)\,dx$。

**答案**　等式对任意实数 $a$ 成立。

**解析**　把左边看成起点的函数 $\Phi(a)$。上下限同时变动，$\Phi'(a)=f(a+T)-f(a)=0$，故 $\Phi(a)=\Phi(0)$。

也可在 $T$ 处拆开，第二段令 $x=T+t$，得 $\int_a^T f(x)\,dx+\int_0^a f(t)\,dt$。利用有向积分相加即可，不必假定 $a<T$。

### 7（5） 指数分式先找原函数（第 58 页）

<!-- topic: textbook-parts -->

**题目**　求 $\int\frac{xe^x}{(1+e^x)^2}\,dx$。

**答案**　$-\frac{x}{1+e^x}-\ln(1+e^{-x})+C$。

**解析**　因为 $(1/(1+e^x))'=-e^x/(1+e^x)^2$，取 $u=x$、$v=-1/(1+e^x)$。用 $\int u\,dv=uv-\int v\,du$ 得 $-x/(1+e^x)+\int dx/(1+e^x)$。末项同乘 $e^{-x}$，令 $t=1+e^{-x}$ 得 $-\ln t$。

### 7（6） 反正弦分部后约去根号（第 59 页）

<!-- topic: textbook-parts -->

**题目**　求 $\int\frac{\arcsin x}{\sqrt{1-x}}\,dx$，$-1<x<1$。

**答案**　$-2\sqrt{1-x}\arcsin x+4\sqrt{1+x}+C$。

**解析**　取 $u=\arcsin x$，$dv=dx/\sqrt{1-x}$，则 $du=dx/\sqrt{1-x^2}$，$v=-2\sqrt{1-x}$。分部后余项为 $+2\int\sqrt{1-x}/\sqrt{1-x^2}\,dx$。分解 $1-x^2=(1-x)(1+x)$，约去同因子后积分得 $4\sqrt{1+x}$。

### 7（12） 两次分部再移项（第 60 页）

<!-- topic: textbook-parts -->

**题目**　求 $\int\sin(\ln x)\,dx$，$x>0$。

**答案**　$\frac x2[\sin(\ln x)-\cos(\ln x)]+C$。

**解析**　记原积分为 $I$。取 $dv=dx$，$v=x$ 抵消内层导数 $1/x$，得 $I=x\sin(\ln x)-\int\cos(\ln x)\,dx$。再次分部，后一积分为 $x\cos(\ln x)+I$。代回时括号前有负号，移项得 $2I=x[\sin(\ln x)-\cos(\ln x)]$，最后补积分常数。

### 7（13） 识别乘积求导（第 61 页）

<!-- topic: textbook-parts -->

**题目**　求 $\int(\ln x+1/x)e^x\,dx$，$x>0$。

**答案**　$e^x\ln x+C$。

**解析**　$\ln x$ 与 $1/x$ 恰好是一对函数和导数，且指数求导不变。展开 $(e^x\ln x)'=e^x\ln x+e^x/x$，两项恰好还原题面。这样可避免单独求 $\int e^x/x\,dx$。

### 8（1） 正切幂降两次（第 62 页）

<!-- topic: textbook-parts -->

**题目**　设 $I_n=\int\tan^n x\,dx$，$n\ge2$ 为整数。推导 $I_n$ 与 $I_{n-2}$ 的递推关系。

**答案**　$I_n=\frac{\tan^{n-1}x}{n-1}-I_{n-2}$，相差常数视为相同。

**解析**　保留 $\tan^{n-2}x$，把另两次幂写成 $\sec^2 x-1$。含 $\sec^2x$ 的一项令 $u=\tan x$ 得 $\int u^{n-2}\,du=u^{n-1}/(n-1)$，余项是 $-I_{n-2}$。检验 $n=2$ 得 $\tan x-x+C$。

### 8（2） 余割幂分部递推（第 63 页）

<!-- topic: textbook-parts -->

**题目**　设 $I_n=\int\sin^{-n}x\,dx$，$n\ge2$ 为整数。在 $\sin x\ne0$ 的区间推导降幂公式。

**答案**　$I_n=-\frac{\cos x}{(n-1)\sin^{n-1}x}+\frac{n-2}{n-1}I_{n-2}$，略去常数。

**解析**　留出 $\csc^2x\,dx=-d(\cot x)$，其余取 $u=\sin^{2-n}x$。分部得 $I_n=-\cos x/\sin^{n-1}x-(n-2)\int\cos^2x/\sin^n x\,dx$。用 $\cos^2 x=1-\sin^2 x$，后一个积分就是 $I_n-I_{n-2}$。移项后左边为 $(n-1)I_n$，除以 $n-1$ 即得。

### 9（2） 四次偶多项式拆分（第 64 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{t}{t^4+10t^2+9}\,dt$。

**答案**　$\frac1{16}\ln\frac{t^2+1}{t^2+9}+C$。

**解析**　取 $u=t^2$，$t\,dt=du/2$。分母为 $(u+1)(u+9)$，倒数为 $\frac18[1/(u+1)-1/(u+9)]$。两系数相乘得 $1/16$，逐项求对数再代回。

### 9（3） 高次重因式只展开分子（第 65 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{x^2}{(x-1)^{100}}\,dx$。

**答案**　$-\frac1{97(x-1)^{97}}-\frac1{49(x-1)^{98}}-\frac1{99(x-1)^{99}}+C$。

**解析**　令 $u=x-1$，则 $x^2=u^2+2u+1$。除以 $u^{100}$ 后依次为 $u^{-98},2u^{-99},u^{-100}$。每项指数加一并除以新指数，中间一项系数为 $2/(-98)=-1/49$。

### 9（4） 分子顺序决定整体符号（第 66 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{1-x^7}{x(1+x^7)}\,dx$。

**答案**　$\ln|x|-\frac27\ln|1+x^7|+C$。

**解析**　将 $1-x^7$ 写成 $(1+x^7)-2x^7$，约分得 $1/x-2x^6/(1+x^7)$。第二项令 $u=1+x^7$，$du=7x^6\,dx$。讲义中间使用了相反的分子 $x^7-1$。把答案求导通分，分子为 $1+x^7-2x^7$，与题面一致。

### 9（8） 高次幂换元后凑导数（第 67–68 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{x^{11}}{x^8+4x^4+5}\,dx$。

**答案**　$\frac{x^4}4-\frac12\ln(x^8+4x^4+5)+\frac34\arctan(x^4+2)+C$。

**解析**　取 $u=x^4$，$x^{11}dx=u^2\,du/4$。记 $D=u^2+4u+5$。由 $u^2=D-2(2u+4)+3$ 得 $u^2/D=1-2D'/D+3/D$。三项分别积出 $u$、$-2\ln D$ 和 $3\arctan(u+2)$，因为 $D=(u+2)^2+1$。别忘整体乘 $1/4$。

### 9（9） 正切对数的导数藏在分母（第 69 页）

<!-- topic: textbook-substitution -->

**题目**　在 $\tan x>0$ 的区间求 $\int\frac{\ln(\tan x)}{\sin x\cos x}\,dx$。

**答案**　$\frac12[\ln(\tan x)]^2+C$。

**解析**　令 $u=\ln(\tan x)$。则 $du=\frac{\sec^2x}{\tan x}\,dx=\frac{dx}{\sin x\cos x}$。正好剩下 $\int u\,du$，积分后代回。

### 9（11） 分部积分后的两项抵消（第 70 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{x+\sin x}{1+\cos x}\,dx$。

**答案**　$x\tan(x/2)+C$。

**解析**　由 $1+\cos x=2\cos^2(x/2)$，可知 $1/(1+\cos x)=(\tan(x/2))'$。另一项 $\sin x/(1+\cos x)=\tan(x/2)$。所以整体为 $x(\tan(x/2))'+\tan(x/2)$，反向使用乘积法则得到答案。

### 9（12） 对称四次式拆成两个反正切（第 71 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{x^2+1}{x^4+1}\,dx$。

**答案**　$\frac1{\sqrt2}[\arctan(\sqrt2x+1)+\arctan(\sqrt2x-1)]+C$。

**解析**　把 $x^4+1$ 看成 $(x^2+1)^2-2x^2$，因子为 $D_\pm=x^2\pm\sqrt2 x+1$。由于 $D_++D_-=2(x^2+1)$，原分式等于 $\frac1{2D_+}+\frac1{2D_-}$。再用 $2D_\pm=(\sqrt2x\pm1)^2+1$，各换元一次，系数都是 $1/\sqrt2$。

<a id="workbook-3-3-a-9-14"></a>

### 9（14） 分子拆成分母与导数（第 72–74 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac{\sin x}{\sin x+\cos x}\,dx$。

**答案**　$\frac12(x-\ln|\sin x+\cos x|)+C$。

**解析**

1. 记 $D=\sin x+\cos x$，则 $D'=\cos x-\sin x$。相减得到 $2\sin x=D-D'$，这样恰好能消掉余弦。
2. 在 $D\ne0$ 的区间除以 $2D$，分式化为 $\frac12-\frac{D'}{2D}$。第一项积分为 $x/2$，第二项用 $(\ln|D|)'=D'/D$ 即得答案。
3. **习题课的配对法**　把分子为正弦和余弦的两个积分分别记为 $I,J$。相加得 $I+J=x+C_1$，相减得 $J-I=\ln|D|+C_2$。前式减去后式再除以 $2$，得到相同结果。

### 9（16） 根式换元后核对对数系数（第 75 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\int\frac1x\sqrt{\frac{x+1}{x}}\,dx$。

**答案**　令 $t=\sqrt{(x+1)/x}$，结果为 $-2t-\ln\left|\frac{t-1}{t+1}\right|+C$。

**解析**　由 $t^2=1+1/x$ 得 $x=1/(t^2-1)$，$dx=-2t\,dt/(t^2-1)^2$。代入得 $-2\int[1+1/(t^2-1)]\,dt$。注意 $1/(t^2-1)=\frac12[1/(t-1)-1/(t+1)]$，外面的 $-2$ 与 $1/2$ 抵消，对数前应为 $-1$。讲义末行漏了这个 $1/2$。

### 10（1） 余角代换交换正弦与余弦（第 76 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $f$ 在 $[0,1]$ 连续，证明 $\int_0^{\pi/2}f(\sin x)\,dx=\int_0^{\pi/2}f(\cos x)\,dx$。

**答案**　两边相等。

**解析**　取 $t=\pi/2-x$，则 $\sin x=\cos t$ 且 $dx=-dt$。左边变成 $-\int_{\pi/2}^0 f(\cos t)\,dt$。交换上下限消去负号，再将积分变量改名为 $x$ 即可。

### 10（2） 把任意区间缩放到单位区间（第 77 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $a<b$，$f$ 在 $[a,b]$ 连续，证明 $\int_a^b f(x)\,dx=(b-a)\int_0^1 f(a+(b-a)t)\,dt$。

**答案**　等式成立，缩放因子为 $b-a$。

**解析**　希望 $t=0,1$ 分别对应 $a,b$，所以取 $x=a+(b-a)t$。求微分得 $dx=(b-a)\,dt$，换限后提出常数即得结论。讲义只写了 $f\in C[0,1]$，一般的 $[a,b]$ 还需要保证 $f$ 在原积分区间有定义且可积。

## 习题 3.3（B）｜周期、对称与原函数核对

### 1 倍角换元后怎样缩回半个区间（第 78–79 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $m$ 为非负整数，证明

$$\int_0^{\pi/2}\sin^m x\cos^m x\,dx=\frac1{2^m}\int_0^{\pi/2}\cos^m x\,dx.$$

**答案**　等式成立。倍角公式给出因子 $2^{-m}$，换元产生的 $1/2$ 恰好被对称性产生的 $2$ 抵消。

**解析**

1. $m=0$ 时两边都等于 $\pi/2$。当 $m>0$ 时，两项的幂次相同，可以合在一起写成 $(\sin x\cos x)^m=2^{-m}\sin^m(2x)$。
2. 令 $u=2x$，则 $dx=du/2$，原来的上限 $\pi/2$ 变为 $\pi$。于是左边等于 $2^{-m-1}\int_0^\pi\sin^m u\,du$。
3. 因为 $\sin(\pi-u)=\sin u$，把右半段沿 $\pi/2$ 折回来，两半的积分相同。上式化为 $2^{-m}\int_0^{\pi/2}\sin^m u\,du$。
4. 再令 $v=\pi/2-u$。此时 $\sin u=\cos v$，上下限交换产生的负号与 $du=-dv$ 中的负号抵消，恰得右边。

### 2 根号内是减号时在哪里拆开（第 80 页）

<!-- topic: textbook-substitution -->

**题目**　设 $n$ 为正整数，求 $\displaystyle I=\int_0^{n\pi}\sqrt{1-\sin 2x}\,dx$。

**答案**　$I=2\sqrt 2\,n$。

**解析**

1. 用 $1=\sin^2x+\cos^2x$ 配平方，得 $\sqrt{1-\sin 2x}=\sqrt{(\sin x-\cos x)^2}=|\sin x-\cos x|$。开方后要保留绝对值。
2. $x$ 增加 $\pi$ 后，正弦和余弦同时变号，绝对值不变。所以算出 $[0,\pi]$ 上的一段再乘 $n$ 即可。
3. 在这一段内，$\sin x-\cos x=\sqrt2\sin(x-\pi/4)$ 只在 $\pi/4$ 处变号，先负后正。前半部分的积分为 $\int_0^{\pi/4}(\cos x-\sin x)\,dx=[\sin x+\cos x]_0^{\pi/4}=\sqrt2-1$。
4. 后半部分为 $\int_{\pi/4}^{\pi}(\sin x-\cos x)\,dx=[-\cos x-\sin x]_{\pi/4}^{\pi}=1+\sqrt2$。两段相加后乘 $n$ 得 $2\sqrt2\,n$。若根号内改成加号，分界点就移到 $3\pi/4$。

### 3 平移半周期，让相邻两段相消（第 81–82 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　求 $\displaystyle I=\int_0^{10\pi}\frac{\sin^3 x+\cos^3 x}{2\sin^2 x+\cos^4 x}\,dx$。

**答案**　$I=0$。

**解析**

1. 先排除分母为零的可能。把 $\cos^4x$ 写成 $(1-\sin^2x)^2$，分母就等于 $1+\sin^4x\ge1$，因此可以放心分段。
2. 记被积函数为 $g(x)$。试把 $x$ 换成 $x+\pi$，两个三次幂都变号，分母的偶次幂都不变，故 $g(x+\pi)=-g(x)$。
3. 在 $[\pi,2\pi]$ 上令 $x=t+\pi$，就有 $\int_\pi^{2\pi}g(x)\,dx=\int_0^\pi g(t+\pi)\,dt=-\int_0^\pi g(t)\,dt$。所以相邻两段相加为零。
4. 再移 $\pi$ 又变号一次，故 $g$ 以 $2\pi$ 为周期。全区间恰含五个完整周期，总积分为零。若上限只到 $\pi$，就不能直接用这个结论。

### 4 用反射消掉绝对值前的权重（第 83 页）

<!-- topic: textbook-integral-proof-methods -->

**题目**　设 $n$ 为正整数，求 $\displaystyle I=\int_0^{n\pi}x|\sin x|\,dx$。

**答案**　$I=n^2\pi$。

**解析**

1. $|\sin x|$ 每隔 $\pi$ 重复一次，但前面的 $x$ 在增加，不能把第一段的积分直接乘 $n$。试着把区间左右两端交换。
2. 令 $x=n\pi-t$。由 $\sin(n\pi-t)=(-1)^{n+1}\sin t$，取绝对值后得到 $I=\int_0^{n\pi}(n\pi-t)|\sin t|\,dt$。
3. 把积分变量 $t$ 改名为 $x$，与原式相加。两个权重之和为 $x+(n\pi-x)=n\pi$，所以 $2I=n\pi\int_0^{n\pi}|\sin x|\,dx$。
4. 剩下的函数才可以逐段复制。每段的积分为 $\int_0^\pi\sin x\,dx=[-\cos x]_0^\pi=2$，共 $n$ 段。代回得 $2I=2n^2\pi$，最后除以 $2$。

### 5 反向求导核对指数中的首项（第 84 页）

<!-- topic: textbook-parts -->

**题目**　按讲义题面，求 $\displaystyle I=\int_{1/2}^{2}\left(1+x-\frac1x\right)e^{1+1/x}\,dx$。讲义解答中指数的导数写成了 $1-1/x^2$，请同时核对这一处。

**答案**　按印刷题面，$I\approx10.94975430$，精确值为

$$5e^{3/2}-\frac78e^3+\frac e2\bigl(\operatorname{Ei}(2)-\operatorname{Ei}(1/2)\bigr).$$

若按讲义解法将指数改为 $x+1/x$，则结果为 $\frac32e^{5/2}\approx18.27374094$。这是根据解法推测的改题结果。

**解析**

1. **先找差异。** 常数 $1$ 的导数是 $0$，因此 $(1+1/x)'=-1/x^2$。讲义使用的 $1-1/x^2$ 恰好是 $(x+1/x)'$。只改一个字符，整个凑导数的过程就变了。
2. **按讲义思路验算。** 试对 $xe^{x+1/x}$ 用乘积法则求导，得到 $[1+x(1-1/x^2)]e^{x+1/x}$。这正是修订后的被积函数。上、下限处的指数均为 $5/2$，故结果是 $(2-1/2)e^{5/2}$。
3. **回到印刷题面。** 记 $E=e^{1+1/x}$，则 $(PE)'=(P'-P/x^2)E$。先用 $P=x^2/2+cx$ 配出一次项 $x$。常数项为 $c-1/2$，要让它等于 $1$，就取 $c=3/2$。
4. 此时 $(PE)'=(x+1-3/(2x))E$。和题面比较，还差 $E/(2x)$，所以 $I=[PE]_{1/2}^2+\frac12\int_{1/2}^2 E\,dx/x$。第一项为 $5e^{3/2}-\frac78e^3$。
5. 余项令 $u=1/x$，则 $dx/x=-du/u$，交换上下限后得到 $\frac e2\int_{1/2}^2e^u\,du/u$。这里用到超出常规初等积分范围的指数积分函数，在正半轴上它满足 $\operatorname{Ei}'(u)=e^u/u$。代入上下限即得题面的精确值。考场上若遇到这个版本，先写明指数的差异和所用题面。

<a id="textbook-integral-apps"></a>

## 课件 3.4｜定积分的应用

### 1 从底面向上切圆锥（第 5 页）

<!-- topic: textbook-integral-apps -->

**题目**　圆锥底面半径和高均为 $5$，用微元法求体积。

**答案**　$\frac{125\pi}{3}$。

**解析**　从底面向上量 $x$，截面到顶点还有 $5-x$。相似三角形给出 $r/5=(5-x)/5$，所以 $r=5-x$。薄片近似圆柱，体积元为 $\pi(5-x)^2dx$。从底到顶积分得 $\pi[-(5-x)^3/3]_0^5=125\pi/3$。用两端检查，底面半径为 5，顶点半径为 0。

### 2 横切一次与竖切两次（第 9–11 页）

<!-- topic: textbook-integral-apps -->

**题目**　求第一象限内 $y=2$、$y=x$、$xy=1$ 围成的面积。

**答案**　$\frac32-\ln 2$。

**解析**　直线与双曲线交于 $(1,1)$，上边界的两端是 $(1/2,2)$、$(2,2)$。在 $1\le y\le2$ 内横切，左端 $x=1/y$，右端 $x=y$。每条宽度都是右减左，所以 $A=\int_1^2(y-1/y)\,dy=[y^2/2-\ln y]_1^2$。

若竖切，下边界在 $x=1$ 换曲线。应写成 $\int_{1/2}^1(2-1/x)\,dx+\int_1^2(2-x)\,dx$，两段分别为 $1-\ln2$ 和 $1/2$。

### 3 心形线扫过一周（第 14 页）

<!-- topic: textbook-integral-apps -->

**题目**　求心形线 $\rho=a(1+\cos\theta)$ 围成的面积，$a>0$。

**答案**　$\frac32\pi a^2$。

**解析**　半径非负，$0\le\theta\le2\pi$ 扫完整个区域一次。每个小扇形贡献 $\rho^2d\theta/2$。展开得 $A=\frac{a^2}2\int_0^{2\pi}(1+2\cos\theta+\cos^2\theta)\,d\theta$。三项积分依次是 $2\pi,0,\pi$，最后一项用了降幂公式。

### 4 三叶玫瑰线如何避免重复计数（第 15–16 页）

<!-- topic: textbook-integral-apps -->

**题目**　求 $\rho=a\sin3\theta$ 所围三瓣的总面积，$a>0$。

**答案**　每瓣 $\frac{\pi a^2}{12}$，总面积 $\frac{\pi a^2}4$。

**解析**　取相邻两次回到原点的角 $0,\pi/3$，中间半径为正，正好画一瓣。故一瓣面积为 $\frac{a^2}4\int_0^{\pi/3}(1-\cos6\theta)\,d\theta=\pi a^2/12$，再乘 3。角加 $\pi$ 时半径变号，点回到原处，所以把半径平方从 $0$ 积到 $2\pi$ 会算两遍。

### 5 圆与心形线的公共面积（第 17–18 页）

<!-- topic: textbook-integral-apps -->

**题目**　按讲义图中的三块区域，求 $\rho=3\cos\theta$ 与 $\rho=1+\cos\theta$ 内部重叠的面积。

**答案**　$\frac{5\pi}4$。

**解析**　圆在右半平面。利用上下对称只看 $0\le\theta\le\pi/2$，每条射线取两个半径的较小者。由 $3\cos\theta=1+\cos\theta$ 得分界角 $\pi/3$。在 $\theta=0$ 心形线半径较小，越过交点后圆的半径较小。上下两倍与扇形系数 $1/2$ 抵消。

第一段为 $\int_0^{\pi/3}(1+\cos\theta)^2\,d\theta=[3\theta/2+2\sin\theta+\sin(2\theta)/4]_0^{\pi/3}=\pi/2+9\sqrt3/8$。第二段为 $\int_{\pi/3}^{\pi/2}9\cos^2\theta\,d\theta=3\pi/4-9\sqrt3/8$。相加后根式恰好抵消。题意若改为两图形的并集，应另用两面积之和减去公共面积。

### 6 正弦拱绕横轴旋转（第 21 页）

<!-- topic: textbook-integral-apps -->

**题目**　将 $y=\sin x$ 在 $[0,\pi]$ 上与横轴围成的区域绕 $x$ 轴旋转一周，求体积。

**答案**　$\pi^2/2$。

**解析**　垂直于转轴的薄片为圆盘，半径是 $\sin x$，截面积为 $\pi\sin^2 x$。用 $\sin^2x=(1-\cos2x)/2$，得 $V=\frac\pi2[x-\frac12\sin2x]_0^\pi=\pi^2/2$。只积 $\sin x$ 得到的是原平面面积。

### 7 从顶点向底面切一般圆锥（第 22 页）

<!-- topic: textbook-integral-apps -->

**题目**　由原点、$(h,0)$ 和 $(h,r)$ 构成的三角形绕 $x$ 轴旋转一周，求所得圆锥体积，$h,r>0$。

**答案**　$\frac13\pi r^2h$。

**解析**　斜边过原点，斜率为 $r/h$，故距顶点 $x$ 处的截面半径为 $rx/h$。积分得 $V=\int_0^h\pi(rx/h)^2\,dx=\pi r^2h^{-2}[x^3/3]_0^h$。这里由顶点起量，半径从 0 逐渐增加。

### 8 摆线一拱绕纵轴旋转（第 23 页）

<!-- topic: textbook-integral-apps -->

**题目**　设 $x=a(t-\sin t)$、$y=a(1-\cos t)$，$0\le t\le2\pi$，$a>0$。求一拱与 $x$ 轴围成的区域绕 $y$ 轴旋转一周的体积。

**答案**　$6\pi^3a^3$。

**解析**　竖条旋转得到薄圆柱壳，周长 $2\pi x$、高 $y$、厚 $dx$。因 $dx=a(1-\cos t)\,dt$，令 $w(t)=(1-\cos t)^2$，得 $V=2\pi a^3\int_0^{2\pi}(t-\sin t)w(t)\,dt$。

把 $t$ 换成 $2\pi-t$，$w$ 不变，前因子变为 $2\pi-t+\sin t$。把两种写法相加再除以 2，前因子可换成 $\pi$。展开 $w$ 后积分为 $2\pi+0+\pi=3\pi$。因此 $V=2\pi a^3\cdot\pi\cdot3\pi$。易漏的第二个 $1-\cos t$ 来自 $dx$。

### 9 斜截圆柱所得楔形体（第 26 页）

<!-- topic: textbook-integral-apps -->

**题目**　圆柱底半径为 $R$，截平面经过底面圆心并与底面成角 $0<\alpha<\pi/2$。圆柱足够高，求底面上方、斜面下方的楔形体积。

**答案**　$\frac23 R^3\tan\alpha$。

**解析**　以两平面交线为 $x$ 轴，底面圆心为原点。固定 $x$，半弦长为 $b=\sqrt{R^2-x^2}$。斜面只在一侧高于底面，截面是底 $b$、高 $b\tan\alpha$ 的直角三角形。故 $A(x)=(R^2-x^2)\tan\alpha/2$。在 $[-R,R]$ 上用偶性得 $V=\tan\alpha[R^2x-x^3/3]_0^R$。

### 10 阿基米德螺线一圈的长度（第 32 页）

<!-- topic: textbook-integral-apps -->

**题目**　求极坐标曲线 $\rho=a\theta$ 从 $0$ 到 $2\pi$ 的弧长，$a>0$。

**答案**　$\frac a2[2\pi\sqrt{1+4\pi^2}+\ln(2\pi+\sqrt{1+4\pi^2})]$。

**解析**　半径变化率是 $a$。代入极坐标弧长元得 $s=a\int_0^{2\pi}\sqrt{1+\theta^2}\,d\theta$。记不带 $a$ 的积分为 $I$，分部得 $I=[\theta\sqrt{1+\theta^2}]_0^{2\pi}-\int_0^{2\pi}\theta^2/\sqrt{1+\theta^2}\,d\theta$。

将分子写为 $(1+\theta^2)-1$，移项得 $2I=[\theta\sqrt{1+\theta^2}+\ln(\theta+\sqrt{1+\theta^2})]_0^{2\pi}$。下端为 $\ln1=0$，最后乘 $a/2$。

### 11 球形水箱抽水做功（第 34–36 页）

<!-- topic: textbook-integral-apps -->

**题目**　半径 $R$ 的球形水箱装满密度为 $\mu$ 的液体。忽略损耗，将液体全部提升至顶部排出，需要做多少功？重力加速度为 $g$。

**答案**　$\frac43\pi\mu gR^4$。

**解析**　以球心为零点，竖直向上为正，用 $z$ 标高度。横截面半径由 $r^2+z^2=R^2$ 确定。薄层重力为 $\mu g\pi(R^2-z^2)\,dz$，提升距离为 $R-z$。所以 $W=\pi\mu g\int_{-R}^R(R^2-z^2)(R-z)\,dz$。

展开后含 $z(R^2-z^2)$ 的奇函数部分积分为零。剩下 $\pi\mu gR[R^2z-z^3/3]_{-R}^R$。也可用整箱重力乘重心上升的高度 $R$ 核对。

### 12 水下竖直圆面所受压力（第 38–40 页）

<!-- topic: textbook-integral-apps -->

**题目**　横放的圆桶底面直径为 $1\,\mathrm m$，圆心在水面下 $2\,\mathrm m$。取水密度 $1000\,\mathrm{kg/m^3}$，$g=9.8\,\mathrm{m/s^2}$，求一侧圆面受到的水压力，忽略大气压。

**答案**　$4900\pi\,\mathrm N\approx15393.8\,\mathrm N$。

**解析**　以圆心为原点，向下为正。高度坐标 $x$ 处深度 $2+x$，横条宽度 $2\sqrt{1/4-x^2}$。压强乘面积，得到 $F=9800\int_{-1/2}^{1/2}(2+x)2\sqrt{1/4-x^2}\,dx$。

含 $x$ 的部分为奇函数，积分为零。剩余部分等于圆心压强 $9800\times2$ 乘整圆面积 $\pi/4$。压强单位是帕，乘面积才得到牛顿。

### 13 均匀细棒对质点的引力（第 42–45 页）

<!-- topic: textbook-integral-apps -->

**题目**　长 $\ell$、线密度 $\rho$ 的均匀细棒位于 $y$ 轴上，端点为 $(0,0),(0,\ell)$。质量 $m$ 的质点位于 $(a,0)$，$a>0$。求细棒对它的引力分量，万有引力常数为 $G$。

**答案**　$F_x=-\frac{Gm\rho\ell}{a\sqrt{a^2+\ell^2}}$，$F_y=Gm\rho(\frac1a-\frac1{\sqrt{a^2+\ell^2}})$。

**解析**　取棒上一小段，质量 $\rho\,dy$，到质点的距离 $r=\sqrt{a^2+y^2}$。引力大小为 $Gm\rho\,dy/r^2$，方向由质点指向棒元，单位向量为 $(-a,y)/r$，故要分别积分 $-a/r^3$ 与 $y/r^3$。

利用 $(y/r)'=a^2/r^3$、$(1/r)'=-y/r^3$，得到 $F_x=Gm\rho[-y/(ar)]_0^\ell$、$F_y=Gm\rho[-1/r]_0^\ell$。代入端点即可。合力向左上，横分量应为负，纵分量应为正。讲义第 45 页横分量的根式上限代入后应写 $\ell$。
