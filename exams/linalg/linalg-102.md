# 卷 102 2020–2021 学年第一学期《线性代数》期末考试试题（A 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-102)

《大邮数学集》v1.5.0 · PDF 第 292–294 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 矩阵高次幂与降阶

<a id="q-1"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-22)

![一、第 1 小题原题](../../web/dist/linalg-archive/102/1-q.webp)

<details>
<summary>查看破题提示</summary>

查找周期、低阶零幂、秩一关系或消去多项式，把高次幂降为较低次的组合，并对 $k=0,1$ 验算。

> ⚠️ 易错点
>
> 矩阵幂不能逐元素计算。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/102/1-a.webp)

</details>

### 一、第 2 小题 · 伴随矩阵的行列式与迭代

<a id="q-2"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 2 小题原题](../../web/dist/linalg-archive/102/2-q.webp)

<details>
<summary>查看破题提示</summary>

可逆时 $A^*=(\det A)A^{-1}$。取行列式得 $\det(A^*)=(\det A)^{n-1}$；迭代时再应用一次。

> ⚠️ 易错点
>
> 常数提离行列式要取矩阵阶数次幂。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/102/2-a.webp)

</details>

### 一、第 3 小题 · 空间直线的点向式

<a id="q-3"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-lines)

![一、第 3 小题原题](../../web/dist/linalg-archive/102/3-q.webp)

<details>
<summary>查看破题提示</summary>

找直线上一点和非零方向。与平面垂直时直接取其法向量；平行于两个相交平面时取法向量叉积；已知交点在另一条直线时先参数化交点。

> ⚠️ 易错点
>
> 方向某个分量为零时用参数式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/102/3-a.webp)

</details>

### 一、第 4 小题 · 行列式的单行或单列线性

<a id="q-4"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 4 小题原题](../../web/dist/linalg-archive/102/4-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/102/4-a.webp)

</details>

### 一、第 5 小题 · 非齐次方程组的参数和通解

<a id="q-5"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 5 小题原题](../../web/dist/linalg-archive/102/5-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/102/5-a.webp)

</details>

### 一、第 6 小题 · 用矩阵多项式凑逆

<a id="q-6"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 6 小题原题](../../web/dist/linalg-archive/102/6-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/102/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/102/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/102/7-a.webp)

</details>

### 一、第 8 小题 · 正定判别及保正定

<a id="q-8"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 8 小题原题](../../web/dist/linalg-archive/102/8-q.webp)

<details>
<summary>查看破题提示</summary>

实对称矩阵可检查顺序主子式或特征值。证明 $C^TAC$ 正定时，对任意 $x\ne0$ 用满列秩保证 $Cx\ne0$。

> ⚠️ 易错点
>
> 主对角元全正或行列式为正均不充分。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/102/8-a.webp)

</details>

### 一、第 9 小题 · 谱变换、迹和行列式

<a id="q-9"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 9 小题原题](../../web/dist/linalg-archive/102/9-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/102/9-a.webp)

</details>

### 一、第 10 小题 · 行最简形与等价标准形

<a id="q-10"></a>

3 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 10 小题原题](../../web/dist/linalg-archive/102/10-q.webp)

<details>
<summary>查看破题提示</summary>

从左往右找主元，行倍加消除主元列其他分量。只求等价标准形时，求秩以后按原尺寸写左上角的单位块。

> ⚠️ 易错点
>
> 行最简形用行变换，等价允许行列变换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/102/10-a.webp)

</details>

## 解答题

### 第二大题 · 主元列、秩与极大无关组

<a id="q-11"></a>

12 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第二大题原题](../../web/dist/linalg-archive/102/11-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/102/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

12 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/102/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/102/12-a.webp)

</details>

### 第四大题 · 实对称矩阵正交对角化

<a id="q-13"></a>

14 分 · PDF 题面第 292 页 / 参考答案第 293 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第四大题原题](../../web/dist/linalg-archive/102/13-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/102/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

14 分 · PDF 题面第 293 页 / 参考答案第 294 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/102/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/102/14-a.webp)

</details>

### 第六大题 · 循环向量组的相关性

<a id="q-15"></a>

12 分 · PDF 题面第 293 页 / 参考答案第 294 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第六大题原题](../../web/dist/linalg-archive/102/15-q.webp)

<details>
<summary>查看破题提示</summary>

把新向量的线性组合设为零，对每个旧向量收集系数。按环依次推出参数关系，最终闭环检查是否有非零解。

> ⚠️ 易错点
>
> 有减号时要重写递推关系。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $c_i$ 是循环新向量的线性关系系数。收集每个旧向量 $\alpha_i$ 的系数得 $c_i+c_{i-1}=0$，下标按循环取值。故沿一圈 $c_1=(-1)^s c_1$。奇数 $s$ 只有零解，所以新向量组无关；偶数 $s$ 可取 $1,-1,\ldots,-1$，因此相关。

![第六大题原参考答案](../../web/dist/linalg-archive/102/15-a.webp)

</details>

### 第七大题 · Gram 矩阵与满秩分解

<a id="q-16"></a>

6 分 · PDF 题面第 293 页 / 参考答案第 294 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![第七大题原题](../../web/dist/linalg-archive/102/16-q.webp)

<details>
<summary>查看破题提示</summary>

用 $x^TB^TBx=\

> ⚠️ 易错点
>
> Bx\

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/102/16-a.webp)

</details>
