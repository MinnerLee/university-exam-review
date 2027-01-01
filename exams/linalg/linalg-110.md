# 卷 110 2012–2013 学年第一学期线性代数期末试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-110)

《大邮数学集》v1.5.0 · PDF 第 316–318 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式多项式取系数

<a id="q-1"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-14)

![一、第 1 小题原题](../../web/dist/linalg-archive/110/1-q.webp)

<details>
<summary>查看破题提示</summary>

筛出目标次数涉及的行列组合，不同项不能占用同一行或列，最后按排列符号求和。

> ⚠️ 易错点
>
> 常数项可直接代零，求高阶导还要乘阶乘。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/110/1-a.webp)

</details>

### 一、第 2 小题 · 分块伴随与分块求逆

<a id="q-2"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-26)

![一、第 2 小题原题](../../web/dist/linalg-archive/110/2-q.webp)

<details>
<summary>查看破题提示</summary>

先按块乘法定位未知块。块对角的伴随矩阵每块都要乘另一块的行列式；上三角块阵求逆，可从对角块逆向右上块回代。

> ⚠️ 易错点
>
> 遇到奇异块时用代数余子式，不能直接套含逆矩阵的公式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/110/2-a.webp)

</details>

### 一、第 3 小题 · 初等矩阵与左行右列

<a id="q-3"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 3 小题原题](../../web/dist/linalg-archive/110/3-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/110/3-a.webp)

</details>

### 一、第 4 小题 · 行最简形与等价标准形

<a id="q-4"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 4 小题原题](../../web/dist/linalg-archive/110/4-q.webp)

<details>
<summary>查看破题提示</summary>

从左往右找主元，行倍加消除主元列其他分量。只求等价标准形时，求秩以后按原尺寸写左上角的单位块。

> ⚠️ 易错点
>
> 行最简形用行变换，等价允许行列变换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/110/4-a.webp)

</details>

### 一、第 5 小题 · 平面方程与共面

<a id="q-5"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-planes)

![一、第 5 小题原题](../../web/dist/linalg-archive/110/5-q.webp)

<details>
<summary>查看破题提示</summary>

用平面内两条不平行向量叉乘，再代入已知点。两直线平行时用直线方向和两线上点差各作一个方向。

> ⚠️ 易错点
>
> 代回核对题目给的点及所有方向。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/110/5-a.webp)

</details>

### 一、第 6 小题 · 齐次方程与基础解系

<a id="q-6"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 6 小题原题](../../web/dist/linalg-archive/110/6-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/110/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/110/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/110/7-a.webp)

</details>

### 一、第 8 小题 · 正定判别及保正定

<a id="q-8"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 8 小题原题](../../web/dist/linalg-archive/110/8-q.webp)

<details>
<summary>查看破题提示</summary>

实对称矩阵可检查顺序主子式或特征值。证明 $C^TAC$ 正定时，对任意 $x\ne0$ 用满列秩保证 $Cx\ne0$。

> ⚠️ 易错点
>
> 主对角元全正或行列式为正均不充分。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/110/8-a.webp)

</details>

### 一、第 9 小题 · 空间曲线和立体的投影

<a id="q-9"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#space-curves)

![一、第 9 小题原题](../../web/dist/linalg-archive/110/9-q.webp)

<details>
<summary>查看破题提示</summary>

曲线投影通常联立消去垂直于投影面的坐标。立体投影要比较该方向的上下界，写出存在这一坐标的条件。

> ⚠️ 易错点
>
> 检查根号、符号和参数的可取范围，避免平方引入伪点。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/110/9-a.webp)

</details>

### 一、第 10 小题 · 线性空间与封闭性

<a id="q-10"></a>

4 分 · PDF 题面第 316 页 / 参考答案第 317 页 · [回看对应考点](../../notes/linear-algebra-review.md#linear-space-properties)

![一、第 10 小题原题](../../web/dist/linalg-archive/110/10-q.webp)

<details>
<summary>查看破题提示</summary>

查零元素、加法和数乘封闭。常见子空间用齐次约束验证，低于指定次数的多项式允许最高项抵消。

> ⚠️ 易错点
>
> 固定次数的多项式一般不构成空间。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/110/10-a.webp)

</details>

## 解答题

### 第二大题 · 矩阵方程的乘法顺序

<a id="q-11"></a>

8 分 · PDF 题面第 316 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第二大题原题](../../web/dist/linalg-archive/110/11-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/110/11-a.webp)

</details>

### 第三大题 · 含参向量相关性

<a id="q-12"></a>

8 分 · PDF 题面第 316 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第三大题原题](../../web/dist/linalg-archive/110/12-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/110/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

8 分 · PDF 题面第 316 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/110/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/110/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 317 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/110/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/110/14-a.webp)

</details>

### 第六大题 · 相似对角化与重根

<a id="q-15"></a>

8 分 · PDF 题面第 317 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第六大题原题](../../web/dist/linalg-archive/110/15-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/110/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 317 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/110/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/110/16-a.webp)

</details>

### 第八大题 · Gram 矩阵与满秩分解

<a id="q-17"></a>

6 分 · PDF 题面第 317 页 / 参考答案第 318 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![第八大题原题](../../web/dist/linalg-archive/110/17-q.webp)

<details>
<summary>查看破题提示</summary>

用 $x^TB^TBx=\

> ⚠️ 易错点
>
> Bx\

</details>

<details>
<summary>查看参考答案与分步解析</summary>

将向量按列排成 $U$，题目中的矩阵为 Gram 矩阵 $G=U^TU$。任意非零 $x$ 给 $Ux\ne0$，故 $x^TGx=\|Ux\|^2>0$。$G$ 实对称且正定，特征值全正，相乘得到 $\det G>0$。

![第八大题原参考答案](../../web/dist/linalg-archive/110/17-a.webp)

</details>
