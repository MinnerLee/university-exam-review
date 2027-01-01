# 卷 99 2025–2026 学年第一学期《线性代数》期末考试试题（B 卷）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-99)

《大邮数学集》v1.5.0 · PDF 第 283–286 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 选择题

### 一、第 1 小题 · 特征向量的线性组合

<a id="q-1"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![一、第 1 小题原题](../../web/dist/linalg-archive/99/1-q.webp)

<details>
<summary>查看破题提示</summary>

把 $Ap_i=\lambda_i p_i$ 逐项代入。要判组合能否成为特征向量，先确认组合非零，再用向量组无关逐项比较系数。

> ⚠️ 易错点
>
> 不同特征空间的向量相加需要重新判断。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

$A^2\alpha_1=\alpha_1$，$A^2\alpha_2=\alpha_2$。由于两向量线性无关，$\alpha_1+\alpha_2\ne0$，它是 $A^2$ 的特征向量，选 D。$A$ 对两分量的作用符号相反，它们的和与差不满足同一个特征值。任意常数也包括 $0$，因此 A 的措辞不成立。

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/99/1-a.webp)

</details>

### 一、第 2 小题 · 主元列、秩与极大无关组

<a id="q-2"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![一、第 2 小题原题](../../web/dist/linalg-archive/99/2-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设前两列为 $u,v$，第三列为 $w$。计算 $4u-5v=(8-5,12-10,4-5)^T=(3,2,-1)^T=w$。前两列不成比例，故维数为 2，选 C。

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/99/2-a.webp)

</details>

### 一、第 3 小题 · 齐次方程与基础解系

<a id="q-3"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 3 小题原题](../../web/dist/linalg-archive/99/3-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

零空间有两维，故 $r(A)=2$。由第二条核向量得 $\alpha_1=2\alpha_4$。第一条核向量给 $-2\alpha_1+\alpha_2+3\alpha_3+\alpha_4=0$，代入得 $\alpha_3=\alpha_4-\alpha_2/3$。全部列都在 $\operatorname{span}\{\alpha_2,\alpha_4\}$，为达到秩 2，这两列必独立，选 D。

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/99/3-a.webp)

</details>

### 一、第 4 小题 · 惯性与二次型的秩

<a id="q-4"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-62)

![一、第 4 小题原题](../../web/dist/linalg-archive/99/4-q.webp)

<details>
<summary>查看破题提示</summary>

写出对称矩阵，配方或对角化后数正、负、零平方项。正负个数给惯性，非零个数给秩；参数临界值单独代入。

> ⚠️ 易错点
>
> 惯性相同判合同，正交相似需要全部特征值及重数一致。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

第一坐标上的特征值为 2。右下实对称块行列式为 $0\cdot3-(-2)^2=-4$，所以其两个实特征值异号。整阵有两正一负，选 B。对于实对称矩阵，合同看惯性三元组。

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/99/4-a.webp)

</details>

### 一、第 5 小题 · 相似对角化与重根

<a id="q-5"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![一、第 5 小题原题](../../web/dist/linalg-archive/99/5-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

把 $AP=P\operatorname{diag}(1,2,0)$ 按列读出，再利用矩阵乘法的线性性，得到 $A(\alpha_1+\alpha_2+\alpha_3)=\alpha_1+2\alpha_2$，选 C。

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/99/5-a.webp)

</details>

### 一、第 6 小题 · 二次曲面的分类与旋转

<a id="q-6"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadric-classification)

![一、第 6 小题原题](../../web/dist/linalg-archive/99/6-q.webp)

<details>
<summary>查看破题提示</summary>

交叉项先正交消去，右端归一后按平方项的正负和缺项分类。旋转曲面把离旋转轴的距离平方换成两项坐标平方和。

> ⚠️ 易错点
>
> 缺项也可能给出两个平面或空集；检查右端的符号。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

矩阵为 $(a-2)I+2J$，谱为 $a+4,a-2,a-2$。圆柱面需要两个相等的非零系数和一个为零的系数。$a=2$ 时仅有一个非零系数且为正，方程右边是 $-1$，无实点。$a=-4$ 时得到 $-6u^2-6v^2=-1$，第三坐标自由，故为圆柱面，规范形两负一零，选 B。

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/99/6-a.webp)

</details>

### 一、第 7 小题 · 伴随矩阵等式与可逆性

<a id="q-7"></a>

3 分 · PDF 题面第 283 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 7 小题原题](../../web/dist/linalg-archive/99/7-q.webp)

<details>
<summary>查看破题提示</summary>

从 $AA^*=(\det A)I$ 出发代入题设。若推得 $AA^T=0$，用行向量长度排除非零实矩阵；若推得 $A^2=0$，继续结合伴随矩阵的秩分类。

> ⚠️ 易错点
>
> 仅有 $A^2=0$ 无法推出 $A=0$。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

记 $d=\det A$。$AA^*=dI$ 给 $-2A^2=dI$。若 $d=0$，由 $A^*=-2A\ne0$ 得 $r(A)=2$，但 $A^2=0$ 又说明 $\operatorname{im}A\subseteq\ker A$，从而 $r(A)\le1$，矛盾。于是 $d\ne0$。对 $A^*=-2A$ 取行列式，$d^2=(-2)^3d$，所以 $d=-8$，再代回得 $A^2=4I$，选 B。

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/99/7-a.webp)

</details>

### 一、第 8 小题 · 向量组表示及等价性

<a id="q-8"></a>

3 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 8 小题原题](../../web/dist/linalg-archive/99/8-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

题设等价于 $\operatorname{im}A\subseteq\operatorname{im}B$。若 $Ax=\beta$ 有解，$\beta$ 属于 $A$ 的列空间，也属于 $B$ 的列空间，故 $Bx=\beta$ 有解，选 A。列空间包含关系不能直接改成转置后的同向列空间包含。

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/99/8-a.webp)

</details>

### 一、第 9 小题 · 空间直线的点向式

<a id="q-9"></a>

3 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-lines)

![一、第 9 小题原题](../../web/dist/linalg-archive/99/9-q.webp)

<details>
<summary>查看破题提示</summary>

找直线上一点和非零方向。与平面垂直时直接取其法向量；平行于两个相交平面时取法向量叉积；已知交点在另一条直线时先参数化交点。

> ⚠️ 易错点
>
> 方向某个分量为零时用参数式。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

原平面的法向量是 $(3,1,5)^T$，它就是所求直线的方向。代入所过点 $(2,-3,1)$，得到 $\dfrac{x-2}{3}=y+3=\dfrac{z-1}{5}$，选 B。

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/99/9-a.webp)

</details>

### 一、第 10 小题 · 乘积的秩与零乘积

<a id="q-10"></a>

3 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 10 小题原题](../../web/dist/linalg-archive/99/10-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

$AB=0$ 给 $r(A)+r(B)\le3$。如果 $A^*\ne0$，且 $B$ 非零，则 $r(A)=2,r(B)=1$，两矩阵不等价。又如 $A=\operatorname{diag}(1,0,0), B=\operatorname{diag}(0,1,0)$，两者等价且 $A^*=0$，因此选 D。

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/99/10-a.webp)

</details>

## 解答题

### 第二大题 · 矩阵方程的乘法顺序

<a id="q-11"></a>

8 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第二大题原题](../../web/dist/linalg-archive/99/11-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

由 $AB=A+B$ 得 $(A-I)(B-I)=AB-A-B+I=I$，所以两因子可逆，$A=I+(B-I)^{-1}$。题给 $B-I=\begin{pmatrix}0&-3&0\\2&0&0\\0&0&1\end{pmatrix}$。左上块的逆为 $\begin{pmatrix}0&1/2\\-1/3&0\end{pmatrix}$，末块逆为 $1$，故 $A=\begin{pmatrix}1&1/2&0\\-1/3&1&0\\0&0&2\end{pmatrix}$。

![第二大题原参考答案](../../web/dist/linalg-archive/99/11-a.webp)

</details>

### 第三大题 · 向量坐标与基的过渡矩阵

<a id="q-12"></a>

12 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#abstract-change-basis)

![第三大题原题](../../web/dist/linalg-archive/99/12-q.webp)

<details>
<summary>查看破题提示</summary>

设旧基矩阵为 $U$，新基矩阵为 $V$。先解 $UP=V$，每列分别求坐标；于是两个坐标列满足 $[x]_{\mathrm{old}}=P[x]_{\mathrm{new}}$。只求单个向量坐标时直接解 $Uc=x$。

> ⚠️ 易错点
>
> 把两个坐标基的方向写在下标，防止和过渡矩阵的逆混用。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

设 $\alpha$ 基矩阵为 $U$。由 $Uc=(x,y,z)^T$ 得 $c_1-c_2=x,c_3=y,c_1+c_3=z$，故坐标为 $(z-y,z-y-x,y)^T$。每个标准坐标都有唯一原像，因此 $U$ 可逆。

将 $\beta_1,\beta_2,\beta_3$ 依次代入，得到 $P=\begin{pmatrix}1&-1&-1\\0&-3&-4\\2&2&4\end{pmatrix}$。$\det P=-2$，所以 $\beta$ 组也是基。最后 $P(2,3,-1)^T=(0,-5,6)^T$。此处坐标乘 $P$，即从 $\beta$ 基换到 $\alpha$ 基。

![第三大题原参考答案](../../web/dist/linalg-archive/99/12-a.webp)

</details>

### 第四大题 · 从已知核向量讨论含参零空间

<a id="q-13"></a>

12 分 · PDF 题面第 284 页 / 参考答案第 285 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![第四大题原题](../../web/dist/linalg-archive/99/13-q.webp)

<details>
<summary>查看破题提示</summary>

读出矩阵乘积给出的核向量，按参数区分它们是否独立。向量成比例时继续用题给非零行或额外秩信息限制维数。

> ⚠️ 易错点
>
> 两个已知核向量相关，不能直接断言核只有一维。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

令 $u=(1,2,3)^T,v=(3,6,k)^T$。矩阵积给 $Au=Av=0$，且 $A$ 有非零行。若 $k\ne9$，$u,v$ 独立，核至少二维。非零行使核至多二维，故通解为 $su+tv$。

若 $k=9$，只能先保证 $Au=0$。若 $r(A)=2$，解为 $su$。若 $r(A)=1$，其余行都是第一行 $w^T=(a,b,c)$ 的倍数，核为 $w^\perp$。因为 $w^Tu=0$ 且二者非零，$w\times u=(3b-2c,c-3a,2a-b)^T$ 是另一个与 $u$ 独立的核向量，通解为 $su+t(w\times u)$。出题给出的条件允许这两种秩。

![第四大题原参考答案](../../web/dist/linalg-archive/99/13-a.webp)

</details>

### 第五大题 · Gram 矩阵与非零谱

<a id="q-14"></a>

14 分 · PDF 题面第 284 页 / 参考答案第 286 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-51)

![第五大题原题](../../web/dist/linalg-archive/99/14-q.webp)

<details>
<summary>查看破题提示</summary>

用 $A^TA$ 与 $AA^T$ 的非零特征值一致且非负。用低阶矩阵的行列式补齐谱，再给高阶矩阵补零，最后应用题设的平移。

> ⚠️ 易错点
>
> 只有 $\lambda\ne0$ 时，$A^TAx=\lambda x$ 才保证 $Ax$ 非零。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

第 (1) 问由 $(\lambda_1^2-1)\alpha_1+(\lambda_2^2-1)\alpha_2=0$，逐项比较得 $\lambda_i^2=1$。两值不同，所以分别是 $1,-1$，$\det A=-1$。

第 (2) 问，$A^TA$ 有特征值 2。若 $A^TAx=2x$，则 $Ax\ne0$，且 $AA^T(Ax)=2Ax$。又 $\det(AA^T)=2$，因此这个二阶矩阵的另一特征值为 $1$。反向乘 $A^T$ 同样把非零特征向量送回去。三阶 $A^TA$ 还有一个零特征值，所以 $A^TA+I$ 的谱为 $3,2,1$，行列式为 6。

![第五大题原参考答案](../../web/dist/linalg-archive/99/14-a.webp)

</details>

### 第六大题 · 实对称矩阵正交对角化

<a id="q-15"></a>

12 分 · PDF 题面第 285 页 / 参考答案第 286 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第六大题原题](../../web/dist/linalg-archive/99/15-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

记 $M=2\alpha\alpha^T+\beta\beta^T$。$M\alpha=2\alpha$，$M\beta=\beta$。取 $\gamma=\alpha\times\beta$，它与前两者正交且长度为 1，所以 $M\gamma=0$。用 $Q=(\alpha,\beta,\gamma)$ 作正交换元，标准形为 $2y_1^2+y_2^2$，正惯性指数为 2，符号差为 $2-0=2$。

![第六大题原参考答案](../../web/dist/linalg-archive/99/15-a.webp)

</details>

### 第七大题 · 基、坐标与线性映射

<a id="q-16"></a>

12 分 · PDF 题面第 285 页 / 参考答案第 286 页 · [回看对应考点](../../notes/linear-algebra-review.md#linear-map-matrix)

![第七大题原题](../../web/dist/linalg-archive/99/16-q.webp)

<details>
<summary>查看破题提示</summary>

将基向量和对应像分别按列排成 $P,Q$，得到 $A=QP^{-1}$。在同一空间换基，由 $[x]_{\rm old}=P[x]_{\rm new}$ 得 $[T]_{\rm new}=P^{-1}AP$。

> ⚠️ 易错点
>
> 标准坐标和新基坐标要标清。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

等价允许独立行、列变换，写成 $B=PAQ$，同尺寸矩阵由秩分类。相似表示同一线性变换换基，写成 $B=P^{-1}AP$，保持特征多项式。合同表示双线性型的两个坐标同时换基，写成 $B=P^TAP$，实对称时由惯性三元组分类。相似或合同均推出等价。取 $A=(1),B=(2)$ 可见合同并不推出相似。

第 (2) 问令 $P=(\beta_1,\beta_2,\beta_3)$。标准坐标满足 $x=P\tilde x,y=P\tilde y$。代入 $y=Ax$ 得 $P\tilde y=AP\tilde x$，因此 $\tilde y=P^{-1}AP\tilde x$，即 $B=P^{-1}AP$。

![第七大题原参考答案](../../web/dist/linalg-archive/99/16-a.webp)

</details>
