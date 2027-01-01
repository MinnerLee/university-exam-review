# 卷 107 2014–2015 学年线性代数期末试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-107)

《大邮数学集》v1.5.0 · PDF 第 307–309 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式的单行或单列线性

<a id="q-1"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#determinant-properties)

![一、第 1 小题原题](../../web/dist/linalg-archive/107/1-q.webp)

<details>
<summary>查看破题提示</summary>

先处理相同的行列，只保留一个变化的行或列，再按线性拆开含重复列的项。

> ⚠️ 易错点
>
> 一般不满足 $\det(A+B)=\det A+\det B$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/107/1-a.webp)

</details>

### 一、第 2 小题 · 矩阵方程的乘法顺序

<a id="q-2"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 2 小题原题](../../web/dist/linalg-archive/107/2-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/107/2-a.webp)

</details>

### 一、第 3 小题 · 乘积的秩与零乘积

<a id="q-3"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 3 小题原题](../../web/dist/linalg-archive/107/3-q.webp)

<details>
<summary>查看破题提示</summary>

先标矩阵尺寸。用 $r(AB)\le\min(r(A),r(B))$。若 $AB=0$，则 $\operatorname{im}B\subseteq\ker A$；乘可逆矩阵保持秩。

> ⚠️ 易错点
>
> 矩阵乘积为零允许两个因子均非零。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/107/3-a.webp)

</details>

### 一、第 4 小题 · 初等矩阵与左行右列

<a id="q-4"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 4 小题原题](../../web/dist/linalg-archive/107/4-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/107/4-a.webp)

</details>

### 一、第 5 小题 · 平面方程与共面

<a id="q-5"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-planes)

![一、第 5 小题原题](../../web/dist/linalg-archive/107/5-q.webp)

<details>
<summary>查看破题提示</summary>

用平面内两条不平行向量叉乘，再代入已知点。两直线平行时用直线方向和两线上点差各作一个方向。

> ⚠️ 易错点
>
> 代回核对题目给的点及所有方向。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/107/5-a.webp)

</details>

### 一、第 6 小题 · 含参向量相关性

<a id="q-6"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 6 小题原题](../../web/dist/linalg-archive/107/6-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/107/6-a.webp)

</details>

### 一、第 7 小题 · 齐次方程与基础解系

<a id="q-7"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-44)

![一、第 7 小题原题](../../web/dist/linalg-archive/107/7-q.webp)

<details>
<summary>查看破题提示</summary>

找秩 $r$，自由变量共 $n-r$ 个。令自由变量依次取标准单位坐标，回代得到基础解系；若已给向量，则核对它们在零空间中且独立。

> ⚠️ 易错点
>
> 有非零解不等于已知基础解系的个数。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/107/7-a.webp)

</details>

### 一、第 8 小题 · 施密特与补全正交基

<a id="q-8"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![一、第 8 小题原题](../../web/dist/linalg-archive/107/8-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/107/8-a.webp)

</details>

### 一、第 9 小题 · 谱变换、迹和行列式

<a id="q-9"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 9 小题原题](../../web/dist/linalg-archive/107/9-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/107/9-a.webp)

</details>

### 一、第 10 小题 · 惯性与二次型的秩

<a id="q-10"></a>

4 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-62)

![一、第 10 小题原题](../../web/dist/linalg-archive/107/10-q.webp)

<details>
<summary>查看破题提示</summary>

写出对称矩阵，配方或对角化后数正、负、零平方项。正负个数给惯性，非零个数给秩；参数临界值单独代入。

> ⚠️ 易错点
>
> 惯性相同判合同，正交相似需要全部特征值及重数一致。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/107/10-a.webp)

</details>

## 解答题

### 第二大题 · 展开与异行余子式乘积和

<a id="q-11"></a>

8 分 · PDF 题面第 307 页 / 参考答案第 308 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-13)

![第二大题原题](../../web/dist/linalg-archive/107/11-q.webp)

<details>
<summary>查看破题提示</summary>

按代数余子式展开。将给出的系数组合作为替换行，若替换后产生重复行，行列式为零。

> ⚠️ 易错点
>
> 题目给的是余子式时要先补上 $(-1)^{i+j}$。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/107/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

8 分 · PDF 题面第 307 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/107/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/107/12-a.webp)

</details>

### 第四大题 · 主元列、秩与极大无关组

<a id="q-13"></a>

8 分 · PDF 题面第 308 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![第四大题原题](../../web/dist/linalg-archive/107/13-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/107/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 308 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/107/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/107/14-a.webp)

</details>

### 第六大题 · 施密特与补全正交基

<a id="q-15"></a>

10 分 · PDF 题面第 308 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![第六大题原题](../../web/dist/linalg-archive/107/15-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/107/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

10 分 · PDF 题面第 308 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/107/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/107/16-a.webp)

</details>

### 第八大题 · 谱变换、迹和行列式

<a id="q-17"></a>

6 分 · PDF 题面第 308 页 / 参考答案第 309 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![第八大题原题](../../web/dist/linalg-archive/107/17-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

在复数域写出 $B$ 的特征多项式 $f(t)=\prod_i(t-\lambda_i)$，重根按重数写入。题给 $A,B$ 无公共特征值，所以每个 $A-\lambda_i I$ 都可逆。代入 $t=A$ 得 $f(A)=\prod_i(A-\lambda_iI)$，乘积可逆。若原矩阵为实矩阵，$f(A)$ 的行列式本来就是实数，在复数域非零也说明它在实数域上可逆。

![第八大题原参考答案](../../web/dist/linalg-archive/107/17-a.webp)

</details>
