# 卷 117 2008–2009 学年第一学期《线性代数》期末考试试题（A 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-117)

《大邮数学集》v1.5.0 · PDF 第 338–340 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 转置乘积与矩阵多项式

<a id="q-1"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-21)

![一、第 1 小题原题](../../web/dist/linalg-archive/117/1-q.webp)

<details>
<summary>查看破题提示</summary>

先标尺寸，用左行右列计算矩阵乘积。转置乘积时整体反序；矩阵多项式先算幂再合并各项。

> ⚠️ 易错点
>
> $A^TB$ 与 $B^TA$ 互为转置，一般不相等。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/117/1-a.webp)

</details>

### 一、第 2 小题 · 乘积的秩与零乘积

<a id="q-2"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 2 小题原题](../../web/dist/linalg-archive/117/2-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/117/2-a.webp)

</details>

### 一、第 3 小题 · 伴随矩阵的行列式与迭代

<a id="q-3"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 3 小题原题](../../web/dist/linalg-archive/117/3-q.webp)

<details>
<summary>查看破题提示</summary>

可逆时 $A^*=(\det A)A^{-1}$。取行列式得 $\det(A^*)=(\det A)^{n-1}$；迭代时再应用一次。

> ⚠️ 易错点
>
> 常数提离行列式要取矩阵阶数次幂。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/117/3-a.webp)

</details>

### 一、第 4 小题 · 行列式的单行或单列线性

<a id="q-4"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 4 小题原题](../../web/dist/linalg-archive/117/4-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/117/4-a.webp)

</details>

### 一、第 5 小题 · 含参向量相关性

<a id="q-5"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 5 小题原题](../../web/dist/linalg-archive/117/5-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/117/5-a.webp)

</details>

### 一、第 6 小题 · 用矩阵多项式凑逆

<a id="q-6"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 6 小题原题](../../web/dist/linalg-archive/117/6-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/117/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/117/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/117/7-a.webp)

</details>

### 一、第 8 小题 · 谱变换、迹和行列式

<a id="q-8"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 8 小题原题](../../web/dist/linalg-archive/117/8-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/117/8-a.webp)

</details>

### 一、第 9 小题 · 非齐次方程组的参数和通解

<a id="q-9"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 9 小题原题](../../web/dist/linalg-archive/117/9-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/117/9-a.webp)

</details>

### 一、第 10 小题 · 由表达式写二次型矩阵

<a id="q-10"></a>

4 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-61)

![一、第 10 小题原题](../../web/dist/linalg-archive/117/10-q.webp)

<details>
<summary>查看破题提示</summary>

平方项系数填对角。混合项系数均分到两个对称位置；若题面给非对称的 $M$，取 $(M+M^T)/2$。

> ⚠️ 易错点
>
> 写完展开一次核对交叉项。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/117/10-a.webp)

</details>

## 解答题

### 第二大题 · 矩阵式因式分解后取行列式

<a id="q-11"></a>

10 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-25)

![第二大题原题](../../web/dist/linalg-archive/117/11-q.webp)

<details>
<summary>查看破题提示</summary>

先整理矩阵因子的共同部分，再分别取行列式。涉及两个逆加法时，尝试改写成共享同一个乘积的两个等式。

> ⚠️ 易错点
>
> 标量因子可以交换，矩阵因子一般不可以。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/117/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/117/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/117/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

12 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/117/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/117/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

12 分 · PDF 题面第 338 页 / 参考答案第 339 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/117/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/117/14-a.webp)

</details>

### 第六大题 · 相似对角化与重根

<a id="q-15"></a>

12 分 · PDF 题面第 339 页 / 参考答案第 340 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第六大题原题](../../web/dist/linalg-archive/117/15-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/117/15-a.webp)

</details>

### 第七大题 · 相似对角化与重根

<a id="q-16"></a>

4 分 · PDF 题面第 339 页 / 参考答案第 340 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第七大题原题](../../web/dist/linalg-archive/117/16-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

对任意 $x$，分解 $x=(2I-A)x+(A-I)x$。因为 $(A-I)(A-2I)=0$，第一项在特征值 1 的核空间，第二项在特征值 2 的核空间。两空间交集只有零向量，且分解覆盖全空间。分别取基拼在一起，便得到一组特征向量基，所以 $A$ 可对角化。

![第七大题原参考答案](../../web/dist/linalg-archive/117/16-a.webp)

</details>
