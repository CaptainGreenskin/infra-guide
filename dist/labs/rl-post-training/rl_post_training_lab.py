"""Deterministic RL post-training infrastructure lab: 36Psi memory ledger, PPO/GAE, DPO, GRPO & Verifier masking.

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
