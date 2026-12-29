# 数学分析课件例题 · 曲率、一元积分与常微分方程

页码均从各自 PDF 的第一页起算。课件有重号，查题时同时看页码。习题课例 4 和例 11 与已有例题共用网站作答记录。每个不定积分的常数 $C$ 在被积函数有定义的各个连续区间内分别取值。

<a id="curvature"></a>

## 曲率.pdf｜从转角到曲率极值

[回看 2.7 曲率公式的来历](calculus-exam-review-notes.md#curvature)

### 例 1 圆上每一点弯得一样急（第 4 页）

<!-- topic: curvature -->

**题目**　用曲率定义求半径 $R>0$ 的圆在任意一点的曲率。

**答案**　$\kappa=1/R$，与所取的点无关。

**解析**

1. 取相邻两点，两条切线各自垂直于所在点的半径。把两条半径同向旋转直角就得到切向，因此切线转过的角度与圆心角的大小相同，记为 $|\Delta\alpha|$。
2. 用弧度量角时，这小段弧长是 $|\Delta s|=R|\Delta\alpha|$。平均曲率就是 $|\Delta\alpha|/|\Delta s|=1/R$。
3. 让第二点靠近第一点。每次算出的比值都相同，极限仍是 $1/R$。半径加倍时，同样的转角需要走两倍的弧长，曲率减半。

### 例 1 抛物线上哪里弯得最急（第 7 页）

<!-- topic: curvature -->

**题目**　求 $y=ax^2+bx+c$（$a\ne0$）曲率最大的点及最大曲率。

**答案**　顶点 $\left(-\frac b{2a},c-\frac{b^2}{4a}\right)$，最大曲率为 $2|a|$。

**解析**

1. 先算斜率 $y'=2ax+b$ 和斜率的变化率 $y''=2a$。代入显式公式得 $\kappa(x)=2|a|/[1+(2ax+b)^2]^{3/2}$。
2. 分子是正常数。分母中平方项最小为零，且 $2ax+b=0$ 有唯一解 $x=-b/(2a)$。此时分母正好是 $1$。
3. 把横坐标代回原方程得 $y=c-b^2/(4a)$。即使抛物线开口向下，曲率仍非负，分子的绝对值要保留。

### 例 2 椭圆上曲率最大的点（第 8–9 页）

<!-- topic: curvature -->

**题目**　椭圆 $x=a\cos t,\ y=b\sin t$，$0\le t\le2\pi$，$a>b>0$。求曲率最大的点和最大值。

**答案**　在长轴两端 $(\pm a,0)$ 取得最大值 $a/b^2$。

**解析**

1. 先保留参数。速度向量为 $(-a\sin t,b\cos t)$，再求导得 $(-a\cos t,-b\sin t)$。代入分子得到 $|ab\sin^2t+ab\cos^2t|=ab$。
2. 速度的平方是 $a^2\sin^2t+b^2\cos^2t=b^2+(a^2-b^2)\sin^2t$。于是 $\kappa(t)=ab/[b^2+(a^2-b^2)\sin^2t]^{3/2}$。这里常数项是 $b^2$。
3. 因 $a>b$，取 $\sin t=0$ 使分母最小，曲率为 $ab/b^3$。$t=0,\pi,2\pi$ 只对应两个不同的点。这些点恰好有 $x'=0$，若提前除以 $x'$ 就会漏解。
4. 若 $a=b$，各点曲率都等于 $1/a$。若 $b>a$，同理最大值为 $b/a^2$，在 $(0,\pm b)$ 取得。

<a id="textbook-improper"></a>

## 305.pdf｜反常积分的计算与判别

[回看 3.5 截断、比较与绝对收敛](calculus-exam-review-notes.md#textbook-improper)

### 例 5.4 整条实轴上的反正切积分（第 4 页）

<!-- topic: textbook-improper -->

**题目**　计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{\mathrm dx}{1+x^2}$。

**答案**　收敛，积分值为 $\pi$。

**解析**

1. 取 $0$ 为分点，左右各用一个独立的截断点。因为 $(\arctan x)'=1/(1+x^2)$，可在任一有限区间用反正切求值。
2. 左边 $\int_{-A}^0\frac{\mathrm dx}{1+x^2}=0-\arctan(-A)\to\pi/2$。右边 $\int_0^B\frac{\mathrm dx}{1+x^2}=\arctan B\to\pi/2$。
3. 两个极限都有限，故可以相加。只令 $A=B$ 会漏掉对两侧独立收敛的检查。

### 例 2 正弦函数的周期能保证收敛吗（第 5 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\displaystyle\int_0^{+\infty}\sin x\,\mathrm dx$ 的敛散性。

**答案**　发散。截断积分有界，却没有极限。

**解析**

1. 把上限暂时改为有限的 $B$，得 $I(B)=[-\cos x]_0^B=1-\cos B$。
2. 若 $B=2n\pi$，每次恰好积完若干周期，$I(B)=0$。若多积半个周期，取 $B=(2n+1)\pi$，则 $I(B)=2$。
3. 两列上限均趋于无穷，结果却不同。反常积分要求上限以任意方式趋于无穷时都得到同一个有限值。

### 例 5.2 无穷远的幂函数判别（第 6 页）

<!-- topic: textbook-improper -->

**题目**　设 $a>0$，$p$ 为实数。讨论 $\displaystyle\int_a^{+\infty}x^{-p}\,\mathrm dx$ 的敛散性并求收敛时的值。

**答案**　当且仅当 $p>1$ 收敛，积分值为 $\dfrac{a^{1-p}}{p-1}$。

**解析**

1. 先排除 $p=1$，因为这时幂次加一变成零。对 $p\ne1$，截到 $R>a$ 得 $(R^{1-p}-a^{1-p})/(1-p)$。
2. 当 $p>1$ 时，$R^{1-p}=1/R^{p-1}\to0$，留下 $a^{1-p}/(p-1)$。当 $p<1$ 时，$R^{1-p}\to+\infty$，积分发散。
3. 补查 $p=1$，此时 $\int_a^R\mathrm dx/x=\ln R-\ln a\to+\infty$。所以临界值不能取等号。

### 例 1 根号在上端点消失（第 10 页）

<!-- topic: textbook-improper -->

**题目**　设 $a>0$，计算 $\displaystyle\int_0^a\frac{\mathrm dx}{\sqrt{a^2-x^2}}$。

**答案**　收敛，值为 $\pi/2$。

**解析**

1. 当 $x=a$ 时分母为零。先取 $0<r<a$，只在 $[0,r]$ 上积分。
2. 令 $u=x/a$，则 $\mathrm dx=a\,\mathrm du$，根号变为 $a\sqrt{1-u^2}$。上下的 $a$ 抵消，积分为 $[\arcsin u]_0^{r/a}=\arcsin(r/a)$。
3. 让 $r$ 从左趋于 $a$，上式趋于 $\arcsin 1=\pi/2$。有界的是原函数的极限，被积函数本身在端点附近无界。

### 例 2 把瑕点附近的根式换掉（第 11 页）

<!-- topic: textbook-improper -->

**题目**　计算 $\displaystyle\int_0^1\frac{\mathrm dx}{(2-x)\sqrt{1-x}}$。

**答案**　收敛，值为 $\pi/2$。

**解析**

1. 将右端截到 $1-\varepsilon$。令 $u=\sqrt{1-x}$，则 $x=1-u^2$，$2-x=1+u^2$，$\mathrm dx=-2u\,\mathrm du$，正好约去分母的 $u$。
2. $x$ 从 $0$ 增至 $1-\varepsilon$ 时，$u$ 从 $1$ 减至 $\sqrt\varepsilon$。调换上下限消去负号，得到 $2\int_{\sqrt\varepsilon}^1\frac{\mathrm du}{1+u^2}$。
3. 代入反正切，得 $2(\pi/4-\arctan\sqrt\varepsilon)$。令 $\varepsilon\to0^+$ 即得结论。

### 例 3 对数在零点无界（第 12 页）

<!-- topic: textbook-improper -->

**题目**　计算 $\displaystyle\int_0^1\ln x\,\mathrm dx$。

**答案**　收敛，值为 $-1$。

**解析**

1. 从 $\varepsilon>0$ 开始积分。分部时令 $u=\ln x$、$\mathrm dv=\mathrm dx$，于是 $v=x$、$v\,\mathrm du=\mathrm dx$。
2. 截断积分为 $[x\ln x-x]_\varepsilon^1=-1-\varepsilon\ln\varepsilon+\varepsilon$。
3. 用 $s=1/\varepsilon$ 改写 $\varepsilon\ln\varepsilon=-(\ln s)/s\to0$。所以极限为 $-1$，也符合 $\ln x$ 在 $(0,1)$ 为负的事实。

### 例 4 换元后出现对数发散（第 13 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\displaystyle\int_1^e\frac{\mathrm dx}{x(1-\ln^2x)}$ 是否收敛。

**答案**　发散至 $+\infty$。

**解析**

1. 上端 $x=e$ 时 $\ln x=1$。先将上限改为 $r<e$，取 $t=\ln x$，于是 $\mathrm dt=\mathrm dx/x$，新积分区间是 $[0,\ln r]$。
2. 用 $\frac1{1-t^2}=\frac12(\frac1{1-t}+\frac1{1+t})$，积分得 $\frac12\ln\frac{1+\ln r}{1-\ln r}$。
3. 当 $r\to e^-$ 时，分子趋于 $2$，分母趋于 $0^+$，对数趋于正无穷。原区间长度有限也可能发散。

### 例 5 两端都要取极限（第 14–15 页）

<!-- topic: textbook-improper -->

**题目**　计算 $\displaystyle\int_0^2\frac{\mathrm dx}{\sqrt{x(2-x)}}$。

**答案**　两段各收敛到 $\pi/2$，总和为 $\pi$。

**解析**

1. 分母在 $0$ 和 $2$ 都为零。在 $1$ 处分开，又有 $x(2-x)=1-(x-1)^2$，故内部可用原函数 $F(x)=\arcsin(x-1)$。
2. 左段极限为 $\lim_{\varepsilon\to0^+}[F(1)-F(\varepsilon)]=0-(-\pi/2)=\pi/2$。
3. 右段极限为 $\lim_{\delta\to0^+}[F(2-\delta)-F(1)]=\pi/2-0$。两侧都有限，因此可相加，两个截断量无须相等。

### 例 5.6 有限端点的幂函数判别（第 16–17 页）

<!-- topic: textbook-improper -->

**题目**　设 $a<b,\ p>0$，讨论 $\displaystyle\int_a^b\frac{\mathrm dx}{(x-a)^p}$ 的敛散性。

**答案**　当且仅当 $p<1$ 收敛，值为 $\dfrac{(b-a)^{1-p}}{1-p}$。

**解析**

1. 令 $u=x-a$，左端截断后变为 $\int_\varepsilon^{b-a}u^{-p}\,\mathrm du$。此处观察的是小量 $\varepsilon$，与无穷远模型方向相反。
2. 若 $p\ne1$，积分为 $[(b-a)^{1-p}-\varepsilon^{1-p}]/(1-p)$。当 $p<1$ 时，$\varepsilon^{1-p}\to0$。当 $p>1$ 时，该幂趋于正无穷，积分也趋于正无穷。
3. 若 $p=1$，得到 $\ln(b-a)-\ln\varepsilon\to+\infty$。若把范围扩到 $p\le0$，左端补值后就是普通定积分。

### 例 6 跨过内点能直接相减吗（第 18–19 页）

<!-- topic: textbook-improper -->

**题目**　判断等式 $\displaystyle\int_{\pi/2}^{2\pi}\frac{\cos x}{1+\sin x}\,\mathrm dx=-\ln2$ 是否成立。

**答案**　不成立。普通反常积分发散。

**解析**

1. 先找分母零点 $c=3\pi/2$。虽然分子也为零，但在两侧都可用原函数 $F(x)=\ln(1+\sin x)$，且 $F(x)\to-\infty$。
2. 左段为 $\lim_{r\to c^-}[F(r)-\ln2]=-\infty$。右段为 $\lim_{s\to c^+}[0-F(s)]=+\infty$。
3. 两段各自都没有有限极限。直接写 $F(2\pi)-F(\pi/2)$ 跨过了原函数无定义的点，所得 $-\ln2$ 不能作为原积分的值。

### 例 7 阶乘开方与无界函数的积分和（第 20 页）

<!-- topic: textbook-improper -->

**题目**　求 $\displaystyle\lim_{n\to\infty}\ln\frac{\sqrt[n]{n!}}{n}$。

**答案**　$-1$。

**解析**

1. 取对数把乘积展开，得 $S_n=\frac1n\sum_{k=1}^n\ln(k/n)$。虽然有小区间宽度 $1/n$，但 $\ln x$ 在零点附近无界，需额外证明极限。
2. $\ln x$ 递增，每个右端点的高度不小于这一段的平均高度，因此 $\int_0^1\ln x\,\mathrm dx\le S_n$。第一小段可先从正数截起再取极限。
3. 反过来，末项 $\ln1=0$。把其余 $n-1$ 项看成 $[1/n,1]$ 上的左端点和，有 $S_n\le\int_{1/n}^1\ln x\,\mathrm dx$。
4. 用 $x\ln x-x$ 算两边，得到 $-1\le S_n\le-1+(1+\ln n)/n$。误差趋于零，夹逼即得答案。

### 例 5.9 高斯积分只需判断收敛（第 23 页）

<!-- topic: textbook-improper -->

**题目**　证明 $\displaystyle\int_0^{+\infty}e^{-x^2}\,\mathrm dx$ 收敛。

**答案**　收敛。在 $1$ 处分开，尾部用 $e^{-x}$ 控制。

**解析**

1. 在 $[0,1]$ 上，被积函数连续且不超过 $1$，这段积分有限。
2. 当 $x\ge1$ 时，$x^2\ge x$，取负号再对两边取指数，得到 $0<e^{-x^2}\le e^{-x}$。
3. 从 $1$ 到 $R$ 的积分随 $R$ 增大而增加，但上界为 $\int_1^\infty e^{-x}\,\mathrm dx=e^{-1}$。单调有界，极限存在。这里无需求出原函数。

### 例 2 从立方根读出衰减阶（第 24 页）

<!-- topic: textbook-improper -->

**题目**　判别 $\displaystyle\int_0^{+\infty}\frac{\mathrm dx}{\sqrt[3]{x^4+1}}$ 的敛散性。

**答案**　收敛。无穷远处可与 $x^{-4/3}$ 比较。

**解析**

1. 先看零点。分母在 $x=0$ 为 $1$，所以 $[0,1]$ 上的积分没有瑕点。
2. 当 $x\ge1$ 时，$\sqrt[3]{x^4+1}\ge\sqrt[3]{x^4}=x^{4/3}$。对正数取倒数，不等号反向。
3. 尾部积分至多为 $\int_1^\infty x^{-4/3}\,\mathrm dx=3$。比较只用在尾部，避免引入 $x^{-4/3}$ 在零点的奇性。

### 例 3 反正切趋向非零常数（第 27 页）

<!-- topic: textbook-improper -->

**题目**　判别 $\displaystyle\int_1^{+\infty}\frac{\arctan x}{x}\,\mathrm dx$ 的敛散性。

**答案**　发散至 $+\infty$。

**解析**

1. $\arctan x$ 随 $x$ 增大而趋于 $\pi/2$。猜测被积函数与 $1/x$ 同阶，两者之比正是 $\arctan x$。
2. 给出下界也能直接证明。当 $x\ge1$ 时，$\arctan x\ge\arctan1=\pi/4$，故被积函数至少为 $\pi/(4x)$。
3. 积分到 $R$ 至少得到 $(\pi/4)\ln R$，它趋于正无穷。被积函数趋于零仍不足以保证积分收敛。

### 例 4 分子与分母的幂次相减（第 28 页）

<!-- topic: textbook-improper -->

**题目**　判别 $\displaystyle\int_1^{+\infty}\frac{x^{3/2}}{1+x^3}\,\mathrm dx$ 的敛散性。

**答案**　收敛，比较幂次为 $p=3/2$。

**解析**

1. 分母最高次为 $x^3$。分子除以这一项得到 $x^{3/2-3}=x^{-3/2}$，选它作比较函数。
2. 两者之比为 $x^3/(1+x^3)\to1$，且在 $[1,\infty)$ 上均为正。由极限比较，两积分同敛散。
3. 无穷远处 $3/2>1$，所以收敛。课件末行把分母 $1+x^3$ 误写成了 $1+x^2$。若用后者，被积函数将与 $1/\sqrt{x}$ 同阶，结论恰好相反。

### 例 5 两层等价无穷小（第 30 页）

<!-- topic: textbook-improper -->

**题目**　设 $f(x)=\ln(1+\sin(1/x))$。在 $x\to+\infty$ 时写成 $f(x)\sim\alpha/x^p$，并判别 $\int_1^\infty f(x)\,\mathrm dx$。

**答案**　$\alpha=1,\ p=1$，积分发散。

**解析**

1. 令 $u=1/x$，于是 $u\to0^+$。外层用 $\ln(1+v)/v\to1$，内层用 $\sin u/u\to1$。
2. 把两个比值连起来，有 $\frac{f(x)}{1/x}=\frac{\ln(1+\sin u)}{\sin u}\frac{\sin u}{u}\to1$。
3. $x\ge1$ 时 $0<u\le1$，因而 $f(x)>0$。比较函数 $1/x$ 的积分对数发散，原积分也发散。

### 例 6 指数和余弦的常数项抵消（第 31–32 页）

<!-- topic: textbook-improper -->

**题目**　设 $f(x)=e^{1/x^2}-\cos(1/x)$。求 $x\to+\infty$ 时 $f(x)\sim\alpha/x^p$ 中的 $\alpha,p$，并判断 $\int_1^\infty f(x)\,\mathrm dx$ 是否收敛。

**答案**　$\alpha=3/2,\ p=2$，积分收敛。

**解析**

1. 令 $u=1/x$。两项都趋于 $1$，直接把它们换成 $1$ 会丢掉差的大小。先拆成 $(e^{u^2}-1)+(1-\cos u)$。
2. 当 $u\to0$ 时，$e^{u^2}-1=u^2+o(u^2)$，$1-\cos u=u^2/2+o(u^2)$。相加得到 $\frac32u^2+o(u^2)$。
3. 两项非负，且 $f(x)/x^{-2}\to3/2$。无穷远处 $p=2>1$，由极限比较得收敛。

### 例 5.11 振荡项外有指数衰减（第 34 页）

<!-- topic: textbook-improper -->

**题目**　设 $a>0,\ b\in\mathbb R$，证明 $\displaystyle\int_0^\infty e^{-ax}\cos(bx)\,\mathrm dx$ 收敛。

**答案**　绝对收敛。

**解析**

1. 余弦可能变号。先对整个被积函数取绝对值，可用 $|\cos(bx)|\le1$ 得 $|e^{-ax}\cos(bx)|\le e^{-ax}$。
2. 对任意 $R>0$，$\int_0^R e^{-ax}\,\mathrm dx=(1-e^{-aR})/a$。因为 $a>0$，让 $R\to\infty$ 得到有限值 $1/a$。
3. 由比较法，绝对值的积分收敛，从而原积分收敛。$1/a$ 是估计用的上界，不能直接当作原积分的值。

### 例 1 对数的零点就是瑕点（第 38 页）

<!-- topic: textbook-improper -->

**题目**　判别 $\displaystyle\int_1^3\frac{\mathrm dx}{\ln x}$ 的敛散性，并给出瑕点附近的等价式。

**答案**　在 $1^+$ 处 $\dfrac1{\ln x}\sim\dfrac1{x-1}$，积分发散。

**解析**

1. 在 $(1,3]$ 上 $\ln x>0$，只有左端点 $1$ 需要检查。取 $u=x-1$，此时 $u\to0^+$。
2. 由 $\ln(1+u)\sim u$ 得 $(x-1)/\ln x\to1$。所以比较函数为 $1/(x-1)$，系数和幂次均为 $1$。
3. 截到 $1+\varepsilon$ 时，比较积分为 $\ln2-\ln\varepsilon\to+\infty$。原积分同样发散。

### 例 5.12（2） 分子也趋零时重算幂次（第 39 页）

<!-- topic: textbook-improper -->

**题目**　判别 $\displaystyle\int_0^1\frac{\sin x}{x^{3/2}}\,\mathrm dx$ 的敛散性。

**答案**　收敛。在 $0^+$ 处等价于 $x^{-1/2}$。

**解析**

1. 分母趋于零，但分子也趋于零。将 $x^{3/2}$ 拆成 $x\sqrt x$，得到 $(\sin x/x)\cdot x^{-1/2}$。
2. 由 $\sin x/x\to1$，比较系数为 $1$，有效幂次为 $3/2-1=1/2$。
3. 在 $(0,1]$ 上两函数均为正，而 $\int_0^1x^{-1/2}\,\mathrm dx=2$，故原积分收敛。只看分母的 $3/2$ 会误判。

### 例 5.12（1） 第二个根式何时也变成零（第 40 页）

<!-- topic: textbook-improper -->

**题目**　对实参数 $k$，讨论 $\displaystyle\int_0^1\frac{\mathrm dx}{\sqrt{(1-x^2)(1-k^2x^2)}}$ 的实数范围与敛散性。

**答案**　$|k|<1$ 时收敛，$|k|=1$ 时发散，$|k|>1$ 时原式在部分区间没有实数意义。

**解析**

1. 从 $1-x^2=(1-x)(1+x)$ 入手。若 $|k|<1$，第二个因子在 $x\to1^-$ 时趋于正常数 $1-k^2$。被积函数等价于 $1/\sqrt{2(1-k^2)(1-x)}$，端点幂次 $1/2<1$。
2. 若 $|k|=1$，两个因子完全相同。分母化为 $1-x^2$，被积函数等价于 $1/[2(1-x)]$，临界幂次为 $1$，发散。
3. 若 $|k|>1$，在 $1/|k|<x<1$ 上一个因子为正、另一个为负，根号内为负。课件的收敛结论需要补上 $|k|<1$ 这个条件。

### 例 2 有限瑕点与无穷远同时出现（第 41–42 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\displaystyle\int_1^\infty\frac{\mathrm dx}{x\sqrt{x^2-1}}$ 的敛散性。

**答案**　两段均收敛，积分值为 $\pi/2$。

**解析**

1. 在 $2$ 处分开。左段令 $x\to1^+$，用 $x^2-1=(x-1)(x+1)$ 得被积函数等价于 $1/\sqrt{2(x-1)}$。有限端点的幂次 $1/2<1$。
2. 右段令 $x\to\infty$。从根号提出 $x$，得到 $1/[x^2\sqrt{1-1/x^2}]\sim1/x^2$。无穷远的幂次 $2>1$。
3. 若要求值，在截断区间令 $x=\sec t$，$0<t<\pi/2$。此时 $\mathrm dx=\sec t\tan t\,\mathrm dt$，根号为 $\tan t$，约去后只剩 $\mathrm dt$。两端分别趋于 $0$ 和 $\pi/2$，故积分为 $\pi/2$。

### 例 3 无穷次变号也能绝对收敛（第 44 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\displaystyle\int_0^1\frac{\sin(1/x)}{\sqrt x}\,\mathrm dx$ 的敛散性。

**答案**　绝对收敛。

**解析**

1. $x\to0^+$ 时，$1/x$ 趋于无穷，$\sin(1/x)$ 不断变号。此时不能用只在自变量趋于零时成立的 $\sin u\sim u$。
2. 取绝对值后 $0\le|\sin(1/x)|/\sqrt x\le1/\sqrt x$。右侧的积分从 $\varepsilon$ 到 $1$ 等于 $2(1-\sqrt\varepsilon)$，极限是 $2$。
3. 比较法给出绝对值积分收敛，因此原积分也收敛。这个方法不需要追踪每次振荡的正负。

<a id="integral-practice"></a>

## 一元积分学习题课(1).pdf｜从选方法到写出完整过程

例 1–7 侧重换元、分部与对称。例 8–13 把积分与求导、极限和中值定理连起来。例 14–16 处理反常积分与长区间平均值。

### 例 1 平方根和分母的平方同时出现（第 2 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\displaystyle\int\frac{\mathrm dx}{x^2\sqrt{1+x^2}}$。

**答案**　$-\dfrac{\sqrt{1+x^2}}{x}+C$，$x\ne0$。

**解析**

1. 看到 $1+x^2$，取 $x=\tan t$，限制 $-\pi/2<t<\pi/2$ 让 $\sec t>0$。于是根号等于 $\sec t$，$\mathrm dx=\sec^2t\,\mathrm dt$。
2. 化简得 $\int\frac{\sec t}{\tan^2t}\,\mathrm dt=\int\frac{\cos t}{\sin^2t}\,\mathrm dt$。令 $u=\sin t$，得到 $\int u^{-2}\,\mathrm du=-1/u+C$。
3. 由 $\sin t=\tan t/\sec t=x/\sqrt{1+x^2}$ 换回 $x$。在零点两侧分别求原函数，不能跨过零点。

### 例 2 反正切与负二次幂分部（第 2–3 页）

<!-- topic: textbook-parts -->

**题目**　求 $\displaystyle\int\frac{\arctan x}{x^2}\,\mathrm dx$。

**答案**　$-\dfrac{\arctan x}{x}+\ln|x|-\dfrac12\ln(1+x^2)+C$，$x\ne0$。

**解析**

1. 反正切求导后变成有理式，取 $u=\arctan x$，$\mathrm dv=x^{-2}\,\mathrm dx$，则 $v=-1/x$。
2. 按 $uv-\int v\,\mathrm du$，原式等于 $-\arctan x/x+\int\frac{\mathrm dx}{x(1+x^2)}$。此处两个负号相消。
3. 拆成 $\frac1{x(1+x^2)}=\frac1x-\frac{x}{1+x^2}$。第一项积分为 $\ln|x|$，第二项用 $1+x^2$ 的导数 $2x$ 凑微分，得到 $\frac12\ln(1+x^2)$。

### 例 3 三次和分解后配方（第 3 页）

<!-- topic: textbook-substitution -->

**题目**　求 $\displaystyle\int\frac{\mathrm dx}{x^3+1}$。

**答案**　$\dfrac13\ln|x+1|-\dfrac16\ln(x^2-x+1)+\dfrac1{\sqrt3}\arctan\dfrac{2x-1}{\sqrt3}+C$，$x\ne-1$。

**解析**

1. 令 $D=x^2-x+1$，则 $x^3+1=(x+1)D$。设原分式为 $A/(x+1)+(Bx+C_0)/D$，通分得 $1=AD+(Bx+C_0)(x+1)$。
2. 取 $x=-1$ 得 $A=1/3$。比较二次项和常数项得 $A+B=0,\ A+C_0=1$，故 $B=-1/3,\ C_0=2/3$。
3. 把 $(-x+2)/3$ 拆成 $-(2x-1)/6+1/2$。前一项除以 $D$ 后积分为 $-\ln D/6$，因为 $D'=2x-1$。
4. 最后 $D=(x-1/2)^2+3/4$。取 $u=(2x-1)/\sqrt3$，则 $\frac12\int\mathrm dx/D=\frac1{\sqrt3}\int\mathrm du/(1+u^2)$。合并三项即得答案。

### 例 4 分子拆成分母与导数（第 3–4 页）

<!-- reuse: workbook-3-3-a-9-14 -->

**题目**　求 $\int\frac{\sin x}{\sin x+\cos x}\,dx$。

**答案**　$\frac12(x-\ln|\sin x+\cos x|)+C$。

**解析**

1. 记原积分为 $I$，把分子改为 $\cos x$ 后的积分记为 $J$。二者相加，分子恰等于分母，故 $I+J=x+C_1$。
2. 计算 $J-I$ 时，分子 $\cos x-\sin x$ 恰好是分母的导数。于是 $J-I=\ln|\sin x+\cos x|+C_2$。
3. 两式相减消去 $J$，再除以 $2$。还可对照[习题 3.3（A）9（14）的直接拆分法](chapter-3-exercises.md#workbook-3-3-a-9-14)。

### 例 5 奇偶性与三角幂递推（第 4 页）

<!-- topic: textbook-parts -->

**题目**　计算 $\displaystyle\int_{-1}^1(\sin x+x^4)\sqrt{1-x^2}\,\mathrm dx$。

**答案**　$\pi/16$。

**解析**

1. 根号是偶函数。它乘 $\sin x$ 是奇函数，在对称区间积分为零。另一项为偶函数，原式变成 $2\int_0^1x^4\sqrt{1-x^2}\,\mathrm dx$。
2. 令 $x=\sin t$，$0\le t\le\pi/2$。根号和 $\mathrm dx$ 各贡献一个 $\cos t$，所以得到 $2\int_0^{\pi/2}\sin^4t(1-\sin^2t)\,\mathrm dt=2(I_4-I_6)$，其中 $I_m=\int_0^{\pi/2}\sin^m t\,\mathrm dt$。
3. 对 $m\ge2$，留出 $\sin t\,\mathrm dt=-\mathrm d(\cos t)$ 做分部，边界项为零，得 $I_m=(m-1)(I_{m-2}-I_m)$，即 $I_m=(m-1)I_{m-2}/m$。
4. 从 $I_0=\pi/2$ 依次得到 $I_2=\pi/4,\ I_4=3\pi/16,\ I_6=5\pi/32$，故原式为 $2(6-5)\pi/32=\pi/16$。

### 例 6 余角让两个分式相加为一（第 5 页）

<!-- topic: textbook-substitution -->

**题目**　计算 $\displaystyle I=\int_0^{\pi/2}\frac{\mathrm dx}{1+(\tan x)^{\sqrt2}}$。

**答案**　$\pi/4$。

**解析**

1. 当 $x\to\pi/2^-$ 时，整个分式趋于零，可以在端点补值。看到 $[0,\pi/2]$ 和正切，试用余角让正切变倒数。
2. 令 $x=\pi/2-t$，调换上下限后，分式变成 $\frac1{1+(\cot t)^{\sqrt2}}=\frac{(\tan t)^{\sqrt2}}{1+(\tan t)^{\sqrt2}}$。
3. 把两次表达式的积分变量都写成 $t$，相加得 $2I=\int_0^{\pi/2}1\,\mathrm dt=\pi/2$。最后除以 $2$。指数无需具体计算。

### 例 7 先用正切换元再关于中点配对（第 6 页）

<!-- topic: textbook-substitution -->

**题目**　计算 $\displaystyle I=\int_0^1\frac{\ln(1+x)}{1+x^2}\,\mathrm dx$。

**答案**　$\dfrac{\pi\ln2}{8}$。

**解析**

1. 分母提示取 $t=\arctan x$，于是 $\mathrm dt=\mathrm dx/(1+x^2)$，$I=\int_0^{\pi/4}\ln(1+\tan t)\,\mathrm dt$。
2. 再令 $t=\pi/4-u$。由正切差角公式，$1+\tan(\pi/4-u)=1+\frac{1-\tan u}{1+\tan u}=\frac2{1+\tan u}$。
3. 所以 $I=\int_0^{\pi/4}[\ln2-\ln(1+\tan u)]\,\mathrm du=(\pi/4)\ln2-I$。移项得到 $2I=(\pi/4)\ln2$。

### 例 8 换掉被积函数里的外部变量（第 7 页）

<!-- topic: variable-integral-derivative -->

**题目**　设 $f$ 连续，$F(x)=\displaystyle\int_0^x t f(x^2-t^2)\,\mathrm dt$，求 $F'(x)$。

**答案**　$F'(x)=xf(x^2)$。

**解析**

1. 积分上限和被积函数里都有 $x$，题目只给 $f$ 连续，先用换元把 $x$ 移到积分限。
2. 固定 $x$，设 $u=x^2-t^2$，则 $t\,\mathrm dt=-\mathrm du/2$。当 $t=0$ 时 $u=x^2$，当 $t=x$ 时 $u=0$。所以 $F(x)=\frac12\int_0^{x^2}f(u)\,\mathrm du$。
3. 用微积分基本定理和链式法则，得 $F'(x)=\frac12 f(x^2)\cdot2x$。直接把 $t=x$ 代入原被积函数会漏掉内部 $x$ 的影响。

### 例 9 两个短区间积分的比值（第 7–8 页）

<!-- topic: variable-integral-applications -->

**题目**　设 $f$ 在零点附近连续，$f(0)\ne0$。求 $\displaystyle\lim_{x\to0}\frac{\int_0^x(x-t)f(t)\,\mathrm dt}{x\int_0^x f(x-t)\,\mathrm dt}$。

**答案**　$\dfrac12$。

**解析**

1. 分母令 $u=x-t$，得到 $x\int_0^x f(u)\,\mathrm du$。分子分母都随 $x$ 变小，把区间统一缩到 $[0,1]$ 可以看清各自含几个 $x$。
2. 分子令 $t=xs$，分母令 $u=xs$。分子为 $x^2\int_0^1(1-s)f(xs)\,\mathrm ds$，分母为 $x^2\int_0^1 f(xs)\,\mathrm ds$。即使 $x<0$，微分里的 $x$ 也已经计入方向。
3. 约掉 $x^2$。因为 $|xs|\le|x|$，连续性保证整个区间上 $f(xs)$ 与 $f(0)$ 的最大差趋于零。两积分的极限分别为 $f(0)\int_0^1(1-s)\,\mathrm ds=f(0)/2$ 和 $f(0)$。
4. 分母极限非零，故可相除。若没有 $f(0)\ne0$，这一步就没有保证。

**习题课的另一种解法**　令 $A(x)=\int_0^x f(t)\,\mathrm dt$。分子写成 $xA(x)-\int_0^x tf(t)\,\mathrm dt$，求导得到 $A(x)$，分母 $xA(x)$ 求导得到 $A(x)+xf(x)$。由积分中值定理 $A(x)=xf(\xi_x)$，其中 $\xi_x$ 介于 $0$ 与 $x$ 之间。因为 $f(\xi_x)+f(x)\to2f(0)\ne0$，分母的导数在去心邻域内非零。对原来的 $0/0$ 型极限用洛必达法则，所得比值为 $f(\xi_x)/(f(\xi_x)+f(x))\to1/2$。

### 例 10 外层分部消去内层积分（第 8 页）

<!-- topic: variable-integral-applications -->

**题目**　设 $f(x)=\displaystyle\int_1^{x^2}\frac{\sin t}{t}\,\mathrm dt$，求 $\displaystyle\int_0^1xf(x)\,\mathrm dx$。

**答案**　$\dfrac{\cos1-1}{2}$。

**解析**

1. 先在 $t=0$ 处把 $\sin t/t$ 补为 $1$。于是 $f$ 连续，且 $x>0$ 时 $f'(x)=2x\sin(x^2)/x^2=2\sin(x^2)/x$。
2. 对外层积分作分部，取 $\mathrm dv=x\,\mathrm dx$，得到 $[x^2f(x)/2]_0^1-\frac12\int_0^1x^2f'(x)\,\mathrm dx$。因 $f(1)=0$ 且 $f(0)$ 有限，边界项两端都为零。
3. 代入导数后只剩 $-\int_0^1 x\sin(x^2)\,\mathrm dx$。取 $u=x^2$ 得 $-\frac12\int_0^1\sin u\,\mathrm du=(\cos1-1)/2$。原内积分上限较小，结果为负与题意相符。

### 例 11 分子固定为 n 的黎曼和（第 9 页）

<!-- reuse: exam-example-3-1-3 -->

**题目**　求 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^n\frac{n}{n^2+k^2}$。

**答案**　$\dfrac{\pi}{4}$。

**解析**

1. 把分子分母同除以 $n^2$，一项就变成 $\frac1n\cdot\frac1{1+(k/n)^2}$。
2. 把 $[0,1]$ 等分成 $n$ 段，宽度是 $1/n$，右端点是 $k/n$。令 $f(x)=1/(1+x^2)$，前式正是宽度乘 $f(k/n)$。
3. $f$ 连续，故和的极限为 $\int_0^1\mathrm dx/(1+x^2)=[\arctan x]_0^1=\pi/4$。对照[真题 3.1.1 与 3.1.3](calculus-exam-review-notes.md#riemann-sum-exams)，分子是 $k$ 时换元后才会多出 $x$。

### 例 12 系数三恰好是区间长度的倒数（第 9–10 页）

<!-- topic: integral-properties -->

**题目**　设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $3\int_{2/3}^1 f(x)\,\mathrm dx=f(0)$。证明存在 $\xi\in(0,1)$ 使 $f'(\xi)=0$。

**答案**　结论成立，可在 $0$ 与某个 $\eta\in[2/3,1]$ 之间找到 $\xi$。

**解析**

1. 要使导数为零，罗尔定理需要两个函数值相等的点。已知其中一个值是 $f(0)$，从积分中寻找第二个点。
2. 区间长度为 $1-2/3=1/3$。由积分中值定理，存在 $\eta\in[2/3,1]$ 使 $3\int_{2/3}^1 f(x)\,\mathrm dx=3(1/3)f(\eta)=f(\eta)$。故 $f(0)=f(\eta)$。
3. 因 $\eta\ge2/3>0$，两点确实不同。$f$ 在 $[0,\eta]$ 连续、内部可导，由罗尔定理存在 $\xi\in(0,\eta)$ 使 $f'(\xi)=0$。这也是真题 3.1.22 取 $a=1$ 的情形。

### 例 13 导数上界给出三角形面积（第 10 页）

<!-- topic: integral-properties -->

**题目**　设 $f$ 在 $[0,1]$ 上有连续导数，$f(0)=0$ 且 $|f'(x)|\le M$。证明 $\left|\int_0^1 f(x)\,\mathrm dx\right|\le M/2$。

**答案**　上界为 $M/2$，取 $f(x)=Mx$ 可达等号。

**解析**

1. 固定 $0<x\le1$。由拉格朗日中值定理，存在 $\xi_x\in(0,x)$ 使 $f(x)-f(0)=xf'(\xi_x)$。
2. 用 $f(0)=0$ 得 $|f(x)|\le Mx$，在 $x=0$ 也成立。保留 $x$ 很重要，直接放宽为 $M$ 会丢掉系数 $1/2$。
3. 先用积分的三角不等式，再用大小关系，得到 $\left|\int_0^1 f(x)\,\mathrm dx\right|\le\int_0^1|f(x)|\,\mathrm dx\le\int_0^1 Mx\,\mathrm dx=M/2$。最后一步也可看成底为 $1$、高为 $M$ 的三角形面积。

### 例 14 倒代换让参数消失（第 10–11 页）

<!-- topic: textbook-improper -->

**题目**　对任意实数 $\alpha$，计算 $\displaystyle I=\int_0^\infty\frac{\mathrm dx}{(1+x^2)(1+x^\alpha)}$。

**答案**　$I=\pi/4$，与 $\alpha$ 无关。

**解析**

1. 对每个 $x>0$，被积函数为正且不超过 $1/(1+x^2)$。这个上界在零点附近有界，在无穷远可积，所以倒代换前已经确认两端收敛。
2. 在 $[\varepsilon,R]$ 上取 $x=1/t$。$\mathrm dx=-\mathrm dt/t^2$ 中的 $t^2$ 与 $1+1/t^2$ 的分母相消。交换积分限得从 $1/R$ 积到 $1/\varepsilon$。
3. 两端取极限，用 $1/(1+t^{-\alpha})=t^\alpha/(1+t^\alpha)$ 得 $I=\int_0^\infty\frac{t^\alpha\,\mathrm dt}{(1+t^2)(1+t^\alpha)}$。
4. 和原式相加，分子变为 $1+t^\alpha$，约去后 $2I=\int_0^\infty\frac{\mathrm dt}{1+t^2}=\pi/2$。这与例 6 的配对思路相同。

### 例 15 两个根式反常积分（第 11–12 页）

<!-- topic: textbook-improper -->

**题目**　分别计算（1）$\displaystyle\int_0^\infty\frac{\mathrm dx}{\sqrt x(1+x)}$ 和（2）$\displaystyle\int_0^1\frac{\ln x}{\sqrt x}\,\mathrm dx$。

**答案**　（1）$\pi$。　（2）$-4$。

**解析**

1. 两题都有 $\mathrm dx/\sqrt x$，令 $x=t^2$、$t>0$ 后它变成 $2\,\mathrm dt$。先在正的有限截断区间换元，再取极限。
2. 第（1）题从 $\varepsilon$ 积到 $R$ 得 $2\int_{\sqrt\varepsilon}^{\sqrt R}\frac{\mathrm dt}{1+t^2}=2[\arctan t]_{\sqrt\varepsilon}^{\sqrt R}$。下端趋于零、上端趋于无穷，结果为 $2(\pi/2-0)=\pi$。
3. 第（2）题从 $\varepsilon$ 积到 $1$，由 $\ln(t^2)=2\ln t$ 得 $4\int_{\sqrt\varepsilon}^1\ln t\,\mathrm dt=4[t\ln t-t]_{\sqrt\varepsilon}^1$。
4. 因 $t\ln t\to0$，下端贡献为零，上端为 $-4$。两个系数 $2$ 分别来自换元后的微分和对数。

**第（2）题也可直接分部。**　由 $\mathrm dx/\sqrt x=2\,\mathrm d\sqrt x$，截断积分等于 $[2\sqrt x\ln x]_\varepsilon^1-2\int_\varepsilon^1\mathrm dx/\sqrt x$。令 $\varepsilon\to0^+$，边界项为零，后一项给出 $-2\cdot2=-4$。

### 例 16 长区间平均值等于一周期平均值（第 12–13 页）

<!-- topic: integral-properties -->

**题目**　设 $f$ 是以 $T>0$ 为周期的非负连续函数，证明 $\displaystyle\lim_{x\to+\infty}\frac1x\int_0^x f(t)\,\mathrm dt=\frac1T\int_0^T f(t)\,\mathrm dt$。

**答案**　极限等于一周期的积分除以周期长度。

**解析**

1. 若只有整周期，面积和长度会同时乘上周期数。但一般的 $x$ 还多出一截。写 $x=nT+r$，其中 $n=\lfloor x/T\rfloor$，$0\le r<T$。
2. 记 $A=\int_0^T f(t)\,\mathrm dt$。逐段平移整周期，得 $\int_0^x f(t)\,\mathrm dt=nA+\int_0^r f(t)\,\mathrm dt$。
3. 因 $f\ge0$，余段积分在 $0$ 和 $A$ 之间，除以 $x$ 后不超过 $A/x\to0$。同时 $nA/x=(A/T)(1-r/x)\to A/T$。
4. 两项相加即证。只取 $x=nT$ 只能说明一列特殊端点的极限，估计余段后才覆盖任意 $x\to+\infty$。

<a id="areas-volumes"></a>

## 第三章习题(3).pdf · 3.4｜习题 3.4

[回看习题 3.4的解题方法](calculus-exam-review-notes.md#textbook-integral-apps)

### 1（4） 横切两条指数曲线（第 85 页）

<!-- topic: textbook-integral-apps -->

**题目**　求 $y=e^x,y=e^{2x},y=2$ 围成的面积。

**答案**　$\ln2-\frac12$。

**解析**

1. 两指数曲线交于 $(0,1)$。对 $1\le y\le2$，横条左端为 $\frac12\ln y$，右端为 $\ln y$。

2. 面积为 $\frac12\int_1^2\ln y\,\mathrm dy=\frac12[y\ln y-y]_1^2$。横切可避免按交点分成两个竖切积分。

### 1（6） 直角坐标双叶面积（第 86 页）

<!-- reuse: final-textbook-integral-apps-3-4-1a -->

**题目**　求曲线 $y^2=x^2-x^4$ 所围图形的面积。

**答案**　$\dfrac43$。

**解析**

1. 实数点要求 $\lvert x\rvert\le1$。两轴都是对称轴，第一象限的上边界是 $y=x\sqrt{1-x^2}$。
2. 只积第一象限，令 $u=1-x^2$，得 $\int_0^1x\sqrt{1-x^2}\,dx=\frac12\int_0^1u^{1/2}du=1/3$。
3. 乘 $4$ 计入上下两支及左右两叶。

### 1（7） 极坐标双纽线（第 87 页）

<!-- topic: textbook-integral-apps -->

**题目**　求 $\rho^2=4\sin2\theta$ 围成的总面积。

**答案**　$4$。

**解析**

1. 极径平方非负。第一叶取 $0\le\theta\le\pi/2$，另一叶由中心对称得到。

2. 一叶面积 $\frac12\int_0^{\pi/2}4\sin2\theta\,\mathrm d\theta=2$。乘二得到总面积。

### 2（9） 摆线一拱面积（第 88–89 页）

<!-- reuse: final-textbook-integral-apps-3-4-1b -->

**题目**　设 $a>0$，$x=a(t-\sin t)$，$y=a(1-\cos t)$，$0\le t\le2\pi$。求一拱与横轴围成的面积。

**答案**　$3\pi a^2$。

**解析**

1. $dx=a(1-\cos t)\,dt$，且 $x$ 单调不减。故 $S=\int y\,dx=a^2\int_0^{2\pi}(1-\cos t)^2dt$。
2. 常数项积分为 $2\pi$，余弦项为零，平方项用 $\cos^2t=(1+\cos2t)/2$ 得 $\pi$。
3. 若绕纵轴转一周，区域关于 $x=\pi a$ 对称，壳法给 $V=2\pi\cdot\pi a\cdot S=6\pi^3a^3$。

### 1（10） 圆与星形线之间的面积（第 90–92 页）

<!-- topic: textbook-integral-apps -->

**题目**　设 $a>0$。求圆 $x^2+y^2=a^2$ 内、星形线 $x=a\cos^3t,y=a\sin^3t$ 外的面积。

**答案**　$5\pi a^2/8$。

**解析**

1. 第一象限 $t$ 从 $0$ 增至 $\pi/2$ 时 $x$ 递减，故星形线总面积为 $-4\int y\,\mathrm dx=12a^2\int_0^{\pi/2}\sin^4t\cos^2t\,\mathrm dt$。

2. 把积分写成四次与六次正弦积分之差，得 $3\pi/16-5\pi/32=\pi/32$。用圆面积减去 $3\pi a^2/8$。

### 2（3） 圆盘绕外部直线（第 93–94 页）

<!-- topic: textbook-integral-apps -->

**题目**　圆盘 $x^2+y^2\le a^2$ 绕 $x=-b$ 旋转一周，$b>a>0$。求体积。

**答案**　$2\pi^2a^2b$。

**解析**

1. 横切，令 $s=\sqrt{a^2-y^2}$，圆环的外、内半径分别是 $b+s,b-s$。

2. 截面积为 $4\pi bs$。从 $-a$ 到 $a$ 积分，利用 $\int_{-a}^a s\,\mathrm dy=\pi a^2/2$ 得结果。

### 2（4） 心形线扇区绕横轴（第 95–96 页）

<!-- topic: textbook-integral-apps -->

**题目**　由 $\rho=4(1+\cos\theta)$ 与射线 $\theta=0,\pi/2$ 围成的第一象限区域绕横轴旋转一周。求体积。

**答案**　$160\pi$。

**解析**

1. 面积元 $r\,\mathrm dr\,\mathrm d\theta$ 距轴 $r\sin\theta$，乘周长后对 $r$ 从 $0$ 积到 $\rho$。

2. 得 $\frac{128\pi}{3}\int_0^{\pi/2}(1+\cos\theta)^3\sin\theta\,\mathrm d\theta$。令 $u=1+\cos\theta$，余下 $\int_1^2u^3\,\mathrm du=15/4$。

### 2（5） 摆线绕两轴对照（第 97–99 页）

<!-- topic: textbook-integral-apps -->

**题目**　设 $a>0,x=a(t-\sin t),y=a(1-\cos t)$，$0\le t\le2\pi$。一拱与横轴围成的区域分别绕两坐标轴旋转一周，求体积。

**答案**　$V_x=5\pi^2a^3$，$V_y=6\pi^3a^3$。

**解析**

1. 绕横轴用圆盘，$V_x=\pi\int y^2\,\mathrm dx=\pi a^3\int_0^{2\pi}(1-\cos t)^3\,\mathrm dt$。奇次余弦积分为零，余下 $2\pi+3\pi$。

2. 绕纵轴用柱壳，$V_y=2\pi\int xy\,\mathrm dx$。关于 $x=\pi a$ 对称，两边配对使平均半径为 $\pi a$。

3. 一拱面积 $\int y\,\mathrm dx=3\pi a^2$，乘 $2\pi\cdot\pi a$ 即得。两问都要带上 $\mathrm dx=a(1-\cos t)\,\mathrm dt$。

### 3 同一底面三种截面（第 100–101 页）

<!-- topic: textbook-integral-apps -->

**题目**　底面由 $y=x^2,y=1$ 围成。垂直于纵轴的截面分别以底面弦为边作正方形、正三角形，或为直径作半圆。分别求体积。

**答案**　依次为 $2,\sqrt3/2,\pi/4$。

**解析**

1. 高度 $y$ 处弦长 $s=2\sqrt y$。三种面积为 $s^2,\sqrt3 s^2/4,\pi s^2/8$。

2. 逐一代入 $s^2=4y$，从 $0$ 到 $1$ 积分。半圆要先把直径除以二。

### 1 B 组 · 柱壳公式（第 102 页）

<!-- topic: textbook-integral-apps -->

**题目**　连续函数 $f\ge0$，$0\le a<b$。推导 $y=f(x)$ 与横轴及 $x=a,b$ 所围区域绕纵轴旋转的体积公式。

**答案**　$V=2\pi\int_a^b xf(x)\,\mathrm dx$。

**解析**

1. 把区间分成小段 $[x_i,x_{i+1}]$，用高 $f(\xi_i)$ 的矩形近似。转一周得到体积 $\pi(x_{i+1}^2-x_i^2)f(\xi_i)$。

2. 平方差展开后求和，令最大宽度趋零。若区域跨过纵轴，应先按半径合并重叠部分，避免重复计量。

<a id="improper-tests"></a>

## 第三章习题(3).pdf · 3.5｜习题 3.5

[回看习题 3.5的解题方法](calculus-exam-review-notes.md#textbook-improper)

### 1（3） 根号指数衰减（第 103 页）

<!-- topic: textbook-improper -->

**题目**　求 $\int_0^\infty e^{-\sqrt x}\,\mathrm dx$。

**答案**　$2$。

**解析**

1. 截到 $R$ 后令 $t=\sqrt x$，得 $2\int_0^{\sqrt R}te^{-t}\,\mathrm dt$。

2. 分部积分得 $2[1-(1+\sqrt R)e^{-\sqrt R}]$，令 $R\to\infty$。

### 1（6） 奇函数与主值（第 104 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_{-\infty}^\infty x/\sqrt{1+x^2}\,\mathrm dx$ 的敛散性。

**答案**　发散，对称主值为 $0$。

**解析**

1. 原函数为 $\sqrt{1+x^2}$。从零到 $R$ 的积分趋于正无穷，从 $-R$ 到零则趋于负无穷。

2. 两端必须独立收敛。对称截断所得的零只说明主值存在。

### 2（1） 端点根式的换元（第 105 页）

<!-- reuse: final-textbook-improper-3-5-20 -->

**题目**　计算 $\displaystyle\int_{0}^{1} x(1-x^2)^{-1/2}\,\mathrm{d}x$。

**答案**　$1$。

**解析**

1. 令 $u=1-x^2$，则 $du=-2x\,dx$，分子正好给出微分。
2. 原式为 $\frac12\int_0^1u^{-1/2}\,du=[\sqrt u]_0^1=1$。

### 2（5） 两端同时无界（第 106–108 页）

<!-- topic: textbook-improper -->

**题目**　设 $a<b$，求 $\int_a^b\frac{\mathrm dx}{\sqrt{(x-a)(b-x)}}$。

**答案**　$\pi$。

**解析**

1. 在中点拆开，两端分别与距离的负二分之一次幂同阶，均可积。

2. 令 $x=a+(b-a)\sin^2t$，两段分别对应 $[0,\pi/4]$ 与 $[\pi/4,\pi/2]$，被积式化为 $2\,\mathrm dt$，各贡献 $\pi/2$。

### 2（8） 内部对数奇点（第 109–110 页）

<!-- topic: textbook-improper -->

**题目**　求 $\int_1^3\ln\sqrt{\frac{\pi}{|2-x|}}\,\mathrm dx$。

**答案**　$\ln\pi+1$。

**解析**

1. 在 $2$ 处分开，左右分别令 $t=2-x,x-2$。两段相同，各为 $\frac12\int_0^1(\ln\pi-\ln t)\,\mathrm dt$。

2. 由 $t\ln t\to0$ 得 $\int_0^1\ln t\,\mathrm dt=-1$，再把两段相加。

### 3（2） 根式换元兼顾无穷端（第 111–112 页）

<!-- topic: textbook-improper -->

**题目**　求 $\int_1^\infty\frac{\mathrm dx}{x\sqrt{x-1}}$。

**答案**　$\pi$。

**解析**

1. 在 $2$ 处分开，两段各令 $t=\sqrt{x-1}$。由 $x=1+t^2$ 得 $2\,\mathrm dt/(1+t^2)$。

2. 原函数 $2\arctan t$ 在 $0,1,+\infty$ 处的极限为 $0,\pi/2,\pi$。两段均收敛。

### 4 对数幂的临界指数（第 113–114 页）

<!-- topic: textbook-improper -->

**题目**　讨论 $\int_e^\infty\frac{\mathrm dx}{x(\ln x)^k}$ 的敛散性，并在收敛时求值。

**答案**　仅 $k>1$ 收敛，值为 $1/(k-1)$。

**解析**

1. 令 $t=\ln x$，得到 $\int_1^\infty t^{-k}\,\mathrm dt$。$k=1$ 时原函数为 $\ln t$，发散。

2. 其余情形截到 $T$ 得 $(T^{1-k}-1)/(1-k)$。$k<1$ 时发散，$k>1$ 时上限项趋零。课件结果符号有误，正积分必须取正值。

### 5（1） 有理函数的尾部（第 115 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_0^\infty\frac{x}{x^3+x^2+1}\,\mathrm dx$ 的敛散性。

**答案**　收敛。

**解析**

1. 分母在非负半轴不为零，$[0,1]$ 上连续。

2. 当 $x\ge1$ 时介于 $0$ 与 $1/x^2$ 之间，比较即可。

### 5（2） 尾部收敛仍须查零点（第 116 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_0^\infty\frac{\mathrm dx}{x\sqrt{x+1}}$ 的敛散性。

**答案**　发散，问题出在 $0^+$。

**解析**

1. 在 $1$ 处分开。无穷端与 $x^{-3/2}$ 等价，尾部收敛。

2. 当 $0<x\le1$ 时被积函数至少为 $1/(\sqrt2 x)$，其积分发散。课件只检查了尾部，不能据此判断全段收敛。

### 5（4） 指数衰减与余弦积分（第 117 页）

<!-- topic: textbook-improper -->

**题目**　设 $k>0$，判断 $\int_0^\infty e^{-kx}\cos x\,\mathrm dx$ 的敛散性并求值。

**答案**　绝对收敛，值为 $k/(1+k^2)$。

**解析**

1. 绝对值不超过 $e^{-kx}$，后者积分为 $1/k$。

2. 两次分部或直接求导可验原函数为 $e^{-kx}(\sin x-k\cos x)/(1+k^2)$。上限为零，减去下限即得。

### 6（1） 对数分母的零点（第 118–119 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_0^1\frac{\mathrm dx}{\ln x}$ 的敛散性。

**答案**　发散到 $-\infty$。

**解析**

1. 当 $x\to0^+$ 时被积函数趋零，可以连续延拓。

2. 当 $x\to1^-$ 时 $\ln x\sim x-1$，与 $-1/(1-x)$ 等价，积分向负无穷发散。

### 6（3） 区分两个根式奇点（第 120–121 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_0^1\frac{\mathrm dx}{\sqrt x\sqrt{1-x^2}}$ 的敛散性。

**答案**　收敛。

**解析**

1. 在 $1/2$ 拆分。零点附近与 $x^{-1/2}$ 等价。

2. 在 $1$ 附近用 $1-x^2=(1-x)(1+x)$，被积函数与 $1/\sqrt{2(1-x)}$ 等价。两端幂次均小于 $1$。

### 6（5） 根式的有限端与无穷端（第 122–123 页）

<!-- topic: textbook-improper -->

**题目**　判断 $\int_2^\infty\frac{\mathrm dx}{x^3\sqrt{x^2-3x+2}}$ 的敛散性。

**答案**　收敛。

**解析**

1. 因式分解为 $(x-1)(x-2)$，在 $2^+$ 等价于 $1/(8\sqrt{x-2})$，可积。

2. 无穷端根式与 $x$ 等价，故整体与 $x^{-4}$ 等价，尾部也收敛。

### 2（3） B 组 · 两个三角幂参数（第 124–125 页）

<!-- topic: textbook-improper -->

**题目**　设 $p,q>0$，求 $\int_0^{\pi/2}\frac{\mathrm dx}{\sin^p x\cos^q x}$ 收敛的充要条件。

**答案**　$p<1$ 且 $q<1$。

**解析**

1. 在 $\pi/4$ 分开，左端与 $x^{-p}$ 等价，需 $p<1$。

2. 右端令 $t=\pi/2-x$，与 $t^{-q}$ 等价，需 $q<1$。任一等号都会造成对数发散。

### 2（3） B 组 · 对数与幂的两端约束（第 126–128 页）

<!-- topic: textbook-improper -->

**题目**　设 $\alpha>0$，求 $\int_0^\infty\frac{\ln(1+x)}{x^\alpha}\,\mathrm dx$ 收敛的充要条件。

**答案**　$1<\alpha<2$。

**解析**

1. 零点附近 $\ln(1+x)\sim x$，故需 $1-\alpha>-1$。

2. 在无穷端若 $\alpha\le1$，当 $x$ 足够大时被积函数至少为 $1/x$。

3. 若 $\alpha>1$，取 $\varepsilon=(\alpha-1)/2$。因 $\ln(1+x)=o(x^\varepsilon)$，尾部可用 $x^{-(\alpha+1)/2}$ 控制。两端条件取交集。

<a id="textbook-ode-first"></a>

## 401.pdf｜简单微分方程

[回看简单微分方程的解题方法](calculus-exam-review-notes.md#textbook-ode-first)

### 例 1 由切线斜率定曲线（第 2 页）

<!-- topic: textbook-ode-first -->

**题目**　曲线过 $(1,2)$，在横坐标 $x$ 处切线斜率为 $2x$。求曲线。

**答案**　$y=x^2+1$。

**解析**

1. 由斜率写 $y'=2x$，积分得 $y=x^2+C$。

2. 代入 $y(1)=2$ 得 $C=1$。

### 例 2 列车制动（第 3–4 页）

<!-- topic: textbook-ode-first -->

**题目**　列车初速 $20\,\mathrm{m/s}$，制动加速度 $-0.4\,\mathrm{m/s^2}$。多久停下？

**答案**　$50$ 秒，制动距离 $500$ 米。

**解析**

1. 从制动时刻起算，积分 $v'=-0.4$ 得 $v=20-0.4t$。令 $v=0$ 得 $t=50$。

2. 再由 $s(0)=0$ 积分得 $s=20t-0.2t^2$，代入停止时刻。模型只用到停车为止。

### 例 3 通解之外的常值解（第 10 页）

<!-- topic: textbook-ode-first -->

**题目**　验证 $y=\sin(x+C)$ 满足 $(y')^2+y^2=1$，并检查 $y=\pm1$。

**答案**　正弦族是含一个任意常数的通解，另有两条常值解。

**解析**

1. 求导得 $y'=\cos(x+C)$，平方相加恒为 $1$。

2. 常值解的导数为零，代回也成立。改变相位无法让正弦在整个区间恒为 $1$ 或 $-1$。

### 例 4 法线截点与中点（第 11 页）

<!-- topic: textbook-ode-first -->

**题目**　过曲线上 $P(x,y)$ 的法线交横轴于 $Q$，纵轴平分线段 $PQ$。列微分方程。

**答案**　$yy'+2x=0$。

**解析**

1. 法向量可取 $(-y',1)$，从 $P$ 沿它走参数 $-y$ 到达 $Q=(x+yy',0)$。

2. 中点横坐标为零，故 $x+(x+yy')=0$。向量写法也适用于水平切线。

### 例 1 指数的复合（第 14 页）

<!-- topic: textbook-ode-first -->

**题目**　求 $y'=e^xy$ 的通解。

**答案**　$y=Ce^{e^x}$。

**解析**

1. 在 $y\ne0$ 时积分 $\mathrm dy/y=e^x\,\mathrm dx$，得 $\ln|y|=e^x+C_1$。

2. 指数化并把正负号并入常数，$C=0$ 恢复零解。

### 例 2 识别指数的导数（第 15 页）

<!-- topic: textbook-ode-first -->

**题目**　求 $y'=2xy$ 的通解。

**答案**　$y=Ce^{x^2}$。

**解析**

1. 非零解满足 $(\ln|y|)'=2x$，积分得 $\ln|y|=x^2+C_1$。

2. 直接求导可核对指数的系数，零解也包含在内。

### 例 3 指数项分组（第 16 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(e^{x+y}-e^x)\,\mathrm dx+(e^{x+y}+e^y)\,\mathrm dy=0$。

**答案**　$(e^x+1)(e^y-1)=C$。

**解析**

1. 两项分别提出 $e^x$ 与 $e^y$，剩下 $e^y-1$ 与 $e^x+1$。

2. 左边恰为两因子乘积的全微分。令 $C=0$ 可得 $y=0$，无需除掉这一支。

### 例 4 选取初值所在分支（第 17–18 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(1-y^2)\,\mathrm dx=y(1-x)\,\mathrm dy$，$y(0)=2$。

**答案**　初值附近 $y=\sqrt{1+3(1-x)^2}$。

**解析**

1. 分离得 $\mathrm dx/(1-x)=y\,\mathrm dy/(1-y^2)$，积分得 $\ln|1-y^2|=2\ln|1-x|+C$。

2. 初值确定 $y^2-1=3(1-x)^2$，取正根。化简后可代回原式检查 $x=1$。

### 例 5 先求平方再开根（第 19 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(1+e^x)yy'=e^x$，$y(0)=1$。

**答案**　$y=\sqrt{1+2\ln((1+e^x)/2)}$，取根号内为正且含零点的区间。

**解析**

1. 把 $yy'$ 写成 $(y^2)'/2$，右边为 $\ln(1+e^x)$ 的导数。

2. 从 $0$ 积到 $x$，得 $(y^2-1)/2=\ln(1+e^x)-\ln2$。初值选正号，$y=0$ 不满足原式。

### 例 6 用定积分带入初值（第 22 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=y\ln x$，$y(1)=2$。

**答案**　$y=2e^{x\ln x-x+1}$，$x>0$。

**解析**

1. 在初值附近 $y>0$，分离得 $\ln(y/2)=\int_1^x\ln t\,\mathrm dt$。

2. 代入原函数 $t\ln t-t$，下限贡献 $+1$，指数化即得。

### 例 7 降落伞的终端速度（第 23 页）

<!-- topic: textbook-ode-first -->

**题目**　质量 $m$ 的物体从静止下落，阻力大小为 $kv$，$k>0$。求向下速度。

**答案**　$v=\frac{mg}{k}(1-e^{-kt/m})$。

**解析**

1. 向下为正，$mv'=mg-kv$。令 $w=v-mg/k$，则 $w'=-(k/m)w$。

2. 由 $w(0)=-mg/k$ 得指数衰减项。极限 $mg/k$ 恰使重力与阻力平衡。

### 例 1 常数变易与积分因子（第 28–29 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'-\frac{2y}{x+1}=(x+1)^{5/2}$，$x>-1$。

**答案**　$y=(x+1)^2[C+\frac23(x+1)^{3/2}]$。

**解析**

1. 齐次解为 $C(x+1)^2$。改设 $y=u(x+1)^2$，左边只剩 $(x+1)^2u'$。

2. 积分 $u'=\sqrt{x+1}$。等价地，两边乘 $(x+1)^{-2}$ 就能直接得到 $u'$。

### 例 2 乘积求导逆用（第 30 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $xy'+y=xe^x$。

**答案**　$y=((x-1)e^x+C)/x$，$x\ne0$。

**解析**

1. 左边为 $(xy)'$，分部积分得 $xy=xe^x-e^x+C$。

2. 若要求穿过 $0$，分子必须在 $0$ 为零，故 $C=1$，此时可延拓为 $y(0)=0$。

### 例 3 三角积分因子（第 31–32 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'+y\tan x=\sec x$。

**答案**　$y=\sin x+C\cos x$，在 $\cos x\ne0$ 的各区间成立。

**解析**

1. 乘 $\sec x$ 得 $(y\sec x)'=\sec^2 x$。

2. 积分得 $y\sec x=\tan x+C$。积分因子只需非零，在余弦为负的区间同样成立。

### 例 4 把横坐标当未知函数（第 33 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y\ln y\,\mathrm dx+(x-\ln y)\,\mathrm dy=0$，$y>0$。

**答案**　$x\ln y-\frac12\ln^2y=C$，另注意水平解 $y=1$。

**解析**

1. 整体除以 $y$，得到 $\ln y\,\mathrm dx+x\,\mathrm dy/y=\ln y\,\mathrm dy/y$。

2. 左边为 $\mathrm d(x\ln y)$。积分后若再除以 $\ln y$，须保留 $y=1$ 这一支。

### 例 5 分段激励的衔接（第 34–35 页）

<!-- topic: textbook-ode-first -->

**题目**　$y'+y=f(x)$，$y(0)=0$。在 $0\le x\le1$ 时 $f=2$，之后 $f=0$。求分段求解后连续拼接的函数。

**答案**　前段 $2(1-e^{-x})$，后段 $2(e-1)e^{-x}$。

**解析**

1. 乘 $e^x$，前段积分得 $e^xy=2(e^x-1)$。

2. 后段 $e^xy$ 恒为前段终值 $2(e-1)$。两侧导数相差 $2$，拼接点只要求连续。

### 例 6 函数方程转为初值问题（第 36 页）

<!-- topic: textbook-ode-first -->

**题目**　可导函数满足 $f(x+y)=e^yf(x)+e^xf(y)$，$f'(0)=e$。求 $f$。

**答案**　$f(x)=xe^{x+1}$。

**解析**

1. 令 $x=y=0$ 得 $f(0)=0$。对 $y$ 求导再置零，得 $f'(x)-f(x)=e^{x+1}$。

2. 乘 $e^{-x}$ 得 $(e^{-x}f)'=e$。积分并代初值，代回原等式两边均为 $(x+y)e^{x+y+1}$。

### 例 1 齐次比值代换（第 39 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(xy-x^2)\,\mathrm dy-y^2\,\mathrm dx=0$，$x\ne0$。

**答案**　$ye^{-y/x}=C$，在 $y\ne x$ 的函数分支上取解。

**解析**

1. 令 $u=y/x$，得 $xu'=u/(u-1)$。若 $u\ne0$，积分得 $u-\ln|u|=\ln|x|+C_1$。

2. 合并对数得 $u-\ln|y|=C_1$。改写后 $C=0$ 也包含零解。

### 例 2 比值的微分（第 40 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(x+y\cos(y/x))\,\mathrm dx-x\cos(y/x)\,\mathrm dy=0$，$x\ne0$。

**答案**　$\sin(y/x)=\ln|x|+C$。

**解析**

1. 移项得 $\cos(y/x)(x\,\mathrm dy-y\,\mathrm dx)=x\,\mathrm dx$。

2. 除以 $x^2$ 后左边为 $\mathrm d\sin(y/x)$。取可导分支时避开余弦为零的点。

### 例 3 倒过来作齐次代换（第 41 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(1+2e^{x/y})\,\mathrm dx+2e^{x/y}(1-x/y)\,\mathrm dy=0$，$y\ne0$。

**答案**　$x+2ye^{x/y}=C$。

**解析**

1. 令 $u=x/y$，代入 $\mathrm dx=u\,\mathrm dy+y\,\mathrm du$。

2. 得到 $(u+2e^u)\,\mathrm dy+y(1+2e^u)\,\mathrm du=0$，即 $\mathrm d[y(u+2e^u)]=0$。

### 例 4 乘积代换与伯努利法（第 42–45 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $xy'+y=2\sqrt{xy}$，并检查平方后的符号。

**答案**　在 $x\ne0$ 上，正乘积分支为 $y=(x+C)^2/x$，$x+C>0$。另有零解，可在 $x=-C\ne0$ 处从零解接入。

**解析**

1. 令 $z=xy$，则 $z'=2\sqrt z$。在 $z>0$ 上有 $(\sqrt z)'=1$，因此 $\sqrt z=x+C$。

2. 在 $x>0,y>0$ 时也可令 $v=\sqrt y$，得 $2xv'+v=2\sqrt x$，即 $(\sqrt x\,v)'=1$。

3. 若 $x+C<0$，平方后左边为负而右边为正。零解与正支相接时两侧 $z'$ 均为零。

### 例 2 三次伯努利方程（第 46 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'-xy=-e^{-x^2}y^3$。

**答案**　$y=0$ 或 $y=\pm e^{x^2/2}/\sqrt{2x+C}$，$2x+C>0$。

**解析**

1. 先查零解。其余令 $z=y^{-2}$，乘 $-2y^{-3}$ 得 $z'+2xz=2e^{-x^2}$。

2. 乘 $e^{x^2}$ 后积分得 $ze^{x^2}=2x+C$，还原要取两个符号。

### 例 1 余弦再取倒数（第 47–48 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=(1-x\cos y)\cot y$。

**答案**　$\cos y=1/(x+1+Ce^x)$ 或 $\cos y=0$，须有 $\sin y\ne0$。

**解析**

1. 令 $z=\cos y$，得 $z'=-z+xz^2$。$z=0$ 给出常值解。

2. 其余令 $u=1/z$，得 $u'-u=-x$，积分得 $u=x+1+Ce^x$。有效分支需 $|u|>1$。

### 例 1.9 和式代换与半角公式（第 49 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=\cos(x+y)$。

**答案**　$\tan((x+y)/2)=x+C$，另有 $x+y=(2k+1)\pi$，$k\in\mathbb Z$。

**解析**

1. 令 $u=x+y$，得到 $u'=1+\cos u$。先取右端为零的平衡解。

2. 其余用 $1+\cos u=2\cos^2(u/2)$ 分离，积分得 $\tan(u/2)=x+C$。

### 例 3 对乘积取对数（第 50 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $xy'+y=y\ln(xy)$。

**答案**　$y=e^{Cx}/x$，$x\ne0$。

**解析**

1. 原式要求 $xy>0$。令 $u=\ln(xy)$，则 $u'=(xy)'/(xy)=u/x$。

2. 由 $(u/x)'=0$ 得 $u=Cx$，指数化即得，$C=0$ 也成立。

### 例 4 正弦分离时的直线解（第 51 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $xy'+x+\sin(x+y)=0$，$x\ne0$。

**答案**　$x\tan((x+y)/2)=C$，另有 $x+y=(2k+1)\pi$，$k\in\mathbb Z$。

**解析**

1. 令 $u=x+y$，则 $xu'=-\sin u$，先记下 $u=k\pi$。

2. 非平衡解积分得 $\ln|\tan(u/2)|=-\ln|x|+C_1$。偶数倍的解已由 $C=0$ 包含。

### 例 5 平方和型代换（第 52 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=(x+y)^2$。

**答案**　$y=\tan(x+C)-x$。

**解析**

1. 令 $u=x+y$ 得 $u'=1+u^2$，积分得 $\arctan u=x+C$。

2. 在正切相邻两极点间取解，求导后 $\sec^2(x+C)-1$ 正好是 $u^2$。

### 例 6 配方后凑导数（第 53 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=y^2+2(\sin x-1)y+\sin^2x-2\sin x-\cos x+1$。

**答案**　$y=1-\sin x-1/(x+C)$ 或 $y=1-\sin x$。

**解析**

1. 右边配成 $(y+\sin x-1)^2-\cos x$。令 $u=y+\sin x-1$，得 $u'=u^2$。

2. 零解单列，其余积分得 $-1/u=x+C$，避开分母零点。

### 例 4 平移交点后核对初值（第 59–60 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'=(x+y+4)/(x-y-6)$，按第 59 页取 $y(2)=5$。

**答案**　令 $u=(y+5)/(x-1)$，在初值附近有 $\arctan u-\frac12\ln(1+u^2)=\ln|x-1|+\arctan10-\frac12\ln101$。

**解析**

1. 两直线相交于 $(1,-5)$。令 $X=x-1,Y=y+5$，得 $\mathrm dY/\mathrm dX=(X+Y)/(X-Y)$。

2. 代 $Y=Xu$ 后有 $(1-u)\,\mathrm du/(1+u^2)=\mathrm dX/X$，分别积分。

3. 初始点为 $X=1,u=10$。第 60 页改用了 $y(2)=-5$，此时 $u=0$，才会得到零加法常数。

### 例 1 三次积分的常数（第 62 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'''=\sin x-\cos x$。

**答案**　$y=\cos x+\sin x+C_1x^2/2+C_2x+C_3$。

**解析**

1. 一次积分得 $y''=-\cos x-\sin x+C_1$。

2. 再积得 $y'=-\sin x+\cos x+C_1x+C_2$。最后一次积分时，前两次常数分别产生二次项和一次项。

### 例 2 对数函数逐次积分（第 63 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y'''=\ln x$，$x>0$。

**答案**　$y=x^3\ln x/6-11x^3/36+C_1x^2/2+C_2x+C_3$。

**解析**

1. 分部积分得 $y''=x\ln x-x+C_1$，再积得 $y'=x^2\ln x/2-3x^2/4+C_1x+C_2$。

2. 最后对数项积分贡献 $-x^3/18$，与 $-x^3/4$ 合并得 $-11x^3/36$。

### 例 1 缺函数值的降阶（第 65 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $xy''+y'=4x$。

**答案**　$y=x^2+C_1\ln|x|+C_2$，$x\ne0$。

**解析**

1. 设 $p=y'$，有 $(xp)'=4x$，积分得 $xp=2x^2+C_1$。

2. 再积 $y'=2x+C_1/x$。要延拓到零点必须去掉对数项。

### 例 2 先用导数初值（第 66–67 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $(1+x^2)y''=2xy'$，$y(0)=1$，$y'(0)=3$。

**答案**　$y=1+3x+x^3$。

**解析**

1. 设 $p=y'$，则 $(p/(1+x^2))'=0$。由 $p(0)=3$ 得 $p=3(1+x^2)$。

2. 从零积分，$y(x)-1=3x+x^3$，两个初值分别确定一次常数。

### 例 3 均匀悬索的形状（第 68–71 页）

<!-- topic: textbook-ode-first -->

**题目**　均匀柔索仅受重力，线密度 $\rho$，水平张力 $H$。令 $a=H/(\rho g)$，最低点为 $(0,a)$，求平衡曲线。

**答案**　悬链线 $y=a\cosh(x/a)$。

**解析**

1. 取最低点到右侧任意点的绳段，竖直张力为 $\rho gs$，水平张力为 $H$，故 $y'=s/a$。

2. 用弧长导数得 $ay''=\sqrt{1+(y')^2}$。令 $p=y'$，从 $p(0)=0$ 积分得 $\ln(p+\sqrt{1+p^2})=x/a$。

3. 解出 $p=\sinh(x/a)$，积分并代最低点高度。左侧由对称性得到。

### 例 1 缺自变量与转折点（第 73–74 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $2yy''=1+(y')^2$。

**答案**　$y=1/A+A(x-B)^2/4$，$A\ne0$。

**解析**

1. 在单调段令 $p=y'$，$q=p^2$，有 $y\,\mathrm dq/\mathrm dy=1+q$，故 $1+p^2=Ay$。

2. 代回原式得 $y''=A/2$。配方并用 $1+p^2=Ay$ 定顶点高度，所得曲线在顶点也满足原式。

### 例 2 用指数消去导数平方（第 75–76 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $y''+(y')^2=2e^{-y}$。

**答案**　$y=\ln(x^2+C_1x+C_2)$，真数为正。

**解析**

1. 乘 $e^y$，左边恰好等于 $(e^y)''$，右边为 $2$。

2. 积分两次得 $e^y=x^2+C_1x+C_2$。取对数前检查区间，可避免对 $y'$ 选正负号。

### 例 3 把斜率看成纵坐标的函数（第 77–79 页）

<!-- topic: textbook-ode-first -->

**题目**　解 $yy''=2((y')^2-y')$，$y(0)=1$，$y'(0)=2$。

**答案**　初值附近 $y=\tan(x+\pi/4)$。

**解析**

1. 在初值附近 $p=y'\ne0$，代 $y''=p\,\mathrm dp/\mathrm dy$ 得 $y\,\mathrm dp/\mathrm dy=2(p-1)$。

2. 由 $p(1)=2$ 得 $p-1=y^2$。再积分 $y'=1+y^2$，有 $\arctan y=x+\pi/4$。

### 例 4 切线截距等于积分平均值（第 80 页）

<!-- topic: textbook-ode-first -->

**题目**　对 $x>0$，曲线的切线在纵轴上的截距为 $\frac1x\int_0^x y(t)\,\mathrm dt$。求曲线。

**答案**　$y=C_1\ln x+C_2$。若额外要求在零点连续，则 $C_1=0$。

**解析**

1. 截距为 $y-xy'$。乘 $x$ 后求导得 $xy''+y'=0$。

2. 由 $(xy')'=0$ 得对数族。代回时用 $\lim_{t\to0^+}t\ln t=0$，两边同为 $C_1(\ln x-1)+C_2$。

### 例 5 由面积关系恢复初始斜率（第 81–83 页）

<!-- topic: textbook-ode-first -->

**题目**　设 $x\ge0$，$y$ 二阶可导，$y(0)=1,y'>0$。切线、过切点的竖线与横轴围成面积 $S_1$，曲线在 $[0,x]$ 下方面积为 $S_2$。若 $2S_1-S_2=1$，求曲线。

**答案**　$y=e^x$。

**解析**

1. 三角形高 $y$，底 $y/y'$。故 $y^2/y'-\int_0^x y(t)\,\mathrm dt=1$，取 $x=0$ 得 $y'(0)=1$。

2. 求导化简得 $yy''=(y')^2$，即 $(y'/y)'=0$。初值给出 $y'/y=1$，积分得解。

<a id="textbook-ode-higher"></a>

## 402.pdf｜高阶线性方程

[回看高阶线性方程的解题方法](calculus-exam-review-notes.md#textbook-ode-higher)

### 例 2.1 受迫振动模型（第 1–2 页）

<!-- topic: textbook-ode-higher -->

**题目**　弹簧振子满足 $x''+2\delta x'+\omega^2x=h\sin(pt)$。指出各项的作用，判断齐次性。

**答案**　二阶常系数线性方程。外力项恒为零时齐次。

**解析**

1. 惯性项为 $x''$，阻尼与速度成正比，回复力与位移成正比，右边是外部激励。

2. 判断齐次看右侧是否恒为零。即使某一时刻外力为零，仍可能是受迫振动。

### 例 1 两个常数是否独立（第 7 页）

<!-- topic: textbook-ode-higher -->

**题目**　证明 $e^t,2e^t$ 线性相关。

**答案**　相关，系数可取 $(-2,1)$。

**解析**

1. 对任意 $t$ 有 $-2e^t+2e^t=0$，系数不全为零。

2. 两函数的任意线性组合都是 $(C_1+2C_2)e^t$，只有一个独立常数。

### 例 2 恒等式构造相关关系（第 8 页）

<!-- topic: textbook-ode-higher -->

**题目**　判断 $1,\cos^2t,\sin^2t$ 是否线性相关。

**答案**　相关。

**解析**

1. 由平方和恒等式，$1-\cos^2t-\sin^2t=0$ 在整个实轴成立。

2. 系数 $(1,-1,-1)$ 不全为零，因此三者无法同时作为基本解组成员。

### 例 3 三角解的朗斯基行列式（第 9 页）

<!-- topic: textbook-ode-higher -->

**题目**　证明 $\cos2t,\sin2t$ 线性无关。

**答案**　$W=2$，故线性无关。

**解析**

1. 把恒等式 $a\cos2t+b\sin2t=0$ 对 $t$ 求导，得 $-2a\sin2t+2b\cos2t=0$。

2. 系数行列式为 $2\cos^22t+2\sin^22t=2$，故 $a=b=0$。

### 例 4 不同指数给出独立解（第 10–11 页）

<!-- topic: textbook-ode-higher -->

**题目**　设 $\alpha_1\ne\alpha_2$。证明 $e^{\alpha_1t},e^{\alpha_2t}$ 线性无关。

**答案**　$W=(\alpha_2-\alpha_1)e^{(\alpha_1+\alpha_2)t}\ne0$。

**解析**

1. 对两列分别提取指数因子，余下两行分别为 $(1,1)$ 与 $(\alpha_1,\alpha_2)$。

2. 指数不为零，指数之差也不为零。函数及其导数的线性组合若都为零，系数只可能全零。

### 例 5 从两条特解得到通解（第 13 页）

<!-- topic: textbook-ode-higher -->

**题目**　用 $\cos t,\sin t$ 求 $x''+x=0$ 的通解。

**答案**　$x=C_1\cos t+C_2\sin t$。

**解析**

1. 两函数求二阶导都等于自身的相反数。

2. 在 $t=0$，两组函数值与导数值分别是 $(1,0),(0,1)$，可以配出任意初值，故无遗漏。

### 例 6 齐次通解与非齐次特解（第 18 页）

<!-- topic: textbook-ode-higher -->

**题目**　求 $x''+x=e^t$ 的通解。

**答案**　$x=C_1\cos t+C_2\sin t+e^t/2$。

**解析**

1. 试 $x_p=Ae^t$，代回得 $2A=1$。

2. 任意解减去 $x_p$ 都满足 $X''+X=0$，故补上正弦和余弦两项。

### 例 7 两个非齐次解作差（第 21–22 页）

<!-- topic: textbook-ode-higher -->

**题目**　若 $x_1,x_2$ 都满足 $x''+P_1(t)x'+P_2(t)x=F(t)$，证明其差为相应齐次解。

**答案**　令 $u=x_2-x_1$，则 $u''+P_1u'+P_2u=0$。

**解析**

1. 两式相减，导数差等于差的导数，共同右端抵消。

2. 推广到 $ax_1+bx_2$，右端为 $(a+b)F$。要保留非零的原激励，系数和必须为 $1$。

### 例 8 由三个特解反推初值解（第 23 页）

<!-- topic: textbook-ode-higher -->

**题目**　同一二阶非齐次线性方程有解 $t,e^t,e^{2t}$。求 $x(0)=1,x'(0)=3$ 的解。

**答案**　$x=2e^{2t}-e^t$。

**解析**

1. 取 $u=e^t-t,v=e^{2t}-t$，二者为齐次解，初值列为 $(1,0),(1,1)$，相互独立。

2. 写 $x=t+Au+Bv$。代初值得 $A+B=1,1+B=3$，所以 $A=-1,B=2$。

### 例 1 两个单实根（第 26 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''-3y'+2y=0$。

**答案**　$y=C_1e^x+C_2e^{2x}$。

**解析**

1. 代入 $e^{rx}$ 得 $r^2-3r+2=(r-1)(r-2)$。

2. 两个不同实根各产生一条独立指数解，叠加即得。

### 例 2 二重根的第二个解（第 29 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''+2y'+y=0$。

**答案**　$y=(C_1+C_2x)e^{-x}$。

**解析**

1. 特征式 $(r+1)^2$ 给出重根 $-1$。设 $y=e^{-x}u$。

2. 代回后仅余 $e^{-x}u''=0$，故 $u$ 为一次多项式。漏写 $x$ 会少一个自由常数。

### 例 3 共轭根的实解（第 33 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''-2y'+3y=0$。

**答案**　$y=e^x(C_1\cos(\sqrt2 x)+C_2\sin(\sqrt2 x))$。

**解析**

1. 配方得 $(r-1)^2+2=0$，根为 $1\pm i\sqrt2$。

2. 实部决定指数，虚部的绝对值决定角频率。取复指数的实部和虚部作基本解。

### 例 4 五阶方程与零重根（第 37 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y^{(5)}-y^{(4)}+y'''-y''=0$。

**答案**　$y=C_1+C_2x+C_3e^x+C_4\cos x+C_5\sin x$。

**解析**

1. 特征式分解为 $r^2(r-1)(r^2+1)$。

2. 二重零根给 $1,x$，单根 $1$ 给 $e^x$，共轭根给正弦与余弦。共五项，符合阶数。

### 例 5 把拐点和切线变成初值（第 38 页）

<!-- topic: textbook-ode-higher -->

**题目**　求 $y'''-y'=0$ 的积分曲线，原点为拐点且切线为 $y=2x$。

**答案**　$y=e^x-e^{-x}$。

**解析**

1. 条件给出 $y(0)=0,y'(0)=2,y''(0)=0$。根为 $0,\pm1$，写 $y=A+Be^x+Ce^{-x}$。

2. 得到 $A+B+C=0,B-C=2,B+C=0$。解出 $A=0,B=1,C=-1$，且 $y''$ 在原点两侧异号。

### 例 1 单根共振与一次多项式（第 42–43 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''+3y'+2y=3xe^{-x}$。

**答案**　$y=C_1e^{-x}+C_2e^{-2x}+(\frac32x^2-3x)e^{-x}$。

**解析**

1. 根为 $-1,-2$。令特解 $e^{-x}Q$，则 $Q''+Q'=3x$。

2. 设 $Q=Ax^2+Bx$，比较得 $2A=3,2A+B=0$。常数项由齐次解吸收。

### 例 2 二重根共振（第 44–45 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''-6y'+9y=(x+1)e^{3x}$。

**答案**　$y=e^{3x}(C_1+C_2x+x^3/6+x^2/2)$。

**解析**

1. 特征式 $(r-3)^2$。令 $y=e^{3x}Q$，消去一阶和零阶项后得 $Q''=x+1$。

2. 两次积分得 $Q=x^3/6+x^2/2+C_2x+C_1$。特解从二次项起。

### 例 1 指数不共振（第 50 页）

<!-- topic: textbook-ode-higher -->

**题目**　写出 $y''+y=3e^x$ 的特解形式并求系数。

**答案**　试 $Ae^x$，取 $A=3/2$。

**解析**

1. 特征式 $r^2+1$ 在 $1$ 处非零，无须乘 $x$。

2. 代回得 $2Ae^x=3e^x$，求出系数。

### 例 2 试探式整体乘平方（第 51 页）

<!-- topic: textbook-ode-higher -->

**题目**　写出 $y''-2y'+y=x^2e^x$ 的特解形式，并求一个特解。

**答案**　试 $x^2(Ax^2+Bx+C)e^x$，可取 $x^4e^x/12$。

**解析**

1. $1$ 为二重根，原二次多项式整体乘 $x^2$。

2. 令 $y=e^xQ$ 得 $Q''=x^2$，积分两次并舍去齐次部分。

### 例 3 单根时不能漏一次项（第 52 页）

<!-- topic: textbook-ode-higher -->

**题目**　写出 $y''-y=2xe^x$ 的特解形式并求系数。

**答案**　试 $x(Ax+B)e^x$，特解为 $(x^2-x)e^x/2$。

**解析**

1. 根 $1$ 为单根。令 $y=e^xQ$ 得 $Q''+2Q'=2x$。

2. 代入 $Q=Ax^2+Bx$，有 $4A=2,2A+2B=0$，得 $A=1/2,B=-1/2$。

### 例 1 正弦共振与复数法（第 56–58 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''+4y=x\sin2x$。

**答案**　$y=C_1\cos2x+C_2\sin2x-\frac{x^2}8\cos2x+\frac{x}{16}\sin2x$。

**解析**

1. 先把右端换成 $xe^{2ix}$，设复特解 $e^{2ix}Q$，得 $Q''+4iQ'=x$。

2. 取 $Q=Ax^2+Bx$，比较得 $8iA=1,2A+4iB=0$，故 $Q=-ix^2/8+x/16$。

3. 取虚部再加齐次解。第 58 页括号内余弦项少一个 $x$，代回可见二次项才能产生 $x\sin2x$。

### 例 1 正弦余弦统一次数（第 61 页）

<!-- topic: textbook-ode-higher -->

**题目**　写出 $y''+y=x^2\sin x+x\cos x$ 的特解形式。

**答案**　$y_p=x[(Ax^2+Bx+C)\cos x+(Dx^2+Ex+F)\sin x]$。

**解析**

1. 微分会交换两类三角函数，故两边的多项式都设到最高次数 $2$。

2. $i$ 是 $r^2+1$ 的单根，整组乘一次 $x$。

### 例 2 指数调制的三角项（第 62 页）

<!-- topic: textbook-ode-higher -->

**题目**　写出 $y''-y=(2x+1)e^{3x}\cos2x$ 的特解形式。

**答案**　$y_p=e^{3x}[(Ax+B)\cos2x+(Cx+D)\sin2x]$。

**解析**

1. 特征根为 $\pm1$，而右端对应 $3+2i$，无需乘 $x$。

2. 两多项式均设到一次。即使右端没有正弦，试探式也要保留它。

### 例 3 降幂后分开求解（第 63–65 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''-y=\sin^2x$。

**答案**　$y=C_1e^x+C_2e^{-x}-\frac12+\frac1{10}\cos2x$。

**解析**

1. 降幂得 $(1-\cos2x)/2$。常数特解为 $-1/2$。

2. 代入 $A\cos2x$，左边为 $-5A\cos2x$，故 $A=1/10$。第 64–65 页的 $1/2$ 代回会使余弦项大五倍。

### 例 4 三种激励分别验算（第 66 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $y''-2y'+2y=x^2+2e^x\cos^2(x/2)$。

**答案**　$y=e^x(C_1\cos x+C_2\sin x+1+\frac{x}{2}\sin x)+\frac12(x+1)^2$。

**解析**

1. 降幂得 $x^2+e^x+e^x\cos x$。试 $Ax^2+Bx+C$ 匹配第一项，得 $A=C=1/2,B=1$。

2. 剩下令 $y=e^xu$，得到 $u''+u=1+\cos x$。常数项取 $1$，共振项取 $x\sin x/2$。

3. 加上 $u$ 的齐次通解，乘回 $e^x$，再与多项式特解相加。

### 例 1 欧拉方程与对数右端（第 70 页）

<!-- topic: textbook-ode-higher -->

**题目**　解 $x^2y''-2xy'+2y=\ln^2x-2\ln x$，$x>0$。

**答案**　$y=C_1x+C_2x^2+\frac12\ln^2x+\frac12\ln x+\frac14$。

**解析**

1. 令 $t=\ln x,Y(t)=y(e^t)$。由 $xy'=Y'$ 和 $x^2y''=Y''-Y'$ 得 $Y''-3Y'+2Y=t^2-2t$。课件中间一行漏写系数 $2$。

2. 根为 $1,2$。代入 $At^2+Bt+C$ 得 $2A=1,2B-6A=-2,2C-3B+2A=0$。

3. 得 $A=B=1/2,C=1/4$，代回 $t=\ln x$。
