# 卷 111 2012–2013 学年第一学期线性代数期末试题（B）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-111)

《大邮数学集》v1.5.0 · PDF 第 319–321 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式多项式取系数

<a id="q-1"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-14)

![一、第 1 小题原题](../../web/dist/linalg-archive/111/1-q.webp)

<details>
<summary>查看破题提示</summary>

筛出目标次数涉及的行列组合，不同项不能占用同一行或列，最后按排列符号求和。

> ⚠️ 易错点
>
> 常数项可直接代零，求高阶导还要乘阶乘。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/111/1-a.webp)

</details>

### 一、第 2 小题 · 矩阵方程的乘法顺序

<a id="q-2"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 2 小题原题](../../web/dist/linalg-archive/111/2-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/111/2-a.webp)

</details>

### 一、第 3 小题 · 初等矩阵与左行右列

<a id="q-3"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 3 小题原题](../../web/dist/linalg-archive/111/3-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/111/3-a.webp)

</details>

### 一、第 4 小题 · 空间直线的点向式

<a id="q-4"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-lines)

![一、第 4 小题原题](../../web/dist/linalg-archive/111/4-q.webp)

<details>
<summary>查看破题提示</summary>

找直线上一点和非零方向。与平面垂直时直接取其法向量；平行于两个相交平面时取法向量叉积；已知交点在另一条直线时先参数化交点。

> ⚠️ 易错点
>
> 方向某个分量为零时用参数式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/111/4-a.webp)

</details>

### 一、第 5 小题 · 齐次方程与基础解系

<a id="q-5"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 5 小题原题](../../web/dist/linalg-archive/111/5-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/111/5-a.webp)

</details>

### 一、第 6 小题 · 特征向量的线性组合

<a id="q-6"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![一、第 6 小题原题](../../web/dist/linalg-archive/111/6-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/111/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/111/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/111/7-a.webp)

</details>

### 一、第 8 小题 · 正定判别及保正定

<a id="q-8"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 8 小题原题](../../web/dist/linalg-archive/111/8-q.webp)

<details>
<summary>查看破题提示</summary>

实对称矩阵可检查顺序主子式或特征值。证明 $C^TAC$ 正定时，对任意 $x\ne0$ 用满列秩保证 $Cx\ne0$。

> ⚠️ 易错点
>
> 主对角元全正或行列式为正均不充分。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/111/8-a.webp)

</details>

### 一、第 9 小题 · 二次曲面的分类与旋转

<a id="q-9"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadric-classification)

![一、第 9 小题原题](../../web/dist/linalg-archive/111/9-q.webp)

<details>
<summary>查看破题提示</summary>

交叉项先正交消去，右端归一后按平方项的正负和缺项分类。旋转曲面把离旋转轴的距离平方换成两项坐标平方和。

> ⚠️ 易错点
>
> 缺项也可能给出两个平面或空集；检查右端的符号。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/111/9-a.webp)

</details>

### 一、第 10 小题 · 线性空间与封闭性

<a id="q-10"></a>

4 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#linear-space-properties)

![一、第 10 小题原题](../../web/dist/linalg-archive/111/10-q.webp)

<details>
<summary>查看破题提示</summary>

查零元素、加法和数乘封闭。常见子空间用齐次约束验证，低于指定次数的多项式允许最高项抵消。

> ⚠️ 易错点
>
> 固定次数的多项式一般不构成空间。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/111/10-a.webp)

</details>

## 解答题

### 第二大题 · 矩阵方程的乘法顺序

<a id="q-11"></a>

8 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第二大题原题](../../web/dist/linalg-archive/111/11-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/111/11-a.webp)

</details>

### 第三大题 · 含参向量相关性

<a id="q-12"></a>

8 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第三大题原题](../../web/dist/linalg-archive/111/12-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/111/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

8 分 · PDF 题面第 319 页 / 参考答案第 320 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/111/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/111/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 320 页 / 参考答案第 321 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/111/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/111/14-a.webp)

</details>

### 第六大题 · 相似对角化与重根

<a id="q-15"></a>

8 分 · PDF 题面第 320 页 / 参考答案第 321 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第六大题原题](../../web/dist/linalg-archive/111/15-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/111/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 320 页 / 参考答案第 321 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/111/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/111/16-a.webp)

</details>

### 第八大题 · 乘积的秩与零乘积

<a id="q-17"></a>

6 分 · PDF 题面第 320 页 / 参考答案第 321 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![第八大题原题](../../web/dist/linalg-archive/111/17-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

取 $A$ 的任一组 $r$ 个主元对应的原列组成 $B$。每个 $A$ 的列都在 $\operatorname{im}B$ 中，且在这组基下的坐标唯一。把这些坐标按原列顺序排成 $C$，则逐列相乘给 $A=BC$。在对应主元列号的位置，$C$ 的列恰好是 $I_r$ 的各列，所以 $r(C)=r$，而 $B$ 的列独立给 $r(B)=r$。$r=0$ 时可取相应零宽矩阵。

![第八大题原参考答案](../../web/dist/linalg-archive/111/17-a.webp)

</details>
