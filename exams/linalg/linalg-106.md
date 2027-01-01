# 卷 106 2017–2018 学年线性代数期末试题（A）

[返回真题目录](README.md) · [打开本站整卷自测](../../web/dist/index.html#linalg/quiz-exam/linalg-106)

《大邮数学集》v1.5.0 · PDF 第 304–306 页

[来源与授权范围](../../README.md#数学真题来源与授权范围) · 《大邮数学集》的许可不涵盖原始试题。

## 第一大题 · 填空题

### 一、第 1 小题 · 展开与异行余子式乘积和

<a id="q-1"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-13)

![一、第 1 小题原题](../../web/dist/linalg-archive/106/1-q.webp)

<details>
<summary>查看破题提示</summary>

按代数余子式展开。将给出的系数组合作为替换行，若替换后产生重复行，行列式为零。

> ⚠️ 易错点
>
> 题目给的是余子式时要先补上 $(-1)^{i+j}$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 1 小题原参考答案](../../web/dist/linalg-archive/106/1-a.webp)

</details>

### 一、第 2 小题 · 伴随矩阵的行列式与迭代

<a id="q-2"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-24)

![一、第 2 小题原题](../../web/dist/linalg-archive/106/2-q.webp)

<details>
<summary>查看破题提示</summary>

可逆时 $A^*=(\det A)A^{-1}$。取行列式得 $\det(A^*)=(\det A)^{n-1}$；迭代时再应用一次。

> ⚠️ 易错点
>
> 常数提离行列式要取矩阵阶数次幂。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 2 小题原参考答案](../../web/dist/linalg-archive/106/2-a.webp)

</details>

### 一、第 3 小题 · 用矩阵多项式凑逆

<a id="q-3"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-23)

![一、第 3 小题原题](../../web/dist/linalg-archive/106/3-q.webp)

<details>
<summary>查看破题提示</summary>

整理成 $(A-cI)Q(A)=dI$，当 $d\ne0$ 时逆为 $Q(A)/d$。若先用因式约分，先说明被约掉的矩阵可逆。

> ⚠️ 易错点
>
> 常数项乘单位阵；余数为零需另作判断。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 3 小题原参考答案](../../web/dist/linalg-archive/106/3-a.webp)

</details>

### 一、第 4 小题 · 初等矩阵与左行右列

<a id="q-4"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![一、第 4 小题原题](../../web/dist/linalg-archive/106/4-q.webp)

<details>
<summary>查看破题提示</summary>

在单位矩阵上做相同操作得到初等矩阵。行写 $B=PA$，列写 $B=AP$；遇到逆矩阵时整个乘积倒序取逆。

> ⚠️ 易错点
>
> 耦合的行、列变换先分别写成等式。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 4 小题原参考答案](../../web/dist/linalg-archive/106/4-a.webp)

</details>

### 一、第 5 小题 · 向量夹角、投影与面积

<a id="q-5"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#geometry-products)

![一、第 5 小题原题](../../web/dist/linalg-archive/106/5-q.webp)

<details>
<summary>查看破题提示</summary>

线面夹角用 $\sin\theta=

> ⚠️ 易错点
>
> v^Tn

</details>

<details>
<summary>查看参考答案</summary>

![一、第 5 小题原参考答案](../../web/dist/linalg-archive/106/5-a.webp)

</details>

### 一、第 6 小题 · 非齐次方程组的参数和通解

<a id="q-6"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![一、第 6 小题原题](../../web/dist/linalg-archive/106/6-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 6 小题原参考答案](../../web/dist/linalg-archive/106/6-a.webp)

</details>

### 一、第 7 小题 · 谱变换、迹和行列式

<a id="q-7"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-52)

![一、第 7 小题原题](../../web/dist/linalg-archive/106/7-q.webp)

<details>
<summary>查看破题提示</summary>

先求或读出 $A$ 的特征值，逐个应用题给的矩阵多项式、逆或伴随关系。迹求和，行列式求积，按重数计。

> ⚠️ 易错点
>
> 不同的输入特征值可能映到同一个输出特征值。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 7 小题原参考答案](../../web/dist/linalg-archive/106/7-a.webp)

</details>

### 一、第 8 小题 · 相似对角化与重根

<a id="q-8"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![一、第 8 小题原题](../../web/dist/linalg-archive/106/8-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 8 小题原参考答案](../../web/dist/linalg-archive/106/8-a.webp)

</details>

### 一、第 9 小题 · 施密特与补全正交基

<a id="q-9"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#orthonormal-basis)

![一、第 9 小题原题](../../web/dist/linalg-archive/106/9-q.webp)

<details>
<summary>查看破题提示</summary>

逐个减去在已算出方向上的投影；要求正交矩阵时逐列单位化。补全给定方向也可先解内积为零的方程。

> ⚠️ 易错点
>
> 投影分母是该方向的范数平方。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 9 小题原参考答案](../../web/dist/linalg-archive/106/9-a.webp)

</details>

### 一、第 10 小题 · 正定判别及保正定

<a id="q-10"></a>

4 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#quadratic-definiteness)

![一、第 10 小题原题](../../web/dist/linalg-archive/106/10-q.webp)

<details>
<summary>查看破题提示</summary>

实对称矩阵可检查顺序主子式或特征值。证明 $C^TAC$ 正定时，对任意 $x\ne0$ 用满列秩保证 $Cx\ne0$。

> ⚠️ 易错点
>
> 主对角元全正或行列式为正均不充分。

</details>

<details>
<summary>查看参考答案</summary>

![一、第 10 小题原参考答案](../../web/dist/linalg-archive/106/10-a.webp)

</details>

## 解答题

### 第二大题 · 稀疏行列式递推

<a id="q-11"></a>

8 分 · PDF 题面第 304 页 / 参考答案第 305 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-15)

![第二大题原题](../../web/dist/linalg-archive/106/11-q.webp)

<details>
<summary>查看破题提示</summary>

沿稀疏行列展开，用 $D_0=1$ 和 $D_1$ 起步；三对角结构通常给 $D_n=dD_{n-1}-bcD_{n-2}$。

> ⚠️ 易错点
>
> 边角若还有非零项，应追加展开并验低阶值。

</details>

<details>
<summary>查看参考答案</summary>

![第二大题原参考答案](../../web/dist/linalg-archive/106/11-a.webp)

</details>

### 第三大题 · 矩阵方程的乘法顺序

<a id="q-12"></a>

8 分 · PDF 题面第 304 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-28)

![第三大题原题](../../web/dist/linalg-archive/106/12-q.webp)

<details>
<summary>查看破题提示</summary>

移项后从正确的一侧提取公共因子，证明其可逆，然后从该侧乘逆。两侧都有因子时按原位置逐个消去。

> ⚠️ 易错点
>
> 算完用原式代回；因子不能交换。

</details>

<details>
<summary>查看参考答案</summary>

![第三大题原参考答案](../../web/dist/linalg-archive/106/12-a.webp)

</details>

### 第四大题 · 含参向量相关性

<a id="q-13"></a>

8 分 · PDF 题面第 304 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-34)

![第四大题原题](../../web/dist/linalg-archive/106/13-q.webp)

<details>
<summary>查看破题提示</summary>

已知原向量组无关时，将新向量的系数排成列。求系数矩阵的秩或列依赖关系；方形矩阵可用行列式为零判相关。

> ⚠️ 易错点
>
> 恰好为某秩时还要核对较低阶子式。

</details>

<details>
<summary>查看参考答案</summary>

![第四大题原参考答案](../../web/dist/linalg-archive/106/13-a.webp)

</details>

### 第五大题 · 非齐次方程组的参数和通解

<a id="q-14"></a>

10 分 · PDF 题面第 304 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-42)

![第五大题原题](../../web/dist/linalg-archive/106/14-q.webp)

<details>
<summary>查看破题提示</summary>

对增广阵作行变换，先追踪使主元为零的参数，检查右端是否造成矛盾。相容时设自由变量，写特解和对应齐次基础解系。

> ⚠️ 易错点
>
> 有解与唯一解是两道条件。

</details>

<details>
<summary>查看参考答案</summary>

![第五大题原参考答案](../../web/dist/linalg-archive/106/14-a.webp)

</details>

### 第六大题 · 相似对角化与重根

<a id="q-15"></a>

8 分 · PDF 题面第 305 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-53)

![第六大题原题](../../web/dist/linalg-archive/106/15-q.webp)

<details>
<summary>查看破题提示</summary>

求 $\det(\lambda I-A)$，分别解 $(A-\lambda I)x=0$。将每列特征向量与对角元配对；求幂时用 $A^k=P\Lambda^kP^{-1}$。

> ⚠️ 易错点
>
> 重根必须另算几何重数，验算用 $AP=P\Lambda$。

</details>

<details>
<summary>查看参考答案</summary>

![第六大题原参考答案](../../web/dist/linalg-archive/106/15-a.webp)

</details>

### 第七大题 · 实对称矩阵正交对角化

<a id="q-16"></a>

12 分 · PDF 题面第 305 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第七大题原题](../../web/dist/linalg-archive/106/16-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案</summary>

![第七大题原参考答案](../../web/dist/linalg-archive/106/16-a.webp)

</details>

### 第八大题 · 实对称矩阵正交对角化

<a id="q-17"></a>

6 分 · PDF 题面第 305 页 / 参考答案第 306 页 · [回看对应考点](../../notes/linear-algebra-review.md#part-54)

![第八大题原题](../../web/dist/linalg-archive/106/17-q.webp)

<details>
<summary>查看破题提示</summary>

求谱和各特征空间。重根空间内做施密特，归一后按列排成 $Q$，写出 $Q^TAQ$ 或 $x=Qy$ 下的标准形。

> ⚠️ 易错点
>
> 重根空间内随手取出的基未必正交。

</details>

<details>
<summary>查看参考答案与分步解析</summary>

记 $A=\alpha\beta^T+\beta\alpha^T$。用 $\alpha^T\beta=\beta^T\alpha=0$ 和单位长度得 $A\alpha=\beta$、$A\beta=\alpha$。于是 $A(\alpha+\beta)=\alpha+\beta$，而 $A(\alpha-\beta)=-(\alpha-\beta)$。取 $\gamma=\alpha\times\beta$，有 $A\gamma=0$。三列方向分别对应 $1,-1,0$，所以用它们作 $P$ 的列有 $P^{-1}AP=\operatorname{diag}(1,-1,0)$。

![第八大题原参考答案](../../web/dist/linalg-archive/106/17-a.webp)

</details>
