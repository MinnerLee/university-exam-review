# 卷 113 2010–2011 学年第一学期《线性代数》期末考试试题（A 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-113)

《大邮数学集》v1.5.0 · PDF 第 326–328 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式的单行或单列线性

<a id="q-1"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 1 小题原题](../../web/dist/linalg-archive/113/1-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/113/1-a.webp)

</details>

### 一、第 2 小题 · 行最简形与等价标准形

<a id="q-2"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 2 小题原题](../../web/dist/linalg-archive/113/2-q.webp)

<details>
<summary>查看破题提示</summary>

从左往右找主元，行倍加消除主元列其他分量。只求等价标准形时，求秩以后按原尺寸写左上角的单位块。

> ⚠️ 易错点
>
> 行最简形用行变换，等价允许行列变换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/113/2-a.webp)

</details>

### 一、第 3 小题 · 含参向量相关性

<a id="q-3"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 3 小题原题](../../web/dist/linalg-archive/113/3-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/113/3-a.webp)

</details>

### 一、第 4 小题 · 范德蒙德行列式

<a id="q-4"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 4 小题原题](../../web/dist/linalg-archive/113/4-q.webp)

<details>
<summary>查看破题提示</summary>

整理成按幂次排列的矩阵。记录行列重排的符号，用各底数之差的乘积读取所求因式或全部根。

> ⚠️ 易错点
>
> 底数次序改变时，差因子的方向也改变。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/113/4-a.webp)

</details>

### 一、第 5 小题 · 用矩阵多项式凑逆

<a id="q-5"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 5 小题原题](../../web/dist/linalg-archive/113/5-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/113/5-a.webp)

</details>

### 一、第 6 小题 · 数值逆矩阵和分块逆

<a id="q-6"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 6 小题原题](../../web/dist/linalg-archive/113/6-q.webp)

<details>
<summary>查看破题提示</summary>

横拼 $(A\mid I)$ 进行同步行消元。左边化为 $I$，右边才是逆；分块矩阵可以先展开块乘法等式。

> ⚠️ 易错点
>
> 终点核对 $AA^{-1}=I$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/113/6-a.webp)

</details>

### 一、第 7 小题 · 非齐次方程组的参数和通解

<a id="q-7"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 7 小题原题](../../web/dist/linalg-archive/113/7-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/113/7-a.webp)

</details>

### 一、第 8 小题 · 谱变换、迹和行列式

<a id="q-8"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 8 小题原题](../../web/dist/linalg-archive/113/8-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/113/8-a.webp)

</details>

### 一、第 9 小题 · 由表达式写二次型矩阵

<a id="q-9"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-61)

![一、第 9 小题原题](../../web/dist/linalg-archive/113/9-q.webp)

<details>
<summary>查看破题提示</summary>

平方项系数填对角。混合项系数均分到两个对称位置；若题面给非对称的 $M$，取 $(M+M^T)/2$。

> ⚠️ 易错点
>
> 写完展开一次核对交叉项。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/113/9-a.webp)

</details>

### 一、第 10 小题 · 范德蒙德行列式

<a id="q-10"></a>

4 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 10 小题原题](../../web/dist/linalg-archive/113/10-q.webp)

<details>
<summary>查看破题提示</summary>

整理成按幂次排列的矩阵。记录行列重排的符号，用各底数之差的乘积读取所求因式或全部根。

> ⚠️ 易错点
>
> 底数次序改变时，差因子的方向也改变。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/113/10-a.webp)

</details>

## 解答题

### 第二大题 · 结构行列式化简

<a id="q-11"></a>

10 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![第二大题原题](../../web/dist/linalg-archive/113/11-q.webp)

<details>
<summary>查看破题提示</summary>

先找重复系数、稀疏行列和分块结构，用倍加造零，记录交换和提取的因子，再用三角积或余子式求值。

> ⚠️ 易错点
>
> 三类变换对行列式的影响不同。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/113/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

10 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/113/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/113/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

10 分 · PDF 题面第 326 页 / 参考答案第 327 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/113/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/113/13-a.webp)

</details>

### 第五大题 · 公共解与由通解反推

<a id="q-14"></a>

12 分 · PDF 题面第 327 页 / 参考答案第 328 页 · [回看对应考点](../../notes/linear-algebra-review.md#systems-common)

![第五大题原题](../../web/dist/linalg-archive/113/14-q.webp)

<details>
<summary>查看破题提示</summary>

把一套方程的通解代入另一套条件求参数；齐次公共解也可直接叠放系数矩阵。

> ⚠️ 易错点
>
> 非齐次的解本身未必在核中，两解之差才一定在。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/113/14-a.webp)

</details>

### 第六大题 · 实对称矩阵正交对角化

<a id="q-15"></a>

12 分 · PDF 题面第 327 页 / 参考答案第 328 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第六大题原题](../../web/dist/linalg-archive/113/15-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/113/15-a.webp)

</details>

### 第七大题 · 伴随矩阵等式与可逆性

<a id="q-16"></a>

6 分 · PDF 题面第 327 页 / 参考答案第 328 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![第七大题原题](../../web/dist/linalg-archive/113/16-q.webp)

<details>
<summary>查看破题提示</summary>

从 $AA^*=(\det A)I$ 出发代入题设。若推得 $AA^T=0$，用行向量长度排除非零实矩阵；若推得 $A^2=0$，继续结合伴随矩阵的秩分类。

> ⚠️ 易错点
>
> 仅有 $A^2=0$ 无法推出 $A=0$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

假设 $\det A=0$。则 $AA^*=(\det A)I=0$。代入 $A^*=A^T$，得到 $AA^T=0$。其第 $i$ 个对角元是 $A$ 第 $i$ 行各实元素的平方和，所以每行都为零。这与题设 $A\ne0$ 矛盾，故 $\det A\ne0$。

![第七大题原参考答案](../../web/dist/linalg-archive/113/16-a.webp)

</details>
