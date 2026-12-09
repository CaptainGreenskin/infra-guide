(function(){
'use strict';

const staticReadingVersion="f453801e5766ff06a3b98512e409f21edff3dccbda3a8e35358e2625919b59da";

const articles=[{"id":"linux-resource","module":"foundation","number":"P0.1","title":"进程、线程与资源：为什么机器空闲，程序仍然很慢"},{"id":"virtual-memory-oom","module":"foundation","number":"P0.2","title":"虚拟内存与 OOM：导出任务为什么被终止"},{"id":"concurrency-pools","module":"foundation","number":"P0.3","title":"并发与线程池：锁、排队和容量"},{"id":"distributed-systems","module":"foundation","number":"P0.4","title":"超时、重试与幂等：系统最难处理的是“结果未知”"},{"id":"cpu-cache-numa-cxl","module":"foundation","number":"P0.5","title":"计算芯片与内存墙：CPU 流水线、多级 Cache、NUMA 与 HBM/CXL"},{"id":"sched-ext-hugepages","module":"foundation","number":"P0.6","title":"可编程内核调度与大页内存架构：sched_ext BPF 调度器、2MB/1GB 大页与 THP 抖动治理"},{"id":"cloud-overview","module":"compute","number":"C1.1","title":"云计算架构：服务模型、资源与责任边界"},{"id":"cloud-compute","module":"compute","number":"C1.2","title":"计算资源：虚拟化、规格与容量预算"},{"id":"pcie-nvme-media","module":"compute","number":"C1.3","title":"机内总线与闪存介质：PCIe 拓扑、P2P DMA 与 NVMe SSD 物理层"},{"id":"firecracker-microvm","module":"compute","number":"C1.4","title":"安全微虚拟机与毫秒级沙箱底座：Firecracker、KVM 页表与快照克隆"},{"id":"vpc-network","module":"network","number":"C2.1","title":"云网络：DNS、路由、访问控制与返回路径"},{"id":"network-diagnosis","module":"network","number":"C2.2","title":"网络诊断：连接、首字节与传输时序"},{"id":"tcp-event-loop","module":"network","number":"C2.3","title":"TCP与I/O：从连接、字节流到epoll事件循环"},{"id":"nvlink-rdma-fabric","module":"network","number":"C2.4","title":"超节点互连与智算中心：NVLink 机柜背板、IB/RoCE 胖树拓扑与液冷供电"},{"id":"io-uring-ebpf","module":"network","number":"C2.5","title":"异步 I/O 与内核可编程数据面：io_uring 双环队列与 eBPF 加速"},{"id":"cpo-ocs-liquid-power","module":"network","number":"C2.6","title":"硅光互连与百千瓦机柜底座：CPO 共封装光学、OCS 光交换拓扑与液冷供电协同"},{"id":"training-storage","module":"cloud-data","number":"C3.1","title":"云存储：块、文件、对象与访问性能"},{"id":"database-index-locks","module":"cloud-data","number":"C3.2","title":"数据库访问：索引、事务与锁等待"},{"id":"cache-consistency","module":"cloud-data","number":"C3.3","title":"缓存一致性与击穿：旧值为何重新出现"},{"id":"storage-recovery","module":"cloud-data","number":"C3.4","title":"存储发布与恢复：版本、提交点与校验"},{"id":"mysql-recovery","module":"cloud-data","number":"C3.5","title":"MySQL日志与恢复：从提交、崩溃到按点重放"},{"id":"mysql-replication","module":"cloud-data","number":"C3.6","title":"MySQL复制与切换：先解释旧读，再证明谁能写"},{"id":"lsm-columnar-storage","module":"cloud-data","number":"C3.7","title":"存储引擎双范式：LSM-Tree 写优归并引擎与 Parquet 列式分析编码"},{"id":"vector-hybrid-search","module":"cloud-data","number":"C3.8","title":"向量检索引擎与多租户混合搜索：HNSW、IVF-PQ 与倒数排名融合"},{"id":"serverless-wal-pageserver","module":"cloud-data","number":"C3.9","title":"存算分离云原生数据库内核：WAL 日志即数据库、Pageserver 多版本页重构与秒级分支克隆"},{"id":"container-runtime","module":"native","number":"C4.1","title":"容器运行原理：镜像、进程、隔离与资源"},{"id":"kubernetes-basics","module":"native","number":"C4.2","title":"Kubernetes 控制面：对象、调谐与生命周期"},{"id":"k8s-workloads","module":"native","number":"C4.3","title":"Kubernetes 工作负载：从声明到可用与滚动更新"},{"id":"scheduling-resources","module":"native","number":"C4.4","title":"Kubernetes 调度：资源、亲和与拓扑约束"},{"id":"k8s-networking","module":"native","number":"C4.5","title":"Kubernetes 网络：从 DNS、Service 到容器回包"},{"id":"k8s-storage","module":"native","number":"C4.6","title":"Kubernetes 存储：PVC、拓扑、挂载与数据恢复"},{"id":"config-secrets","module":"native","number":"C4.7","title":"配置与密钥：传播、重读与版本生效"},{"id":"k8s-autoscaling","module":"native","number":"C4.8","title":"Kubernetes 弹性：HPA、节点容量与排队预算"},{"id":"control-plane-consensus","module":"native","number":"C4.9","title":"控制面协调存储：从多数派提交到观察与恢复"},{"id":"cilium-ebpf-cell-architecture","module":"native","number":"C4.10","title":"无 Sidecar 服务网格与单元化爆炸半径隔离：Cilium eBPF 数据面、Maglev 一致性哈希与 Cell 容灾"},{"id":"serverless-execution","module":"serverless","number":"C5.1","title":"Serverless 与事件驱动：执行、重试、幂等与成本"},{"id":"message-delivery","module":"serverless","number":"C5.2","title":"消息投递与确认：从入队、处理到业务完成"},{"id":"delivery","module":"cloud-delivery","number":"C6.1","title":"平台交付：制品、配置、数据迁移与回退"},{"id":"terraform-state","module":"cloud-delivery","number":"C6.2","title":"Terraform状态与漂移：配置、锁、刷新和资源归属"},{"id":"gitops-reconciliation","module":"cloud-delivery","number":"C6.3","title":"GitOps调谐：从Git期望到对象、进程与业务结果"},{"id":"iam-security","module":"cloud-security","number":"C7.1","title":"身份与最小权限：谁能让系统做什么"},{"id":"elasticity","module":"cloud-capacity","number":"C8.1","title":"容量与弹性：故障域、扩容时序与排队"},{"id":"slo","module":"sre","number":"C9.1","title":"可靠性目标：SLI、SLO 与错误预算"},{"id":"observability","module":"sre","number":"C9.2","title":"可观测性：用指标定位范围，用日志和追踪解释路径"},{"id":"incident","module":"sre","number":"C9.3","title":"故障诊断：影响、时间线、假设与验证"},{"id":"resilience","module":"sre","number":"C9.4","title":"恢复工程：故障域、RPO、RTO 与演练"},{"id":"transformer-model","module":"model-foundations","number":"A1.1","title":"Transformer 全貌：下一个词是怎么预测出来的"},{"id":"tokenization-embedding","module":"model-foundations","number":"A1.2","title":"Token、词表与 Embedding：标签如何对齐"},{"id":"attention-mechanics","module":"model-foundations","number":"A1.3","title":"Attention 深入推导：QKV、掩码与多头"},{"id":"transformer-block","module":"model-foundations","number":"A1.4","title":"Decoder Block：前馈、残差与归一化"},{"id":"position-encoding","module":"model-foundations","number":"A1.5","title":"位置编码与 RoPE：相对位置怎样进入点积"},{"id":"autograd-training","module":"model-foundations","number":"A1.6","title":"交叉熵与自动求导：完成一次真实更新"},{"id":"gpu-execution","module":"model-foundations","number":"A1.7","title":"GPU 执行与存储：线程如何处理张量"},{"id":"roofline-model","module":"model-foundations","number":"A1.8","title":"Roofline：从计算量与字节判断瓶颈"},{"id":"flash-attention-io","module":"model-foundations","number":"A1.9","title":"FlashAttention：分块如何保持全局 Softmax"},{"id":"tensor-parallel-math","module":"model-foundations","number":"A1.10","title":"张量与流水线并行：切分后的计算与通信"},{"id":"operator-profiling","module":"model-foundations","number":"A1.11","title":"动手算子与性能分析：从数值正确到执行证据"},{"id":"tpu-npu-accelerators","module":"model-foundations","number":"A1.12","title":"异构加速芯片对比：GPU SIMT、TPU 脉动阵列与专用 NPU 微架构"},{"id":"gpu-cluster","module":"training","number":"A2.1","title":"云上训练全景：从任务提交到首个更新","group":0},{"id":"distributed-training","module":"training","number":"A2.2","title":"并行策略：DDP、FSDP、TP 与 PP 的取舍","group":0},{"id":"gpu-memory","module":"training","number":"A2.3","title":"GPU 显存与混合精度：建立可检查的预算","group":0},{"id":"ddp-code","module":"training","number":"A2.4","title":"写对一份 DDP 训练程序","group":1},{"id":"training-communication","module":"training","number":"A2.5","title":"NCCL 与集合通信：定位等待发生在哪里","group":1},{"id":"data-pipeline","module":"training","number":"A2.6","title":"数据管道：让 GPU 持续获得有效输入","group":1},{"id":"multinode-lab","module":"training","number":"A2.7","title":"两机四卡 DDP：从环境检查到训练验收","group":2},{"id":"checkpoint-recovery","module":"training","number":"A2.8","title":"检查点与恢复：证明训练能从中断继续","group":2},{"id":"training-performance","module":"training","number":"A2.9","title":"性能与成本：建立公平的扩展实验","group":2},{"id":"megascale-goodput","module":"training","number":"A2.10","title":"万卡训练集群容错与有效算力：故障自愈、异步快照与静默损坏检测","group":2},{"id":"training-platform","module":"platform","number":"A3.1","title":"AI平台在管理什么：从提交契约到可信训练产物"},{"id":"gpu-scheduling","module":"platform","number":"A3.2","title":"GPU队列与调度：从配额准入到拓扑可行性"},{"id":"kubernetes-training","module":"platform","number":"A3.3","title":"走向 Kubernetes：把训练程序变成可管理的作业"},{"id":"model-serving","module":"platform","number":"A3.4","title":"模型推理为什么不同：Prefill、Decode与KV Cache"},{"id":"quantization-serving","module":"platform","number":"A3.5","title":"模型量化：从比例尺到打包、校准与执行"},{"id":"inference-performance","module":"platform","number":"A3.6","title":"推理性能怎样测：统一TTFT、TPOT、吞吐与质量口径"},{"id":"ai-lifecycle","module":"platform","number":"A3.7","title":"模型怎样进入生产：完整产物、评估、发布与回退"},{"id":"moe-routing","module":"platform","number":"A3.8","title":"MoE路由与专家执行：从Top-k到分发、容量与合并"},{"id":"speculative-decoding","module":"platform","number":"A3.9","title":"推测解码：从接受概率到批量验证与缓存回退"},{"id":"rl-post-training","module":"platform","number":"A3.10","title":"强化学习后训练系统：从 SFT、奖励信号到四模型显存与数据流"},{"id":"ppo-dpo-grpo","module":"platform","number":"A3.11","title":"对齐与推理强化算法：PPO、DPO 与 GRPO 的目标、梯度与组采样"},{"id":"rl-rollout-engine","module":"platform","number":"A3.12","title":"训推一体与异构调度：Rollout 长尾气泡、共卡切换与权重热同步"},{"id":"rl-verifier-sandbox","module":"platform","number":"A3.13","title":"可验证奖励与多轮环境：规则判题、沙箱执行与奖励黑客防御"},{"id":"ai-data-curation-dedup","module":"platform","number":"A3.14","title":"PB 级预训练语料工程：高保真抽取、MinHash 大规模去重与评测防污染"},{"id":"ai-data-mixing-packing","module":"platform","number":"A3.15","title":"AI 数据湖物理格式与配比：Lance/Parquet、退火课程与无损装箱掩码"},{"id":"ai-synthetic-data","module":"platform","number":"A3.16","title":"合成数据与轨迹提纯：指令演化、防坍缩多样性采样与执行拒绝采样"},{"id":"ai-multimodal-flywheel","module":"platform","number":"A3.17","title":"异构流式预处理与数据飞轮：Ray Data 流水线、多模态解码与难例回流"},{"id":"llm-gateway-routing","module":"platform","number":"A3.18","title":"多租户大模型推理网关：前缀亲和路由、加权令牌桶与跨池容灾"},{"id":"mla-dualpipe-kv-pool","module":"platform","number":"A3.19","title":"低秩潜空间注意力与跨机 KV 缓存池：MLA 键值压缩、DualPipe 双向重叠与 RDMA 远端记忆层"},{"id":"agent-runtime","module":"agent","number":"G1","title":"Agent Infra在解决什么：从模型提议到任务完成"},{"id":"mcp-protocol","module":"agent","number":"G1.1","title":"MCP协议与真实SDK：发现、调用、进度与取消"},{"id":"agent-security","module":"agent","number":"G2","title":"Agent的权限边界：谁授权，在哪里拦截，怎样限制效果"},{"id":"agent-sandbox","module":"agent","number":"G3","title":"Agent 沙箱：隔离、资源与生命周期"},{"id":"agent-recovery","module":"agent","number":"G4","title":"工具已经执行，任务却没完成：持久化、幂等与崩溃恢复"},{"id":"agent-memory","module":"agent","number":"G5","title":"上下文、运行状态与长期记忆：三种信息不要混存"},{"id":"agent-evaluation","module":"agent","number":"G6","title":"Agent怎样验收：任务结果、执行轨迹、拒绝行为与成本"},{"id":"durable-workflows","module":"agent","number":"G7","title":"持久工作流：事件重放、接管与提交"},{"id":"agent-retrieval","module":"agent","number":"G8","title":"检索与上下文：让答案有可验证的证据"},{"id":"agent-observability","module":"agent","number":"G9","title":"Agent 观测：任务、重试与成本归因"},{"id":"kairo-practice","module":"agent","number":"G10","title":"Kairo 接入验收：任务、权限与结果证据"},{"id":"tool-gateway-discovery","module":"agent","number":"G11","title":"大规模工具动态发现与执行网关：双元工具保缓存与读写并发栅栏"},{"id":"context-cache-compaction","module":"agent","number":"G12","title":"上下文前缀缓存与成对分阶段压缩：三温区排布与超长输出落盘"},{"id":"subagent-browser-harness","module":"agent","number":"G13","title":"多智能体窄契约编排与浏览器沙箱：工作树双空回收与带外事实核验"},{"id":"multimodal-computer-use-cascades","module":"agent","number":"G14","title":"多模态计算机操控与模型级联路由：GUI 视觉坐标锚定、确定性轨迹回放与置信度成本级联"},{"id":"training-lab","module":"practice","number":"S1","title":"综合实战：两进程训练、完整恢复与三个失败对照"},{"id":"cloud-service-lab","module":"practice","number":"S2","title":"综合实战：一个服务的探针、版本发布与指标验证"},{"id":"production-readiness","module":"practice","number":"S3","title":"综合设计评审：让Cloud、AI与Agent形成一条可验收链路"}];
const modules=[{"id":"foundation","n":"P0","name":"前置基础知识","track":"cloud"},{"id":"compute","n":"C1","name":"云计算与虚拟化","track":"cloud"},{"id":"network","n":"C2","name":"云网络与流量","track":"cloud"},{"id":"cloud-data","n":"C3","name":"云存储与数据服务","track":"cloud"},{"id":"native","n":"C4","name":"容器与 Kubernetes 编排","track":"cloud"},{"id":"serverless","n":"C5","name":"Serverless 与事件驱动","track":"cloud"},{"id":"cloud-delivery","n":"C6","name":"平台工程、IaC 与 GitOps","track":"cloud"},{"id":"cloud-security","n":"C7","name":"身份、安全与多租户","track":"cloud"},{"id":"cloud-capacity","n":"C8","name":"容量、弹性与成本","track":"cloud"},{"id":"sre","n":"C9","name":"SRE、可观测与故障恢复","track":"cloud"},{"id":"model-foundations","n":"A1","name":"模型计算与 GPU 原理","track":"ai"},{"id":"training","n":"A2","name":"云上 AI 训练","track":"ai"},{"id":"platform","n":"A3","name":"AI 作业平台与推理服务","track":"ai"},{"id":"agent","n":"G","name":"Agent 运行时与 Kairo 实践","track":"agent"},{"id":"practice","n":"S","name":"综合设计与工程实战","track":"shared"}];
const trackDefinitions={"cloud":{"label":"Cloud Infra","modules":["foundation","compute","network","cloud-data","native","serverless","cloud-delivery","cloud-security","cloud-capacity","sre"],"start":"cloud-overview"},"ai":{"label":"AI Infra","modules":["model-foundations","training","platform"],"start":"transformer-model"},"agent":{"label":"Agent Infra","modules":["agent"],"start":"agent-runtime"}};
const courseReadingStages={"cloud":[["先看全貌，再按需补系统前置",["cloud-overview","linux-resource","virtual-memory-oom","cpu-cache-numa-cxl","sched-ext-hugepages","concurrency-pools","distributed-systems"]],["云资源、网络与数据主干",["cloud-compute","pcie-nvme-media","firecracker-microvm","vpc-network","network-diagnosis","tcp-event-loop","nvlink-rdma-fabric","io-uring-ebpf","cpo-ocs-liquid-power","training-storage","database-index-locks","cache-consistency","storage-recovery","mysql-recovery","mysql-replication","lsm-columnar-storage","vector-hybrid-search","serverless-wal-pageserver"]],["从容器到 Kubernetes 运行路径",["container-runtime","kubernetes-basics","k8s-workloads","scheduling-resources","k8s-networking","cilium-ebpf-cell-architecture","k8s-storage","config-secrets","k8s-autoscaling","control-plane-consensus"]],["事件平台与可追溯交付",["serverless-execution","message-delivery","delivery","terraform-state","gitops-reconciliation"]],["身份隔离、容量与成本",["iam-security","elasticity"]],["可靠性与完整验收",["slo","observability","incident","resilience","cloud-service-lab"]]],"ai":[["模型与计算原理",["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","autograd-training"]],["GPU 执行、IO 与层内并行",["gpu-execution","roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"]],["训练系统与资源模型",["gpu-cluster","distributed-training","gpu-memory"]],["执行、恢复与作业平台",["ddp-code","training-communication","data-pipeline","multinode-lab","checkpoint-recovery","training-performance","training-platform","gpu-scheduling","kubernetes-training","megascale-goodput","training-lab"]],["推理、量化与模型发布",["model-serving","quantization-serving","inference-performance","ai-lifecycle","moe-routing","speculative-decoding","rl-post-training","ppo-dpo-grpo","rl-rollout-engine","rl-verifier-sandbox","ai-data-curation-dedup","ai-data-mixing-packing","ai-synthetic-data","ai-multimodal-flywheel","llm-gateway-routing","mla-dualpipe-kv-pool"]]],"agent":[["任务与执行边界",["agent-runtime","mcp-protocol","agent-security","agent-sandbox","tool-gateway-discovery"]],["恢复、上下文与评估",["agent-recovery","agent-memory","context-cache-compaction","agent-evaluation"]],["持久工作流与知识检索",["durable-workflows","agent-retrieval","subagent-browser-harness","multimodal-computer-use-cascades"]],["观测、接入与综合验收",["agent-observability","kairo-practice","production-readiness"]]]};
const learningProfiles={"cloud-platform":{"track":"cloud","label":"云平台与云原生","targets":["cloud-compute","iam-security","k8s-workloads","scheduling-resources","k8s-networking","k8s-storage","config-secrets","k8s-autoscaling","control-plane-consensus","serverless-execution","terraform-state","gitops-reconciliation","cpu-cache-numa-cxl","pcie-nvme-media","firecracker-microvm","lsm-columnar-storage","vector-hybrid-search","serverless-wal-pageserver","cilium-ebpf-cell-architecture","cloud-service-lab"],"route":["cloud-overview","linux-resource","cloud-compute","iam-security","virtual-memory-oom","container-runtime","kubernetes-basics","k8s-workloads","scheduling-resources","vpc-network","k8s-networking","training-storage","k8s-storage","config-secrets","k8s-autoscaling","distributed-systems","control-plane-consensus","serverless-execution","storage-recovery","delivery","terraform-state","gitops-reconciliation","cpu-cache-numa-cxl","pcie-nvme-media","firecracker-microvm","concurrency-pools","database-index-locks","mysql-recovery","mysql-replication","lsm-columnar-storage","vector-hybrid-search","serverless-wal-pageserver","network-diagnosis","tcp-event-loop","io-uring-ebpf","cilium-ebpf-cell-architecture","slo","cloud-service-lab"],"gateChapters":["cloud-service-lab","serverless-execution","vpc-network","k8s-workloads","config-secrets","k8s-storage","gitops-reconciliation","iam-security","scheduling-resources","delivery","control-plane-consensus"],"gateEvidence":["goal-evidence-cloud-service-lab-kubernetes-service-run","goal-evidence-cloud-service-lab-kubernetes-service-rollout","goal-evidence-serverless-execution-section-2","goal-evidence-serverless-execution-jetstream-inflight-counts","goal-evidence-vpc-network-native-dns-cache","goal-evidence-vpc-network-native-dns-connection-handoff","goal-evidence-vpc-network-native-tls-proxy","goal-evidence-k8s-workloads-native-pdb-eviction-rollout","goal-evidence-config-secrets-native-config-projection","goal-evidence-k8s-storage-native-csi-storage","goal-evidence-gitops-reconciliation-gitops-response-evidence","goal-evidence-iam-security-native-kubernetes-admission","goal-evidence-scheduling-resources-quota-admission-forbidden","goal-evidence-iam-security-native-spiffe-workload-identity","goal-evidence-iam-security-kubernetes-identity-changes","goal-evidence-serverless-execution-broker-ack-business-ledger","goal-evidence-delivery-native-release-artifact-trust","goal-evidence-delivery-native-controller-reconcile","goal-evidence-control-plane-consensus-section-7"]},"cloud-sre":{"track":"cloud","label":"SRE 与稳定性","targets":["cloud-compute","iam-security","tcp-event-loop","database-index-locks","cache-consistency","mysql-recovery","mysql-replication","k8s-networking","control-plane-consensus","elasticity","observability","resilience","nvlink-rdma-fabric","io-uring-ebpf","cpo-ocs-liquid-power","sched-ext-hugepages","cilium-ebpf-cell-architecture","cloud-service-lab"],"route":["cloud-overview","linux-resource","cloud-compute","iam-security","vpc-network","network-diagnosis","tcp-event-loop","concurrency-pools","training-storage","database-index-locks","cache-consistency","storage-recovery","mysql-recovery","mysql-replication","virtual-memory-oom","container-runtime","kubernetes-basics","k8s-workloads","k8s-networking","distributed-systems","control-plane-consensus","elasticity","slo","observability","incident","resilience","nvlink-rdma-fabric","io-uring-ebpf","cpo-ocs-liquid-power","cpu-cache-numa-cxl","sched-ext-hugepages","cilium-ebpf-cell-architecture","delivery","cloud-service-lab"],"gateChapters":["observability","slo","incident","cloud-compute","network-diagnosis","elasticity","database-index-locks","resilience","cache-consistency","storage-recovery","mysql-recovery"],"gateEvidence":["goal-evidence-observability-section-9","goal-evidence-slo-service-observed-denominator","goal-evidence-observability-slo-event-to-trace","goal-evidence-incident-incident-connection-lease","goal-evidence-cloud-compute-native-qemu-vcpu","goal-evidence-observability-collector-sampling-check","goal-evidence-slo-live-prometheus-burn","goal-evidence-slo-native-alert-notification","goal-evidence-slo-cpu-quota-sli-events","goal-evidence-network-diagnosis-proxy-502-origin-evidence","goal-evidence-network-diagnosis-curl-no-first-byte","goal-evidence-elasticity-section-7","goal-evidence-elasticity-bounded-queue-downstream-wait","goal-evidence-elasticity-native-cpu-quota-http","goal-evidence-database-index-locks-native-sqlite-shard-routing","goal-evidence-elasticity-proxy-drain-readback","goal-evidence-resilience-subsection-5-1dwp2yh","goal-evidence-resilience-native-haproxy-report-failover","goal-evidence-resilience-native-kind-r3-node-loss","goal-evidence-resilience-section-9","goal-evidence-cache-consistency-native-redis-client-tracking","goal-evidence-cache-consistency-native-redis-replica-promotion","goal-evidence-storage-recovery-native-postgres-pitr","goal-evidence-mysql-recovery-mysql-missing-binlog"]},"ai-training":{"track":"ai","label":"分布式训练与作业平台","targets":["gpu-memory","training-communication","data-pipeline","multinode-lab","training-performance","gpu-scheduling","kubernetes-training","ai-data-curation-dedup","ai-data-mixing-packing","ai-synthetic-data","ai-multimodal-flywheel","megascale-goodput","training-lab","rl-post-training","ppo-dpo-grpo","rl-rollout-engine"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","autograd-training","gpu-execution","gpu-cluster","distributed-training","gpu-memory","ddp-code","training-communication","data-pipeline","multinode-lab","checkpoint-recovery","training-performance","training-platform","gpu-scheduling","kubernetes-training","ai-data-curation-dedup","ai-data-mixing-packing","model-serving","rl-post-training","ppo-dpo-grpo","rl-verifier-sandbox","ai-synthetic-data","ai-lifecycle","ai-multimodal-flywheel","megascale-goodput","training-lab","inference-performance","rl-rollout-engine"],"gateChapters":["ddp-code","autograd-training","data-pipeline","gpu-memory","training-communication","checkpoint-recovery","training-performance","multinode-lab","training-platform","gpu-scheduling","kubernetes-training"],"gateEvidence":["goal-evidence-ddp-code-native-ddp-join","goal-evidence-autograd-training-tiny-decoder-rank-update","goal-evidence-data-pipeline-sampler-matched-tail","goal-evidence-gpu-memory-native-amp-window","goal-evidence-gpu-memory-rtx-activation-scaling","goal-evidence-training-communication-ragged-ring-communication","goal-evidence-data-pipeline-native-prefetch-resume","goal-evidence-checkpoint-recovery-checkpoint-ddp-optimizer-state","goal-evidence-checkpoint-recovery-native-elastic-restart-step","goal-evidence-checkpoint-recovery-native-ddp-accumulation-restart","goal-evidence-checkpoint-recovery-native-tiny-decoder-handoff","goal-evidence-checkpoint-recovery-native-mps-checkpoint-resume","goal-evidence-checkpoint-recovery-native-async-dcp-commit","goal-evidence-checkpoint-recovery-single-gpu-recovery-contrast","goal-evidence-training-performance-single-gpu-recovery-timing","goal-evidence-multinode-lab-multinode-launch-run","goal-evidence-training-platform-native-training-submission-preflight","goal-evidence-gpu-scheduling-native-kueue-admission","goal-evidence-kubernetes-training-native-kubernetes-gloo-job","goal-evidence-training-communication-native-job-collective-update","goal-evidence-multinode-lab-topology-demo","goal-evidence-multinode-lab-native-ddp-target-preflight","goal-evidence-multinode-lab-ddp-target-record-readback","goal-evidence-multinode-lab-shared-checkpoint-readback"]},"ai-inference":{"track":"ai","label":"模型推理与服务","targets":["position-encoding","roofline-model","model-serving","quantization-serving","inference-performance","ai-lifecycle","speculative-decoding","rl-rollout-engine","rl-verifier-sandbox","llm-gateway-routing","mla-dualpipe-kv-pool"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","gpu-execution","roofline-model","model-serving","quantization-serving","inference-performance","ai-lifecycle","speculative-decoding","autograd-training","gpu-cluster","distributed-training","gpu-memory","rl-post-training","rl-rollout-engine","ppo-dpo-grpo","rl-verifier-sandbox","llm-gateway-routing","flash-attention-io","mla-dualpipe-kv-pool"],"gateChapters":["model-serving","transformer-block","position-encoding","inference-performance","speculative-decoding","ai-lifecycle","quantization-serving"],"gateEvidence":["goal-evidence-model-serving-section-4","goal-evidence-model-serving-same-prompt-serving-rounds","goal-evidence-model-serving-sdpa-cache-storage-bytes","goal-evidence-transformer-block-native-tiny-decoder-context","goal-evidence-model-serving-serving-rows-and-history","goal-evidence-model-serving-native-inference-prefix","goal-evidence-position-encoding-native-rope-window-cache","goal-evidence-model-serving-native-metal-inference","goal-evidence-model-serving-rtx-pro-6000-cache-case","goal-evidence-inference-performance-vllm-v1-request-path","goal-evidence-inference-performance-native-vllm-scheduler","goal-evidence-inference-performance-native-vllm-cache-scope","goal-evidence-inference-performance-vllm-block-lifecycle","goal-evidence-inference-performance-native-slot-handoff","goal-evidence-inference-performance-native-inference-queue","goal-evidence-inference-performance-section-2","goal-evidence-inference-performance-rtx-prefill-decode-timing","goal-evidence-inference-performance-native-metal-queue","goal-evidence-speculative-decoding-native-ngram-speculation","goal-evidence-inference-performance-native-pd-split","goal-evidence-inference-performance-tp-placement","goal-evidence-speculative-decoding-native-ngram-work-accounting","goal-evidence-ai-lifecycle-native-model-rollout","goal-evidence-model-serving-request-version-binding","goal-evidence-ai-lifecycle-rollout-kv-reuse-decision","goal-evidence-quantization-serving-native-int8-batch-quality","goal-evidence-ai-lifecycle-int8-batch-release-gate","goal-evidence-ai-lifecycle-section-8"]},"ai-operators":{"track":"ai","label":"GPU 与算子性能","targets":["position-encoding","autograd-training","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","autograd-training","gpu-execution","roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"],"gateChapters":["operator-profiling","tensor-parallel-math","flash-attention-io","roofline-model"],"gateEvidence":["goal-evidence-operator-profiling-operator-profile-run","goal-evidence-operator-profiling-native-python-extension","goal-evidence-operator-profiling-torch-compile-graph-break","goal-evidence-operator-profiling-triton-tail-mask-run","goal-evidence-tensor-parallel-math-section-9","goal-evidence-tensor-parallel-math-native-dp-tp-mesh","goal-evidence-tensor-parallel-math-native-pipeline-schedules","goal-evidence-flash-attention-io-context-parallel-row-backward","goal-evidence-flash-attention-io-ring-context-training","goal-evidence-flash-attention-io-ragged-ring-training","goal-evidence-flash-attention-io-native-metal-online-attention","goal-evidence-flash-attention-io-native-metal-empty-attention-row","goal-evidence-operator-profiling-native-metal-gemm","goal-evidence-roofline-model-roofline-metal-gemm","goal-evidence-operator-profiling-native-metal-softmax","goal-evidence-operator-profiling-same-device-gemm"]},"agent-app":{"track":"agent","label":"Agent 应用与评估","targets":["mcp-protocol","agent-security","agent-recovery","agent-memory","agent-retrieval","agent-evaluation","agent-observability"],"route":["agent-runtime","mcp-protocol","agent-security","agent-recovery","agent-memory","agent-retrieval","agent-evaluation","agent-observability"],"gateChapters":["agent-runtime","agent-retrieval","agent-evaluation","agent-memory","production-readiness","agent-observability"],"gateEvidence":["goal-evidence-agent-runtime-native-model-mcp-tool-choice","goal-evidence-agent-retrieval-native-rag-citation-oracle","goal-evidence-agent-evaluation-citation-version-check","goal-evidence-agent-evaluation-native-model-evaluation-bridge","goal-evidence-agent-retrieval-native-qdrant-retrieval","goal-evidence-agent-retrieval-retrieval-revocation-boundaries","goal-evidence-agent-memory-native-memory-withdrawal","goal-evidence-production-readiness-integrated-service-run","goal-evidence-agent-evaluation-evaluation-read-output-check","goal-evidence-agent-evaluation-mcp-receipt-effect-verdict","goal-evidence-agent-evaluation-approval-at-commit-verdict","goal-evidence-agent-evaluation-delegation-run-comparison","goal-evidence-agent-observability-runtime-attempts-and-effects","goal-evidence-production-readiness-publication-pointer-effect-count"]},"agent-platform":{"track":"agent","label":"Agent 运行平台","targets":["mcp-protocol","agent-sandbox","durable-workflows","agent-retrieval","agent-observability","kairo-practice","tool-gateway-discovery","context-cache-compaction","subagent-browser-harness","multimodal-computer-use-cascades","production-readiness"],"route":["agent-runtime","mcp-protocol","agent-security","agent-sandbox","agent-recovery","durable-workflows","agent-memory","agent-retrieval","agent-evaluation","agent-observability","kairo-practice","tool-gateway-discovery","context-cache-compaction","subagent-browser-harness","multimodal-computer-use-cascades","production-readiness"],"gateChapters":["agent-sandbox","kairo-practice","mcp-protocol","durable-workflows","agent-recovery","agent-observability","production-readiness"],"gateEvidence":["goal-evidence-agent-sandbox-native-sandbox-container","goal-evidence-agent-sandbox-native-sandbox-egress","goal-evidence-agent-sandbox-native-sandbox-process-group","goal-evidence-agent-sandbox-native-sandbox-docker-lifecycle","goal-evidence-kairo-practice-kairo-reused-worker-readback","goal-evidence-mcp-protocol-native-mcp-http-authorization","goal-evidence-mcp-protocol-native-mcp-catalog-refresh","goal-evidence-durable-workflows-native-model-mcp-recovery","goal-evidence-durable-workflows-native-model-plan-revision","goal-evidence-kairo-practice-native-agent-task-reconnect","goal-evidence-kairo-practice-kairo-native-readonly-reconnect","goal-evidence-kairo-practice-kairo-resume-evidence","goal-evidence-kairo-practice-kairo-native-commit-readback","goal-evidence-mcp-protocol-mcp-http-cancellation-run","goal-evidence-mcp-protocol-native-mcp-result-receipt","goal-evidence-agent-recovery-mcp-rejected-receipt-recovery","goal-evidence-agent-recovery-recovery-lookup-after-commit","goal-evidence-agent-recovery-section-7","goal-evidence-durable-workflows-mcp-commit-recovery","goal-evidence-durable-workflows-native-approval-reentry","goal-evidence-durable-workflows-delegated-results-boundary","goal-evidence-durable-workflows-native-parallel-merge","goal-evidence-durable-workflows-native-workflow-version-resume","goal-evidence-durable-workflows-receiver-writer-after-takeover","goal-evidence-agent-observability-native-mcp-trace-reentry","goal-evidence-agent-observability-otel-r27-interval-coverage","goal-evidence-agent-observability-trace-reentry-ledger-lookup","goal-evidence-agent-observability-native-tail-sampling-ledger","goal-evidence-agent-observability-native-model-mcp-recovery-observation","goal-evidence-kairo-practice-kairo-audit-coverage-check","goal-evidence-kairo-practice-kairo-read-evidence","goal-evidence-production-readiness-same-total-model-binding"]}};
const conceptDirectoryTitles={"linux-resource":"进程、线程与资源","virtual-memory-oom":"虚拟内存与 OOM","concurrency-pools":"并发、锁与线程池","distributed-systems":"超时、重试与幂等","cloud-overview":"云计算架构与服务模型","cloud-compute":"虚拟化与计算资源","vpc-network":"DNS、路由与网络边界","network-diagnosis":"网络诊断与请求时序","tcp-event-loop":"TCP、I/O 与 epoll","training-storage":"块、文件与对象存储","database-index-locks":"SQL 索引、事务与锁","cache-consistency":"缓存一致性与击穿","storage-recovery":"存储版本、发布与恢复","mysql-recovery":"MySQL 日志与恢复","mysql-replication":"MySQL 复制与切换","container-runtime":"容器、镜像与隔离","kubernetes-basics":"Kubernetes 对象与控制面","k8s-workloads":"工作负载与滚动更新","scheduling-resources":"调度、亲和与拓扑","k8s-networking":"Pod、Service 与容器网络","k8s-storage":"PVC、持久卷与恢复","config-secrets":"配置、密钥与生效过程","k8s-autoscaling":"HPA 与节点容量","control-plane-consensus":"etcd、多数派与恢复","serverless-execution":"Serverless 与事件驱动","message-delivery":"消息投递与确认","delivery":"制品、发布与回退","terraform-state":"Terraform 状态与漂移","gitops-reconciliation":"GitOps 与持续调谐","iam-security":"身份、授权与最小权限","elasticity":"容量、排队与弹性","slo":"SLI、SLO 与错误预算","observability":"指标、日志与追踪","incident":"故障诊断与时间线","resilience":"RPO、RTO 与恢复工程","transformer-model":"Transformer 整体结构","tokenization-embedding":"Token、词表与 Embedding","attention-mechanics":"Attention、QKV 与多头","transformer-block":"FFN、残差与归一化","position-encoding":"位置编码与 RoPE","autograd-training":"损失、梯度与参数更新","gpu-execution":"GPU 执行与存储层次","roofline-model":"Roofline 与性能瓶颈","flash-attention-io":"FlashAttention 与分块","tensor-parallel-math":"张量并行与流水线并行","operator-profiling":"算子实现与性能分析","gpu-cluster":"云上训练的完整流程","distributed-training":"DDP、FSDP 与并行策略","gpu-memory":"训练显存与混合精度","ddp-code":"DDP 程序与全局目标","training-communication":"NCCL 与集合通信","data-pipeline":"数据读取、分片与组批","multinode-lab":"两机四卡 DDP 实战","checkpoint-recovery":"检查点与训练恢复","training-performance":"训练性能、扩展与成本","training-platform":"训练作业与平台契约","gpu-scheduling":"GPU 队列、配额与调度","kubernetes-training":"Kubernetes 训练作业","model-serving":"Prefill、Decode 与 KV Cache","quantization-serving":"量化、打包与校准","inference-performance":"TTFT、TPOT 与服务吞吐","ai-lifecycle":"模型产物、评估与发布","moe-routing":"MoE 路由与专家执行","speculative-decoding":"推测解码与缓存回退","rl-post-training":"强化后训练与四模型账本","ppo-dpo-grpo":"PPO、DPO 与 GRPO 算法","rl-rollout-engine":"训推共卡与采样调度","rl-verifier-sandbox":"可验证奖励与判题沙箱","io-uring-ebpf":"io_uring 异步 I/O 与 eBPF 数据面","lsm-columnar-storage":"LSM-Tree 归并引擎与列式存储","vector-hybrid-search":"向量检索引擎与多租户混合搜索","firecracker-microvm":"安全微虚拟机与快照克隆隔离底座","megascale-goodput":"万卡集群容错自愈与有效算力","llm-gateway-routing":"多租户推理网关与前缀亲和路由","tool-gateway-discovery":"工具动态发现双网关与读写栅栏","context-cache-compaction":"上下文前缀缓存与成对压缩机制","subagent-browser-harness":"多智能体窄契约与浏览器沙箱","cpo-ocs-liquid-power":"硅光 CPO、OCS 光交换与百千瓦液冷","sched-ext-hugepages":"sched_ext BPF 调度与大页内存架构","serverless-wal-pageserver":"存算分离数据库与秒级分支克隆","cilium-ebpf-cell-architecture":"无 Sidecar eBPF 网格与混洗单元容灾","mla-dualpipe-kv-pool":"MLA 低秩潜注意力与跨机 KV 记忆池","multimodal-computer-use-cascades":"多模态 GUI 操控与验证器模型级联","cpu-cache-numa-cxl":"CPU 缓存一致性、NUMA 与内存墙","tpu-npu-accelerators":"GPU、TPU 脉动阵列与 NPU 架构","pcie-nvme-media":"PCIe 总线拓扑与 NVMe 闪存介质","nvlink-rdma-fabric":"NVLink 超节点、RDMA 胖树与机房物理层","ai-data-curation-dedup":"PB 级语料清洗、去重与评测防污染","ai-data-mixing-packing":"数据湖格式、配比退火与装箱掩码","ai-synthetic-data":"合成数据、防坍缩采样与拒绝采样","ai-multimodal-flywheel":"异构流式预处理、多模态管线与数据飞轮","agent-runtime":"Agent 组成与执行循环","mcp-protocol":"MCP 工具协议与 SDK","agent-security":"Agent 身份与权限","agent-sandbox":"沙箱与执行隔离","agent-recovery":"持久状态、幂等与恢复","agent-memory":"上下文、状态与长期记忆","agent-evaluation":"任务评估与产物验收","durable-workflows":"持久工作流与接管","agent-retrieval":"检索、证据与上下文","agent-observability":"任务追踪与成本归因","kairo-practice":"Kairo 接入与综合验收","training-lab":"训练与恢复综合实战","cloud-service-lab":"云服务发布与观测实战","production-readiness":"跨领域系统设计实战"};
const conceptDirectoryGroups={"transformer-model":"模型结构与计算","gpu-execution":"GPU 与算子","training-platform":"训练作业平台","model-serving":"推理服务","moe-routing":"专家模型与生成优化","rl-post-training":"强化学习与推理后训练","ai-data-curation-dedup":"AI Data 与大模型语料工程","agent-runtime":"任务与工具","agent-recovery":"状态、恢复与验收","durable-workflows":"工作流、检索与观测","kairo-practice":"Kairo 接入"};
const trainingDirectoryGroupTitles=["训练状态与资源","分布式执行与数据供给","多机训练、恢复与性能"];
const quantizationLegacyAnchors={"section-8":"section-1","quantization-number-map":"quantization-number-map","section-9":"section-3","section-10":"section-4","section-11":"section-5"};
const legacyArticleSectionAnchors={"training-lab":{"section-8":"section-4","section-9":"section-1","section-10":"section-3"},"agent-observability":{"section-9":"subsection-6-1q7kv9j"},"k8s-networking":{"section-8":"section-6"}};
const legacyGpuDemoTargets={"attention-demo":"attention-mechanics","topology-demo":"multinode-lab"};
const legacyTrackKnowledgeAnchors={"cloud":["concept-path","knowledge-service-model","knowledge-control-data-plane","knowledge-fault-domain","knowledge-vm-runtime","virtualization-resource-contract","knowledge-cpu-memory-placement","knowledge-instance-lifecycle","knowledge-resource-contract","concept-relations","resource-aws-reliability","resource-terraform-state","examples"],"ai":["concept-path","knowledge-mf-tensors","knowledge-mf-attention","knowledge-mf-decoder","knowledge-mf-autograd","knowledge-mf-gpu","knowledge-mf-roofline","concept-relations","examples","resource-d2l-zh","resource-one-gpu-lm","resource-ntu-genai"],"agent":["concept-path","knowledge-ag-runtime","tool-task-contract","tool-finite-loop","knowledge-ag-tools","knowledge-ag-recovery","cancel-request-and-effect","knowledge-ag-fencing","knowledge-ag-authorization","approval-records","knowledge-ag-context","context-state-authority","stale-context-recovery","knowledge-ag-retrieval","retrieval-lexical-foundation","retrieval-evidence-pipeline","knowledge-ag-observability","agent-observation-signals","agent-trace-effect-boundary","knowledge-ag-evaluation","evaluation-metric-contract","knowledge-ag-sandbox","sandbox-authority-boundary","concept-relations","examples","resource-hf-agents","resource-ntu-genai","resource-berkeley-agents"]};
const attentionValidation={"report":{"attention":{"queries":[[1,0],[0,1],[1,1],[-1,1]],"keys":[[1,0],[0,1],[1,1],[1,-1]],"values":[[10,0],[0,20],[30,10],[5,-5]],"weights":[[1,0,0,0],[0.3302384506733431,0.6697615493266569,0,0],[0.2482550782577231,0.2482550782577231,0.5034898434845538,0],[0.13098547884644676,0.5387760704802101,0.26565361202674675,0.06458483864659637]],"output":[[10,0],[3.302384506733431,13.395230986533138],[17.587246087113847,10],[9.602387342499853,13.109133336638688]],"cache_max_abs_error":0,"future_value_cannot_change_past":true,"unmasked_negative_control_changes_past":true,"uniform_oracle":[2,3,35.33333333333333],"visible_value_changes_output":true}}};
const readerConceptChapterIndex={"foundation.prerequisite-1":["linux-resource","virtual-memory-oom","cpu-cache-numa-cxl","sched-ext-hugepages"],"foundation.prerequisite-2":["concurrency-pools"],"foundation.prerequisite-3":["network-diagnosis"],"foundation.prerequisite-4":["database-index-locks","cache-consistency","distributed-systems"],"foundation.prerequisite-5":["delivery"],"compute.service-model":["cloud-overview"],"compute.control-data-plane":["cloud-overview","kubernetes-basics"],"compute.fault-domain":["cloud-compute","resilience"],"compute.vm-runtime":["cloud-compute","container-runtime","firecracker-microvm"],"compute.cpu-memory-placement":["cloud-compute","linux-resource","pcie-nvme-media"],"compute.instance-lifecycle":["cloud-compute","delivery"],"compute.resource-contract":["cloud-compute","scheduling-resources"],"network.vpc-subnet":["vpc-network"],"network.route-overlay":["vpc-network","k8s-networking","nvlink-rdma-fabric","cpo-ocs-liquid-power"],"network.dns-discovery":["vpc-network","k8s-networking"],"network.nat-conntrack":["vpc-network","network-diagnosis"],"network.lb-tls":["vpc-network","k8s-networking"],"network.transport-timeout":["network-diagnosis","distributed-systems","tcp-event-loop"],"network.io-model":["network-diagnosis","concurrency-pools","tcp-event-loop","io-uring-ebpf"],"network.network-boundary":["vpc-network","k8s-networking","iam-security"],"cloud-data.storage-model":["training-storage"],"cloud-data.storage-performance":["training-storage","cloud-compute","lsm-columnar-storage"],"cloud-data.durability-consistency":["storage-recovery","distributed-systems"],"cloud-data.database-service":["database-index-locks","storage-recovery","mysql-recovery","mysql-replication","vector-hybrid-search"],"cloud-data.replication-failover":["distributed-systems","storage-recovery","mysql-replication","resilience"],"cloud-data.cache-layer":["cache-consistency"],"cloud-data.messaging":["serverless-execution","distributed-systems","message-delivery"],"cloud-data.backup-restore":["storage-recovery","resilience","k8s-storage","mysql-recovery","serverless-wal-pageserver"],"native.container-isolation":["container-runtime"],"native.reconciliation":["kubernetes-basics","k8s-workloads","control-plane-consensus"],"native.workload-type":["k8s-workloads"],"native.placement":["scheduling-resources","container-runtime"],"native.service-network":["k8s-networking","cilium-ebpf-cell-architecture"],"native.persistent-volume":["k8s-storage"],"native.health-rollout":["k8s-workloads","delivery","cloud-service-lab"],"native.configuration":["config-secrets","iam-security"],"native.autoscaling":["k8s-autoscaling","elasticity"],"serverless.execution-environment":["serverless-execution"],"serverless.trigger-delivery":["serverless-execution","message-delivery"],"serverless.event-idempotency":["serverless-execution","distributed-systems","message-delivery"],"serverless.concurrency-instances":["serverless-execution","k8s-autoscaling"],"serverless.serverless-cost":["serverless-execution","elasticity"],"cloud-delivery.artifact-contract":["delivery"],"cloud-delivery.ci-cd":["delivery","production-readiness"],"cloud-delivery.iac":["delivery","cloud-compute","terraform-state"],"cloud-delivery.controller-api":["kubernetes-basics","distributed-systems","training-platform"],"cloud-delivery.gitops":["delivery","kubernetes-basics","config-secrets","gitops-reconciliation"],"cloud-delivery.release-strategy":["delivery","k8s-workloads"],"cloud-delivery.rollback-compatibility":["delivery","ai-lifecycle"],"cloud-security.authentication-authorization":["iam-security"],"cloud-security.workload-identity":["iam-security","agent-security"],"cloud-security.secret-lifecycle":["config-secrets","iam-security"],"cloud-security.tenant-isolation":["iam-security","scheduling-resources","agent-sandbox"],"cloud-security.execution-security":["container-runtime","iam-security","agent-sandbox"],"cloud-security.audit-accountability":["iam-security","observability","agent-security"],"cloud-capacity.capacity-units":["cloud-compute","elasticity"],"cloud-capacity.queue-backpressure":["elasticity","concurrency-pools"],"cloud-capacity.scaling-delay":["elasticity","k8s-autoscaling"],"cloud-capacity.performance-budget":["cloud-compute","network-diagnosis","observability","elasticity"],"cloud-capacity.cost-efficiency":["cloud-compute","elasticity","serverless-execution"],"sre.sli-slo":["slo"],"sre.observability-signals":["observability"],"sre.alert-burn":["slo","observability"],"sre.diagnosis-method":["incident","network-diagnosis"],"sre.incident-change":["incident","delivery"],"sre.resilience-patterns":["resilience","distributed-systems"],"sre.recovery-evidence":["resilience","storage-recovery"],"model-foundations.mf-tensors":["transformer-model","tokenization-embedding"],"model-foundations.mf-attention":["attention-mechanics","tokenization-embedding","transformer-block","position-encoding","flash-attention-io"],"model-foundations.mf-decoder":["transformer-block","position-encoding","moe-routing"],"model-foundations.mf-autograd":["autograd-training","tokenization-embedding"],"model-foundations.mf-gpu":["gpu-execution","roofline-model","operator-profiling","tpu-npu-accelerators"],"model-foundations.mf-roofline":["roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling"],"training.tr-step":["gpu-cluster","ddp-code"],"training.tr-memory":["gpu-memory","gpu-cluster"],"training.tr-ddp":["distributed-training","ddp-code"],"training.tr-sharding":["distributed-training","gpu-memory"],"training.tr-parallel":["distributed-training","tensor-parallel-math","moe-routing"],"training.tr-collectives":["training-communication","training-performance","multinode-lab"],"training.tr-input":["data-pipeline","gpu-cluster","ai-data-curation-dedup","ai-data-mixing-packing"],"training.tr-recovery":["checkpoint-recovery","multinode-lab","kubernetes-training","training-performance","training-lab","megascale-goodput"],"platform.sv-contract":["training-platform","ai-lifecycle","kubernetes-training","rl-post-training","ai-multimodal-flywheel"],"platform.sv-admission":["gpu-scheduling","training-platform","llm-gateway-routing","kubernetes-training"],"platform.sv-prefill":["model-serving","inference-performance"],"platform.sv-kv":["model-serving","gpu-scheduling","mla-dualpipe-kv-pool"],"platform.sv-batching":["model-serving","gpu-scheduling","inference-performance","rl-rollout-engine"],"platform.sv-metrics":["inference-performance","model-serving"],"platform.sv-quantization":["quantization-serving","gpu-memory"],"platform.sv-optimizations":["model-serving","inference-performance","ai-lifecycle","speculative-decoding"],"platform.sv-release":["ai-lifecycle","training-platform","ppo-dpo-grpo","rl-verifier-sandbox","ai-synthetic-data"],"agent.ag-runtime":["agent-runtime","kairo-practice"],"agent.ag-tools":["agent-runtime","mcp-protocol","agent-security","kairo-practice","tool-gateway-discovery"],"agent.ag-planning":["durable-workflows"],"agent.ag-recovery":["agent-recovery","durable-workflows","kairo-practice"],"agent.ag-fencing":["agent-recovery","durable-workflows","kairo-practice"],"agent.ag-authorization":["agent-security","agent-runtime","kairo-practice","mcp-protocol"],"agent.ag-context":["agent-memory","agent-runtime","context-cache-compaction"],"agent.ag-retrieval":["agent-retrieval","agent-memory","agent-evaluation"],"agent.ag-observability":["agent-observability","agent-evaluation","kairo-practice"],"agent.ag-evaluation":["agent-evaluation","agent-retrieval","kairo-practice","production-readiness","multimodal-computer-use-cascades"],"agent.ag-sandbox":["agent-sandbox","agent-security","kairo-practice","subagent-browser-harness"]};

const infraBasePath=document.querySelector('base')?.getAttribute('href')||'/';

const $=s=>document.querySelector(s);
const articleById=id=>articles.find(a=>a.id===id);
const moduleFor=id=>modules.find(m=>m.id===id);
const articleURL=id=>hostedPath('/article/'+id+'/');
const sidebar=(moduleId,current)=>sidebarView(moduleId,current);

const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const trainingEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// Sharing keeps the canonical deployment origin and project prefix, including in local preview.
const publicSiteOrigin=(()=>{try{const canonical=new URL(document.querySelector('link[rel=canonical]').href);return canonical.origin+canonical.pathname.replace(/\/(?:article|track)\/[^/]+\/?$/,'').replace(/\/$/,'')}catch{return location.origin}})();

const hostedPath=function hostedPath(value){if(infraBasePath==='/'||!value.startsWith('/')||value.startsWith('//'))return value;const prefix=infraBasePath.replace(/\/$/,'');return value===prefix||value.startsWith(prefix+'/')?value:prefix+value;};
const documentPathname=function documentPathname(){const path=location.pathname;if(infraBasePath==='/')return path;const prefix=infraBasePath.replace(/\/$/,'');return path===prefix?'/':path.startsWith(prefix+'/')?path.slice(prefix.length):path;};
const publicRoute=function publicRoute(value){
 const raw=value.replace(/^#/,''),hashAt=raw.indexOf('#'),fragment=hashAt<0?'':raw.slice(hashAt),withoutHash=hashAt<0?raw:raw.slice(0,hashAt);
 const queryAt=withoutHash.indexOf('?'),path=queryAt<0?withoutHash:withoutHash.slice(0,queryAt),query=queryAt<0?'':withoutHash.slice(queryAt);
 return hostedPath((path==='/'?'/':path.replace(/\/$/,'')+'/')+query+fragment);
};
const readerInternalHref=function readerInternalHref(value){
 const normalized=value.startsWith('#/')?publicRoute(value):hostedPath(value.startsWith('article/')?'/'+value:value);
 return typeof learningContextHref==='function'?learningContextHref(normalized):normalized;
};
const cleanInternalHTML=function cleanInternalHTML(html){return html.replace(/href="((?:#\/|\/(?!\/)|article\/)[^"]*)"/g,(_,href)=>'href="'+readerInternalHref(href.replace(/&amp;/g,'&')).replace(/&/g,'&amp;')+'"');};
const normalizeInternalLinks=function normalizeInternalLinks(){document.querySelectorAll('a[href^="#/"],a[href^="/"],a[href^="article/"]').forEach(a=>a.setAttribute('href',readerInternalHref(a.getAttribute('href'))))};
const initReaderActions=function initReaderActions(){document.querySelectorAll('button[data-download-note]').forEach(button=>button.onclick=()=>{const en=document.documentElement?.dataset?.infraLang==='en'||(typeof location==='object'&&new URLSearchParams(location.search||'').get('lang')==='en');const block=button.closest('details'),ansEl=block?.querySelector('[data-reader-answer]'),qEl=block?.querySelector('[data-reader-question]');if(!ansEl||!qEl)return;const answer=ansEl.value.trim(),question=qEl.value.trim(),error=block.querySelector('.reader-error');if(!answer&&!question){error.textContent=en?'Write down an exercise result or a specific question before downloading.':'先写下一项练习结果或一个具体问题，再下载。';return}error.textContent='';const a=articles.find(x=>x.id===button.dataset.downloadNote);const enTitle=en&&(globalThis.infraEnglishEditions?.[a.id]?.titleEn||globalThis.__infraEnChapterBriefs?.[a.id]?.[1]);const body=en?['InfraAtlas Study Note',a.number+' '+(enTitle||a.id),publicSiteOrigin+'/article/'+a.id+'/?lang=en','','Exercise Answer / Lab Observation:',answer||'Not entered','','Open Question / Example Requested:',question||'Not entered','','This local study record was authored explicitly by the reader in their browser.'].join('\n'):['InfraGuide 阅读记录',a.number+' '+a.title,publicSiteOrigin+'/article/'+a.id+'/','','练习答案 / 实验结果：',answer||'未填写','','卡点 / 希望补充的例子：',question||'未填写','','这是一份读者主动填写的记录，不代表网站已自动收到反馈。'].join('\n');const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='infraguide-'+a.id+'-notes.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);error.textContent=en?'Study note downloaded (.txt) — ready to archive or share.':'阅读记录已生成，可回到原文评论或私信中分享。'});document.querySelectorAll('.share-url').forEach(input=>input.onclick=()=>input.select())};
const chapterDirectoryTitle=function chapterDirectoryTitle(article){return conceptDirectoryTitles[article.id]||article.title;};
const courseDirectoryEntries=function courseDirectoryEntries(chapters){
 const groups=[];let current;
 for(const article of chapters){
  const title=conceptDirectoryGroups[article.id]||(article.module==='training'?trainingDirectoryGroupTitles[article.group]:'')||'';
  if(!current||current.module!==article.module||(title&&title!==current.title)){
   current={id:article.id,module:article.module,title,entries:[]};groups.push(current);
  }
  current.entries.push({article,label:chapterDirectoryTitle(article),fullTitle:article.title});
 }
 return groups;
};
const chapterReadingContext=function chapterReadingContext(a){
 if(!a)return {track:'shared',ids:[],index:-1,previous:null,next:null,stage:''};
 for(const[track,stages]of Object.entries(courseReadingStages)){
  const ids=stages.flatMap(s=>s[1]),index=ids.indexOf(a.id);
  if(index>=0)return {track,ids,index,previous:articleById(ids[index-1]),next:articleById(ids[index+1]),stage:stages.find(s=>s[1].includes(a.id))[0]};
 }
 return {track:moduleFor(a.module).track,ids:[a.id],index:0,previous:null,next:null,stage:''};
};
const chapterReadingNav=function chapterReadingNav(a){
 const r=chapterReadingContext(a),label=trackDefinitions[r.track]?.label||'综合实战';
 return '<nav class="article-nav" aria-label="相邻文章"><p class="reading-sequence-label">按学习路线连续阅读 · '+label+'</p>'+
 (r.previous?'<a data-reading-direction="previous" href="'+articleURL(r.previous.id)+'"><small>← 上一篇</small>'+r.previous.number+' '+r.previous.title+'</a>':'<a href="/roadmap/?track='+r.track+'#route-'+r.track+'"><small>← 开始之前</small>本方向的整体路线</a>')+
 (r.next?'<a data-reading-direction="next" href="'+articleURL(r.next.id)+'"><small>下一篇 →</small>'+r.next.number+' '+r.next.title+'</a>':'<a href="/roadmap/?track='+r.track+'#synthesis-'+r.track+'"><small>串起整条主线 →</small>完成跨章推演</a>')+'</nav>';
};
const selectedLearningProfile=function selectedLearningProfile(){
 if(typeof location==='undefined')return null;
 const path=location.pathname?.match(/\/roadmap\/([a-z-]+)\/?$/)?.[1];
 const requested=new URLSearchParams(location.search).get('goal');
 const role=[path,requested].find(key=>Object.hasOwn(learningProfiles,key));
 return role?learningProfiles[role]:null;
};
const trackRoadmapLink=function trackRoadmapLink(track){
 const profile=selectedLearningProfile();
 const goal=profile?.track===track?Object.keys(learningProfiles).find(key=>learningProfiles[key]===profile):null;
 return goal?{href:'/roadmap/'+goal+'/#learning-goal',label:profile.label+'路线 →'}:
  {href:'/roadmap/?track='+track+'#route-'+track,label:'学习路线 →'};
};
const learningProfilePriority=function learningProfilePriority(id,profile){const ids=learningProfileRoute(profile);return profile.targets.includes(id)?'岗位重点':ids.includes(id)?'先修基础':'选学专题';};
const learningProfileGateChapters=function learningProfileGateChapters(profile){
 return profile.gateChapters||[...new Set(profile.gate.checks.flatMap(check=>[check.primary,...check.more].map(([id])=>id)))];
};
const readingArticleURL=function readingArticleURL(id){const profile=selectedLearningProfile();return articleURL(id)+(profile&&learningProfileRoute(profile).includes(id)?'?goal='+Object.keys(learningProfiles).find(key=>learningProfiles[key]===profile):'');};
const learningGoalEvidenceID=function learningGoalEvidenceID(chapter,anchor){return 'goal-evidence-'+chapter+'-'+anchor;};
const learningGoalEvidenceKeys=function learningGoalEvidenceKeys(profile){
 return profile.gate.checks.flatMap(({primary,more})=>[primary,...more].map(([chapter,anchor])=>learningGoalEvidenceID(chapter,anchor)));
};
const learningGoalEvidenceReturn=function learningGoalEvidenceReturn(chapter,profile=selectedLearningProfile()){
 if(!profile)return '';
 const anchor=location.hash?.slice(1);
 if(!anchor)return '';
 const id=learningGoalEvidenceID(chapter,anchor);
 const keys=profile.gateEvidence??learningGoalEvidenceKeys(profile);
 if(!keys.includes(id))return '';
 const role=Object.keys(learningProfiles).find(id=>learningProfiles[id]===profile);
 return '/roadmap/'+role+'/#'+id;
};
const learningGoalChapterNav=function learningGoalChapterNav(a){
 const profile=selectedLearningProfile();if(!profile)return '';
 const id=Object.keys(learningProfiles).find(key=>learningProfiles[key]===profile),route=learningProfileRoute(profile),index=route.indexOf(a.id);
 const isGateChapter=learningProfileGateChapters(profile).includes(a.id);
 const evidence=learningGoalEvidenceReturn(a.id,profile);
 const gateReturn=evidence?'<a href="'+evidence+'">回到本项验收 →</a>':
  '<a href="/roadmap/'+id+'/#goal-gate">回到这条路线的交付题 →</a>';
 if(index<0)return isGateChapter?
  '<nav class="goal-reading-nav" aria-label="当前岗位验收"><span>“'+profile.label+'”的验收对照</span>'+gateReturn+'</nav>':'';
 const previous=articleById(route[index-1]),next=articleById(route[index+1]);
 let gateLink=isGateChapter?gateReturn:'';
 if(!next&&!evidence)gateLink='<a href="/roadmap/'+id+'/#goal-gate">打开这条路线的交付题 →</a>';
 return '<nav class="goal-reading-nav" aria-label="当前岗位路线"><span>正在按“'+profile.label+'”学习 · '+(index+1)+' / '+route.length+'</span><a href="/roadmap/'+id+'/#learning-goal">查看这条路线</a>'+gateLink+(previous?'<a href="'+readingArticleURL(previous.id)+'">← 上一章：'+previous.number+' '+previous.title+'</a>':'')+(next?'<a href="'+readingArticleURL(next.id)+'">本路线下一章：'+next.number+' '+next.title+' →</a>':'')+'</nav>';
};
const learningConceptChapters=function learningConceptChapters(source){
 const match=source.match(/^([a-z0-9-]+)\.([a-z0-9-]+)$/);
 if(!match)return [];
 // The article reader receives the same associations without the full graph data.
 if(typeof readerConceptChapterIndex!=='undefined')return readerConceptChapterIndex[source]||[];
 const [,field,concept]=match;
 if(!Object.hasOwn(fieldConceptMaps,field)||!fieldConceptMaps[field].nodes.some(([id])=>id===concept))return [];
 const point=fieldPointRecords(field).find(item=>item.id===concept);
 if(!point)return [];
 const evidence=new Set(fieldConceptLabIds(field,concept));
 const labChapters=labLearningCatalog.filter(lab=>evidence.has(lab.id)).map(lab=>lab.chapter);
 return [...new Set([...fieldConceptRelatedChapters(field,point),...labChapters])];
};
const learningContextHref=function learningContextHref(href){
 if(typeof href!=='string'||!href.startsWith('/')||href.startsWith('//'))return href;
 const hashAt=href.indexOf('#'),fragment=hashAt<0?'':href.slice(hashAt),withoutHash=hashAt<0?href:href.slice(0,hashAt);
 const queryAt=withoutHash.indexOf('?'),pathname=queryAt<0?withoutHash:withoutHash.slice(0,queryAt);
 const query=new URLSearchParams(queryAt<0?'':withoutHash.slice(queryAt+1));
 const articleId=pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1],moduleId=pathname.match(/\/module\/([a-z0-9-]+)\/?$/)?.[1];
 const position=/\/roadmap\/?$/.test(pathname)?fragment.match(/^#route-chapter-(cloud|ai|agent)-([a-z0-9-]+)$/):null;
 const labTask=/\/labs\/?$/.test(pathname)&&/^#lab-[a-z0-9-]+$/.test(fragment);
 if(!articleId&&!moduleId&&!position&&!labTask)return href;
 const profile=selectedLearningProfile(),explicitGoal=query.has('goal');
 const currentPath=typeof location==='undefined'?'':location.pathname||'';
 const currentParams=new URLSearchParams(typeof location==='undefined'?'':location.search);
 const currentId=currentPath.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
 const currentGate=profile&&currentId&&learningProfileGateChapters(profile).includes(currentId);
 if(labTask){
  if(explicitGoal||query.has('returnGoal')||!profile||query.get('track')!==profile.track)return href;
  query.set('goal',Object.keys(learningProfiles).find(key=>learningProfiles[key]===profile));
  return pathname+'?'+query.toString()+fragment;
 }
 if(position){
  if(explicitGoal||profile?.track!==position[1]||query.get('track')!==position[1])return href;
  const inRoute=learningProfileRoute(profile).includes(position[2]);
  if(!inRoute&&!(currentGate&&currentId===position[2]))return href;
  const goal=Object.keys(learningProfiles).find(key=>learningProfiles[key]===profile);
  query.delete('track');
  const rest=query.toString();
  return pathname.replace(/\/roadmap\/?$/,'/roadmap/'+goal+'/')+(rest?'?'+rest:'')+(inRoute?'#goal-chapter-'+position[2]:'#goal-gate');
 }
 let changed=false;
 if(articleId&&currentId&&!query.has('fromConcept')&&currentParams.has('fromConcept')){
  const source=currentParams.get('fromConcept');
  const sameChapter=articleId===currentId;
  const related=sameChapter?[]:learningConceptChapters(source);
  if(sameChapter||(related.includes(currentId)&&related.includes(articleId))){
   query.set('fromConcept',source);
   if(!explicitGoal&&!query.has('returnGoal')&&currentParams.has('returnGoal'))query.set('returnGoal',currentParams.get('returnGoal'));
   changed=true;
  }
 }
 if(moduleId==='practice'){
  const current=articles.find(a=>a.id===currentId);
  const explicitProfile=explicitGoal?learningProfiles[query.get('goal')]:null;
  const track=query.get('track')||explicitProfile?.track||profile?.track||currentParams.get('track')||(current?chapterReadingContext(current).track:null);
  if(track&&Object.hasOwn(trackDefinitions,track)&&!query.has('track')){query.set('track',track);changed=true;}
  if(!explicitGoal&&profile&&profile.track===track){query.set('goal',Object.keys(learningProfiles).find(id=>learningProfiles[id]===profile));changed=true;}
 }else if(!explicitGoal&&profile){
  const matches=articleId?learningProfileRoute(profile).includes(articleId)||(currentGate&&currentId===articleId):modules.some(m=>m.id===moduleId&&m.track===profile.track);
  const goal=Object.keys(learningProfiles).find(id=>learningProfiles[id]===profile);
  if(matches){query.set('goal',goal);changed=true;}
  else if(articleId&&query.has('fromConcept')&&!query.has('returnGoal')){
   const fromField=query.get('fromConcept').split('.')[0],activeField=currentPath.match(/\/module\/([a-z0-9-]+)\/?$/)?.[1];
   if(fromField===activeField&&modules.some(m=>m.id===fromField&&m.track===profile.track)){query.set('returnGoal',goal);changed=true;}
  }
 }
 return changed?pathname+'?'+query.toString()+fragment:href;
};
const practiceArticleForContext=function practiceArticleForContext(){
 const requested=new URLSearchParams(typeof location==='undefined'?'':location.search).get('track'),track=requested||selectedLearningProfile()?.track;
 return articles.find(a=>a.module==='practice'&&chapterReadingContext(a).track===track)||articles.find(a=>a.module==='practice');
};
const sidebarView=function sidebarView(moduleId, current) {
 const track = current?chapterReadingContext(articleById(current)).track:moduleFor(moduleId).track;
 const routeIds=courseReadingStages[track]?.flatMap(s=>s[1]);
 const topicArticles = articles.filter(article => routeIds?routeIds.includes(article.id):trackForModule(article.module) === track);
 const topicModules = modules.filter(module => topicArticles.some(a=>a.module===module.id));
 const read = topicArticles.filter(article => progress[article.id]).length;
 const label = trackDefinitions[track]?.label || '综合实战';
 const sections = topicModules.map(module => {
  const active = module.id === moduleId;
  const chapters = topicArticles.filter(article => article.module === module.id);
  const links = courseDirectoryEntries(chapters).map(group => {
   const entries=group.entries.map(({article,label,fullTitle})=>{
    const selected = article.id === current ? 'class="current" aria-current="page"' : '';
    return `<a href="${readingArticleURL(article.id)}" title="${trainingEscape(fullTitle)}" ${selected}>${article.number} ${trainingEscape(label)}${progress[article.id]?'<span class="read-mark">✓</span>':''}</a>`;
   }).join('');
   return group.title?'<section class="directory-group side-directory-group" data-directory-group="'+group.id+'" aria-label="'+trainingEscape(group.title)+'"><h3 class="side-group">'+trainingEscape(group.title)+'</h3><div class="directory-group-items">'+entries+'</div></section>':entries;
  }).join('');
  const summaryHref=readingArticleURL(chapters[0].id);
  return `<details data-directory-module="${module.id}" ${active?'open':''}><summary><a href="${summaryHref}" ${active&&!current?'class="current" aria-current="page"':''}><span>${module.n}</span>${module.name}</a></summary><div class="side-links">${links}</div></details>`;
 }).join('');
 const overview=track==='ai'?`<a class="side-home" data-track-overview href="${readingArticleURL('transformer-model')}#ai-infra-map">AI Infra 全貌</a>`:'';
 return `<aside class="sidebar" aria-label="章节导航">${overview}<a class="side-home" href="/outline/">← 全站大纲</a>
  <div class="side-heading"><span>${label} · 目录</span><span>${topicArticles.filter(a=>a.module!=='practice').length} 章${topicArticles.some(a=>a.module==='practice')?' + 1 实战':''}</span></div>${sections}
  <div class="side-progress"><div><span>本主题阅读进度</span><b>${read} / ${topicArticles.length}</b></div>
   <div class="progress-bar"><span style="width:${read/topicArticles.length*100}%"></span></div><span>仅保存在当前浏览器</span></div></aside>`;
};
const courseRedirectFor=function courseRedirectFor(path,search='',hash=''){
 if(path==='/start/'||path==='/start')return '/'+search+hash;
 // Previously a track URL rendered a full field reference. Preserve its deep links.
 const legacyTrack=path.match(/^\/track\/(cloud|ai|agent)\/?$/);
 if(legacyTrack){
  let anchor;try{anchor=decodeURIComponent(hash.slice(1));}catch{return null;}
  if(legacyTrackKnowledgeAnchors[legacyTrack[1]].includes(anchor)){
   const moduleId={cloud:'compute',ai:'model-foundations',agent:'agent'}[legacyTrack[1]];
   return '/module/'+moduleId+'/'+search+hash;
  }
 }
 const articleId=path.match(/^\/article\/([a-z0-9-]+)\/?$/)?.[1];
 const legacyPractice=path==='/module/practice/'||path==='/module/practice';
 const sourceId=legacyPractice?'training-lab':articleId;
 const legacyGpuArticle=sourceId==='gpu-cluster';
 if(!legacyGpuArticle&&sourceId!=='model-serving'&&!Object.hasOwn(legacyArticleSectionAnchors,sourceId))return null;
 const anchors=sourceId==='model-serving'?quantizationLegacyAnchors:legacyArticleSectionAnchors[sourceId];
 const query=new URLSearchParams(search);
 if(legacyPractice){
  const track=query.get('track')||learningProfiles[query.get('goal')]?.track;
  if(track==='cloud'||track==='agent')return null;
 }
 let anchor=hash.slice(1);
 try{anchor=decodeURIComponent(anchor)}catch{return null}
 if(!anchor&&query.has('section')){
  const section=query.get('section');
  anchor=legacyGpuArticle?section:'section-'+section;
 }
 const demoArticle=legacyGpuArticle&&Object.hasOwn(legacyGpuDemoTargets,anchor)?legacyGpuDemoTargets[anchor]:null;
 if(!demoArticle&&(!anchors||!Object.hasOwn(anchors,anchor)))return null;
 const target=demoArticle?anchor:anchors[anchor],destination=demoArticle||(sourceId==='model-serving'?'quantization-serving':sourceId);
 query.delete('section');
 return '/article/'+destination+'/'+(query.toString()?'?'+query.toString():'')+'#'+target;
};
const legacySectionTarget=function legacySectionTarget(articleId,section){return articleId==='network-diagnosis'&&section==='7'?'network-timing-lab':section};
const restoreDocumentFragment=function restoreDocumentFragment(focusTarget=false){
 const hash=location.hash;
 if(!hash||hash.startsWith('#/'))return;
 let id;
 try{id=decodeURIComponent(hash.slice(1))}catch{return}
 requestAnimationFrame(()=>{
  if(location.hash!==hash)return;
  const target=document.getElementById(id);
  if(!target)return;
  for(let node=target;node;node=node.parentElement)if(node.tagName==='DETAILS')node.open=true;
  const child=target.querySelector?.(':scope > details.article-case');
  if(child)child.open=true;
  if(focusTarget){
   if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
   target.focus({preventScroll:true});
  }
  target.scrollIntoView({behavior:'instant'});
 });
};
const hydrateStaticArticle=function hydrateStaticArticle(){
 const shell=$('#app'),path=documentPathname();
 if(shell?.getAttribute?.('data-static-path')!==path)return false;
 if(typeof staticReadingVersion==='undefined'||shell.getAttribute('data-static-version')!==staticReadingVersion)return false;
 const parts=path.split('/').filter(Boolean),id=shell.getAttribute('data-static-article');
 const expected=parts[0]==='article'?parts[1]:parts[0]==='track'?trackDefinitions[parts[1]]?.start:parts[0]==='module'&&parts[1]==='practice'?practiceArticleForContext()?.id:null;
 const article=articles.find(a=>a.id===id);
 if(!article||expected!==id||!$('.doc-layout .article'))return false;
 currentPath=path;
 // Only the small personal navigation changes with local progress and a chosen role.
 const side=$('.sidebar');
 if(Object.keys(progress).some(key=>progress[key])&&side){
  const expanded=[...(side.querySelectorAll?.('details')||[])].map(detail=>detail.open);
  side.outerHTML=sidebar(article.module,article.id);
  [...($('.sidebar')?.querySelectorAll?.('details')||[])].forEach((detail,index)=>{if(index<expanded.length)detail.open=expanded[index];});
 }
 const roleNav=learningGoalChapterNav(article),currentNav=$('.goal-reading-nav')||$('.article-nav');
 if(roleNav&&currentNav)currentNav.outerHTML=roleNav;
 if(parts[0]==='track'&&location.search){
  const jump=$('.track-entry-head a');
  jump?.setAttribute('href',location.pathname+location.search+'#section-1');
 }
 const roadmap=$('[data-track-roadmap]');
 if(roadmap&&location.search){
  const {href,label}=trackRoadmapLink(chapterReadingContext(article).track);
  roadmap.setAttribute('href',href);
  roadmap.textContent=label;
 }
 const read=document.querySelector('[data-read="'+id+'"]');
 if(read){const _enRd=typeof getInfraLang==='function'&&getInfraLang()==='en';read.classList.toggle('done',!!progress[id]);read.textContent=progress[id]?(_enRd?'✓ Completed · Click to undo':'✓ 已读 · 点击取消'):(_enRd?'Mark as Completed':'标记为已读');}
 let changedChecks=false;
 for(const input of document.querySelectorAll('input[data-check]')){
  const key=input.dataset.check;
  if(input.checked!==input.defaultChecked){checks[key]=input.checked;changedChecks=true;}
  else input.checked=!!checks[key];
 }
 if(changedChecks)writeStore('cloudinfra-checks',checks);
 document.querySelectorAll('.top-nav a').forEach(a=>a.classList.remove('active'));
 document.querySelector('.top-nav a[href="'+publicRoute('#/track/'+chapterReadingContext(article).track)+'"]')?.classList.add('active');
 normalizeInternalLinks();initInteractive();initReadingComfort();initFieldConceptMaps();
 shell.setAttribute('data-hydrated-static','true');
 const queryTarget=legacySectionTarget(id,new URLSearchParams(location.search||'').get('section'));
 const engaged=document.activeElement?.matches?.('input,textarea,select,button,summary,a[href]');
 const reveal=(target,forceScroll)=>{
  let opened=false;
  for(let node=target;node;node=node.parentElement)if(node.tagName==='DETAILS'&&!node.open){node.open=true;opened=true;}
  const child=target?.querySelector?.(':scope > details.article-case');if(child&&!child.open){child.open=true;opened=true;}
  if(!engaged&&(opened||forceScroll))target?.scrollIntoView({behavior:'instant'});
 };
 // The browser has already positioned ordinary static fragments. Only a newly
 // revealed target or the legacy query syntax needs an extra startup scroll.
 if(location.hash&&!location.hash.startsWith('#/'))requestAnimationFrame(()=>{
  let targetId;try{targetId=decodeURIComponent(location.hash.slice(1));}catch{return;}
  reveal(document.getElementById(targetId),false);
 });
 else if(queryTarget)requestAnimationFrame(()=>reveal(document.getElementById(/^\d+$/.test(queryTarget)?'section-'+queryTarget:queryTarget),true));

 return true;
};
const initScalingDemo=function initScalingDemo(){const host=$('#scaling-demo');if(!host)return;const en=typeof getInfraLang==='function'&&getInfraLang()==='en';const prevA=$('#base-throughput')?.value||'100',prevB=$('#multi-throughput')?.value||'620',prevN=$('#gpu-count')?.value||'8';host.innerHTML=`<div class="interactive"><p class="demo-caption">${en?'Formula sandbox: default numbers illustrate scaling math rather than a hardware benchmark. Plug in your measured throughput under identical batch/precision settings.':'计算示例：初始数值仅演示公式，不是实测基准。可填入同口径的真实结果。'}</p><div class="calc-fields"><label>${en?'1-GPU Throughput (samples/s)':'单卡吞吐（样本/秒）'}<input id="base-throughput" type="number" min="0.01" step="any" value="${escapeHTML(prevA)}"></label><label>${en?'Multi-GPU Throughput (samples/s)':'多卡吞吐（样本/秒）'}<input id="multi-throughput" type="number" min="0.01" step="any" value="${escapeHTML(prevB)}"></label><label>${en?'GPU Count':'GPU 数量'}<input id="gpu-count" type="number" min="1" max="100000" step="1" value="${escapeHTML(prevN)}"></label></div><div id="calc-result" aria-live="polite"></div></div>`;const calc=()=>{const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';const a=Number($('#base-throughput').value),b=Number($('#multi-throughput').value),n=Number($('#gpu-count').value);$('#calc-result').innerHTML=(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0||!Number.isInteger(n)||n<1||n>100000)?`<p class="calc-error">${enNow?'Enter positive throughput values and a valid integer GPU count.':'请输入正数吞吐和有效的整数 GPU 数量。'}</p>`:`<div class="calc-output"><div><strong>${(b/a).toFixed(2)}×</strong><small>${enNow?'Throughput Speedup':'吞吐加速比'}</small></div><div><strong>${(b/a/n*100).toFixed(1)}%</strong><small>${enNow?'Scaling Efficiency':'扩展效率'}</small></div></div>${b/a/n>1?`<p class="demo-caption">${enNow?'Efficiency > 100%: double-check measurement parity; cache-fit effects can occasionally yield superlinear scaling.':'效率超过 100%，请检查比较口径；缓存和工作负载变化也可能带来超线性结果。'}</p>`:''}`};host.querySelectorAll('.calc-fields input').forEach(i=>i.addEventListener('input',calc));calc();};
const initInteractive=function initInteractive(){initReaderActions();initAttentionDemo();initSystemInteractive();initScalingDemo();};
const attentionExample=function attentionExample(position,causal,changeFuture){
 const {queries,keys,values}=attentionValidation.report.attention;
 const query=queries[position],count=causal?position+1:keys.length;
 const scores=keys.slice(0,count).map(key=>query.reduce((sum,x,i)=>sum+x*key[i],0)/Math.sqrt(query.length));
 const exps=scores.map(x=>Math.exp(x-Math.max(...scores))),denominator=exps.reduce((x,y)=>x+y,0);
 const weights=exps.map(x=>x/denominator).concat(Array(keys.length-count).fill(0));
 const adjusted=values.map((v,i)=>changeFuture&&i===3?[999,-999]:v);
 return {weights,output:values[0].map((_,j)=>weights.reduce((sum,p,i)=>sum+p*adjusted[i][j],0))};
};
const initAttentionDemo=function initAttentionDemo(){
 const root=document.querySelector('[data-attention-demo]'),panel=root?.querySelector('[data-attention-live]');
 if(!panel)return;
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 const prevActive=panel.querySelector('[data-position].active');
 let position=prevActive?Number(prevActive.dataset.position)||0:0;
 const prevCausal=panel.querySelector('[data-causal]'),prevFuture=panel.querySelector('[data-future]');
 const initCausal=prevCausal?prevCausal.checked:true,initFuture=prevFuture?prevFuture.checked:false;
 const {queries}=attentionValidation.report.attention;
 panel.innerHTML=`<div class="interactive">
  <div class="segmented" role="group" aria-label="${en?'Select query position':'选择查询位置'}">${queries.map((_,i)=>`<button type="button" data-position="${i}">${en?'Pos ':'位置 '}${i}</button>`).join('')}</div>
  <div class="attention-controls"><label><input type="checkbox" data-causal${initCausal?' checked':''}> ${en?'Apply Causal Mask':'使用因果掩码'}</label><label><input type="checkbox" data-future${initFuture?' checked':''}> ${en?'Perturb Pos 3 Value V → [999, −999]':'把位置 3 的 V 改为 [999, −999]'}</label></div>
  <div class="attention-weights"></div>
  <p class="attention-output" aria-live="polite"></p>
 </div>`;
 const buttons=[...panel.querySelectorAll('[data-position]')];
 const causal=panel.querySelector('[data-causal]'),future=panel.querySelector('[data-future]');
 const weights=panel.querySelector('.attention-weights'),output=panel.querySelector('.attention-output');
 function update(){
  const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
  const useMask=causal.checked;
  const result=attentionExample(position,useMask,future.checked);
  buttons.forEach((button,i)=>{
   const selected=i===position;
   button.classList.toggle('active',selected);
   button.setAttribute('aria-pressed',String(selected));
  });
  weights.innerHTML=result.weights.map((weight,i)=>{
   const masked=useMask&&i>position;
   return `<div class="${masked?'masked':''}"><small>${enNow?'Pos ':'位置 '}${i}</small><b>${(weight*100).toFixed(1)}%</b><span>${masked?(enNow?'Masked':'屏蔽'):(enNow?'Attended':'参与加权')}</span></div>`;
  }).join('');
  output.textContent=enNow
   ?`Output vector at Pos ${position}: [${result.output.map(value=>value.toFixed(3)).join(', ').replaceAll('-','−')}]`
   :`位置 ${position} 的输出向量 [${result.output.map(value=>value.toFixed(3)).join(', ').replaceAll('-','−')}]`;
 }
 buttons.forEach((button,i)=>button.onclick=()=>{position=i;update();});
 causal.onchange=update;
 future.onchange=update;
 update();
};
const sloCalculation=function sloCalculation(total,good,target){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 if(!Number.isSafeInteger(total)||!Number.isSafeInteger(good)||total<0||good<0||good>total||!Number.isFinite(target)||target<=0||target>=100)return {error:en?'Enter valid integer event counts (good <= total) and an SLO target between 0% and 100%.':'请输入有效整数事件数，且好事件不超过总数；目标需大于0%且小于100%。'};
 if(total===0)return {empty:true};
 const allowed=total*(1-target/100),bad=total-good;
 return {success:good/total*100,remaining:allowed-bad,burn:bad/allowed};
};
const kvCalculation=function kvCalculation(layers,heads,dimension,bytes,tokens,requests){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 const values=[layers,heads,dimension,bytes,tokens,requests];
 if(values.some(v=>!Number.isSafeInteger(v)||v<1||v>1000000))return {error:en?'Enter positive integers between 1 and 1,000,000 (unsharded logical capacity).':'请输入1到1000000之间的正整数；这是未分片的逻辑容量估算。'};
 const perToken=2*layers*heads*dimension*bytes,total=perToken*tokens*requests;
 if(!Number.isSafeInteger(total))return {error:en?'Parameter combination exceeds safe integer precision. Reduce values.':'输入组合过大，超出精确整数计算范围。请缩小参数。'};
 return {perToken,perRequestGiB:perToken*tokens/2**30,totalGiB:total/2**30};
};
const sinusoidalPositionPair=function sinusoidalPositionPair(width,pair,position){
 const frequency=10000**(-2*pair/width),angle=position*frequency;
 return {frequency,angle,sine:Math.sin(angle),cosine:Math.cos(angle)};
};
const sinusoidalPositionGraphic=function sinusoidalPositionGraphic(width,pair,position){
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 const left=45,right=429,top=22,mid=79,bottom=136,band=182,rowHeight=13;
 const x=p=>left+12*p,y=value=>mid-57*value;
 const columns=Array.from({length:33},(_,p)=>
  Array.from({length:width/2},(_,i)=>sinusoidalPositionPair(width,i,p)));
 const curve=key=>columns.map((values,p)=>x(p)+','+y(values[pair][key]).toFixed(2)).join(' ');
 const cells=columns.map((values,p)=>values.flatMap(({sine,cosine})=>[sine,cosine]).map((value,d)=>
  '<rect x="'+(x(p)-6)+'" y="'+(band+d*rowHeight)+'" width="12" height="'+rowHeight+'" class="pe-cell '+(value<0?'pe-negative':'pe-positive')+'" fill-opacity="'+Math.abs(value).toFixed(4)+'"/>').join('')).join('');
 const matrixBottom=band+width*rowHeight;
 const current=columns[position][pair],marker=x(position);
 const aria=en?`Width ${width}, pair ${pair} sinusoidal curves and encoding matrix across positions 0..32 (highlighting p=${position}).`:`宽度 ${width}，第 ${pair} 对特征在位置 0 到 32 的曲线与编码矩阵。标出位置 ${position}。`;
 return `<svg class="pe-plot" viewBox="0 0 452 ${matrixBottom+29}" role="img" aria-label="${aria}">
  <rect x="${left}" y="${top}" width="${right-left}" height="${bottom-top}" class="pe-plot-surface"/>
  <path d="M${left} ${top}H${right}M${left} ${mid}H${right}M${left} ${bottom}H${right}" class="pe-grid"/>
  <text x="34" y="${top+5}" text-anchor="end">1</text><text x="34" y="${mid+5}" text-anchor="end">0</text><text x="34" y="${bottom+5}" text-anchor="end">−1</text>
  <polyline points="${curve('sine')}" class="pe-sine-line"/><polyline points="${curve('cosine')}" class="pe-cosine-line"/>
  <text x="${left-6}" y="166">${en?'Encoding Matrix':'编码矩阵'}</text><text x="${right+6}" y="166" text-anchor="end">${en?'1 column per position':'一列对应一个位置'}</text>
  <rect x="${left-6}" y="${band}" width="396" height="${width*rowHeight}" class="pe-matrix-surface"/>
  ${cells}
  <rect x="${left-6}" y="${band+pair*2*rowHeight}" width="396" height="${2*rowHeight}" class="pe-pair-outline"/>
  <text x="32" y="${band+pair*2*rowHeight+11}" text-anchor="end">${2*pair}</text>
  <text x="32" y="${band+(pair*2+1)*rowHeight+11}" text-anchor="end">${2*pair+1}</text>
  <path d="M${marker} ${top}V${bottom}M${marker} ${band-6}V${matrixBottom+3}" class="pe-position-line"/>
  <circle cx="${marker}" cy="${y(current.sine)}" r="4.6" class="pe-sine-point"/><circle cx="${marker}" cy="${y(current.cosine)}" r="4.6" class="pe-cosine-point"/>
  ${[0,8,16,24,32].map(p=>`<text x="${x(p)}" y="${matrixBottom+21}" text-anchor="middle">${p}</text>`).join('')}
 </svg>`;
};
const sinusoidalPositionReading=function sinusoidalPositionReading(width,pair,position){
 const en=(typeof getInfraLang==='function'&&getInfraLang()==='en');
 const {frequency,angle,sine,cosine}=sinusoidalPositionPair(width,pair,position);
 if(en)return `<span><b>p = ${position}</b> · dims ${2*pair} &amp; ${2*pair+1}</span>
  <span>${Number(frequency.toPrecision(5))} rad/pos · phase ${Number(angle.toPrecision(5))} rad</span>
  <span>[sin, cos] = <b>[${sine.toFixed(4)}, ${cosine.toFixed(4)}]</b></span>
  <span>Wavelength ≈ ${(2*Math.PI/frequency).toFixed(3)} positions</span>`;
 return `<span><b>p = ${position}</b> · 维度 ${2*pair} 和 ${2*pair+1}</span>
  <span>每格转 ${Number(frequency.toPrecision(5))} 弧度 · 相位 ${Number(angle.toPrecision(5))} 弧度</span>
  <span>[sin, cos] = <b>[${sine.toFixed(4)}, ${cosine.toFixed(4)}]</b></span>
  <span>连续周期约 ${(2*Math.PI/frequency).toFixed(3)} 个位置单位</span>`;
};
const sinusoidalPositionOptions=function sinusoidalPositionOptions(width){
 const en=(typeof getInfraLang==='function'&&getInfraLang()==='en');
 return Array.from({length:width/2},(_,i)=>'<option value="'+i+'">'+(en?('Pair '+i+' · '+2*i+' / '+(2*i+1)):('第 '+i+' 对 · '+2*i+' / '+(2*i+1)))+'</option>').join('');
};
const initSinusoidalPositionDemo=function initSinusoidalPositionDemo(){
 const demo=document.getElementById('sinusoidal-position-demo');
 if(!demo)return;
 const en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 const width=demo.querySelector('[data-pe-width]'),pair=demo.querySelector('[data-pe-pair]');
 const position=demo.querySelector('[data-pe-position]'),chart=demo.querySelector('[data-pe-chart]');
 const reading=demo.querySelector('[data-pe-reading]');
 const leg=demo.querySelector('legend');if(leg)leg.textContent=en?'Sinusoidal Position Encoding Parameters':'正弦位置编码参数';
 const lbls=demo.querySelectorAll('fieldset label');
 if(lbls[0]?.firstChild?.nodeType===3)lbls[0].firstChild.nodeValue=en?'Feature Width D':'特征宽度 D';
 if(lbls[1]?.firstChild?.nodeType===3)lbls[1].firstChild.nodeValue=en?'Channel Pair i':'特征对 i';
 if(lbls[2]?.firstChild?.nodeType===3)lbls[2].firstChild.nodeValue=en?'Position p':'位置 p';
 const prevPair=Number(pair.value)||0;
 pair.innerHTML=sinusoidalPositionOptions(width.value==='8'?8:4);
 pair.value=String(Math.min(prevPair,(width.value==='8'?8:4)/2-1));
 const ck=demo.querySelectorAll('.pe-curve-key span');
 if(ck[0])ck[0].textContent=en?'sin · even dim':'sin · 偶数维';
 if(ck[1])ck[1].textContent=en?'cos · odd dim':'cos · 奇数维';
 if(ck[2])ck[2].textContent=en?'X-axis: position p':'横轴为位置 p';
 const mk=demo.querySelectorAll('p.pe-matrix-key span');
 if(mk[0])mk[0].textContent=en?'Negative':'负值';
 if(mk[1])mk[1].textContent=en?'Near 0':'浅色接近 0';
 if(mk[2])mk[2].textContent=en?'Positive':'正值';
 const draw=()=>{
  const dimension=width.value==='8'?8:4;
  const selected=Math.min(Number(pair.value)||0,dimension/2-1);
  const p=Number(position.value);
  if(pair.options.length!==dimension/2){
   pair.innerHTML=sinusoidalPositionOptions(dimension);
   pair.value=String(selected);
  }
  chart.innerHTML=sinusoidalPositionGraphic(dimension,selected,p);
  reading.innerHTML=sinusoidalPositionReading(dimension,selected,p);
 };
 width.onchange=pair.onchange=position.oninput=draw;
 demo.querySelector('fieldset').disabled=false;
 draw();
};
const initSystemInteractive=function initSystemInteractive(){
 const en=(typeof getInfraLang==='function'&&getInfraLang()==='en');
 initSinusoidalPositionDemo();
 const slo=document.getElementById('slo-demo');
 if(slo){const prevTot=document.getElementById('slo-total')?.value??'1000',prevGood=document.getElementById('slo-good')?.value??'989',prevTgt=document.getElementById('slo-target')?.value??'99';
 slo.innerHTML=en?`<div class="interactive"><div class="demo-title">Error-Budget &amp; Burn-Rate Calculator <span>Single evaluation window · Sample traffic</span></div><div class="calc-fields"><label>Total Valid Events<input id="slo-total" type="number" min="0" step="1" value="${escapeHTML(prevTot)}"></label><label>Good Events<input id="slo-good" type="number" min="0" step="1" value="${escapeHTML(prevGood)}"></label><label>SLO Target (%)<input id="slo-target" type="number" min="0.001" max="99.999" step="0.01" value="${escapeHTML(prevTgt)}"></label></div><div class="calc-result" aria-live="polite"></div></div>`:`<div class="interactive"><div class="demo-title">错误预算计算器 <span>同一统计窗口 · 示例数据</span></div><div class="calc-fields"><label>总事件数<input id="slo-total" type="number" min="0" step="1" value="${escapeHTML(prevTot)}"></label><label>好事件数<input id="slo-good" type="number" min="0" step="1" value="${escapeHTML(prevGood)}"></label><label>SLO目标（%）<input id="slo-target" type="number" min="0.001" max="99.999" step="0.01" value="${escapeHTML(prevTgt)}"></label></div><div class="calc-result" aria-live="polite"></div></div>`;
 const calculate=()=>{const isEnNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');const raw=['slo-total','slo-good','slo-target'].map(id=>document.getElementById(id).value);const r=raw.some(x=>x.trim()==='')?{error:isEnNow?'Fill in all fields.':'请填写全部字段。'}:sloCalculation(...raw.map(Number));slo.querySelector('.calc-result').innerHTML=r.error?'<p class="calc-error">'+r.error+'</p>':r.empty?'<p class="demo-caption">'+(isEnNow?'No traffic: 0 total events cannot claim 100% reliability.':'无数据：总事件数为0，不能声称100%可靠。')+'</p>':`<div class="calc-output"><div><strong>${r.success.toFixed(2)}%</strong><small>${isEnNow?'Global Good-Event Ratio':'全局好事件比例'}</small></div><div><strong>${r.remaining.toFixed(2)}</strong><small>${isEnNow?'Remaining Bad-Event Budget':'剩余坏事件预算'}</small></div><div><strong>${r.burn.toFixed(2)}×</strong><small>${isEnNow?'Error-Budget Burn Rate':'预算消耗率'}</small></div></div>`};slo.querySelectorAll('input').forEach(i=>i.addEventListener('input',calculate));calculate();}
 const kv=document.getElementById('kv-demo');
 if(kv){const baseFields=en?[['layers','Layers',32],['heads','KV Heads',8],['dimension','Head Dim',128],['bytes','Bytes / Elem',2],['tokens','Tokens / Req',4096],['requests','Concurrent Reqs',16]]:[['layers','层数',32],['heads','KV头数',8],['dimension','头维度',128],['bytes','元素字节数',2],['tokens','每请求保留token',4096],['requests','并发请求',16]];
 const fields=baseFields.map(([id,label,defVal])=>[id,label,document.getElementById('kv-'+id)?.value??String(defVal)]);
 kv.innerHTML='<div class="interactive"><div class="demo-title">'+(en?'Logical KV Cache Capacity Calculator <span>Excludes model weights, workspace &amp; paging metadata</span>':'KV逻辑容量计算器 <span>不含权重、工作区或分页开销</span>')+'</div><div class="calc-fields">'+fields.map(([id,label,value])=>`<label>${label}<input id="kv-${id}" type="number" min="1" max="1000000" step="1" value="${escapeHTML(value)}"></label>`).join('')+'</div><div class="calc-result" aria-live="polite"></div><p class="demo-caption">'+(en?'Standard causal KV cache across uniform layers without cross-request prefix sharing (unsharded logical total).':'常规稠密注意力、各层维度一致、无跨请求共享。结果是逻辑总量，不是多卡情况下的每卡实测。')+'</p></div>';
 const calculate=()=>{const isEnNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');const r=kvCalculation(...fields.map(([id])=>Number(document.getElementById('kv-'+id).value)));kv.querySelector('.calc-result').innerHTML=r.error?'<p class="calc-error">'+r.error+'</p>':`<div class="calc-output"><div><strong>${(r.perToken/1024).toFixed(1)}</strong><small>KiB / token</small></div><div><strong>${r.perRequestGiB.toFixed(3)}</strong><small>${isEnNow?'GiB / Request':'GiB / 请求'}</small></div><div><strong>${r.totalGiB.toFixed(3)}</strong><small>${isEnNow?'GiB / Total Logical KV':'GiB / 总逻辑KV'}</small></div></div>`};kv.querySelectorAll('input').forEach(i=>i.addEventListener('input',calculate));calculate();}
};
const readStore=function readStore(k,fallback){try{return JSON.parse(localStorage.getItem(k))??fallback}catch{return fallback}};
const writeStore=function writeStore(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const toast=function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2200)};

const learningProfileRoute=profile=>profile.route;

let progress=readStore('cloudinfra-progress',{});if(!progress||typeof progress!=='object'||Array.isArray(progress))progress={};
let checks=readStore('cloudinfra-checks',{});if(!checks||typeof checks!=='object'||Array.isArray(checks))checks={};
let searchIndex=-1,searchItems=[],toastTimer,currentPath='';
const ordered=modules.flatMap(m=>articles.filter(a=>a.module===m.id));

/* Generated slim index from src/chapter-companion-source.json; full per-chapter payloads load on demand from chapter-packs/<id>.js */
const plainChapterGuides={};
const plainModuleGuides={};
const fullSectionRewrites={};
const chapterQuizzes={};
const interviewBankData={questions:[],workshopGuides:{}};
const plainDiagramGuides={};
const conceptGenealogyCards={};
const infraChapterPackManifest={"hashes":{"linux-resource":"c21b1b2cf677","virtual-memory-oom":"2356ad710388","concurrency-pools":"94a902fdc77f","distributed-systems":"54c1975d7435","cpu-cache-numa-cxl":"592bb689a122","sched-ext-hugepages":"8184b69f5112","cloud-overview":"35f668e53733","cloud-compute":"e03d2aa02a30","pcie-nvme-media":"4ae18a533622","firecracker-microvm":"70e525b0d1cc","vpc-network":"e5f1a38b2201","network-diagnosis":"463b118a4a3f","tcp-event-loop":"a35b956ac70e","nvlink-rdma-fabric":"f2d80c822590","io-uring-ebpf":"4ff880995bec","cpo-ocs-liquid-power":"9aa278fcc3ea","training-storage":"2c5242a194e0","database-index-locks":"4276b7f4c080","cache-consistency":"1403a4d76b4e","storage-recovery":"2a0fb2d237e4","mysql-recovery":"f5f0fe34e7be","mysql-replication":"1790b1383267","lsm-columnar-storage":"9ae2d96a3505","vector-hybrid-search":"d8a857fa9d4c","serverless-wal-pageserver":"d509785ed805","container-runtime":"2100ccf324f9","kubernetes-basics":"d789c4fd7378","k8s-workloads":"278ce7991912","scheduling-resources":"39c7190670b5","k8s-networking":"30e1a8cca19c","k8s-storage":"c1a5de32e9f1","config-secrets":"aa8d18b2bd0c","k8s-autoscaling":"4da973ab6fab","control-plane-consensus":"4bc3fa1b27d5","cilium-ebpf-cell-architecture":"97d275283c17","serverless-execution":"8e3564a3f983","message-delivery":"c59f3731de10","delivery":"1be8c56055aa","terraform-state":"c17db059d35e","gitops-reconciliation":"7ed657f0774e","iam-security":"56b0adfd57e7","elasticity":"993e7c432a08","slo":"7819104e017c","observability":"cf5ea79c2fa4","incident":"06190c1e12bb","resilience":"4b2184d535ea","transformer-model":"1841e54b5924","tokenization-embedding":"2a685dca283e","attention-mechanics":"d4a3b3712a5d","transformer-block":"1cc8019603fd","position-encoding":"4d77897a7c1d","autograd-training":"2f67342deec3","gpu-execution":"5cde523365c4","roofline-model":"7a2f766b6678","flash-attention-io":"578d3de9c571","tensor-parallel-math":"43361f889666","operator-profiling":"64620854f4ac","tpu-npu-accelerators":"ebc462e69df9","gpu-cluster":"1c42a985287d","distributed-training":"d567295f529d","gpu-memory":"a36375b847c2","ddp-code":"a7d21fc93267","training-communication":"53e599f02516","data-pipeline":"9b131ea272d3","multinode-lab":"141c008e874d","checkpoint-recovery":"9e6155af4397","training-performance":"8d6681ee3d35","megascale-goodput":"895898ae55fb","training-platform":"06542d5fe8cc","gpu-scheduling":"c8c659c1937f","kubernetes-training":"c50412b2920f","model-serving":"da8dcae57f37","quantization-serving":"cf0cae87feb3","inference-performance":"b8995423021b","ai-lifecycle":"8ead58141185","moe-routing":"c8e1d1f76a5f","speculative-decoding":"152bb2166963","rl-post-training":"760d5ff3ecb1","ppo-dpo-grpo":"c2483c2c6b29","rl-rollout-engine":"7005ec889abb","rl-verifier-sandbox":"a70c1792afd9","ai-data-curation-dedup":"1fad93b82e70","ai-data-mixing-packing":"e2da0fe56410","ai-synthetic-data":"f405d1e9cbea","ai-multimodal-flywheel":"21f788826f6a","llm-gateway-routing":"49db1f655a40","mla-dualpipe-kv-pool":"693f8e1ebd81","agent-runtime":"3b2aaa2d76e9","mcp-protocol":"1cb7e873b937","agent-security":"535edfed9af9","agent-sandbox":"d81012aea275","agent-recovery":"008132d1b99a","agent-memory":"dcc63abeb3d5","agent-evaluation":"b696faa0c96b","durable-workflows":"f04c9d4d26ee","agent-retrieval":"d9839b38c18e","agent-observability":"f3792e6335e9","kairo-practice":"7b471bbb63ec","tool-gateway-discovery":"d1d5597161f2","context-cache-compaction":"faac396f056d","subagent-browser-harness":"605aee59cddf","multimodal-computer-use-cascades":"861999745670","training-lab":"db6aa89db8cf","cloud-service-lab":"8ffd7367e24d","production-readiness":"804c4258d434"},"enHash":"44dd1e9e702c","enUiHash":"3989da4622aa","glHash":"c83ed5312701","cwHash":"ab07ac57fa75","calcHash":"780e98b9d072","ivHash":"191210570c9c","ivCount":390,"enBriefCount":105};

var infraEnglishEditions = globalThis.infraEnglishEditions || undefined;
function readingToolbarHTML(){return '<div class="reading-toolbar" role="group" aria-label="阅读工具"><button type="button" data-reader-contents aria-haspopup="dialog">本页目录 <span aria-hidden="true">≡</span></button><div class="reading-display"><button type="button" data-reader-large aria-pressed="false" title="切换大字阅读">大字</button><button type="button" data-reader-focus aria-pressed="false">专注阅读</button></div></div>';}
let comfortAbort,collectionAbort;
const chapterReadingMinutes={},chapterAnimatedScenes={};
const formatLectureInline=s=>escapeHTML(String(s??'')).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'<code class="human-inline-code">$1</code>');
const beginnerGlossaryCategories=['系统与计算','云网络与存储','容器与 K8s','交付与可靠性','模型与注意力','GPU 与分布式训练','推理服务','Agent 与工作流'];
const beginnerGlossaryTotal=530;
let beginnerGlossary=[];
const beginnerGlossaryMap=new Map(),_shardPromises=new Map();
const _isObj=x=>!!x&&typeof x==='object',_pm=()=>typeof infraChapterPackManifest==='object'&&infraChapterPackManifest;
function _loadDeferredShard(key,relPath,verHash,onOk,onFail){
 if(typeof document.createElement!=='function'||!document.head)return null;
 let p=_shardPromises.get(key);
 if(!p){
  p=new Promise(resolve=>{
   const s=document.createElement('script');
   s.src=hostedPath(relPath)+(verHash?'?v='+verHash:'');
   s.async=true;
   s.onload=()=>resolve(Boolean(onOk()));
   s.onerror=()=>{_shardPromises.delete(key);onFail?.();resolve(false);};
   document.head.appendChild(s);
  });
  _shardPromises.set(key,p);
 }
 return p;
}
function hydrateBeginnerGlossary(list){
 if(!Array.isArray(list)||beginnerGlossary.length)return;
 beginnerGlossary=list;
 for(const [term,cat,def,ch,inline] of list)beginnerGlossaryMap.set(term,{term,cat,category:beginnerGlossaryCategories[cat],def,ch,inline});
}
function ensureGlossaryDataLoaded(cb){
 if(beginnerGlossary.length){cb?.();return;}
 if(Array.isArray(globalThis.__infraBeginnerGlossary)){hydrateBeginnerGlossary(globalThis.__infraBeginnerGlossary);cb?.();return;}
 _loadDeferredShard('gl','/glossary-data.js',_pm()?.glHash,()=>{hydrateBeginnerGlossary(globalThis.__infraBeginnerGlossary||[]);return true;})?.then(()=>cb?.());
}
function closeGlossaryPopover(restoreFocus=false){globalThis.__infraCloseGlossaryPopover?.(restoreFocus);}
function openGlossaryDialog(initialQuery=''){
 if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest?.('dialog.glossary-dialog'))globalThis.__infraLastModalOpener=document.activeElement;
 if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishGlossaryDialog(initialQuery));return;}
 if(!beginnerGlossary.length||typeof globalThis.__infraOpenChineseGlossaryDialog!=='function'){ensureGlossaryDataLoaded(()=>openGlossaryDialog(initialQuery));return;}
 globalThis.__infraOpenChineseGlossaryDialog(initialQuery,{
  beginnerGlossary,beginnerGlossaryCategories,escapeHTML,hostedPath,
  articleById:typeof articleById==='function'?articleById:undefined,closeGlossaryPopover
 });
}
function canonicalChapterFromPath(pathname){
 const clean=String(pathname||'').replace(/^\/infra-guide(?=\/)/,'');
 const m=clean.match(/^\/article\/([a-z0-9-]+)\/?$/);
 if(m)return m[1];
 const t=clean.match(/^\/track\/(cloud|ai|agent)\/?$/);
 return t?((typeof trackDefinitions!=='undefined'&&trackDefinitions[t[1]]?.start)||({cloud:'cloud-overview',ai:'transformer-model',agent:'agent-runtime'}[t[1]]||'')):'';
}
function initChapterCompass(article,toolbar,signal){
 if(!canonicalChapterFromPath(documentPathname()))_collectionWorkbenchApi?.initModuleCompass?.(article,toolbar,signal);
}
function initSearchGlossaryHook(){
 const input=document.getElementById('search-input'),openBtn=document.getElementById('search-open'),dlg=document.getElementById('search-dialog');
 if(!input||input.dataset.searchLazyBound)return;
 input.dataset.searchLazyBound='1';
 let searchOpener=null,searchNavigated=false;
 const remember=el=>{if(el&&el!==document.body&&!dlg?.contains?.(el))searchOpener=el;};
 const load=()=>ensureCollectionWorkbenchLoaded(cw=>cw.initSearchGlossaryHook?.());
 openBtn?.addEventListener('click',()=>{remember(openBtn);load();});
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key?.toLowerCase()==='k'&&!dlg?.open){remember(document.activeElement||openBtn);load();}},true);
 input.addEventListener('focus',load,{once:true});
 dlg?.addEventListener('click',e=>{if(e.target.closest('a[href]'))searchNavigated=true;});
 dlg?.addEventListener('close',()=>{
  const op=searchOpener;searchOpener=null;
  if(!searchNavigated&&op?.isConnected)op.focus?.({preventScroll:true});
  searchNavigated=false;
 });
}
let _collectionWorkbenchApi=null;
function _baseShardEnv(){
 return {
  escapeHTML,formatLectureInline,hostedPath,documentPathname,canonicalChapterFromPath,readStore,writeStore,
  toast:typeof toast==='function'?toast:undefined,
  articleById:typeof articleById==='function'?articleById:undefined,
  chapterDirectoryTitle:typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle:undefined,
  plainChapterGuides:typeof plainChapterGuides!=='undefined'?plainChapterGuides:undefined,
  conceptGenealogyCards:typeof conceptGenealogyCards!=='undefined'?conceptGenealogyCards:undefined,
  chapterQuizzes:typeof chapterQuizzes!=='undefined'?chapterQuizzes:undefined,
  chapterReadingMinutes,chapterAnimatedScenes,chapterMicroSimMap,deepMicroSimDefinitions,
  openGlossaryDialog,closeGlossaryPopover,ensureGlossaryDataLoaded,getChapterEnBrief,
  infraSixPillars,chapterToPillarMap,moduleToPillarMap,exportStudyMarkdown,getInfraLang,setInfraLang,
  ensureEnglishUiLoaded,ensureEnglishEditionsLoaded,applyInfraLanguage
 };
}
function getCollectionWorkbenchApi(){
 if(_collectionWorkbenchApi)return _collectionWorkbenchApi;
 if(typeof globalThis.__infraBuildCollectionWorkbench!=='function')return null;
 _collectionWorkbenchApi=globalThis.__infraBuildCollectionWorkbench(Object.assign(_baseShardEnv(),{
  articles:typeof articles!=='undefined'?articles:undefined,
  moduleFor:typeof moduleFor==='function'?moduleFor:undefined,
  trackDefinitions:typeof trackDefinitions!=='undefined'?trackDefinitions:undefined,
  plainModuleGuides:typeof plainModuleGuides!=='undefined'?plainModuleGuides:undefined,
  interviewBankData:typeof interviewBankData!=='undefined'?interviewBankData:undefined,
  selectedLearningProfile:typeof selectedLearningProfile==='function'?selectedLearningProfile:undefined,
  learningProfilePriority:typeof learningProfilePriority==='function'?learningProfilePriority:undefined,
  beginnerGlossaryCategories,getBeginnerGlossary:()=>beginnerGlossary,ensureInterviewBankLoaded,
  cleanPillarChapterTitles:typeof cleanPillarChapterTitles!=='undefined'?cleanPillarChapterTitles:undefined,
  infraPillarMetaEn
 }));
 return _collectionWorkbenchApi;
}
function openReaderShortcutsDialog(){ensureCollectionWorkbenchLoaded(cw=>cw.openReaderShortcutsDialog?.());}
function markInfraHydrated(){document.documentElement?.classList?.remove?.('infra-hydrating');}
function ensureCollectionWorkbenchLoaded(cb){
 const ready=getCollectionWorkbenchApi();
 if(ready){cb?.(ready);return;}
 _loadDeferredShard('cw','/collection-workbench.js',_pm()?.cwHash,()=>getCollectionWorkbenchApi(),()=>{globalThis.__infraCollectionWorkbenchFailed=true;})?.then(ok=>{const cw=getCollectionWorkbenchApi();if(cw)cb?.(cw);else if(!ok)initBilingualEngine(null);});
}
function initCollectionWorkbench(){
 if(typeof document.getElementById==='function'&&document.getElementById('article-reader'))return false;
 const path=documentPathname();
 if(path==='/'||path==='/outline/'||path.startsWith('/roadmap/')||path==='/labs/'||path==='/problems/'||path==='/interview/'||path.startsWith('/interview/')||path==='/resources/'||path.startsWith('/module/')){
  if(path==='/interview/')ensureInterviewBankLoaded(null);
  ensureCollectionWorkbenchLoaded(cw=>cw.initCollectionWorkbench());
  return true;
 }
 return false;
}
function openInfraToolkitDialog(initialTab='ai'){
 if(document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest?.('dialog.toolkit-dialog'))globalThis.__infraLastModalOpener=document.activeElement;
 if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishToolkitDialog(initialTab));return;}
 ensureCollectionWorkbenchLoaded(cw=>cw.openInfraToolkitDialog(initialTab));
}
function exportStudyMarkdown(){ensureCollectionWorkbenchLoaded(cw=>cw.exportStudyMarkdown());}
const chapterLecturePrimers={},microSimDefinitions={},chapterMicroSimMap={},chapterDeepWalkthroughs={},deepMicroSimDefinitions={};
function getChapterEnBrief(chId){
 if(!chId)return null;
 if(typeof infraEnglishEditions==='object'&&infraEnglishEditions?.[chId])return infraEnglishEditions[chId];
 const p=globalThis.__infraChapterEnPitches?.[chId];
 if(p)return p;
 const b=globalThis.__infraEnChapterBriefs?.[chId]||_pm()?.briefs?.[chId];
 return Array.isArray(b)?{dirTitleEn:b[0],titleEn:b[1],subtitleEn:b[2]}:null;
}
globalThis.__registerInfraChapterPack=function(id,pack){
 if(!id||!pack)return;
 const pg=typeof plainChapterGuides==='object'&&plainChapterGuides;
 if(pack.guide&&pg){
  const g=pack.guide;
  if(!g.flowSteps&&Array.isArray(g.flow))g.flowSteps=g.flow.map(s=>[s.stage||s[0]||'',s.action||s[1]||'',s.out||s[2]||'']);
  if(!g.calcBody&&g.calcHtml)g.calcBody=g.calcHtml;
  pg[id]=g;
 }
 if(pack.neighborSubs&&pg)for(const [nid,nsub] of Object.entries(pack.neighborSubs))if(!pg[nid])pg[nid]={subtitle:nsub};
 if(_isObj(pack.neighborMins))Object.assign(chapterReadingMinutes,pack.neighborMins);
 if(pack.sceneId)chapterAnimatedScenes[id]=pack.sceneId;
 if(Array.isArray(pack.secRewrites)&&typeof fullSectionRewrites==='object'&&fullSectionRewrites)fullSectionRewrites[id]=pack.secRewrites;
 if(Array.isArray(pack.quizzes)&&typeof chapterQuizzes==='object'&&chapterQuizzes){
  for(const q of pack.quizzes){if(!q.opts&&Array.isArray(q.options))q.opts=q.options;if(typeof q.ans!=='number'&&typeof q.answer==='number')q.ans=q.answer;if(!q.why&&q.explain)q.why=q.explain;}
  chapterQuizzes[id]=pack.quizzes;
 }
 if(pack.genealogy&&typeof conceptGenealogyCards==='object'&&conceptGenealogyCards)conceptGenealogyCards[id]=pack.genealogy;
 if(pack.primer)chapterLecturePrimers[id]=pack.primer;
 if(pack.walkthrough)chapterDeepWalkthroughs[id]=pack.walkthrough;
 if(pack.simKey){
  chapterMicroSimMap[id]=pack.simKey;
  if(pack.sim)microSimDefinitions[pack.simKey]=pack.sim;
  if(pack.deepSim)deepMicroSimDefinitions[pack.simKey]=pack.deepSim;
 }
 if(pack.diagrams&&typeof plainDiagramGuides==='object'&&plainDiagramGuides)Object.assign(plainDiagramGuides,pack.diagrams);
 if(pack.enPitch)(globalThis.__infraChapterEnPitches||={})[id]=pack.enPitch;
 if(pack.ivCnt)(globalThis.__infraChapterIvCounts||={})[id]=pack.ivCnt;
 (globalThis.__infraLoadedChapterPacks||={})[id]=true;
};
function ensureChapterPackLoaded(chapterId,cb){
 if(!chapterId){cb?.(false);return;}
 if(globalThis.__infraLoadedChapterPacks?.[chapterId]||Array.isArray(typeof fullSectionRewrites==='object'&&fullSectionRewrites?.[chapterId])){cb?.(true);return;}
 if(globalThis.__infraFailedChapterPacks?.[chapterId]){cb?.(false);return;}
 const p=_loadDeferredShard('cp:'+chapterId,'/chapter-packs/'+chapterId+'.js',_pm()?.hashes?.[chapterId],()=>globalThis.__infraLoadedChapterPacks?.[chapterId],()=>{(globalThis.__infraFailedChapterPacks||={})[chapterId]=true;});
 if(!p){cb?.(false);return;}
 p.then(ok=>cb?.(ok));
}
globalThis.__registerInfraInterviewBank=function(data){
 if(!_isObj(data))return;
 if(typeof interviewBankData==='object'&&interviewBankData){
  if(Array.isArray(data.questions))interviewBankData.questions=data.questions;
  if(data.workshopGuides)interviewBankData.workshopGuides=data.workshopGuides;
 }
 globalThis.__infraInterviewBankLoaded=true;
};
function ensureInterviewBankLoaded(cb){
 if(globalThis.__infraInterviewBankLoaded||(typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)){cb?.(true);return;}
 if(globalThis.__infraInterviewBankFailed){cb?.(false);return;}
 const p=_loadDeferredShard('iv','/interview-bank-data.js',_pm()?.ivHash,()=>globalThis.__infraInterviewBankLoaded,()=>{globalThis.__infraInterviewBankFailed=true;});
 if(!p){cb?.(false);return;}
 p.then(ok=>cb?.(ok));
}
function initCodeBlockPolish(scope){
 if(scope?.querySelector?.('.code-block pre'))ensureChapterCalculatorsLoaded(api=>api.initCodeBlockPolish?.(scope));
}
function initTrackEntryCockpit(article,signal){
 if(!article?.querySelector?.(':scope > .track-entry-overview'))return;
 ensureCollectionWorkbenchLoaded(cw=>{if(!signal?.aborted){cw.initTrackEntryCockpit?.(article,signal);if(getInfraLang()==='en')applyInfraLanguage('en');}});
}
const infraSixPillars=[
 {id:'hardware',code:'01',short:'硬件体系',label:'硬件体系与智算互连',entry:'/article/gpu-execution/',groups:[{ids:['cpu-cache-numa-cxl','gpu-execution','tpu-npu-accelerators','roofline-model','pcie-nvme-media','nvlink-rdma-fabric','cpo-ocs-liquid-power']}]},
 {id:'systems',code:'02',short:'系统内核',label:'操作系统与网络内核',entry:'/article/linux-resource/',groups:[{ids:['linux-resource','virtual-memory-oom','sched-ext-hugepages','concurrency-pools','vpc-network','network-diagnosis','tcp-event-loop','io-uring-ebpf','distributed-systems']}]},
 {id:'data',code:'03',short:'数据·AI Data',label:'数据系统与 AI Data',entry:'/article/database-index-locks/',groups:[{ids:['training-storage','storage-recovery','k8s-storage','database-index-locks','mysql-recovery','mysql-replication','lsm-columnar-storage','serverless-wal-pageserver','control-plane-consensus','cache-consistency','message-delivery','vector-hybrid-search','ai-data-curation-dedup','ai-data-mixing-packing','data-pipeline','ai-synthetic-data','ai-multimodal-flywheel']}]},
 {id:'cloud',code:'04',short:'云原生',label:'云原生与可靠性工程',entry:'/track/cloud/',groups:[{ids:['cloud-overview','cloud-compute','container-runtime','firecracker-microvm','kubernetes-basics','k8s-workloads','scheduling-resources','k8s-networking','cilium-ebpf-cell-architecture','config-secrets','k8s-autoscaling','serverless-execution','delivery','terraform-state','gitops-reconciliation','iam-security','elasticity','slo','observability','incident','resilience','cloud-service-lab']}]},
 {id:'ai',code:'05',short:'大模型系统',label:'大模型系统与训推强化',entry:'/track/ai/',groups:[{ids:['transformer-model','tokenization-embedding','attention-mechanics','transformer-block','position-encoding','autograd-training','flash-attention-io','operator-profiling','gpu-cluster','distributed-training','gpu-memory','tensor-parallel-math','ddp-code','training-communication','multinode-lab','checkpoint-recovery','training-performance','megascale-goodput','training-lab','training-platform','gpu-scheduling','kubernetes-training','model-serving','quantization-serving','inference-performance','moe-routing','speculative-decoding','llm-gateway-routing','mla-dualpipe-kv-pool','ai-lifecycle','rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']}]},
 {id:'agent',code:'06',short:'智能体系统',label:'智能体系统与运行时',entry:'/track/agent/',groups:[{ids:['agent-runtime','mcp-protocol','tool-gateway-discovery','agent-security','agent-sandbox','agent-memory','context-cache-compaction','agent-retrieval','agent-recovery','durable-workflows','subagent-browser-harness','multimodal-computer-use-cascades','agent-observability','agent-evaluation','kairo-practice','production-readiness']}]}
];
const chapterToPillarMap=(()=>{const m=new Map();for(const p of infraSixPillars)for(const g of p.groups)for(const id of g.ids)m.set(id,p.id);return m;})();
const moduleToPillarMap={foundation:'systems',network:'systems','cloud-data':'data',compute:'cloud',native:'cloud',serverless:'cloud','cloud-delivery':'cloud','cloud-security':'cloud','cloud-capacity':'cloud',sre:'cloud','model-foundations':'ai',training:'ai',platform:'ai',agent:'agent',practice:'agent'};
function resolveActivePillarId(currentChapterId){
 if(currentChapterId&&chapterToPillarMap.has(currentChapterId))return chapterToPillarMap.get(currentChapterId);
 const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,'');
 const mod=cleanPath.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
 if(mod&&moduleToPillarMap[mod])return moduleToPillarMap[mod];
 const trk=cleanPath.match(/^\/track\/([a-z0-9-]+)\/?$/)?.[1];
 return trk==='ai'?'ai':trk==='agent'?'agent':'cloud';
}
function initSixPillarHeaderNav(){
 const topNav=document.querySelector('header .top-nav');
 if(!topNav)return;
 if(topNav.dataset.sixPillarNavReady==='1'){syncSixPillarHeaderActive();return;}
 topNav.dataset.sixPillarNav=topNav.dataset.sixPillarNavReady='1';
 topNav.innerHTML='<a href="'+escapeHTML(hostedPath('/outline/'))+'">全栈大纲</a>'+
  infraSixPillars.map(p=>'<a href="'+escapeHTML(hostedPath(p.entry))+'" data-pillar-nav="'+p.id+'" class="'+(p.id==='ai'?'ai-nav':'')+'">'+escapeHTML(p.code+' '+p.short)+'</a>').join('')+
  '<a href="'+escapeHTML(hostedPath('/courses/'))+'">剧场</a><a href="'+escapeHTML(hostedPath('/labs/'))+'">实验</a><a href="'+escapeHTML(hostedPath('/interview/'))+'">面试</a>';
 syncSixPillarHeaderActive();
}
function syncSixPillarHeaderActive(){
 const topNav=document.querySelector('header .top-nav');
 if(!topNav||topNav.dataset.sixPillarNav!=='1')return;
 const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,''),cur=canonicalChapterFromPath(cleanPath);
 const activePid=cur&&chapterToPillarMap.has(cur)?chapterToPillarMap.get(cur):(cleanPath.startsWith('/module/')||cleanPath.startsWith('/track/')?resolveActivePillarId(null):null);
 for(const a of topNav.querySelectorAll('a')){
  const pid=a.dataset.pillarNav;
  if(pid)a.classList.toggle('active',pid===activePid);
  else{const href=new URL(a.href,location.href).pathname.replace(/^\/infra-guide(?=\/)/,'');a.classList.toggle('active',href!=='/'&&cleanPath.startsWith(href));}
 }
}
let sharedBackToTopBtn=null,_chapterCalcsApi=null;
function getChapterCalculatorsApi(){
 if(_chapterCalcsApi)return _chapterCalcsApi;
 if(typeof globalThis.__infraBuildChapterCalculators!=='function')return null;
 _chapterCalcsApi=globalThis.__infraBuildChapterCalculators(Object.assign(_baseShardEnv(),{
  getInfraEnglishEditions:()=>typeof infraEnglishEditions==='object'?infraEnglishEditions:globalThis.infraEnglishEditions,
  getLiveCalcEnSpecs:()=>liveCalcEnSpecs,getBuildEnglishMicroSim:()=>buildEnglishMicroSim,getBuildEnglishScenarioQuiz:()=>buildEnglishScenarioQuiz,
  microSimDefinitions,chapterDeepWalkthroughs,chapterLecturePrimers,initCodeBlockPolish,openInfraToolkitDialog,
  getBeginnerGlossaryMap:()=>beginnerGlossaryMap,getArticles:()=>typeof articles!=='undefined'?articles:undefined,
  resolveActivePillarId,readingArticleURL:typeof readingArticleURL==='function'?readingArticleURL:undefined,
  ensureCollectionWorkbenchLoaded,getSyncSidebarEnglish:()=>syncSidebarEnglish,getInfraPillarMetaEn:()=>infraPillarMetaEn,
  fullSectionRewrites:typeof fullSectionRewrites!=='undefined'?fullSectionRewrites:undefined,
  plainDiagramGuides:typeof plainDiagramGuides!=='undefined'?plainDiagramGuides:undefined,
  getLearningProfiles:()=>typeof learningProfiles!=='undefined'?learningProfiles:undefined,
  readerInternalHref:typeof readerInternalHref==='function'?readerInternalHref:undefined,
  learningGoalEvidenceReturn:typeof learningGoalEvidenceReturn==='function'?learningGoalEvidenceReturn:undefined,
  openReaderShortcutsDialog
 }));
 return _chapterCalcsApi;
}
function ensureChapterCalculatorsLoaded(cb,onSettled){
 const ready=getChapterCalculatorsApi();
 if(ready){cb?.(ready);onSettled?.(true);return;}
 if(globalThis.__infraChapterCalcsFailed){onSettled?.(false);return;}
 const p=_loadDeferredShard('calc','/chapter-calculators.js',_pm()?.calcHash,()=>getChapterCalculatorsApi(),()=>{globalThis.__infraChapterCalcsFailed=true;});
 if(!p){onSettled?.(false);return;}
 p.then(ok=>{const api=getChapterCalculatorsApi();if(api)cb?.(api);onSettled?.(Boolean(ok&&api));});
}
function initBackToTopButton(){
 if(sharedBackToTopBtn||!document.body||typeof document.body.appendChild!=='function'||typeof window.addEventListener!=='function')return;
 const btn=document.createElement('button'),en=typeof getInfraLang==='function'&&getInfraLang()==='en';
 btn.type='button';btn.className='back-to-top-btn';
 btn.setAttribute('aria-label',en?'Back to top of page':'回到页面顶部');
 btn.title=en?'Back to top':'回到顶部';btn.textContent='↑';
 const sync=()=>btn.classList.toggle('is-visible',(window.scrollY||0)>420);
 btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 window.addEventListener('scroll',sync,{passive:true});
 document.body.appendChild(btn);sharedBackToTopBtn=btn;sync();
}
function getInfraLang(){
 try{
  const q=new URLSearchParams(location.search).get('lang');
  if(q==='en'||q==='zh'){try{localStorage.setItem('infraguide-lang',q);}catch{}return q;}
  const saved=localStorage.getItem('infraguide-lang');
  if(saved==='en'||saved==='zh')return saved;
 }catch{}
 return 'zh';
}
function setInfraLang(nextLang){
 const lang=nextLang==='en'?'en':'zh';
 try{localStorage.setItem('infraguide-lang',lang);}catch{}
 try{
  const url=new URL(location.href);
  if(lang==='en')url.searchParams.set('lang','en');else url.searchParams.delete('lang');
  history.replaceState(history.state,'',url.pathname+url.search+url.hash);
 }catch{}
 if(lang==='en'&&!(typeof infraEnglishEditions==='object'&&infraEnglishEditions)){
  applyInfraLanguage('en');
  ensureEnglishEditionsLoaded(()=>{
   if(getInfraLang()!=='en')return;
   const art=document.querySelector('.doc-layout .article');
   if(art)initChapterInterviewPitchCard(art,comfortAbort?.signal);
   applyInfraLanguage('en');
  });
  return;
 }
 applyInfraLanguage(lang);
}
function ensureHeaderLangSwitch(){
 if(typeof document.createElement!=='function')return;
 const searchBtn=document.getElementById('search-open'),host=searchBtn?.parentElement||document.querySelector('.top-actions, header .topbar-inner, header');
 if(!host)return;
 let sw=document.querySelector('.infra-lang-switch');
 if(!sw){
  sw=document.createElement('div');sw.className='infra-lang-switch';sw.setAttribute('role','group');sw.setAttribute('aria-label','Language Switch / 语言切换');
  sw.innerHTML='<button type="button" class="infra-lang-btn" data-set-lang="zh">中文</button><button type="button" class="infra-lang-btn" data-set-lang="en">EN</button>';
  if(searchBtn)searchBtn.before(sw);else host.prepend(sw);
 }
 if(!sw.dataset.langBound){
  sw.dataset.langBound='1';
  sw.addEventListener('click',e=>{const btn=e.target.closest('[data-set-lang]');if(btn)setInfraLang(btn.dataset.setLang);});
 }
 const cur=getInfraLang();
 sw.querySelectorAll('[data-set-lang]').forEach(b=>{const active=b.dataset.setLang===cur;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
}
function rememberZhText(el){if(!el)return '';if(el.dataset.zhText===undefined)el.dataset.zhText=el.textContent||'';return el.dataset.zhText;}
function rememberZhHTML(el){if(!el)return '';if(el.dataset.zhHtml===undefined)el.dataset.zhHtml=el.innerHTML||'';return el.dataset.zhHtml;}
let infraPillarMetaEn=globalThis.__infraPillarMetaEn||{},buildEnglishMicroSim=()=>null,buildEnglishScenarioQuiz=()=>null,liveCalcEnSpecs,syncSidebarEnglish,_enUiApi=null;
function getEnUiApi(){
 if(_enUiApi)return _enUiApi;
 if(typeof globalThis.__infraBuildEnUi!=='function')return null;
 _enUiApi=globalThis.__infraBuildEnUi(Object.assign(_baseShardEnv(),{
  ensureHeaderLangSwitch,rememberZhText,rememberZhHTML,syncSixLayerContinuationLabel,
  initSystemInteractive:typeof initSystemInteractive==='function'?initSystemInteractive:undefined,
  sinusoidalPositionDemoHTML:typeof sinusoidalPositionDemoHTML==='function'?sinusoidalPositionDemoHTML:undefined,
  initAttentionDemo:typeof initAttentionDemo==='function'?initAttentionDemo:undefined,
  initScalingDemo:typeof initScalingDemo==='function'?initScalingDemo:undefined
 }));
 ({infraPillarMetaEn,buildEnglishMicroSim,buildEnglishScenarioQuiz,liveCalcEnSpecs,syncSidebarEnglish}=_enUiApi);
 return _enUiApi;
}
function ensureEnglishUiLoaded(cb){
 const ready=getEnUiApi();
 if(ready){cb?.(ready);return;}
 _loadDeferredShard('enUi','/i18n-en-ui.js',_pm()?.enUiHash,()=>getEnUiApi())?.then(()=>{const api=getEnUiApi();if(api)cb?.(api);});
}
function applyInfraLanguage(lang){
 if(typeof document.createElement!=='function')return;
 const isEn=lang==='en';
 document.documentElement.dataset.infraLang=lang;
 document.documentElement.lang=isEn?'en':'zh-CN';
 const api=getEnUiApi();
 if(api){api.applyInfraLanguage(lang);return;}
 if(!isEn){delete document.documentElement.dataset.enViewMode;ensureHeaderLangSwitch();syncSixLayerContinuationLabel('zh');return;}
 ensureHeaderLangSwitch();syncSixLayerContinuationLabel('en');
 ensureEnglishUiLoaded(loaded=>{if(getInfraLang()==='en')loaded.applyInfraLanguage('en');});
}
function initChapterInterviewPitchCard(article,signal){
 if(article)ensureChapterCalculatorsLoaded(api=>{if(!signal?.aborted)api.initChapterInterviewPitchCard?.(article,signal);});
}
function ensureEnglishEditionsLoaded(cb){
 if(typeof infraEnglishEditions==='object'&&infraEnglishEditions){cb?.();return;}
 if(_isObj(globalThis.infraEnglishEditions)){try{infraEnglishEditions=globalThis.infraEnglishEditions;}catch{}cb?.();return;}
 _loadDeferredShard('enEd','/i18n-en-editions.js',_pm()?.enHash,()=>{if(globalThis.infraEnglishEditions)try{infraEnglishEditions=globalThis.infraEnglishEditions;}catch{}return true;})?.then(()=>cb?.());
}
function syncSixLayerContinuationLabel(lang){
 const seqLbl=document.querySelector('.reading-sequence-label');
 if(!seqLbl)return;
 const curId=canonicalChapterFromPath(documentPathname()),pId=curId?chapterToPillarMap.get(curId):null;
 const pZh=pId?infraSixPillars.find(p=>p.id===pId):null,pEn=pId?infraPillarMetaEn[pId]:null;
 if(pZh&&pEn)seqLbl.textContent=lang==='en'?'Continue in Full-Stack Layer · '+pEn.title:'按六层全栈主线连续精读 · '+pZh.code+' '+pZh.label;
}
function initBilingualEngine(article,signal){
 if(typeof document.createElement!=='function')return;
 ensureHeaderLangSwitch();
 const curLang=getInfraLang();
 syncSixLayerContinuationLabel(curLang);
 if(curLang==='en'){
  applyInfraLanguage('en');
  ensureEnglishUiLoaded(()=>{
   ensureEnglishEditionsLoaded(()=>{
    if(signal?.aborted||getInfraLang()!=='en'){markInfraHydrated();return;}
    if(article)initChapterInterviewPitchCard(article,signal);
    applyInfraLanguage('en');
    markInfraHydrated();
    setTimeout(()=>{if(!signal?.aborted&&getInfraLang()==='en')applyInfraLanguage('en');},0);
   });
  });
 }else{
  if(article)initChapterInterviewPitchCard(article,signal);
  applyInfraLanguage('zh');
  markInfraHydrated();
 }
}
function initReadingComfort(){
 if(typeof document.createElement!=='function')return;
 comfortAbort?.abort();
 initSixPillarHeaderNav();syncSixPillarHeaderActive();initSearchGlossaryHook();initBackToTopButton();
 const article=document.querySelector('.doc-layout .article'),root=document.documentElement;
 if(getInfraLang()==='en'){ensureEnglishUiLoaded();if(article||documentPathname()==='/outline/')ensureEnglishEditionsLoaded();}
 const preference=readStore('infraguide-reading',{large:false,focus:false});
 root.classList.toggle('reading-large',!!article&&preference.large===true);
 root.classList.toggle('reading-focus',!!article&&preference.focus===true);
 if(!article){
  root.classList.remove('reading-controls-ready');
  const handled=initCollectionWorkbench();
  if(!handled)initBilingualEngine(null);
  initCodeBlockPolish(document.getElementById('app'));
  return;
 }
 const pendingChId=canonicalChapterFromPath(documentPathname());
 const needPack=pendingChId&&!globalThis.__infraLoadedChapterPacks?.[pendingChId]&&!Array.isArray(typeof fullSectionRewrites==='object'&&fullSectionRewrites?.[pendingChId])&&!globalThis.__infraFailedChapterPacks?.[pendingChId];
 const needCalcs=!_chapterCalcsApi&&!globalThis.__infraChapterCalcsFailed&&typeof globalThis.__infraBuildChapterCalculators!=='function';
 const isModuleRoute=!pendingChId&&/^\/module\/[a-z0-9-]+\/?$/.test(String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,''));
 const needWorkbench=isModuleRoute&&!_collectionWorkbenchApi&&!globalThis.__infraCollectionWorkbenchFailed;
 if(needPack||needCalcs||needWorkbench){
  root.classList.add('reading-controls-ready');
  let pending=(needPack?1:0)+(needCalcs?1:0)+(needWorkbench?1:0);
  const onReady=()=>{if(--pending===0)initReadingComfort();};
  if(needPack)ensureChapterPackLoaded(pendingChId,onReady);
  if(needCalcs)ensureChapterCalculatorsLoaded(null,onReady);
  if(needWorkbench)ensureCollectionWorkbenchLoaded(onReady);
  return;
 }
 collectionAbort?.abort();
 comfortAbort=new AbortController();
 const signal=comfortAbort.signal;
 root.classList.add('reading-controls-ready');
 const calcApi=getChapterCalculatorsApi();
 if(calcApi?.mountArticleComfortSession)calcApi.mountArticleComfortSession({article,root,signal,initChapterCompass,initTrackEntryCockpit,initBilingualEngine});
 else initBilingualEngine(article,signal);
}

// Module field-map widgets are explicitly unsupported on the article path.
function initFieldConceptMaps(){if(document.querySelector('[data-field-map]'))throw Error('unsupported article field map');}

const searchPlainText=function searchPlainText(value){return String(value||'').replace(/<[^>]*>/g,' ').replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|#39|nbsp);/gi,(_,entity)=>{const key=entity.toLowerCase();if(key[0]==='#'){const n=key[1]==='x'?parseInt(key.slice(2),16):parseInt(key.slice(1),10);return n>=0&&n<=0x10ffff?String.fromCodePoint(n):' ';}return {amp:'&',lt:'<',gt:'>',quot:'"',nbsp:' '}[key]||"'";}).replace(/([\u3400-\u9fff])([A-Za-z0-9])/g,'$1 $2').replace(/([A-Za-z0-9])([\u3400-\u9fff])/g,'$1 $2').replace(/\s+/g,' ').trim();};
const normalizeSearchText=function normalizeSearchText(value){return String(value||'').normalize('NFKC').toLowerCase().replace(/([\u3400-\u9fff])([a-z0-9])/g,'$1 $2').replace(/([a-z0-9])([\u3400-\u9fff])/g,'$1 $2').replace(/[^\p{L}\p{N}._+]+/gu,' ').trim();};
const searchFind=function searchFind(text,term,from=0){let at=text.indexOf(term,from);while(at>=0){if(!/^[a-z0-9_.+]+$/.test(term)||(!/[a-z0-9]/.test(text[at-1]||'')&&!/[a-z0-9]/.test(text[at+term.length]||'')))return at;at=text.indexOf(term,at+1);}return -1;};
const searchContains=function searchContains(text,term){return searchFind(text,term)>=0;};
const siteSearchExcerpt=function siteSearchExcerpt(text,terms){
 const plain=String(text||'').replace(/\s+/g,' ').trim(),lower=plain.toLowerCase();
 const candidates=[...terms].sort((a,b)=>b.length-a.length).map(t=>searchFind(lower,t)).filter(i=>i>=0);
 const at=candidates[0]??0;let start=Math.max(0,at-34);
 while(start>0&&/[a-z0-9_.-]/i.test(plain[start])&&/[a-z0-9_.-]/i.test(plain[start-1])&&at-start<64)start--;
 const end=Math.min(plain.length,start+136);
 return (start?'…':'')+plain.slice(start,end)+(end<plain.length?'…':'');
};
const rankSiteSearch=function rankSiteSearch(value,availableIndex){
 const query=normalizeSearchText(value),terms=[...new Set(query.split(' ').filter(Boolean))];
 const index=availableIndex??(()=>{throw Error('pass search candidates explicitly')})();
 if(!terms.length&&String(value).trim())return [];
 if(!terms.length){const suggestions=['article:cloud-overview','knowledge:mf-tensors','knowledge:tr-ddp','knowledge:sv-kv','knowledge:ag-runtime','knowledge:ag-recovery'];return suggestions.map(id=>index.find(e=>e.id===id)).filter(Boolean).map(e=>({...e,excerpt:siteSearchExcerpt(e.desc,[]),terms:[],matchLabel:'从这里开始'}));}
 const all=text=>terms.every(term=>searchContains(text,term)),coverage=text=>terms.filter(term=>searchContains(text,term)).length,results=[];
 for(const e of index){
  if(!all(e.allNorm))continue;
  let tier=7,segment=null,label='关键词分布在本页';
  if(e.titleNorm===query){tier=0;label='标题匹配';}
  else if(e.type==='article'&&(segment=e.segments.find(s=>s.headingNorm===query&&(s.subsection||/^section-\d+$/.test(s.anchor))))){tier=4;label='小节标题匹配';}
  else if(all(e.titleNorm)){tier=searchContains(e.titleNorm,query)?1:2;label='标题匹配';}
  else if((segment=e.segments.find(s=>s.conceptNorm&&s.conceptNorm===query))){tier=2;label='概念匹配';}
  else if(all(e.descNorm)){tier=3;label='简介或主题匹配';}
  else if((segment=e.segments.find(s=>all(s.headingNorm)))){tier=4;label='小节标题匹配';}
  else {const candidates=e.segments.filter(s=>!s.subsection&&all(s.norm));candidates.sort((a,b)=>Number(all(b.proseNorm))-Number(all(a.proseNorm))||coverage(b.headingNorm)-coverage(a.headingNorm)||Number(searchContains(b.norm,query))-Number(searchContains(a.norm,query)));if((segment=candidates[0])){tier=all(segment.proseNorm)?5:6;label=tier===5?'正文匹配':'源码匹配';}}
  let anchor=e.type==='article'?segment?.anchor:segment?.anchor||e.anchor;
  if(e.type==='article'&&tier>=5&&coverage(e.titleNorm)>0&&segment&&!coverage(segment.headingNorm)){anchor=undefined;label='标题与正文匹配';}
  // A heading hit should explain its opening, rather than jump to a later download label.
  let excerptText=segment&&(tier===4||label==='概念匹配')?segment.heading+'。'+segment.text:segment?.text||e.desc;
  if(segment?.subsection){
   const parent=e.segments.find(s=>s.anchor===segment.parent),[start,end]=segment.range;
   excerptText=segment.heading+'。'+parent.text.slice(start,Math.min(end,start+137)).trimStart();
  }
  results.push({...e,titlePhraseStart:Number(e.titleNorm.startsWith(query)),headingExact:Number(tier===4&&segment.headingNorm===query),path:e.path+(segment?.query?'?'+segment.query:''),anchor,tier,titleCoverage:coverage(e.titleNorm),descCoverage:coverage(e.descNorm),phraseMatch:Number(searchContains(segment?.norm||e.allNorm,query)),matchLabel:label,excerpt:siteSearchExcerpt(excerptText,terms),terms});
 }
 return results.sort((a,b)=>a.tier-b.tier||b.headingExact-a.headingExact||b.titlePhraseStart-a.titlePhraseStart||b.titleCoverage-a.titleCoverage||b.descCoverage-a.descCoverage||b.phraseMatch-a.phraseMatch||a.order-b.order);
};
const siteSearchHighlight=function siteSearchHighlight(value,terms){
 const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const text=String(value),lower=text.toLowerCase(),hits=[];
 for(const term of terms){let at=searchFind(lower,term);while(at>=0){hits.push([at,at+term.length]);at=searchFind(lower,term,at+term.length);}}
 hits.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);let cursor=0,html='';
 for(const[start,end]of hits){if(start<cursor)continue;html+=escape(text.slice(cursor,start))+'<mark>'+escape(text.slice(start,end))+'</mark>';cursor=end;}
 return html+escape(text.slice(cursor));
};

function routingGrams(term){
 const width=Math.min(3,term.length);
 if(!width)return [];
 const last=term.length-width;
 return [...new Set([0,Math.floor(last/2),last].map(i=>term.slice(i,i+width)))];
}
function routingBucket(gram,count){
 let hash=2166136261;
 for(let i=0;i<gram.length;i++)hash=Math.imul(hash^gram.charCodeAt(i),16777619);
 return (hash>>>0)%count;
}
function restoreSearchEntry(packed){
 const {segments:packedSegments,order,...entry}=packed;
 const titleText=searchPlainText(entry.title);
 const titleNorm=normalizeSearchText(titleText);
 const descNorm=normalizeSearchText(entry.desc+' '+(entry.tags||[]).join(' '));
 const segments=packedSegments.map(({proseNorm,proseRanges,...segment})=>{
  const plainNorm=normalizeSearchText(segment.text);
  let prose=proseNorm??plainNorm;
  if(proseRanges){
   const words=plainNorm.split(' '),chunks=[];
   for(let i=0;i<proseRanges.length;i+=2)chunks.push(words.slice(proseRanges[i],proseRanges[i+1]).join(' '));
   prose=chunks.join(' ');
  }
  return {...segment,proseNorm:prose,norm:normalizeSearchText(segment.heading+' '+segment.text),
   headingNorm:normalizeSearchText(segment.heading),conceptNorm:normalizeSearchText(segment.conceptTitle||'')};
 });
 const allNorm=[titleNorm,descNorm,...segments.map(segment=>segment.norm)].join(' ');
 return {...entry,titleText,titleNorm,descNorm,segments,allNorm,order};
}
const clearSearchSelection=function clearSearchSelection(){
 searchItems=[];searchIndex=-1;
 $('#search-input').removeAttribute('aria-activedescendant');
};

const renderSearch=function renderSearch(q,ranked,knowledgeCount){
 clearSearchSelection();
 searchItems=ranked.slice(0,24);
 $('#search-status').textContent=q.trim()?(ranked.length?'找到 '+ranked.length+' 项'+(ranked.length>24?'，先显示前24项；可补充关键词缩小范围。':''):'没有找到匹配内容。'):'可搜'+articles.length+'章、'+knowledgeCount+'个知识点；先选一项，或输入技术名。';
 $('#search-results').innerHTML=searchItems.length?searchItems.map((r,i)=>`<a class="search-result" id="site-search-${i}" role="option" aria-selected="false" tabindex="-1" href="${learningContextHref(hostedPath(r.path)+(r.anchor?'#'+r.anchor:''))}"><small>${r.type==='knowledge'?'系统知识点':'章节 '+r.number} · ${escapeHTML(moduleFor(r.module).name)}<span>${r.matchLabel}</span></small><strong>${siteSearchHighlight(r.titleText,r.terms)}</strong><p>${siteSearchHighlight(r.excerpt,r.terms)}</p></a>`).join(''):`<p class="search-empty">试试「GPU」「幂等」或「恢复」。多个关键词之间加空格。</p>`;
};

// Routing only rules out shards. Every remaining entry uses the shared ranker.
const readerAbort=new AbortController();
const listen=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:readerAbort.signal});
const searchCatalog={"url":"/reader-assets/search-catalog.758c5ab3aa88.json","sha256":"758c5ab3aa886a0bba345f9ed1d343bb411b71f02fe5349b278043d39cc1ecd6"},searchSuggestions=[{"id":"article:cloud-overview","type":"article","titleText":"云计算架构：服务模型、资源与责任边界","desc":"服务已经启动，用户却仍可能访问失败。沿着一次查询请求，建立资源、数据、身份与可靠性的共同地图。","module":"compute","number":"C1.1","path":"/article/cloud-overview/"},{"id":"knowledge:mf-tensors","type":"knowledge","titleText":"Token、张量形状与预测目标","desc":"基础单位是有效预测目标。这里把模型处理文本的基本单位称为词元（token）。分词器（tokenizer）把文本变成编号；嵌入查表（Embedding）把编号变成向量；输出层为词表里的每个词元算出一个未归一化得分（logit）。输入长度、模型维度和词表大小分别影响不同的内存与计算。","module":"model-foundations","path":"/module/model-foundations/","anchor":"knowledge-mf-tensors"},{"id":"knowledge:tr-ddp","type":"knowledge","titleText":"DDP：副本一致与全局目标是两件检查","desc":"分布式数据并行（DDP）让每个工作进程持有模型副本，并在反向中对梯度做跨 rank 平均。它不替你切分输入，也不知道每个 rank 有多少有效目标。","module":"training","path":"/module/training/","anchor":"knowledge-tr-ddp"},{"id":"knowledge:sv-kv","type":"knowledge","titleText":"KV Cache：GQA 字节账、分块与增长","desc":"普通全注意力、各层相同 KV 头数且 K/V 维度相同的逻辑缓存量，可从层数、KV 头数、头维、位置数与字节数直接推导。使用 KV 头数，而非查询头数。","module":"platform","path":"/module/platform/","anchor":"knowledge-sv-kv"},{"id":"knowledge:ag-runtime","type":"knowledge","titleText":"运行时：任务、运行、步骤与效果身份","desc":"智能体（Agent）运行时执行“提出动作→检查权限和参数→安排执行→调用工具→保存回执→验收结果”的循环。模型输出是待解释的提议，执行器管理可信身份、状态、预算和实际动作。","module":"agent","path":"/module/agent/","anchor":"knowledge-ag-runtime"},{"id":"knowledge:ag-recovery","type":"knowledge","titleText":"持久执行：恢复、取消与效果回执","desc":"持久执行记录可恢复的决策与步骤结果。重放使用已经记录的结果继续推进；重新执行外部动作需要接收方幂等或查询协议。","module":"agent","path":"/module/agent/","anchor":"knowledge-ag-recovery"}],searchKnowledgeCount=96;
const searchAssetCache=new Map();
let latestSearchQuery='',searchGeneration=0;

function loadSearchAsset(asset,kind,shardCount){
 if(!searchAssetCache.has(asset.url)){
  const pending=(async()=>{
   const response=await fetch(hostedPath(asset.url),{credentials:'same-origin',signal:readerAbort.signal});
   if(!response.ok)throw Error('HTTP '+response.status);
   const bytes=await response.arrayBuffer();
   if(globalThis.crypto?.subtle){
    const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');
    if(digest!==asset.sha256)throw Error('搜索分片校验失败');
   }
   const payload=JSON.parse(new TextDecoder().decode(bytes));
   if(payload.schema!==2||payload.kind!==kind)throw Error('搜索格式不匹配');
   if(kind==='catalog'){
    const valid=row=>/^\/(?!\/)[a-z0-9_/-]+\.[a-f0-9]{12}\.json$/i.test(row?.url)&&/^[a-f0-9]{64}$/.test(row.sha256)&&/^[a-f0-9]{16}$/.test(row.token);
    if(payload.staticReadingVersion!==staticReadingVersion||!payload.routes?.length||!payload.shards?.length||
      !Array.isArray(payload.routes)||!Array.isArray(payload.shards)||![...payload.routes,...payload.shards].every(valid))throw Error('搜索目录版本不匹配');
    return payload;
   }
   if(payload.token!==asset.token||!Array.isArray(payload.rows))throw Error('搜索分片版本不匹配');
   if(kind==='routes'){
    const valid=row=>Array.isArray(row)&&row.length===2&&typeof row[0]==='string'&&row[0].length>0&&row[0].length<=3&&
     Array.isArray(row[1])&&row[1].every(n=>Number.isInteger(n)&&n>=0&&n<shardCount);
    if(!payload.rows.every(valid))throw Error('搜索路由格式不匹配');
    const postings=new Map(payload.rows);
    if(postings.size!==payload.rows.length)throw Error('搜索路由格式不匹配');
    return postings;
   }
   const validRanges=ranges=>Array.isArray(ranges)&&ranges.length%2===0&&ranges.every(
    (value,index)=>Number.isSafeInteger(value)&&value>=0&&(index===0||value>ranges[index-1]));
   const validSegment=s=>s&&typeof s.heading==='string'&&typeof s.text==='string'&&
    (s.proseNorm===undefined||typeof s.proseNorm==='string')&&
    (s.proseRanges===undefined||(s.proseNorm===undefined&&validRanges(s.proseRanges)));
   const validEntry=e=>e&&typeof e.id==='string'&&typeof e.title==='string'&&typeof e.desc==='string'&&
    typeof e.path==='string'&&moduleFor(e.module)&&Number.isInteger(e.order)&&e.order>=0&&
    Array.isArray(e.segments)&&e.segments.every(validSegment);
   if(!payload.rows.every(validEntry))throw Error('搜索条目格式不匹配');
   return payload.rows.map(restoreSearchEntry);
  })().catch(error=>{searchAssetCache.delete(asset.url);throw error;});
  searchAssetCache.set(asset.url,pending);
 }
 return searchAssetCache.get(asset.url);
}
async function loadSearchCandidates(value,current=()=>true){
 const terms=[...new Set(normalizeSearchText(value).split(' ').filter(Boolean))];
 if(!terms.length)return [];
 const catalog=await loadSearchAsset(searchCatalog,'catalog');
 if(!current())return null;
 const grams=[...new Set(terms.flatMap(routingGrams))];
 const bucket=gram=>routingBucket(gram,catalog.routes.length);
 const buckets=[...new Set(grams.map(bucket))];
 const postings=new Map(await Promise.all(buckets.map(async slot=>[slot,await loadSearchAsset(catalog.routes[slot],'routes',catalog.shards.length)])));
 if(!current())return null;
 let candidates=null;
 for(const gram of grams){
  const slots=postings.get(bucket(gram)).get(gram)||[];
  const matches=new Set(slots);
  candidates=candidates===null?[...matches]:candidates.filter(slot=>matches.has(slot));
  if(!candidates.length)return [];
 }
 const rows=await Promise.all(candidates.map(slot=>loadSearchAsset(catalog.shards[slot],'entries')));
 return current()?rows.flat():null;
}
function suspendSearch(){
 searchGeneration++;latestSearchQuery='';
 clearSearchSelection();
 $('#search-status').textContent='';
 $('#search-results').innerHTML='';
}
async function search(query=''){
 if(readerAbort.signal.aborted)return;
 latestSearchQuery=query;const generation=++searchGeneration;
 const current=()=>generation===searchGeneration&&!readerAbort.signal.aborted;
 if(!normalizeSearchText(query)){
  renderSearch(query,rankSiteSearch(query,searchSuggestions),searchKnowledgeCount);
  return;
 }
 clearSearchSelection();
 const _enSr=typeof getInfraLang==='function'&&getInfraLang()==='en';
 $('#search-status').textContent=_enSr?'Searching chapters, concepts & code…':'正在搜索相关内容…';
 $('#search-results').innerHTML=_enSr?'<p class="search-empty">Matching canonical chapters, concepts, and deterministic labs…</p>':'<p class="search-empty">正在查找匹配的章节、知识点和代码。</p>';
 try{
  await new Promise(resolve=>setTimeout(resolve,100));
  if(!current())return;
  const candidates=await loadSearchCandidates(query,current);
  if(current())renderSearch(latestSearchQuery,rankSiteSearch(latestSearchQuery,candidates),searchKnowledgeCount);
 }catch(error){
  if(!current())return;
  $('#search-status').textContent=_enSr?'Search shard failed to load — please retry.':'搜索数据加载失败，可重试。';
  $('#search-results').innerHTML=_enSr?'<button type="button" class="btn secondary" data-search-retry>Retry Search</button>':'<button type="button" class="btn secondary" data-search-retry>重试搜索</button>';
  listen($('#search-results').querySelector('[data-search-retry]'),'click',()=>{if(current())search($('#search-input').value);},{once:true});
 }
}

function openSearch(){$('#search-dialog').showModal();$('#search-input').setAttribute('aria-expanded','true');$('#search-input').value='';search();$('#search-input').focus()}

function bindApplicationEvents(){
$('#search-open').onclick=startSearch;$('#search-close').onclick=()=>$('#search-dialog').close();
let searchComposing=false;
function startSearch(){searchComposing=false;openSearch()}
function focusLocalSearchResult(href){
 const target=new URL(href,location.href);
 if(target.origin!==location.origin||target.pathname!==location.pathname||target.search!==location.search||!target.hash||target.hash.startsWith('#/'))return false;
 $('#search-dialog').close();
 if(location.hash!==target.hash)location.hash=target.hash;
 restoreDocumentFragment(true);
 return true;
}
listen($('#search-input'),'compositionstart',()=>{if($('#search-dialog').open){searchComposing=true;suspendSearch()}});
listen($('#search-input'),'compositionend',e=>{if(searchComposing&&$('#search-dialog').open){searchComposing=false;search(e.target.value)}});
listen($('#search-input'),'input',e=>{if($('#search-dialog').open&&!searchComposing&&!e.isComposing)search(e.target.value)});
listen($('#search-dialog'),'click',e=>{
 const dialog=$('#search-dialog'),result=e.target.closest('.search-result');
 if(result&&!e.defaultPrevented&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&focusLocalSearchResult(result.href))e.preventDefault();
 else if(result||e.target===dialog)dialog.close();
});
listen($('#search-dialog'),'close',()=>{
 if($('#search-dialog').open)return;
 searchComposing=false;
 $('#search-input').setAttribute('aria-expanded','false');suspendSearch();
});
listen($('#search-input'),'keydown',e=>{
 if(!$('#search-dialog').open||searchComposing||e.isComposing||e.keyCode===229)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();if(!searchItems.length)return;
  searchIndex=searchIndex<0?(e.key==='ArrowDown'?0:searchItems.length-1):(searchIndex+(e.key==='ArrowDown'?1:-1)+searchItems.length)%searchItems.length;
  $('#search-input').setAttribute('aria-activedescendant','site-search-'+searchIndex);
  document.querySelectorAll('.search-result').forEach((a,i)=>{a.classList.toggle('selected',i===searchIndex);a.setAttribute('aria-selected',String(i===searchIndex));if(i===searchIndex)a.scrollIntoView({block:'nearest'})});
 }else if(e.key==='Enter'&&searchItems.length){
  e.preventDefault();
  const result=searchItems[Math.max(0,searchIndex)],href=learningContextHref(hostedPath(result.path)+(result.anchor?'#'+result.anchor:''));
  if(!focusLocalSearchResult(href)){location.assign(href);$('#search-dialog').close();}
 }
});
listen(document,'keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if($('#search-dialog').open)$('#search-dialog').close();else startSearch()}});
function applyTheme(dark){const en=typeof getInfraLang==='function'&&getInfraLang()==='en';document.documentElement.classList.toggle('dark',dark);$('#theme').setAttribute('aria-label',dark?(en?'Switch to light mode':'切换浅色模式'):(en?'Switch to dark mode':'切换深色模式'))}
applyTheme(readStore('cloudinfra-dark',false)===true);$('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');applyTheme(dark);writeStore('cloudinfra-dark',dark)};
$('#mobile-menu').onclick=()=>{const open=$('.top-nav').classList.toggle('mobile-open');$('#mobile-menu').setAttribute('aria-expanded',open)};
listen(document,'click',e=>{const r=e.target.closest('[data-read]');if(r){progress[r.dataset.read]=!progress[r.dataset.read];const saved=writeStore('cloudinfra-progress',progress);r.classList.toggle('done',progress[r.dataset.read]);const _enR=typeof getInfraLang==='function'&&getInfraLang()==='en';r.textContent=progress[r.dataset.read]?(_enR?'✓ Completed · Click to undo':'✓ 已读 · 点击取消'):(_enR?'Mark as Completed':'标记为已读');const a=articles.find(a=>a.id===r.dataset.read);$('.sidebar').outerHTML=sidebar(a.module,a.id);normalizeInternalLinks();if(_enR&&typeof applyInfraLanguage==='function')applyInfraLanguage('en');toast(saved?(progress[a.id]?(_enR?'Reading progress saved':'已保存阅读进度'):(_enR?'Completion mark cleared':'已取消已读标记')):(_enR?'Updated for this session (storage unavailable)':'本次进度已更新，浏览器存储不可用'))}});
listen(document,'change',e=>{if(e.target.matches('[data-check]')){checks[e.target.dataset.check]=e.target.checked;if(!writeStore('cloudinfra-checks',checks))toast((typeof getInfraLang==='function'&&getInfraLang()==='en')?'Storage unavailable — checkmarks kept for this session only':'浏览器存储不可用，勾选仅在本次会话保留')}});
$('.skip').onclick=e=>{e.preventDefault();$('#main')?.focus();$('#main')?.scrollIntoView()};
listen(document,'click',async e=>{const b=e.target.closest('[data-copy-code]');if(!b)return;const _enCp=typeof getInfraLang==='function'&&getInfraLang()==='en';const code=b.closest('.code-block').querySelector('code').textContent;try{await navigator.clipboard.writeText(code);b.textContent=_enCp?'Copied!':'已复制';toast(_enCp?'Code copied to clipboard':'代码已复制');setTimeout(()=>{b.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'Copy':'复制代码';},1800)}catch{toast(_enCp?'Clipboard unavailable — select code to copy':'无法访问剪贴板，请选中代码复制')}});

}

const followCourseRedirect=function followCourseRedirect(){
 const destination=courseRedirectFor(documentPathname(),location.search||'',location.hash||'');
 if(!destination)return false;
 const url=hostedPath(destination);
 if(url.split('#',1)[0]===location.pathname+location.search){
  history.replaceState(history.state,'',url);
  restoreDocumentFragment();
  return false;
 }
 location.replace(url);
 return true;
};

function releaseReader(){
 readerAbort.abort();comfortAbort?.abort();
 const dialog=$('#search-dialog');
 if(dialog?.open){suspendSearch();$('#search-input').setAttribute('aria-expanded','false');dialog.close();}
 for(const selector of ['#search-open','#search-close','#theme','#mobile-menu','.skip']){const node=$(selector);if(node)node.onclick=null;}
}
function requestFullRuntime(reason){releaseReader();window.dispatchEvent(new CustomEvent('reader-full-runtime',{detail:{reason}}));}
// An explicit fallback can win while the browser is still fetching this script.
if(document.documentElement?.getAttribute?.('data-reader-runtime')==='full')return;
listen(window,'reader-full-runtime',releaseReader);
try{
 if('scrollRestoration' in history)history.scrollRestoration='auto';
 if(followCourseRedirect())return;
 if(location.hash.startsWith('#/')){location.replace(publicRoute(location.hash));return;}
 if(!hydrateStaticArticle()){requestFullRuntime('static hydration identity rejected');return;}
 bindApplicationEvents();
 listen(window,'hashchange',()=>{if(followCourseRedirect())return;if(location.hash.startsWith('#/'))location.replace(publicRoute(location.hash));else restoreDocumentFragment();});
 document.documentElement.setAttribute('data-reader-runtime','light');
 document.documentElement.setAttribute('data-site-ready','true');
 window.dispatchEvent(new Event('infra-ready'));
}catch(error){requestFullRuntime('light runtime exception: '+error.message);}


})();
