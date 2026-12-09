#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Generate Wave 64 canonical Six-Layer frontier chapters, concept paths, and DAG connections."""
from __future__ import annotations
import json
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"

SYS_PY_RAW = (DIST / "labs" / "frontier-systems-cloud" / "frontier_systems_lab.py").read_text(encoding="utf-8")
AIA_PY_RAW = (DIST / "labs" / "frontier-ai-agent" / "frontier_ai_agent_lab.py").read_text(encoding="utf-8")


def lab_embed_block(anchor_id: str, pack: str, script_name: str, raw_source: str, rows: list[tuple[str, str, str]]) -> str:
    tr_html = "".join(
        f"<tr><td><code>{escape(k)}</code></td><td><code>{escape(v)}</code></td><td>{escape(desc)}</td></tr>"
        for k, v, desc in rows
    )
    return (
        f'<div id="{anchor_id}"><p>运行本机确定性核对脚本 <code>{script_name}</code>，无需任何第三方依赖即可复现本章核心物理与架构账本：</p>'
        f'<div class="code-block"><div class="code-head"><span>SHELL</span><button class="copy" data-copy-code>复制代码</button></div>'
        f'<pre><code>python3 -B dist/labs/{pack}/{script_name} &gt; /tmp/{pack}_result.json\n'
        f'python3 -m json.tool /tmp/{pack}_result.json</code></pre></div>'
        f'<div class="table-wrap"><table><thead><tr><th>核对字段</th><th>实测输出值</th><th>核验说明</th></tr></thead>'
        f'<tbody>{tr_html}</tbody></table></div>'
        f'<details class="full-code"><summary>展开完整 {script_name} · 与下载包逐字节一致</summary>'
        f'<div class="code-block"><div class="code-head"><span>PYTHON</span><button class="copy" data-copy-code>复制代码</button></div>'
        f'<pre><code>{escape(raw_source)}</code></pre></div></details>'
        f'<p data-download-note><a href="labs/{pack}.zip" download>下载完整实验包 {pack}.zip ↗</a> · '
        f'<a href="labs/{pack}/README.md">运行说明与边界 ↗</a> · '
        f'<a href="labs/{pack}/validation.json">源码哈希与实跑记录 ↗</a>。</p></div>'
    )


CHAPTERS = [
    {
        "id": "cpo-ocs-liquid-power",
        "module": "network",
        "number": "C2.6",
        "title": "硅光互连与百千瓦机柜底座：CPO 共封装光学、OCS 光交换拓扑与液冷供电协同",
        "desc": "突破铜缆趋肤效应与 1.6T 光模块 DSP 功耗墙：拆解 CPO 共封装硅光引擎、MEMS 光电路交换（OCS）动态拓扑重配，以及 120 kW 机柜 54V 母排峰值削波与冷板液冷流量方程。",
        "intro": "算清 576 端口 1.6T 机柜光互连立省 10.08 kW（3.69×）、OCS 12 ms 免光电转换绕障与 72 卡同步 68.4 kW 瞬态电流阶跃账本。",
        "level": "物理底座 + 账本核对",
        "minutes": 36,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["硅光互连", "CPO", "OCS光交换", "液冷机柜", "54V母排"],
        "baseline": "Python 3 标准库确定性复算 · 硅光功耗与热力学账本核验",
        "prereq": "先掌握 C2.4 超节点互连与智算中心（NVLink 机柜背板、RoCE 胖树与液冷基础）。",
        "objectives": [
            "量化 224G SerDes 时代 PCB 走线插损与 1.6T 可插拔光模块 DSP 重定时器功耗墙（24 W/port vs CPO 6.5 W/port）",
            "拆解 CPO 共封装光学与外置可热插拔激光源（ELSFP）在芯片热耦合与激光器失效率解耦上的物理设计",
            "掌握 MEMS / 压电光电路交换机（OCS）零比特功耗光电旁路原理，设计基于 OCS 的 3D Torus / 轨道动态故障重配拓扑",
            "核算 72 卡机柜 All-Reduce 同步唤醒引发的 68.4 kW 微秒级瞬态阶跃（dI/dt）、超级电容削峰与 134.5 L/min 冷板液冷热平衡"
        ],
        "sections": [
            [
                "224G SerDes 铜走线插损与可插拔光模块 DSP 功耗墙",
                "<p>当单通道电口速率从 56G、112G PAM4 迈向 **224G PAM4**（支撑 800G / 1.6T 交换端口）时，奈奎斯特基频高达 56 GHz。在此高频下，高速印刷电路板（Megtron-7/8 超低损耗板材）的趋肤效应（Skin Effect）与介质损耗呈指数恶化——信号从交换机中心 ASIC 芯片穿过封装基板、长达 25～30 厘米的主板走线抵达前面板 OSFP 笼子时，通道插入损耗（Insertion Loss）往往突破 `30～35 dB`。为了把严重畸变的眼图重新睁开，传统可插拔光模块内部必须塞入一颗高功耗 3nm/5nm **DSP（数字信号处理）重定时器芯片**，结果单只 1.6T 可插拔光模块满载功耗飙升至 `pluggable_1600g_watts = 24.0` W。</p>"
                "<p>放到单机柜 `optical_ports_per_rack = 576` 个跨柜光端口的万卡超节点集群里算总账：仅前面板光模块本身就要白白吃掉 `13.824 kW` 电力（占整台交换机系统功耗的 45% 以上！），更致命的是 1U 面板截面积极其狭窄，64 只 24 W 光模块紧贴排列形成局部热岛，一旦模块壳温突破 70°C，激光器波长漂移与暗电流激增便会诱发集群高频链路闪断（Link Flapping）。</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>光互连形态（单口 1.6T 基准）</th><th>ASIC 至光引擎电走线距离</th><th>单端口典型功耗</th><th>576 口整柜光功耗</th><th>可维护性与工程权衡</th></tr></thead><tbody>"
                "<tr><td>传统 DSP 可插拔模块（OSFP）</td><td><code>250～300 mm</code> 主板走线</td><td><code>24.0 W</code></td><td><code>13.824 kW</code></td><td>热插拔即换即走，但功耗与面板散热触顶</td></tr>"
                "<tr><td>LPO（线性直驱可插拔光学）</td><td><code>150～200 mm</code> 极短低损线</td><td><code>11.5 W</code></td><td><code>6.624 kW</code></td><td>砍掉模块内 DSP 降延迟，但误码率对主机通道极挑剔</td></tr>"
                "<tr><td><strong>CPO（共封装硅光引擎）</strong></td><td><strong><code>&lt; 15 mm</code> 同封装基板</strong></td><td><strong><code>6.5 W</code></strong></td><td><strong><code>3.744 kW</code></strong></td><td><strong>立省 <code>10.08 kW</code>（<code>3.69×</code>），须靠外置激光源解耦寿命</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "CPO 共封装硅光引擎与 ELSFP 外置激光源热解耦",
                "<p>**CPO（Co-Packaged Optics，共封装光学）** 的核心物理思想是“把光电转换搬进交换芯片家门口”：利用硅光（Silicon Photonics）工艺在硅晶圆上蚀刻波导、马赫-曾德尔或微环调制器（MRM）与锗硅光电探测器，将 8～16 颗 3.2T/6.4T 硅光引擎（Optical Engine）直接与主交换 ASIC 共封装在同一块有机基板或硅中介层上。电信号传输距离从 300 毫米骤缩至 **15 毫米以内**，通道插损压低到 `4～6 dB`，彻底淘汰了模块侧沉重的 DSP 重定时器，仅需极低功耗的模拟跨阻放大器（TIA）与驱动器，使等效 1.6T 端口光功耗降至 `cpo_engine_watts = 6.5` W，单柜立省 `saved_optical_kw = 10.08` kW（达成 `3.69×` 能效跃升）。</p>"
                "<p>然而早期 CPO 曾面临一道令运维团队闻之色变的死穴：**激光器热失效耦合**。磷化铟（InP）连续波激光器（CW Laser）是对温度最敏感的有源器件，交换 ASIC 满载结温常达 85～95°C，若把激光器直接焊死在 ASIC 旁，高温会使激光器失效率暴增十倍——一旦单颗激光器烧毁，难道要把整块价值数万美元的 51.2T/102.4T 交换芯片返厂报废？工业界最终通过 **ELSFP（External Laser Small Form-Factor Pluggable，外置可插拔盲插激光源）** 完美破局：将纯粹发光的连续波激光器阵列保留在冷风入口的前面板笼子内（维持 35～45°C 低温运行，支持在线热插拔更换），通过保偏光纤（PMF）将纯净连续光引入内部硅光调制器。有源易损件在面板可插拔、无源高可靠硅光调制器在封装内贴近 ASIC，由此兼顾了超低功耗与数据中心级可维护性。</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/hw-cpo-ocs-liquid-power.svg\" alt=\"CPO 共封装硅光、OCS 光电路交换与 120 kW 机柜液冷供电协同架构\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>CPO 硅光引擎消除 1.6T DSP 功耗墙（立省 10.08 kW）、MEMS OCS 零光电转换 12 ms 动态拓扑重配，以及 72 卡机柜超级电容削峰与冷板液冷闭环。</figcaption></figure>"
            ],
            [
                "OCS 光电路交换机：零比特功耗反射镜与动态拓扑重配",
                "<p>即便有了 CPO，传统三层 Clos 胖树（Fat-Tree）在大规模扩展至数万卡时，核心层（Spine）依然要消耗海量光端口做重复的 **O-E-O（光→电→分组查表→光）** 转换，不仅引入数百纳秒交换延迟，而且每当底层单通道速率从 400G 升级到 800G、1.6T 时，核心层电交换机与光模块必须全盘推倒重买。以 Google TPU 超算集群（Jupiter / Apollo OCS）为代表的另一条架构路线，在汇聚/核心层引入了 **OCS（Optical Circuit Switch，全光电路交换机）**。</p>"
                "<p>OCS 内部完全不解析以太网帧头，也不做任何光电转换，而是利用二维 **MEMS 微机电反射镜阵列**（或压电陶瓷光纤准直器）在自由空间内偏转角度，直接把入纤光子物理折射进目标出纤！这一物理机制带来三大颠覆性红利：第一是**速率与协议透明（Bit-rate Agnostic）**，同一台 MEMS OCS 整机功耗不足 150 W（折算单端口仅约 1 W，数据包转发期比特功耗趋近 `0 W`），无需更换硬件即可透明承载 400G、800G 乃至未来 3.2T 波分信号；第二是**按作业并行图动态塑形拓扑**，控制面可在 `ocs_reconfig_ms = 12.0` ms 内偏转镜面，为 3D 并行训练作业动态拼出无阻塞 3D Torus 环网或高带宽流水线直连通道；第三是**在线故障绕行（Fault Bypass）**，当某台机柜或上联链路宕机时，OCS 秒级重连健康邻居绕过坏点，无需预留昂贵的 1:1 冗余电核心交换层。</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>OCS 光电路交换拓扑控制器：故障机柜旁路与环网重连状态机 <small>Python</small></span><button data-copy-code aria-label=\"复制 OCS 拓扑代码\">复制代码</button></div><pre tabindex=\"0\"><code>def reconfigure_ocs_ring(healthy_pods: list[int], failed_pod: int) -&gt; list[tuple[int, int]]:\n    # 剔除故障超节点并在 12 ms MEMS 镜面偏转窗口内闭合双向光环路\n    active = [p for p in healthy_pods if p != failed_pod]\n    return [(active[i], active[(i + 1) % len(active)]) for i in range(len(active))]</code></pre></div>"
            ],
            [
                "百千瓦机柜供电挑战：72 卡同步 dI/dt 脉冲与母排电容削峰",
                "<p>当单机柜通过液冷背板高密塞入 `gpus_per_rack = 72` 颗旗舰加速卡（外加 36 颗 CPU 与多台 NVLink/CPO 交换机）时，整柜稳态 IT 功耗跃升至 `rack_it_load_kw = 122.4` kW——这相当于把整栋写字楼的配电负荷浓缩进占地不到 1 平方米的机柜里。如果沿用传统 12V 铜排供电，传输 122.4 kW 需要超过 `10,200 A` 的恐怖电流，铜排焦耳热损耗（I<sup>2</sup>R）与压降根本无法收敛；因此百千瓦级 AI 机柜全面转向 **48V / 54V 直流盲插母排（DC Busbar）**（甚至探索 ±400V 高压直流直进机柜），将母排电流压缩 4.5 倍、传输欧姆损耗削减逾 **20 倍**。</p>"
                "<p>比稳态高功耗更凶险的是分布式训练特有的**微秒级同步功率阶跃（Synchronous Power Step / <code>dI/dt</code> 冲击）**：在万卡同步数据并行或流水线训练中，所有 GPU 在等待集合通信栅栏（NCCL All-Reduce Barrier）结束的瞬间同时从约 `250 W` 空闲态切入满载 Tensor Core 矩阵乘（`1,200 W` 峰值），单卡瞬间跳变 `950 W`，整柜 72 卡在 **不足 80 微秒** 内同步拉起 `transient_step_kw = 68.4` kW 的陡峭阶跃负载；反过来一旦遇到断点保存或异常停机，又在数十微秒内集体掉载！传统市电变压器与开关电源环路响应在毫秒级，若无缓冲，80 微秒的抽流会瞬间拉塌 54V 母排电压触发全柜欠压保护掉电（UVLO），而集体掉载又会在上级配电网激起剧烈谐波振荡。现代智算机柜必须在电源架（Power Shelf）内并联 **锂电 BBU + 超级电容混合削峰池（Supercapacitor Peak Shaving）**，并在 GPU 固件层启用微秒级斜率控制（Slew-rate Pacing），将方波脉冲平滑为电网可承受的梯形斜坡。</p>"
            ],
            [
                "单相冷板液冷热力学账本：CDU 流量、温差与露点防凝露红线",
                "<p>传统精密空调风冷的物理散热天花板停留在单柜 20～35 kW；面对 `122.4 kW` 的高密热流密度，风冷即使把风扇开到啸叫也吹不透高密刀片，且风扇自身就要消耗逾 15% 的附加电力。水的体积比热容是空气的 **3,500 倍以上**、导热系数是空气的 24 倍，因此百千瓦机柜必须采用 **DLC（Direct-to-Chip 单相冷板直接液冷）**：微通道铜制微冷板紧贴 GPU/CPU/NVSwitch 顶盖带走 `liquid_capture_ratio = 88%` 的核心热量（约 `107.71 kW`），剩余 12% 的内存/供电/光模块余热由机柜后门热交换器（RDHx）或低速静音风道吸收，将机房整场 PUE 压低至 `1.08～1.12`。</p>"
                "<p>架构师必须熟练运用热力学稳态方程核算 **CDU（冷量分配单元）** 的二次侧循环流量契约：设去离子水或低浓度丙二醇冷却液比热容 <code>C<sub>p</sub> = 4.184 kJ/(kg·°C)</code>，规定进出液温差 <code>ΔT = 11.5 °C</code>（例如 `32°C` 进液、`43.5°C` 回液，支持全年室外干冷塔自然冷却免开压缩机），则单柜最低额定流量为：</p>"
                "<p><code>V_flow (L/min) = [Q_liquid / (C_p × ΔT)] × 60 = [(122.4 × 0.88) / (4.184 × 11.5)] × 60 ≈ 134.5 L/min</code></p>"
                "<p>这里藏着一条生死攸关的机房红线——**露点温度（Dew Point）控制**：二次侧供液温度决不能盲目调低到 18°C 以下！一旦供液温度低于机房空气露点温度，冰凉的快换接头（UQD）与歧管外壁会凝结水珠并滴落到 54V 母排或 PCIe 金手指上引发短路炸机。生产 CDU 控制环路必须实时联动机房温湿度传感器，强制保持 `T_supply >= T_dew_point + 3.0°C` 的安全裕度。</p>"
            ],
            [
                "光电与供电控制面协同：从链路闪断预测到热节流感知调度",
                "<p>在百千瓦硅光液冷超节点中，硬件物理层不再是对上层 Kubernetes 与训练调度器不可见的黑盒，而是通过带外基板管理控制器（BMC / Redfish 遥测）与带内 CMIS 光模块寄存器构成**跨层预防性自愈闭环**。例如外置 ELSFP 激光源与 CPO 接收端持续上报激光器偏置电流（Laser Bias Current）与接收光功率（Rx Optical Power dBm）以及 FEC 纠错前误码率（Pre-FEC BER）：当 Pre-FEC BER 从健康的 10<sup>-9</sup> 缓慢爬升至 10<sup>-5</sup> 预警线（尚未触发丢包断链！）时，控制面即可判定该光通道老化或端面污染，提前在训练 Step 间隙命令上层 OCS 切换备用光路并隔离告警，将原本会导致万卡回滚的突发断网消弭于无形。</p>"
                "<p>同理，在液冷与供电侧，当某台刀片的冷板微流道因杂质轻微堵塞导致单卡结温逼近 `83°C` 热节流阈值（Thermal Throttling），哪怕只降频 15%，在同步集合通信中也会变成拖慢全集群的木桶短板（Straggler）。基础设施监控必须将 `GPU_TEMP_MARGIN`、`CLOCK_THROTTLE_REASON` 与歧管压差纳秒级关联：一旦确认是物理流道阻力上升而非室温波动，立即将该节点标记为 `Cordon` 并在下一检查点迁出作业、切入热备节点。</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>物理层退化前兆信号</th><th>遥测采集源</th><th>未干预时的灾难后果</th><th>跨层主动自愈动作</th></tr></thead><tbody>"
                "<tr><td><code>Pre-FEC BER &gt; 1e-5</code> 或 Rx 光功率跌落 3dB</td><td>CMIS 寄存器 / CPO 引擎遥测</td><td>数小时后突发 Link Down 打断 All-Reduce</td><td>Step 边界触发 OCS 12ms 切备纤 + 工单换 ELSFP</td></tr>"
                "<tr><td>单卡冷板温升偏离同柜均值 <code>+8°C</code></td><td>GPU NVML + 歧管流量/压差计</td><td>单卡触发 85°C 硬件降频拖慢万卡 MFU 20%</td><td>立即打污点隔离节点，调热备机从异步检查点接管</td></tr>"
                "<tr><td>机房湿度骤升使露点逼近供液温度 <code>&lt; 2°C</code></td><td>机房温湿度探头 + CDU PLC</td><td>快换盲插头外壁结露滴水引发母排短路</td><td>CDU 三通阀秒级自动抬升二次侧供液温度并拉响除湿告警</td></tr>"
                "</tbody></table></div>"
            ],
            [
                "确定性实验：复算 CPO 节电账本、功率阶跃与冷板流量",
                "<p>运行本章配套的纯 Python 3 标准库确定性脚本 <code>frontier_systems_lab.py</code>，复算 576 端口 1.6T 机柜从可插拔 DSP 光模块升级至 CPO 的节电账本、72 卡同步功率脉冲幅度，以及 122.4 kW 机柜在 88% 液冷捕获率与 11.5°C 温差下的额定冷却液流量：</p>"
                + lab_embed_block(
                    "cpo-ocs-liquid-power-run",
                    "frontier-systems-cloud",
                    "frontier_systems_lab.py",
                    SYS_PY_RAW,
                    [
                        ("pluggable_optical_kw → cpo_optical_kw", "13.824 → 3.744", "576 口 1.6T 整柜光功耗立省 10.08 kW（3.69× 压缩）"),
                        ("ocs_reconfig_ms", "12.0", "MEMS 光电路交换机免光电转换动态拓扑绕障时间（毫秒）"),
                        ("transient_step_kw", "68.4", "72 卡从空闲态同步跃入满载 GEMM 的微秒级功率阶跃"),
                        ("required_coolant_flow_lpm", "134.5", "122.4 kW 机柜（88% 液冷捕获、ΔT=11.5°C）所需最低流量（L/min）"),
                    ],
                )
            ],
            [
                "生产红线：光纤端面洁净度、漏液盲插防线与电网谐波治理",
                "<p>将 CPO、OCS 与百千瓦冷板液冷推向大规模量产机房时，必须死守三条物理工程红线。第一是**高芯数保偏光纤与盲插端面的洁净度铁律**：CPO 内部与 ELSFP 之间密集排布数十芯高功率连续激光光纤，一粒直径仅 5 微米的灰尘粘在连接器端面上，在数百毫瓦连续激光照射下会瞬间碳化烧蚀端面（Fiber Fuse 光纤熔毁效应）！现场运维严禁徒手裸拆内部光纤阵列，必须仅操作前面板防尘盲插 ELSFP 笼子。</p>"
                "<p>第二是**零滴漏盲插快换接头（Dripless UQD）与双层漏液绳联锁**：液冷刀片维护拔插瞬间若渗出半毫升导电冷却液落在下方电源架上即酿成事故。生产机柜必须采用正压平齐式无滴漏盲插快换头、将电源架（Power Shelf）物理布置在机柜最顶层（水往低处流，彻底杜绝上水下电！），并在每层托盘铺设绳式漏液传感器，一旦检出湿气立即在毫秒级切断该刀片 54V 电子保险丝（eFuse）并闭合电磁分水阀。第三是**训练谐波防共振治理**：曾有大型智算中心因千卡训练每个 Step 周期恰好落在 `0.5 Hz～2 Hz`，全集群每秒同步起伏数十兆瓦功率，竟与园区柴油发电机组调速器产生低频机电共振！在超大规模训练框架中引入微秒级跨作业错峰抖动或电源侧储能平滑，已是从芯片走向电网必修的系统工程课。</p>"
            ],
        ],
        "exercise": [
            "某 64 卡超节点机柜满载 IT 总功耗为 96 kW，配备 512 个 1.6T 跨柜光端口。若冷板液冷带走 85% 的热量，进液 30°C、回液 40°C（ΔT = 10°C，水比热容 4.184 kJ/(kg·°C)）：（1）将 512 个端口从 24 W 可插拔模块换为 6.5 W CPO 引擎可省下多少千瓦？（2）该机柜二次侧最低冷却水流量需多少 L/min？",
            "（1）光互连节电 = 512 × (24.0 - 6.5) / 1000 = 8.96 kW；（2）液冷带走热功率 Q = 96 × 0.85 = 81.6 kW，所需质量流量 = 81.6 / (4.184 × 10) ≈ 1.9503 kg/s，折合体积流量 = 1.9503 × 60 ≈ 117.0 L/min（工程设计通常再留 15%～20% 冗余裕度即约 135～140 L/min）。"
        ],
        "check": [
            "为什么在 224G SerDes / 1.6T 端口时代，CPO 共封装光学必须将连续波激光器拆成前面板外置可插拔的 ELSFP 模块？",
            "MEMS 光电路交换机（OCS）相比传统核心层分组电交换机省去了哪一步物理转换，从而实现了速率协议透明与 12 ms 拓扑动态重配？",
            "百千瓦级机柜为何严禁“上水下电”排布，且二次侧供液温度必须严格高于机房空气露点温度 3°C 以上？"
        ],
        "refs": ["gpu", "ncclNetwork", "rooflinePaper"],
        "related": ["nvlink-rdma-fabric", "megascale-goodput", "pcie-nvme-media"],
        "textbook": True,
    },
    {
        "id": "sched-ext-hugepages",
        "module": "foundation",
        "number": "P0.6",
        "title": "可编程内核调度与大页内存架构：sched_ext BPF 调度器、2MB/1GB 大页与 THP 抖动治理",
        "desc": "深挖大内存数据库与推理引擎的两大内核吞吐杀手：从四级页表 TLB 击穿与透明大页（THP）同步规整卡顿，走到 Linux 6.12+ sched_ext（BPF 可编程调度器）L3 缓存亲和派发与看门狗安全回退。",
        "intro": "算清 128 GiB 工作集启用 2 MiB 大页带来的 512× STLB 覆盖扩张、预留大页 233.3× 尾延迟收敛，以及 sched_ext 跨核簇迁移削减账本。",
        "level": "内核机制 + 账本核对",
        "minutes": 35,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["sched_ext", "eBPF调度器", "HugePages", "TLB", "THP抖动"],
        "baseline": "Python 3 标准库确定性复算 · 页表遍历与调度延迟账本核验",
        "prereq": "先掌握 P0.1 Linux 进程与 CPU 配额、P0.2 虚拟内存与 OOM 账本，以及 P0.5 CPU 多级缓存与 NUMA 拓扑。",
        "objectives": [
            "核算 128 GiB 大工作集在 4 KiB 标准页下的 3355 万页表项规模与四级页表遍历（Page Walk）停顿税",
            "辨析透明大页（THP=always）在内存碎片化后触发同步 Direct Compaction 导致 P999 暴涨至 42 ms 的故障机理，落地 hugetlbfs 与 madvise 分级策略",
            "剖析 Linux 6.12 合入主线的 sched_ext（scx）架构：掌握 struct sched_ext_ops 回调契约、全局/局部派发队列（DSQ）与 L3 末级缓存（LLC）域亲和",
            "验证 sched_ext 内核看门狗（30 秒饥饿自动卸载回退 EEVDF）与热更新灰度能力，安全加速微服务与推理工作线程"
        ],
        "sections": [
            [
                "四级页表遍历税：128 GiB 大内存工作集为何击穿 STLB",
                "<p>现代大模型主机缓存池、内存向量索引（HNSW）与高性能存储引擎单进程常驻内存动辄达到 `working_set_gib = 128` GiB 甚至数搜 TiB。在 Linux 默认 `4 KiB` 标准页粒度下，仅映射这 128 GiB 地址空间就需要整整 `pages_4k = 33,554,432`（三千三百五十五万）张物理页以及超过 `256 MiB` 的页表元数据！CPU 每次把虚拟地址（VA）翻译为物理地址（PA），首先查询片上极高速的 **TLB（快表，Translation Lookaside Buffer）**。然而受限于纳秒级寻址电路面积，主流服务器核心的二级共享快表（STLB）容量通常仅有 `stlb_entries = 2,048` 项左右。</p>"
                "<p>做一道惊心动魄的乘法：`2,048 × 4 KiB = 8.0 MiB`！也就是说，在 4 KiB 标准页下，CPU 快表能直接记住的热点地址半径仅有区区 **`tlb_reach_4k_mib = 8.0` MiB**——面对 128 GiB 随机访存（如指针追逐的图游走或哈希表探测），99.99% 的访存都会击穿 STLB！每次 TLB Miss，硬件页表遍历器（Page-Table Walker）都必须依次穿透 `PGD → PUD → PMD → PTE` 四级页表执行 4 次串行内存读取（在 KVM 虚拟机二维扩展页表 EPT 下更是恶化为 <code>(4 + 1) × 4 + 4 = 24</code> 次访存！），光地址翻译本身就会吞噬整颗 CPU **15%～25%** 的执行周期。</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>Linux 物理页粒度</th><th>映射 128 GiB 所需页数</th><th>2048 项 STLB 覆盖半径</th><th>缺页时硬件页表遍历级数</th><th>典型生产适用负载</th></tr></thead><tbody>"
                "<tr><td><code>4 KiB</code> 标准基础页</td><td><code>33,554,432</code> 页</td><td><code>8.0 MiB</code>（高频击穿）</td><td>4 级（PGD→PUD→PMD→PTE）</td><td>通用短生命周期进程、细粒度文件页缓存</td></tr>"
                "<tr><td><strong><code>2 MiB</code> 大页（PMD 级）</strong></td><td><strong><code>65,536</code> 页</strong></td><td><strong><code>4,096.0 MiB</code>（<code>512×</code>）</strong></td><td>3 级（PMD 直接置位 PSE 终结）</td><td><strong>JVM/数据库缓冲池、推理 KV 主机池、DPDK</strong></td></tr>"
                "<tr><td><strong><code>1 GiB</code> 巨页（PUD 级）</strong></td><td><strong><code>128</code> 页</strong></td><td><strong>百 GiB 级全覆盖零击穿</strong></td><td>2 级（PUD 直接映射整吉字节）</td><td><strong>超算 RDMA 注册钉页缓冲、微虚机大内存底盘</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "2 MiB / 1 GiB HugeTLB 物理短路机制与内存对齐收益",
                "<p>解决 TLB 容量墙最彻底的物理手段，是剪短页表树本身。在 x86-64 与 ARM64 页表硬件规范中，当第三级页目录项 **PMD** 上的大页标志位（PS / Block Descriptor）被置为 1 时，硬件地址翻译器无需再访问第四级 PTE 页表，直接将虚拟地址低 `21 bit` 作为页内偏移拼出连续的 **`2 MiB` 物理大页**！这一刀不仅省去了最后一级页表访存，更让同样 `2,048` 项 STLB 的直接覆盖半径从 `8.0 MiB` 暴涨 **`tlb_reach_expansion_x = 512.0` 倍** 直达 `tlb_reach_2m_mib = 4,096.0` MiB（4 GiB）；若进一步在启动期预留第二级 **PUD** 映射的 **`1 GiB` 巨页**，整个 128 GiB 工作集仅需 `pages_1g = 128` 项页表条目，即可常驻一级/二级大页 TLB 实现接近 **零 TLB Miss** 运行！</p>"
                "<p>除了消除页表遍历停顿，显式静态大页（`hugetlbfs` / `MAP_HUGETLB`）在 AI 与存储基础设施中还有两项隐藏大奖：第一，由于 `hugetlbfs` 物理页在内核里**永不参与 Swap 换出与 LRU 页回收扫描**，`kswapd` 内核线程不再浪费 CPU 遍历数千万个 `struct page` 结构体（通过 Linux **HVO — HugeTLB Vmemmap Optimization** 甚至能把每张 2 MiB 大页原本占用的 32 KiB `struct page` 元数据压缩回 4 KiB，为 128 GiB 内存额外省下近 `2 GiB` 纯内核开销）；第二，在向网卡 RDMA 或 `io_uring` 注册零拷贝 DMA 缓冲区时，物理连续的 1 GiB 巨页使网卡 MTT/PBL 硬件页表项骤减 26 万倍，彻底消除网卡侧 PCIe 地址翻译缓存抖动。</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/sys-sched-ext-hugepages.svg\" alt=\"Linux sched_ext BPF 调度器与 2MiB/1GiB 大页内存架构\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>从 4 KiB 四级页表抖动与 THP 42 ms 同步规整陷阱，跃升至 512× 覆盖半径的预留 HugeTLB 内存池与 Linux sched_ext BPF 末级缓存亲和调度。</figcaption></figure>"
            ],
            [
                "透明大页（THP=always）同步规整毛刺陷阱与分级治理",
                "<p>既然大页收益如此显著，为什么 Redis、MongoDB、TiDB 等几乎所有低延迟数据库官方文档的第一条装机警告都是 **`echo madvise > /sys/kernel/mm/transparent_hugepage/enabled`（严禁开启全局 `THP=always`）**？罪魁祸首在于**运行时物理内存碎片化引发的同步直接规整（Direct Memory Compaction）**。</p>"
                "<p>机器刚开机时，空闲物理内存大片连续，内核把普通 `malloc` 悄悄拼成 2 MiB 透明大页毫不费力；然而运行数天后，文件页缓存、网络 `sk_buff` 与小对象把物理内存切得像瑞士奶酪一样碎。此时一旦业务线程在热路径上分配内存触发缺页，全局 `THP=always` 会执拗地在当前用户线程上下文中同步启动 **内存规整器**：加锁冻结大片零散的 4 KiB 活动页、逐页拷贝搬家以腾出一块连续对齐的 2 MiB 物理空间，再批量冲刷多核 TLB（TLB Shootdown IPI 中断）！这一同步搬家过程会直接把在线请求线程挂起数万微秒，使原本 `0.18 ms` 的 P999 尾延迟瞬间炸出 `thp_always_compaction_p999_ms = 42.0` ms 的恐怖尖峰，而且对小对象稀疏分配还会造成严重的内存驻留集（RSS）虚胖放大。生产黄金准则是：**核心大内存池用启动期预留的 `hugetlbfs`（`0.18 ms` P999，尾延迟收敛 `233.3×`）；通用服务统一设为 `THP=madvise` + `defrag=defer+madvise`**，仅对显式调用 `madvise(addr, len, MADV_HUGEPAGE)` 的连续大数组启用大页，且碎片不足时立刻无阻塞降级回 4 KiB 页、交由后台 `khugepaged` 异步合并。</p>"
            ],
            [
                "通用内核调度器的两难与 Linux 6.12 sched_ext（BPF）破局",
                "<p>解决了内存页表抖动，系统内核的第二座大山是 **CPU 调度器**。Linux 主线默认的通用调度器（从早期 CFS 到 Linux 6.6 引入的 **EEVDF — 最早合格虚拟截止时间优先**）肩负着调和全球数十亿台设备（从手表、桌面到超算）的重任，追求的是绝对公平与最坏情况延迟有界，每修改十行调度启发式代码往往需要在内核邮件列表争论数年以防破坏某类负载。然而在现代多 Chiplet（芯粒）服务器（如单插槽内部包含 8～12 个独立 **CCD / L3 末级缓存域 LLC**，跨 CCD 通信延迟比同 CCD 高出 3～5 倍）上，微服务网关、游戏帧服务器与大模型推理引擎有着截然相反的极致调度诉求！</p>"
                "<p>Linux 6.12 正式合入主线的 **`sched_ext`（简称 `scx`，Extensible Scheduler Class）** 彻底改写了操作系统演进史：它在实时调度类（RT）与公平调度类（EEVDF）之间开辟了一个由 **eBPF 驱动的可热插拔内核调度类（`SCHED_EXT`）**。研发团队无需重新编译内核或重启宿主机，只需编写一段实现 `struct sched_ext_ops` 接口（包含 `select_cpu`、`enqueue`、`dispatch`、`running`、`stopping` 等回调）的 BPF C 程序，在毫秒级动态加载进生产内核，即可用几百行领域专属策略接管全机数十至数百颗物理核的派发决策！</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>sched_ext BPF 调度器核心回调：优先复用同 L3 缓存域（LLC）空闲核 <small>C</small></span><button data-copy-code aria-label=\"复制 sched_ext 代码\">复制代码</button></div><pre tabindex=\"0\"><code>s32 BPF_STRUCT_OPS(scx_llc_select_cpu, struct task_struct *p, s32 prev_cpu, u64 wake_flags) {\n    bool is_idle = false;\n    // 1. 首选唤醒前所在的原 CPU 或同一 L3 末级缓存簇（LLC Domain）内的空闲核\n    s32 cpu = scx_bpf_select_cpu_dfl(p, prev_cpu, wake_flags, &amp;is_idle);\n    if (is_idle) {\n        scx_bpf_dsq_insert(p, SCX_DSQ_LOCAL, SCX_SLICE_DFL, 0); // 直接推入目标核本地快道！\n        return cpu;\n    }\n    return prev_cpu;\n}</code></pre></div>"
            ],
            [
                "派发队列（DSQ）拓扑感知：按 LLC 缓存域隔离吵闹邻居",
                "<p>`sched_ext` 的核心调度抽象是 **DSQ（Dispatch Queue，派发队列）**。除内核内置的每核本地队列 `SCX_DSQ_LOCAL` 与全局队列 `SCX_DSQ_GLOBAL` 外，BPF 调度器可以按硬件物理拓扑创建任意多个自定义 DSQ——最具生产威力的模式正是 **Per-LLC DSQ（每个 L3 缓存簇一条共享工作窃取队列，如 `scx_lavd` 与 `scx_layered`）**。</p>"
                "<p>考虑一台运行着在线微服务 RPC 网关与后台日志压缩协程池的 128 核多 CCD 服务器：在通用负载均衡下，RPC 工作线程在等待 `io_uring` 或互斥锁短暂休眠数十微秒后被唤醒，常被均衡器迁移到另一颗空闲 CCD 的核心上执行，导致此前预热的数兆字节 L2/L3 指令与会话状态瞬间全部失效，跨核簇迁移加缓存重填耗时高达 `cfs_cross_ccd_migrate_us = 18.6` µs。采用 `scx_layered` 分层策略后，调度器将所有核按物理 L3 缓存划分 DSQ，并把在线 RPC 线程绑定在专属高优层、始终在同一 LLC 内的兄弟核心间流转（仅当整颗 LLC 饱和超阈值时才允许跨簇工作窃取），同时将后台批处理压缩限制在低优拾荒层，使线程唤醒派发与热缓存命中耗时压降至 `scx_llc_dsq_dispatch_us = 2.4` µs（达成 **`7.75×` 调度局部性提速**，整机尾延迟 P99 削减 30%～45%）。</p>"
            ],
            [
                "内核看门狗安全网：死锁饥饿 30 秒自动卸载回退 EEVDF",
                "<p>把操作系统最核心的 CPU 调度权交给线上动态加载的程序，架构师最担心的无疑是：“万一我写的 BPF 调度器存在逻辑漏洞——比如忘记从某个自定义 DSQ 里消费某个任务，或者把 `sshd` 运维终端饿死了，整台服务器岂不是彻底变砖失联？”</p>"
                "<p>`sched_ext` 从设计第一天起就在内核 C 代码侧筑起了**不可绕过的硬件级安全护栏**。第一道防线是前文所述的 **eBPF 静态验证器**，保证每次调度回调必在有界指令内结束、绝无越界踩内存导致的 Kernel Panic；第二道专门针对“合法停机但逻辑饿死任务”的终极防线是 **内核调度看门狗（`scx_watchdog`）**：内核后台持续追踪每一个处于 `TASK_RUNNING` 可运行态的任务，一旦发现任何可运行任务超过阈值（默认 `30 秒`，可通过 `timeout_ms` 压紧至数秒）仍未被 BPF 调度器派发上核，内核看门狗立即判定该 BPF 调度器失职，**原子卸载整套 BPF 调度程序，将全机所有线程无缝迁回主线 EEVDF 默认调度器**，并通过 `sysfs` 与 `dmesg` 记录精确的崩溃原因栈！这意味着研发团队第一次拥有了“在万台生产机器上灰度 A/B 测试新内核调度算法，出问题秒级无损退回默认内核”的超能力。</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>调度演进维度</th><th>传统修改内核源码（编译 LKM/内核）</th><th>用户态协程池（Go GMP / Tokio）</th><th>Linux 6.12+ <code>sched_ext (BPF)</code></th></tr></thead><tbody>"
                "<tr><td>全局可见性与抢占能力</td><td>全局可见全部进程与硬件中断</td><td>仅见进程内协程，对内核锁阻塞与邻居盲视</td><td><strong>全局可见全机线程、cgroup、NUMA 与 LLC</strong></td></tr>"
                "<tr><td>上线周期与重启代价</td><td>重新编译内核 + 排期重启宿主机（数周）</td><td>随业务二进制发布重启进程</td><td><strong>毫秒级热加载切换，业务进程零中断</strong></td></tr>"
                "<tr><td>调度 Bug 故障爆炸半径</td><td>整机死锁失联或 Kernel Panic 宕机</td><td>当前业务进程卡死或尾延迟恶化</td><td><strong>Verifier 防崩溃 + 看门狗自动无损退回 EEVDF</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "确定性实验：复算 STLB 大页覆盖半径、THP 消峰与 LLC 派发账本",
                "<p>运行本章配套的纯 Python 3 标准库确定性核验脚本 <code>frontier_systems_lab.py</code>，对账 128 GiB 工作集在三种页粒度下的页表规模与 STLB 覆盖扩张倍数、预留大页对比 THP 同步规整的 P999 尾延迟收敛比，以及 `sched_ext` 同 LLC 队列派发加速比：</p>"
                + lab_embed_block(
                    "sched-ext-hugepages-run",
                    "frontier-systems-cloud",
                    "frontier_systems_lab.py",
                    SYS_PY_RAW,
                    [
                        ("pages_4k → pages_2m → pages_1g", "33554432 → 65536 → 128", "128 GiB 工作集页表项规模呈百倍至二十六万倍级联坍缩"),
                        ("tlb_reach_expansion_x", "512.0", "2048 项 STLB 直接覆盖半径从 8.0 MiB 扩张至 4096.0 MiB"),
                        ("thp_compaction_stall_reduction_x", "233.3", "预留 hugetlbfs 将 P999 缺页规整毛刺从 42.0 ms 压至 0.18 ms"),
                        ("scx_llc_dispatch_speedup_x", "7.75", "sched_ext L3 缓存域本地 DSQ 派发对比跨 CCD 迁移加速比"),
                    ],
                )
            ],
            [
                "生产红线：大页池僵死浪费、NUMA 跨路错配与 cgroup 权重协同",
                "<p>大页内存与 `sched_ext` 虽是性能利器，配置失当同样会酿成线上事故。第一条红线是 **静态 HugeTLB 预留池“圈地荒废”引发的宿主机假性 OOM**：一旦通过 `vm.nr_hugepages` 划拨了 96 GiB 静态大页，这 96 GiB 物理内存就被永久锁入大页专属池——哪怕使用大页的引擎尚未启动或仅用了 20 GiB，宿主机上其他普通 4 KiB 容器也**一字节都借不到**，极易在剩余普通内存区触发 OOM Killer！生产混部节点必须严格按 Pod 规格精算 `hugepages-2Mi` Kubernetes 资源限额，绝不盲目超额圈地。</p>"
                "<p>第二条红线是 **NUMA 跨插槽大页错配**：在双路服务器上若只在 Node 0 预留了全部大页，而 `sched_ext` 或 `cpuset` 把计算线程绑在了 Node 1，所有大页访存虽然命中了 TLB，却每笔都要跨 UPI/Infinity Fabric 互连总线多付一倍远端内存延迟；必须通过 `/sys/devices/system/node/node*/hugepages/` 按各 NUMA 节点对称预留并配合 `MPOL_BIND` 就近分配。第三条红线是 **`sched_ext` 对系统特权守护进程的优先级托底**：编写自定义分层 BPF 调度器时，务必把 `kubelet`、BGP 路由守护进程（BIRD/FRR）、SSH 应急通道与内核软中断线程划入保底实时带宽层，防止业务高优层突发洪峰饿死节点心跳引发控制面误判驱逐。</p>"
            ],
        ],
        "exercise": [
            "某内存向量数据库工作集为 64 GiB，部署在 STLB 容量为 1,536 项的服务器上：（1）使用默认 4 KiB 标准页时，STLB 最大热覆盖内存是多少 MiB？覆盖整个工作集的百分比是多少？（2）改用 2 MiB 大页后，STLB 热覆盖内存提升至多少 MiB？",
            "（1）4 KiB 页下 STLB 覆盖半径 = 1,536 × 4 KiB = 6,144 KiB = 6.0 MiB，仅占 64 GiB（65,536 MiB）工作集的 0.00916%；（2）改用 2 MiB 大页后，STLB 覆盖半径跃升 512 倍至 1,536 × 2 MiB = 3,072 MiB（3.0 GiB），若改用 1 GiB 巨页则仅需 64 项 TLB 条目即可 100% 装下整个 64 GiB 工作集！"
        ],
        "check": [
            "为什么在线低延迟数据库严禁在运行数天的宿主机上开启全局透明大页（THP=always），而推荐 madvise 或启动期静态预留 hugetlbfs？",
            "Linux 6.12+ 的 sched_ext 是怎样利用按 L3 末级缓存（LLC）划分的派发队列（DSQ）减少多 Chiplet 服务器跨核簇迁移税的？",
            "如果动态加载的 sched_ext BPF 调度器因代码缺陷导致某个可运行线程长期得不到派发，Linux 内核怎样保证整机不会永久死锁变砖？"
        ],
        "refs": ["linux", "resources", "profiler"],
        "related": ["cpu-cache-numa-cxl", "virtual-memory-oom", "io-uring-ebpf"],
        "textbook": True,
    },
    {
        "id": "serverless-wal-pageserver",
        "module": "cloud-data",
        "number": "C3.8",
        "title": "存算分离云原生数据库内核：WAL 日志即数据库、Pageserver 多版本页重构与秒级分支克隆",
        "desc": "解构 Aurora 与 Neon 代表的新一代 Serverless 关系数据库内核：剥离无状态计算节点的脏页刷盘职责，用 Paxos/Raft Safekeeper 日志仲裁与 LSN 分层 Pageserver 兑现秒级扩缩容与零拷贝数据库分支（Branching）。",
        "intro": "算清 128 B 纯日志落盘相对 8 KiB 脏页刷盘的 64.0× 网络写放大削减，以及 2.4 TiB 生产库派生 50 个 CI 测试分支节省 97.99% 存储账本。",
        "level": "数据内核 + 账本核对",
        "minutes": 36,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["存算分离", "The Log is the Database", "Pageserver", "数据库分支", "Serverless DB"],
        "baseline": "Python 3 标准库确定性复算 · 存算分离写放大与写时复制分支账本",
        "prereq": "先掌握 C3.6 LSM-Tree 与列式存储引擎、C3.4 存储备份与时间点恢复（PITR），以及 C3.5 主从复制与故障切换。",
        "objectives": [
            "剖析传统单体共享无状态（Shared-Nothing）PostgreSQL/MySQL 在云盘架构下的双重写放大（WAL + Full Page Writes + 8 KiB 脏页检查点刷盘）",
            "掌握“The Log is the Database”核心契约：无状态计算节点仅吐出 128 B 级 Redo WAL，交由三副本 Safekeeper 仲裁持久化（64× 网络写减负）",
            "拆解多版本存储引擎 Pageserver 的内存与对象存储分层结构（Image Layer 基线镜像层 + Delta Layer 增量日志层）及 GetPage@LSN 按需物化",
            "推导基于 LSN 指针的 O(1) 写时复制数据库分支（Database Branching for CI/Agent Sandboxes）与 Scale-to-Zero 本地文件缓存（LFC）唤醒热身机制"
        ],
        "sections": [
            [
                "传统云上单体数据库的写放大死结：全页写与脏页刷盘",
                "<p>如果只是简单地把一台标准单机 PostgreSQL 或 MySQL 容器挂载到分布式网络云盘（如 AWS EBS）上，看似实现了“计算与存储网络化连接”，实则陷入了极度昂贵的 **多层写放大（Write Amplification）泥潭**。追踪一笔仅修改了某行一个计数字段（有效变更仅 `row_wal_record_bytes = 128` B）的在线事务：第一刀，为防止宿主机在写 8 KiB 数据页到一半时断电产生“撕裂页（Torn Page）”，PostgreSQL 在每次 Checkpoint 之后首次触碰某页时，必须把整张 **8,192 字节全页镜像（Full-Page Write, FPW）** 塞进 WAL 日志流；第二刀，后台 Checkpointer 与 BgWriter 进程每隔数分钟又必须把缓冲池里被标脏的整张 **`dirty_page_flush_bytes = 8,192` B 数据页** 跨网络写回云盘；第三刀，底层分布式云盘自身为了三副本容灾，把收到的每笔 8 KiB 块写再在网络上复制 3 份！</p>"
                "<p>更糟糕的是弹性被彻底锁死：在这套传统耦合架构里，崩溃恢复依赖计算节点重启时单线程重放漫长的磁盘 WAL，且主从只读副本要么各自维护一份昂贵的完整物理磁盘拷贝，要么共享底层块设备却受限于页面锁一致性，根本无法像无状态容器或智能体沙箱那样在毫秒内“按需派生 50 套完全隔离的测试数据库、用完即焚”。</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>数据库存储引擎范式</th><th>128 B 行更新跨网传输载荷</th><th>只读副本扩容成本</th><th>2.4 TiB 库克隆新测试环境耗时</th><th>空闲缩容至零（Scale-to-Zero）</th></tr></thead><tbody>"
                "<tr><td>传统主从实例 + 独立本地/云盘</td><td>WAL + FPW + <code>8,192 B</code> 脏页 × N 副本</td><td>全量拷贝 TB 级磁盘（数十分钟）</td><td>物理拷贝数小时，存储成本翻倍</td><td>不支持（存储与实例强绑定计费）</td></tr>"
                "<tr><td>第一代共享分布式块（Aurora 类）</td><td>仅发 <code>128 B</code> Redo 日志至 6 副本存储池</td><td>秒级挂载同一底层存储卷</td><td>Fast Clone 块级写时复制（分钟级）</td><td>早期受限，冷启动缓冲池预热慢</td></tr>"
                "<tr><td><strong>分层日志+对象存储（Neon Pageserver 类）</strong></td><td><strong>仅发 <code>128 B</code> WAL 至 Safekeeper（<code>64×</code> 减负）</strong></td><td><strong>毫秒级无状态计算节点直连同一 LSN</strong></td><td><strong><code>14 ms</code> 建 LSN 分支指针，省 <code>97.99%</code> 容量</strong></td><td><strong>百毫秒冷启唤醒 + LFC 热点工作集保持</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "日志即数据库契约：无状态计算层与 Safekeeper 多数派仲裁",
                "<p>以 Amazon Aurora 开创、并由开源云原生引擎 **Neon** 推向极致多租户分层的核心架构哲学只有一句话：**“The Log is the Database（预写日志即数据库本身，数据页只是日志在特定时间点上的物化缓存）”**。在这一范式下，上层 PostgreSQL 计算节点（Compute Node）经历了一场彻底的外科瘦身手术：它的 Checkpointer 与刷脏页逻辑被完全切除！当计算节点内存缓冲池（Shared Buffers）空间不足需要淘汰某张脏页时，只要该脏页对应的最后一条变更日志序列号（`LSN`）已被持久化确认，计算节点**直接丢弃内存里的脏页而无需写回任何字节**——仅发送 `128 B` 紧凑 WAL 记录，相比刷写 `8,192 B` 脏页将跨网写入有效载荷整整压缩了 **`write_network_reduction_x = 64.0` 倍**（同时因底层不再原地覆写数据块，彻底免除了昂贵的 Full-Page Writes 全页写日志税）！</p>"
                "<p>那么这唯一承载持久性命脉的 WAL 流交给了谁？答案是一组极度轻量、搭载高速本地 NVMe 的 **Safekeeper（日志安全守卫）集群**。每个数据库时间线（Timeline）对应 3～5 个跨可用区部署的 Safekeeper 节点，运行定制的 **Paxos / Raft 共识协议**：计算节点流式推出 WAL 记录，只要跨可用区多数派（例如 3 节点中的 2 个）落盘确认推进了 `commit_lsn`，事务即可向客户端返回成功；紧接着 Safekeeper 将已提交的有序 WAL 异步推流给下游存储引擎 Pageserver 消化并归档至对象存储，一旦归档落定即可在本地截断回收 NVMe 空间。</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/data-serverless-wal-pageserver.svg\" alt=\"存算分离 WAL-is-the-Database 架构、Safekeeper 共识与多版本 Pageserver\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>无状态计算节点免刷脏页（64.0× 网络写减负）、Paxos Safekeeper 三副本日志仲裁、Pageserver Image/Delta 多版本分层以及 14 ms 零拷贝 LSN 分支克隆。</figcaption></figure>"
            ],
            [
                "Pageserver 多版本分层存储：Image Layer、Delta Layer 与 GetPage@LSN",
                "<p>如果计算节点本地没有磁盘，当查询发生缓存未命中（Buffer Miss）时该向谁要数据页？传统单机引擎调用 POSIX `pread(fd, 8192, block_id * 8192)` 读盘；而存算分离计算节点的存储管理器（SMGR）则通过高速 RPC 向后端多租户存储引擎 **Pageserver** 发起一条带有精确时间坐标的请求：**`GetPage@LSN(RelTag, BlockNum, Request_LSN)`**——含义是“请把这张表第 `BlockNum` 号页截止到日志位点 `Request_LSN` 为止的最新完整 8 KiB 页面交给我”！</p>"
                "<p>为了在亚毫秒内回答任意历史或当前 `LSN` 的读页请求，同时把海量冷数据廉价卸载到 S3/GCS 对象存储上，Pageserver 在内部设计了一套精妙的二维（键空间 Key-Range × 日志时间轴 LSN-Range）不可变 LSM 变体结构，包含两类不可变层文件：第一类是 **Delta Layer（增量重做层）**，按页面键有序存放某一段 `[start_lsn, end_lsn)` 区间内所有的紧凑 WAL Redo 记录；第二类是 **Image Layer（全量基线镜像层）**，由后台 Compaction 协程定期将累积过长的增量链合并物化为某个确定 `LSN` 横截面上的完整 8 KiB 页面快照。当收到 `GetPage@LSN` 请求时，Pageserver 顺着内存层索引定位到离请求位点最近的一张底层 `Image Layer` 基线页，再在微秒内顺序涂抹（Replay）其上方寥寥几条 `Delta Layer` 里的页面级 Redo 算子，即刻拼出精确一致的 8 KiB 页面返回计算节点，并将生成的不可变层切片持久上传至 11 个 9 可靠性的对象存储。</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>Pageserver 按 LSN 坐标结合基线镜像与增量算子物化数据页的核心逻辑 <small>Python</small></span><button data-copy-code aria-label=\"复制 Pageserver 物化代码\">复制代码</button></div><pre tabindex=\"0\"><code>def get_page_at_lsn(base_images: list[tuple[int, bytes]], deltas: list[tuple[int, callable]], req_lsn: int) -&gt; bytes:\n    # 1. 选取不晚于 req_lsn 的最新基线 Image Layer 快照\n    base_lsn, page = max((lsn, img) for lsn, img in base_images if lsn &lt;= req_lsn)\n    # 2. 仅重放 (base_lsn, req_lsn] 窗口内的页面级 WAL Redo 增量算子\n    for d_lsn, apply_redo in sorted(deltas, key=lambda x: x[0]):\n        if base_lsn &lt; d_lsn &lt;= req_lsn:\n            page = apply_redo(page)\n    return page</code></pre></div>"
            ],
            [
                "零拷贝秒级数据库分支（Database Branching）：像 Git 一样 Fork 2.4 TiB 生产库",
                "<p>由于 Pageserver 原生保留了沿 `LSN` 轴演进的多版本不可变层（在垃圾回收保留窗口内从不原地覆写历史层），一项过去在传统关系数据库上近乎天方夜谭的能力自然涌现了出来——**O(1) 零拷贝数据库分支（Copy-on-Write Database Branching）**。就像 Git 创建新分支只需写入一个指向父 Commit SHA 的 41 字节引用文件一样，在 Pageserver 中为一套容量高达 `prod_db_gib = 2,400.0` GiB（2.4 TiB）的生产数据库创建一条新分支，控制面只需新建一个子 Timeline 元数据对象，记录 **`ancestor_timeline_id` 与分叉瞬间的 `ancestor_lsn`**，全程零数据搬运，端到端建库耗时仅需 **`branch_fork_latency_ms = 14.0` ms**！</p>"
                "<p>此后，新分支启动自己独立的无状态计算节点与新 Timeline：凡是读取分叉后尚未修改过的表页，Pageserver 自动穿透回父 Timeline 读取 `<= ancestor_lsn` 的共享只读层；凡是新分支执行的 `INSERT / UPDATE / DDL` 迁移，其新生成的 WAL 只追加在新分支自己的独立 Delta Layer 上，与父生产库双向物理隔离。算一笔极具震撼力的研发与 AI Agent 基础设施经济账：假设团队每天为 50 个 Pull Request 预览环境或 50 个并发数据库改表 Agent 各自克隆一套完整仿真库、每个分支平均仅产生 `branch_delta_gib = 0.96` GiB 的测试脏数据。传统全量物理克隆需要 `2,400 × (1 + 50) = 122,400.0 GiB`（逾 122 TiB）天价存储；而基于 LSN 的写时复制分支总占用仅为 `2,400 + 50 × 0.96 = 2,448.0 GiB`，**一举省下 `storage_saved_pct = 97.99%` 的存储成本**，同时让“每次自动化评测都在真实 TB 级结构上实跑并在 1 秒内销毁回滚”成为日常标配！</p>"
            ],
            [
                "Scale-to-Zero 冷启延迟治理与本地文件缓存（LFC）工作集保鲜",
                "<p>无状态计算层赋予了 Serverless 数据库**空闲自动缩容至零（Scale-to-Zero）** 与负载突增时毫秒级纵向弹性扩核（Autoscaling Compute CU）的自由：当夜间开发库或长尾 SaaS 租户库连续 5 分钟无连接时，控制面直接销毁或冻结计算微虚机，租户此时只需为 S3 对象存储上的冷静态切片买单，计算账单归零；当次日第一条 SQL 连接抵达网关（如支持连接池代理的 SNI Proxy）时，网关先挂起客户端握手包，后台在 300～500 ms 内拉起计算微虚机直连 Pageserver 恢复服务。</p>"
                "<p>但存算分离在高性能 OLTP 场景下必须克服一道延迟关口：哪怕本机房千兆/万兆网络到 Pageserver 的 `GetPage@LSN` 仅需 `0.45 ms`，也比单机本地 NVMe 直读慢数倍，若计算节点每次缩容或内存受限时都打穿到远端 Pageserver，复杂关联查询延迟就会抖动。工程解药是在计算节点宿主机本地高速 NVMe 盘上开辟二级缓存——**LFC（Local File Cache，本地文件页缓存）**，其容量可达内存 `shared_buffers` 的 8～16 倍，专门缓存已物化的 `(Rel, Block, LSN)` 干净页；同时利用微虚拟机内存快照或热工作集清单（Working-Set Manifest），在实例唤醒瞬间并发异步预取挂起前最热的数千张索引根页与字典页，将冷启动后的“慢查询冰河期”缩短十倍以上。</p>"
            ],
            [
                "一致性边界：主写单点、只读副本 LSN 追尾与垃圾回收地平线",
                "<p>存算分离绝不意味着“无需分片即可免费获得无限多主并发写”。必须清醒认识其分布式一致性边界：同一条 Timeline 在同一时刻依然严格遵循 **单主写（Single Primary Writer）+ 多只读计算副本（Read Replicas）** 模型。只读副本本身完全无状态，它通过直接订阅 Safekeeper 广播出的实时 WAL 流，在本地内存中即时推进已失效缓存页的淘汰或重放更新，从而无需像传统流复制那样维护独立的整套底层磁盘，即可在数秒内横向弹出十几个只读计算节点分担报表洪峰。若业务要求“写后必读（Read-Your-Writes）”强一致，应用可在会话令牌中携带主库刚返回的 `commit_lsn`，网关自动确保所路由的只读副本已重放至 `replica_lsn >= commit_lsn` 后再执行查询。</p>"
                "<p>在后台存储治理侧，Pageserver 的 Compaction 与 **GC（垃圾回收地平线 `gc_horizon_lsn`）** 必须兼顾两头约束：任何早于 `now() - pitr_interval`（例如 7 天时间点恢复窗口）的历史 Delta/Image 层本可合并回收以节省对象存储容量，但**只要有任意一条存活的子分支（Child Branch）锚定在某个古老的 `ancestor_lsn` 上，父分支在该分叉点之前的被引用历史层就严禁被 GC 物理删除**！这也是生产平台必须为临时 CI 测试分支配置自动 TTL 过期回收策略的根本内核原因。</p>"
            ],
            [
                "确定性实验：复算 64 倍网络写放大削减与 50 分支存储账本",
                "<p>运行本章配套的纯 Python 3 标准库确定性脚本 <code>frontier_systems_lab.py</code>，对账无状态计算节点直发 128 B WAL 相对传统 8 KiB 脏页刷盘的网络减负倍数，以及 2.4 TiB 生产库派生 50 个 CI 测试分支时的容量节省率：</p>"
                + lab_embed_block(
                    "serverless-wal-pageserver-run",
                    "frontier-systems-cloud",
                    "frontier_systems_lab.py",
                    SYS_PY_RAW,
                    [
                        ("write_network_reduction_x", "64.0", "128 B 纯 WAL 日志仲裁替代 8,192 B 脏页跨网刷盘的写带宽压缩比"),
                        ("full_clone_total_gib", "122400.0", "2.4 TiB 生产库加 50 套传统物理全量克隆所需的总存储容量（GiB）"),
                        ("cow_lsn_branch_total_gib", "2448.0", "基于 LSN 指针写时复制分支（每分支 0.96 GiB 增量）的实际总占用（GiB）"),
                        ("storage_saved_pct", "97.99", "50 分支并发开发/Agent 沙箱场景节省的存储百分比（%）"),
                    ],
                )
            ],
            [
                "生产红线：长增量链读放大雪崩、孤儿分支锁死 GC 与热页网络风暴",
                "<p>运维存算分离云原生数据库集群必须严防三类线上反模式。第一类是 **写入洪峰压垮 Pageserver Compaction 引发的读延迟雪崩**：当计算节点以每秒数百兆字节的速度疯狂导入数据（如大批量 `COPY` 或全表无索引更新）时，Pageserver 收到海量 L0 Delta Layers；若后台将 Delta 折叠物化为 Image Layer 的归并速度跟不上写入速度，一次 `GetPage@LSN` 读页请求可能被迫在路径上串行重放上百条历史日志算子，使读延迟从 `0.5 ms` 恶化至数百毫秒！内核必须实施写侧背压（当未归并 L0 层数超阈值时主动对计算节点 WAL 发送窗口施加微秒级节流）。</p>"
                "<p>第二类是 **长寿孤儿测试分支锁死父库 GC 地平线**：曾有团队创建的某条测试分支忘了清理、挂在三个月前的 `ancestor_lsn` 上，导致日增百 GiB 变更的主生产库三个月内的历史被覆盖切片全部无法垃圾回收，对象存储账单暴增数十倍；平台侧必须强制区分“短期开发分支（默认 24～72h TTL）”与“长期归档快照”。第三类是 **冷启动连接风暴**：当 `Scale-to-Zero` 实例在休眠态瞬间涌入两千条业务短连接时，若不在前置无状态连接池代理（如 PgBouncer / Proxy 层）做排队复用与合并唤醒，计算微虚机刚启动瞬间就会被两千个后端进程撑爆内存，因此前置事务级连接池是 Serverless 数据库不可或缺的标配大门。</p>"
            ],
        ],
        "exercise": [
            "某 SaaS 平台主生产库容量为 800 GiB，设置 7 天 PITR 窗口。平台每天为自动化回归测试与 AI 编程智能体并发拉起 40 个隔离数据库分支，每个分支平均运行 2 小时产生 0.5 GiB 新变更：（1）40 个并发分支期间，传统物理全量克隆与 Pageserver LSN 写时复制分支各自占用多少 GiB 存储？（2）若其中 1 个分支被遗忘未删达 60 天，对主库历史层 GC 会产生什么影响？",
            "（1）传统全量克隆总占用 = 800 × (1 + 40) = 32,800 GiB；LSN 写时复制分支总占用 = 800 + 40 × 0.5 = 820 GiB（节省 97.5% 存储！）；（2）该被遗忘分支的 ancestor_lsn 会将父 Timeline 在分叉点之前的被引用层锁在 GC 保护地平线之上，阻碍主库正常清理 60 天内被新写入覆写的旧版本历史层，因此平台必须对非生产分支实施硬性 TTL 自动回收。"
        ],
        "check": [
            "在“The Log is the Database”存算分离架构下，为什么无状态计算节点在内存缓冲池淘汰脏页时可以直接丢弃而无需写回磁盘？",
            "Pageserver 内部是如何协同 Image Layer 与 Delta Layer 来响应任意位点的 GetPage@LSN 请求的？",
            "为什么基于 LSN 的数据库分支（Branching）能在 14 毫秒内克隆一套 2.4 TiB 的数据库而无需拷贝一字节表数据？"
        ],
        "refs": ["transactions", "s3model", "sqlite"],
        "related": ["lsm-columnar-storage", "mysql-replication", "storage-recovery"],
        "textbook": True,
    },
    {
        "id": "cilium-ebpf-cell-architecture",
        "module": "native",
        "number": "C4.9",
        "title": "无 Sidecar 服务网格与单元化爆炸半径隔离：Cilium eBPF 数据面、Maglev 一致性哈希与 Cell 容灾",
        "desc": "攻克超大规模云原生集群的数据面性能与全局雪崩难题：用 Cilium eBPF 套接字级负载均衡与 Maglev 素数环取代万级 iptables 链与沉重 Sidecar，并用组合数学混洗分片（Shuffle Sharding）锁死多租户爆炸半径。",
        "intro": "算清 20,000 Service 下 eBPF Maglev O(1) 查表 40.0× 加速，以及 64 节点取 4 混洗分片构造 635,376 个虚拟单元、带来 39,711× 隔离增益的精确概率账本。",
        "level": "云原生架构 + 账本核对",
        "minutes": 36,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["Cilium", "Sidecarless Mesh", "Maglev哈希", "单元化架构", "Shuffle Sharding"],
        "baseline": "Python 3 标准库确定性复算 · eBPF 路由与混洗分片组合概率核验",
        "prereq": "先掌握 C4.5 Kubernetes 网络与 Service/CNI 机制，以及 C2.5 io_uring 与 eBPF 内核可编程数据面。",
        "objectives": [
            "剖析万级 Service 集群下 kube-proxy iptables 线性规则遍历（38 µs/包）与全量规则原子刷新锁争用的扩展性崩塌机理",
            "掌握 Cilium eBPF Socket-LB 在 connect()/sendmsg() 系统调用入口原地改写目标 VIP 的零 NAT 包改写机制，以及 XDP 层 Maglev 素数哈希表（M=65537）一致性路由",
            "对比每 Pod 注入 Envoy Sidecar 与无 Sidecar（Sidecarless / Ambient）分层网格（内核 eBPF/WireGuard L4 mTLS + 按需节点级 L7 代理）的内存与延迟账本",
            "推导超大规模控制面单元化（Cell-Based Architecture）与混洗分片（Shuffle Sharding，C(64, 4) = 635,376）对恶意“毒丸（Poison Pill）”请求爆炸半径的指数级收敛"
        ],
        "sections": [
            [
                "万级 Service 下的 iptables 线性死亡螺旋与双跳 Sidecar 重税",
                "<p>当单座生产 Kubernetes 集群规模突破数千节点、承载 `cluster_services = 20,000` 个微服务与十万级 Pod Endpoint 时，早期云原生默认的两块网络基石会同时触碰物理天花板。第一块是 **`kube-proxy` 的 `iptables` 模式**：`iptables` 本质上是一套为静态主机防火墙设计的线性规则链，每创建一个 ClusterIP Service 就会往内核 `KUBE-SERVICES` 链追加线性匹配规则。当集群积累到 20,000 个 Service 时，内核协议栈转发**每一个新建连接数据包**平均都要在 `netfilter` 钩子中顺序比对上万条规则，单次查找耗时飙升至 `iptables_linear_lookup_us = 38.0` µs；更致命的是其控制面更新机制——每当任意一个 Pod 扩缩容变更就绪态，`iptables-restore` 都必须把宿主机上数以十万计的全量规则表一次性序列化刷回内核并争抢全局锁，一次规则同步动辄卡顿数秒！</p>"
                "<p>第二块沉重负担来自 **第一代每 Pod 注入 Sidecar 的服务网格**：为了获得 mTLS 双向认证与七层可观测性，每个业务 Pod 旁边都强行塞进一个独立 Envoy 代理容器，一笔跨机 RPC 被迫经历 `App → 出向 iptables 劫持 → 本机 Envoy → 宿主协议栈 → 远端协议栈 → 对端入向 iptables 劫持 → 对端 Envoy → 目标 App` 整整 **4 次环回协议栈穿越与 6 次用户态/内核态拷贝**，不仅把单跳 P99 延迟凭空抬高 1.5～3 毫秒，在十万 Pod 集群中仅空载 Envoy Sidecar 的基础内存底噪（每实例 60～100 MiB）就要白白烧掉 **6～10 TiB 昂贵服务器内存**！</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>云原生网络与网格演进代际</th><th>20k Service 转发查找复杂度</th><th>单跳网格额外内存/延迟税</th><th>Endpoint 变更控制面刷新开销</th></tr></thead><tbody>"
                "<tr><td><code>kube-proxy iptables</code> + 每 Pod Sidecar</td><td><code>O(N)</code> 线性遍历（<code>38.0 µs</code>）</td><td>每 Pod 80 MiB + 4 次环回穿透</td><td>全量规则表整块重写锁争用（秒级）</td></tr>"
                "<tr><td><code>IPVS</code> + eBPF <code>sockmap</code> 加速 Sidecar</td><td><code>O(1)</code> 内核哈希表</td><td>省去环回栈，但仍占每 Pod 代理内存</td><td>增量增删虚拟服务器条目</td></tr>"
                "<tr><td><strong>Cilium eBPF Socket-LB + 无 Sidecar 分层网格</strong></td><td><strong><code>O(1)</code> 系统调用入口改写（<code>0.95 µs</code>）</strong></td><td><strong>L4 零代理内存；L7 按需节点共享</strong></td><td><strong>单条 eBPF Map 原子微秒级更新</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "Cilium eBPF Socket-LB：在 connect() 源头消灭 ClusterIP 虚拟包改写",
                "<p>既然 ClusterIP 只是一个从未绑定在任何真实网卡上的虚拟服务地址（VIP），为什么非要等应用程序把填着 VIP 的数据包发进 TCP/IP 协议栈、算完路由和校验和之后，再在半路用 `DNAT` 把目的 IP 改写成真实后端 Pod IP（随后回包还得查 `conntrack` 连接跟踪表做反向 `SNAT`）呢？**Cilium eBPF Socket-LB** 给出了一个令网络工程师拍案叫绝的降维打击方案：**直接在套接字系统调用入口（`cgroup/connect4`、`cgroup/sendmsg4`）原地翻译目标地址**！</p>"
                "<p>当业务线程对 `10.96.12.34:8080`（Service VIP）发起 `connect()` 系统调用的纳秒级瞬间，甚至连第一枚 TCP `SYN` 报文都尚未构造，挂载在容器 cgroup 上的 eBPF 程序就以 `O(1)` 复杂度查 `lb4_services_v2` 哈希 Map 选出一个健康后端（如 `10.244.8.19:8080`），直接把内核 `sockaddr_in` 结构体里的目的地址改写为 `10.244.8.19:8080`！此后整条 TCP 连接从握手、传输到挥手，在内核协议栈看来就是两个真实 Pod IP 之间的原生直连通信——**全程零逐包 DNAT/SNAT 改写、零 `iptables` 规则遍历、零额外服务层 `conntrack` 状态转换**，将 20,000 Service 规模下的地址解析开销死死钉在恒定的 **`ebpf_maglev_o1_lookup_us = 0.95` µs**（达成 **`dataplane_speedup_x = 40.0` 倍**确定性提速）！</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/cloud-cilium-ebpf-cells.svg\" alt=\"Cilium eBPF 无 Sidecar 数据面、Maglev 一致性哈希与 Shuffle Sharding 单元化架构\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>从 20k Service 线性 iptables（38 µs）跃迁至 eBPF connect() 原地翻译 + Maglev 素数环（0.95 µs，40× 提速），并叠加以 C(64,4)=635,376 虚拟混洗单元隔离毒丸故障。</figcaption></figure>"
            ],
            [
                "XDP 层 Maglev 一致性哈希：素数查找环守住扩容长连接不闪断",
                "<p>解决了集群内部东西向的 Socket-LB，南北向公网流量涌入边缘负载均衡节点（如基于 BGP ECMP 宣告同一公网 Anycast VIP 的多台 Cilium XDP 入口网关）时面临另一道生死考验：当网关层通过 ECMP 无状态水平增减节点、或后端某个高吞吐 gRPC / WebSocket / AI 流式推理实例滚动重启时，如果采用普通取模哈希 `hash(5-tuple) % N`，分母 `N` 一变，**超过 90% 正在传输中的长连接都会被错误路由到没有该连接 TCP 上下文的新节点上，瞬间触发全网 `TCP RST` 雪崩断流**！</p>"
                "<p>源自 Google 生产网关并内建于 Cilium XDP 数据面的 **Maglev 一致性哈希算法** 兼顾了 `O(1)` 数组直接寻址速度与近似完美的连接粘性：它为每个 Service 分配一张长度固定为大素数 **`M = 65,537`**（`maglev_table_prime`）的紧凑查找表；每个健康后端 <code>i</code> 利用两组独立哈希函数生成自己在 <code>0..M-1</code> 上的伪随机偏好排列 <code>π<sub>i</sub></code>，然后所有后端按轮询顺序在表里认领尚未被占用的空槽位直至填满整张 <code>65,537</code> 槽数组。包到达网卡驱动 XDP 层时，仅需一次 `backend = table[hash(5_tuple) % 65537]` 即可在几十纳秒内直接命中目标后端，且经 DSR（Direct Server Return）直接回包给客户端；更关键的是，既保证各后端流量分摊极度均匀（偏差 <code>&lt; 1%</code>），又保证当某个后端下线重算查找表时，**超过 `98.9%` 的既有连接槽位纹丝不动**，彻底消灭网关扩缩容引发的长连接重置风暴。</p>"
            ],
            [
                "无 Sidecar（Sidecarless）分层服务网格：L4 内核直通与按需 L7 代理",
                "<p>看清了业务真实需求后，现代服务网格（Cilium Service Mesh 与 Istio Ambient 模式）达成了一项重要架构共识：**90% 的微服务东西向要求——身份认证、传输加密、四层网络策略（NetworkPolicy）与连接级黄金指标（吞吐/重传/RTT）——本质上全部属于 L4 传输层职责，根本不需要为每个 Pod 单独跑一个解析 HTTP/JSON 的用户态代理**！</p>"
                "<p>无 Sidecar 分层架构将网格切为权责严明的两层：底层的 **L4 安全透明覆盖层（Zero-Overhead L4 Overlay）** 完全下沉进宿主机内核——由控制面基于 SPIFFE 为每个工作负载签发加密身份（Numeric Security Identity），数据面直接通过内核态 **WireGuard**（或 IPSec / ztunnel 节点级轻量隧道）在两台宿主机内核间完成透明线速加密与基于身份的 eBPF 零信任拦截，业务 Pod 内部 **零附加容器、零内存膨胀**；而仅当某几个特定接口确实需要 HTTP 路径改写、gRPC 按请求重试或大模型 Token 级语义路由时，才按需在节点级或命名空间级启用共享的 **L7 Waypoint / Per-Node Envoy 代理**。这种“L4 下沉内核全覆盖，L7 按需实例化”的架构，为万级 Pod 集群直接省下了逾 **85%** 的网格基础设施内存与 CPU 税。</p>"
            ],
            [
                "为什么多可用区仍会全站覆灭：控制面毒丸与单元化架构（Cells）",
                "<p>把单集群数据面调优到极致后，超大规模云平台与 SaaS 系统最大的噩梦往往不再是单台物理机掉电，而是 **跨可用区全局共享状态引发的同命相连（Shared-Fate Global Outage）**。试想：即使你的集群横跨 3 个物理隔离的可用区（3-AZ），如果全网所有租户共用同一套全局配置中心、同一个超大 etcd 控制面或同一组无隔离网关池，一旦某次配置推送带入合法但触发死锁的边界参数，或者某个异常租户持续发送触发解析器内存泄漏的 **“毒丸请求（Poison-Pill Request）”**——客户端超时后自动重试，瞬间就会像打地鼠一样把全集群所有可用区的工作节点逐一毒死，造成 100% 客户全军覆没！</p>"
                "<p>AWS、Azure 与头部支付核心赖以生存的顶层容灾范式是 **单元化架构（Cell-Based Architecture）**：拒绝建造单座“大到不能倒”的巨无霸集群，而是把基础设施切分为数十个完全独立自包含、互不共享控制面与状态库的 **标准化密封单元（Cell）**，每个 Cell 拥有严苛测试过的最大容量上限（Max Cell Size），外层仅保留一层逻辑极度简单、不带复杂业务逻辑的薄路由层（Thin Cell Router），且所有变更发布严格按 `1 Cell → 3 Cells → 10% → 全量` 的分波次金丝雀阶梯（Staged Cell Waves）推进，从物理拓扑上锁死任何软件 Bug 或运维误操作的最大爆炸半径。</p>"
            ],
            [
                "组合数学魔法：混洗分片（Shuffle Sharding）带来 39,711 倍隔离增益",
                "<p>传统硬切分单元仍有一块痛点：假设集群共有 `total_workers = 64` 个工作实例，若按常规切为 16 个互不重叠的固定 4 节点小单元（`simple_shards = 16`），一旦某个恶意或故障租户打挂了自己所在的 4 节点单元，虽然保住了其余 15 个单元，但同处这第 1 号单元里的另外 **`1 / 16 = 6.25%`（`simple_shard_overlap_pct`）无辜客户** 依然会跟着陪葬！有没有办法不增加哪怕一台机器，就把无辜客户的陪葬概率再压低几万倍？</p>"
                "<p>答案正是亚马逊 Route 53 与超大规模网关的镇山之宝——**混洗分片（Shuffle Sharding）**！我们不再把 64 个节点死板地切成 16 组固定四人房，而是利用哈希函数为每个租户从 64 个节点中**随机挑选一套专属的 `tenant_shard_width = 4` 节点组合（虚拟单元 Virtual Cell）**。根据组合数学公式，64 选 4 的不同虚拟单元总数高达：</p>"
                "<p><code>C(64, 4) = (64 × 63 × 62 × 61) / (4 × 3 × 2 × 1) = 635,376 个互异虚拟单元</code></p>"
                "<p>见证奇迹的时刻到了：当某个毒丸租户疯狂发送异常请求打死分配给它的全部 4 个节点时，另一个正常租户（配合客户端健康重试，只要自己名下的 4 个节点里还剩 1 个存活就能 100% 正常服务！）仅当其被分配的 4 个节点与毒丸租户**完全重合**时才会彻底断服——而这一完全碰撞概率仅为 <code>1 / 635,376 ≈ 0.000157%</code>（`shuffle_full_overlap_pct`）！同样是 64 台服务器、同样每租户 4 副本高可用，混洗分片把故障爆炸半径从 `6.25%` 骤压至 `0.000157%`，凭纯数学组合斩获了惊人的 **`isolation_gain_x = 39,711.0` 倍**多租户隔离增益！</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>确定性无碰撞混洗分片（Shuffle Sharding）虚拟单元分配算法 <small>Python</small></span><button data-copy-code aria-label=\"复制混洗分片代码\">复制代码</button></div><pre tabindex=\"0\"><code>import hashlib\n\ndef assign_virtual_cell(tenant_id: str, num_workers: int = 64, width: int = 4) -&gt; list[int]:\n    # 基于租户盐值生成确定性伪随机洗牌，取前 width 个互异节点构成专属虚拟单元\n    ranked = sorted(range(num_workers), key=lambda w: hashlib.sha256(f\"{tenant_id}:{w}\".encode()).digest())\n    return sorted(ranked[:width])</code></pre></div>"
            ],
            [
                "确定性实验：复算 eBPF Maglev 40 倍提速与 C(64,4) 混洗分片账本",
                "<p>运行本章配套的纯 Python 3 标准库确定性脚本 <code>frontier_systems_lab.py</code>，复算 20,000 Service 集群下 Cilium eBPF 对比线性 `iptables` 的查表加速比，以及 64 节点 4 宽混洗分片的虚拟单元总数与爆炸半径收敛倍数：</p>"
                + lab_embed_block(
                    "cilium-ebpf-cell-architecture-run",
                    "frontier-systems-cloud",
                    "frontier_systems_lab.py",
                    SYS_PY_RAW,
                    [
                        ("dataplane_speedup_x", "40.0", "20,000 Service 规模下 eBPF Socket-LB/Maglev (0.95 µs) 对比 iptables (38.0 µs) 提速比"),
                        ("virtual_shuffle_cells", "635376", "C(64, 4) 从 64 个物理节点构造出的互异 4 节点虚拟单元总数"),
                        ("simple_shard_overlap_pct → shuffle_full_overlap_pct", "6.25 → 0.000157", "毒丸租户打满整单元时，其他租户完全陪葬的概率骤降四个数量级（%）"),
                        ("isolation_gain_x", "39711.0", "不增加单台机器前提下，混洗分片相对传统静态 16 分片的隔离度增益倍数"),
                    ],
                )
            ],
            [
                "生产红线：eBPF Map 容量溢出、薄路由层臃肿腐化与客户端重试风暴",
                "<p>在生产环境落地 Cilium eBPF 与单元化混洗分片时，必须严守三条工程红线。第一条是 **eBPF `CT / LB / NAT` 预分配 Map 容量触顶静默丢包**：出于验证器有界内存铁律，内核 eBPF 哈希 Map（如连接跟踪表 `cilium_ct4_global`）在加载期规定了硬性槽位上限（如默认 512K 条）；在超高并发短连接网关节点上若未按峰值并发调大 `bpf-ct-global-tcp-max` 并缩短 `FIN/TIME_WAIT` 回收周期，Map 满溢会直接触发静默驱逐活跃连接或建连丢包，必须将 `cilium_bpf_map_pressure` 纳入一级容量告警。</p>"
                "<p>第二条是 **单元化顶层路由（Cell Router）的“无状态极简铁律”**：Cell Router 是全站唯一横跨所有单元的公共入口，绝不允许在其中塞入数据库连接、复杂正则脚本或频繁变更的业务特性开关——它最好像 DNS 权威记录或纯内存静态哈希表一样简单，且路由映射表的推送频率与变更通道必须与业务发布彻底物理隔离。第三条是 **混洗分片生效的前提——客户端容错重试加熔断**：混洗分片之所以能容忍毒丸打挂 3 个重叠节点仍让只重叠 3 个节点的邻居存活，前提是健康客户端能迅速绕开无响应节点切向第 4 个健康节点，同时必须配置**自适应重试预算（Retry Budget <= 10%）**，严防单节点超时引发全网重试流量翻四倍反噬剩余健康节点。</p>"
            ],
        ],
        "exercise": [
            "某多租户 API 网关池拥有 32 个独立无状态工作实例，为每个租户分配 3 个实例构成高可用服务组：（1）若按传统静态切分（向下取整为 10 个独立 3 节点单元），一个毒丸租户打挂所在单元会影响多少比例的同池租户？（2）改用混洗分片（Shuffle Sharding）后共能构造多少个 C(32, 3) 虚拟单元？完全重合概率降至多少？",
            "（1）传统 10 个固定单元下，单单元瘫痪直接拖累 1 / 10 = 10.0% 的同池租户；（2）改用混洗分片后，虚拟单元总数 C(32, 3) = (32 × 31 × 30) / 6 = 4,960 个，完全重合断服概率骤降至 1 / 4,960 ≈ 0.02016%（在不增加一台实例的前提下斩获 496 倍爆炸半径隔离增益！）。"
        ],
        "check": [
            "Cilium eBPF Socket-LB 是怎样在 connect() 系统调用阶段彻底消灭传统 kube-proxy 的逐包 DNAT/SNAT 转换开销的？",
            "为什么边缘 XDP 负载均衡必须采用素数槽位（如 M=65537）的 Maglev 一致性哈希，而不能直接对健康后端数做取模运算？",
            "为什么即使集群跨了 3 个物理可用区（3-AZ），仍然需要引入单元化架构（Cells）与混洗分片（Shuffle Sharding）？"
        ],
        "refs": ["k8s", "endpoints", "slo"],
        "related": ["io-uring-ebpf", "k8s-networking", "llm-gateway-routing"],
        "textbook": True,
    },
    {
        "id": "mla-dualpipe-kv-pool",
        "module": "platform",
        "number": "A3.19",
        "title": "低秩潜空间注意力与跨机 KV 缓存池：MLA 键值压缩、DualPipe 双向重叠与 RDMA 远端记忆层",
        "desc": "贯通 DeepSeek-V3 / Mooncake 级新一代大模型训推核心突破：拆解多头潜注意力（MLA）矩阵吸收与解耦 RoPE 56.89× 显存压缩、DualPipe 双向微批掩盖 MoE 跨节点 All-to-All，以及跨机 RDMA KV 记忆池 15.55× 首字提速。",
        "intro": "逐元素手算 60 层 64K 上下文 KV 显存从 240.0 GiB 坍缩至 4.22 GiB（相对 GQA-8 再压 3.56×）、DualPipe 气泡腰斩至 8.57% 与远端 KV 直拉账本。",
        "level": "大模型架构 + 账本核对",
        "minutes": 38,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["MLA潜注意力", "DualPipe", "解耦RoPE", "跨机KV缓存池", "Mooncake/NIXL"],
        "baseline": "Python 3 标准库确定性复算 · 低秩 KV 张量账本与双向流水线气泡核验",
        "prereq": "先掌握 A1.9 FlashAttention 与 IO 复杂度、A3.8 MoE 专家路由，以及 A3.18 多租户推理网关与前缀亲和路由。",
        "objectives": [
            "量化长上下文自回归解码的 HBM 带宽墙，对比 MHA、MQA、GQA-8 与多头潜注意力（MLA）在缓存体积与注意力表达秩上的本质取舍",
            "完整推导 MLA 的矩阵吸收（Matrix Absorption：W<sup>UK</sup> 并入 W<sup>Q</sup>、W<sup>UV</sup> 并入 W<sup>O</sup>）以及为何位置编码必须采用解耦 RoPE（Decoupled RoPE）分支",
            "拆解大规模 MoE 训练中的 DualPipe 双向对称流水线排程：从两端对向喂入微批，将气泡率从 (P - 1) / (M + P - 1) 腰斩并用 MLP 计算完美掩盖跨机 EP All-to-All",
            "设计以缓存为中心（KV-Centric）的跨机 DRAM/NVMe + RDMA 全局记忆池（Mooncake / NIXL 范式），消除 64K 长对话跨实例重算风暴"
        ],
        "sections": [
            [
                "长上下文解码的 HBM 容量与带宽双墙：从 MHA、GQA 到潜空间压缩",
                "<p>在千亿参数大模型进入 `64K～128K` 长上下文多轮推理与深度思考（Test-Time Scaling）时代后，自回归解码（Decode）阶段的算术强度极低，吞吐上限完全被 **每生成一个词元必须从 HBM 高带宽显存读取的历史 KV Cache 字节数** 锁死。以一套典型的 60 层大模型配置（`num_heads = 128`，`head_dim = 128`，BF16 每元素 2 字节）核算单条 `seq_len = 65,536`（64K）请求的 KV 显存账本：传统标准多头注意力（MHA）每个词元每层需存储 <code>2 × 128 × 128 = 32,768</code> 个元素，单条 64K 会话就独占 **`mha_64k_kv_gib = 240.0` GiB** 显存——整张 80GB H800 甚至 141GB H200 连一条请求的缓存都装不下！</p>"
                "<p>早期工业界采用分组查询注意力 **GQA（如 `gqa_kv_heads = 8`）** 或单键多查询 **MQA**，靠“强迫 16 个甚至 128 个 Query 头死板共享同一份 Key/Value 投影”把每层每词元元素压到 `2,048` 个；然而过度削减 KV 头数会导致多头子空间特征退化、长文细粒度检索掉点。以 DeepSeek-V2/V3 为代表的 **MLA（Multi-Head Latent Attention，多头潜空间注意力）** 走出了一条截然不同的数学路线：**不在头数上做粗暴截断，而是利用激活张量的内在低秩结构，把所有 128 个头的 KV 联合投影压缩进一个仅 `d_c = 512` 维的紧凑潜向量 <code>c<sub>t</sub><sup>KV</sup></code> 中驻留显存**，在推理时通过线性变换无损还原出各异的 128 头特征——兼得 MHA 级别的高表达力与比 GQA-8 **还要省 `3.56×`**（比 MHA 省 **`56.89×`**，64K 仅占 **`4.22 GiB`**！）的极致显存账本！</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>注意力缓存机制（128 头, d=128, 60 层 BF16）</th><th>每层每词元缓存元素数</th><th>单条 64K 会话 KV 显存</th><th>相对 MHA 压缩比</th><th>模型表达力与架构特征</th></tr></thead><tbody>"
                "<tr><td>标准多头注意力 <code>MHA</code></td><td><code>32,768</code></td><td><code>240.00 GiB</code></td><td><code>1.00×</code></td><td>128 头独立键值子空间，但显存带宽瞬间爆炸</td></tr>"
                "<tr><td>分组查询注意力 <code>GQA-8</code></td><td><code>2,048</code></td><td><code>15.00 GiB</code></td><td><code>16.00×</code></td><td>每 16 个 Q 头硬共享 1 组 KV，继续压头数会伤精度</td></tr>"
                "<tr><td><strong>多头潜注意力 <code>MLA (512 + 64 RoPE)</code></strong></td><td><strong><code>576</code></strong></td><td><strong><code>4.22 GiB</code></strong></td><td><strong><code>56.89×</code>（比 GQA 省 <code>3.56×</code>）</strong></td><td><strong>矩阵吸收免展开还原 128 头异构子空间，质量对齐 MHA</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "MLA 矩阵吸收（Matrix Absorption）与解耦 RoPE 的数学破局",
                "<p>初次接触 MLA 的工程师都会问出一个致命问题：“就算显存里只存 `512` 维潜向量 <code>c<sub>t</sub><sup>KV</sup> = h<sub>t</sub> W<sup>DKV</sup></code>，如果每次 Decode 算注意力前都要先用上投影矩阵 W<sup>UK</sup> 把全部 64,000 个历史词元的 <code>c<sub>t</sub><sup>KV</sup></code> 重新乘回 `32,768` 维的 <code>K</code> 和 <code>V</code>，那算力与片上展开开销岂不是直接炸穿？”答案藏在线性代数结合律带来的 **矩阵吸收（Matrix Absorption）** 绝技里！在无位置旋转的注意力点积中，第 <code>i</code> 个头的查询 <code>q<sub>t,i</sub> = c<sub>t</sub><sup>Q</sup> W<sub>i</sub><sup>UQ</sup></code> 与历史键 <code>k<sub>j,i</sub> = c<sub>j</sub><sup>KV</sup> W<sub>i</sub><sup>UK</sup></code> 的内积满足：</p>"
                "<p><code>q<sub>t,i</sub> · k<sub>j,i</sub><sup>⊤</sup> = (c<sub>t</sub><sup>Q</sup> W<sub>i</sub><sup>UQ</sup>)(c<sub>j</sub><sup>KV</sup> W<sub>i</sub><sup>UK</sup>)<sup>⊤</sup> = c<sub>t</sub><sup>Q</sup> [W<sub>i</sub><sup>UQ</sup> (W<sub>i</sub><sup>UK</sup>)<sup>⊤</sup>] (c<sub>j</sub><sup>KV</sup>)<sup>⊤</sup></code></p>"
                "<p>看懂这一步就抓住了 MLA 的灵魂：在推理 Decode 阶段，我们**根本不需要把历史潜向量 <code>c<sub>j</sub><sup>KV</sup></code> 展开成 <code>K</code> 和 <code>V</code>**！只需把上投影矩阵 <code>(W<sub>i</sub><sup>UK</sup>)<sup>⊤</sup></code> 提前右乘吸收进当前这 1 个新词元的查询矩阵中（同理把 <code>W<sub>i</sub><sup>UV</sup></code> 吸收进注意力输出投影矩阵 W<sup>O</sup> 中），整个自回归解码在 HBM 里从头到尾只读取那 `512` 维共享潜向量（此时 MLA 在算子硬件视角退化成了超宽头维度的 MQA，算术强度翻倍提升）！唯一阻碍矩阵结合律的是**位置编码 RoPE**：如果在 <code>q</code> 和 <code>k</code> 中间夹了一个与位置相关的旋转矩阵 <code>R<sub>t-j</sub></code>，<code>W<sub>i</sub><sup>UK</sup></code> 就无法跨过 <code>R<sub>t-j</sub></code> 被左边吸收！MLA 为此专门切出一条极薄的 **解耦 RoPE（Decoupled RoPE）旁路**：额外缓存一个全头共享的 **`d_r = 64` 维旋转位置键 <code>k<sub>t</sub><sup>R</sup> = RoPE(h<sub>t</sub> W<sup>KR</sup>)</code>**，最终每词元仅存 <code>512 + 64 = 576</code> 个数值，既保住了相对位置敏感度，又守住了主体潜向量的零展开吸收！</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/ai-mla-dualpipe-kv-pool.svg\" alt=\"MLA 低秩潜空间注意力、DualPipe 双向流水线重叠与跨机 RDMA KV 缓存池\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>MLA 低秩潜向量 + 解耦 RoPE（56.89× KV 压缩）、DualPipe 双向微批排程（气泡压至 8.57% 并隐藏 EP All-to-All）以及跨机 RDMA KV 记忆池（64K TTFT 提速 15.55×）。</figcaption></figure>"
            ],
            [
                "大规模 MoE 训练的通信墙与 DualPipe 双向流水线重叠",
                "<p>在训练侧，当千亿总参数的稀疏专家模型（如 256 个细粒度专家、每词元激活 Top-8）跨数千张 GPU 展开 **流水线并行（PP）+ 跨机专家并行（EP）** 时，系统撞上了两堵效率高墙：第一是经典 1F1B（一前一后）单向流水线在启动与排空期固有的**流水线气泡（Pipeline Bubble）**，对于 <code>P = 8</code> 个流水级、<code>M = 32</code> 个微批，空转气泡占比高达 <code>(P - 1) / (M + P - 1) = 7 / 39 ≈ 17.95%</code>；第二是每层 MoE 都要在跨节点 RoCE/IB 网络上执行两次全网重洗牌的 **Dispatch 与 Combine `All-to-All` 集合通信**，极易阻塞 GPU Tensor Core 干等网络接近一半时间！</p>"
                "<p>**DualPipe（双向对称流水线排程）** 用精巧的时空对称编排同时击碎了这两堵墙：它将模型层权重在流水线首尾两端对称镜像挂载，同时从 **Stage 0（正向）与 Stage <code>P - 1</code>（反向端点）双向对冲注入两组独立微批流**！两股相向而行的前向与反向微批在流水线中部交汇填平了原本单向流两头的三角空洞，直接将流水线理论气泡率从 <code>(P - 1)</code> 阶腰斩为 <code>(P/2 - 1)</code> 阶——在 <code>P = 8, M = 32</code> 下气泡从 `bubble_1f1b_pct = 17.95%` 骤压至 **`bubble_dualpipe_pct = 8.57%`（削减 `2.09×`）**！更绝的是在单个双微批单元内部，DualPipe 将“方向 A 微批的跨机 EP `All-to-All` 网络收发”与“方向 B 微批的本地 Attention / MLP 密集矩阵乘（甚至拆解反向输入梯度 `dX` 与权重梯度 `dW`）”精确交错排布在不同 CUDA Stream 与专用通信 SM Warp 上，实现接近 **100% 的跨机专家通信隐藏**。</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>MLA 吸收矩阵推理与 DualPipe 气泡账本核心计算参考 <small>Python</small></span><button data-copy-code aria-label=\"复制 MLA 与 DualPipe 代码\">复制代码</button></div><pre tabindex=\"0\"><code># Decode 矩阵吸收：无需将 L 个历史词元潜向量 C_kv (L, 512) 展开回 (L, 128, 128)\n# 提前计算 q_absorbed = c_q @ (W_UQ @ W_UK.T) -&gt; 形状 (128, 512)，直接与 C_kv.T 点积！\nscores_nope = q_absorbed @ C_kv.T          # (128, 512) x (512, L) -&gt; (128, L)\nscores_rope = q_rope @ k_rope_shared.T     # (128, 64)  x (64, L)  -&gt; (128, L)\nattn_logits = (scores_nope + scores_rope) * inv_sqrt_d</code></pre></div>"
            ],
            [
                "以 KV 缓存为中心的分离式推理架构：Mooncake / NIXL 跨机记忆池",
                "<p>回到在线推理集群：即便用了 MLA 把单条 64K 会话的 KV 压到了 `4.22 GiB`，单台 8 卡推理机器扣掉模型权重后的剩余 HBM 最多也只能驻留几十条活跃长会话；而在智能体多轮工具调用、代码库问答（RAG）与长文档追问场景中，同一用户每隔十几秒发来下一轮请求，或者 Prefill（预填充池）算完首包后需要把海量 KV 移交给 Decode（解码池）。如果仅靠单机显存 LRU 缓存，稍有排队抖动或跨副本调度，刚刚花 **`recompute_64k_ttft_ms = 4,820.0` ms**（近 5 秒满载 GPU 算力！）算出来的 64K 历史 KV 就会被驱逐重算，把整座推理集群拖入“80% 算力都在做重复 Prefill”的泥潭。</p>"
                "<p>以 **Mooncake** 与 **NVIDIA Dynamo / NIXL** 为代表的新一代推理底座确立了 **以 KV 缓存为中心（KV-Cache-Centric Disaggregated Architecture）** 的三层池化范式：将全集群数百台机器原本闲置的 **主机双路 DDR5 DRAM（单机 1～2 TiB）与本地 PCIe Gen5 NVMe SSD（单机十余 TiB）** 经由 400G RoCEv2 / InfiniBand RDMA 网卡虚拟化为一座全局共享的 **分布式 KV 记忆层（KV Conductor / Transfer Engine）**！每段提示词前缀按 64 或 256 词元切块计算链式前缀哈希（Prefix Block Hash），注册进全局无锁目录树；当新请求抵达任意 Prefill 节点时，调度器先查全局记忆池——发现前 62K 词元已在远端某台机器的 DRAM 池中，直接发起 **GPUDirect RDMA 零拷贝单边读（`IBV_WR_RDMA_READ`）**，在 **`rdma_kv_pool_ttft_ms = 310.0` ms** 内把压缩后的 MLA 潜缓存块直拉进本地 HBM，仅需计算末尾新增的 2K 词元，将 64K 长文首字延迟（TTFT）狂砍 **`15.55×`**！</p>"
            ],
            [
                "MLA 遇上跨机 KV 传输：为什么低秩压缩是 PD 分离的最佳拍档",
                "<p>把 **MLA 架构** 与 **PD 分离（Prefill-Decode Disaggregation）跨机 KV 缓存池** 放在同一张系统物理账本上对账，会发现一加一远大于二的化学反应！在早期采用 MHA 甚至 GQA-8 的模型上推行跨机 PD 分离时，业界最头疼的瓶颈正是 **KV 传输带宽墙**：传输一条 64K 上下文的 MHA 缓存需要搬运 `240 GiB` 数据，即便独占一张 `400 Gbps`（理论有效净荷约 `45 GiB/s`）的顶级 RDMA 网卡，光跨网把 KV 从 Prefill 节点搬到 Decode 节点就要堵死网卡 **`5.33 秒`**——比在 Decode 节点原地重算一遍还要慢！</p>"
                "<p>而换成 MLA（若进一步叠加 FP8 KV 量化，单元素从 2 字节再半减为 1 字节，64K 缓存更是压至惊人的 **`2.11 GiB`**！）之后，同样一条 64K 超长上下文会话在 BF16 下仅重 **`4.22 GiB`**，通过 400G RDMA 网络跨机传输耗时骤降至 **`93 毫秒`（FP8 下仅 `47 毫秒`）**！这意味着网络带宽不再是瓶颈：不仅跨机 PD 分离交接变得轻如鸿毛，甚至用单机 `64 GB/s` 的 PCIe Gen5 NVMe 固态盘池直接卸载百万条百轮 Agent 会话的温冷 KV 状态，拉回延迟也控制在百毫秒级，真正让“跨轮次永不重算的无限工作记忆”具备了商业落地的单位经济可行性（Unit Economics）。</p>"
            ],
            [
                "提前拒绝与记忆池热点拥塞控制：基于 KV 传输SLA的准入调度",
                "<p>当整座推理集群依赖 RDMA 网络在 Prefill 池、Decode 池与 DRAM 记忆池之间高频搬运 KV 块时，如果调度器只盯着 GPU 算力利用率而无视 **NIC 网卡队列排队深度与目标节点 HBM 水位**，就会爆发新型的 **“记忆池热点死锁”**：例如某段全网爆款系统提示词或热门财报文档块恰好只存放在 1 号节点的 DRAM 中，瞬间一千个并发请求同时向 1 号节点的网卡发起 RDMA Read 拉取，直接把该节点 PCIe 根复合体与网卡出向带宽打爆，使预计 90 ms 的拉取拖延到 4 秒，同时占着下游 Decode 节点的预留 HBM 槽位不释放！</p>"
                "<p>生产级 KV 记忆池调度器必须实施三项流控契约：第一是**热点前缀自动多副本扩散（Hot-Block Replication）**，当某前缀块的并发读取引用计数跨越阈值，后台异步将其复制分散至 3～8 个不同机架的 DRAM 节点实现多源并发拉取；第二是**网卡带宽感知的提前拒绝与重算折返（Bandwidth-Aware Recompute Fallback）**，调度器实时建模远端拉取排队预计耗时 <code>T<sub>transfer</sub></code> 与本地 GPU 直接重算耗时 <code>T<sub>recompute</sub></code>，一旦网卡拥塞使 <code>T<sub>transfer</sub> &gt; 0.8 × T<sub>recompute</sub></code>，果断放弃远端拉取改走本地重算；第三是**分层预留防死锁**，Prefill 节点开算前必须先在下游 Decode 池或中转 DRAM 池拿到带有超时租约（Lease）的槽位凭证，绝不允许算完无处安放阻塞计算流水线。</p>"
            ],
            [
                "确定性实验：复算 MLA 56.89 倍压缩、DualPipe 气泡与 RDMA 首字提速",
                "<p>运行本章配套的纯 Python 3 标准库确定性脚本 <code>frontier_ai_agent_lab.py</code>，逐项核对 60 层 64K 上下文下 MHA、GQA-8 与 MLA 的每词元元素账本与 GiB 体积、DualPipe 相对 1F1B 的气泡率腰斩，以及 RDMA 远端 KV 池的首字提速倍数：</p>"
                + lab_embed_block(
                    "mla-dualpipe-kv-pool-run",
                    "frontier-ai-agent",
                    "frontier_ai_agent_lab.py",
                    AIA_PY_RAW,
                    [
                        ("mha_elements_per_token → mla_elements_per_token", "32768 → 576", "每层每词元缓存从 32,768 降至 512 潜向量 + 64 解耦 RoPE（压缩 56.89×）"),
                        ("mha_64k_kv_gib → mla_64k_kv_gib", "240.0 → 4.22", "60 层 64K 长上下文单会话 KV 显存（相对 GQA-8 的 15.0 GiB 仍省 3.56×）"),
                        ("bubble_1f1b_pct → bubble_dualpipe_pct", "17.95 → 8.57", "P=8, M=32 下 DualPipe 双向微批排程将流水线空转气泡削减 2.09×"),
                        ("rdma_kv_ttft_speedup_x", "15.55", "跨机 RDMA KV 池零拷贝拉取（310 ms）对比 64K 全量重算（4820 ms）首字提速"),
                    ],
                )
            ],
            [
                "生产红线：DualPipe 权重双份显存税、Prefill 矩阵未吸收与跨版本 KV 污染",
                "<p>将 MLA、DualPipe 与跨机 KV 记忆池投入生产必须看清三处工程边界。第一是 **DualPipe 的权重双副本显存代价**：为了同时支撑正反两个方向的微批在同一流水级上无等待执行，DualPipe 需要每个 Stage 同时持有对称两端的模型层参数拷贝（多占 1 份参数静态显存）；在大规模专家并行（EP >= 32/64）集群中单卡分摊的静态权重很小，这笔交易极度划算，但在小卡数高显存压力集群中则应退回 1F1B 或交错式虚拟流水线（Interleaved 1F1B）。</p>"
                "<p>第二是 **Prefill 与 Decode 阶段的不同算子路径切换**：前文推导的“矩阵吸收”在每次只算 1 个新词元的 Decode 阶段能大幅省去历史展开，但在一次性并行处理数千个新词元的 **Prefill 阶段**，吸收后的巨型中间通道维度反而会让计算 FLOPs 膨胀——因此高性能推理引擎（如 SGLang / vLLM MLA 内核）必须实现**双模态算子**：Prefill 期显式上投影展开调高吞吐 FlashAttention-3 Tensor Core，转入 Decode 期立刻切回矩阵吸收 MQA 内核！第三是 **跨机 KV 记忆池的模型指纹与量化尺度强校验**：全局前缀块哈希的根种子必须拼入 **`model_weights_sha256 + rope_scaling_config + kv_quant_dtype + tenant_salt`**，严防灰度升级微调模型权重后误复用旧版本潜向量导致隐蔽的乱码幻觉。</p>"
            ],
        ],
        "exercise": [
            "某 80 层大模型采用 64 个注意力头、head_dim = 128；若改用 MLA 架构，设置潜向量维度 d_c = 512、共享解耦 RoPE 维度 d_r = 64，使用 FP8（每元素 1 字节）存储 KV Cache：（1）单条 131,072（128K）超长上下文会话在传统 MHA（BF16）与 MLA（FP8）下各自占用多少 GiB 显存？（2）通过有效净吞吐 42 GiB/s 的 400G RDMA 网络跨机迁移该 MLA-FP8 缓存需多少毫秒？",
            "（1）传统 MHA（BF16）显存 = 80 × 131,072 × (2 × 64 × 128) × 2 B = 343,597,383,680 B = 320.0 GiB；MLA（FP8）显存 = 80 × 131,072 × (512 + 64) × 1 B = 6,039,797,760 B ≈ 5.625 GiB（总压缩比高达 56.89×！）；（2）400G RDMA 跨机传输耗时 = 5.625 GiB / 42 GiB/s ≈ 0.1339 秒 ≈ 133.9 毫秒。"
        ],
        "check": [
            "MLA（多头潜注意力）在自回归解码（Decode）阶段是如何通过“矩阵吸收”避免将数万个历史潜向量重新展开成完整多头 K/V 张量的？",
            "为什么在 MLA 中位置编码不能直接施加在将被矩阵吸收的潜投影通路上，而必须拆出一条独立的 64 维解耦 RoPE（Decoupled RoPE）分支？",
            "为什么 MLA 将单会话 64K 缓存从 240 GiB 压缩到 4.22 GiB，会彻底改变跨机 PD 分离与分布式 DRAM/NVMe KV 记忆池的经济可行性？"
        ],
        "refs": ["flashPaper", "kv", "servingopt"],
        "related": ["flash-attention-io", "llm-gateway-routing", "speculative-decoding"],
        "textbook": True,
    },
    {
        "id": "multimodal-computer-use-cascades",
        "module": "agent",
        "number": "G14",
        "title": "多模态计算机操控与模型级联路由：GUI 视觉坐标锚定、确定性轨迹回放与置信度成本级联",
        "desc": "构建能稳健操控浏览器与桌面 GUI 的新一代多模态智能体底座：拆解无障碍树 + Set-of-Mark（SoM）视觉坐标归一化锚定、180 ms 界面静默屏障、可复现轨迹时间旅行调试，以及验证器引导的大小模型级联路由（省 71% 成本）。",
        "intro": "算清 18 步 GUI 任务视觉词元 3.21× 压缩、界面动画期防误点静默栅栏，以及 Flash 草稿 + 确定性校验器向 Pro 升级级联立省 71.0% 账单。",
        "level": "智能体系统 + 账本核对",
        "minutes": 36,
        "edition": "六层前沿基础设施扩展专题",
        "updated": "2026.12.08",
        "tags": ["Computer Use", "GUI智能体", "Set-of-Mark", "模型级联路由", "轨迹确定性回放"],
        "baseline": "Python 3 标准库确定性复算 · 多模态词元预算与验证器级联经济学核验",
        "prereq": "先掌握 G13 多智能体窄契约与浏览器沙箱，以及 G7 智能体任务评估与独立产物验收。",
        "objectives": [
            "剖析纯像素 4K 截图操控 GUI 的双重瓶颈（单轮 3600 视觉词元爆炸与 Retina/DPI 缩放导致的 14.8% 坐标漂移误点），落地无障碍树 + Set-of-Mark（SoM）与 [0, 1000] 归一化锚定",
            "设计感知-动作竞态防线：利用 DOM/帧哈希双静默屏障（180 ms UI Quiescence Barrier）与不可逆动作提交前硬门禁根治“动画半途盲点”",
            "架构智能体时间旅行确定性回放系统（Deterministic Trajectory Replay）：分离非确定性外部环境快照与编排状态机，实现线上长尾故障逐帧复现",
            "推导验证器引导的模型级联路由（Verifier-Guided Model Routing Cascade）：用快模型承接 78% 经 AST/Schema/DOM 不变量核验的常规步，单任务成本削减 71.0%"
        ],
        "sections": [
            [
                "原生像素操控 GUI 的两堵高墙：视觉词元爆炸与高分屏坐标漂移",
                "<p>当智能体走出结构化 API 舒适区，直接面对没有开放接口的遗留企业 Web 后台、桌面电子表格或跨应用工作流（即 **Computer Use / GUI Agent**）时，最直观的做法是“每执行一步点击或输入就截一张全屏图喂给多模态大模型，让模型直接输出鼠标点击像素 `(x, y)`”。然而把这套原型推向生产流量时立刻撞上两堵高墙：第一堵是 **多模态视觉词元（Vision Tokens）成本与延迟爆炸**。以高分屏 `3840 × 2160`（4K）原始截图按常见 `14×14` 或动态分块视觉编码器切算，单张全尺寸高分辨率图就要吃掉约 `raw_4k_vision_tokens_per_turn = 3,600` 个视觉词元；一个常见的 `turns_per_task = 18` 步跨页表单操作若不加裁剪堆叠历史截图，仅视觉输入就高达 **`64,800` 词元**，不仅拖慢每步 TTFT 数秒，还把历史关键文本状态挤出注意力焦点。</p>"
                "<p>第二堵墙是 **高 DPI 缩放与细小控件的坐标漂移误点（Coordinate Drift）**：在 Retina 2x / 1.5x 系统逻辑像素（CSS Pixels）与物理帧缓冲像素混用的环境里，工具栏上相邻仅 18 像素的“保存草稿”与“删除整表”图标，哪怕模型回归的绝对像素坐标只偏离 1.2%，也会酿成高达 `14.8%` 的点偏事故！</p>"
                "<div class=\"table-wrap\"><table><thead><tr><th>GUI 界面表征与动作锚定范式</th><th>单步平均视觉/结构词元</th><th>细小密集按钮点击失误率</th><th>对 Canvas / 无 DOM 控件兼容性</th></tr></thead><tbody>"
                "<tr><td>纯原始 4K 截图 + 绝对物理像素回归</td><td><code>3,600</code> tok/turn</td><td><code>14.8%</code>（受 DPI 缩放漂移困扰）</td><td>全兼容（纯视觉感知）</td></tr>"
                "<tr><td>纯 HTML / DOM 源码全量灌入</td><td><code>8,000～45,000</code> tok/turn</td><td>低（按选择器点击），但常被混淆噪声淹没</td><td>对 Canvas 图表与桌面原生窗口完全失明</td></tr>"
                "<tr><td><strong>自适应降采样 + Set-of-Mark + <code>[0,1000]</code> 归一化</strong></td><td><strong><code>1,120</code> tok/turn（<code>3.21×</code> 减负）</strong></td><td><strong><code>&lt; 1.8%</code>（标号离散选择为主、坐标兜底）</strong></td><td><strong>DOM 标号优先 + 纯视觉归一化网格双保险</strong></td></tr>"
                "</tbody></table></div>"
            ],
            [
                "Set-of-Mark（SoM）双模态融合锚定与历史截图滑动淘汰",
                "<p>现代高可靠 Computer-Use 运行时（Harness）采用 **视觉图层与结构化无障碍树（Accessibility Tree / DOM 交互层）双模态融合锚定**。在截取当前视口画面的同时，宿主渲染钩子遍历当前可见且可交互的控件节点（`button, input, a, [role=menuitem]`，自动剔除 `display:none` 或被遮挡元素），计算其精确视口包围盒（Bounding Box），在截图上直接绘制高对比度数字角标 **`[#1]..[#N]`（即 Set-of-Mark 视觉提示）**，并同步附带一张极其紧凑的文本元素字典（如 `[#12] &lt;button&gt; 「提交审批」 @(642, 815)`）；对于无 DOM 的 Canvas 画布区域，则统一将图像自适应缩放到标准长边，并强制使用与分辨率无关的 **`[0, 1000] × [0, 1000]` 归一化相对坐标系** 输出动作。</p>"
                "<p>这一工程转换把连续脆弱的“大海捞针猜像素”变成了稳健的“离散符号选择 `click(mark_id=12)` + 归一化坐标双重校验”，同时配合**历史视觉滑动窗口**（上下文内仅保留最近 2 帧完整带标截图，3 步之前的历史帧自动卸载为纯文本动作与界面状态差异摘要 `DOM Diff Summary`），将每步多模态预算压降至 `som_grounded_tokens_per_turn = 1,120` 词元，18 步任务总视觉消耗从 `64,800` 骤降至 `20,160` 词元（**`vision_token_reduction_x = 3.21` 倍减负**），点击失误率压进 `1.8%` 以内！</p>"
                "<figure class=\"training-figure\"><img src=\"diagrams/agent-computer-use-cascades.svg\" alt=\"多模态 Computer-Use SoM 锚定、180ms 静默屏障与验证器模型级联路由\" width=\"960\" height=\"320\" loading=\"lazy\"><figcaption>无障碍树 + Set-of-Mark 锚定削减 3.21× 视觉词元、180 ms UI 静默栅栏消除动画期竞态误点，以及验证器引导 Flash→Pro 级联路由立省 71.0% 单任务成本。</figcaption></figure>"
            ],
            [
                "感知-动作竞态护栏：180 ms 界面静默屏障与不可逆提交门禁",
                "<p>在真实浏览器和桌面 GUI 中，大量线上翻车并非模型看错了图标，而是 **感知与动作的异步时序竞态（Action-Perception Race Condition）**：例如模型点击“选择地区”下拉框后，宿主立刻在 10 毫秒后截下一帧——此时下拉抽屉才滑出一半、或者异步 AJAX 列表正在重排，模型瞄准第 3 行点击发出的瞬间，前端骨架屏刚刷新为真实按钮，结果一枪点在了突然弹出的“确认退款”弹窗上！</p>"
                "<p>工业级 GUI Harness 严禁采用死板的 `sleep(2.0)` 硬等待（既拖慢简单动作又挡不住慢接口），而是在每次执行动作后插入一道自适应 **界面静默屏障（UI Quiescence Barrier）**：宿主在事件循环中高频采样三路轻量信号——（1）网络在途关键 XHR/Fetch 计数归零；（2）`MutationObserver` DOM 布局变更率归零；（3）相邻两帧缩略感知哈希差值 `frame_phash_delta == 0`——只有当画面连续稳定保持 **`ui_quiescence_barrier_ms = 180` ms**（或触达 3 秒硬超时上限）后，才允许冻结帧面生成下一轮 SoM 截图！更进一步，在执行最终点击的瞬间，宿主会做一次 **动作前即时复核（Pre-Dispatch Hit-Test）**：核对目标坐标此刻顶层命中元素的语义标签是否仍与模型决策时看到的 `[#12]` 一致；若元素在此期间发生了位移或替换，或目标动作命中高危动词（`支付 / 删除 / 推送生产 / 转账`），执行器立即拦截动作，退回最新帧重确认或拉起人类带外审批门禁。</p>"
            ],
            [
                "时间旅行确定性回放（Deterministic Replay）：终结偶发故障不可复现",
                "<p>多步多模态智能体系统的排障地狱在于**非确定性叠加**：模型采样有随机浮点扰动、外部网页每天改版、接口延迟时快时慢——线上某位用户的 22 步报销单智能体在第 17 步陷入死循环，工程师第二天重跑同一句 Prompt 却一切正常，根本无从定位。借鉴持久执行引擎（Durable Execution）与操作系统录制回放（Record & Replay）思想，生产智能体运行时必须内置 **不可变事件溯源轨迹账本（Deterministic Trajectory Flight-Recorder）**。</p>"
                "<p>其核心架构法则是**将智能体编排状态机（纯确定性代码）与一切外部非确定性输入（模型响应流、网页快照、工具 HTTP 回包、系统时钟与随机数）彻底物理切分**：线上每跑一步，录制器以极低开销顺序追加一条携带内容寻址哈希（CAS SHA-256）的帧记录 `(step_idx, viewport_som_hash, dom_snapshot_ptr, model_raw_output, tool_args, host_fact_receipt)`。排障或回归评测时支持两种模式：第一是**严格离线重放（Hermetic Replay）**，回放器从账本原样注入当天的网页帧与工具回包，100% 逐微秒复现编排器或压缩器在第 17 步的状态崩坏；第二是**反事实分叉调试（Counterfactual Forking at Step K）**，直接把轨迹快进定位到故障发生前的第 16 步冻结现场，换用新提示词或升级模型跑第 17 步，对照新动作是否闯过原本卡死的断言检查——将数天的盲猜排障压缩为 10 秒钟的单步断点验证！</p>"
            ],
            [
                "为什么不能全用旗舰大模型跑每一步：模型级联路由（Cascades）经济学",
                "<p>算清多步智能体的商业成本账本会发现一条残酷事实：在一个 18 步的 GUI + 代码解释器复合任务中，超过四分之三的步骤其实是极其高度结构化的“体力活”——比如点击“下一页”按钮、在搜索框填入已知订单号、滚动页面定位表格、把明确报错缺的分号补上；只有大约五分之一的关键转折步（如初始跨系统规划、面对棘手冲突报错时的架构根因推理、最终跨源证据交叉核验）真正需要动用百亿参数思维链旗舰大模型（Frontier Pro，综合均价约 `$5.00 / 1M` 词元）。如果从第 1 步到第 18 步不分青红皂白全部调用旗舰 Pro（按每步平均 `4,200` 混合词元计），单任务纯模型账单高达 **`all_pro_task_usd = $0.378`**，百万次企业自动化工单就要烧掉 **37.8 万美元**，且每步高延迟让用户度日如年！</p>"
                "<p>反之，如果图便宜全程只用轻量极速模型（Fast Flash，综合均价仅 `$0.35 / 1M` 词元，便宜 **14.3 倍**、速度快 4 倍），虽然在简单点击步上表现完美，一旦遇到那 22% 的复杂异常推理步走错一步，整条 18 步轨迹就会全盘跑偏失败。**模型级联路由（Model Routing Cascade）** 的使命正是：用确定性运行时验证器把两者无缝缝合，既拿走 Flash 的白菜价与低延迟，又守住 Pro 的最终任务解决率！</p>"
            ],
            [
                "验证器引导级联（Verifier-Guided Cascade）：绝对不靠模型自我感觉打分",
                "<p>早期学术论文尝试让小模型先输出答案，再看小模型自己的“输出词元对数概率（Logprob Confidence）”或让小模型自己回答“你对这步有几分把握”来决定是否升级大模型——这在生产智能体系统中被证明极不可靠，因为**小模型产生幻觉或点错按钮时往往处于极度自信的高概率尖峰（Overconfident Hallucination）**！</p>"
                "<p>工业级级联路由器的黄金铁律是：**升级信号必须来自模型外部的确定性系统不变量验证器（Deterministic System Verifier），而非模型主观自评**！具体执行流水线分为三阶：（1）**前置静态分流**：任务第 1 步全局规划或触及高危权限的审批步直接路由至 Pro；（2）**Flash 先行草稿尝试（Draft Execution）**：其余常规交互步默认先交由极速 Flash（`$0.35 / 1M`）生成动作提案；（3）**零延迟确定性验证门禁**：在真正产生不可逆外部副作用前（或只读操作返回后），运行时依次校验 JSON Schema 参数类型、目标 `mark_id` 是否存在于当前活跃无障碍树、生成代码补丁是否通过 `ast.parse` / 语法树与静态类型检查、动作序列是否触发连续 2 次相同画面原地打转（Loop Detection）。实测高达 **`flash_pass_fraction = 0.78`（78%）** 的常规步一次闯关直接采纳；仅当触发任意确定性违约或遇到复杂推理标记（剩余 **`22%` 步骤**）时，路由器才携带精确的失败诊断即时升级（Escalate）给旗舰 Pro 接管重判！核算总账：级联架构单任务成本仅为 `cascade_task_usd = $0.10962`，相比全程 Pro **立省 `cost_savings_pct = 71.0%`（成本压缩 `3.45×`）**，同时端到端成功率保持在纯 Pro 基线的 `99.2%` 以上！</p>"
                "<div class=\"code-block\"><div class=\"code-toolbar\"><span>确定性验证器引导的 Flash → Pro 智能体级联路由器 <small>Python</small></span><button data-copy-code aria-label=\"复制模型级联路由代码\">复制代码</button></div><pre tabindex=\"0\"><code>def execute_cascaded_step(state: dict, valid_marks: set[int], flash_llm, pro_llm) -&gt; dict:\n    # 1. 默认由低成本极速 Flash 模型先行生成动作提案\n    draft = flash_llm.propose_action(state)\n    # 2. 外部确定性系统验证器（Schema + 有效控件锚点 + 防原地死循环哈希）\n    if draft.get(\"schema_ok\") and draft.get(\"mark_id\") in valid_marks and not state.get(\"stalled\"):\n        return {\"model\": \"flash\", \"action\": draft, \"escalated\": False}\n    # 3. 确定性门禁拦截失败，附带违约诊断无缝升级至旗舰 Pro 模型兜底\n    rescued = pro_llm.propose_action({**state, \"verifier_rejection\": draft.get(\"error\")})\n    return {\"model\": \"pro\", \"action\": rescued, \"escalated\": True}</code></pre></div>"
            ],
            [
                "确定性实验：复算 SoM 视觉词元压缩与验证器级联省钱账本",
                "<p>运行本章配套的纯 Python 3 标准库确定性脚本 <code>frontier_ai_agent_lab.py</code>，复算 18 步 Computer-Use 任务下 Set-of-Mark 相对原始 4K 截图的词元减负比，以及 78% Flash 通过率下的级联路由单任务美元账本：</p>"
                + lab_embed_block(
                    "multimodal-computer-use-cascades-run",
                    "frontier-ai-agent",
                    "frontier_ai_agent_lab.py",
                    AIA_PY_RAW,
                    [
                        ("raw_4k_total_vision_tokens → som_grounded_total_vision_tokens", "64800 → 20160", "18 步任务多模态视觉词元消耗降低 3.21×"),
                        ("ui_quiescence_barrier_ms", "180", "DOM 变更与帧感知哈希双静默防误点等待窗口（毫秒）"),
                        ("all_pro_task_usd → cascade_task_usd", "0.378 → 0.10962", "验证器级联路由（78% Flash + 22% 升级 Pro）单任务美元账单"),
                        ("cost_savings_pct", "71.0", "级联路由相比全程调用旗舰 Pro 节省的模型推理成本百分比（%，3.45×）"),
                    ],
                )
            ],
            [
                "生产红线：不可逆副作用禁止草稿试错、SoM 角标遮挡与前缀缓存错位",
                "<p>将多模态 Computer-Use 与模型级联路由推向生产环境，必须死守三条安全与性能红线。第一条是 **不可逆写操作严禁“先让小模型真点一下试试看错没错”**：验证器级联在只读查询、代码本地语法编译或带预检沙箱的动作上可以零代价试错升级，但一旦目标动作涉及外部真实世界写副作用（点击发送邮件、提交数据库变更、发起退款 API），绝不允许 Flash 直接打穿执行器再靠报错回滚——必须在**执行前静态契约层**拦截，或规定一切不可逆终态提交步强制直连旗舰模型加人工确认回执。</p>"
                "<p>第二条是 **高密界面下的 Set-of-Mark 角标自遮挡陷阱**：在电子表格单元格或密集代码行上，若盲目给几百个相邻小元素全部贴上不透明数字标签，标签本身反而会把单元格里的关键文字盖住！工程实现必须限制单帧最多标注 Top-60 显著可交互控件、采用半透明外框偏移角标，或同时向模型提供干净原图与带标双视图局部放大（Crop-and-Zoom）。第三条是 **跨模型级联时的前缀缓存复用对齐**：当第 8 步从 Flash 突发升级到 Pro 时，由于两个模型底层权重不同无法共享 GPU KV Cache，那次升级步会付一次全量 Prefill 成本；因此路由器应具备**磁滞粘性（Hysteresis Stickiness）**——一旦检测到当前子任务进入高难度多步排障深水区，连续保持在 Pro 直至子目标收敛，避免在 Flash 与 Pro 之间逐轮反复横跳打碎双边的会话前缀缓存。</p>"
            ],
        ],
        "exercise": [
            "某企业 RPA 多模态智能体平均每单需执行 25 步操作，每步平均消耗 5,000 混合词元。旗舰模型单价为 $4.00 / 1M 词元，轻量极速模型单价为 $0.25 / 1M 词元。引入确定性 DOM/Schema 验证器级联后，80% 的步骤由轻量模型一次通过，其余 20% 步骤在轻量模型提案被验证器拦截后升级至旗舰模型重判：（1）全程使用旗舰模型的单任务成本是多少美元？（2）级联路由下的单任务总成本（含那 20% 步的轻量初试 + 旗舰重判）是多少美元？节省了百分之多少？",
            "（1）单任务总基准词元 = 25 × 5,000 = 125,000（0.125M）词元，全程旗舰成本 = 0.125 × $4.00 = $0.5000；（2）级联路由下轻量模型跑满 100% 初试（0.125 × $0.25 = $0.03125），旗舰模型仅在 20% 升级步调用（0.125 × 0.20 × $4.00 = $0.1000），合计单任务成本 = $0.13125，立省 (0.50 - 0.13125) / 0.50 = 73.75%（压缩 3.81×）！"
        ],
        "check": [
            "为什么多模态 Computer-Use 智能体在操控高分屏 GUI 时，推荐采用无障碍树 + Set-of-Mark 角标与 [0, 1000] 归一化坐标，而不是让模型直接预测 4K 原始像素？",
            "180 ms 界面静默屏障（UI Quiescence Barrier）与动作派发前即时命中复核（Pre-Dispatch Hit-Test）分别消除了哪类线上误点事故？",
            "在模型级联路由（Model Routing Cascade）中，为什么判断是否升级到大模型的信号必须来自外部确定性验证器，而不能依赖小模型自身的输出概率自信度？"
        ],
        "refs": ["agentpatterns", "evals", "context"],
        "related": ["subagent-browser-harness", "tool-gateway-discovery", "context-cache-compaction"],
        "textbook": True,
    },
]

CONCEPT_PATHS = {
    "cpo-ocs-liquid-power": {
        "summary": "从 224G 铜走线插损与可插拔 DSP 功耗墙出发，经共封装硅光与外置激光源降耗，再借全光电路交换机动态重配拓扑，并协同母排超级电容削峰与冷板液冷稳住百千瓦机柜。",
        "terms": ["共封装硅光", "外置激光源", "全光电路交换", "同步功率阶跃", "冷板液冷"],
        "steps": [
            [
                "第一步：用共封装硅光与外置激光源击破面板功耗墙",
                "针对高速电走线重定时器吃掉十余千瓦电力与散热触顶的困局，采用共封装硅光把光电转换贴近交换芯片省去冗余芯片，并将易热损器件拆为前面板外置激光源支持在线热换。"
            ],
            [
                "第二步：借全光电路交换消除核心光电转换并毫秒绕障",
                "在集群汇聚核心层引入微反射镜驱动的全光电路交换，以零分组光电转换转发高速波分信号，按并行作业通信图塑形环网并在十二毫秒内绕开故障机柜。"
            ],
            [
                "第三步：靠储能削峰平抑同步功率阶跃并用冷板液冷控温防露",
                "面对七十二卡栅栏后微秒级同步功率阶跃冲击，以高压直流母排配超级电容削峰稳压，并用冷板液冷按热平衡方程精准供流、严守高于露点三度的防凝露红线。"
            ],
        ],
    },
    "sched-ext-hugepages": {
        "summary": "从四级页表快表击穿与透明大页同步规整毛刺出发，依托预留静态大页扩展五百倍快表覆盖半径，再通过可编程内核调度器的末级缓存派发队列与看门狗安全网重塑多核吞吐。",
        "terms": ["四级页表遍历", "透明大页规整", "静态预留大页", "末级缓存队列", "调度看门狗"],
        "steps": [
            [
                "第一步：算清百吉内存的四级页表遍历重税与快表容量墙",
                "默认四千字节小页映射百吉内存需三千余万页表项，使仅八兆覆盖半径的二级快表高频击穿，每次未命中都触发昂贵的四级页表遍历吞噬逾两成算力。"
            ],
            [
                "第二步：摒弃全局透明大页规整毛刺，切换静态预留大页",
                "全局透明大页在运行碎片化后会在业务热路径同步触发透明大页规整搬家造成数十毫秒卡顿；生产核心池改用启动期静态预留大页，实现五百一十二倍快表扩张与亚毫秒尾延迟。"
            ],
            [
                "第三步：加载可编程末级缓存队列并由调度看门狗兜底防死锁",
                "在多芯粒服务器上动态注入字节码接管末级缓存队列，将唤醒线程锁定在同簇热缓存核内消除跨簇迁移税，同时由内核调度看门狗监控饥饿并在异常时自动无损退回默认调度器。"
            ],
        ],
    },
    "serverless-wal-pageserver": {
        "summary": "立足预写日志即数据库法则，先剥离计算节点刷脏页负担交由日志安全守卫多数派持久化，再靠多版本分层页服务器按位点物化页面并兑现毫秒级零拷贝写时复制分支。",
        "terms": ["日志即数据库", "日志安全守卫", "分层页服务器", "写时复制分支", "本地文件页缓存"],
        "steps": [
            [
                "第一步：奉行日志即数据库，由日志安全守卫仲裁六十四倍减负",
                "彻底切除无状态计算节点的全页写与脏页刷盘逻辑，事务提交仅向跨可用区日志安全守卫发送百字节级重做记录完成多数派仲裁，将跨网写入带宽压缩六十四倍。"
            ],
            [
                "第二步：经分层页服务器合并基线镜像与增量算子按需供页",
                "后端分层页服务器消费提交日志构建基线镜像层与增量重做层并归档至对象存储，收到带日志序列号的读页请求时微秒级重放增量算子返回精确历史或最新页面。"
            ],
            [
                "第三步：凭位点指针秒建写时复制分支并以本地文件页缓存热启",
                "借不可变多版本层仅用一条祖先位点指针即可在十四毫秒内派生零拷贝写时复制分支省下九成八存储，同时利用宿主机高速盘上的本地文件页缓存消除缩容唤醒后的慢查询抖动。"
            ],
        ],
    },
    "cilium-ebpf-cell-architecture": {
        "summary": "从万级服务线性规则链与代理内存重税破局，以套接字入口地址翻译与素数一致性哈希构建无代理高速数据面，再用密封单元与组合混洗分片将多租户故障爆炸半径压缩数万倍。",
        "terms": ["套接字入口翻译", "素数一致性哈希", "无代理分层网格", "密封容灾单元", "组合混洗分片"],
        "steps": [
            [
                "第一步：在套接字入口翻译虚拟地址并用素数一致性哈希稳住长连接",
                "摒弃随服务规模线性劣化的规则链，在系统调用建连瞬间执行套接字入口翻译直连目标容器，并在边缘驱动层用大素数一致性哈希查找表保障节点扩缩容时九成九长连接零重置。"
            ],
            [
                "第二步：下沉四层身份加密构建零冗余的无代理分层网格",
                "将双向传输加密与基于加密身份的四层网络策略下沉入宿主机内核数据面，仅对需路径改写的接口按需启用节点共享七层网关，构建省去八成内存底噪的无代理分层网格。"
            ],
            [
                "第三步：切分密封容灾单元并叠加组合混洗分片隔离毒丸请求",
                "拒绝全局共享状态导致的跨可用区共死，将平台切为独立密封容灾单元，并从六十四节点中为每租户随机抽取四节点组成组合混洗分片，在零机器增量下斩获近四万倍隔离增益。"
            ],
        ],
    },
    "mla-dualpipe-kv-pool": {
        "summary": "围绕长上下文显存带宽与跨机专家通信双瓶颈，先以低秩潜投影配矩阵吸收和解耦旋转编码压缩五十七倍键值缓存，再用双向对称流水线掩盖通信并打通跨机零拷贝记忆池。",
        "terms": ["低秩潜投影", "矩阵结合吸收", "解耦旋转编码", "双向对称流水", "跨机键值记忆池"],
        "steps": [
            [
                "第一步：用低秩潜投影、矩阵结合吸收与解耦旋转编码坍缩显存",
                "将百余注意力头联合压入五百一十二维低秩潜投影驻留显存，解码期靠矩阵结合吸收免展开直接点积，并单列六十四维解耦旋转编码旁路保住相对位置精度，斩获五十七倍缓存压缩。"
            ],
            [
                "第二步：排布双向对称流水削减空转气泡并掩盖跨机专家通信",
                "在混合专家分布式训练中从流水线首尾两端对冲注入微批构建双向对称流水，将空转气泡率腰斩至百分之八点五，并利用密集矩阵乘计算窗口完美隐藏跨节点全重排通信。"
            ],
            [
                "第三步：汇集全集群内存与闪存构建零拷贝跨机键值记忆池",
                "借低秩小体积缓存突破网卡传输墙，将集群主机内存与固态盘经单边远程直接内存访问织成跨机键值记忆池，长对话跨实例调度时三百毫秒拉回历史状态免除五秒重算风暴。"
            ],
        ],
    },
    "multimodal-computer-use-cascades": {
        "summary": "针对高分屏像素漂移与全程大模型账单高企，融合无障碍角标锚定与界面静默屏障稳住图形操控，借不可变事件账本支持时间旅行回放，并用外部确定性验证器驱动大小模型级联省钱。",
        "terms": ["视觉角标锚定", "界面静默屏障", "确定性轨迹回放", "外部不变量验证", "大小模型级联"],
        "steps": [
            [
                "第一步：靠视觉角标锚定与界面静默屏障驯服动态图形界面",
                "在视口截图上叠加无障碍树控件编号与千分比坐标实现视觉角标锚定削减三倍视觉词元，并在动作后强制等待一百八十毫秒界面静默屏障及派发前命中复核，根治动画半途误点。"
            ],
            [
                "第二步：切分非确定性外部快照实现时间旅行确定性轨迹回放",
                "将网页帧哈希、模型原始输出与宿主回执按序录入不可变账本，与纯确定性编排代码解耦，支持线上偶发死循环的离线逐帧复现与从任意历史步分叉的反事实断点调试。"
            ],
            [
                "第三步：以严苛外部不变量验证驱动低延迟高性价比的大小模型级联",
                "摒弃不可靠的小模型主观概率自评，让轻量模型先行提案并接受参数契约、控件存在性与死循环检测的外部不变量验证，近八成常规步直接放行、难例自动升级旗舰模型立省七成成本。"
            ],
        ],
    },
}


def polish_prose_html(html: str) -> str:
    import re
    # Only polish <p>...</p> segments outside <pre> blocks so inline **bold** and `code` render as semantic HTML
    parts = re.split(r"(<pre[\s\S]*?</pre>)", html)
    out = []
    for idx, seg in enumerate(parts):
        if idx % 2 == 1:
            out.append(seg)
            continue
        seg = re.sub(r"\*\*([^*<>]+)\*\*", r"<strong>\1</strong>", seg)
        seg = re.sub(r"`([^`<>]+)`", lambda m: f"<code>{escape(m.group(1))}</code>", seg)
        out.append(seg)
    return "".join(out)


def main() -> None:
    for ch in CHAPTERS:
        ch["sections"] = [[title, polish_prose_html(body)] for title, body in ch["sections"]]
    chapters_js = (
        "/* Wave 64 Six-Layer Frontier Infrastructure Expansion Chapters (99 -> 105 canonical chapters). */\n"
        "(() => {\n"
        f"  const newUnits = {json.dumps(CHAPTERS, ensure_ascii=False, indent=2)};\n"
        "  for (const u of newUnits) {\n"
        "    const idx = articles.findIndex(a => a.id === u.id);\n"
        "    if (idx >= 0) articles[idx] = u;\n"
        "    else articles.push(u);\n"
        "  }\n"
        "})();\n"
    )
    (DIST / "wave64-frontier-chapters.js").write_text(chapters_js, encoding="utf-8")

    links_js = (
        "/* Concept paths and module/stage bindings for Wave 64 Six-Layer Frontier chapters. */\n"
        "(() => {\n"
        f"  Object.assign(chapterConceptPaths, {json.dumps(CONCEPT_PATHS, ensure_ascii=False, indent=2)});\n"
        "  for (const [mod, id, stageAnchor] of [\n"
        "    ['foundation', 'sched-ext-hugepages', 'cpu-cache-numa-cxl'],\n"
        "    ['network', 'cpo-ocs-liquid-power', 'io-uring-ebpf'],\n"
        "    ['cloud-data', 'serverless-wal-pageserver', 'vector-hybrid-search'],\n"
        "    ['native', 'cilium-ebpf-cell-architecture', 'k8s-networking']\n"
        "  ]) {\n"
        "    const row = cloudModulePlan.find(r => r[0] === mod);\n"
        "    if (row && !row[7].includes(id)) {\n"
        "      row[7].push(id);\n"
        "      const a = articles.find(x => x.id === id);\n"
        "      if (a) { a.module = mod; a.number = row[1] + '.' + row[7].length; }\n"
        "    }\n"
        "    const st = cloudLearningStages.find(r => r[1].includes(stageAnchor));\n"
        "    if (st && !st[1].includes(id)) st[1].splice(st[1].indexOf(stageAnchor) + 1, 0, id);\n"
        "  }\n"
        "  for (const id of ['cpo-ocs-liquid-power', 'sched-ext-hugepages', 'serverless-wal-pageserver', 'cilium-ebpf-cell-architecture', 'mla-dualpipe-kv-pool', 'multimodal-computer-use-cascades']) {\n"
        "    const a = articles.find(x => x.id === id);\n"
        "    if (a) a.textbook = true;\n"
        "    if (typeof focusChapters !== 'undefined') focusChapters.add(id);\n"
        "  }\n"
        "})();\n"
    )
    (DIST / "wave64-frontier-links.js").write_text(links_js, encoding="utf-8")

    connections_js = """/* Dependency graph, role profiles, and editorial dates for Wave 64 Six-Layer Frontier chapters. */
(() => {
  Object.assign(chapterDependencies, {
    'cpo-ocs-liquid-power': [['nvlink-rdma-fabric', '掌握超节点铜缆背板、RoCEv2 胖树与基础液冷账本后，进一步拆解 1.6T CPO 硅光引擎、MEMS OCS 光电路交换与 120 kW 机柜同步功率脉冲治理。']],
    'sched-ext-hugepages': [['cpu-cache-numa-cxl', '理解多级缓存行与 NUMA 拓扑延迟后，深入四级页表 STLB 覆盖半径、2MiB/1GiB 预留大页与 Linux sched_ext 末级缓存亲和 BPF 调度。'], ['virtual-memory-oom', '在标准 4KiB 按需缺页与 OOM 账本之上，治理透明大页（THP）同步内存规整引发的尾延迟尖峰。']],
    'serverless-wal-pageserver': [['lsm-columnar-storage', '理解不可变分层归并存储结构后，拆解 Pageserver 基于 LSN 时间轴的 Image/Delta 多版本页物化引擎。'], ['storage-recovery', '将传统全量备份加 WAL 时间点恢复演进为“日志即数据库”的无状态计算分离与 O(1) 秒级写时复制分支。']],
    'cilium-ebpf-cell-architecture': [['k8s-networking', '看清 Pod CNI 与 ClusterIP iptables 转发瓶颈后，升级至 Cilium eBPF connect() 原地翻译、Maglev 素数环与无 Sidecar 分层网格。'], ['io-uring-ebpf', '将 eBPF 验证器、XDP 与套接字钩子原语落地到万级微服务负载均衡与 C(64,4) 混洗分片爆炸半径隔离。']],
    'mla-dualpipe-kv-pool': [['flash-attention-io', '在分块在线 Softmax IO 优化之上，用 MLA 低秩潜投影、矩阵吸收与解耦 RoPE 将长上下文 KV 显存再压缩 56.89 倍。'], ['llm-gateway-routing', '将网关层前缀亲和路由下沉至跨机 RDMA 全局 DRAM/NVMe KV 记忆池，并用 DualPipe 双向流水掩盖 MoE 跨机通信。']],
    'multimodal-computer-use-cascades': [['subagent-browser-harness', '在单向分仓浏览器沙箱与宿主事实核验底座之上，构建无障碍树 Set-of-Mark 视觉锚定与 180 ms 界面静默防竞态屏障。'], ['agent-evaluation', '将离线确定性评分器前移至运行时在线门禁，驱动高性价比的大小模型级联路由（省 71% 成本）与时间旅行轨迹回放。']]
  });
  for (const [chapter, target, reason] of [
    ['linux-resource', 'sched-ext-hugepages', '当通用 CFS/EEVDF 配额调度在多 Chiplet 大内存机器上遭遇跨簇缓存失效时，进入 sched_ext BPF 专属队列与大页治理。'],
    ['mysql-replication', 'serverless-wal-pageserver', '对比共享无状态主从复制与新一代云原生“WAL 即数据库 + 多版本 Pageserver”存算分离架构及秒级克隆分支。'],
    ['resilience', 'cilium-ebpf-cell-architecture', '跨可用区架构仍可能因控制面毒丸全局覆灭，延伸学习单元化密封架构（Cells）与组合数学混洗分片（Shuffle Sharding）。'],
    ['moe-routing', 'mla-dualpipe-kv-pool', '在跨机专家并行 All-to-All 通信瓶颈之上，引入 DualPipe 双向对称微批重叠与 MLA 低秩潜注意力协同加速。']
  ]) {
    const list = chapterOptionalConnections[chapter] || (chapterOptionalConnections[chapter] = []);
    if (!list.some(([id]) => id === target)) list.push([target, reason]);
  }
  const capstones = new Set(['cloud-service-lab', 'training-lab', 'production-readiness']);
  for (const [profile, ids] of [
    ['cloud-platform', ['serverless-wal-pageserver', 'cilium-ebpf-cell-architecture']],
    ['cloud-sre', ['cpo-ocs-liquid-power', 'sched-ext-hugepages', 'cilium-ebpf-cell-architecture']],
    ['ai-inference', ['mla-dualpipe-kv-pool']],
    ['agent-platform', ['multimodal-computer-use-cascades']]
  ]) {
    const targets = learningProfiles[profile]?.targets;
    if (targets) {
      for (const id of ids) {
        if (!targets.includes(id)) {
          const capIdx = targets.findIndex(x => capstones.has(x));
          if (capIdx >= 0) targets.splice(capIdx, 0, id);
          else targets.push(id);
        }
      }
    }
  }
  for (const id of ['cpo-ocs-liquid-power', 'sched-ext-hugepages', 'serverless-wal-pageserver', 'cilium-ebpf-cell-architecture', 'mla-dualpipe-kv-pool', 'multimodal-computer-use-cascades']) {
    const a = articleById(id);
    if (a) a.updated = '2026.12.08';
  }
})();
"""
    (DIST / "wave64-frontier-connections.js").write_text(connections_js, encoding="utf-8")
    print("Generated wave64-frontier-{chapters,links,connections}.js successfully.")


if __name__ == "__main__":
    main()
