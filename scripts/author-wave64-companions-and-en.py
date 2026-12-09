#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Populate Wave 64 companion packs (sandboxes, walkthroughs, quizzes, interview bank)
and full 8-section 3-act English Systems Editions (dist/i18n-en-editions.js) + Glossary."""
from __future__ import annotations
import json
import re
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_COMPANION = ROOT / "src" / "chapter-companion-source.json"
DIST = ROOT / "dist"


def make_walkthrough_svg(title: str, boxes: list[tuple[str, str, str, str]]) -> str:
    # boxes: [(heading, line1, line2, tone_class), ...] length 3
    out = [f'<svg viewBox="0 0 880 230" class="deep-arch-svg" role="img" aria-label="{escape(title)}">']
    xs = [14, 308, 602]
    for idx, (head, l1, l2, cls) in enumerate(boxes[:3]):
        x = xs[idx]
        cx = x + 132
        out.append(
            f'<rect x="{x}" y="20" width="264" height="190" rx="12" class="da-box {cls}"/>'
            f'<text x="{cx}" y="52" text-anchor="middle" class="da-title">{escape(head)}</text>'
            f'<rect x="{x + 16}" y="72" width="232" height="52" rx="8" class="da-chip"/>'
            f'<text x="{cx}" y="103" text-anchor="middle" class="da-sub">{escape(l1)}</text>'
            f'<rect x="{x + 16}" y="138" width="232" height="52" rx="8" class="da-chip"/>'
            f'<text x="{cx}" y="169" text-anchor="middle" class="da-sub">{escape(l2)}</text>'
        )
        if idx < 2:
            ax = x + 266
            out.append(f'<line x1="{ax}" y1="115" x2="{ax + 26}" y2="115" class="da-arrow"/>')
    out.append("</svg>")
    return "".join(out)


COMPANIONS = {
    "cpo-ocs-liquid-power": {
        "svgStem": "hw-cpo-ocs-liquid-power",
        "diagramGuide": "从左到右看百千瓦超节点怎么破功耗与发热死结：传统 1.6T 可插拔模块被主板铜走线逼着塞进 24W DSP 芯片（576 口白烧 13.8kW），CPO 把硅光引擎搬进芯片封装压到 6.5W 并拆出外置激光源方便热换；核心层用 MEMS 光反射镜（OCS）12ms 零光电转换重配拓扑；供电液冷侧靠 54V 母排+超级电容削平 68.4kW 瞬态电流冲击，并用 134.5 L/min 冷板液冷带走 88% 热负荷。",
        "guide": {
            "subtitle": "光模块快比交换芯片还费电、72 张显卡一齐开火差点拉塌电网，百千瓦机柜怎么稳住物理底盘？",
            "analogy": {
                "title": "生活比喻：把电信号想成扯着嗓子喊话，CPO 是贴耳对讲机，OCS 是潜望镜折射，超级电容是蓄水缓冲池",
                "body": "传统可插拔光模块就像隔着 30 米嘈杂走廊喊话，门口必须配一个大功率扩音器（24W DSP 重定时器）；CPO 直接把微型麦克风贴在嘴边（封装内 <15mm），省掉扩音器立省 73% 电力，同时把爱坏的灯泡（ELSFP 激光源）留在机箱面板随坏随换。OCS 光电路交换就像在走廊交叉口摆一排可旋转镜子，光束来了直接折射拐弯，不用每次把光抄成文字再重新用手电筒发一遍；而超级电容就像水塔，当 72 台高压水枪在 80 微秒内同时扣扳机时先顶住瞬间抽水冲击，不让自来水主管道失压爆管。"
            },
            "pain": [
                "升级到 1.6T 速率后，一柜 576 个跨柜光端口光插在面板上的光模块自己就要吃掉 13.82 千瓦电力，1U 面板烫得像烙铁，模块过热导致每天出现十几起链路闪断打断万卡训练。",
                "72 卡液冷机柜每次跑完 NCCL 通信屏障同时切入矩阵乘瞬间，80 微秒内功率暴涨 68.4 千瓦，电源架来不及响应触发母排欠压保护整柜重启。"
            ],
            "flow": [
                ["① 硅光贴芯省去 DSP", "CPO 将光调制器共封装至 ASIC <15mm 处，单口功耗从 24W 降至 6.5W（柜省 10.08kW）"],
                ["② 外置激光热插拔解耦", "将怕热的磷化铟连续激光源拆至前面板 ELSFP 冷风区，坏激光器免换天价主芯片"],
                ["③ MEMS 全光镜面重配", "OCS 核心层零 O-E-O 转换物理折射波束，12ms 动态拼装 3D 环网或绕开故障机柜"],
                ["④ 超级电容与冷板闭环", "54V 母排配超级电容平抑 68.4kW 微秒冲击，134.5 L/min 冷板控温且严守露点+3°C"]
            ],
            "flowSteps": [
                ["① 硅光贴芯省去 DSP", "CPO 将光调制器共封装至 ASIC <15mm 处，单口功耗从 24W 降至 6.5W（柜省 10.08kW）"],
                ["② 外置激光热插拔解耦", "将怕热的磷化铟连续激光源拆至前面板 ELSFP 冷风区，坏激光器免换天价主芯片"],
                ["③ MEMS 全光镜面重配", "OCS 核心层零 O-E-O 转换物理折射波束，12ms 动态拼装 3D 环网或绕开故障机柜"],
                ["④ 超级电容与冷板闭环", "54V 母排配超级电容平抑 68.4kW 微秒冲击，134.5 L/min 冷板控温且严守露点+3°C"]
            ],
            "calcTitle": "掰着手指算笔明白账：122.4 kW 高密硅光液冷机柜的三本硬核物理账",
            "calcHeaders": ["物理子系统", "传统可插拔 + 风冷方案", "CPO + OCS + 54V 冷板方案", "核心量化收益"],
            "calcRows": [
                ["576 口 1.6T 光互连", "24.0 W/口 → 整柜 13.824 kW", "6.5 W/口 → 整柜 3.744 kW", "立省 10.08 kW（3.69× 能效）"],
                ["核心层光拓扑交换", "电 Spine 逐包 O-E-O 高耗锁速率", "MEMS 镜面反射 ~0W 比特功耗", "12.0 ms 动态绕障，透明升速率"],
                ["122.4kW 供电与散热", "12V 万安电流 + 风冷 35kW 触顶", "54V 母排超级电容 + 134.5 L/min 液冷", "平抑 68.4kW 冲击，PUE 压至 1.09"]
            ],
            "qna": [
                ["问 1：CPO 把光引擎焊在交换芯片旁边，万一激光器老化烧了，难道整块几十万的交换主板直接报废？", "答：早期确实卡在这个死穴上，所以现代量产 CPO 全部采用 ELSFP（外置可插拔盲插激光源）架构——真正容易老化的发光激光器依然插在前面板冷风口笼子里，像普通光模块一样几秒钟就能热插拔更换；封装在 ASIC 旁边的只是纯硅基无源波导和调制器，寿命跟主芯片一样长。"],
                ["问 2：既然 OCS 光电路交换机这么省电，能不能把机房里所有的电交换机全都换成 OCS？", "答：不能全换！OCS 旋转微反射镜需要约 10～12 毫秒，没法按纳秒级对单个数据包查表路由。正确分工是：机柜顶（ToR）和超节点内部保留高速电/CPO 分组交换处理细粒度突发包，而在跨机柜核心层（Spine）用 OCS 按训练作业拓扑建立长效光直连大动脉。"],
                ["问 3：冷板液冷的进水温度是不是调得越冰凉越好，比如直接供 12°C 冰水给显卡降温？", "答：绝对禁止！一旦供液温度低于机房空气的“露点温度”（比如夏天湿度稍高时露点在 18°C），冰冷的金属水管和盲插接头外壁会挂满冷凝水珠，滴到 54V 母排上当场短路放烟花！生产铁律是供液温度必须始终高于实时露点温度至少 3°C（常设 30～35°C 温水冷却）。"]
            ]
        },
        "genealogy": {
            "concept": "共封装硅光引擎（CPO）、全光电路交换（OCS）与百千瓦机电热协同",
            "before": "100G/400G 时代依靠前面板可插拔光模块、固定三层电胖树与精密空调风冷即可轻松支撑单柜 15kW 通用服务器。",
            "trap": "跨入 224G SerDes 与 72 卡超节点后，30cm 铜走线插损逼出 24W DSP 散热死局，核心层 O-E-O 吃空电力预算，且同步训练微秒级功率脉冲频频拉崩常规电源。",
            "breakthrough": "CPO 贴芯共封装配外置 ELSFP 砍掉 73% 光功耗，MEMS OCS 以零光电转换实现 12ms 动态拓扑重塑，配合 54V 超级电容削峰与 134.5 L/min 温水冷板稳住 122.4kW 底座。",
            "frontier": "下一代光互连正从交换侧 CPO 走向 GPU/XPU 封装直出光（Optical I/O），并探索 ±400V 高压直流进柜与两相冷板相变散热以突破单柜 250kW～500kW。"
        },
        "quizzes": [
            {
                "q": "某超节点机柜包含 `optical_ports_per_rack = 576` 个 1.6T 跨柜光互连端口。将单口 `24.0 W` 的传统 DSP 可插拔模块升级为单口 `6.5 W` 的共封装硅光（CPO + 外置 ELSFP）后，单机柜光互连功耗节省了多少千瓦？能效提升倍数为多少？",
                "options": ["节省 6.48 kW（2.15×）", "节省 10.08 kW（3.69×）", "节省 13.824 kW（4.50×）", "节省 3.744 kW（1.85×）"],
                "answer": 1,
                "explain": "576 口可插拔总功耗 = 576 × 24.0 W = 13.824 kW；CPO 总功耗 = 576 × 6.5 W = 3.744 kW；单柜净省电力 = 13.824 - 3.744 = 10.08 kW，单口与整柜光能效提升比 = 24.0 / 6.5 ≈ 3.69×。",
                "opts": ["节省 6.48 kW（2.15×）", "节省 10.08 kW（3.69×）", "节省 13.824 kW（4.50×）", "节省 3.744 kW（1.85×）"],
                "ans": 1,
                "why": "576 口可插拔总功耗 = 576 × 24.0 W = 13.824 kW；CPO 总功耗 = 576 × 6.5 W = 3.744 kW；单柜净省电力 = 13.824 - 3.744 = 10.08 kW，单口与整柜光能效提升比 = 24.0 / 6.5 ≈ 3.69×。"
            },
            {
                "q": "在运维 122.4 kW 单相冷板液冷 AI 机柜（二次侧额定流量 `134.5 L/min`）时，下列哪项工程配置符合高可用物理安全红线？",
                "options": [
                    "将电源架（Power Shelf）安装在机柜最底部以降低重心，水冷歧管走顶部",
                    "将二次侧供水温度压低至 14°C（低于机房空气露点 19°C）以最大化 GPU 超频空间",
                    "电源架置顶防止漏液淋电，供液温度严格联动保持 ≥ 机房露点 + 3°C，并并联超级电容/BBU 削平 72 卡 68.4 kW 同步功率阶跃",
                    "拆除盲插快换头改用普通软管卡箍，并在训练低谷关闭所有漏液检测电磁阀"
                ],
                "answer": 2,
                "explain": "百千瓦液冷机柜严禁“上水下电”（电源架必须置顶或物理隔舱），二次侧供液温度必须高于露点温度至少 3°C 严防冷凝水滴落短路，且需依靠电源侧超级电容/BBU 与固件斜率控制吸收 All-Reduce 结束瞬间 72 卡同步拉起的 68.4 kW 微秒级 dI/dt 冲击。",
                "opts": [
                    "将电源架（Power Shelf）安装在机柜最底部以降低重心，水冷歧管走顶部",
                    "将二次侧供水温度压低至 14°C（低于机房空气露点 19°C）以最大化 GPU 超频空间",
                    "电源架置顶防止漏液淋电，供液温度严格联动保持 ≥ 机房露点 + 3°C，并并联超级电容/BBU 削平 72 卡 68.4 kW 同步功率阶跃",
                    "拆除盲插快换头改用普通软管卡箍，并在训练低谷关闭所有漏液检测电磁阀"
                ],
                "ans": 2,
                "why": "百千瓦液冷机柜严禁“上水下电”（电源架必须置顶或物理隔舱），二次侧供液温度必须高于露点温度至少 3°C 严防冷凝水滴落短路，且需依靠电源侧超级电容/BBU 与固件斜率控制吸收 All-Reduce 结束瞬间 72 卡同步拉起的 68.4 kW 微秒级 dI/dt 冲击。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：51.2T CPO 交换机、OCS 核心网与 122kW 液冷机柜联调",
            "lead": "贯通 224G PAM4 封装级硅光链路、MEMS 全光拓扑重配控制器、54V 母排超级电容削峰环路与 CDU 露点联动热管理方程。",
            "svg": make_walkthrough_svg(
                "CPO 硅光、OCS 光交换与 122kW 液冷供电架构",
                [
                    ("① CPO + 外置 ELSFP", "同基板 <15mm 免 DSP (6.5W)", "面板冷区盲插激光源可热换", "da-blue"),
                    ("② MEMS OCS 光核心", "自由空间镜面零 O-E-O 折射", "12ms 动态环网拼装与故障旁路", "da-green"),
                    ("③ 54V 削峰 + 冷板液冷", "超级电容吸收 68.4kW 瞬态脉冲", "134.5 L/min 供液 ≥ 露点+3°C", "da-purple"),
                ],
            ),
            "codeTitle": "百千瓦机柜 CPO 节电与冷板流量安全门禁核算（Python 3）",
            "code": "def verify_rack_envelope(ports: int = 576, it_kw: float = 122.4, t_supply_c: float = 32.0, dew_c: float = 21.0) -> dict:\n    saved_kw = round(ports * (24.0 - 6.5) / 1000.0, 2)\n    flow_lpm = round(((it_kw * 0.88) / (4.184 * 11.5)) * 60.0, 1)\n    condensation_safe = (t_supply_c - dew_c) >= 3.0\n    return {\"saved_optical_kw\": saved_kw, \"flow_lpm\": flow_lpm, \"dew_safe\": condensation_safe}\n\nprint(verify_rack_envelope())",
            "pillars": [
                ["🍎 封装级 <15mm 极短距消灭 DSP 重定时重税", "将硅光引擎共封装至交换 ASIC 基板边缘，插损压至 5dB 内，576 口机柜立省 10.08 kW 并根治面板热岛闪断。"],
                ["🍎 ELSFP 前面板盲插激光源解耦芯片失效率", "把对高温最敏感的 InP 连续激光器剥离至面板冷风道，单颗激光器老化热换耗时 <30 秒，保全核心 ASIC 资产。"],
                ["🍎 MEMS OCS 兑现核心网速率透明与秒级绕障", "纯物理光束反射免除核心层电交换机 O-E-O 功耗，12ms 重连健康超节点并原生兼容 400G→1.6T→3.2T 平滑演进。"],
                ["❌ 上水下电与冰水凝露 vs ✅ 顶置电源超级电容 + 露点锁安全环", "严守电源置顶、无滴漏 UQD 与 T_supply ≥ T_dew + 3°C 铁律，并用超级电容平抑 72 卡 All-Reduce 后的 68.4kW 陡峭冲击。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：576 口 1.6T 硅光互连与 122.4 kW 液冷机柜物理演进全链路",
            "steps": [
                {
                    "tab": "① 可插拔 DSP 功耗热墙",
                    "badge": "13.82kW 光耗 · 面板过热",
                    "badgeTone": "red",
                    "summary": "224G SerDes 穿 30cm 主板走线插损高达 35dB，每只 1.6T OSFP 模块被迫内置高耗 DSP（24W），576 口吃掉 13.824kW 且 70°C 热岛引发高频闪断。",
                    "metrics": [["单口 1.6T 可插拔功耗", "24.0 W / port"], ["576 口整柜光功耗", "13.824 kW"], ["主板电走线插损", "30～35 dB @ 56GHz"], ["面板故障特征", "热岛致激光波长漂移闪断"]],
                    "slots": [["PCB走线:35dB高损!", "err"], ["DSP芯片:24W烫手!", "err"], ["面板风道:散热触顶", "read"], ["链路闪断:打断训练!", "err"]]
                },
                {
                    "tab": "② CPO 硅光 + 外置 ELSFP",
                    "badge": "3.74kW · 立省 10.08kW",
                    "badgeTone": "blue",
                    "summary": "硅光调制引擎贴近交换 ASIC（<15mm）淘汰模块 DSP，单口压至 6.5W（3.69× 能效）；连续波激光器独立为前面板冷区可热插拔 ELSFP 模块。",
                    "metrics": [["CPO 等效单口功耗", "6.5 W / port"], ["单柜净省光互连电力", "10.08 kW（3.69×）"], ["封装内电走线长度", "< 15 mm（插损 <6dB）"], ["激光器运维方式", "面板 ELSFP 独立在线热插拔"]],
                    "slots": [["CPO贴芯:免DSP芯片✓", "done"], ["整柜节电:10.08kW✓", "shared"], ["ELSFP:冷区热插拔✓", "new"], ["信号完整性:误码骤降", "done"]]
                },
                {
                    "tab": "③ MEMS OCS 全光拓扑",
                    "badge": "0W 比特转发 · 12ms 绕障",
                    "badgeTone": "green",
                    "summary": "汇聚核心层采用 MEMS 微反射镜直接折射光波，彻底免除分组电交换 O-E-O 转换税，12ms 按 3D 并行通信图动态塑形并在机柜故障时秒级旁路。",
                    "metrics": [["单包光电转换开销", "0 次 O-E-O（纯光反射）"], ["拓扑重配偏转耗时", "ocs_reconfig_ms = 12.0 ms"], ["速率升级兼容性", "400G/800G/1.6T 硬件全透明"], ["故障隔离恢复方式", "镜面重偏转秒级切入热备柜"]],
                    "slots": [["MEMS镜面:纯光折射✓", "done"], ["O-E-O税:彻底清零✓", "done"], ["12ms重配:动态环网✓", "new"], ["故障机柜:无感旁路✓", "shared"]]
                },
                {
                    "tab": "④ 54V 削峰 + 冷板液冷",
                    "badge": "平抑 68.4kW · 134.5 L/min",
                    "badgeTone": "purple",
                    "summary": "54V 直流母排配超级电容+BBU 削平 72 卡同步唤醒的 68.4kW 微秒阶跃；单相冷板以 134.5 L/min 循环带走 88% 热负荷，将机房 PUE 压至 1.09。",
                    "metrics": [["72 卡同步瞬态阶跃", "transient_step_kw = 68.4 kW"], ["母排稳压防护机制", "54V 母排 + 超级电容削峰"], ["额定二次侧冷却流量", "134.5 L/min（ΔT = 11.5°C）"], ["防凝露安全温差红线", "T_supply ≥ 露点 + 3.0°C"]],
                    "slots": [["54V母排:欧姆损降20x", "done"], ["超级电容:削68.4kW峰✓", "done"], ["冷板:134.5L/m带热✓", "done"], ["露点联锁:零凝露✓", "shared"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：百千瓦硅光液冷机柜三大物理边界故障与跨层自愈",
            "steps": [
                {
                    "tab": "① Pre-FEC 误码爬升预警",
                    "badge": "BER 1e-9→1e-5 · 提前切纤",
                    "badgeTone": "amber",
                    "summary": "某通道外置激光源老化导致 Pre-FEC BER 升至 1e-5（尚未丢包断链），控制面捕获 CMIS 遥测后在训练 Step 间隙命令 OCS 12ms 无感切备路。",
                    "metrics": [["早期退化遥测指标", "Pre-FEC BER > 1e-5 / Rx -3dB"], ["训练业务感知丢包", "0 丢包（FEC 纠错期内拦截）"], ["OCS 切备路窗口", "Step 同步间隙 12.0 ms"], ["运维工单动作", "在线热换面板 ELSFP 激光源"]],
                    "slots": [["CMIS遥测:捕获退化!", "read"], ["FEC兜底:暂未断链", "shared"], ["OCS切路:12ms旁路✓", "new"], ["热换ELSFP:零回滚✓", "done"]]
                },
                {
                    "tab": "② 72 卡同步脉冲欠压冲击",
                    "badge": "80µs 抽流 68.4kW · 削峰稳压",
                    "badgeTone": "red",
                    "summary": "All-Reduce 结束瞬间 72 张卡在 80µs 内从 250W 齐跳 1200W；若无超级电容，母排压降触发 UVLO 整柜掉电；启用超级电容+斜率控制后稳如磐石。",
                    "metrics": [["瞬态负载爬升速率", "+68.4 kW / 80 µs"], ["无缓冲母排后果", "电压跌穿 UVLO 触发全柜掉电"], ["超级电容响应时延", "< 5 µs 瞬时放电补齐缺口"], ["电网侧感知谐波", "梯形平滑斜坡 · 零机电共振"]],
                    "slots": [["72卡齐跳:+68.4kW!", "err"], ["超级电容:5µs顶流✓", "new"], ["固件斜率:平滑爬坡✓", "shared"], ["54V母排:纹波<1%✓", "done"]]
                },
                {
                    "tab": "③ 梅雨天机房露点逼近",
                    "badge": "湿度骤升 · 三通阀自动抬温",
                    "badgeTone": "blue",
                    "summary": "暴雨天新风渗入使机房露点从 16°C 升至 28.5°C，逼近 30°C 供液管壁；CDU 联动探头秒级调节比例三通阀将供液抬至 32°C，根除结露短路。",
                    "metrics": [["实时空气露点飙升", "16.0°C → 28.5°C"], ["结露危险临界窗口", "T_supply - T_dew = 1.5°C (<3°C)"], ["CDU PLC 联锁响应", "自动关小一次侧冷源抬至 32°C"], ["机柜母排安全结果", "管壁全程干爽 · 0 凝露滴水"]],
                    "slots": [["湿度报警:露点28.5°C!", "err"], ["CDU联锁:调三通阀✓", "new"], ["供液抬升:32.0°C✓", "shared"], ["母排干爽:安全达标✓", "done"]]
                },
                {
                    "tab": "④ 微流道局部堵塞慢卡隔离",
                    "badge": "单卡 +8°C 降频 · 热备秒替",
                    "badgeTone": "green",
                    "summary": "3 号刀片冷板微通道压差升高致单卡逼近 84°C 降频拖慢全集群 MFU；监控关联压差与频率信号，在异步快照点自动 Cordon 并切入热备节点。",
                    "metrics": [["异常刀片特征信号", "结温高于同柜均值 +8.5°C"], ["未隔离对万卡影响", "单慢卡拖垮同步集合通信 18%"], ["调度器自愈流水线", "Cordon 节点 + 异步快照热迁"], ["现场硬件闭环处理", "盲插无滴漏 UQD 在线冲洗更换"]],
                    "slots": [["单卡84°C:触发降频!", "err"], ["压差关联:定位堵点✓", "read"], ["热备接管:恢复满速✓", "new"], ["无滴漏UQD:安全拆换✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-c60",
            "track": "cloud",
            "cat": "01 硅光 CPO、OCS 与百千瓦机柜",
            "article": "cpo-ocs-liquid-power",
            "q": "面试官问：单柜 72 张 GPU、功耗突破 120 kW 且配备 576 个 1.6T 跨柜光端口时，传统可插拔光模块、电核心胖树和风冷配电会撞上哪三堵物理墙？如何用 CPO、OCS 与液冷储能协同破局？",
            "intent": "考你跨芯片封装、数据中心光网络与机电热力学的全栈智算底座第一性原理核算能力。",
            "lead": "第一，用共封装硅光（CPO）配前面板外置盲插激光源（ELSFP）把单口功耗从 24W 砍到 6.5W，单柜立省 10.08 kW；第二，核心层引入 MEMS 全光电路交换（OCS）免除 O-E-O 电转换并实现 12ms 故障绕行；第三，用 54V 母排+超级电容吸收 72 卡 68.4 kW 同步功率脉冲，配 134.5 L/min 温水冷板且严守供液高于露点 3°C！",
            "mechanism": "224G SerDes 穿 30cm 主板插损超 30dB 逼出高耗 DSP，CPO 把光引擎贴到 ASIC <15mm 处省去 DSP，并将怕高温的 InP 激光器拆到面板冷区解耦失效率；MEMS OCS 通过自由空间微镜反射光束实现协议速率透明；54V 母排降低 20 倍焦耳热，超级电容微秒级放电填平 All-Reduce 结束瞬间的 dI/dt 深坑。",
            "example": "576 口 1.6T 机柜：可插拔光功耗 13.824 kW → CPO 3.744 kW（3.69 倍能效）；122.4 kW IT 负载按 88% 液冷捕获率、11.5°C 温差精确算出二次侧最低流量 = (122.4×0.88)/(4.184×11.5)×60 = 134.5 L/min。",
            "boundary": "机柜物理排布严禁“上水下电”（电源架必须置顶配无滴漏 UQD 与漏液绳 eFuse 联锁），且不能用 OCS 替代需要纳秒级逐包调度的机柜顶（ToR）分组交换机。",
            "follow": "如果千卡集群训练的 Step 周期恰好在 1 Hz 左右，导致全机房每秒出现数十兆瓦周期性功率起伏，怎样防止与园区供电或柴发产生低频谐振？"
        }
    },
    "sched-ext-hugepages": {
        "svgStem": "sys-sched-ext-hugepages",
        "diagramGuide": "从左到右看大内存多核服务器怎么铲除页表与调度抖动：128 GiB 内存用 4KiB 小页需要 3355 万项页表，8 MiB 快表瞬间被击穿；盲开全局 THP=always 又会在碎片化后触发 42ms 同步搬家毛刺；切到预留 2MiB/1GiB HugeTLB 后快表覆盖猛增 512 倍、P999 压回 0.18ms；再加载 Linux sched_ext BPF 调度器按 L3 缓存簇本地队列派发，并由 30 秒看门狗保底防死锁。",
        "guide": {
            "subtitle": "128G 大内存服务明明没缺页落盘却慢了三成、偶尔还突然卡死 40 毫秒，页表和内核调度器在背后干了什么？",
            "analogy": {
                "title": "生活比喻：把快表 TLB 想成快递员手腕上的速查小抄，HugeTLB 是整栋写字楼合并编码，sched_ext 是同园区专属调度站",
                "body": "4 KiB 小页就像把 128 层摩天大楼拆成 3355 万个独立小信箱，快递员手腕小抄（2048 行 STLB）只能记下 8 兆范围，每送一封信都得翻四层厚电话簿（四级页表遍历）；全局透明大页（THP=always）就像高峰期非要现场把几百户零散住户轰出来腾挪拼成大套间，一搬家整条街堵死 42 毫秒！预留 HugeTLB 则是盖楼时直接划好 2MB/1GB 整层大平层，小抄一下能管 4GB；而 sched_ext 就是用 BPF 给每个办公楼群（L3 缓存簇）派驻专属调度员，刚热好身的工人绝不乱调去跨区大楼，万一调度员打瞌睡还有内核看门狗自动接盘。"
            },
            "pain": [
                "内存向量索引或推理主机 KV 缓存涨到 128 GiB 后，明明一字节磁盘 Swap 都没发生，`perf` 里 CPU 却有超过 20% 的时间卡死在 `dTLB-load-misses` 硬件查页表上。",
                "宿主机跑了两周后，线上 Redis/数据库突然每隔几分钟爆出 40 多毫秒的神秘毛刺，排查发现竟是内核 `THP=always` 在业务请求线程里同步搬移碎片内存页！"
            ],
            "flow": [
                ["① 预留大页剪短页表", "以 2MiB/1GiB HugeTLB 替代 3355 万张 4KiB 小页，STLB 覆盖半径立扩 512 倍"],
                ["② 禁用全局 THP 同步规整", "核心池走静态 hugetlbfs、通用进程设 THP=madvise，根除 42ms 内存搬家卡顿"],
                ["③ BPF 热载定制调度器", "通过 Linux 6.12+ sched_ext 动态注入 struct_ops，毫秒级无重启切换领域调度策略"],
                ["④ LLC 局部队列 + 看门狗", "按 L3 缓存簇划分 DSQ 留住热缓存（7.75× 加速），30s 看门狗兜底退回 EEVDF"]
            ],
            "flowSteps": [
                ["① 预留大页剪短页表", "以 2MiB/1GiB HugeTLB 替代 3355 万张 4KiB 小页，STLB 覆盖半径立扩 512 倍"],
                ["② 禁用全局 THP 同步规整", "核心池走静态 hugetlbfs、通用进程设 THP=madvise，根除 42ms 内存搬家卡顿"],
                ["③ BPF 热载定制调度器", "通过 Linux 6.12+ sched_ext 动态注入 struct_ops，毫秒级无重启切换领域调度策略"],
                ["④ LLC 局部队列 + 看门狗", "按 L3 缓存簇划分 DSQ 留住热缓存（7.75× 加速），30s 看门狗兜底退回 EEVDF"]
            ],
            "calcTitle": "掰着手指算笔明白账：128 GiB 大内存与多芯粒调度的内核减负账",
            "calcHeaders": ["内核机制维度", "默认 4KiB + THP=always + 跨簇迁移", "2MiB/1GiB 大页 + madvise + sched_ext", "确定性收益"],
            "calcRows": [
                ["128 GiB 页表与 STLB 覆盖", "33,554,432 页 · STLB 仅盖 8.0 MiB", "65,536 页 (2M) / 128 页 (1G) · 盖 4096 MiB", "快表半径扩 512.0×，免四级遍历"],
                ["内存分配 P999 尾延迟", "碎片后同步 Direct Compaction 42.0 ms", "启动期预留 hugetlbfs 稳态 0.18 ms", "尾延迟毛刺收敛 233.3×"],
                ["多 CCD 唤醒调度耗时", "跨 L3 缓存簇均衡冷迁 18.6 µs", "Per-LLC 本地 DSQ 热缓存派发 2.4 µs", "局部性提速 7.75×，看门狗防变砖"]
            ],
            "qna": [
                ["问 1：大页既然这么快，把服务器所有内存 100% 全设成静态 HugeTLB 大页岂不是一劳永逸？", "答：千万使不得！一旦划进静态 HugeTLB 池，这笔内存就被钉死为专款专用——哪怕大页进程没启动或者没用完，宿主机上的普通容器、系统守护进程和文件页缓存也一字节都借不到，极易导致剩余普通内存耗尽触发假性 OOM！必须按容器 `hugepages-2Mi` 限额精准划拨。"],
                ["问 2：透明大页（THP）网上都说有坑，是不是应该直接设成 `never` 彻底关死？", "答：设成 `madvise` 比一刀切 `never` 更科学！`madvise` 对普通零碎小对象分配保持 4KiB 零膨胀、零规整卡顿，同时允许像 PyTorch 张量池或向量引擎这样明确知道自己有一大片连续数组的模块通过 `MADV_HUGEPAGE` 精准享受大页加速。"],
                ["问 3：让业务团队往生产内核加载自己写的 `sched_ext` BPF 调度器，写出了死循环或漏派发会把机器锁死失联吗？", "答：不会！第一关有 eBPF 验证器静态拦截死循环和越界内存；第二关有内核硬编码的 `scx_watchdog` 看门狗——只要发现任何一个可运行线程超过阈值（如 30 秒）没排上 CPU，内核会自动一把撕掉 BPF 调度器，把所有任务无损切回主线 EEVDF 默认调度器，SSH 运维完全不断线！"]
            ]
        },
        "genealogy": {
            "concept": "硬件大页快表短路（HugeTLB）与 eBPF 可热插拔内核调度类（sched_ext）",
            "before": "几十兆工作集与单核簇 CPU 时代，4KiB 分页足够装进快表，单一通用 CFS/EEVDF 内核调度器即可通吃各类服务器负载。",
            "trap": "百吉内存让 4KiB 页表膨胀至数千万项击穿 TLB，盲开 THP=always 诱发 42ms 同步规整尖峰，而多 Chiplet 处理器跨 L3 缓存簇乱迁线程更让尾延迟雪上加霜。",
            "breakthrough": "用静态 HugeTLB + THP madvise 将快表覆盖扩至 512 倍且消除规整停顿；借 Linux 6.12 sched_ext 用 BPF 动态定制 LLC 局部派发队列，并由内核看门狗保底零死锁风险。",
            "frontier": "云原生运行时正将 Pod QoS 等级与 sched_ext 分层 DSQ 直连，实现同机在线推理与离线特征预处理在微秒级抢占下的 90%+ 混部利用率。"
        },
        "quizzes": [
            {
                "q": "在一台二级共享快表（STLB）容量为 `2,048` 项的服务器上运行 `128 GiB` 常驻工作集的内存搜索引擎：从默认 `4 KiB` 标准页切换为 `2 MiB` 大页后，STLB 可直接覆盖的热点地址半径从多少扩展至多少？",
                "options": [
                    "从 4.0 MiB 扩展至 1,024.0 MiB（256.0×）",
                    "从 8.0 MiB 扩展至 4,096.0 MiB（512.0×）",
                    "从 16.0 MiB 扩展至 2,048.0 MiB（128.0×）",
                    "从 8.0 MiB 扩展至 128.0 GiB（16384×）"
                ],
                "answer": 1,
                "explain": "4 KiB 标准页下 2,048 项 STLB 覆盖半径 = 2048 × 4 KiB = 8,192 KiB = 8.0 MiB；切换为 2 MiB 大页（PMD 级短路省去第四级 PTE）后，同样 2,048 项 STLB 覆盖半径跃升至 2048 × 2 MiB = 4,096.0 MiB（4 GiB），整整扩张 512.0 倍。",
                "opts": [
                    "从 4.0 MiB 扩展至 1,024.0 MiB（256.0×）",
                    "从 8.0 MiB 扩展至 4,096.0 MiB（512.0×）",
                    "从 16.0 MiB 扩展至 2,048.0 MiB（128.0×）",
                    "从 8.0 MiB 扩展至 128.0 GiB（16384×）"
                ],
                "ans": 1,
                "why": "4 KiB 标准页下 2,048 项 STLB 覆盖半径 = 2048 × 4 KiB = 8,192 KiB = 8.0 MiB；切换为 2 MiB 大页（PMD 级短路省去第四级 PTE）后，同样 2,048 项 STLB 覆盖半径跃升至 2048 × 2 MiB = 4,096.0 MiB（4 GiB），整整扩张 512.0 倍。"
            },
            {
                "q": "关于 Linux 6.12+ 主线 `sched_ext`（BPF 可编程内核调度器）与透明大页（THP）的生产治理，下列哪项陈述是准确的？",
                "options": [
                    "sched_ext 调度器一旦写出漏派发任务的逻辑 Bug，宿主机只能强制硬重启恢复",
                    "低延迟数据库推荐开启全局 THP=always 以在缺页时同步执行 Direct Compaction 拼出连续大页",
                    "sched_ext 可按物理 L3 缓存簇（LLC）构建局部 DSQ 队列消除跨 CCD 冷迁移，且任何任务饥饿超阈值时内核看门狗会自动卸载 BPF 无损退回默认 EEVDF 调度器",
                    "静态预留的 hugetlbfs 物理页在空闲时会自动借给宿主机普通 4 KiB 容器作 Page Cache 使用"
                ],
                "answer": 2,
                "explain": "sched_ext 依靠 eBPF Verifier 保证回调有界停机，并内置内核级 scx_watchdog 监控任务饥饿，超时即原子卸载 BPF 程序退回 EEVDF；而全局 THP=always 的同步 Direct Compaction 会引发数十毫秒尾延迟尖峰，静态 hugetlbfs 则专款专用不可被普通 4KiB 分配借用。",
                "opts": [
                    "sched_ext 调度器一旦写出漏派发任务的逻辑 Bug，宿主机只能强制硬重启恢复",
                    "低延迟数据库推荐开启全局 THP=always 以在缺页时同步执行 Direct Compaction 拼出连续大页",
                    "sched_ext 可按物理 L3 缓存簇（LLC）构建局部 DSQ 队列消除跨 CCD 冷迁移，且任何任务饥饿超阈值时内核看门狗会自动卸载 BPF 无损退回默认 EEVDF 调度器",
                    "静态预留的 hugetlbfs 物理页在空闲时会自动借给宿主机普通 4 KiB 容器作 Page Cache 使用"
                ],
                "ans": 2,
                "why": "sched_ext 依靠 eBPF Verifier 保证回调有界停机，并内置内核级 scx_watchdog 监控任务饥饿，超时即原子卸载 BPF 程序退回 EEVDF；而全局 THP=always 的同步 Direct Compaction 会引发数十毫秒尾延迟尖峰，静态 hugetlbfs 则专款专用不可被普通 4KiB 分配借用。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：128GiB 大页内存池与 sched_ext L3 亲和调度实战",
            "lead": "复盘高并发推理与检索主机从 4KiB TLB 抖动、THP 42ms 规整停顿到预留 HugeTLB + sched_ext Per-LLC 分层调度的完整性能跃迁。",
            "svg": make_walkthrough_svg(
                "HugeTLB 大页与 sched_ext LLC 调度架构",
                [
                    ("① PMD/PUD 大页短路", "128GiB 仅需 65,536 张 2M 页", "STLB 覆盖扩 512× 免四级遍历", "da-green"),
                    ("② THP 分级防抖治理", "核心缓冲池绑静态 hugetlbfs", "通用服务 madvise 绝同步规整", "da-blue"),
                    ("③ sched_ext BPF 队列", "Per-LLC DSQ 锁定同簇热缓存", "30s 看门狗饿死自动退回 EEVDF", "da-purple"),
                ],
            ),
            "codeTitle": "大页 TLB 覆盖扩张与 THP 尾延迟收敛仿真（Python 3）",
            "code": "def audit_memory_and_sched(gib: int = 128, stlb: int = 2048) -> dict:\n    reach_4k_mb = (stlb * 4) / 1024.0\n    reach_2m_mb = stlb * 2.0\n    return {\n        \"pages_4k\": (gib * 1024**3) // 4096,\n        \"pages_1g\": gib,\n        \"stlb_gain_x\": reach_2m_mb / reach_4k_mb,\n        \"p999_speedup_x\": round(42.0 / 0.18, 1),\n    }\n\nprint(audit_memory_and_sched())",
            "pillars": [
                ["🍎 2MiB/1GiB 页表短路斩断 20% 地址翻译虚耗", "在 PMD/PUD 层直接终结硬件页表遍历，虚拟机二维 EPT 下更将最坏 24 次内存访问压降至个位数，并借 HVO 省下近 2GiB 页元数据。"],
                ["🍎 剥离热路径同步内存规整守住亚毫秒 P999", "严禁在线低延迟节点开启 THP=always，用预留大页池配 madvise 将碎片期 42.0 ms 的 Direct Compaction 卡顿压回 0.18 ms。"],
                ["🍎 Per-LLC 派发队列锁住多芯粒服务器 L3 热度", "sched_ext 感知物理 CCD 边界派发唤醒线程，避免通用均衡器跨核簇乱迁冲刷数兆热缓存，唤醒派发加速 7.75 倍。"],
                ["❌ 内核模块崩溃风险 vs ✅ BPF Verifier + Watchdog 双保险热灰度", "无需重编内核重启宿主机即可在线 A/B 切换调度算法，即使写出饥饿缺陷也由内核看门狗自动回退主线 EEVDF。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：128 GiB 工作集快表覆盖与 sched_ext 内核调度调优全链路",
            "steps": [
                {
                    "tab": "① 4KiB 四级页表击穿",
                    "badge": "3355 万页 · STLB 仅盖 8MB",
                    "badgeTone": "red",
                    "summary": "128 GiB 工作集切成 3355 万张 4KiB 小页，2048 项 STLB 仅覆盖 8.0 MiB，随机访存 99.9% 击穿快表触发四级串行内存遍历，吞掉两成 CPU。",
                    "metrics": [["128GiB 标准页总数", "pages_4k = 33,554,432"], ["2048 项 STLB 覆盖面", "tlb_reach_4k_mib = 8.0 MiB"], ["每次未命中遍历代价", "4 级宿主页表（虚机 EPT 24 次）"], ["CPU 无效地址翻译税", "占整核周期 15%～25%"]],
                    "slots": [["3355万小页:页表臃肿", "err"], ["STLB:8MB瞬间击穿!", "err"], ["PageWalk:4级串行等!", "err"], ["有效IPC:大幅跌落", "read"]]
                },
                {
                    "tab": "② THP=always 规整尖峰",
                    "badge": "P999 炸至 42.0ms!",
                    "badgeTone": "amber",
                    "summary": "运行数日物理内存碎片化后，全局 THP=always 在请求热路径强行加锁搬移零散 4KiB 页拼凑 2MB 连续块并发 IPI 刷 TLB，制造 42ms 卡顿尖峰。",
                    "metrics": [["碎片化触发内核路径", "同步 Direct Memory Compaction"], ["请求线程阻塞时长", "P999 = 42.0 ms 剧烈毛刺"], ["多核协同附加税", "全核 TLB Shootdown 中断风暴"], ["稀疏小对象副作用", "RSS 驻留内存虚胖放大"]],
                    "slots": [["物理内存:奶酪碎片化", "read"], ["THP=always:同步搬家!", "err"], ["IPI中断:全核刷TLB!", "err"], ["P999:42.0ms超时!", "err"]]
                },
                {
                    "tab": "③ 预留 HugeTLB + madvise",
                    "badge": "512× 覆盖 · P999 0.18ms",
                    "badgeTone": "green",
                    "summary": "核心缓冲池绑定启动期预留的 2MiB/1GiB hugetlbfs，通用分配设 THP=madvise：STLB 覆盖暴涨 512 倍达 4GiB，P999 压至 0.18ms（收敛 233.3×）！",
                    "metrics": [["2MiB/1GiB 页表规模", "65,536 页 / 仅 128 页"], ["2MiB STLB 覆盖半径", "4,096.0 MiB（扩张 512.0×）"], ["稳态 P999 分配尾延迟", "0.18 ms（收敛 233.3×）"], ["内核附加减负红利", "永不 Swap + HVO 省 2GiB 元数据"]],
                    "slots": [["HugeTLB:512x快表✓", "done"], ["1GiB巨页:仅128项✓", "done"], ["madvise:零同步卡顿✓", "shared"], ["P999:0.18ms丝滑✓", "done"]]
                },
                {
                    "tab": "④ sched_ext LLC 亲和调度",
                    "badge": "2.4µs 同簇派发 · 看门狗护航",
                    "badgeTone": "blue",
                    "summary": "Linux 6.12+ 热加载 BPF sched_ext 调度器，按物理 L3 缓存簇建本地 DSQ 隔离在线与批处理层，派发耗时从 18.6µs 压至 2.4µs（7.75×），看门狗兜底防饿死。",
                    "metrics": [["跨 CCD 冷迁耗时", "cfs_cross_ccd_migrate_us = 18.6 µs"], ["同 LLC DSQ 热派发", "scx_llc_dsq_dispatch_us = 2.4 µs"], ["调度局部性加速比", "scx_llc_dispatch_speedup_x = 7.75×"], ["内核死锁防护底线", "30s Watchdog 自动退回 EEVDF"]],
                    "slots": [["BPF热载:零重启上线✓", "new"], ["Per-LLC:锁住L3热核✓", "done"], ["批处理:低优拾荒层✓", "shared"], ["看门狗:零变砖风险✓", "done"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：大页圈地假性 OOM、跨 NUMA 错配与 sched_ext 看门狗自愈",
            "steps": [
                {
                    "tab": "① 大页超额圈地假性 OOM",
                    "badge": "空闲大页不可借 · 宿主 OOM",
                    "badgeTone": "red",
                    "summary": "128G 宿主机静态划拨 108G HugeTLB，引擎实际仅用 32G，但普通 Sidecar 与 kubelet 无法借用空闲静态大页，在剩余 20G 区触发宿主机 OOM Killer！",
                    "metrics": [["宿主机静态大页配额", "108 GiB（独占锁定物理页）"], ["大页池闲置浪费量", "76 GiB 闲置却对 4K 分配不可见"], ["普通 4KiB 可用余量", "< 20 GiB 触发 OOM 血洗容器"], ["生产容量治理准则", "严格对齐 Pod hugepages-2Mi 请求"]],
                    "slots": [["108G大页:专款锁死!", "err"], ["76G闲置:4K借不到!", "err"], ["普通区:耗尽触发OOM!", "err"], ["按Pod精算:消除浪费✓", "done"]]
                },
                {
                    "tab": "② 双路 NUMA 大页跨槽错配",
                    "badge": "Node0 大页 · Node1 跑线程",
                    "badgeTone": "amber",
                    "summary": "全部大页分配在 NUMA Node 0，而计算线程被绑在 Node 1：虽然 100% 命中 TLB，每笔访存却跨 UPI 插槽总线多付一倍远端内存延迟。",
                    "metrics": [["TLB 快表命中表现", "99.9% 命中（掩盖了底层慢因）"], ["真实物理访存路径", "Node 1 核 → 跨 UPI 总线 → Node 0"], ["跨槽访存延迟惩罚", "约 1.8×～2.2× 本地 DRAM 延迟"], ["对称修复方案", "按 node*/hugepages 对称预留+MPOL_BIND"]],
                    "slots": [["TLB命中:表象正常", "read"], ["跨UPI总线:带宽腰斩!", "err"], ["按Node对称划大页✓", "new"], ["就近绑核:延迟减半✓", "done"]]
                },
                {
                    "tab": "③ BPF 调度器漏队列触发看门狗",
                    "badge": "Watchdog 拦截 · 无损退回 EEVDF",
                    "badgeTone": "purple",
                    "summary": "灰度测试的新 BPF 调度器在边界分支忘消费低优 DSQ 致后台任务饿死；内核 scx_watchdog 到点自动强行卸载 BPF，全机零中断退回 EEVDF 并留存诊断栈。",
                    "metrics": [["注入故障类型", "自定义 DSQ 漏调用 scx_bpf_dsq_move"], ["看门狗触发阈值", "可运行任务连续饥饿超 timeout"], ["内核自愈保护动作", "原子卸载 BPF · 全线程归还 EEVDF"], ["SSH 与在线业务存活", "100% 存活 · 0 节点失联重启"]],
                    "slots": [["BPF缺陷:低优DSQ停摆!", "err"], ["Watchdog:精准侦测✓", "read"], ["原子卸载:退回EEVDF✓", "new"], ["dmesg留证:业务无损✓", "done"]]
                },
                {
                    "tab": "④ 守护进程保底带宽护栏",
                    "badge": "保护 kubelet/BGP 心跳不掉线",
                    "badgeTone": "green",
                    "summary": "在线流量突发打满高优推理层时，sched_ext 专属系统控制层确保 kubelet、BGP 路由与软中断保底获得 5% CPU，杜绝心跳超时引发节点假死驱逐。",
                    "metrics": [["突发压力场景", "在线推理高优层 100% 满载抢核"], ["受保护系统关键面", "kubelet / BIRD BGP / sshd / ksoftirqd"], ["分层 DSQ 保底契约", "系统控制层预留硬保底时间片"], ["集群控制面稳定性", "0 误判 NotReady · 0 BGP 断连"]],
                    "slots": [["推理洪峰:打满计算核", "read"], ["系统保底层:优先插队✓", "new"], ["BGP/心跳:准时响应✓", "done"], ["高密混部:稳跑90%+✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-c61",
            "track": "cloud",
            "cat": "02 sched_ext 调度与大页内存",
            "article": "sched-ext-hugepages",
            "q": "面试官问：一台 128 GiB 内存、多 Chiplet（多 L3 缓存簇）的低延迟检索服务器，为什么没发生磁盘 Swap 却有 20% CPU 耗在查页表、且开启透明大页（THP=always）后反而爆出 40ms 毛刺？怎样用 HugeTLB 与 Linux sched_ext 彻底根治？",
            "intent": "考你虚拟内存硬件页表遍历（Page Walk）、THP 碎片规整副作用以及 Linux 6.12+ eBPF 可编程调度器（sched_ext）的深度内核功底。",
            "lead": "第一，4KiB 小页下 2048 项 STLB 仅覆盖 8 MiB，128 GiB 随机访存高频击穿快表触发四级页表遍历；第二，运行碎片化后 THP=always 会在请求线程同步做 Direct Compaction 搬移物理页炸出 42ms 毛刺，必须改为核心池静态预留 2MiB/1GiB hugetlbfs + 通用 madvise；第三，加载 sched_ext BPF 调度器按物理 L3 缓存簇（Per-LLC DSQ）派发线程消除跨簇冷迁移！",
            "mechanism": "2MiB 大页在第三级 PMD 直接终结翻译，把 2048 项 STLB 覆盖半径扩 512 倍至 4096 MiB（1GiB 巨页仅需 128 项全覆盖）并免除页回收扫描；sched_ext 通过 struct sched_ext_ops 将唤醒线程优先塞回同一 L3 缓存域空闲核（2.4µs vs 跨簇 18.6µs），且由 eBPF 验证器加内核 30 秒 scx_watchdog 看门狗保证写出饥饿 Bug 也能自动无损退回主线 EEVDF。",
            "example": "128 GiB 工作集：页表项从 33,554,432（4K）降至 65,536（2M）乃至 128（1G），分配尾延迟 P999 从 THP 同步规整的 42.0 ms 收敛至预留大页的 0.18 ms（233.3 倍改善），LLC 局部调度提速 7.75 倍。",
            "boundary": "静态 hugetlbfs 内存专款锁定不可被普通 4KiB 容器借用（超额预留会引发宿主机假性 OOM），双路服务器必须按各 NUMA 节点对称预留大页，且自定义 sched_ext 必须给 kubelet/BGP/SSH 留保底时间片。",
            "follow": "在 KVM 虚拟化或微虚拟机场景下，开启宿主与客户机双层 2MiB 大页为什么比物理裸机上收益还要翻倍？（提示：二维 EPT 24 次访存折叠）"
        }
    },
    "serverless-wal-pageserver": {
        "svgStem": "data-serverless-wal-pageserver",
        "diagramGuide": "从左到右看新一代 Serverless 数据库怎么把存储和计算彻底劈开：无状态 Postgres 计算节点切掉刷脏页负担，只发 128B 紧凑 WAL 给三副本 Safekeeper 仲裁（跨网写流量立减 64 倍）；下游多版本 Pageserver 把日志沉淀为对象存储上的 Image 基线层与 Delta 增量层按 LSN 实时拼页；由此只需建一个 LSN 指针就能在 14ms 内零拷贝克隆 2.4TiB 大库（50 个测试分支省下 97.99% 存储）。",
        "guide": {
            "subtitle": "2.4TB 的生产数据库怎么做到 14 毫秒秒开 50 套完全隔离的测试分支、晚上没人用还能自动缩容到零算力账单？",
            "analogy": {
                "title": "生活比喻：把传统数据库想成每次改一个错别字都要把整本厚账本复印寄走，存算分离是只发电报流水+云端时光机印刷厂",
                "body": "传统数据库改一行 128 字节的数据，为了防断电撕裂和定期存档，动不动就把整张 8192 字节的大账页在网络上来回刷写（64 倍写放大）；存算分离践行“日志就是数据库”——前台会计（无状态计算节点）只管发 128 字节变更电报给三位公证员（Safekeeper 多数派落盘），内存满了脏账页直接扔掉不用写回！后台时光机印刷厂（Pageserver）按电报编号 LSN 保留历史底版与增量贴纸：谁想看哪一秒的账页当场贴好寄过去，想拉 50 个测试分支更是只需记一句“从第 8800 号电报分叉”，14 毫秒零复印完工！"
            },
            "pain": [
                "普通云数据库挂载网络云盘后，每次小事务更新都伴随 8KB 全页写（FPW）加后台 8KB 脏页刷盘再乘云盘三副本，网络写带宽被几十倍无效字节打满。",
                "AI 编程智能体或 CI 流水线每次跑集成测试都想要一套真实 TB 级表结构与脱敏基线数据，传统物理备份恢复要等两小时、拉 50 套直接多烧 120TB 磁盘预算。"
            ],
            "flow": [
                ["① 计算瘦身免刷脏页", "切除计算节点 Checkpointer，仅流式发出 128B WAL 记录，跨网写放大立砍 64 倍"],
                ["② Safekeeper 多数派仲裁", "跨可用区 Paxos/Raft 节点仲裁推进 commit_lsn，落定对象存储前守护零丢数"],
                ["③ Pageserver 分层物化", "按二维键与 LSN 维护 Image 基线层和 Delta 增量层，微秒级响应 GetPage@LSN"],
                ["④ 14ms 零拷贝 LSN 分支", "仅写一条祖先 LSN 元数据即派生隔离读写分支，配合本地 NVMe LFC 缓存消除冷启抖动"]
            ],
            "flowSteps": [
                ["① 计算瘦身免刷脏页", "切除计算节点 Checkpointer，仅流式发出 128B WAL 记录，跨网写放大立砍 64 倍"],
                ["② Safekeeper 多数派仲裁", "跨可用区 Paxos/Raft 节点仲裁推进 commit_lsn，落定对象存储前守护零丢数"],
                ["③ Pageserver 分层物化", "按二维键与 LSN 维护 Image 基线层和 Delta 增量层，微秒级响应 GetPage@LSN"],
                ["④ 14ms 零拷贝 LSN 分支", "仅写一条祖先 LSN 元数据即派生隔离读写分支，配合本地 NVMe LFC 缓存消除冷启抖动"]
            ],
            "calcTitle": "掰着手指算笔明白账：存算分离 WAL 内核与 50 分支并发沙箱账本",
            "calcHeaders": ["核心工程指标", "传统单体实例 + 云盘全量克隆", "Safekeeper + Pageserver 存算分离", "量化降本提效比"],
            "calcRows": [
                ["128 B 行更新网络载荷", "8,192 B 脏页刷盘 (+ FPW 全页写)", "仅传输 128 B 纯 WAL 记录仲裁", "网络写负载压缩 64.0×"],
                ["2.4 TiB 库建 50 个 CI 分支", "全量拷贝 122,400.0 GiB（耗时数小时）", "LSN 写时复制总占 2,448.0 GiB", "耗时 14.0 ms · 省 97.99% 容量"],
                ["夜间无流量空闲成本", "计算实例常驻计费不可停", "计算微虚机 Scale-to-Zero 仅付冷对象存储", "唤醒配本地 LFC 缓存保热性能"]
            ],
            "qna": [
                ["问 1：计算节点内存满了淘汰脏页时“直接扔掉不写盘”，万一扔掉后下一秒客户端来查刚才改过的那行数据怎么办？", "答：完全不会丢！因为计算节点只有在确认那条 128B 的 WAL 日志已经被 Safekeeper 多数派持久化并流向 Pageserver 后才允许淘汰该页；下一秒再查这张页时，计算节点只需向 Pageserver 发一句 `GetPage@最新LSN`，Pageserver 当场把底版加上刚才那条 WAL 拼出最新页还回来！"],
                ["问 2：既然计算节点和存储分开了，能不能直接开 10 个主计算节点同时往同一张表并发乱写？", "答：默认不能！存算分离解耦的是计算与存储生命周期，同一条 Timeline 在同一时刻依然是“一主写 + 多无状态只读副本”（只读副本订阅 Safekeeper WAL 流在内存失效旧页，秒级横向扩容十几个读节点无需复制底层磁盘）。"],
                ["问 3：开发人员随手拉的测试分支如果忘了删、挂在那儿半年不管，会有什么隐患？", "答：这是运维头号大忌！只要有一条子分支还挂在半年前的 `ancestor_lsn` 分叉点上，父生产库在那个位点之前被引用的旧版本存储层就绝对不能被垃圾回收（GC）删掉，会导致主库历史空间一路膨胀。因此所有临时 CI/Agent 分支必须强制挂上 24～72 小时自动过期 TTL！"]
            ]
        },
        "genealogy": {
            "concept": "日志即数据库（The Log is the Database）、多版本 Pageserver 与零拷贝分支",
            "before": "传统共享无状态关系数据库将事务缓存、检查点刷脏页与底层块磁盘紧耦合在同一台长驻云主机内。",
            "trap": "每次百字节行更新都触发 8KiB 全页写与脏页刷盘网络风暴，扩容只读副本或克隆大库测试环境动辄耗时数小时且存储成本成倍翻番。",
            "breakthrough": "剥离无状态计算层仅吐 128B WAL 交 Safekeeper 共识落盘（64× 写减负），后端 Pageserver 以 Image/Delta 不可变层对接对象存储，兑现 Scale-to-Zero 与 14ms 零拷贝数据库分支。",
            "frontier": "2026 智能体研发流水线已普及“每个编码子智能体独享一套毫秒级 Fork 的生产仿真数据库分支，实跑迁移验收后秒级销毁或合并 DDL”。"
        },
        "quizzes": [
            {
                "q": "在 Aurora / Neon 类“日志即数据库（The Log is the Database）”存算分离架构中，一笔仅产生 `128 B` Redo WAL 的行更新对比传统每次刷写 `8,192 B` 脏页的跨网写载荷压缩了多少倍？为 `2,400 GiB` 生产库派生 `50` 个各写入 `0.96 GiB` 增量的 CI 分支可节省多少总存储？",
                "options": [
                    "写压缩 16.0×；存储节省 75.00%",
                    "写压缩 64.0×；存储从 122,400 GiB 降至 2,448 GiB（节省 97.99%）",
                    "写压缩 32.0×；存储从 60,000 GiB 降至 4,800 GiB（节省 92.00%）",
                    "写压缩 64.0×；存储完全零增量（节省 100.00%）"
                ],
                "answer": 1,
                "explain": "跨网写有效载荷从 8,192 B 脏页降至 128 B 纯 WAL，压缩比 = 8192 / 128 = 64.0×；传统全量物理克隆 1 主 + 50 分支需 2400 × 51 = 122,400.0 GiB，而基于 LSN 指针的写时复制分支仅占 2400 + 50 × 0.96 = 2,448.0 GiB，节省 (1 - 2448 / 122400) = 97.99% 容量。",
                "opts": [
                    "写压缩 16.0×；存储节省 75.00%",
                    "写压缩 64.0×；存储从 122,400 GiB 降至 2,448 GiB（节省 97.99%）",
                    "写压缩 32.0×；存储从 60,000 GiB 降至 4,800 GiB（节省 92.00%）",
                    "写压缩 64.0×；存储完全零增量（节省 100.00%）"
                ],
                "ans": 1,
                "why": "跨网写有效载荷从 8,192 B 脏页降至 128 B 纯 WAL，压缩比 = 8192 / 128 = 64.0×；传统全量物理克隆 1 主 + 50 分支需 2400 × 51 = 122,400.0 GiB，而基于 LSN 指针的写时复制分支仅占 2400 + 50 × 0.96 = 2,448.0 GiB，节省 (1 - 2448 / 122400) = 97.99% 容量。"
            },
            {
                "q": "当 Pageserver 承载高吞吐数据写入并同时维护多条测试分支时，下列哪项是必须防范的存储内核风险？",
                "options": [
                    "计算节点本地没有安装机械硬盘导致无法执行 SQL JOIN 排序",
                    "后台 Delta→Image 归并落后导致 GetPage@LSN 重放长增量链读延迟雪崩，以及未配 TTL 的长寿孤儿分支锁死 ancestor_lsn 阻碍父库历史层 GC",
                    "每次创建新分支都会强制阻塞主生产库停止写入 30 分钟以拷贝 S3 对象",
                    "只读计算副本必须各自在对象存储上复制一份独立的全量 Image Layer"
                ],
                "answer": 1,
                "explain": "若写入洪峰超过 Pageserver 将 Delta Layer 折叠物化为 Image Layer 的 Compaction 速率，读页请求被迫串行重放大量历史日志导致读放大雪崩（需写侧背压限流）；同时任何存活子分支都会锁住父分支在 ancestor_lsn 之前的被引用层，必须靠分支 TTL 自动回收保障 GC 推进。",
                "opts": [
                    "计算节点本地没有安装机械硬盘导致无法执行 SQL JOIN 排序",
                    "后台 Delta→Image 归并落后导致 GetPage@LSN 重放长增量链读延迟雪崩，以及未配 TTL 的长寿孤儿分支锁死 ancestor_lsn 阻碍父库历史层 GC",
                    "每次创建新分支都会强制阻塞主生产库停止写入 30 分钟以拷贝 S3 对象",
                    "只读计算副本必须各自在对象存储上复制一份独立的全量 Image Layer"
                ],
                "ans": 1,
                "why": "若写入洪峰超过 Pageserver 将 Delta Layer 折叠物化为 Image Layer 的 Compaction 速率，读页请求被迫串行重放大量历史日志导致读放大雪崩（需写侧背压限流）；同时任何存活子分支都会锁住父分支在 ancestor_lsn 之前的被引用层，必须靠分支 TTL 自动回收保障 GC 推进。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：无状态 Postgres、Safekeeper 共识与 Pageserver 分支引擎",
            "lead": "追踪一笔事务从无状态计算节点发出 128B WAL、经三可用区 Safekeeper 仲裁确认、由 Pageserver 沉淀为 S3 不可变层，再到 14ms 派生隔离测试分支的全生命周期。",
            "svg": make_walkthrough_svg(
                "存算分离 WAL-is-the-Database 与 Pageserver 分支架构",
                [
                    ("① 无状态计算 + LFC", "免刷 8KiB 脏页仅吐 128B WAL", "本地 NVMe LFC 缓存热点干净页", "da-blue"),
                    ("② Paxos Safekeepers", "3 节点跨 AZ 多数派仲裁落盘", "64.0× 写减负并向存储层推流", "da-green"),
                    ("③ 分层 Pageserver + S3", "Image 基线层 + Delta 增量重放", "14ms LSN 分支克隆省 97.99% 容量", "da-purple"),
                ],
            ),
            "codeTitle": "存算分离写放大对比与多分支写时复制容量核算（Python 3）",
            "code": "def branch_storage_ledger(prod_gib: float = 2400.0, branches: int = 50, delta_gib: float = 0.96) -> dict:\n    full_gib = prod_gib * (1 + branches)\n    cow_gib = prod_gib + branches * delta_gib\n    return {\n        \"wal_network_gain_x\": 8192 // 128,\n        \"full_clone_gib\": full_gib,\n        \"cow_branch_gib\": cow_gib,\n        \"saved_pct\": round((1 - cow_gib / full_gib) * 100, 2),\n    }\n\nprint(branch_storage_ledger())",
            "pillars": [
                ["🍎 切除计算层刷脏页职责斩断 64 倍网络写放大", "无状态 Postgres 淘汰缓冲池脏页时直接丢弃（只要对应 LSN 已提交），彻底告别 Full-Page Writes 与检查点 I/O 风暴。"],
                ["🍎 Safekeeper 轻量共识将持久性与重型存储物化解耦", "三副本 NVMe 节点仅聚焦极速顺序追加 WAL 推进 commit_lsn，待 Pageserver 上传对象存储落定后即刻截断本地日志。"],
                ["🍎 二维 LSN 不可变层赋予关系库 Git 级秒级分支体验", "创建分支仅写入 ancestor_lsn 元数据指针（14ms），让每个 PR 与 Agent 沙箱零拷贝跑在真实 TB 级生产表基线上。"],
                ["❌ 冷启打穿远端与孤儿锁 GC vs ✅ 前置连接池 + LFC 预热 + 分支 TTL", "用前置事务连接池承接瞬时并发握手、本地 NVMe LFC 缓存热索引页，并对临时分支强制施加过期回收策略。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：从单体刷脏页泥潭到 Pageserver 零拷贝分支的全链路演进",
            "steps": [
                {
                    "tab": "① 传统单体双重写放大",
                    "badge": "8,192B 刷盘 · 克隆等数小时",
                    "badgeTone": "red",
                    "summary": "改一行 128B 字段却要写 8KB 全页镜像防撕裂并后台刷 8KB 脏页上云盘；克隆一套 2.4TiB 测试库需全量拷贝数小时且容量账单翻倍。",
                    "metrics": [["有效行变更大小", "row_wal_record_bytes = 128 B"], ["跨网实际脏页刷写", "dirty_page_flush_bytes = 8,192 B"], ["50 套克隆总容量", "122,400.0 GiB（122.4 TiB）"], ["克隆环境就绪耗时", "数小时物理块拷贝"]],
                    "slots": [["FPW全页写:日志虚胖!", "err"], ["Checkpointer:8KB刷盘!", "err"], ["50套克隆:122TiB天价!", "err"], ["弹性缩零:完全锁死", "read"]]
                },
                {
                    "tab": "② 无状态计算 + Safekeeper",
                    "badge": "128B 纯 WAL · 64.0× 写减负",
                    "badgeTone": "blue",
                    "summary": "切除计算节点刷脏页与 FPW，仅流式发送 128B Redo WAL 经跨可用区 Safekeeper 多数派落盘即提交，跨网写入流量骤降 64.0 倍！",
                    "metrics": [["事务提交跨网载荷", "仅 128 B 紧凑 WAL 记录"], ["网络写带宽压缩比", "write_network_reduction_x = 64.0×"], ["持久性共识机制", "3-AZ Paxos/Raft Safekeepers"], ["计算内存淘汰动作", "已提交脏页直接丢弃零写回"]],
                    "slots": [["计算层:免刷脏页✓", "done"], ["128B日志:砍64x流量✓", "shared"], ["Safekeeper:多数派落盘✓", "new"], ["本地NVMe:归档即截断", "done"]]
                },
                {
                    "tab": "③ Pageserver 按 LSN 拼页",
                    "badge": "Image + Delta · 对象存储兜底",
                    "badgeTone": "amber",
                    "summary": "Pageserver 消费提交 WAL 构建基线 Image Layer 与增量 Delta Layer 并上传 S3；收到 GetPage@LSN 时微秒级重放增量算子返回精确 8KiB 页面。",
                    "metrics": [["读页 RPC 协议契约", "GetPage@LSN(Rel, Block, LSN)"], ["分层存储引擎结构", "Image 基线快照 + Delta 增量算子"], ["冷数据持久归宿", "S3/GCS 对象存储（11 个 9 可靠）"], ["计算侧二级加速", "宿主机 NVMe 本地文件缓存 LFC"]],
                    "slots": [["Delta层:吸收实时WAL", "new"], ["Image层:后台折叠基线", "shared"], ["GetPage@LSN:微秒拼页✓", "done"], ["S3归档:海量冷存廉价✓", "done"]]
                },
                {
                    "tab": "④ 14ms 零拷贝分支 + 缩零",
                    "badge": "省 97.99% 容量 · 空闲零算力费",
                    "badgeTone": "green",
                    "summary": "仅写一条 ancestor_lsn 引用即在 14ms 内为 2.4TiB 大库派生 50 套隔离 CI/Agent 分支（总占仅 2448GiB，省 97.99%），夜间无流量自动缩容至零。",
                    "metrics": [["分支克隆建库耗时", "branch_fork_latency_ms = 14.0 ms"], ["50 分支实际总存储", "2,448.0 GiB（省 97.99% 容量）"], ["父子分支读写隔离", "共享历史只读层 + 独立新 Delta"], ["夜间空闲计算账单", "Scale-to-Zero 自动休眠归零"]],
                    "slots": [["14ms建分支:零拷贝✓", "new"], ["50沙箱:省97.99%盘✓", "done"], ["写时复制:互不污染✓", "done"], ["Scale-to-Zero:省算力✓", "shared"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：长增量链读雪崩、孤儿分支锁死 GC 与冷启动连接风暴",
            "steps": [
                {
                    "tab": "① 导入洪峰压垮归并致读雪崩",
                    "badge": "L0 Delta 堆积 · 写侧背压限流",
                    "badgeTone": "red",
                    "summary": "大批量 COPY 狂灌 WAL 超越 Compaction 折叠速度，导致 GetPage@LSN 被迫重放上百层 Delta；启用 L0 层数水位背压节流后读延迟稳回亚毫秒。",
                    "metrics": [["未限流异常状态", "单页读取串行重放 120+ 条 Delta"], ["读页尾延迟劣化", "0.45 ms → 180 ms 慢查询堆积"], ["内核自保流控机制", "L0 Delta 超阈值向计算发微秒背压"], ["修复后读写均衡态", "后台异步补齐 Image 基线快照"]],
                    "slots": [["狂灌WAL:Delta层暴涨!", "err"], ["读页重放:百层慢如蜗牛!", "err"], ["写侧背压:平滑控速✓", "new"], ["折叠Image:读回0.5ms✓", "done"]]
                },
                {
                    "tab": "② 孤儿测试分支锁死主库 GC",
                    "badge": "遗忘 90 天分支 · TTL 自动清理",
                    "badgeTone": "amber",
                    "summary": "某开发分支挂在 90 天前 ancestor_lsn 未删，致使主库 90 天内被覆写的历史层全被锁在 GC 地平线之上；平台强制非生产分支 72h TTL 后空间立降。",
                    "metrics": [["GC 阻塞根因指针", "存活子分支锚定古老 ancestor_lsn"], ["对象存储异常账单", "90 天死历史层无法物理回收"], ["平台生命周期治理", "CI/Agent 分支强制绑定 24～72h TTL"], ["长期合规留档替代", "到期自动销毁或转冷归档导出"]],
                    "slots": [["90天旧分支:钉死LSN!", "err"], ["主库GC:无法推进回收!", "err"], ["72h硬TTL:到期自动删✓", "new"], ["GC地平线:顺畅回收✓", "done"]]
                },
                {
                    "tab": "③ 休眠唤醒瞬时两千连接风暴",
                    "badge": "前置 SNI 连接池 + LFC 预热",
                    "badgeTone": "blue",
                    "summary": "Scale-to-Zero 休眠库早高峰瞬间涌入 2000 条短连接；前置无状态 Proxy 挂起握手并以事务池复用 64 条后端连接，计算端按热清单预取 LFC 平滑接单。",
                    "metrics": [["突发并发客户端数", "2,000 条新建连接同时抵达"], ["前置网关缓冲策略", "Proxy 挂起首包 + 64 连接事务复用"], ["微虚机冷启唤醒耗时", "~350 ms 拉起并挂载热工作集"], ["首分钟慢查询比例", "异步预取索引根页至 LFC 降 90%"]],
                    "slots": [["2000短连:直冲休眠库!", "read"], ["前置Proxy:排队复用64连✓", "new"], ["350ms唤醒:无感接单✓", "shared"], ["LFC预取:免远端打穿✓", "done"]]
                },
                {
                    "tab": "④ 读写分离因果一致性（LSN 追尾）",
                    "badge": "携带 commit_lsn · 强一致读后写",
                    "badgeTone": "green",
                    "summary": "用户刚在主计算节点付款成功立刻刷新读副本；网关校验会话携带的 commit_lsn，确保目标无状态读副本已订阅重放至 ≥ commit_lsn 后再放行查询。",
                    "metrics": [["主从延迟幻读隐患", "写后 5ms 读副本尚未刷到最新 WAL"], ["会话因果令牌字段", "client_min_lsn = primary_commit_lsn"], ["网关/副本同步契约", "等待 replica_replay_lsn ≥ min_lsn"], ["用户体验与扩展性", "10+ 无状态读副本横向扩容且零幻读"]],
                    "slots": [["主库提交:返回LSN#902", "done"], ["读请求:携LSN#902校验", "new"], ["读副本:2ms追平#902✓", "shared"], ["返回结果:100%读己之写✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-c62",
            "track": "cloud",
            "cat": "03 存算分离数据库与秒级分支",
            "article": "serverless-wal-pageserver",
            "q": "面试官问：请拆解 Aurora / Neon 类存算分离数据库的“The Log is the Database”内核原理——为什么计算节点淘汰脏页时可以一字节不写回磁盘？它又是如何在 14 毫秒内零拷贝克隆出一套 2.4 TiB 的隔离测试分支的？",
            "intent": "考你云原生关系数据库剥离刷脏页放大、Paxos 日志共识（Safekeeper）与多版本分层存储（Pageserver LSN 物化）的核心内核架构。",
            "lead": "第一，计算节点彻底切除了 Checkpointer 刷脏页与全页写（FPW），事务提交只需把 128B 紧凑 Redo WAL 发给跨可用区 Safekeeper 多数派仲裁落盘（网络写流量立砍 64 倍），已提交脏页淘汰时直接丢弃；第二，下游 Pageserver 按键区间与 LSN 时间轴维护不可变 Image 基线层与 Delta 增量层响应 GetPage@LSN；第三，建分支只需新建一条指向父 Timeline ancestor_lsn 的元数据指针，全程零数据拷贝！",
            "mechanism": "Pageserver 后台定期将增量 Delta 折叠为某 LSN 截面的完整 Image 快照并上传 S3；分叉后子分支读未改页自动穿透回父分支 `<= ancestor_lsn` 的共享只读层，新写入则只追加到子分支独立 Delta 层，配合宿主机本地 NVMe 文件缓存（LFC）与前置事务连接池实现 Scale-to-Zero 快速热唤醒。",
            "example": "128 B 行更新对比传统 8,192 B 脏页刷写减少 64.0 倍跨网写负载；2.4 TiB 生产库并发拉起 50 个 CI/Agent 预览分支（各写 0.96 GiB），总存储从传统克隆的 122,400 GiB 骤降至 2,448 GiB（节省 97.99%），建分支仅需 14 ms。",
            "boundary": "同一 Timeline 仍遵循单主写+多无状态读副本（强一致读己之写需携带 commit_lsn 校验副本重放进度）；且必须防写入过快压垮 Compaction 导致长 Delta 链读放大，并强制给临时分支设 TTL 防锁死父库 GC 地平线。",
            "follow": "当某个 Scale-to-Zero 计算节点刚从休眠中被唤醒、内存缓冲池和本地 LFC 全空时，怎样避免前 10 秒的 OLTP 查询因频繁远端 RPC 读页而严重超时？"
        }
    },
    "cilium-ebpf-cell-architecture": {
        "svgStem": "cloud-cilium-ebpf-cells",
        "diagramGuide": "从左到右看超大规模云原生集群怎么同时搞定极速转发与防全局雪崩：淘汰 20,000 个 Service 下逐包硬啃 38µs 的线性 iptables 链和吃内存的双跳 Sidecar，用 Cilium eBPF 在 connect() 系统调用瞬间原地改写目标 IP 并在网卡 XDP 层跑 65,537 槽素数 Maglev 哈希（压至 0.95µs，提速 40 倍）；顶层再用单元化架构配 C(64,4)=635,376 组合混洗分片，把毒丸请求连累无辜租户的概率狂压 39,711 倍。",
        "guide": {
            "subtitle": "两万个微服务的 iptables 慢成老牛、十万个 Sidecar 代理白吃 8TB 内存、一个毒丸请求打崩三个可用区，大集群怎么治？",
            "analogy": {
                "title": "生活比喻：Socket-LB 是出门前直接导航改真实门牌，Maglev 是固定编号大转盘，混洗分片是 64 选 4 专属密码箱组合",
                "body": "传统 kube-proxy iptables 就像快递员先填个假总机地址出发，路上每过一个路口都要翻两万页黄页改地址；Cilium eBPF Socket-LB 则是在你按下拨号键（connect 系统调用）的那一纳秒直接在通讯录里换成对方真实分机号，路上再也不用改包！无 Sidecar 网格是把每户门口雇的专职保安撤掉，改成整栋大楼地下室装内核级刷卡加密通道；而混洗分片（Shuffle Sharding）最神：64 台机器不死板分成 16 间四人宿舍，而是给每位客户随机发 4 把不同机器的钥匙——总共有 63.5 万种不同四钥匙组合！就算某个捣乱租户把自己那 4 台机器全炸了，另一个客户刚好跟他拿一模一样 4 把钥匙的概率只有六十三万分之一！"
            },
            "pain": [
                "Kubernetes 集群涨到 20,000 个 Service 后，每次新建连接查线性 iptables 规则白花 38 微秒，更糟的是每扩缩一个 Pod 全量刷新规则锁争用能卡顿好几秒；加上每 Pod 一个 Envoy Sidecar 白白吃掉全集群近 8TB 内存。",
                "以为部署了同城 3 可用区（3-AZ）就高枕无忧，结果某个大租户发来触发解析器死锁的“毒丸请求”并不断自动重试，30 秒内像传染病一样把三个可用区所有网关节点全部打死，全站 100% 瘫痪！"
            ],
            "flow": [
                ["① connect() 源头改写 VIP", "eBPF Socket-LB 在建连系统调用瞬间 O(1) 查表直连 Pod IP，省去全链路逐包 DNAT"],
                ["② XDP Maglev 素数环分流", "入口网关以 M=65,537 素数查找表线速哈希，后端扩缩容时 98.9%+ 长连接不断流"],
                ["③ 无 Sidecar 内核分层网格", "WireGuard/SPIFFE 下沉内核包揽 L4 mTLS，L7 代理按需节点共享，省 85% 网格内存"],
                ["④ 单元化 + C(64,4) 混洗分片", "密封 Cell 阻断跨区共死，64 选 4 构造 635,376 虚拟单元斩获 39,711× 隔离增益"]
            ],
            "flowSteps": [
                ["① connect() 源头改写 VIP", "eBPF Socket-LB 在建连系统调用瞬间 O(1) 查表直连 Pod IP，省去全链路逐包 DNAT"],
                ["② XDP Maglev 素数环分流", "入口网关以 M=65,537 素数查找表线速哈希，后端扩缩容时 98.9%+ 长连接不断流"],
                ["③ 无 Sidecar 内核分层网格", "WireGuard/SPIFFE 下沉内核包揽 L4 mTLS，L7 代理按需节点共享，省 85% 网格内存"],
                ["④ 单元化 + C(64,4) 混洗分片", "密封 Cell 阻断跨区共死，64 选 4 构造 635,376 虚拟单元斩获 39,711× 隔离增益"]
            ],
            "calcTitle": "掰着手指算笔明白账：万级服务 eBPF 数据面与 64 节点混洗分片账本",
            "calcHeaders": ["架构演进维度", "iptables + 每 Pod Sidecar + 16 静态分片", "Cilium eBPF + 无 Sidecar + C(64,4) 混洗", "数学与工程收益"],
            "calcRows": [
                ["20,000 Service 路由耗时", "O(N) 线性遍历 38.0 µs/pkt", "connect() + Maglev O(1) 0.95 µs", "数据面查表提速 40.0×"],
                ["服务网格内存与环回跳数", "每 Pod ~80MB · 4 次环回栈穿越", "L4 内核零容器 · L7 节点按需共享", "立省 >85% 网格内存与毫秒延迟"],
                ["64 节点每租户 4 副本隔离", "16 固定分片 · 毒丸陪葬率 6.25%", "635,376 虚拟单元 · 完全碰撞 0.000157%", "零机器增量获 39,711.0× 隔离增益"]
            ],
            "qna": [
                ["问 1：Cilium 在 `connect()` 系统调用里直接把 Service 虚拟 IP 改成了真实 Pod IP，那应用程序日志里看到的连接地址会不会乱套？", "答：内核 eBPF 在 `connect` 改写目的地址的同时，还可以在 `getpeername` 等系统调用钩子上按需做透明映射或保持套接字元数据清晰；而最大的好处是整个 TCP 协议栈和网卡看到的都是原生端到端 Pod IP，再也不用在每个数据包进出时查 `conntrack` 改包头校验和了！"],
                ["问 2：既然大多数微服务只需要 mTLS 加密和权限控制，什么情况下才必须动用节点级 L7 Envoy 代理？", "答：只要你的策略需要“拆开 HTTP/gRPC 报文看里面的内容”——比如按 URL 路径 `/v2/pay` 分流灰度、按 HTTP Header 限流、gRPC 状态码重试、或者大模型网关解析 JSON 里的 Token 用量，四层内核看不懂七层语义，这时才按需把流量引过共享 L7 Waypoint 代理。"],
                ["问 3：混洗分片（Shuffle Sharding）真的不用多买一台服务器就能把故障影响面缩小近四万倍吗？前提条件是什么？", "答：真的一台机器都不用多买！但它生效有一个关键前提：**客户端或薄路由层必须具备健康探测与快速容错重试（且带 ≤10% 重试预算防风暴）**——因为其他租户虽然极难跟你撞满全部 4 个节点，但可能会跟你撞上 1 个或 2 个节点；只要客户端能自动跳过被毒丸打挂的那 1～2 个节点，靠自己名下剩下的健康节点就能 100% 无感存活！"]
            ]
        },
        "genealogy": {
            "concept": "套接字层 eBPF 负载均衡、无 Sidecar 网格与组合混洗单元化（Shuffle Sharding）",
            "before": "百节点小集群下 kube-proxy iptables 足够应付百来个 Service，每 Pod 挂一个 Sidecar 代理和跨 3 可用区多活曾被视为云原生终极形态。",
            "trap": "集群破万级 Service 后 iptables O(N) 规则链与全量刷新锁彻底崩盘，十万 Sidecar 吞噬数 TB 内存，且跨可用区共享控制面在遭遇“毒丸请求”时仍会触发 100% 全局雪崩。",
            "breakthrough": "Cilium eBPF 在 connect() 源头翻译 VIP 并在 XDP 层以 Maglev 素数环实现 0.95µs 线速无损均衡，无 Sidecar 网格将 L4 mTLS 下沉内核，顶层以密封 Cell + C(64,4) 混洗分片将爆炸半径压缩 39,711 倍。",
            "frontier": "超大规模 AI 网关与云控制面正全面采用“薄无状态边缘 Anycast Maglev + 内部零信任 eBPF 身份网格 + 租户级动态混洗单元”三层标准范式。"
        },
        "quizzes": [
            {
                "q": "在拥有 `total_workers = 64` 个工作节点的网关池中，为每个租户分配 `4` 个节点提供冗余服务。将传统的 `16` 个互不重叠静态单元升级为混洗分片（Shuffle Sharding）后，共能构造出多少个互异的虚拟 4 节点单元？毒丸租户打挂全部 4 个所属节点时，另一租户与之完全重合断服的概率降至多少？",
                "options": [
                    "1,024 个虚拟单元；完全重合概率 0.0976%",
                    "65,537 个虚拟单元；完全重合概率 0.0015%",
                    "635,376 个虚拟单元（C(64,4)）；完全重合概率 0.000157%（较 6.25% 提升 39,711× 隔离度）",
                    "16,777,216 个虚拟单元；完全重合概率 0.000006%"
                ],
                "answer": 2,
                "explain": "64 选 4 组合数 C(64, 4) = (64 × 63 × 62 × 61) / 24 = 635,376 个虚拟单元！传统 16 个静态分片下同单元陪葬率为 1/16 = 6.25%，混洗分片下两租户 4 节点完全重合的概率仅为 1 / 635,376 ≈ 0.000157%，隔离增益高达 635,376 / 16 = 39,711.0 倍。",
                "opts": [
                    "1,024 个虚拟单元；完全重合概率 0.0976%",
                    "65,537 个虚拟单元；完全重合概率 0.0015%",
                    "635,376 个虚拟单元（C(64,4)）；完全重合概率 0.000157%（较 6.25% 提升 39,711× 隔离度）",
                    "16,777,216 个虚拟单元；完全重合概率 0.000006%"
                ],
                "ans": 2,
                "why": "64 选 4 组合数 C(64, 4) = (64 × 63 × 62 × 61) / 24 = 635,376 个虚拟单元！传统 16 个静态分片下同单元陪葬率为 1/16 = 6.25%，混洗分片下两租户 4 节点完全重合的概率仅为 1 / 635,376 ≈ 0.000157%，隔离增益高达 635,376 / 16 = 39,711.0 倍。"
            },
            {
                "q": "为什么 Cilium eBPF Socket-LB + XDP Maglev 架构能在 `20,000` 个 Kubernetes Service 的超大集群中实现 `40.0×` 路由提速并保护流式长连接？",
                "options": [
                    "因为它把所有 20,000 条 iptables 规则编译成了一个更大的文本文件每毫秒全量导入一次",
                    "Socket-LB 在 cgroup/connect 系统调用入口 O(1) 原地将 VIP 翻译为真实 Pod IP 省去逐包 DNAT，而边缘 XDP Maglev 采用 M=65,537 素数偏好环保证后端变更时 >98.9% 既有连接槽位不漂移",
                    "因为它强制所有 Pod 禁用加密并把全部 TCP 连接降级为无状态广播 UDP",
                    "因为它为每个 Pod 注入了两个串行的 Envoy Sidecar 缓存 DNS 结果"
                ],
                "answer": 1,
                "explain": "Cilium Socket-LB 挂载在套接字系统调用层，建连前即完成 O(1) eBPF Map 查找并改写目标 sockaddr（0.95µs vs 线性 iptables 38.0µs），后续数据包原生直连零 NAT；南北向 XDP Maglev 则用固定大素数槽位一致性哈希避免普通取模在扩缩容时引发全网 TCP RST 断流。",
                "opts": [
                    "因为它把所有 20,000 条 iptables 规则编译成了一个更大的文本文件每毫秒全量导入一次",
                    "Socket-LB 在 cgroup/connect 系统调用入口 O(1) 原地将 VIP 翻译为真实 Pod IP 省去逐包 DNAT，而边缘 XDP Maglev 采用 M=65,537 素数偏好环保证后端变更时 >98.9% 既有连接槽位不漂移",
                    "因为它强制所有 Pod 禁用加密并把全部 TCP 连接降级为无状态广播 UDP",
                    "因为它为每个 Pod 注入了两个串行的 Envoy Sidecar 缓存 DNS 结果"
                ],
                "ans": 1,
                "why": "Cilium Socket-LB 挂载在套接字系统调用层，建连前即完成 O(1) eBPF Map 查找并改写目标 sockaddr（0.95µs vs 线性 iptables 38.0µs），后续数据包原生直连零 NAT；南北向 XDP Maglev 则用固定大素数槽位一致性哈希避免普通取模在扩缩容时引发全网 TCP RST 断流。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：Cilium 无 Sidecar 数据面与 63.5 万虚拟混洗单元容灾",
            "lead": "拆解一笔跨机微服务与公网流式请求如何穿过 XDP Maglev 素数环、connect() 零 NAT 翻译、内核 WireGuard 身份加密以及 C(64,4) 毒丸隔离屏障。",
            "svg": make_walkthrough_svg(
                "Cilium eBPF 无 Sidecar 网格与 Shuffle Sharding 单元架构",
                [
                    ("① eBPF Socket-LB + Maglev", "connect() 原地改写 VIP (0.95µs)", "XDP M=65537 素数环守住长连接", "da-blue"),
                    ("② 无 Sidecar 内核网格", "SPIFFE 身份 + 内核 WireGuard", "免每 Pod Envoy 省 85%+ 内存", "da-green"),
                    ("③ 密封 Cell + 混洗分片", "独立控制面按波次金丝雀发布", "C(64,4)=635,376 单元锁死毒丸", "da-purple"),
                ],
            ),
            "codeTitle": "混洗分片（Shuffle Sharding）组合隔离度与碰撞概率验证（Python 3）",
            "code": "import math\n\ndef shuffle_sharding_audit(workers: int = 64, width: int = 4) -> dict:\n    static_cells = workers // width\n    virtual_cells = math.comb(workers, width)\n    return {\n        \"static_blast_pct\": round(100.0 / static_cells, 3),\n        \"virtual_cells\": virtual_cells,\n        \"full_overlap_pct\": round(100.0 / virtual_cells, 6),\n        \"isolation_gain_x\": round(virtual_cells / static_cells, 1),\n    }\n\nprint(shuffle_sharding_audit())",
            "pillars": [
                ["🍎 系统调用入口翻译终结万级 Service 规则链退化", "在 TCP SYN 构造前于 cgroup/connect4 完成 VIP→Pod IP 映射，20k Service 下恒定 0.95µs，控制面单条 Map 更新零锁阻塞。"],
                ["🍎 Maglev 65,537 素数环兼得 O(1) 线速与无损扩缩容", "XDP 驱动层一次数组寻址加 DSR 直回客户端，节点滚动变更时 98.9% 槽位不变，护航 AI 流式 SSE/gRPC 长连接零闪断。"],
                ["🍎 L4 下沉内核 + L7 按需共享砍掉八成服务网格税", "内核态 WireGuard 与数值安全身份包揽透明 mTLS 和零信任策略，彻底告别十万个空载 Sidecar 吞噬数 TB 内存。"],
                ["❌ 跨 AZ 共享控制面共死 vs ✅ 密封 Cell + C(64,4) 混洗分片", "用无状态薄路由加组合混洗分片在零硬件增量下把毒丸爆炸半径从 6.25% 压至 0.000157%（39,711 倍隔离）。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：万级 Service 数据面提速与 C(64,4) 混洗单元爆炸半径隔离演进",
            "steps": [
                {
                    "tab": "① iptables + Sidecar 重税",
                    "badge": "38.0µs 查链 · 数 TB 代理内存",
                    "badgeTone": "red",
                    "summary": "20,000 个 Service 让线性 netfilter 规则匹配涨至 38µs，刷规则全量锁卡顿数秒；每 Pod 塞 Envoy Sidecar 带来 4 次环回栈穿越与巨额内存底噪。",
                    "metrics": [["20k Service 查表耗时", "iptables_linear_lookup_us = 38.0 µs"], ["规则更新控制面代价", "iptables-restore 全量序列化争锁"], ["每 Pod Sidecar 底噪", "60～100 MiB/Pod × 十万级容器"], ["单跳附加网络路径", "4 次本机环回栈 + 6 次拷贝"]],
                    "slots": [["2万条规则:O(N)慢查!", "err"], ["全量刷表:锁死数秒!", "err"], ["Sidecar群:吞噬8TB!", "err"], ["4次环回:尾延迟飙升", "read"]]
                },
                {
                    "tab": "② eBPF Socket-LB + Maglev",
                    "badge": "0.95µs O(1) · 40.0× 提速",
                    "badgeTone": "blue",
                    "summary": "cgroup/connect4 在建连源头原地将 VIP 改写为后端 Pod IP（0.95µs，提速 40 倍）；边缘 XDP 跑 M=65,537 Maglev 素数哈希环，扩缩容长连接零闪断。",
                    "metrics": [["eBPF O(1) 解析延迟", "ebpf_maglev_o1_lookup_us = 0.95 µs"], ["数据面查表加速比", "dataplane_speedup_x = 40.0×"], ["Maglev 素数表槽位数", "maglev_table_prime = 65,537"], ["扩容连接保持稳定率", "> 98.9% 既有流零 TCP RST"]],
                    "slots": [["connect():源头改VIP✓", "done"], ["逐包DNAT:彻底归零✓", "done"], ["XDP Maglev:65537槽✓", "new"], ["40.0x提速:微秒直通✓", "shared"]]
                },
                {
                    "tab": "③ 无 Sidecar 分层网格",
                    "badge": "内核 L4 mTLS · 省 85% 内存",
                    "badgeTone": "green",
                    "summary": "将 SPIFFE 身份策略与 WireGuard 透明加密下沉至宿主机内核 eBPF 数据面（Pod 内零代理容器），仅对七层语义路由接口按需启用共享 L7 代理。",
                    "metrics": [["Pod 内注入代理容器", "0 个（零每 Pod 内存底噪）"], ["L4 零信任加密载体", "宿主机内核态 WireGuard + SPIFFE"], ["L7 高级语义处理", "按需节点级/命名空间 Waypoint"], ["网格基础设施节资", "节省 > 85% 代理内存与 CPU"]],
                    "slots": [["内核WireGuard:线速mTLS✓", "done"], ["eBPF身份:零信任L4✓", "done"], ["按需L7:共享Waypoint", "shared"], ["省85%内存:归还业务✓", "done"]]
                },
                {
                    "tab": "④ 单元化 + C(64,4) 混洗分片",
                    "badge": "635,376 虚拟单元 · 39,711× 隔离",
                    "badgeTone": "purple",
                    "summary": "平台切分为无共享控制面的密封 Cell，并在 64 节点池内为每租户哈希分配 4 节点虚拟组合（635,376 种），毒丸完全碰撞率从 6.25% 压至 0.000157%！",
                    "metrics": [["物理池与租户分片宽", "64 节点选 4（width = 4）"], ["组合虚拟单元总数", "C(64, 4) = 635,376 个"], ["毒丸完全碰撞断服率", "6.25% → 0.000157%"], ["零增机隔离度提升比", "isolation_gain_x = 39,711.0×"]],
                    "slots": [["密封Cell:断跨区共死✓", "done"], ["C(64,4):63.5万组合✓", "new"], ["毒丸爆炸:锁死4节点", "shared"], ["99.9998%租户:无感存活✓", "done"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：毒丸请求攻击、eBPF Map 满溢与薄路由层反模式防御",
            "steps": [
                {
                    "tab": "① 毒丸请求突袭混洗池",
                    "badge": "4 节点宕机 · 邻居容错绕行",
                    "badgeTone": "amber",
                    "summary": "异常租户触发边界内存泄漏打挂自己名下 [3,19,41,58] 四节点；撞上其中 2 个节点的邻居租户靠客户端健康重试秒切剩余 2 个健康节点，全站零感知！",
                    "metrics": [["毒丸摧毁物理节点", "Worker #3, #19, #41, #58（4/64）"], ["部分重叠邻居处置", "健康探测摘除坏点 → 路由剩余健康核"], ["完全重合受害期望", "仅 1 / 635,376（近乎零误伤）"], ["客户端重试安全护栏", "Retry Budget ≤ 10% 防重试放大"]],
                    "slots": [["毒丸租户:炸毁4节点!", "err"], ["重叠2点邻居:自动绕行✓", "new"], ["10%重试预算:防风暴✓", "shared"], ["全站SLO:99.999%达成✓", "done"]]
                },
                {
                    "tab": "② eBPF conntrack Map 容量触顶",
                    "badge": "CT 表满溢告警 · 动态扩容",
                    "badgeTone": "red",
                    "summary": "大促短连接洪峰打满默认 512K 槽位的 cilium_ct4_global 哈希表触发旧连接驱逐；监控捕获 map_pressure > 80% 提前扩容 Map 并收紧 TIME_WAIT 超时。",
                    "metrics": [["故障隐藏触发条件", "cilium_ct4_global 槽位占用 100%"], ["未扩容异常表象", "突发新建连接丢包或驱逐活跃流"], ["容量规划核心参数", "bpf-ct-global-tcp-max 调至 2M+"], ["一级可观测性门禁", "cilium_bpf_map_pressure > 0.75 告警"]],
                    "slots": [["短连洪峰:512K表满!", "err"], ["Map告警:75%水位预警✓", "read"], ["调至2M槽+快收FIN✓", "new"], ["零驱逐丢包:平稳扛峰✓", "done"]]
                },
                {
                    "tab": "③ 薄路由层（Cell Router）腐化拦截",
                    "badge": "严禁共享 DB · 纯内存静态路由",
                    "badgeTone": "purple",
                    "summary": "架构评审拦截在顶层 Cell Router 中查询全局鉴权数据库的高危变更——强制保持顶层路由器 100% 无状态纯内存哈希，阻断最后的全局单点共死源。",
                    "metrics": [["高危反模式提案", "在顶层 Cell Router 查全局配置 DB"], ["潜在灾难爆炸半径", "配置 DB 抖动 = 全网所有 Cell 齐挂"], ["合规薄路由层契约", "纯内存确定性哈希 + 静态签名表"], ["变更发布隔离铁律", "路由表推送与业务发布彻底解耦"]],
                    "slots": [["顶层查共享DB:违规!", "err"], ["架构门禁:当场驳回✓", "shared"], ["纯内存哈希:零外部依赖✓", "done"], ["波次发布:1→3→全量✓", "done"]]
                },
                {
                    "tab": "④ 套接字长连接宿主机排空",
                    "badge": "Socket-LB 优雅摘流防僵死连接",
                    "badgeTone": "green",
                    "summary": "由于 Socket-LB 仅在 connect() 时选后端，已建长连接在后端 Pod 终止时若不断开会持续发往旧 IP；Cilium 启用套接字主动销毁（Socket Termination）精准优雅切换。",
                    "metrics": [["Socket-LB 特殊边界", "UDP Connected / HTTP2 长连粘死旧 IP"], ["Pod 下线未清理后果", "复用旧连接持续超时直至应用重连"], ["Cilium 内核自愈机制", "Endpoint 删除时触发 bpf_sock_destroy"], ["客户端感知效果", "立即收到确定错误码毫秒级重连新 Pod"]],
                    "slots": [["旧Pod下线:长连仍粘滞!", "read"], ["bpf_sock_destroy触发✓", "new"], ["旧套接字:秒级通知重连", "shared"], ["新connect():命中新Pod✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-c63",
            "track": "cloud",
            "cat": "04 Cilium eBPF 与单元化混洗分片",
            "article": "cilium-ebpf-cell-architecture",
            "q": "面试官问：集群规模到 20,000 个 Service 时，为什么 kube-proxy iptables 和每 Pod Sidecar 会同时撑不住？此外，如果系统已经做了同城 3 可用区多活，为什么还要做单元化（Cells）与混洗分片（Shuffle Sharding）？",
            "intent": "考你云原生内核级 eBPF 数据面（Socket-LB + Maglev + Sidecarless）与超大规模多租户防全局雪崩的组合数学架构设计。",
            "lead": "第一，iptables 查表 O(N)（38µs）且全量刷表争锁，每 Pod Sidecar 带来 4 次环回栈穿越与数 TB 内存税；改用 Cilium eBPF 在 connect() 系统调用源头 O(1) 翻译 VIP（0.95µs，快 40 倍）、边缘 XDP 跑 M=65,537 Maglev 素数环、L4 mTLS 下沉内核 WireGuard 立省 85% 网格内存。第二，3-AZ 挡不住全局配置错误或恶意租户“毒丸请求”跨区传染，必须切分为互不共享控制面的密封 Cell 并叠加 Shuffle Sharding！",
            "mechanism": "Socket-LB 在构造第一枚 SYN 前直接改写 sockaddr_in 消灭全链路逐包 DNAT/conntrack；在 64 节点池中给每租户随机分配 4 节点虚拟组合，共构造出 C(64,4)=635,376 个虚拟单元，配合客户端带 10% 重试预算的健康绕行，仅当两租户 4 节点完全重合才会被毒丸连累断服。",
            "example": "20k Service 查表从 38.0 µs 压至 0.95 µs（40.0 倍提速），Maglev 扩缩容保持 >98.9% 长连接不断流；64 节点池不加一台机器，将毒丸故障连累率从静态 16 分片的 6.25% 骤压至 0.000157%（39,711 倍隔离增益）。",
            "boundary": "必须监控 eBPF 连接跟踪表（cilium_ct4_global）满溢水位，在 Pod 终止时启用 bpf_sock_destroy 清理粘滞长连接，且顶层 Cell Router 严禁引入任何共享数据库或复杂状态逻辑。",
            "follow": "如果某个使用 UDP 协议的微服务复用了同一个 `connect()` 后的固定套接字持续发包，后端目标 Pod 缩容下线时 Cilium eBPF 如何通知客户端立刻重选后端？"
        }
    },
    "mla-dualpipe-kv-pool": {
        "svgStem": "ai-mla-dualpipe-kv-pool",
        "diagramGuide": "从左到右看千亿大模型怎么击穿长文本显存墙与跨机通信墙：传统 MHA 跑一条 64K 长对话要吃掉 240GiB 显存，MLA 把 128 个头的键值压进 512 维共享潜向量加 64 维解耦 RoPE，靠矩阵吸收免展开直接解码，显存暴压 56.89 倍到 4.22GiB（比 GQA-8 还省 3.56 倍）；训练侧用 DualPipe 首尾双向喂微批把流水线气泡腰斩到 8.57% 并藏住 MoE 跨机通信；推理侧再靠 4.22GiB 小体积经 400G RDMA 从跨机内存池 310ms 拉回历史缓存，首字提速 15.55 倍！",
        "guide": {
            "subtitle": "一条 64K 长对话本来要吃 240GB 显存，MLA 怎么把它压到 4.22GB 还不掉精度、甚至让跨机秒传 KV 缓存变成现实？",
            "analogy": {
                "title": "生活比喻：MHA 是给 128 位评委每人印一套厚全集，MLA 是只存一份高浓缩母带+把解码滤镜提前装进评委眼镜里",
                "body": "标准多头注意力（MHA）就像 128 位评委审阅 6.4 万字长卷，给每位评委桌底下都塞一套完整的专属批注复印件（共 32,768 列，占 240GB 显存）；GQA 硬逼着 16 位评委共用同一套批注，省了地方却丢了视角多样性。MLA 的绝妙之处是桌底下只存一盘 512 维的“高保真全息压缩母带”外加一张 64 维页码条（解耦 RoPE），最神的是运用乘法结合律（矩阵吸收）——不用把 6.4 万字的母带重新解压成 128 份，而是直接给每位评委配一副特制解码眼镜（把解压矩阵提前乘进当前这 1 个新词的 Query 里），戴着眼镜直接看母带就还原出 128 种独特视角！体积缩小 57 倍后，顺着 RDMA 高速网跨机器搬运这份母带只要不到 0.1 秒！"
            },
            "pain": [
                "上线 64K～128K 长文档与多轮代码智能体后，MHA 缓存单会话破百 GB，就算换成 GQA-8 单会话也要占 15GB，单台 8 卡机器并发跑不了几条请求就把 HBM 显存撑爆，解码带宽全卡在搬运历史 KV 上。",
                "大规模 MoE 模型跨机训练时，单向 1F1B 流水线头尾空转气泡吃掉近两成算力，且每层跨节点专家 All-to-All 通信让昂贵的 Tensor Core 频频停工干等网卡；推理跨副本调度时，64K 历史前缀一丢就要白花 4.8 秒重算。"
            ],
            "flow": [
                ["① 低秩潜向量联合压缩", "将 128 头 KV 压入 512 维共享潜向量 c_KV + 64 维解耦 RoPE，每词元仅存 576 值"],
                ["② 矩阵吸收免展开解码", "Decode 期将 W_UK 右乘并入 W_Q、W_UV 并入 W_O，HBM 直读潜向量（56.89× 压缩）"],
                ["③ DualPipe 双向对称流水", "训练首尾双向对冲注入微批，气泡从 17.95% 砍至 8.57% 并用 MLP 掩盖 EP All-to-All"],
                ["④ 跨机 RDMA 全局 KV 池", "4.22GiB 轻量潜缓存经 400G RDMA 从集群 DRAM/NVMe 池 310ms 零拷贝拉回（15.55× 首字提速）"]
            ],
            "flowSteps": [
                ["① 低秩潜向量联合压缩", "将 128 头 KV 压入 512 维共享潜向量 c_KV + 64 维解耦 RoPE，每词元仅存 576 值"],
                ["② 矩阵吸收免展开解码", "Decode 期将 W_UK 右乘并入 W_Q、W_UV 并入 W_O，HBM 直读潜向量（56.89× 压缩）"],
                ["③ DualPipe 双向对称流水", "训练首尾双向对冲注入微批，气泡从 17.95% 砍至 8.57% 并用 MLP 掩盖 EP All-to-All"],
                ["④ 跨机 RDMA 全局 KV 池", "4.22GiB 轻量潜缓存经 400G RDMA 从集群 DRAM/NVMe 池 310ms 零拷贝拉回（15.55× 首字提速）"]
            ],
            "calcTitle": "掰着手指算笔明白账：60 层 64K 长上下文 MLA、DualPipe 与跨机记忆池账本",
            "calcHeaders": ["训推核心瓶颈指标", "MHA / GQA-8 + 1F1B + 丢缓存重算", "MLA (512+64) + DualPipe + RDMA 记忆池", "跨代际量化突破"],
            "calcRows": [
                ["单会话 64K KV 显存 (BF16)", "MHA: 240.0 GiB | GQA-8: 15.0 GiB", "MLA: 仅 4.22 GiB（FP8 下仅 2.11 GiB）", "压 56.89×（比 GQA-8 再省 3.56×）"],
                ["P=8, M=32 流水线空转气泡", "单向 1F1B 气泡率 17.95%", "DualPipe 双向对冲气泡率 8.57%", "气泡削减 2.09× + 隐藏 All-to-All"],
                ["64K 跨节点命中首字延迟", "GPU 全量重算 Prefill 4,820.0 ms", "RDMA 从远端 DRAM 池直拉 310.0 ms", "长文 TTFT 提速 15.55×"]
            ],
            "qna": [
                ["问 1：为什么 MLA 不能直接把原有的 RoPE 旋转位置编码拧在 512 维压缩潜向量上，非要单独拆一条 64 维的“解耦 RoPE”小尾巴？", "答：因为矩阵乘法不满足交换律！如果 Query 和 Key 中间夹了一个随词元距离 `t-j` 动态变化的旋转矩阵 `R_{t-j}`，解压矩阵 `W_UK` 就被 `R_{t-j}` 挡住跨不过去、没法提前吸收进 Query 里，那每次解码就得把 6.4 万个词全解压一遍，直接慢死！把位置旋转单独拎出来做成全头共享的 64 维轻量旁路，主体 512 维潜向量就能畅通无阻地被矩阵吸收！"],
                ["问 2：既然矩阵吸收这么神，那在一次性输入几万字的 Prefill（预填充）阶段也用吸收后的大矩阵算吗？", "答：恰恰相反！Decode 每次只算 1 个新词，矩阵吸收省去了搬运和展开几万个历史词，血赚；但 Prefill 是一次性并行算几万个新词，如果用吸收后变宽的通道维度硬乘，总计算量（FLOPs）反而会翻倍吃亏！所以生产引擎（SGLang/vLLM）都是**双算子自动切换**：Prefill 展开跑标准高吞吐 FlashAttention-3，一进 Decode 立刻切回矩阵吸收 MQA 内核！"],
                ["问 3：以前搞 PD 分离（预填充和解码分机器）最怕网卡被 KV 搬运堵死，为什么换上 MLA 后跨机 KV 记忆池突然真香了？", "答：算笔带宽账就秒懂！400G RDMA 网卡每秒实际能搬约 45 GiB：以前搬一条 240 GiB 的 MHA 64K 缓存要堵死网卡 5.3 秒（比原地重算还慢！）；现在 MLA 把它压到了 4.22 GiB（FP8 更是只有 2.11 GiB），跨机飞过去只要 **47～93 毫秒**！网络彻底不再是瓶颈，全机房闲置的主机 DDR5 内存和 NVMe 盘都能变成推理集群的无限共享记忆池！"]
            ]
        },
        "genealogy": {
            "concept": "多头潜空间注意力（MLA 矩阵吸收）、DualPipe 双向重叠与跨机 RDMA KV 记忆池",
            "before": "大模型依靠 GQA 砍头数缓解显存压力，MoE 训练承受单向 1F1B 气泡与 All-to-All 通信阻塞，单机 LRU 缓存驱逐后只能昂贵重算长提示词。",
            "trap": "继续削减 GQA 头数会损害长文细粒度检索能力，而数十至上百 GiB 的传统 KV 体积在跨机 PD 分离传输时瞬间打爆网卡 PCIe 与 RoCE 带宽。",
            "breakthrough": "MLA 以 512 维潜向量+64 维解耦 RoPE 配合矩阵吸收斩获 56.89× 无损级显存压缩；DualPipe 双向对冲削减一半流水气泡并隐藏专家通信；Mooncake/NIXL 跨机 RDMA 记忆池实现 310ms 零拷贝长文秒回。",
            "frontier": "混合线性注意力 + MLA 稀疏块检索（如 NSA 原生稀疏注意力）与 PB 级 CXL/RDMA 持久化会话记忆层正将在线智能体上下文推向百万词元（1M+ Tokens）毫秒首字。"
        },
        "quizzes": [
            {
                "q": "对于 `60` 层、`128` 个注意力头、`head_dim = 128` 的大模型，在 `65,536`（64K）上下文、BF16（2 字节/元素）精度下：标准 MHA 与采用 `d_c = 512` 潜向量 + `d_r = 64` 共享解耦 RoPE 的 MLA，单会话 KV Cache 体积分别是多少？压缩倍数为多少？",
                "options": [
                    "MHA 120.0 GiB → MLA 15.0 GiB（压缩 8.00×）",
                    "MHA 240.0 GiB → MLA 4.22 GiB（每层每词元 32,768 → 576 元素，压缩 56.89×，较 GQA-8 仍省 3.56×）",
                    "MHA 240.0 GiB → MLA 15.0 GiB（压缩 16.00×）",
                    "MHA 480.0 GiB → MLA 8.44 GiB（压缩 32.00×）"
                ],
                "answer": 1,
                "explain": "MHA 每层每词元存 K、V 共 2 × 128 × 128 = 32,768 元素，60 层 × 65536 × 32768 × 2B = 240.0 GiB；MLA 每层每词元仅存 512 + 64 = 576 元素，总显存 = 60 × 65536 × 576 × 2B / 1024^3 ≈ 4.22 GiB，压缩比 = 32768 / 576 ≈ 56.89×（对比 GQA-8 的 2,048 元素 / 15.0 GiB 仍压缩 3.56×）。",
                "opts": [
                    "MHA 120.0 GiB → MLA 15.0 GiB（压缩 8.00×）",
                    "MHA 240.0 GiB → MLA 4.22 GiB（每层每词元 32,768 → 576 元素，压缩 56.89×，较 GQA-8 仍省 3.56×）",
                    "MHA 240.0 GiB → MLA 15.0 GiB（压缩 16.00×）",
                    "MHA 480.0 GiB → MLA 8.44 GiB（压缩 32.00×）"
                ],
                "ans": 1,
                "why": "MHA 每层每词元存 K、V 共 2 × 128 × 128 = 32,768 元素，60 层 × 65536 × 32768 × 2B = 240.0 GiB；MLA 每层每词元仅存 512 + 64 = 576 元素，总显存 = 60 × 65536 × 576 × 2B / 1024^3 ≈ 4.22 GiB，压缩比 = 32768 / 576 ≈ 56.89×（对比 GQA-8 的 2,048 元素 / 15.0 GiB 仍压缩 3.56×）。"
            },
            {
                "q": "关于 MLA 推理算子实现、DualPipe 训练排程与跨机 RDMA KV 缓存池的工程边界，下列哪项说法是正确的？",
                "options": [
                    "Prefill 与 Decode 阶段都必须强制使用矩阵吸收（Matrix Absorption）内核才能获得最少 FLOPs",
                    "DualPipe 无需增加任何模型参数显存副本即可在单卡小规模训练上消除全部通信",
                    "Decode 期用矩阵吸收免展开省 HBM 带宽、Prefill 期切换显式上投影跑高吞吐 FlashAttention；且跨机 KV 记忆池哈希根必须绑定模型权重指纹与租户盐值并在网卡拥塞超重算阈值时自动折返本地计算",
                    "解耦 RoPE 分支可以直接删除而不会对长文本相对位置感知造成任何影响"
                ],
                "answer": 2,
                "explain": "矩阵吸收在单步 1 词元的 Decode 期极大节省 HBM 带宽与展开开销，但在数千词元并行 Prefill 期会使中间矩阵乘法 FLOPs 膨胀，故生产引擎采用双算子切换；同时跨机 KV 记忆池必须强绑模型版本指纹+租户盐值防跨版/跨租户污染，并具备带宽拥塞折返本地重算的自适应流控。",
                "opts": [
                    "Prefill 与 Decode 阶段都必须强制使用矩阵吸收（Matrix Absorption）内核才能获得最少 FLOPs",
                    "DualPipe 无需增加任何模型参数显存副本即可在单卡小规模训练上消除全部通信",
                    "Decode 期用矩阵吸收免展开省 HBM 带宽、Prefill 期切换显式上投影跑高吞吐 FlashAttention；且跨机 KV 记忆池哈希根必须绑定模型权重指纹与租户盐值并在网卡拥塞超重算阈值时自动折返本地计算",
                    "解耦 RoPE 分支可以直接删除而不会对长文本相对位置感知造成任何影响"
                ],
                "ans": 2,
                "why": "矩阵吸收在单步 1 词元的 Decode 期极大节省 HBM 带宽与展开开销，但在数千词元并行 Prefill 期会使中间矩阵乘法 FLOPs 膨胀，故生产引擎采用双算子切换；同时跨机 KV 记忆池必须强绑模型版本指纹+租户盐值防跨版/跨租户污染，并具备带宽拥塞折返本地重算的自适应流控。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：MLA 双模态算子、DualPipe 重叠排程与 RDMA 记忆池",
            "lead": "从线性代数吸收恒等式出发，贯通训练期 DualPipe 双向微批隐藏跨机专家通信，到在线推理期 GPUDirect RDMA 零拷贝跨机拉取 4.22GiB 潜缓存全链路。",
            "svg": make_walkthrough_svg(
                "MLA 潜注意力、DualPipe 与跨机 RDMA KV 记忆池架构",
                [
                    ("① MLA 矩阵吸收 + 解耦 RoPE", "c_KV(512) + k_RoPE(64) = 576", "64K 显存 240G→4.22G (56.89×)", "da-blue"),
                    ("② DualPipe 双向对称流水", "首尾双向喂入微批腰斩气泡 8.57%", "MLP 密集算力完全掩盖 EP 通信", "da-green"),
                    ("③ 跨机 RDMA KV 记忆池", "主机 DRAM/NVMe 全局块哈希索引", "64K TTFT 4820ms→310ms (15.55×)", "da-purple"),
                ],
            ),
            "codeTitle": "MLA 64K 显存账本与 400G RDMA 跨机传输耗时核算（Python 3）",
            "code": "def mla_rdma_ledger(layers: int = 60, seq: int = 65536, nic_gib_s: float = 45.0) -> dict:\n    mha_gib = layers * seq * (2 * 128 * 128) * 2 / (1024**3)\n    mla_bf16_gib = layers * seq * (512 + 64) * 2 / (1024**3)\n    return {\n        \"mha_gib\": round(mha_gib, 2),\n        \"mla_bf16_gib\": round(mla_bf16_gib, 2),\n        \"compression_x\": round(mha_gib / mla_bf16_gib, 2),\n        \"rdma_transfer_ms\": round((mla_bf16_gib / nic_gib_s) * 1000.0, 1),\n    }\n\nprint(mla_rdma_ledger())",
            "pillars": [
                ["🍎 矩阵结合吸收让低秩潜向量免展开直通解码核", "将 W_UK 提前并入 W_Q、W_UV 并入 W_O，并剥离 64 维共享解耦 RoPE，兼得 128 头全秩表达力与 56.89 倍缓存坍缩。"],
                ["🍎 DualPipe 时空对冲同时击破流水气泡与跨机通信墙", "从 Stage 0 与 Stage P-1 对向喂流填平启停三角气泡（17.95%→8.57%），在双微批交错槽内将跨机 All-to-All 完美藏进本地 GEMM。"],
                ["🍎 4.22GiB 轻量潜缓存彻底打通跨机 PD 分离带宽瓶颈", "400G RDMA 搬运 64K 会话从 MHA 的 5.33 秒骤降至 93ms（FP8 仅 47ms），使全集群闲置主机 DRAM 化身为极速共享 KV 池。"],
                ["❌ 热点前缀打爆单机网卡 vs ✅ 多副本自动扩散 + 拥塞重算折返", "对高并发系统前缀异步扩散至多机架 DRAM，并在网卡排队预计耗时逼近本地重算 80% 时果断折返 GPU 计算防死锁。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：64K 长上下文 MLA 压缩、DualPipe 训练与跨机 RDMA 记忆池演进",
            "steps": [
                {
                    "tab": "① MHA 显存与传输双爆炸",
                    "badge": "240.0GiB/会话 · 跨机传 5.3s",
                    "badgeTone": "red",
                    "summary": "128 头 MHA 每层每词元存 32,768 元素，单条 64K 会话吃掉 240GiB 显存撑爆单卡；跨 400G 网卡搬运需 5.33 秒，跨副本缓存驱逐重算高达 4820ms。",
                    "metrics": [["每层每词元缓存元素", "mha_elements = 32,768"], ["60 层 64K 单会话显存", "mha_64k_kv_gib = 240.0 GiB"], ["400G RDMA 跨机搬运耗时", "~5,330 ms（比原地重算还慢!）"], ["丢缓存全量重算 TTFT", "recompute_64k_ttft_ms = 4,820 ms"]],
                    "slots": [["240GiB/条:撑爆单卡!", "err"], ["Decode:HBM带宽锁死!", "err"], ["PD跨机传:堵死网卡5s!", "err"], ["丢缓存:4.8s重算雪崩", "read"]]
                },
                {
                    "tab": "② MLA 矩阵吸收 + 解耦 RoPE",
                    "badge": "4.22GiB · 56.89× 极致坍缩",
                    "badgeTone": "blue",
                    "summary": "压入 512 维潜向量 c_KV + 64 维共享解耦 RoPE（共 576 元素），Decode 期将 W_UK 吸收进 W_Q 免展开直读潜向量，显存压至 4.22GiB（比 GQA-8 还省 3.56×）！",
                    "metrics": [["MLA 每层每词元元素", "512 (c_KV) + 64 (RoPE) = 576"], ["60 层 64K 单会话显存", "mla_64k_kv_gib = 4.22 GiB"], ["相对 MHA / GQA-8 压缩比", "56.89× / 3.56×"], ["Prefill/Decode 双模态", "Prefill 展开算 · Decode 矩阵吸收"]],
                    "slots": [["512维潜向量:保128头秩✓", "done"], ["64维解耦RoPE:保位置✓", "new"], ["矩阵吸收:免展开直读✓", "done"], ["4.22GiB:单机百并发✓", "shared"]]
                },
                {
                    "tab": "③ DualPipe 双向对称流水",
                    "badge": "气泡 17.95%→8.57% · 藏通信",
                    "badgeTone": "amber",
                    "summary": "MoE 训练在流水线首尾镜像挂载权重并双向对冲喂入微批，气泡率腰斩至 8.57%；同单元内用方向 B 的密集 MLP 矩阵乘 100% 掩盖方向 A 的跨机 All-to-All。",
                    "metrics": [["单向 1F1B 流水气泡", "bubble_1f1b_pct = 17.95% (P=8,M=32)"], ["DualPipe 双向流水气泡", "bubble_dualpipe_pct = 8.57%"], ["流水线气泡削减比", "bubble_reduction_x = 2.09×"], ["跨机 MoE EP 通信隐藏", "计算流与通信 SM Warp 交错重叠"]],
                    "slots": [["双向喂微批:填平三角洞✓", "new"], ["气泡率:腰斩至8.57%✓", "done"], ["EP All-to-All:藏入MLP✓", "shared"], ["万卡MFU:逼近硬件上限✓", "done"]]
                },
                {
                    "tab": "④ 跨机 RDMA 全局 KV 池",
                    "badge": "310ms 首字 · 15.55× 提速",
                    "badgeTone": "green",
                    "summary": "汇集集群主机 DDR5 DRAM 与 NVMe 构建全局前缀哈希记忆池；4.22GiB 轻量潜缓存经 GPUDirect RDMA 单边读零拷贝直拉入 HBM，64K 首字从 4820ms 压至 310ms！",
                    "metrics": [["远端记忆池命中 TTFT", "rdma_kv_pool_ttft_ms = 310.0 ms"], ["64K 长对话首字提速比", "rdma_kv_ttft_speedup_x = 15.55×"], ["400G 网卡纯传输耗时", "~93 ms (BF16) / ~47 ms (FP8)"], ["缓存键安全隔离指纹", "权重SHA + RoPE配置 + 租户盐值"]],
                    "slots": [["全局DRAM池:TB级容量✓", "done"], ["RDMA单边读:零CPU拷贝✓", "new"], ["TTFT:4820→310ms✓", "done"], ["多轮Agent:零重复重算✓", "shared"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：Prefill 误用吸收算力爆炸、记忆池网卡热点与跨版本污染拦截",
            "steps": [
                {
                    "tab": "① Prefill 误走吸收核致算力翻倍",
                    "badge": "双模态切换 · FlashAttn-3 接管",
                    "badgeTone": "amber",
                    "summary": "在 32K 批量 Prefill 期若硬套 Decode 矩阵吸收核，512 宽中间维使投影乘法 FLOPs 剧增；引擎按 seq_len > 1 自动切回显式上投影 FlashAttention-3。",
                    "metrics": [["误用吸收核瓶颈阶段", "长序列并行 Prefill（数千新词元）"], ["退化物理原因", "吸收矩阵中间维度放大 GEMM 计算量"], ["生产引擎切换准则", "Prefill 显式展开 · Decode 矩阵吸收"], ["写入记忆池统一格式", "两侧最终均只落盘 576 维压缩潜态"]],
                    "slots": [["长文Prefill:吸收FLOP高!", "err"], ["算子路由:切显式展开✓", "new"], ["FlashAttn3:满跑Tensor✓", "done"], ["落盘记忆池:仍存576维✓", "shared"]]
                },
                {
                    "tab": "② 爆款系统提示词打爆单节点网卡",
                    "badge": "多机架扩散 + 拥塞重算折返",
                    "badgeTone": "red",
                    "summary": "千路并发同时向 1 号 DRAM 节点 RDMA Read 同一热门 32K 文档块致网卡排队 3 秒；调度器自动扩散热块至 6 机架并对超阈值尾部请求折返本地重算。",
                    "metrics": [["热点拥塞触发场景", "1000 并发齐拉单机 DRAM 同一前缀块"], ["单机 PCIe/NIC 恶化", "预计 90ms 拉取排队膨胀至 3,000ms"], ["主动消峰策略 A", "引用超阈值异步复制扩散至 6 机架"], ["主动消峰策略 B", "T_transfer > 0.8·T_recompute 折返重算"]],
                    "slots": [["千并发齐拉:单NIC打爆!", "err"], ["热块扩散:6机架分流✓", "new"], ["超时预测:果断折返本地✓", "shared"], ["下游Decode槽:零死锁✓", "done"]]
                },
                {
                    "tab": "③ 微调灰度升级跨版本 KV 串味",
                    "badge": "权重 SHA 指纹入哈希根硬隔离",
                    "badgeTone": "purple",
                    "summary": "模型热更新 SFT v2 权重后若复用 v1 留存在 DRAM 池的旧 512 维潜向量会吐出乱码幻觉；将 model_weights_sha256 编入块哈希根种子实现天然零串味。",
                    "metrics": [["高危静默故障模式", "新权重 W_UK 解码旧版本潜向量 c_KV"], ["线上表现特征", "无报错但长文后半段逻辑彻底崩坏"], ["哈希根强制拼接因子", "weights_sha + rope_cfg + dtype + salt"], ["灰度切换平滑度", "v1/v2 命名空间天然分流 · 旧块 LRU 淘汰"]],
                    "slots": [["v2读v1潜向量:乱码幻觉!", "err"], ["哈希根绑weights_sha✓", "new"], ["租户盐值:禁跨租户探针✓", "done"], ["灰度双跑:100%数值纯净✓", "done"]]
                },
                {
                    "tab": "④ 小卡数集群强开 DualPipe OOM",
                    "badge": "按 EP 规模自适应回退 1F1B",
                    "badgeTone": "green",
                    "summary": "在仅 16 卡无大规模专家分片的稠密微调作业上强开 DualPipe，双份镜像模型参数挤爆 HBM；编排器预检静态显存水位自动降级为交错 1F1B + 选择性重计算。",
                    "metrics": [["DualPipe 隐性显存税", "每流水级需持首尾对称两份层参数"], ["最适甜点集群形态", "大规模跨机 EP (≥32/64) 稀疏 MoE"], ["小规模稠密微调处方", "自动切回 1F1B / Zero-Bubble-1P"], ["启动期防炸门禁", "训练提交前静态 16Ψ+2W 显存预检"]],
                    "slots": [["16卡强开DualPipe:2x权重!", "err"], ["启动前显存预检拦截✓", "read"], ["自动切1F1B+激活检查点✓", "new"], ["稳态开训:零中途OOM✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-a60",
            "track": "ai",
            "cat": "05 MLA 潜注意力与跨机 KV 记忆池",
            "article": "mla-dualpipe-kv-pool",
            "q": "面试官问：请推导多头潜注意力（MLA）是怎样在比 GQA-8 还省 3.5 倍显存的前提下保住 128 头完整表达力的？为什么它必须拆出一条“解耦 RoPE”分支？这一压缩又是怎样改写跨机 PD 分离与分布式 KV 缓存池可行性的？",
            "intent": "考你新一代大模型架构与推理系统协同设计（Co-design）能力：低秩投影、矩阵乘法结合律吸收、RoPE 不可交换性破局及 RDMA 带宽账本。",
            "lead": "第一，MLA 不靠粗暴砍 KV 头数，而是将 128 头 KV 联合投影进 512 维共享低秩潜向量 c_KV 驻留显存；第二，在 Decode 阶段利用线性代数结合律把上投影矩阵 W_UK 右乘吸收进当前单步词元的 W_Q（W_UV 吸收进 W_O），免展开直读 512 维潜向量；第三，因中间夹带随位置变化的 RoPE 旋转矩阵 R_{t-j} 会阻断矩阵吸收，故单独拆出全头共享的 64 维解耦 RoPE 旁路（共 576 元素，比 MHA 压 56.89 倍）；第四，64K 缓存从 240GiB 骤降至 4.22GiB 后，400G RDMA 跨机传输从 5.3 秒缩至 93ms，彻底打通跨机 DRAM/NVMe 全局 KV 记忆池！",
            "mechanism": "生产引擎采用双模态算子：Prefill 期并行词元多，显式展开调 FlashAttention-3 免除吸收带来的 FLOPs 膨胀；Decode 期切回矩阵吸收 MQA 内核吃满算术强度。训练侧配合 DualPipe 首尾双向对冲喂微批，将 P=8, M=32 流水气泡从 17.95% 压至 8.57% 并用 MLP 计算完美掩盖跨机 MoE All-to-All。",
            "example": "60 层 128 头 64K 会话（BF16）：MHA 占 240.0 GiB，GQA-8 占 15.0 GiB，MLA 仅占 4.22 GiB（FP8 仅 2.11 GiB）；从远端 DRAM 记忆池 GPUDirect RDMA 拉回仅需 310 ms，相比 4,820 ms 全量重算实现 15.55 倍 TTFT 提速。",
            "boundary": "DualPipe 需每级持对称双份层参数（小规模非 EP 集群慎开）；跨机 KV 池块哈希必须拼入权重 SHA256+RoPE 配置+租户盐值防污染，且需对热门前缀多机架复制并在网卡拥塞超本地重算 80% 耗时时自动折返。",
            "follow": "如果在超长 128K～1M 上下文中，即便压到 576 维潜向量，Decode 每步全量扫一遍全部历史潜向量依然嫌慢，如何在此基础上叠加块级 Top-K 原生稀疏注意力（NSA）？"
        }
    },
    "multimodal-computer-use-cascades": {
        "svgStem": "agent-computer-use-cascades",
        "diagramGuide": "从左到右看生产级多模态 GUI 智能体怎么做到又准又省钱：告别直接喂 4K 原图（单步 3600 词元且高分屏点偏 14.8%），改用无障碍树贴数字角标（Set-of-Mark）配 [0,1000] 归一化坐标（词元砍 3.21 倍、误点 <1.8%）并加 180ms 界面静默栅栏防动画半途盲点；运行时让白菜价 Flash 先处理，由外部 AST/DOM/Schema 确定性验证器把关（78% 一次放行，22% 难例自动升级旗舰 Pro），配合不可变轨迹回放，单任务账单直接立省 71.0%！",
        "guide": {
            "subtitle": "让智能体自己看屏幕点鼠标总是点歪、跑一单 18 步烧掉近四毛钱美金还死活复现不了线上 Bug，生产级 GUI 底座怎么搭？",
            "analogy": {
                "title": "生活比喻：Set-of-Mark 是给满墙按钮贴醒目数字号牌，静默屏障是等电梯门完全停稳再迈腿，验证器级联是全科初诊+专家会诊",
                "body": "直接扔一张 4K 全屏截图让模型报像素坐标 `(2741, 1093)`，就像隔着十米让人用激光笔盲指墙上芝麻大的开关，稍微手抖或屏幕缩放就按到旁边的“自毁键”；Set-of-Mark 直接在每个能点的按钮上贴好 `[#12]` 大号牌，模型只需喊“按 12 号”稳准狠！180ms 界面静默屏障就像规定必须等网页弹窗动画彻底停稳才准拍照伸手；而模型级联路由就像医院分诊：78% 的常规开单填表交给手脚飞快、收费便宜 14 倍的住院医（Flash），门口放一台铁面无私的化验校验仪（确定性系统验证器）——一旦化验单格式不对或连续两步原地打转，立刻无损转交顶级主任医师（Frontier Pro）攻坚，疗效不打折、医药费省下七成一！"
            },
            "pain": [
                "原型期每步截一张 4K 原图塞进上下文，18 步下来光图片就烧掉 6.48 万视觉词元；遇到 Retina 2x 缩放或下拉菜单动画还没滑完，模型频繁点歪甚至误触旁边的“删除/提交”危险按钮。",
                "全程绑死最贵的旗舰推理大模型，单任务成本 $0.378、每步慢吞吞等好几秒；可一旦换成便宜小模型，遇到复杂报错又容易胡乱死循环，而且线上偶发翻车后第二天网页一变根本没法复现排查。"
            ],
            "flow": [
                ["① SoM 角标 + 千分比锚定", "融合无障碍树叠加 [#N] 数字包围盒与 [0,1000] 归一化坐标，视觉词元立砍 3.21 倍"],
                ["② 180ms 静默与命中复核", "等待网络/DOM/帧哈希三路静默满 180ms 再截图，点击前即时核验顶层元素防顶替"],
                ["③ 外部验证器引导级联", "Flash 先行草稿，经 Schema/有效标号/AST/防死循环确定性校验，78% 直通、22% 升 Pro（省 71%）"],
                ["④ 不可变事件轨迹回放", "物理分离外部快照与编排代码，支持离线逐帧重放与从第 K 步分叉的反事实调试"]
            ],
            "flowSteps": [
                ["① SoM 角标 + 千分比锚定", "融合无障碍树叠加 [#N] 数字包围盒与 [0,1000] 归一化坐标，视觉词元立砍 3.21 倍"],
                ["② 180ms 静默与命中复核", "等待网络/DOM/帧哈希三路静默满 180ms 再截图，点击前即时核验顶层元素防顶替"],
                ["③ 外部验证器引导级联", "Flash 先行草稿，经 Schema/有效标号/AST/防死循环确定性校验，78% 直通、22% 升 Pro（省 71%）"],
                ["④ 不可变事件轨迹回放", "物理分离外部快照与编排代码，支持离线逐帧重放与从第 K 步分叉的反事实调试"]
            ],
            "calcTitle": "掰着手指算笔明白账：18 步多模态 GUI 操控词元与大小模型级联经济账",
            "calcHeaders": ["智能体运行时维度", "原生 4K 像素堆叠 + 全程旗舰 Pro", "SoM 滑动窗口 + 180ms 静默 + 验证器级联", "量化稳定性与降本比"],
            "calcRows": [
                ["18 步累计视觉词元预算", "3,600 × 18 = 64,800 视觉词元", "1,120 × 18 = 20,160 词元（保留近 2 帧）", "视觉词元减负 3.21×"],
                ["细小按钮与动态弹窗误点率", "14.8%（DPI 漂移 + 动画半途抢点）", "< 1.8%（#ID 离散选择 + 180ms 静默复核）", "误操作下降逾 8 倍"],
                ["单任务模型推理账单 (USD)", "100% 跑 Pro ($5/1M): $0.37800", "Flash 初试 + 22% 升 Pro: $0.10962", "单单立省 71.0%（3.45× 降本）"]
            ],
            "qna": [
                ["问 1：为什么在大小模型级联路由里，绝对不能问小模型“你对自己这步操作有几成把握”或者看它的输出概率（Logprobs）来决定升不升级？", "答：因为大模型和小模型都有个经典毛病叫“盲目自信幻觉（Overconfident Hallucination）”——当它认错图标或者编造一个根本不存在的按钮编号 `[#99]` 时，它吐出这个词的概率往往高达 99%！只有靠模型外部铁面无私的确定性代码（查当前 DOM 里到底有没有 `#99`、代码补丁能不能过 `ast.parse`、画面哈希是不是连续两轮没动）才能 100% 抓获失误触发升级！"],
                ["问 2：既然 Flash 先试错、不过关再升 Pro 这么省钱，遇到页面上的“确认付款”或“删除生产库”按钮也能让 Flash 先点一下试试吗？", "答：绝对不行！外部真实世界的不可逆写操作一旦点下去就没后悔药了！验证器级联在外部写副作用面前有一条死规矩：校验必须在**真正派发点击/API 之前**的预检层完成；且凡是命中高危动词（支付/删除/发信/合入主干）的终态提交步，一律静态直通旗舰模型并强制挂起等待人工或独立契约确认！"],
                ["问 3：给截图上的按钮贴 `[#1]..[#N]` 数字角标时，如果遇到像 Excel 表格那样一屏有五百个小格子，全贴上标签不就把里面的字全挡住了吗？", "答：太对了，这叫“SoM 角标自遮挡陷阱”！生产级实现会做三件事：第一，单屏只给最显著的 Top-60 可交互外层控件贴半透明外侧角标；第二，支持双图模式或 `crop_and_zoom(region)` 局部高清放大；第三，对密集网格直接走键盘快捷键（如 `Tab / Arrow / Ctrl+F`）或结构化单元格坐标操作，比硬点像素快十倍且零遮挡。"]
            ]
        },
        "genealogy": {
            "concept": "双模态视觉角标锚定（SoM）、界面静默屏障、确定性轨迹回放与验证器模型级联",
            "before": "早期网页自动化要么写死脆弱的 XPath 爬虫脚本（前端一改版全崩），要么每步灌入 4K 原图全程调最贵大模型盲猜像素坐标。",
            "trap": "高分屏逻辑/物理像素错位与异步动画竞态导致超过一成点击偏航，小模型自我置信度评估面对幻觉全面失灵，且线上长尾死循环因外部网页变化无法复现。",
            "breakthrough": "融合无障碍树 Set-of-Mark 与 [0,1000] 归一化削减 3.21× 词元，以 180ms 三路静默屏障加点击前命中复核封杀动画误点，用不可变帧账本实现时间旅行回放，并靠外部确定性验证器驱动 Flash→Pro 级联砍掉 71% 成本。",
            "frontier": "端云协同智能体正将本地轻量端侧 GUI 小模型与云端旗舰推理级联结合，实现桌面常规导航毫秒级本地零成本闭环、复杂跨应用推理按需上云升级。"
        },
        "quizzes": [
            {
                "q": "某 18 步多模态智能体任务每步平均消耗 `4,200` 混合词元。旗舰 Pro 单价 `$5.00 / 1M` 词元，极速 Flash 单价 `$0.35 / 1M` 词元。采用外部确定性验证器级联后，Flash 在 100% 步骤先行生成提案，其中 `78%` 步骤一次通过验证，仅 `22%` 难例步骤被拦截并升级至 Pro 重判。相比全程调用 Pro，单任务模型成本从多少降至多少？节省比例为多少？",
                "options": [
                    "从 $0.37800 降至 $0.18900（节省 50.0%）",
                    "从 $0.37800 降至 $0.10962（节省 71.0%，成本压缩 3.45×）",
                    "从 $0.50000 降至 $0.08316（节省 83.4%）",
                    "从 $0.37800 降至 $0.02646（节省 93.0%）"
                ],
                "answer": 1,
                "explain": "总基准词元 = 18 × 4,200 = 75,600（0.0756M）。全程 Pro 成本 = 0.0756 × $5.00 = $0.37800；级联路由下 Flash 初试成本 = 0.0756 × $0.35 = $0.02646，22% 步骤升级 Pro 成本 = 0.0756 × 0.22 × $5.00 = $0.08316，合计 $0.02646 + $0.08316 = $0.10962，净省 (1 - 0.10962 / 0.378) = 71.0%（3.45×）。",
                "opts": [
                    "从 $0.37800 降至 $0.18900（节省 50.0%）",
                    "从 $0.37800 降至 $0.10962（节省 71.0%，成本压缩 3.45×）",
                    "从 $0.50000 降至 $0.08316（节省 83.4%）",
                    "从 $0.37800 降至 $0.02646（节省 93.0%）"
                ],
                "ans": 1,
                "why": "总基准词元 = 18 × 4,200 = 75,600（0.0756M）。全程 Pro 成本 = 0.0756 × $5.00 = $0.37800；级联路由下 Flash 初试成本 = 0.0756 × $0.35 = $0.02646，22% 步骤升级 Pro 成本 = 0.0756 × 0.22 × $5.00 = $0.08316，合计 $0.02646 + $0.08316 = $0.10962，净省 (1 - 0.10962 / 0.378) = 71.0%（3.45×）。"
            },
            {
                "q": "在多模态浏览器/桌面 Computer-Use 运行时中，为根治“下拉弹窗动画刚滑出一半或异步弹窗突然顶替目标位置导致的误点事故”，应当采取哪组工程机制？",
                "options": [
                    "在每次点击后无脑固定硬写 time.sleep(10) 并完全关闭所有 DOM 监听",
                    "把截图分辨率放大到 8K 并让小模型自己输出对点击坐标的主观信心百分比",
                    "启用 180 ms 界面静默屏障（监测在途请求、DOM 变更率与帧感知哈希稳定）+ 派发前即时命中复核（Pre-Dispatch Hit-Test 校验目标 #ID 未位移顶替）+ 不可逆写动作硬门禁",
                    "允许轻量草稿模型直接点击页面上的支付与删除按钮，若页面报错再调大模型尝试撤回"
                ],
                "answer": 2,
                "explain": "自适应 180 ms 界面静默屏障确保异步渲染与过渡动画落定后再采样生成 SoM 截图，派发前即时 Hit-Test 拦截截图与点击微秒间隙内的突发弹窗顶替，而不可逆写操作严禁草稿试错、必须前置静态拦截或人工确认。",
                "opts": [
                    "在每次点击后无脑固定硬写 time.sleep(10) 并完全关闭所有 DOM 监听",
                    "把截图分辨率放大到 8K 并让小模型自己输出对点击坐标的主观信心百分比",
                    "启用 180 ms 界面静默屏障（监测在途请求、DOM 变更率与帧感知哈希稳定）+ 派发前即时命中复核（Pre-Dispatch Hit-Test 校验目标 #ID 未位移顶替）+ 不可逆写动作硬门禁",
                    "允许轻量草稿模型直接点击页面上的支付与删除按钮，若页面报错再调大模型尝试撤回"
                ],
                "ans": 2,
                "why": "自适应 180 ms 界面静默屏障确保异步渲染与过渡动画落定后再采样生成 SoM 截图，派发前即时 Hit-Test 拦截截图与点击微秒间隙内的突发弹窗顶替，而不可逆写操作严禁草稿试错、必须前置静态拦截或人工确认。"
            }
        ],
        "walkthrough": {
            "title": "端到端工业级实景拆解：SoM 视觉操控宿主、轨迹飞行记录仪与验证器模型级联",
            "lead": "追踪一次 18 步跨网页与代码沙箱任务如何经 180ms 静默采样、SoM 标号锚定、Flash→Pro 确定性验证分流以及时间旅行断点回放闭环。",
            "svg": make_walkthrough_svg(
                "多模态 Computer-Use SoM 锚定与验证器模型级联架构",
                [
                    ("① SoM + 180ms 静默采样", "无障碍树 [#N] + [0,1000] 坐标", "砍 3.21× 视觉词元 · HitTest 防偏", "da-blue"),
                    ("② 外部验证器模型级联", "Flash($0.35/1M) 承接 78% 常规步", "违约秒升 Pro · 单单立省 71.0%", "da-green"),
                    ("③ 确定性轨迹飞行记录仪", "帧哈希 + DOM + 工具回执入账本", "支持第 K 步反事实分叉断点调试", "da-purple"),
                ],
            ),
            "codeTitle": "验证器引导级联成本核算与反事实轨迹分叉校验（Python 3）",
            "code": "def cascade_unit_economics(steps: int = 18, tok_per_step: int = 4200, flash_pass: float = 0.78) -> dict:\n    m_tok = (steps * tok_per_step) / 1_000_000.0\n    pro_only = round(m_tok * 5.00, 5)\n    cascaded = round(m_tok * (0.35 + (1.0 - flash_pass) * 5.00), 5)\n    return {\"pro_usd\": pro_only, \"cascade_usd\": cascaded, \"saved_pct\": round((1 - cascaded / pro_only) * 100, 1)}\n\nprint(cascade_unit_economics())",
            "pillars": [
                ["🍎 双模态 Set-of-Mark 将连续脆弱猜像素降维成离散选标号", "叠加无障碍树包围盒角标并淘汰 2 步前旧截图为 DOM Diff 摘要，18 步省下 4.46 万视觉词元并将点击失误率压至 <1.8%。"],
                ["🍎 180ms 界面静默栅栏 + 派发前 Hit-Test 终结动画竞态误点", "综合 XHR 在途数、MutationObserver 与帧感知哈希静止判据，点击前二次核验顶层命中节点身份，杜绝半途抢点弹窗。"],
                ["🍎 外部确定性不变量验证器让级联路由省下 71% 真金白银", "绝不信任小模型主观自信分，凭 JSON Schema、活跃标号集、AST 语法树与原地打转哈希拦截 22% 难例精准升级旗舰模型。"],
                ["❌ 不可逆副作用草稿试错与横跳破缓存 vs ✅ 提交硬门禁 + 磁滞粘性", "支付/删除等终态写动作禁止草稿盲试；升级进入深水区后保持 Pro 磁滞粘性直至子目标收敛，保护双端前缀缓存命中。"]
            ]
        },
        "sim": {
            "title": "交互沙盘：18 步多模态 Computer-Use 视觉降噪与验证器级联省钱全链路",
            "steps": [
                {
                    "tab": "① 4K 像素堆叠 + 全程 Pro",
                    "badge": "64,800 词元 · $0.378/单 · 易点歪",
                    "badgeTone": "red",
                    "summary": "每步硬塞 3600 词元 4K 截图且不淘汰历史帧；Retina 缩放加动画半途抢点致 14.8% 失误率，全程调旗舰 Pro 单任务高达 $0.378 且延迟漫长。",
                    "metrics": [["18 步累计视觉词元", "64,800 视觉词元（注意力拥堵）"], ["高分屏与动态页误点率", "14.8% 坐标漂移或动画抢点"], ["全程旗舰 Pro 成本", "all_pro_task_usd = $0.37800"], ["线上偶发死循环排障", "无快照账本 · 次日网页变无法复现"]],
                    "slots": [["4K原图堆叠:6.48万tok!", "err"], ["DPI漂移:14.8%点歪!", "err"], ["全程Pro:$0.378昂贵!", "err"], ["线上翻车:无法复现!", "read"]]
                },
                {
                    "tab": "② SoM 双模态锚定 + 滑窗",
                    "badge": "20,160 词元 · 3.21× 减负",
                    "badgeTone": "blue",
                    "summary": "在可见交互控件上叠加 [#1..#N] 角标并配 [0,1000] 归一化网格，仅留最近 2 帧带标图（旧帧转 DOM Diff 文本），词元砍 3.21 倍，误点压至 <1.8%！",
                    "metrics": [["单步融合多模态预算", "som_grounded = 1,120 tok/turn"], ["18 步总视觉消耗", "20,160 词元（减负 3.21×）"], ["动作锚定交互范式", "click(mark_id=12) + 归一化兜底"], ["细小控件点击失误率", "< 1.8%（消除 DPI 缩放误差）"]],
                    "slots": [["无障碍树:贴[#N]角标✓", "new"], ["[0,1000]网格:兼容画布✓", "shared"], ["2帧滑窗:砍3.21x词元✓", "done"], ["误点率:<1.8%稳准狠✓", "done"]]
                },
                {
                    "tab": "③ 180ms 静默屏障 + 轨迹账本",
                    "badge": "零动画抢点 · 时间旅行回放",
                    "badgeTone": "amber",
                    "summary": "动作后等待 XHR/DOM/帧哈希连续静默 180ms 再采样，点击前做 Hit-Test 身份复核；全帧哈希与回执写入 CAS 账本支持任意第 K 步断点回放。",
                    "metrics": [["界面稳定静默窗口", "ui_quiescence_barrier_ms = 180 ms"], ["派发前最后防线", "Pre-Dispatch Hit-Test 顶层核验"], ["确定性录制核心法", "纯状态机代码与非确定性快照分离"], ["排障效率跃升", "快进至第 16 步反事实分叉秒级验证"]],
                    "slots": [["180ms静默:等动画停稳✓", "done"], ["Hit-Test:防弹窗顶替✓", "done"], ["CAS帧账本:逐帧存证✓", "new"], ["第K步分叉:秒级复现✓", "shared"]]
                },
                {
                    "tab": "④ 外部验证器模型级联",
                    "badge": "$0.110/单 · 立省 71.0%",
                    "badgeTone": "green",
                    "summary": "Flash ($0.35/1M) 先行提案并经 Schema/活跃标号/AST/防打转外部验证器审查：78% 常规步秒过，22% 难例携诊断升级 Pro ($5/1M)，成本立省 71.0%！",
                    "metrics": [["Flash 一次闯关通过率", "flash_pass_fraction = 78%"], ["升级 Pro 攻坚比例", "22% 复杂规划与异常排障步"], ["级联后单任务总成本", "cascade_task_usd = $0.10962"], ["净省比例与任务成功率", "立省 71.0% (3.45×) · 保持 99.2% 精度"]],
                    "slots": [["Flash初试:78%白菜价秒过✓", "done"], ["外部验证器:铁面抓违约✓", "new"], ["22%难例:携诊断升Pro✓", "shared"], ["省71%账单:质量不降✓", "done"]]
                }
            ]
        },
        "deepSim": {
            "title": "深度压力推演：高危提交拦截、小模型盲目自信幻觉、角标自遮挡与缓存横跳",
            "steps": [
                {
                    "tab": "① 突发弹窗顶替高危点击拦截",
                    "badge": "Hit-Test 失配 · 阻断误点退款",
                    "badgeTone": "red",
                    "summary": "模型决策点击 [#12 保存草稿] 后 20ms 页面突然弹出异步确认框覆盖该坐标；派发前 Hit-Test 发现顶层节点已变为 [#45 确认退款]，当场拦截重采样！",
                    "metrics": [["竞态发生微秒窗口", "截图生成后 → 鼠标事件注入前"], ["坐标顶层元素突变", "#12 (保存草稿) → #45 (确认退款!)"], ["Hit-Test 防线裁决", "目标节点身份失配 · 拒绝注入点击"], ["不可逆高危动词门禁", "支付/删除步强制直通 Pro + 人工确认"]],
                    "slots": [["突发弹窗:覆盖原坐标!", "err"], ["Hit-Test:识破顶替✓", "new"], ["拒绝点击:0误退款✓", "done"], ["重截新帧:安全重判✓", "shared"]]
                },
                {
                    "tab": "② 戳穿小模型 99% 自信幻觉",
                    "badge": "禁信主观概率 · 外部不变量升级",
                    "badgeTone": "purple",
                    "summary": "Flash 面对报错编造不存在的控件 mark_id=88 且自身词元概率高达 0.99；外部 DOM 集合校验与画面原地打转检测瞬间判伪，无缝升级 Pro 破局。",
                    "metrics": [["小模型幻觉自评概率", "Logprob Confidence = 99.1%（虚高!）"], ["外部确定性违约证据", "mark_id=88 ∉ active_marks_set"], ["连续两步画面哈希", "phash_t == phash_{t-1}（原地打转）"], ["路由器升级注入信息", "附带违约原因转交 Pro 一次修正"]],
                    "slots": [["Flash幻觉:自评99%高信!", "err"], ["DOM集合校验:当场抓获✓", "read"], ["死循环检测:命中打转✓", "new"], ["升级Pro:精准破局✓", "done"]]
                },
                {
                    "tab": "③ 密集电子表格角标自遮挡治理",
                    "badge": "Top-60 限流 + 局部放大双视图",
                    "badgeTone": "amber",
                    "summary": "财务网格含 400 个紧邻单元格，全贴标签会盖住数字；宿主自动限流 Top-60 外框控件并提供 crop_and_zoom 干净高清切片与键盘导航。",
                    "metrics": [["高密网格原始节点数", "420 个紧邻 <td> 单元格"], ["全量贴标灾难后果", "角标互相叠压遮蔽关键金额数字"], ["宿主自适应渲染策略", "Top-60 外偏移半透明标 + 干净原图"], ["精细表格操控捷径", "crop_and_zoom 放大 + 键盘快捷键"]],
                    "slots": [["420个格子:贴标盖住字!", "err"], ["限流Top-60半透明外标✓", "new"], ["双视图+局部高清放大✓", "shared"], ["键盘导航:零遮挡秒填✓", "done"]]
                },
                {
                    "tab": "④ 磁滞粘性保护跨步前缀缓存",
                    "badge": "防 Flash↔Pro 横跳碎缓存",
                    "badgeTone": "green",
                    "summary": "第 7 步升级 Pro 进入多步复杂代码排障后，路由器开启 3 步磁滞粘性保持在 Pro 复用热 KV 前缀缓存，待子目标通过测试后再平滑切回 Flash。",
                    "metrics": [["无粘性逐轮横跳代价", "Flash↔Pro 权重不同每次重算全量前缀"], ["磁滞粘性（Hysteresis）", "升级后连续保持 Pro 直至子任务收敛"], ["Pro 侧前缀缓存命中", "连续排障步享受 90% 缓存折扣"], ["全周期端到端延迟", "兼顾低成本与深水区高前缀命中率"]],
                    "slots": [["逐轮横跳:打碎双边KV!", "err"], ["磁滞粘性:深水区锁Pro✓", "new"], ["前缀命中:享0.1x折扣✓", "done"], ["子任务收敛:回切Flash✓", "done"]]
                }
            ]
        },
        "iv": {
            "id": "ib-g57",
            "track": "agent",
            "cat": "06 多模态 GUI 操控与模型级联",
            "article": "multimodal-computer-use-cascades",
            "q": "面试官问：设计一套生产级多模态浏览器/桌面 Computer-Use 智能体系统时，如何解决高分屏截图词元爆炸与点歪误触？又如何设计大小模型级联路由（Model Cascade），在不掉任务成功率的前提下把推理账单砍掉 70% 以上？",
            "intent": "考你多模态 GUI Grounding（Set-of-Mark + 静默屏障）、确定性轨迹回放与外部验证器驱动的大小模型级联单位经济学（Unit Economics）。",
            "lead": "第一，放弃每步堆叠 4K 原图猜物理像素，融合无障碍树绘制 Set-of-Mark [#N] 数字角标配 [0,1000] 归一化坐标与 2 帧滑动窗口（视觉词元砍 3.21 倍、误点 <1.8%）；第二，每次动作后加 180ms 界面静默屏障并在点击前做 Hit-Test 顶层复核防动画顶替；第三，用极速 Flash ($0.35/1M) 先行提案，靠模型外部的确定性验证器（Schema/有效标号/AST/防原地打转）把关——78% 常规步直通，仅 22% 违约或深水区步骤升级旗舰 Pro ($5/1M)，单单立省 71.0%！",
            "mechanism": "严禁依赖小模型主观输出概率自评（幻觉时往往 99% 高自信），升级信号必须来自确定性系统不变量；同时将所有外部网页帧哈希、DOM 快照与工具回执录入 CAS 不可变轨迹账本，与纯确定性编排代码分离，支持线上故障离线逐帧重放与第 K 步反事实分叉调试。",
            "example": "18 步复合任务（每步 4,200 词元）：视觉词元从 64,800 压至 20,160（3.21 倍减负）；单任务账单从全程 Pro 的 $0.37800 压降至级联架构的 $0.10962（$0.02646 Flash 初试 + $0.08316 的 22% Pro 升级，立省 71.0% / 3.45 倍）。",
            "boundary": "涉及支付、删除、外发等不可逆写副作用的终态步严禁让草稿模型盲试，必须静态直连旗舰模型加确认门禁；高密表格需限流 Top-60 角标防自遮挡，且升级 Pro 后需设磁滞粘性避免逐轮横跳打碎双端前缀缓存。",
            "follow": "当线上一个 25 步 GUI 智能体在第 19 步陷入偶发死循环，而第二天目标业务网页已经改版上线，你的轨迹回放系统如何验证新修复补丁真的解决了当时的死循环？"
        }
    }
}

EN_EDITIONS = {
    "cpo-ocs-liquid-power": {
        "titleEn": "Silicon Photonics & 120 kW Rack Infrastructure: Co-Packaged Optics (CPO), OCS Dynamic Topologies & Liquid-Power Co-Design",
        "dirTitleEn": "CPO Photonics, OCS & 120 kW Racks",
        "subtitleEn": "Why do 1.6T pluggable transceivers burn 13.8 kW per rack while 72 GPUs trip busbars in 80 microseconds—and how do CPO, MEMS optical switches, and cold-plate loops stabilize gigawatt AI clusters?",
        "summaryEn": "At 224G PAM4 SerDes rates, driving electrical signals across 30 cm of PCB copper incurs 35 dB insertion loss, forcing 24 W DSP retimers into every 1.6T pluggable optic (13.824 kW across 576 ports). Co-Packaged Optics (CPO) places silicon-photonic modulators within 15 mm of the switch ASIC while decoupling failure-prone InP lasers into cold-aisle hot-swappable ELSFP modules—cutting optical power 3.69x to 3.744 kW (saving 10.08 kW/rack). Above the rack, MEMS Optical Circuit Switches (OCS) steer light beams without O-E-O conversion to reconfigure 3D topologies or bypass dead spines in 12 ms, while 54V DC busbars with supercapacitors shave 68.4 kW synchronous GEMM power steps and 134.5 L/min single-phase cold plates keep junction temperatures below thermal throttling above the dew-point floor.",
        "keyMetricsEn": [
            ["576-Port 1.6T Optical Budget", "13.824 kW (24W Pluggable) -> 3.744 kW (6.5W CPO)", "Saves 10.08 kW/rack (3.69x efficiency)"],
            ["MEMS OCS Spine Reconfiguration", "0 W per-packet O-E-O | 12.0 ms mirror switch", "Bit-rate transparent across 400G/800G/1.6T"],
            ["72-GPU Synchronous dI/dt Step", "+68.4 kW in < 80 us post-AllReduce barrier", "Shaved via 54V busbar + supercap/BBU shelf"],
            ["122.4 kW Cold-Plate Coolant Loop", "134.5 L/min @ 88% capture, dT = 11.5 C", "T_supply >= T_dew + 3.0 C anti-condensation"]
        ],
        "analogyEn": [
            "Analogy: Whispering at Chip-Edge Mic vs Shouting Down a Corridor, Periscope Mirrors, and Water-Tower Surge Buffers",
            "A 1.6T pluggable transceiver is like shouting down a noisy 30-meter hallway—you need a power-hungry 24 W megaphone (DSP retimer) at the door to reconstruct the voice. Co-Packaged Optics clips a lapel mic 15 mm from the speaker's lips, eliminating the megaphone to save 73% power while keeping fragile light bulbs (ELSFP CW lasers) on the cool front faceplate for 30-second hot swaps. A MEMS Optical Circuit Switch acts like pivoting periscope mirrors at corridor intersections so light beams turn corners natively without transcribing photons into packets and back, while supercapacitors act like a pressurized water tower absorbing the instant 72 firehoses open simultaneously after a communication barrier."
        ],
        "flowStepsEn": [
            ["① Substrate-Edge CPO", "Co-package silicon-photonic engines <15 mm from switch ASIC", "Cuts 1.6T port power 24 W -> 6.5 W (-10.08 kW/rack)"],
            ["② Cold-Aisle ELSFP Lasers", "Move heat-sensitive InP CW lasers to front-panel blind-mate cages", "Decouples laser aging from $30k switch package"],
            ["③ MEMS OCS Circuit Core", "Steer pure optical beams via 2D micro-mirrors with zero O-E-O", "12.0 ms live spine fault bypass & topology shaping"],
            ["④ 54V Supercap + Cold Plate", "Shave 68.4 kW microsecond steps; circulate 134.5 L/min coolant", "PUE ~1.09 with dew-point + 3 C condensation lock"]
        ],
        "sectionTitlesEn": [
            "1. 224G SerDes Copper Insertion Loss & the Pluggable DSP Power Wall",
            "2. Co-Packaged Silicon Photonics (CPO) & ELSFP External Laser Thermal Decoupling",
            "3. Optical Circuit Switching (OCS): Zero-O-E-O Micro-Mirrors & Dynamic Topologies",
            "4. 120 kW Rack Power Delivery: 72-GPU Synchronous dI/dt Steps & Supercap Shaving",
            "5. Single-Phase Cold-Plate Thermodynamics: CDU Flow Ledgers & Dew-Point Guardrails",
            "6. Cross-Layer Physical Telemetry: Pre-FEC BER Flap Prediction & Straggler Isolation",
            "7. Deterministic Verification Lab: Auditing CPO Power, dI/dt Steps & Coolant Flow",
            "8. Production Guardrails: Fiber-Fuse Cleanliness, Top-Mounted Power & Grid Harmonics"
        ],
        "sectionTakeawaysEn": [
            "At 56 GHz Nyquist frequency, 30 cm PCB traces lose 30-35 dB, forcing 24 W DSP retimers that consume 13.824 kW per 576-port rack.",
            "CPO shrinks electrical traces below 15 mm (6.5 W/port) while external pluggable ELSFP lasers prevent ASIC heat from accelerating laser wearout.",
            "MEMS OCS cores reflect photons directly without packet O-E-O serialization, surviving 400G->1.6T->3.2T upgrades and bypassing dead racks in 12 ms.",
            "Seventy-two GPUs exiting an All-Reduce barrier jump +68.4 kW within 80 us; 54V busbars paired with supercapacitors prevent UVLO voltage collapse.",
            "Capturing 88% of a 122.4 kW rack across an 11.5 C delta requires 134.5 L/min coolant flow while enforcing T_supply >= T_dew + 3.0 C.",
            "Monitoring Pre-FEC BER (1e-9 -> 1e-5) and per-blade cold-plate pressure drops lets schedulers reroute OCS links before hard link flaps occur.",
            "Standard-library Python deterministically verifies the 10.08 kW CPO savings, 68.4 kW transient step, and 134.5 L/min thermodynamic balance.",
            "Mount power shelves above liquid manifolds with dripless UQDs and jitter step cadences so synchronized megawatt jobs never resonate with utility gensets."
        ],
        "termsEn": [
            ["CPO (Co-Packaged Optics)", "共封装硅光引擎", "Integrates silicon-photonic modulators on the same package substrate within 15 mm of the switch/XPU ASIC, eliminating power-hungry pluggable DSP retimers."],
            ["ELSFP (External Laser SFP)", "外置可热插拔激光源", "Places temperature-sensitive continuous-wave InP lasers in cool front-panel hot-swappable cages feeding pure light into internal CPO modulators via polarization-maintaining fiber."],
            ["OCS (Optical Circuit Switch)", "全光电路交换机", "Steers optical beams in free space via MEMS mirrors or piezo actuators with zero O-E-O packet conversion, enabling bit-rate-agnostic 12 ms topology reconfiguration."],
            ["Synchronous dI/dt Power Step", "微秒级同步功率阶跃", "Instantaneous rack-wide current surge (e.g., +68.4 kW in 80 us across 72 GPUs) when all ranks exit a collective barrier into dense GEMM execution simultaneously."],
            ["Direct-to-Chip Cold Plate (CDU)", "单相冷板液冷与冷量分配单元", "Circulates high-heat-capacity liquid coolant across micro-channel copper plates on GPUs/CPUs, regulated by a Coolant Distribution Unit tracked above ambient dew point."]
        ],
        "interviewPitchEn": {
            "questionEn": "When scaling an AI superpod rack past 120 kW with 72 GPUs and 576 ports of 1.6T optics, what three physical walls break legacy pluggable air-cooled designs, and how do CPO, OCS, and liquid-power co-design resolve them?",
            "pitchEn": "First, at 224G SerDes rates, 30 cm PCB traces suffer 35 dB loss, forcing 24 W DSP retimers into every 1.6T pluggable module (13.824 kW across 576 ports plus faceplate thermal flaps). Co-Packaged Optics moves silicon-photonic modulators within 15 mm of the ASIC to drop port power 3.69x to 6.5 W (saving 10.08 kW/rack) while externalizing fragile CW lasers into cold-aisle hot-swappable ELSFP cages. Second, replacing electrical Spine switches with MEMS Optical Circuit Switches eliminates O-E-O transceiver duplication, allowing rate-transparent 12 ms fault bypass and job-aware 3D torus shaping. Third, 54V DC busbars cut ohmic I^2R losses 20x over 12V, shelf supercapacitors shave the 68.4 kW 80-microsecond post-AllReduce power step, and a 134.5 L/min single-phase cold-plate loop removes 88% of the 122.4 kW heat load at PUE ~1.09.",
            "pitfallsEn": "Never mount power shelves below liquid manifolds ('water below power' with dripless blind-mate UQDs and eFuse leak ropes is mandatory), never chill secondary coolant below ambient dew point + 3 C (which causes catastrophic busbar condensation), and never try using millisecond MEMS OCS switches to replace nanosecond packet-switched ToR switches.",
            "followUpEn": "How do you use Pre-FEC bit-error-rate telemetry and step-boundary OCS switching to heal degrading optical lanes without triggering an NCCL timeout?"
        },
        "sectionsEn": [
            {
                "gistEn": "224G PAM4 SerDes traces lose over 30 dB across 30 cm of PCB copper, forcing 24 W DSP retimers that burn 13.82 kW per 576-port rack.",
                "parasEn": [
                    "Scaling per-lane electrical signaling from 56G and 112G PAM4 to 224G PAM4 (powering 800G and 1.6T switch ports) pushes the Nyquist fundamental frequency to 56 GHz. Even on ultra-low-loss Megtron-8 laminates, skin-effect resistance and dielectric absorption attenuate signals by 30 to 35 dB across the 25 to 30 cm PCB trace between a central switch ASIC and front-panel OSFP cages.",
                    "Reopening a completely closed eye diagram at the faceplate requires embedding a dedicated 3 nm or 5 nm Digital Signal Processor (DSP) retimer inside every pluggable optical transceiver. At 1.6T, each pluggable module consumes roughly pluggable_1600g_watts = 24.0 W. Across a 576-port high-radix rack interconnect, optics alone burn 13.824 kW—rivaling the switch silicon itself.",
                    "Worse still is faceplate thermal density: packing sixty-four 24 W modules across a narrow 1U bezel creates severe thermal islands. Once transceiver case temperatures exceed 70 C, laser wavelength drift and dark current trigger intermittent link flapping that stalls synchronous 10,000-GPU training jobs."
                ]
            },
            {
                "gistEn": "Co-Packaged Optics shrinks electrical traces under 15 mm to save 10.08 kW/rack while ELSFP front-panel lasers decouple thermal wearout.",
                "parasEn": [
                    "Co-Packaged Optics (CPO) eliminates the long-reach PCB trace by mounting silicon-photonic optical engines—etching waveguides, micro-ring or Mach-Zehnder modulators, and germanium photodetectors directly onto silicon—on the same substrate within 15 mm of the host switch ASIC. Insertion loss drops below 6 dB, eliminating module DSP retimers and cutting equivalent 1.6T port power to cpo_engine_watts = 6.5 W (3.744 kW per 576 ports, a 3.69x reduction saving 10.08 kW per rack).",
                    "First-generation CPO prototypes stumbled on reliability coupling: Indium Phosphide (InP) continuous-wave lasers degrade exponentially above 55 C, so soldering lasers next to an 85-95 C switch ASIC risked scrapping a $30,000 switch package whenever a single laser diode wore out.",
                    "Production CPO resolves this via External Laser Small Form-Factor Pluggable (ELSFP) modules. Pure unmodulated CW laser arrays sit in cool 35-45 C front-panel hot-swappable cages and feed continuous light through polarization-maintaining fibers into the passive internal silicon modulators—combining chip-edge energy efficiency with 30-second field serviceability."
                ]
            },
            {
                "gistEn": "MEMS Optical Circuit Switches steer photons directly without O-E-O packet conversion, reconfiguring topologies or bypassing faults in 12 ms.",
                "parasEn": [
                    "Traditional 3-tier Clos Fat-Trees convert optical signals back into electrical packets and back to optics (O-E-O) at every aggregation and Spine hop, doubling transceiver counts and locking the core to a single line rate. Upgrading endpoints from 400G to 800G or 1.6T forces a forklift replacement of every Spine switch and optic.",
                    "Optical Circuit Switches (OCS), pioneered at scale in TPU superpods, replace electrical Spine layers with 2D MEMS micro-mirror arrays or piezoelectric collimators that physically reflect incoming fiber beams onto target output fibers in free space. An entire 128x128 OCS chassis draws under 150 W (~0 W per forwarded bit) and passes 400G, 800G, 1.6T, or WDM wavelengths transparently without hardware changes.",
                    "While 12.0 ms mirror actuation is too slow for per-packet switching, it aligns naturally with AI job scheduling: the fabric controller shapes custom 3D Torus or pipeline-parallel direct circuits per job and routes around dead racks in 12 ms without paying for 1:1 redundant electrical Spines."
                ]
            },
            {
                "gistEn": "54V busbars cut copper ohmic loss 20x while supercapacitor shelves shave 68.4 kW 80-microsecond synchronous GPU power steps.",
                "parasEn": [
                    "Packing gpus_per_rack = 72 flagship accelerators alongside CPUs and NVLink switches drives steady-state rack IT load to rack_it_load_kw = 122.4 kW. Delivering 122 kW over legacy 12V rails would require over 10,200 A of current; migrating to blind-mate 48V/54V DC busbars reduces current 4.5x and slashes I^2R busbar resistive heat by over 20x.",
                    "Steady load is benign compared to synchronous dI/dt transients. In distributed training, all 72 GPUs sit idle (~250 W) waiting on an NCCL All-Reduce barrier and then launch dense Tensor Core GEMMs (~1,200 W) simultaneously—creating a +68.4 kW load step in under 80 microseconds (followed by equally sharp load dumps at checkpoints).",
                    "Utility transformers and AC-DC rectifier loops respond in milliseconds; unbuffered 80 us current draws collapse busbar voltage below Under-Voltage Lockout (UVLO) thresholds and crash the rack. Modern power shelves parallel hybrid Lithium BBU and supercapacitor banks with GPU firmware slew-rate pacing to smooth square-wave bursts into grid-safe ramps."
                ]
            },
            {
                "gistEn": "Capturing 88% of 122.4 kW across an 11.5 C delta requires 134.5 L/min coolant flow kept strictly at least 3 C above ambient dew point.",
                "parasEn": [
                    "Air cooling hits a physical wall around 25-35 kW per rack while burning 15%+ overhead on high-RPM fans. Because water carries over 3,500x the volumetric heat capacity of air, 120 kW racks rely on Direct-to-Chip single-phase cold plates capturing liquid_capture_ratio = 88% (107.71 kW) directly off GPU, CPU, and switch packages while rear-door heat exchangers absorb the remaining 12%, pushing facility PUE down to 1.08-1.12.",
                    "From first-principles steady-state thermodynamics Q = m_dot * Cp * dT (with Cp = 4.184 kJ/(kg*C) and coolant_delta_t_c = 11.5 C, e.g., 32.0 C supply to 43.5 C return enabling compressor-free dry-cooler rejection), each rack requires V_dot = [(122.4 * 0.88) / (4.184 * 11.5)] * 60 = 134.5 L/min of verified secondary flow.",
                    "The non-negotiable operational guardrail is dew-point tracking: if chilled supply water ever drops below room air dew point, moisture condenses on manifolds and drips onto live 54V busbars. CDU PLCs continuously read hall humidity sensors and modulate three-way mixing valves to enforce T_supply >= T_dew_point + 3.0 C."
                ]
            },
            {
                "gistEn": "Correlating CMIS Pre-FEC bit-error trends and manifold pressure differentials enables zero-downtime optical and thermal self-healing.",
                "parasEn": [
                    "In gigawatt AI factories, physical hardware cannot remain an opaque black box below Kubernetes. Optical engines and ELSFP lasers continuously expose laser bias current, Rx optical power (dBm), and Pre-FEC Bit Error Rate (BER) via CMIS telemetry registers.",
                    "When a fiber connector degrades, Pre-FEC BER climbs gradually from 1e-9 past 1e-5 hours before Reed-Solomon FEC saturates into an unrecoverable Link Down. The control plane detects this pre-failure signature, waits for the next training step boundary, and commands the upstream OCS to pivot onto a spare optical lane in 12 ms—preventing a cluster-wide collective abort.",
                    "Similarly, correlating per-GPU NVML thermal margin against cold-plate differential pressure distinguishes micro-channel fouling from ambient drift: if a single clogged cold plate pushes one GPU into 84 C clock throttling (dragging 10,000 synchronous ranks down by 18%), the orchestrator cordons the blade and swaps in a hot spare at the next async checkpoint."
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 10.08 kW CPO power reduction, 68.4 kW dI/dt step, and 134.5 L/min cold-plate flow equation.",
                "parasEn": [
                    "Running dist/labs/frontier-systems-cloud/frontier_systems_lab.py with standard Python 3 recomputes every physical constant in this chapter with zero external dependencies and validates exact SHA-256 bindings against validation.json.",
                    "Across optical_ports_per_rack = 576 ports at 1.6T, migrating from 24.0 W pluggable DSP transceivers (13.824 kW) to 6.5 W CPO engines (3.744 kW) confirms saved_optical_kw = 10.08 kW (3.69x efficiency) alongside ocs_reconfig_ms = 12.0 ms circuit failover.",
                    "On the electromechanical side, 72 GPUs stepping 950 W each produce transient_step_kw = 68.4 kW, while 88% liquid capture of a 122.4 kW rack at dT = 11.5 C yields required_coolant_flow_lpm = 134.5 L/min."
                ]
            },
            {
                "gistEn": "Prevent fiber-fuse burnouts, enforce top-mounted power shelves with dripless UQDs, and damp sub-2 Hz step harmonics across the grid.",
                "parasEn": [
                    "Three physical engineering rules govern production deployment. First, high-power continuous-wave ELSFP fibers are susceptible to Fiber Fuse carbonization if even a 5-micron dust particle contaminates a ferrule; internal CPO fiber harnesses remain factory-sealed while technicians touch only shuttered blind-mate ELSFP cages.",
                    "Second, enforce strict gravity separation ('power on top, manifolds below') paired with positive-pressure dripless Universal Quick Disconnects (UQDs) and per-tray leak-sensing ropes wired directly to millisecond 54V eFuses and solenoid shutoff valves.",
                    "Third, mitigate sub-2 Hz grid harmonics: when thousands of GPUs execute 0.5-2.0 Hz training steps in lockstep, multi-megawatt power oscillations can excite mechanical governor resonance in campus diesel generators—requiring microsecond cross-job phase jittering and shelf-level energy buffering."
                ]
            }
        ]
    },
    "sched-ext-hugepages": {
        "titleEn": "Programmable Kernel Scheduling & HugePage Memory: Linux sched_ext (BPF), 2 MiB/1 GiB HugeTLB & THP Compaction Stall Mitigation",
        "dirTitleEn": "sched_ext BPF & HugePage Memory",
        "subtitleEn": "Why does a 128 GiB in-memory engine burn 20% CPU without touching swap while suffering 42 ms P999 spikes—and how do pre-reserved HugeTLB pools and Linux sched_ext L3-aware BPF schedulers fix both?",
        "summaryEn": "Mapping a 128 GiB memory pool with default 4 KiB pages requires 33,554,432 page-table entries while a 2,048-entry Second-Level TLB (STLB) covers just 8.0 MiB, forcing constant 4-level hardware page walks (24 memory accesses under KVM 2D EPT). Naively enabling global Transparent HugePages (THP=always) triggers synchronous Direct Memory Compaction once RAM fragments, freezing request threads for 42.0 ms at P999. Pre-allocating 2 MiB/1 GiB hugetlbfs pools (with THP=madvise for general heaps) expands STLB reach 512x to 4,096 MiB and cuts P999 allocation stalls 233.3x to 0.18 ms. On the compute side, Linux 6.12+ sched_ext (scx) lets teams hot-load verified eBPF schedulers with per-LLC (L3 cache domain) Dispatch Queues (DSQs)—accelerating wakeup locality 7.75x (18.6 us -> 2.4 us) while a kernel watchdog automatically falls back to mainline EEVDF if any task starves.",
        "keyMetricsEn": [
            ["128 GiB Page Count Collapse", "33,554,432 (4K) -> 65,536 (2M) -> 128 (1G)", "2048-entry STLB reach jumps 8 MiB -> 4,096 MiB (512x)"],
            ["P999 Memory Allocation Tail", "42.0 ms (THP=always compaction) -> 0.18 ms (HugeTLB)", "233.3x P999 tail-latency reduction; 0 swap scan"],
            ["sched_ext Per-LLC DSQ Locality", "18.6 us (cross-CCD migration) -> 2.4 us (LLC-local)", "7.75x faster wakeup dispatch on multi-chiplet CPUs"],
            ["Kernel Watchdog Safety Net", "eBPF Verifier + 30s scx_watchdog starvation guard", "Atomic zero-reboot fallback to mainline EEVDF"]
        ],
        "analogyEn": [
            "Analogy: Wrist Cheat-Sheets vs Whole-Floor Suite Numbers, Rush-Hour Evictions, and Campus-Local Dispatchers",
            "Using 4 KiB pages for 128 GiB of RAM is like numbering 33.5 million tiny cubicles individually while giving the courier a 2,048-line wrist cheat-sheet (STLB covering 8 MiB)—every delivery stalls to flip through a four-volume directory (4-level page walk). Global THP=always is like halting rush-hour deliveries to forcibly evict and relocate 512 scattered tenants so one newcomer gets a contiguous suite (42 ms stall). Pre-reserved HugeTLB assigns whole-floor 2 MiB or 1 GiB suites up front so the same wrist sheet covers 4 GiB+. Meanwhile, sched_ext stations a custom BPF dispatcher inside each building cluster (L3 cache CCD) so warmed-up workers stay near their tools, backed by a kernel supervisor who immediately restores standard rules if any worker waits too long."
        ],
        "flowStepsEn": [
            ["① PMD/PUD HugeTLB Short-Circuit", "Terminate page walks at 2 MiB (PMD) or 1 GiB (PUD) entries", "Expands STLB reach 512.0x; saves ~2 GiB struct page tax"],
            ["② Ban Global THP=always Stalls", "Use static hugetlbfs for core pools and THP=madvise elsewhere", "Eliminates 42.0 ms synchronous compaction spikes (233.3x)"],
            ["③ Hot-Load BPF sched_ext", "Implement struct sched_ext_ops in BPF without kernel reboots", "Custom domain scheduling across hundreds of cores in ms"],
            ["④ Per-LLC DSQs & Watchdog", "Partition Dispatch Queues by L3 cache domain + 30s watchdog", "7.75x wakeup locality gain with guaranteed EEVDF fallback"]
        ],
        "sectionTitlesEn": [
            "1. The 4-Level Page-Walk Tax: Why 128 GiB Working Sets Thrash the STLB",
            "2. 2 MiB / 1 GiB HugeTLB Hardware Short-Circuiting & HVO Metadata Savings",
            "3. The THP=always Synchronous Direct-Compaction Trap & madvise Governance",
            "4. General-Purpose Scheduler Tradeoffs & the Linux 6.12 sched_ext (BPF) Breakthrough",
            "5. Topology-Aware Dispatch Queues (DSQs): Isolating Noisy Neighbors per L3 LLC",
            "6. Kernel Watchdog Safety Guarantees: Automatic Starvation Fallback to Mainline EEVDF",
            "7. Deterministic Verification Lab: Auditing 512x TLB Reach, THP Tails & LLC Dispatch",
            "8. Production Guardrails: Stranded HugeTLB OOMs, NUMA Misalignment & System Quotas"
        ],
        "sectionTakeawaysEn": [
            "A 2,048-entry STLB covers only 8 MiB with 4 KiB pages; random pointer-chasing across 128 GiB spends 15-25% of CPU cycles in 4-level page walks.",
            "Setting the PMD/PUD huge-page bit expands STLB reach 512x (4 GiB) or maps 128 GiB in 128 entries, while HVO reclaims ~2 GiB of struct page overhead.",
            "On fragmented hosts, THP=always blocks foreground threads to migrate 4 KiB pages and shoot down TLBs (42 ms P999); hugetlbfs + madvise drops P999 to 0.18 ms.",
            "Mainline Linux 6.12+ sched_ext exposes struct sched_ext_ops to verified BPF programs, decoupling workload-specific policies from multi-year kernel release cycles.",
            "Grouping cores into per-LLC Dispatch Queues keeps RPC/inference threads warm inside their L3 chiplet domain, cutting wakeup dispatch cost 7.75x.",
            "If a buggy BPF scheduler forgets to drain a queue, scx_watchdog detects runnable task starvation and atomically reverts all tasks to EEVDF with zero downtime.",
            "Python 3 stdlib verification reproduces the 33.55M -> 65.5K -> 128 page collapse, 512x TLB gain, 233.3x stall reduction, and 7.75x LLC dispatch speedup.",
            "Size static HugeTLB pools strictly to container hugepages-2Mi limits, balance allocations symmetrically per NUMA node, and reserve guaranteed bandwidth for kubelet/BGP/SSH."
        ],
        "termsEn": [
            ["STLB & 4-Level Page Walk", "二级快表与四级页表遍历", "Hardware translation cache mapping virtual to physical pages; misses traverse PGD->PUD->PMD->PTE in RAM (magnifying to 24 memory reads under virtualized 2D EPT)."],
            ["HugeTLB (2 MiB / 1 GiB)", "静态预留大页与巨页池", "Pre-allocated non-swappable contiguous physical pages terminated at PMD (2 MiB) or PUD (1 GiB) levels, expanding TLB reach 512x+ with zero compaction stalls."],
            ["THP Direct Compaction", "透明大页同步内存规整", "Latency-destroying foreground kernel path under THP=always that freezes user threads to defragment and relocate 512 scattered 4 KiB pages on page fault."],
            ["sched_ext (scx)", "BPF 可编程扩展调度类", "Linux 6.12+ scheduler class allowing verified eBPF programs to dynamically customize CPU selection, queuing, and preemption policies in production."],
            ["Per-LLC DSQ (Dispatch Queue)", "末级缓存域派发队列", "Custom sched_ext work-stealing queue scoped to a physical L3 cache chiplet (CCD) so waking threads stay inside warm cache domains instead of bouncing across sockets."]
        ],
        "interviewPitchEn": {
            "questionEn": "A 128 GiB low-latency vector/KV server on a multi-chiplet CPU burns 20% CPU with zero disk swap and suffers 42 ms P999 latency spikes every few minutes. Diagnose both root causes and design a remediation using HugeTLB and Linux sched_ext.",
            "pitchEn": "The 20% CPU tax is STLB thrashing: 128 GiB in 4 KiB pages spans 33.55 million PTEs, whereas a 2,048-entry STLB covers only 8.0 MiB, forcing 4-level RAM page walks on nearly every random pointer dereference. The 42 ms P999 spikes come from global Transparent HugePages (THP=always): once host RAM fragments after days of uptime, page faults synchronously invoke Direct Memory Compaction in the request thread, migrating pages and firing all-core TLB shootdown IPIs. We fix memory by pre-reserving 2 MiB/1 GiB hugetlbfs pools for the 128 GiB arena (expanding STLB reach 512x to 4 GiB+ and dropping P999 to 0.18 ms) while setting general heaps to THP=madvise. Then we load a Linux 6.12+ sched_ext BPF scheduler partitioning cores into per-LLC (L3 cache domain) Dispatch Queues—keeping waking RPC threads inside warm L3 chiplets (cutting dispatch/refill cost 7.75x from 18.6 us to 2.4 us) while isolating background compaction threads to low-priority scavenger tiers.",
            "pitfallsEn": "Never over-reserve static HugeTLB beyond exact Pod hugepages-2Mi requests—idle static huge pages cannot be borrowed by 4 KiB containers or page cache and trigger false host OOMs. Always allocate huge pages symmetrically across NUMA nodes with MPOL_BIND, and guarantee baseline CPU bandwidth to kubelet, BGP daemons, and SSH inside custom sched_ext policies (relying on scx_watchdog as the ultimate safety net).",
            "followUpEn": "Why do 2 MiB huge pages inside both guest and host cut worst-case page-walk memory references even more dramatically under KVM virtualization than on bare metal?"
        },
        "sectionsEn": [
            {
                "gistEn": "Mapping 128 GiB in 4 KiB pages creates 33.55 million PTEs that overwhelm an 8 MiB STLB reach, burning up to 25% CPU in 4-level page walks.",
                "parasEn": [
                    "Modern HNSW vector engines, host-DRAM LLM KV pools, and OLTP buffer caches routinely hold working_set_gib = 128 GiB or more per process. Under Linux's default 4 KiB page granularity, 128 GiB spans pages_4k = 33,554,432 physical pages and consumes over 256 MiB of page-table metadata alone.",
                    "Every virtual-to-physical translation checks the CPU's on-die Translation Lookaside Buffer (TLB). Because sub-nanosecond associative SRAM is physically constrained, a typical server core's Second-Level TLB (STLB) holds roughly stlb_entries = 2,048 entries—covering only 2,048 * 4 KiB = 8.0 MiB of hot memory!",
                    "Across a 128 GiB pointer-chasing workload, over 99.9% of accesses miss the STLB, invoking the hardware Page-Table Walker to traverse PGD -> PUD -> PMD -> PTE across four serial memory lookups (ballooning to (4+1)*4 + 4 = 24 lookups under virtualized 2D EPT) and burning 15-25% of total CPU cycles on address translation alone."
                ]
            },
            {
                "gistEn": "2 MiB PMD and 1 GiB PUD HugeTLB pages short-circuit page-table levels, expanding STLB reach 512x while cutting struct page metadata.",
                "parasEn": [
                    "Hardware page tables eliminate deep walks via page-size short-circuiting. Setting the huge-page flag in the third-level PMD terminates translation one level early and treats the low 21 bits as an offset into a contiguous 2 MiB page—expanding the same 2,048-entry STLB reach 512.0x from 8.0 MiB to 4,096.0 MiB (4 GiB). Pre-allocating second-level PUD 1 GiB pages collapses all 128 GiB into just 128 entries for near-zero TLB misses.",
                    "Explicit hugetlbfs / MAP_HUGETLB pools deliver two extra systems wins: first, HugeTLB pages are pinned outside Swap and kswapd LRU reclamation scans, and Linux HugeTLB Vmemmap Optimization (HVO) folds redundant struct page arrays to reclaim nearly 2 GiB of kernel RAM per 128 GiB pool.",
                    "Second, contiguous 1 GiB physical pages shrink RDMA NIC Memory Translation Tables (MTTs) and io_uring IOMMU mappings by 262,144x, eliminating PCIe NIC-side address-translation cache thrashing."
                ]
            },
            {
                "gistEn": "Global THP=always triggers 42 ms foreground memory-compaction spikes once RAM fragments; production systems pair static hugetlbfs with THP=madvise.",
                "parasEn": [
                    "Nearly every low-latency database manual warns operators against global Transparent HugePages (THP=always) because of runtime physical memory fragmentation. On a freshly booted server, free RAM is contiguous; weeks later, page cache and socket buffers fragment free memory into scattered 4 KiB holes.",
                    "When a foreground request faults under THP=always, the kernel synchronously runs Direct Memory Compaction inside the user thread—locking and copying hundreds of live 4 KiB pages to evacuate a 2 MiB aligned slab and broadcasting inter-processor TLB shootdown interrupts. A steady 0.18 ms tail explodes to thp_always_compaction_p999_ms = 42.0 ms while sparse small allocations bloat RSS.",
                    "The production golden rule separates arenas cleanly: bind large deterministic pools to boot-reserved hugetlbfs (0.18 ms P999, 233.3x calmer), and configure host defaults to THP=madvise with defrag=defer+madvise so only explicit MADV_HUGEPAGE arenas opt in and gracefully fall back to 4 KiB without blocking when fragmented."
                ]
            },
            {
                "gistEn": "Mainline Linux 6.12+ sched_ext lets teams hot-load verified eBPF CPU schedulers without kernel recompiles or host reboots.",
                "parasEn": [
                    "Linux's default general-purpose scheduler (EEVDF, replacing CFS in 6.6+) must balance fairness from embedded watches to 256-core servers, making workload-specific heuristics notoriously slow to upstream. Yet modern multi-chiplet processors—packing 8 to 16 distinct L3 Last-Level Cache (LLC / CCD) domains per socket with 3-5x cross-chiplet latency penalties—demand domain-specific placement.",
                    "Merged in Linux 6.12, sched_ext (scx) introduces an extensible SCHED_EXT class driven entirely by eBPF struct_ops callbacks (select_cpu, enqueue, dispatch, running, stopping).",
                    "Infrastructure teams can deploy, A/B test, or roll back a 400-line C/BPF scheduler tailored to inference workers or microservice meshes in milliseconds on live production hosts with zero process restarts."
                ]
            },
            {
                "gistEn": "Partitioning Dispatch Queues (DSQs) per L3 cache domain cuts thread wakeup and cache-refill latency 7.75x while isolating batch scavengers.",
                "parasEn": [
                    "The core primitive in sched_ext is the Dispatch Queue (DSQ). Beyond per-CPU local queues (SCX_DSQ_LOCAL) and SCX_DSQ_GLOBAL, a BPF scheduler can instantiate topology-scoped DSQs—most notably one shared work-stealing DSQ per physical L3 cache chiplet (as in scx_layered and scx_lavd).",
                    "Under generic load balancing, an RPC thread waking after a brief 40 us io_uring wait is frequently migrated to an idle core on a distant CCD, invalidating megabytes of warm L2/L3 instruction and session state and costing cfs_cross_ccd_migrate_us = 18.6 us.",
                    "Scoping high-priority interactive tiers to their home LLC DSQ while confining telemetry compression to low-priority scavenger cores drops wakeup dispatch and warm-cache execution overhead to scx_llc_dsq_dispatch_us = 2.4 us (a 7.75x locality speedup, trimming P99 service tail latency by 30-45%)."
                ]
            },
            {
                "gistEn": "The eBPF verifier and kernel scx_watchdog guarantee bounded callbacks and automatic zero-downtime fallback to EEVDF on task starvation.",
                "parasEn": [
                    "Handing kernel CPU dispatch to dynamically loaded code raises an obvious operational fear: could a buggy policy forget to drain a custom DSQ, starve sshd, and brick thousands of remote servers?",
                    "sched_ext enforces two unbypassable kernel C guardrails. First, the static eBPF Verifier proves loop termination and memory safety before registration so callbacks cannot trigger a Kernel Panic.",
                    "Second, the kernel-resident scx_watchdog continuously monitors every runnable task: if any runnable thread goes undispatched past the configured timeout (default 30 s, tunable down to seconds), the kernel atomically unloads the BPF scheduler, returns every task seamlessly to mainline EEVDF, and logs the offending callback trace to sysfs and dmesg."
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 512x STLB expansion, 233.3x THP tail reduction, and 7.75x sched_ext LLC dispatch speedup.",
                "parasEn": [
                    "Executing dist/labs/frontier-systems-cloud/frontier_systems_lab.py verifies the exact page-table and scheduling ledgers across a 128 GiB working set using pure Python 3 stdlib.",
                    "The script confirms pages_4k = 33,554,432 collapsing to pages_2m = 65,536 and pages_1g = 128, expanding a 2,048-entry STLB reach from 8.0 MiB to 4,096.0 MiB (tlb_reach_expansion_x = 512.0).",
                    "It simultaneously verifies thp_compaction_stall_reduction_x = 233.3 (42.0 ms -> 0.18 ms P999) and scx_llc_dispatch_speedup_x = 7.75 (18.6 us -> 2.4 us)."
                ]
            },
            {
                "gistEn": "Prevent stranded HugeTLB host OOMs, allocate huge pages symmetrically per NUMA node, and reserve guaranteed control-plane CPU floors.",
                "parasEn": [
                    "Three operational pitfalls must be guarded against in production. First, static HugeTLB pages are strictly dedicated: over-reserving 108 GiB on a 128 GiB host leaves under 20 GiB for standard 4 KiB containers and page cache even when the HugeTLB app is idle, triggering false OOM kills—always size pools strictly to Kubernetes hugepages-2Mi limits.",
                    "Second, avoid cross-NUMA huge-page placement: reserving all huge pages on Node 0 while running threads on Node 1 achieves 99.9% TLB hits yet pays a 2x cross-socket UPI latency penalty on every access; pre-allocate symmetrically via /sys/devices/system/node/node*/hugepages/ with MPOL_BIND.",
                    "Third, every custom layered sched_ext policy must carve out a guaranteed minimum CPU bandwidth tier for kubelet, BGP routing daemons (BIRD/FRR), sshd, and ksoftirqd so interactive traffic spikes never starve node health heartbeats."
                ]
            }
        ]
    },
    "serverless-wal-pageserver": {
        "titleEn": "Disaggregated Storage-Compute Databases: WAL-is-the-Database, Multi-Tenant Pageserver Materialization & Copy-on-Write Branching",
        "dirTitleEn": "Serverless WAL & Pageserver DB",
        "subtitleEn": "How do Aurora and Neon eliminate 8 KiB dirty-page flushes, scale idle Postgres compute to zero, and fork a 2.4 TiB production database into 50 isolated CI/Agent branches in 14 milliseconds?",
        "summaryEn": "Running monolithic shared-nothing Postgres on cloud block volumes incurs severe write amplification: a 128-byte row update triggers 8,192-byte torn-page Full-Page Writes (FPW) plus background 8,192-byte dirty-page checkpoint flushes replicated 3x across the network. Next-generation disaggregated engines (pioneered by Aurora and open-sourced into multi-tenant tiers by Neon) enforce 'The Log is the Database': stateless compute nodes strip out dirty-page checkpointing entirely and stream only 128-byte redo WAL records to a 3-way Paxos/Raft Safekeeper quorum (a 64.0x write-network reduction). Downstream Pageservers index immutable Image and Delta layers in S3 object storage by LSN to materialize GetPage@LSN requests on demand—enabling scale-to-zero compute with Local File Cache (LFC) warmups and 14 ms O(1) copy-on-write database branching that saves 97.99% storage across 50 concurrent CI/Agent sandboxes.",
        "keyMetricsEn": [
            ["Network Write Amplification", "8,192 B dirty page (+FPW) -> 128 B WAL quorum", "64.0x less write network bandwidth"],
            ["O(1) Database Branching Speed", "2.4 TiB production DB forked in 14.0 ms", "Metadata LSN pointer clone; 0 bytes copied"],
            ["50-Branch CI/Agent Storage", "122,400 GiB (full clones) -> 2,448 GiB (CoW LSN)", "97.99% total storage cost reduction"],
            ["Scale-to-Zero Compute Resume", "~350 ms microVM wake + local NVMe LFC prefetch", "$0 idle compute bill during off-hours"]
        ],
        "analogyEn": [
            "Analogy: Photocopying the Whole Ledger vs Sending 128-Byte Telegrams to Notaries and a Time-Machine Print Shop",
            "A traditional cloud database is like photocopying and mailing an entire 8,192-byte ledger page every time you update a 128-byte line item. Disaggregated storage-compute treats the telegram stream itself as the source of truth: stateless front-desk clerks (compute nodes) wire 128-byte change telegrams to three cross-zone notaries (Safekeepers) and toss evicted dirty pages straight into the bin without writing them back. Behind the notaries, a time-machine print shop (Pageserver) archives baseline snapshots (Image Layers) and change stickers (Delta Layers) by telegram number (LSN): it reconstructs any page as of any historical LSN in sub-milliseconds, and opening 50 isolated test branches takes just writing a 14 ms note—'fork from telegram #8800'—without photocopying a single volume."
        ],
        "flowStepsEn": [
            ["① Stateless Compute Node", "Excise checkpointer & FPW; evict committed dirty pages cleanly", "Emits pure 128 B WAL records (64.0x write reduction)"],
            ["② Paxos/Raft Safekeepers", "3-AZ NVMe quorum persists WAL and advances commit_lsn", "Zero data loss before streaming tail to storage"],
            ["③ Layered LSN Pageserver", "Organize S3 slabs into baseline Image + incremental Delta layers", "Replays page-level redo on GetPage@LSN RPCs"],
            ["④ 14 ms CoW Branching + LFC", "Fork child timelines at ancestor_lsn; cache hot blocks on NVMe", "Saves 97.99% across 50 forks + smooth scale-to-zero"]
        ],
        "sectionTitlesEn": [
            "1. Monolithic Cloud DB Write Amplification: Full-Page Writes & Dirty-Page Flushes",
            "2. The Log-is-the-Database Contract: Stateless Compute & Paxos Safekeeper Quorums",
            "3. Multi-Version Pageserver Internals: Image Layers, Delta Layers & GetPage@LSN",
            "4. Instant Copy-on-Write Database Branching: Forking 2.4 TiB in 14 Milliseconds",
            "5. Scale-to-Zero Cold Starts & Local File Cache (LFC) Working-Set Preservation",
            "6. Consistency Boundaries: Single-Writer Timelines, LSN Read-Your-Writes & GC Horizons",
            "7. Deterministic Verification Lab: Auditing 64x Write Reduction & 50-Branch Storage",
            "8. Production Guardrails: Long-Delta Read Avalanches, Orphan Branches & Connection Storms"
        ],
        "sectionTakeawaysEn": [
            "Mounting vanilla Postgres on cloud block storage multiplies a 128 B row edit into 8 KiB FPW logs plus 8 KiB checkpoint flushes replicated 3x.",
            "Stateless compute nodes discard committed dirty pages from RAM without writing back, streaming only 128 B WAL records to a 3-way Safekeeper quorum (64x reduction).",
            "Pageservers store 2D (Key-Range x LSN-Range) immutable Image and Delta layers backed by S3, reconstructing exact 8 KiB pages on GetPage@LSN.",
            "Recording an ancestor_timeline_id and ancestor_lsn forks a 2.4 TiB database in 14 ms, cutting 50-branch CI/Agent storage from 122.4 TiB to 2.45 TiB (-97.99%).",
            "Host-local NVMe Local File Caches (LFC) and working-set prefetch manifests shield scale-to-zero wakeups from remote RPC page-miss storms.",
            "Read replicas subscribe directly to the Safekeeper WAL stream with zero disk duplication, enforcing causal Read-Your-Writes via session commit_lsn fences.",
            "Python 3 stdlib verification confirms the 64.0x write-network compression and 97.99% multi-branch storage savings.",
            "Throttle ingestion when L0 Delta compaction lags, enforce 24-72h TTLs on ephemeral branches so GC horizons advance, and front endpoints with transaction connection pools."
        ],
        "termsEn": [
            ["The Log is the Database", "日志即数据库范式", "Storage-compute disaggregation invariant where redo WAL records are the sole durability payload emitted by compute, and 8 KiB data pages are materialized downstream."],
            ["Safekeeper Quorum", "日志安全守卫仲裁组", "Lightweight 3-to-5-node Paxos/Raft service on fast local NVMe that durably commits WAL records across availability zones before Pageserver S3 archival."],
            ["Pageserver (Image & Delta Layers)", "多版本分层页服务器", "Multi-tenant storage engine indexing immutable baseline page snapshots (Image Layers) and WAL redo slices (Delta Layers) by key and LSN over object storage."],
            ["Copy-on-Write LSN Branching", "毫秒级写时复制数据库分支", "O(1) metadata operation creating an isolated writable database timeline anchored at a parent ancestor_lsn without copying underlying S3 data blocks."],
            ["LFC (Local File Cache)", "计算侧本地文件页缓存", "Multi-tens-of-gigabytes NVMe cache on the stateless compute host storing materialized clean pages beyond RAM shared_buffers to hide network GetPage@LSN latency."]
        ],
        "interviewPitchEn": {
            "questionEn": "Explain how a disaggregated serverless Postgres engine (Aurora/Neon architecture) safely discards dirty buffer pages without flushing them to disk, and how it forks a 2.4 TiB production database into 50 writable CI sandboxes in 14 ms.",
            "pitchEn": "Traditional Postgres writes twice: WAL logs (bloated by 8 KiB Full-Page Writes against torn pages) plus background 8 KiB dirty-page checkpoint flushes. Under 'The Log is the Database,' we excise checkpointing and FPW from the stateless compute node: transactions stream compact 128 B redo WAL records to a 3-AZ Paxos/Raft Safekeeper quorum (a 64.0x write-network reduction). Once a dirty page's latest LSN is committed on Safekeepers, compute simply drops the page on eviction—because any future cache miss issues GetPage@LSN(Rel, Block, LSN) to the multi-tenant Pageserver. The Pageserver maintains 2D immutable Image Layers (materialized 8 KiB snapshots) and Delta Layers (WAL redo slices) backed by S3. Because historical layers are never overwritten in place, creating a writable branch of a 2.4 TiB database writes only a child timeline metadata pointer (ancestor_lsn) in 14 ms: reads <= ancestor_lsn fall through to shared parent layers while branch writes append to isolated child Delta layers—cutting 50-branch storage from 122,400 GiB to 2,448 GiB (97.99% saved).",
            "pitfallsEn": "Watch three production failure modes: (1) heavy bulk COPY ingestion outrunning Delta->Image compaction turns GetPage@LSN into a 100-delta replay read avalanche unless write backpressure throttles WAL senders; (2) forgotten long-lived dev branches pin the parent's gc_horizon_lsn and bloat S3 bills unless enforced TTLs expire ephemeral forks; and (3) scale-to-zero wakeups require an SNI transaction pooler plus NVMe Local File Cache (LFC) working-set prefetching.",
            "followUpEn": "How do you guarantee strict Read-Your-Writes causal consistency when routing a client's SELECT query to a stateless read replica immediately after a primary COMMIT?"
        },
        "sectionsEn": [
            {
                "gistEn": "Monolithic Postgres on network block volumes suffers 64x+ write amplification from 8 KiB Full-Page Writes and dirty-page checkpoint flushes.",
                "parasEn": [
                    "Simply mounting a monolithic PostgreSQL or MySQL container onto a network block volume (such as EBS) chains together three layers of write amplification. Consider updating a single integer counter whose logical redo delta is row_wal_record_bytes = 128 B: first, to guard against half-written torn pages on crash, the first modification to any 8 KiB page after a checkpoint logs an entire 8,192-byte Full-Page Write (FPW) into WAL.",
                    "Second, the background checkpointer periodically flushes the entire dirty_page_flush_bytes = 8,192 B buffer page across the network to block storage, which then replicates every 8 KiB write three ways across storage replicas.",
                    "Elasticity suffers equally: crash recovery replays long WAL tails single-threaded on restart, read replicas duplicate full terabyte block volumes or contend on shared block locks, and cloning 50 isolated terabyte environments for CI pipelines or coding agents takes hours and multiplies storage costs 50x."
                ]
            },
            {
                "gistEn": "Stateless compute nodes strip out dirty-page checkpointing and commit pure 128 B WAL records to a 3-AZ Paxos Safekeeper quorum (64x write reduction).",
                "parasEn": [
                    "Pioneered by Amazon Aurora and generalized across multi-tenant cloud object storage by Neon, the foundational contract states: 'The Log is the Database'—data pages are merely materialized caches of the redo log at a specific Log Sequence Number (LSN).",
                    "Compute nodes undergo radical surgery: background dirty-page flushing and Full-Page Writes are completely removed. Whenever shared_buffers evicts a modified page whose modifying LSN has already been durably acknowledged, compute drops the page from memory with zero disk writeback—cutting network write payloads 64.0x (8,192 B -> 128 B).",
                    "Durability lives in a 3-to-5-node cross-AZ Safekeeper quorum running bespoke Paxos/Raft on fast local NVMe. Once a majority confirms commit_lsn, the transaction commits to the client; Safekeepers stream committed WAL tails to Pageservers and truncate local NVMe segments as soon as S3 archival completes."
                ]
            },
            {
                "gistEn": "Pageservers index immutable Image and Delta layers across Key and LSN dimensions in S3 to materialize exact 8 KiB pages on GetPage@LSN.",
                "parasEn": [
                    "When a stateless compute node misses in local cache, its storage manager replaces POSIX pread() with a time-indexed RPC to the multi-tenant Pageserver: GetPage@LSN(RelTag, BlockNum, Request_LSN)—asking for that exact 8 KiB block materialized up to Request_LSN.",
                    "Internally, the Pageserver organizes storage as a 2D (Key-Range x LSN-Range) immutable LSM tree with two layer types: Delta Layers storing ordered WAL redo records over an LSN window, and Image Layers created by background compaction materializing full 8 KiB page snapshots at periodic LSN horizons.",
                    "Servicing GetPage@LSN fetches the nearest preceding Image Layer baseline block and applies a handful of in-memory/NVMe Delta redo operators in microseconds, while flushing immutable layer slabs asynchronously to 11-nines S3 object storage."
                ]
            },
            {
                "gistEn": "O(1) LSN metadata pointers fork a 2.4 TiB production database in 14 ms, saving 97.99% storage across 50 concurrent CI or Agent sandboxes.",
                "parasEn": [
                    "Because Pageserver layers are immutable along the LSN axis inside the retention window, Copy-on-Write Database Branching emerges almost for free—just like `git branch` writing a 41-byte commit pointer. Forking a prod_db_gib = 2,400.0 GiB production database creates a child Timeline recording (ancestor_timeline_id, ancestor_lsn) in branch_fork_latency_ms = 14.0 ms with zero byte copying.",
                    "The child branch spins up an independent stateless compute endpoint: reads of untouched blocks fall through to shared parent layers <= ancestor_lsn, while child DDL/DML writes append strictly to isolated child Delta layers.",
                    "Across ci_branches = 50 concurrent pull-request or coding-agent sandboxes writing branch_delta_gib = 0.96 GiB each, physical cloning would demand 122,400.0 GiB (122.4 TiB), whereas LSN branching consumes just 2,448.0 GiB—saving storage_saved_pct = 97.99% while enabling instant 1-second teardown and rollback."
                ]
            },
            {
                "gistEn": "Scale-to-zero microVMs pair with host-NVMe Local File Caches (LFC) and working-set prefetching to eliminate post-wakeup latency cliffs.",
                "parasEn": [
                    "Decoupled stateless compute unlocks true Serverless Scale-to-Zero: after 5 minutes of inactivity on dev or long-tail tenant databases, the control plane suspends the compute microVM so the tenant pays $0 for compute and pennies for cold S3 slabs. When a new SQL connection arrives, an SNI proxy holds the TCP handshake while waking compute in ~350 ms.",
                    "To prevent sub-millisecond Pageserver RPCs (0.45 ms vs 0.02 ms local RAM) from slowing complex analytical joins, compute hosts allocate a secondary Local File Cache (LFC) on host PCIe Gen5 NVMe sized 8-16x larger than RAM shared_buffers to cache materialized clean (Rel, Block, LSN) pages.",
                    "Recording a compact Working-Set Manifest of hot B-tree internal nodes before suspension lets waking instances asynchronously batch-prefetch their hot set into LFC within milliseconds of startup."
                ]
            },
            {
                "gistEn": "Stateless read replicas tail Safekeeper WAL streams for zero-storage horizontal read scaling while child branches pin parent GC horizons.",
                "parasEn": [
                    "Within a single Timeline, write concurrency remains Single-Primary Writer plus elastic Stateless Read Replicas. Read replicas hold zero dedicated storage: they subscribe directly to the Safekeeper WAL broadcast to invalidate or update cached local pages, letting platforms spin up a dozen read nodes in seconds during reporting spikes.",
                    "Strict Read-Your-Writes causal consistency is enforced by carrying the primary's returned commit_lsn in the client session token so the router waits until the chosen read replica's replayed LSN reaches >= commit_lsn.",
                    "Meanwhile, Pageserver Garbage Collection (gc_horizon_lsn) must respect both the PITR window (e.g., 7 days) and active child branches: any live branch anchored at an old ancestor_lsn pins referenced parent layers against deletion, making automated branch TTLs mandatory."
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 64.0x write-network compression and 97.99% storage reduction across 50 2.4 TiB branches.",
                "parasEn": [
                    "Running dist/labs/frontier-systems-cloud/frontier_systems_lab.py deterministically validates both storage-compute equations using standard Python 3.",
                    "Comparing dirty_page_flush_bytes = 8,192 against row_wal_record_bytes = 128 confirms write_network_reduction_x = 64.0 across the compute-to-Safekeeper link.",
                    "Simulating 50 branches over a 2,400.0 GiB baseline with 0.96 GiB per-branch writes confirms full_clone_total_gib = 122,400.0 versus cow_lsn_branch_total_gib = 2,448.0 (storage_saved_pct = 97.99%)."
                ]
            },
            {
                "gistEn": "Apply L0 compaction write backpressure, enforce ephemeral branch TTLs to unblock GC, and front compute with transaction connection poolers.",
                "parasEn": [
                    "Three guardrails keep disaggregated databases healthy at scale. First, if bulk COPY ingestion floods L0 Delta Layers faster than background compaction folds them into Image Layers, GetPage@LSN degrades into replaying 100+ deltas; Pageservers must exert microsecond WAL backpressure whenever uncompacted L0 depth crosses watermarks.",
                    "Second, never leave forgotten test branches hanging for months: enforce default 24-72 hour TTL auto-expiration on non-production branches so parent gc_horizon_lsn advances smoothly and S3 bills stay flat.",
                    "Third, place a stateless transaction-level connection pooler (PgBouncer/Proxy) in front of every serverless endpoint so a 2,000-connection morning burst queues cleanly at the proxy instead of exhausting memory on a freshly woken compute microVM."
                ]
            }
        ]
    },
    "cilium-ebpf-cell-architecture": {
        "titleEn": "Sidecarless eBPF Service Mesh & Cell-Based Blast-Radius Isolation: Cilium Socket-LB, Maglev Hashing & Shuffle-Sharding Cells",
        "dirTitleEn": "Cilium eBPF Mesh & Shuffle Cells",
        "subtitleEn": "Why do 20,000 Kubernetes Services choke linear iptables while poison-pill requests take down all 3 Availability Zones—and how do Cilium Socket-LB, Maglev prime rings, and C(64,4) Shuffle Sharding stop both?",
        "summaryEn": "At 20,000 Kubernetes Services and 100,000 Pods, legacy kube-proxy iptables degrades into O(N) rule scans (38.0 us/packet) and multi-second full-table lock stalls while per-Pod Envoy sidecars burn 6-10 TiB of cluster RAM and add 4 loopback stack traversals per hop. Cilium eBPF Socket-LB intercepts connect()/sendmsg() syscalls at the cgroup boundary to rewrite Service VIPs directly to backend Pod IPs in O(1) (0.95 us, 40.0x faster) with zero per-packet DNAT/conntrack, paired with XDP Maglev consistent hashing (prime ring M=65,537 keeping >98.9% streaming connections intact on scaling) and sidecarless kernel WireGuard L4 mTLS. Above the cluster, Cell-Based Architecture and Shuffle Sharding assign each tenant a 4-worker virtual subset out of 64 workers—creating C(64,4) = 635,376 virtual cells that shrink poison-pill noisy-neighbor blast radius 39,711x (from 6.25% down to 0.000157%) without adding a single server.",
        "keyMetricsEn": [
            ["20,000-Service VIP Lookup", "38.0 us (O(N) iptables) -> 0.95 us (O(1) eBPF)", "40.0x faster lookup; zero per-packet DNAT"],
            ["XDP Maglev Consistent Ring", "Prime table M = 65,537 | >98.9% flow stability", "Prevents TCP RST avalanches during gateway scaling"],
            ["Sidecarless Mesh Footprint", "Kernel WireGuard L4 + on-demand node L7 proxy", "Eliminates >85% of per-Pod Envoy RAM & CPU tax"],
            ["C(64, 4) Shuffle Sharding", "635,376 virtual cells from 64 physical workers", "Blast radius 6.25% -> 0.000157% (39,711x isolation)"]
        ],
        "analogyEn": [
            "Analogy: Updating the Speed-Dial Before Calling, Fixed-Slot Roulette Wheels, and 635,376 Four-Key Safe Combinations",
            "kube-proxy iptables is like addressing every parcel to a virtual switchboard so highway tollbooths must flip through a 20,000-page binder to relabel every single packet en route; Cilium eBPF Socket-LB updates the destination number right inside your phone the instant you press Dial (connect syscall), so packets travel direct Pod-to-Pod with zero en-route relabeling. Sidecarless mesh replaces a private bodyguard living inside every apartment with building-wide encrypted basement corridors (kernel WireGuard). Finally, Shuffle Sharding takes 64 servers and, instead of locking tenants into 16 fixed four-server rooms (where one arsonist ruins 6.25% of tenants), hands every tenant a unique combination of 4 server keys—creating 635,376 virtual combinations so an attacker crashing all 4 of their servers shares that exact 4-key set with only 0.000157% of neighbors!"
        ],
        "flowStepsEn": [
            ["① Syscall-Entry Socket-LB", "Rewrite VIP -> Pod IP inside cgroup/connect4 before SYN", "0.95 us O(1) lookup (40x faster); zero packet NAT"],
            ["② XDP Maglev Prime Ring", "Hash 5-tuples into M=65,537 prime permutation table + DSR", "<1.1% connection disruption on node rollout"],
            ["③ Sidecarless Split Mesh", "Push SPIFFE mTLS & L4 policy to kernel WireGuard/eBPF", "Saves >85% mesh RAM; shares L7 Waypoints on demand"],
            ["④ Cells & C(64,4) Shuffling", "Seal control-plane Cells; assign 4-of-64 virtual shards", "39,711x noisy-neighbor shield with 10% retry budget"]
        ],
        "sectionTitlesEn": [
            "1. The 20,000-Service iptables Linear Death Spiral & Per-Pod Sidecar RAM Tax",
            "2. Cilium eBPF Socket-LB: Eliminating Virtual IP Packet NAT at connect() Entry",
            "3. XDP Maglev Consistent Hashing: Prime Lookup Rings for Zero-Reset Scaling",
            "4. Sidecarless Two-Tier Service Mesh: Kernel WireGuard L4 & On-Demand L7 Waypoints",
            "5. Why 3-AZ Clusters Still Suffer 100% Global Outages: Poison Pills & Sealed Cells",
            "6. Combinatorial Magic: Shuffle Sharding C(64,4) for 39,711x Blast-Radius Isolation",
            "7. Deterministic Verification Lab: Auditing 40x eBPF Lookups & 635,376 Virtual Cells",
            "8. Production Guardrails: Conntrack Map Pressure, Thin Cell Routers & Socket Termination"
        ],
        "sectionTakeawaysEn": [
            "At 20k Services, linear netfilter chains add 38 us per new flow and lock control planes during full-table restores, while 100k sidecars burn 6-10 TiB RAM.",
            "Intercepting cgroup/connect4 translates ClusterIP VIPs inside sockaddr_in before TCP builds SYN packets—achieving 0.95 us O(1) routing and native Pod-to-Pod TCP.",
            "Maglev fills an M=65,537 prime table via backend preference permutations, delivering O(1) XDP array lookups while keeping 98.9%+ flows stable across node churn.",
            "Moving mTLS and identity policy into kernel WireGuard/eBPF while sharing L7 proxies only where HTTP parsing is required cuts mesh overhead by over 85%.",
            "Multi-AZ topologies still share fate under global control-plane bugs or retrying poison-pill requests unless partitioned into sealed, independently staged Cells.",
            "Assigning 4-of-64 workers per tenant yields C(64,4) = 635,376 virtual cells, slashing full-overlap outage probability from 6.25% to 0.000157% (39,711x gain).",
            "Standard-library Python deterministically verifies the 40.0x eBPF lookup speedup and exact C(64,4) combinatorial blast-radius math.",
            "Monitor cilium_bpf_map_pressure, destroy stale sockets via bpf_sock_destroy on Pod teardown, keep Cell Routers 100% stateless, and cap client retry budgets at 10%."
        ],
        "termsEn": [
            ["Cilium eBPF Socket-LB", "套接字入口负载均衡", "Attaches eBPF programs to cgroup/connect and sendmsg hooks to translate virtual ClusterIPs directly into backend Pod IPs before packets enter the TCP/IP stack."],
            ["Maglev Consistent Hashing", "Maglev 素数环一致性哈希", "Google-originated load-balancing hash filling a prime-sized lookup ring (M=65,537) via round-robin permutation tables for O(1) XDP speed and minimal disruption."],
            ["Sidecarless Service Mesh", "无 Sidecar 分层服务网格", "Splits mesh duties into zero-container kernel L4 encryption/identity (WireGuard/ztunnel + eBPF) and optional shared L7 proxies for HTTP/gRPC/LLM routing."],
            ["Cell-Based Architecture", "密封单元化容灾架构", "Partitions global platforms into self-contained, max-sized infrastructure cells with zero shared control-plane state and wave-staged rollouts."],
            ["Shuffle Sharding", "组合数学混洗分片", "Assigns each tenant a deterministic pseudo-random k-worker subset out of N workers, creating C(N,k) virtual cells to exponentially isolate noisy neighbors."]
        ],
        "interviewPitchEn": {
            "questionEn": "At 20,000 Kubernetes Services and 100,000 Pods, why do kube-proxy iptables and per-Pod sidecars break down—and if your cluster already spans 3 Availability Zones, why do you still need Cell-Based Architecture and Shuffle Sharding?",
            "pitchEn": "First, iptables evaluates Service rules linearly in O(N) (38.0 us/pkt at 20k Services) and serializes full-table reloads via iptables-restore locks on every Endpoint churn, while 100k Envoy sidecars burn ~8 TiB RAM and force 4 loopback traversals per RPC. Replacing both with Cilium eBPF Socket-LB rewrites ClusterIPs inside sockaddr_in at the connect() syscall in O(1) (0.95 us, 40.0x faster) with zero per-packet DNAT, pairs with XDP Maglev prime rings (M=65,537) so edge scaling preserves >98.9% of active streaming connections, and pushes L4 SPIFFE mTLS into kernel WireGuard to reclaim 85%+ mesh RAM. Second, 3-AZ deployments only survive physical zone power/network loss—a bad global config push or a tenant sending crashing 'poison-pill' requests that auto-retry across endpoints will take down all 3 AZs simultaneously! Partitioning into sealed Cells caps control-plane blast radius, and applying Shuffle Sharding across 64 workers (k=4 per tenant) creates C(64,4) = 635,376 virtual cells—shrinking full tenant overlap from 6.25% (16 static shards) to 0.000157% (a 39,711x isolation gain with zero extra hardware).",
            "pitfallsEn": "Four production guardrails: (1) alert on cilium_bpf_map_pressure before fixed-size eBPF conntrack maps evict active flows; (2) enable bpf_sock_destroy when backends terminate so long-lived connected UDP/HTTP2 sockets reconnect immediately; (3) forbid any database or dynamic state inside the top-level Cell Router; and (4) pair Shuffle Sharding with health-aware client failover capped by a 10% Retry Budget.",
            "followUpEn": "How does Cilium handle east-west traffic when a client connects to a ClusterIP backed by Pods running on a remote node across an overlay vs native BGP-routed fabric?"
        },
        "sectionsEn": [
            {
                "gistEn": "At 20,000 Services, O(N) iptables chains cost 38 us/pkt and multi-second reload locks while 100k per-Pod sidecars burn up to 10 TiB of RAM.",
                "parasEn": [
                    "Scaling a Kubernetes cluster to thousands of nodes and cluster_services = 20,000 Services exposes two architectural cliffs. First, kube-proxy's legacy iptables mode chains linear netfilter rules built for static host firewalls: every new connection traverses thousands of rules averaging iptables_linear_lookup_us = 38.0 us, while every Pod readiness change forces iptables-restore to serialize and replace hundreds of thousands of rules under kernel lock contention.",
                    "Second, first-generation per-Pod sidecar service meshes inject a dedicated Envoy proxy into every single Pod. One east-west RPC endures four loopback TCP/IP traversals and six kernel/user copies (App -> outbound iptables -> local Envoy -> wire -> remote iptables -> remote Envoy -> App), inflating P99 latency by 1.5-3 ms.",
                    "Across 100,000 Pods, idle Envoy memory overhead (60-100 MiB per sidecar) consumes 6 to 10 TiB of cluster DRAM before running a single line of application code."
                ]
            },
            {
                "gistEn": "Cilium eBPF Socket-LB translates ClusterIP VIPs inside connect() before SYN construction, achieving 0.95 us O(1) routing with zero packet NAT.",
                "parasEn": [
                    "Because a Kubernetes ClusterIP is a purely virtual address never bound to a physical NIC, waiting for applications to emit VIP packets into the TCP/IP stack only to DNAT every outbound packet and reverse-SNAT every inbound reply via conntrack is pure wasted work.",
                    "Cilium eBPF Socket-LB attaches directly to cgroup socket syscalls (cgroup/connect4, cgroup/sendmsg4). The nanosecond an application calls connect(10.96.12.34:8080)—before the kernel even allocates a TCP SYN sk_buff—the eBPF hook looks up lb4_services_v2 in O(1) and overwrites sockaddr_in in place with a healthy Pod IP (e.g., 10.244.8.19:8080).",
                    "Every subsequent packet across the TCP connection flows natively Pod-to-Pod with zero per-packet DNAT/SNAT rewrites and zero service-level conntrack overhead, pinning lookup latency at ebpf_maglev_o1_lookup_us = 0.95 us (a 40.0x speedup at 20,000 Services)."
                ]
            },
            {
                "gistEn": "XDP Maglev prime-sized lookup rings (M=65,537) combine O(1) driver-level packet steering with >98.9% streaming connection stability.",
                "parasEn": [
                    "For north-south traffic entering multi-node BGP Anycast edge gateways—especially long-lived gRPC streams, WebSockets, and SSE LLM token streams—naive modulo hashing hash(5_tuple) % N is catastrophic: adding or draining one gateway node changes N, reshuffling >90% of active flows to nodes lacking their TCP state and triggering a storm of TCP RST disconnects.",
                    "Cilium's XDP dataplane implements Google's Maglev consistent hashing using a fixed prime-sized lookup array of maglev_table_prime = 65,537 slots per Service. Each healthy backend generates a deterministic pseudo-random preference permutation over 0..65,536 via dual hash functions, and backends take turns claiming empty slots until the array is full.",
                    "At wire speed inside the NIC RX driver ring, XDP indexes table[hash(5_tuple) % 65537] in one O(1) memory read and forwards via Direct Server Return (DSR), maintaining <1% load variance while leaving >98.9% of existing slots untouched during backend rollouts."
                ]
            },
            {
                "gistEn": "Sidecarless meshes push L4 mTLS and SPIFFE identity into kernel WireGuard/eBPF while instantiating shared L7 proxies strictly on demand.",
                "parasEn": [
                    "Modern service meshes (Cilium Service Mesh and Istio Ambient) recognize that roughly 90% of east-west mesh requirements—mutual encryption, cryptographic workload identity, L4 NetworkPolicy, and TCP golden metrics—are pure transport-layer concerns that never require parsing HTTP or JSON inside every Pod.",
                    "A two-tier sidecarless architecture pushes the entire L4 zero-trust overlay into the host kernel: control planes assign SPIFFE-backed numeric security identities, and host-kernel WireGuard tunnels encrypt node-to-node traffic transparently at line rate with zero extra containers inside application Pods.",
                    "Only specific namespaces or endpoints requiring L7 semantics—HTTP path rewriting, gRPC per-method retries, or LLM token-budget routing—route through shared node- or namespace-scoped L7 Waypoint proxies, reclaiming over 85% of mesh memory and CPU."
                ]
            },
            {
                "gistEn": "Multi-AZ clusters still suffer 100% shared-fate outages under poison-pill retries unless partitioned into sealed, wave-deployed Cells.",
                "parasEn": [
                    "Even a 3-AZ cluster with flawless eBPF networking shares fate if all zones rely on one global control plane, one shared configuration bus, or one undifferentiated worker pool. When a malformed config push lands or one buggy client sends a 'poison-pill' request triggering an OOM/deadlock edge case—and automatically retries on timeout—it systematically crashes every replica across all three Availability Zones within seconds.",
                    "Hyperscale control planes enforce Cell-Based Architecture: instead of one cluster too big to fail, infrastructure is stamped into dozens of sealed, self-contained Cells capped at a tested maximum size with zero shared state between Cells.",
                    "A dead-simple stateless Thin Cell Router directs each tenant to their assigned Cell, and deployments roll out strictly across progressive waves (1 Cell -> 3 Cells -> 10% -> fleet) to physically bound software blast radius."
                ]
            },
            {
                "gistEn": "Shuffle Sharding assigns k=4 of N=64 workers per tenant to construct C(64,4)=635,376 virtual cells, boosting noisy-neighbor isolation 39,711x.",
                "parasEn": [
                    "Static cell partitioning still leaves collateral damage: splitting total_workers = 64 workers into 16 disjoint 4-node cells means a poison-pill tenant crashing their 4-node cell takes down the other 1/16 = 6.25% of innocent customers co-located in that cell.",
                    "Shuffle Sharding eliminates static walls via combinatorics: we hash each tenant ID to assign a unique pseudo-random subset of tenant_shard_width = 4 workers out of the 64-worker pool. The number of distinct 4-worker virtual cells is C(64, 4) = (64 * 63 * 62 * 61) / 24 = 635,376!",
                    "When a poison-pill tenant crashes all 4 of their assigned workers, any healthy client with fast health-checked failover stays 100% online so long as at least 1 of their 4 workers differs—meaning total service loss occurs only on an exact 4-for-4 collision: 1 / 635,376 = 0.000157%, delivering a 39,711.0x isolation gain with zero additional servers!"
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 40.0x eBPF lookup speedup and C(64,4)=635,376 Shuffle Sharding collision probability.",
                "parasEn": [
                    "Running dist/labs/frontier-systems-cloud/frontier_systems_lab.py recomputes both the dataplane and combinatorial isolation ledgers with standard Python 3.",
                    "At cluster_services = 20,000, migrating from 38.0 us linear iptables traversal to 0.95 us eBPF Socket-LB/Maglev confirms dataplane_speedup_x = 40.0 over prime ring M = 65,537.",
                    "Evaluating math.comb(64, 4) confirms virtual_shuffle_cells = 635,376, reducing full-overlap blast radius from simple_shard_overlap_pct = 6.25% to shuffle_full_overlap_pct = 0.000157% (isolation_gain_x = 39,711.0)."
                ]
            },
            {
                "gistEn": "Monitor eBPF conntrack map pressure, destroy stale connected sockets on Pod teardown, keep Cell Routers stateless, and cap client retries at 10%.",
                "parasEn": [
                    "Production rollout hinges on three operational guardrails. First, eBPF hash maps (such as cilium_ct4_global) have bounded pre-allocated capacities; high-churn gateways must size bpf-ct-global-tcp-max appropriately and alert on cilium_bpf_map_pressure > 0.75 while enabling bpf_sock_destroy to sever sticky connected UDP/HTTP2 sockets when backend Pods terminate.",
                    "Second, preserve the Thin Cell Router iron law: the routing tier sitting above all Cells must remain a pure in-memory signed lookup table with zero database calls, complex regexes, or coupled feature flags.",
                    "Third, Shuffle Sharding requires fault-tolerant client failover paired with a strict Retry Budget (<= 10% extra retry traffic) so bypassing 1-2 poisoned overlap nodes never amplifies load 4x onto the surviving fleet."
                ]
            }
        ]
    },
    "mla-dualpipe-kv-pool": {
        "titleEn": "Multi-Head Latent Attention & Disaggregated KV Pools: MLA Low-Rank Compression, DualPipe Bidirectional Overlap & RDMA KV Fabric",
        "dirTitleEn": "MLA Attention, DualPipe & KV Pools",
        "subtitleEn": "How does DeepSeek-style MLA shrink a 240 GiB 64K KV cache down to 4.22 GiB without losing multi-head expressivity—unlocking 93 ms RDMA cross-node KV pools and DualPipe zero-stall MoE training?",
        "summaryEn": "Autoregressive long-context decoding is bottlenecked by HBM capacity and read bandwidth: across a 60-layer, 128-head (d=128) model in BF16, a single 64K-token session consumes 240.0 GiB under standard MHA (and 15.0 GiB even under GQA-8, where aggressive head sharing degrades long-context recall). Multi-Head Latent Attention (MLA) jointly projects all 128 KV heads into a 512-dim latent vector c_KV plus a shared 64-dim Decoupled RoPE key (576 elements total), shrinking 64K KV memory 56.89x to 4.22 GiB (3.56x smaller than GQA-8) while absorbing up-projection matrices W_UK into W_Q and W_UV into W_O so Decode never materializes full K/V tensors in HBM! During MoE training, DualPipe feeds micro-batches bidirectionally to halve pipeline bubbles (17.95% -> 8.57% at P=8, M=32) and hide cross-node EP All-to-All inside dense GEMMs; during serving, compact 4.22 GiB MLA caches transfer over 400G RDMA in <100 ms, powering Mooncake/NIXL-style distributed DRAM/NVMe KV pools that slash 64K TTFT 15.55x (4,820 ms -> 310 ms).",
        "keyMetricsEn": [
            ["60L 64K KV Cache Footprint", "240.0 GiB (MHA) / 15.0 GiB (GQA-8) -> 4.22 GiB (MLA)", "56.89x smaller than MHA; 3.56x smaller than GQA-8"],
            ["Per-Token Cached Elements", "32,768 (MHA) -> 512 (c_KV) + 64 (Decoupled RoPE) = 576", "Matrix Absorption avoids HBM K/V expansion in Decode"],
            ["DualPipe MoE Pipeline Bubble", "17.95% (1F1B) -> 8.57% (DualPipe @ P=8, M=32)", "2.09x smaller bubble + hides cross-node All-to-All"],
            ["RDMA Disaggregated KV Pool", "4,820 ms (GPU recompute) -> 310 ms (RDMA DRAM pull)", "15.55x faster 64K TTFT across multi-turn sessions"]
        ],
        "analogyEn": [
            "Analogy: 128 Full Binders vs One Holographic Master Reel + Decoder Glasses, Two-Way Tunnel Boring, and High-Speed Library Lending",
            "Standard MHA gives every one of 128 judges their own bulky 64,000-page annotated binder under their desk (240 GiB), while GQA forces 16 judges to squint over one identical binder. MLA stores a single ultra-compact 512-dimensional 'holographic master reel' plus a thin 64-dim page-number strip (Decoupled RoPE), and uses linear-algebra associativity (Matrix Absorption) to grind each judge's custom decompression filter directly into their reading glasses (W_Q and W_O)—so all 128 judges see distinct perspectives straight off the compact reel without ever unpacking 128 binders! During training, DualPipe bores a tunnel from both mountain ends simultaneously to cut idle crew waiting in half; during serving, because the master reel weighs 4.22 GiB instead of 240 GiB, borrowing it across a 400G RDMA fiber from a neighboring server's RAM takes 93 milliseconds instead of 5.3 seconds!"
        ],
        "flowStepsEn": [
            ["① Low-Rank Latent KV + RoPE", "Compress 128 heads into c_KV (512) + shared k_RoPE (64)", "576 vals/token/layer -> 4.22 GiB @ 64K (56.89x smaller)"],
            ["② Dual-Mode Matrix Absorption", "Expand for Prefill FlashAttn-3; absorb W_UK/W_UV in Decode", "High-FLOP prefill + MQA-like HBM bandwidth in decode"],
            ["③ Bidirectional DualPipe Schedule", "Inject micro-batches from Stage 0 & P-1; overlap EP & MLP", "Cuts bubble 17.95% -> 8.57%; hides MoE All-to-All"],
            ["④ Global RDMA KV Memory Pool", "Index prefix blocks across cluster DDR5/NVMe via RDMA Read", "Cuts 64K multi-turn TTFT 15.55x (4,820 -> 310 ms)"]
        ],
        "sectionTitlesEn": [
            "1. The Long-Context HBM Capacity & Bandwidth Wall: MHA vs GQA vs Latent Compression",
            "2. MLA Matrix Absorption & Why Positional Encoding Requires Decoupled RoPE",
            "3. MoE Cross-Node Communication Walls & DualPipe Bidirectional Pipeline Overlap",
            "4. KV-Cache-Centric Disaggregated Serving: Mooncake / NIXL Distributed Memory Pools",
            "5. Why MLA Unlocks Prefill-Decode Disaggregation: The 400G RDMA Bandwidth Ledger",
            "6. NIC Congestion Control & Hot-Block Replication: Bandwidth-Aware Recompute Fallback",
            "7. Deterministic Verification Lab: Auditing 56.89x MLA Compression, DualPipe & TTFT",
            "8. Production Guardrails: Dual-Mode Prefill/Decode Kernels, 2x Weights & Hash Salts"
        ],
        "sectionTakeawaysEn": [
            "At 64K context across 60 layers, 128-head BF16 MHA requires 240.0 GiB per request; MLA stores 576 values/token (4.22 GiB) while preserving 128-head rank.",
            "Absorbing W_UK^T into W_Q lets Decode dot-product directly against 512-dim c_KV, while a separate 64-dim Decoupled RoPE branch sidesteps non-commutative rotation.",
            "Feeding symmetric micro-batches from both ends of an 8-stage pipeline cuts bubble overhead from 17.95% to 8.57% and overlaps EP All-to-All inside MLP compute.",
            "Pooling cluster-wide host DDR5 DRAM and PCIe Gen5 NVMe over GPUDirect RDMA turns evicted GPU caches into 310 ms zero-copy pulls instead of 4.8 s recomputes.",
            "Transferring 64K MHA over 400G RDMA takes 5.33 s (slower than recompute), whereas 4.22 GiB BF16 MLA transfers in 93 ms (47 ms in FP8)—making PD split economical.",
            "Replicate hot system-prompt blocks across racks and fall back to local GPU recompute whenever NIC queue delay predicts T_transfer > 0.8 * T_recompute.",
            "Standard-library Python deterministically verifies the 56.89x (3.56x vs GQA-8) KV reduction, 2.09x bubble cut, and 15.55x RDMA TTFT speedup.",
            "Switch between unabsorbed FlashAttention-3 in Prefill and absorbed MQA kernels in Decode, budget DualPipe's 2x mirrored weights, and salt KV hashes with weight SHAs."
        ],
        "termsEn": [
            ["MLA (Multi-Head Latent Attention)", "多头潜空间注意力", "Compresses all KV heads jointly into a low-rank latent vector c_KV cached in HBM, restoring per-head expressivity via linear projections without GQA head truncation."],
            ["Matrix Absorption", "解码矩阵结合吸收", "Folds KV up-projection matrices W_UK and W_UV directly into W_Q and W_O during Decode so historical latent vectors are never expanded back to full K/V tensors."],
            ["Decoupled RoPE", "解耦旋转位置编码旁路", "Separates position-sensitive rotary embeddings into a thin shared 64-dim key k_R so relative-position rotation R_{t-j} does not block Matrix Absorption on c_KV."],
            ["DualPipe Schedule", "双向对称流水线排程", "Mirrors layer endpoints and injects micro-batches from both ends of a pipeline simultaneously, halving pipeline bubbles and overlapping MoE All-to-All with GEMMs."],
            ["KV-Centric RDMA Memory Pool", "跨机 RDMA 全局键值记忆池", "Aggregates cluster-wide host DRAM and NVMe SSDs into a prefix-addressed KV fabric accessed via zero-copy GPUDirect RDMA (e.g., Mooncake / NIXL)."]
        ],
        "interviewPitchEn": {
            "questionEn": "Derive how Multi-Head Latent Attention (MLA) achieves 3.56x smaller KV caches than GQA-8 while retaining 128-head quality, explain why Decoupled RoPE is mathematically required, and quantify why MLA transforms cross-node PD disaggregation and RDMA KV pools.",
            "pitchEn": "Standard 128-head (d=128) MHA caches 32,768 elements/token/layer (240.0 GiB for 60 layers at 64K BF16), and GQA-8 caches 2,048 elements (15.0 GiB) at the cost of forcing 16 Query heads to share identical KV subspaces. MLA instead projects h_t down into a 512-dim latent vector c_t^KV. During Decode, expanding 64,000 historical c_j^KV vectors back to 32,768 dims would blow up compute—so MLA uses matrix associativity: q_{t,i} * k_{j,i}^T = c_t^Q (W_i^UQ * (W_i^UK)^T) (c_j^KV)^T, absorbing W_UK into Query projection (and W_UV into W_O) so HBM reads only the 512-dim latent vector like ultra-wide MQA! Because inserting a position-dependent RoPE rotation R_{t-j} between q and k breaks associativity and blocks absorption, MLA splits off a shared 64-dim Decoupled RoPE key k_t^R—storing 512 + 64 = 576 elements/token (4.22 GiB at 64K, 56.89x smaller than MHA and 3.56x smaller than GQA-8). On a 400G RDMA NIC (~45 GiB/s payload), moving 240 GiB MHA across nodes takes 5.33 s (slower than 4.82 s recompute!), whereas 4.22 GiB BF16 MLA transfers in 93 ms (47 ms in FP8)—making Prefill-Decode disaggregation and cluster-wide DRAM/NVMe KV pools (310 ms TTFT, 15.55x speedup) completely practical.",
            "pitfallsEn": "Three critical production boundaries: (1) use dual-mode kernels—unabsorbed explicit up-projection with FlashAttention-3 during parallel Prefill (where wide absorbed dims inflate FLOPs) and absorbed MQA kernels during 1-token Decode; (2) during training, DualPipe halves pipeline bubbles (17.95% -> 8.57%) and hides MoE All-to-All but requires 2x mirrored parameter memory per stage (best suited for high-EP clusters); and (3) key global KV pools by sha256(model_weights + rope_config + quant_dtype + tenant_salt) with hot-block replication and bandwidth-aware recompute fallback.",
            "followUpEn": "How do block-level sparse selection mechanisms (such as Native Sparse Attention) compose on top of MLA latent vectors when scaling decode contexts from 64K to 1M tokens?"
        },
        "sectionsEn": [
            {
                "gistEn": "64K-context BF16 MHA demands 240 GiB per request; MLA compresses 128 heads into 576 values/token (4.22 GiB, 56.89x smaller) without GQA head loss.",
                "parasEn": [
                    "As frontier reasoning and coding workflows push contexts to 64K-128K tokens, autoregressive Decode becomes strictly memory-bandwidth bound on reading historical KV Cache from HBM. For a 60-layer model with num_heads = 128 and head_dim = 128 in BF16 (2 bytes/element), standard Multi-Head Attention caches 2 * 128 * 128 = 32,768 elements per token per layer—consuming mha_64k_kv_gib = 240.0 GiB for a single 65,536-token session!",
                    "Grouped-Query Attention (GQA-8) forces groups of 16 Query heads to share one KV projection, trimming storage 16x to 2,048 elements (15.0 GiB), yet pushing head sharing further to MQA degrades fine-grained multi-hop retrieval quality.",
                    "Multi-Head Latent Attention (MLA), introduced in DeepSeek-V2/V3, exploits low-rank activation structure instead of head truncation: it projects all 128 KV heads jointly into a d_c = 512 latent vector plus a 64-dim position key (576 elements total), collapsing 64K KV footprint 56.89x to 4.22 GiB (3.56x smaller than GQA-8) while reconstructing distinct 128-head subspaces."
                ]
            },
            {
                "gistEn": "Matrix Absorption folds W_UK into W_Q and W_UV into W_O for expansion-free Decode, enabled by splitting off a 64-dim Decoupled RoPE key.",
                "parasEn": [
                    "Caching a 512-dim latent vector c_t^KV = h_t * W^DKV would be useless if every Decode step had to multiply 64,000 historical latent vectors by W^UK to materialize 32,768-dim K and V tensors in HBM. MLA avoids materialization entirely via linear-algebra Matrix Absorption: q_{t,i} * k_{j,i}^T = (c_t^Q * W_i^UQ)(c_j^KV * W_i^UK)^T = c_t^Q * [W_i^UQ * (W_i^UK)^T] * (c_j^KV)^T.",
                    "By right-multiplying (W_i^UK)^T into the single new decode token's Query projection (and similarly absorbing W_i^UV into the output projection W^O), Decode streams the compact 512-dim shared c_j^KV directly from HBM like an ultra-high-arithmetic-intensity MQA kernel!",
                    "Only Rotary Position Embeddings (RoPE) obstruct this identity: inserting a relative rotation matrix R_{t-j} between q and k prevents W_i^UK from commuting across R_{t-j}. MLA solves this cleanly via Decoupled RoPE—caching one thin head-shared 64-dim rotated key k_t^R = RoPE(h_t * W^KR) alongside the 512-dim unrotated latent vector (512 + 64 = 576 values) and summing their attention logits."
                ]
            },
            {
                "gistEn": "DualPipe injects micro-batches bidirectionally across mirrored pipeline endpoints, halving bubble waste to 8.57% and hiding MoE All-to-All inside GEMMs.",
                "parasEn": [
                    "Training multi-hundred-billion-parameter Mixture-of-Experts (MoE) models across thousands of GPUs combines Pipeline Parallelism (PP) with cross-node Expert Parallelism (EP), hitting two utilization walls: unidirectional 1F1B startup/drain bubbles—costing (P - 1) / (M + P - 1) = 7 / 39 = 17.95% at P = 8 stages and M = 32 micro-batches—and two cross-node Dispatch/Combine All-to-All collectives per layer.",
                    "DualPipe mirrors endpoint layer weights and injects independent micro-batch streams simultaneously from Stage 0 (forward direction) and Stage P - 1 (reverse direction), filling the triangular startup/drain voids so pipeline bubble drops 2.09x from 17.95% down to (P/2 - 1) / (M + P/2 - 1) = 3 / 35 = 8.57%!",
                    "Inside each paired bidirectional cell, DualPipe schedules Direction-A's cross-node EP All-to-All RDMA transfers concurrently on dedicated communication warps alongside Direction-B's dense local Attention/MLP Tensor Core GEMMs (splitting backward dX and dW), achieving near-100% communication overlap."
                ]
            },
            {
                "gistEn": "Cluster-wide DDR5 DRAM and Gen5 NVMe form a prefix-addressed RDMA KV memory pool, slashing 64K multi-turn TTFT 15.55x from 4,820 ms to 310 ms.",
                "parasEn": [
                    "Even at 4.22 GiB per 64K session, a single 8-GPU node's spare HBM holds only a few dozen concurrent long-context agent sessions. Under multi-turn tool calls or load-balanced routing, an evicted 64K prefix forces 4,820.0 ms of full GPU prefill recomputation—wasting up to 80% of cluster FLOPs on redundant prefills.",
                    "KV-Cache-Centric architectures (such as Mooncake and NVIDIA Dynamo/NIXL) pool the terabytes of idle dual-socket DDR5 DRAM and tens of terabytes of PCIe Gen5 NVMe across all cluster hosts into a global prefix-hash KV Memory Fabric over 400G RoCEv2/InfiniBand.",
                    "Prompts are hashed in chained 64- or 256-token blocks. When any Prefill worker receives a 64K request whose first 62K blocks reside in remote host DRAM, it issues zero-copy one-sided GPUDirect RDMA Reads directly into local HBM in rdma_kv_pool_ttft_ms = 310.0 ms and computes only the 2K delta—accelerating 64K TTFT by 15.55x."
                ]
            },
            {
                "gistEn": "Shrinking 64K KV state from 240 GiB to 4.22 GiB cuts 400G RDMA transfer time from 5.33 s down to 93 ms (47 ms in FP8), unlocking PD disaggregation.",
                "parasEn": [
                    "Co-designing MLA with Prefill-Decode (PD) disaggregation reveals a decisive bandwidth inflection point. On a 400 Gbps RDMA NIC delivering ~45 GiB/s effective payload, shipping a 240.0 GiB 64K MHA cache from a Prefill node to a Decode node saturates the wire for 5.33 seconds—slower than recomputing the entire prompt from scratch!",
                    "With BF16 MLA compressing that exact 64K state to 4.22 GiB (and FP8 KV quantization halving it again to 2.11 GiB), cross-node 400G RDMA handoff plummets to 93 milliseconds (47 milliseconds in FP8).",
                    "Network and PCIe bandwidth cease to bottleneck disaggregation: Prefill-to-Decode handoff becomes virtually transparent, and even cold tiering million-session agent histories onto 64 GB/s Gen5 NVMe arrays restores full 64K state in under 100 ms."
                ]
            },
            {
                "gistEn": "Hot-block multi-rack replication, lease-gated reservations, and bandwidth-aware recompute fallback prevent RDMA NIC incast deadlocks.",
                "parasEn": [
                    "Treating remote KV pools as infinitely fast invites NIC congestion deadlocks: if 1,000 concurrent requests simultaneously issue RDMA Reads against one popular 32K system-prompt block stored on Node #1's DRAM, Node #1's egress NIC queues up for seconds while downstream Decode HBM reservations sit idle.",
                    "Production KV conductors enforce three flow-control invariants: first, Hot-Block Replication automatically mirrors high-reference prefix blocks across 4 to 8 distinct racks to fan out read bandwidth.",
                    "Second, Bandwidth-Aware Recompute Fallback continuously models NIC queue delay T_transfer against local GPU compute time T_recompute, falling back to local prefill whenever T_transfer > 0.8 * T_recompute; third, lease-bounded HBM reservations prevent completed prefills from deadlocking without a destination slot."
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 56.89x MLA compression, 8.57% DualPipe bubble, and 15.55x RDMA KV Pool TTFT speedup.",
                "parasEn": [
                    "Running dist/labs/frontier-ai-agent/frontier_ai_agent_lab.py with standard Python 3 deterministically recomputes every tensor and latency ledger in this chapter.",
                    "Per-layer per-token cached elements drop from mha_elements_per_token = 32,768 and gqa8_elements_per_token = 2,048 to mla_elements_per_token = 576 (56.89x vs MHA, 3.56x vs GQA-8), collapsing 60-layer 64K BF16 KV memory from 240.0 GiB to 4.22 GiB.",
                    "For P = 8 stages and M = 32 micro-batches, pipeline bubble drops from 17.95% (1F1B) to 8.57% (DualPipe, 2.09x reduction), while remote RDMA KV pulls cut 64K TTFT from 4,820.0 ms to 310.0 ms (15.55x speedup)."
                ]
            },
            {
                "gistEn": "Switch between explicit-expansion Prefill and matrix-absorbed Decode kernels, budget DualPipe's 2x mirrored weights, and salt KV hashes with model SHAs.",
                "parasEn": [
                    "Three engineering guardrails separate benchmarks from production. First, implement Dual-Mode MLA Kernels: Matrix Absorption saves massive HBM bandwidth on 1-token Decode, but widens intermediate channel dimensions and inflates FLOPs across multi-thousand-token parallel Prefills—so engines (vLLM/SGLang) explicitly up-project into FlashAttention-3 during Prefill and switch to absorbed MQA kernels for Decode.",
                    "Second, account for DualPipe's 2x mirrored layer-weight memory per pipeline stage: it shines on large-scale EP >= 32/64 MoE clusters where sharded expert weights are small per GPU, whereas small dense fine-tuning clusters should retain interleaved 1F1B.",
                    "Third, salt every global KV block hash root with model_weights_sha256 + rope_scaling_config + kv_quant_dtype + tenant_salt so canary model rollouts or multi-tenant traffic never silently cross-contaminate latent vectors."
                ]
            }
        ]
    },
    "multimodal-computer-use-cascades": {
        "titleEn": "Multimodal Computer-Use Harnesses & Model Routing Cascades: Set-of-Mark Grounding, Deterministic Trajectory Replay & Cost-Quality Cascades",
        "dirTitleEn": "Computer-Use GUI & Model Cascades",
        "subtitleEn": "How do production GUI agents slash 4K vision tokens 3.21x, eliminate Retina misclicks and mid-animation races, replay flaky 20-step trajectories deterministically, and cut LLM bills by 71.0%?",
        "summaryEn": "Feeding raw 3840x2160 (4K) screenshots into a frontier multimodal model on every GUI turn burns 64,800 vision tokens across an 18-step task, suffers 14.8% misclicks from HiDPI coordinate drift and mid-animation races, and costs $0.378/task on an all-Pro model loop. Production Computer-Use harnesses fuse the Accessibility Tree with Set-of-Mark (SoM) bounding-box tags [#1..#N] and [0, 1000] normalized coordinates inside a 2-frame sliding window—cutting vision tokens 3.21x to 20,160 and misclicks below 1.8%—guarded by a 180 ms UI Quiescence Barrier and Pre-Dispatch Hit-Test. Recording content-addressed frame/DOM receipts enables hermetic time-travel trajectory replay, while an external Deterministic System Verifier (never trusting overconfident small-model logprobs!) lets a fast Flash draft model ($0.35/1M) resolve 78% of routine steps and escalates only 22% of hard steps to Frontier Pro ($5.00/1M), cutting per-task cost 71.0% to $0.10962 without sacrificing accuracy.",
        "keyMetricsEn": [
            ["18-Turn Vision Token Budget", "64,800 (raw 4K stack) -> 20,160 (SoM + 2-frame window)", "3.21x vision token reduction; <1.8% misclick rate"],
            ["Action-Perception Race Shield", "180 ms UI Quiescence Barrier + Pre-Dispatch Hit-Test", "Zero mid-animation or modal-hijack misclicks"],
            ["Verifier-Guided Model Cascade", "78% Flash ($0.35/1M) pass + 22% Pro ($5/1M) escalation", "Cuts task cost $0.37800 -> $0.10962 (-71.0% / 3.45x)"],
            ["Deterministic Flight Recorder", "CAS-hashed frame/DOM/tool log decoupled from harness", "Instant step-K counterfactual replay debugging"]
        ],
        "analogyEn": [
            "Analogy: Numbered Sticker Tags on Tiny Switches, Waiting for the Elevator Door to Settle, and Triage Nurse + Specialist Escalation",
            "Asking a vision model to regress raw 4K pixel coordinates (2741, 1093) is like aiming a laser pointer from across a stadium at two millimeter-wide switches—one HiDPI scaling quirk hits Delete instead of Save. Set-of-Mark places bold [#12] stickers over interactive controls so the agent selects discrete symbols reliably, while the 180 ms UI Quiescence Barrier waits for sliding drawers to stop moving before snapping the photo. Finally, Verifier-Guided Model Cascading runs like hospital triage: a fast, 14x-cheaper resident physician (Flash) drafts 100% of routine form steps, checked by an objective lab analyzer (deterministic Schema/DOM/AST/loop verifier)—78% clear immediately, while the 22% complex anomalies escalate with diagnostics to the chief specialist (Frontier Pro), saving 71% of the bill at 99.2%+ quality."
        ],
        "flowStepsEn": [
            ["① SoM + [0,1000] Grounding", "Overlay Accessibility-Tree [#N] tags + 2-frame sliding window", "Cuts 18-turn vision tokens 3.21x (64.8k -> 20.16k)"],
            ["② 180 ms Quiescence + Hit-Test", "Wait for XHR/DOM/frame-hash stability; re-verify top element", "Eliminates mid-animation clicks & popup hijacks"],
            ["③ External Verifier Cascade", "Draft on Flash ($0.35/1M); gate on Schema/Mark/AST/Loop check", "78% Flash pass + 22% Pro rescue -> saves 71.0% cost"],
            ["④ Time-Travel Replay Ledger", "Log CAS framehashes, DOM diffs & tool receipts out-of-band", "Hermetic bug reproduction & step-K counterfactual forks"]
        ],
        "sectionTitlesEn": [
            "1. Raw Pixel GUI Walls: 4K Vision Token Bloat & HiDPI Coordinate Drift",
            "2. Set-of-Mark (SoM) Dual-Modal Grounding & Sliding-Window Frame Compaction",
            "3. Action-Perception Race Guardrails: 180 ms UI Quiescence & Pre-Dispatch Hit-Tests",
            "4. Time-Travel Deterministic Trajectory Replay: Hermetic Logs & Step-K Forking",
            "5. Unit Economics of Multi-Step Agents: Why 100% Frontier Pro Loops Break Margins",
            "6. Verifier-Guided Model Cascades: External Invariants Over Subjective Self-Confidence",
            "7. Deterministic Verification Lab: Auditing 3.21x Vision Savings & 71.0% Cascade Economics",
            "8. Production Guardrails: Irreversible Commit Gates, Tag Occlusion & Cache Hysteresis"
        ],
        "sectionTakeawaysEn": [
            "Stacking raw 4K screenshots across 18 turns burns 64,800 vision tokens while CSS-vs-physical DPI scaling drives 14.8% dense-toolbar misclicks.",
            "Fusing Accessibility-Tree [#N] Set-of-Mark tags with [0, 1000] canvas coordinates and 2-frame sliding windows cuts vision tokens 3.21x and misclicks under 1.8%.",
            "Sampling XHR-in-flight, DOM mutation quiescence, and perceptual framehash stability for 180 ms—plus pre-click hit-testing—prevents modal-hijack errors.",
            "Decoupling deterministic orchestration code from CAS-addressed frame/DOM/tool snapshots turns non-reproducible 20-step live loops into 10-second step-K replays.",
            "Over 75% of GUI/coding steps are routine navigation or mechanical edits; calling a $5.00/1M frontier model on every turn burns $0.378 per 18-step ticket.",
            "Small models exhibit 99%+ token logprob confidence during hallucinations; escalation must be triggered by deterministic Schema, active-mark, AST, and loop verifiers (saving 71.0%).",
            "Standard-library Python deterministically verifies the 64,800 -> 20,160 vision token compression and $0.37800 -> $0.10962 per-task cascade ledger.",
            "Never allow draft models to execute irreversible writes; cap SoM overlays at Top-60 elements with crop-and-zoom, and apply Pro hysteresis to preserve prefix caches."
        ],
        "termsEn": [
            ["Set-of-Mark (SoM) Grounding", "视觉数字角标双模态锚定", "Renders high-contrast numbered bounding-box tags [#1..#N] from the live Accessibility/DOM tree onto screenshots, turning fragile pixel regression into discrete symbol selection."],
            ["UI Quiescence Barrier (180 ms)", "界面渲染静默防竞态屏障", "Adaptive post-action harness gate waiting for network XHR count, DOM MutationObserver rate, and perceptual framehash delta to stabilize for 180 ms before capturing state."],
            ["Pre-Dispatch Hit-Test", "动作派发前即时命中复核", "Microsecond check immediately prior to mouse/key injection verifying the top-most DOM node at (x,y) still matches the intended [#N] target rather than an async popup."],
            ["Deterministic Trajectory Replay", "不可变时间旅行轨迹回放", "Event-sourced flight recorder separating deterministic harness state machines from recorded viewport/tool snapshots, enabling offline replay and step-K counterfactual branching."],
            ["Verifier-Guided Model Cascade", "外部验证器引导模型级联", "Routes steps to a fast low-cost draft model first and escalates to a frontier reasoning model strictly when external deterministic invariants (Schema/DOM/AST/loop checks) reject the draft."]
        ],
        "interviewPitchEn": {
            "questionEn": "Design a production multimodal Computer-Use agent harness that eliminates HiDPI misclicks and 4K vision-token bloat while using a Model Routing Cascade to cut inference costs by >70% without losing end-to-end task accuracy.",
            "pitchEn": "First, replace raw 4K screenshot stacking (3,600 vision tokens/turn = 64,800 tokens over 18 turns, 14.8% DPI drift misclicks) with dual-modal Set-of-Mark (SoM) grounding: traverse visible interactive Accessibility/DOM nodes to overlay [#1..#N] tags alongside a compact element dictionary, normalize pure-canvas coordinates to [0, 1000], and keep only the latest 2 annotated frames (compacting older frames into text DOM diffs)—cutting vision tokens 3.21x to 20,160 and misclicks under 1.8%. Second, eliminate async UI races by enforcing a 180 ms UI Quiescence Barrier (XHR=0, DOM mutations=0, frame pHash delta=0) before capture plus a Pre-Dispatch Hit-Test before clicking. Third, deploy a Verifier-Guided Model Cascade: a fast Flash model ($0.35/1M) proposes actions first, gated by an external deterministic verifier checking JSON Schema, mark_id existence, AST/type validity, and 2-turn perceptual loop stagnation. Because 78% of routine steps pass on Flash and only 22% escalate with diagnostics to Frontier Pro ($5.00/1M), per-task cost drops 71.0% ($0.37800 -> $0.10962) while preserving >99% of all-Pro solve rate, backed by a CAS flight-recorder ledger for step-K counterfactual replay.",
            "pitfallsEn": "Never trigger cascade escalation from the small model's own logprob confidence (hallucinations frequently spike at >99% self-confidence!). Never let draft models trial-and-error irreversible external writes (payments, deletions, emails—route terminal commits straight to Pro + human confirmation), cap dense grid overlays at Top-60 tags with crop-and-zoom to avoid self-occlusion, and apply hysteresis stickiness after escalating to Pro so multi-step debugging reuses warm KV prefix caches.",
            "followUpEn": "How do you architect step-K counterfactual replay evaluation when the live third-party SaaS UI changed its DOM layout the day after a production loop incident?"
        },
        "sectionsEn": [
            {
                "gistEn": "Stacking raw 4K screenshots burns 64,800 vision tokens per 18-step task while HiDPI scaling causes 14.8% coordinate-drift misclicks.",
                "parasEn": [
                    "When enterprise agents move beyond clean REST APIs to operate legacy web consoles, spreadsheets, and desktop GUIs (Computer Use), the naive prototype feeds a full-resolution 3840x2160 (4K) screenshot into a vision-language model on every turn and asks for raw (x, y) pixel coordinates. Across an 18-turn workflow, raw_4k_vision_tokens_per_turn = 3,600 balloons to 64,800 vision tokens—inflating TTFT by seconds and crowding out critical history.",
                    "Equally damaging is HiDPI coordinate drift: across Retina 2x/1.5x fractional CSS-to-physical framebuffer scaling, adjacent 18-pixel toolbar icons ('Save Draft' next to 'Delete Table') turn a 1.2% continuous coordinate regression error into a 14.8% misclick rate.",
                    "Conversely, dumping raw 40,000-token HTML DOM trees blinds the agent to HTML5 Canvas charts and native OS windows. Production harnesses therefore fuse visual and structural grounding."
                ]
            },
            {
                "gistEn": "Set-of-Mark [#N] bounding boxes, [0, 1000] canvas normalization, and a 2-frame sliding window cut vision tokens 3.21x and misclicks below 1.8%.",
                "parasEn": [
                    "Modern Computer-Use harnesses fuse viewport rendering with the live Accessibility/DOM tree: before capture, a lightweight hook extracts visible, unobstructed interactive elements (buttons, inputs, menu items), draws high-contrast numbered bounding-box badges [#1]..[#N] (Set-of-Mark), and emits a compact text index (e.g., `[#12] <button> 'Submit' @(642,815)`). For DOM-less canvas regions, images downsample to a standard bounding edge and enforce resolution-independent [0, 1000] x [0, 1000] coordinates.",
                    "Continuous pixel guessing becomes discrete symbol selection `click(mark_id=12)` cross-checked against normalized coordinates, driving fine-control misclick rates below 1.8%.",
                    "Pairing SoM with a 2-frame visual sliding window—retaining full annotated images only for the latest two turns while compacting older turns into succinct text DOM-diff summaries—drops multimodal budget to som_grounded_tokens_per_turn = 1,120 (20,160 total across 18 turns, a 3.21x reduction)."
                ]
            },
            {
                "gistEn": "A 180 ms UI Quiescence Barrier and Pre-Dispatch Hit-Test prevent mid-animation clicks and asynchronous modal-hijack accidents.",
                "parasEn": [
                    "Many live GUI failures stem not from misreading icons, but from Action-Perception Race Conditions: if the harness snaps a screenshot 10 ms after clicking a dropdown, CSS drawers are half-open or async XHR tables are still reflowing; worse, an async confirmation modal can pop up over (x, y) milliseconds before mouse injection!",
                    "Instead of brittle fixed `sleep(2.0)` delays, production harnesses enforce an adaptive UI Quiescence Barrier: an event loop monitors pending critical XHR/Fetch counts, MutationObserver layout churn, and perceptual framehash deltas (`pHash_t - pHash_{t-1}`), freezing the next SoM frame only after the UI remains quiescent for ui_quiescence_barrier_ms = 180 ms (bounded by a hard timeout).",
                    "Right before injecting a click, a Pre-Dispatch Hit-Test queries the live top-most element at target (x, y): if layout shift or a sudden modal replaced `[#12 Save Draft]` with `[#45 Confirm Refund]`, or if the action targets an irreversible verb (Pay/Delete/Send), execution aborts cleanly for re-observation or human approval."
                ]
            },
            {
                "gistEn": "Decoupling deterministic harness logic from CAS-addressed viewport and tool receipts enables hermetic replay and step-K counterfactual debugging.",
                "parasEn": [
                    "Debugging a 22-step GUI trajectory that looped at Step 17 yesterday is notoriously painful when third-party web pages, latency, and sampling jitter change overnight. Borrowing from Durable Execution and OS record-and-replay, production runtimes embed an immutable Deterministic Trajectory Flight-Recorder.",
                    "Every external non-deterministic boundary—annotated viewport framehashes, serialized DOM snapshots, raw model token streams, HTTP tool responses, and wall-clock timestamps—is recorded sequentially in content-addressed storage (CAS SHA-256), cleanly isolated from pure deterministic orchestration code.",
                    "Engineers gain two superpowers: Hermetic Offline Replay reproduces Step-17 state corruption bit-for-bit without touching live websites, and Counterfactual Step-K Forking fast-forwards instantaneously to Step 16's frozen snapshot to verify whether a new prompt or verifier rule breaks out of the exact historical loop in 10 seconds."
                ]
            },
            {
                "gistEn": "Over 75% of multi-step GUI actions are mechanical routines; running a $5.00/1M frontier model on all 18 turns burns $0.378 per ticket.",
                "parasEn": [
                    "Examining step-level difficulty across enterprise GUI and code-interpreter tasks reveals sharp skew: roughly 75-80% of turns are mechanical routines—clicking 'Next Page', typing a known order ID into a search box, scrolling to a table, or fixing a missing import—whereas only ~20% involve ambiguous multi-system planning or root-causing novel exceptions.",
                    "Running a heavyweight frontier reasoning model (Frontier Pro at ~$5.00 / 1M blended tokens) across all 18 steps (averaging 4,200 tokens/step = 75,600 tokens) costs all_pro_task_usd = $0.37800 per ticket ($378,000 per million tickets) while imposing multi-second thinking latency on trivial button clicks.",
                    "Conversely, running a lightweight model (Fast Flash at $0.35 / 1M tokens—14.3x cheaper and 4x faster) end-to-end fails whenever a single hard reasoning turn derails the trajectory. Model Routing Cascades bridge both regimes."
                ]
            },
            {
                "gistEn": "Escalation must be driven by external deterministic verifiers rather than overconfident small-model logprobs, cutting task cost 71.0% to $0.10962.",
                "parasEn": [
                    "Early academic cascades gated escalation on the small model's own token log-probabilities or self-rated confidence. In agentic production, self-confidence gating fails catastrophically due to Overconfident Hallucination: a small model inventing a non-existent `mark_id=88` frequently emits those tokens at >99% probability!",
                    "Production cascades enforce a strict architectural invariant: escalation signals must originate from an external Deterministic System Verifier. Flash ($0.35/1M) drafts routine actions first, and before side effects execute, the harness checks JSON Schema types, verifies `mark_id` membership in the active Accessibility set, parses generated code via `ast.parse`/typecheckers, and checks 2-turn perceptual framehash stagnation (loop detection).",
                    "With flash_pass_fraction = 0.78 (78%) passing deterministically on Flash and only 22% escalating with verifier diagnostics to Pro ($5.00/1M), total task cost drops to 0.0756M * ($0.35 + 0.22 * $5.00) = $0.10962—saving cost_savings_pct = 71.0% (3.45x reduction) while retaining >99.2% of pure-Pro task resolution!"
                ]
            },
            {
                "gistEn": "Deterministic Python 3 verification audits the 3.21x SoM vision token compression and 71.0% Verifier-Guided Cascade cost savings.",
                "parasEn": [
                    "Executing dist/labs/frontier-ai-agent/frontier_ai_agent_lab.py with standard Python 3 deterministically recomputes both multimodal token and cascade unit-economics ledgers.",
                    "Across turns_per_task = 18, Set-of-Mark grounding with sliding-window compaction reduces vision consumption from raw_4k_total_vision_tokens = 64,800 to som_grounded_total_vision_tokens = 20,160 (vision_token_reduction_x = 3.21) guarded by ui_quiescence_barrier_ms = 180.",
                    "Across 4,200 blended tokens/step at 78% verified Flash pass rate, per-task inference cost drops from all_pro_task_usd = $0.378 to cascade_task_usd = $0.10962—confirming cost_savings_pct = 71.0% (cost_reduction_x = 3.45)."
                ]
            },
            {
                "gistEn": "Ban draft trial-and-error on irreversible commits, cap dense-grid SoM overlays at Top-60 with crop-and-zoom, and apply Pro cache hysteresis.",
                "parasEn": [
                    "Three operational rules safeguard production cascades. First, never allow a draft model to 'try clicking and roll back on error' for irreversible external side effects (submitting payments, deleting records, sending external messages): pre-execution static contract checks must intercept drafts, and terminal commit steps route directly to Frontier Pro plus human/policy confirmation receipts.",
                    "Second, prevent SoM Badge Self-Occlusion on dense spreadsheets or IDEs: rendering 400 opaque badges hides cell numbers! Cap overlays at Top-60 salient outer controls with translucent offset tags, expose a `crop_and_zoom(region)` dual-view tool, and prefer keyboard navigation (`Tab/Enter/Ctrl+F`) inside grids.",
                    "Third, apply Hysteresis Stickiness across model tiers: because Flash and Pro do not share GPU KV tensors, escalating to Pro incurs a full prefill; keep the session pinned on Pro across multi-step debugging sub-goals until tests pass so consecutive hard turns hit warm 0.1x prefix caches instead of ping-ponging."
                ]
            }
        ]
    }
}

NEW_GLOSSARY = [
    ["CPO", 0, "共封装光学（Co-Packaged Optics）：将硅光调制引擎与交换/算力 ASIC 共封装在 <15mm 同基板内省去高耗 DSP 重定时器，576 口 1.6T 机柜立省 10.08 kW。", "cpo-ocs-liquid-power", 1],
    ["ELSFP", 0, "外置可热插拔激光源（External Laser SFP）：将怕高温老化的连续波磷化铟激光器置于前面板冷风区独立热插拔，用保偏光纤向封装内 CPO 硅光引擎供光。", "cpo-ocs-liquid-power", 1],
    ["OCS", 0, "全光电路交换机（Optical Circuit Switch）：利用 MEMS 微反射镜或压电准直器在自由空间直接折射光束，零光电（O-E-O）转换税、12ms 动态重配超算拓扑与绕障。", "cpo-ocs-liquid-power", 1],
    ["sched_ext", 1, "Linux 6.12+ 可编程内核扩展调度类（scx）：支持用经验证器审查的 eBPF 程序在线热加载定制 CPU 派发队列（如按 L3 缓存簇局部调度），并由看门狗兜底退回 EEVDF。", "sched-ext-hugepages", 1],
    ["HugeTLB", 1, "静态预留硬件大页（2 MiB / 1 GiB）：在页表 PMD/PUD 层提前终结地址翻译，将快表（STLB）热覆盖半径扩展 512 倍以上并彻底免除 THP 同步内存规整毛刺。", "sched-ext-hugepages", 1],
    ["Pageserver", 2, "存算分离云原生数据库多版本页存储引擎（如 Neon）：消费 WAL 构建不可变 Image 基线层与 Delta 增量层并归档对象存储，按 GetPage@LSN 物化页面并支撑毫秒级零拷贝分支。", "serverless-wal-pageserver", 1],
    ["Safekeeper", 2, "存算分离数据库日志安全守卫集群：基于 Paxos/Raft 跨可用区多数派仲裁持久化无状态计算节点发来的紧凑 128B WAL 记录，砍掉 64 倍脏页跨网写放大。", "serverless-wal-pageserver", 1],
    ["Maglev", 3, "Google 开源并内置于 Cilium XDP 的一致性哈希负载均衡算法：采用大素数（如 M=65,537）偏好排列查找环，兼顾 O(1) 线速转发与节点扩缩容时 >98.9% 长连接零重置。", "cilium-ebpf-cell-architecture", 1],
    ["Shuffle Sharding", 3, "组合数学混洗分片容灾技术：从 N=64 节点池为每租户哈希分配专属 k=4 虚拟节点子集，构造 C(64,4)=635,376 个虚拟单元，零增机将毒丸爆炸半径压缩 39,711 倍。", "cilium-ebpf-cell-architecture", 1],
    ["MLA", 4, "多头潜空间注意力（Multi-Head Latent Attention）：将多头键值联合投影进 512 维低秩潜向量配 64 维解耦 RoPE，解码期借矩阵吸收免展开直读潜态，斩获 56.89× KV 显存压缩。", "mla-dualpipe-kv-pool", 1],
    ["DualPipe", 4, "大规模 MoE 训练双向对称流水线排程：在流水线首尾镜像挂载权重并对向注入微批流，将流水气泡率腰斩至 8.57% 同时把跨机专家 All-to-All 通信隐藏进本地矩阵乘。", "mla-dualpipe-kv-pool", 1],
    ["Set-of-Mark", 5, "多模态 GUI 智能体视觉数字角标锚定技术（SoM）：融合无障碍树在截图可交互控件包围盒上叠加 [#1..#N] 标号，削减 3.21× 视觉词元并将高分屏点击失误率压至 <1.8%。", "multimodal-computer-use-cascades", 1],
]


def synthesize_section_rewrites(chapters_js_path: Path) -> dict[str, list[dict]]:
    raw = chapters_js_path.read_text(encoding="utf-8")
    m = re.search(r"const newUnits = (\[[\s\S]*?\]);\n  for \(const u of newUnits\)", raw)
    assert m, "Could not parse newUnits from wave64-frontier-chapters.js"
    units = json.loads(m.group(1))
    out = {}
    for u in units:
        cid = u["id"]
        en_ed = EN_EDITIONS[cid]
        sec_list = []
        for idx, (sec_title, sec_html) in enumerate(u["sections"]):
            # Extract clean plain-text paragraphs from authored HTML sections
            paras_raw = re.findall(r"<p>([\s\S]*?)</p>", sec_html)
            clean_paras = []
            for p in paras_raw:
                txt = re.sub(r"<code>([\s\S]*?)</code>", r"`\1`", p)
                txt = re.sub(r"<[^>]+>", "", txt)
                txt = (
                    txt.replace("&lt;", "<")
                    .replace("&gt;", ">")
                    .replace("&amp;", "&")
                    .replace("&quot;", '"')
                    .strip()
                )
                if len(txt) >= 25:
                    clean_paras.append(txt)
            while len(clean_paras) < 3:
                clean_paras.append(u["intro"])
            lead = clean_paras[0][:88] + ("…" if len(clean_paras[0]) > 88 else "")
            sec_list.append(
                {
                    "lead": lead,
                    "gist": sec_title,
                    "callout": u["objectives"][idx % len(u["objectives"])],
                    "paras": clean_paras,
                }
            )
        out[cid] = sec_list
    return out


def main() -> None:
    src = json.loads(SRC_COMPANION.read_text(encoding="utf-8"))
    rewrites = synthesize_section_rewrites(DIST / "wave64-frontier-chapters.js")

    existing_iv_ids = {q["id"] for q in src["interviewBankData"]["questions"]}
    for cid, bundle in COMPANIONS.items():
        sim_key = "sim-" + cid
        src["plainChapterGuides"][cid] = bundle["guide"]
        src["fullSectionRewrites"][cid] = rewrites[cid]
        src["chapterQuizzes"][cid] = bundle["quizzes"]
        src["conceptGenealogyCards"][cid] = bundle["genealogy"]
        src["chapterDeepWalkthroughs"][cid] = bundle["walkthrough"]
        src["chapterMicroSimMap"][cid] = sim_key
        src["microSimDefinitions"][sim_key] = bundle["sim"]
        src["deepMicroSimDefinitions"][sim_key] = bundle["deepSim"]
        src["plainDiagramGuides"][bundle["svgStem"]] = bundle["diagramGuide"]
        iv = bundle["iv"]
        if iv["id"] in existing_iv_ids:
            src["interviewBankData"]["questions"] = [
                iv if q["id"] == iv["id"] else q for q in src["interviewBankData"]["questions"]
            ]
        else:
            src["interviewBankData"]["questions"].append(iv)
            existing_iv_ids.add(iv["id"])

    SRC_COMPANION.write_text(json.dumps(src, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Update dist/i18n-en-editions.js
    en_path = DIST / "i18n-en-editions.js"
    en_raw = en_path.read_text(encoding="utf-8")
    m_en = re.search(r"const infraEnglishEditions = (\{[\s\S]*\});\s*globalThis\.infraEnglishEditions", en_raw)
    assert m_en, "Could not parse infraEnglishEditions"
    en_obj = json.loads(m_en.group(1))
    for cid, ed in EN_EDITIONS.items():
        # Normalize termsEn tuple order to [zhTerm, enTerm, enDefinition] matching existing 99 chapters
        ed_copy = dict(ed)
        ed_copy["termsEn"] = [
            [t[1], t[0], t[2]] if re.search(r"[\u4e00-\u9fff]", str(t[1])) and not re.search(r"[\u4e00-\u9fff]", str(t[0])) else t
            for t in ed["termsEn"]
        ]
        en_obj[cid] = ed_copy
    total_secs = sum(len(v["sectionsEn"]) for v in en_obj.values())
    new_en_js = (
        f"/* Native English Systems Engineering Editions, Section Headings, Full Section Prose & Interview Pitch Cards ({len(en_obj)} Chapters / {total_secs} Sections). */\n"
        f"const infraEnglishEditions = {json.dumps(en_obj, ensure_ascii=False)};\n"
        "globalThis.infraEnglishEditions = infraEnglishEditions;\n"
    )
    en_path.write_text(new_en_js, encoding="utf-8")

    # Update dist/glossary-data.js & sync inlineGlossaryTerms in dist/reading-comfort.js
    gl_path = DIST / "glossary-data.js"
    gl_raw = gl_path.read_text(encoding="utf-8")
    m_gl = re.search(r"globalThis\.__infraBeginnerGlossary\s*=\s*(\[[\s\S]*\]);", gl_raw)
    if not m_gl:
        m_gl = re.search(r"__registerInfraGlossary\((\[[\s\S]*\])\);", gl_raw)
    assert m_gl, "Could not parse glossary-data.js array"
    gl_arr = json.loads(m_gl.group(1))
    known_terms = {row[0] for row in gl_arr}
    for row in NEW_GLOSSARY:
        if row[0] not in known_terms:
            gl_arr.append(row)
            known_terms.add(row[0])
    gl_updated = gl_raw[: m_gl.start(1)] + json.dumps(gl_arr, ensure_ascii=False) + gl_raw[m_gl.end(1) :]
    gl_path.write_text(gl_updated, encoding="utf-8")

    rc_path = DIST / "reading-comfort.js"
    rc_raw = rc_path.read_text(encoding="utf-8")
    sorted_terms = sorted((row[0] for row in gl_arr), key=lambda t: (-len(t), t))
    rc_updated, n_sub = re.subn(
        r"const inlineGlossaryTerms=\[[^\n]+\];",
        "const inlineGlossaryTerms=" + json.dumps(sorted_terms, ensure_ascii=False) + ";",
        rc_raw,
        count=1,
    )
    assert n_sub == 1, "Failed to update inlineGlossaryTerms in reading-comfort.js"
    rc_path.write_text(rc_updated, encoding="utf-8")

    print(
        json.dumps(
            {
                "companion_chapters": len(src["plainChapterGuides"]),
                "interview_bank_questions": len(src["interviewBankData"]["questions"]),
                "english_editions": len(en_obj),
                "english_sections": total_secs,
                "glossary_terms": len(gl_arr),
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
