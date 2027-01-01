# 卷 112 2011–2012 学年第一学期《线性代数》期末考试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-112)

《大邮数学集》v1.5.0 · PDF 第 322–325 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

原集将两份不完整试卷合编。附加四至六题是另一份试卷的重叠题号，单列保留。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式的单行或单列线性

<a id="q-1"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 1 小题原题](../../web/dist/linalg-archive/112/1-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/112/1-a.webp)

</details>

### 一、第 2 小题 · 展开与异行余子式乘积和

<a id="q-2"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-13)

![一、第 2 小题原题](../../web/dist/linalg-archive/112/2-q.webp)

<details>
<summary>查看破题提示</summary>

按代数余子式展开。将给出的系数组合作为替换行，若替换后产生重复行，行列式为零。

> ⚠️ 易错点
>
> 题目给的是余子式时要先补上 $(-1)^{i+j}$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/112/2-a.webp)

</details>

### 一、第 3 小题 · 用矩阵多项式凑逆

<a id="q-3"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 3 小题原题](../../web/dist/linalg-archive/112/3-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/112/3-a.webp)

</details>

### 一、第 4 小题 · 齐次方程与基础解系

<a id="q-4"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 4 小题原题](../../web/dist/linalg-archive/112/4-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/112/4-a.webp)

</details>

### 一、第 5 小题 · 行列式多项式取系数

<a id="q-5"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-14)

![一、第 5 小题原题](../../web/dist/linalg-archive/112/5-q.webp)

<details>
<summary>查看破题提示</summary>

筛出目标次数涉及的行列组合，不同项不能占用同一行或列，最后按排列符号求和。

> ⚠️ 易错点
>
> 常数项可直接代零，求高阶导还要乘阶乘。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/112/5-a.webp)

</details>

### 一、第 6 小题 · 分块伴随与分块求逆

<a id="q-6"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-26)

![一、第 6 小题原题](../../web/dist/linalg-archive/112/6-q.webp)

<details>
<summary>查看破题提示</summary>

先按块乘法定位未知块。块对角的伴随矩阵每块都要乘另一块的行列式；上三角块阵求逆，可从对角块逆向右上块回代。

> ⚠️ 易错点
>
> 遇到奇异块时用代数余子式，不能直接套含逆矩阵的公式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/112/6-a.webp)

</details>

## 第二大题 · 选择题

### 二、第 1 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![二、第 1 小题原题](../../web/dist/linalg-archive/112/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![二、第 1 小题原参考答案](../../web/dist/linalg-archive/112/7-a.webp)

</details>

### 二、第 2 小题 · 特征向量的线性组合

<a id="q-8"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![二、第 2 小题原题](../../web/dist/linalg-archive/112/8-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案</summary>

![二、第 2 小题原参考答案](../../web/dist/linalg-archive/112/8-a.webp)

</details>

### 二、第 3 小题 · 谱变换、迹和行列式

<a id="q-9"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![二、第 3 小题原题](../../web/dist/linalg-archive/112/9-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![二、第 3 小题原参考答案](../../web/dist/linalg-archive/112/9-a.webp)

</details>

### 二、第 4 小题 · 向量组表示及等价性

<a id="q-10"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![二、第 4 小题原题](../../web/dist/linalg-archive/112/10-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案</summary>

![二、第 4 小题原参考答案](../../web/dist/linalg-archive/112/10-a.webp)

</details>

### 二、第 5 小题 · 代数余子式与伴随矩阵位置

<a id="q-11"></a>

4 分 · PDF 题面第 322 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![二、第 5 小题原题](../../web/dist/linalg-archive/112/11-q.webp)

<details>
<summary>查看破题提示</summary>

删第 $i$ 行和第 $j$ 列取余子式，乘 $(-1)^{i+j}$ 得代数余子式。伴随阵的 $(i,j)$ 元取的是原阵的 $(j,i)$ 代数余子式。

> ⚠️ 易错点
>
> 求单个元素也要先把下标互换。

</details>

<details>
<summary>查看参考答案</summary>

![二、第 5 小题原参考答案](../../web/dist/linalg-archive/112/11-a.webp)

</details>

## 解答题

### 第三大题 · 结构行列式化简

<a id="q-12"></a>

14 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![第三大题原题](../../web/dist/linalg-archive/112/12-q.webp)

<details>
<summary>查看破题提示</summary>

先找重复系数、稀疏行列和分块结构，用倍加造零，记录交换和提取的因子，再用三角积或余子式求值。

> ⚠️ 易错点
>
> 三类变换对行列式的影响不同。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/112/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

14 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/112/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/112/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/112/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/112/14-a.webp)

</details>

### 第六大题 · 实对称矩阵正交对角化

<a id="q-15"></a>

12 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第六大题原题](../../web/dist/linalg-archive/112/15-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/112/15-a.webp)

</details>

### 第七大题 · 特征向量的线性组合

<a id="q-16"></a>

6 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![第七大题原题](../../web/dist/linalg-archive/112/16-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $v=\sum_i p_i$。无关性保证 $v\ne0$。若 $Av=\lambda v$，则 $\sum_i(\lambda_i-\lambda)p_i=0$，无关性逐项给 $\lambda_i=\lambda$。反过来，若这些特征值同为 $\lambda$，直接按线性性得 $Av=\lambda v$。

![第七大题原参考答案](../../web/dist/linalg-archive/112/16-a.webp)

</details>

## 附加题

### 附加四题 · 主元列、秩与极大无关组

<a id="q-17"></a>

10 分 · PDF 题面第 323 页 / 参考答案第 324 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![附加四题原题](../../web/dist/linalg-archive/112/17-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![附加四题原参考答案](../../web/dist/linalg-archive/112/17-a.webp)

</details>

### 附加五题 · 非齐次方程组的参数和通解

<a id="q-18"></a>

14 分 · PDF 题面第 323 页 / 参考答案第 325 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![附加五题原题](../../web/dist/linalg-archive/112/18-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![附加五题原参考答案](../../web/dist/linalg-archive/112/18-a.webp)

</details>

### 附加六题 · 实对称矩阵正交对角化

<a id="q-19"></a>

12 分 · PDF 题面第 324 页 / 参考答案第 325 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![附加六题原题](../../web/dist/linalg-archive/112/19-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![附加六题原参考答案](../../web/dist/linalg-archive/112/19-a.webp)

</details>
