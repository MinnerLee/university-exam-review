# 卷 114 2010–2011 学年第一学期《线性代数》期末考试试题（B 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-114)

《大邮数学集》v1.5.0 · PDF 第 329–331 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式的单行或单列线性

<a id="q-1"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 1 小题原题](../../web/dist/linalg-archive/114/1-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/114/1-a.webp)

</details>

### 一、第 2 小题 · 矩阵高次幂与降阶

<a id="q-2"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 2 小题原题](../../web/dist/linalg-archive/114/2-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/114/2-a.webp)

</details>

### 一、第 3 小题 · 谱变换、迹和行列式

<a id="q-3"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 3 小题原题](../../web/dist/linalg-archive/114/3-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/114/3-a.webp)

</details>

### 一、第 4 小题 · 含参向量相关性

<a id="q-4"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 4 小题原题](../../web/dist/linalg-archive/114/4-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/114/4-a.webp)

</details>

### 一、第 5 小题 · 特征向量的线性组合

<a id="q-5"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![一、第 5 小题原题](../../web/dist/linalg-archive/114/5-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/114/5-a.webp)

</details>

### 一、第 6 小题 · 数值逆矩阵和分块逆

<a id="q-6"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 6 小题原题](../../web/dist/linalg-archive/114/6-q.webp)

<details>
<summary>查看破题提示</summary>

横拼 $(A\mid I)$ 进行同步行消元。左边化为 $I$，右边才是逆；分块矩阵可以先展开块乘法等式。

> ⚠️ 易错点
>
> 终点核对 $AA^{-1}=I$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/114/6-a.webp)

</details>

### 一、第 7 小题 · 范德蒙德行列式

<a id="q-7"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 7 小题原题](../../web/dist/linalg-archive/114/7-q.webp)

<details>
<summary>查看破题提示</summary>

整理成按幂次排列的矩阵。记录行列重排的符号，用各底数之差的乘积读取所求因式或全部根。

> ⚠️ 易错点
>
> 底数次序改变时，差因子的方向也改变。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/114/7-a.webp)

</details>

### 一、第 8 小题 · 用矩阵多项式凑逆

<a id="q-8"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 8 小题原题](../../web/dist/linalg-archive/114/8-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/114/8-a.webp)

</details>

### 一、第 9 小题 · 向量夹角、投影与面积

<a id="q-9"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-products)

![一、第 9 小题原题](../../web/dist/linalg-archive/114/9-q.webp)

<details>
<summary>查看破题提示</summary>

线面夹角用 $\sin\theta=

> ⚠️ 易错点
>
> v^Tn

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/114/9-a.webp)

</details>

### 一、第 10 小题 · 谱变换、迹和行列式

<a id="q-10"></a>

4 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 10 小题原题](../../web/dist/linalg-archive/114/10-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/114/10-a.webp)

</details>

## 解答题

### 第二大题 · 稀疏行列式递推

<a id="q-11"></a>

10 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第二大题原题](../../web/dist/linalg-archive/114/11-q.webp)

<details>
<summary>查看破题提示</summary>

沿稀疏行列展开，用 $D_0=1$ 和 $D_1$ 起步；三对角结构通常给 $D_n=dD_{n-1}-bcD_{n-2}$。

> ⚠️ 易错点
>
> 边角若还有非零项，应追加展开并验低阶值。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/114/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/114/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/114/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/114/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/114/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

12 分 · PDF 题面第 329 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/114/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/114/14-a.webp)

</details>

### 第六大题 · 惯性与二次型的秩

<a id="q-15"></a>

12 分 · PDF 题面第 330 页 / 参考答案第 330 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-62)

![第六大题原题](../../web/dist/linalg-archive/114/15-q.webp)

<details>
<summary>查看破题提示</summary>

写出对称矩阵，配方或对角化后数正、负、零平方项。正负个数给惯性，非零个数给秩；参数临界值单独代入。

> ⚠️ 易错点
>
> 惯性相同判合同，正交相似需要全部特征值及重数一致。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/114/15-a.webp)

</details>

### 第七大题 · 乘积的秩与零乘积

<a id="q-16"></a>

6 分 · PDF 题面第 330 页 / 参考答案第 331 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![第七大题原题](../../web/dist/linalg-archive/114/16-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $Bx=0$。左乘 $A$ 得 $ABx=0$，而 $AB=I_n$，所以 $x=0$。因此 $B$ 的列向量线性无关。这一步同时说明 $r(B)=n$。

![第七大题原参考答案](../../web/dist/linalg-archive/114/16-a.webp)

</details>
