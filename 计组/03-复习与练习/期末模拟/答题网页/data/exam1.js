window.EXAM_BANK.push({
  id: "exam1",
  shortTitle: "模拟卷一 (标准仿真)",
  title: "计算机组成原理期末模拟卷一（标准仿真卷）",
  subtitle: "10 道单选（20 分）+ 80 分大题（第 2/4/5 章核心大题占 60 分），已全面对齐武大真题题型。",
  durationMin: 120,
  sections: [
    {
      id: "e1_s1",
      shortTitle: "一、单选 (20分)",
      title: "一、单项选择题（每小题 2 分，共 20 分）",
      questions: [
        {
          id: "e1_q1",
          navLabel: "1",
          type: "mcq",
          points: 2,
          title: "1.（第 7 章）关于强扩展与弱扩展及 Amdahl 定律，下列说法错误的是",
          options: [
            "强扩展指问题规模固定，通过增加处理器核数来缩短总运行时间",
            "弱扩展指问题规模随处理器数量成比例增大，总耗时可保持近似恒定",
            "若程序中不可并行的串行部分占 20%，无论增加多少处理器，最大加速比不超过 5×",
            "Amdahl 定律只适用于单核处理器，在弱扩展的并行机器上总能获得不设上限的强扩展加速比"
          ],
          answer: 3,
          explanation: "Amdahl 定律适用于一切计算机，强扩展加速比始终受串行部分封顶。"
        },
        {
          id: "e1_q2",
          navLabel: "2",
          type: "mcq",
          points: 2,
          title: "2.（第 7 章）关于 Flynn 分类法与并行架构，下列说法正确的是",
          options: [
            "SPMD 是一种在硬件上强制所有核心每周期锁步执行同一指令的 SIMD 模型",
            "向量指令集不仅支持可变向量宽度，还支持跨步访存（strided access），这是 MMX/SSE 通常不具备的",
            "当今主流多核 CPU（如 Core i7）属于典型的 MISD 体系结构",
            "向量体系结构不能利用流水线功能部件，只能靠复制固定宽度的阵列部件实现并行"
          ],
          answer: 1,
          explanation: "SPMD 是运行在 MIMD 上的编程模型；向量支持可变宽度与跨步访存，且高度流水化。"
        },
        {
          id: "e1_q3",
          navLabel: "3",
          type: "mcq",
          points: 2,
          title: "3.（第 7 章）关于 GPU 设计哲学与硬件特性，下列说法错误的是",
          options: [
            "异构 CPU/GPU 系统中，通常由 CPU 执行串行控制代码，由 GPU 执行高度数据并行代码",
            "GPU 主要依靠极其庞大容量的多级片上 Cache 来彻底消除访存延迟，因此无需大量硬件线程",
            "GPU 利用极快速的硬件线程切换来隐藏显存访问延迟",
            "与普通多核 CPU 相比，GPU 通常拥有更高带宽的存储器子系统与更多的硬件线程上下文"
          ],
          answer: 1,
          explanation: "GPU 靠海量线程快速切换来隐藏延迟，而不是依赖大容量的多级片上 Cache。"
        },
        {
          id: "e1_q4",
          navLabel: "4",
          type: "mcq",
          points: 2,
          title: "4.（第 1 章）两台采用相同 ISA 的计算机 M1 和 M2 运行同一程序，主频分别为 2.4 GHz 和 1.8 GHz，平均 CPI 分别为 1.6 和 1.0。则执行时间之比 T1 / T2 为",
          options: ["0.75", "1.20", "1.33", "1.60"],
          answer: 1,
          explanation: "T1/T2 = (1.6 / 2.4) / (1.0 / 1.8) = (2/3) / (5/9) = 1.20。"
        },
        {
          id: "e1_q5",
          navLabel: "5",
          type: "mcq",
          points: 2,
          title: "5.（第 2 章）在标准 RV32 五级流水线（硬连线读取寄存器堆）中，执行指令 `addi x8, x8, -5` 时，在 ID 级硬件实际上会读取哪几个编号的寄存器？",
          options: [
            "仅 8 号寄存器",
            "8 号寄存器和 5 号寄存器",
            "8 号寄存器和 26 号寄存器",
            "8 号寄存器和 27 号寄存器"
          ],
          answer: 3,
          explanation: "`-5` 的 12 位补码为 `0xFFB = 1111111_11011₂`，硬件硬连线读取 `inst[19:15] = 8` 和 `inst[24:20] = 11011₂ = 27`！"
        },
        {
          id: "e1_q6",
          navLabel: "6",
          type: "mcq",
          points: 2,
          title: "6.（第 2 章）在 RISC-V 指令执行过程中，若某条件分支指令所在主存地址为 `0x4000`，相对位移量字段（半字为单位）内容为 `0x12`，则转移成功后的目标地址是",
          options: ["`0x4012`", "`0x4018`", "`0x4024`", "`0x4048`"],
          answer: 2,
          explanation: "B 型相对位移量以 2 字节为单位，`0x4000 + 0x12 × 2 = 0x4024`。"
        },
        {
          id: "e1_q7",
          navLabel: "7",
          type: "mcq",
          points: 2,
          title: "7.（第 3 章）假定有 4 个整数用 8 位补码分别表示为 `r1 = 0xFA`，`r2 = 0xFC`，`r3 = 0x90`，`r4 = 0xEB`。若将乘积存放在 8 位寄存器中，会发生溢出的是",
          options: ["`r1 × r2`", "`r2 × r4`", "`r1 × r4`", "`r3 × r4`"],
          answer: 3,
          explanation: "r1=-6, r2=-4, r3=-112, r4=-21；`r1×r4 = 126 <= 127` 不溢，仅 `r3×r4 = 2352 > 127` 溢出。"
        },
        {
          id: "e1_q8",
          navLabel: "8",
          type: "mcq",
          points: 2,
          title: "8.（第 4 章）在标准 RV32 单周期 CPU 中，下列哪一组功能部件是每一条指令执行过程都必定需要用到的？",
          options: [
            "`PC`、`I-Mem`（指令存储器）",
            "`I-Mem`、`D-Mem`（数据存储器）",
            "`D-Mem`、`ALU`",
            "`ALU`、`ImmGen`"
          ],
          answer: 0,
          explanation: "每条指令必经取指阶段（PC 提供地址读取 I-Mem）；分支/跳转不用 D-Mem，jal 不用主 ALU，R 型不用 ImmGen。"
        },
        {
          id: "e1_q9",
          navLabel: "9",
          type: "mcq",
          points: 2,
          title: "9.（第 5 章）若某计算机主存地址为 32 位，按字节编址；直接映射 Cache 的数据区容量为 16 KB，主存块大小为 32 B，采用写直达（Write Through）策略（不设脏位）。则每个 Cache 行所需的最少位数是",
          options: ["274 位", "275 位", "276 位", "291 位"],
          answer: 1,
          explanation: "16KB / 32B = 512 行（Index 9b, Offset 5b, Tag 18b），每行总位数 = 1(Valid) + 18(Tag) + 256(Data) = 275 位。"
        },
        {
          id: "e1_q10",
          navLabel: "10",
          type: "mcq",
          points: 2,
          title: "10.（第 6 章）关于输入输出传送方式，下列说法错误的是",
          options: [
            "无条件传送方式要求外设在交互时刻总是处于就绪状态",
            "程序查询传送由 CPU 循环读取状态寄存器来判断是否就绪",
            "中断传送允许 CPU 在等待外设准备数据的间隙执行其他程序",
            "DMA 方式下，每次搬运单个字节都需要由 CPU 执行中断服务程序来逐字搬运"
          ],
          answer: 3,
          explanation: "DMA 方式下由 DMA 控制器直接搬运成批数据，仅在结束时发一次中断通知 CPU。"
        }
      ]
    },
    {
      id: "e1_s2",
      shortTitle: "二、性能 (6分)",
      title: "二、计算机性能（6 分）",
      questions: [
        {
          id: "e1_q11",
          navLabel: "11",
          type: "blanks",
          points: 6,
          title: "11. 机器 M 主频 250 MHz，程序 P 执行时间 15 s。将其中所有乘以 2^k 的指令（CPI=82）替换为 `slli`（CPI=2）得到 P'，且 P 执行时间是 P' 的 1.25 倍。",
          items: [
            { id: "e1_q11_1", label: "（1）被替换的乘法指令共有多少条（填整数如 9375000）", points: 4, match: "number", tol: 1, accept: ["9375000", "9.375e6"] },
            { id: "e1_q11_2", label: "（2）该批乘法指令原来占程序 P 总时间的百分比（%）", points: 2, match: "percent", accept: ["20.5", "20.5%"] }
          ],
          explanation: "总周期 3.75×10^9；P' 耗时 12s（3.0×10^9 周期），节省 7.5×10^8 周期；每条省 80 周期 → 9,375,000 条。原占比 = (9.375×10^6 × 82) / 3.75×10^9 = 20.5%。"
        }
      ]
    },
    {
      id: "e1_s3",
      shortTitle: "三、FP8表示 (8分)",
      title: "三、数据的表示与运算——FP8 量化（8 分）",
      questions: [
        {
          id: "e1_q12",
          navLabel: "12",
          type: "composite",
          title: "12. FP8 浮点表示与权重选型（E4M3 偏置 7；E5M2 偏置 15）（8 分）",
          parts: [
            {
              id: "e1_q12_a",
              type: "blanks",
              title: "（1）数值转换与向最近偶数舍入",
              points: 6,
              items: [
                { id: "e1_q12_1", label: "E4M3 编码 `10000011` 的精确真值（如 -3/512）", points: 1.5, match: "fraction", accept: ["-3/512"] },
                { id: "e1_q12_2", label: "将该数转换为 E5M2 的 8 位二进制编码", points: 1.5, match: "binary", accept: ["10011110"] },
                { id: "e1_q12_3", label: "十进制 3/5 按最近偶数舍入编码为 E5M2 的 8 位二进制", points: 1.5, match: "binary", accept: ["00111001"] },
                { id: "e1_q12_4", label: "该 E5M2 编码对应的精确十进制值（如 0.625 或 5/8）", points: 1.5, match: "fraction", accept: ["0.625", "5/8"] }
              ],
              explanation: "`1 0000 011` 为非规格化 -(3/8)×2^-6 = -3/512 = -1.5×2^-8 → E5M2 `1 00111 10`。3/5 = 1.00110011...×2^-1 → 进位成 1.01×2^-1 = 5/8 = 0.625。"
            },
            {
              id: "e1_q12_b",
              type: "open",
              title: "（2）若某模型训练的权重值主要分布在 [-120, 120] 之间，E4M3 与 E5M2 哪种更适合表示这些权重值？说明原因",
              points: 2,
              solution: "更适合选择 `E4M3`。因为 `E4M3` 的可表示有限数上限（至少 240，Nvidia 扩展至 448）已足以覆盖 [-120, 120] 范围不会溢出，同时 3 位尾数提供的表示精度高于 2 位尾数的 `E5M2`。",
              rubric: [
                { text: "选出 `E4M3`", points: 1 },
                { text: "说明范围足以覆盖 [-120, 120] 且 3 位尾数精度更高", points: 1 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e1_s4",
      shortTitle: "四、指令系统 (14分)",
      title: "四、【第二章重点】指令系统与程序表示（14 分）",
      questions: [
        {
          id: "e1_q13",
          navLabel: "13",
          type: "composite",
          title: "13. 有符号算术汇编、机器码解析与原子递增（10 分）",
          stem: [{ type: "code", text: "calc:\n    slli a5, a0, 4\n    sub  a0, a5, a0\n    srai a5, a1, 31\n    andi a5, a5, 15\n    add  a5, a5, a1\n    srai a5, a5, 4\n    add  a0, a0, a5\n    ret" }],
          parts: [
            {
              id: "e1_q13_a",
              type: "blanks",
              title: "（1）推断 `return x * M + y / N` 的常数与解码 `0x4047d793`",
              points: 6,
              items: [
                { id: "e1_q13_1", label: "M 的值", points: 1.5, match: "number", tol: 0, accept: ["15"] },
                { id: "e1_q13_2", label: "N 的值", points: 1.5, match: "number", tol: 0, accept: ["16"] },
                { id: "e1_q13_3", label: "机器码 0x4047d793 对应的汇编指令", points: 3, match: "code", accept: ["srai a5, a5, 4", "srai x15, x15, 4"] }
              ],
              explanation: "`16x-x=15x`，右移 4 位为 `/16`；`0x4047d793` 对应 `srai a5, a5, 4`。"
            },
            {
              id: "e1_q13_b",
              type: "open",
              title: "（2）说明 `y < 0` 时第 3–6 行加 15 偏置的原因（2 分）",
              points: 2,
              solution: "C 整数除法向 0 截断，而算术右移向 -∞ 截断。当 y < 0 时 `srai 31` 生成全 1，`andi 15` 得偏置 2^4-1=15，先加偏置再右移 4 位可修正为向 0 截断。",
              rubric: [{ text: "说明向 0 截断与向 -∞ 截断的差异及 y<0 时加 2^k-1 偏置的作用", points: 2 }]
            },
            {
              id: "e1_q13_c",
              type: "blanks",
              title: "（3）补全 `lr.w t0, (a0); addi t1, t0, 1;` 之后的两条原子递增值指令",
              points: 2,
              items: [
                { id: "e1_q13_c1", label: "条件写入 t1、状态入 t2", points: 1, match: "code", accept: ["sc.w t2, t1, (a0)", "sc.w x7, x6, (x10)"] },
                { id: "e1_q13_c2", label: "失败跳回 atomic_inc", points: 1, match: "code", accept: ["bne t2, x0, atomic_inc", "bne t2, zero, atomic_inc", "bnez t2, atomic_inc"] }
              ]
            }
          ]
        },
        {
          id: "e1_q14",
          navLabel: "14",
          type: "blanks",
          points: 4,
          title: "14. 自定义通用 X 型 ISA 位宽推算：仅支持 14 条指令（编号 `0..13`），取消 `funct3` 和 `funct7` 字段。",
          items: [
            { id: "e1_q14_1", label: "（1）仅用 opcode 区分这 14 条指令，操作码最少位数", points: 2, match: "number", tol: 0, accept: ["4"] },
            { id: "e1_q14_2", label: "（2）64 位格式 `[imm2(8)|imm1(8)|rs3|rs2|rs1|rd2|rd1|opcode(8)]` 最多支持通用寄存器数", points: 2, match: "number", tol: 0, accept: ["256"] }
          ],
          explanation: "1) ceil(log2 14) = 4 位；2) 5 个寄存器字段共占 64 - 8 - 8 - 8 = 40 位，每字段 8 位 → 2^8 = 256 个。"
        }
      ]
    },
    {
      id: "e1_s5",
      shortTitle: "五、单周期 (14分)",
      title: "五、【第四章重点 A】单周期 CPU 设计（14 分）",
      questions: [
        {
          id: "e1_q15",
          navLabel: "15",
          type: "composite",
          title: "15. 单周期 `bne x5, x6, +12`（`0x00629663`，PC=0x1000，R[x5]=8，R[x6]=3）追踪（6 分）",
          parts: [
            {
              id: "e1_q15_a",
              type: "blanks",
              title: "（1）端口、数据线与控制向量",
              points: 4.5,
              items: [
                { id: "e1_q15_1", label: "新 PC 值（十六进制）", points: 1, match: "hex", accept: ["0x100C"] },
                { id: "e1_q15_2", label: "ReadAddr1 (5位二进制)", points: 0.5, match: "binary", accept: ["00101"] },
                { id: "e1_q15_3", label: "ReadAddr2 (5位二进制)", points: 0.5, match: "binary", accept: ["00110"] },
                { id: "e1_q15_4", label: "ALU 结果（十进制）", points: 0.5, match: "number", tol: 0, accept: ["5"] },
                { id: "e1_q15_5", label: "Zero 信号", points: 0.5, match: "number", tol: 0, accept: ["0"] },
                { id: "e1_q15_6", label: "控制信号 (Branch,MemRead,MemtoReg,ALUOp,MemWrite,ALUSrc,RegWrite) 无关项填X", points: 1.5, match: "alias", accept: ["10X01000", "1 0 X 01 0 0 0"] }
              ]
            },
            {
              id: "e1_q15_b",
              type: "blanks",
              title: "（2）单元状态：{A.Registers, B.ALU, C.Data memory, D.ImmGen, E.MemtoReg MUX, F.无}：",
              points: 1.5,
              items: [
                { id: "e1_q15_b1", label: "完全无信号输出", points: 0.75, match: "set", accept: ["F"] },
                { id: "e1_q15_b2", label: "有输出但未被用到", points: 0.75, match: "set", accept: ["CE"] }
              ],
              explanation: "所有单元均有输出（F）；`Data memory` 与 `MemtoReg MUX` 输出未写回寄存器，不被用到（CE）。注意 `ImmGen` 已被分支加法器使用！"
            }
          ]
        },
        {
          id: "e1_q16",
          navLabel: "16",
          type: "blanks",
          points: 3,
          title: "16. Stuck-at-0 故障诊断（从 `add, addi, lw, sw, beq` 中选出出错指令，逗号隔开）：",
          items: [
            { id: "e1_q16_1", label: "MemtoReg 恒为 0 时出错指令", points: 1.5, match: "alias", accept: ["lw"] },
            { id: "e1_q16_2", label: "ALUSrc 恒为 0 时出错指令", points: 1.5, match: "alias", accept: ["addi, lw, sw", "addi,lw,sw", "addi lw sw"] }
          ],
          explanation: "`MemtoReg=0` 只影响 `lw`；`ALUSrc=0` 无法选 `ImmGen`，导致 `addi, lw, sw` 均出错。"
        },
        {
          id: "e1_q17",
          navLabel: "17",
          type: "composite",
          title: "17. 新增变址加载指令 `lwi rd, rs1, rs2`（`Reg[rd] = Mem[Reg[rs1] + Reg[rs2]]`）（5 分）",
          parts: [
            {
              id: "e1_q17_a",
              type: "blanks",
              title: "（1）控制信号（写8位二进制：(Branch,MemRead,MemtoReg,ALUOp,MemWrite,ALUSrc,RegWrite)）",
              points: 3,
              items: [
                { id: "e1_q17_1", label: "是否需要新增功能部件（填 是/否）", points: 1, match: "alias", accept: ["否", "不需要"] },
                { id: "e1_q17_2", label: "8 位控制向量", points: 2, match: "binary", accept: ["01100001"] }
              ],
              explanation: "不需新增部件！`ALUSrc=0` 选 `rs2`，`ALUOp=00` 相加，`MemRead=1, MemtoReg=1, RegWrite=1` → `01100001`。"
            },
            {
              id: "e1_q17_b",
              type: "open",
              title: "（2）说明为什么现有单周期通路可以直接支持 `lwi`",
              points: 2,
              solution: "`lwi` 复用 R 型的寄存器读取与 ALU 双寄存器相加（ALUSrc=0, ALUOp=00），再复用 `lw` 的读取 Data Memory 与写回路径（MemRead=1, MemtoReg=1, RegWrite=1），所有硬件通路均已存在。",
              rubric: [{ text: "清晰说明复用 ALUSrc=0 加法与 lw 访存写回通路，无需新部件", points: 2 }]
            }
          ]
        }
      ]
    },
    {
      id: "e1_s6",
      shortTitle: "六、流水线 (16分)",
      title: "六、【第四章重点 B】五级流水线 CPU 设计（16 分）",
      questions: [
        {
          id: "e1_q18",
          navLabel: "18",
          type: "blanks",
          points: 6,
          title: "18. 基本流水线（无前递，前半写后半读；初始 x5=4, x6=10；序列：`I1: addi x5,x0,12; I2: addi x6,x0,20; I3: sub x7,x6,x5; I4: add x8,x5,x6; I5: xor x9,x6,x5`）：",
          items: [
            { id: "e1_q18_1", label: "Control Unit 所在阶段", points: 1, match: "alias", accept: ["ID", "ID级"] },
            { id: "e1_q18_2", label: "ALUOp 经过的流水线寄存器", points: 1, match: "alias", accept: ["ID/EX"] },
            { id: "e1_q18_3", label: "执行完毕后 x7 的值", points: 1.5, match: "number", tol: 0, accept: ["6"] },
            { id: "e1_q18_4", label: "执行完毕后 x8 的值", points: 1.5, match: "number", tol: 0, accept: ["22"] },
            { id: "e1_q18_5", label: "执行完毕后 x9 的值", points: 1, match: "number", tol: 0, accept: ["24"] }
          ],
          explanation: "I3(CC4 ID) 读旧 10-4=6；I4(CC5 ID) 读新 x5=12 与旧 x6=10 得 22；I5(CC6 ID) 读新 20^12=24。"
        },
        {
          id: "e1_q19",
          navLabel: "19",
          type: "blanks",
          points: 6,
          title: "19. 带前递与 Load-Use 冒险检测流水线（序列：`I1: lw x10,0(x1); I2: add x11,x10,x2; I3: sub x12,x11,x3; I4: sw x12,4(x1)`）：",
          items: [
            { id: "e1_q19_1", label: "共插入几个气泡", points: 1.5, match: "number", tol: 0, accept: ["1"] },
            { id: "e1_q19_2", label: "总执行完成需要多少时钟周期", points: 1.5, match: "number", tol: 0, accept: ["9"] },
            { id: "e1_q19_3", label: "I2 在 EX 级（CC4）的 ForwardA,ForwardB（4位）", points: 1.5, match: "binary", accept: ["0100"] },
            { id: "e1_q19_4", label: "I3 在 EX 级（CC5）的 ForwardA,ForwardB（4位）", points: 1.5, match: "binary", accept: ["1000"] }
          ],
          explanation: "I1→I2 Load-Use 插 1 个气泡，总周期 = 4+4+1 = 9；CC4 I2 从 MEM/WB 前递 rs1→`0100`；CC5 I3 从 EX/MEM 前递 rs1→`1000`。"
        },
        {
          id: "e1_q20",
          navLabel: "20",
          type: "blanks",
          points: 4,
          title: "20. 针对第 19 题指令序列（CC1 取 I1），填写 CC3 周期（I1 处于 EX 级、I2 处于 ID 级）冒险检测单元（HDU）的输入与输出信号（寄存器填十进制编号，`ID/EX.Flush_N` 为 0 清零插泡）：",
          items: [
            { id: "e1_q20_1", label: "IF/ID.rs1", points: 0.5, match: "number", tol: 0, accept: ["10"] },
            { id: "e1_q20_2", label: "IF/ID.rs2", points: 0.5, match: "number", tol: 0, accept: ["2"] },
            { id: "e1_q20_3", label: "ID/EX.MemRead", points: 0.5, match: "number", tol: 0, accept: ["1"] },
            { id: "e1_q20_4", label: "ID/EX.rd", points: 0.5, match: "number", tol: 0, accept: ["10"] },
            { id: "e1_q20_5", label: "PCWrite", points: 0.5, match: "number", tol: 0, accept: ["0"] },
            { id: "e1_q20_6", label: "IF/IDWrite", points: 0.5, match: "number", tol: 0, accept: ["0"] },
            { id: "e1_q20_7", label: "ID/EX.Flush_N", points: 1, match: "number", tol: 0, accept: ["0"] }
          ],
          explanation: "CC3 时 ID/EX.MemRead=1 且 ID/EX.rd(10)==IF/ID.rs1(10)，触发 Load-Use 停顿，PCWrite=0、IF/IDWrite=0、ID/EX.Flush_N=0。"
        }
      ]
    },
    {
      id: "e1_s7",
      shortTitle: "七、Cache虚存 (16分)",
      title: "七、【第五章重点】Cache 访存与虚拟存储（16 分）",
      questions: [
        {
          id: "e1_q21",
          navLabel: "21",
          type: "blanks",
          points: 6,
          title: "21. 汇编循环迭代 512 次遍历 64B 对齐的 `int array[512]`（每次迭代 `lw` 后 `sw` 同一元素）。配备 4 KiB 直接映射、64 B 块数据 Cache：",
          items: [
            { id: "e1_q21_1", label: "数据 Cache 总块数", points: 1, match: "number", tol: 0, accept: ["64"] },
            { id: "e1_q21_2", label: "32 位地址中 Offset 位数", points: 0.5, match: "number", tol: 0, accept: ["6"] },
            { id: "e1_q21_3", label: "Index 位数", points: 0.5, match: "number", tol: 0, accept: ["6"] },
            { id: "e1_q21_4", label: "Tag 位数", points: 1, match: "number", tol: 0, accept: ["20"] },
            { id: "e1_q21_5", label: "共发生多少次数据 Cache 访存", points: 1, match: "number", tol: 0, accept: ["1024"] },
            { id: "e1_q21_6", label: "数据 Cache 命中率（%）", points: 2, match: "percent", accept: ["96.875", "96.875%"] }
          ],
          explanation: "512×2 = 1024 次访存，仅每块（16个int）第一个 `lw` 缺失共 32 次，命中率 992/1024 = 96.875%。"
        },
        {
          id: "e1_q22",
          navLabel: "22",
          type: "composite",
          title: "22. 4 KiB 页面、2 个物理页框 LRU 与 TLB 序列计算（10 分）",
          stem: "初始物理页框：VPN 2 在 `0x205`（最近）、VPN 0 在 `0x102`（更早）；初始空 TLB（10ns）、内存（100ns）、缺页（10^7 ns，含重执前更新，之后重走 TLB+内存）。依次访 `0x2140`、`0x1380`、`0x04A0`：",
          parts: [
            {
              id: "e1_q22_a",
              type: "blanks",
              title: "（1）三次耗时与物理地址",
              points: 8,
              items: [
                { id: "e1_q22_1", label: "访问 0x2140 耗时 (ns)", points: 1.5, match: "number", tol: 0, accept: ["210"] },
                { id: "e1_q22_2", label: "访问 0x1380 耗时 (ns)", points: 2, match: "number", tol: 0, accept: ["10000220"] },
                { id: "e1_q22_3", label: "访问 0x04A0 耗时 (ns)", points: 1.5, match: "number", tol: 0, accept: ["10000220"] },
                { id: "e1_q22_4", label: "最终 0x1380 对应的物理地址（十六进制）", points: 3, match: "hex", accept: ["0x102380"] }
              ],
              explanation: "0x2140: 10+100+100=210ns；0x1380 缺页淘汰 VPN0（0x102），调页后重执 TLB+Mem: 10+100+10^7+10+100=10000220ns；0x04A0 因 VPN0 刚被淘汰再次缺页，也是 10000220ns；0x1380 物理地址为 0x102380。"
            },
            {
              id: "e1_q22_b",
              type: "open",
              title: "（2）解释为什么访问 `0x04A0` 时虽然该页最初在物理内存中，却依然触发了缺页故障？",
              points: 2,
              solution: "进程仅有 2 个物理页框，在访问 `0x1380`（VPN 1）发生缺页时，按 LRU 淘汰了较早使用的 VPN 0（页框 0x102 被分配给 VPN 1，VPN 0 存在位清 0），故随后访问 `0x04A0`（VPN 0）时再次触发缺页。",
              rubric: [{ text: "明确指出第 2 次访存缺页时按 LRU 淘汰了 VPN 0 致其不在内存", points: 2 }]
            }
          ]
        }
      ]
    },
    {
      id: "e1_s8",
      shortTitle: "八、I/O总线 (6分)",
      title: "八、I/O 系统与总线（6 分）",
      questions: [
        {
          id: "e1_q23",
          navLabel: "23",
          type: "composite",
          title: "23. 向量中断表、同步总线带宽与嵌套/DMA（6 分）",
          parts: [
            {
              id: "e1_q23_a",
              type: "blanks",
              title: "（1）向量表地址与同步总线带宽",
              points: 3,
              items: [
                { id: "e1_q23_1", label: "向量表基址 0x00001000、每项 4 B，类型码 5 的表项地址", points: 1.5, match: "hex", accept: ["0x00001014"] },
                { id: "e1_q23_2", label: "32 位 100 MHz 总线每 2 周期传一次的带宽 (MB/s)", points: 1.5, match: "number", tol: 0, accept: ["200"] }
              ]
            },
            {
              id: "e1_q23_b",
              type: "open",
              title: "（2）写出主程序先被 L 打断、L 又被允许嵌套的高优先级 H 打断时的执行顺序，并简述 DMA 的 CPU 暂停与周期挪用方式的区别",
              points: 3,
              solution: "1）执行顺序：主程序 → ISR_L（暂停） → ISR_H（结束） → 回到 ISR_L（结束） → 回到主程序。\n2）CPU 暂停：DMA 独占总线集中传完一整批；周期挪用：每次仅借用 1 个总线周期传 1 个数据单位即归还，对 CPU 实时影响更小。",
              rubric: [
                { text: "写出正确嵌套顺序 `主程序 → L → H → L → 主程序`", points: 1.5 },
                { text: "简述 DMA CPU 暂停与周期挪用的占用时长差异", points: 1.5 }
              ]
            }
          ]
        }
      ]
    }
  ]
});
