# 卷 104 2018–2019 学年线性代数期末试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-104)

《大邮数学集》v1.5.0 · PDF 第 298–300 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 结构行列式化简

<a id="q-1"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 1 小题原题](../../web/dist/linalg-archive/104/1-q.webp)

<details>
<summary>查看破题提示</summary>

先找重复系数、稀疏行列和分块结构，用倍加造零，记录交换和提取的因子，再用三角积或余子式求值。

> ⚠️ 易错点
>
> 三类变换对行列式的影响不同。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/104/1-a.webp)

</details>

### 一、第 2 小题 · 矩阵高次幂与降阶

<a id="q-2"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 2 小题原题](../../web/dist/linalg-archive/104/2-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/104/2-a.webp)

</details>

### 一、第 3 小题 · 空间直线的点向式

<a id="q-3"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-lines)

![一、第 3 小题原题](../../web/dist/linalg-archive/104/3-q.webp)

<details>
<summary>查看破题提示</summary>

找直线上一点和非零方向。与平面垂直时直接取其法向量；平行于两个相交平面时取法向量叉积；已知交点在另一条直线时先参数化交点。

> ⚠️ 易错点
>
> 方向某个分量为零时用参数式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/104/3-a.webp)

</details>

### 一、第 4 小题 · 初等矩阵与左行右列

<a id="q-4"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 4 小题原题](../../web/dist/linalg-archive/104/4-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/104/4-a.webp)

</details>

### 一、第 5 小题 · 含参向量相关性

<a id="q-5"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 5 小题原题](../../web/dist/linalg-archive/104/5-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/104/5-a.webp)

</details>

### 一、第 6 小题 · 伴随矩阵的秩和零空间

<a id="q-6"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 6 小题原题](../../web/dist/linalg-archive/104/6-q.webp)

<details>
<summary>查看破题提示</summary>

秩不超过 $n-2$ 时所有 $n-1$ 阶子式为零。秩为 $n-1$ 时至少一个代数余子式不为零，且伴随阵各列落在一维零空间。

> ⚠️ 易错点
>
> 两列不相等不代表两列无关。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/104/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/104/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/104/7-a.webp)

</details>

### 一、第 8 小题 · 谱变换、迹和行列式

<a id="q-8"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 8 小题原题](../../web/dist/linalg-archive/104/8-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/104/8-a.webp)

</details>

### 一、第 9 小题 · 惯性与二次型的秩

<a id="q-9"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-62)

![一、第 9 小题原题](../../web/dist/linalg-archive/104/9-q.webp)

<details>
<summary>查看破题提示</summary>

写出对称矩阵，配方或对角化后数正、负、零平方项。正负个数给惯性，非零个数给秩；参数临界值单独代入。

> ⚠️ 易错点
>
> 惯性相同判合同，正交相似需要全部特征值及重数一致。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/104/9-a.webp)

</details>

### 一、第 10 小题 · 空间曲线和立体的投影

<a id="q-10"></a>

3 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#space-curves)

![一、第 10 小题原题](../../web/dist/linalg-archive/104/10-q.webp)

<details>
<summary>查看破题提示</summary>

曲线投影通常联立消去垂直于投影面的坐标。立体投影要比较该方向的上下界，写出存在这一坐标的条件。

> ⚠️ 易错点
>
> 检查根号、符号和参数的可取范围，避免平方引入伪点。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/104/10-a.webp)

</details>

## 解答题

### 第二大题 · 稀疏行列式递推

<a id="q-11"></a>

10 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第二大题原题](../../web/dist/linalg-archive/104/11-q.webp)

<details>
<summary>查看破题提示</summary>

沿稀疏行列展开，用 $D_0=1$ 和 $D_1$ 起步；三对角结构通常给 $D_n=dD_{n-1}-bcD_{n-2}$。

> ⚠️ 易错点
>
> 边角若还有非零项，应追加展开并验低阶值。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/104/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 298 页 / 参考答案第 299 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/104/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/104/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 298 页 / 参考答案第 300 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/104/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/104/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

12 分 · PDF 题面第 299 页 / 参考答案第 300 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/104/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/104/14-a.webp)

</details>

### 第六大题 · 施密特与补全正交基

<a id="q-15"></a>

10 分 · PDF 题面第 299 页 / 参考答案第 300 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![第六大题原题](../../web/dist/linalg-archive/104/15-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/104/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 299 页 / 参考答案第 300 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/104/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/104/16-a.webp)

</details>

### 第八大题 · 伴随矩阵的行列式与迭代

<a id="q-17"></a>

6 分 · PDF 题面第 299 页 / 参考答案第 300 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![第八大题原题](../../web/dist/linalg-archive/104/17-q.webp)

<details>
<summary>查看破题提示</summary>

可逆时 $A^*=(\det A)A^{-1}$。取行列式得 $\det(A^*)=(\det A)^{n-1}$；迭代时再应用一次。

> ⚠️ 易错点
>
> 常数提离行列式要取矩阵阶数次幂。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

由于 $A$ 可逆，$A^*=(\det A)A^{-1}$ 也可逆，$(A^*)^{-1}=A/\det A$。再取 $\det(A^*)=(\det A)^n\det(A^{-1})=(\det A)^{n-1}$。两式代入 $(A^*)^*=\det(A^*)(A^*)^{-1}$，得 $(\det A)^{n-2}A$。

![第八大题原参考答案](../../web/dist/linalg-archive/104/17-a.webp)

</details>
