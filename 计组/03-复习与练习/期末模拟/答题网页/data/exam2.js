window.EXAM_BANK.push({
  id: "exam2",
  shortTitle: "模拟卷二 (课本进阶)",
  title: "计算机组成原理期末模拟卷二（课本改编进阶卷）",
  subtitle: "10 道单选（20 分）+ 80 分大题（第 2/4/5 章核心大题占 60 分），专攻高危未留作业习题与武大真题题型。",
  durationMin: 120,
  sections: [
    {
      id: "e2_s1",
      shortTitle: "一、单选 (20分)",
      title: "一、单项选择题（每小题 2 分，共 20 分）",
      questions: [
        {
          id: "e2_q1",
          navLabel: "1",
          type: "mcq",
          points: 2,
          title: "1.（第 7 章）按“并行粒度（ILP/DLP）× 并行性发现时机（编译时静态/运行时动态）”划分 2×2 矩阵时，运行时动态发现数据级并行（DLP）的是",
          options: ["超长指令字（VLIW）", "超标量（Superscalar）", "向量处理器（Vector Processor）", "GPU 流式多处理器（Tesla Multiprocessor）"],
          answer: 3,
          explanation: "静态+ILP=VLIW，动态+ILP=超标量，静态+DLP=SIMD/Vector，动态+DLP=Tesla Multiprocessor。"
        },
        {
          id: "e2_q2",
          navLabel: "2",
          type: "mcq",
          points: 2,
          title: "2.（第 7 章）关于 NVIDIA CUDA / GPU 编程模型与存储映射，下列说法错误的是",
          options: [
            "同一个 Thread Block 内的线程可以通过片上高速 Local Memory（Shared Memory）通信",
            "整个 Grid 内的全部线程块都可以直接共享访问同一个 SM 内部的高速 Shared Memory",
            "GPU Global Memory（显存 DRAM）对所有 SM 上的线程都可见，通常用于 Grid 之间的数据传递",
            "每个 Thread Block 由线程块调度器分配到一个 SM 上以 Warp 为单位调度执行"
          ],
          answer: 1,
          explanation: "Shared Memory 为单个 SM / Thread Block 独占，不能跨 Block 共享。"
        },
        {
          id: "e2_q3",
          navLabel: "3",
          type: "mcq",
          points: 2,
          title: "3.（第 7 章）在消息传递多处理器与共享存储多处理器（SMP）对比中，下列说法正确的是",
          options: [
            "消息传递多处理器依靠硬件维护单一全局物理地址空间",
            "在消息传递模型中，显式的 `send()` 和 `receive()` 操作本身就已经提供了同步机制",
            "SMP 中区分 UMA 与 NUMA，其中 NUMA 要求所有处理器访问任意内存的延迟严格一致",
            "与松耦合集群相比，SMP 通常具有更低的处理器-内存带宽"
          ],
          answer: 1,
          explanation: "消息传递模型中 `send()`/`receive()` 同时提供同步；NUMA 访问延迟不均；SMP 带宽高于集群。"
        },
        {
          id: "e2_q4",
          navLabel: "4",
          type: "mcq",
          points: 2,
          title: "4.（第 2 章）某计算机采用**大端（Big-Endian）**方式、按字节编址。某取 4 字节整数的指令采用基址寻址，基址寄存器内容为 `0xC0000000`，16 位补码偏移量编码为 `0xFF40`。则该 4 字节操作数的 **LSB（最低有效字节）** 所在地址是",
          options: ["`0xBFFFFF40`", "`0xBFFFFF43`", "`0xC000FF40`", "`0xC000FF43`"],
          answer: 1,
          explanation: "0xFF40 = -0x00C0，有效首址 = 0xC0000000 - 0xC0 = 0xBFFFFF40；大端模式下 LSB 位于最高地址 `+3` = `0xBFFFFF43`。"
        },
        {
          id: "e2_q5",
          navLabel: "5",
          type: "mcq",
          points: 2,
          title: "5.（第 3 章）在 IEEE 754 单精度浮点数格式（1 位符号、8 位阶码偏置 127、23 位尾数）下，十六进制编码 `0x00000001` 表示的精确正数值为",
          options: ["`2^-126`", "`2^-127`", "`2^-149`", "`2^-150`"],
          answer: 2,
          explanation: "阶码全 0 且尾数非 0 为非规格化数，无隐藏 1，指数 1-127=-126，最低位权值 2^-23，故精确为 +2^-149。"
        },
        {
          id: "e2_q6",
          navLabel: "6",
          type: "mcq",
          points: 2,
          title: "6.（第 4 章，COD 4.30）五级流水线依次执行 `beqz x11, LABEL` 与 `lw x11, 0(x12)`，关于硬件异常及检测阶段说法正确的是",
          options: [
            "`lw` 触发数据地址缺页/对齐异常是在 ID 级检测的",
            "`lw` 取指阶段可能触发取指缺页异常（IF 级），访存阶段可能触发数据缺页/对齐异常（MEM 级）",
            "`beqz` 永远不会在任何流水线级触发任何异常",
            "出现异常时只需清除异常指令之前的指令，保留其后的指令继续写回"
          ],
          answer: 1,
          explanation: "IF 级检测指令缺页/非法指令地址，MEM 级检测访存缺页/越界；精确异常应冲刷异常指令及其后续指令。"
        },
        {
          id: "e2_q7",
          navLabel: "7",
          type: "mcq",
          points: 2,
          title: "7.（第 4 章）对于动态分支结果序列 `T, NT, T, T, T`，采用标准 2 位饱和计数器分支预测器，且初始状态为 `00`（强不跳），则在这 5 次分支中的预测准确率是",
          options: ["0%", "20%", "40%", "60%"],
          answer: 2,
          explanation: "初态 00：00(NT)≠T→01；01(NT)=NT→00；00(NT)≠T→01；01(NT)≠T→10；10(T)=T→11。命中第 2、5 次，共 2/5 = 40%。"
        },
        {
          id: "e2_q8",
          navLabel: "8",
          type: "mcq",
          points: 2,
          title: "8.（第 1 章）某程序中必须串行执行的部分占总运行时间的 25%，若保持问题规模不变仅通过增加处理器核心数加速并行部分，理论上可达到的最大加速比不超过",
          options: ["2 倍", "4 倍", "5 倍", "无限大"],
          answer: 1,
          explanation: "根据 Amdahl 定律，最大加速比受不可并行占比倒数限制：1 / 0.25 = 4 倍。"
        },
        {
          id: "e2_q9",
          navLabel: "9",
          type: "mcq",
          points: 2,
          title: "9.（第 6 章）按所传输信息的功能分类，计算机中的系统总线不包括",
          options: ["数据总线", "地址总线", "控制总线", "信息总线"],
          answer: 3,
          explanation: "系统三总线为数据总线、地址总线、控制总线，不包括“信息总线”。"
        },
        {
          id: "e2_q10",
          navLabel: "10",
          type: "mcq",
          points: 2,
          title: "10.（第 5 章）若某计算机主存地址为 32 位，按字节编址；直接映射 Cache 数据区容量为 32 KB，主存块大小为 64 B，采用写直达（Write Through）策略（不设脏位）。则每个 Cache 行所需的最少位数是",
          options: ["529 位", "530 位", "531 位", "545 位"],
          answer: 1,
          explanation: "32KB / 64B = 512 行（Index 9b, Offset 6b, Tag 17b），每行总位数 = 1(Valid) + 17(Tag) + 512(Data) = 530 位。"
        }
      ]
    },
    {
      id: "e2_s2",
      shortTitle: "二、流水与升频 (6分)",
      title: "二、流水线切分与主频访存性能（6 分）",
      questions: [
        {
          id: "e2_q11",
          navLabel: "11",
          type: "blanks",
          points: 6,
          title: "11.（1）五级延迟：IF=250ps, ID=350ps, EX=150ps, MEM=300ps, WB=200ps；（2）某处理器 2.5 GHz、2000 MIPS、访存延迟 1 周期；主频升至 5.0 GHz 而存储绝对耗时不变，有 25% 指令访存 1 次、10% 访存 2 次（指令总数不变）。",
          items: [
            { id: "e2_q11_1", label: "（1）非流水线单周期最小时钟周期 (ps)", points: 0.75, match: "number", tol: 0, accept: ["1250"] },
            { id: "e2_q11_2", label: "（1）五级流水线最小时钟周期 (ps)", points: 0.75, match: "number", tol: 0, accept: ["350"] },
            { id: "e2_q11_3", label: "（1）最慢级均分两级后六级流水线最小时钟周期 (ps)", points: 1.5, match: "number", tol: 0, accept: ["300"] },
            { id: "e2_q11_4", label: "（2）升频前原有平均 CPI", points: 1.5, match: "number", tol: 0.01, accept: ["1.25"] },
            { id: "e2_q11_5", label: "（2）升频到 5.0 GHz 后的新平均 CPI", points: 1.5, match: "number", tol: 0.01, accept: ["1.7", "1.70"] }
          ],
          explanation: "1) 单周期 1250ps，五级 350ps，均分 ID 后最慢为 MEM=300ps。2) 原 CPI0 = 2500/2000 = 1.25；主频翻倍使 1 周期访存变 2 周期（多 1 周期），新 CPI = 1.25 + (0.25×1 + 0.10×2)×1 = 1.70。"
        }
      ]
    },
    {
      id: "e2_s3",
      shortTitle: "三、饱和与半精度 (8分)",
      title: "三、补码饱和算术与半精度浮点运算（8 分）",
      questions: [
        {
          id: "e2_q12",
          navLabel: "12",
          type: "composite",
          title: "12. 8 位补码饱和加法与 16 位半精度浮点 G/R/S 加法（8 分）",
          parts: [
            {
              id: "e2_q12_a",
              type: "blanks",
              title: "（1）计算 `0110 1100 + 0101 0101`：",
              points: 2,
              items: [
                { id: "e2_q12_1", label: "普通 8 位补码结果（二进制）", points: 0.5, match: "binary", accept: ["11000001"] },
                { id: "e2_q12_2", label: "普通 8 位补码真值（十进制）", points: 0.5, match: "number", tol: 0, accept: ["-63"] },
                { id: "e2_q12_3", label: "8 位饱和算术结果（二进制）", points: 0.5, match: "binary", accept: ["01111111"] },
                { id: "e2_q12_4", label: "8 位饱和算术真值（十进制）", points: 0.5, match: "number", tol: 0, accept: ["127"] }
              ]
            },
            {
              id: "e2_q12_b",
              type: "blanks",
              title: "（2）16 位半精度（1-5-10, bias 15，带 G/R/S 最近偶数舍入）：A = 1.0010100001_2 × 2^3，B = 1.0100000000_2 × 2^-6：",
              points: 4,
              items: [
                { id: "e2_q12_5", label: "A 的 16 位十六进制编码", points: 1, match: "hex", accept: ["0x48A1"] },
                { id: "e2_q12_6", label: "B 的 16 位十六进制编码", points: 1, match: "hex", accept: ["0x2500"] },
                { id: "e2_q12_7", label: "A+B 舍入后的 16 位十六进制编码", points: 1, match: "hex", accept: ["0x48A4"] },
                { id: "e2_q12_8", label: "舍入后对应的精确十进制值", points: 1, match: "number", tol: 0.0001, accept: ["9.28125"] }
              ],
              explanation: "B 右移 9 位对齐得 0.0000000010 (G=1,R=0,S=0)×2^3；相加得 1.0010100011 (G=1,R=0,S=0)×2^3，尾数末位为奇数 1，向偶数进 1 得 1.0010100100×2^3 = 0x48A4 = 9.28125。"
            },
            {
              id: "e2_q12_c",
              type: "open",
              title: "（3）写出对阶、G/R/S 判定与最近偶数舍入进位的手算说明（2 分）",
              points: 2,
              solution: "阶差 3 - (-6) = 9，B 右移 9 位后丢出位的 G=1, R=0, S=0（正好处于半 ULP 中间点）；相加后保留的 10 位尾数末位为 1（奇数），按最近偶数原则进 1 化为偶数 `0010100100`。",
              rubric: [
                { text: "正确计算阶差 9 并写出对齐后的 G=1, R=0, S=0", points: 1 },
                { text: "说明因末位为奇数 1 故向最近偶数进 1", points: 1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e2_s4",
      shortTitle: "四、指令汇编 (14分)",
      title: "四、【第二章重点】RISC-V 递归、边界与二维数组汇编（14 分）",
      questions: [
        {
          id: "e2_q13",
          navLabel: "13",
          type: "composite",
          title: "13. 递归函数 `F(n)` 栈追踪与 `jal/beq` 边界（10 分）",
          stem: [{ type: "code", text: "F:\n    beq  a0, zero, base\n    addi sp, sp, -16\n    ________________         # [1] 保存返回地址到 12(sp)\n    ________________         # [2] 保存原参数 n 到 8(sp)\n    addi a0, a0, -1\n    ________________         # [3] 递归调用 F\n    lw   t0, 8(sp)\n    slli t0, t0, 1\n    add  a0, a0, t0\n    lw   ra, 12(sp)\n    ________________         # [4] 释放栈帧\n    jalr zero, 0(ra)\nbase:\n    addi a0, zero, 1\n    jalr zero, 0(ra)" }],
          parts: [
            {
              id: "e2_q13_a",
              type: "blanks",
              title: "（1）补全代码、计算 `F(3)`、追踪第 2 层（`sp=0x80001000, ra=0x00400100`, `[3]` 位于 `0x00002018`）与 `PC=0x10000000` 范围",
              points: 9,
              items: [
                { id: "e2_q13_1", label: "[1] 保存 ra", points: 0.5, match: "code", accept: ["sw ra, 12(sp)", "sw x1, 12(x2)"] },
                { id: "e2_q13_2", label: "[2] 保存 a0", points: 0.5, match: "code", accept: ["sw a0, 8(sp)", "sw x10, 8(x2)"] },
                { id: "e2_q13_3", label: "[3] 递归调用 F", points: 0.5, match: "code", accept: ["jal ra, F", "jal x1, F"] },
                { id: "e2_q13_4", label: "[4] 释放栈帧", points: 0.5, match: "code", accept: ["addi sp, sp, 16", "addi x2, x2, 16"] },
                { id: "e2_q13_5", label: "F(3) 返回值", points: 1, match: "number", tol: 0, accept: ["13"] },
                { id: "e2_q13_6", label: "第 2 层刚保存完毕时 sp（十六进制）", points: 1, match: "hex", accept: ["0x80000FE0"] },
                { id: "e2_q13_7", label: "0x80000FFC 存放的 32 位值", points: 0.5, match: "hex", accept: ["0x00400100"] },
                { id: "e2_q13_8", label: "0x80000FEC 存放的 32 位值", points: 0.5, match: "hex", accept: ["0x0000201C"] },
                { id: "e2_q13_9", label: "PC=0x10000000 时 jal 最小地址", points: 1, match: "hex", accept: ["0x0FF00000"] },
                { id: "e2_q13_10", label: "PC=0x10000000 时 jal 最大地址", points: 1, match: "hex", accept: ["0x100FFFFE"] },
                { id: "e2_q13_11", label: "PC=0x10000000 时 beq 最小地址", points: 1, match: "hex", accept: ["0x0FFFF000"] },
                { id: "e2_q13_12", label: "PC=0x10000000 时 beq 最大地址", points: 1, match: "hex", accept: ["0x10000FFE"] }
              ]
            },
            {
              id: "e2_q13_b",
              type: "open",
              isCode: true,
              title: "（2）写出 `F(n)` 等价 C 语言代码（1 分）",
              points: 1,
              solution: "int F(int n) { if (n == 0) return 1; return F(n - 1) + 2 * n; }",
              rubric: [{ text: "写出正确的等价 C 递归代码", points: 1 }]
            }
          ]
        },
        {
          id: "e2_q14_arr",
          navLabel: "14",
          type: "blanks",
          points: 4,
          title: "14. 补全二维数组 `int A[8][8]`（4 B/元素，行主序，基址在 x10；`a,i,j` 在 `x5,x6,x7`）嵌套循环 `for(i=0;i<a;i++) for(j=0;j<i;j++) A[i][j]=A[i][j]+1;` 的 RV32 汇编：",
          stem: [{ type: "code", text: "    addi x6, x0, 0\nLOOPI:\n    ________________       # [1] 若 i >= a 跳转到 ENDI\n    addi x7, x0, 0\nLOOPJ:\n    bge  x7, x6, ENDJ\n    slli x28, x6, 3        # 8 * i\n    add  x28, x28, x7      # 8 * i + j\n    ________________       # [2] 乘 4 转为字节偏移（存入 x28）\n    ________________       # [3] 计算元素地址存入 x30\n    lw   x31, 0(x30)\n    addi x31, x31, 1\n    ________________       # [4] 写回 A[i][j]\n    addi x7, x7, 1\n    jal  x0, LOOPJ\nENDJ:\n    addi x6, x6, 1\n    jal  x0, LOOPI\nENDI:" }],
          items: [
            { id: "e2_q14a_1", label: "[1] 外层循环结束判断", points: 1, match: "code", accept: ["bge x6, x5, ENDI"] },
            { id: "e2_q14a_2", label: "[2] 字节偏移计算", points: 1, match: "code", accept: ["slli x28, x28, 2"] },
            { id: "e2_q14a_3", label: "[3] 元素地址存入 x30", points: 1, match: "code", accept: ["add x30, x10, x28"] },
            { id: "e2_q14a_4", label: "[4] 写回内存", points: 1, match: "code", accept: ["sw x31, 0(x30)"] }
          ],
          explanation: "每行 8 列 × 4B，偏移 = (8i+j)*4，基址 x10 + 偏移存 x30 后读写 `0(x30)`。"
        }
      ]
    },
    {
      id: "e2_s5",
      shortTitle: "五、单周期进阶 (14分)",
      title: "五、【第四章重点 A】单周期关键路径与新增 `addi` / `swap` 指令（14 分）",
      questions: [
        {
          id: "e2_q15",
          navLabel: "15",
          type: "composite",
          title: "15. 关键路径计算、`addi` 控制信号与 `swap rs1, rs2` 改造（14 分）",
          stem: [
            {
              type: "table",
              headers: ["I-Mem/D-Mem", "Reg Files(读)", "Mux", "ALU", "Adder", "Single gate", "PC RegRead", "RegSetup", "ImmGen", "Control"],
              rows: [["250 ps", "150 ps", "25 ps", "200 ps", "150 ps", "5 ps", "30 ps", "20 ps", "50 ps", "50 ps"]]
            }
          ],
          parts: [
            {
              id: "e2_q15_a",
              type: "blanks",
              title: "（1）计算五类指令关键路径延迟及 `addi` 控制信号",
              points: 9,
              items: [
                { id: "e2_q15_1", label: "R 型延迟 (ps)", points: 1, match: "number", tol: 0, accept: ["700"] },
                { id: "e2_q15_2", label: "I 型(非 load)延迟 (ps)", points: 1, match: "number", tol: 0, accept: ["675"] },
                { id: "e2_q15_3", label: "lw 延迟 (ps)", points: 1, match: "number", tol: 0, accept: ["925"] },
                { id: "e2_q15_4", label: "sw 延迟 (ps)", points: 1, match: "number", tol: 0, accept: ["880"] },
                { id: "e2_q15_5", label: "beq 延迟 (ps)", points: 1, match: "number", tol: 0, accept: ["705"] },
                { id: "e2_q15_6", label: "添加 addi 是否需新增逻辑单元（是/否）", points: 2, match: "alias", accept: ["否", "不需要"] },
                { id: "e2_q15_7", label: "addi 的 8 位控制向量 (Branch,MemRead,MemtoReg,ALUOp,MemWrite,ALUSrc,RegWrite)", points: 2, match: "binary", accept: ["00010011"] }
              ]
            },
            {
              id: "e2_q15_b",
              type: "open",
              title: "（2）解释 I 型(非 load)为何比 R 型快 25ps（1 分）；并说明为何单周期无法直接支持单拍 `swap rs1, rs2`，需做何硬件改造（4 分）",
              points: 5,
              solution: "1）I 型指令 `ImmGen(50)+Mux(25)=75 < RegFiles(150)`，而 rs1 直入 ALU 不经 ALUSrc MUX，故比 R 型少 1 个 Mux(25ps)。\n2）基本 RF 只有 1 个写端口，单拍无法同时写入两个寄存器；需将 RF 扩展为双写端口（2 套 WriteAddr/WriteData/RegWrite）并将 ReadData1→rs2、ReadData2→rs1 路由接回。",
              rubric: [
                { text: "正确解释 I 型指令不经 ALUSrc MUX 而比 R 型快 25ps", points: 1 },
                { text: "指出基本 RF 仅单写端口的瓶颈，并提出双写端口及交叉路由改造", points: 4 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e2_s6",
      shortTitle: "六、流水异常 (16分)",
      title: "六、【第四章重点 B】流水线结构冒险、重排与精确异常（16 分）",
      questions: [
        {
          id: "e2_q16",
          navLabel: "16",
          type: "composite",
          title: "16. 单端口结构冒险、指令重排与无前递 `hazard_unit` / 精确异常（16 分）",
          stem: [
            { type: "p", text: "第一问：单端口统一存储器，指令分布：R/I 50%、lw 24%、sw 16%、分支 10%。第二问（有前递下重排消停顿）：" },
            { type: "code", text: "lw   x5, 0(x10)\nlw   x6, 4(x10)\nadd  x7, x5, x6\nsw   x7, 8(x10)\nlw   x8, 12(x10)\naddi x8, x8, 10\nsw   x8, 12(x10)" }
          ],
          parts: [
            {
              id: "e2_q16_a",
              type: "blanks",
              title: "（1）结构冒险平均停顿 CPI",
              points: 2,
              items: [
                { id: "e2_q16_1", label: "每条指令平均结构冒险停顿周期数", points: 2, match: "number", tol: 0.005, accept: ["0.4", "0.40"] }
              ]
            },
            {
              id: "e2_q16_b",
              type: "open",
              title: "（2）说出结构冒险争用的阶段与硬件资源，并解释为何插 `NOP` 无效（3 分）",
              points: 3,
              solution: "是由流水线的 IF（取指）阶段与 MEM（访存）阶段争用同一个单端口存储器造成的；`NOP` 本身仍需经过 IF 取指，依然会与前序访存指令冲突。",
              rubric: [
                { text: "明确写出 IF 与 MEM 争用同一个单端口存储器", points: 2 },
                { text: "说明 NOP 仍需取指故不能消除 MEM/IF 冲突", points: 1 }
              ]
            },
            {
              id: "e2_q16_c",
              type: "open",
              isCode: true,
              title: "（3）写出有前递下重排上述 7 条指令以消除全部停顿的序列（4 分）",
              points: 4,
              solution: [{ type: "code", text: "lw   x5, 0(x10)\nlw   x6, 4(x10)\nlw   x8, 12(x10)\nadd  x7, x5, x6\nsw   x7, 8(x10)\naddi x8, x8, 10\nsw   x8, 12(x10)" }],
              rubric: [
                { text: "将 `lw x8, 12(x10)` 提前到 `lw x6` 与 `add x7` 之间，消除所有 Load-Use 停顿且不改变语义", points: 4 }
              ]
            },
            {
              id: "e2_q16_d",
              type: "open",
              isCode: true,
              title: "（4）写出无前递 `hazard_unit` 触发暂停的布尔表达式（3 分）及精确异常三步处理动作（4 分）",
              points: 7,
              solution: "1）Stall = (IDEX_RegWrite && IDEX_rd != 0 && (IDEX_rd == IFID_rs1 || IDEX_rd == IFID_rs2)) || (EXMEM_RegWrite && EXMEM_rd != 0 && (EXMEM_rd == IFID_rs1 || EXMEM_rd == IFID_rs2))\n2）精确异常三动作：① 保存异常指令 PC 到 `sepc`（原因入 `scause`）；② 冲刷异常指令及其后续指令、保留更早指令完成写回；③ PC 跳转到异常处理程序入口。",
              rubric: [
                { text: "检测 ID/EX 与 EX/MEM 阶段写回目的非 x0 且等于 IFID rs1/rs2", points: 3 },
                { text: "写出保存 sepc、冲刷异常及后续指令并提交之前指令、跳转异常入口三动作", points: 4 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e2_s7",
      shortTitle: "七、Cache页表 (16分)",
      title: "七、【第五章重点】组相联 Cache、二级 AMAT 与虚拟存储保护（16 分）",
      questions: [
        {
          id: "e2_q17",
          navLabel: "17",
          type: "composite",
          title: "17. 2 路组相联（8 块，2 字/块，LRU）追踪与二级 Cache CPI（9 分）",
          parts: [
            {
              id: "e2_q17_a",
              type: "table",
              title: "（1）追踪字地址序列（Set 填 0–3，Tag 填十进制，命中填 hit/miss）",
              points: 4,
              columns: ["字地址", "Set (十进制)", "Tag (十进制)", "hit/miss"],
              rows: [
                { cells: ["0x02", { input: true, id: "e2_r1_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r1_t", points: 0.15, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "e2_r1_h", points: 0.2, match: "alias", accept: ["miss"] }] },
                { cells: ["0x05", { input: true, id: "e2_r2_s", points: 0.15, match: "number", tol: 0, accept: ["2"] }, { input: true, id: "e2_r2_t", points: 0.15, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "e2_r2_h", points: 0.2, match: "alias", accept: ["miss"] }] },
                { cells: ["0x12", { input: true, id: "e2_r3_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r3_t", points: 0.15, match: "number", tol: 0, accept: ["2"] }, { input: true, id: "e2_r3_h", points: 0.2, match: "alias", accept: ["miss"] }] },
                { cells: ["0x03", { input: true, id: "e2_r4_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r4_t", points: 0.15, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "e2_r4_h", points: 0.2, match: "alias", accept: ["hit"] }] },
                { cells: ["0x22", { input: true, id: "e2_r5_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r5_t", points: 0.15, match: "number", tol: 0, accept: ["4"] }, { input: true, id: "e2_r5_h", points: 0.2, match: "alias", accept: ["miss"] }] },
                { cells: ["0x04", { input: true, id: "e2_r6_s", points: 0.15, match: "number", tol: 0, accept: ["2"] }, { input: true, id: "e2_r6_t", points: 0.15, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "e2_r6_h", points: 0.2, match: "alias", accept: ["hit"] }] },
                { cells: ["0x13", { input: true, id: "e2_r7_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r7_t", points: 0.15, match: "number", tol: 0, accept: ["2"] }, { input: true, id: "e2_r7_h", points: 0.2, match: "alias", accept: ["miss"] }] },
                { cells: ["0x02", { input: true, id: "e2_r8_s", points: 0.15, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "e2_r8_t", points: 0.15, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "e2_r8_h", points: 0.2, match: "alias", accept: ["miss"] }] }
              ],
              explanation: "命中 2 次（0x03、0x04），命中率 25%。注意 0x03 刷新 Set 1 中 Tag 0，故 0x22 淘汰 Tag 2。"
            },
            {
              id: "e2_q17_b",
              type: "blanks",
              title: "（2）主频 2.0 GHz（0.5 ns）、主存 80 ns、30% 数据访存（1.30 次/指令）、L1(1周期, 4%)、L2(6 ns, 局部失效率 25%)：",
              points: 5,
              items: [
                { id: "e2_q17_b1", label: "系统 AMAT（时钟周期）", points: 2.5, match: "number", tol: 0.02, accept: ["3.08"] },
                { id: "e2_q17_b2", label: "处理器总 CPI", points: 2.5, match: "number", tol: 0.02, accept: ["3.704"] }
              ]
            }
          ]
        },
        {
          id: "e2_q18",
          navLabel: "18",
          type: "composite",
          title: "18. 页表总容量与 TLB 权限状态分析（7 分）",
          stem: [
            {
              type: "table",
              headers: ["Entry", "Valid", "VA Page", "Modified", "Protection", "PA Page"],
              rows: [
                ["0", "1", "140", "1", "RW", "30"],
                ["1", "0", "40", "0", "RX", "34"],
                ["2", "1", "200", "1", "RO", "32"],
                ["3", "1", "280", "0", "RW", "31"]
              ]
            }
          ],
          parts: [
            {
              id: "e2_q18_a",
              type: "blanks",
              title: "（1）32 位 VA、8 KiB 页、4 B 页表项、5 个进程单级全映射页表 & `sw` 写页 280 后置 `1` 的状态位：",
              points: 4,
              items: [
                { id: "e2_q18_1", label: "5 个进程页表最大总空间 (MiB)", points: 3, match: "number", tol: 0, accept: ["10"] },
                { id: "e2_q18_2", label: "`sw` 写页 280 后被硬件置 1 的状态位名", points: 1, match: "alias", accept: ["Modified", "Dirty", "D", "M"] }
              ],
              explanation: "2^(32-13) × 4 B = 2 MiB/进程 × 5 = 10 MiB；合法写页 280 会将表项 3 的 Modified（脏位）置 1。"
            },
            {
              id: "e2_q18_b",
              type: "open",
              title: "（2）分别说明 `sw` 写虚拟页 200 与指令访问虚拟页 40 各自触发的后果（3 分）",
              points: 3,
              solution: "1）写页 200：Valid=1 但 Protection 为 RO（只读），触发写保护异常（Protection Fault）。\n2）访问页 40：Valid=0，触发 TLB 缺失（TLB Miss），需到主存查询页表（若页表也无效再触发缺页异常）。",
              rubric: [
                { text: "指出写 RO 页 200 触发写保护异常", points: 1.5 },
                { text: "指出访问 Valid=0 页 40 触发 TLB Miss 并转查页表", points: 1.5 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e2_s8",
      shortTitle: "八、DMA带宽 (6分)",
      title: "八、DMA 控制器与总线带宽（6 分）",
      questions: [
        {
          id: "e2_q19",
          navLabel: "19",
          type: "composite",
          title: "19. DMA 内部部件、工作阶段与总线带宽（6 分）",
          parts: [
            {
              id: "e2_q19_a",
              type: "blanks",
              title: "（1）64 位同步总线 @ 200 MHz，每 4 周期完成一次满宽传送：",
              points: 2,
              items: [
                { id: "e2_q19_1", label: "总线理论带宽 (GB/s，按 10^9 B/s 计)", points: 2, match: "number", tol: 0.01, accept: ["0.4"] }
              ]
            },
            {
              id: "e2_q19_b",
              type: "open",
              title: "（2）列出 DMA 控制器 4 个关键内部寄存器及作用，并简述三阶段工作流程（4 分）",
              points: 4,
              solution: "寄存器：MAR（主存地址）、DAR（设备地址）、WC（传输计数器）、DBR（数据缓冲）、CSR（控制状态）。三阶段：预处理（CPU 初始化并启动）→ 传送（DMA 夺总线搬运并更新地址计数）→ 后处理（发中断通知 CPU 收尾）。",
              rubric: [
                { text: "写出 4 个 DMA 内部寄存器及其作用", points: 2 },
                { text: "写出预处理→传送→后处理三阶段核心动作", points: 2 }
              ]
            }
          ]
        }
      ]
    }
  ]
});
