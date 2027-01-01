# 卷 100 2023–2024 学年第一学期《线性代数》期末考试试题（A 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-100)

《大邮数学集》v1.5.0 · PDF 第 287–289 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 结构行列式化简

<a id="q-1"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 1 小题原题](../../web/dist/linalg-archive/100/1-q.webp)

<details>
<summary>查看破题提示</summary>

先找重复系数、稀疏行列和分块结构，用倍加造零，记录交换和提取的因子，再用三角积或余子式求值。

> ⚠️ 易错点
>
> 三类变换对行列式的影响不同。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/100/1-a.webp)

</details>

### 一、第 2 小题 · 比较两个二次型的正交标准形

<a id="q-2"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![一、第 2 小题原题](../../web/dist/linalg-archive/100/2-q.webp)

<details>
<summary>查看破题提示</summary>

写出实对称矩阵，先比较迹或行列式；若这些相同，再比较完整的特征值及重数。谱一致即可分别正交对角化到同一个对角阵。

> ⚠️ 易错点
>
> 合同并不保证正交等价。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/100/2-a.webp)

</details>

### 一、第 3 小题 · 矩阵高次幂与降阶

<a id="q-3"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 3 小题原题](../../web/dist/linalg-archive/100/3-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/100/3-a.webp)

</details>

### 一、第 4 小题 · 非齐次方程组的参数和通解

<a id="q-4"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 4 小题原题](../../web/dist/linalg-archive/100/4-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/100/4-a.webp)

</details>

### 一、第 5 小题 · 伴随矩阵的行列式与迭代

<a id="q-5"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 5 小题原题](../../web/dist/linalg-archive/100/5-q.webp)

<details>
<summary>查看破题提示</summary>

可逆时 $A^*=(\det A)A^{-1}$。取行列式得 $\det(A^*)=(\det A)^{n-1}$；迭代时再应用一次。

> ⚠️ 易错点
>
> 常数提离行列式要取矩阵阶数次幂。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/100/5-a.webp)

</details>

### 一、第 6 小题 · 行最简形与等价标准形

<a id="q-6"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 6 小题原题](../../web/dist/linalg-archive/100/6-q.webp)

<details>
<summary>查看破题提示</summary>

从左往右找主元，行倍加消除主元列其他分量。只求等价标准形时，求秩以后按原尺寸写左上角的单位块。

> ⚠️ 易错点
>
> 行最简形用行变换，等价允许行列变换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/100/6-a.webp)

</details>

### 一、第 7 小题 · 含参向量相关性

<a id="q-7"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 7 小题原题](../../web/dist/linalg-archive/100/7-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/100/7-a.webp)

</details>

### 一、第 8 小题 · 伴随矩阵的秩和零空间

<a id="q-8"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 8 小题原题](../../web/dist/linalg-archive/100/8-q.webp)

<details>
<summary>查看破题提示</summary>

秩不超过 $n-2$ 时所有 $n-1$ 阶子式为零。秩为 $n-1$ 时至少一个代数余子式不为零，且伴随阵各列落在一维零空间。

> ⚠️ 易错点
>
> 两列不相等不代表两列无关。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/100/8-a.webp)

</details>

### 一、第 9 小题 · 初等矩阵与左行右列

<a id="q-9"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 288 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 9 小题原题](../../web/dist/linalg-archive/100/9-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/100/9-a.webp)

</details>

### 一、第 10 小题 · 单位矩阵加秩一矩阵

<a id="q-10"></a>

3 分 · PDF 题面第 287 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![一、第 10 小题原题](../../web/dist/linalg-archive/100/10-q.webp)

<details>
<summary>查看破题提示</summary>

识别 $aI+uv^T$，利用 $(uv^T)^2=(v^Tu)uv^T$。列多线性给出 $\det(aI+uv^T)=a^{n-1}(a+v^Tu)$。

> ⚠️ 易错点
>
> 外积 $uv^T$ 是矩阵，内积 $v^Tu$ 是标量。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/100/10-a.webp)

</details>

## 解答题

### 第二大题 · 相似对角化与重根

<a id="q-11"></a>

10 分 · PDF 题面第 287 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第二大题原题](../../web/dist/linalg-archive/100/11-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/100/11-a.webp)

</details>

### 第三大题 · 主元列、秩与极大无关组

<a id="q-12"></a>

12 分 · PDF 题面第 288 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第三大题原题](../../web/dist/linalg-archive/100/12-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/100/12-a.webp)

</details>

### 第四大题 · 非齐次方程组的参数和通解

<a id="q-13"></a>

14 分 · PDF 题面第 288 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第四大题原题](../../web/dist/linalg-archive/100/13-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/100/13-a.webp)

</details>

### 第五大题 · 矩阵方程的乘法顺序

<a id="q-14"></a>

14 分 · PDF 题面第 288 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第五大题原题](../../web/dist/linalg-archive/100/14-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/100/14-a.webp)

</details>

### 第六大题 · 相似对角化与重根

<a id="q-15"></a>

12 分 · PDF 题面第 288 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第六大题原题](../../web/dist/linalg-archive/100/15-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/100/15-a.webp)

</details>

### 第七大题 · 正交矩阵行列式与特征值

<a id="q-16"></a>

8 分 · PDF 题面第 288 页 / 参考答案第 289 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![第七大题原题](../../web/dist/linalg-archive/100/16-q.webp)

<details>
<summary>查看破题提示</summary>

由 $A^TA=I$ 得 $\det A=\pm1$。当 $\det A=-1$，用 $\det(I+A)=\det(A)\det(I+A^T)$ 推出 $\det(I+A)=0$。

> ⚠️ 易错点
>
> 实正交阵仍可能有共轭复特征值。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

由 $A^TA=I$，得 $I+A=A(I+A^T)$。取行列式，
$\det(I+A)=\det A\det(I+A^T)=-\det(I+A)$，所以 $\det(I+A)=0$。存在非零 $v$ 使 $(I+A)v=0$，也就是 $Av=-v$。

![第七大题原参考答案](../../web/dist/linalg-archive/100/16-a.webp)

</details>
