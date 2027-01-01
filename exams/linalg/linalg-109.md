# 卷 109 2013–2014 学年第一学期线性代数期末试题

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-109)

《大邮数学集》v1.5.0 · PDF 第 313–315 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 行列式多项式取系数

<a id="q-1"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-14)

![一、第 1 小题原题](../../web/dist/linalg-archive/109/1-q.webp)

<details>
<summary>查看破题提示</summary>

筛出目标次数涉及的行列组合，不同项不能占用同一行或列，最后按排列符号求和。

> ⚠️ 易错点
>
> 常数项可直接代零，求高阶导还要乘阶乘。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/109/1-a.webp)

</details>

### 一、第 2 小题 · 克拉默法则与范德蒙德系数阵

<a id="q-2"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-41)

![一、第 2 小题原题](../../web/dist/linalg-archive/109/2-q.webp)

<details>
<summary>查看破题提示</summary>

先证明系数阵的行列式不为零，再把所求分量对应的一列换成右端列，取两个行列式之比。右端恰好也是按幂次排列时，两个行列式都可用范德蒙德公式。

> ⚠️ 易错点
>
> 替换列的位置决定分子；参数两两不等是分母不为零的依据。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/109/2-a.webp)

</details>

### 一、第 3 小题 · 矩阵方程的乘法顺序

<a id="q-3"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 3 小题原题](../../web/dist/linalg-archive/109/3-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/109/3-a.webp)

</details>

### 一、第 4 小题 · 行最简形与等价标准形

<a id="q-4"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-29)

![一、第 4 小题原题](../../web/dist/linalg-archive/109/4-q.webp)

<details>
<summary>查看破题提示</summary>

从左往右找主元，行倍加消除主元列其他分量。只求等价标准形时，求秩以后按原尺寸写左上角的单位块。

> ⚠️ 易错点
>
> 行最简形用行变换，等价允许行列变换。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/109/4-a.webp)

</details>

### 一、第 5 小题 · 向量夹角、投影与面积

<a id="q-5"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-products)

![一、第 5 小题原题](../../web/dist/linalg-archive/109/5-q.webp)

<details>
<summary>查看破题提示</summary>

线面夹角用 $\sin\theta=

> ⚠️ 易错点
>
> v^Tn

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/109/5-a.webp)

</details>

### 一、第 6 小题 · 含参向量相关性

<a id="q-6"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 6 小题原题](../../web/dist/linalg-archive/109/6-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/109/6-a.webp)

</details>

### 一、第 7 小题 · 向量组表示及等价性

<a id="q-7"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![一、第 7 小题原题](../../web/dist/linalg-archive/109/7-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/109/7-a.webp)

</details>

### 一、第 8 小题 · 主元列、秩与极大无关组

<a id="q-8"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-32)

![一、第 8 小题原题](../../web/dist/linalg-archive/109/8-q.webp)

<details>
<summary>查看破题提示</summary>

把向量排成列，按原顺序行消元。用主元列号回到原矩阵取向量，再利用相同的行变换后的列求其余向量的表示系数。

> ⚠️ 易错点
>
> 阶梯形用于定位列号，答案写原向量。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/109/8-a.webp)

</details>

### 一、第 9 小题 · 谱变换、迹和行列式

<a id="q-9"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 9 小题原题](../../web/dist/linalg-archive/109/9-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/109/9-a.webp)

</details>

### 一、第 10 小题 · 空间曲线和立体的投影

<a id="q-10"></a>

4 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#space-curves)

![一、第 10 小题原题](../../web/dist/linalg-archive/109/10-q.webp)

<details>
<summary>查看破题提示</summary>

曲线投影通常联立消去垂直于投影面的坐标。立体投影要比较该方向的上下界，写出存在这一坐标的条件。

> ⚠️ 易错点
>
> 检查根号、符号和参数的可取范围，避免平方引入伪点。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/109/10-a.webp)

</details>

## 解答题

### 第二大题 · 单位矩阵加秩一矩阵

<a id="q-11"></a>

8 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第二大题原题](../../web/dist/linalg-archive/109/11-q.webp)

<details>
<summary>查看破题提示</summary>

识别 $aI+uv^T$，利用 $(uv^T)^2=(v^Tu)uv^T$。列多线性给出 $\det(aI+uv^T)=a^{n-1}(a+v^Tu)$。

> ⚠️ 易错点
>
> 外积 $uv^T$ 是矩阵，内积 $v^Tu$ 是标量。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/109/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

8 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/109/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/109/12-a.webp)

</details>

### 第四大题 · 向量组表示及等价性

<a id="q-13"></a>

10 分 · PDF 题面第 313 页 / 参考答案第 314 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第四大题原题](../../web/dist/linalg-archive/109/13-q.webp)

<details>
<summary>查看破题提示</summary>

把目标向量写进增广列，用 $r(B)=r(B,A)$ 判 $A$ 各列能否由 $B$ 表示。两组等价时双向核验，或比较拼接秩与两组各自的秩。

> ⚠️ 易错点
>
> 两组相同秩并不足以保证等价。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/109/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 314 页 / 参考答案第 315 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/109/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/109/14-a.webp)

</details>

### 第六大题 · 施密特与补全正交基

<a id="q-15"></a>

8 分 · PDF 题面第 314 页 / 参考答案第 315 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![第六大题原题](../../web/dist/linalg-archive/109/15-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/109/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

10 分 · PDF 题面第 314 页 / 参考答案第 315 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/109/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/109/16-a.webp)

</details>

### 第八大题 · 正交矩阵行列式与特征值

<a id="q-17"></a>

6 分 · PDF 题面第 314 页 / 参考答案第 315 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![第八大题原题](../../web/dist/linalg-archive/109/17-q.webp)

<details>
<summary>查看破题提示</summary>

由 $A^TA=I$ 得 $\det A=\pm1$。当 $\det A=-1$，用 $\det(I+A)=\det(A)\det(I+A^T)$ 推出 $\det(I+A)=0$。

> ⚠️ 易错点
>
> 实正交阵仍可能有共轭复特征值。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

$AA^T=I$ 给 $\det A=\pm1$，再结合 $\det A\le0$ 得 $\det A=-1$。于是 $I+A=A(I+A^T)$，取行列式可得 $\det(I+A)=-\det(I+A)$，因此 $A$ 有特征值 $-1$。又 $(A^{-1})^*=\det(A^{-1})A=-A$，对对应的非零特征向量作用，特征值变为 1。

![第八大题原参考答案](../../web/dist/linalg-archive/109/17-a.webp)

</details>
