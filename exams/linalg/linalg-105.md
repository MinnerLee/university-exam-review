# 卷 105 [无准确标题] 2018–2019 学年线性代数期末试题（B）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-105)

《大邮数学集》v1.5.0 · PDF 第 301–303 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式方程与造零

<a id="q-1"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 1 小题原题](../../web/dist/linalg-archive/105/1-q.webp)

<details>
<summary>查看破题提示</summary>

保留参数，做倍加消去共项，找出方便展开的行列，最后分解多项式求根。

> ⚠️ 易错点
>
> 不要提前除以可能为零的参数式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/105/1-a.webp)

</details>

### 一、第 2 小题 · 代数余子式与伴随矩阵位置

<a id="q-2"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 2 小题原题](../../web/dist/linalg-archive/105/2-q.webp)

<details>
<summary>查看破题提示</summary>

删第 $i$ 行和第 $j$ 列取余子式，乘 $(-1)^{i+j}$ 得代数余子式。伴随阵的 $(i,j)$ 元取的是原阵的 $(j,i)$ 代数余子式。

> ⚠️ 易错点
>
> 求单个元素也要先把下标互换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/105/2-a.webp)

</details>

### 一、第 3 小题 · 矩阵式因式分解后取行列式

<a id="q-3"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-25)

![一、第 3 小题原题](../../web/dist/linalg-archive/105/3-q.webp)

<details>
<summary>查看破题提示</summary>

先整理矩阵因子的共同部分，再分别取行列式。涉及两个逆加法时，尝试改写成共享同一个乘积的两个等式。

> ⚠️ 易错点
>
> 标量因子可以交换，矩阵因子一般不可以。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/105/3-a.webp)

</details>

### 一、第 4 小题 · 乘积的秩与零乘积

<a id="q-4"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 4 小题原题](../../web/dist/linalg-archive/105/4-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/105/4-a.webp)

</details>

### 一、第 5 小题 · 平面方程与共面

<a id="q-5"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-planes)

![一、第 5 小题原题](../../web/dist/linalg-archive/105/5-q.webp)

<details>
<summary>查看破题提示</summary>

用平面内两条不平行向量叉乘，再代入已知点。两直线平行时用直线方向和两线上点差各作一个方向。

> ⚠️ 易错点
>
> 代回核对题目给的点及所有方向。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/105/5-a.webp)

</details>

### 一、第 6 小题 · 向量坐标与基的过渡矩阵

<a id="q-6"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#abstract-change-basis)

![一、第 6 小题原题](../../web/dist/linalg-archive/105/6-q.webp)

<details>
<summary>查看破题提示</summary>

设旧基矩阵为 $U$，新基矩阵为 $V$。先解 $UP=V$，每列分别求坐标；于是两个坐标列满足 $[x]_{\mathrm{old}}=P[x]_{\mathrm{new}}$。只求单个向量坐标时直接解 $Uc=x$。

> ⚠️ 易错点
>
> 把两个坐标基的方向写在下标，防止和过渡矩阵的逆混用。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/105/6-a.webp)

</details>

### 一、第 7 小题 · 含参向量相关性

<a id="q-7"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 7 小题原题](../../web/dist/linalg-archive/105/7-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/105/7-a.webp)

</details>

### 一、第 8 小题 · 谱变换、迹和行列式

<a id="q-8"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 8 小题原题](../../web/dist/linalg-archive/105/8-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/105/8-a.webp)

</details>

### 一、第 9 小题 · 由表达式写二次型矩阵

<a id="q-9"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-61)

![一、第 9 小题原题](../../web/dist/linalg-archive/105/9-q.webp)

<details>
<summary>查看破题提示</summary>

平方项系数填对角。混合项系数均分到两个对称位置；若题面给非对称的 $M$，取 $(M+M^T)/2$。

> ⚠️ 易错点
>
> 写完展开一次核对交叉项。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/105/9-a.webp)

</details>

### 一、第 10 小题 · 二次曲面的分类与旋转

<a id="q-10"></a>

3 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadric-classification)

![一、第 10 小题原题](../../web/dist/linalg-archive/105/10-q.webp)

<details>
<summary>查看破题提示</summary>

交叉项先正交消去，右端归一后按平方项的正负和缺项分类。旋转曲面把离旋转轴的距离平方换成两项坐标平方和。

> ⚠️ 易错点
>
> 缺项也可能给出两个平面或空集；检查右端的符号。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/105/10-a.webp)

</details>

## 解答题

### 第二大题 · 稀疏行列式递推

<a id="q-11"></a>

10 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第二大题原题](../../web/dist/linalg-archive/105/11-q.webp)

<details>
<summary>查看破题提示</summary>

沿稀疏行列展开，用 $D_0=1$ 和 $D_1$ 起步；三对角结构通常给 $D_n=dD_{n-1}-bcD_{n-2}$。

> ⚠️ 易错点
>
> 边角若还有非零项，应追加展开并验低阶值。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/105/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/105/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/105/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/105/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/105/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

12 分 · PDF 题面第 301 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/105/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/105/14-a.webp)

</details>

### 第六大题 · 施密特与补全正交基

<a id="q-15"></a>

10 分 · PDF 题面第 302 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![第六大题原题](../../web/dist/linalg-archive/105/15-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/105/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 302 页 / 参考答案第 302 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/105/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/105/16-a.webp)

</details>

### 第八大题 · 代数余子式与伴随矩阵位置

<a id="q-17"></a>

6 分 · PDF 题面第 302 页 / 参考答案第 303 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![第八大题原题](../../web/dist/linalg-archive/105/17-q.webp)

<details>
<summary>查看破题提示</summary>

删第 $i$ 行和第 $j$ 列取余子式，乘 $(-1)^{i+j}$ 得代数余子式。伴随阵的 $(i,j)$ 元取的是原阵的 $(j,i)$ 代数余子式。

> ⚠️ 易错点
>
> 求单个元素也要先把下标互换。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

对于可逆 $A$，$(A^*)^T=\det A\,(A^{-1})^T$。转置逆的恒等式 $(A^{-1})^T=(A^T)^{-1}$ 可由转置 $AA^{-1}=I$ 得到。又 $\det(A^T)=\det A$，所以 $(A^*)^T=\det(A^T)(A^T)^{-1}=(A^T)^*$。事实上逐项比较代数余子式，也可去掉可逆条件。

![第八大题原参考答案](../../web/dist/linalg-archive/105/17-a.webp)

</details>
