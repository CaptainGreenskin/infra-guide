/* Dependency graph, role profiles, and field-map concept supplements for Hardware & AI Data chapters. */
(() => {
  Object.assign(chapterDependencies, {
    'cpu-cache-numa-cxl': [['linux-resource', '先理解进程与 CPU 执行时间片，再下沉到缓存行一致性、NUMA 跨插槽与 HBM/CXL 内存阶梯。']],
    'pcie-nvme-media': [['cloud-compute', '明确主机虚拟化与设备规格后，继续拆解机内 PCIe Switch P2P 通路与 NVMe 闪存写放大。']],
    'nvlink-rdma-fabric': [['tcp-event-loop', '看清内核协议栈与套接字缓冲开销后，理解超节点 NVLink 背板与无损 RDMA 胖树组网。']],
    'tpu-npu-accelerators': [['gpu-execution', '对照 GPU SIMT 线程束与片上存储层次，拆解二维脉动阵列权重驻留数据流与静态编译边界。']],
    'ai-data-curation-dedup': [['tokenization-embedding', '词表与分词质量直接受限于原始语料纯度，需先经 PB 级抽取、MinHash 去重与评测防污染清洗。']],
    'ai-data-mixing-packing': [['attention-mechanics', '因果注意力掩码决定同槽拼接边界，配合 Lance/Parquet 存储、领域配比退火与 BFD 装箱消除空算。'], ['data-pipeline', '将单机预取组批延伸至数据湖物理格式与跨文档 cu_seqlens 隔离。']],
    'ai-synthetic-data': [['rl-post-training', '后训练与推理强化高度依赖高信噪比轨迹，通过种子多样性防坍缩与沙箱拒绝采样提纯训练燃料。'], ['rl-verifier-sandbox', '复用无网隔离判题沙箱批量过滤合成代码与数学思维链并构造硬负例对。']],
    'ai-multimodal-flywheel': [['data-pipeline', '把静态单模态预取扩展为 CPU+GPU 异构弹性流式预处理与线上难例回流数据飞轮。'], ['ai-lifecycle', '将模型发布后的线上真实挫败脱敏回流，闭环驱动回归基准与定向微调演进。']]
  });
  for (const [chapter, target, reason] of [
    ['gpu-execution', 'tpu-npu-accelerators', '完成 GPU 流多处理器剖析后，横向对比 TPU 脉动阵列与专用 NPU 的片上数据流取舍。'],
    ['data-pipeline', 'ai-data-curation-dedup', '理解训练侧读取分片后，向上追溯万亿词元预训练语料的清洗、MinHash 去重与防污染源头。'],
    ['ai-data-curation-dedup', 'ai-data-mixing-packing', '语料提纯去重后，继续设计列式随机访问格式、退火配比与无损序列装箱掩码。'],
    ['ai-data-mixing-packing', 'ai-synthetic-data', '真实语料配比装箱完备后，引入防坍缩合成管线与执行拒绝采样突破高质量推理数据瓶颈。'],
    ['ai-synthetic-data', 'ai-multimodal-flywheel', '打通离线合成提纯与在线异构多模态预处理、生产难例回流的持续进化飞轮。']
  ]) {
    const list = chapterOptionalConnections[chapter] || (chapterOptionalConnections[chapter] = []);
    if (!list.some(([id]) => id === target)) list.push([target, reason]);
  }
  for (const [profile, ids] of [
    ['cloud-platform', ['cpu-cache-numa-cxl', 'pcie-nvme-media']],
    ['cloud-sre', ['nvlink-rdma-fabric']],
    ['ai-operators', ['tpu-npu-accelerators']],
    ['ai-training', ['ai-data-curation-dedup', 'ai-data-mixing-packing', 'ai-synthetic-data', 'ai-multimodal-flywheel']]
  ]) {
    const targets = learningProfiles[profile]?.targets;
    if (targets) { const caps = new Set(['cloud-service-lab','training-lab','production-readiness']); for (const id of ids) if (!targets.includes(id)) { const ci = targets.findIndex(x => caps.has(x)); if (ci >= 0) targets.splice(ci, 0, id); else targets.push(id); } }
  }
  for (const id of ["cpu-cache-numa-cxl","tpu-npu-accelerators","pcie-nvme-media","nvlink-rdma-fabric","ai-data-curation-dedup","ai-data-mixing-packing","ai-synthetic-data","ai-multimodal-flywheel"]) {
    const a = articleById(id);
    if (a) a.updated = '2026.12.02';
  }
})();
