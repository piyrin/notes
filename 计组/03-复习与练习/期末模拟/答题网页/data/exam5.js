window.EXAM_BANK.push({
  id: "exam5",
  shortTitle: "卷五 (真题DNA)",
  title: "计算机组成原理期末模拟卷五（真题 DNA 冲刺卷）",
  subtitle: "10 道单选（20 分）+ 80 分大题；1:1 吸收 24-25(23级)/23-24(22级)/试卷1 新增独家题型与二四五重点（74 分）。",
  durationMin: 120,
  sections: [
    {
      id: "e5_s1",
      shortTitle: "一、单选 (20分)",
      title: "一、单项选择题（每小题 2 分，共 20 分）",
      questions: [
        {
          id: "e5_q1",
          navLabel: "1",
          type: "mcq",
          points: 2,
          title: "1.（第 7 章）若保持单核处理器微架构和主频完全不变，仅在多核系统中增加相同型号的处理器核心数量，则系统通常会",
          options: [
            "显著提高系统吞吐率",
            "必然缩短单个串行任务的响应时间",
            "同时提高吞吐率并缩短所有单任务响应时间",
            "对吞吐率和响应时间均无任何影响"
          ],
          answer: 0,
          explanation: "只增加处理器数量、不提高单个核性能，只能提升系统整体吞吐率，不能缩短单个串行任务的响应时间（24-25 真题第 1 题考向）。"
        },
        {
          id: "e5_q2",
          navLabel: "2",
          type: "mcq",
          points: 2,
          title: "2.（第 7 章）在 GPU 体系结构与存储层次中，能够被整个 GPU 及其所有线程块（Thread Blocks）共同访问和共享的是",
          options: [
            "每个线程独享的寄存器堆（Registers）",
            "仅限单个线程私有的局部存储（Private Memory）",
            "仅供单个线程块内部共享的共享内存（Shared Memory）",
            "GPU 全局存储器（GPU Memory / Global Memory）"
          ],
          answer: 3,
          explanation: "只有 GPU 全局存储器（GPU 存储器）能够被整个 GPU 和所有线程块共同共享（24-25 真题第 2 题考向）。"
        },
        {
          id: "e5_q3",
          navLabel: "3",
          type: "mcq",
          points: 2,
          title: "3.（第 7 章）下列关于并行计算扩展性、编程模型与向量/SIMD 的叙述中，**错误**的是",
          options: [
            "SPMD（单程序多数据）运行在 MIMD 硬件上，各处理器核可根据分支条件执行不同控制流",
            "强扩展（Strong Scaling）保持总问题规模固定，弱扩展（Weak Scaling）使问题规模随处理器核数成比例增加",
            "向量体系结构对向量元素采用流水线方式执行，与传统多媒体扩展（如 MMX）相比支持可变向量长度和跨步访存",
            "在基于消息传递（`send/receive`）的多核/集群归约求和中，通信过程不会引入任何进程间同步关系"
          ],
          answer: 3,
          explanation: "`send()` 和 `receive()` 在传递数据的同时隐式承担了进程/线程间的同步作用（第 7 章课件 PDF p34 原文重点）。"
        },
        {
          id: "e5_q4",
          navLabel: "4",
          type: "mcq",
          points: 2,
          title: "4.（第 1 章）在深谷或两座山头之间同时架设“吊桥”和“缆车”两条相互独立的通行路径，这一工程设计思想最贴近计算机体系结构中的",
          options: [
            "加快大概率事件",
            "通过存储器层次满足容量与速度需求",
            "通过冗余提高系统可靠性",
            "利用指令级流水线提高吞吐率"
          ],
          answer: 2,
          explanation: "同时架设吊桥和缆车对应通过冗余提高可靠性（23-24 真题第 1 题考向）。"
        },
        {
          id: "e5_q5",
          navLabel: "5",
          type: "mcq",
          points: 2,
          title: "5.（第 2 章）在标准 RV32 五级流水线（硬连线读取寄存器堆，不根据指令格式门控读口）中，执行指令 `addi x12, x12, -13` 时，在 **ID 级**硬件实际上会读取寄存器堆的哪几个寄存器？",
          options: [
            "仅 12 号寄存器",
            "12 号寄存器和 13 号寄存器",
            "12 号寄存器和 18 号寄存器",
            "12 号寄存器和 19 号寄存器"
          ],
          answer: 3,
          explanation: "`-13` 的 12 位补码为 `0xFF3`（`1111111_10011₂`），`inst[19:15] = 12`，而硬件硬连线读取的 `inst[24:20] = 10011₂ = 19`！故 ID 级实际会读 12 号和 19 号寄存器（24-25 真题第 7 题经典陷阱）。"
        },
        {
          id: "e5_q6",
          navLabel: "6",
          type: "mcq",
          points: 2,
          title: "6.（第 2 章）某计算机采用**大端（Big-Endian）**方式、按字节编址。一条取 4 字节整数的指令采用基址寻址，基址寄存器内容为 `0x80000000`，指令中的 16 位有符号补码偏移量编码为 `0xFF20`。则该 4 字节操作数的 **LSB（最低有效字节）** 所在的字节地址是",
          options: [
            "`0x7FFFFF20`",
            "`0x7FFFFF23`",
            "`0x8000FF20`",
            "`0x8000FF23`"
          ],
          answer: 1,
          explanation: "`0xFF20` 为 `-0x00E0`，有效首地址 = `0x80000000 - 0xE0 = 0x7FFFFF20`。大端模式下高有效字节在低地址、最低有效字节（LSB）在最高地址，即 `0x7FFFFF20 + 3 = 0x7FFFFF23`（23-24 真题第 3 题陷阱）。"
        },
        {
          id: "e5_q7",
          navLabel: "7",
          type: "mcq",
          points: 2,
          title: "7.（第 6 章）下列关于中断传送与 DMA 传送两种 I/O 方式的叙述中，**错误**的是",
          options: [
            "中断方式下数据由 CPU 执行中断服务程序在接口与主存间逐字搬运",
            "DMA 预处理阶段由 CPU 初始化主存首地址与传输量等控制器参数",
            "DMA 传送阶段由 DMA 控制器在主存与外设间直接成批搬运数据",
            "DMA 控制器在传送阶段无需申请总线使用权，可始终与 CPU 同时占用同一系统总线"
          ],
          answer: 3,
          explanation: "DMA 控制器在传送阶段必须向总线仲裁器申请并取得系统总线使用权，才能直接读写主存。"
        },
        {
          id: "e5_q8",
          navLabel: "8",
          type: "mcq",
          points: 2,
          title: "8.（第 3 章）假定有 4 个整数用 8 位补码分别表示为 `a = 0xF9`，`b = 0xFB`，`c = 0x8E`，`d = 0xEE`。若要求乘法运算结果仍精确存放在一个 8 位有符号补码寄存器中，则下列乘法运算中**会发生溢出**的是",
          options: [
            "`a × b`",
            "`b × d`",
            "`a × d`",
            "`c × d`"
          ],
          answer: 3,
          explanation: "8 位补码范围 `[-128, 127]`。真值：`a=-7, b=-5, c=-114, d=-18`。`a×b=35`、`b×d=90`、`a×d=126` 均未越界，仅 `c×d=(-114)×(-18)=2052 > 127` 溢出。"
        },
        {
          id: "e5_q9",
          navLabel: "9",
          type: "mcq",
          points: 2,
          title: "9.（第 4 章）对于动态分支结果序列 **`T, T, NT, T, T`**，若采用标准 2 位饱和计数器分支预测器，且初始状态为 **`Strong NT`（强不跳）**，则该预测器在这 5 次分支中的预测准确率是",
          options: ["0%", "20%", "40%", "60%"],
          answer: 1,
          explanation: "状态机从 Strong NT 出发依次遇到 T/T/NT/T/T：预测 NT(错)->WNT；预测 NT(错)->WT；预测 T(错)->WNT；预测 NT(错)->WT；预测 T(对)->ST，仅最后 1 次对，准确率 1/5 = 20%。"
        },
        {
          id: "e5_q10",
          navLabel: "10",
          type: "mcq",
          points: 2,
          title: "10.（第 5 章）若某计算机主存地址为 32 位，按字节编址；直接映射 Cache 的数据区总容量为 64 KB，主存块大小为 32 B，且采用**写直达（Write Through）**策略（不设脏位）。则该 Cache 每一行（块）所需的最少总位数是",
          options: ["272 位", "273 位", "274 位", "289 位"],
          answer: 1,
          explanation: "64KB / 32B = 2048 行（Index 11 位，Offset 5 位，Tag = 32-11-5 = 16 位）。写直达无脏位，每行总位数 = 1(Valid) + 16(Tag) + 32×8(Data) = 273 位。"
        }
      ]
    },
    {
      id: "e5_s2",
      shortTitle: "二、性能与数据 (10分)",
      title: "二、性能计算与数据表示（第 1、3 章，共 10 分）",
      questions: [
        {
          id: "e5_q11",
          navLabel: "11",
          type: "blanks",
          points: 4,
          title: "11. 某处理器在 I-Cache 和 D-Cache 全命中的情况下理想 CPI 为 1.2。统计某程序发现只有 `load` 和 `store` 指令会访问数据（这两类指令合占总指令数的 40%），每条指令都需取指 1 次。若 I-Cache 与 D-Cache 的局部缺失率均为 2%，每次缺失代价为 150 个时钟周期。",
          items: [
            { id: "e5_q11_1", label: "该程序实际有效 CPI", points: 2, match: "number", tol: 0.01, accept: ["5.4"] },
            { id: "e5_q11_2", label: "执行时间是全命中情况的多少倍", points: 2, match: "number", tol: 0.01, accept: ["4.5"] }
          ],
          explanation: "平均每指令访存次数 = 1 + 0.4 = 1.4 次；实际 CPI = 1.2 + 1.4 × 0.02 × 150 = 1.2 + 4.2 = 5.4；变慢倍数 = 5.4 / 1.2 = 4.5 倍。"
        },
        {
          id: "e5_q12",
          navLabel: "12",
          type: "composite",
          title: "12. 自定义 16 位浮点数（1 位符号、11 位阶码偏置 1023、4 位尾数，遵循 IEEE 754 规则）与无符号循环边界（6 分）",
          parts: [
            {
              id: "e5_q12_a",
              type: "blanks",
              title: "（1）浮点编码与区间计数",
              points: 4,
              items: [
                { id: "e5_q12_1", label: "用 16 位二进制编码十进制数 `-6.25`", points: 1, match: "binary", accept: ["1100000000011001"] },
                { id: "e5_q12_2", label: "`-6.25` 的 16 位十六进制表示", points: 1, match: "hex", accept: ["0xC019"] },
                { id: "e5_q12_3", label: "区间 `[0, 2)` 内（含 +0 不含 2、不含 -0）可精确表示的不同数值个数", points: 2, match: "number", tol: 0, accept: ["16384"] }
              ],
              explanation: "-6.25 = -1.1001₂ × 2^2 → S=1, E=1025=10000000001₂, M=1001 → 0xC019；[0,2) 合法阶码为 E=0..1023 共 1024 个，每个配 16 种尾数，共 1024×16 = 16384 个。"
            },
            {
              id: "e5_q12_b",
              type: "open",
              title: "（2）当 `n = 0` 时，执行 `for (unsigned i = 0; i <= n - 1; i++)` 会出现什么现象？若将 `i` 和 `n` 均改为 32 位 `int`，现象又有何变化？",
              points: 2,
              placeholder: "解释 unsigned 下溢回绕与改为 int 后的行为差异...",
              solution: "使用 `unsigned` 时，n=0 导致 `n - 1` 下溢回绕为 `2^32 - 1`（`0xFFFFFFFF`），条件 `i <= 4294967295` 永远成立，造成死循环；改用 32 位 `int` 后，`n - 1 = -1`，初始条件 `0 <= -1` 为假，循环不执行即正常退出。",
              rubric: [
                { text: "指出 `unsigned` 下 `n-1` 下溢为 `2^32-1` 导致死循环", points: 1 },
                { text: "指出全改 `int` 后 `n-1 = -1`，条件为假直接退出", points: 1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e5_s3",
      shortTitle: "三、指令与汇编 (18分)",
      title: "三、【第二章重点】指令系统位宽设计与 RV32 汇编综合（18 分）",
      questions: [
        {
          id: "e5_q13",
          navLabel: "13",
          type: "blanks",
          points: 8,
          title: "13. 自定义通用 X 型 ISA 共支持 12 条指令（序号 `0..11`，含 `10. jal` 和 `11. stw rs3, imm1, imm2(rs1)`，其中 `stw` 把 `R[rs3]` 同时存入 `Mem[R[rs1]+imm1]` 和 `Mem[R[rs1]+imm2]`）。",
          items: [
            { id: "e5_q13_1", label: "（1）取消 funct3/funct7，最少 opcode 位数", points: 2, match: "number", tol: 0, accept: ["4"] },
            { id: "e5_q13_2", label: "（2）`jal` 任意字节跳转覆盖 `[-128KiB, +128KiB)` 所需最少立即数位数", points: 2, match: "number", tol: 0, accept: ["18"] },
            { id: "e5_q13_3", label: "（3）64 位格式 `[imm2(10)|imm1(10)|rs3|rs2|rs1|rd2|rd1|opcode(4)]` 最多通用寄存器数", points: 2, match: "number", tol: 0, accept: ["256"] },
            { id: "e5_q13_4", label: "（4）32 位格式每字段各 4 位，编码 `stw x9, 2, 6(x3)`（32位二进制，未用填 x）", points: 2, match: "binary", accept: ["011000101001xxxx0011xxxxxxxx1011"] }
          ],
          explanation: "1) ceil(log2 12)=4；2) [-2^17, +2^17) 需 18 位补码；3) (64-10-10-4)/5 = 8 位/寄存器 → 2^8 = 256 个；4) imm2=6(0110), imm1=2(0010), rs3=9(1001), rs2=xxxx, rs1=3(0011), rd2=xxxx, rd1=xxxx, op=11(1011)。"
        },
        {
          id: "e5_q14",
          navLabel: "14",
          type: "composite",
          title: "14. 阅读 RV32 汇编函数 `sqsum` 并分析动态执行计数（10 分）",
          stem: [
            {
              type: "code",
              text: "sqsum:\n    ble  a0, zero, .L4\n    addi a4, a0, 1\n    li   a5, 1\n    li   a0, 0\n.L3:\n    mul  a3, a5, a5\n    add  a0, a0, a3\n    addi a5, a5, 1\n    bne  a5, a4, .L3\n    ret\n.L4:\n    li   a0, 0\n    ret"
            }
          ],
          parts: [
            {
              id: "e5_q14_a",
              type: "open",
              isCode: true,
              title: "（1）已知函数原型为 `int sqsum(int n);`，写出等价的 C 语言代码",
              points: 5,
              placeholder: "写出等价 C 语言函数...",
              solution: [{ type: "code", text: "int sqsum(int n) {\n    if (n <= 0) return 0;\n    int sum = 0;\n    for (int i = 1; i <= n; i++) {\n        sum += i * i;\n    }\n    return sum;\n}" }],
              rubric: [
                { text: "正确处理 `n <= 0` 直接返回 0", points: 2 },
                { text: "正确实现从 1 到 n 的平方累加和 `sum += i * i`", points: 3 }
              ]
            },
            {
              id: "e5_q14_b",
              type: "blanks",
              title: "（2）运行结果与 `n = 3` 动态计数",
              points: 5,
              items: [
                { id: "e5_q14_1", label: "传参 n = 4 的返回值", points: 2, match: "number", tol: 0, accept: ["30"] },
                { id: "e5_q14_2", label: "传参 n = 3 时 `.L3` 循环体执行次数", points: 1, match: "number", tol: 0, accept: ["3"] },
                { id: "e5_q14_3", label: "传参 n = 3 时 `.L4` 分支执行次数", points: 1, match: "number", tol: 0, accept: ["0"] },
                { id: "e5_q14_4", label: "传参 n = 3 时总共动态执行了多少条指令", points: 1, match: "number", tol: 0, accept: ["17"] }
              ],
              explanation: "n=4 返回 1+4+9+16=30；n=3 时，入口 4 条 + .L3 循环体执行 3 次(每次 4 条 = 12 条) + ret 1 条 = 17 条指令。"
            }
          ]
        }
      ]
    },
    {
      id: "e5_s4",
      shortTitle: "四、单周期CPU (14分)",
      title: "四、【第四章重点 A】单周期 CPU 端口控制与通路改造（14 分）",
      questions: [
        {
          id: "e5_q15",
          navLabel: "15",
          type: "blanks",
          points: 6,
          title: "15. 标准 RV32 单周期数据通路关键端口与控制信号填空：",
          items: [
            { id: "e5_q15_1", label: "接 `Inst[19:15]` 的 Register File 读端口名", points: 1, match: "alias", accept: ["Read register 1", "Read Addr 1", "ReadAddr1"] },
            { id: "e5_q15_2", label: "接 `Inst[24:20]` 的 Register File 读端口名", points: 1, match: "alias", accept: ["Read register 2", "Read Addr 2", "ReadAddr2"] },
            { id: "e5_q15_3", label: "决定写回 ALU 结果还是 DM 读数据的 MUX 控制信号名", points: 1, match: "alias", accept: ["MemtoReg"] },
            { id: "e5_q15_4", label: "与 `Branch` 信号送入分支与门判断相等的 ALU 输出端口名", points: 1, match: "alias", accept: ["Zero"] },
            { id: "e5_q15_5", label: "执行 `lw x5, 8(x6)` 时控制信号 `ALUSrc` 的值", points: 1, match: "number", tol: 0, accept: ["1"] },
            { id: "e5_q15_6", label: "执行 `beq x5, x6, L` 时控制信号 `RegWrite` 的值", points: 1, match: "number", tol: 0, accept: ["0"] }
          ],
          explanation: "对照标准单周期图：Register File 读地址口为 `Read register 1/2`，写回 MUX 控制为 `MemtoReg`，判等标志为 `Zero`；`lw` 时 `ALUSrc=1`，`beq` 时 `RegWrite=0`。"
        },
        {
          id: "e5_q16",
          navLabel: "16",
          type: "composite",
          title: "16. `LOOP(0x00000100): bge x18, x19, DONE`、`DONE(0x00001600)` 超范围诊断与改造（8 分）",
          parts: [
            {
              id: "e5_q16_a",
              type: "blanks",
              title: "（1）偏移检查与左移改造后边界",
              points: 4,
              items: [
                { id: "e5_q16_1", label: "bge 到 DONE 的相对字节偏移（十进制）", points: 1, match: "number", tol: 0, accept: ["5376"] },
                { id: "e5_q16_2", label: "标准 SB 型能直接执行吗（填 能 / 不能）", points: 1, match: "alias", accept: ["不能"] },
                { id: "e5_q16_3", label: "将左移 1 位改为左移 2 位后最大正偏移字节数", points: 2, match: "number", tol: 0, accept: ["8188"] }
              ]
            },
            {
              id: "e5_q16_b",
              type: "open",
              title: "（2）简述左移 2 位改造原理，以及若要重构 SB 型支持 $2^{32}$ 字节寻址需修改/增加哪些部件与控制信号",
              points: 4,
              placeholder: "分别说明最简左移改造原因与全32位地址空间重构方案...",
              solution: "1）5376 > +4094 超出标准 13 位有符号字节偏移上限；利用 RV32 指令 4 字节对齐（低 2 位恒 0），把 Shift left 1 改为 Shift left 2 即可把 12 位字偏移扩大到 [-8192, +8188]，不增指令长度即可正确跳转。\n2）支持 2^32 字节寻址需改造分支目标计算通路：在分支目标前增设基址/目标 MUX（或扩充 RF 读口直读 32 位寄存器/绝对地址部件），并新增控制信号 `BranchBase`/`BrTargetSrc` 选择目标地址来源。",
              rubric: [
                { text: "指明标准上限 +4094，并解释利用 4B 对齐将左移 1 改为左移 2 扩至 ±8KiB 级", points: 2 },
                { text: "给出重构 2^32 寻址所需的 32 位目标/基址 MUX（或 RF 端口改造）与新增控制信号", points: 2 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e5_s5",
      shortTitle: "五、流水线 (18分)",
      title: "五、【第四章重点 B】流水线双写冲突与 ID 级分支前递（18 分）",
      questions: [
        {
          id: "e5_q17",
          navLabel: "17",
          type: "composite",
          title: "17. 双写同一寄存器前递优先级与冒险检测控制表（10 分）",
          stem: [
            { type: "p", text: "指令序列（**C1** 取 `I1`；无 Load-Use 停顿需求；`ID/EX.Flush_N` 为 `1` 正常、`0` 清零控制信号；逻辑上 `addi` 不用 `rs2`）：" },
            { type: "code", text: "I1: sw   x0, 0(x2)\nI2: add  x8, x9, x10\nI3: addi x8, x11, 12\nI4: sub  x12, x13, x8" }
          ],
          parts: [
            {
              id: "e5_q17_a",
              type: "open",
              isCode: true,
              title: "（1）画出 I1–I4 在 C1–C8 的多周期流水线时空图，并说明哪条旁路在 C6 解决双写冲突",
              points: 4,
              placeholder: "写出 C1..C8 时空表及 C6 前递说明...",
              solution: [{ type: "code", text: "I1: IF  ID  EX  MEM WB\nI2:     IF  ID  EX  MEM WB\nI3:         IF  ID  EX  MEM WB\nI4:             IF  ID  EX  MEM WB\n说明：C6 时 I4(sub) 在 EX 级，I3 在 EX/MEM、I2 在 MEM/WB 均写 x8，必须优先从 I3（EX/MEM→EX）前递最新值。" }],
              rubric: [
                { text: "时空图 C1–C8 各阶段位置全部准确（无多余停顿）", points: 2.5 },
                { text: "指明 C6 时优先从 `I3`（EX/MEM→EX）前递而非 `I2`（MEM/WB）", points: 1.5 }
              ]
            },
            {
              id: "e5_q17_b",
              type: "table",
              title: "（2）填写冒险检测单元（C4、C5）与前递单元（C5、C6）状态表（寄存器写十进制编号如 `8`；无效写 `0` 或 `x`；`addi` 的 `rs2` 按逻辑可填 `-` 或 `12`，`ForwardB` 填 `00`）",
              points: 6,
              columns: ["周期", "HDU: IF/ID.rs1", "HDU: ID/EX.MemRead", "HDU: PCWrite", "HDU: Flush_N", "FWD: ID/EX.rs1", "FWD: EX/MEM.rd", "FWD: MEM/WB.RegWrite", "FWD: MEM/WB.rd", "ForwardA", "ForwardB"],
              rows: [
                {
                  cells: [
                    "C4",
                    { input: true, id: "m5_h1", points: 0.4, match: "number", tol: 0, accept: ["11"] },
                    { input: true, id: "m5_h2", points: 0.4, match: "number", tol: 0, accept: ["0"] },
                    { input: true, id: "m5_h3", points: 0.3, match: "number", tol: 0, accept: ["1"] },
                    { input: true, id: "m5_h4", points: 0.3, match: "number", tol: 0, accept: ["1"] },
                    "—", "—", "—", "—", "—", "—"
                  ]
                },
                {
                  cells: [
                    "C5",
                    { input: true, id: "m5_h5", points: 0.4, match: "number", tol: 0, accept: ["13"] },
                    { input: true, id: "m5_h6", points: 0.4, match: "number", tol: 0, accept: ["0"] },
                    { input: true, id: "m5_h7", points: 0.3, match: "number", tol: 0, accept: ["1"] },
                    { input: true, id: "m5_h8", points: 0.3, match: "number", tol: 0, accept: ["1"] },
                    { input: true, id: "m5_f1", points: 0.3, match: "number", tol: 0, accept: ["11"] },
                    { input: true, id: "m5_f2", points: 0.3, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "m5_f3", points: 0.3, match: "number", tol: 0, accept: ["0"] },
                    { input: true, id: "m5_f4", points: 0.2, match: "alias", accept: ["0", "x", "-", "无"] },
                    { input: true, id: "m5_f5", points: 0.2, match: "binary", accept: ["00"] },
                    { input: true, id: "m5_f6", points: 0.3, match: "binary", accept: ["00"] }
                  ]
                },
                {
                  cells: [
                    "C6",
                    "—", "—", "—", "—",
                    { input: true, id: "m5_f7", points: 0.3, match: "number", tol: 0, accept: ["13"] },
                    { input: true, id: "m5_f8", points: 0.3, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "m5_f9", points: 0.2, match: "number", tol: 0, accept: ["1"] },
                    { input: true, id: "m5_f10", points: 0.3, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "m5_f11", points: 0.2, match: "binary", accept: ["00"] },
                    { input: true, id: "m5_f12", points: 0.3, match: "binary", accept: ["10"] }
                  ]
                }
              ],
              explanation: "C6 时 EX/MEM.rd=8 与 MEM/WB.rd=8 双写冲突，I4 的 rs2=8，必须优先从 EX/MEM 前递 `ForwardB = 10`。"
            }
          ]
        },
        {
          id: "e5_q18",
          navLabel: "18",
          type: "composite",
          title: "18. 分支提前至 ID 级的转发控制单元（`ForwardX / ForwardY`：0=RF, 1=EX/MEM→ID, 2=MEM/WB→ID）（8 分）",
          stem: [
            { type: "p", text: "执行序列（C1 取 `I1`）：`I1: add x5, x1, x2` → `I2: sub x6, x3, x4` → `I3: or x7, x8, x9` → `I4: beq x5, x6, target`。" }
          ],
          parts: [
            {
              id: "e5_q18_a",
              type: "open",
              title: "（1）写出除 `Control.branch` 外所需的全部输入信号名称，以及 `ForwardX` 的逻辑判定条件",
              points: 5,
              placeholder: "列出 6 个输入信号并写出 ForwardX 的优先级判定逻辑...",
              solution: "其余 6 个输入：`IF/ID.RegisterRs1`、`IF/ID.RegisterRs2`、`EX/MEM.RegWrite`、`EX/MEM.RegisterRd`、`MEM/WB.RegWrite`、`MEM/WB.RegisterRd`。\n`ForwardX` 逻辑：\nif (Control.branch && EX/MEM.RegWrite && EX/MEM.RegisterRd != 0 && EX/MEM.RegisterRd == IF/ID.RegisterRs1) ForwardX = 1;\nelse if (Control.branch && MEM/WB.RegWrite && MEM/WB.RegisterRd != 0 && MEM/WB.RegisterRd == IF/ID.RegisterRs1) ForwardX = 2;\nelse ForwardX = 0;",
              rubric: [
                { text: "完整列出 `IF/ID.Rs1/Rs2`、`EX/MEM.RegWrite/Rd`、`MEM/WB.RegWrite/Rd` 共 6 个输入", points: 2 },
                { text: "写出正确的 `ForwardX = 1` 与 `ForwardX = 2` 条件及 `EX/MEM` 优先（`else if`）逻辑", points: 3 }
              ]
            },
            {
              id: "e5_q18_b",
              type: "blanks",
              title: "（2）第 C5 周期时（`I4: beq` 在 ID 级）转发控制单元关键输入与输出：",
              points: 3,
              items: [
                { id: "e5_q18_1", label: "Control.branch", points: 0.3, match: "number", tol: 0, accept: ["1"] },
                { id: "e5_q18_2", label: "IF/ID.RegisterRs1", points: 0.3, match: "number", tol: 0, accept: ["5"] },
                { id: "e5_q18_3", label: "IF/ID.RegisterRs2", points: 0.3, match: "number", tol: 0, accept: ["6"] },
                { id: "e5_q18_4", label: "EX/MEM.RegisterRd", points: 0.4, match: "number", tol: 0, accept: ["6"] },
                { id: "e5_q18_5", label: "MEM/WB.RegisterRd", points: 0.4, match: "number", tol: 0, accept: ["5"] },
                { id: "e5_q18_6", label: "ForwardX（0/1/2）", points: 0.65, match: "number", tol: 0, accept: ["2"] },
                { id: "e5_q18_7", label: "ForwardY（0/1/2）", points: 0.65, match: "number", tol: 0, accept: ["1"] }
              ],
              explanation: "C5 时 I1(x5) 在 WB(MEM/WB)，I2(x6) 在 MEM(EX/MEM)，I3(x7) 在 EX，I4(beq x5,x6) 在 ID：故 ForwardX=2，ForwardY=1。"
            }
          ]
        }
      ]
    },
    {
      id: "e5_s6",
      shortTitle: "六、Cache与虚存 (14分)",
      title: "六、【第五章重点】Cache 步长访存与虚拟存储全链路（14 分）",
      questions: [
        {
          id: "e5_q19",
          navLabel: "19",
          type: "blanks",
          points: 6,
          title: "19. 先完整初始化 `int array[32768]`（4 B/元素，128 KiB），随后执行求和循环 `for(i=0; i<32768; i+=STRIDE) sum += array[i];`。数据 Cache 为 2 路组相联、16 KiB、64 B 块、LRU；$t_c = 3\\text{ ns}, t_m = 48\\text{ ns}$（串行访存）。",
          items: [
            { id: "e5_q19_1", label: "`STRIDE = 1` 求和阶段命中率（%）", points: 1.5, match: "percent", accept: ["93.75", "93.75%"] },
            { id: "e5_q19_2", label: "`STRIDE = 1` 求和阶段 AMAT（ns）", points: 1.5, match: "number", tol: 0.01, accept: ["6", "6.0"] },
            { id: "e5_q19_3", label: "`STRIDE = 32` 求和阶段命中率（%）", points: 1.5, match: "percent", accept: ["0", "0%"] },
            { id: "e5_q19_4", label: "`STRIDE = 32` 求和阶段 AMAT（ns）", points: 1.5, match: "number", tol: 0.01, accept: ["51"] }
          ],
          explanation: "每块 64B = 16 个 int；STRIDE=1 块内仅第 1 次缺失，命中率 15/16 = 93.75%，AMAT = 3 + 0.0625×48 = 6 ns；STRIDE=32 步长 128B > 64B 且工作集冲刷全部 128 组，空间局部性完全失效，命中率 0%，AMAT = 51 ns。"
        },
        {
          id: "e5_q20",
          navLabel: "20",
          type: "composite",
          title: "20. 32 位 VA → 20 位 PA（4 KB 页）→ 16 行 32 B 块直接映射 Cache 查表与 UPTB 机制（8 分）",
          stem: [
            {
              type: "table",
              headers: ["VPN", "页表有效位", "PPN", "|", "Cache 行号", "Cache Valid", "Cache Tag"],
              rows: [
                ["0", "1", "0x08", "|", "3", "1", "0x0D4"],
                ["1", "1", "0x12", "|", "4", "1", "0x112"],
                ["3", "1", "0x1A", "|", "5", "0", "0x0D4"],
                ["5", "1", "0x2F", "|", "6", "1", "0x0D4"],
                ["6", "0", "—", "|", "", "", ""]
              ]
            }
          ],
          parts: [
            {
              id: "e5_q20_a",
              type: "blanks",
              title: "（1）地址字段位数与双地址查表结果",
              points: 6,
              items: [
                { id: "e5_q20_1", label: "VA 中 VPN 位数", points: 0.75, match: "number", tol: 0, accept: ["20"] },
                { id: "e5_q20_2", label: "PA 查 Cache 时 Tag 位数", points: 0.75, match: "number", tol: 0, accept: ["11"] },
                { id: "e5_q20_3", label: "PA 查 Cache 时 Index 位数", points: 0.75, match: "number", tol: 0, accept: ["4"] },
                { id: "e5_q20_4", label: "PA 查 Cache 时 Block Offset 位数", points: 0.75, match: "number", tol: 0, accept: ["5"] },
                { id: "e5_q20_5", label: "`0x000038A4` 的 20 位物理地址（十六进制）", points: 1, match: "hex", accept: ["0x1A8A4"] },
                { id: "e5_q20_6", label: "`0x000038A4` 是否 Cache 命中（填 Hit / Miss）", points: 1, match: "alias", accept: ["Miss", "不命中", "No"] },
                { id: "e5_q20_7", label: "`0x00006100` 访问结果（填 缺页 / 命中）", points: 1, match: "alias", accept: ["缺页", "缺页异常", "Page Fault", "不在主存"] }
              ],
              explanation: "`0x000038A4` VPN=3 → PPN=0x1A → PA=0x1A8A4 → Index=5, Tag=0x0D4；查第 5 行虽然 Tag 匹配但 Valid=0 → Miss！`0x00006100` VPN=6 有效位=0 → 缺页。"
            },
            {
              id: "e5_q20_b",
              type: "open",
              title: "（2）解释软件 TLB 重填式 `UPTB + 4 * (MA >> 12)` 含义及为何可能触发第二次 TLB 缺失",
              points: 2,
              placeholder: "说明移位乘4含义及用户页表置于虚拟空间导致的二次缺失...",
              solution: "`MA >> 12` 提取 4KB 页面下的 20 位 VPN；每条 PTE 占 4 B，`4 * VPN` 为表项字节偏移；加虚基址 `UPTB` 即得 PTE 的虚拟地址。因为用户页表本身位于虚拟地址空间中，读取该 PTE 时仍需先查 TLB，若未命中则触发第二次 TLB 缺失。",
              rubric: [
                { text: "正确拆解 `MA>>12` 为 VPN、`×4` 为 PTE 字节偏移、整体为 PTE 虚地址", points: 1 },
                { text: "指出用户页表位于虚拟地址空间，故读 PTE 时可能二次 TLB Miss", points: 1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e5_s7",
      shortTitle: "七、I/O中断 (6分)",
      title: "七、输入输出系统——不允许中断嵌套的向量中断（第 6 章，共 6 分）",
      questions: [
        {
          id: "e5_q21",
          navLabel: "21",
          type: "open",
          points: 6,
          title: "21. 在非嵌套向量中断控制电路中（含 `IR0–IR7`、优先编码器、`INT`、总开关 `INTE`、与门、`INTR`、中断向量基址寄存器、`Adder`、返回地址寄存器）：（1）说明 `INTE` 与优先编码器的作用；（2）按先后顺序写出一次完整的中断处理过程。",
          placeholder: "（1）部件作用；（2）请求采样 -> 关中断保存断点 -> 向量跳转 -> 执行返回...",
          solution: "（1）`INTE` 为中断允许总开关触发器，仅 `INTE=1` 时才能通过与门输出 `INTR` 触发中断，清 0 则禁嵌套；优先编码器对同时有效的 `IR0–IR7` 进行优先级裁决，输出最高优先中断类型码与 `INT=1`。\n（2）过程：① 外设经 `IR0–IR7` 请求，优先编码器编码并置 `INT=1`；若 `INTE=1` 输出 `INTR=1`；② CPU 响应中断后立即清零 `INTE` 关中断（禁止嵌套）并将断点 PC 写入返回地址寄存器；③ 类型码与向量基址送入 Adder 求和得到中断向量，装入 PC 进入服务程序；④ 保护现场并完成 I/O 处理，结束后恢复现场、重新置位 `INTE=1` 开中断并从返回地址寄存器恢复 PC 返回原程序。",
          rubric: [
            { text: "（1）准确解释 `INTE` 总开关防嵌套作用与优先编码器判优编码作用", points: 2 },
            { text: "（2）完整写出采样判优、关中断禁嵌套、保存断点、Adder 算中断向量及恢复开中断返回 4 个关键环节", points: 4 }
          ]
        }
      ]
    }
  ]
});
