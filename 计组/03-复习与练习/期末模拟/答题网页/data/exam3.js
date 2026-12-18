window.EXAM_BANK.push({
  id: "exam3",
  shortTitle: "模拟卷三 (冲刺压轴)",
  title: "计算机组成原理期末模拟卷三（考前冲刺压轴卷）",
  subtitle: "10 道单选（20 分）+ 80 分大题（第 2/4/5 章核心大题占 62 分），已融合武大真题逐拍前递与 X 型编码题型。",
  durationMin: 120,
  sections: [
    {
      id: "e3_s1",
      shortTitle: "一、单选 (20分)",
      title: "一、单项选择题（每小题 2 分，共 20 分）",
      questions: [
        {
          id: "e3_q1",
          navLabel: "1",
          type: "mcq",
          points: 2,
          title: "1.（第 7 章）在 NVIDIA Fermi GPU 中，每个 SM 包含 16 条 SIMD Lane，而一个 Warp 包含 32 个线程。执行面向该 Warp 的一条 SIMD 指令的方式是",
          options: [
            "仅激活前 16 个线程，丢弃后 16 个线程",
            "在 16 宽处理器上分 2 个周期动态调度完成全部 32 个线程",
            "将该 Warp 送回主机 CPU 串行执行 32 次",
            "强制关闭线程切换，依靠 8 MB L3 Cache 消除冲突"
          ],
          answer: 1,
          explanation: "32 线程宽的 Warp 在 16 条 SIMD Lane 上分 2 个周期动态调度执行。"
        },
        {
          id: "e3_q2",
          navLabel: "2",
          type: "mcq",
          points: 2,
          title: "2.（第 7 章）对比多核 CPU 与 GPU，下列哪一项特性是 GPU 也支持（Yes），而不属于 GPU 缺失项的？",
          options: [
            "按需分页（Demand paging）",
            "硬件维护的 Cache 一致性（Cache coherent）",
            "页级内存保护（Memory protection at level of page）",
            "芯片上集成通用标量核心与 SIMD 处理器"
          ],
          answer: 2,
          explanation: "页级内存保护在多核 CPU 与 GPU 上均为 Yes。"
        },
        {
          id: "e3_q3",
          navLabel: "3",
          type: "mcq",
          points: 2,
          title: "3.（第 7 章）关于松耦合集群（Loosely Coupled Clusters），下列说法错误的是",
          options: [
            "松耦合集群的每台计算机拥有私有内存与独立的操作系统，通过 I/O 网络互连",
            "松耦合集群的主要局限在于互连带宽较低（相对 SMP）以及系统管理成本较高",
            "松耦合集群适合 Web 服务器、独立仿真等具有大量独立任务的负载",
            "松耦合集群内部节点无需管理，且跨以太网的延迟低于单芯片多核内部总线延迟"
          ],
          answer: 3,
          explanation: "集群经 I/O 网络连接，互连带宽较低、延迟更高，且管理开销大。"
        },
        {
          id: "e3_q4",
          navLabel: "4",
          type: "mcq",
          points: 2,
          title: "4.（第 4 章，COD 4.2）在标准 RV32 单周期控制真值表中，对于 `sw` 和 `beq`，`MemtoReg` 记为无关项 `X` 的原因是",
          options: [
            "此时 MemRead 为 1，强制屏蔽了 ALU 输出",
            "此时 RegWrite 为 0，寄存器堆不执行写入，写回 MUX 的输出不被写入任何寄存器",
            "此时寄存器写地址端口被硬件断开",
            "因为 sw 和 beq 需要同时把数据写回主存和寄存器堆"
          ],
          answer: 1,
          explanation: "因为 `RegWrite=0`，寄存器堆不会写回，无论 `MemtoReg` 选什么都无效。"
        },
        {
          id: "e3_q5",
          navLabel: "5",
          type: "mcq",
          points: 2,
          title: "5.（第 5/6 章）下列关于存储层次软硬件职责的说法正确的是",
          options: [
            "Cache 缺失由硬件自动处理，虚拟存储的缺页异常则必须由操作系统软件参与调度",
            "虚拟存储的地址转换与缺页处理完全由纯硬件独立完成，不需要操作系统",
            "Cache 与主存统一编址，占用同一段线性物理地址空间",
            "程序查询方式 I/O 与程序查询式中断是完全相同的两个过程"
          ],
          answer: 0,
          explanation: "Cache 全硬件透明管理，虚拟存储由硬件（TLB）与 OS 软件协同。"
        },
        {
          id: "e3_q6",
          navLabel: "6",
          type: "mcq",
          points: 2,
          title: "6.（第 2 章）在标准 RV32 五级流水线（硬连线读取寄存器堆）中，执行指令 `addi x14, x14, -7` 时，在 ID 级硬件实际上会读取哪几个编号的寄存器？",
          options: [
            "仅 14 号寄存器",
            "14 号寄存器和 7 号寄存器",
            "14 号寄存器和 24 号寄存器",
            "14 号寄存器和 25 号寄存器"
          ],
          answer: 3,
          explanation: "`-7` 的 12 位补码为 `0xFF9 = 1111111_11001₂`，ID 级硬连线读 `inst[19:15] = 14` 与 `inst[24:20] = 11001₂ = 25`。"
        },
        {
          id: "e3_q7",
          navLabel: "7",
          type: "mcq",
          points: 2,
          title: "7.（第 3 章）假定有 4 个整数用 8 位补码表示为 `x = 0xFA`、`y = 0xFC`、`z = 0x8C`、`w = 0xEC`。若将乘积存放在一个 8 位寄存器中，会发生溢出的是",
          options: ["`x × y`", "`y × w`", "`x × w`", "`z × w`"],
          answer: 3,
          explanation: "x=-6, y=-4, z=-116, w=-20；`x×w = 120 <= 127` 不溢，仅 `z×w = 2320 > 127` 溢出。"
        },
        {
          id: "e3_q8",
          navLabel: "8",
          type: "mcq",
          points: 2,
          title: "8.（第 6 章）关于集中式串行总线仲裁（菊花链方式），下列说法正确的是",
          options: [
            "每个设备必须向仲裁器引出各自独立的总线请求线",
            "距离仲裁器越远的设备获得总线授权的优先级越高",
            "所有设备共用请求线，离仲裁器越近的设备响应总线授权的优先级越高",
            "授权信号无需经过各设备串联传递，直接由仲裁器广播给全部设备"
          ],
          answer: 2,
          explanation: "集中式串行仲裁共用请求线，授权信号逐级串联，距仲裁器越近优先级越高。"
        },
        {
          id: "e3_q9",
          navLabel: "9",
          type: "mcq",
          points: 2,
          title: "9.（第 2 章）在 RISC-V 指令执行过程中，若某转移指令所在主存地址为 `0x5000`，相对位移量字段（半字为单位）内容为 `0x1A`，则成功转移后的目标地址是",
          options: ["`0x501A`", "`0x5024`", "`0x5034`", "`0x5068`"],
          answer: 2,
          explanation: "B 型相对位移量以半字为单位，`0x5000 + 0x1A × 2 = 0x5034`。"
        },
        {
          id: "e3_q10",
          navLabel: "10",
          type: "mcq",
          points: 2,
          title: "10.（第 1 章）某处理器主频为 2.0 GHz，运行某程序时测得平均 CPI = 1.6，则该处理器执行此程序时的处理速率为",
          options: ["800 MIPS", "1250 MIPS", "1600 MIPS", "3200 MIPS"],
          answer: 1,
          explanation: "MIPS = f_clock / (CPI × 10^6) = 2000 / 1.6 = 1250 MIPS。"
        }
      ]
    },
    {
      id: "e3_s2",
      shortTitle: "二、Amdahl (6分)",
      title: "二、Amdahl 定律、通信开销与强/弱扩展（6 分）",
      questions: [
        {
          id: "e3_q11",
          navLabel: "11",
          type: "composite",
          title: "11. 通信开销最优化与强弱扩展概念（6 分）",
          parts: [
            {
              id: "e3_q11_a",
              type: "blanks",
              title: "（1）单核耗时 200 s（90% 可并行），T(p) = 20 + 180/p + 0.5p：",
              points: 4,
              items: [
                { id: "e3_q11_1", label: "最佳整数处理器个数 p", points: 2, match: "number", tol: 0, accept: ["19"] },
                { id: "e3_q11_2", label: "此时的实际加速比（保留两位小数）", points: 2, match: "number", tol: 0.02, accept: ["5.13"] }
              ],
              explanation: "p = sqrt(360) ≈ 18.97；比较 T(18)=39, T(19)=38.9737, T(20)=39 → p=19，S=200/38.9737≈5.13。"
            },
            {
              id: "e3_q11_b",
              type: "open",
              title: "（2）用 16 核计算 4×4 与用 64 核计算 8×8 均耗时 10 s，能否宣称“突破了 Amdahl 定律极限”？说明理由（2 分）",
              points: 2,
              solution: "不能。该测试随核数同比例放大了问题规模，属于弱扩展（Weak Scaling）；Amdahl 定律约束的是固定问题规模（强扩展）下的加速比上限。",
              rubric: [{ text: "指出这是弱扩展而非固定规模的强扩展，未突破 Amdahl 定律", points: 2 }]
            }
          ]
        }
      ]
    },
    {
      id: "e3_s3",
      shortTitle: "三、9位浮点 (8分)",
      title: "三、自定义 9 位浮点转换与舍入对比（8 分）",
      questions: [
        {
          id: "e3_q12",
          navLabel: "12",
          type: "table",
          points: 8,
          title: "12. 格式 A（s=1, k=5, bias=15, n=3）转为格式 B（s=1, k=4, bias=7, n=4）。第 1–4 题先按向 +∞ 舍入填写，第 3/4 题再写最近偶数舍入值（如 -7/2^10、1/2^10、+INF、-INF、0）：",
          columns: ["格式 A 位模式", "格式 A 值", "格式 B 位模式（向+∞）", "格式 B 值（向+∞）", "格式 B 值（最近偶数）"],
          rows: [
            {
              cells: [
                "010010101",
                { input: true, id: "e3_f1_av", points: 0.4, match: "fraction", accept: ["13"] },
                { input: true, id: "e3_f1_bb", points: 0.7, match: "binary", accept: ["010101010"] },
                { input: true, id: "e3_f1_bv", points: 0.4, match: "fraction", accept: ["13"] },
                "—"
              ]
            },
            {
              cells: [
                "100110110",
                { input: true, id: "e3_f2_av", points: 0.4, match: "alias", accept: ["-(7/2^10)", "-7/2^10", "-7/1024"] },
                { input: true, id: "e3_f2_bb", points: 0.7, match: "binary", accept: ["100000111"] },
                { input: true, id: "e3_f2_bv", points: 0.4, match: "alias", accept: ["-(7/2^10)", "-7/2^10", "-7/1024"] },
                "—"
              ]
            },
            {
              cells: [
                "000000011",
                { input: true, id: "e3_f3_av", points: 0.4, match: "alias", accept: ["3/2^17", "3/131072"] },
                { input: true, id: "e3_f3_bb", points: 0.7, match: "binary", accept: ["000000001"] },
                { input: true, id: "e3_f3_bv", points: 0.4, match: "alias", accept: ["1/2^10", "1/1024"] },
                { input: true, id: "e3_f3_ne", points: 1, match: "number", tol: 0, accept: ["0"] }
              ]
            },
            {
              cells: [
                "111001010",
                { input: true, id: "e3_f4_av", points: 0.4, match: "number", tol: 0, accept: ["-1280"] },
                { input: true, id: "e3_f4_bb", points: 0.7, match: "binary", accept: ["111101111"] },
                { input: true, id: "e3_f4_bv", points: 0.4, match: "number", tol: 0, accept: ["-248"] },
                { input: true, id: "e3_f4_ne", points: 1, match: "alias", accept: ["-INF"] }
              ]
            }
          ],
          explanation: "第 3 题正极小值向 +∞ 舍入进到 1/2^10，向最近偶数舍入为 0；第 4 题 -1280 向 +∞ 舍入朝正方向取最大有限负数 -248，最近偶数则溢出为 -INF。"
        }
      ]
    },
    {
      id: "e3_s4",
      shortTitle: "四、汇编与X型 (14分)",
      title: "四、【第二章重点】指令编码、X 型格式与汇编动态计数（14 分）",
      questions: [
        {
          id: "e3_q13",
          navLabel: "13",
          type: "composite",
          title: "13. 编解码与循环动态指令数统计（10 分）",
          stem: [{ type: "code", text: "    addi a1, x0, 0\nLOOP:\n    beq  a0, x0, DONE\n    andi t0, a0, 1\n    beq  t0, x0, EVEN\n    add  a1, a1, a0\nEVEN:\n    addi a0, a0, -1\n    jal  x0, LOOP\nDONE:" }],
          parts: [
            {
              id: "e3_q13_a",
              type: "blanks",
              title: "（1）机器码与循环统计（`n = 5`）",
              points: 8,
              items: [
                { id: "e3_q13_1", label: "编码 `beq x7, x8, -16` 为 32 位十六进制机器码", points: 3, match: "hex", accept: ["0xfe8388e3"] },
                { id: "e3_q13_2", label: "反汇编 `0xff448493`", points: 2, match: "code", accept: ["addi x9, x9, -12", "addi s1, s1, -12"] },
                { id: "e3_q13_3", label: "输入 n=5 结束时 sum(a1) 的值", points: 1, match: "number", tol: 0, accept: ["9"] },
                { id: "e3_q13_4", label: "输入 n=5 时总动态 RISC-V 指令数", points: 2, match: "number", tol: 0, accept: ["30"] }
              ],
              explanation: "奇数累加 5+3+1=9；总指令 = 1(初值) + 3×6(奇数轮) + 2×5(偶数轮) + 1(跳出beq) = 30 条。"
            },
            {
              id: "e3_q13_b",
              type: "open",
              isCode: true,
              title: "（2）写出等价 C 语言代码（变量 n 和 sum）（2 分）",
              points: 2,
              solution: [{ type: "code", text: "sum = 0;\nwhile (n != 0) {\n    if (n & 1) sum += n;\n    n--;\n}" }],
              rubric: [{ text: "等价 C 代码逻辑准确（累加 1..n 内所有奇数）", points: 2 }]
            }
          ]
        },
        {
          id: "e3_q14_x",
          navLabel: "14",
          type: "blanks",
          points: 4,
          title: "14. 自定义 32 位 X 型通用格式：`[imm2(4)|imm1(4)|rs3(4)|rs2(4)|rs1(4)|rd2(4)|rd1(4)|opcode(4)]`，其中第 10 号（`1010`）指令为 `stw rs3, imm1, imm2(rs1)`：",
          items: [
            { id: "e3_q14x_1", label: "（1）若 jal 需支持任意字节跳转到 `[-32KiB, +32KiB)`，立即数至少几位", points: 2, match: "number", tol: 0, accept: ["16"] },
            { id: "e3_q14x_2", label: "（2）编码 `stw x6, 3, 5(x2)` 为 32 位二进制（未用字段填 x）", points: 2, match: "binary", accept: ["010100110110xxxx0010xxxxxxxx1010"] }
          ],
          explanation: "1) [-2^15, +2^15) 任意字节寻址需 16 位有符号立即数；2) imm2=5(0101), imm1=3(0011), rs3=6(0110), rs2=xxxx, rs1=2(0010), rd2=xxxx, rd1=xxxx, op=10(1010)。"
        }
      ]
    },
    {
      id: "e3_s5",
      shortTitle: "五、单周期 (14分)",
      title: "五、【第四章重点 A】单周期控制真值表、新指令与分支改造（14 分）",
      questions: [
        {
          id: "e3_q15_sc",
          navLabel: "15",
          type: "composite",
          title: "15. 单周期真值表、`bgtz_inc` 新指令与分支超范围改造（14 分）",
          parts: [
            {
              id: "e3_q15_a",
              type: "table",
              title: "（1）补全基本单周期控制真值表（无关项填 X，ALUOp 填 2 位）",
              points: 5,
              columns: ["指令类型", "Branch", "MemRead", "MemtoReg", "ALUOp", "MemWrite", "ALUSrc", "RegWrite"],
              rows: [
                { cells: ["R 型", { input: true, id: "c1_1", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c1_2", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c1_3", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c1_4", points: 0.16, match: "binary", accept: ["10"] }, { input: true, id: "c1_5", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c1_6", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c1_7", points: 0.14, match: "number", tol: 0, accept: ["1"] }] },
                { cells: ["addi", { input: true, id: "c2_1", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c2_2", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c2_3", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c2_4", points: 0.16, match: "binary", accept: ["10"] }, { input: true, id: "c2_5", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c2_6", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c2_7", points: 0.14, match: "number", tol: 0, accept: ["1"] }] },
                { cells: ["lw", { input: true, id: "c3_1", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c3_2", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c3_3", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c3_4", points: 0.16, match: "binary", accept: ["00"] }, { input: true, id: "c3_5", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c3_6", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c3_7", points: 0.14, match: "number", tol: 0, accept: ["1"] }] },
                { cells: ["sw", { input: true, id: "c4_1", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c4_2", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c4_3", points: 0.14, match: "alias", accept: ["X"] }, { input: true, id: "c4_4", points: 0.16, match: "binary", accept: ["00"] }, { input: true, id: "c4_5", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c4_6", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c4_7", points: 0.14, match: "number", tol: 0, accept: ["0"] }] },
                { cells: ["beq", { input: true, id: "c5_1", points: 0.14, match: "number", tol: 0, accept: ["1"] }, { input: true, id: "c5_2", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c5_3", points: 0.14, match: "alias", accept: ["X"] }, { input: true, id: "c5_4", points: 0.16, match: "binary", accept: ["01"] }, { input: true, id: "c5_5", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c5_6", points: 0.14, match: "number", tol: 0, accept: ["0"] }, { input: true, id: "c5_7", points: 0.14, match: "number", tol: 0, accept: ["0"] }] }
              ]
            },
            {
              id: "e3_q15_c",
              type: "blanks",
              title: "（2）分支超范围检查：`0x0040: beq x5, x6, FAR` 目标 `FAR=0x1100`（偏移 +4288 B）：",
              points: 2,
              items: [
                { id: "e3_q15c_1", label: "标准 RV32 单周期能直接执行吗（填 能 / 不能）", points: 0.5, match: "alias", accept: ["不能"] },
                { id: "e3_q15c_2", label: "假设 4B 对齐，将左移 1 改为左移 2 后最大正偏移字节数", points: 1.5, match: "number", tol: 0, accept: ["8188"] }
              ],
              explanation: "4288 > +4094 超界；利用 4B 对齐将 Shift left 1 改为 Shift left 2 后范围扩至 [-8192, +8188]。"
            },
            {
              id: "e3_q15_b",
              type: "open",
              title: "（3）解释 `sw/beq` 中 `MemtoReg=X` 的含义（1 分）；并设计 `bgtz_inc rs1, L`（若 old_R[rs1]>0 则 R[rs1]++ 且跳转，否则仅 PC+4）的数据通路改动、控制条件与 `WriteAddr` 连接位（6 分）",
              points: 7,
              solution: "1）因 `RegWrite=0`，写回 MUX 结果不写回 RF，故 `MemtoReg=X`。\n2）若主 ALU 判 `>0`（B 口加 MUX 选 0，判断 !Zero 且符号位为 0），则需加专用 `+1` 加法器算 `ReadData1+1`；`WriteAddr` 前加 MUX 选 `inst[19:15]`（rs1）；`WriteData` 前加 MUX 选 `+1` 加法器输出；当且仅当 `old_R[rs1] > 0` 时 `PCSrc=1, RegWrite=1`。",
              rubric: [
                { text: "正确解释因 RegWrite=0 故 MemtoReg=X", points: 1 },
                { text: "设计专用 +1 加法器、ALU 判零及 WriteAddr/WriteData 前置 MUX", points: 3 },
                { text: "正确写出 PCSrc/RegWrite 条件（old_R[rs1]>0）且 WriteAddr 接 inst[19:15]", points: 3 }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e3_s6",
      shortTitle: "六、综合流水线 (18分)",
      title: "六、【第四章重点 B】五级流水线综合时空图、逐拍前递与分支预测（18 分）",
      questions: [
        {
          id: "e3_q16_pl",
          navLabel: "16",
          type: "composite",
          title: "16. 时空图、指定周期前递状态表与分支预测 CPI（18 分）",
          stem: [
            { type: "p", text: "支持完整前递（EX→EX `10` 与 MEM→EX `01`，无前递 `00`）、Load-Use 停顿检测及 ID 级分支判断与冲刷（RF 前半写后半读），假设 `R[x13] == R[x14]`：" },
            { type: "code", text: "I1: lw   x5, 0(x10)\nI2: add  x6, x5, x11\nI3: sub  x7, x6, x12\nI4: or   x8, x6, x7\nI5: beq  x13, x14, TARGET\nI6: and  x15, x1, x2\n...\nTARGET:\nI7: addi x9, x0, 1" }
          ],
          parts: [
            {
              id: "e3_q16_a",
              type: "open",
              isCode: true,
              title: "（1）画出 CC1 到 I7 完成 WB 的完整流水线时空图（8 分）",
              points: 8,
              solution: [{ type: "code", text: "I1: IF  ID  EX  MEM WB\nI2:     IF  ID  STALL EX  MEM WB\nI3:         IF  STALL ID  EX  MEM WB\nI4:                   IF  ID  EX  MEM WB\nI5:                       IF  ID  EX  MEM WB\nI6:                           IF(FLUSH)\nI7:                               IF  ID  EX  MEM WB  (CC12)" }],
              rubric: [
                { text: "正确绘出 I2/I3 在 CC4 停顿及 I6 在 CC7 被 ID 冲刷的完整时空图", points: 8 }
              ]
            },
            {
              id: "e3_q16_fwd",
              type: "table",
              title: "（2）填写 CC5、CC6、CC7 前递单元输入与输出表（寄存器写十进制编号；气泡无写可填 `0` 或 `x`）：",
              points: 4,
              columns: ["周期 (EX指令)", "ID/EX.rs1", "ID/EX.rs2", "EX/MEM.rd", "MEM/WB.rd", "ForwardA", "ForwardB"],
              rows: [
                {
                  cells: [
                    "CC5 (I2)",
                    { input: true, id: "e3_f5_1", points: 0.2, match: "number", tol: 0, accept: ["5"] },
                    { input: true, id: "e3_f5_2", points: 0.2, match: "number", tol: 0, accept: ["11"] },
                    { input: true, id: "e3_f5_3", points: 0.2, match: "alias", accept: ["0", "x", "-", "无"] },
                    { input: true, id: "e3_f5_4", points: 0.2, match: "number", tol: 0, accept: ["5"] },
                    { input: true, id: "e3_f5_5", points: 0.25, match: "binary", accept: ["01"] },
                    { input: true, id: "e3_f5_6", points: 0.25, match: "binary", accept: ["00"] }
                  ]
                },
                {
                  cells: [
                    "CC6 (I3)",
                    { input: true, id: "e3_f6_1", points: 0.2, match: "number", tol: 0, accept: ["6"] },
                    { input: true, id: "e3_f6_2", points: 0.2, match: "number", tol: 0, accept: ["12"] },
                    { input: true, id: "e3_f6_3", points: 0.2, match: "number", tol: 0, accept: ["6"] },
                    { input: true, id: "e3_f6_4", points: 0.2, match: "number", tol: 0, accept: ["5"] },
                    { input: true, id: "e3_f6_5", points: 0.25, match: "binary", accept: ["10"] },
                    { input: true, id: "e3_f6_6", points: 0.25, match: "binary", accept: ["00"] }
                  ]
                },
                {
                  cells: [
                    "CC7 (I4)",
                    { input: true, id: "e3_f7_1", points: 0.2, match: "number", tol: 0, accept: ["6"] },
                    { input: true, id: "e3_f7_2", points: 0.2, match: "number", tol: 0, accept: ["7"] },
                    { input: true, id: "e3_f7_3", points: 0.25, match: "number", tol: 0, accept: ["7"] },
                    { input: true, id: "e3_f7_4", points: 0.25, match: "number", tol: 0, accept: ["6"] },
                    { input: true, id: "e3_f7_5", points: 0.25, match: "binary", accept: ["01"] },
                    { input: true, id: "e3_f7_6", points: 0.25, match: "binary", accept: ["10"] }
                  ]
                }
              ],
              explanation: "CC5 I2 从 MEM/WB(I1) 取 x5；CC6 I3 从 EX/MEM(I2) 取 x6；CC7 I4 同时从 MEM/WB(I2) 取 x6（ForwardA=01）和从 EX/MEM(I3) 取 x7（ForwardB=10）。"
            },
            {
              id: "e3_q16_b",
              type: "blanks",
              title: "（3）结束周期与预测额外 CPI（分支占 20%，误预测罚 1 周期，2 位预测准确率 90%）：",
              points: 6,
              items: [
                { id: "e3_q16_1", label: "I7 在第几周期完成 WB", points: 2, match: "number", tol: 0, accept: ["12"] },
                { id: "e3_q16_2", label: "90% 准确率 2 位预测器产生的额外 CPI", points: 2, match: "number", tol: 0.002, accept: ["0.02"] },
                { id: "e3_q16_3", label: "若原“总是不跳转”约 50% 跳转（额外 CPI=0.10），额外 CPI 降低了多少", points: 2, match: "number", tol: 0.002, accept: ["0.08"] }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e3_s7",
      shortTitle: "七、压轴存储 (16分)",
      title: "七、【第五章重点】存储层次压轴综合（16 分）",
      questions: [
        {
          id: "e3_q17",
          navLabel: "17",
          type: "blanks",
          points: 6,
          title: "17. 128×128 `int`（4 B）矩阵行优先下在全相联、LRU、写分配、32 B 块数据 Cache 上执行分块转置：",
          items: [
            { id: "e3_q17_1", label: "矩阵起始地址按多少字节对齐", points: 1, match: "number", tol: 0, accept: ["32"] },
            { id: "e3_q17_2", label: "理想最低数据 Cache 缺失率（%）", points: 2, match: "percent", accept: ["12.5", "12.5%"] },
            { id: "e3_q17_3", label: "维持最低缺失率所需的最小 Cache 容量（字节）", points: 3, match: "number", tol: 0, accept: ["320"] }
          ],
          explanation: "32B 块含 8 个 int，理想缺失率 1/8 = 12.5%；8×8 分块需 8 个 ans 块 + 2 个 M 行缓冲块 = 10 块 = 320 B 防 LRU 自驱逐。"
        },
        {
          id: "e3_q18",
          navLabel: "18",
          type: "composite",
          title: "18. 16 位 VA → 14 位 PA → 1 KiB 2 路组相联物理 Cache 全链路追踪（10 分）",
          stem: "页面 256 B；4 项全相联 LRU TLB 初始（MRU→LRU）：`0x09→0x11, 0x03→0x2C, 0x12→0x07, 0x05→0x1A`；页表：`VPN 0x08 → PPN 0x1B`；Cache：1 KiB、2 路组相联、16 B 块、初态空。",
          parts: [
            {
              id: "e3_q18_a",
              type: "blanks",
              title: "（1）14 位物理地址 Cache 字段划分（填位数）：",
              points: 3,
              items: [
                { id: "e3_q18_1", label: "Block Offset 位数", points: 1, match: "number", tol: 0, accept: ["4"] },
                { id: "e3_q18_2", label: "Set Index 位数", points: 1, match: "number", tol: 0, accept: ["5"] },
                { id: "e3_q18_3", label: "Cache Tag 位数", points: 1, match: "number", tol: 0, accept: ["5"] }
              ]
            },
            {
              id: "e3_q18_b",
              type: "table",
              title: "（2）依次读 `0x0524`、`0x0838`、`0x083C` 补全追踪表（Tag/PPN/PA/VPN/VPO 十六进制，Set/Offset 十进制，命中 Yes/No）",
              points: 7,
              columns: ["VA", "VPN", "VPO", "TLB命中", "PPN", "PA", "Cache Tag", "Set", "Offset", "Cache命中"],
              rows: [
                {
                  cells: [
                    "0x0524",
                    { input: true, id: "e3_t1_vpn", points: 0.2, match: "hex", accept: ["0x05", "5"] },
                    { input: true, id: "e3_t1_vpo", points: 0.2, match: "hex", accept: ["0x24", "24"] },
                    { input: true, id: "e3_t1_tlb", points: 0.2, match: "alias", accept: ["Yes", "是", "hit"] },
                    { input: true, id: "e3_t1_ppn", points: 0.2, match: "hex", accept: ["0x1A", "1A"] },
                    { input: true, id: "e3_t1_pa", points: 0.5, match: "hex", accept: ["0x1A24"] },
                    { input: true, id: "e3_t1_tag", points: 0.3, match: "hex", accept: ["0x0D", "D"] },
                    { input: true, id: "e3_t1_set", points: 0.2, match: "number", tol: 0, accept: ["2"] },
                    { input: true, id: "e3_t1_off", points: 0.2, match: "number", tol: 0, accept: ["4"] },
                    { input: true, id: "e3_t1_hit", points: 0.3, match: "alias", accept: ["No", "否", "miss"] }
                  ]
                },
                {
                  cells: [
                    "0x0838",
                    { input: true, id: "e3_t2_vpn", points: 0.2, match: "hex", accept: ["0x08", "8"] },
                    { input: true, id: "e3_t2_vpo", points: 0.2, match: "hex", accept: ["0x38", "38"] },
                    { input: true, id: "e3_t2_tlb", points: 0.2, match: "alias", accept: ["No", "否", "miss"] },
                    { input: true, id: "e3_t2_ppn", points: 0.2, match: "hex", accept: ["0x1B", "1B"] },
                    { input: true, id: "e3_t2_pa", points: 0.5, match: "hex", accept: ["0x1B38"] },
                    { input: true, id: "e3_t2_tag", points: 0.3, match: "hex", accept: ["0x0D", "D"] },
                    { input: true, id: "e3_t2_set", points: 0.2, match: "number", tol: 0, accept: ["19"] },
                    { input: true, id: "e3_t2_off", points: 0.2, match: "number", tol: 0, accept: ["8"] },
                    { input: true, id: "e3_t2_hit", points: 0.3, match: "alias", accept: ["No", "否", "miss"] }
                  ]
                },
                {
                  cells: [
                    "0x083C",
                    { input: true, id: "e3_t3_vpn", points: 0.2, match: "hex", accept: ["0x08", "8"] },
                    { input: true, id: "e3_t3_vpo", points: 0.2, match: "hex", accept: ["0x3C", "3C"] },
                    { input: true, id: "e3_t3_tlb", points: 0.2, match: "alias", accept: ["Yes", "是", "hit"] },
                    { input: true, id: "e3_t3_ppn", points: 0.2, match: "hex", accept: ["0x1B", "1B"] },
                    { input: true, id: "e3_t3_pa", points: 0.5, match: "hex", accept: ["0x1B3C"] },
                    { input: true, id: "e3_t3_tag", points: 0.3, match: "hex", accept: ["0x0D", "D"] },
                    { input: true, id: "e3_t3_set", points: 0.2, match: "number", tol: 0, accept: ["19"] },
                    { input: true, id: "e3_t3_off", points: 0.2, match: "number", tol: 0, accept: ["12"] },
                    { input: true, id: "e3_t3_hit", points: 0.4, match: "alias", accept: ["Yes", "是", "hit"] }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "e3_s8",
      shortTitle: "八、跨章I/O (4分)",
      title: "八、跨章 I/O 与缺页异常（4 分）",
      questions: [
        {
          id: "e3_q19",
          navLabel: "19",
          type: "open",
          points: 4,
          title: "19. 当进程访问一个尚未调入内存、但有磁盘后备的页面时：（1）按先后顺序写出软硬件协同处理的 4 个核心步骤（涉及缺页异常、OS 调度、DMA 搬运、完成中断与页表更新，2.5 分）；（2）对比缺页异常与 DMA 完成中断在触发来源及恢复返回点上的不同（1.5 分）。",
          solution: "1）4 步：① 访存缺页陷入 OS；② OS 分配页框、设置 DMA 参数并启动读盘；③ DMA 夺总线将磁盘数据直接搬入主存页框后发完成中断；④ OS 置页表 Valid=1 更新 TLB，返回重新执行原缺页指令。\n2）区别：缺页异常由当前指令内部同步触发，返回重新执行原指令；DMA 中断由外设异步发起，返回下一条无关指令继续执行。",
          rubric: [
            { text: "写出 OS 调度 DMA 读盘、完成中断、更新页表并重执的 4 步流程", points: 2.5 },
            { text: "准确区分缺页同步/重执原指令 vs DMA 异步/继续下条指令", points: 1.5 }
          ]
        }
      ]
    }
  ]
});
