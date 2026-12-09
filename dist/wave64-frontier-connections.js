/* Dependency graph, role profiles, and editorial dates for Wave 64 Six-Layer Frontier chapters. */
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
