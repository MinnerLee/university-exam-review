# 100 道线代自编题配额、验算与抽检

命题范围采用仓库内《线性代数与几何（第 2 版）》的 40 个小节。题型取材于已有笔记例题与《大邮数学集》卷 98–118，优先对照 2025–2026 学年 A、B 卷的行列式、矩阵方程、向量相关、含参方程组、正交化和二次型题。

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

L1 作为期末稳分题，强调写对第一步与适用条件。L2 增加参数、表示矩阵、谱或空间几何的交叉使用。L3 强调退化条件、逆向构造、谱投影和反例。难度是按题目结构和参考卷作出的教学分档。

| 教材考点 | 笔记锚点 | L1 | L2 | L3 | 合计 |
| --- | --- | ---: | ---: | ---: | ---: |
| 1.1 二、三阶行列式 | [part-11](../../notes/linear-algebra-review.md#part-11) | 1 | 1 | 0 | 2 |
| 1.2 全排列及其逆序数 | [determinant-permutations](../../notes/linear-algebra-review.md#determinant-permutations) | 1 | 1 | 0 | 2 |
| 1.3 $n$ 阶行列式的概念 | [part-14](../../notes/linear-algebra-review.md#part-14) | 1 | 1 | 1 | 3 |
| 1.4 行列式的性质 | [determinant-properties](../../notes/linear-algebra-review.md#determinant-properties) | 1 | 1 | 0 | 2 |
| 1.5 行列式的展开定理 | [part-13](../../notes/linear-algebra-review.md#part-13) | 1 | 1 | 1 | 3 |
| 1.6 克拉默法则 | [part-41](../../notes/linear-algebra-review.md#part-41) | 1 | 1 | 1 | 3 |
| 2.1 矩阵的概念 | [matrix-concept](../../notes/linear-algebra-review.md#matrix-concept) | 1 | 1 | 0 | 2 |
| 2.2 矩阵的运算 | [part-21](../../notes/linear-algebra-review.md#part-21) | 1 | 1 | 0 | 2 |
| 2.3 逆矩阵 | [part-23](../../notes/linear-algebra-review.md#part-23) | 1 | 1 | 1 | 3 |
| 2.4 矩阵的秩与初等变换 | [part-29](../../notes/linear-algebra-review.md#part-29) | 1 | 1 | 1 | 3 |
| 2.5 初等矩阵 | [part-28](../../notes/linear-algebra-review.md#part-28) | 1 | 1 | 0 | 2 |
| 2.6 矩阵的分块法 | [part-26](../../notes/linear-algebra-review.md#part-26) | 1 | 1 | 1 | 3 |
| 3.1 向量及其线性运算 | [geometry-vector-operations](../../notes/linear-algebra-review.md#geometry-vector-operations) | 1 | 1 | 0 | 2 |
| 3.2 数量积、向量积与混合积 | [geometry-products](../../notes/linear-algebra-review.md#geometry-products) | 1 | 1 | 0 | 2 |
| 3.3 平面及其方程 | [geometry-planes](../../notes/linear-algebra-review.md#geometry-planes) | 1 | 1 | 0 | 2 |
| 3.4 空间直线的方程 | [geometry-lines](../../notes/linear-algebra-review.md#geometry-lines) | 1 | 1 | 1 | 3 |
| 4.1 $n$ 维向量及其线性运算 | [vector-coordinates](../../notes/linear-algebra-review.md#vector-coordinates) | 1 | 1 | 0 | 2 |
| 4.2 向量组的线性相关性 | [part-31](../../notes/linear-algebra-review.md#part-31) | 1 | 1 | 1 | 3 |
| 4.3 线性相关性的判别定理 | [part-34](../../notes/linear-algebra-review.md#part-34) | 1 | 1 | 1 | 3 |
| 4.4 向量组的秩 | [part-32](../../notes/linear-algebra-review.md#part-32) | 1 | 1 | 0 | 2 |
| 4.5 向量空间 | [part-36](../../notes/linear-algebra-review.md#part-36) | 1 | 1 | 1 | 3 |
| 5.1 齐次线性方程组 | [part-44](../../notes/linear-algebra-review.md#part-44) | 1 | 1 | 1 | 3 |
| 5.2 非齐次线性方程组 | [part-42](../../notes/linear-algebra-review.md#part-42) | 1 | 1 | 1 | 3 |
| 6.1 特征值与特征向量 | [part-51](../../notes/linear-algebra-review.md#part-51) | 1 | 1 | 1 | 3 |
| 6.2 方阵的相似化简 | [part-53](../../notes/linear-algebra-review.md#part-53) | 1 | 1 | 1 | 3 |
| 7.1 标准正交基 | [orthonormal-basis](../../notes/linear-algebra-review.md#orthonormal-basis) | 1 | 1 | 0 | 2 |
| 7.2 实对称矩阵的对角化 | [part-54](../../notes/linear-algebra-review.md#part-54) | 1 | 1 | 1 | 3 |
| 7.3 实二次型及其标准形 | [part-61](../../notes/linear-algebra-review.md#part-61) | 1 | 1 | 0 | 2 |
| 7.4 实二次型的规范形 | [part-62](../../notes/linear-algebra-review.md#part-62) | 1 | 1 | 1 | 3 |
| 7.5 正定二次型与正定矩阵 | [quadratic-definiteness](../../notes/linear-algebra-review.md#quadratic-definiteness) | 1 | 1 | 1 | 3 |
| 8.1 空间曲面及其方程 | [surface-equations](../../notes/linear-algebra-review.md#surface-equations) | 1 | 1 | 0 | 2 |
| 8.2 二次曲面及其分类 | [quadric-classification](../../notes/linear-algebra-review.md#quadric-classification) | 1 | 1 | 1 | 3 |
| 8.3 空间曲线及其方程 | [space-curves](../../notes/linear-algebra-review.md#space-curves) | 1 | 1 | 0 | 2 |
| 9.1 线性空间的概念与基本性质 | [linear-space-properties](../../notes/linear-algebra-review.md#linear-space-properties) | 1 | 1 | 0 | 2 |
| 9.2 线性空间的基与坐标 | [linear-space-bases](../../notes/linear-algebra-review.md#linear-space-bases) | 1 | 1 | 0 | 2 |
| 9.3 基变换与坐标变换 | [abstract-change-basis](../../notes/linear-algebra-review.md#abstract-change-basis) | 1 | 1 | 0 | 2 |
| 9.4 线性变换的概念与基本性质 | [linear-map-definition](../../notes/linear-algebra-review.md#linear-map-definition) | 1 | 1 | 0 | 2 |
| 9.5 线性变换的矩阵表示 | [linear-map-matrix](../../notes/linear-algebra-review.md#linear-map-matrix) | 1 | 1 | 1 | 3 |
| 9.6 欧氏空间 | [euclidean-space](../../notes/linear-algebra-review.md#euclidean-space) | 1 | 1 | 1 | 3 |
| 9.7 线性空间的同构 | [space-isomorphism](../../notes/linear-algebra-review.md#space-isomorphism) | 1 | 1 | 0 | 2 |
| **合计** | | **40** | **40** | **20** | **100** |

## 构建与数学验算

- 题源新增稳定编号 `LA-001`–`LA-100`。生成数据沿用现有测验 Schema，附加 `section` 与 `conceptId`。旧 Rust 题库用于恢复以前的答题草稿和记录。
- 单选 37 道、填空 20 道、计算 30 道、证明 13 道。所有选择题有三条独立干扰项说明。填空、计算及证明在卷后按答案和解题过程自评。
- `python web/validate-linalg-quiz.py` 对 100 道题运行精确符号验算和配额检查。验算覆盖行列式、逆与伴随、秩与零空间、线性方程组、谱、正交化、惯性及相关几何量。证明题的符号恒等式与反例由程序检查，文字证明随题保存。
- `node web/build.mjs` 使用仓库内置 KaTeX 预渲染题面、解析和选项。100 道题通过、重复题干 0、等价选项冲突 0、空解析 0、验算失败 0、KaTeX 报错 0。

## 抽检题

### L1 LA-013 · 只求一个未知量时选对分子

方程组的系数阵为 $\begin{pmatrix}1&1&1\\1&2&1\\1&1&3\end{pmatrix}$，右端为 $(2,1,4)^T$。用列替换求 $x_2$。

<details>
<summary>答案与分步解析</summary>

$-1$

1. 原行列式用后两行分别减第一行得到 $2$。

2. 第 2 列换右端后做相同行变换，第二行是 $(0,-1,0)$，第三行是 $(0,2,2)$，分子为 $-2$。所以 $x_2=-1$。

</details>

### L1 LA-070 · 交叉项均分再取二阶主子式

求 $2x^2+3y^2+z^2-4xy+2xz$ 的对称矩阵左上二阶主子式。

<details>
<summary>答案与分步解析</summary>

$2$

1. 从 $-4xy$ 读出 $a_{12}=a_{21}=-2$，主对角是 $2,3$。

2. 左上子式为 $2\cdot3-(-2)^2=2$。 $xz$ 的项位于第三行列，本题不参与该子式。

</details>

### L2 LA-029 · 先消下块再求分块行列式

求 $\det\begin{pmatrix}I&B\\C&2I\end{pmatrix}$，其中 $B=\begin{pmatrix}1&1\\0&1\end{pmatrix},C=\begin{pmatrix}0&1\\1&0\end{pmatrix}$，各块二阶。

<details>
<summary>答案与分步解析</summary>

$1$

1. 用下块行减去 $C$ 乘上块行，相当于左乘行列式为 1 的块下三角阵。

2. 右下块变成 $2I-CB=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$，左下块为零。上三角块的行列式为 $1(2-1)=1$。

</details>

### L2 LA-057 · 检查两处主元，判定唯一解

给定 $x+y=1$、$x+ty=t$、$x+2y+tz=2$。什么实数 $t$ 使方程组有唯一解？

<details>
<summary>答案与分步解析</summary>

$\left(-\infty, 0\right) \cup \left(0, 1\right) \cup \left(1, \infty\right)$

1. 第二式减第一式得 $(t-1)y=t-1$。

2. 若 $t\ne1$，它给 $y=1$、$x=0$；第三式再变成 $tz=0$，只有 $t\ne0$ 时确定 $z=0$。

3. $t=1$ 时第二式成为零行，还有一个自由变量；$t=0$ 时第三式与所得 $(0,1)$ 相容，$z$ 自由。唯一解区间去掉 0 和 1。

</details>

### L3 LA-064 · 利用互素分解构造两个谱投影

设 $A^2-4A+3I=0$。证明可对角化，并求投影到特征值 3 的空间的矩阵，以多项式 $p(t)$ 表达。

<details>
<summary>答案与分步解析</summary>

$\frac{t}{2} - \frac{1}{2}$

1. 令 $P=(A-I)/2$、$Q=I-P=(3I-A)/2$。由原式可知 $(A-I)(A-3I)=0$。

2. 于是 $(A-3I)P=0,\ (A-I)Q=0$，每个向量 $v=Pv+Qv$ 都是两特征空间之和。交集里同时有 $Av=v$ 和 $Av=3v$，故只有零向量。

3. $P$ 在特征值 3 方向上是恒等，在特征值 1 方向上为零，所以 $p(t)=(t-1)/2$。

</details>

### L3 LA-095 · 交换子算子在矩阵空间的核像

在二阶实矩阵空间上，令 $T(X)=AX-XA$，$A=\operatorname{diag}(1,3)$。证明其核与像直和为全空间，并给出特征多项式。

<details>
<summary>答案与分步解析</summary>

$t^{2} \left(t^{2} - 4\right)$

1. 若 $X=(x_{ij})$，则 $T(X)_{ij}=(a_{ii}-a_{jj})x_{ij}$。

2. 因此对角矩阵构成核，两个非对角矩阵单位构成像，作用系数为 $-2,2$。任意矩阵能唯一拆为对角与非对角两部分。

3. 取基 $E_{11},E_{12},E_{21},E_{22}$，矩阵为 $\operatorname{diag}(0,-2,2,0)$，特征多项式 $t^2(t^2-4)$。

</details>
