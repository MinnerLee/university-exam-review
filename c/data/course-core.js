'use strict';
/* Authored lesson content for the public review handbook. */
const htmlEscape = (text) => String(text).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

const codeBlock = (source) => '<div class="code-block"><div class="code-head"><span>C11</span><button class="copy-code" type="button">复制</button></div><pre><code>' + htmlEscape(source.trim()) + '</code></pre></div>';
const tree = (source) => '<pre class="tree">' + htmlEscape(source.trim()) + '</pre>';
const lesson = (id, title, body) => ({ id, title, body });
// The second sitting shares its five question IDs with the midterm.
const machineExams = [
  { id: 'lab2', title: '第二次机考', chapter: 'notes-second-lab', prefix: 'mid26' },
  { id: 'lab3', title: '第三次机考', chapter: 'notes-third-lab', prefix: 'lab3' },
  { id: 'final01', title: '期末练习 01', chapter: 'notes-final-practice-01', prefix: 'final01',
    coverage: '4 道函数题、6 道编程题，本站自测每题 1 分。',
    numbers: ['6-1', '6-2', '6-3', '6-4', '7-1', '7-2', '7-3', '7-4', '7-5', '7-6'] }
].map(paper => ({ ...paper, stage: 'lab',
  ids: (paper.numbers ?? ['6-1', '6-2', '7-1', '7-2', '7-3']).map(no => paper.prefix + '-' + no)
}));
const lessonGroups = [
  { id: 'getting-started', review: 'computer', title: '计算机基础与编译', summary: '课程路线、计算机组成、操作系统、多文件编译与工程实践。',
    chapters: ['notes-course-intro', 'notes-lecture-1', 'notes-exam-guide', 'notes-toolchain', 'notes-modules'] },
  { id: 'language', review: 'language', title: '类型、表达式与控制流', summary: '数制、补码、运算规则、分支与循环。',
    chapters: ['basics', 'notes-language', 'notes-lecture-2', 'bits'] },
  { id: 'input-output', review: 'strings', title: '输入输出与字符串', summary: '格式串、整行读取、字符数组、字符串函数与文件读写。',
    chapters: ['io', 'notes-streams', 'notes-strings', 'notes-files'] },
  { id: 'array-data', review: 'arrays', title: '数组、矩阵与结构体', summary: '一维与二维数组、排序查找、PTA 题解和记录建模。',
    chapters: ['arrays', 'notes-array-course', 'notes-matrix-practice', 'notes-array-patterns', 'notes-arrays', 'notes-records'] },
  { id: 'functions-memory', review: 'memory', title: '函数、指针与内存', summary: '参数传递、活动记录、数组指针和动态分配。',
    chapters: ['functions', 'pointers', 'notes-pointer-course', 'notes-function-model', 'notes-memory-guide', 'notes-functions', 'notes-pointers'] },
  { id: 'algorithm-methods', review: 'algorithms', title: '迭代、枚举与状态机', summary: '从状态更新推导算法，练数位处理、质数和约瑟夫环。',
    chapters: ['notes-methods', 'primes', 'notes-basics', 'notes-josephus'] },
  { id: 'recursion-search', review: 'recursion', title: '递归、回溯与搜索', summary: '调用树、汉诺塔、斐波那契、迷宫和连通块。',
    chapters: ['recursion', 'notes-recursion-course', 'notes-algorithm-guide', 'notes-recursion', 'grid', 'notes-grid'] },
  { id: 'exam-prep', title: '考前复习', summary: '串讲七个主题，练概念辨析、简答和程序推导。',
    chapters: ['notes-all-exam-topics', 'notes-exam', 'exam'] },
  { id: 'exercise-guide', title: '题型与作业', summary: '按解题方法选题，按作业题号查题，提交前排错。',
    chapters: ['patterns', 'notes-final-practice-01', 'notes-index', 'notes-checks'] },
  { id: 'exam-practice', title: '历年试卷', summary: '按学期选期中卷或期末卷，回看原题对应的考点。',
    chapters: ['papers-midterm', 'papers-final', 'notes-autumn-2026'] },
  { id: 'machine-exams', title: '上机考试', summary: '按场次复盘，每场 5 题。第二、三次可逐题写代码、运行样例。',
    chapters: ['notes-first-lab', 'notes-second-lab', 'notes-third-lab'] }
];

const quizQuestions = [
  ['哪个阶段解析目标文件之间的符号引用？', ['预处理', '汇编', '链接', '加载'], 2, '链接器解析符号引用并生成可执行文件。'],
  ['二进制 1011.01 的十进制值是多少？', ['11.25', '11.5', '13.25', '13.5'], 0, '按位权相加，8 + 2 + 1 + 1/4 = 11.25。'],
  ['全加器输入 A=1、B=0、Cin=1，本位和与进位是多少？', ['0、0', '0、1', '1、0', '1、1'], 1, '三项加起来是二进制 10，本位为 0，进位为 1。'],
  ['用 scanf 读入一个 double，格式说明选哪个？', ['%f', '%lf', '%d', '%lld'], 1, '%lf 需要 double *。'],
  ['输入 7 后回车，再输入 A。用 %d 读完 7 后紧接着用 %c，会读到什么？', ['字符 7', '字符 A', '换行', '字符串结束符'], 2, '整数转换留着换行，%c 从当前位置直接读取。'],
  ['(double)(5 / 2) 的值是多少？', ['2.5', '2.0', '3.0', '表达式非法'], 1, '括号里先做整数除法，得到 2，再转成 double。'],
  ['在 C11 中，i++ + i++ 有什么行为？', ['结果为 2', '结果为 3', '结果为 4', '未定义行为'], 3, '两个修改之间缺少求值顺序约束。'],
  ['int x = 0; if (1) if (0) x = 1; else x = 2; 最后 x 是多少？', ['0', '1', '2', '3'], 2, 'else 与内层 if 配对，外层进入后内层走 else。'],
  ['哪种算法描述用嵌套盒表达控制结构？', ['自然语言', '传统流程图', 'N-S 盒图', '伪代码'], 2, 'N-S 盒图以框的嵌套组织顺序、选择和循环。'],
  ['void f(int a[10]) 中的 sizeof a 得到什么？', ['10', '10 * sizeof(int)', 'sizeof(int *)', 'sizeof(int)'], 2, '函数形参 int a[10] 调整为 int *a。'],
  ['函数里有 static int k;，每次 return ++k;。连续调用两次分别返回多少？', ['0、0', '1、1', '0、1', '1、2'], 3, 'k 初始化为 0，并跨调用保留上一次的值。'],
  ['表达式 (13u >> 1) & 1u 得到什么？', ['0', '1', '6', '13'], 0, '1101 的第 1 位为 0，右移后最低位是 0。']
];
const shortAnswers = [
  ['简述算法的五个特征。', '有穷性、确定性、可行性、零个或多个输入、至少一个输出。可以用无法终止、具体操作含糊、整数除以零说明前几个条件。'],
  ['源代码和可执行文件都以字节存储，为什么仍要编译？', '源文件字节表达字符，机器代码用指令集规定的编码。构建过程把程序翻译成目标形式，再链接成可执行程序。'],
  ['编译程序与解释程序怎样比较？', '编译提前翻译得到目标形式，产物可在适用环境重复使用。解释程序在运行时按程序表示执行。'],
  ['C 从源文件到运行有哪些阶段？', '先预处理、编译、汇编、链接。随后加载器准备程序的运行环境。'],
  ['结构化程序的三种基本结构是什么？', '顺序、选择、循环。N-S 盒图以嵌套框展示各结构的包含关系。'],
  ['什么是自顶向下、逐步求精？', '先把整体任务分解为各个子任务，再明确每个子任务的输入、处理步骤及输出，细化到可以编写的程度。'],
  ['数据类型的三要素和变量的四属性是什么？', '类型从取值范围、存储表示和允许的操作来描述。变量有名称、地址、类型和值。'],
  ['为什么浮点计算常按误差阈值判断结果？', '很多实数只能近似存储，运算还会舍入。用题设容许的误差判断计算结果是否足够接近。'],
  ['读完整数后，下一次字符输入为什么可能读到换行？', '整数转换可能留下分隔符。%c 直接读当前位置，格式使用前导空格可以跳过空白。需要下一整行时，可以读掉本行剩余字符。'],
  ['为什么普通形参的交换改不了实参？数组形参又会怎样？', '普通参数传入值的副本。传入地址后可以通过解引用修改目标。数组形参调整为指针，元素个数需要另外传递。']
];

const algorithmLessons = [
  {
    id: 'recursion', title: '递归与调用树', summary: '基本情况、返回顺序和汉诺塔逐步演示。',
    sections: [
      lesson('return-order', '调用下探与逐层返回', String.raw`
        <p><strong>知识联系</strong>　如果返回顺序容易看乱，先复习<a href="#functions">一次函数调用</a>如何传参和返回，再在每一层的调用语句旁标出返回后接着执行哪一行。</p>
        <p>每层调用保留自己的参数和普通局部变量。下一层结束后，当前层从调用语句后面继续。把输出写在递归后面，就能在返回时倒序输出。</p>
      ` + tree(String.raw`
进入时读入   A → B → C → \n（直接返回）
返回时输出   C → B → A
      `)),
      lesson('hanoi', '汉诺塔的三段调用', `
        <p><code>hanoi(n, from, spare, to)</code> 表示把 n 个盘从起点搬到目标柱，借用辅助柱。先把 n−1 个小盘搬去辅助柱，再搬最大盘，最后把小盘搬到目标柱。</p>
      ` + tree(`
hanoi(3, A, B, C)
├─ hanoi(2, A, C, B)  第 1～3 步
├─ 盘 3 从 A 到 C     第 4 步
└─ hanoi(2, B, A, C)  第 5～7 步
      `) + '<div id="hanoi-demo" class="hanoi"></div>' + codeBlock(String.raw`
#include <stdio.h>

void hanoi(int n, char from, char spare, char to) {
    if (n == 0) {
        return;
    }

    hanoi(n - 1, from, to, spare);
    printf("%d: %c -> %c\n", n, from, to);
    hanoi(n - 1, spare, from, to);
}

int main() {
    hanoi(3, 'A', 'B', 'C');

    return 0;
}
      `) + '<p>移动次数满足 <code>T(n) = 2T(n - 1) + 1</code>，共 <code>2ⁿ − 1</code> 次。调用栈最深有 <code>O(n)</code> 层。</p>'),
      lesson('nested', '嵌套解析与阿克曼函数', `
        <p>求值 <code>add(min(1,1000),add(100,99))</code> 时，让每次调用读取一个完整子表达式。读到数字直接返回，读到运算名就依次求两个参数。各层共享读取位置，各自保留运算名和返回值。</p>
      ` + tree(`
add(...) 返回 200
├─ 先求 min(1, 1000) 返回 1
└─ 再求 add(100, 99) 返回 199
      `) + '<p>阿克曼函数先求内部调用，等它返回后才知道下一个实参。</p>' + tree(`
akm(1,1) 返回 3
├─ 先算 akm(1,0) → akm(0,1) 返回 2
└─ 再算 akm(0,2) 返回 3
      `)),
      lesson('base-conversion', '递归转换进制', `
        <p>先递归处理商，再输出本层余数。把十进制 13 转成二进制时，调用参数依次为 13、6、3、1。返回时依次输出余数 1、1、0、1，得到 <code>1101</code>。</p>
      `)
    ]
  },
  {
    id: 'bits', title: '位运算与掩码', summary: '按位运算、移位边界与常用写法。',
    sections: [
      lesson('bit-ops', '六个运算符', `
        <p><code>&amp;</code> 两位都为 1 才得 1，<code>|</code> 至少一位为 1 就得 1，<code>^</code> 两位不同得 1，<code>~</code> 逐位翻转。<code>&lt;&lt;</code> 左移，<code>&gt;&gt;</code> 对无符号数右移时在高位补 0。</p>
        <p>例如 <code>1100 &amp; 1010 = 1000</code>，<code>1100 ^ 1010 = 0110</code>。按位运算处理每一位，逻辑运算 <code>&amp;&amp;</code>、<code>||</code>、<code>!</code> 根据整体真假得到 0 或 1。</p>
      `),
      lesson('masks', '取位、置位和清零', `
        <p>最右边是第 0 位。设 <code>mask = 1u &lt;&lt; k</code>，它只在第 k 位有一个 1。</p>
        <div class="table-wrap"><table><thead><tr><th>目标</th><th>写法</th></tr></thead><tbody><tr><td>读第 k 位</td><td><code>(x &gt;&gt; k) &amp; 1u</code></td></tr><tr><td>置一</td><td><code>x |= mask</code></td></tr><tr><td>清零</td><td><code>x &amp;= ~mask</code></td></tr><tr><td>翻转</td><td><code>x ^= mask</code></td></tr></tbody></table></div>
        <p><code>13</code> 为 <code>1101</code>，对第 1 位取掩码 <code>0010</code> 后置一，得到 <code>1111</code>，也就是 15。</p>
      `),
      lesson('bit-edges', '移位边界与最低位的 1', `
        <p>移位次数必须在提升后的左操作数位宽内。用 32 位无符号数时，<code>1u &lt;&lt; 31</code> 有效，<code>1u &lt;&lt; 32</code> 行为未定义。C11 的负有符号数右移由实现定义。</p>
        <p>判断偶数写 <code>(x &amp; 1u) == 0u</code>。对于非零无符号数，<code>x &amp; (x - 1u)</code> 清除最右侧的一个 1。对 13 重复三次得到零，所以二进制里有三个 1。</p>
        <p>低四位掩码 <code>(1u &lt;&lt; 4) - 1u</code> 等于 <code>0xFu</code>。用异或翻转低四位，再异或同一掩码就能恢复。</p>
      `)
    ]
  },
  {
    id: 'primes', title: '质数、埃氏筛与 P1304', summary: '平方根试除、批量筛质数和枚举最小加数。',
    sections: [
      lesson('trial', '试除法与 6k ± 1', `
        <p>合数必有一个不超过自身平方根的因子。先特判 2 和 3，再排除它们的倍数，可只试 <code>5、7、11、13……</code>。如果要支持更大的整数，用 <code>d &lt;= x / d</code> 可以避免乘法溢出。</p>
      `),
      lesson('sieve', '埃氏筛怎样划掉合数', `
        <p>从 2 开始扫描。每次遇到未标记的 p，就标记 p 的倍数。标记从 <code>p * p</code> 开始，因为更小的倍数已经被更小的质因子筛过。筛到 20 时，先划掉 4、6、8 等偶数，再划掉 9、12、15、18。余下 2、3、5、7、11、13、17、19。</p>
      ` + codeBlock(`
composite[0] = composite[1] = 1;
for (int p = 2; p <= n / p; p++) {
    if (composite[p]) {
        continue;
    }
    for (int multiple = p * p; multiple <= n; multiple += p) {
        composite[multiple] = 1;
    }
}
      `)),
      lesson('goldbach', 'P1304 哥德巴赫猜想', `
        <p>对 4 到 N 的每个偶数，枚举第一个加数 p，第二个就是 <code>even - p</code>。从小到大找，第一次找到就输出。对于 10，2+8 失败，下一次得到 3+7。</p>
        <p>如果不用质数表，可以当场试除。4 要从 2 开始。更大的偶数从 3 开始跳着试奇数，因为减去 2 后得到的偶数大于 2。</p>
      ` + codeBlock(String.raw`
#include <stdio.h>

int isprime(int x) {
    if (x <= 3) {
        return x >= 2;
    }
    if (x % 2 == 0 || x % 3 == 0) {
        return 0;
    }

    for (int d = 5; d * d <= x; d += 6) {
        if (x % d == 0 || x % (d + 2) == 0) {
            return 0;
        }
    }
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);

    for (int even = 4; even <= n; even += 2) {
        int start = even == 4 ? 2 : 3;
        for (int p = start; p <= even / 2; p += 2) {
            int q = even - p;
            if (isprime(p) && isprime(q)) {
                printf("%d=%d+%d\n", even, p, q);
                break;
            }
        }
    }

    return 0;
}
      `) + '<p class="callout">找到因子时在循环里返回 0。走完试除循环才到函数结尾，这里应返回 1。例如判 5 时循环跳过，直接返回 1。</p>')
    ]
  },
  {
    id: 'grid', title: '网格搜索与连通块', summary: '访问标记、四邻 DFS 和连通块计数。',
    sections: [
      lesson('dfs', '先标记，再走四个方向', `
        <p><strong>知识联系</strong>　把网格存成<a href="#arrays">二维数组</a>，把探索相邻格看成一层<a href="#recursion">递归调用</a>。进入某格后先做访问标记，能防止下一层立即走回原格。</p>
        <p>每次进入格子先检查是否越界，再检查是否和目标颜色相同。接受该格之后立即标记，再访问邻居。油田题每找到一个尚未访问的起点就把连通块数加一，然后用栈或 DFS 遍历整块。</p>
      ` + tree(`
dfs(0, 0) 标记起点
├─ 上、下、左各返回 0
└─ 右 dfs(0, 1) 标记相邻格
   └─ 四邻都返回 0，当前格返回 1
起点返回 1 + 1 = 2
      `)),
      lesson('counting', '由返回值累加连通块大小', `
        <p>越界、不同色或已访问时返回 0。成功进入一个格子时先记 1，再把四个方向的返回值加起来。消除星星的块大小是 <code>count</code>，满足题设的至少两颗时，用 <code>5 * count * count</code> 与历史最高分比较。</p>
      `)
    ]
  }
];

const beginningLessons = [
  {
    id: 'basics', title: '类型与表达式', summary: '数制、数据类型、优先级和控制流程。',
    sections: [
      lesson('build', '从源代码到程序', `
        <p>程序设计语言用来表达数据和处理步骤。程序设计包含分析问题、设计算法、编写与调试。程序是这一过程的产物。</p>
        <p>预处理展开宏和头文件，编译生成汇编表示，汇编生成目标文件，链接解析符号并组装可执行文件。执行时由加载器准备进程环境。源文件的字节按字符编码解释，机器指令的字节按 CPU 指令集解释。</p>
      `),
      lesson('representation', '进制、字节与常量', `
        <p>二进制 <code>1101</code> 各位的权重是 8、4、2、1，所以值为 13。整数转其他进制用除基取余，再倒序读取。小数部分乘基取整数并按顺序记录，例如 <code>0.625</code> 写成二进制是 <code>0.101</code>。</p>
        <p>二进制按四位一组可换成十六进制。C 中 <code>010</code> 是八进制的 8，<code>0x10</code> 是十六进制的 16。标准容量记号中 <code>1 KiB = 1024 B</code>，<code>1 kB = 1000 B</code>。</p>
        <p><code>sizeof(char)</code> 恒为 1，每个 C 字节的位数用 <code>CHAR_BIT</code> 查询。ASCII 中 <code>'0'</code> 的编码为 48，UTF-8 保留 ASCII 单字节编码，中文字符通常占多个字节。</p>
        <p><code>const int n = 10;</code> 声明带类型的只读对象。<code>#define N 10</code> 让预处理器替换记号。在 C11 中，普通 <code>const int</code> 对象名不能作为 <code>case</code> 所需的整型常量表达式。</p>
      `),
      lesson('operators', '表达式与控制流程', `
        <ul><li><code>5 / 2</code> 先按整数除法得到 2。求 2.5 时写 <code>(double)5 / 2</code>。</li><li><code>3 &lt; 5 &lt; 2</code> 先得到 <code>1</code>，然后比较 <code>1 &lt; 2</code>，结果为真。区间判断写成 <code>lower &lt; x &amp;&amp; x &lt; upper</code>。</li><li>优先级决定分组。<code>i++ + i++</code> 两次修改同一个对象且缺少求值顺序约束，在 C11 中行为未定义。</li><li>条件中的 <code>=</code> 会赋值，<code>==</code> 用于比较。<code>else</code> 绑定最近尚未配对的 <code>if</code>。</li><li><code>switch</code> 命中一个分支后会继续执行到 <code>break</code> 或结尾。<code>do … while</code> 至少执行一次，<code>for</code> 中的 <code>continue</code> 先跳到更新表达式。</li></ul>
      `)
    ]
  },
  {
    id: 'io', title: '输入与输出', summary: 'scanf、fgets、逐字符读写和 EOF。',
    sections: [
      lesson('scanf', 'scanf 与 printf 的格式', `
        <p><strong>知识联系</strong>　判断输入会不会越界时，先把缓冲区画成一排格子。复习<a href="#arrays">数组与字符串</a>，给结束符单独留一格。</p>
        <p><code>scanf("%d", &amp;n)</code> 需要 <code>int *</code>，<code>scanf("%lf", &amp;d)</code> 需要 <code>double *</code>。<code>printf("%f", d)</code> 打印 <code>double</code>。<code>scanf</code> 的返回值表示赋值成功了几项。</p>
        <p><code>scanf("%9s", word)</code> 需要至少 10 格，余下一格留给结束符。<code>%c</code> 会读换行和空格，<code>" %c"</code> 先跳过连续空白。读整行时用 <code>scanf("%c", &amp;ch) == 1</code> 判断成功，碰到换行就停。<a href="#notes-basics/part-3">看输入示例</a></p>
      `),
      lesson('fgets', 'fgets 与行边界', String.raw`
        <p><code>fgets(buf, sizeof buf, stdin)</code> 把输入写进可写数组。容量为 6 时最多存 5 个输入字节，第 6 格留给 <code>'\0'</code>。换行能装下时也会进入数组。</p>
        <div class="table-wrap"><table><thead><tr><th>输入</th><th>容量为 6 时第一次的内容</th></tr></thead><tbody><tr><td><code>ab\n</code></td><td><code>a b \n \0</code></td></tr><tr><td><code>abcde\n</code></td><td><code>a b c d e \0</code>，换行留在流里</td></tr><tr><td><code>abc</code> 后直接 EOF</td><td><code>a b c \0</code>，下次才返回 <code>NULL</code></td></tr></tbody></table></div>
        <p>普通文本可用 <code>strcspn</code> 定位回车或换行。缓冲区没有换行时，结合容量与流状态判断是否读完。用 <code>scanf</code> 读数后需读取下一行时，先消费当前行直到换行或 EOF。</p>
      ` + codeBlock(String.raw`
#include <stdio.h>
#include <string.h>

int main() {
    char line[128];
    if (fgets(line, sizeof line, stdin) != NULL) {
        line[strcspn(line, "\r\n")] = '\0';
        printf("[%s]\n", line);
    }

    return 0;
}
      `)),
      lesson('characters', 'getchar、putchar 与 ungetc', `
        <p><code>getchar()</code> 读取一个字符，用 <code>int</code> 接收结果以区分字符和 <code>EOF</code>。<code>putchar(ch)</code> 输出一个字符。<code>putchar('7')</code> 输出数字字符，<code>putchar(7)</code> 按字符编码 7 输出。</p>
        <p>输入 <code>AB</code> 时，先读到 <code>A</code>，成功执行 <code>ungetc(ch, stdin)</code> 后，下次读取又会先得到 <code>A</code>。先确认 <code>ch != EOF</code>，再检查回退返回值。可移植的写法只依赖放回一个字符的保证。</p>
      ` + codeBlock(`
int ch;
while ((ch = getchar()) != EOF) {
    putchar(ch);
}
      `))
    ]
  },
  {
    id: 'arrays', title: '数组与字符串', summary: '连续内存、双下标、二维数组和字符串边界。',
    sections: [
      lesson('array-index', '数组容量与有效长度', `
        <p><strong>知识联系</strong>　数组下标指出要访问哪一格。读到 <code>a[i]</code> 时，可以在<a href="#pointers">指针与内存</a>中对照 <code>*(a+i)</code>，检查这次访问是否还在数组内。</p>
        <p><code>int a[4] = {1, 2};</code> 的后两项初始化为零。可用下标从 0 到 3，实际存了多少项由程序记录。插入前先确保容量足够。</p>
        <p>向有序数组插入一个数时，从右往左把大于新值的元素移动一格，直到找到空位。直接从左往右移动可能覆盖下一项。</p>
      `),
      lesson('move-zero', '原地移动零', `
        <p>从左到右读数组，遇到非零值就写到 <code>write</code> 所指的位置。写下标始终小于等于读下标，未处理的元素仍可读取。扫完后把余下的位置设为 0。</p>
      ` + codeBlock(`
void move_zeros(int a[], int n) {
    int write = 0;
    for (int read = 0; read < n; read++) {
        if (a[read] != 0) {
            a[write++] = a[read];
        }
    }
    for (int i = write; i < n; i++) {
        a[i] = 0;
    }
}
      `)),
      lesson('strings', '字符串和二维数组', String.raw`
        <p><code>char s[] = "cat";</code> 占 4 个字节，最后一格是 <code>'\0'</code>。<code>strlen(s)</code> 得 3，<code>sizeof s</code> 得 4。字符串内容相等用 <code>strcmp(a, b) == 0</code>。</p>
        <p><code>int grid[2][3]</code> 包含两行连续的 <code>int[3]</code>。若用显式一维缓冲区存网格，第 <code>row</code> 行第 <code>col</code> 列的位置是 <code>row * 列数 + col</code>。</p>
      `),
      lesson('common-array', '中心下标与邻域平均', `
        <p>找中心下标时先求总和。处理第 <code>i</code> 项前，左侧和是 <code>left</code>，右侧和是 <code>total - left - a[i]</code>。先比较，再把当前项加到左侧和。第一个匹配的位置就是最小下标。</p>
        <p>平滑滤波从原数组读邻居，把结果另存。中间用 3 项，首尾用 2 项。题目要求向下取整时，负数除不尽要在 C 整数商的基础上减一。</p>
      `)
    ]
  },
  {
    id: 'pointers', title: '指针与内存', summary: '地址、数组指针、指针数组和对象生存期。',
    sections: [
      lesson('address', '地址和解引用', `
        <p><strong>知识联系</strong>　理解了取地址和解引用，就能解释<a href="#functions">函数传参</a>里的交换操作：形参保存的是地址的副本。通过这个地址解引用并赋值，修改的就是调用者的变量。</p>
        <p><code>int *p = &amp;x;</code> 让 <code>p</code> 保存 <code>x</code> 的地址。执行 <code>*p = 50;</code> 修改 <code>x</code> 的值。执行 <code>p = &amp;y;</code> 改变指针的目标。</p>
      ` + tree('p 自己有地址 &p\np 存着 &x ─────────→ x 的值')),
      lesson('pointer-array', '普通指针、数组指针、指针数组', `
        <p>设 <code>int a[3] = {10, 20, 30};</code>。读声明时先看名字跟什么结合。</p>
        <div class="table-wrap"><table><thead><tr><th>声明</th><th>存的内容</th><th>读取 20</th></tr></thead><tbody>
          <tr><td><code>int *p = a;</code></td><td>首元素地址</td><td><code>p[1]</code></td></tr>
          <tr><td><code>int (*whole)[3] = &amp;a;</code></td><td>整个数组的地址</td><td><code>(*whole)[1]</code></td></tr>
          <tr><td><code>int *refs[3] = {&amp;a[2], &amp;a[0], &amp;a[1]};</code></td><td>三个整数指针</td><td><code>*refs[2]</code></td></tr>
        </tbody></table></div>
        <p><code>p + 1</code> 走一个整数，<code>whole + 1</code> 走一个 <code>int[3]</code>。若目标是二维数组的第一行，加一可走到下一行。<code>int **</code> 可以指向行指针数组的一格。普通二维数组在表达式中转换后得到指向其第一行的数组指针。</p>
      `),
      lesson('memory', '生存期、malloc 和 free', `
        <p><a href="#notes-pointer-course/part-4">单元五 · 跟着成绩表逐步推演扩容与释放</a></p>
        <p>普通局部变量随所在块结束生存期，局部 <code>static</code> 对象跨调用保存状态。<code>malloc</code> 申请的空间可以跨函数传递，使用前检查返回地址。申请成功后先写入再读取。</p>
        <p>多个指针可以指向同一块空间。<code>free(p)</code> 后，所有原先指向它的指针都不能继续用来访问。把 <code>p</code> 设成 <code>NULL</code> 只更新这个指针变量。</p>
      `)
    ]
  },
  {
    id: 'functions', title: '函数与传参', summary: '函数原型、按值传递、数组形参与作用域。',
    sections: [
      lesson('prototype', '原型、形参与实参', `
        <p><strong>知识联系</strong>　把一次调用中的参数和局部变量画在一张纸上。读<a href="#recursion">递归与调用树</a>时，每深入一次调用就新画一张，返回时回到上一张继续执行。</p>
        <p><code>int sum(int a, int b);</code> 声明返回类型、参数数目和参数类型。C11 的无参数原型写 <code>int f(void);</code>。调用处提供实参，函数内的形参接收它们。</p>
        <p>C 按值传递参数。传入 <code>&amp;x</code> 时，形参得到地址的副本，仍可通过解引用修改同一个 <code>x</code>。</p>
      ` + codeBlock(`
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}
      `)),
      lesson('parameter-array', '数组传参为什么要另传长度', `
        <p>参数中的 <code>int a[]</code> 调整为 <code>int *a</code>。函数体内 <code>sizeof a</code> 取得指针大小。因此在实际数组所在的作用域计算元素数，再调用 <code>process(a, n)</code>。</p>
        <p>若函数里执行 <code>return ++k;</code>，一个局部 <code>static int k;</code> 在连续两次调用中依次得到 1、2，普通局部 <code>int k = 0;</code> 每次都从 0 开始。</p>
      `)
    ]
  }
];

const lessons = [...beginningLessons, ...algorithmLessons];

;
'use strict';

const select = (id) => document.getElementById(id);
const preferences = new Map();

function getPreference(key) {
  try { return preferences.get(key) ?? localStorage.getItem(key); }
  catch { return preferences.get(key) ?? null; }
}

function setPreference(key, value) {
  preferences.set(key, value);
  try { localStorage.setItem(key, value); }
  catch { /* Keep the preference for this page session. */ }
}

function mountTheme() {
  if (document.documentElement.hasAttribute('data-course-header')) return;
  const legacyThemeKey = 'c-review-notes.theme.v1';
  const themeKey = document.documentElement.dataset.course === 'c' ? 'calculus-review-theme' : legacyThemeKey;
  const theme = select('theme-button');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  function drawTheme() {
    const dark = (getPreference(themeKey) ?? getPreference(legacyThemeKey) ?? (systemTheme.matches ? 'dark' : 'light')) === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    theme.setAttribute('aria-label', dark ? '切换浅色模式' : '切换深色模式');
  }
  theme.addEventListener('click', () => {
    setPreference(themeKey, document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    drawTheme();
  });
  systemTheme.addEventListener('change', drawTheme);
  drawTheme();
}

;
/* Original exercises following the site's course notes. */
const examTopics = [
  ['computer', '计算机基础与编译', '#notes-lecture-1'],
  ['language', '数制、表达式与控制流', '#notes-lecture-2'],
  ['strings', '输入输出与字符串', '#notes-streams'],
  ['arrays', '数组、矩阵与结构体', '#notes-array-course'],
  ['memory', '函数、指针与内存', '#notes-memory-guide'],
  ['algorithms', '迭代、枚举与状态机', '#notes-methods'],
  ['recursion', '递归、回溯与搜索', '#notes-recursion-course']
];

const examKnowledgeAnchors = {
  computer: 'exam-all-computer',
  language: 'exam-all-language',
  strings: 'exam-all-strings',
  arrays: 'exam-all-arrays',
  memory: 'exam-all-memory',
  algorithms: 'exam-all-algorithms',
  recursion: 'exam-all-recursion'
};

const coursePracticeQuestions = [
  ['link-object', 'computer', 'midterm', 'choice', '调用处能看到函数原型，单独编译 main.c 已成功，但生成可执行文件时报 undefined reference。该先检查什么？', ['链接命令是否包含定义所在的目标文件或库', 'main 函数的变量名是否超过 8 个字符', '系统是否已经运行目标程序', '是否把变量写成了十六进制'], '声明供编译器核对接口，实际定义需要在链接时提供。', 0],
  ['translation-role', 'computer', 'midterm', 'choice', '在通常的 C 构建流程中，#include 由哪个阶段处理？', ['加载', '链接', '汇编', '预处理'], '预处理在编译之前处理头文件包含、宏展开和条件编译。', 3],
  ['byte-capacity', 'computer', 'midterm', 'blank', '2 KiB 等于多少字节？只填整数。', ['2048'], '1 KiB = 1024 B，所以 2 KiB = 2048 B。'],
  ['process-memory', 'computer', 'final', 'choice', '下面哪一项属于操作系统管理的对象？', ['表达式中乘法的语法优先级', '正在运行的进程和它使用的内存', '宏定义替换后的字符拼写', '变量名在源码中的命名规则'], '进程和内存是运行时资源，由操作系统管理。', 1],
  ['octal-hex', 'language', 'midterm', 'blank', 'C11 表达式 012 + 0x12 的十进制结果是多少？', ['28'], '012 的前缀 0 表示八进制，值为 10。0x12 的值是 18。'],
  ['twos-overflow', 'language', 'midterm', 'choice', '在 8 位补码纸笔模型中，127 + 1 保留低 8 位得到 10000000。按 8 位有符号数值判断，这次加法如何？', ['结果 128，在范围内', '发生有符号溢出', '由于没有最高进位，所以结果一定有效', '结果为 0'], '8 位有符号补码上限是 127，数学结果 128 超出范围。最高位进位与有符号溢出要分开判断。', 1],
  ['continue-total', 'language', 'midterm', 'blank', 'sum 从 0 开始，for (int i = 1; i <= 5; ++i) 中先执行 if (i % 2 == 0) continue;，否则执行 sum += i;。循环结束时 sum 是多少？', ['9'], 'continue 跳到 for 的更新表达式，偶数被跳过，累加 1、3、5。'],
  ['masked-bits', 'language', 'final', 'blank', '十进制 12u 与 10u 做按位异或，十进制结果是多少？', ['6'], '1100 XOR 1010 = 0110，同一位不相同时才得到 1。'],
  ['fgets-capacity', 'strings', 'midterm', 'blank', '输入流以 abcdef\\n 开头，用 fgets(buf, 5, stdin) 读一次并成功。结果字符串的 strlen 是多少？', ['4'], '容量 5 要留一格给结束符，本次只读入 abcd，余下输入仍在流中。'],
  ['scan-bound', 'strings', 'midterm', 'choice', '用 scanf 向 char word[8] 读取一个不含空白的单词，哪个格式为结束符预留了位置？', ['%8s', '%7s', '%s', '%c'], '宽度 7 最多读 7 个字符，%s 再写一个结束符。', 1],
  ['character-eof', 'strings', 'midterm', 'choice', '用 getchar 读取直到 EOF 时，通常把其返回值保存在什么类型中？', ['char', 'unsigned char', 'int', 'float'], 'getchar 返回 int，其中既可表示读入的 unsigned char 转成 int 后的值，也能表示 EOF。', 2],
  ['copy-size', 'strings', 'final', 'blank', '想用 strcpy 将字符串 "red" 复制到 char 数组，目标数组至少需要多少个元素？', ['4'], '三个正文字符加一个结束符。'],
  ['partial-init', 'arrays', 'midterm', 'blank', '执行 int a[4] = {3, 7}; 后，a[3] 为多少？', ['0'], '初始化列表不足四项时，剩余整数元素按零初始化。'],
  ['lower-bound', 'arrays', 'final', 'blank', '有序数组 [1, 3, 3, 7] 中，第一个不小于 3 的下标是多少？下标从 0 开始。', ['1'], '二分下界遇到相等继续缩小右边界，最终找到第一项 3。'],
  ['matrix-shape', 'arrays', 'final', 'choice', '对 2 行 3 列矩阵 a 转置到 b，哪一种描述正确？', ['b 有 2 行 3 列，且 b[i][j] = a[i][j]', 'b 有 3 行 2 列，且 b[j][i] = a[i][j]', 'b 有 3 行 3 列，且 b[i][j] = a[j][j]', '转置对任何矩阵都不改变行列数'], '原矩阵的行下标变为列下标，列下标变为行下标。', 1],
  ['bubble-pass', 'arrays', 'final', 'choice', '从左往右做一趟升序冒泡，未排区最大的元素会在哪里？', ['未排区开头', '未排区末尾', '一定在数组正中间', '无法判断'], '每次相邻逆序就交换，较大的值沿未排区向右移动。', 1],
  ['pointer-writeback', 'memory', 'midterm', 'choice', '定义 void set(int *p) { *p = 7; }。int x = 1; 之后哪种调用会把 x 改成 7？', ['set(x);', 'set(&x);', 'set(*x);', 'set(7);'], '传 &x 得到 x 的地址，函数经 *p 写回调用方对象。', 1],
  ['decl-no-args', 'memory', 'midterm', 'choice', '在 C11 中，下面哪个声明明确表示函数 f 无参数且不返回值？', ['void f();', 'int f(void);', 'void f(void);', 'void f(int);'], '左侧 void 表示无返回值，参数表中的 void 明确表示无参数。', 2],
  ['realloc-check', 'memory', 'final', 'choice', '以非零大小用 realloc 扩容，失败时还要使用旧缓冲区。哪种写法最合适？', ['直接 p = realloc(p, n); 并立即使用 p', '先保存到临时指针，成功后再更新 p', '扩容前先 free(p)', '调用后忽略返回值'], '失败返回空指针时旧分配仍有效，临时指针使原地址不会丢失。', 1],
  ['const-pointer', 'memory', 'final', 'choice', 'int *const p = &x; 的含义是什么？', ['p 不能改指向，能通过 *p 修改 x', 'p 可以改指向，但 *p 不能修改', 'p 与 *p 都不可改', 'p 是含一个元素的数组'], 'const 紧跟在星号后，限制指针变量本身。', 0],
  ['gcd-step', 'algorithms', 'midterm', 'blank', '辗转相除法从 (84,30) 开始，第一次更新后较小参数是多少？', ['24'], '余数 84 % 30 = 24，下一对是 (30,24)。'],
  ['peach-backward', 'algorithms', 'midterm', 'blank', '每天吃掉当时桃子的一半再多吃 1 个。若次日早上还有 4 个，当天早上有多少个？', ['10'], '若当天有 x，次日为 x/2 − 1。倒推得到 x = 2 × (4 + 1)。'],
  ['dfa-accept', 'algorithms', 'final', 'choice', '确定有限自动机读完整个输入后，什么时候判定接受？', ['曾经访问过任意一个状态', '最终停在接受状态', '输入长度比状态数小', '只要第一个符号合法'], '判断时要读完输入，途中经过接受状态并不保证最后仍在其中。', 1],
  ['josephus-index', 'algorithms', 'final', 'blank', '约瑟夫环共 5 人，从 1 号开始报 1，报到 3 出圈，下一人重新报 1。最后留下的原编号是多少？', ['4'], '从 0 基递推 J(1)=0，随后依次为 1、1、0、3，转换回 1 基得到 4。'],
  ['recursive-print', 'recursion', 'midterm', 'blank', 'f(n) 在 n > 0 时先调用 f(n-1)，再打印 n，不带空格。f(0) 立即返回。调用 f(4) 输出什么？', ['1234'], '最深一层返回后，先执行 f(1) 的打印，再逐层回到 f(4)。'],
  ['hanoi-moves', 'recursion', 'final', 'blank', '标准汉诺塔移动 4 个盘子的最少步数是多少？', ['15'], 'T(0)=0，T(n)=2T(n−1)+1，所以 T(4)=15。'],
  ['fib-state', 'recursion', 'final', 'choice', '按递推式从头迭代求 F(n) 时，为什么只保留两个数就够？', ['每一项只由紧邻的前两项决定', 'F(n) 永远小于 2', '每一项都等于前一项', '递归不会重复计算'], '得到下一项后，可以丢弃更早的状态，只留下新的相邻两项。', 0],
  ['maze-steps', 'recursion', 'final', 'choice', '网格迷宫允许上下左右走，每一步代价相同。想求最少步数，通常选什么方法？', ['任选方向一直走', '深度优先遇到终点就返回', '广度优先搜索', '对格子编号做二分'], 'BFS 按步数逐层扩展，首次到达终点时得到最短步数。', 2]
].map(([id, topic, stage, type, prompt, choices, reason, correct]) =>
  ({ id, topic, stage, type, prompt, choices, reason, correct }));

const courseShortAnswers = [
  ['computer', '源代码、目标文件和可执行文件分别是什么？', ['源代码按语言规则写程序。', '目标文件含已翻译的代码、数据与待解析的符号信息。', '链接器组合目标文件与所需库，生成可装载执行的产物。']],
  ['language', '把 for 循环改写为 while 时，怎样处理原先的 continue？', ['在循环前完成初始化。', '正常完成循环体时执行更新，再检查条件。', '原 continue 路径也要执行更新，避免跳过计数变化。']],
  ['strings', '为什么 fgets 读到的字符串可能没有换行？怎样判断是否读完一行？', ['可能是缓冲区先满，也可能是最后一行没有换行。', '先确认读取成功，再找是否有换行。', '无换行时根据接下来的读取结果区分 EOF 与仍有剩余字符。']],
  ['arrays', '二分查找第一个不小于 key 的位置时，遇到相等为什么还要移动右边界？', ['相等说明 mid 本身符合条件。', '左边可能有更早的相等元素，应保留它们为候选。', '结束得到下界，若还需确认相等，要检查结果下标和元素。']],
  ['memory', '函数返回局部数组的地址为什么有问题？', ['普通局部对象的生存期在函数退出后结束。', '返回地址值不能延长数组生存期。', '可以由调用者提供缓冲区，或者明确由谁负责释放动态内存。']],
  ['recursion', '以 fact(3) 为例，解释递归向下调用和逐层返回。', ['每一层的 n 独立保存，向下直到 n=0。', '基本情况返回 1。', '逐层返回时乘以该层自己的 n，最后得到 6。'], 'fact(3)\n└─ fact(2)\n   └─ fact(1)\n      └─ fact(0) → 1\n返回结果 1 → 1 → 2 → 6']
];

;
/* Original exercises based on the topics in the linked BYR Docs recollections. */
const examSources = [
  ['mid', '25–26 上 · 期中（计算机、网安）', '25-26-1-计算导论与程序设计-期中'],
  ['cs', '25–26 上 · 期末（计算机、网安、未来）', '25-26-1-计算导论与程序设计-期末（计算机学院-网络空间安全学院-未来学院）'],
  ['com', '25–26 上 · 期末（信通）', '25-26-1-计算导论与程序设计-期末（信息与通信工程学院）'],
  ['ee', '25–26 上 · 期末（电子、集成电路）', '25-26-1-计算导论与程序设计-期末'],
  ['old', '24–25 上 · 期末（计算机）', '24-25-1-计算导论与程序设计-期末']
].map(([id, title, slug]) => ({ id, title, url: 'https://wiki.byrdocs.org/exam/' + encodeURIComponent(slug) + '/' }));

const examSourceById = Object.fromEntries(examSources.map((source) => [source.id, source]));
const examReferences = (...ids) => ids.map((id) => id.startsWith('#')
  ? '<a href="' + id + '">复习相关知识</a>'
  : '<a href="' + examSourceById[id].url + '">' + examSourceById[id].title + '</a>').join(' · ');

const examReviewSections = [
  lesson('number-systems', '计算机基础、数制与补码', `
    <ul>
      <li>进制换算先看基数和数码范围。十六进制 <code>0x37</code> 表示 <code>3 × 16 + 7 = 55</code>。</li>
      <li>手算减法先固定字长。8 位补码求 <code>12 - 7</code>，把 <code>00000111</code> 逐位取反再加 1，得到 <code>11111001</code>，随后与 <code>00001100</code> 相加。保留低 8 位 <code>00000101</code>，结果为 5。这里的最高位进位与有符号溢出是两回事。</li>
      <li>冯·诺依曼模型把指令与数据存入存储器。控制器取指、译码并协调工作，运算器做算术与逻辑操作，输入与输出设备负责和外界交换信息。CPU 由控制器、运算器等部件组成。</li>
      <li>操作系统管进程、内存、文件和设备。复习演变时可用批处理、分时、实时说明不同需求，分别抓住成批作业、多个用户交互、在时间约束内响应。</li>
      <li>OSI 从高到低依次是应用、表示、会话、传输、网络、数据链路、物理。拓扑常举星形、环形、总线形、网状四类。</li>
    </ul>
    <p class="exam-reference">回忆卷 · ` + examReferences('ee', 'cs', 'mid') + `</p>`),
  lesson('memory-and-types', '期末 C11 易错点与声明', `
    <table><thead><tr><th scope="col">检查项</th><th scope="col">答题时写清楚</th></tr></thead><tbody>
      <tr><td>数组与指针</td><td><code>int a[3][4]</code> 在普通表达式中转换为首行的地址，类型是 <code>int (*)[4]</code>。<code>&amp;a</code> 指向整个数组，类型是 <code>int (*)[3][4]</code>。<code>sizeof a</code> 得到整个数组的大小。</td></tr>
      <tr><td>指针数组和数组指针</td><td><code>int *p[4]</code> 的四个元素各是一个指针。<code>int (*p)[4]</code> 指向一行四个整数，<code>p + 1</code> 跨过一整行。</td></tr>
      <tr><td>字符串</td><td><code>char s[3] = "cat";</code> 在 C11 中是有效的数组初始化，但数组中没有结束符，不能直接传给 <code>strlen</code>。传给字符串函数前，要保证存在可访问的 <code>'\0'</code>。字符串字面量的内容不能修改。</td></tr>
      <tr><td>对象生存期</td><td>普通局部对象和块作用域 VLA 在作用域结束后失效。<code>static</code> 局部对象只初始化一次并跨调用保存值。<code>malloc</code> 的存储由程序用 <code>free</code> 释放。指向局部对象的指针不能在对象失效后解引用。</td></tr>
      <tr><td><code>void *</code></td><td>标准 C11 的指针算术要求已知完整对象类型的大小。让 <code>malloc</code> 返回 <code>void *</code>，调用者就可把它赋给所需的对象指针，在检查分配结果后按对象类型访问。</td></tr>
      <tr><td>结构体、枚举与输出参数</td><td>同类型结构体可赋值，比较需逐成员。对齐可能带来填充。枚举用有意义的名称表达离散状态。用 <code>int *out</code> 传地址，再用 <code>*out</code> 写回调用者。</td></tr>
    </tbody></table>
    <p>用结构体管理变长记录时，把指针和长度放在一起。二维表中每行有固定列数时，可定义 <code>Record (*p)[4]</code> 按行遍历，变长数组的长度由每个记录自己保存。</p>
    <p class="exam-reference">回忆卷 · ` + examReferences('cs', 'old', '#pointers') + `</p>`),
  lesson('algorithm-plan', '手写算法与机试的推导步骤', `
    <ol>
      <li><strong>定接口。</strong> 写清参数类型、合法范围、返回值。函数题要遵守给定原型，程序题要写输入和输出。</li>
      <li><strong>找每轮的工作。</strong> 数位题用 <code>n % 10</code> 取末位、<code>n /= 10</code> 缩小问题。回文题把反转、组合判断、批量输入拆开。质因数重复出现就重复除，最后别漏余下的质因数。</li>
      <li><strong>设计状态与比较顺序。</strong> 次大值要严格小于最大值。排序先确定主关键字，再确定同分规则。二维小块遍历时，外层先确定窗口左上角，内层扫描窗口。</li>
      <li><strong>用边界核对。</strong> 试空字符串、全负窗口、价格恰好达到门槛、排序同分、最大值重复、只有一个结果及多个测试组。</li>
    </ol>
    <p>字符输入转整数可用 <code>value = value * 10 + (ch - '0')</code> 表示十进制累积。先设 <code>value = 0</code>，再逐个读入已经确认是数字的字符。书面题还应写明循环何时结束。</p>
    <p class="exam-reference">回忆卷 · ` + examReferences('mid', 'cs', 'com', 'old') + `</p>`)
];

const newExamQuestions = [
  ['radix', 'mid', 'blank', '十六进制 0x37 转成十进制。', ['55'], '3 × 16 + 7 = 55。'],
  ['interval', 'mid', 'choice', 'C11 中哪个条件能判断 x 严格介于 2 和 9 之间？', ['2 < x < 9', '2 < x && x < 9', 'x > 2 || x < 9', '2 <= x && x <= 9'], '逻辑与让两个界限都成立。第一个选项先求 2 < x，再用 0 或 1 与 9 比较。', 1],
  ['iterate', 'mid', 'blank', '用 value = value * 10 + (ch - \'0\') 解析文本，从 0 开始依次处理字符 4、0、6，value 最终是多少？', ['406'], '三个步骤依次得到 4、40、406。'],
  ['returns', 'mid', 'choice', 'start 先调用 read，再调用 print。read 在返回前调用 parse。各函数的返回顺序是什么？', ['read → parse → print → start', 'parse → read → print → start', 'print → parse → read → start', 'start → read → parse → print'], 'parse 先结束，read 才能返回。start 接着调用 print，最后自己返回。', 1],
  ['second-max', 'mid', 'blank', '数组 8 3 8 5 5 中，严格小于最大值的最大数是多少？', ['5'], '重复出现的 8 都是最大值，第二个不同的值是 5。'],
  ['repeated-factors', 'mid', 'blank', '12 的质因数按重复次数计入，各质因数的数字和是多少？', ['7'], '12 = 2 × 2 × 3，数字和是 2 + 2 + 3 = 7。'],
  ['complement', 'ee', 'blank', '用 8 位补码表示 −7。输入包含前导位的 8 个二进制数字。', ['11111001'], '正数 7 写成 00000111，逐位取反得到 11111000，再加 1。'],
  ['subtraction', 'ee', 'blank', '在 8 位补码模型中，用 00001100 加 11111001。保留的 8 位是多少？', ['00000101'], '相加得到 1 00000101，固定字长只保留低 8 位。'],
  ['osi', 'ee', 'choice', 'OSI 模型中，位于会话层与网络层之间的是哪一层？', ['表示层', '数据链路层', '传输层', '物理层'], '从上到下是会话层、传输层、网络层。', 2],
  ['architecture', 'ee', 'choice', '下列哪个描述体现了存储程序思想？', ['运算器把十进制写成二进制', '内存只存数据，指令由接线指定', '指令和数据都存入存储器', '输出设备负责译码'], '控制器可从存储器取出指令并译码。更换程序可以通过更换所存指令完成。', 2],
  ['row-pointer', 'cs', 'choice', '给定 int a[3][4]，哪条语句让 p 指向第一行？', ['int **p = a;', 'int (*p)[4] = a;', 'int (*p)[3] = a;', 'int *p[4] = a;'], '首个元素是一整行，类型为 int[4]。指向这个元素的声明写成 int (*p)[4]。', 1],
  ['string-terminator', 'cs', 'choice', '哪条初始化可以保证 s 能安全传给 strlen？', ['char s[3] = "map";', 'char s[3] = {\'m\', \'a\', \'p\'};', 'char s[4] = "map";', 'char s[4];（普通局部变量）'], '前三个字节存字母，第四个字节存结束符。前两项的数组容量只有 3。', 2],
  ['struct-equality', 'cs', 'choice', '给定两个已初始化、类型相同的结构体变量 left 和 right，且 left 是可修改左值，哪种操作在 C11 中合法？', ['left == right', 'left = right', 'left + right', 'left > right'], 'C11 允许向可修改左值整体赋值，左右结构体类型须兼容。若含 const 成员，即使类型相同，left 也不能整体赋值。结构体不能直接做 ==、> 或加法，应按语义逐成员比较。', 1],
  ['void-pointer', 'cs', 'choice', 'C11 中，void *p 已指向一块有效内存。为什么不应写 p++？', ['void * 的值一定是 NULL', 'void * 指针本身没有大小', 'void 没有完整对象类型所需的大小', 'p 只能用于函数指针'], '步长取决于所指对象的大小。需要按字节移动时，用指向 unsigned char 的指针遍历该对象的字节表示。', 2],
  ['static-duration', 'cs', 'blank', '函数体是 static int k = 4; return k += 3;。连续调用两次，第二次返回多少？', ['10'], '第一次加到 7，第二次从 7 继续，加到 10。'],
  ['pool-negative', 'cs', 'blank', '一个 2×2 窗口的四个值是 −9、−4、−12、−6。窗口最大值是多少？', ['-4'], '用窗口内第一个值初始化最大值，就能处理全负数。'],
  ['discount', 'com', 'blank', '总价满 160 减 35，满 80 减 10，优惠只取最高档。总价恰好 160 时实付多少？', ['125'], '恰好达到 160，满足最高档。只减 35，实付 125。'],
  ['goldbach', 'com', 'blank', '列出 16 的两种质数和，每组较小的质数在前，再按第一项升序填写。示例格式 1+2,3+4。', ['3+13,5+11', '3+13，5+11'], '枚举 p ≤ 8，检查 p 和 16 − p 是否都为质数。两组是 3+13 和 5+11。'],
  ['average', 'old', 'blank', '数列 −3、−2、0 的算术平均值是 −5/3。严格大于平均值的元素有几个？', ['1'], '只有 0 大于 −1.666… 。C 的有符号整数除法向零截断。比较 a[i] × n > sum 可以保留精度。'],
  ['ordering', 'old', 'choice', '按总分从高到低排，同分按编号由小到大。A 为 70 分、编号 9；B 为 70 分、编号 2；C 为 69 分、编号 1。正确顺序是？', ['A、B、C', 'B、A、C', 'C、B、A', 'B、C、A'], '先比较分数，只在分数相同时比较编号。', 1],
].map(([id, source, type, prompt, choices, reason, correct]) => ({
  id, source, stage: source === 'mid' ? 'midterm' : 'final', type, prompt, choices, reason, correct
}));

const originalQuestionTopics = [
  'computer', 'language', 'computer', 'strings', 'strings', 'language', 'language', 'language',
  'algorithms', 'memory', 'memory', 'language'
];
const recollectionTopics = {
  radix: 'language', interval: 'language', iterate: 'algorithms', returns: 'memory',
  'second-max': 'arrays', 'repeated-factors': 'algorithms', complement: 'language',
  subtraction: 'language', osi: 'computer', architecture: 'computer', 'row-pointer': 'memory',
  'string-terminator': 'strings', 'struct-equality': 'arrays', 'void-pointer': 'memory',
  'static-duration': 'memory', 'pool-negative': 'arrays', discount: 'language',
  goldbach: 'algorithms', average: 'arrays', ordering: 'arrays'
};
const examQuestions = [
  ...quizQuestions.map(([prompt, choices, correct, reason], index) => ({
    id: 'review-' + index, stage: 'midterm', topic: originalQuestionTopics[index], type: 'choice', prompt, choices, correct, reason
  })),
  ...newExamQuestions.map((question) => ({ ...question, topic: recollectionTopics[question.id] })),
  ...coursePracticeQuestions
];

const extraShortAnswers = [
  ['mid', '字符序列 406 怎样变成整数 406？', ['输入流依次提供数字字符，各字符有单独的编码。', '用 ch - \'0\' 得到当前数字，value 从 0 开始。', '每次用 value = 10 * value + digit 更新，变量最终保存整数值。']],
  ['mid', 'main 先调用 load，再调用 write。load 会调用 check。画出调用关系，并写出返回顺序。', ['调用顺序为 main、load、check、write。', '返回顺序为 check、load、write、main。活动记录后进先出。'], 'main\n├─ load\n│  └─ check\n└─ write'],
  ['ee', '用 8 位补码计算 6 − 9，写过程。', ['6 是 00000110，9 是 00001001。', '9 取反加 1 得到 −9 的补码 11110111。', '相加得 11111101。此结果为负，再取反加 1 得到 3，所以结果是 −3。']],
  ['ee', '画出冯·诺依曼机的基本部件，并解释为何存储程序比改接线路方便。', ['点名输入、输出、存储器、运算器和控制器，并分别说明职责。', '指令与数据一起存储。控制器按照程序流程取指、译码和执行，换程序可替换内存里的指令。'], '输入设备 ──→ 存储器（指令与数据） ──→ 输出设备\n                 ↕\n          CPU（控制器、运算器）'],
  ['cs', '为什么 malloc 返回 void *？如何用它分配能容纳 n 个 int 的空间？', ['分配器只接收字节数，返回可转换为对象指针的 void *。', '已知 n 合法且乘法无溢出时，写 int *p = malloc(n * sizeof *p);。', '分配失败时返回空指针，访问前检查。用完 free(p)。']],
  ['cs', '有 3 个小组，每组 4 台设备，每台设备的采样条数不同。如何声明二维记录表、指向第一行的指针和写回总条数的函数？', ['每台设备的记录包含 int *samples 与 size_t count。', 'Record table[3][4]; 形成二维表。Record (*rows)[4] = table; 指向第一行。', '可声明 void total(Record rows[][4], size_t groups, size_t *out);。明确行数通过参数传递，结果通过 *out 写回。']]
];

const codingExercises = [
  {
    id: 'triad', source: 'mid', type: '算法设计',
    title: '三个回文检查',
    prompt: '输入正整数 t，随后读取 t 行，每行两个 1 到 99999 的正整数。两数及其和都为回文时输出 OK，否则输出 NO。每组单独一行。',
    cases: [['4\n44 55\n12 21\n22 88\n1 1', 'OK\nNO\nNO\nOK']],
    hint: '先写反转整数的循环，再写组合判断，最后让 main 负责处理 t 组数据。',
    steps: ['每次用 n % 10 取末位，用 rev = rev * 10 + digit 追加。', '反转时用副本，保留原数方便比较。', '用三个回文判断的逻辑与决定输出。'],
    code: String.raw`
#include <stdio.h>

static int palindrome(long n) {
    long rest = n, rev = 0;
    while (rest > 0) {
        rev = rev * 10 + rest % 10;
        rest /= 10;
    }
    return rev == n;
}

static int valid_pair(long a, long b) {
    return palindrome(a) && palindrome(b) && palindrome(a + b);
}

int main() {
    int t;
    scanf("%d", &t);
    for (int i = 0; i < t; i++) {
        long a, b;
        scanf("%ld%ld", &a, &b);
        puts(valid_pair(a, b) ? "OK" : "NO");
    }

    return 0;
}`
  },
  {
    id: 'factor-digits', source: 'mid', type: '函数题',
    title: '质因数逐次计分',
    signature: 'int factor_score(int n);',
    prompt: '给定 2 到 10000 的整数 n，返回质因数各位数字的总和。重复因数每出现一次都计入。',
    cases: [['36', '10'], ['49', '14'], ['202', '4']],
    hint: '先写求数位和的函数。某个 d 整除 n 时，除完后继续检查同一个 d。',
    steps: ['从 2 开始试除，合数作为候选时，其更小的质因数已经除尽。', '当 d 超过剩余值的平方根时，若剩余值大于 1，它就是最后一个质因数。'],
    driver: String.raw`int main() {
    int n;
    scanf("%d", &n);
    printf("%d\n", factor_score(n));

    return 0;
}`,
    code: String.raw`
static int digit_sum(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int factor_score(int n) {
    int score = 0;
    for (int d = 2; d <= n / d; d++) {
        while (n % d == 0) {
            score += digit_sum(d);
            n /= d;
        }
    }
    if (n > 1) {
        score += digit_sum(n);
    }
    return score;
}`
  },
  {
    id: 'extract-average', source: 'old', type: '函数题',
    title: '按原顺序提取高于平均值的数',
    signature: 'int above_mean(const int values[], int n, int out[]);',
    prompt: '1 ≤ n ≤ 1000，每个数的绝对值不超过 10000。把严格大于算术平均值的数依出现顺序写入容量至少为 n 的 out，返回写入个数。输入样例第一项为 n，参考驱动按返回个数输出，结果为空时输出 EMPTY。',
    cases: [['3\n0 -3 -2', '0'], ['4\n2 2 2 2', 'EMPTY'], ['5\n8 1 8 4 3', '8 8'], ['3\n-2 -2 -1', '-1']],
    hint: '为了避免整数除法截断，比较 values[i] * n 与总和。',
    steps: ['第一遍累加总和。', '第二遍按输入顺序扫描，每发现一个就写到 out[count]，再增加 count。'],
    driver: String.raw`
int main() {
    int n, values[1000], out[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
    }
    int cnt = above_mean(values, n, out);
    if (cnt == 0) {
        puts("EMPTY");
        return 0;
    }

    for (int i = 0; i < cnt; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", out[i]);
    }
    printf("\n");

    return 0;
}`,
    code: String.raw`
int above_mean(const int values[], int n, int out[]) {
    long sum = 0;
    for (int i = 0; i < n; i++) {
        sum += values[i];
    }

    int count = 0;
    for (int i = 0; i < n; i++) {
        if ((long)values[i] * n > sum) {
            out[count++] = values[i];
        }
    }
    return count;
}`
  },
  {
    id: 'compact-string', source: 'cs', type: '函数题',
    title: '保留每个小写字母的首次出现',
    signature: 'void keep_first(char s[]);',
    prompt: '字符串只含 a 到 z，长度最多 80。原地删除重复出现的字母，保留最先出现时的顺序。输入一行，参考驱动输出处理后的一行。',
    cases: [['tattoo', 'tao'], ['zzzzz', 'z'], ['', '']],
    hint: '用一个下标读、一个下标写，查表记录字母有没有见过。写完补结束符。',
    steps: ['遇到未出现的字母才写回。已写入的长度始终不超过已读长度。', '写下最后的 \\0，避免输出旧尾巴。题目约定 ASCII。'],
    driver: String.raw`
int main() {
    char s[81], ch;
    int n = 0;
    while (n < 80 && scanf("%c", &ch) == 1 && ch != '\n' && ch != '\r') {
        s[n++] = ch;
    }
    s[n] = '\0';
    keep_first(s);
    puts(s);

    return 0;
}`,
    code: String.raw`
void keep_first(char s[]) {
    int seen[26] = {0};
    int write = 0;
    for (int read = 0; s[read] != '\0'; read++) {
        int letter = s[read] - 'a';
        if (!seen[letter]) {
            seen[letter] = 1;
            s[write++] = s[read];
        }
    }
    s[write] = '\0';
}`
  },
  {
    id: 'blocks', source: 'cs', type: '编程题',
    title: '按行输出四格窗口的最大值',
    prompt: '先输入偶数 r、c（各为 2 到 20），再输入 r 行 c 列整数。用互不重叠的 2×2 窗口处理矩阵，按从上到下、从左到右输出各窗口最大值。每个输出行的整数以一个空格分隔。',
    cases: [['2 4\n-5 -2 -8 -4\n-1 -7 -3 -6', '-1 -3'], ['2 2\n6 4\n2 1', '6'], ['4 2\n2 3\n0 1\n7 6\n5 8', '3\n8']],
    hint: '窗口起点的行、列各加 2。用窗口左上角初始化最大值。',
    steps: ['外层确定窗口起点，内层检查 dx、dy 为 0 或 1 的四个位置。', '窗口起点的列加 2 等于 c 时，输出换行。'],
    code: String.raw`
#include <stdio.h>

int main() {
    int a[20][20], r, c;
    scanf("%d%d", &r, &c);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &a[i][j]);
        }
    }

    for (int i = 0; i < r; i += 2) {
        for (int j = 0; j < c; j += 2) {
            int best = a[i][j];
            for (int dx = 0; dx < 2; dx++) {
                for (int dy = 0; dy < 2; dy++) {
                    if (a[i + dx][j + dy] > best) {
                        best = a[i + dx][j + dy];
                    }
                }
            }
            if (j > 0) {
                printf(" ");
            }
            printf("%d", best);
        }
        printf("\n");
    }

    return 0;
}`
  },
  {
    id: 'order-discount', source: 'com', type: '编程题',
    title: '计算购物篮实付',
    prompt: '输入 n（1 到 100），然后输入 n 行，每行一件商品的数量和单价，二者都在 1 到 10000。总价满 160 减 35，满 80 减 10，优惠只取最高满足档。输出实付。',
    cases: [['2\n2 30\n4 25', '125'], ['1\n2 40', '70'], ['1\n1 79', '79']],
    hint: '先累加每行的数量乘单价，判断折扣时从高到低。',
    steps: ['用 long long 保存总价，乘法也在 long long 中完成。', '先检查 160，再检查 80，使用 else if 保证只应用一档。'],
    code: String.raw`
#include <stdio.h>

int main() {
    int n;
    long long total = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        long long quantity, price;
        scanf("%lld%lld", &quantity, &price);
        total += quantity * price;
    }
    if (total >= 160) {
        total -= 35;
    } else if (total >= 80) {
        total -= 10;
    }

    printf("%lld\n", total);

    return 0;
}`
  },
  {
    id: 'invert-case', source: 'com', type: '编程题',
    title: '整行切换字母大小写',
    prompt: '输入一行最多 100 个可打印 ASCII 字符。将字符中的大写字母变小写、小写字母变大写，原样输出空格、数字和标点。',
    cases: [['Meet at 9!', 'mEET AT 9!'], ['', ''], ['  a B  ', '  A b  ']],
    hint: '用 scanf("%c", &ch) 读到行末。%c 前不要加空格，空格本身也要输出。',
    steps: ['用 islower 和 isupper 判断字母，调用 toupper 和 tolower 转换。', 'ctype.h 的参数应为 EOF 或可表示为 unsigned char 的值。'],
    code: String.raw`
#include <ctype.h>
#include <stdio.h>

int main() {
    char ch;
    while (scanf("%c", &ch) == 1 && ch != '\n' && ch != '\r') {
        unsigned char c = (unsigned char)ch;
        if (islower(c)) {
            putchar(toupper(c));
        } else if (isupper(c)) {
            putchar(tolower(c));
        } else {
            putchar(c);
        }
    }
    putchar('\n');

    return 0;
}`
  },
  {
    id: 'prime-pairs', source: 'com', type: '编程题',
    title: '枚举一个偶数的所有质数对',
    prompt: '读入 4 到 10000 的偶数 n。输出所有满足 p + q = n 且 p ≤ q 的质数对。每行两个数，以空格分隔，按 p 升序排列。',
    cases: [['16', '3 13\n5 11'], ['4', '2 2'], ['26', '3 23\n7 19\n13 13']],
    hint: '只枚举到 n / 2。每次确认两项都是质数。',
    steps: ['试除只需检查不超过平方根的因子。', '找到一对后继续枚举，这里的输出要求是全部方案。'],
    code: String.raw`
#include <stdio.h>

static int prime(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d <= n / d; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int main() {
    int n;
    scanf("%d", &n);
    for (int p = 2; p <= n / 2; p++) {
        if (prime(p) && prime(n - p)) {
            printf("%d %d\n", p, n - p);
        }
    }

    return 0;
}`
  },
  {
    id: 'ranking', source: 'old', type: '编程题',
    title: '结构体记录的多关键字排名',
    prompt: '输入 n（1 到 100），随后 n 行是唯一编号、胜场、积分。先按胜场降序，再按积分降序，同分则按编号升序。每行输出一个编号。',
    cases: [['4\n9 2 7\n1 1 8\n2 2 7\n5 2 8', '5\n2\n9\n1'], ['1\n42 0 0', '42']],
    hint: '把比较规则写成独立函数，交换整条记录。',
    steps: ['依次判断胜场、积分和编号，在第一个不同的字段上决定顺序。', '下例使用插入排序。每次把当前记录插入前面已排好的部分，最坏 O(n²)，适用于这道练习的 n。'],
    code: String.raw`
#include <stdio.h>

typedef struct {
    int id, wins, points;
} Team;

static int precedes(Team a, Team b) {
    if (a.wins != b.wins) {
        return a.wins > b.wins;
    }
    if (a.points != b.points) {
        return a.points > b.points;
    }
    return a.id < b.id;
}

int main() {
    int n;
    Team teams[100];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d%d%d", &teams[i].id, &teams[i].wins, &teams[i].points);
    }

    for (int i = 1; i < n; i++) {
        Team cur = teams[i];
        int j = i;
        while (j > 0 && precedes(cur, teams[j - 1])) {
            teams[j] = teams[j - 1];
            j--;
        }
        teams[j] = cur;
    }
    for (int i = 0; i < n; i++) {
        printf("%d\n", teams[i].id);
    }

    return 0;
}`
  },
  {
    id: 'closest-ceiling', source: 'cs', type: '函数题',
    title: '上限内的双计分选择',
    signature: 'int best_score(const int base[], int n, int flexible, int limit);',
    prompt: '先把 n 项基础分相加，基础分可由 n 个 0 到 100 的整数给出，1 ≤ n ≤ 20。另有 flexible 个加分项（0 到 5），每项可以取 2 分或 7 分。在不超过 limit 的前提下返回最高总分，无解返回 −1。样例中首行是 n、flexible、limit，第二行是 n 个基础分。',
    cases: [['3 2 21\n4 5 3', '21'], ['1 2 4\n1', '-1'], ['2 0 10\n2 3', '5']],
    hint: '让所有加分项先按 2 分计算。每把一项改成 7 分，总分就增加 5 分。',
    steps: ['最低总分超过上限时，无解。', '用剩余空间除以 5，得到可升级的数量上限，再和 flexible 取较小值。'],
    driver: String.raw`
int main() {
    int n, flexible, limit, base[20];
    if (scanf("%d%d%d", &n, &flexible, &limit) != 3 || n < 1 || n > 20 || flexible < 0 ||
        flexible > 5) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &base[i]) != 1 || base[i] < 0 || base[i] > 100) {
            return 1;
        }
    }
    printf("%d\n", best_score(base, n, flexible, limit));

    return 0;
}`,
    code: String.raw`
int best_score(const int base[], int n, int flexible, int limit) {
    int total = 2 * flexible;
    for (int i = 0; i < n; i++) {
        total += base[i];
    }
    if (total > limit) {
        return -1;
    }

    long long add = ((long long)limit - total) / 5;
    if (add > flexible) {
        add = flexible;
    }
    return total + 5 * (int)add;
}`
  }
];
