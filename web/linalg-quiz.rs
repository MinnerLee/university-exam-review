use std::{
    collections::HashSet,
    io::{self, Write},
};

struct Exercise {
    id: &'static str,
    topic: &'static str,
    level: u8,
    title: &'static str,
    prompt: &'static str,
    answer: i64,
    alternatives: [i64; 3],
    explanation: &'static str,
}

fn determinant([[a, b, c], [d, e, f], [g, h, i]]: [[i64; 3]; 3]) -> i64 {
    a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
}

fn dot(a: [i64; 3], b: [i64; 3]) -> i64 {
    a.into_iter().zip(b).map(|(x, y)| x * y).sum()
}

fn json(value: &str) -> String {
    let mut result = String::from("\"");
    for ch in value.chars() {
        match ch {
            '"' => result.push_str("\\\""),
            '\\' => result.push_str("\\\\"),
            '\n' => result.push_str("\\n"),
            '\r' => result.push_str("\\r"),
            '\t' => result.push_str("\\t"),
            c if c.is_control() => result.push_str(&format!("\\u{:04x}", c as u32)),
            c => result.push(c),
        }
    }
    result.push('"');
    result
}

macro_rules! exercise {
    ($id:literal, $topic:literal, $level:literal, $title:literal, $prompt:literal,
     $answer:expr, $wrong:expr, $steps:literal) => {
        Exercise {
            id: $id,
            topic: $topic,
            level: $level,
            title: $title,
            prompt: $prompt,
            answer: $answer,
            alternatives: $wrong,
            explanation: $steps,
        }
    };
}

fn exercises() -> Vec<Exercise> {
    vec![
        exercise!(
            "det-expand",
            "part-11",
            1,
            "从零多的行展开",
            r"求 $\begin{vmatrix}2&0&1\\0&3&0\\4&1&2\end{vmatrix}$。",
            determinant([[2, 0, 1], [0, 3, 0], [4, 1, 2]]),
            [3, 6, -3],
            r"第二行只有 $a_{22}=3$，故原式为 $3(2\cdot2-1\cdot4)=0$。"
        ),
        exercise!(
            "det-swap",
            "part-12",
            1,
            "交换和提公因子",
            r"$\det A=-3$。把三阶 $A$ 的前两行互换，再将第三行乘 $2$，所得行列式是多少？",
            -2 * (-3),
            [-6, 3, -3],
            r"互换一次给因子 $-1$，只乘一行给因子 $2$。结果为 $(-1)\cdot2\cdot(-3)=6$。"
        ),
        exercise!(
            "cofactor",
            "part-13",
            2,
            "异行用同一组余子式",
            r"三阶矩阵 $A$ 的第 $i$ 行为 $(i,1,i^2)$。求 $\sum_{j=1}^3 a_{1j}C_{3j}$。",
            determinant([[1, 1, 1], [2, 1, 4], [1, 1, 1]]),
            [2, -2, 1],
            r"$C_{3j}$ 删掉的是第 3 行。把第 3 行换成第 1 行后按第 3 行展开，两个相同行使结果为 $0$。"
        ),
        exercise!(
            "det-recur",
            "part-15",
            2,
            "三对角递推",
            r"$D_n$ 的主对角元全为 $3$，两侧紧邻对角元均为 $1$，其余为 $0$。求 $D_4$。",
            3 * (3 * 8 - 3) - 8,
            [81, 63, 54],
            r"$D_n=3D_{n-1}-D_{n-2}$，$D_0=1,D_1=3$，依次得 $D_2=8,D_3=21,D_4=55$。"
        ),
        exercise!(
            "matrix-product",
            "part-21",
            1,
            "行乘列",
            r"设 $A$ 的第二行为 $(2,-1,0)$，$B$ 第三列为 $(1,4,2)^T$。求 $(AB)_{23}$。",
            dot([2, -1, 0], [1, 4, 2]),
            [6, -4, 2],
            r"目标在积的第 2 行第 3 列，因此算 $2\cdot1+(-1)\cdot4+0\cdot2=-2$。"
        ),
        exercise!(
            "matrix-power",
            "part-22",
            2,
            "幂零项的二项式",
            r"若 $A=2I+N$ 且 $N^2=0,N\ne0$，写成 $A^5=32I+cN$ 时 $c$ 等于多少？",
            5 * 2_i64.pow(4),
            [160, 16, 32],
            r"$I,N$ 可交换。展开时只有 $N^0,N^1$ 保留，一次项系数是 $\binom51 2^4=80$。"
        ),
        exercise!(
            "inverse-det",
            "part-23",
            1,
            "逆与转置的行列式",
            r"二阶矩阵 $A$ 满足 $\det A=2$。求 $\det(4(A^T)^{-1})$。",
            4_i64.pow(2) / 2,
            [2, 4, 16],
            r"取转置保留行列式，取逆给 $1/2$。矩阵整体乘 $4$ 时，二阶行列式乘 $4^2$。"
        ),
        exercise!(
            "adjugate",
            "part-24",
            1,
            "伴随的行列式",
            r"三阶矩阵 $A$ 满足 $\det A=-2$，求 $\det A^*$。",
            (-2_i64).pow(2),
            [-2, -4, 8],
            r"$AA^*=(\det A)I$。取行列式得 $(-2)\det A^*=(-2)^3$，所以结果为 $4$。"
        ),
        exercise!(
            "block-rank",
            "part-26",
            3,
            "分块消元找降秩参数",
            r"$M=\begin{pmatrix}2&0&4\\0&1&1\\1&3&t\end{pmatrix}$ 在哪个 $t$ 下降秩？",
            dot([1, 3, 0], [2, 1, 0]),
            [4, 6, 7],
            r"左上块可逆，消掉最后一行的前两项后，右下角为 $t-(1\cdot2+3\cdot1)=t-5$。"
        ),
        exercise!(
            "rank-count",
            "part-29",
            1,
            "辨认独立行",
            r"$A=\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$ 的秩是多少？",
            2,
            [0, 1, 3],
            r"第二行减第一行的两倍得零行。第一行的主元在第 1 列，第三行的主元在第 2 列，共两个。"
        ),
        exercise!(
            "span-param",
            "part-31",
            1,
            "表示条件落在第三个坐标",
            r"$u=(1,0,2)^T$、$v=(0,1,-1)^T$。若 $(3,2,t)^T$ 能由 $u,v$ 表示，求 $t$。",
            dot([3, 2, 0], [2, -1, 0]),
            [5, 8, 6],
            r"第一、二分量锁定组合为 $3u+2v$，第三分量是 $3\cdot2+2\cdot(-1)=4$。"
        ),
        exercise!(
            "independent-param",
            "part-33",
            2,
            "行列式判相关",
            r"当 $(1,1,0)^T,(0,1,1)^T,(1,0,t)^T$ 线性相关时，求 $t$。",
            -determinant([[1, 0, 1], [1, 1, 0], [0, 1, 0]]),
            [0, 1, 2],
            r"以这三个向量为列，行列式为 $t+1$，令它为零得 $t=-1$。"
        ),
        exercise!(
            "max-independent",
            "part-35",
            1,
            "极大无关组大小",
            r"$u,v$ 无关。向量组 $(u+v,u-v,2u,3v)$ 的极大无关组有几个向量？",
            2,
            [1, 3, 4],
            r"四个向量都在 $\operatorname{span}(u,v)$ 内。前两列的系数矩阵行列式为 $-2\ne0$，已张成二维空间。"
        ),
        exercise!(
            "basis-coord",
            "part-36",
            2,
            "按有序基读取坐标",
            r"在有序基 $((1,2)^T,(0,1)^T)$ 下，向量 $(3,5)^T$ 的第二个坐标是多少？",
            5 - 2 * 3,
            [5, 1, 2],
            r"设坐标为 $(a,b)^T$。比较分量得 $a=3$，$2a+b=5$，故 $b=-1$。"
        ),
        exercise!(
            "cramer",
            "part-41",
            1,
            "换未知数对应的列",
            r"求 $2x+y=5,\ x-y=1$ 中的 $x$。",
            (-5 - 1) / (-2 - 1),
            [1, 3, -2],
            r"系数行列式是 $-3$。第一列换成 $(5,1)^T$ 得 $-6$，相除得到 $x=2$。"
        ),
        exercise!(
            "consistent",
            "part-42",
            2,
            "辨认矛盾行",
            r"$x+y=3,\ 2x+2y=t$ 何时相容？求 $t$。",
            2 * 3,
            [3, -6, 0],
            r"第二行减第一行的两倍，得 $0=t-6$。当且仅当 $t=6$ 时该行不矛盾。"
        ),
        exercise!(
            "nullity",
            "part-44",
            1,
            "齐次解的自由方向",
            r"$A$ 有 $5$ 列且 $r(A)=3$。求 $\dim\ker A$。",
            5 - 3,
            [0, 3, 5],
            r"有 $3$ 个主元变量，剩余 $5-3=2$ 个自由变量，因此解空间维数为 $2$。"
        ),
        exercise!(
            "matrix-systems",
            "part-45",
            3,
            "矩阵方程中各列独立求解",
            r"$A$ 为 $2\times4$ 且秩为 $2$，$B$ 为 $2\times3$。$AX=B$ 的通解需要几个独立实参数？",
            (4 - 2) * 3,
            [2, 3, 4],
            r"每个右端可以求解，因为 $A$ 满行秩。$X$ 的三列各有 $4-2=2$ 个独立自由变量，共 $6$ 个。"
        ),
        exercise!(
            "triangular-eigen",
            "part-51",
            1,
            "上三角特征值",
            r"$A=\begin{pmatrix}3&1&0\\0&1&4\\0&0&-2\end{pmatrix}$，求三个特征值的乘积。",
            determinant([[3, 1, 0], [0, 1, 4], [0, 0, -2]]),
            [2, 6, -2],
            r"特征值是 $3,1,-2$，乘积为 $-6$，也等于行列式。"
        ),
        exercise!(
            "eigen-poly",
            "part-52",
            2,
            "把矩阵多项式放到特征向量上",
            r"若 $Av=3v$ 且 $v\ne0$，则 $(A^2-2A+I)v=cv$ 中的 $c$ 是多少？",
            3 * 3 - 2 * 3 + 1,
            [2, 6, 9],
            r"$A^2v=9v$、$-2Av=-6v$、$Iv=v$，系数合计为 $4$。"
        ),
        exercise!(
            "geometric-multiplicity",
            "part-53",
            2,
            "重根对应多少方向",
            r"$A=\begin{pmatrix}2&1\\0&2\end{pmatrix}$。特征值 $2$ 的几何重数是多少？",
            2 - 1,
            [0, 2, 3],
            r"$(A-2I)v=0$ 只有条件 $v_2=0$。$v_1$ 自由，故维数为 $1$，矩阵无法对角化。"
        ),
        exercise!(
            "symmetric",
            "part-54",
            3,
            "找对称块的正交方向",
            r"$A=\begin{pmatrix}3&2\\2&3\end{pmatrix}$。求 $A$ 的最大特征值。",
            3 + 2,
            [1, 3, 6],
            r"$(1,1)^T$ 与 $(1,-1)^T$ 分别给特征值 $5,1$，两向量构成一组基。最大值是 $5$。"
        ),
        exercise!(
            "quadratic-cross",
            "part-61",
            1,
            "交叉项按两边平分",
            r"二次型 $2x_1^2+8x_1x_2+3x_2^2$ 的对称矩阵中，元素 $a_{12}$ 是多少？",
            8 / 2,
            [2, 3, 8],
            r"两个对称位置贡献 $a_{12}x_1x_2+a_{21}x_2x_1=2a_{12}x_1x_2$，故 $a_{12}=4$。"
        ),
        exercise!(
            "inertia",
            "part-62",
            2,
            "配方读正惯性指数",
            r"$q=x^2+4xy+y^2+2z^2$ 的正惯性指数是多少？",
            2,
            [0, 1, 3],
            r"配方得 $(x+2y)^2-3y^2+2z^2$，两正、一负，所以正惯性指数为 $2$。"
        ),
        exercise!(
            "positive-threshold",
            "part-62",
            3,
            "三个顺序主子式",
            r"$A(t)=\begin{pmatrix}2&1&0\\1&2&1\\0&1&t\end{pmatrix}$ 正定当且仅当 $t>c$。求 $3c$。",
            -determinant([[2, 1, 0], [1, 2, 1], [0, 1, 0]]),
            [0, 1, 3],
            r"顺序主子式依次是 $2,3,3t-2$。第三个严格为正给 $t>2/3$，所以 $3c=2$。"
        ),
        exercise!(
            "normal-dot",
            "geometry-lines",
            1,
            "方向向量与法向量",
            r"直线方向 $v=(2,-1,3)^T$ 与平面法向 $n=(1,2,0)^T$ 的点积为多少？",
            dot([2, -1, 3], [1, 2, 0]),
            [2, -2, 4],
            r"$v\cdot n=2-2+0=0$，所以该方向平行于平面。是否整条线在平面内还需查线上的一点。"
        ),
        exercise!(
            "triple-product",
            "geometry-products",
            2,
            "混合积求体积",
            r"三条棱为 $(1,2,0)^T,(0,1,0)^T,(0,0,3)^T$。求平行六面体的体积。",
            determinant([[1, 0, 0], [2, 1, 0], [0, 0, 3]]).abs(),
            [1, 2, 6],
            r"把三条棱按列写成矩阵。它是下三角，体积为行列式绝对值，即 $|1\cdot1\cdot3|=3$。"
        ),
        exercise!(
            "quadric-section",
            "quadric-classification",
            2,
            "锥面的水平截面",
            r"曲面 $x^2+y^2=4z^2$ 在 $z=-3$ 的截面圆半径是多少？",
            2 * 3,
            [3, 12, 36],
            r"代入 $z=-3$ 得 $x^2+y^2=36$，半径为正平方根 $6$。"
        ),
        exercise!(
            "linear-image",
            "linear-map-matrix",
            2,
            "由基向量的像确定维数",
            r"$T(a+bt+ct^2)=(a+b)+2ct$。求像空间的维数。",
            2,
            [0, 1, 3],
            r"像由 $1,1,2t$ 张成。$1$ 与 $t$ 无关，因此像空间维数为 $2$。"
        ),
        exercise!(
            "gram",
            "euclidean-space",
            3,
            "非正交基下计算长度",
            r"基为 $v_1=(1,0)^T,v_2=(1,2)^T$。若向量在该基下坐标为 $(2,-1)^T$，求其长度的平方。",
            dot([2 - 1, -2, 0], [2 - 1, -2, 0]),
            [4, 6, 9],
            r"还原向量 $2v_1-v_2=(1,-2)^T$，故长度平方为 $1+4=5$。在新基下也可用度量矩阵计算。"
        ),
    ]
}

fn main() -> io::Result<()> {
    let mut ids = HashSet::new();
    let mut prompts = HashSet::new();
    let mut out = io::BufWriter::new(io::stdout().lock());
    writeln!(out, "[")?;
    for (index, entry) in exercises().into_iter().enumerate() {
        assert!(ids.insert(entry.id), "重复题号 {}", entry.id);
        assert!(prompts.insert(entry.prompt), "重复题面 {}", entry.id);
        assert!((1..=3).contains(&entry.level) && !entry.explanation.is_empty());
        let mut values = vec![entry.answer];
        values.extend(entry.alternatives);
        assert_eq!(
            values.iter().collect::<HashSet<_>>().len(),
            4,
            "选项重复 {}",
            entry.id
        );
        let options = values
            .iter()
            .map(|value| {
                format!(
                    "{{\"text\":{},\"reason\":\"\"}}",
                    json(&format!("${value}$"))
                )
            })
            .collect::<Vec<_>>()
            .join(",");
        writeln!(
            out, "{}{{\"id\":{},\"topic\":{},\"level\":{},\"kind\":\"choice\",\"title\":{},\"prompt\":{},\"answer\":{},\"solution\":{},\"options\":[{}]}}",
            if index == 0 { "" } else { "," },
            json(&format!("linalg-{}", entry.id)), json(entry.topic), entry.level, json(entry.title),
            json(entry.prompt), json(&format!("${}$", entry.answer)), json(entry.explanation), options,
        )?;
    }
    writeln!(out, "]")
}
