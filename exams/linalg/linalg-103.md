# 卷 103 2019–2020 学年线性代数期末试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-103)

《大邮数学集》v1.5.0 · PDF 第 295–297 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式多项式取系数

<a id="q-1"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-14)

![一、第 1 小题原题](../../web/dist/linalg-archive/103/1-q.webp)

<details>
<summary>查看破题提示</summary>

筛出目标次数涉及的行列组合，不同项不能占用同一行或列，最后按排列符号求和。

> ⚠️ 易错点
>
> 常数项可直接代零，求高阶导还要乘阶乘。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/103/1-a.webp)

</details>

### 一、第 2 小题 · 范德蒙德行列式

<a id="q-2"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 2 小题原题](../../web/dist/linalg-archive/103/2-q.webp)

<details>
<summary>查看破题提示</summary>

整理成按幂次排列的矩阵。记录行列重排的符号，用各底数之差的乘积读取所求因式或全部根。

> ⚠️ 易错点
>
> 底数次序改变时，差因子的方向也改变。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/103/2-a.webp)

</details>

### 一、第 3 小题 · 矩阵高次幂与降阶

<a id="q-3"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 3 小题原题](../../web/dist/linalg-archive/103/3-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/103/3-a.webp)

</details>

### 一、第 4 小题 · 初等矩阵与左行右列

<a id="q-4"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 4 小题原题](../../web/dist/linalg-archive/103/4-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/103/4-a.webp)

</details>

### 一、第 5 小题 · 伴随矩阵等式与可逆性

<a id="q-5"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 5 小题原题](../../web/dist/linalg-archive/103/5-q.webp)

<details>
<summary>查看破题提示</summary>

从 $AA^*=(\det A)I$ 出发代入题设。若推得 $AA^T=0$，用行向量长度排除非零实矩阵；若推得 $A^2=0$，继续结合伴随矩阵的秩分类。

> ⚠️ 易错点
>
> 仅有 $A^2=0$ 无法推出 $A=0$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/103/5-a.webp)

</details>

### 一、第 6 小题 · 空间直线的点向式

<a id="q-6"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-lines)

![一、第 6 小题原题](../../web/dist/linalg-archive/103/6-q.webp)

<details>
<summary>查看破题提示</summary>

找直线上一点和非零方向。与平面垂直时直接取其法向量；平行于两个相交平面时取法向量叉积；已知交点在另一条直线时先参数化交点。

> ⚠️ 易错点
>
> 方向某个分量为零时用参数式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/103/6-a.webp)

</details>

### 一、第 7 小题 · 向量组表示及等价性

<a id="q-7"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 7 小题原题](../../web/dist/linalg-archive/103/7-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/103/7-a.webp)

</details>

### 一、第 8 小题 · 齐次方程与基础解系

<a id="q-8"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 8 小题原题](../../web/dist/linalg-archive/103/8-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/103/8-a.webp)

</details>

### 一、第 9 小题 · 单位球上的二次型最值

<a id="q-9"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 9 小题原题](../../web/dist/linalg-archive/103/9-q.webp)

<details>
<summary>查看破题提示</summary>

正交化后写成 $\sum_i\lambda_i y_i^2$，用 $\sum_i y_i^2=1$ 得最小最大特征值作为上下界。等号取相应的单位特征向量。

> ⚠️ 易错点
>
> 先确认单位长度约束。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/103/9-a.webp)

</details>

### 一、第 10 小题 · 正定判别及保正定

<a id="q-10"></a>

3 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 10 小题原题](../../web/dist/linalg-archive/103/10-q.webp)

<details>
<summary>查看破题提示</summary>

实对称矩阵可检查顺序主子式或特征值。证明 $C^TAC$ 正定时，对任意 $x\ne0$ 用满列秩保证 $Cx\ne0$。

> ⚠️ 易错点
>
> 主对角元全正或行列式为正均不充分。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/103/10-a.webp)

</details>

## 解答题

### 第二大题 · 基、坐标与线性映射

<a id="q-11"></a>

10 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#linear-map-matrix)

![第二大题原题](../../web/dist/linalg-archive/103/11-q.webp)

<details>
<summary>查看破题提示</summary>

将基向量和对应像分别按列排成 $P,Q$，得到 $A=QP^{-1}$。在同一空间换基，由 $[x]_{\rm old}=P[x]_{\rm new}$ 得 $[T]_{\rm new}=P^{-1}AP$。

> ⚠️ 易错点
>
> 标准坐标和新基坐标要标清。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/103/11-a.webp)

</details>

### 第三大题 · 含参向量相关性

<a id="q-12"></a>

10 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第三大题原题](../../web/dist/linalg-archive/103/12-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/103/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 295 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/103/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/103/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

12 分 · PDF 题面第 296 页 / 参考答案第 296 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/103/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/103/14-a.webp)

</details>

### 第六大题 · 施密特与补全正交基

<a id="q-15"></a>

10 分 · PDF 题面第 296 页 / 参考答案第 297 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![第六大题原题](../../web/dist/linalg-archive/103/15-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/103/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 296 页 / 参考答案第 297 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/103/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/103/16-a.webp)

</details>

### 第八大题 · 向量组表示及等价性

<a id="q-17"></a>

6 分 · PDF 题面第 296 页 / 参考答案第 297 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第八大题原题](../../web/dist/linalg-archive/103/17-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

令 $U=(\alpha_1,\ldots,\alpha_m)$，$V=(\beta_1,\ldots,\beta_n)$。题给系数规则正是 $V=UB$。若 $V$ 的列相关，取非零 $x$ 使 $Vx=0$。则 $U(Bx)=0$，原向量组无关意味着 $\ker U=\{0\}$，所以 $Bx=0$。因此 $B$ 也有非零核向量，秩小于 $n$。反向也成立，因为 $Bx=0$ 必给 $Vx=0$。

![第八大题原参考答案](../../web/dist/linalg-archive/103/17-a.webp)

</details>
