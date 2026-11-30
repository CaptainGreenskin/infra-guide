/* Dependency graph and role profile integration for the four RL post-training chapters. */
Object.assign(chapterDependencies, {
  'rl-post-training': [
    ['autograd-training', '先掌握损失反传与参数更新一步闭环，再扩展到序列回报驱动的策略梯度。'],
    ['gpu-memory', '混合精度下参数、梯度与 Adam 状态的 16Ψ 账本是推算四模型 36Ψ 显存墙的直接基础。'],
    ['model-serving', '区分并行前向 Prefill 与逐词元自回归 Decode，才能看懂采样与训练两阶段的计算形态切换。']
  ],
  'ppo-dpo-grpo': [
    ['rl-post-training', '先明确演员、评论家、参考模型与经验缓冲区的职责，再逐项推算三种强化算法的目标与优势。']
  ],
  'rl-rollout-engine': [
    ['rl-post-training', '在理解四模型显存与采样数据流后，进一步解决长尾解码气泡、共卡睡眠唤醒与权重热同步。'],
    ['inference-performance', '连续批处理与键值缓存容量调度直接决定在线采样池的有效吞吐。']
  ],
  'rl-verifier-sandbox': [
    ['ppo-dpo-grpo', '组相对优势直接依赖每条采样轨迹的奖励质量，需由防作弊判题器与多轮掩码保障信号真实。']
  ]
});

for (const [chapter, target, reason] of [
  ['speculative-decoding', 'rl-post-training', '完成单模型推理加速后，继续进入在线采样生成与强化学习后训练系统。'],
  ['training-platform', 'rl-rollout-engine', '将单阶段训练作业契约扩展到训推共卡分时复用与在线权重热同步。'],
  ['ai-lifecycle', 'rl-verifier-sandbox', '把离线评测门禁延伸为强化学习训练回路内的实时沙箱判题与防刷分监控。']
]) {
  const list = chapterOptionalConnections[chapter] || (chapterOptionalConnections[chapter] = []);
  if (!list.some(([id]) => id === target)) list.push([target, reason]);
}

for (const [profile, ids] of [
  ['ai-training', ['rl-post-training', 'ppo-dpo-grpo', 'rl-rollout-engine']],
  ['ai-inference', ['rl-rollout-engine', 'rl-verifier-sandbox']]
]) {
  const targets = learningProfiles[profile].targets;
  for (const id of ids) {
    if (!targets.includes(id)) targets.push(id);
  }
}

learningTrackModels.ai.anchors.push(['rl-post-training', '强化后训练与组采样']);
for (const id of ['rl-post-training', 'ppo-dpo-grpo', 'rl-rollout-engine', 'rl-verifier-sandbox']) {
  articleById(id).updated = '2026.11.30';
}
