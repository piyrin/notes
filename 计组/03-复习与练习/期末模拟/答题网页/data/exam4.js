window.EXAM_BANK.push({
  id: "exam4",
  shortTitle: "模拟卷四 (二四五重点)",
  title: "计算机组成原理期末模拟卷四（二四五重点专项压轴卷）",
  subtitle: "10 道单选（20 分）+ 80 分大题；第 1–6 章均有选择与大题，第 7 章仅单选，二四五重点占 72 分。",
  durationMin: 120,
  sections: [
    {
      id: "e4_s1",
      shortTitle: "一、单选 (20分)",
      title: "一、单项选择题（每小题 2 分，共 20 分）",
      questions: [
        {
          id: "e4_q1",
          navLabel: "1",
          type: "mcq",
          points: 2,
          title: "1.（第 7 章）下列关于并行计算架构与编程模型的叙述中，错误的是",
          options: [
            "SPMD（单程序多数据）是运行在 MIMD 硬件上的并行编程模型，不同核心可通过条件分支走不同路径",
            "与 MMX/SSE 等固定宽度多媒体扩展相比，向量指令集支持可变向量长度和跨步访存",
            "GPU 内部配备比多核 CPU 更大容量的 L1/L2/L3 缓存，因此无需多线程切换来掩盖访存延迟",
            "强扩展固定问题规模，弱扩展则使问题规模随处理器核数成比例增大"
          ],
          answer: 2,
          explanation: "GPU 只有很小容量的片上 Cache，靠的是海量硬件线程快速切换隐藏访存延迟。"
        },
        {
          id: "e4_q2",
          navLabel: "2",
          type: "mcq",
          points: 2,
          title: "2.（第 7 章）对比“带 SIMD 的多核 CPU”与“GPU”，下列哪一组特征在 GPU 中均不支持（No），而在多核 CPU 中均支持（Yes）？",
          options: [
            "页级内存保护、64 位访存地址、2:1 单双精度性能比",
            "按需分页（Demand paging）、硬件 Cache 一致性（Cache coherent）、集成标量与 SIMD 处理器",
            "硬件多线程支持、多 SIMD 处理器、SIMD Lane",
            "全局显存访问与线程调度"
          ],
          answer: 1,
          explanation: "对照第七章 CPU vs GPU 对比表，GPU 在按需分页、硬件 Cache 一致性与集成通用标量核三项均为 No。"
        },
        {
          id: "e4_q3",
          navLabel: "3",
          type: "mcq",
          points: 2,
          title: "3.（第 1 章）某程序由四类指令组成：A 类（20%，CPI=1）、B 类（30%，CPI=2）、C 类（40%，CPI=3）、D 类（10%，CPI=5）。若编译器优化把 C 类指令数减半，其余指令条数不变，则新程序的平均 CPI 约为",
          options: ["2.20", "2.38", "2.50", "2.10"],
          answer: 1,
          explanation: "C 类减半后新总指令份额为 0.2+0.3+0.2+0.1=0.8，总周期为 0.2+0.6+0.6+0.5=1.9，新平均 CPI = 1.9 / 0.8 = 2.375 ≈ 2.38。"
        },
        {
          id: "e4_q4",
          navLabel: "4",
          type: "mcq",
          points: 2,
          title: "4.（第 3 章）在 IEEE 754 单精度浮点数格式（1 位符号、8 位阶码偏置 127、23 位尾数）下，编码 `0x80000001` 表示的精确数值为",
          options: ["-2^-126", "-2^-149", "-2^-150", "负无穷 -INF"],
          answer: 1,
          explanation: "阶码全 0 且尾数非 0 为非规格化数，隐藏位为 0，指数为 1 - 127 = -126，尾数最低位权值 2^-23，故为 -2^-149。"
        },
        {
          id: "e4_q5",
          navLabel: "5",
          type: "mcq",
          points: 2,
          title: "5.（第 6 章）下列关于中断与 DMA 两种 I/O 传送方式的说法中，错误的是",
          options: [
            "在中断传送方式下，数据由 CPU 执行中断服务程序从接口数据寄存器搬运至主存",
            "在 DMA 方式下，成批数据由 DMA 控制器直接在主存与外设间搬运，仅在传完后发中断通知 CPU",
            "DMA 预处理阶段仍需由 CPU 设置主存首地址、传输量等控制器参数",
            "DMA 控制器在传送阶段绝不需要申请系统总线使用权"
          ],
          answer: 3,
          explanation: "DMA 在传送阶段必须先向总线仲裁器申请并取得总线使用权，才能直接读写主存。"
        },
        {
          id: "e4_q6",
          navLabel: "6",
          type: "mcq",
          points: 2,
          title: "6.（第 2 章）在标准 RV32 五级流水线（硬连线读取寄存器堆）中，执行指令 `addi x9, x9, -9` 时，在 ID 级硬件实际上会读取哪几个编号的寄存器？",
          options: [
            "仅 9 号寄存器",
            "9 号寄存器和 10 号寄存器",
            "9 号寄存器和 22 号寄存器",
            "9 号寄存器和 23 号寄存器"
          ],
          answer: 3,
          explanation: "`-9` 的 12 位补码为 `0xFF7 = 1111111_10111₂`，ID 级硬连线读 `inst[19:15] = 9` 与 `inst[24:20] = 10111₂ = 23`。"
        },
        {
          id: "e4_q7",
          navLabel: "7",
          type: "mcq",
          points: 2,
          title: "7.（第 4 章）在基本五级流水线中，即使加入了完整前递通路（EX→EX 与 MEM→EX），下列哪种情况依然必须插入至少 1 个周期的硬件气泡（stall）？",
          options: [
            "`add x5, x6, x7` 紧接着 `sub x8, x5, x9`",
            "`add x5, x6, x7` 间隔一条无关指令后再执行 `sub x8, x5, x9`",
            "`lw x5, 0(x6)` 紧接着 `add x8, x5, x9`",
            "`lw x5, 0(x6)` 间隔一条无关指令后再执行 `add x8, x5, x9`"
          ],
          answer: 2,
          explanation: "`lw` 在 MEM 级末尾才读出数据，紧邻其后的 `add` 在 EX 级就需要该值，形成 Load-Use 冒险，必须停顿 1 周期。"
        },
        {
          id: "e4_q8",
          navLabel: "8",
          type: "mcq",
          points: 2,
          title: "8.（第 5 章）若某计算机主存地址为 32 位，按字节编址；直接映射 Cache 的数据区容量为 64 KB，主存块大小为 64 B，采用写直达（Write Through）策略（不设脏位）。则每个 Cache 行所需的最少位数是",
          options: ["528 位", "529 位", "530 位", "545 位"],
          answer: 1,
          explanation: "64KB / 64B = 1024 行（Index 10b, Offset 6b, Tag 16b），每行总位数 = 1(Valid) + 16(Tag) + 512(Data) = 529 位。"
        },
        {
          id: "e4_q9",
          navLabel: "9",
          type: "mcq",
          points: 2,
          title: "9.（第 7 章）在消息传递多处理器（如分布式集群）与共享存储多处理器（SMP）之间进行对比时，下列说法正确的是",
          options: [
            "消息传递多处理器的所有节点通过硬件共享同一个统一物理地址空间",
            "在消息传递归约求和中，`send()` 和 `receive()` 操作本身就已经包含了同步语义",
            "松耦合集群与 SMP 相比，具有极高的处理器-内存互连带宽和极低的系统管理开销",
            "SMP 中的各处理器通常运行完全独立互不共享内存的操作系统"
          ],
          answer: 1,
          explanation: "消息传递多处理器各节点拥有私有物理地址空间和独立 OS，`send()`/`receive()` 本身自带同步语义；集群的主要问题是互连带宽低与管理成本高。"
        },
        {
          id: "e4_q10",
          navLabel: "10",
          type: "mcq",
          points: 2,
          title: "10.（第 5 章）在配备 TLB 和物理地址索引（PIPT）数据 Cache 的虚拟存储系统中，当一条 `lw` 指令执行地址转换时，下列哪一种情形是可能发生的？",
          options: [
            "TLB 命中但数据 Cache 缺失（TLB Hit + Cache Miss）",
            "TLB 命中后，必定导致该次访存触发缺页中断",
            "页表 `Valid=0` 时直接返回正确的物理页内容而不触发异常",
            "增大页面大小一定会增大单进程线性页表的表项总数"
          ],
          answer: 0,
          explanation: "TLB 仅缓存虚拟页号到物理页号的映射，TLB 命中后得到的物理地址所对应的内存块可能尚未调入数据 Cache，故可能发生 TLB Hit + Cache Miss。"
        }
      ]
    },
    {
      id: "e4_s2",
      shortTitle: "二、性能计算 (5分)",
      title: "二、性能计算（第 1 章，共 5 分）",
      questions: [
        {
          id: "e4_q11",
          navLabel: "11",
          type: "composite",
          title: "11. 任务四步骤占比 `15%、20%、25%、40%`；`S1` 不可优，`S2` 加速 4 倍、`S3` 加速 5 倍、`S4` 加速 2 倍（5 分）",
          parts: [
            {
              id: "e4_q11_a",
              type: "blanks",
              title: "（1）计算优化后时间占比与总体加速比",
              points: 3,
              items: [
                { id: "e4_q11_1", label: "优化后执行时间占原时间比例", points: 1, match: "number", tol: 0.005, accept: ["0.45"] },
                { id: "e4_q11_2", label: "总体加速比（保留两位小数）", points: 2, match: "number", tol: 0.02, accept: ["2.22"] }
              ],
              explanation: "T' = 0.15 + 0.20/4 + 0.25/5 + 0.40/2 = 0.45，总加速比 = 1 / 0.45 ≈ 2.22 倍。"
            },
            {
              id: "e4_q11_b",
              type: "open",
              title: "（2）结合 Amdahl 定律简析总体加速比受限的原因",
              points: 2,
              solution: "根据 Amdahl 定律，总体加速比受限于不可优化部分（S1 占 15%）和高占比但加速有限部分（S4 原占 40%，仅加速 2 倍后仍占原时间 20%），两者共同留下了 0.35 的时间瓶颈，因此总加速比仅约 2.22 倍。",
              rubric: [
                { text: "结合 Amdahl 定律指明未优化 S1(15%) 与高占比低加速 S4(40%→20%) 限制了总体加速比", points: 2 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e4_s3",
      shortTitle: "三、数据表示 (6分)",
      title: "三、数据表示与运算（第 3 章，共 6 分）",
      questions: [
        {
          id: "e4_q12",
          navLabel: "12",
          type: "composite",
          title: "12. 累加 f(n)=Σ(2^i) 的整型函数 f1(unsigned n) 与全改 IEEE 754 单精度 float 的 f2(unsigned n)（6 分）",
          parts: [
            {
              id: "e4_q12_a",
              type: "blanks",
              title: "（1）返回结果与极限判定",
              points: 4,
              items: [
                { id: "e4_q12_1", label: "f1(24) 的精确整数返回值", points: 1, match: "number", tol: 0, accept: ["33554431"] },
                { id: "e4_q12_2", label: "f2(24) 的单精度浮点返回值（整数形式）", points: 1, match: "number", tol: 0, accept: ["33554432"] },
                { id: "e4_q12_3", label: "机器数 0xFF800000 对应的浮点数值（填 -INF 等）", points: 1, match: "alias", accept: ["-INF", "-∞", "负无穷"] },
                { id: "e4_q12_4", label: "使 f2(n) 不溢出的最大整数 n", points: 1, match: "number", tol: 0, accept: ["126"] }
              ],
              explanation: "f1(24)=2^25-1=33554431；float 尾数仅 24 位有效精度，f2(24) 向偶数舍入进位为 2^25=33554432；0xFF800000 为 -INF；n=126 时和为 2^127 不溢，n=127 达 2^128 溢出。"
            },
            {
              id: "e4_q12_b",
              type: "open",
              title: "（2）简要解释为什么 f1(24) 与 f2(24) 的返回值不相等",
              points: 2,
              solution: "单精度 float 含隐含 1 共 24 位有效精度；在 i=24 时累加 (2^24-1) + 2^24 = 2^25 - 1 需 25 个有效位，丢弃最低位时因前一位为 1（奇数），按向最近偶数舍入规则进位变成 2^25 = 33554432。",
              rubric: [
                { text: "指明单精度 24 位有效精度限制及 i=24 时按最近偶数舍入向上进位成 2^25", points: 2 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e4_s4",
      shortTitle: "四、二章汇编 (14分)",
      title: "四、【第二章重点】RISC-V 汇编综合：递归栈帧、编解码与原子同步（14 分）",
      questions: [
        {
          id: "e4_q13",
          navLabel: "13",
          type: "composite",
          title: "13. 递归函数 `G(n)`、栈追踪与动态指令数（8 分）",
          stem: [
            { type: "p", text: "下列 RV32 递归函数 `G(n)` 的输入参数与返回值均存放在 `a0` 中（n >= 0），所有空位仅允许填入单条基础 RISC-V 指令（不得使用 `mv/j/ret` 等伪指令）：" },
            {
              type: "code",
              text: "G:\n    beq  a0, zero, base\n    addi sp, sp, -16\n    ________________         # [1] 保存 ra 到 12(sp)\n    ________________         # [2] 保存参数 a0 到 8(sp)\n    addi a0, a0, -1\n    ________________         # [3] 递归调用 G，使用 ra 保存返回地址\n    lw   t0, 8(sp)\n    slli t1, t0, 1\n    add  t0, t1, t0\n    addi t0, t0, -1\n    add  a0, a0, t0\n    lw   ra, 12(sp)\n    ________________         # [4] 释放当前 16 字节栈帧\n    jalr zero, 0(ra)\nbase:\n    addi a0, zero, 2\n    jalr zero, 0(ra)"
            }
          ],
          parts: [
            {
              id: "e4_q13_a",
              type: "blanks",
              title: "（1）补齐 [1]–[4] 四个空位的基础指令",
              points: 2,
              items: [
                { id: "e4_q13_b1", label: "[1] 保存 ra", points: 0.5, match: "code", accept: ["sw ra, 12(sp)", "sw x1, 12(x2)"] },
                { id: "e4_q13_b2", label: "[2] 保存 a0", points: 0.5, match: "code", accept: ["sw a0, 8(sp)", "sw x10, 8(x2)"] },
                { id: "e4_q13_b3", label: "[3] 递归调用 G", points: 0.5, match: "code", accept: ["jal ra, G", "jal x1, G"] },
                { id: "e4_q13_b4", label: "[4] 释放栈帧", points: 0.5, match: "code", accept: ["addi sp, sp, 16", "addi x2, x2, 16"] }
              ],
              explanation: "注意保存参数在 `8(sp)`、`ra` 在 `12(sp)`；不得使用伪指令 `call`。"
            },
            {
              id: "e4_q13_b",
              type: "open",
              isCode: true,
              title: "（2）写出等价 C 函数 `int G(int n)` 并计算 `G(3)`",
              points: 2,
              placeholder: "写出等价 C 函数并给出 G(3) 结果...",
              solution: [{ type: "code", text: "int G(int n) {\n    if (n == 0) return 2;\n    return G(n - 1) + 3 * n - 1;\n}\n// G(0)=2, G(1)=4, G(2)=9, G(3)=17" }],
              rubric: [
                { text: "正确写出基础情况 `n == 0` 返回 2 与递归关系 `G(n-1) + 3*n - 1`", points: 1 },
                { text: "算出 `G(3) = 17`", points: 1 }
              ]
            },
            {
              id: "e4_q13_c",
              type: "blanks",
              title: "（3）栈帧追踪：入口 `sp = 0x7FFFF000`、`ra = 0x00400200`，指令 [3] 位于 `0x00001024`。第二次进入 `G`（`n=2`）刚执行完 [1] 和 [2] 时：",
              points: 2.5,
              items: [
                { id: "e4_q13_c1", label: "当前 sp 值（十六进制）", points: 1, match: "hex", accept: ["0x7FFFEFE0"] },
                { id: "e4_q13_c2", label: "内存字 0x7FFFEFFC 内容", points: 0.75, match: "hex", accept: ["0x00400200"] },
                { id: "e4_q13_c3", label: "内存字 0x7FFFEFE8 内容", points: 0.75, match: "hex", accept: ["0x00000002", "2"] }
              ],
              explanation: "第 1 层 `sp=0x7FFFEFF0`，`0x7FFFEFFC` 即第 1 层 `12(sp)` 存调用者 `ra=0x00400200`；第 2 层 `sp=0x7FFFEFE0`，`0x7FFFEFE8` 即第 2 层 `8(sp)` 存参数 `2`。"
            },
            {
              id: "e4_q13_d",
              type: "blanks",
              title: "（4）动态指令数统计：",
              points: 1.5,
              items: [
                { id: "e4_q13_d1", label: "调用 G(3) 共执行的动态指令条数", points: 1.5, match: "number", tol: 0, accept: ["45"] }
              ],
              explanation: "每次非基础调用（n=3,2,1 共 3 次）各执行 14 条，基础情况（n=0）执行 3 条，总计 3×14 + 3 = 45 条。"
            }
          ]
        },
        {
          id: "e4_q14",
          navLabel: "14",
          type: "blanks",
          points: 3,
          title: "14. 机器码编解码与跳转范围（已知：`jal` op=`1101111`；`lw` op=`0000011`, f3=`010`）",
          items: [
            { id: "e4_q14_1", label: "编码 `jal x1, -24` 为 32 位十六进制机器码", points: 1, match: "hex", accept: ["0xfe9ff0ef"] },
            { id: "e4_q14_2", label: "反汇编 `0xff052603`（写成基础指令）", points: 1, match: "code", accept: ["lw x12, -16(x10)", "lw a2, -16(a0)"] },
            { id: "e4_q14_3", label: "PC=0x40000000 时 `beq` 最小可达目标地址", points: 0.5, match: "hex", accept: ["0x3FFFF000"] },
            { id: "e4_q14_4", label: "PC=0x40000000 时 `beq` 最大可达目标地址", points: 0.5, match: "hex", accept: ["0x40000FFE"] }
          ],
          explanation: "1) `jal x1,-24` → `0xfe9ff0ef`；2) `0xff052603` → `lw x12,-16(x10)`；3) `beq` 范围 [-0x1000, +0xFFE]。"
        },
        {
          id: "e4_q15",
          navLabel: "15",
          type: "open",
          isCode: true,
          points: 3,
          title: "15. 编写 RV32 汇编函数 `set_min(int *ptr, int x)`（`a0 = ptr`, `a1 = x`）：利用 `lr.w` 与 `sc.w` 实现原子操作 `if (x < *ptr) *ptr = x;`",
          placeholder: "写出 set_min 汇编代码...",
          solution: [{ type: "code", text: "set_min:\n    lr.w t0, (a0)\n    bge  a1, t0, done      # 若 x >= *ptr 直接退出\n    sc.w t1, a1, (a0)\n    bne  t1, x0, set_min   # sc.w 失败则重试\ndone:\n    jalr zero, 0(ra)" }],
          rubric: [
            { text: "使用 `lr.w` 加载共享变量旧值", points: 1 },
            { text: "当 `x >= *ptr` 时跳过 `sc.w` 直接返回", points: 0.5 },
            { text: "使用 `sc.w` 写入 `x` 并检测状态寄存器非 0 时循环重试", points: 1.5 }
          ]
        }
      ]
    },
    {
      id: "e4_s5",
      shortTitle: "五、单周期 (16分)",
      title: "五、【第四章重点 A】单周期 CPU：逐线追踪、关键路径、故障与新指令（16 分）",
      questions: [
        {
          id: "e4_q16",
          navLabel: "16",
          type: "composite",
          title: "16. `addi x10, x5, -8`（`0xff828513`）逐线追踪与单元输出状态（5 分）",
          stem: "约定基本单周期 RV32 通路：`ImmGen` 输出完整 32 位符号扩展值；`ALUOp` 为 `00`=加、`01`=分支减、`10`=由 `funct` 决定；`ALUSrc`：0 选 `ReadData2`，1 选 `ImmGen`；`MemtoReg`：0 选 ALU 结果，1 选 DM 读数据。当前 `PC = 0x3000`，`R[x5] = 20`。",
          parts: [
            {
              id: "e4_q16_a",
              type: "blanks",
              title: "（1）寄存器端口、数据线与 7 位控制信号",
              points: 3.5,
              items: [
                { id: "e4_q16_1", label: "ReadAddr1（5位二进制）", points: 0.3, match: "binary", accept: ["00101"] },
                { id: "e4_q16_2", label: "ReadAddr2（5位二进制）", points: 0.3, match: "binary", accept: ["11000"] },
                { id: "e4_q16_3", label: "WriteAddr（5位二进制）", points: 0.3, match: "binary", accept: ["01010"] },
                { id: "e4_q16_4", label: "ImmGen 输出（32位十六进制）", points: 0.5, match: "hex", accept: ["0xFFFFFFF8"] },
                { id: "e4_q16_5", label: "ALU 结果（十进制）", points: 0.5, match: "number", tol: 0, accept: ["12"] },
                { id: "e4_q16_6", label: "新 PC 值（十六进制）", points: 0.6, match: "hex", accept: ["0x3004"] },
                { id: "e4_q16_7", label: "控制信号 (Branch,MemRead,MemtoReg,ALUOp,MemWrite,ALUSrc,RegWrite) 连续写8位如 00010011", points: 1, match: "binary", accept: ["00010011"] }
              ],
              explanation: "`addi` 的 `ALUOp` 必须是 `10`（不是 `00`），因此 `(0,0,0,10,0,1,1)` 连写为 `00010011`。"
            },
            {
              id: "e4_q16_b",
              type: "blanks",
              title: "（2）功能单元输出状态（选项：A.Registers / B.ALU / C.Data memory / D.ImmGen / E.ALUSrc MUX / F.MemtoReg MUX / G.无）：",
              points: 1.5,
              items: [
                { id: "e4_q16_b1", label: "完全不产生输出的单元", points: 0.75, match: "set", accept: ["G"] },
                { id: "e4_q16_b2", label: "产生输出但未被用到的单元", points: 0.75, match: "set", accept: ["C"] }
              ],
              explanation: "单周期组合逻辑下所有单元均有输出信号，选 G；`Data memory` 输出未被 `MemtoReg MUX` 选中（C）。"
            }
          ]
        },
        {
          id: "e4_q17",
          navLabel: "17",
          type: "composite",
          title: "17. 单周期关键路径与 Stuck-at 故障诊断（6 分）",
          stem: [
            {
              type: "table",
              headers: ["I-Mem/D-Mem", "Reg Files(读)", "Mux", "ALU", "Single gate", "PC RegRead", "RegSetup", "ImmGen", "Control"],
              rows: [["200 ps", "120 ps", "20 ps", "180 ps", "10 ps", "20 ps", "15 ps", "40 ps", "40 ps"]]
            }
          ],
          parts: [
            {
              id: "e4_q17_a",
              type: "blanks",
              title: "（1）五类指令关键路径延迟与最小时钟周期（单位 ps）",
              points: 4,
              items: [
                { id: "e4_q17_1", label: "R 型延迟 (ps)", points: 0.6, match: "number", tol: 0, accept: ["575"] },
                { id: "e4_q17_2", label: "I 型(非 load)延迟 (ps)", points: 0.8, match: "number", tol: 0, accept: ["555"] },
                { id: "e4_q17_3", label: "lw 延迟 (ps)", points: 0.8, match: "number", tol: 0, accept: ["755"] },
                { id: "e4_q17_4", label: "sw 延迟 (ps)", points: 0.6, match: "number", tol: 0, accept: ["720"] },
                { id: "e4_q17_5", label: "beq 延迟 (ps)", points: 0.6, match: "number", tol: 0, accept: ["585"] },
                { id: "e4_q17_6", label: "CPU 最小时钟周期 (ps)", points: 0.6, match: "number", tol: 0, accept: ["755"] }
              ],
              explanation: "`ImmGen(40)+MUX(20)=60 < RF(120)`，故 I型/lw/sw 的关键路径由 rs1 直入 ALU 决定；R型与 beq 则需等待 rs2 经 RF→ALUSrc MUX→ALU。"
            },
            {
              id: "e4_q17_b",
              type: "blanks",
              title: "（2）Stuck-at 故障（从 `add, addi, lw, sw, beq` 中选出出错指令，以逗号隔开）：",
              points: 2,
              items: [
                { id: "e4_q17_b1", label: "RegWrite 恒为 0 时出错指令", points: 1, match: "alias", accept: ["add, addi, lw", "add,addi,lw", "add addi lw"] },
                { id: "e4_q17_b2", label: "Branch 恒为 1 时可能出错指令", points: 1, match: "alias", accept: ["add, addi, lw, sw", "add,addi,lw,sw", "add addi lw sw"] }
              ],
              explanation: "`RegWrite=0` 使所有写寄存器的指令失效；`Branch=1` 时，一旦 ALU 结果恰好为 0 置起 `Zero=1`，`add/addi/lw/sw` 都会误触发跳转。"
            }
          ]
        },
        {
          id: "e4_q18",
          navLabel: "18",
          type: "open",
          points: 5,
          title: "18. 新增条件传送指令 `cmovz rd, rs1, rs2`（语义：`if (Reg[rs2] == 0) Reg[rd] = Reg[rs1]; else 不修改寄存器`）。请说明复用主 ALU 检测 `Reg[rs2] == 0` 所需的数据通路改造，以及控制信号 `(Branch, MemRead, MemWrite, ALUSrc)` 和 `RegWrite` 的条件表达式。",
          placeholder: "分点作答：（1）数据通路新增 MUX 与连线；（2）控制信号与 RegWrite 条件...",
          solution: "1）在 ALU 第一输入端前加 2选1 MUX（`cmovz` 时选常数 0，B 口 `ALUSrc=0` 选 `ReadData2` 即 `Reg[rs2]`，配合 `ALUOp=01` 用 `Zero` 标志判零）；在 RF `WriteData` 前加 MUX 接入 `ReadData1`（`Reg[rs1]`）。\n2）`Branch=0, MemRead=0, MemWrite=0, ALUSrc=0`；`isCmovz == 1` 时 `RegWrite = Zero`（仅 `Reg[rs2] == 0` 时写入）。",
          rubric: [
            { text: "ALU 输入端改造，使其能够利用 Zero 标志判断 `Reg[rs2] == 0`", points: 1.5 },
            { text: "RF WriteData 通路新增选择 `ReadData1`（`Reg[rs1]`）", points: 1.5 },
            { text: "正确写出 `Branch=0, MemRead=0, MemWrite=0, ALUSrc=0`", points: 1 },
            { text: "正确写出 `RegWrite` 条件依赖于 `Zero`（仅 `Reg[rs2] == 0` 时为 1）", points: 1 }
          ]
        }
      ]
    },
    {
      id: "e4_s6",
      shortTitle: "六、流水线 (16分)",
      title: "六、【第四章重点 B】五级流水线综合：时空图、前递编码、重排与预测（16 分）",
      questions: [
        {
          id: "e4_q19",
          navLabel: "19",
          type: "composite",
          title: "19. 综合流水线时空图与逐周期 `ForwardA / ForwardB`（8 分）",
          stem: [
            { type: "p", text: "支持完整前递（EX→EX 与 MEM→EX）、Load-Use 停顿检测及 ID 级分支判断与冲刷（RF 前半写后半读，无延迟槽），假设 `R[x15] == R[x16]`：" },
            {
              type: "code",
              text: "I1: lw   x8, 4(x10)\nI2: sub  x9, x11, x8\nI3: add  x12, x9, x13\nI4: and  x14, x12, x9\nI5: beq  x15, x16, L_END\nI6: or   x17, x1, x2          # 紧跟 beq 之后的顺序指令\n...\nL_END:\nI7: addi x18, x0, 7           # 跳转目标指令"
            }
          ],
          parts: [
            {
              id: "e4_q19_a",
              type: "open",
              isCode: true,
              title: "（1）画出从 `CC1` 到 `I7` 完成 `WB` 的完整流水线时空图（停顿标 `STALL`，冲刷标 `FLUSH`）",
              points: 4,
              placeholder: "按 CC1..CC12 列出 I1–I7 各周期所在流水级...",
              solution: [{ type: "code", text: "I1: IF  ID  EX  MEM WB\nI2:     IF  ID  STALL EX  MEM WB\nI3:         IF  STALL ID  EX  MEM WB\nI4:                   IF  ID  EX  MEM WB\nI5:                       IF  ID  EX  MEM WB\nI6:                           IF(FLUSH)\nI7:                               IF  ID  EX  MEM WB  (CC12完成)" }],
              rubric: [
                { text: "正确标出 `I2` 在 CC4 插入 1 个 Load-Use 停顿气泡（`I3` 同步在 IF 停 1 拍）", points: 1.5 },
                { text: "正确标出 `I5` 在 CC7 的 ID 级判定跳转并冲刷 CC7 取指的 `I6`", points: 1.5 },
                { text: "`I1–I7` 其余所有周期位置准确，无多余气泡", points: 1 }
              ]
            },
            {
              id: "e4_q19_b",
              type: "blanks",
              title: "（2）结束周期与前递编码（`00`=ID/EX, `10`=EX/MEM, `01`=MEM/WB；连续写 4 位如 `0001` 表示 `ForwardA=00, ForwardB=01`）：",
              points: 4,
              items: [
                { id: "e4_q19_b1", label: "I7 完成 WB 是在第几周期（填数字）", points: 1, match: "number", tol: 0, accept: ["12"] },
                { id: "e4_q19_b2", label: "I2 在 EX 级（CC5）的 ForwardA,ForwardB", points: 1, match: "binary", accept: ["0001"] },
                { id: "e4_q19_b3", label: "I3 在 EX 级（CC6）的 ForwardA,ForwardB", points: 1, match: "binary", accept: ["1000"] },
                { id: "e4_q19_b4", label: "I4 在 EX 级（CC7）的 ForwardA,ForwardB", points: 1, match: "binary", accept: ["1001"] }
              ],
              explanation: "CC5：`x8` 是 `I2` 的 `rs2` 从 `MEM/WB` 前递 → `0001`；CC6：`x9` 是 `I3` 的 `rs1` 从 `EX/MEM` 前递 → `1000`；CC7：`I4` 的 `rs1(x12)` 来自 `EX/MEM`、`rs2(x9)` 来自 `MEM/WB` → `1001`。"
            }
          ]
        },
        {
          id: "e4_q20",
          navLabel: "20",
          type: "composite",
          title: "20. 无前递插 `NOP` vs 有前递重排（4 分）",
          stem: [{ type: "code", text: "lw   x5, 0(x10)\naddi x5, x5, 4\nsw   x5, 0(x10)\nlw   x6, 4(x10)\naddi x6, x6, 8\nsw   x6, 4(x10)" }],
          parts: [
            {
              id: "e4_q20_a",
              type: "blanks",
              title: "（1）无前递/无冒险检测（仅 RF 前半写后半读）、不重排时：",
              points: 1.5,
              items: [
                { id: "e4_q20_1", label: "最少需要插入多少条 NOP", points: 1.5, match: "number", tol: 0, accept: ["8"] }
              ],
              explanation: "共有 4 处相邻 RAW 相关，每处插入 2 条 NOP，共 8 条。"
            },
            {
              id: "e4_q20_b",
              type: "open",
              isCode: true,
              title: "（2）支持完整前递与 Load-Use 检测下，重排指令序列使气泡降为 0",
              points: 2.5,
              placeholder: "写出重排后的 6 条指令...",
              solution: [{ type: "code", text: "lw   x5, 0(x10)\nlw   x6, 4(x10)\naddi x5, x5, 4\naddi x6, x6, 8\nsw   x5, 0(x10)\nsw   x6, 4(x10)" }],
              rubric: [
                { text: "正确将两条独立的 `lw` 相邻排在前面，隔开 `lw` 与对应的 `addi`", points: 1.5 },
                { text: "保持程序语义完全不变且无多余 Load-Use 停顿", points: 1 }
              ]
            }
          ]
        },
        {
          id: "e4_q21",
          navLabel: "21",
          type: "blanks",
          points: 4,
          title: "21. 2 位饱和分支预测器：循环分支重复序列 `T, T, NT, T`，初始状态为强不跳（`00`）。",
          items: [
            { id: "e4_q21_1", label: "第 1 轮（前 4 次）预测准确率（%）", points: 1, match: "percent", accept: ["0", "0%"] },
            { id: "e4_q21_2", label: "进入稳态后每轮的预测准确率（%）", points: 1.5, match: "percent", accept: ["75", "75%"] },
            { id: "e4_q21_3", label: "若该分支占 25%，每次误预测罚 2 周期，稳态额外 CPI", points: 1.5, match: "number", tol: 0.005, accept: ["0.125"] }
          ],
          explanation: "第 1 轮命中 0/4=0%。第 3 轮起稳定在 `11(ST)`：仅 NT 误预测 1 次，命中 3/4=75%。额外 CPI = 0.25 × 0.25 × 2 = 0.125。"
        }
      ]
    },
    {
      id: "e4_s7",
      shortTitle: "七、存储层次 (18分)",
      title: "七、【第五章重点】Cache 开销、全链路追踪与软件 TLB 重填（18 分）",
      questions: [
        {
          id: "e4_q22",
          navLabel: "22",
          type: "blanks",
          points: 3,
          title: "22. 32 位字节寻址机器，16 KiB、2 路组相联、写回（Write-back）数据 Cache，块大小 64 B，每组 1 位 LRU。",
          items: [
            { id: "e4_q22_1", label: "Offset 位数", points: 0.5, match: "number", tol: 0, accept: ["6"] },
            { id: "e4_q22_2", label: "Index 位数", points: 0.5, match: "number", tol: 0, accept: ["7"] },
            { id: "e4_q22_3", label: "Tag 位数", points: 0.5, match: "number", tol: 0, accept: ["19"] },
            { id: "e4_q22_4", label: "总组数", points: 0.5, match: "number", tol: 0, accept: ["128"] },
            { id: "e4_q22_5", label: "Cache 总存储位数（含数据/Tag/Valid/Dirty/LRU）", points: 1, match: "number", tol: 0, accept: ["136576"] }
          ],
          explanation: "256 块/2 路=128 组；每块 64×8 + 19 + 1(Valid) + 1(Dirty) = 533 bit；总位数 = 256×533 + 128×1 = 136576 bits。"
        },
        {
          id: "e4_q23",
          navLabel: "23",
          type: "blanks",
          points: 3,
          title: "23. 基础 CPI=1.0，35% 为数据访存指令（平均 1.35 次访存/指令）；L1 命中 1 周期、失效率 5%；L2 命中 10 周期、局部失效率 20%；主存 150 周期。",
          items: [
            { id: "e4_q23_1", label: "系统 AMAT（时钟周期）", points: 1.5, match: "number", tol: 0.02, accept: ["3", "3.0"] },
            { id: "e4_q23_2", label: "处理器总 CPI", points: 1.5, match: "number", tol: 0.02, accept: ["3.7", "3.70"] }
          ],
          explanation: "AMAT = 1 + 0.05 × (10 + 0.20 × 150) = 3.0 周期；总 CPI = 1.0 + 1.35 × (3.0 - 1) = 3.70。"
        },
        {
          id: "e4_q24",
          navLabel: "24",
          type: "composite",
          title: "24. `int A[64][64]`（4 B/元素，行优先，64 B 对齐）在 4 KiB 直接映射、64 B 块数据 Cache 上只读遍历（3 分）",
          parts: [
            {
              id: "e4_q24_a",
              type: "blanks",
              title: "（1）计算两种遍历的缺失率",
              points: 2,
              items: [
                { id: "e4_q24_1", label: "按行优先遍历缺失率（%）", points: 1, match: "percent", accept: ["6.25", "6.25%"] },
                { id: "e4_q24_2", label: "按列优先遍历缺失率（%）", points: 1, match: "percent", accept: ["100", "100%"] }
              ]
            },
            {
              id: "e4_q24_b",
              type: "open",
              title: "（2）结合数组行宽与 Cache 容量解释按列遍历的缺失原因",
              points: 1,
              placeholder: "说明每行字节数、步长与组冲突淘汰过程...",
              solution: "数组每行占 64×4=256 B（4 块），全数组 16 KiB 是 4 KiB Cache（64 块）的 4 倍。沿同列访问时每 16 行（4 KiB）就回绕覆盖同组块，切到下一列前旧块均已被淘汰，造成 100% 缺失。",
              rubric: [
                { text: "算出每行 256 B 或总容量 16 KiB > 4 KiB Cache，指出每 16 行发生回绕冲突覆盖", points: 1 }
              ]
            }
          ]
        },
        {
          id: "e4_q25",
          navLabel: "25",
          type: "composite",
          title: "25. 16 位 VA → 14 位 PA → 512 B 直接映射物理 Cache 全链路追踪（6 分）",
          stem: "页面大小 **256 B**；4 项全相联 LRU TLB 初始（MRU→LRU）：`0x03→0x14, 0x07→0x0A, 0x02→0x1E, 0x09→0x06`；页表有效项：`VPN 0x0C → PPN 0x15`、`VPN 0x0E → 无效(磁盘)`；Cache 为 512 B 直接映射、16 B 块（Offset[3:0], Index[8:4], Tag[13:9]，初态空）。",
          parts: [
            {
              id: "e4_q25_a",
              type: "table",
              title: "（1）依次读 `0x0248`、`0x0C54`、`0x0C58`，补全全链路表（Tag/PPN/PA/VPN/VPO 填十六进制，Index/Offset 填十进制，命中填 Yes/No）",
              points: 4.5,
              columns: ["VA", "VPN", "VPO", "TLB命中", "PPN", "PA", "Cache Tag", "Index", "Offset", "Cache命中"],
              rows: [
                {
                  cells: [
                    "0x0248",
                    { input: true, id: "t1_vpn", points: 0.1, match: "hex", accept: ["0x02", "2"] },
                    { input: true, id: "t1_vpo", points: 0.1, match: "hex", accept: ["0x48", "48"] },
                    { input: true, id: "t1_tlb", points: 0.15, match: "alias", accept: ["Yes", "是", "hit"] },
                    { input: true, id: "t1_ppn", points: 0.15, match: "hex", accept: ["0x1E", "1E"] },
                    { input: true, id: "t1_pa", points: 0.3, match: "hex", accept: ["0x1E48"] },
                    { input: true, id: "t1_tag", points: 0.2, match: "hex", accept: ["0x0F", "F"] },
                    { input: true, id: "t1_idx", points: 0.15, match: "number", tol: 0, accept: ["4"] },
                    { input: true, id: "t1_off", points: 0.15, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "t1_hit", points: 0.2, match: "alias", accept: ["No", "否", "miss"] }
                  ]
                },
                {
                  cells: [
                    "0x0C54",
                    { input: true, id: "t2_vpn", points: 0.1, match: "hex", accept: ["0x0C", "C"] },
                    { input: true, id: "t2_vpo", points: 0.1, match: "hex", accept: ["0x54", "54"] },
                    { input: true, id: "t2_tlb", points: 0.15, match: "alias", accept: ["No", "否", "miss"] },
                    { input: true, id: "t2_ppn", points: 0.15, match: "hex", accept: ["0x15", "15"] },
                    { input: true, id: "t2_pa", points: 0.3, match: "hex", accept: ["0x1554"] },
                    { input: true, id: "t2_tag", points: 0.2, match: "hex", accept: ["0x0A", "A"] },
                    { input: true, id: "t2_idx", points: 0.15, match: "number", tol: 0, accept: ["21"] },
                    { input: true, id: "t2_off", points: 0.15, match: "number", tol: 0, accept: ["4"] },
                    { input: true, id: "t2_hit", points: 0.2, match: "alias", accept: ["No", "否", "miss"] }
                  ]
                },
                {
                  cells: [
                    "0x0C58",
                    { input: true, id: "t3_vpn", points: 0.1, match: "hex", accept: ["0x0C", "C"] },
                    { input: true, id: "t3_vpo", points: 0.1, match: "hex", accept: ["0x58", "58"] },
                    { input: true, id: "t3_tlb", points: 0.15, match: "alias", accept: ["Yes", "是", "hit"] },
                    { input: true, id: "t3_ppn", points: 0.15, match: "hex", accept: ["0x15", "15"] },
                    { input: true, id: "t3_pa", points: 0.3, match: "hex", accept: ["0x1558"] },
                    { input: true, id: "t3_tag", points: 0.2, match: "hex", accept: ["0x0A", "A"] },
                    { input: true, id: "t3_idx", points: 0.15, match: "number", tol: 0, accept: ["21"] },
                    { input: true, id: "t3_off", points: 0.15, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "t3_hit", points: 0.2, match: "alias", accept: ["Yes", "是", "hit"] }
                  ]
                }
              ],
              explanation: "1) `0x0248` 命中 TLB 后将 `0x02` 置为 MRU；2) `0x0C54` 查页表淘汰 LRU `0x09`，序列变为 `[0x0C,0x02,0x03,0x07]`；3) `0x0C58` 与 `0x0C54` 同块直接 Cache Hit。"
            },
            {
              id: "e4_q25_b",
              type: "blanks",
              title: "（2）紧接着访问虚拟地址 `0x0E10`：",
              points: 1.5,
              items: [
                { id: "e4_q25_b1", label: "触发的异常类型", points: 0.75, match: "alias", accept: ["缺页异常", "缺页中断", "缺页", "Page Fault"] },
                { id: "e4_q25_b2", label: "更新 TLB 时被淘汰的 VPN（十六进制）", points: 0.75, match: "hex", accept: ["0x07", "7"] }
              ]
            }
          ]
        },
        {
          id: "e4_q26",
          navLabel: "26",
          type: "blanks",
          points: 3,
          title: "26. 软件 TLB 重填（UPTB）与 TLB 缺失 CPI：24 位 VA、20 位 PA、256 B 页、4 B PTE，`UPTB = 0x010000`。TLB 存有 `VPN 0x0100 → PPN 0x0E2`，用户页表 `PA 0x0E208 (VA 0x010008)` 存 `PPN = 0x0B5`。访问虚址 `0x00248`（TLB Miss）：",
          items: [
            { id: "e4_q26_1", label: "（1）0x00248 的 VPN（十六进制）", points: 0.4, match: "hex", accept: ["0x0002", "2"] },
            { id: "e4_q26_2", label: "（1）对应 PTE 的虚拟地址（UPTB+4*(MA>>8)，十六进制）", points: 0.4, match: "hex", accept: ["0x010008"] },
            { id: "e4_q26_3", label: "（1）对应 PTE 的物理地址（十六进制）", points: 0.4, match: "hex", accept: ["0x0E208"] },
            { id: "e4_q26_4", label: "（1）0x00248 的最终物理地址（十六进制）", points: 0.4, match: "hex", accept: ["0x0B548"] },
            { id: "e4_q26_5", label: "（2）若无虚存 CPI=1.8，每千条指令 15 次 ITLB 缺 + 25 次 DTLB 缺（每次 15 周期），求新 CPI", points: 1.4, match: "number", tol: 0.01, accept: ["2.4"] }
          ],
          explanation: "PTE VA = 0x010000 + 4×2 = 0x010008；0x010008 命中 TLB 得 PPN=0x0E2 → PTE PA=0x0E208；查得 PPN=0x0B5 → PA=0x0B548。CPI_new = 1.8 + 0.04×15 = 2.4。"
        }
      ]
    },
    {
      id: "e4_s8",
      shortTitle: "八、I/O总线 (5分)",
      title: "八、输入输出系统（第 6 章，共 5 分）",
      questions: [
        {
          id: "e4_q27",
          navLabel: "27",
          type: "composite",
          title: "27. 同步总线带宽与非嵌套向量中断过程（5 分）",
          parts: [
            {
              id: "e4_q27_a",
              type: "blanks",
              title: "（1）32 位同步数据总线工作频率为 150 MHz，每 3 个时钟周期完成一次满宽传送：",
              points: 2,
              items: [
                { id: "e4_q27_1", label: "总线理论数据带宽 (MB/s，按 10^6 B/s 计)", points: 2, match: "number", tol: 0, accept: ["200"] }
              ],
              explanation: "B = (32/8) × 150×10^6 / 3 = 200 MB/s。"
            },
            {
              id: "e4_q27_b",
              type: "open",
              title: "（2）简述不允许中断嵌套的向量中断控制逻辑中，总开关 `INTE`、中断向量基址寄存器与 `Adder`、以及返回地址寄存器如何配合完成中断处理（3 分）",
              points: 3,
              solution: "1）CPU 响应有效中断请求后自动置 `INTE = 0` 关中断（禁止嵌套），并将断点 PC 存入返回地址寄存器；\n2）优先编码器输出的中断类型码与中断向量基址寄存器送入 Adder 求和得到中断向量，装入 PC 跳转至中断服务程序并保护现场；\n3）服务结束后恢复现场、重新置 `INTE = 1` 开中断并从返回地址寄存器恢复 PC 返回断点。",
              rubric: [
                { text: "写出自动清零 `INTE` 关中断禁嵌套并保存断点至返回地址寄存器", points: 1 },
                { text: "写出类型码+向量基址经 Adder 生成中断向量并跳入 ISR", points: 1 },
                { text: "写出恢复现场、重开 `INTE=1` 并从返回地址寄存器恢复断点", points: 1 }
              ]
            }
          ]
        }
      ]
    }
  ]
});
