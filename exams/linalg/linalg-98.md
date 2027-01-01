# 卷 98 2025–2026 学年第一学期《线性代数》期末考试试题（A 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-98)

《大邮数学集》v1.5.0 · PDF 第 280–282 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 选择题

### 一、第 1 小题 · 主元列、秩与极大无关组

<a id="q-1"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![一、第 1 小题原题](../../web/dist/linalg-archive/98/1-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

第三个向量等于前两者之和。前两者的第二个分量分别是 $1,0$，又都是非零向量，故不成比例。它们构成该张成空间的一组基，维数为 $2$，选 B。

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/98/1-a.webp)

</details>

### 一、第 2 小题 · 等对角与等非对角行列式

<a id="q-2"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![一、第 2 小题原题](../../web/dist/linalg-archive/98/2-q.webp)

<details>
<summary>查看破题提示</summary>

写成 $(a-b)I+b\mathbf1\mathbf1^T$。全 1 方向上的特征值为 $a+(n-1)b$，各分量和为 0 的子空间上为 $a-b$，按重数相乘。

> ⚠️ 易错点
>
> 全过程无须除以 $a-b$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $J$ 为全 1 矩阵，把题中矩阵写成 $(a-b)I+bJ$。对 $(1,1,1)^T$，$J$ 的作用是乘 $3$。对坐标和为零的两个独立向量，$J$ 的作用是乘 $0$。因此三个特征值为 $a+2b,a-b,a-b$，行列式是 $(a+2b)(a-b)^2$，选 A。

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/98/2-a.webp)

</details>

### 一、第 3 小题 · 乘积的秩与零乘积

<a id="q-3"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 3 小题原题](../../web/dist/linalg-archive/98/3-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

$AB$ 的尺寸是 $m\times m$，且 $r(AB)\le r(A)\le n$。当 $m>n$ 时，$r(AB)<m$，于是 $\det(AB)=0$，选 B。若 $m<n$，可取 $A=(I_m\ \ 0)$ 与 $B=A^T$ 使乘积为 $I_m$，也可取零矩阵使行列式为 0。

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/98/3-a.webp)

</details>

### 一、第 4 小题 · 分块伴随与分块求逆

<a id="q-4"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-26)

![一、第 4 小题原题](../../web/dist/linalg-archive/98/4-q.webp)

<details>
<summary>查看破题提示</summary>

先按块乘法定位未知块。块对角的伴随矩阵每块都要乘另一块的行列式；上三角块阵求逆，可从对角块逆向右上块回代。

> ⚠️ 易错点
>
> 遇到奇异块时用代数余子式，不能直接套含逆矩阵的公式。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

先考虑两个块均可逆的情形。$C^{-1}=\operatorname{diag}(A^{-1},B^{-1})$，$\det C=\det A\det B$。相乘即得

$$
C^*=\operatorname{diag}((\det B)A^*,(\det A)B^*).
$$

两边矩阵元素都是原各元素的多项式。令 $A,B$ 分别变为 $A+tI,B+tI$，除去有限个 $t$ 后两块可逆，再令 $t\to0$，故奇异时公式也成立，选 D。

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/98/4-a.webp)

</details>

### 一、第 5 小题 · 线性表示的可替换条件

<a id="q-5"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 5 小题原题](../../web/dist/linalg-archive/98/5-q.webp)

<details>
<summary>查看破题提示</summary>

写出表示式，去掉某个向量后便不能表示，说明该向量的系数不为零。移项除以此系数，得到用新向量替换旧向量的表示。

> ⚠️ 易错点
>
> 先写清哪个系数不为零，再除法。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

写 $\beta=c_1\alpha_1+\cdots+c_m\alpha_m$。如果 $c_m=0$，就与 $\beta$ 不能由 (I) 表示矛盾，所以 $c_m\ne0$。移项除以 $c_m$ 得到用 (II) 表示 $\alpha_m$ 的式子。若 $\alpha_m$ 也能由 (I) 表示，代回原式会使 $\beta$ 能由 (I) 表示，同样矛盾，选 B。

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/98/5-a.webp)

</details>

### 一、第 6 小题 · 齐次方程与基础解系

<a id="q-6"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 6 小题原题](../../web/dist/linalg-archive/98/6-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

存在非零的 $n$ 阶子式意味着系数阵有 $n$ 个独立列，$r(A)=n$，零空间维数 $n-r(A)=0$，选 C。若 $m<n$，只有 $r(A)\le m$，因此能断定基础解系至少有 $n-m$ 个向量。取 $A=0$ 即可看出不一定恰好有这么多个。

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/98/6-a.webp)

</details>

### 一、第 7 小题 · 特征向量的线性组合

<a id="q-7"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![一、第 7 小题原题](../../web/dist/linalg-archive/98/7-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

$A(\beta_1+\beta_2)=\lambda_1\beta_1+\lambda_2\beta_2$。不同特征值的 $\beta_1,\beta_2$ 线性无关。当 $\lambda_2=0$ 时，新向量是 $\beta_1$ 的倍数。反过来，若它是 $\beta_1$ 的倍数，比较 $\beta_2$ 系数得到 $\lambda_2=0$。故无关的充要条件是 $\lambda_2\ne0$，选 D。

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/98/7-a.webp)

</details>

### 一、第 8 小题 · 相似对角化与重根

<a id="q-8"></a>

3 分 · PDF 题面第 280 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![一、第 8 小题原题](../../web/dist/linalg-archive/98/8-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

由 $AP=P\operatorname{diag}(1,1,2)$ 可按列读出 $A\alpha_1=\alpha_1,A\alpha_2=\alpha_2,A\alpha_3=2\alpha_3$。所以 $A(\alpha_1+\alpha_2)=\alpha_1+\alpha_2$。$Q$ 的列相当于把原第一列加上第二列，保持可逆。按新列顺序读特征值得 $Q^{-1}AQ=\operatorname{diag}(1,1,2)$，选 B。

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/98/8-a.webp)

</details>

### 一、第 9 小题 · 惯性与二次型的秩

<a id="q-9"></a>

3 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-62)

![一、第 9 小题原题](../../web/dist/linalg-archive/98/9-q.webp)

<details>
<summary>查看破题提示</summary>

写出对称矩阵，配方或对角化后数正、负、零平方项。正负个数给惯性，非零个数给秩；参数临界值单独代入。

> ⚠️ 易错点
>
> 惯性相同判合同，正交相似需要全部特征值及重数一致。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

矩阵的对角为 $a$，非对角为 $1$，故写成 $(a-1)I+J$。谱为 $a+2,a-1,a-1$。后两个相等，要使总数为一个正、两个负，必须 $a+2>0$ 且 $a-1<0$，即 $-2<a<1$，选 C。端点有零特征值。

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/98/9-a.webp)

</details>

### 一、第 10 小题 · 二次曲面的分类与旋转

<a id="q-10"></a>

3 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadric-classification)

![一、第 10 小题原题](../../web/dist/linalg-archive/98/10-q.webp)

<details>
<summary>查看破题提示</summary>

交叉项先正交消去，右端归一后按平方项的正负和缺项分类。旋转曲面把离旋转轴的距离平方换成两项坐标平方和。

> ⚠️ 易错点
>
> 缺项也可能给出两个平面或空集；检查右端的符号。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

矩阵为 $-I+2J$，谱为 $5,-1,-1$。正交换坐标后，曲面写成 $5u^2-v^2-w^2=2$。因此 $u$ 的范围为 $u\ge\sqrt{2/5}$ 或 $u\le-\sqrt{2/5}$，两部分分离，选 B，双叶双曲面。

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/98/10-a.webp)

</details>

## 解答题

### 第二大题 · 行列式方程与造零

<a id="q-11"></a>

8 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-12)

![第二大题原题](../../web/dist/linalg-archive/98/11-q.webp)

<details>
<summary>查看破题提示</summary>

保留参数，做倍加消去共项，找出方便展开的行列，最后分解多项式求根。

> ⚠️ 易错点
>
> 不要提前除以可能为零的参数式。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

转置不改变行列式。先对题目的矩阵转置，使需要消去的公共 $x$ 结构排在同一行，再对转置矩阵做列变换，作 $C_2\leftarrow C_2-2C_1$，得到常数列 $(2,1,2,3)^T$。再作 $C_3\leftarrow C_3-3C_1$，得到 $(3,1,x+1,4)^T$。最后作 $C_4\leftarrow C_4-4C_1$，得到 $(8,1,x+1,9)^T$，于是 $C_4-C_3=(5,0,0,5)^T$。执行此倍加，再令 $R_4\leftarrow R_4-R_1$，末列只剩首行的 $5$。按此列展开可得

$$
f(x)=-5
\begin{vmatrix}
x-1&1&1\\
x-2&2&x+1\\
-1&1&1
\end{vmatrix}.
$$

小行列式第一行减第三行后为 $(x,0,0)$。其值为 $x(2-(x+1))=x(1-x)$，因此 $f(x)=5x(x-1)$，实根为 $0,1$。

![第二大题原参考答案](../../web/dist/linalg-archive/98/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

12 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/98/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

左乘 $A$ 并移项，得 $(A-2I)B=4A$。因此
$(A-2I)(B-4I)=4A-4(A-2I)=8I$。两因子均为同阶方阵，乘积可逆，故 $A-2I$ 与 $B-4I$ 均可逆。

由 $AB-4A=2B$ 得 $A(B-4I)=2B$，故 $A=2B(B-4I)^{-1}=2I+8(B-4I)^{-1}$。题给 $B$ 对应
$B-4I=\begin{pmatrix}-3&-2&0\\1&-2&0\\0&0&-2\end{pmatrix}$。左上块行列式为 $8$，逆块为 $\tfrac18\begin{pmatrix}-2&2\\-1&-3\end{pmatrix}$，末块逆为 $-\tfrac12$，因此

$$
A=\begin{pmatrix}0&2&0\\-1&-1&0\\0&0&-2\end{pmatrix}.
$$

![第三大题原参考答案](../../web/dist/linalg-archive/98/12-a.webp)

</details>

### 第四大题 · 单位矩阵加秩一矩阵

<a id="q-13"></a>

12 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第四大题原题](../../web/dist/linalg-archive/98/13-q.webp)

<details>
<summary>查看破题提示</summary>

识别 $aI+uv^T$，利用 $(uv^T)^2=(v^Tu)uv^T$。列多线性给出 $\det(aI+uv^T)=a^{n-1}(a+v^Tu)$。

> ⚠️ 易错点
>
> 外积 $uv^T$ 是矩阵，内积 $v^Tu$ 是标量。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

四列组成 $M=aI+uv^T$，其中 $u=(1,1,1,1)^T$、$v=(1,2,3,4)^T$。$v^Tu=10$，所以 $u$ 方向的特征值为 $a+10$，$v^Tx=0$ 的三个独立方向上为 $a$，$\det M=a^3(a+10)$。相关参数为 $a=0,-10$。

$a=0$ 时第 $i$ 列为 $iu$，可取第一列，后三列分别是第一列的 $2,3,4$ 倍。$a=-10$ 时，$Mu=0$，即四列之和为零。此时核恰为 $\operatorname{span}\{u\}$，任何满足第四坐标为零的核向量只能是零，故前三列独立。第四列为前三列之和的相反数。

![第四大题原参考答案](../../web/dist/linalg-archive/98/13-a.webp)

</details>

### 第五大题 · 法方程与异常参数

<a id="q-14"></a>

14 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#systems-common)

![第五大题原题](../../web/dist/linalg-archive/98/14-q.webp)

<details>
<summary>查看破题提示</summary>

先用增广秩确定原方程的异常参数，再用该值构造 $A^TA$ 与 $A^Tb$，消元求法方程通解，最后代回。

> ⚠️ 易错点
>
> 齐次的 $A^TAx=0$ 与 $Ax=0$ 同解，非齐次时需分别讨论。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

按截图逐行抄出 $A=\begin{pmatrix}1&1&1-a\\1&0&a\\a+1&1&a+1\end{pmatrix}$。此时 $R_3-R_1-aR_2$ 的第三列是 $a(2-a)$，右端是 $a-2$。所以 $a=0$ 时无解，$a=2$ 时相容。取 $a=0$，

$$
A=\begin{pmatrix}1&1&1\\1&0&0\\1&1&1\end{pmatrix}.
$$

设 $s=x_1+x_2+x_3$，则 $Ax=(s,x_1,s)^T$。法方程等价于 $A^T(s,x_1-1,s+2)^T=0$。第二列给 $2s+2=0$，第一列再给 $x_1-1=0$。因此 $s=-1,x_1=1,x_2+x_3=-2$，通解为 $(1,-2,0)^T+t(0,1,-1)^T$，$t\in\mathbb R$。

![第五大题原参考答案](../../web/dist/linalg-archive/98/14-a.webp)

</details>

### 第六大题 · 空间曲线和立体的投影

<a id="q-15"></a>

12 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#space-curves)

![第六大题原题](../../web/dist/linalg-archive/98/15-q.webp)

<details>
<summary>查看破题提示</summary>

曲线投影通常联立消去垂直于投影面的坐标。立体投影要比较该方向的上下界，写出存在这一坐标的条件。

> ⚠️ 易错点
>
> 检查根号、符号和参数的可取范围，避免平方引入伪点。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

对固定 $(x,y)$，锥面给 $z=\sqrt{x^2+y^2}\ge0$，柱面上方分支给 $z=\sqrt{2x}$，必须 $x\ge0$。所围立体在这两个高度之间有点的条件是 $\sqrt{x^2+y^2}\le\sqrt{2x}$。平方后为 $x^2+y^2\le2x$，配方得到 $(x-1)^2+y^2\le1$，它本身保证 $x\ge0$。投影是 $z=0$ 平面内这个闭圆盘。

![第六大题原参考答案](../../web/dist/linalg-archive/98/15-a.webp)

</details>

### 第七大题 · 由谱分解反求二次型矩阵

<a id="q-16"></a>

12 分 · PDF 题面第 281 页 / 参考答案第 282 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/98/16-q.webp)

<details>
<summary>查看破题提示</summary>

按 $A=\sum_i\lambda_i q_iq_i^T$ 重建。若一个谱方向不同，用 $A=aI+(b-a)qq^T$；加单位阵后特征值统一加 1。

> ⚠️ 易错点
>
> 必须确认题目给的是正交变换。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $Q=(q_1,q_2,q_3)$。由 $\operatorname{diag}(1,1,0)$ 和 $QQ^T=I$，得到 $A=q_1q_1^T+q_2q_2^T=I-q_3q_3^T$。题给 $q_3=(1,0,1)^T/\sqrt2$，所以

$$
A=\begin{pmatrix}1/2&0&-1/2\\0&1&0\\-1/2&0&1/2\end{pmatrix}.
$$

$Q^T(A+I)Q=\operatorname{diag}(2,2,1)$。对任意非零 $x=Qy$，$y\ne0$，故 $x^T(A+I)x=2y_1^2+2y_2^2+y_3^2>0$。

![第七大题原参考答案](../../web/dist/linalg-archive/98/16-a.webp)

</details>
