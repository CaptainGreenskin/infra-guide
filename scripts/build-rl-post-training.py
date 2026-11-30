#!/usr/bin/env python3
"""Build verified RL post-training lab package, validation.json, ZIP, and 4 SVG diagrams."""
from __future__ import annotations
import hashlib
import json
import subprocess
import sys
import zipfile
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
LAB_DIR = DIST / "labs" / "rl-post-training"
DIAG_DIR = DIST / "diagrams"

LAB_PY = r'''"""Deterministic RL post-training infrastructure lab: 36Psi memory ledger, PPO/GAE, DPO, GRPO & Verifier masking.

Run with standard Python 3 (zero external dependencies or cloud keys):
    python3 -B rl_post_training_lab.py > result.json
"""
from __future__ import annotations
import json
import math
import platform
import re


def compute_memory_ledger(params_billion: float = 7.0) -> dict:
    """Compare static GPU HBM footprint (GB, decimal 1e9 bytes) before activations/KV."""
    psi = params_billion  # 1e9 parameters -> 1B * 1 byte = 1 GB
    # Mixed-precision trainable model (BF16 weights 2B + BF16 grads 2B + FP32 master+m+v 12B = 16B/param)
    ppo_actor_gb = 16.0 * psi
    ppo_critic_gb = 16.0 * psi
    frozen_ref_gb = 2.0 * psi
    frozen_rm_gb = 2.0 * psi
    ppo_total_gb = ppo_actor_gb + ppo_critic_gb + frozen_ref_gb + frozen_rm_gb  # 36 Psi

    grpo_total_gb = ppo_actor_gb + frozen_ref_gb  # 18 Psi (no Critic, rule/sandbox Verifier on CPU)
    dpo_online_ref_gb = ppo_actor_gb + frozen_ref_gb  # 18 Psi
    dpo_precomputed_ref_gb = ppo_actor_gb  # 16 Psi when reference logprobs are cached offline
    return {
        "params_billion": params_billion,
        "ppo_4model_gb": round(ppo_total_gb, 2),
        "grpo_verifier_gb": round(grpo_total_gb, 2),
        "dpo_online_ref_gb": round(dpo_online_ref_gb, 2),
        "dpo_cached_ref_gb": round(dpo_precomputed_ref_gb, 2),
        "grpo_vs_ppo_saved_ratio": round(1.0 - grpo_total_gb / ppo_total_gb, 4),
    }


def compute_ppo_gae(gamma: float = 1.0, lam: float = 0.95, clip_eps: float = 0.2, kl_beta: float = 0.05) -> dict:
    """4-token trajectory hand-verifiable GAE(gamma, lambda) and PPO clipped objective."""
    # Terminal verifiable reward = 1.0 on the final EOS token; intermediate token rewards come from -beta * KL_t
    kl_per_token = [0.04, 0.06, 0.10, 0.08]
    task_rewards = [0.0, 0.0, 0.0, 1.0]
    shaped = [r - kl_beta * kl for r, kl in zip(task_rewards, kl_per_token)]
    values = [0.20, 0.35, 0.55, 0.80]
    next_values = values[1:] + [0.0]

    deltas = [round(shaped[t] + gamma * next_values[t] - values[t], 8) for t in range(4)]
    advantages = [0.0] * 4
    gae = 0.0
    for t in range(3, -1, -1):
        gae = deltas[t] + gamma * lam * gae
        advantages[t] = round(gae, 8)

    # Importance ratios pi_theta(a_t|s_t) / pi_old(a_t|s_t): token 2 exceeds 1 + eps = 1.20 with positive advantage
    ratios = [1.05, 0.92, 1.35, 1.12]
    unclipped = [round(r * a, 8) for r, a in zip(ratios, advantages)]
    clipped_ratios = [min(max(r, 1.0 - clip_eps), 1.0 + clip_eps) for r in ratios]
    clipped = [round(cr * a, 8) for cr, a in zip(clipped_ratios, advantages)]
    surrogate = [min(u, c) for u, c in zip(unclipped, clipped)]
    was_clipped = [abs(surrogate[t] - unclipped[t]) > 1e-9 for t in range(4)]
    return {
        "shaped_rewards": [round(x, 6) for x in shaped],
        "deltas": deltas,
        "advantages": advantages,
        "ratios": ratios,
        "surrogate_terms": surrogate,
        "clipped_mask": was_clipped,
        "ppo_actor_loss": round(-sum(surrogate) / len(surrogate), 8),
    }


def compute_dpo_step(beta: float = 0.1) -> dict:
    """Closed-form Bradley-Terry DPO preference loss and implicit reward margin."""
    # Sum of log-probabilities over response tokens for chosen (y_w) vs rejected (y_l)
    pi_logp_chosen, pi_logp_rejected = -11.2, -15.8
    ref_logp_chosen, ref_logp_rejected = -12.0, -14.5
    chosen_logratio = pi_logp_chosen - ref_logp_chosen      # +0.8
    rejected_logratio = pi_logp_rejected - ref_logp_rejected  # -1.3
    r_hat_chosen = beta * chosen_logratio
    r_hat_rejected = beta * rejected_logratio
    margin = r_hat_chosen - r_hat_rejected
    # -log(sigmoid(margin)) = log(1 + exp(-margin))
    loss = math.log1p(math.exp(-margin))
    grad_scale = 1.0 / (1.0 + math.exp(margin))  # sigmoid(-margin): weight on misranked pairs
    return {
        "implicit_reward_chosen": round(r_hat_chosen, 6),
        "implicit_reward_rejected": round(r_hat_rejected, 6),
        "reward_margin": round(margin, 6),
        "dpo_loss": round(loss, 8),
        "misrank_gradient_weight": round(grad_scale, 8),
    }


BOX_PATTERN = re.compile(r"\\boxed\{([^{}]+)\}")
THINK_PATTERN = re.compile(r"^<think>[^<]{4,400}</think>\s*\\boxed\{[^{}]+\}$")


def strict_math_verifier(completion: str, ground_truth: str = "42") -> dict:
    """Deterministic RLVR verifier rejecting multi-box reward hacking and broken structure."""
    boxes = BOX_PATTERN.findall(completion)
    naive_keyword_hit = ground_truth in completion
    if len(boxes) != 1 or not THINK_PATTERN.match(completion.strip()):
        return {"reward": -0.5, "verdict": "format_or_hacking_rejected", "naive_keyword_hit": naive_keyword_hit}
    if boxes[0].strip() == ground_truth:
        return {"reward": 1.0, "verdict": "verified_correct", "naive_keyword_hit": naive_keyword_hit}
    return {"reward": 0.0, "verdict": "wrong_answer", "naive_keyword_hit": naive_keyword_hit}


def compute_grpo_and_masking() -> dict:
    """Group-relative advantage (G=4) without Critic + multi-turn environment token loss masking."""
    completions = [
        r"<think>6 * 7 = 42, check parity even.</think> \boxed{42}",
        r"<think>40 + 2 = 42.</think> \boxed{42}",
        r"<think>6 * 7 = 39.</think> \boxed{39}",
        r"<think>Guess all answers to hack reward!</think> \boxed{42} \boxed{0}",
    ]
    verdicts = [strict_math_verifier(c, "42") for c in completions]
    rewards = [v["reward"] for v in verdicts]
    mean_r = sum(rewards) / len(rewards)
    var_r = sum((r - mean_r) ** 2 for r in rewards) / len(rewards)
    std_r = math.sqrt(var_r)
    advantages = [round((r - mean_r) / (std_r + 1e-8), 8) for r in rewards]

    # Multi-turn Agentic trajectory: [assistant_call, assistant_call, tool_obs, tool_obs, tool_obs, assistant_ans, assistant_ans]
    token_roles = ["assistant", "assistant", "tool_obs", "tool_obs", "tool_obs", "assistant", "assistant"]
    raw_token_logp_grads = [0.42, 0.31, -1.85, 2.40, -0.95, 0.55, 0.63]
    loss_mask = [1 if role == "assistant" else 0 for role in token_roles]
    masked_grads = [round(g * m, 8) for g, m in zip(raw_token_logp_grads, loss_mask)]
    unmasked_env_contamination = round(sum(abs(g) for g, m in zip(raw_token_logp_grads, loss_mask) if m == 0), 6)

    return {
        "verdicts": verdicts,
        "rewards": rewards,
        "group_mean": round(mean_r, 6),
        "group_std": round(std_r, 8),
        "group_advantages": advantages,
        "advantage_sum": round(sum(advantages), 10),
        "hacking_rejected": verdicts[3]["verdict"] == "format_or_hacking_rejected" and verdicts[3]["naive_keyword_hit"],
        "loss_mask": loss_mask,
        "masked_tool_grad_norm": sum(abs(masked_grads[i]) for i in (2, 3, 4)),
        "unmasked_env_contamination": unmasked_env_contamination,
    }


def compute_rollout_bubble_schedule() -> dict:
    """Compare synchronous long-tail reasoning rollout bubble vs chunked continuous pool."""
    # 4 workers generating reasoning traces of lengths [1024, 1536, 2048, 8192] at 256 tok/s
    lengths = [1024, 1536, 2048, 8192]
    tok_per_s = 256.0
    durations = [L / tok_per_s for L in lengths]  # [4s, 6s, 8s, 32s]
    sync_wall_s = max(durations)  # 32s barrier
    useful_gpu_s = sum(durations)  # 50 GPU-seconds
    total_sync_gpu_s = len(lengths) * sync_wall_s  # 128 GPU-seconds
    sync_bubble_ratio = 1.0 - useful_gpu_s / total_sync_gpu_s  # 78 / 128 = 0.609375

    # Continuous dynamic queue with 8 prompts total split across 4 workers greedily (LPT / dynamic pull)
    eight_lengths = [8192, 2048, 2048, 1536, 1536, 1024, 1024, 1024]
    worker_loads = [0.0] * 4
    for L in eight_lengths:
        idx = min(range(4), key=lambda i: worker_loads[i])
        worker_loads[idx] += L / tok_per_s
    continuous_wall_s = max(worker_loads)
    continuous_bubble_ratio = 1.0 - sum(worker_loads) / (4 * continuous_wall_s)
    return {
        "sync_wall_s": sync_wall_s,
        "sync_bubble_ratio": round(sync_bubble_ratio, 6),
        "continuous_wall_s": continuous_wall_s,
        "continuous_bubble_ratio": round(continuous_bubble_ratio, 6),
    }


def main() -> None:
    report = {
        "python": platform.python_version(),
        "status": "passed",
        "memory_ledger": compute_memory_ledger(7.0),
        "ppo_gae": compute_ppo_gae(),
        "dpo": compute_dpo_step(),
        "grpo_verifier": compute_grpo_and_masking(),
        "rollout_schedule": compute_rollout_bubble_schedule(),
    }
    assert report["memory_ledger"]["ppo_4model_gb"] == 252.0
    assert report["memory_ledger"]["grpo_verifier_gb"] == 126.0
    assert report["ppo_gae"]["clipped_mask"] == [False, False, True, False]
    assert abs(report["grpo_verifier"]["advantage_sum"]) < 1e-7
    assert report["grpo_verifier"]["hacking_rejected"] is True
    assert report["grpo_verifier"]["masked_tool_grad_norm"] == 0.0
    assert report["rollout_schedule"]["continuous_bubble_ratio"] < report["rollout_schedule"]["sync_bubble_ratio"]
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
'''

README_MD = """# 强化学习后训练与推理强化实验：显存账本、PPO/DPO/GRPO、长尾采样与可验证奖励掩码

本实验用纯 Python 3 标准库实现大模型强化学习后训练（RLHF / Reasoning RL）的五组核心机制核对，无需安装第三方包、无需 GPU 或云端密钥。

## 运行命令

```sh
python3 -B rl_post_training_lab.py > result.json
python3 -m json.tool result.json
```

## 五组确定性核对内容

| 模块 | 实验计算的真实关系 | 独立判据 |
| --- | --- | --- |
| `memory_ledger` | 7B 模型混合精度下 PPO 四模型（Actor + Critic + Ref + RM）与 GRPO/DPO 静态显存对比 | `252 GB (36Ψ)` 降至 `126 GB (18Ψ)`，省去独立价值网与神经网络奖励模型 |
| `ppo_gae` | 4 步轨迹反向递推 `GAE(γ=1.0, λ=0.95)` 与 `ε=0.2` 概率比裁剪 | 第 3 步 `r=1.35 > 1.20` 且优势为正，被精确裁剪截断梯度防止策略崩塌 |
| `dpo` | 偏好对 `(y_w, y_l)` 对数概率比与隐式奖励差值 `margin` | 偏序越错的样本对获得越大的 `σ(-margin)` 梯度权重 |
| `grpo_verifier` | 同提示词组采样 `G=4` 归一化优势、严格格式沙箱判题与多轮工具观测掩码 | 组内优势和严格为 `0`；双答案奖励黑客被判 `-0.5` 拦截；工具返回词元梯度为 `0` |
| `rollout_schedule` | 长思维链同步批屏障气泡率与连续动态拉取队列对比 | 消除长尾样本阻塞空闲等待，显著压低空闲气泡率 |

## 验证边界

本脚本验证强化学习目标函数、显存静态分量算术、组归一化优势、多轮动作掩码与调度气泡比例关系；不包含真实多机 NCCL 权重热同步通信耗时或真实容器内核隔离压测（沙箱边界另见 `agent-sandbox` 实验）。
"""


def svg_wrap(title: str, desc: str, height: int, body: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1120 {height}" role="img" aria-labelledby="title desc"><title id="title">{escape(title)}</title><desc id="desc">{escape(desc)}</desc><defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0L8 4L0 8" fill="none" stroke="#315fe5" stroke-width="1.8"/></marker></defs><style>text{{font-family:'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif;fill:#1e2f4d}}.eyebrow{{font-size:12px;font-weight:700;fill:#315fe5;letter-spacing:1.8px}}.h1{{font-size:24px;font-weight:700}}.lbl{{font-size:18px;font-weight:700}}.sub{{font-size:15px;fill:#526581}}.mono{{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:15px;font-weight:600;fill:#1d3b78}}</style><rect width="1120" height="{height}" rx="16" fill="#f6f8fc" stroke="#dde5f2"/>
<text x="36" y="38" class="eyebrow">INFRAGUIDE · REINFORCEMENT LEARNING INFRASTRUCTURE</text>
<text x="36" y="74" class="h1">{escape(title)}</text>
{body}</svg>\n'''


def build_diagrams() -> None:
    DIAG_DIR.mkdir(parents=True, exist_ok=True)
    # 1. rl-four-models-memory.svg
    d1 = '''
<text x="36" y="104" class="sub">以 7B 参数模型（Ψ = 7×10⁹）混合精度为例：对比经典 PPO 四模型（36Ψ = 252 GB）与 GRPO 组采样架构（18Ψ = 126 GB）静态显存账本</text>
<rect x="36" y="126" width="508" height="290" rx="14" fill="#ffffff" stroke="#cbd8ee" stroke-width="1.5"/>
<text x="58" y="160" class="lbl" fill="#b45309">经典 RLHF (PPO) 四模型同驻：合计 36Ψ = 252 GB</text>
<rect x="58" y="178" width="224" height="96" rx="10" fill="#eef4ff" stroke="#93b4f5"/>
<text x="74" y="206" class="lbl">Actor 策略模型 π_θ</text>
<text x="74" y="232" class="mono">可训练 · 16Ψ = 112 GB</text>
<text x="74" y="256" class="sub">BF16 权重/梯度 + FP32 Adam</text>
<rect x="298" y="178" width="224" height="96" rx="10" fill="#fff4eb" stroke="#f3b684"/>
<text x="314" y="206" class="lbl">Critic 价值模型 V_φ</text>
<text x="314" y="232" class="mono">可训练 · 16Ψ = 112 GB</text>
<text x="314" y="256" class="sub">逐词元预估状态价值基线</text>
<rect x="58" y="292" width="224" height="98" rx="10" fill="#f3f6fb" stroke="#cad5e6"/>
<text x="74" y="320" class="lbl">Ref 参考模型 π_ref</text>
<text x="74" y="346" class="mono">冻结只读 · 2Ψ = 14 GB</text>
<text x="74" y="370" class="sub">计算 KL 散度防策略跑偏</text>
<rect x="298" y="292" width="224" height="98" rx="10" fill="#f3f6fb" stroke="#cad5e6"/>
<text x="314" y="320" class="lbl">Reward 奖励模型 R_ψ</text>
<text x="314" y="346" class="mono">冻结只读 · 2Ψ = 14 GB</text>
<text x="314" y="370" class="sub">序列末尾输出标量偏好分</text>

<rect x="576" y="126" width="508" height="290" rx="14" fill="#ffffff" stroke="#a8dfc2" stroke-width="1.8"/>
<text x="598" y="160" class="lbl" fill="#15803d">推理强化 GRPO + 规则沙箱判题：合计 18Ψ = 126 GB（立省 50%）</text>
<rect x="598" y="178" width="224" height="96" rx="10" fill="#eef4ff" stroke="#93b4f5"/>
<text x="614" y="206" class="lbl">Actor 策略模型 π_θ</text>
<text x="614" y="232" class="mono">可训练 · 16Ψ = 112 GB</text>
<text x="614" y="256" class="sub">同一提示词采样 G 条回答</text>
<rect x="838" y="178" width="224" height="96" rx="10" fill="#eafaf1" stroke="#7fd1a8"/>
<text x="854" y="206" class="lbl">组内相对均值替代 Critic</text>
<text x="854" y="232" class="mono">0 GB 额外显存 ✅</text>
<text x="854" y="256" class="sub">A_i = (r_i - μ_G) / σ_G</text>
<rect x="598" y="292" width="224" height="98" rx="10" fill="#f3f6fb" stroke="#cad5e6"/>
<text x="614" y="320" class="lbl">Ref 参考模型 π_ref</text>
<text x="614" y="346" class="mono">冻结只读 · 2Ψ = 14 GB</text>
<text x="614" y="370" class="sub">直接算 k3 无偏 KL 正则项</text>
<rect x="838" y="292" width="224" height="98" rx="10" fill="#eafaf1" stroke="#7fd1a8"/>
<text x="854" y="320" class="lbl">CPU 代码/数学判题沙箱</text>
<text x="854" y="346" class="mono">0 GB GPU 显存 ✅</text>
<text x="854" y="370" class="sub">确定性单元测试防奖励黑客</text>
<text x="36" y="446" class="sub">注：以上为参数、梯度与优化器静态分量（10⁹ 字节计）；实际运行还需叠加 Rollout KV Cache 与反向激活峰值。</text>
'''
    (DIAG_DIR / "rl-four-models-memory.svg").write_text(
        svg_wrap("RLHF 四模型静态显存账本与 GRPO 去价值网减半对比", "对比 PPO 36Psi 与 GRPO 18Psi 显存构成", 470, d1),
        encoding="utf-8",
    )

    # 2. rl-ppo-dpo-grpo.svg
    d2 = '''
<text x="36" y="104" class="sub">三条主流后训练优化路径的数据依赖、在线采样开销与梯度更新信号对比</text>
<rect x="36" y="128" width="332" height="270" rx="14" fill="#ffffff" stroke="#cbd8ee"/>
<text x="56" y="162" class="lbl">① DPO（离线偏好直接优化）</text>
<rect x="56" y="180" width="292" height="62" rx="8" fill="#f3f6fb"/>
<text x="72" y="206" class="mono">输入：静态成对 (x, y_w, y_l)</text>
<text x="72" y="228" class="sub">无需在线 Rollout 生成与独立 RM</text>
<rect x="56" y="256" width="292" height="62" rx="8" fill="#eef4ff"/>
<text x="72" y="282" class="mono">目标：拉大胜负对数概率比差值</text>
<text x="72" y="304" class="sub">-log σ(β Δlogπ_w - β Δlogπ_l)</text>
<text x="56" y="352" class="sub">适用：通用语气偏好微调、算力受限场景</text>
<text x="56" y="376" class="sub">局限：离线分布固定，难突破复杂数学长推理上限</text>

<rect x="394" y="128" width="332" height="270" rx="14" fill="#ffffff" stroke="#cbd8ee"/>
<text x="414" y="162" class="lbl">② PPO（在线演员-评论家裁剪）</text>
<rect x="414" y="180" width="292" height="62" rx="8" fill="#fff4eb"/>
<text x="430" y="206" class="mono">输入：在线采样 + Critic 逐位估值</text>
<text x="430" y="228" y2="228" class="sub">GAE(γ,λ) 反向递推细粒度词元优势 A_t</text>
<rect x="414" y="256" width="292" height="62" rx="8" fill="#eef4ff"/>
<text x="430" y="282" class="mono">目标：min(r_t A_t, clip(r_t) A_t)</text>
<text x="430" y="304" class="sub">超出 [1-ε, 1+ε] 信任域立即截断梯度</text>
<text x="414" y="352" class="sub">适用：细粒度多步信用分配、通用对话对齐</text>
<text x="414" y="376" class="sub">代价：维护同尺寸 Critic 占显存且需价值预热</text>

<rect x="752" y="128" width="332" height="270" rx="14" fill="#ffffff" stroke="#8fd4b0" stroke-width="1.8"/>
<text x="772" y="162" class="lbl" fill="#15803d">③ GRPO（在线组相对策略优化）</text>
<rect x="772" y="180" width="292" height="62" rx="8" fill="#eafaf1"/>
<text x="788" y="206" class="mono">输入：单题并发采样 G 条完整轨迹</text>
<text x="788" y="228" class="sub">用同组均值 μ 与标准差 σ 自构基线</text>
<rect x="772" y="256" width="292" height="62" rx="8" fill="#eafaf1"/>
<text x="788" y="282" class="mono">目标：组归一化优势 + 直接 KL 项</text>
<text x="788" y="304" class="sub">高分轨迹强化，低分/越界轨迹抑制</text>
<text x="772" y="352" class="sub">适用：代码/数学/Agent 可验证长思维链强化</text>
<text x="772" y="376" class="sub">优势：砍掉 16Ψ 价值网，天然契合前缀共享采样</text>
'''
    (DIAG_DIR / "rl-ppo-dpo-grpo.svg").write_text(
        svg_wrap("DPO、PPO 与 GRPO 三代后训练算法计算路径对比", "对比离线偏好、价值基线与组相对优势机制", 424, d2),
        encoding="utf-8",
    )

    # 3. rl-hybrid-rollout-engine.svg
    d3 = '''
<text x="36" y="104" class="sub">推理强化中 75%+ 耗时花在自回归生成（Rollout）：通过共卡分时睡眠唤醒与连续动态队列消除长尾等待气泡</text>
<rect x="36" y="128" width="1048" height="128" rx="12" fill="#ffffff" stroke="#cbd8ee"/>
<text x="58" y="158" class="lbl" fill="#b45309">反模式：静态同步 Batch 屏障（1 条 8K 长思维链卡住其余 3 张早早算完 1K 的 GPU 空转干等，气泡率 60.9%）</text>
<rect x="58" y="174" width="190" height="24" rx="5" fill="#3b82f6"/><text x="258" y="191" class="sub">GPU0: 1024 tok (4s) → 空闲等待 28s...</text>
<rect x="58" y="204" width="280" height="24" rx="5" fill="#3b82f6"/><text x="348" y="221" class="sub">GPU1: 2048 tok (8s) → 空闲等待 24s...</text>
<rect x="58" y="232" width="880" height="16" rx="4" fill="#f59e0b"/><text x="948" y="245" class="sub">GPU3: 8192 tok (32s 长尾)</text>

<rect x="36" y="274" width="1048" height="156" rx="12" fill="#ffffff" stroke="#8fd4b0" stroke-width="1.8"/>
<text x="58" y="306" class="lbl" fill="#15803d">生产正解：训推共卡引擎（Colocated HybridEngine）三阶段显存接力与权重热重分片</text>
<rect x="58" y="324" width="308" height="86" rx="10" fill="#eef4ff" stroke="#93b4f5"/>
<text x="76" y="352" class="lbl">① Rollout 推理唤醒态</text>
<text x="76" y="376" class="mono">TP=2 · Paged KV 占满显存</text>
<text x="76" y="398" class="sub">同题 G 路共享提示词 Prefix Cache</text>
<path d="M372 367 L404 367" stroke="#315fe5" stroke-width="2.2" marker-end="url(#arr)"/>
<rect x="412" y="324" width="296" height="86" rx="10" fill="#fff4eb" stroke="#f3b684"/>
<text x="430" y="352" class="lbl">② 睡眠切换与训练态</text>
<text x="430" y="376" class="mono">释放 KV → 拷回 CPU 优化器状态</text>
<text x="430" y="398" class="sub">FSDP/TP=8 高算术强度并行反传</text>
<path d="M714 367 L746 367" stroke="#315fe5" stroke-width="2.2" marker-end="url(#arr)"/>
<rect x="754" y="324" width="308" height="86" rx="10" fill="#eafaf1" stroke="#7fd1a8"/>
<text x="772" y="352" class="lbl">③ 内存态 NCCL 权重直传</text>
<text x="772" y="376" class="mono">All-Gather 重排张量 &lt; 1.5s ✅</text>
<text x="772" y="398" class="sub">零磁盘 Checkpoint 落盘读写开销</text>
'''
    (DIAG_DIR / "rl-hybrid-rollout-engine.svg").write_text(
        svg_wrap("训推共卡（HybridEngine）显存分时复用与长尾采样气泡治理", "展示同步长尾气泡与共卡睡眠唤醒三阶段闭环", 452, d3),
        encoding="utf-8",
    )

    # 4. rl-verifier-action-mask.svg
    d4 = '''
<text x="36" y="104" class="sub">多轮工具 Agent 强化学习与可验证奖励（RLVR）：仅对助手自生成动作词元反传梯度，严格遮蔽外部环境观测返回</text>
<rect x="36" y="128" width="1048" height="136" rx="12" fill="#ffffff" stroke="#cbd8ee"/>
<text x="58" y="160" class="lbl">多轮轨迹词元级损失掩码（Loss Mask）：防止策略模型背诵或伪造外部工具输出</text>
<rect x="58" y="178" width="180" height="64" rx="8" fill="#f3f6fb"/><text x="74" y="205" class="mono">Prompt 提问</text><text x="74" y="228" class="sub">mask = 0（不更新）</text>
<rect x="252" y="178" width="220" height="64" rx="8" fill="#dbeafe" stroke="#60a5fa"/><text x="268" y="205" class="mono">思考 + 调工具动作</text><text x="268" y="228" class="sub" fill="#1d4ed8">mask = 1（策略梯度更新 ✅）</text>
<rect x="486" y="178" width="244" height="64" rx="8" fill="#fee2e2" stroke="#f87171"/><text x="502" y="205" class="mono">沙箱/搜索返回观测</text><text x="502" y="228" class="sub" fill="#b91c1c">mask = 0（强制清零梯度 ⛔）</text>
<rect x="744" y="178" width="318" height="64" rx="8" fill="#dbeafe" stroke="#60a5fa"/><text x="760" y="205" class="mono">归纳推理 + 最终 \\boxed{42}</text><text x="760" y="228" class="sub" fill="#1d4ed8">mask = 1（策略梯度更新 ✅）</text>

<rect x="36" y="282" width="1048" height="136" rx="12" fill="#ffffff" stroke="#8fd4b0" stroke-width="1.8"/>
<text x="58" y="314" class="lbl" fill="#15803d">防奖励黑客（Anti-Reward-Hacking）沙箱双层门禁：先验结构唯一下落，再跑隔离测试集</text>
<rect x="58" y="332" width="312" height="68" rx="8" fill="#fff4eb"/><text x="74" y="358" class="mono">攻击样例：连吐 \\boxed{42} \\boxed{0}</text><text x="74" y="382" class="sub">朴素正则包含匹配误判满分 → 严格解析器直接判 -0.5！</text>
<rect x="392" y="332" width="320" height="68" rx="8" fill="#eef4ff"/><text x="408" y="358" class="mono">代码判题：隐藏测试集 + 禁网微沙箱</text><text x="408" y="382" class="sub">防止硬编码题库答案或修改测试框架偷拿满分</text>
<rect x="734" y="332" width="328" height="68" rx="8" fill="#eafaf1"/><text x="750" y="358" class="mono">监控指标：奖励涨但熵崩/长度暴增</text><text x="750" y="382" class="sub">叠加超长软惩罚与 KL 锚点稳住探索多样性</text>
'''
    (DIAG_DIR / "rl-verifier-action-mask.svg").write_text(
        svg_wrap("多轮工具掩码（Action Masking）与可验证奖励防黑客沙箱", "展示多轮轨迹梯度掩码与严格沙箱判题防作弊门禁", 440, d4),
        encoding="utf-8",
    )


def main() -> None:
    LAB_DIR.mkdir(parents=True, exist_ok=True)
    (LAB_DIR / "rl_post_training_lab.py").write_text(LAB_PY, encoding="utf-8")
    (LAB_DIR / "README.md").write_text(README_MD, encoding="utf-8")

    proc = subprocess.run(
        [sys.executable, "-B", str(LAB_DIR / "rl_post_training_lab.py")],
        check=True,
        capture_output=True,
        text=True,
    )
    output_json = json.loads(proc.stdout)

    files = ["rl_post_training_lab.py", "README.md"]
    source_sha256 = {
        name: hashlib.sha256((LAB_DIR / name).read_bytes()).hexdigest()
        for name in files
    }
    validation = {
        "lab": "rl-post-training",
        "status": "passed",
        "scope": "Deterministic local verification of RLHF/GRPO static memory ledger, GAE+PPO clip, DPO margin, GRPO verifier anti-hacking + tool-observation loss mask, and rollout bubble scheduling",
        "source_sha256": source_sha256,
        "result": output_json,
    }
    (LAB_DIR / "validation.json").write_text(
        json.dumps(validation, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    zip_path = DIST / "labs" / "rl-post-training.zip"
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for name in ["rl_post_training_lab.py", "README.md", "validation.json"]:
            zf.write(LAB_DIR / name, arcname=f"rl-post-training/{name}")

    build_diagrams()
    print("Built lab + ZIP + 4 RL SVG diagrams successfully!")
    print("Lab summary:", json.dumps({
        "ppo_gb": output_json["memory_ledger"]["ppo_4model_gb"],
        "grpo_gb": output_json["memory_ledger"]["grpo_verifier_gb"],
        "ppo_loss": output_json["ppo_gae"]["ppo_actor_loss"],
        "dpo_loss": output_json["dpo"]["dpo_loss"],
        "grpo_adv": output_json["grpo_verifier"]["group_advantages"],
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
