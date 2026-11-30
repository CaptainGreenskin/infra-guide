/* Concept paths and platform field-map bindings for the four RL post-training lessons. */
Object.assign(chapterConceptPaths, {
  'rl-post-training': {
    terms: ['策略模型', '参考模型', '奖励', '经验缓冲区', '显存', 'KL散度'],
    steps: [
      ['区分模仿单条示范与优化完整生成回报', '监督微调按固定参考答案逐词计算误差；强化后训练先由策略模型自回归采样出完整回答，再根据整段输出拿到的奖励信号调整生成分布。'],
      ['认清四个模型角色的职责与显存底数', '演员策略模型与评论家价值模型需要参数、梯度和优化器状态，冻结的参考模型与奖励模型只做前向计算；四者叠加构成 36Ψ 静态显存账本。'],
      ['用经验缓冲区与KL散度守住更新边界', '采样得到的词元、旧对数概率与动作掩码存入经验缓冲区供微批更新复用，同时用参考模型计算KL散度限制策略偏离幅度。']
    ]
  },
  'ppo-dpo-grpo': {
    terms: ['优势函数', '价值基线', '概率比裁剪', '偏好对', '组采样'],
    steps: [
      ['用优势函数衡量当前动作比平均预期好多少', '直接拿总回报乘对数概率梯度方差过大；减去价值基线得到优势函数后，高于预期的词元被强化，低于预期的词元被抑制。'],
      ['用概率比裁剪约束单步策略更新幅度', '多轮复用同一批采样轨迹时新旧策略比值会漂移，PPO 通过概率比裁剪在超出信任区间时截平目标，防止单次更新把策略推崩。'],
      ['对比离线偏好对优化与在线组采样去价值网', 'DPO 直接在静态胜负偏好对上拉大对数概率比差值；GRPO 对同一题目并发组采样多条回答，用组内均值与标准差归一化替代独立价值网络。']
    ]
  },
  'rl-rollout-engine': {
    terms: ['自回归采样', '长尾气泡', '训推共卡', '权重同步', '前缀缓存'],
    steps: [
      ['定位自回归采样阶段的长尾等待瓶颈', '强化学习每步都需先完成长序列自回归采样，少数超长推理轨迹会在同步屏障下阻塞整批已完成短题的显卡，形成高比例长尾气泡。'],
      ['用训推共卡睡眠唤醒复用同一片显存', '训推共卡架构在采样前把优化器状态卸载至主机内存腾空显存给键值缓存，采样结束后释放缓存切回高并行训练态。'],
      ['用内存态权重同步与前缀缓存加速迭代', '更新后的参数经高速互联在内存态重分片直传推理拓扑，配合同题多路采样的前缀缓存共享与动态队列持续消化长尾。']
    ]
  },
  'rl-verifier-sandbox': {
    terms: ['奖励黑客', '可验证奖励', '判题沙箱', '损失掩码', '策略熵'],
    steps: [
      ['识别钻打分漏洞的奖励黑客现象', '当打分规则存在模糊地带时，模型会演化出凑字数、罗列多个冲突答案或绕过断言等奖励黑客行为，导致账面高分与真实能力背离。'],
      ['用隔离判题沙箱执行可验证奖励核验', '数学与代码任务采用结构唯一性检查加无网隔离判题沙箱运行隐藏测试集，由确定性程序给出零幻觉的可验证奖励。'],
      ['在多轮交互中用损失掩码保护策略并监控策略熵', '多轮工具轨迹必须用损失掩码将外部环境返回词元的梯度清零，同时结合验证集准确率与策略熵监控防止模式崩塌。']
    ]
  }
});

for (const [pointId, chapterIds] of [
  ['sv-contract', ['rl-post-training']],
  ['sv-batching', ['rl-rollout-engine']],
  ['sv-release', ['ppo-dpo-grpo', 'rl-verifier-sandbox']]
]) {
  const pt = infraKnowledgeDomains.flatMap(d => d.points).find(p => p.id === pointId);
  for (const cid of chapterIds) {
    if (!pt.articles.includes(cid)) pt.articles.push(cid);
  }
}

for (const id of ['rl-post-training', 'ppo-dpo-grpo', 'rl-rollout-engine', 'rl-verifier-sandbox']) {
  articles.find(a => a.id === id).textbook = true;
  focusChapters.add(id);
}
