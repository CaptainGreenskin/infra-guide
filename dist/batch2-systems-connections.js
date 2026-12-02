/* Dependency graph, role profiles, and field-map concept supplements for Batch 2 chapters. */
(() => {
  Object.assign(chapterDependencies, {
    'firecracker-microvm': [['cloud-compute', '先明确云主机与虚拟化责任边界，再拆解 KVM 二维硬件页表、Firecracker 极简设备模型与 UFFD 快照克隆。']],
    'io-uring-ebpf': [['tcp-event-loop', '理解非阻塞事件循环与系统调用拷贝税后，进入 io_uring 无锁共享双环与 eBPF 内核直通加速。']],
    'lsm-columnar-storage': [['mysql-replication', '掌握 B+Tree 事务存储与日志复制后，横向对比写优 LSM-Tree 分层归并与列式投影压缩编码。']],
    'vector-hybrid-search': [['lsm-columnar-storage', '理解段不可变归并与列式扫描后，构建 HNSW 分层小世界图、IVF-PQ 量化与多租户 RRF 混合搜索。']],
    'megascale-goodput': [['checkpoint-recovery', '单作业检查点机制在万卡规模下面临 2.88 小时高频故障，需升级为两阶段异步快照、在线体检与有效算力闭环。'], ['training-performance', '将单步 MFU 剖析扩展为乘以集群可用率的全周期有效算力（Goodput）。']],
    'llm-gateway-routing': [['model-serving', '理解单实例 KV Cache 与连续批处理后，在多副本网关层设计负载有界前缀亲和路由与加权令牌桶。']],
    'tool-gateway-discovery': [['mcp-protocol', '掌握基础工具协议边界后，通过 search/execute 双元网关守住百级工具场景下的固定前缀缓存与读写栅栏。'], ['agent-sandbox', '将静态权限沙箱延伸为执行网关侧的只读并发扇出与写操作独占串行屏障。']],
    'context-cache-compaction': [['agent-memory', '在基础会话状态管理之上，按自回归三温区排布前缀并实现成对原子切分与超长输出落盘预览。']],
    'subagent-browser-harness': [['durable-workflows', '将持久工作流扩展为多智能体窄契约派发、Git Worktree 双空守卫与浏览器宿主带外事实核验。'], ['agent-retrieval', '结合不可信外部检索证据隔离原则，阻断网页隐藏提示词注入与伪造完工声明。']]
  });
  for (const [chapter, target, reason] of [
    ['container-runtime', 'firecracker-microvm', '需要承载多租户不可信代码时，对比共享内核容器与硬件虚拟化微虚机沙箱的隔离与毫秒快照取舍。'],
    ['agent-sandbox', 'firecracker-microvm', '智能体代码执行沙箱在底层基础设施侧常依托 Firecracker 微虚拟机快照克隆实现强隔离。'],
    ['agent-retrieval', 'vector-hybrid-search', '深入底层检索引擎内核，拆解 HNSW 内存账本、IVF-PQ 压缩与多租户前置位图 RRF 融合。'],
    ['inference-performance', 'llm-gateway-routing', '单机推理吞吐调优之后，上浮至 16+ 副本网关层消除轮询导致的重复预填充风暴。']
  ]) {
    const list = chapterOptionalConnections[chapter] || (chapterOptionalConnections[chapter] = []);
    if (!list.some(([id]) => id === target)) list.push([target, reason]);
  }
  const capstones = new Set(['cloud-service-lab', 'training-lab', 'production-readiness']);
  for (const [profile, ids] of [
    ['cloud-platform', ['firecracker-microvm', 'lsm-columnar-storage', 'vector-hybrid-search']],
    ['cloud-sre', ['io-uring-ebpf']],
    ['ai-training', ['megascale-goodput']],
    ['ai-inference', ['llm-gateway-routing']],
    ['agent-platform', ['tool-gateway-discovery', 'context-cache-compaction', 'subagent-browser-harness']]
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
  for (const id of ["io-uring-ebpf","lsm-columnar-storage","vector-hybrid-search","firecracker-microvm","megascale-goodput","llm-gateway-routing","tool-gateway-discovery","context-cache-compaction","subagent-browser-harness"]) {
    const a = articleById(id);
    if (a) a.updated = '2026.12.02';
  }
})();
