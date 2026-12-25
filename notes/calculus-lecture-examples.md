# 曲率、反常积分与一元积分习题课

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
