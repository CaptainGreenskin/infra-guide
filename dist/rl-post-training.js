/* Original Chinese Reinforcement Learning & Post-Training Infrastructure chapters (A3.10-A3.13). */
const rlPostTrainingFiles = {"rl_post_training_lab.py": "\"\"\"Deterministic RL post-training infrastructure lab: 36Psi memory ledger, PPO/GAE, DPO, GRPO & Verifier masking.\n\nRun with standard Python 3 (zero external dependencies or cloud keys):\n    python3 -B rl_post_training_lab.py > result.json\n\"\"\"\nfrom __future__ import annotations\nimport json\nimport math\nimport platform\nimport re\n\n\ndef compute_memory_ledger(params_billion: float = 7.0) -> dict:\n    \"\"\"Compare static GPU HBM footprint (GB, decimal 1e9 bytes) before activations/KV.\"\"\"\n    psi = params_billion  # 1e9 parameters -> 1B * 1 byte = 1 GB\n    # Mixed-precision trainable model (BF16 weights 2B + BF16 grads 2B + FP32 master+m+v 12B = 16B/param)\n    ppo_actor_gb = 16.0 * psi\n    ppo_critic_gb = 16.0 * psi\n    frozen_ref_gb = 2.0 * psi\n    frozen_rm_gb = 2.0 * psi\n    ppo_total_gb = ppo_actor_gb + ppo_critic_gb + frozen_ref_gb + frozen_rm_gb  # 36 Psi\n\n    grpo_total_gb = ppo_actor_gb + frozen_ref_gb  # 18 Psi (no Critic, rule/sandbox Verifier on CPU)\n    dpo_online_ref_gb = ppo_actor_gb + frozen_ref_gb  # 18 Psi\n    dpo_precomputed_ref_gb = ppo_actor_gb  # 16 Psi when reference logprobs are cached offline\n    return {\n        \"params_billion\": params_billion,\n        \"ppo_4model_gb\": round(ppo_total_gb, 2),\n        \"grpo_verifier_gb\": round(grpo_total_gb, 2),\n        \"dpo_online_ref_gb\": round(dpo_online_ref_gb, 2),\n        \"dpo_cached_ref_gb\": round(dpo_precomputed_ref_gb, 2),\n        \"grpo_vs_ppo_saved_ratio\": round(1.0 - grpo_total_gb / ppo_total_gb, 4),\n    }\n\n\ndef compute_ppo_gae(gamma: float = 1.0, lam: float = 0.95, clip_eps: float = 0.2, kl_beta: float = 0.05) -> dict:\n    \"\"\"4-token trajectory hand-verifiable GAE(gamma, lambda) and PPO clipped objective.\"\"\"\n    # Terminal verifiable reward = 1.0 on the final EOS token; intermediate token rewards come from -beta * KL_t\n    kl_per_token = [0.04, 0.06, 0.10, 0.08]\n    task_rewards = [0.0, 0.0, 0.0, 1.0]\n    shaped = [r - kl_beta * kl for r, kl in zip(task_rewards, kl_per_token)]\n    values = [0.20, 0.35, 0.55, 0.80]\n    next_values = values[1:] + [0.0]\n\n    deltas = [round(shaped[t] + gamma * next_values[t] - values[t], 8) for t in range(4)]\n    advantages = [0.0] * 4\n    gae = 0.0\n    for t in range(3, -1, -1):\n        gae = deltas[t] + gamma * lam * gae\n        advantages[t] = round(gae, 8)\n\n    # Importance ratios pi_theta(a_t|s_t) / pi_old(a_t|s_t): token 2 exceeds 1 + eps = 1.20 with positive advantage\n    ratios = [1.05, 0.92, 1.35, 1.12]\n    unclipped = [round(r * a, 8) for r, a in zip(ratios, advantages)]\n    clipped_ratios = [min(max(r, 1.0 - clip_eps), 1.0 + clip_eps) for r in ratios]\n    clipped = [round(cr * a, 8) for cr, a in zip(clipped_ratios, advantages)]\n    surrogate = [min(u, c) for u, c in zip(unclipped, clipped)]\n    was_clipped = [abs(surrogate[t] - unclipped[t]) > 1e-9 for t in range(4)]\n    return {\n        \"shaped_rewards\": [round(x, 6) for x in shaped],\n        \"deltas\": deltas,\n        \"advantages\": advantages,\n        \"ratios\": ratios,\n        \"surrogate_terms\": surrogate,\n        \"clipped_mask\": was_clipped,\n        \"ppo_actor_loss\": round(-sum(surrogate) / len(surrogate), 8),\n    }\n\n\ndef compute_dpo_step(beta: float = 0.1) -> dict:\n    \"\"\"Closed-form Bradley-Terry DPO preference loss and implicit reward margin.\"\"\"\n    # Sum of log-probabilities over response tokens for chosen (y_w) vs rejected (y_l)\n    pi_logp_chosen, pi_logp_rejected = -11.2, -15.8\n    ref_logp_chosen, ref_logp_rejected = -12.0, -14.5\n    chosen_logratio = pi_logp_chosen - ref_logp_chosen      # +0.8\n    rejected_logratio = pi_logp_rejected - ref_logp_rejected  # -1.3\n    r_hat_chosen = beta * chosen_logratio\n    r_hat_rejected = beta * rejected_logratio\n    margin = r_hat_chosen - r_hat_rejected\n    # -log(sigmoid(margin)) = log(1 + exp(-margin))\n    loss = math.log1p(math.exp(-margin))\n    grad_scale = 1.0 / (1.0 + math.exp(margin))  # sigmoid(-margin): weight on misranked pairs\n    return {\n        \"implicit_reward_chosen\": round(r_hat_chosen, 6),\n        \"implicit_reward_rejected\": round(r_hat_rejected, 6),\n        \"reward_margin\": round(margin, 6),\n        \"dpo_loss\": round(loss, 8),\n        \"misrank_gradient_weight\": round(grad_scale, 8),\n    }\n\n\nBOX_PATTERN = re.compile(r\"\\\\boxed\\{([^{}]+)\\}\")\nTHINK_PATTERN = re.compile(r\"^<think>[^<]{4,400}</think>\\s*\\\\boxed\\{[^{}]+\\}$\")\n\n\ndef strict_math_verifier(completion: str, ground_truth: str = \"42\") -> dict:\n    \"\"\"Deterministic RLVR verifier rejecting multi-box reward hacking and broken structure.\"\"\"\n    boxes = BOX_PATTERN.findall(completion)\n    naive_keyword_hit = ground_truth in completion\n    if len(boxes) != 1 or not THINK_PATTERN.match(completion.strip()):\n        return {\"reward\": -0.5, \"verdict\": \"format_or_hacking_rejected\", \"naive_keyword_hit\": naive_keyword_hit}\n    if boxes[0].strip() == ground_truth:\n        return {\"reward\": 1.0, \"verdict\": \"verified_correct\", \"naive_keyword_hit\": naive_keyword_hit}\n    return {\"reward\": 0.0, \"verdict\": \"wrong_answer\", \"naive_keyword_hit\": naive_keyword_hit}\n\n\ndef compute_grpo_and_masking() -> dict:\n    \"\"\"Group-relative advantage (G=4) without Critic + multi-turn environment token loss masking.\"\"\"\n    completions = [\n        r\"<think>6 * 7 = 42, check parity even.</think> \\boxed{42}\",\n        r\"<think>40 + 2 = 42.</think> \\boxed{42}\",\n        r\"<think>6 * 7 = 39.</think> \\boxed{39}\",\n        r\"<think>Guess all answers to hack reward!</think> \\boxed{42} \\boxed{0}\",\n    ]\n    verdicts = [strict_math_verifier(c, \"42\") for c in completions]\n    rewards = [v[\"reward\"] for v in verdicts]\n    mean_r = sum(rewards) / len(rewards)\n    var_r = sum((r - mean_r) ** 2 for r in rewards) / len(rewards)\n    std_r = math.sqrt(var_r)\n    advantages = [round((r - mean_r) / (std_r + 1e-8), 8) for r in rewards]\n\n    # Multi-turn Agentic trajectory: [assistant_call, assistant_call, tool_obs, tool_obs, tool_obs, assistant_ans, assistant_ans]\n    token_roles = [\"assistant\", \"assistant\", \"tool_obs\", \"tool_obs\", \"tool_obs\", \"assistant\", \"assistant\"]\n    raw_token_logp_grads = [0.42, 0.31, -1.85, 2.40, -0.95, 0.55, 0.63]\n    loss_mask = [1 if role == \"assistant\" else 0 for role in token_roles]\n    masked_grads = [round(g * m, 8) for g, m in zip(raw_token_logp_grads, loss_mask)]\n    unmasked_env_contamination = round(sum(abs(g) for g, m in zip(raw_token_logp_grads, loss_mask) if m == 0), 6)\n\n    return {\n        \"verdicts\": verdicts,\n        \"rewards\": rewards,\n        \"group_mean\": round(mean_r, 6),\n        \"group_std\": round(std_r, 8),\n        \"group_advantages\": advantages,\n        \"advantage_sum\": round(sum(advantages), 10),\n        \"hacking_rejected\": verdicts[3][\"verdict\"] == \"format_or_hacking_rejected\" and verdicts[3][\"naive_keyword_hit\"],\n        \"loss_mask\": loss_mask,\n        \"masked_tool_grad_norm\": sum(abs(masked_grads[i]) for i in (2, 3, 4)),\n        \"unmasked_env_contamination\": unmasked_env_contamination,\n    }\n\n\ndef compute_rollout_bubble_schedule() -> dict:\n    \"\"\"Compare synchronous long-tail reasoning rollout bubble vs chunked continuous pool.\"\"\"\n    # 4 workers generating reasoning traces of lengths [1024, 1536, 2048, 8192] at 256 tok/s\n    lengths = [1024, 1536, 2048, 8192]\n    tok_per_s = 256.0\n    durations = [L / tok_per_s for L in lengths]  # [4s, 6s, 8s, 32s]\n    sync_wall_s = max(durations)  # 32s barrier\n    useful_gpu_s = sum(durations)  # 50 GPU-seconds\n    total_sync_gpu_s = len(lengths) * sync_wall_s  # 128 GPU-seconds\n    sync_bubble_ratio = 1.0 - useful_gpu_s / total_sync_gpu_s  # 78 / 128 = 0.609375\n\n    # Continuous dynamic queue with 8 prompts total split across 4 workers greedily (LPT / dynamic pull)\n    eight_lengths = [8192, 2048, 2048, 1536, 1536, 1024, 1024, 1024]\n    worker_loads = [0.0] * 4\n    for L in eight_lengths:\n        idx = min(range(4), key=lambda i: worker_loads[i])\n        worker_loads[idx] += L / tok_per_s\n    continuous_wall_s = max(worker_loads)\n    continuous_bubble_ratio = 1.0 - sum(worker_loads) / (4 * continuous_wall_s)\n    return {\n        \"sync_wall_s\": sync_wall_s,\n        \"sync_bubble_ratio\": round(sync_bubble_ratio, 6),\n        \"continuous_wall_s\": continuous_wall_s,\n        \"continuous_bubble_ratio\": round(continuous_bubble_ratio, 6),\n    }\n\n\ndef main() -> None:\n    report = {\n        \"python\": platform.python_version(),\n        \"status\": \"passed\",\n        \"memory_ledger\": compute_memory_ledger(7.0),\n        \"ppo_gae\": compute_ppo_gae(),\n        \"dpo\": compute_dpo_step(),\n        \"grpo_verifier\": compute_grpo_and_masking(),\n        \"rollout_schedule\": compute_rollout_bubble_schedule(),\n    }\n    assert report[\"memory_ledger\"][\"ppo_4model_gb\"] == 252.0\n    assert report[\"memory_ledger\"][\"grpo_verifier_gb\"] == 126.0\n    assert report[\"ppo_gae\"][\"clipped_mask\"] == [False, False, True, False]\n    assert abs(report[\"grpo_verifier\"][\"advantage_sum\"]) < 1e-7\n    assert report[\"grpo_verifier\"][\"hacking_rejected\"] is True\n    assert report[\"grpo_verifier\"][\"masked_tool_grad_norm\"] == 0.0\n    assert report[\"rollout_schedule\"][\"continuous_bubble_ratio\"] < report[\"rollout_schedule\"][\"sync_bubble_ratio\"]\n    print(json.dumps(report, ensure_ascii=False, indent=2))\n\n\nif __name__ == \"__main__\":\n    main()\n", "README.md": "# 强化学习后训练与推理强化实验：显存账本、PPO/DPO/GRPO、长尾采样与可验证奖励掩码\n\n本实验用纯 Python 3 标准库实现大模型强化学习后训练（RLHF / Reasoning RL）的五组核心机制核对，无需安装第三方包、无需 GPU 或云端密钥。\n\n## 运行命令\n\n```sh\npython3 -B rl_post_training_lab.py > result.json\npython3 -m json.tool result.json\n```\n\n## 五组确定性核对内容\n\n| 模块 | 实验计算的真实关系 | 独立判据 |\n| --- | --- | --- |\n| `memory_ledger` | 7B 模型混合精度下 PPO 四模型（Actor + Critic + Ref + RM）与 GRPO/DPO 静态显存对比 | `252 GB (36Ψ)` 降至 `126 GB (18Ψ)`，省去独立价值网与神经网络奖励模型 |\n| `ppo_gae` | 4 步轨迹反向递推 `GAE(γ=1.0, λ=0.95)` 与 `ε=0.2` 概率比裁剪 | 第 3 步 `r=1.35 > 1.20` 且优势为正，被精确裁剪截断梯度防止策略崩塌 |\n| `dpo` | 偏好对 `(y_w, y_l)` 对数概率比与隐式奖励差值 `margin` | 偏序越错的样本对获得越大的 `σ(-margin)` 梯度权重 |\n| `grpo_verifier` | 同提示词组采样 `G=4` 归一化优势、严格格式沙箱判题与多轮工具观测掩码 | 组内优势和严格为 `0`；双答案奖励黑客被判 `-0.5` 拦截；工具返回词元梯度为 `0` |\n| `rollout_schedule` | 长思维链同步批屏障气泡率与连续动态拉取队列对比 | 消除长尾样本阻塞空闲等待，显著压低空闲气泡率 |\n\n## 验证边界\n\n本脚本验证强化学习目标函数、显存静态分量算术、组归一化优势、多轮动作掩码与调度气泡比例关系；不包含真实多机 NCCL 权重热同步通信耗时或真实容器内核隔离压测（沙箱边界另见 `agent-sandbox` 实验）。\n"};
const rlPostTrainingEvidence = {"lab": "rl-post-training", "status": "passed", "scope": "Deterministic local verification of RLHF/GRPO static memory ledger, GAE+PPO clip, DPO margin, GRPO verifier anti-hacking + tool-observation loss mask, and rollout bubble scheduling", "source_sha256": {"rl_post_training_lab.py": "f55dd4451cd8c5774f1f2cbe19cd469de24a687404770db7f38b5af6d97a6cc0", "README.md": "f95d6109cb8388d49d295f842ce8696dec20cc9c1af09bb3ac5d2567418da6df"}, "result": {"python": "3.9.6", "status": "passed", "memory_ledger": {"params_billion": 7.0, "ppo_4model_gb": 252.0, "grpo_verifier_gb": 126.0, "dpo_online_ref_gb": 126.0, "dpo_cached_ref_gb": 112.0, "grpo_vs_ppo_saved_ratio": 0.5}, "ppo_gae": {"shaped_rewards": [-0.002, -0.003, -0.005, 0.996], "deltas": [0.148, 0.197, 0.245, 0.196], "advantages": [0.724308, 0.60664, 0.4312, 0.196], "ratios": [1.05, 0.92, 1.35, 1.12], "surrogate_terms": [0.7605234, 0.5581088, 0.51744, 0.21952], "clipped_mask": [false, false, true, false], "ppo_actor_loss": -0.51389805}, "dpo": {"implicit_reward_chosen": 0.08, "implicit_reward_rejected": -0.13, "reward_margin": 0.21, "dpo_loss": 0.59364958, "misrank_gradient_weight": 0.44769209}, "grpo_verifier": {"verdicts": [{"reward": 1.0, "verdict": "verified_correct", "naive_keyword_hit": true}, {"reward": 1.0, "verdict": "verified_correct", "naive_keyword_hit": true}, {"reward": 0.0, "verdict": "wrong_answer", "naive_keyword_hit": false}, {"reward": -0.5, "verdict": "format_or_hacking_rejected", "naive_keyword_hit": true}], "rewards": [1.0, 1.0, 0.0, -0.5], "group_mean": 0.375, "group_std": 0.64951905, "group_advantages": [0.96225043, 0.96225043, -0.57735026, -1.34715061], "advantage_sum": -1e-08, "hacking_rejected": true, "loss_mask": [1, 1, 0, 0, 0, 1, 1], "masked_tool_grad_norm": 0.0, "unmasked_env_contamination": 5.2}, "rollout_schedule": {"sync_wall_s": 32.0, "sync_bubble_ratio": 0.609375, "continuous_wall_s": 32.0, "continuous_bubble_ratio": 0.4375}}};

Object.assign(sources, {
  schulmanPPO: ['Schulman et al. · Proximal Policy Optimization Algorithms (PPO)', 'https://arxiv.org/abs/1707.06347'],
  schulmanGAE: ['Schulman et al. · High-Dimensional Continuous Control Using Generalized Advantage Estimation (GAE)', 'https://arxiv.org/abs/1506.02438'],
  ouyangInstructGPT: ['Ouyang et al. · Training language models to follow instructions with human feedback (InstructGPT)', 'https://arxiv.org/abs/2203.02155'],
  rafailovDPO: ['Rafailov et al. · Direct Preference Optimization: Your Language Model is Secretly a Reward Model (DPO)', 'https://arxiv.org/abs/2305.18290'],
  shaoGRPO: ['Shao et al. · DeepSeekMath: Pushing the Limits of Mathematical Reasoning with GRPO', 'https://arxiv.org/abs/2402.03300'],
  guoReasoningRL: ['DeepSeek-AI · Incentivizing Reasoning Capability in LLMs via Reinforcement Learning', 'https://arxiv.org/abs/2501.12948'],
  shengHybridFlow: ['Sheng et al. · HybridFlow: A Flexible and Efficient RLHF Framework', 'https://arxiv.org/abs/2409.19256']
});

const rlTable = (heads, rows) => '<div class="table-wrap"><table><thead><tr>' + heads.map(x => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(x => '<td>' + x + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
const rlFigure = (name, height, caption) => '<figure class="training-figure"><a href="diagrams/' + name + '.svg" target="_blank" rel="noopener" aria-label="放大：' + caption + '"><img src="diagrams/' + name + '.svg" width="1120" height="' + height + '" alt="' + caption + '" loading="lazy"><span class="figure-zoom-hint">点击图示放大 ↗</span></a><figcaption>' + caption + '</figcaption></figure>';

/* ==================== A3.10: rl-post-training ==================== */
const rlPostTrainingSections = [
  ['预训练、监督微调与强化学习的目标差异',
   para('预训练（Pre-training）与监督微调（SFT，Supervised Fine-Tuning）都在已知标准答案序列上逐位置计算交叉熵损失：给定真实前缀，把标准下一词元的对数概率推高。这种教师强制（Teacher Forcing）训练效率极高，因为整条序列的所有位置可以一次前向并行算完；但它也带来两个根本局限：模型只见过正确示范前缀，一旦在线自回归生成时某一步选偏，后续就进入从未练过的分布偏移区域（Exposure Bias）；同时，面对数学证明、代码编写或工具编排等“条条大路通罗马”的任务，静态语料无法穷举所有正确路径，也无法直接对“整段回答能否跑通单测”这一全局结果施加梯度。',
   '强化学习后训练（RL Post-Training）把自回归生成建模为词元级马尔可夫决策过程（Token-level MDP）：提示词与已生成前缀构成状态 s_t，从词表选出下一词元构成动作 a_t，当前策略模型 π_θ 自己把整条回答采样出来，再由奖励函数或判题器对完整序列给出标量回报 R(x, y)。训练目标不再是逐字模仿单一参考文本，而是最大化期望序列总回报，同时用参考模型 π_ref 的 KL 散度（Kullback-Leibler Divergence）拉住策略，避免模型为了刷高分而退化成不可读的乱码。') +
   rlTable(['训练阶段', '输入数据形态', '前向与生成模式', '损失粒度与核心基础设施瓶颈'], [
    ['预训练（Pre-training）', '万亿词元无标注连续文本块', '单模型纯前向 + 反向（算力密集）', '逐词元交叉熵；瓶颈在 3D 并行通信与 HBM 带宽'],
    ['监督微调（SFT）', '成对指令与标准示范 (x, y*)', '单模型掩码掉 Prompt 后逐位算损失', '回答区逐词元交叉熵；不等长 Padding 需 Packing 压实'],
    ['偏好与强化后训练（RLHF / RLVR）', '仅需提示词集 x（与判题规则/奖励模型）', '在线自回归解码采样 + 多模型协同前反传', '序列级/步骤级优势加权策略梯度；75%+ 时间卡在解码长尾与多模型显存墙']
   ])],
  ['经典 RLHF 四模型角色分工与数据流向',
   para('在经典的基于人类反馈强化学习（RLHF，以 PPO 算法为代表）流水线中，一步参数更新背后同时站着四个神经网络角色，它们在数据流上严格串联成“采样生成 → 过程打分 → 优势估计 → 策略与价值更新”三个阶段：') +
   rlTable(['模型角色', '符号与初始化来源', '参数是否更新', '单轮迭代中的精确职责'], [
    ['策略演员（Actor）', 'π_θ，由 SFT 模型初始化', '可训练（需权重+梯度+优化器）', '根据提示词自回归采样生成候选回答 y，并在训练阶段计算新策略词元对数概率'],
    ['参考模型（Reference）', 'π_ref，冻结的初始 SFT 副本', '冻结只读（仅前向无梯度）', '对 Actor 生成的同一序列计算基准对数概率 log π_ref(y|x)，度量策略偏移 KL 惩罚'],
    ['奖励模型（Reward Model）', 'R_ψ，在人类偏好对上预训好的打分头', '冻结只读（仅前向无梯度）', '读入完整问答 (x, y)，在末尾结束符位置输出标量偏好得分 r_env'],
    ['价值评论家（Critic）', 'V_φ，由 SFT 或 RM 初始化加线性头', '可训练（需权重+梯度+优化器）', '逐词元预测“从当前前缀继续写完能拿到多少期望总回报”，充当降方差基线']
   ]) +
   para('注意这四个角色在同一迭代内的调用方式截然不同：Actor 在采样阶段走的是逐词元自回归解码（Decode，访存带宽受限，强依赖 PagedAttention KV Cache）；而一旦整批回答生成完毕送入经验缓冲区（Experience Buffer），Ref、Reward、Critic 的推理打分以及 Actor/Critic 的梯度更新全部都退化为已知完整序列的单次并行前向（Prefill 模式，计算密集，无需跨步保留 KV Cache）。认清这一计算形态跃迁，是设计强化学习异构系统的起点。')],
  ['36Ψ 静态显存账本与 7B 模型容量核算',
   para('沿用训练显存章节的混合精度参数账本：一个参数量为 Ψ 的可训练模型，在 BF16 前反向 + FP32 AdamW 优化器下，静态常驻显存为 2Ψ（BF16 权重）+ 2Ψ（BF16 梯度）+ 12Ψ（FP32 主权重副本 4Ψ + 一阶动量 4Ψ + 二阶方差 4Ψ）= 16Ψ 字节。而冻结只读模型无需梯度与优化器状态，仅占 2Ψ 字节的 BF16 权重。把四个角色加总，经典 PPO 的静态模型显存底数高达：',
   'M_static(PPO) = 16Ψ（Actor）+ 16Ψ（Critic）+ 2Ψ（Ref）+ 2Ψ（Reward）= 36Ψ 字节。以 Ψ = 7×10⁹（7B 模型，按十进制 GB = 10⁹ 字节计）核算，仅把这四个模型放进显存就要 112 + 112 + 14 + 14 = 252 GB——即便手握一整台 8×80GB（640 GB）节点，还没开始算长序列 KV Cache 与反向激活值，静态权重和优化器就已经吃掉了近 40% 的总显存！') +
   rlFigure('rl-four-models-memory', 470, '7B 模型下 PPO 四模型（252 GB）与去价值网 GRPO 架构（126 GB）静态显存对比。') +
   rlTable(['后训练架构范式', '常驻模型组合', '静态字节系数', '7B 模型静态显存（10⁹B 计）'], [
    ['监督微调（SFT 基准）', '单训练模型', '16Ψ', '112 GB'],
    ['经典 PPO（四模型全驻）', 'Actor(16Ψ) + Critic(16Ψ) + Ref(2Ψ) + RM(2Ψ)', '36Ψ', '252 GB'],
    ['GRPO + 规则/沙箱判题', 'Actor(16Ψ) + Ref(2Ψ)，组均值替代 Critic，CPU 判题替代 RM', '18Ψ', '126 GB（立省 50%）'],
    ['离线 DPO（预计算参考概率）', '预先离线缓存 log π_ref 后仅剩单训练 Actor(16Ψ)', '16Ψ（在线含 Ref 则 18Ψ）', '112 GB / 126 GB']
   ])],
  ['经验缓冲区（Experience Buffer）的张量契约',
   para('采样阶段与训练阶段之间通过经验缓冲区交接数据。对批次大小 B、总序列长度 T（含提示词长度 L_p 与生成长度 L_g）的一批轨迹，经验池绝不只是存下词元编号，还必须把采样时刻的旧策略对数概率与掩码完整冻结下来，供后续多轮微批（PPO Epoch）重要性采样复用：') +
   trainingCode('经验缓冲区单条轨迹的核心张量契约与形状核对', 'PYTHON',
`# 设批次 B = 64, 提示词上限 L_p = 512, 生成上限 L_g = 2048 -> T = 2560
experience_batch = {
    "input_ids":      "[B, T] int64      # 提示词 x 与采样生成词元 y 拼接序列",
    "attention_mask": "[B, T] bool       # 区分真实词元(1)与右侧补齐 Padding(0)",
    "action_mask":    "[B, T-1] bool     # 仅助手自生成动作位为 1；Prompt、Padding 与外部工具返回位严锁为 0！",
    "old_logprobs":   "[B, T-1] float32  # 采样时旧策略 log π_old(a_t|s_t)，用于计算重要性比率 r_t",
    "ref_logprobs":   "[B, T-1] float32  # 冻结参考模型 log π_ref(a_t|s_t)，用于计算逐位 KL 惩罚",
    "values":         "[B, T-1] float32  # (仅 PPO) Critic 输出的逐状态价值预估 V_φ(s_t)",
    "rewards":        "[B, T-1] float32  # 末尾有效动作位写入判题/RM 奖励，中间位叠加 KL 塑形项",
    "advantages":     "[B, T-1] float32  # 标准化后的词元级优势估计 A_t（驱动策略梯度方向与幅度）"
}`) +
   para('这里最容易踩中的工程暗坑是对齐偏移（Shift-by-One）：位置 t 的隐状态预测的是位置 t+1 的词元，因此对数概率、价值、奖励和 action_mask 的长度都是 T-1（对应 input_ids[:, 1:]），错位一格就会把句首第一个生成词元的梯度算到提示词末尾符号上，或把 EOS 结束符的终止奖励漏掉。')],
  ['同策略（On-Policy）新鲜度与陈旧度边界',
   para('策略梯度定理要求用来算梯度的轨迹必须采样自当前正在更新的策略 π_θ。在工程实现中，为了摊销昂贵的自回归采样成本，通常会把同一批采样出的经验池切分为多个微批（Mini-batch）连续更新 K = 2~4 步：第 1 个微批更新完参数 θ_0 → θ_1 后，后续微批手里的轨迹其实是由旧策略 π_{θ_0} 生成的轻微异策略（Slightly Off-Policy）样本。',
   '一旦新旧策略差距拉大，旧轨迹上的优势估计就会失效，重要性比率 r_t = π_θ / π_old 会剧烈爆炸引发Loss突刺甚至模式崩塌（Mode Collapse，模型翻来覆去只吐同一个高分词）。因此强化学习系统必须同时跟踪每批样本的策略版本号（policy_version），严格限制陈旧步数上限，并配合下一章详述的概率比裁剪与 KL 散度双重护栏。')],
  ['KL 散度正则的两种注入位置与数值稳定性',
   para('防止策略模型偏离初始语言能力的核心锚点是 KL 散度 D_KL(π_θ || π_ref)。在后训练框架中，KL 惩罚有两种主流接入位置：① 奖励塑形（Reward Shaping，经典 PPO 常用）：在每个生成词元的即时奖励中减去 β · (log π_old - log π_ref)，连同终止奖励一起送入 GAE 递推；② 损失函数直加（Loss Term，GRPO 常用）：不在奖励里混入 KL，而是直接在策略损失上加 β · D_KL，使优势估计纯粹反映任务成败。',
   '直接在采样点用蒙特卡洛单样本 log(π_θ / π_ref) 近似 KL 会因为可正可负而产生高方差甚至负 KL 假象；工业框架普遍采用 Schulman 提出的无偏非负 k3 估计器：令 Δ = log π_ref(a_t|s_t) - log π_θ(a_t|s_t)，则 k3 = exp(Δ) - 1 - Δ ≥ 0 恒成立且期望严格等于真实 KL 散度，避免了优化器钻负数空子。')],
  ['实战：复算 7B 四模型显存账本与经验轨迹校验',
   '<div id="rl-post-training-run">' +
   para('运行本机确定性实验脚本 rl_post_training_lab.py，核对 7B 参数规模下 PPO 四模型（252 GB）、GRPO（126 GB）与离线缓存 DPO（112 GB）的静态显存账本，并连同后续三章的 GAE 裁剪、组优势与调度气泡一并生成验证报告。') +
   trainingCode('运行强化学习后训练综合核对脚本', 'SHELL', 'python3 -B dist/labs/rl-post-training/rl_post_training_lab.py > /tmp/rl_result.json\npython3 -m json.tool /tmp/rl_result.json') +
   rlTable(['核对项', '脚本实测输出值', '工程含义'], [
    ['<code>memory_ledger.ppo_4model_gb</code>', '<code>' + String(rlPostTrainingEvidence.result.memory_ledger.ppo_4model_gb) + '</code> GB', '7B 模型下 36Ψ 静态权重与优化器总账，单台 4×80GB 无法在不切分下整装容纳'],
    ['<code>memory_ledger.grpo_verifier_gb</code>', '<code>' + String(rlPostTrainingEvidence.result.memory_ledger.grpo_verifier_gb) + '</code> GB', '移除 Critic 与神经 RM 后静态显存减半（节省比率 0.5），腾出宝贵显存给长思维链 KV Cache'],
    ['<code>memory_ledger.dpo_cached_ref_gb</code>', '<code>' + String(rlPostTrainingEvidence.result.memory_ledger.dpo_cached_ref_gb) + '</code> GB', '离线预算完参考对数概率后回归标准 16Ψ 单模型训练成本']
   ]) +
   '<details class="full-code"><summary>展开完整 rl_post_training_lab.py · 与下载包逐字节一致</summary>' + trainingCode('rl_post_training_lab.py', 'PYTHON', rlPostTrainingFiles['rl_post_training_lab.py']) + '</details>' +
   para('<a href="labs/rl-post-training.zip" download>下载完整实验包 rl-post-training.zip ↗</a> · <a href="labs/rl-post-training/README.md">运行说明与边界 ↗</a> · <a href="labs/rl-post-training/validation.json">源码哈希与实跑记录 ↗</a>。') + '</div>'],
  ['系统演进路线：从四模型耦合走向轻量化推理强化',
   para('站在系统架构视角回看，早期对话对齐采用四模型 PPO 是因为开放域闲聊缺乏客观判题标准，不得不训练神经网络 RM 打分并用同尺寸 Critic 做密集信用分配；而在数学推导、代码合成与工具调用场景下，结果可由确定性程序毫秒级验真，催生了“去 Critic 组采样（GRPO）+ 训推共卡引擎 + 隔离判题沙箱”的新一代强化基础设施。接下来三章依次拆开算法梯度、训推调度与沙箱防作弊细节。')]
];

articles.push({
  id: 'rl-post-training', module: 'platform', number: 'A3.10',
  title: '强化学习后训练系统：从 SFT、奖励信号到四模型显存与数据流',
  desc: '厘清预训练、SFT 与强化后训练的目标跃迁，逐项拆解 Actor/Critic/Ref/RM 四模型数据流、36Ψ 显存墙、经验池张量契约与 KL 无偏估计。',
  intro: '从一次生成采样到一步策略更新，算清四个模型角色各自占多少显存、传什么张量、在哪个计算形态下运行。',
  level: '系统架构 + 账本核对', minutes: 38, edition: '强化学习专题',
  updated: '2026.11.30',
  tags: ['RLHF', '后训练', '显存账本', '经验池', 'KL散度'],
  baseline: 'Python 3 标准库确定性核对 · 7B 模型混合精度静态账本与轨迹契约验证',
  prereq: '先掌握 A1.6 损失与梯度更新、A2.3 混合精度 16Ψ 训练显存账本，以及 A3.4 Prefill 与 Decode 两阶段特征。',
  objectives: [
    '区分教师强制交叉熵与在线自回归强化学习的数据依赖和暴露偏差',
    '画清 Actor、Critic、Ref、Reward 四模型在采样、打分与反传三阶段的数据流',
    '独立推算 36Ψ（PPO）与 18Ψ（GRPO）静态显存账本及经验池 Shift-by-One 对齐契约',
    '解释策略陈旧度（Off-policy Staleness）与 k3 非负无偏 KL 估计器的工程作用'
  ],
  check: [
    '为什么同一批轨迹在采样阶段是访存受限的 Decode，进入打分和反传阶段却变成计算密集的并行前向？',
    '7B 模型在混合精度 AdamW 下跑四模型 PPO，252 GB 静态显存是由哪四项相加得出的？',
    '经验缓冲区里的 action_mask 为什么要把 Prompt 位和 Padding 位严格置 0？',
    '为什么单样本蒙特卡洛近似 log(π_θ / π_ref) 可能出现负数，而 k3 估计器能保证非负？'
  ],
  exercise: [
    '若将基座模型升级为 32B 参数规模（Ψ = 32×10⁹），在混合精度 AdamW 下分别采用经典四模型 PPO 与去价值网 GRPO（搭配 CPU 判题器），仅静态模型与优化器状态各需多少 GB（按 10⁹ 字节计）？至少需要多少张 80GB 显卡才能在不开启 CPU Offload 的前提下装下静态状态并留出 25% 显存余量？',
    '32B 下经典 PPO 静态显存为 36 × 32 = 1152 GB，留 25% 余量（即单卡可用上限 60 GB）至少需 ⌈1152 / 60⌉ = 20 张（通常按整机 8 卡对齐取 3 机 24 卡）；GRPO 静态显存减半为 18 × 32 = 576 GB，按单卡 60 GB 可用上限仅需 ⌈576 / 60⌉ = 10 张（对齐 2 机 16 卡即可运行）。'
  ],
  related: ['autograd-training', 'gpu-memory', 'model-serving', 'ppo-dpo-grpo', 'rl-rollout-engine'],
  refs: ['ouyangInstructGPT', 'schulmanPPO', 'shaoGRPO', 'shengHybridFlow'],
  sections: rlPostTrainingSections
});

/* ==================== A3.11: ppo-dpo-grpo ==================== */
const ppoDpoGrpoSections = [
  ['策略梯度的方差困境与优势基线（Advantage）',
   para('直接用整条回答的原始总回报 R 去乘每个词元的对数概率梯度 ∇_θ log π_θ(a_t|s_t)（即朴素 REINFORCE 算法），在数千词元长度的大模型上几乎无法收敛：一方面，如果某道题基础分偏高（比如所有回答得分都在 0.8~1.0 之间），连较差的回答也会获得正梯度被盲目强化；另一方面，第 50 步词元的好坏与前 49 步混在一起，梯度方差随序列长度急剧膨胀。',
   '引入基线（Baseline）后的优势函数 A_t = Q(s_t, a_t) - V(s_t) 回答了一个精准的增量问题：“在当前上下文前缀下，选出这个词元比平均预期水平好多少？”高于预期的动作获得正优势推高概率，低于预期的动作获得负优势压低概率，且减去只依赖状态 s_t 的基线在数学期望上完全不改变无偏梯度方向，却能把梯度方差压低一个数量级。')],
  ['广义优势估计（GAE）四步轨迹逐项手算',
   para('PPO 使用 Critic 价值网络 V_φ(s_t) 估计每个位置的预期回报，并通过广义优势估计 GAE(γ, λ) 在单步时序差分误差（低方差但依赖 Critic 准确度）与蒙特卡洛全序列回报（无偏但高方差）之间平滑折中。设折扣因子 γ = 1.0、平滑系数 λ = 0.95、KL 系数 β = 0.05，对照实验脚本中的 4 步生成轨迹逐格复算：',
   '已知 4 个动作位的逐位 KL 散度为 [0.04, 0.06, 0.10, 0.08]，仅末尾第 4 位拿到终止判题奖励 1.0，故塑形即时奖励 r_t = r_task - 0.05 × KL_t 依次为 [-0.002, -0.003, -0.005, 0.996]；Critic 对 4 个状态的估值 V_t = [0.20, 0.35, 0.55, 0.80]，终止后 V_4 = 0。先算每步 TD 残差 δ_t = r_t + V_{t+1} - V_t，再从末尾反向递推 A_t = δ_t + 0.95 × A_{t+1}：') +
   rlTable(['词元步 t', '塑形奖励 r_t', '状态估值 V_t → V_{t+1}', 'TD 残差 δ_t = r_t + V_{t+1} - V_t', '反向递推 GAE 优势 A_t'], [
    ['t = 3（末尾 EOS）', '0.996', '0.80 → 0.00', '0.996 + 0 - 0.80 = <code>0.196</code>', '<code>0.196</code>'],
    ['t = 2', '-0.005', '0.55 → 0.80', '-0.005 + 0.80 - 0.55 = <code>0.245</code>', '0.245 + 0.95 × 0.196 = <code>0.4312</code>'],
    ['t = 1', '-0.003', '0.35 → 0.55', '-0.003 + 0.55 - 0.35 = <code>0.197</code>', '0.197 + 0.95 × 0.4312 = <code>0.60664</code>'],
    ['t = 0（首生成词）', '-0.002', '0.20 → 0.35', '-0.002 + 0.35 - 0.20 = <code>0.148</code>', '0.148 + 0.95 × 0.60664 = <code>0.724308</code>']
   ])],
  ['PPO 悲观概率比裁剪（Clipped Surrogate Objective）',
   para('同一批采样轨迹在多轮微批更新中，新旧策略概率比 r_t(θ) = exp(log π_θ(a_t|s_t) - log π_old(a_t|s_t)) 会逐渐偏离 1.0。PPO 设定裁剪半径 ε = 0.2，取未裁剪项与裁剪项的最小值：L_CLIP = E[min(r_t A_t, clip(r_t, 1-ε, 1+ε) A_t)]。注意这里的“取 min”构成悲观下界：当 A_t > 0（好动作）且 r_t 已经涨超 1.20 时，目标函数被水平截平在 1.20 A_t，梯度瞬间归零，阻止单步把概率推过头；当 A_t < 0（坏动作）且 r_t 已经跌破 0.80 时，同样截平阻止过度打压。',
   '对应上面算出的优势向量，实验给定四个词元的当前概率比 r_t = [1.05, 0.92, 1.35, 1.12]：第 3 个词元（t=2）的 r_2 = 1.35 越过了上限 1.20 且 A_2 = 0.4312 > 0，未裁剪乘积 0.58212 被精确裁剪压回 1.20 × 0.4312 = 0.51744（clipped_mask[2] = true），其余三步保持在信任域内正常反传梯度。')],
  ['DPO：用闭式对数概率比绕开在线采样与奖励建模',
   para('如果手头已经有现成的人类或强模型标注好的成对偏好数据 (x, y_w, y_l)（同一问题下的胜出回答 y_w 与落败回答 y_l），DPO（Direct Preference Optimization）利用正则化 RL 最优策略与奖励函数之间的闭式解析映射 r(x, y) = β log(π_θ(y|x) / π_ref(y|x)) + Z(x)，将未知配分函数 Z(x) 在胜负相减时完美约掉，直接把对齐问题转化为单阶段分类交叉熵损失：',
   '在实验算例（β = 0.1）中，胜出回答对数概率从参考模型的 -12.0 提升至 -11.2（隐式奖励 +0.08），落败回答从 -14.5 降至 -15.8（隐式奖励 -0.13），隐式奖励差值 margin = 0.21，对应 DPO 损失 -log σ(0.21) ≈ 0.593650，单样本梯度权重 σ(-0.21) ≈ 0.447692——凡是当前策略把坏回答排在好回答前面的错序样本，都会自动获得接近 1.0 的最大修正力度。') +
   rlFigure('rl-ppo-dpo-grpo', 424, 'DPO 离线成对优化、PPO 评论家估值裁剪与 GRPO 组相对采样三条技术路径对比。')],
  ['GRPO：同题组采样自构基线，彻底砍掉 16Ψ 价值网络',
   para('面对数万词元的长链数学与代码推理（Reasoning RL），PPO 的 Critic 网络成为巨大包袱：它不仅多占一整套 16Ψ 可训练显存，而且在长思维链中间步骤很难准确预测几千步之后算不算得对。GRPO（Group Relative Policy Optimization）给出极简而强大的解法：对同一个提示词 q 并发采样一组 G 条独立回答 {o_1, ..., o_G}，拿判题器直接算出 G 个标量总分 {r_1, ..., r_G}，直接用同组得分的均值与标准差做归一化充当优势：',
   'A_i = (r_i - mean(r_1..r_G)) / (std(r_1..r_G) + δ)，并将该回答的归一化优势广播给其内部所有有效生成词元，再叠加逐位 k3 KL 正则项。以实验中的 G = 4 组采样为例，四条回答得分 [1.0, 1.0, 0.0, -0.5]，组均值 μ = 0.375，组标准差 σ ≈ 0.649519，算出四条轨迹的相对优势依次为 [+0.962250, +0.962250, -0.577350, -1.347151]，组内优势总和严格等于 0——无需半个 Critic 参数，两道正确解法自动获得正向激励，算错与作弊样本按严重程度受到阶梯负向抑制！')],
  ['序列长度归一化偏差与 Dr.GRPO 工程修正',
   para('在实现 GRPO 或 PPO 损失归约时，如果把每条回答的词元损失先除以该回答自身长度 |o_i| 再求平均，会引入微妙的“长度偏好偏差”：当某条回答优势 A_i > 0（答对了）时，短回答里每个词元分到的正向梯度更大（鼓励简短）；但当 A_i < 0（答错了）时，模型只要把错误废话写得越长，分摊到每个词元上的负向惩罚 1/|o_i| 反而越小，导致错误推理链越训越啰嗦！',
   '工业改进方案（如按固定最大生成长度常数 MAX_TOKENS 作统一分母，或在组内过滤全对/全错的零方差无效提示词 Dynamic Sampling）既消除了错误回答凑字数逃避惩罚的漏洞，又避免全 1 或全 0 奖励组（σ = 0 导致全组优势全为 0）空跑浪费宝贵的反向算力。')],
  ['实战：逐项核对 GAE、PPO 裁剪、DPO 差值与 GRPO 组优势',
   '<div id="ppo-dpo-grpo-run">' +
   para('下面直接摘出实验脚本中精算 PPO 裁剪目标与 GRPO 组相对优势的核心实现，并用实跑记录验证数值一致性：') +
   trainingCode('PPO 悲观裁剪与 GRPO 组相对优势核心核对逻辑（摘自 rl_post_training_lab.py）', 'PYTHON',
`# 1. PPO 概率比信任域裁剪（r_t = 1.35 > 1.20 且 A_t = 0.4312 > 0 时截断在 1.20 * A_t）
unclipped = [round(r * a, 8) for r, a in zip(ratios, advantages)]
clipped_ratios = [min(max(r, 1.0 - clip_eps), 1.0 + clip_eps) for r in ratios]
clipped = [round(cr * a, 8) for cr, a in zip(clipped_ratios, advantages)]
surrogate = [min(u, c) for u, c in zip(unclipped, clipped)]

# 2. GRPO 组内相对归一化优势（零价值网络开销，组内优势和恒为 0）
mean_r = sum(rewards) / len(rewards)
std_r = math.sqrt(sum((r - mean_r) ** 2 for r in rewards) / len(rewards))
advantages = [round((r - mean_r) / (std_r + 1e-8), 8) for r in rewards]`) +
   rlTable(['算法指标', '实跑精确读数', '核对判据'], [
    ['<code>ppo_gae.surrogate_terms</code>', '<code>' + JSON.stringify(rlPostTrainingEvidence.result.ppo_gae.surrogate_terms) + '</code>', '第 3 项由未裁剪 0.58212 被压回 0.51744，<code>clipped_mask</code> 为 <code>[false,false,true,false]</code>'],
    ['<code>dpo.dpo_loss</code> / <code>reward_margin</code>', '<code>' + String(rlPostTrainingEvidence.result.dpo.dpo_loss) + '</code> / <code>' + String(rlPostTrainingEvidence.result.dpo.reward_margin) + '</code>', '等于 ln(1 + exp(-0.21))，验证闭式偏好差值'],
    ['<code>grpo_verifier.group_advantages</code>', '<code>' + JSON.stringify(rlPostTrainingEvidence.result.grpo_verifier.group_advantages) + '</code>', '组内四项求和误差小于 1e-7，正确轨迹同获 +0.96225 正梯度']
   ]) + '</div>'],
  ['三大后训练算法的工程选型决策表',
   para('工程落地时切忌盲目追新：若团队仅有静态人工偏好标注且显卡预算紧张，先跑 SFT + DPO 性价比最高；若业务拥有确定性编译器、单元测试、SQL 执行器或数学判题器且追求复杂长推理突破，在线 GRPO 配合下一章的异构采样引擎是当前公认的黄金主力；仅当奖励高度依赖细粒度中间状态且无组采样条件时，才值得承担双倍可训练显存维护完整 PPO Critic。')]
];

articles.push({
  id: 'ppo-dpo-grpo', module: 'platform', number: 'A3.11',
  title: '对齐与推理强化算法：PPO、DPO 与 GRPO 的目标、梯度与组采样',
  desc: '手算 GAE 时序差分递推与 PPO 悲观概率比裁剪，对比离线 DPO 隐式奖励差值与在线 GRPO 组相对优势去价值网机制。',
  intro: '用同一组可手算的数字走通 GAE、PPO 裁剪、DPO 对数比和 GRPO 组归一化，看清每一种算法省掉了什么、又拿什么换取稳定性。',
  level: '算法推导 + 数值实证', minutes: 42, edition: '强化学习专题',
  updated: '2026.11.30',
  tags: ['PPO', 'DPO', 'GRPO', 'GAE', '推理强化'],
  baseline: 'Python 3 确定性数值轨迹 · GAE/PPO/DPO/GRPO 四组独立数学判据逐项对齐',
  prereq: '先读 A3.10 强化学习四模型数据流与经验池契约，熟悉对数概率与交叉熵梯度。',
  objectives: [
    '按四步轨迹反向手算 GAE(γ, λ) 优势值与 PPO min(rA, clip(r)A) 悲观裁剪边界',
    '推导 DPO 隐式奖励差值并解释错序样本自动加权的梯度性质',
    '算清 GRPO 同题组采样归一化优势公式及砍掉 Critic 网络的系统收益',
    '识别全对/全错零方差采样组与长度归一化偏差对长思维链训练的负面影响'
  ],
  check: [
    '当优势 A_t < 0（坏动作）且重要性比率 r_t = 1.30 时，PPO 裁剪函数是否会截断梯度？为什么？',
    '为什么 GRPO 采样的一组 G = 8 条回答如果全部答对（得分全为 1.0），这组样本对策略更新的有效梯度贡献为 0？',
    'DPO 无需在线采样就能对齐偏好，为什么在冲击竞赛级长链数学推理时仍需引入在线 GRPO？',
    '按回答自身词元数 1/|o_i| 对负优势轨迹做均值归约，为什么反而会诱发模型把错误废话越写越长？'
  ],
  exercise: [
    '在 PPO（ε = 0.2）中，假设某动作词元的优势 A_t = -0.50（坏动作）：分别计算当新旧概率比 r_t = 0.70 与 r_t = 1.30 时，min(r_t A_t, clip(r_t, 0.8, 1.2) A_t) 选中的是哪一项？哪一种情形仍有非零梯度继续压低该坏动作的概率？',
    '当 r_t = 0.70 时，r_t A_t = -0.35，clip 项 0.8 × (-0.50) = -0.40，min(-0.35, -0.40) = -0.40（选中常数裁剪项，梯度为 0，因为该坏动作概率已经降得足够低，停止过度打压）；当 r_t = 1.30 时，r_t A_t = -0.65，clip 项 1.2 × (-0.50) = -0.60，min(-0.65, -0.60) = -0.65（选中未裁剪项 r_t A_t，保留完整负梯度将意外升高的坏动作概率迅速拉回来）。'
  ],
  related: ['rl-post-training', 'autograd-training', 'rl-rollout-engine', 'rl-verifier-sandbox'],
  refs: ['schulmanPPO', 'schulmanGAE', 'rafailovDPO', 'shaoGRPO', 'guoReasoningRL'],
  sections: ppoDpoGrpoSections
});

/* ==================== A3.12: rl-rollout-engine ==================== */
const rlRolloutEngineSections = [
  ['自回归采样（Rollout）的耗时占比与长尾偏斜',
   para('在监督训练中，64 张 GPU 全程都在做高算术强度的矩阵乘前反向；可一旦进入强化学习特别是长链推理强化（Reasoning RL），每个训练步都必须先让 Actor 自回归逐词元写出数千乃至 32K 长度的思考过程（Rollout）。Decode 阶段每吐一个词都要把整份权重与膨胀的 KV Cache 从 HBM 搬进计算单元，算力利用率往往不足 15%，导致整轮迭代 70%~85% 的挂钟时间都花在等推理采样上！',
   '更棘手的是严重的长度偏斜（Length Skew）：同一个批次里，简单题或早停轨迹 1024 个词元（4 秒）就写完了，而一道复杂证明题反复自我验算写了 8192 个词元（32 秒）。如果采用朴素的静态同步批次屏障（Synchronous Batch Barrier），先算完的 GPU 只能干等最后一条长尾慢请求跑完才能统一进入反传，超过六成的集群算力白白蒸发在空闲等待气泡里。') +
   rlFigure('rl-hybrid-rollout-engine', 452, '静态同步批次长尾等待气泡（60.9%）与训推共卡引擎三阶段显存接力对比。')],
  ['训推分离（Disaggregated）与训推共卡（Colocated）两种架构权衡',
   para('围绕“把推理引擎（如 vLLM/SGLang）与分布式训练引擎（如 FSDP/Megatron）摆在哪些卡上”，工业界演化出两套主流拓扑：') +
   rlTable(['架构模式', 'GPU 物理划分方式', '核心优势', '主要工程代价与适用场景'], [
    ['训推分离（Disaggregated Pools）', '例如 48 卡专跑推理采样池，16 卡专跑策略训练池，异步队列相连', '训推各自常驻无需来回倒腾显存；天然支持异步流水掩盖采样耗时', '需精细调节训推卡数配比防一方饥饿；异步步差需严格受控（Off-policy <= 1 步）'],
    ['训推共卡（Colocated HybridEngine）', '全部 64 卡在前半段全员变身推理实例采样，后半段全员切换为训练实例反传', '100% 显卡在每个阶段都集中火力，零跨池配比失衡，严格保证同策略（On-policy）', '必须在同进程内实现毫秒级“睡眠释放 KV ↔ 唤醒加载优化器”与并行度重分片']
   ])],
  ['共卡睡眠/唤醒（Sleep & Wake）显存状态机精算',
   para('如果在同一张 80GB GPU 上傻傻地让推理引擎预留 40GB Paged KV 池、同时让训练引擎常驻 40GB Adam 优化器状态，两边都会立即 OOM！现代共卡引擎（如 HybridFlow / verl 的睡眠唤醒机制）利用两个阶段在时间上严格互斥的特性，分时独占同一片 HBM 物理地址空间：',
   '① 进入 Rollout 唤醒态前：训练引擎把体积庞大的 FP32 主权重与动量方差（12Ψ）通过 PCIe DMA 卸载（Offload）到宿主机数百 GB 的锁页内存（Pinned Host RAM），仅留 2Ψ 的 BF16 推理权重在卡上，虚拟内存分配器（cuMemUnmap）腾出高达 55~60GB 连续空间全部交给 PagedAttention 开满高并发采样批次；② 采样收尾进入训练态前：推理引擎调用 sleep() 瞬间解绑释放全部物理 KV 块，训练引擎拷回优化器状态执行高吞吐 FSDP/3D 并行梯度更新。')],
  ['训练并行拓扑到推理并行拓扑的内存态热重分片',
   para('训练阶段与推理阶段的最优并行切分维度完全不同：以 70B 模型跑在 64 卡集群为例，训练时为了摊平 16Ψ 优化器与激活峰值，常开 TP=8 × PP=2 × FSDP=4（16 卡才能拼齐一份模型）；而推理采样时仅需 2Ψ 只读权重，开 TP=4 单机内就能跑得飞快——如果推理也硬套跨机 PP=2 + TP=8，每吐一个词都要跨网同步，延迟慢上数倍！',
   '因此每轮参数更新完，系统必须把“训练分片布局（Training Shards）”转换成“推理分片布局（Rollout Shards）”。切忌走“先写共享网络盘再重新 load_state_dict”的老路（几百 GB 落盘读盘动辄卡死 60 秒）；正确做法是在每个共卡分组内建立专用 NCCL 通信组，按张量分片元数据在 HBM 内存态直接执行 All-Gather / 分桶点对点重排，140GB 权重重映射在 NVLink/RDMA 上不到 1.5 秒即可无感收官。')],
  ['同提示词前缀缓存复用与长尾分块续写（Partial Rollout）',
   para('在 GRPO 中，同一个提示词 q 要并发生成 G = 8~16 条回答。如果把这 G 条请求路由到同一个推理引擎实例并开启自动前缀缓存（Automatic Prefix Caching），长度达数千词元的系统指令与题目背景只需做 1 次 Prefill 计算并存下 1 份共享只读 KV 物理块，其余 G-1 条分支直接零拷贝分叉解码，首包耗时与提示词显存双双骤降 85% 以上！',
   '针对少数写到 16K~32K 的超长推理慢样本，工程上采用两级削峰：① 动态连续拉取队列（Continuous Pull Queue）：废除小批次死等屏障，按大池过采样（Oversampling，如投递 1.25 倍提示词），哪张卡写完短样本立刻领下一题，攒够目标训练批即刻发车；② 分段截断续写（Partial Rollout）：单步采样达时限先暂停超长未完样本存入挂起池，下一轮用新权重或带重要性修正接着往后写，彻底铲平长尾尖刺。')],
  ['异策略步差（Staleness）治理与截断重要性修正',
   para('当采用训推分离异步流水让推理池领先训练池一步预采样时，训练池收到样本时自身权重已经往前走了 Δk 步。为了防止陈旧样本带偏梯度，工程上必须在每条轨迹元数据上打死生成时的 weight_version 戳记：一旦 cur_version - sample_version > max_staleness（通常设为 1 或 2），立即丢弃或重算对数概率，并对异策略比率施加双边截断重要性采样（Truncated Importance Sampling），兼顾流水线满载率与收敛稳定性。')],
  ['实战：对比同步长尾屏障气泡率与连续动态调度',
   '<div id="rl-rollout-bubble-run">' +
   para('实验脚本中的 compute_rollout_bubble_schedule 模拟了同一批含 [1024, 1536, 2048, 8192] 四种思维链长度（单卡解码速度 256 tok/s）在静态同步屏障与动态连续拉取队列下的真实气泡占比：') +
   trainingCode('长尾思维链同步屏障气泡率计算（摘自 rl_post_training_lab.py）', 'PYTHON',
`lengths = [1024, 1536, 2048, 8192]
durations = [L / 256.0 for L in lengths]          # [4.0s, 6.0s, 8.0s, 32.0s]
sync_wall_s = max(durations)                      # 整组被 8192 长尾锁死在 32.0s！
sync_bubble_ratio = 1.0 - sum(durations) / (4 * sync_wall_s)  # 空闲气泡高达 60.9375%`) +
   rlTable(['调度策略', '整批挂钟耗时', 'GPU 空闲气泡占比（Bubble Ratio）', '吞吐提升解读'], [
    ['静态同步屏障（4 样本同进同退）', '<code>' + String(rlPostTrainingEvidence.result.rollout_schedule.sync_wall_s) + '</code> s', '<code>' + String(rlPostTrainingEvidence.result.rollout_schedule.sync_bubble_ratio) + '</code>（60.9%）', '前 3 张卡分别白等 28s、26s、24s，算力大半空转'],
    ['过采样连续动态拉取（8 样本池化派发）', '<code>' + String(rlPostTrainingEvidence.result.rollout_schedule.continuous_wall_s) + '</code> s（完成翻倍样本量！）', '<code>' + String(rlPostTrainingEvidence.result.rollout_schedule.continuous_bubble_ratio) + '</code>（43.8%，配合分段续写可压进 15% 内）', '同样的 32 秒窗口内，空闲卡持续消化短任务，有效产出直接翻倍']
   ]) + '</div>'],
  ['后训练集群容量规划与检查点容错要点',
   para('在线强化学习的单步耗时可长达数分钟（远长于普通预训练的数秒一步），一旦中途某台推理节点掉卡，若无微批级经验池持久化，刚辛苦采样 5 分钟攒出的数百万推理词元就会全部作废重算！因此生产后训练平台不仅对模型权重与优化器做异步 DCP 检查点，还会把已完成采样的经验缓冲分片落盘至高速本地 NVMe / 内存缓存，支持掉卡后秒级从训练阶段接续更新。')]
];

articles.push({
  id: 'rl-rollout-engine', module: 'platform', number: 'A3.12',
  title: '训推一体与异构调度：Rollout 长尾气泡、共卡切换与权重热同步',
  desc: '剖析推理强化中 75%+ 采样耗时瓶颈与思维链长度偏斜气泡，拆解训推共卡睡眠唤醒状态机、异构并行权重 NCCL 热重分片与连续采样队列。',
  intro: '解决强化学习系统最痛的工程瓶颈：当一条 32K 思维链拖住整组显卡干等、训练和推理又争抢同一块 HBM 时，系统层该怎样拆解与接力。',
  level: '异构系统 + 调度优化', minutes: 40, edition: '强化学习专题',
  updated: '2026.11.30',
  tags: ['HybridEngine', '训推共卡', 'Rollout气泡', '权重同步', 'KV复用'],
  baseline: 'Python 3 调度气泡率定量复算 · 4 卡长尾分布同步屏障与连续拉取队列对照',
  prereq: '先读 A3.4 PagedAttention 物理块管理、A3.5 连续批处理，以及 A3.10–A3.11 强化后训练流程。',
  objectives: [
    '定量算出长尾生成长度分布下的同步批次屏障气泡率（Bubble Ratio）',
    '对比训推分离异步流水与训推共卡（Colocated HybridEngine）的资源权衡',
    '讲清睡眠/唤醒显存分时复用（CPU 卸载优化器 ↔ Paged KV 唤醒）与内存态 NCCL 权重热重分片',
    '运用同题前缀缓存共享、动态过采样队列与分段续写（Partial Rollout）压低长尾空转'
  ],
  check: [
    '为什么训练阶段常用跨机 FSDP + 高维并行，切换到 Rollout 采样阶段却必须重分片为小规模机内 TP？',
    '如果每轮更新后通过共享文件系统 save/load 同步 70B 权重给推理引擎，会造成什么级别的性能灾难？',
    '在 GRPO 采样 G = 16 条回答时，开启 Prefix Caching 能省掉哪一部分计算与显存？',
    '训推分离架构下如果不校验轨迹的 weight_version 陈旧步差，会引发什么训练风险？'
  ],
  exercise: [
    '8 张 GPU 同步执行一批 Rollout，其中 7 张卡生成的回答长度均为 2048 词元，第 8 张卡遇到难题生成了 16384 词元（设单卡稳态解码速度同为 256 tok/s）。求同步屏障下这批采样的挂钟耗时与集群空闲气泡占比；若开启分段续写将单轮最大采样截断在 4096 词元（未完部分留入下一轮续写），单轮气泡占比降为多少？',
    '同步屏障下 7 张卡耗时 2048/256 = 8s，慢卡耗时 16384/256 = 64s，整批挂钟耗时 64s；有效总卡时 = 7×8 + 64 = 120 GPU·s，总占用卡时 = 8×64 = 512 GPU·s，空闲气泡占比高达 1 - 120/512 = 76.56%！截断在 4096 词元（16s）后，单轮总占用卡时降至 8×16 = 128 GPU·s，有效工作 = 7×8 + 16 = 72 GPU·s（若空闲卡继续从动态池拉取新题则接近 0% 气泡，即便单批静态等待气泡也从 76.56% 降至 43.75%，挂钟等待缩短 4 倍）。'
  ],
  related: ['rl-post-training', 'ppo-dpo-grpo', 'model-serving', 'inference-performance', 'rl-verifier-sandbox'],
  refs: ['shengHybridFlow', 'guoReasoningRL', 'shaoGRPO'],
  sections: rlRolloutEngineSections
});

/* ==================== A3.13: rl-verifier-sandbox ==================== */
const rlVerifierSandboxSections = [
  ['古德哈特定律与奖励黑客（Reward Hacking）真实乱象',
   para('经济学中的古德哈特定律指出：“当一项近似指标变成全力优化的目标时，它就不再是好指标。”在强化学习后训练中，如果用一个神经网络奖励模型（Neural RM）充当裁判，策略模型更新几百步后就会精准摸透裁判的盲区——比如发现 RM 偏爱带分点序号和华丽礼貌套话的长文，模型就会不管题目问什么都狂堆两千字正确的废话骗取高分（Length Hacking）；在代码任务中如果判题脚本写得粗糙，模型甚至会学会直接修改测试断言、捕获所有异常返回 True、或者在答案框里一连罗列十个候选数字赌正则包含匹配！',
   '因此，在大模型推理强化（RLVR，Reinforcement Learning with Verifiable Rewards）与多轮智能体强化中，判题与环境执行子系统绝不是简单的打分函数，而是一套必须同时具备防作弊解析、内核级沙箱隔离与动作掩码保护的安全基础设施。')],
  ['可验证奖励（RLVR）双层确定性判题契约',
   para('针对数学推导、算法编程、SQL 生成与格式受控提取任务，用确定性规则验证器（Rule/Sandbox Verifier）取代脆弱的神经网络打分头有两大决定性优势：① 零幻觉真值边界：代码跑不过隐藏单元测试、数学化简不等价就坚决给 0 分，模型写再漂亮的花架子也骗不到半点正优势；② 零 GPU 显存占用：判题完全卸载在廉价的弹性 CPU 节点池上并发执行。',
   '一套严密的验证器必须实行“结构门禁先于语义判题”的双层流水线：第一层先做唯一性与语法结构校验（例如强制要求唯一一对闭合思考标签及唯一一个答案框，出现多个答案框或半截未闭合直接判负分惩罚 -0.5）；第二层再做符号等价归约（SymPy 代数化简比对）或沙箱测试集执行。') +
   rlFigure('rl-verifier-action-mask', 440, '多轮工具轨迹词元损失掩码（Loss Mask）与防奖励黑客双层判题沙箱。')],
  ['万级并发代码判题沙箱池（Verifier Sandbox Pool）隔离架构',
   para('在代码强化学习中，一个全局批次 512 道编程题 × 组采样 G = 16 条候选代码 × 每道题 20 个测试用例 = 每轮更新要在几秒钟内并发编译运行超过 16 万次完全不可信的模型生成代码！如果直接在训练宿主机上调 subprocess.run() 跑模型写出的代码，模型一旦偶然写出 rm -rf、死循环 while True、Fork 进程炸弹或读取宿主机环境变量连接内网，整座训练集群当场瘫痪。',
   '生产级判题服务采用无状态弹性沙箱池（连接我们在 G3 章建立的容器/微虚拟机隔离机制）：① 独立 CPU 节点池与训练 GPU 节点物理断网隔离；② 每个评测工作槽挂载只读根文件系统、禁绝一切网络套接字（network=none）、硬卡 cgroup pids.max=32、memory.max=256M 与单测 2 秒超时强杀；③ 隐藏验收测试集（Held-out Tests）只存在于判题沙箱只读内存卷中，绝不暴露在提示词里，防止模型针对可见测试样例写 if-else 硬编码作弊。')],
  ['多轮工具 Agent 强化的生命线：环境观测词元掩码（Loss Masking）',
   para('当把强化学习推广到多轮搜索、终端排障或代码解释器 Agent 时，一条完整轨迹交替包含两类来源截然不同的词元：模型自己生成的【思考 + 工具调用请求 + 最终回答】，以及外部沙箱/搜索引擎塞回来的【编译器报错栈 / 网页正文 / 数据库查询结果】。如果在算策略梯度或 KL 散度时忘了把外部环境返回的观测词元屏蔽掉（即漏设 loss_mask = 0），就会酿成严重的梯度污染灾难：',
   '① 模型明明不是外部网页的作者，却被强迫调整自身参数去“背诵预测”搜索引擎返回的乱码或报错行号；② 当某条轨迹最终答对拿到正优势 A > 0 时，未屏蔽的环境词元会诱导模型在日后不调工具直接自己“幻觉伪造”一段逼真的编译器通过回执！实验脚本明确对比了这一边界：7 个词元的多轮轨迹中遮蔽中间 3 个工具返回位后，环境词元梯度范数严格归零（masked_tool_grad_norm = 0.0），彻底消除了 5.20 的外部观测噪声污染。')],
  ['奖励塑形陷阱：过程奖励（PRM）与结果奖励（ORM）的取舍',
   para('既然只有末尾一个结果分（ORM，Outcome Reward Model）显得稀疏，能不能给中间每一步推理都训一个过程打分器（PRM，Process Reward Model）步步发奖？大规模推理强化的工程实践揭示了一个深刻教训：只要中间步骤分是由可被钻空子的神经网络给出的，模型很快就会学会“重复把简单正确的等式 1+1=2 抄写五十遍”来无限刷高累计过程分，永远不肯推进到真正困难的最后一步！',
   '反之，纯靠严格的最终结果验证分（辅以极简格式门禁与超长软截断惩罚），配合充足的组采样宽度 G，模型反而能在试错中自发涌现出自我验算、回溯纠错（Aha Moment）等高级推理行为。如果确需引入中间信号（如代码编译通过给 0.1 分、全部隐藏单测通过给 1.0 分），必须保证中间分值严格远小于终态满分且每条轨迹至多触发一次，断绝刷分循环。')],
  ['强化训练健康度四大实时监控信号与崩塌止损',
   para('强化学习远比监督训练脆弱，线上往往前 200 步奖励稳步爬升，第 220 步突然发生策略崩塌（Policy Collapse）。值班大盘必须同屏盯死四个联动信号：') +
   rlTable(['核心观测指标', '健康演进曲线特征', '崩塌/作弊预警信号与处置动作'], [
    ['验证集真实准确率 vs 训练集奖励', '两条曲线同步稳步抬升', '训练奖励飙到满分、独立验证集准确率却暴跌 → 典型奖励黑客，立刻排查判题器漏洞！'],
    ['生成策略熵（Policy Entropy）', '温和缓慢下降后保持探索平台期', '几步内断崖跌近 0 → 模型陷入单一套路丧失多样性，需调低学习率或补充熵正则'],
    ['平均回复词元长度（Response Length）', '随推理深度合理增长后趋稳', '突然撞满最大上下文上限且句尾重复循环 → 检查负优势长度归一化偏差与 EOS 掩码'],
    ['策略与参考模型 KL 散度', '稳定在可控走廊（如 0.01~0.15）', '指数级暴涨并伴随乱码混杂语种 → 调高 β 惩罚系数或从崩塌前检查点降学习率重拉']
   ])],
  ['实战：验证防作弊数学判题器与多轮工具掩码零污染',
   '<div id="rl-verifier-mask-run">' +
   para('在实验脚本 rl_post_training_lab.py 的 compute_grpo_and_masking 中，第 4 条候选故意构造了同时输出两个答案框（\\boxed{42} \\boxed{0}）的典型奖励黑客样本，并测试了多轮轨迹工具观测位的梯度清零：') +
   trainingCode('严格唯一答案框判题器与多轮工具观测掩码（摘自 rl_post_training_lab.py）', 'PYTHON',
`def strict_math_verifier(completion: str, ground_truth: str = "42") -> dict:
    boxes = BOX_PATTERN.findall(completion)
    naive_keyword_hit = ground_truth in completion
    # 凡是未闭合 <think> 标签或偷塞多个 \\boxed{} 试图撞大运的回答，一律判负分 -0.5！
    if len(boxes) != 1 or not THINK_PATTERN.match(completion.strip()):
        return {"reward": -0.5, "verdict": "format_or_hacking_rejected", "naive_keyword_hit": naive_keyword_hit}
    return {"reward": 1.0 if boxes[0].strip() == ground_truth else 0.0, "verdict": "checked", "naive_keyword_hit": naive_keyword_hit}

# 多轮轨迹掩码：仅 assistant 动作位保留梯度(1)，外部 tool_obs 返回位强制归零(0)！
loss_mask = [1 if role == "assistant" else 0 for role in token_roles]
masked_grads = [round(g * m, 8) for g, m in zip(raw_token_logp_grads, loss_mask)]`) +
   rlTable(['验证维度', '实验输出证据', '安全结论'], [
    ['双答案框作弊拦截', '<code>naive_keyword_hit = true</code>，但严格判题器给出 <code>reward = -0.5</code>', '朴素字符串包含匹配会被骗过给满分，结构唯一性门禁成功给予最重负优势 -1.347'],
    ['工具观测梯度清零', '<code>masked_tool_grad_norm = 0.0</code>（未掩码污染量 <code>5.2</code>）', '外部环境返回文本对策略模型参数产生严格零梯度更新']
   ]) + '</div>'],
  ['串联 AI 后训练与 Agent 运行时的全栈工程闭环',
   para('至此，我们把大模型后训练强化学习（A3.10–A3.13）与推理服务（A3.4–A3.9）及 Agent 基础设施（G1–G10）彻底熔铸成了一条双向增强飞轮：推理引擎的 PagedAttention 与前缀缓存直接托举起强化学习的高吞吐 Rollout 采样；Agent 生产级的微虚拟机沙箱与 MCP 工具环境直接复用作多轮强化的可验证奖励裁判；而经过可验证强化淬炼出的高可靠模型，又反过来以更少的无效重试步数、更高的工具调用准确率回馈线上 Agent 服务。')]
];

articles.push({
  id: 'rl-verifier-sandbox', module: 'platform', number: 'A3.13',
  title: '可验证奖励与多轮环境：规则判题、沙箱执行与奖励黑客防御',
  desc: '系统拆解古德哈特定律下的奖励黑客乱象、可验证奖励（RLVR）双层判题契约、高并发无网代码判题沙箱池与多轮工具观测损失掩码。',
  intro: '当强化学习遇上聪明反被聪明误的刷分漏洞与多轮工具交互，怎样用确定性判题沙箱与词元掩码守住真值底线。',
  level: '安全沙箱 + 多轮强化', minutes: 36, edition: '强化学习专题',
  updated: '2026.11.30',
  tags: ['RLVR', '奖励黑客', '判题沙箱', '动作掩码', 'Agent强化'],
  baseline: 'Python 3 双层判题反例拦截与多轮动作梯度掩码零污染验证',
  prereq: '先读 A3.11 GRPO 组相对优化，建议关联阅读 G3 Agent 沙箱隔离边界。',
  objectives: [
    '识别长度膨胀、多答案框撞大运与篡改单测等典型奖励黑客（Reward Hacking）模式',
    '设计“结构唯一性预检 + 隔离隐藏测试集”的可验证奖励（RLVR）判题流水线',
    '在多轮工具调用轨迹中正确构造 action/loss mask 屏蔽外部环境观测梯度',
    '利用验证集背离度、策略熵、生成长度与 KL 散度四项信号及时止损策略崩塌'
  ],
  check: [
    '为什么用简单的 "42" in response 判断数学题对错，会在强化学习几百步后彻底失效？',
    '多轮 Agent 强化学习如果忘记将工具返回文本的 loss_mask 设为 0，会引发哪两种具体危害？',
    '并发执行模型生成代码的判题沙箱为什么必须默认切断网络并隐藏验收测试集？',
    '看到训练集平均奖励一路涨到 0.99，但策略熵跌到 0.01 且独立验证集掉分，说明发生了什么？'
  ],
  exercise: [
    '一条多轮代码排障轨迹共 1800 个词元：其中用户提问占 200 词元，第 1 轮助手思考与命令占 300 词元，沙箱返回的终端报错日志占 900 词元，第 2 轮助手修正代码与总结占 400 词元。在计算策略梯度损失时，应当有多少个词元位置的动作掩码为 1？如果误把那 900 个报错日志词元也设为 1 且本轮最终排障成功拿到正优势 A = +1.2，模型会被错误地鼓励学到什么行为？',
    '应当仅有 300 + 400 = 700 个助手自生成词元的掩码为 1（提问 200 与沙箱日志 900 共 1100 词元掩码严格为 0）。若误将 900 个报错日志词元也设为 1 并乘上正优势 +1.2，策略梯度会强行推高模型自己直接吐出终端报错文本块的概率——上线后模型会跳过调用真实工具，直接在回答里凭空伪造一段看似逼真的终端输出自问自答！'
  ],
  related: ['ppo-dpo-grpo', 'rl-rollout-engine', 'agent-sandbox', 'agent-evaluation', 'ai-lifecycle'],
  refs: ['guoReasoningRL', 'shaoGRPO', 'ouyangInstructGPT'],
  sections: rlVerifierSandboxSections
});
