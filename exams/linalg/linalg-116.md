# 卷 116 2009–2010 学年第一学期《线性代数》期末考试试题（B 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-116)

《大邮数学集》v1.5.0 · PDF 第 335–337 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式的单行或单列线性

<a id="q-1"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 1 小题原题](../../web/dist/linalg-archive/116/1-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/116/1-a.webp)

</details>

### 一、第 2 小题 · 矩阵方程的乘法顺序

<a id="q-2"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 2 小题原题](../../web/dist/linalg-archive/116/2-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/116/2-a.webp)

</details>

### 一、第 3 小题 · 范德蒙德行列式

<a id="q-3"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 3 小题原题](../../web/dist/linalg-archive/116/3-q.webp)

<details>
<summary>查看破题提示</summary>

整理成按幂次排列的矩阵。记录行列重排的符号，用各底数之差的乘积读取所求因式或全部根。

> ⚠️ 易错点
>
> 底数次序改变时，差因子的方向也改变。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/116/3-a.webp)

</details>

### 一、第 4 小题 · 矩阵高次幂与降阶

<a id="q-4"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 4 小题原题](../../web/dist/linalg-archive/116/4-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/116/4-a.webp)

</details>

### 一、第 5 小题 · 相似对角化与重根

<a id="q-5"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![一、第 5 小题原题](../../web/dist/linalg-archive/116/5-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/116/5-a.webp)

</details>

### 一、第 6 小题 · 展开与异行余子式乘积和

<a id="q-6"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-13)

![一、第 6 小题原题](../../web/dist/linalg-archive/116/6-q.webp)

<details>
<summary>查看破题提示</summary>

按代数余子式展开。将给出的系数组合作为替换行，若替换后产生重复行，行列式为零。

> ⚠️ 易错点
>
> 题目给的是余子式时要先补上 $(-1)^{i+j}$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/116/6-a.webp)

</details>

### 一、第 7 小题 · 非齐次方程组的参数和通解

<a id="q-7"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 7 小题原题](../../web/dist/linalg-archive/116/7-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/116/7-a.webp)

</details>

### 一、第 8 小题 · 伴随矩阵的秩和零空间

<a id="q-8"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 8 小题原题](../../web/dist/linalg-archive/116/8-q.webp)

<details>
<summary>查看破题提示</summary>

秩不超过 $n-2$ 时所有 $n-1$ 阶子式为零。秩为 $n-1$ 时至少一个代数余子式不为零，且伴随阵各列落在一维零空间。

> ⚠️ 易错点
>
> 两列不相等不代表两列无关。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/116/8-a.webp)

</details>

### 一、第 9 小题 · 齐次方程与基础解系

<a id="q-9"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 9 小题原题](../../web/dist/linalg-archive/116/9-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/116/9-a.webp)

</details>

### 一、第 10 小题 · 谱变换、迹和行列式

<a id="q-10"></a>

4 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 10 小题原题](../../web/dist/linalg-archive/116/10-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/116/10-a.webp)

</details>

## 解答题

### 第二大题 · 结构行列式化简

<a id="q-11"></a>

8 分 · PDF 题面第 335 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![第二大题原题](../../web/dist/linalg-archive/116/11-q.webp)

<details>
<summary>查看破题提示</summary>

先找重复系数、稀疏行列和分块结构，用倍加造零，记录交换和提取的因子，再用三角积或余子式求值。

> ⚠️ 易错点
>
> 三类变换对行列式的影响不同。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/116/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 336 页 / 参考答案第 336 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/116/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/116/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 336 页 / 参考答案第 337 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/116/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/116/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

14 分 · PDF 题面第 336 页 / 参考答案第 337 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/116/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/116/14-a.webp)

</details>

### 第六大题 · 实对称矩阵正交对角化

<a id="q-15"></a>

12 分 · PDF 题面第 336 页 / 参考答案第 337 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第六大题原题](../../web/dist/linalg-archive/116/15-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/116/15-a.webp)

</details>

### 第七大题 · 谱变换、迹和行列式

<a id="q-16"></a>

6 分 · PDF 题面第 336 页 / 参考答案第 337 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![第七大题原题](../../web/dist/linalg-archive/116/16-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

幂等性使每个正整数次幂都等于 $A$，故所求为 $\det(I+nA)$。在 $A$ 的像上作用为恒等，在核上作用为零，两空间直和维数分别为 $r,n-r$。所以 $I+nA$ 的对应特征值是 $1+n$ 与 1，行列式为 $(1+n)^r$。

![第七大题原参考答案](../../web/dist/linalg-archive/116/16-a.webp)

</details>
