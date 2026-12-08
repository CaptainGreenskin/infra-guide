(function(){
'use strict';

const staticReadingVersion="e63e60bddf5826e6476b477ef64c8484cd7b0a652c8fa86fbbcf34fdfbeba302";

const articles=[{"id":"linux-resource","module":"foundation","number":"P0.1","title":"进程、线程与资源：为什么机器空闲，程序仍然很慢"},{"id":"virtual-memory-oom","module":"foundation","number":"P0.2","title":"虚拟内存与 OOM：导出任务为什么被终止"},{"id":"concurrency-pools","module":"foundation","number":"P0.3","title":"并发与线程池：锁、排队和容量"},{"id":"distributed-systems","module":"foundation","number":"P0.4","title":"超时、重试与幂等：系统最难处理的是“结果未知”"},{"id":"cpu-cache-numa-cxl","module":"foundation","number":"P0.5","title":"计算芯片与内存墙：CPU 流水线、多级 Cache、NUMA 与 HBM/CXL"},{"id":"cloud-overview","module":"compute","number":"C1.1","title":"云计算架构：服务模型、资源与责任边界"},{"id":"cloud-compute","module":"compute","number":"C1.2","title":"计算资源：虚拟化、规格与容量预算"},{"id":"pcie-nvme-media","module":"compute","number":"C1.3","title":"机内总线与闪存介质：PCIe 拓扑、P2P DMA 与 NVMe SSD 物理层"},{"id":"firecracker-microvm","module":"compute","number":"C1.4","title":"安全微虚拟机与毫秒级沙箱底座：Firecracker、KVM 页表与快照克隆"},{"id":"vpc-network","module":"network","number":"C2.1","title":"云网络：DNS、路由、访问控制与返回路径"},{"id":"network-diagnosis","module":"network","number":"C2.2","title":"网络诊断：连接、首字节与传输时序"},{"id":"tcp-event-loop","module":"network","number":"C2.3","title":"TCP与I/O：从连接、字节流到epoll事件循环"},{"id":"nvlink-rdma-fabric","module":"network","number":"C2.4","title":"超节点互连与智算中心：NVLink 机柜背板、IB/RoCE 胖树拓扑与液冷供电"},{"id":"io-uring-ebpf","module":"network","number":"C2.5","title":"异步 I/O 与内核可编程数据面：io_uring 双环队列与 eBPF 加速"},{"id":"training-storage","module":"cloud-data","number":"C3.1","title":"云存储：块、文件、对象与访问性能"},{"id":"database-index-locks","module":"cloud-data","number":"C3.2","title":"数据库访问：索引、事务与锁等待"},{"id":"cache-consistency","module":"cloud-data","number":"C3.3","title":"缓存一致性与击穿：旧值为何重新出现"},{"id":"storage-recovery","module":"cloud-data","number":"C3.4","title":"存储发布与恢复：版本、提交点与校验"},{"id":"mysql-recovery","module":"cloud-data","number":"C3.5","title":"MySQL日志与恢复：从提交、崩溃到按点重放"},{"id":"mysql-replication","module":"cloud-data","number":"C3.6","title":"MySQL复制与切换：先解释旧读，再证明谁能写"},{"id":"lsm-columnar-storage","module":"cloud-data","number":"C3.7","title":"存储引擎双范式：LSM-Tree 写优归并引擎与 Parquet 列式分析编码"},{"id":"vector-hybrid-search","module":"cloud-data","number":"C3.8","title":"向量检索引擎与多租户混合搜索：HNSW、IVF-PQ 与倒数排名融合"},{"id":"container-runtime","module":"native","number":"C4.1","title":"容器运行原理：镜像、进程、隔离与资源"},{"id":"kubernetes-basics","module":"native","number":"C4.2","title":"Kubernetes 控制面：对象、调谐与生命周期"},{"id":"k8s-workloads","module":"native","number":"C4.3","title":"Kubernetes 工作负载：从声明到可用与滚动更新"},{"id":"scheduling-resources","module":"native","number":"C4.4","title":"Kubernetes 调度：资源、亲和与拓扑约束"},{"id":"k8s-networking","module":"native","number":"C4.5","title":"Kubernetes 网络：从 DNS、Service 到容器回包"},{"id":"k8s-storage","module":"native","number":"C4.6","title":"Kubernetes 存储：PVC、拓扑、挂载与数据恢复"},{"id":"config-secrets","module":"native","number":"C4.7","title":"配置与密钥：传播、重读与版本生效"},{"id":"k8s-autoscaling","module":"native","number":"C4.8","title":"Kubernetes 弹性：HPA、节点容量与排队预算"},{"id":"control-plane-consensus","module":"native","number":"C4.9","title":"控制面协调存储：从多数派提交到观察与恢复"},{"id":"serverless-execution","module":"serverless","number":"C5.1","title":"Serverless 与事件驱动：执行、重试、幂等与成本"},{"id":"message-delivery","module":"serverless","number":"C5.2","title":"消息投递与确认：从入队、处理到业务完成"},{"id":"delivery","module":"cloud-delivery","number":"C6.1","title":"平台交付：制品、配置、数据迁移与回退"},{"id":"terraform-state","module":"cloud-delivery","number":"C6.2","title":"Terraform状态与漂移：配置、锁、刷新和资源归属"},{"id":"gitops-reconciliation","module":"cloud-delivery","number":"C6.3","title":"GitOps调谐：从Git期望到对象、进程与业务结果"},{"id":"iam-security","module":"cloud-security","number":"C7.1","title":"身份与最小权限：谁能让系统做什么"},{"id":"elasticity","module":"cloud-capacity","number":"C8.1","title":"容量与弹性：故障域、扩容时序与排队"},{"id":"slo","module":"sre","number":"C9.1","title":"可靠性目标：SLI、SLO 与错误预算"},{"id":"observability","module":"sre","number":"C9.2","title":"可观测性：用指标定位范围，用日志和追踪解释路径"},{"id":"incident","module":"sre","number":"C9.3","title":"故障诊断：影响、时间线、假设与验证"},{"id":"resilience","module":"sre","number":"C9.4","title":"恢复工程：故障域、RPO、RTO 与演练"},{"id":"transformer-model","module":"model-foundations","number":"A1.1","title":"Transformer 全貌：下一个词是怎么预测出来的"},{"id":"tokenization-embedding","module":"model-foundations","number":"A1.2","title":"Token、词表与 Embedding：标签如何对齐"},{"id":"attention-mechanics","module":"model-foundations","number":"A1.3","title":"Attention 深入推导：QKV、掩码与多头"},{"id":"transformer-block","module":"model-foundations","number":"A1.4","title":"Decoder Block：前馈、残差与归一化"},{"id":"position-encoding","module":"model-foundations","number":"A1.5","title":"位置编码与 RoPE：相对位置怎样进入点积"},{"id":"autograd-training","module":"model-foundations","number":"A1.6","title":"交叉熵与自动求导：完成一次真实更新"},{"id":"gpu-execution","module":"model-foundations","number":"A1.7","title":"GPU 执行与存储：线程如何处理张量"},{"id":"roofline-model","module":"model-foundations","number":"A1.8","title":"Roofline：从计算量与字节判断瓶颈"},{"id":"flash-attention-io","module":"model-foundations","number":"A1.9","title":"FlashAttention：分块如何保持全局 Softmax"},{"id":"tensor-parallel-math","module":"model-foundations","number":"A1.10","title":"张量与流水线并行：切分后的计算与通信"},{"id":"operator-profiling","module":"model-foundations","number":"A1.11","title":"动手算子与性能分析：从数值正确到执行证据"},{"id":"tpu-npu-accelerators","module":"model-foundations","number":"A1.12","title":"异构加速芯片对比：GPU SIMT、TPU 脉动阵列与专用 NPU 微架构"},{"id":"gpu-cluster","module":"training","number":"A2.1","title":"云上训练全景：从任务提交到首个更新","group":0},{"id":"distributed-training","module":"training","number":"A2.2","title":"并行策略：DDP、FSDP、TP 与 PP 的取舍","group":0},{"id":"gpu-memory","module":"training","number":"A2.3","title":"GPU 显存与混合精度：建立可检查的预算","group":0},{"id":"ddp-code","module":"training","number":"A2.4","title":"写对一份 DDP 训练程序","group":1},{"id":"training-communication","module":"training","number":"A2.5","title":"NCCL 与集合通信：定位等待发生在哪里","group":1},{"id":"data-pipeline","module":"training","number":"A2.6","title":"数据管道：让 GPU 持续获得有效输入","group":1},{"id":"multinode-lab","module":"training","number":"A2.7","title":"两机四卡 DDP：从环境检查到训练验收","group":2},{"id":"checkpoint-recovery","module":"training","number":"A2.8","title":"检查点与恢复：证明训练能从中断继续","group":2},{"id":"training-performance","module":"training","number":"A2.9","title":"性能与成本：建立公平的扩展实验","group":2},{"id":"megascale-goodput","module":"training","number":"A2.10","title":"万卡训练集群容错与有效算力：故障自愈、异步快照与静默损坏检测","group":2},{"id":"training-platform","module":"platform","number":"A3.1","title":"AI平台在管理什么：从提交契约到可信训练产物"},{"id":"gpu-scheduling","module":"platform","number":"A3.2","title":"GPU队列与调度：从配额准入到拓扑可行性"},{"id":"kubernetes-training","module":"platform","number":"A3.3","title":"走向 Kubernetes：把训练程序变成可管理的作业"},{"id":"model-serving","module":"platform","number":"A3.4","title":"模型推理为什么不同：Prefill、Decode与KV Cache"},{"id":"quantization-serving","module":"platform","number":"A3.5","title":"模型量化：从比例尺到打包、校准与执行"},{"id":"inference-performance","module":"platform","number":"A3.6","title":"推理性能怎样测：统一TTFT、TPOT、吞吐与质量口径"},{"id":"ai-lifecycle","module":"platform","number":"A3.7","title":"模型怎样进入生产：完整产物、评估、发布与回退"},{"id":"moe-routing","module":"platform","number":"A3.8","title":"MoE路由与专家执行：从Top-k到分发、容量与合并"},{"id":"speculative-decoding","module":"platform","number":"A3.9","title":"推测解码：从接受概率到批量验证与缓存回退"},{"id":"rl-post-training","module":"platform","number":"A3.10","title":"强化学习后训练系统：从 SFT、奖励信号到四模型显存与数据流"},{"id":"ppo-dpo-grpo","module":"platform","number":"A3.11","title":"对齐与推理强化算法：PPO、DPO 与 GRPO 的目标、梯度与组采样"},{"id":"rl-rollout-engine","module":"platform","number":"A3.12","title":"训推一体与异构调度：Rollout 长尾气泡、共卡切换与权重热同步"},{"id":"rl-verifier-sandbox","module":"platform","number":"A3.13","title":"可验证奖励与多轮环境：规则判题、沙箱执行与奖励黑客防御"},{"id":"ai-data-curation-dedup","module":"platform","number":"A3.14","title":"PB 级预训练语料工程：高保真抽取、MinHash 大规模去重与评测防污染"},{"id":"ai-data-mixing-packing","module":"platform","number":"A3.15","title":"AI 数据湖物理格式与配比：Lance/Parquet、退火课程与无损装箱掩码"},{"id":"ai-synthetic-data","module":"platform","number":"A3.16","title":"合成数据与轨迹提纯：指令演化、防坍缩多样性采样与执行拒绝采样"},{"id":"ai-multimodal-flywheel","module":"platform","number":"A3.17","title":"异构流式预处理与数据飞轮：Ray Data 流水线、多模态解码与难例回流"},{"id":"llm-gateway-routing","module":"platform","number":"A3.18","title":"多租户大模型推理网关：前缀亲和路由、加权令牌桶与跨池容灾"},{"id":"agent-runtime","module":"agent","number":"G1","title":"Agent Infra在解决什么：从模型提议到任务完成"},{"id":"mcp-protocol","module":"agent","number":"G1.1","title":"MCP协议与真实SDK：发现、调用、进度与取消"},{"id":"agent-security","module":"agent","number":"G2","title":"Agent的权限边界：谁授权，在哪里拦截，怎样限制效果"},{"id":"agent-sandbox","module":"agent","number":"G3","title":"Agent 沙箱：隔离、资源与生命周期"},{"id":"agent-recovery","module":"agent","number":"G4","title":"工具已经执行，任务却没完成：持久化、幂等与崩溃恢复"},{"id":"agent-memory","module":"agent","number":"G5","title":"上下文、运行状态与长期记忆：三种信息不要混存"},{"id":"agent-evaluation","module":"agent","number":"G6","title":"Agent怎样验收：任务结果、执行轨迹、拒绝行为与成本"},{"id":"durable-workflows","module":"agent","number":"G7","title":"持久工作流：事件重放、接管与提交"},{"id":"agent-retrieval","module":"agent","number":"G8","title":"检索与上下文：让答案有可验证的证据"},{"id":"agent-observability","module":"agent","number":"G9","title":"Agent 观测：任务、重试与成本归因"},{"id":"kairo-practice","module":"agent","number":"G10","title":"Kairo 接入验收：任务、权限与结果证据"},{"id":"tool-gateway-discovery","module":"agent","number":"G11","title":"大规模工具动态发现与执行网关：双元工具保缓存与读写并发栅栏"},{"id":"context-cache-compaction","module":"agent","number":"G12","title":"上下文前缀缓存与成对分阶段压缩：三温区排布与超长输出落盘"},{"id":"subagent-browser-harness","module":"agent","number":"G13","title":"多智能体窄契约编排与浏览器沙箱：工作树双空回收与带外事实核验"},{"id":"training-lab","module":"practice","number":"S1","title":"综合实战：两进程训练、完整恢复与三个失败对照"},{"id":"cloud-service-lab","module":"practice","number":"S2","title":"综合实战：一个服务的探针、版本发布与指标验证"},{"id":"production-readiness","module":"practice","number":"S3","title":"综合设计评审：让Cloud、AI与Agent形成一条可验收链路"}];
const modules=[{"id":"foundation","n":"P0","name":"前置基础知识","track":"cloud"},{"id":"compute","n":"C1","name":"云计算与虚拟化","track":"cloud"},{"id":"network","n":"C2","name":"云网络与流量","track":"cloud"},{"id":"cloud-data","n":"C3","name":"云存储与数据服务","track":"cloud"},{"id":"native","n":"C4","name":"容器与 Kubernetes 编排","track":"cloud"},{"id":"serverless","n":"C5","name":"Serverless 与事件驱动","track":"cloud"},{"id":"cloud-delivery","n":"C6","name":"平台工程、IaC 与 GitOps","track":"cloud"},{"id":"cloud-security","n":"C7","name":"身份、安全与多租户","track":"cloud"},{"id":"cloud-capacity","n":"C8","name":"容量、弹性与成本","track":"cloud"},{"id":"sre","n":"C9","name":"SRE、可观测与故障恢复","track":"cloud"},{"id":"model-foundations","n":"A1","name":"模型计算与 GPU 原理","track":"ai"},{"id":"training","n":"A2","name":"云上 AI 训练","track":"ai"},{"id":"platform","n":"A3","name":"AI 作业平台与推理服务","track":"ai"},{"id":"agent","n":"G","name":"Agent 运行时与 Kairo 实践","track":"agent"},{"id":"practice","n":"S","name":"综合设计与工程实战","track":"shared"}];
const trackDefinitions={"cloud":{"label":"Cloud Infra","modules":["foundation","compute","network","cloud-data","native","serverless","cloud-delivery","cloud-security","cloud-capacity","sre"],"start":"cloud-overview"},"ai":{"label":"AI Infra","modules":["model-foundations","training","platform"],"start":"transformer-model"},"agent":{"label":"Agent Infra","modules":["agent"],"start":"agent-runtime"}};
const courseReadingStages={"cloud":[["先看全貌，再按需补系统前置",["cloud-overview","linux-resource","virtual-memory-oom","cpu-cache-numa-cxl","concurrency-pools","distributed-systems"]],["云资源、网络与数据主干",["cloud-compute","pcie-nvme-media","firecracker-microvm","vpc-network","network-diagnosis","tcp-event-loop","nvlink-rdma-fabric","io-uring-ebpf","training-storage","database-index-locks","cache-consistency","storage-recovery","mysql-recovery","mysql-replication","lsm-columnar-storage","vector-hybrid-search"]],["从容器到 Kubernetes 运行路径",["container-runtime","kubernetes-basics","k8s-workloads","scheduling-resources","k8s-networking","k8s-storage","config-secrets","k8s-autoscaling","control-plane-consensus"]],["事件平台与可追溯交付",["serverless-execution","message-delivery","delivery","terraform-state","gitops-reconciliation"]],["身份隔离、容量与成本",["iam-security","elasticity"]],["可靠性与完整验收",["slo","observability","incident","resilience","cloud-service-lab"]]],"ai":[["模型与计算原理",["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","autograd-training"]],["GPU 执行、IO 与层内并行",["gpu-execution","roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"]],["训练系统与资源模型",["gpu-cluster","distributed-training","gpu-memory"]],["执行、恢复与作业平台",["ddp-code","training-communication","data-pipeline","multinode-lab","checkpoint-recovery","training-performance","training-platform","gpu-scheduling","kubernetes-training","megascale-goodput","training-lab"]],["推理、量化与模型发布",["model-serving","quantization-serving","inference-performance","ai-lifecycle","moe-routing","speculative-decoding","rl-post-training","ppo-dpo-grpo","rl-rollout-engine","rl-verifier-sandbox","ai-data-curation-dedup","ai-data-mixing-packing","ai-synthetic-data","ai-multimodal-flywheel","llm-gateway-routing"]]],"agent":[["任务与执行边界",["agent-runtime","mcp-protocol","agent-security","agent-sandbox","tool-gateway-discovery"]],["恢复、上下文与评估",["agent-recovery","agent-memory","context-cache-compaction","agent-evaluation"]],["持久工作流与知识检索",["durable-workflows","agent-retrieval","subagent-browser-harness"]],["观测、接入与综合验收",["agent-observability","kairo-practice","production-readiness"]]]};
const learningProfiles={"cloud-platform":{"track":"cloud","label":"云平台与云原生","targets":["cloud-compute","iam-security","k8s-workloads","scheduling-resources","k8s-networking","k8s-storage","config-secrets","k8s-autoscaling","control-plane-consensus","serverless-execution","terraform-state","gitops-reconciliation","cpu-cache-numa-cxl","pcie-nvme-media","firecracker-microvm","lsm-columnar-storage","vector-hybrid-search","cloud-service-lab"],"route":["cloud-overview","linux-resource","cloud-compute","iam-security","virtual-memory-oom","container-runtime","kubernetes-basics","k8s-workloads","scheduling-resources","vpc-network","k8s-networking","training-storage","k8s-storage","config-secrets","k8s-autoscaling","distributed-systems","control-plane-consensus","serverless-execution","storage-recovery","delivery","terraform-state","gitops-reconciliation","cpu-cache-numa-cxl","pcie-nvme-media","firecracker-microvm","concurrency-pools","database-index-locks","mysql-recovery","mysql-replication","lsm-columnar-storage","vector-hybrid-search","slo","cloud-service-lab"],"gateChapters":["cloud-service-lab","serverless-execution","vpc-network","k8s-workloads","config-secrets","k8s-storage","gitops-reconciliation","iam-security","scheduling-resources","delivery","control-plane-consensus"],"gateEvidence":["goal-evidence-cloud-service-lab-kubernetes-service-run","goal-evidence-cloud-service-lab-kubernetes-service-rollout","goal-evidence-serverless-execution-section-2","goal-evidence-serverless-execution-jetstream-inflight-counts","goal-evidence-vpc-network-native-dns-cache","goal-evidence-vpc-network-native-dns-connection-handoff","goal-evidence-vpc-network-native-tls-proxy","goal-evidence-k8s-workloads-native-pdb-eviction-rollout","goal-evidence-config-secrets-native-config-projection","goal-evidence-k8s-storage-native-csi-storage","goal-evidence-gitops-reconciliation-gitops-response-evidence","goal-evidence-iam-security-native-kubernetes-admission","goal-evidence-scheduling-resources-quota-admission-forbidden","goal-evidence-iam-security-native-spiffe-workload-identity","goal-evidence-iam-security-kubernetes-identity-changes","goal-evidence-serverless-execution-broker-ack-business-ledger","goal-evidence-delivery-native-release-artifact-trust","goal-evidence-delivery-native-controller-reconcile","goal-evidence-control-plane-consensus-section-7"]},"cloud-sre":{"track":"cloud","label":"SRE 与稳定性","targets":["cloud-compute","iam-security","tcp-event-loop","database-index-locks","cache-consistency","mysql-recovery","mysql-replication","k8s-networking","control-plane-consensus","elasticity","observability","resilience","nvlink-rdma-fabric","io-uring-ebpf","cloud-service-lab"],"route":["cloud-overview","linux-resource","cloud-compute","iam-security","vpc-network","network-diagnosis","tcp-event-loop","concurrency-pools","training-storage","database-index-locks","cache-consistency","storage-recovery","mysql-recovery","mysql-replication","virtual-memory-oom","container-runtime","kubernetes-basics","k8s-workloads","k8s-networking","distributed-systems","control-plane-consensus","elasticity","slo","observability","incident","resilience","nvlink-rdma-fabric","io-uring-ebpf","delivery","cloud-service-lab"],"gateChapters":["observability","slo","incident","cloud-compute","network-diagnosis","elasticity","database-index-locks","resilience","cache-consistency","storage-recovery","mysql-recovery"],"gateEvidence":["goal-evidence-observability-section-9","goal-evidence-slo-service-observed-denominator","goal-evidence-observability-slo-event-to-trace","goal-evidence-incident-incident-connection-lease","goal-evidence-cloud-compute-native-qemu-vcpu","goal-evidence-observability-collector-sampling-check","goal-evidence-slo-live-prometheus-burn","goal-evidence-slo-native-alert-notification","goal-evidence-slo-cpu-quota-sli-events","goal-evidence-network-diagnosis-proxy-502-origin-evidence","goal-evidence-network-diagnosis-curl-no-first-byte","goal-evidence-elasticity-section-7","goal-evidence-elasticity-bounded-queue-downstream-wait","goal-evidence-elasticity-native-cpu-quota-http","goal-evidence-database-index-locks-native-sqlite-shard-routing","goal-evidence-elasticity-proxy-drain-readback","goal-evidence-resilience-subsection-5-1dwp2yh","goal-evidence-resilience-native-haproxy-report-failover","goal-evidence-resilience-native-kind-r3-node-loss","goal-evidence-resilience-section-9","goal-evidence-cache-consistency-native-redis-client-tracking","goal-evidence-cache-consistency-native-redis-replica-promotion","goal-evidence-storage-recovery-native-postgres-pitr","goal-evidence-mysql-recovery-mysql-missing-binlog"]},"ai-training":{"track":"ai","label":"分布式训练与作业平台","targets":["gpu-memory","training-communication","data-pipeline","multinode-lab","training-performance","gpu-scheduling","kubernetes-training","ai-data-curation-dedup","ai-data-mixing-packing","ai-synthetic-data","ai-multimodal-flywheel","megascale-goodput","training-lab","rl-post-training","ppo-dpo-grpo","rl-rollout-engine"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","autograd-training","gpu-execution","gpu-cluster","distributed-training","gpu-memory","ddp-code","training-communication","data-pipeline","multinode-lab","checkpoint-recovery","training-performance","training-platform","gpu-scheduling","kubernetes-training","ai-data-curation-dedup","ai-data-mixing-packing","model-serving","rl-post-training","ppo-dpo-grpo","rl-verifier-sandbox","ai-synthetic-data","ai-lifecycle","ai-multimodal-flywheel","megascale-goodput","training-lab","inference-performance","rl-rollout-engine"],"gateChapters":["ddp-code","autograd-training","data-pipeline","gpu-memory","training-communication","checkpoint-recovery","training-performance","multinode-lab","training-platform","gpu-scheduling","kubernetes-training"],"gateEvidence":["goal-evidence-ddp-code-native-ddp-join","goal-evidence-autograd-training-tiny-decoder-rank-update","goal-evidence-data-pipeline-sampler-matched-tail","goal-evidence-gpu-memory-native-amp-window","goal-evidence-gpu-memory-rtx-activation-scaling","goal-evidence-training-communication-ragged-ring-communication","goal-evidence-data-pipeline-native-prefetch-resume","goal-evidence-checkpoint-recovery-checkpoint-ddp-optimizer-state","goal-evidence-checkpoint-recovery-native-elastic-restart-step","goal-evidence-checkpoint-recovery-native-ddp-accumulation-restart","goal-evidence-checkpoint-recovery-native-tiny-decoder-handoff","goal-evidence-checkpoint-recovery-native-mps-checkpoint-resume","goal-evidence-checkpoint-recovery-native-async-dcp-commit","goal-evidence-checkpoint-recovery-single-gpu-recovery-contrast","goal-evidence-training-performance-single-gpu-recovery-timing","goal-evidence-multinode-lab-multinode-launch-run","goal-evidence-training-platform-native-training-submission-preflight","goal-evidence-gpu-scheduling-native-kueue-admission","goal-evidence-kubernetes-training-native-kubernetes-gloo-job","goal-evidence-training-communication-native-job-collective-update","goal-evidence-multinode-lab-topology-demo","goal-evidence-multinode-lab-native-ddp-target-preflight","goal-evidence-multinode-lab-ddp-target-record-readback","goal-evidence-multinode-lab-shared-checkpoint-readback"]},"ai-inference":{"track":"ai","label":"模型推理与服务","targets":["position-encoding","roofline-model","model-serving","quantization-serving","inference-performance","ai-lifecycle","speculative-decoding","rl-rollout-engine","rl-verifier-sandbox","llm-gateway-routing"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","gpu-execution","roofline-model","model-serving","quantization-serving","inference-performance","ai-lifecycle","speculative-decoding","autograd-training","gpu-cluster","distributed-training","gpu-memory","rl-post-training","rl-rollout-engine","ppo-dpo-grpo","rl-verifier-sandbox","llm-gateway-routing"],"gateChapters":["model-serving","transformer-block","position-encoding","inference-performance","speculative-decoding","ai-lifecycle","quantization-serving"],"gateEvidence":["goal-evidence-model-serving-section-4","goal-evidence-model-serving-same-prompt-serving-rounds","goal-evidence-model-serving-sdpa-cache-storage-bytes","goal-evidence-transformer-block-native-tiny-decoder-context","goal-evidence-model-serving-serving-rows-and-history","goal-evidence-model-serving-native-inference-prefix","goal-evidence-position-encoding-native-rope-window-cache","goal-evidence-model-serving-native-metal-inference","goal-evidence-model-serving-rtx-pro-6000-cache-case","goal-evidence-inference-performance-vllm-v1-request-path","goal-evidence-inference-performance-native-vllm-scheduler","goal-evidence-inference-performance-native-vllm-cache-scope","goal-evidence-inference-performance-vllm-block-lifecycle","goal-evidence-inference-performance-native-slot-handoff","goal-evidence-inference-performance-native-inference-queue","goal-evidence-inference-performance-section-2","goal-evidence-inference-performance-rtx-prefill-decode-timing","goal-evidence-inference-performance-native-metal-queue","goal-evidence-speculative-decoding-native-ngram-speculation","goal-evidence-inference-performance-native-pd-split","goal-evidence-inference-performance-tp-placement","goal-evidence-speculative-decoding-native-ngram-work-accounting","goal-evidence-ai-lifecycle-native-model-rollout","goal-evidence-model-serving-request-version-binding","goal-evidence-ai-lifecycle-rollout-kv-reuse-decision","goal-evidence-quantization-serving-native-int8-batch-quality","goal-evidence-ai-lifecycle-int8-batch-release-gate","goal-evidence-ai-lifecycle-section-8"]},"ai-operators":{"track":"ai","label":"GPU 与算子性能","targets":["position-encoding","autograd-training","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"],"route":["transformer-model","tokenization-embedding","attention-mechanics","transformer-block","position-encoding","autograd-training","gpu-execution","roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling","tpu-npu-accelerators"],"gateChapters":["operator-profiling","tensor-parallel-math","flash-attention-io","roofline-model"],"gateEvidence":["goal-evidence-operator-profiling-operator-profile-run","goal-evidence-operator-profiling-native-python-extension","goal-evidence-operator-profiling-torch-compile-graph-break","goal-evidence-operator-profiling-triton-tail-mask-run","goal-evidence-tensor-parallel-math-section-9","goal-evidence-tensor-parallel-math-native-dp-tp-mesh","goal-evidence-tensor-parallel-math-native-pipeline-schedules","goal-evidence-flash-attention-io-context-parallel-row-backward","goal-evidence-flash-attention-io-ring-context-training","goal-evidence-flash-attention-io-ragged-ring-training","goal-evidence-flash-attention-io-native-metal-online-attention","goal-evidence-flash-attention-io-native-metal-empty-attention-row","goal-evidence-operator-profiling-native-metal-gemm","goal-evidence-roofline-model-roofline-metal-gemm","goal-evidence-operator-profiling-native-metal-softmax","goal-evidence-operator-profiling-same-device-gemm"]},"agent-app":{"track":"agent","label":"Agent 应用与评估","targets":["mcp-protocol","agent-security","agent-recovery","agent-memory","agent-retrieval","agent-evaluation","agent-observability"],"route":["agent-runtime","mcp-protocol","agent-security","agent-recovery","agent-memory","agent-retrieval","agent-evaluation","agent-observability"],"gateChapters":["agent-runtime","agent-retrieval","agent-evaluation","agent-memory","production-readiness","agent-observability"],"gateEvidence":["goal-evidence-agent-runtime-native-model-mcp-tool-choice","goal-evidence-agent-retrieval-native-rag-citation-oracle","goal-evidence-agent-evaluation-citation-version-check","goal-evidence-agent-evaluation-native-model-evaluation-bridge","goal-evidence-agent-retrieval-native-qdrant-retrieval","goal-evidence-agent-retrieval-retrieval-revocation-boundaries","goal-evidence-agent-memory-native-memory-withdrawal","goal-evidence-production-readiness-integrated-service-run","goal-evidence-agent-evaluation-evaluation-read-output-check","goal-evidence-agent-evaluation-mcp-receipt-effect-verdict","goal-evidence-agent-evaluation-approval-at-commit-verdict","goal-evidence-agent-evaluation-delegation-run-comparison","goal-evidence-agent-observability-runtime-attempts-and-effects","goal-evidence-production-readiness-publication-pointer-effect-count"]},"agent-platform":{"track":"agent","label":"Agent 运行平台","targets":["mcp-protocol","agent-sandbox","durable-workflows","agent-retrieval","agent-observability","kairo-practice","tool-gateway-discovery","context-cache-compaction","subagent-browser-harness","production-readiness"],"route":["agent-runtime","mcp-protocol","agent-security","agent-sandbox","agent-recovery","durable-workflows","agent-memory","agent-retrieval","agent-evaluation","agent-observability","kairo-practice","tool-gateway-discovery","context-cache-compaction","subagent-browser-harness","production-readiness"],"gateChapters":["agent-sandbox","kairo-practice","mcp-protocol","durable-workflows","agent-recovery","agent-observability","production-readiness"],"gateEvidence":["goal-evidence-agent-sandbox-native-sandbox-container","goal-evidence-agent-sandbox-native-sandbox-egress","goal-evidence-agent-sandbox-native-sandbox-process-group","goal-evidence-agent-sandbox-native-sandbox-docker-lifecycle","goal-evidence-kairo-practice-kairo-reused-worker-readback","goal-evidence-mcp-protocol-native-mcp-http-authorization","goal-evidence-mcp-protocol-native-mcp-catalog-refresh","goal-evidence-durable-workflows-native-model-mcp-recovery","goal-evidence-durable-workflows-native-model-plan-revision","goal-evidence-kairo-practice-native-agent-task-reconnect","goal-evidence-kairo-practice-kairo-native-readonly-reconnect","goal-evidence-kairo-practice-kairo-resume-evidence","goal-evidence-kairo-practice-kairo-native-commit-readback","goal-evidence-mcp-protocol-mcp-http-cancellation-run","goal-evidence-mcp-protocol-native-mcp-result-receipt","goal-evidence-agent-recovery-mcp-rejected-receipt-recovery","goal-evidence-agent-recovery-recovery-lookup-after-commit","goal-evidence-agent-recovery-section-7","goal-evidence-durable-workflows-mcp-commit-recovery","goal-evidence-durable-workflows-native-approval-reentry","goal-evidence-durable-workflows-delegated-results-boundary","goal-evidence-durable-workflows-native-parallel-merge","goal-evidence-durable-workflows-native-workflow-version-resume","goal-evidence-durable-workflows-receiver-writer-after-takeover","goal-evidence-agent-observability-native-mcp-trace-reentry","goal-evidence-agent-observability-otel-r27-interval-coverage","goal-evidence-agent-observability-trace-reentry-ledger-lookup","goal-evidence-agent-observability-native-tail-sampling-ledger","goal-evidence-agent-observability-native-model-mcp-recovery-observation","goal-evidence-kairo-practice-kairo-audit-coverage-check","goal-evidence-kairo-practice-kairo-read-evidence","goal-evidence-production-readiness-same-total-model-binding"]}};
const conceptDirectoryTitles={"linux-resource":"进程、线程与资源","virtual-memory-oom":"虚拟内存与 OOM","concurrency-pools":"并发、锁与线程池","distributed-systems":"超时、重试与幂等","cloud-overview":"云计算架构与服务模型","cloud-compute":"虚拟化与计算资源","vpc-network":"DNS、路由与网络边界","network-diagnosis":"网络诊断与请求时序","tcp-event-loop":"TCP、I/O 与 epoll","training-storage":"块、文件与对象存储","database-index-locks":"SQL 索引、事务与锁","cache-consistency":"缓存一致性与击穿","storage-recovery":"存储版本、发布与恢复","mysql-recovery":"MySQL 日志与恢复","mysql-replication":"MySQL 复制与切换","container-runtime":"容器、镜像与隔离","kubernetes-basics":"Kubernetes 对象与控制面","k8s-workloads":"工作负载与滚动更新","scheduling-resources":"调度、亲和与拓扑","k8s-networking":"Pod、Service 与容器网络","k8s-storage":"PVC、持久卷与恢复","config-secrets":"配置、密钥与生效过程","k8s-autoscaling":"HPA 与节点容量","control-plane-consensus":"etcd、多数派与恢复","serverless-execution":"Serverless 与事件驱动","message-delivery":"消息投递与确认","delivery":"制品、发布与回退","terraform-state":"Terraform 状态与漂移","gitops-reconciliation":"GitOps 与持续调谐","iam-security":"身份、授权与最小权限","elasticity":"容量、排队与弹性","slo":"SLI、SLO 与错误预算","observability":"指标、日志与追踪","incident":"故障诊断与时间线","resilience":"RPO、RTO 与恢复工程","transformer-model":"Transformer 整体结构","tokenization-embedding":"Token、词表与 Embedding","attention-mechanics":"Attention、QKV 与多头","transformer-block":"FFN、残差与归一化","position-encoding":"位置编码与 RoPE","autograd-training":"损失、梯度与参数更新","gpu-execution":"GPU 执行与存储层次","roofline-model":"Roofline 与性能瓶颈","flash-attention-io":"FlashAttention 与分块","tensor-parallel-math":"张量并行与流水线并行","operator-profiling":"算子实现与性能分析","gpu-cluster":"云上训练的完整流程","distributed-training":"DDP、FSDP 与并行策略","gpu-memory":"训练显存与混合精度","ddp-code":"DDP 程序与全局目标","training-communication":"NCCL 与集合通信","data-pipeline":"数据读取、分片与组批","multinode-lab":"两机四卡 DDP 实战","checkpoint-recovery":"检查点与训练恢复","training-performance":"训练性能、扩展与成本","training-platform":"训练作业与平台契约","gpu-scheduling":"GPU 队列、配额与调度","kubernetes-training":"Kubernetes 训练作业","model-serving":"Prefill、Decode 与 KV Cache","quantization-serving":"量化、打包与校准","inference-performance":"TTFT、TPOT 与服务吞吐","ai-lifecycle":"模型产物、评估与发布","moe-routing":"MoE 路由与专家执行","speculative-decoding":"推测解码与缓存回退","rl-post-training":"强化后训练与四模型账本","ppo-dpo-grpo":"PPO、DPO 与 GRPO 算法","rl-rollout-engine":"训推共卡与采样调度","rl-verifier-sandbox":"可验证奖励与判题沙箱","io-uring-ebpf":"io_uring 异步 I/O 与 eBPF 数据面","lsm-columnar-storage":"LSM-Tree 归并引擎与列式存储","vector-hybrid-search":"向量检索引擎与多租户混合搜索","firecracker-microvm":"安全微虚拟机与快照克隆隔离底座","megascale-goodput":"万卡集群容错自愈与有效算力","llm-gateway-routing":"多租户推理网关与前缀亲和路由","tool-gateway-discovery":"工具动态发现双网关与读写栅栏","context-cache-compaction":"上下文前缀缓存与成对压缩机制","subagent-browser-harness":"多智能体窄契约与浏览器沙箱","cpu-cache-numa-cxl":"CPU 缓存一致性、NUMA 与内存墙","tpu-npu-accelerators":"GPU、TPU 脉动阵列与 NPU 架构","pcie-nvme-media":"PCIe 总线拓扑与 NVMe 闪存介质","nvlink-rdma-fabric":"NVLink 超节点、RDMA 胖树与机房物理层","ai-data-curation-dedup":"PB 级语料清洗、去重与评测防污染","ai-data-mixing-packing":"数据湖格式、配比退火与装箱掩码","ai-synthetic-data":"合成数据、防坍缩采样与拒绝采样","ai-multimodal-flywheel":"异构流式预处理、多模态管线与数据飞轮","agent-runtime":"Agent 组成与执行循环","mcp-protocol":"MCP 工具协议与 SDK","agent-security":"Agent 身份与权限","agent-sandbox":"沙箱与执行隔离","agent-recovery":"持久状态、幂等与恢复","agent-memory":"上下文、状态与长期记忆","agent-evaluation":"任务评估与产物验收","durable-workflows":"持久工作流与接管","agent-retrieval":"检索、证据与上下文","agent-observability":"任务追踪与成本归因","kairo-practice":"Kairo 接入与综合验收","training-lab":"训练与恢复综合实战","cloud-service-lab":"云服务发布与观测实战","production-readiness":"跨领域系统设计实战"};
const conceptDirectoryGroups={"transformer-model":"模型结构与计算","gpu-execution":"GPU 与算子","training-platform":"训练作业平台","model-serving":"推理服务","moe-routing":"专家模型与生成优化","rl-post-training":"强化学习与推理后训练","ai-data-curation-dedup":"AI Data 与大模型语料工程","agent-runtime":"任务与工具","agent-recovery":"状态、恢复与验收","durable-workflows":"工作流、检索与观测","kairo-practice":"Kairo 接入"};
const trainingDirectoryGroupTitles=["训练状态与资源","分布式执行与数据供给","多机训练、恢复与性能"];
const quantizationLegacyAnchors={"section-8":"section-1","quantization-number-map":"quantization-number-map","section-9":"section-3","section-10":"section-4","section-11":"section-5"};
const legacyArticleSectionAnchors={"training-lab":{"section-8":"section-4","section-9":"section-1","section-10":"section-3"},"agent-observability":{"section-9":"subsection-6-1q7kv9j"},"k8s-networking":{"section-8":"section-6"}};
const legacyGpuDemoTargets={"attention-demo":"attention-mechanics","topology-demo":"multinode-lab"};
const legacyTrackKnowledgeAnchors={"cloud":["concept-path","knowledge-service-model","knowledge-control-data-plane","knowledge-fault-domain","knowledge-vm-runtime","virtualization-resource-contract","knowledge-cpu-memory-placement","knowledge-instance-lifecycle","knowledge-resource-contract","concept-relations","resource-aws-reliability","resource-terraform-state","examples"],"ai":["concept-path","knowledge-mf-tensors","knowledge-mf-attention","knowledge-mf-decoder","knowledge-mf-autograd","knowledge-mf-gpu","knowledge-mf-roofline","concept-relations","examples","resource-d2l-zh","resource-one-gpu-lm","resource-ntu-genai"],"agent":["concept-path","knowledge-ag-runtime","tool-task-contract","tool-finite-loop","knowledge-ag-tools","knowledge-ag-recovery","cancel-request-and-effect","knowledge-ag-fencing","knowledge-ag-authorization","approval-records","knowledge-ag-context","context-state-authority","stale-context-recovery","knowledge-ag-retrieval","retrieval-lexical-foundation","retrieval-evidence-pipeline","knowledge-ag-observability","agent-observation-signals","agent-trace-effect-boundary","knowledge-ag-evaluation","evaluation-metric-contract","knowledge-ag-sandbox","sandbox-authority-boundary","concept-relations","examples","resource-hf-agents","resource-ntu-genai","resource-berkeley-agents"]};
const attentionValidation={"report":{"attention":{"queries":[[1,0],[0,1],[1,1],[-1,1]],"keys":[[1,0],[0,1],[1,1],[1,-1]],"values":[[10,0],[0,20],[30,10],[5,-5]],"weights":[[1,0,0,0],[0.3302384506733431,0.6697615493266569,0,0],[0.2482550782577231,0.2482550782577231,0.5034898434845538,0],[0.13098547884644676,0.5387760704802101,0.26565361202674675,0.06458483864659637]],"output":[[10,0],[3.302384506733431,13.395230986533138],[17.587246087113847,10],[9.602387342499853,13.109133336638688]],"cache_max_abs_error":0,"future_value_cannot_change_past":true,"unmasked_negative_control_changes_past":true,"uniform_oracle":[2,3,35.33333333333333],"visible_value_changes_output":true}}};
const readerConceptChapterIndex={"foundation.prerequisite-1":["linux-resource","virtual-memory-oom","cpu-cache-numa-cxl"],"foundation.prerequisite-2":["concurrency-pools"],"foundation.prerequisite-3":["network-diagnosis"],"foundation.prerequisite-4":["database-index-locks","cache-consistency","distributed-systems"],"foundation.prerequisite-5":["delivery"],"compute.service-model":["cloud-overview"],"compute.control-data-plane":["cloud-overview","kubernetes-basics"],"compute.fault-domain":["cloud-compute","resilience"],"compute.vm-runtime":["cloud-compute","container-runtime","firecracker-microvm"],"compute.cpu-memory-placement":["cloud-compute","linux-resource","pcie-nvme-media"],"compute.instance-lifecycle":["cloud-compute","delivery"],"compute.resource-contract":["cloud-compute","scheduling-resources"],"network.vpc-subnet":["vpc-network"],"network.route-overlay":["vpc-network","k8s-networking","nvlink-rdma-fabric"],"network.dns-discovery":["vpc-network","k8s-networking"],"network.nat-conntrack":["vpc-network","network-diagnosis"],"network.lb-tls":["vpc-network","k8s-networking"],"network.transport-timeout":["network-diagnosis","distributed-systems","tcp-event-loop"],"network.io-model":["network-diagnosis","concurrency-pools","tcp-event-loop","io-uring-ebpf"],"network.network-boundary":["vpc-network","k8s-networking","iam-security"],"cloud-data.storage-model":["training-storage"],"cloud-data.storage-performance":["training-storage","cloud-compute","lsm-columnar-storage"],"cloud-data.durability-consistency":["storage-recovery","distributed-systems"],"cloud-data.database-service":["database-index-locks","storage-recovery","mysql-recovery","mysql-replication","vector-hybrid-search"],"cloud-data.replication-failover":["distributed-systems","storage-recovery","mysql-replication","resilience"],"cloud-data.cache-layer":["cache-consistency"],"cloud-data.messaging":["serverless-execution","distributed-systems","message-delivery"],"cloud-data.backup-restore":["storage-recovery","resilience","k8s-storage","mysql-recovery"],"native.container-isolation":["container-runtime"],"native.reconciliation":["kubernetes-basics","k8s-workloads","control-plane-consensus"],"native.workload-type":["k8s-workloads"],"native.placement":["scheduling-resources","container-runtime"],"native.service-network":["k8s-networking"],"native.persistent-volume":["k8s-storage"],"native.health-rollout":["k8s-workloads","delivery","cloud-service-lab"],"native.configuration":["config-secrets","iam-security"],"native.autoscaling":["k8s-autoscaling","elasticity"],"serverless.execution-environment":["serverless-execution"],"serverless.trigger-delivery":["serverless-execution","message-delivery"],"serverless.event-idempotency":["serverless-execution","distributed-systems","message-delivery"],"serverless.concurrency-instances":["serverless-execution","k8s-autoscaling"],"serverless.serverless-cost":["serverless-execution","elasticity"],"cloud-delivery.artifact-contract":["delivery"],"cloud-delivery.ci-cd":["delivery","production-readiness"],"cloud-delivery.iac":["delivery","cloud-compute","terraform-state"],"cloud-delivery.controller-api":["kubernetes-basics","distributed-systems","training-platform"],"cloud-delivery.gitops":["delivery","kubernetes-basics","config-secrets","gitops-reconciliation"],"cloud-delivery.release-strategy":["delivery","k8s-workloads"],"cloud-delivery.rollback-compatibility":["delivery","ai-lifecycle"],"cloud-security.authentication-authorization":["iam-security"],"cloud-security.workload-identity":["iam-security","agent-security"],"cloud-security.secret-lifecycle":["config-secrets","iam-security"],"cloud-security.tenant-isolation":["iam-security","scheduling-resources","agent-sandbox"],"cloud-security.execution-security":["container-runtime","iam-security","agent-sandbox"],"cloud-security.audit-accountability":["iam-security","observability","agent-security"],"cloud-capacity.capacity-units":["cloud-compute","elasticity"],"cloud-capacity.queue-backpressure":["elasticity","concurrency-pools"],"cloud-capacity.scaling-delay":["elasticity","k8s-autoscaling"],"cloud-capacity.performance-budget":["cloud-compute","network-diagnosis","observability","elasticity"],"cloud-capacity.cost-efficiency":["cloud-compute","elasticity","serverless-execution"],"sre.sli-slo":["slo"],"sre.observability-signals":["observability"],"sre.alert-burn":["slo","observability"],"sre.diagnosis-method":["incident","network-diagnosis"],"sre.incident-change":["incident","delivery"],"sre.resilience-patterns":["resilience","distributed-systems"],"sre.recovery-evidence":["resilience","storage-recovery"],"model-foundations.mf-tensors":["transformer-model","tokenization-embedding"],"model-foundations.mf-attention":["attention-mechanics","tokenization-embedding","transformer-block","position-encoding","flash-attention-io"],"model-foundations.mf-decoder":["transformer-block","position-encoding","moe-routing"],"model-foundations.mf-autograd":["autograd-training","tokenization-embedding"],"model-foundations.mf-gpu":["gpu-execution","roofline-model","operator-profiling","tpu-npu-accelerators"],"model-foundations.mf-roofline":["roofline-model","flash-attention-io","tensor-parallel-math","operator-profiling"],"training.tr-step":["gpu-cluster","ddp-code"],"training.tr-memory":["gpu-memory","gpu-cluster"],"training.tr-ddp":["distributed-training","ddp-code"],"training.tr-sharding":["distributed-training","gpu-memory"],"training.tr-parallel":["distributed-training","tensor-parallel-math","moe-routing"],"training.tr-collectives":["training-communication","training-performance","multinode-lab"],"training.tr-input":["data-pipeline","gpu-cluster","ai-data-curation-dedup","ai-data-mixing-packing"],"training.tr-recovery":["checkpoint-recovery","multinode-lab","kubernetes-training","training-performance","training-lab","megascale-goodput"],"platform.sv-contract":["training-platform","ai-lifecycle","kubernetes-training","rl-post-training","ai-multimodal-flywheel"],"platform.sv-admission":["gpu-scheduling","training-platform","llm-gateway-routing","kubernetes-training"],"platform.sv-prefill":["model-serving","inference-performance"],"platform.sv-kv":["model-serving","gpu-scheduling"],"platform.sv-batching":["model-serving","gpu-scheduling","inference-performance","rl-rollout-engine"],"platform.sv-metrics":["inference-performance","model-serving"],"platform.sv-quantization":["quantization-serving","gpu-memory"],"platform.sv-optimizations":["model-serving","inference-performance","ai-lifecycle","speculative-decoding"],"platform.sv-release":["ai-lifecycle","training-platform","ppo-dpo-grpo","rl-verifier-sandbox","ai-synthetic-data"],"agent.ag-runtime":["agent-runtime","kairo-practice"],"agent.ag-tools":["agent-runtime","mcp-protocol","agent-security","kairo-practice","tool-gateway-discovery"],"agent.ag-planning":["durable-workflows"],"agent.ag-recovery":["agent-recovery","durable-workflows","kairo-practice"],"agent.ag-fencing":["agent-recovery","durable-workflows","kairo-practice"],"agent.ag-authorization":["agent-security","agent-runtime","kairo-practice","mcp-protocol"],"agent.ag-context":["agent-memory","agent-runtime","context-cache-compaction"],"agent.ag-retrieval":["agent-retrieval","agent-memory","agent-evaluation"],"agent.ag-observability":["agent-observability","agent-evaluation","kairo-practice"],"agent.ag-evaluation":["agent-evaluation","agent-retrieval","kairo-practice","production-readiness"],"agent.ag-sandbox":["agent-sandbox","agent-security","kairo-practice","subagent-browser-harness"]};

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
const initReaderActions=function initReaderActions(){document.querySelectorAll('[data-download-note]').forEach(button=>button.onclick=()=>{const block=button.closest('details'),answer=block.querySelector('[data-reader-answer]').value.trim(),question=block.querySelector('[data-reader-question]').value.trim(),error=block.querySelector('.reader-error');if(!answer&&!question){error.textContent='先写下一项练习结果或一个具体问题，再下载。';return}error.textContent='';const a=articles.find(x=>x.id===button.dataset.downloadNote),body=['InfraGuide 阅读记录',a.number+' '+a.title,publicSiteOrigin+'/article/'+a.id+'/','','练习答案 / 实验结果：',answer||'未填写','','卡点 / 希望补充的例子：',question||'未填写','','这是一份读者主动填写的记录，不代表网站已自动收到反馈。'].join('\n');const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'})),link=document.createElement('a');link.href=url;link.download='infraguide-'+a.id+'-notes.txt';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);error.textContent='阅读记录已生成，可回到原文评论或私信中分享。'});document.querySelectorAll('.share-url').forEach(input=>input.onclick=()=>input.select())};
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
 if(read){read.classList.toggle('done',!!progress[id]);read.textContent=progress[id]?'✓ 已读 · 点击取消':'标记为已读';}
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
const initInteractive=function initInteractive(){initReaderActions();initAttentionDemo();initSystemInteractive();
if($('#scaling-demo')){$('#scaling-demo').innerHTML=`<div class="interactive"><p class="demo-caption">计算示例：初始数值仅演示公式，不是实测基准。可填入同口径的真实结果。</p><div class="calc-fields"><label>单卡吞吐（样本/秒）<input id="base-throughput" type="number" min="0.01" step="any" value="100"></label><label>多卡吞吐（样本/秒）<input id="multi-throughput" type="number" min="0.01" step="any" value="620"></label><label>GPU 数量<input id="gpu-count" type="number" min="1" max="100000" step="1" value="8"></label></div><div id="calc-result" aria-live="polite"></div></div>`;const calc=()=>{const a=Number($('#base-throughput').value),b=Number($('#multi-throughput').value),n=Number($('#gpu-count').value);$('#calc-result').innerHTML=(!Number.isFinite(a)||!Number.isFinite(b)||a<=0||b<=0||!Number.isInteger(n)||n<1||n>100000)?'<p class="calc-error">请输入正数吞吐和有效的整数 GPU 数量。</p>':`<div class="calc-output"><div><strong>${(b/a).toFixed(2)}×</strong><small>吞吐加速比</small></div><div><strong>${(b/a/n*100).toFixed(1)}%</strong><small>扩展效率</small></div></div>${b/a/n>1?'<p class="demo-caption">效率超过 100%，请检查比较口径；缓存和工作负载变化也可能带来超线性结果。</p>':''}`};document.querySelectorAll('.calc-fields input').forEach(i=>i.addEventListener('input',calc));calc()}};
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
 if(!panel||panel.firstElementChild)return;
 let position=0;
 const {queries}=attentionValidation.report.attention;
 panel.innerHTML=`<div class="interactive">
  <div class="segmented" role="group" aria-label="选择查询位置">${queries.map((_,i)=>`<button type="button" data-position="${i}">位置 ${i}</button>`).join('')}</div>
  <div class="attention-controls"><label><input type="checkbox" data-causal checked> 使用因果掩码</label><label><input type="checkbox" data-future> 把位置 3 的 V 改为 [999, −999]</label></div>
  <div class="attention-weights"></div>
  <p class="attention-output" aria-live="polite"></p>
 </div>`;
 const buttons=[...panel.querySelectorAll('[data-position]')];
 const causal=panel.querySelector('[data-causal]'),future=panel.querySelector('[data-future]');
 const weights=panel.querySelector('.attention-weights'),output=panel.querySelector('.attention-output');
 function update(){
  const useMask=causal.checked;
  const result=attentionExample(position,useMask,future.checked);
  buttons.forEach((button,i)=>{
   const selected=i===position;
   button.classList.toggle('active',selected);
   button.setAttribute('aria-pressed',String(selected));
  });
  weights.innerHTML=result.weights.map((weight,i)=>{
   const masked=useMask&&i>position;
   return `<div class="${masked?'masked':''}"><small>位置 ${i}</small><b>${(weight*100).toFixed(1)}%</b><span>${masked?'屏蔽':'参与加权'}</span></div>`;
  }).join('');
  output.textContent=`位置 ${position} 的输出向量 [${result.output.map(value=>value.toFixed(3)).join(', ').replaceAll('-','−')}]`;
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
 if(slo){slo.innerHTML=en?'<div class="interactive"><div class="demo-title">Error-Budget &amp; Burn-Rate Calculator <span>Single evaluation window · Sample traffic</span></div><div class="calc-fields"><label>Total Valid Events<input id="slo-total" type="number" min="0" step="1" value="1000"></label><label>Good Events<input id="slo-good" type="number" min="0" step="1" value="989"></label><label>SLO Target (%)<input id="slo-target" type="number" min="0.001" max="99.999" step="0.01" value="99"></label></div><div class="calc-result" aria-live="polite"></div></div>':'<div class="interactive"><div class="demo-title">错误预算计算器 <span>同一统计窗口 · 示例数据</span></div><div class="calc-fields"><label>总事件数<input id="slo-total" type="number" min="0" step="1" value="1000"></label><label>好事件数<input id="slo-good" type="number" min="0" step="1" value="989"></label><label>SLO目标（%）<input id="slo-target" type="number" min="0.001" max="99.999" step="0.01" value="99"></label></div><div class="calc-result" aria-live="polite"></div></div>';
 const calculate=()=>{const isEnNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');const raw=['slo-total','slo-good','slo-target'].map(id=>document.getElementById(id).value);const r=raw.some(x=>x.trim()==='')?{error:isEnNow?'Fill in all fields.':'请填写全部字段。'}:sloCalculation(...raw.map(Number));slo.querySelector('.calc-result').innerHTML=r.error?'<p class="calc-error">'+r.error+'</p>':r.empty?'<p class="demo-caption">'+(isEnNow?'No traffic: 0 total events cannot claim 100% reliability.':'无数据：总事件数为0，不能声称100%可靠。')+'</p>':`<div class="calc-output"><div><strong>${r.success.toFixed(2)}%</strong><small>${isEnNow?'Global Good-Event Ratio':'全局好事件比例'}</small></div><div><strong>${r.remaining.toFixed(2)}</strong><small>${isEnNow?'Remaining Bad-Event Budget':'剩余坏事件预算'}</small></div><div><strong>${r.burn.toFixed(2)}×</strong><small>${isEnNow?'Error-Budget Burn Rate':'预算消耗率'}</small></div></div>`};slo.querySelectorAll('input').forEach(i=>i.addEventListener('input',calculate));calculate();}
 const kv=document.getElementById('kv-demo');
 if(kv){const fields=en?[['layers','Layers',32],['heads','KV Heads',8],['dimension','Head Dim',128],['bytes','Bytes / Elem',2],['tokens','Tokens / Req',4096],['requests','Concurrent Reqs',16]]:[['layers','层数',32],['heads','KV头数',8],['dimension','头维度',128],['bytes','元素字节数',2],['tokens','每请求保留token',4096],['requests','并发请求',16]];kv.innerHTML='<div class="interactive"><div class="demo-title">'+(en?'Logical KV Cache Capacity Calculator <span>Excludes model weights, workspace &amp; paging metadata</span>':'KV逻辑容量计算器 <span>不含权重、工作区或分页开销</span>')+'</div><div class="calc-fields">'+fields.map(([id,label,value])=>`<label>${label}<input id="kv-${id}" type="number" min="1" max="1000000" step="1" value="${value}"></label>`).join('')+'</div><div class="calc-result" aria-live="polite"></div><p class="demo-caption">'+(en?'Standard causal KV cache across uniform layers without cross-request prefix sharing (unsharded logical total).':'常规稠密注意力、各层维度一致、无跨请求共享。结果是逻辑总量，不是多卡情况下的每卡实测。')+'</p></div>';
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
const plainChapterGuides={"linux-resource":{"subtitle":"整台服务器看着空荡荡，为什么用户的接口还是卡成慢动作？"},"virtual-memory-oom":{"subtitle":"宿主机明明还剩几十吉内存，为什么我的报表导出程序突然暴毙？"},"concurrency-pools":{"subtitle":"八个人同时抢最后一件库存，怎么既不卖超、又不把整家店堵死？"},"distributed-systems":{"subtitle":"付款转圈超时了，钱到底扣没扣？自动重试怎么保证不扣两次钱？"},"cloud-overview":{"subtitle":"自己电脑上跑得好好的程序，搬到云上给几万人用到底多了哪些门道？"},"cloud-compute":{"subtitle":"买云服务器到底该选2核还是4核？怎么算才既不卡死又不花冤枉钱？"},"vpc-network":{"subtitle":"服务明明跑着、网址也没敲错，为什么网络请求要么进不来、要么有去无回？"},"network-diagnosis":{"subtitle":"用户抱怨打开页面慢了半秒，怎么一眼抓出是网络卡还是后端慢？"},"tcp-event-loop":{"subtitle":"一台服务器同时连着几万部手机聊天，怎么只靠几个线程就忙得过来？"},"training-storage":{"subtitle":"云盘、共享文件夹和对象存储长得都像存文件的，到底该怎么选才不踩坑？"},"database-index-locks":{"subtitle":"明明给数据库建了索引，为什么查单和改单还是动不动卡上大半年？"},"cache-consistency":{"subtitle":"数据库明明已经改成“已发货”，为什么页面刷出来还是几分钟前的旧状态？"},"storage-recovery":{"subtitle":"新模型刚存了一半机器突然断电，重启后怎么保证读者绝不会读到半截废品？"},"mysql-recovery":{"subtitle":"转账刚提示成功数据库就突然断电，重启后钱怎么一分不少，误删表又怎么穿越回十分钟前？"},"mysql-replication":{"subtitle":"主库刚改完手机号从库却查不到，主从切换时又怎么严防两边同时乱写账？"},"container-runtime":{"subtitle":"容器里明明像一台独立小电脑，为什么宿主机上一眼就能看到它里面的裸奔进程？"},"kubernetes-basics":{"subtitle":"敲完部署命令明明提示成功了，为什么用户访问服务还是连不上？"},"k8s-workloads":{"subtitle":"线上服务白天要发新版本、半夜有节点要重启维护，怎么换血才能让用户毫无察觉？"},"scheduling-resources":{"subtitle":"集群里明明还有空机器，为什么新提交的容器一直卡在“等待分配”住不进去？"},"k8s-networking":{"subtitle":"容器天天销毁重建、地址天在变，前后端怎么稳稳找到彼此还不掉线？"},"k8s-storage":{"subtitle":"容器迁到别的机器上数据库文件怎么跟着走？怎么严防新旧两个容器把同一块盘写烂？"},"config-secrets":{"subtitle":"改了配置或密码，为什么线上程序还在用老的？带你看清配置生效的四道关卡与无感换钥匙。"},"k8s-autoscaling":{"subtitle":"流量翻倍开了自动扩容怎么还报错？算清副本公式、启动时差与下游承受力。"},"control-plane-consensus":{"subtitle":"集群大脑怎么保证断电不丢账、不精神分裂？零基础看懂多数派记账与版本号。"},"serverless-execution":{"subtitle":"不用管服务器的函数计算怎么还会重复扣款？讲透冷启动、自动重试与防重算账。"},"message-delivery":{"subtitle":"用了消息队列怎么还是丢单或重发？拆解寄件收据、签收回执与防丢铁律。"},"delivery":{"subtitle":"发个新版本怎么把老服务也搞崩了？讲透滚动发布、数据库兼容迁移与安全回退。"},"terraform-state":{"subtitle":"用代码管云资源怎么会把真机器误删了？理清代码图纸、状态账本与云端实物。"},"gitops-reconciliation":{"subtitle":"面板全绿怎么线上还是老代码或报错？看懂 Git 同步、容器健康与业务真生效的差距。"},"iam-security":{"subtitle":"权限报错就怒给超级管理员？讲透身份验票、最小权限推导与临时通行证。"},"elasticity":{"subtitle":"整点抢票为什么自动扩容永远慢半拍？算清扩容时延账、机房冗余与削峰保命符。"},"slo":{"subtitle":"99.9% 可用性到底允许错几单？用大白话算清服务目标、错误预算与告警烧钱速度。"},"observability":{"subtitle":"大盘全绿用户却喊卡？用白话讲透指标、日志与调用链怎么联手抓出慢请求真凶。"},"incident":{"subtitle":"接口突然飙到 560 毫秒，是数据库慢了还是连接被占着茅坑不拉屎？教你科学破案。"},"resilience":{"subtitle":"天天备份怎么真宕机还是恢复不了？讲透故障连坐、丢数容忍度与真刀真枪演练。"},"transformer-model":{"subtitle":"零基础掀开大模型黑盒：它其实是个超级输入法，只靠“给下一个词打分”就能对答如流。"},"tokenization-embedding":{"subtitle":"电脑又不认识汉字，怎么读懂“吃火锅”？手把手看懂切词编号、词向量与错位对答案。"},"attention-mechanics":{"subtitle":"猜“再来一盘肥___”时怎么知道回头看“火锅”？零公式看懂注意力 QKV、防偷看面罩与缓存。"},"transformer-block":{"subtitle":"光靠注意力开会还不够？揭秘大模型盖几十层高楼不塌方的三大支柱：消化室、直通车与稳压器。"},"position-encoding":{"subtitle":"“狗咬吕洞宾”和“吕洞宾咬狗”怎么分清？用钟表指针转角讲透位置编码与 RoPE。"},"autograd-training":{"subtitle":"刚出生满嘴胡话的模型怎么学会答对题？像老师批改选择题一样看懂算扣分、追责任与改参数。"},"gpu-execution":{"subtitle":"显卡不是一个超快大脑，而是一万名小学生分班做口算、搬草稿纸的流水线。"},"roofline-model":{"subtitle":"显卡慢到底是卡在口算慢还是搬书慢？一张屋顶图加两行除法就能当场破案。"},"flash-attention-io":{"subtitle":"长文本为什么会撑爆显存？在手边小桌板上边分块算边改比例尺，告别搬运巨型草稿纸。"},"tensor-parallel-math":{"subtitle":"单卡塞不下一层大矩阵怎么办？先竖切列再横切行，中间免拼接，算到最后只对一次总账！"},"operator-profiling":{"subtitle":"写算子既要跑得快，更要防溢出、防算歪、防量错表——从零走完算子开发与性能取证全流程。"},"gpu-cluster":{"subtitle":"从按下提交按钮到模型完成第一次参数更新，走完云上分布式训练台前幕后的全链路通关地图。"},"distributed-training":{"subtitle":"四种并行策略到底怎么选？看懂谁在撑显存、谁在算总账，告别分母算歪与策略瞎配。"},"gpu-memory":{"subtitle":"光权重才十四吉字节，一开训练八十吉字节显存就炸？五笔显存底账摆上桌一算便知。"},"ddp-code":{"subtitle":"逐行读懂工业级多卡训练源码：采样不撞车、累积关同步、跳步记真账、断电无缝续。"},"training-communication":{"subtitle":"多张显卡怎样隔着网线拉群对账？拆解通信契约、梯度分桶重叠与慢卡等待假象。"},"data-pipeline":{"subtitle":"别让几万块的顶级显卡饿着肚子等硬盘喂饭！把分片丢尾、短文打包与预取流水线一次理顺。"},"multinode-lab":{"subtitle":"从单机模拟一路打通两机四卡实战：环境怎么查、节点怎么连、成败怎么验、挂了怎么退。"},"checkpoint-recovery":{"subtitle":"存个文件不叫支持断点续训！用原子提交指针与全状态对齐，证明断电重来跟没断过一模一样。"},"training-performance":{"subtitle":"显卡利用率九十九就代表快吗？教你做公平扩展实验，从时间线揪出拖慢工期又烧钱的真凶。"},"training-platform":{"subtitle":"把训练脚本变成防扯皮、可追溯的云端流水线——看懂人工智能平台到底在替你管家什么。"},"gpu-scheduling":{"subtitle":"集群明明空着十几张卡，你的八卡任务为何还在排队？揭秘配额借用、拓扑形状与整组预留。"},"kubernetes-training":{"subtitle":"把多卡训练搬进容器编排系统：别把开两个孤立容器当成双机联训，理清作业模板与状态机。"},"model-serving":{"subtitle":"为什么大模型聊天总是憋半天才吐首字、后面却刷刷蹦？看懂预填充、逐字解码与键值缓存。"},"quantization-serving":{"subtitle":"把两字节小数塞进半字节整数格里，模型还不傻？手算比例尺、分组防极值与四比特打包。"},"inference-performance":{"subtitle":"别被一秒五十词的话术忽悠！统一首字延迟、蹦字间隔、开闭环压测与容量上线硬标尺。"},"ai-lifecycle":{"subtitle":"上线大模型不是扔一个权重文件就完事，而是把词表、配置与回退开关打包成整套出厂礼盒。"},"moe-routing":{"subtitle":"把大模型做成医院分诊台：家里养着八位专科主任，但每个词进来只挂最对口的两个专家号。"},"speculative-decoding":{"subtitle":"让嘴快的小实习生一口气先拟五个字草稿，再请老主编扫一眼批量拍板，速度翻倍且一字不差。"},"rl-post-training":{"subtitle":"从背范文升级到自己实战写考卷：四个模型大脑同堂会审，揭开强化学习后训练吃爆显存的秘密。"},"ppo-dpo-grpo":{"subtitle":"从小步限幅改动作、拿好坏范文直接对比，到同题连做四份卷自比高低，一次看懂三大强化算法。"},"rl-rollout-engine":{"subtitle":"强化训练七成时间卡在等模型写草稿，揭秘同一批显卡白天当考场、晚上当教室的调度术。"},"rl-verifier-sandbox":{"subtitle":"防住大模型为了骗高分“钻空子改考卷”，用铁面规则判题器、断网沙箱与工具掩码守住强化训练底线。"},"agent-runtime":{"subtitle":"大模型只是动嘴出主意的参谋，真正管钥匙、查权限、控步数与验结果的门卫叫运行时。"},"mcp-protocol":{"subtitle":"告别每接一个软件就重写一套胶水代码的苦日子，用统一的“智能体扩展坞标准”管理发现、进度与取消。"},"agent-security":{"subtitle":"严防外部文档夹带私货骗模型越权动手，用五道门禁、规范参数摘要与提交前重查守住权限底线。"},"agent-sandbox":{"subtitle":"智能体写出的陌生脚本就像来历不明的野生鞭炮，必须关进断网、限额、用完即毁的防爆玻璃房里点。"},"agent-recovery":{"subtitle":"最惊魂的一秒是“钱已划走、本地还没来得及记账就断电”，靠事前领号与事后查回执做到绝不重扣。"},"agent-memory":{"subtitle":"别把草稿纸、施工进度表和客户档案全塞进同一个书包，分清三种信息的寿命才不烧钱又不串台。"},"agent-evaluation":{"subtitle":"验收智能体别光听嘴上漂亮话，结果真伪、过程越权、违规拒绝与花销要同考。"},"durable-workflows":{"subtitle":"跑半小时的长任务中途挂机别重问大模型，顺着落盘录像带重放进度、凭新工牌交接班。"},"agent-retrieval":{"subtitle":"不让大模型张嘴瞎编，从双路搜资料、扣字数预算、进门重查权限与新版本，串起句句可查的证据链。"},"agent-observability":{"subtitle":"智能体变慢或账单暴涨不能靠瞎猜，给任务、重试和每次调用贴上串号，算清真实耗时与单次合格成本。"},"kairo-practice":{"subtitle":"把自家智能体正式接入业务平台前，用一份正常单、十份花式反例与铁面哨兵做一次全方位通关大考。"},"training-lab":{"subtitle":"亲手跑通双进程分布式训练与中途断电续跑，用逐项比对日志和三个故意犯错反例彻底吃透断点恢复。"},"cloud-service-lab":{"subtitle":"亲手给服务装上“活着没”和“能接客没”两根探针，在集群里完整演练平滑发新版、摘流量与秒级回退。"},"production-readiness":{"subtitle":"把云底座、模型推理与智能体串成闭环真链路，扛住容量精算、版本锁死与五个故障窗口评审。"},"cpu-cache-numa-cxl":{"subtitle":"核数翻了一倍、代码也没加锁，为什么多线程程序反而越跑越慢，大模型还总卡在“等内存送货”上？"},"tpu-npu-accelerators":{"subtitle":"同样是算大模型矩阵乘法，为什么 Google TPU 和专用 NPU 要把 GPU 的几千个灵活小工人改成一座“心脏搏动流水方阵”？"},"pcie-nvme-media":{"subtitle":"同样插满顶配固态盘和显卡，为什么别人喂数每秒 55 GB，你的机器却卡在 15 GB 还把硬盘提前写报废？"},"nvlink-rdma-fabric":{"subtitle":"把一万张顶级显卡连成一台超级电脑，为什么最怕跨机柜通信、交换机暂停风暴和一万张卡同时踩油门跳闸？"},"ai-data-curation-dedup":{"subtitle":"爬了几百太字节网页喂给大模型，为什么越训越爱车轱辘复读、线上真考还露馅？"},"ai-data-mixing-packing":{"subtitle":"语料明明洗得干干净净，为什么显卡一半算力在空转补零、拼在一起训还会串台胡说？"},"ai-synthetic-data":{"subtitle":"人类好题快被挖光了，怎样让大模型自己出题、自己刷题还不越学越傻？"},"ai-multimodal-flywheel":{"subtitle":"八张顶级显卡竟有四分之三时间在饿肚子等切菜？拆解异构流式喂数与自动进化的数据飞轮！"},"io-uring-ebpf":{"subtitle":"硬盘和网卡明明快到了几微秒，CPU 怎么全耗在“进出内核办事大厅排队盖章”上了？"},"lsm-columnar-storage":{"subtitle":"为什么交易库拼命往一块写、数仓却非要把一张表竖着劈成几十条细柳条分开存？"},"vector-hybrid-search":{"subtitle":"给企业装上知识库搜索：为什么纯向量常漏精确单号、多租户过滤会搜出空列表、百亿向量还会把内存吃破产？"},"firecracker-microvm":{"subtitle":"让一万个陌生人和大模型智能体在你的服务器上随便跑危险代码：怎么做到既有独立装甲车的隔离安全，又能眨眼间 9.5 毫秒变出一台新机器？"},"megascale-goodput":{"subtitle":"单台服务器半年才坏一次，为什么凑齐一万张显卡合训大模型，每过不到三小时就得全员趴窝一回？"},"llm-gateway-routing":{"subtitle":"后端明明扩到了十六台显卡推理服务器，为什么加了传统负载均衡器之后，首字响应反而慢了近七倍？"},"tool-gateway-discovery":{"subtitle":"给智能体一口气挂上四百把工具，为什么还没干活就烧掉十万词元、半路加个插件还让整场缓存全报废？"},"context-cache-compaction":{"subtitle":"智能体连跑五十轮修 Bug，为什么一行秒表代码能让账单翻八倍、切一段老记录还直接报 400 当场暴毙？"},"subagent-browser-harness":{"subtitle":"派六个子智能体分头干活，为什么一开场就烧掉五十万词元、删临时目录丢了半天代码、浏览器还被网页骗着谎报军情？"}};
const plainModuleGuides={"foundation":{"headline":"先别急着背云产品名词：不管系统多庞大，落到机器里永远绕不开这 4 件基本功","story":"很多同学一学分布式和云计算就头晕，其实是因为跳过了单机底层的常识：为什么 CPU 利用率只有 10% 接口却慢得像蜗牛？为什么机器明明还有空闲内存，程序却突然暴毙退出？八个人同时抢最后一件库存怎么防卖超？发出去的网络请求没收到回音，到底算成功还是失败？把这 4 章读通，后面学数据库、K8s 和大模型训练都会一通百通。","analogy":"把这一模块想成学开车前的“油门、刹车、后视镜与交通规则”——不管以后开家用轿车（Web 服务）还是重型卡车（大模型集群），底层脾气完全相通。"},"compute":{"headline":"把一台物理服务器切成几十个互不打扰的“独立单间”，流量来了还能自动加房间","story":"自己买服务器放机房，平时闲着白交电费，大促来了又瞬间卡死。云计算的核心魔法，就是用虚拟化技术把庞大的物理机房切成一个个随借随还的云主机，划清“云厂商保水电、你自己保门锁”的责任边界，并算清楚流量暴涨时加机器到底要等几分钟。","analogy":"就像从“自己买地盖房”变成“按天租用精装酒店公寓”：水电网和保安归物业管，但房间里保险柜密码和电器开关得你自己管好。"},"network":{"headline":"顺着一个网络包走完全程：从敲下网址，到穿过防火墙、连上后端再原路回家","story":"线上十次故障有五次卡在网络：明明代码没改，为什么突然连不上、或者偶发慢上三秒？本模块带你像寄快递一样跟踪网络包：怎么查通讯录拿 IP（DNS）、怎么在云上划私人大院（VPC）、保安亭怎么验放行条（安全组），以及单个线程怎么靠事件通知同时招待十万个连接。","analogy":"把云网络想成一座带门禁的现代产业园：有园区总大门（网关）、每栋楼的内部走廊（子网路由）、保安核验名单（安全组），去路通了还得保证回来的路也通。"},"cloud-data":{"headline":"代码重启可以重来，但账本丢一分钱都要命：数据怎么存得快、并发不打架、断电不丢账？","story":"真正让后端工程师半夜惊醒的永远是有状态的数据：硬盘分哪三种脾气？数据库几千万人查同一张表为什么加个目录（索引）就秒出？缓存和数据库一前一后怎么防止读到旧脏数据？服务器突然拔电源重启，MySQL 靠什么流水账本一分不差地把数据救回来？","analogy":"就像一家二十四小时营业的银行金库：既要给高频查询配前台速查本（缓存与索引），又要把每一笔存取款先写进防撕毁流水账（WAL 日志），主金库停电时副金库还得顶上且绝不双头乱记账。"},"native":{"headline":"当服务从 2 台变成 2000 台：Kubernetes 怎么像全自动店长一样替你排班、换人、接流量？","story":"机器少的时候还能手工登录重启，一旦有几百个微服务日夜发版，靠人盯早就乱套了。本模块先把容器剥开看清它其实就是“带独立视野和用电限额的普通进程”，再一步步看懂 Kubernetes 怎么靠“你只管提要求、店长 24 小时巡逻补差额”把发布、扩容、挂载硬盘和防脑裂管得井井有条。","analogy":"把 Kubernetes 想成连锁火锅店的总店长：你只需在白板上写“保持 5 个服务员在岗”，哪怕有人临时请假摔倒，店长也会自动招新人顶上，等新人系好围裙准备好再领顾客进门。"},"serverless":{"headline":"没人访问时一分钱不花，一有动静秒级拉起干活：按次计费的函数与消息队列怎么防丢防重？","story":"有些业务平时静悄悄、一到整点突然涌入十万条任务。按需唤醒的无服务器函数（Serverless）和异步消息队列就是为此而生的——但“冷锅热灶”的首次启动延迟怎么压？消费者处理太慢导致消息被派给两个人重做两遍怎么拦？遇到一条永远报错的坏消息怎么隔离？","analogy":"就像把“花月薪养专职司机”改成“有事才叫网约车 + 驿站代收柜”：省钱又省心，但必须贴好唯一快递单号防止同一个包裹被两位快递员重复派送。"},"cloud-delivery":{"headline":"告别半夜手抖敲命令改线上：把代码、服务器配置和回滚动作全部写进可追溯的图纸里","story":"线上事故头号杀手从来不是黑客，而是“自己人手改了一次配置没记下来”。本模块带你把软件打包成不可篡改的密封罐头，用代码图纸（Terraform）锁死云资源变更，让集群自动对齐 Git 仓库里的唯一标准答案（GitOps），哪怕发版翻车也能在十秒内无损退回上一版。","analogy":"就像现代化中央厨房配餐：严禁分店厨师凭感觉随便抓盐，所有配方、包装盒批号和换菜单步骤全部标准化，发现口味不对一秒撤换整批餐盒。"},"cloud-security":{"headline":"绝不把万能总钥匙塞在代码里：怎么给每个人和每个程序只发“刚好够干这一件事”的临时门卡？","story":"权限出事往往只需一处疏忽：一张写死在配置文件里的永久密钥泄露，或者两个客户的数据混在同一个桶里没拦住。这一章用最通俗的例子讲透“你是谁（认证）”与“你能碰哪张表（授权）”的分工、显式拒绝一票否决铁律，以及怎么让程序凭动态短效工牌安全互访。","analogy":"就像五星级酒店的刷卡电梯：客人房卡只能刷自己住的 8 楼且退房即失效，保洁卡只能进工具间——就算丢了一张卡，也绝不可能打开整栋楼的门。"},"cloud-capacity":{"headline":"流量翻三倍时为什么延迟会暴涨十倍？学会提前算清排队账、自动加减机器与多机房留余量","story":"很多团队以为服务器跑到 85% 利用率叫“物尽其用”，结果一个小浪头打过来全线排队雪崩！本模块不用复杂微积分，拿高速收费站排队的常识带你算清并发、吞吐与排队等待的关系，掌握自动扩缩容为什么赶不上突发尖峰，以及三机房容灾为什么日常最多只能用到六成水位。","analogy":"就像节假日高速公路收费站：车流到八成满时看似还顺畅，再多来两成车就会瞬间排起五公里长龙——留足应急车道（冗余头寸）不是浪费，而是保命钱。"},"sre":{"headline":"别等客户打电话骂上门才知道挂了：怎么定靠谱的目标、一分钟揪出慢在哪、断网也能稳住？","story":"没有任何系统能永远不出故障，高手拼的是“小毛病自动消化、大故障十五分钟止血”。这四章教你把模糊的“系统很稳”变成可计算的容错额度（SLO），串起指标、日志与全链路追踪快速破案，并亲手演练拔网线、断机房时怎样守住核心业务不崩盘。","analogy":"就像现代客机的黑匣子、仪表盘与双发冗余：不仅要在油量消耗异常过快时提前亮黄灯告警，平时还要在模拟舱里反复演练单侧发动机熄火怎么安全降落。"},"model-foundations":{"headline":"零基础拆开大模型黑盒：从“一句话怎么变成数字卡片”，一直读到显卡是怎么算矩阵乘法的","story":"别被铺天盖地的论文公式吓住！大模型底层翻来覆去只干三件事：把文字切成词块查出特征卡片、让前后的词互相转头对暗号抓重点（注意力机制）、再用大矩阵乘法提炼规律猜下一个词。读懂模型每一步的表格长宽高后，再顺藤摸瓜看懂 GPU 上万个小核心怎么分工、为什么搬运数据比算乘法更慢，以及 FlashAttention 怎么靠分块省显存。","analogy":"前半段像看懂“圆桌接龙猜词游戏”的规则账本，后半段像走进“一万名厨师同时切菜的超级后厨”——先算清手边切菜板（片上缓存）有多大，才不会让厨师全闲着等冷库搬菜。"},"training":{"headline":"把一张卡装不下的巨无霸模型送上百卡集群：算清每一字节显存、每一次多卡对账与断点续训","story":"训一个大模型就像指挥百人划龙舟：为什么光模型权重才 14GB，一开训就把 80GB 显卡撑爆（16倍参数显存账）？多张卡各算一部分题目后怎么凑齐总账（DDP 与集合通信）？单卡塞不下时怎么把模型拆成碎片分摊（FSDP）？跑了十天突然坏了一张显卡，怎么从最近的存档点一秒接上不白干？","analogy":"就像几十位工程师合修一部大百科全书：有人分章节审稿、有人管汇总勘误表、有人负责后台提前把下一页书稿递到手边，每写完一章还要立刻拍快照锁进保险柜防停电。"},"platform":{"headline":"从集群排队调度、极速吐字推理服务，一直走到大模型强化学习后训练（RLHF / GRPO）全栈","story":"模型训出来只是万里长征第一步：怎么在共享 GPU 集群里保证八张卡整整齐齐一起发车不互锁？线上几千人同时聊天时，怎么靠“显存草稿本分页（PagedAttention）”、权重量化与大小模型打配合把首字响应压到毫秒级？想让模型像人类一样深度思考解数学写代码，怎么搭起 PPO / GRPO 强化后训练、训推共卡切换与防刷分判题沙箱？","analogy":"如果说前两个模块是在造发动机，这一模块就是把发动机装进量产跑车并送上赛道特训：既要管好加油站排号、轮胎轻量化省油，还要配齐考场裁判让车手在实战试错中进化出顶尖驾驶技术。"},"agent":{"headline":"给聪明但偶尔犯迷糊的大模型套上“安全工程笼子”：让它真正稳妥地替你查库、跑代码、办业务","story":"聊天答错一句话最多重问一次，但让 AI 真去调支付接口、改生产数据库、跑脚本，错一次就是真金白银的事故！本模块从零教你搭一套靠谱的智能体底座：大模型只当参谋提建议，运行时当门卫验身份、用 MCP 标准插头接工具、关进断网沙箱跑代码、凭唯一回执单防断网重复扣款，并用真实结果自动打分验收。","analogy":"把大模型想成点子极多但没有财务印章的新人顾问，把 Agent 基础设施想成公司的门禁、审批流、收据联与质检部——既发挥顾问的聪明才智，又把越权和乱操作的风险锁死在铁笼里。"}};
const fullSectionRewrites={};
const chapterQuizzes={"linux-resource":[{"ans":1},{"ans":2}],"virtual-memory-oom":[{"ans":0},{"ans":2}],"concurrency-pools":[{"ans":1},{"ans":0}],"distributed-systems":[{"ans":2},{"ans":1}],"cloud-overview":[{"ans":0},{"ans":2}],"cloud-compute":[{"ans":1},{"ans":0}],"vpc-network":[{"ans":2},{"ans":1}],"network-diagnosis":[{"ans":0},{"ans":2}],"tcp-event-loop":[{"ans":1},{"ans":0}],"training-storage":[{"ans":2},{"ans":1}],"database-index-locks":[{"ans":0},{"ans":2}],"cache-consistency":[{"ans":1},{"ans":0}],"storage-recovery":[{"ans":2},{"ans":1}],"mysql-recovery":[{"ans":0},{"ans":2}],"mysql-replication":[{"ans":1},{"ans":0}],"container-runtime":[{"ans":2},{"ans":1}],"kubernetes-basics":[{"ans":0},{"ans":2}],"k8s-workloads":[{"ans":1},{"ans":0}],"scheduling-resources":[{"ans":2},{"ans":1}],"k8s-networking":[{"ans":0},{"ans":2}],"k8s-storage":[{"ans":1},{"ans":0}],"config-secrets":[{"ans":2},{"ans":1}],"k8s-autoscaling":[{"ans":0},{"ans":2}],"control-plane-consensus":[{"ans":1},{"ans":0}],"serverless-execution":[{"ans":2},{"ans":1}],"message-delivery":[{"ans":0},{"ans":2}],"delivery":[{"ans":1},{"ans":0}],"terraform-state":[{"ans":2},{"ans":1}],"gitops-reconciliation":[{"ans":0},{"ans":2}],"iam-security":[{"ans":1},{"ans":0}],"elasticity":[{"ans":2},{"ans":1}],"slo":[{"ans":0},{"ans":2}],"observability":[{"ans":1},{"ans":0}],"incident":[{"ans":2},{"ans":1}],"resilience":[{"ans":0},{"ans":2}],"transformer-model":[{"ans":1},{"ans":0}],"tokenization-embedding":[{"ans":2},{"ans":1}],"attention-mechanics":[{"ans":0},{"ans":2}],"transformer-block":[{"ans":1},{"ans":0}],"position-encoding":[{"ans":2},{"ans":1}],"autograd-training":[{"ans":0},{"ans":2}],"gpu-execution":[{"ans":1},{"ans":2}],"roofline-model":[{"ans":0},{"ans":2}],"flash-attention-io":[{"ans":0},{"ans":1}],"tensor-parallel-math":[{"ans":2},{"ans":1}],"operator-profiling":[{"ans":0},{"ans":2}],"gpu-cluster":[{"ans":0},{"ans":1}],"distributed-training":[{"ans":2},{"ans":1}],"gpu-memory":[{"ans":0},{"ans":2}],"ddp-code":[{"ans":1},{"ans":0}],"training-communication":[{"ans":2},{"ans":1}],"data-pipeline":[{"ans":0},{"ans":2}],"multinode-lab":[{"ans":0},{"ans":1}],"checkpoint-recovery":[{"ans":2},{"ans":1}],"training-performance":[{"ans":0},{"ans":2}],"training-platform":[{"ans":1},{"ans":0}],"gpu-scheduling":[{"ans":2},{"ans":1}],"kubernetes-training":[{"ans":0},{"ans":2}],"model-serving":[{"ans":1},{"ans":0}],"quantization-serving":[{"ans":2},{"ans":1}],"inference-performance":[{"ans":0},{"ans":2}],"ai-lifecycle":[{"ans":1},{"ans":0}],"moe-routing":[{"ans":2},{"ans":1}],"speculative-decoding":[{"ans":0},{"ans":2}],"rl-post-training":[{"ans":1},{"ans":0}],"ppo-dpo-grpo":[{"ans":2},{"ans":1}],"rl-rollout-engine":[{"ans":0},{"ans":2}],"rl-verifier-sandbox":[{"ans":1},{"ans":0}],"agent-runtime":[{"ans":2},{"ans":1},{"ans":0}],"mcp-protocol":[{"ans":0},{"ans":2},{"ans":0}],"agent-security":[{"ans":1},{"ans":0},{"ans":0}],"agent-sandbox":[{"ans":2},{"ans":1},{"ans":0}],"agent-recovery":[{"ans":0},{"ans":2},{"ans":0}],"agent-memory":[{"ans":1},{"ans":0},{"ans":0}],"agent-evaluation":[{"ans":2},{"ans":1},{"ans":0}],"durable-workflows":[{"ans":0},{"ans":2},{"ans":0}],"agent-retrieval":[{"ans":1},{"ans":0},{"ans":0}],"agent-observability":[{"ans":2},{"ans":1},{"ans":0}],"kairo-practice":[{"ans":0},{"ans":2},{"ans":0}],"training-lab":[{"ans":1},{"ans":0}],"cloud-service-lab":[{"ans":2},{"ans":1}],"production-readiness":[{"ans":0},{"ans":2}],"cpu-cache-numa-cxl":[{"ans":1},{"ans":2}],"tpu-npu-accelerators":[{"ans":1},{"ans":2}],"pcie-nvme-media":[{"ans":0},{"ans":2}],"nvlink-rdma-fabric":[{"ans":0},{"ans":1}],"ai-data-curation-dedup":[{"ans":0},{"ans":1}],"ai-data-mixing-packing":[{"ans":0},{"ans":1}],"ai-synthetic-data":[{"ans":1},{"ans":2}],"ai-multimodal-flywheel":[{"ans":2},{"ans":1}],"io-uring-ebpf":[{"ans":1},{"ans":1},{"ans":1}],"lsm-columnar-storage":[{"ans":1},{"ans":0},{"ans":2}],"vector-hybrid-search":[{"ans":0},{"ans":1}],"firecracker-microvm":[{"ans":0},{"ans":0}],"megascale-goodput":[{"ans":1},{"ans":1}],"llm-gateway-routing":[{"ans":1},{"ans":2}],"tool-gateway-discovery":[{"ans":0},{"ans":2},{"ans":1}],"context-cache-compaction":[{"ans":1},{"ans":0}],"subagent-browser-harness":[{"ans":1},{"ans":1}]};
const interviewBankData={questions:[],workshopGuides:{}};
const plainDiagramGuides={};
const conceptGenealogyCards={"linux-resource":{"concept":"容器 CPU 配额节流与等待定位"},"virtual-memory-oom":{"concept":"虚拟内存按需缺页与组内存边界"},"concurrency-pools":{"concept":"有界线程池、临界区与背压控制"},"distributed-systems":{"concept":"超时未知态、退避重试与幂等键"},"cloud-overview":{"concept":"云责任共担模型与控制数据面分离"},"cloud-compute":{"concept":"虚拟化规格模型与多维容量预算"},"vpc-network":{"concept":"私有网段路由与对称回包路径"},"network-diagnosis":{"concept":"TCP 阶段时序拆解与单变量排障"},"tcp-event-loop":{"concept":"非阻塞字节流解帧与事件循环"},"training-storage":{"concept":"三大云存储形态与分片吞吐预算"},"database-index-locks":{"concept":"复合覆盖索引与短事务行锁控制"},"cache-consistency":{"concept":"旁路缓存版本水位与单飞防击穿"},"storage-recovery":{"concept":"不可变版本清单与原子指针切换"},"mysql-recovery":{"concept":"WAL 两阶段提交与按点增量重放"},"mysql-replication":{"concept":"多版本读视图与主从防脑裂切换"},"container-runtime":{"concept":"分层镜像、名字空间与资源组隔离"},"kubernetes-basics":{"concept":"声明式对象与持续调谐控制循环"},"k8s-workloads":{"concept":"滚动替换预算与中断保护契约"},"scheduling-resources":{"concept":"资源账本可行性过滤与拓扑调度"},"k8s-networking":{"concept":"服务虚拟寻址与容器转发回包"},"k8s-storage":{"concept":"声明式持久卷延迟绑定与写入隔离"},"config-secrets":{"concept":"配置原子热更新与双活密钥轮换"},"k8s-autoscaling":{"concept":"双层弹性伸缩闭环与下游容量护栏"},"control-plane-consensus":{"concept":"多数派共识提交与单调版本监听"},"serverless-execution":{"concept":"按需微实例复用与至少一次幂等"},"message-delivery":{"concept":"端到端确认闭环与落库后再签收"},"delivery":{"concept":"不可变制品与扩缩三步兼容迁移"},"terraform-state":{"concept":"云资源三方对账、状态锁与防漂移"},"gitops-reconciliation":{"concept":"仓库拉取持续调谐与真生效验证"},"iam-security":{"concept":"工作负载短期身份委托与最小权限"},"elasticity":{"concept":"故障域冗余、扩容时延账与准入削峰"},"slo":{"concept":"用户体验指标、错误预算与燃烧率"},"observability":{"concept":"指标定界、高基数管控与调用链追踪"},"incident":{"concept":"竞争假设检验与排队等待分段破案"},"resilience":{"concept":"故障域解耦与双指标混沌恢复演练"},"transformer-model":{"concept":"自回归下一词预测与并行解码器"},"tokenization-embedding":{"concept":"字节级子词切分、嵌入与错位对齐"},"attention-mechanics":{"concept":"缩放点积多头注意力与键值缓存"},"transformer-block":{"concept":"前置归一化、残差流与门控前馈"},"position-encoding":{"concept":"旋转位置编码与多频相对位移点积"},"autograd-training":{"concept":"数值稳定交叉熵与反向传播归约"},"gpu-execution":{"concept":"SIMT 线程块与合并访存"},"roofline-model":{"concept":"算术强度与屋顶瓶颈模型"},"flash-attention-io":{"concept":"分块注意力与在线归一化"},"tensor-parallel-math":{"concept":"行列配对张量与流水并行"},"operator-profiling":{"concept":"算子数值稳定与性能取证"},"gpu-cluster":{"concept":"分布式训练全链路协调"},"distributed-training":{"concept":"多维并行切分与全局等价"},"gpu-memory":{"concept":"显存五笔底账与混合精度"},"ddp-code":{"concept":"确定性 DDP 同步与续训"},"training-communication":{"concept":"梯度分桶重叠与通信排障"},"data-pipeline":{"concept":"样本紧凑打包与异步预取"},"multinode-lab":{"concept":"多机动态会合与对账验收"},"checkpoint-recovery":{"concept":"全状态快照与原子提交点"},"training-performance":{"concept":"公平扩展口径与关键路径"},"training-platform":{"concept":"不可变契约与终态仲裁"},"gpu-scheduling":{"concept":"整组原子预留与拓扑调度"},"kubernetes-training":{"concept":"容器化多卡作业协同编排"},"model-serving":{"concept":"两阶段推理与分页 KV 缓存"},"quantization-serving":{"concept":"分组尺度校准与低比特量化"},"inference-performance":{"concept":"首字与逐字时延开环压测"},"ai-lifecycle":{"concept":"不可变模型束与灰度回退"},"moe-routing":{"concept":"稀疏门控路由与容量均衡"},"speculative-decoding":{"concept":"草稿批量验证无损推测解码"},"rl-post-training":{"concept":"四模型协同强化后训练"},"ppo-dpo-grpo":{"concept":"概率比裁剪与组内相对优势"},"rl-rollout-engine":{"concept":"训推共卡切换与权重热同步"},"rl-verifier-sandbox":{"concept":"可验证规则判题与防作弊沙箱"},"agent-runtime":{"concept":"受控工具循环与真实结果验证"},"mcp-protocol":{"concept":"标准化模型上下文协议契约"},"agent-security":{"concept":"参数意图绑定与提交前复核"},"agent-sandbox":{"concept":"零信任隔离沙箱与代际回收"},"agent-recovery":{"concept":"事前持久意图与幂等回执对账"},"agent-memory":{"concept":"上下文与状态记忆三层分治"},"agent-evaluation":{"concept":"产物轨迹与安全拒绝联合验收"},"durable-workflows":{"concept":"事件确定性重放与代际接管"},"agent-retrieval":{"concept":"混合检索融合与权限版本复核"},"agent-observability":{"concept":"全链路任务追踪与合格成本归因"},"kairo-practice":{"concept":"故障反例矩阵与独立哨兵验收"},"training-lab":{"concept":"双进程断点续训与反例对账"},"cloud-service-lab":{"concept":"双探针流量摘挂与无感发布"},"production-readiness":{"concept":"云智一体全栈闭环上线评审"},"cpu-cache-numa-cxl":{"concept":"缓存一致性、NUMA 拓扑与分层内存墙"},"tpu-npu-accelerators":{"concept":"SIMT 线程束、脉动阵列与静态编译边界"},"pcie-nvme-media":{"concept":"PCIe 拓扑亲和、P2P 零拷贝与闪存介质感知存储栈"},"nvlink-rdma-fabric":{"concept":"铜光协同超节点、RDMA 无阻塞胖树与百千瓦液冷算力基础设施"},"ai-data-curation-dedup":{"concept":"高保真语料抽取、亚线性近似去重与净室防污染"},"ai-data-mixing-packing":{"concept":"AI 原生列存、无损装箱隔离掩码与退火课程配比"},"ai-synthetic-data":{"concept":"防坍缩合成数据演化与沙箱执行拒绝采样"},"ai-multimodal-flywheel":{"concept":"异构流式多模态喂数管线与生产难例飞轮"},"io-uring-ebpf":{"concept":"共享双环异步完成队列与可验证内核直通数据面"},"lsm-columnar-storage":{"concept":"LSM-Tree 异地顺序归并与 PAX 分块列式压缩编码"},"vector-hybrid-search":{"concept":"分层小世界图、乘积量化压缩与无量纲多租户混合检索"},"firecracker-microvm":{"concept":"极简硬件微虚拟机、按需缺页快照克隆与最小特权纵深沙箱"},"megascale-goodput":{"concept":"超大规模训练有效算力（Goodput）、两阶段异步快照与在线自愈体系"},"llm-gateway-routing":{"concept":"有状态大模型推理网关、负载有界前缀亲和与流式配额容灾控制面"},"tool-gateway-discovery":{"concept":"固定双元工具发现网关、读写并发栅栏与带外凭据代理"},"context-cache-compaction":{"concept":"三温区只追加前缀布局、大输出落盘句柄与成对迟滞压缩"},"subagent-browser-harness":{"concept":"窄契约反应式子智能体编排、工作树双空守卫与带外事实核验"}};
const infraChapterPackManifest={"hashes":{"linux-resource":"17fe407cc53b","virtual-memory-oom":"515d2c55fefa","concurrency-pools":"87fa5b8d28f2","distributed-systems":"9fdb48a9dd1a","cpu-cache-numa-cxl":"4fe3b3433533","cloud-overview":"8c2a3dd14f07","cloud-compute":"5e8997da3c0f","pcie-nvme-media":"870693dcb2a5","firecracker-microvm":"9175adf1a29a","vpc-network":"9c2d8a2a3d95","network-diagnosis":"bfb9c770e11f","tcp-event-loop":"25ec6a7bd874","nvlink-rdma-fabric":"892bab4d1f6c","io-uring-ebpf":"4663095f2913","training-storage":"fb9606846a53","database-index-locks":"200ab5f1c3fd","cache-consistency":"e0e19fc30bf5","storage-recovery":"e9ed89d36356","mysql-recovery":"b09f7f1cc553","mysql-replication":"38090773ef67","lsm-columnar-storage":"3dcc918850fe","vector-hybrid-search":"907dcb070a1c","container-runtime":"6dfa39d3f1a8","kubernetes-basics":"e746a50d1fc8","k8s-workloads":"8c8f9196eff1","scheduling-resources":"634d46d33bb0","k8s-networking":"65ec608627e8","k8s-storage":"a7fcefc6b84f","config-secrets":"10b1859cba4c","k8s-autoscaling":"01e7226f0aa7","control-plane-consensus":"45156be97b0d","serverless-execution":"cf11ec2e0b33","message-delivery":"6cedfa9a52f7","delivery":"a98c08a8786a","terraform-state":"b228c6efbdba","gitops-reconciliation":"57eccd8d07aa","iam-security":"3b58f83a00c7","elasticity":"462528fec85d","slo":"ec32a1cadd24","observability":"e07cb0510268","incident":"79416871aceb","resilience":"15cae6c8fa5b","transformer-model":"e7d0339739a2","tokenization-embedding":"1df66b8e2162","attention-mechanics":"d1f62e0cf3bc","transformer-block":"6757159efe0c","position-encoding":"4f58331f0491","autograd-training":"c53522832787","gpu-execution":"4527a207e727","roofline-model":"f8edb2758452","flash-attention-io":"94fe71a7f975","tensor-parallel-math":"a7a94312ae15","operator-profiling":"2f932d962649","tpu-npu-accelerators":"4cbaa3a7a11b","gpu-cluster":"1054833044b8","distributed-training":"07b4665e21f3","gpu-memory":"3c641feba0f5","ddp-code":"c10b6892f1c1","training-communication":"5855b7c5d9d9","data-pipeline":"d500e8fbf750","multinode-lab":"a49da1d85ce9","checkpoint-recovery":"e7f1d466ce64","training-performance":"8f7dafb76d46","megascale-goodput":"05285fbcfbca","training-platform":"be19301bd19f","gpu-scheduling":"fe8167e9f479","kubernetes-training":"3db7132bbec8","model-serving":"0090c7bc877e","quantization-serving":"0fdcda9bddb6","inference-performance":"c9b6d3f9ceb7","ai-lifecycle":"03120c4ffc8d","moe-routing":"9ff7c342cbdb","speculative-decoding":"990de159b5c3","rl-post-training":"2785676c1cdf","ppo-dpo-grpo":"00cbfa9ed53c","rl-rollout-engine":"048e9a85e9cb","rl-verifier-sandbox":"6457d92761ac","ai-data-curation-dedup":"a8fbe9f8eab2","ai-data-mixing-packing":"9c012a64d52f","ai-synthetic-data":"2f6b3fed13cd","ai-multimodal-flywheel":"40411e644d12","llm-gateway-routing":"6f167f8d77da","agent-runtime":"739b3d468384","mcp-protocol":"ff3d775b2fe0","agent-security":"27d7d29075cb","agent-sandbox":"584f40eea487","agent-recovery":"3529acbaf83f","agent-memory":"8aac13e713e8","agent-evaluation":"083bbb3d0971","durable-workflows":"ab3dbeefa440","agent-retrieval":"4b76aa99ffef","agent-observability":"5713e29e38a5","kairo-practice":"f5f8d39422f1","tool-gateway-discovery":"69fd0b03a78c","context-cache-compaction":"36e3ed1f6232","subagent-browser-harness":"ee29d0ac4fe4","training-lab":"0c4a3aef4eed","cloud-service-lab":"2f40f62ca064","production-readiness":"4c9fb2e3e9e5"},"enHash":"9fb175fdfaad","enUiHash":"e74a90d0d809","ivHash":"cc541506d53b","ivCount":98,"briefs":{"linux-resource":["Processes, Threads & CPU Accounting","Processes, Threads, and Resource Accounting: Why Idle Hosts Run Slow","Decomposing tail latency into on-CPU execution versus off-CPU waiting across Linux schedulers, cgroup CFS quotas, and blocking I/O boundaries."],"virtual-memory-oom":["Virtual Memory & Container OOM","Virtual Memory and OOM Kills: Why Export Jobs Get Terminated","Tracing virtual address reservations, demand paging, page cache accounting, and cgroup memory watermarks to prevent sudden container OOM kills."],"concurrency-pools":["Concurrency, Locks & Thread Pools","Concurrency, Thread Pools, and Overload Control: Locks, Queuing, and Capacity","Distinguishing concurrency from parallelism, shrinking critical sections, sizing pools via Little's Law, and enforcing bounded queues with backpressure."],"distributed-systems":["Timeouts, Retries & Idempotency","Timeouts, Retries, and Idempotency: Taming the Unknown Outcome","Bounding retry amplification, propagating end-to-end deadlines, jittering exponential backoff, and enforcing authoritative idempotency keys."],"cpu-cache-numa-cxl":["CPU Caches, NUMA & HBM/CXL","Silicon Pipelines and the Memory Wall: Caches, NUMA, HBM, and CXL","Quantifying superscalar out-of-order stalls, 64-byte MESI false sharing, hugepage TLB reach, dual-socket NUMA hops, and DDR5/HBM3e/CXL memory tiers."],"cloud-overview":["Cloud Service Models & Planes","Cloud Architecture Fundamentals: Service Models, Control Planes, and Responsibility Boundaries","Mapping end-to-end request hops, separating data planes from control planes, and defining failure and ownership boundaries across IaaS, PaaS, and AI runtimes."],"cloud-compute":["Virtualization, vCPUs & Capacity","Cloud Compute Capacity: Virtualization, Instance Sizing, and Throughput Budgets","Modeling bare metal, VMs, and containers while converting CPU-seconds, tail payload distributions, memory footprints, and open-loop load tests into verifiable sizing."],"pcie-nvme-media":["PCIe Topologies, P2P DMA & NVMe","System Interconnects and Flash Media: PCIe Topologies, P2P DMA, and NVMe SSD Internals","Dissecting PCIe Root Complexes, BAR-mapped Peer-to-Peer DMA, lockless NVMe queue pairs, NAND program/erase asymmetry, and FTL write amplification."],"firecracker-microvm":["Firecracker MicroVMs & Snapshot Clone","Secure MicroVMs & Sub-10ms Sandbox Infrastructure: Firecracker, KVM EPT, and Snapshot Cloning","Hardware-enforced multi-tenant isolation, minimalist virtio-mmio VMM design, lazy UFFD demand restore, and PRNG entropy re-seeding"],"vpc-network":["VPC Routing, NAT & Security","Cloud Virtual Networking: DNS, Routing, Security Controls, and Return Paths","Tracing forward and reverse packet paths across DNS TTL caches, VPC route tables, stateful security groups, stateless NACLs, NAT gateways, and L7 ingress proxies."],"network-diagnosis":["TCP Wire Timing & TTFB Triage","Network Latency Diagnosis: Connections, Time-to-First-Byte, and Wire Timing","Separating TCP byte-stream delivery from application message framing and pinpointing latency across six phase timestamps from DNS to payload drain."],"tcp-event-loop":["TCP Streams & epoll Event Loops","TCP Byte Streams and Event Loops: Non-Blocking Sockets to Linux epoll","Connecting TCP sequence accounting, length-prefixed framing, half-close semantics, socket backpressure, and Level/Edge-Triggered epoll state machines."],"nvlink-rdma-fabric":["NVLink, RDMA Clos & Liquid Cooling","AI Supernode Interconnects: NVLink Backplanes, IB/RoCE Fat-Trees, and Liquid Cooling","Co-designing rack-scale NVLink copper fabrics, rail-optimized 3-tier Clos RDMA networks, ECN/PFC lossless flow control, and 126 kW liquid-cooled power envelopes."],"io-uring-ebpf":["io_uring Async I/O & eBPF Dataplane","Asynchronous I/O & Programmable Kernel Dataplanes: io_uring Dual Rings and eBPF Acceleration","Amortizing KPTI syscall taxes with shared lockless SQ/CQ rings, pinned DMA buffers, verified eBPF bytecode, XDP, and sockmap socket splicing"],"training-storage":["Block, File & Object Storage","Cloud Storage Paradigms: Block, File, Object, and AI Data Pipelines","Contrasting block LBAs, POSIX filesystems, and immutable HTTP object stores while engineering high-throughput sharded pipelines that keep accelerators fed."],"database-index-locks":["B+Tree Indexes, MVCC & Row Locks","Relational Database Access: B+Tree Indexes, MVCC Snapshots, and Lock Contention","Separating bad execution plans from row-lock convoys via composite B+Tree leftmost prefixes, covering indexes, selectivity math, and MVCC transaction isolation."],"cache-consistency":["Cache Consistency & Stampede Defense","Cache Consistency and Stampede Defense: Why Stale Values Resurface","Preventing stale cache-aside backfills, coordinating outbox/CDC invalidations with monotonic version fencing, and bounding origin load with singleflight coalescing."],"storage-recovery":["Atomic Manifests & Recovery","Atomic Storage Publication and Recovery: Versions, Commit Pointers, and Checksums","Decoupling slow multi-file payload writes from atomic manifest pointer swaps, CAS fencing competing writers, and verifying end-to-end consumer recovery."],"mysql-recovery":["MySQL Undo, Redo & PITR","MySQL Crash and Point-in-Time Recovery: Undo, Redo, and Two-Phase Binlog","Unifying InnoDB Write-Ahead Logging, undo rollback, XA two-phase redo/binlog commit, physical backup coordinates, and exact-boundary Point-in-Time Recovery."],"mysql-replication":["MySQL MVCC, GTIDs & Failover","MySQL Replication and Failover: MVCC Read Views, GTIDs, and Split-Brain Prevention","Separating local MVCC snapshot visibility from asynchronous replica lag, tracking transaction sets via GTIDs, and fencing old primaries during switchover."],"lsm-columnar-storage":["LSM-Tree Compaction & Columnar Engine","Dual Paradigms of Storage Engines: LSM-Tree Log-Structured Compaction & Parquet Columnar Encoding","Navigating the RUM conjecture from sequential WAL/MemTable ingestion and Bloom-pruned Leveled Compaction to PAX columnar projection, RLE/Dictionary encoding, and vectorized HTAP"],"vector-hybrid-search":["HNSW, IVF-PQ & Hybrid RRF Search","Vector Search Engines & Multi-Tenant Hybrid Retrieval: HNSW, IVF-PQ, and Reciprocal Rank Fusion","Memory-bandwidth trade-offs in high-dimensional ANN indexing, inline bitmap pre-filtering, and calibration-free hybrid ranking"],"container-runtime":["OverlayFS, Namespaces & Cgroups","Linux Container Internals: OverlayFS, Namespaces, Cgroups, and PID 1 Signals","Demystifying containers as standard Linux host processes governed by OverlayFS copy-on-write mounts, namespace views, cgroup v2 budgets, and PID 1 signal semantics."],"kubernetes-basics":["K8s Control Plane & Reconciliation","Kubernetes Control Plane Architecture: Declarative Objects, Reconciliation, and Pod Lifecycles","Tracing level-triggered controller loops from `kubectl apply` and `etcd` persistence through scheduling, `kubelet` probes, `EndpointSlices`, and parallel teardown."],"k8s-workloads":["Workloads, Rollouts & PDBs","Kubernetes Workloads: Rollout Budgets, Disruption Guards, and Graceful Draining","Governing stateless and stateful lifecycles via ReplicaSet surge/unavailability math, probe thresholds, PodDisruptionBudgets, and zero-drop teardown."],"scheduling-resources":["K8s Scheduling, QoS & Topology","Kubernetes Scheduling and QoS: Resource Requests, Topology Spread, and Preemption","Tracing Pod admission quotas, `requests` versus `limits` accounting, two-phase Filter/Score node placement, affinity/taint rules, and priority preemption."],"k8s-networking":["K8s CNI, Services & NetworkPolicy","Kubernetes Networking: CNI Pod Fabrics, Service VIPs, Conntrack, and Ingress","Tracing Pod-to-Pod packets across CNI interfaces, CoreDNS `ndots` lookups, `kube-proxy` IPVS/eBPF DNAT, SNAT source preservation, NetworkPolicies, and L7 Ingress."],"k8s-storage":["K8s PVCs, CSI Topology & Snapshots","Kubernetes Stateful Storage: CSI Provisioning, Topology Binding, and Volume Recovery","Connecting PersistentVolumeClaims, `WaitForFirstConsumer` zone topology, `RWO` multi-attach fencing, online CSI expansion, and crash-consistent `VolumeSnapshots`."],"config-secrets":["Configs, Secrets & Key Rotation","Configuration and Secret Rollouts: Atomic Snapshots, Blast Radius, and Rotation","Governing ConfigMap and Secret propagation paths, symlink atomic reloads, canary blast-radius limits, KMS encryption, and dual-valid credential rotation."],"k8s-autoscaling":["K8s HPA, Lag & Queue Budgets","Kubernetes Elasticity: HPA Control Math, Scale-Up Lag, and Downstream Budgets","Auditing HorizontalPodAutoscaler ratio math, `requests` denominator pitfalls, missing-metric conservatism, cold-start capacity gaps, and downstream DB caps."],"control-plane-consensus":["etcd Raft, Revisions & Watches","Control-Plane Consensus Storage: Raft Quorums, MVCC Revisions, Watches, and Recovery","Tracing Raft majority log commits, global monotonic MVCC `revisions`, `List-then-Watch` bookmark consistency, lease TTL limits, and authoritative snapshot recovery."],"serverless-execution":["Serverless Runtimes, Retries & Cost","Serverless and Event-Driven Runtimes: Cold Starts, At-Least-Once Triggers, and Cost Math","Separating synchronous, asynchronous, and poll-based retry semantics while mastering microVM warm reuse, visibility-timeout races, partial batch failures, and GB-second billing."],"message-delivery":["Message Brokers, ACKs & Prefetch","Message Brokers and Delivery Guarantees: Publisher Confirms, Consumer ACKs, and Prefetch","Tracing end-to-end durability across RabbitMQ/broker publisher confirms, persistent queues, `basic.qos` prefetch windows, manual post-commit ACKs, and idempotent consumers."],"delivery":["Safe Delivery, Schema Migration & Rollback","Platform Delivery and Safe Rollbacks: Expand-Contract Migrations, Canaries, and Contracts","Orchestrating zero-downtime releases across immutable artifacts, mixed-version `v1 + v2` fleets, Expand-and-Contract schema migrations, canary gates, and rollback invariants."],"terraform-state":["Terraform State and Drift","Terraform State and Drift: Configuration, Locking, Refresh, and Resource Ownership","Trace declarative HCL through provider plans, state locks, and live cloud APIs to prevent split-brain mutations and silent infrastructure drift."],"gitops-reconciliation":["GitOps Control Loop","GitOps Reconciliation: From Git Desired State to Cluster Processes and Traffic","Connect Git commits, controller sync loops, Kubernetes API objects, and live process behavior to distinguish green control-plane badges from real service health."],"iam-security":["IAM & Least Privilege","Identity and Least Privilege: Workload Principals, Delegation, and Policy Evaluation","Build verifiable workload identity chains from cryptographic attestation to policy evaluation, short-lived credential rotation, and side-effect-free authorization audits."],"elasticity":["Capacity & Elasticity Timing","Capacity and Elasticity: Failure Domains, Scale-Out Critical Paths, and Queueing","Model autoscaling reaction lag, AZ failure domains, and bounded request queues together so flash traffic spikes survive the cold-start capacity gap."],"slo":["SLIs, SLOs, and Error Budgets","Reliability Engineering Targets: SLIs, SLOs, Error Budgets, and Burn-Rate Alerting","Define user-centric good-event ratios, request-weighted global availability, and multi-window burn-rate alerts that turn reliability targets into concrete release decisions."],"observability":["Metrics, Logs, and Traces","Observability Engineering: Scoping with Metrics, Explaining Causality with Logs and Traces","Combine RED/USE metrics, native histograms, bounded label cardinality, and W3C distributed traces to isolate tail-latency anomalies without breaking telemetry pipelines."],"incident":["Systematic Incident Diagnosis","Incident Diagnosis: Impact Accounting, Competing Hypotheses, and Latency Decomposition","Separate slow SQL execution from connection-pool queueing across a 1,000-request workload using falsifiable probes, per-stage stopwatch budgets, and controlled replay."],"resilience":["Disaster Recovery, RPO & RTO","Recovery Engineering: Failure Domains, RPO/RTO Critical Paths, and Verification Drills","Define recovery targets across coupled data stores, compute RPO and RTO budgets, fence stale writers, and prove backup viability through end-to-end consumer drills."],"transformer-model":["Transformer End-to-End","Transformer Architecture End-to-End: Tensor Shapes, Parameter Ledgers, and Autoregressive Decoding","Trace next-token prediction from token IDs through decoder layers to vocabulary logits while auditing exact tensor shapes, parameter counts, and prefill-versus-decode execution timelines."],"tokenization-embedding":["Tokenization & Embeddings","Tokenization, Vocabulary, and Embeddings: Subwords, Shifted Labels, and Loss Denominators","Walk raw UTF-8 text through BPE subword vocabularies, embedding lookups, shifted causal targets, padding masks, and scatter-add embedding gradients."],"attention-mechanics":["Attention, KV Cache & GQA","Scaled Dot-Product Attention: QKV Projections, Masking Coordinates, KV Cache, and GQA","Derive scaled dot-product attention, multi-head subspace splits, incremental KV caching, and Grouped-Query Attention from exact tensor shapes and HBM byte ledgers."],"transformer-block":["Decoder Block, RMSNorm & SwiGLU","The Decoder Block: Pre-Norm Residuals, RMSNorm, SwiGLU Feed-Forward Networks, and State Accounting","Dissect Pre-Norm residual highways, LayerNorm versus RMSNorm statistics, and gated SwiGLU MLPs while auditing every parameter and activation byte in a modern LLM block."],"position-encoding":["Positional Encoding & RoPE","Positional Encoding and RoPE: Injecting Relative Phase into Attention Dot Products","Prove how 2D complex-plane rotations turn absolute token indices into exact relative offsets inside Q·K dot products, and audit KV-cache offsets and long-context scaling."],"autograd-training":["Cross-Entropy & Autograd","Cross-Entropy and Reverse-Mode Autograd: Closing One Exact Parameter Update","Hand-derive log-sum-exp cross-entropy gradients, trace reverse-mode tape execution, and guarantee mathematical equivalence between full-batch and variable-length micro-batch updates."],"gpu-execution":["GPU Warps, SRAM & Coalescing","GPU Execution and Memory Hierarchy: Warps, Coalescing, SRAM Tiling, and Async Timing","Map tensor operators onto thread blocks, SIMT warps, coalesced HBM transactions, on-chip shared memory tiles, kernel fusion, and CUDA event synchronization."],"roofline-model":["Roofline & Arithmetic Intensity","The Roofline Model: Arithmetic Intensity, Ridge Points, and Bottleneck-Driven Optimization","Compute exact FLOP-to-byte arithmetic intensity across batch regimes, locate hardware ridge points, and bound maximum end-to-end speedup with Amdahl's Law."],"flash-attention-io":["FlashAttention & Online Softmax","FlashAttention and IO-Aware Tiling: Online Softmax and Activation Recomputation","Derive single-pass blockwise online softmax rescaling by hand and prove how SRAM tiling plus backward recomputation eliminate O(T²) HBM materialization."],"tensor-parallel-math":["Tensor & Pipeline Parallelism","Tensor and Pipeline Parallelism: Sharded Matrix Algebra, Collectives, and Bubble Schedules","Derive Megatron-style column-then-row matrix sharding, conjugate forward/backward collectives, process-group topologies, and 1F1B pipeline bubble bounds."],"operator-profiling":["Custom Kernels & Profiling","Custom Operators and Performance Profiling: Numerical Contracts, Reductions, and Execution Evidence","Move from contiguous tensor contracts and numerically stable tree reductions to tiled GEMMs, warmup-isolated benchmarking, and flame-graph / PMU profiling."],"tpu-npu-accelerators":["GPUs, TPUs, and NPU Microarchitectures","Heterogeneous AI Accelerators: GPU SIMT, TPU Systolic Arrays, and NPU Dataflow Microarchitectures","Compare GPU SIMT warp execution against TPU weight-stationary systolic arrays and NPU scratchpad/DMA pipelines, quantifying SRAM energy savings and XLA static-shape boundaries."],"gpu-cluster":["Cloud Training Lifecycle","Cloud Training End-to-End: Gang Scheduling, Topology Placement, Update Windows, and Checkpointing","Trace a multi-worker training job from gang admission and topology-aware placement through sharded data ingestion, first optimizer step, and atomic checkpoint commit."],"distributed-training":["DDP, FSDP/ZeRO, TP & PP","Distributed Parallelism Strategies: Choosing Across DDP, FSDP/ZeRO, TP, and PP","Unify gradient normalization math across ranks, compare replicated DDP against ZeRO/FSDP state sharding and TP/PP graph partitioning, and select topologies from hardware limits."],"gpu-memory":["GPU Memory & Mixed Precision","GPU Memory Ledgers and Mixed Precision: Parameters, Optimizer States, Activations, and Recomputation","Audit every byte of mixed-precision training across BF16/FP16 master weights, AdamW moments, activation peaks, gradient accumulation, and selective activation checkpointing."],"ddp-code":["Correct DDP Implementation","Writing Correct DistributedDataParallel (DDP) Training Loops: Samplers, `no_sync`, and Save Boundaries","Audit every line of a multi-process DDP training loop across `DistributedSampler.set_epoch`, `no_sync()` accumulation windows, rank-0 logging, and step-aligned checkpoints."],"training-communication":["NCCL Collectives & Overlap","NCCL and Collective Communication: Ring Math, Bucketed Overlap, and Hang Diagnosis","Compute exact Ring/Tree collective byte budgets, trace DDP backward bucket overlap and straggler waits, and diagnose collective mismatches and hangs systematically."],"data-pipeline":["High-Throughput Data Pipelines","Training Data Pipelines: Sharding, Sequence Packing, Prefetch Overlap, and Stateful Checkpointing","Keep GPUs 100% fed across multi-worker streaming datasets using leak-free sharding, causal block-diagonal sequence packing, pinned-memory prefetching, and resumable state."],"multinode-lab":["Multi-Node DDP Verification Lab","Multi-Node Distributed Training Lab: From Pre-Flight Network Checks to End-to-End Verification","Bring up a 2-node, 4-GPU distributed training job systematically from NIC/firewall validation and `torchrun` rendezvous to shared checkpointing and crash recovery."],"checkpoint-recovery":["Atomic Checkpointing & Recovery","Checkpointing and Fault-Tolerant Recovery: Atomic Multi-Shard Commits and Continuity Proofs","Design complete, atomic distributed checkpoints covering sharded weights, optimizer moments, RNG states, and data cursors, and prove uninterrupted vs. resumed training parity."],"training-performance":["Scaling Efficiency & Cost/Token","Training Performance and Cost Engineering: Fair Scaling Benchmarks, Timeline Attribution, and $/Token","Design controlled strong- and weak-scaling experiments, attribute GPU timeline gaps across data, compute, and collectives, and optimize end-to-end dollars per converged token."],"megascale-goodput":["10k-GPU Fault Tolerance & Goodput","Mega-Scale 10,000-GPU Training Goodput: Self-Healing Fault Tolerance, Async Checkpointing & Silent Data Corruption Guards","Beating the 2.88-hour inverse-scale MTBF wall with two-phase pinned-DRAM snapshots, collective flight recorders, 42-second warm-spare reconfiguration, and sub-millisecond SDCchecksums"],"training-platform":["AI Training Platform Architecture","AI Training Platforms: Job Contracts, Attempt State Machines, Elastic Fault Handling, and Artifact Lineage","Architect multi-tenant AI training platforms around explicit Job/Attempt/Worker contracts, explainable wait states, failure-class routing, and verifiable checkpoint lineage."],"gpu-scheduling":["GPU Queueing & Gang Scheduling","GPU Queueing and Gang Scheduling: Quota Admission to Topology Feasibility","Bridge multi-tenant quota accounting, NVLink/RDMA topology placement, and atomic gang reservation without deadlocking cluster capacity"],"kubernetes-training":["Kubernetes Training Jobs","Distributed Training on Kubernetes: Pod Primitives to Gang Job Controllers","Bridge standard Kubernetes batch semantics and collective training contracts so multi-node jobs launch, rendezvous, and fail atomically"],"model-serving":["Prefill, Decode & KV Cache","LLM Serving Mechanics: Prefill, Autoregressive Decode, and KV Cache Capacity","Decompose LLM inference into compute-bound prefill and bandwidth-bound decode while budgeting paged KV cache capacity to the exact byte"],"quantization-serving":["Model Quantization & Packing","Model Quantization for Inference: Scales, Group Packing, Calibration, and Execution","Cut weight and KV memory traffic by 2x–4x via group-wise affine scaling, outlier-aware calibration, and hardware-aligned bit-packed kernels"],"inference-performance":["Serving Benchmarks & SLOs","Benchmarking LLM Serving: TTFT, TPOT, Open-Loop Load, and SLO Capacity","Standardize TTFT, TPOT, goodput, and open-loop arrival protocols so benchmarks accurately predict production tail latency and replica capacity"],"ai-lifecycle":["Model Delivery & Rollback","Production Model Delivery: Artifact Bundles, Eval Gates, Canarying, and Rollback","Bind weights, tokenizers, chat templates, and runtime flags into immutable bundles governed by slice evals and atomic rollback pointers"],"moe-routing":["MoE Routing & Expert Parallelism","Mixture-of-Experts Routing and Execution: Top-k Gating, Capacity, and Expert Parallelism","Decouple total parameter capacity from active FLOPs while mastering token permutation, capacity-factor overflow, and All-to-All communication"],"speculative-decoding":["Speculative Decoding","Speculative Decoding: Lossless Rejection Sampling, Parallel Verification, and KV Rollback","Accelerate memory-bound decode with zero distribution drift via draft speculation, single-pass target verification, and exact KV rollback"],"rl-post-training":["RL Post-Training Systems","RL Post-Training Systems: Four-Model Dataflows, 36Ψ Memory Ledger, and KL Control","Architect distributed RLHF pipelines across Actor, Critic, Reference, and Reward models while mastering the 36Ψ memory wall and unbiased KL estimation"],"ppo-dpo-grpo":["PPO, DPO & GRPO Algorithms","Alignment and Reasoning RL Algorithms: PPO, DPO, and GRPO Mechanics","Derive GAE bootstrapping, PPO clipped surrogates, offline DPO implicit rewards, and critic-free GRPO group normalization with length-bias fixes"],"rl-rollout-engine":["Hybrid RL Rollout Engines","Hybrid RL Engines and Rollout Scheduling: Tail Bubbles, Sleep/Wake, and Weight Resharding","Eliminate the 75%+ rollout straggler bottleneck through colocated sleep/wake HBM state machines, in-memory NCCL weight resharding, and partial rollouts"],"rl-verifier-sandbox":["Verifiable Rewards & RL Sandboxes","Verifiable Rewards and Multi-Turn RL Environments: Rule Judges, Sandboxes, and Loss Masking","Defeat Goodhart reward hacking with deterministic RLVR judges, 10k-RPS isolated code sandboxes, and strict environment-observation loss masking"],"ai-data-curation-dedup":["PB Pretraining Data & Dedup","Petabyte Pretraining Corpus Engineering: High-Fidelity Extraction, MinHash Dedup, and Decontamination","Engineer 10T+ token pretraining pipelines across formula-preserving WARC extraction, sublinear MinHash-LSH deduplication, classifier cascades, and 13-gram benchmark decontamination"],"ai-data-mixing-packing":["Data Formats, Mixing & Packing","AI Data Lake Formats, Domain Mixing, and Lossless Sequence Packing","Connect Lance/Parquet storage layouts, deterministic resume cursors, Best-Fit-Decreasing varlen packing, and mid-training curriculum annealing"],"ai-synthetic-data":["Synthetic Data & Distillation","Synthetic Data and Trajectory Distillation: Instruction Evolution, Collapse Defense, and Execution Filtering","Scale post-frontier training data beyond human text ceilings via persona-anchored instruction evolution, entropy collapse guardrails, and sandbox rejection sampling"],"ai-multimodal-flywheel":["Multimodal Streaming & Flywheel","Heterogeneous Streaming Preprocessing and Data Flywheels: Ray Data, Backpressure, and Hard Mining","Eliminate GPU input starvation across multimodal decoding pipelines via Ray Data block streaming, bounded-memory backpressure, and active hard-example flywheels"],"llm-gateway-routing":["Multi-Tenant LLM Gateway & Prefix Routing","Multi-Tenant LLM Inference Gateway: Load-Bounded Prefix Affinity, Weighted Token Buckets & Cross-Pool Failover","Replacing stateless L7 round-robin thrashing with KV-aware block-hash routing (6.83x TTFT speedup), PD-disaggregated orchestration, 1:4 speculative token accounting, and tenant-salted cache isolation"],"agent-runtime":["Agent Runtime Architecture","Agent Runtime Architecture: From Model Proposals to Verified Task Completion","Transform probabilistic LLM next-step proposals into bounded, auditable, and side-effect-safe execution loops with independent completion verification"],"mcp-protocol":["MCP Protocol & Lifecycle","Model Context Protocol (MCP) in Production: Discovery, Invocation, Progress, and Cancellation","Master JSON-RPC framing, Streamable HTTP vs. stateful initialization, progress notifications, and end-to-end cancellation across real MCP SDK boundaries"],"agent-security":["Agent Auth & Intent Binding","Agent Authorization Boundaries: Delegation, Intent Binding, and Commit-Time Revalidation","Prevent confused-deputy privilege escalation and TOCTOU revocation bypasses via scoped delegation, canonical parameter binding, and commit-time policy checks"],"agent-sandbox":["Agent Execution Sandboxes","Agent Execution Sandboxes: Isolation Boundaries, Resource Budgets, and Teardown","Contain untrusted LLM-generated code across kernel isolation boundaries, capability drops, cgroup process-tree budgets, egress proxies, and verifiable teardown"],"agent-recovery":["Agent Crash Recovery & Idempotency","Agent Crash Recovery: Write-Ahead Intent, Idempotency, and Reconciliation","Bridge the post-effect crash window between external tool execution and local state persistence via write-ahead op IDs and receiver deduplication"],"agent-memory":["Context, State & Memory","Agent Context, Execution State, and Long-Term Memory: Lifecycle Separation","Decouple ephemeral prompt context, authoritative workflow state, and provenance-tagged long-term memory to prevent context bloat, stale overwrites, and memory poisoning"],"agent-evaluation":["Agent Evaluation & Grading","Agent Evaluation Engineering: Outcome Verification, Trajectory Audits, Refusal Precision, and Cost","Evaluate agents rigorously across reproducible environment snapshots, trajectory safety gates, refusal precision, paired confidence intervals, and cost-normalized pass rates"],"durable-workflows":["Durable Workflows & Fencing","Durable Agent Workflows: Event-Sourced Replay, Lease Fencing, and Atomic Commit","Survive worker crashes, multi-hour human approvals, and split-brain lease handoffs via deterministic event replay and epoch-fenced effect commits"],"agent-retrieval":["Verifiable RAG & Citations","Verifiable Agent Retrieval (RAG): Hybrid RRF, Token Budgeting, ACL Re-Checks, and Citations","Ground agent claims in traceable source versions through BM25+dense hybrid RRF, exact BPE token budgeting, assembly-time ACL revalidation, and verified citations"],"agent-observability":["Agent Observability & Cost","Agent Observability: Distributed Trace Propagation, Retry Spans, and Cost Attribution","Correlate multi-turn LLM calls, tool retries, critical-path wait times, and cost-per-verified-task without head-sampling blind spots"],"kairo-practice":["Production Coding Agent Acceptance","End-to-End Production Coding Agent Runtime: Integration Contracts and Adversarial Verification","Onboard and certify an end-to-end production coding agent runtime via caller-owned evidence ledgers, dual-timeline SLAs, and adversarial negative-control matrices"],"tool-gateway-discovery":["Dual Meta-Tool Gateway & R/W Fence","Dynamic Tool Discovery & Execution Gateway: Dual Meta-Tools and Read/Write Concurrency Fences","Preserving 100% KV Prefix Cache Stability Across Hundreds of MCP Tools While Enforcing Fenced Execution and Out-of-Band Credential Isolation"],"context-cache-compaction":["KV Prefix Zones & Paired Compaction","Context Prefix Caching & Paired Staged Compaction: Three-Zone Layout and Large-Output Spill","Exploiting 0.1x KV Cache Economics Without Triggering Orphan Tool-Result 400 Crashes, Cache Thrashing, or Context Rot"],"subagent-browser-harness":["Narrow-Contract Subagents & Browser Sandbox","Narrow-Contract Multi-Agent Orchestration & Browser Sandboxes: Double-Empty GC and Host Facts","Eliminating 47.22x Context Fork Amplification, Guarding Parallel Git Worktrees, and Defeating Indirect DOM Prompt Injection via Out-of-Band Telemetry"],"training-lab":["Lab S1: DDP & Exact Recovery","Capstone Lab S1: Two-Process Distributed Training, Exact Checkpointing, and Fault Counterexamples","Prove bit-exact equivalence between uninterrupted 4-epoch DDP training and mid-run step-2 crash recovery across weights, Adam moments, and RNG states"],"cloud-service-lab":["Lab S2: Probes & Rollout Verification","Capstone Lab S2: Kubernetes Service Probes, Zero-Downtime Rollouts, and Rollback Verification","Connect application health signals, EndpointSlice traffic draining, rolling v1-to-v2 updates, and instant rollback across local processes and Kubernetes clusters"],"production-readiness":["Capstone S3: Full-Stack Readiness","Capstone S3: End-to-End Production Readiness Review Across Cloud, AI, and Agent Infra","Unify cloud ingress, capacity queuing, immutable model/index lineage, crash-safe agent commits, and SLO game-days into one auditable production architecture"]},"deepSims":{"sim-mcp-protocol":{"_stub":true},"sim-agent-runtime":{"_stub":true},"sim-agent-memory":{"_stub":true},"sim-durable-workflows":{"_stub":true},"sim-agent-sandbox":{"_stub":true},"mcp-security-gate":{"_stub":true},"agent-idempotency":{"_stub":true},"hybrid-rag-acl":{"_stub":true},"sim-agent-observability":{"_stub":true},"sim-agent-evaluation":{"_stub":true},"agent-trace-kairo":{"_stub":true},"prefill-decode":{"_stub":true},"sim-attention-mechanics":{"_stub":true},"online-softmax":{"_stub":true},"moe-speculative":{"_stub":true},"rl-grpo-clip-sim":{"_stub":true},"zero-sharding":{"_stub":true},"sim-k8s-networking":{"_stub":true},"raft-quorum":{"_stub":true},"sim-mysql-recovery":{"_stub":true},"cache-stampede":{"_stub":true},"sim-speculative-decoding":{"_stub":true},"quantization-outlier":{"_stub":true},"tensor-3d-parallel":{"_stub":true},"ring-allreduce-ckpt":{"_stub":true},"sim-rl-rollout-engine":{"_stub":true},"sim-rl-verifier-sandbox":{"_stub":true},"mvcc-locks":{"_stub":true},"cfs-cpu-throttle":{"_stub":true},"oom-cgroup-container":{"_stub":true},"mq-visibility-retry":{"_stub":true},"k8s-three-probes":{"_stub":true},"terraform-gitops-reconcile":{"_stub":true},"sim-cpu-cache-numa-cxl":{"_stub":true},"sim-tpu-npu-accelerators":{"_stub":true},"sim-pcie-nvme-media":{"_stub":true},"sim-nvlink-rdma-fabric":{"_stub":true},"sim-ai-data-curation-dedup":{"_stub":true},"sim-ai-data-mixing-packing":{"_stub":true},"sim-ai-synthetic-data":{"_stub":true},"sim-ai-multimodal-flywheel":{"_stub":true},"sim-io-uring-ebpf":{"_stub":true},"sim-lsm-columnar-storage":{"_stub":true},"sim-vector-hybrid-search":{"_stub":true},"sim-firecracker-microvm":{"_stub":true},"sim-megascale-goodput":{"_stub":true},"sim-llm-gateway-routing":{"_stub":true},"sim-tool-gateway-discovery":{"_stub":true},"sim-context-cache-compaction":{"_stub":true},"sim-subagent-browser-harness":{"_stub":true},"sim-transformer-model":{"_stub":true},"sim-gpu-memory":{"_stub":true},"k8s-drain":{"_stub":true},"vpc-route-return":{"_stub":true},"sim-operator-profiling":{"_stub":true},"roofline-bottleneck":{"_stub":true},"sim-gpu-execution":{"_stub":true},"decoder-residual-norm":{"_stub":true},"sim-mysql-replication":{"_stub":true},"sim-storage-recovery":{"_stub":true},"threadpool-backpressure":{"_stub":true},"epoll-framing":{"_stub":true},"sim-network-diagnosis":{"_stub":true},"sim-ddp-code":{"_stub":true},"sim-multinode-lab":{"_stub":true},"sim-checkpoint-recovery":{"_stub":true},"sim-training-performance":{"_stub":true},"sim-training-lab":{"_stub":true},"sim-gpu-cluster":{"_stub":true},"dataloader-prefetch":{"_stub":true},"sim-training-platform":{"_stub":true},"gang-gpu-scheduling":{"_stub":true},"sim-kubernetes-training":{"_stub":true},"sim-ai-lifecycle":{"_stub":true},"sim-tokenization-embedding":{"_stub":true},"token-rope-autograd":{"_stub":true},"sim-autograd-training":{"_stub":true},"sim-inference-performance":{"_stub":true},"slo-tail-latency":{"_stub":true},"sim-observability":{"_stub":true},"sim-incident":{"_stub":true},"sim-production-readiness":{"_stub":true},"sim-cloud-overview":{"_stub":true},"sim-cloud-compute":{"_stub":true},"sim-container-runtime":{"_stub":true},"sim-cloud-service-lab":{"_stub":true},"sim-scheduling-resources":{"_stub":true},"sim-k8s-storage":{"_stub":true},"sim-config-secrets":{"_stub":true},"k8s-net-storage-hpa":{"_stub":true},"sim-elasticity":{"_stub":true},"sim-distributed-systems":{"_stub":true},"serverless-ack-inbox":{"_stub":true},"storage-three-types":{"_stub":true},"canary-rollback-gate":{"_stub":true},"sim-terraform-state":{"_stub":true},"iam-scoped-token":{"_stub":true},"sim-resilience":{"_stub":true},"rl-memory-hybrid-sim":{"_stub":true}}};

var infraEnglishEditions = globalThis.infraEnglishEditions || undefined;
/* Shared reading controls; the document remains fully readable without JavaScript. */
function readingToolbarHTML(){return '<div class="reading-toolbar" role="group" aria-label="阅读工具"><button type="button" data-reader-contents aria-haspopup="dialog">本页目录 <span aria-hidden="true">≡</span></button><div class="reading-display"><button type="button" data-reader-large aria-pressed="false" title="切换大字阅读">大字</button><button type="button" data-reader-focus aria-pressed="false">专注阅读</button></div></div>';}

let comfortAbort,collectionAbort;
function ensureToolbarLeftGroup(toolbar){
 let left=toolbar.querySelector('.reading-tools-left');
 if(!left){
  left=document.createElement('div');
  left.className='reading-tools-left';
  const contents=toolbar.querySelector('[data-reader-contents]');
  toolbar.prepend(left);
  if(contents)left.appendChild(contents);
 }
 return left;
}
function initReadingConceptReturn(article,toolbar){
 const params=new URLSearchParams(location.search);
 const source=params.get('fromConcept');
 if(!source||!toolbar)return;
 const footer=article.querySelector('.chapter-map-link[data-concept-returns]');
 if(!footer)return;
 const choices=JSON.parse(footer.dataset.conceptReturns);
 if(!Object.hasOwn(choices,source))return;
 const [path,label,track]=choices[source],role=params.get('returnGoal');
 const optionalRole=!params.has('goal')&&learningProfiles[role]?.track===track?role:null;
 const [before,fragment]=path.split('#');
 const href=readerInternalHref(before+(optionalRole?'&goal='+optionalRole:'')+'#'+fragment);
 footer.setAttribute('href',href);
 footer.textContent='返回概念图 · '+label+' →';
 let shortcut=toolbar.querySelector('.reader-concept-return');
 if(!shortcut){
  shortcut=document.createElement('a');
  shortcut.className='reader-concept-return';
  shortcut.textContent='返回概念图';
  ensureToolbarLeftGroup(toolbar).appendChild(shortcut);
 }
 shortcut.setAttribute('href',href);
 shortcut.setAttribute('aria-label','返回概念图 · '+label);
 if(params.has('returnGoal')&&!optionalRole)return;
 const goal=params.get('goal');
 for(const link of article.querySelectorAll('.chapter-lab-evidence[data-lab-concepts]')){
  if(!link.dataset.labConcepts.split(' ').includes(source))continue;
  const lab=new URL(link.href);
  if(lab.searchParams.get('track')!==track||(params.has('goal')&&lab.searchParams.get('goal')!==goal))continue;
  lab.searchParams.set('fromConcept',source);
  if(optionalRole)lab.searchParams.set('returnGoal',optionalRole);
  link.setAttribute('href',lab.pathname+lab.search+lab.hash);
 }
}
function initReadingGateReturn(toolbar){
 if(toolbar.querySelector('.reader-concept-return, .reader-gate-return'))return;
 const chapter=documentPathname().match(/^\/article\/([a-z0-9-]+)\/?$/)?.[1];
 const evidence=chapter&&learningGoalEvidenceReturn(chapter);
 if(!evidence)return;
 const shortcut=document.createElement('a');
 shortcut.className='reader-gate-return';
 shortcut.textContent='返回验收';
 shortcut.setAttribute('aria-label','返回本项岗位验收');
 shortcut.setAttribute('href',readerInternalHref(evidence));
 ensureToolbarLeftGroup(toolbar).appendChild(shortcut);
}
// Reading pace for the remaining-time hint: technical Chinese ~350 characters/min, Latin words ~180/min.
const chapterReadingMinutes={'linux-resource':8,'virtual-memory-oom':10,'concurrency-pools':11,'distributed-systems':11,'cloud-overview':7,'cloud-compute':17,'vpc-network':26,'network-diagnosis':20,'tcp-event-loop':13,'training-storage':12,'database-index-locks':18,'cache-consistency':15,'storage-recovery':15,'mysql-recovery':12,'mysql-replication':16,'container-runtime':13,'kubernetes-basics':13,'k8s-workloads':13,'scheduling-resources':11,'k8s-networking':14,'k8s-storage':15,'config-secrets':12,'k8s-autoscaling':13,'control-plane-consensus':14,'serverless-execution':24,'message-delivery':11,'delivery':20,'terraform-state':12,'gitops-reconciliation':13,'iam-security':22,'elasticity':23,'slo':20,'observability':15,'incident':12,'resilience':21,'transformer-model':12,'tokenization-embedding':16,'attention-mechanics':21,'transformer-block':18,'position-encoding':18,'autograd-training':18,'gpu-execution':14,'roofline-model':11,'flash-attention-io':20,'tensor-parallel-math':18,'operator-profiling':27,'gpu-cluster':12,'distributed-training':19,'gpu-memory':24,'ddp-code':14,'training-communication':20,'data-pipeline':22,'multinode-lab':21,'checkpoint-recovery':23,'training-performance':14,'training-platform':12,'gpu-scheduling':16,'kubernetes-training':15,'model-serving':33,'quantization-serving':13,'inference-performance':28,'ai-lifecycle':16,'moe-routing':15,'speculative-decoding':16,'agent-runtime':14,'mcp-protocol':18,'agent-security':13,'agent-sandbox':25,'agent-memory':13,'agent-recovery':18,'agent-evaluation':22,'durable-workflows':20,'agent-retrieval':21,'agent-observability':25,'kairo-practice':20,'training-lab':9,'cloud-service-lab':7,'production-readiness':15,'rl-post-training':19,'ppo-dpo-grpo':21,'rl-rollout-engine':20,'rl-verifier-sandbox':18};
const chapterAnimatedScenes={'cloud-overview':'C01','linux-resource':'C02','vpc-network':'C03','database-index-locks':'C04','delivery':'C05','elasticity':'C06','tcp-event-loop':'C07','k8s-workloads':'C08','mysql-replication':'C09','slo':'C10','transformer-model':'A01','attention-mechanics':'A02','autograd-training':'A03','gpu-memory':'A04','distributed-training':'A05','inference-performance':'A06','gpu-execution':'A07','flash-attention-io':'A08','model-serving':'A09','tensor-parallel-math':'A10','quantization-serving':'A10','ai-lifecycle':'S03','roofline-model':'S16','agent-runtime':'G01','agent-security':'G02','agent-recovery':'G03','durable-workflows':'G04','agent-memory':'G05','mcp-protocol':'G07','agent-sandbox':'G08','agent-retrieval':'G09','agent-observability':'G10','agent-evaluation':'G11','position-encoding':'A11','checkpoint-recovery':'A12','virtual-memory-oom':'C11','control-plane-consensus':'C12','kairo-practice':'G12','moe-routing':'A13','speculative-decoding':'A14','mysql-recovery':'C13','cache-consistency':'C14','training-lab':'G13','cloud-service-lab':'G14','gpu-scheduling':'A15','training-communication':'A16','kubernetes-basics':'C15','observability':'C16','gitops-reconciliation':'C17','resilience':'C18','production-readiness':'S29','rl-post-training':'A17','ppo-dpo-grpo':'A18','rl-rollout-engine':'A19','rl-verifier-sandbox':'A20','tokenization-embedding':'A21','transformer-block':'A22','operator-profiling':'A23','gpu-cluster':'A24','ddp-code':'A25','data-pipeline':'A26','multinode-lab':'A27','training-performance':'A28','training-platform':'A29','kubernetes-training':'A30','concurrency-pools':'C19','distributed-systems':'C20','cloud-compute':'C21','network-diagnosis':'C22','training-storage':'C23','storage-recovery':'C24','container-runtime':'C25','scheduling-resources':'C26','k8s-networking':'C27','k8s-storage':'C28','config-secrets':'C29','k8s-autoscaling':'C30','serverless-execution':'C31','message-delivery':'C32','terraform-state':'C33','iam-security':'C34','incident':'C35','cpu-cache-numa-cxl':'C36','tpu-npu-accelerators':'A33','pcie-nvme-media':'C38','nvlink-rdma-fabric':'A36','io-uring-ebpf':'C37','lsm-columnar-storage':'C39','vector-hybrid-search':'C41','ai-data-curation-dedup':'A31','ai-data-mixing-packing':'A34','ai-synthetic-data':'A37','ai-multimodal-flywheel':'A38','firecracker-microvm':'C40','megascale-goodput':'A32','llm-gateway-routing':'A35','tool-gateway-discovery':'G15','context-cache-compaction':'G17','subagent-browser-harness':'G16'};
const foundationChapterSet=new Set(['cloud-overview','linux-resource','distributed-systems','vpc-network','network-diagnosis','transformer-model','tokenization-embedding','attention-mechanics','autograd-training','virtual-memory-oom','concurrency-pools','database-index-locks','cache-consistency']);
const formatLectureInline=s=>escapeHTML(String(s??'')).replace(/\*\*([^*\n]+)\*\*/g,'<b>$1</b>').replace(/`([^`\n]+)`/g,'<code class="human-inline-code">$1</code>');
function revealAndScrollToTarget(targetEl,href){
 if(!targetEl)return false;
 for(let p=targetEl;p&&p!==document.body;p=p.parentElement){if(p.tagName==='DETAILS')p.open=true;}
 if(targetEl.tagName==='DETAILS')targetEl.open=true;
 const innerDet=targetEl.querySelector?.(':scope > details');
 if(innerDet)innerDet.open=true;
 if(href)history.pushState(null,'',href);
 requestAnimationFrame(()=>{
  const top=window.scrollY+targetEl.getBoundingClientRect().top-78;
  window.scrollTo({top:Math.max(0,top),behavior:'smooth'});
 });
 return true;
}
const deepChapterSet=new Set(['operator-profiling','multinode-lab','training-performance','kubernetes-training','quantization-serving','moe-routing','speculative-decoding','kairo-practice','training-lab','cloud-service-lab','production-readiness','tcp-event-loop','mysql-recovery','mysql-replication','control-plane-consensus','terraform-state','gitops-reconciliation','serverless-execution']);
function defaultChapterPriorityLabel(id){
 const profile=typeof selectedLearningProfile==='function'?selectedLearningProfile():null;
 if(profile&&typeof learningProfilePriority==='function')return learningProfilePriority(id,profile);
 if(foundationChapterSet.has(id))return '基础必修';
 if(deepChapterSet.has(id))return '专题深入';
 return '岗位重点';
}

// Categorized beginner glossary for instant inline explanation & searchable dictionary modal.
const beginnerGlossaryCategories=['系统与计算','云网络与存储','容器与 K8s','交付与可靠性','模型与注意力','GPU 与分布式训练','推理服务','Agent 与工作流'];
// [term, catIdx, plainDefinition, chapterId, inlineAllowed]
const beginnerGlossary=[
 ["io_uring",0,"Linux 高性能异步 I/O 双环形缓冲接口：用户态与内核态共享无锁提交环（SQ）与完成环（CQ），支持批提交与零系统调用轮询。","io-uring-ebpf",1],
 ["eBPF",1,"内核安全可编程沙箱虚拟机：经静态验证器证明有界无越界后编译为机器码挂载于 XDP/套接字层，实现微秒级可观测与包直通。","io-uring-ebpf",1],
 ["LSM-Tree",1,"日志结构合并树写优存储引擎：先顺序追加预写日志与内存跳表，再后台分层多路归并 SSTable，以高吞吐顺序写取代随机覆写。","lsm-columnar-storage",1],
 ["列式存储",1,"面向分析扫描的物理布局（如 Parquet）：同一列连续紧凑排列，查询仅投影所需列并叠加字典与游程编码实现数十倍 I/O 减负。","lsm-columnar-storage",1],
 ["布隆过滤器",1,"紧凑位图概率存在性索引（Bloom Filter）：每键约 10 bit 即可拦截超 99% 不存在的层内点查，避免无效磁盘随机读取。","lsm-columnar-storage",1],
 ["HNSW",1,"分层可导航小世界向量图索引：上层稀疏长边快速跳跃定位区域、底层稠密近邻精搜，提供百万向量亚毫秒级高召回近似搜索。","vector-hybrid-search",1],
 ["乘积量化",1,"高维向量显存压缩核心算法（Product Quantization）：将高维向量切成多个低维子空间查表编码，实现 30 倍级内存压缩。","vector-hybrid-search",1],
 ["微虚拟机",2,"轻量级硬件虚拟化沙箱（如 Firecracker）：兼具 KVM 二维页表独立内核强隔离与毫秒级写时复制快照克隆能力。","firecracker-microvm",1],
 ["有效算力",5,"万卡集群全周期真实产出指标（Goodput = MFU × 可用率）：综合扣除检查点停顿、故障重启与重算回退后的净有效计算占比。","megascale-goodput",1],
 ["前缀亲和",6,"多租户推理网关核心有状态路由（Prefix Affinity）：对长提示词前缀做负载有界一致性哈希，跨副本最大化复用热 KV 缓存。","llm-gateway-routing",1],
 ["双元网关",7,"大规模工具保缓存架构（search_tools + execute_tool）：模型侧仅固定暴露两个元工具以锁定系统前缀缓存，按需动态检索工具契约。","tool-gateway-discovery",1],
 ["成对压缩",7,"智能体上下文滑动窗口铁律：切分压缩点必须严格对齐完整的 tool_use 与 tool_result 调用对，杜绝孤儿工具块引发协议报错。","context-cache-compaction",1],
 ["缓存行",0,"处理器缓存读写与一致性同步的最小物理单元（通常为 64 字节）：不同核并发写同一缓存行内的独立变量会触发伪共享乒乓失效。","cpu-cache-numa-cxl",1],
 ["伪共享",0,"无锁多线程性能隐形杀手：两个不相关变量挤在同一条 64B 缓存行中，导致多核写入时反复把对方缓存行标为作废重取。","cpu-cache-numa-cxl",1],
 ["NUMA",0,"非一致性内存访问架构：多插槽服务器访问本插槽本地内存快（~78ns），跨互连总线访问远端插槽内存慢（~142ns）。","cpu-cache-numa-cxl",1],
 ["HBM3e",5,"高带宽三维堆叠内存：通过硅中介层数千引脚紧贴计算芯片并联传输，单卡提供 3.35 TB/s 级超高访存带宽。","cpu-cache-numa-cxl",1],
 ["CXL",0,"基于 PCIe 物理层的高速缓存一致性互连协议：支持挂载跨机内存池按缓存行粒度弹性借用温冷内存容量。","cpu-cache-numa-cxl",1],
 ["脉动阵列",5,"TPU/NPU 核心二维乘加网格：权重驻留在阵列单元内，激活沿网格节拍脉动传递，大幅削减片上 SRAM 重复读写。","tpu-npu-accelerators",1],
 ["PCIe",1,"服务器机内高速串行点对点扩展总线：连接 CPU、GPU、NVMe 盘与高速网卡，同 Switch 下支持 P2P 直通免绕主存。","pcie-nvme-media",1],
 ["写放大",1,"闪存或存储引擎实际落盘字节与业务写入字节之比（WAF）：NAND 异地更新与垃圾回收搬运有效页会显著推高写放大。","pcie-nvme-media",1],
 ["NVLink",5,"超节点机内高带宽 GPU 互连背板：通过全互连 NVSwitch 提供单卡 900~1800 GB/s 对称带宽承载张量与专家并行。","nvlink-rdma-fabric",1],
 ["胖树",1,"无阻塞数据中心交换网络拓扑（Fat-Tree / Clos）：上行与下行聚合带宽严格配平，支撑万卡 RoCEv2 / InfiniBand 通信。","nvlink-rdma-fabric",1],
 ["MinHash",5,"海量文本亚线性近似去重签名：用多组哈希提取词片集合最小值指纹，配合分带局部敏感哈希（LSH）捕获改写转载。","ai-data-curation-dedup",1],
 ["序列装箱",5,"预训练消除填充空算的核心技术（Sequence Packing）：用最佳适应递减（BFD）拼满定长槽位并配合块对角掩码隔离跨篇注意力。","ai-data-mixing-packing",1],
 ["拒绝采样",5,"合成轨迹提纯机制（Rejection Sampling）：对同一问题采样多条推理链，仅保留通过编译器、单测或验证器核验的正确样本。","ai-synthetic-data",1],
 ["数据飞轮",5,"线上推理与离线训练闭环管线：自动挖掘生产真实挫败难例，经脱敏、去重与防污染门禁后持续回流迭代模型。","ai-multimodal-flywheel",1],
 ['RLHF',5,'基于人类反馈的强化学习：结合策略、参考、奖励与价值模型让大模型输出符合人类偏好与复杂指令。','rl-post-training',1],
 ['PPO',5,'近端策略优化：通过概率比信任域裁剪（Clip）防止单步更新幅度过大导致策略崩溃的经典强化学习算法。','ppo-dpo-grpo',1],
 ['DPO',5,'直接偏好优化：利用策略与奖励闭式映射直接在静态成对胜负回答上优化对数概率比，免去在线采样。','ppo-dpo-grpo',1],
 ['GRPO',5,'组相对策略优化：对同一提示词并发采样一组多条回答，用组内均值与标准差充当优势基线，砍掉独立价值模型。','ppo-dpo-grpo',1],
 ['GAE',5,'广义优势估计：通过指数加权时序差分残差在偏差与方差之间平滑折中，逐词元评估动作好坏。','ppo-dpo-grpo',1],
 ['Rollout',6,'强化学习自回归采样生成阶段：策略模型逐词元写出完整候选轨迹，通常占据后训练七成以上挂钟时间。','rl-rollout-engine',1],
 ['RLVR',5,'基于可验证奖励的强化学习：用确定性数学解析器或代码单测沙箱取代神经网络打分头驱动长思维链涌现。','rl-verifier-sandbox',1],
 ['全归约',5,'多卡协同通信动作（AllReduce）：把所有显卡算出的局部梯度对应相加求平均，再让每张卡都拿到同一份完整结果。','training-communication',1],
 ['数据并行',5,'多卡训练最常用的分工方式：每张显卡复制一份完整模型、各读不同训练数据切片，每步结束后同步平均梯度。','distributed-training',1],
 ['梯度累积',5,'显存不够塞下大批次时，先分几次算小批次并把梯度累加在原地，攒够步数再统一做一次参数更新与跨卡同步。','ddp-code',1],
 ['张量并行',5,'把同一层过大的权重矩阵按列或按行切开分给机内多张显卡协同相乘，算完立刻在高速总线上拼回结果。','tensor-parallel-math',1],
 ['流水线并行',5,'把几十层深的大模型按层切段分给不同显卡接力计算，并把大批次切成微批次塞满流水线以减少空等气泡。','tensor-parallel-math',1],
 ['检查点',5,'训练中途定期把模型参数、优化器动量和随机数状态存盘留底（Checkpoint），机器故障重启后可接着训而不白跑。','checkpoint-recovery',1],
 ['反向传播',4,'顺着前向计算的链路从后往前逐层链式求导，算出每个参数对最终预测误差负多少责任。','autograd-training',1],
 ['注意力',4,'让当前词元回头扫描前文所有词元、按相关性打分加权汇总上下文信息的机制。','attention-mechanics',1],
 ['位置编码',4,'给并行输入的每个词元打上顺序坐标印记（如正余弦波或旋转角度 RoPE），让模型分清词的先后距离。','position-encoding',1],
 ['词元',4,'分词器切出来的最小文本积木块（Token），可以是一个汉字、英文词根或标点符号，对应唯一的整数编号。','tokenization-embedding',1],
 ['显存',5,'显卡自带的高带宽主内存（HBM），存放模型权重、梯度、优化器状态、激活值与推理键值缓存。','gpu-memory',1],
 ['带宽',5,'单位时间内通道最多能搬运的数据字节量；很多算子慢不是芯片算不动，而是卡在显存或网络搬运带宽太窄。','roofline-model',1],
 ['吞吐量',6,'系统在单位时间内成功处理完的请求总数或生成的词元总数，衡量整体产能高低。','inference-performance',1],
 ['预填充',6,'推理第一阶段（Prefill）：一次性并行读入用户的整段提示词，算出首个输出词并填好初始键值缓存。','model-serving',1],
 ['投机解码',6,'用轻量小模型快速连猜几个候选词，再交给大模型一次性并行验稿，在不损音质的前提下成倍提速生成。','speculative-decoding',1],
 ['强化学习',5,'不靠标准答案逐字描红，而是让模型自己生成完整回答、根据裁判打分高低调整后续输出概率的后训练范式。','rl-post-training',1],
 ['奖励模型',5,'吸收人类偏好排序训练出的裁判网络，给模型生成的回答打出标量好坏分以指导策略更新。','rl-post-training',1],
 ['主从复制',1,'数据库主库把已提交的变更日志实时传给从库重放，实现读写分离与主库故障时的备库接管。','mysql-replication',1],
 ['事务',1,'把多步读写绑成“要么全部成功生效、要么全部撤销回滚”的原子操作单元，守住账目一致性。','mysql-recovery',1],
 ['索引',1,'数据库为加速查找预先排好序的目录树（如 B+ 树），免去每次查询都把整张大表从头翻到尾。','database-index-locks',1],
 ['死锁',1,'两个并发任务各自占住一把锁又去等对方手里的锁，互相卡死谁也走不动，需系统检测并回滚其中一方解围。','database-index-locks',1],
 ['缓存',1,'把高频读取的结果暂存在极快的内存里挡住洪峰，关键难点在于底层数据改了之后怎样防脏防穿透。','cache-consistency',1],
 ['状态锁',3,'基础设施变更（如 Terraform）开始前先锁住远程状态账本，防止两名工程师同一时刻并发改坏线上资源。','terraform-state',1],
 ['控制面',2,'负责接管配置声明、做调度决策与故障编排的“大脑后台”（如 K8s API Server 与调度器）。','kubernetes-basics',1],
 ['数据面',2,'真正每秒承接并转发成千上万用户业务请求流量的“一线干活通道”（如业务容器与代理网关）。','cloud-overview',1],
 ['负载均衡',1,'站在集群大门前把涌入的用户请求均匀派发给后排健康实例、自动摘除故障机器的流量总前台。','cloud-overview',1],
 ['尾延迟',3,'最慢那 1% 倒霉请求所经历的耗时（如 p99）；平均值再漂亮，尾延迟飙高也会让大批用户觉得卡顿。','observability',1],
 ['止血',3,'线上故障发生时的第一要务：先通过回滚、切流、限流或降级快速恢复用户可用，事后再深挖代码根因。','incident',1],
 ['工作流',7,'把跨越几分钟甚至几天的多步长任务每步结果持久化落盘，断电重启后能从断点接着往下跑的编排引擎。','durable-workflows',1],
 ['智能体',7,'由大模型负责规划提议下一步、由受控运行时验权调用外部工具并核对真实产物的闭环系统。','agent-runtime',1],
 ['CPU',0,'中央处理器，擅长处理复杂分支与系统调度指令。','linux-resource',0],
 ['GPU',0,'图形与并行数值处理器，拥有成千上万个计算单元，适合矩阵与张量并行运算。','gpu-execution',0],
 ['进程',0,'正在运行的一份程序实例，拥有独立的虚拟地址空间与文件描述符表。','linux-resource',1],
 ['线程',0,'进程内部的一条执行流；同一进程的多个线程共享内存，但各有自己的调用栈。','concurrency-pools',1],
 ['虚拟机',0,'通过虚拟化层模拟出独立 CPU、内存与网卡并运行完整客户机内核的计算环境。','cloud-compute',1],
 ['容器',0,'共享宿主机 Linux 内核，用 namespace 隔离视图、用 cgroup 限制资源的应用运行实例。','container-runtime',1],
 ['vCPU',0,'云主机对外提供的逻辑 CPU 执行单元，通常对应物理核上的硬件线程而非独占物理核。','cloud-compute',1],
 ['Hypervisor',0,'虚拟机监控器（如 KVM），负责将物理 CPU、内存和设备安全切分给多台虚拟机。','cloud-compute',1],
 ['namespace',0,'Linux 命名空间，决定进程“能看到哪些进程号、网卡、挂载点与主机名”。','container-runtime',1],
 ['cgroup',0,'Linux 控制组，决定一组进程“最多能用多少 CPU 时间配额与内存上限”。','linux-resource',1],
 ['KVM',0,'Linux 内核内置的硬件辅助虚拟化模块，让 Linux 宿主机直接承载虚拟机运行。','cloud-compute',1],
 ['NUMA',0,'非一致内存访问架构：多路服务器上 CPU 访问本插槽内存更快、跨插槽访问更慢。','cloud-compute',1],
 ['SMT',0,'同时多线程（如超线程），让单个物理核心暴露两个共享底层执行单元的硬件线程。','cloud-compute',1],
 ['EPT',0,'扩展页表，硬件辅助把客户机物理地址再翻译成宿主机真实物理地址的二阶段页表。','cloud-compute',1],
 ['TLB',0,'地址转换旁路缓存，保存最近用过的虚拟地址到物理地址映射，未命中时需查多级页表。','virtual-memory-oom',1],
 ['IOMMU',0,'设备侧内存管理单元，控制网卡或 GPU 直接读写内存（DMA）时的地址映射与隔离。','cloud-compute',1],
 ['virtio',0,'半虚拟化标准设备接口，让虚拟机与宿主机高效收发网络包和磁盘块。','cloud-compute',1],
 ['OOM',0,'Out Of Memory（内存耗尽）：当系统或容器内存超限时，内核按规则终止进程以回收内存。','virtual-memory-oom',1],
 ['epoll',0,'Linux 高效 I/O 事件通知机制，让单线程同时监听成千上万个网络连接而无需轮询。','tcp-event-loop',1],
 ['IaaS',0,'基础设施即服务：云厂商提供虚拟机、网络和磁盘，用户自己管操作系统与应用。','cloud-overview',1],
 ['PaaS',0,'平台即服务：云平台托管数据库或运行环境，用户专注部署业务代码与配置。','cloud-overview',1],
 ['FaaS',0,'函数即服务（Serverless 函数）：按事件或请求拉起函数运行，空闲时不常驻计费。','serverless-execution',1],
 ['VPC',1,'虚拟私有云：用户在云上独享的一块逻辑隔离网络空间，可自定义网段、子网与路由表。','vpc-network',1],
 ['CIDR',1,'无类别域间路由表示法（如 10.0.0.0/16），用斜杠后的前缀位数说明网段范围大小。','vpc-network',1],
 ['DNS',1,'域名系统，把好记的服务域名（如 api.example.com）解析成网络可路由的 IP 地址。','vpc-network',1],
 ['TCP',1,'面向连接的可靠字节流传输协议，通过序号、确认与重传保证字节按序不丢；需应用自己切分消息边界。','tcp-event-loop',1],
 ['UDP',1,'无连接的数据报协议，发包开销小但不替应用重传或排序，常用于底层隧道封装与实时通信。','vpc-network',1],
 ['TLS',1,'传输层安全协议（HTTPS 的加密层），通过证书校验服务端身份并协商对称密钥加密通信。','vpc-network',1],
 ['NAT',1,'网络地址转换，在网关处改写数据包的源或目的 IP/端口，常用于私有子网访问公网。','vpc-network',1],
 ['MTU',1,'最大传输单元，单帧网络包允许的最大字节数；隧道封装后若超出上限会导致分片或丢包。','vpc-network',1],
 ['TTL',1,'生存时间：在 DNS 中表示解析结果可缓存多少秒，在 IP 包中表示最多还能经过几跳路由。','vpc-network',1],
 ['Overlay',1,'叠加网络：在物理底层网络之上用报文封装虚拟出的逻辑二层或三层网络（常见于容器跨机通信）。','k8s-networking',1],
 ['VXLAN',1,'一种把二层以太网帧装进 UDP 包跨三层网络传输的 Overlay 隧道技术。','vpc-network',1],
 ['ACL',1,'访问控制列表，按无状态或预定规则逐条匹配来源、目标与端口以放行或拦截流量。','vpc-network',1],
 ['IOPS',1,'每秒输入/输出操作次数，衡量随机小块读写密集型存储（如数据库日志盘）的关键指标。','training-storage',1],
 ['POSIX',1,'可移植操作系统接口标准；支持完整 POSIX 文件语义的共享盘才能直接做同目录原子替换。','training-storage',1],
 ['MVCC',1,'多版本并发控制：数据库保留行数据的历史版本，让普通读取无需阻塞正在进行的写入事务。','database-index-locks',1],
 ['WAL',1,'Write-Ahead Logging（预写式日志）：数据页改写落盘前，必须先把变更日志持久化到磁盘以支持崩溃恢复。','storage-recovery',1],
 ['redo',1,'重做日志（如 InnoDB redo log），记录物理页修改，崩溃重启后用来把已提交事务重放完整。','mysql-recovery',1],
 ['undo',1,'回滚日志，用来撤销未提交事务的改动，并为 MVCC 一致性视图提供旧版本数据。','mysql-recovery',1],
 ['binlog',1,'MySQL Server 层的二进制归档日志，按逻辑事件记录已提交变更，用于主从复制与时间点恢复。','mysql-replication',1],
 ['Kubernetes',2,'容器编排系统（简称 K8s）：接收“期望运行什么”的声明，自动跨多台机器调度、自愈与扩缩容器。','kubernetes-basics',1],
 ['Pod',2,'Kubernetes 调度的最小单位：把一个或多个紧密协作的容器放进同一个网络 IP 与存储挂载上下文。','kubernetes-basics',1],
 ['Deployment',2,'管理无状态服务副本的 K8s 对象，通过切换底层 ReplicaSet 实现滚动升级与版本回退。','k8s-workloads',1],
 ['ReplicaSet',2,'专门负责“维持指定数量 Pod 副本在线”的 K8s 控制器，通常由 Deployment 自动创建管理。','k8s-workloads',1],
 ['StatefulSet',2,'管理有状态负载的 K8s 对象，为每个副本提供固定的序号名称（如 db-0）与独享持久卷。','k8s-workloads',1],
 ['DaemonSet',2,'确保每个符合条件的节点上都恰好运行一个守护 Pod（如日志采集、CNI 网络插件）的 K8s 对象。','k8s-workloads',1],
 ['Service',2,'为一组动态生灭的 Pod 提供稳定虚拟 IP 与 DNS 名称的 K8s 入口，仅把流量转给已就绪后端。','k8s-networking',1],
 ['ConfigMap',2,'存放非敏感明文配置项的 K8s 对象；挂载文件可热更新，注入为环境变量则需重建 Pod 才生效。','config-secrets',1],
 ['Secret',2,'存放密码、证书或密钥等敏感凭据的 K8s 对象，应配合最小 RBAC 权限与加密存储保护。','config-secrets',1],
 ['NetworkPolicy',2,'声明 Pod 之间允许哪些入站和出站流量的 K8s 规则，实际拦截依赖集群安装了支持它的 CNI 插件。','k8s-networking',1],
 ['CRI',2,'容器运行时接口：kubelet 通过它命令 containerd 等底层运行时拉取镜像和启停容器。','container-runtime',1],
 ['CNI',2,'容器网络接口：Pod 创建时由 CNI 插件（如 Cilium/Calico）分配网卡、IP 并打通跨节点路由。','k8s-networking',1],
 ['CSI',2,'容器存储接口：连接 K8s 与云盘/文件存储驱动的标准扩展层，负责动态建盘、挂盘与卸载。','k8s-storage',1],
 ['PV',2,'PersistentVolume（持久卷），集群里一块具体的底层存储资源对象。','k8s-storage',1],
 ['PVC',2,'PersistentVolumeClaim（持久卷申领），Pod 用来申请“需要多大、什么读写模式的存储”的订单。','k8s-storage',1],
 ['HPA',2,'水平 Pod 自动扩缩器：根据 CPU 或自定义负载指标自动增减工作负载的期望副本数。','k8s-autoscaling',1],
 ['allocatable',2,'节点真正可分给业务 Pod 的资源净额（等于机器总量减去内核、kubelet 和系统守护进程预留）。','scheduling-resources',1],
 ['etcd',2,'Kubernetes 控制面的强一致键值存储，用 Raft 多数派协议保存整个集群的对象声明与状态。','control-plane-consensus',1],
 ['调谐',2,'Reconciliation（调谐循环）：控制器不断对比“声明的期望状态”与“观察到的实际状态”并消除差异。','kubernetes-basics',1],
 ['亲和性',2,'Affinity：指导调度器把 Pod 优先或强制放到特定节点、或与某类 Pod 同机/反同机部署的规则。','scheduling-resources',1],
 ['污点',2,'Taint：打在节点上的“排斥标签”（如专用 GPU 节点），只有声明了对应容忍（Toleration）的 Pod 才能调度上去。','scheduling-resources',1],
 ['RBAC',3,'基于角色的访问控制：把权限授予角色，再把角色绑定给用户或服务账号，避免逐人硬编码授权。','iam-security',1],
 ['OIDC',3,'构建在 OAuth 2.0 之上的开放身份认证协议，用签名令牌向资源方证明“当前调用者是谁”。','iam-security',1],
 ['JWT',3,'JSON Web Token，带数字签名的结构化声明令牌；必须先验签名、签发者、受众与有效期才能采信。','iam-security',1],
 ['IaC',3,'基础设施即代码（如 Terraform）：用可进 Git 评审的声明文件创建和变更云资源，告别手工点控制台。','terraform-state',1],
 ['GitOps',3,'以 Git 仓库中的声明清单为唯一可信源，由集群内控制器持续把实际环境同步到目标版本并纠正漂移。','gitops-reconciliation',1],
 ['SRE',3,'站点可靠性工程：用软件工程、自动化和误差预算管理大规模分布式系统的可用性与演进速度。','slo',1],
 ['SLI',3,'服务质量指标：站在用户视角量化的真实好事件比例（例如“300ms 内返回正确账单的请求占比”）。','slo',1],
 ['SLO',3,'服务质量目标：要求 SLI 在统计窗口内达到的目标线（如 30 天内 ≥ 99.9%），剩余空间即错误预算。','slo',1],
 ['SLA',3,'服务等级协议：写入商业合同、未达标需承担赔付或履约责任的对外服务承诺。','slo',1],
 ['RPO',3,'恢复点目标：灾难发生时业务最多允许丢失多久以内的数据（决定备份与日志同步频率）。','resilience',1],
 ['RTO',3,'恢复时间目标：故障发生后必须在多长时间内让服务重新对用户可用（决定切换与演练自动化程度）。','resilience',1],
 ['p99',3,'99 分位延迟：把窗口内请求按耗时排序后排在 99% 位置的值；跨实例合并必须合直方图而非平均分位数。','observability',1],
 ['背压',3,'Backpressure：当下游处理不过来时，通过有界队列或拒绝信号让上游减速，防止内存被无界队列撑爆。','concurrency-pools',1],
 ['熔断',3,'下游持续故障时暂时快速失败、停止盲目打满下游，并定期放少量探测请求验证恢复的保护机制。','resilience',1],
 ['限流',3,'限制单位时间内放行的请求或 token 速率，在流量洪峰下守住系统有效吞吐而不雪崩。','elasticity',1],
 ['幂等',3,'同一个逻辑操作无论因超时重发执行一次还是多次，对底层资源产生的最终业务效果完全一致。','distributed-systems',1],
 ['Transformer',4,'现代大语言模型的核心架构，用自注意力横向汇总上下文信息、用前馈网络逐位置加工特征。','transformer-model',1],
 ['tokenizer',4,'分词器：按词表规则把原始字符串切分成离散词元（token）并映射成整数编号。','tokenization-embedding',1],
 ['词表',4,'模型认识的所有离散词元（子词/字符）与整数 ID 的双向对照表，决定嵌入表与输出打分层的行数。','tokenization-embedding',0],
 ['Embedding',4,'嵌入查表层：用词元整数 ID 作为行号，从权重矩阵里取出一行连续浮点数向量送入后续网络。','tokenization-embedding',1],
 ['logit',4,'模型最后一层输出、尚未经过 Softmax 归一化的原始候选词打分（可正可负）。','transformer-model',1],
 ['Attention',4,'注意力机制：当前位置发出查询（Q），与可见位置的键（K）算相关度权重，再按权重汇总对应的值（V）。','attention-mechanics',1],
 ['Softmax',4,'把一组任意实数打分指数化并除以总和，转换成“非负且相加等于 1”的概率分布；实现时先减最大值防溢出。','attention-mechanics',1],
 ['FFN',4,'前馈神经网络层：在注意力跨位置通信之后，对每个位置的向量独立做升维、非线性激活与降维变换。','transformer-block',1],
 ['LayerNorm',4,'层归一化：对单个词元位置的特征向量减均值、除标准差再做仿射缩放，稳定深层训练数值。','transformer-block',1],
 ['RMSNorm',4,'均方根归一化：省略减均值步骤、只按均方根缩放特征向量，计算更省，广泛用于现代大模型。','transformer-block',1],
 ['RoPE',4,'旋转位置编码：按词元位置角度成对旋转 Q 和 K 的分量，使点积自然只依赖两词元的相对距离。','position-encoding',1],
 ['SwiGLU',4,'现代大模型常用的门控前馈层变体，用一条 SiLU 激活分支门控另一条线性投影分支后再降维。','transformer-block',1],
 ['GQA',4,'分组查询注意力：让多个查询头（Q）共享同一组键头（K）和值头（V），显著压缩推理时的 KV Cache 显存。','model-serving',1],
 ['梯度',4,'损失函数对每个参数的偏导数，指示“参数往哪个方向微调能让预测误差变小”。','autograd-training',0],
 ['CUDA',5,'NVIDIA GPU 的并行计算平台与编程模型，负责组织核函数（kernel）在成千上万线程上运行。','gpu-execution',1],
 ['SM',5,'Streaming Multiprocessor（流多处理器），GPU 芯片上的核心执行单元块，负责调度和运行线程束。','gpu-execution',1],
 ['warp',5,'GPU 硬件调度的基本单位，通常由 32 条锁步执行的线程组成；连续对齐访存才能合并成最少内存事务。','gpu-execution',1],
 ['HBM',5,'高带宽显存（GPU 主显存）：容量大、总带宽极高，但相比片上 SRAM 每次读写延迟和能耗更高。','gpu-execution',1],
 ['Roofline',5,'屋顶线性能模型：用“算术强度（每搬运 1 字节能做多少次运算）”判断算子是卡在显存带宽还是卡在计算峰值。','roofline-model',1],
 ['FlashAttention',5,'不把巨大的 N×N 注意力矩阵写回高带宽显存，而是在片上高速缓存分块在线维护最大值与分母的精确注意力算法。','flash-attention-io',1],
 ['NVLink',5,'GPU 之间的高速专用直连通道，单机多卡集合通信带宽远高于普通主板 PCIe 总线。','gpu-execution',1],
 ['RoCE',5,'基于融合以太网的 RDMA 技术，允许跨机网卡绕过内核协议栈直接读写远端内存以降低多机训练通信延迟。','training-communication',1],
 ['rank',5,'分布式通信组内每个工作进程的唯一整数编号（0 到 world_size−1），决定它读哪片数据或管哪片参数。','ddp-code',0],
 ['DDP',5,'分布式数据并行：每张卡持有一份完整模型副本、各读不同数据切片，反向传播时用 AllReduce 平均梯度。','distributed-training',1],
 ['FSDP',5,'完全分片数据并行（对应 ZeRO-3 思想）：把参数、梯度和优化器状态切分到各卡，计算某层前临时收齐、算完即释放。','distributed-training',1],
 ['ZeRO',5,'零冗余优化器：消除数据并行中各卡重复保存的优化器状态（ZeRO-1）、梯度（ZeRO-2）与参数（ZeRO-3）显存。','distributed-training',1],
 ['TP',5,'张量并行：把同一层的大矩阵按列或按行切到多张卡上协同相乘，适合高带宽的机内 NVLink 互联。','tensor-parallel-math',1],
 ['PP',5,'流水线并行：把深层模型按层切分成多个阶段放到不同卡上，用微批次（microbatch）交替填充流水线减少气泡。','tensor-parallel-math',1],
 ['MoE',5,'混合专家模型：每层准备多个专家前馈网络，每个词元经路由器打分后只激活其中少数几个专家计算。','moe-routing',1],
 ['NCCL',5,'NVIDIA 集合通信库，针对机内 NVLink 与跨机高速网络优化多 GPU 的 AllReduce、AllGather 等通信原语。','training-communication',1],
 ['Gloo',5,'PyTorch 内置的跨平台集合通信后端，无需 GPU 即可在 CPU 多进程上实跑和验证分布式训练协议。','ddp-code',1],
 ['AllReduce',5,'集合通信原语：把所有进程对应位置的张量求和（或取平均），再让每个进程都拿到同一份完整结果。','training-communication',1],
 ['ReduceScatter',5,'集合通信原语：先把各卡张量对应求和，再按卡切分，使每张卡只保留归约结果中的自己那一片。','training-communication',1],
 ['AllGather',5,'集合通信原语：每张卡贡献自己手头的一小片张量，通信结束后每张卡都拼出完整张量（常用于 FSDP 前向聚参）。','training-communication',1],
 ['FP32',5,'32 位单精度浮点数（每元素 4 字节），常用于主权重与优化器动量累加，数值范围和尾数精度充足。','gpu-memory',1],
 ['FP16',5,'16 位半精度浮点数（每元素 2 字节），算得快省显存但动态范围窄，训练时需配合损失缩放器防下溢/上溢。','gpu-memory',1],
 ['BF16',5,'Brain Float 16（每元素 2 字节），指数位与 FP32 一样宽，不易溢出，现代 GPU 训练常直接替代 FP16。','gpu-memory',1],
 ['scaler',5,'GradScaler（梯度缩放器）：FP16 训练中先放大损失防梯度下溢，更新前反缩放并在出现 Inf/NaN 时安全跳过本步。','gpu-memory',1],
 ['DCP',5,'PyTorch Distributed Checkpoint：各 rank 并行读写分片检查点目录，并支持改变卡数或并行拓扑后重映射恢复。','checkpoint-recovery',1],
 ['Prefill',6,'预填充阶段：推理服务一次性并行处理用户输入的全部提示词，算出首个输出词并填好初始 KV Cache（偏算力密集）。','model-serving',1],
 ['Decode',6,'自回归解码阶段：每次只送入刚生成的 1 个词元，读取整段历史 KV Cache 逐词往后生成（偏显存带宽受限）。','model-serving',1],
 ['KV Cache',6,'键值缓存：推理时把历史词元在各层算好的 K 和 V 张量留在显存复用，避免每吐一个新词都重算整段前文。','model-serving',1],
 ['PagedAttention',6,'借鉴操作系统虚拟内存分页，把请求的 KV Cache 切成固定大小的块按需分配，消除连续显存预留碎片。','inference-performance',1],
 ['TTFT',6,'Time To First Token（首词元延迟）：从发出请求到收到第一个生成词元的耗时，含排队等待与 Prefill 计算。','inference-performance',1],
 ['TPOT',6,'Time Per Output Token：首个词元之后，每继续吐出一个后续词元的平均时间间隔，直接决定肉眼打字流畅度。','inference-performance',1],
 ['INT8',6,'8 位整数量化表示（每元素 1 字节），通过缩放因子把浮点权重或激活压缩一半以上以提升容量与带宽利用率。','quantization-serving',1],
 ['INT4',6,'4 位整数量化表示（每两元素打包占 1 字节），在可控精度损失下把大模型权重显存压缩至 FP16 的约四分之一。','quantization-serving',1],
 ['Agent',7,'智能体系统：在明确的任务边界内，由模型提议下一步、由受控运行时验权调工具并核对真实产物的执行闭环。','agent-runtime',0],
 ['MCP',7,'Model Context Protocol（模型上下文协议）：统一规定宿主应用怎样向工具服务端发现、验权并调用工具或读取资源。','mcp-protocol',1],
 ['schema',7,'结构契约（如 JSON Schema）：校验工具入参字段名和类型是否合法；注意格式合法绝不等于业务上有权限执行。','mcp-protocol',1],
 ['沙箱',7,'Sandbox：通过容器、微虚拟机、系统调用过滤与网络白名单隔离不可信代码或工具进程，限制失陷爆炸半径。','agent-sandbox',1],
 ['inbox',7,'接收端去重表：工具服务端在执行业务写入的同一事务里记下已处理的 operation_id，重试重发直接返回原回执。','agent-recovery',1],
 ['outbox',7,'事务发件箱：先把“业务状态变更”和“待发事件”写进同一本地事务，再由后台可靠投递，防止改了库却丢了通知。','message-delivery',1],
 ['fencing',7,'栅栏隔离令牌（Fencing Token）：每次换新执行者递增代际号，存储端拒绝任何携带旧代际号的僵尸进程滞后写入。','durable-workflows',1],
 ['租约',7,'Lease：带过期时间的执行所有权约定；注意发送端时钟以为租约未过期不代表远端没发生停顿，仍需接收方 fencing。','durable-workflows',0],
 ['RAG',7,'检索增强生成：先按问题检索获准且当前有效的外部资料片段放进上下文，再让模型基于证据作答并附上引用。','agent-retrieval',1],
 ['BM25',7,'经典词面相关性打分算法，综合词频、逆文档稀有度与文档长度归一化，擅长精确匹配专有名词、报错码与编号。','agent-retrieval',1],
 ['RRF',7,'倒数排名融合（Reciprocal Rank Fusion）：不直接相加不同量纲的分数，而是按多路检索各自的名次合并候选集。','agent-retrieval',1],
 ['nDCG',7,'归一化折损累计增益：评估检索排序质量的指标，高相关文档排在越靠前得分越高。','agent-retrieval',1],
 ['trace',7,'分布式追踪：用同一个 trace_id 把一次用户请求或 Agent 任务跨网关、模型和多个工具的完整调用树串起来。','agent-observability',0],
 ['span',7,'追踪跨度：一条 trace 里的单个工作片段（如一次模型调用或一次数据库写入），记录起止时间、父子关系与属性。','agent-observability',0],
 ['SSE',7,'Server-Sent Events：基于单向 HTTP 长连接按行推送文本事件流的标准协议，常用于流式返回大模型词元与进度。','agent-runtime',1],
 ['MLA',4,'多头潜在注意力（Multi-head Latent Attention）：将多头 Key 与 Value 联合投影压缩进低维潜在向量缓存，在几乎不损精度的前提下节省约 90% 推理 KV 显存。','attention-mechanics',1],
 ['PD分离',6,'预填充-解码分离部署（Prefill-Decode Disaggregation）：把算力密集的首字预填充与显存带宽密集的逐词解码拆到两组独立显卡池，经高速 RDMA 传 KV 缓存，彻底消除长提示词卡死在线吐字。','model-serving',1],
 ['Chunked Prefill',6,'分块预填充：把超长提示词切成固定词元小块（如每次 512 词），与正在逐字生成的解码请求拼在同一批次交替跑，防止单条万字输入独占显卡造成全局停顿。','model-serving',1],
 ['RadixAttention',6,'基数树前缀缓存：用前缀树（Radix Tree）管理历史请求的物理 KV 缓存块并按 LRU 自动淘汰，让多轮对话、少样本提示与分支搜索零拷贝共享公共前缀。','model-serving',1],
 ['Context Parallelism',5,'上下文并行（CP）：沿序列长度维度把几十万词元的超长文本切分到多张显卡上协同算注意力（如 Ring Attention 或 Ulysses All-to-All），突破单卡激活与 KV 显存极限。','distributed-training',1],
 ['Ring Attention',5,'环形上下文并行注意力：各卡持有长序列的一段 Query，同时让 Key/Value 分块沿多卡高速环网接力流转并与计算完全重叠，实现百万词元级无损注意力训练。','distributed-training',1],
 ['LoRA',5,'低秩自适应微调（Low-Rank Adaptation）：冻结原模型百亿参数，仅在权重旁并联两个极窄的低秩小矩阵 B·A 训练，省去 99% 梯度与 12Ψ 优化器状态显存。','autograd-training',1],
 ['QLoRA',5,'量化低秩微调：将冻结底座模型压成 4-bit NF4 格式常驻显存，仅用 BF16 训练旁路 LoRA 小矩阵，让单张消费级显卡也能微调百亿大模型。','autograd-training',1],
 ['CUDA Graph',5,'显卡计算图录制重放：把成百上千次琐碎算子启动一次性录制成静态整图，后续每步由 CPU 发一条指令让 GPU 自主重放全图，彻底消灭解码期 CPU 启动墙。','operator-profiling',1],
 ['torch.compile',5,'PyTorch 2 编译栈：由 TorchDynamo 捕获计算图、TorchInductor 自动生成融合 Triton/C++ 算子，零改业务代码减少显存往返；需警惕动态分支引发图断裂（Graph Break）。','operator-profiling',1],
 ['Triton',5,'块级 GPU 编程语言与编译器：以张量分块（Tile）而非单个线程为单位编写自定义融合算子，自动包办共享内存排布与合并访存优化。','operator-profiling',1],
 ['InfiniBand',5,'专为超算与千卡大模型集群设计的原生无损高速互连网络，具备链路层信用流控（Credit-Based Flow Control）、超低微秒延迟与硬件集合通信卸载。','gpu-cluster',1],
 ['RoCEv2',5,'基于融合以太网的 RDMA 协议：在标准 UDP/IP 以太网上跑零拷贝远程内存直读，性价比高，但强依赖 PFC 优先级流控与 ECN 显式拥塞通知防丢包死锁。','gpu-cluster',1],
 ['PFC',5,'基于优先级的流量控制（Priority Flow Control）：RoCE 无损网络中下游缓冲快满时向上游发暂停帧防丢包；配置不当易引发跨交换机环形暂停风暴死锁。','gpu-cluster',1],
 ['ECN',5,'显式拥塞通知（Explicit Congestion Notification）：交换机队列刚抬头时在数据包头打拥塞标记通知发送端提前温柔降速，避免动用粗暴的 PFC 急刹车。','gpu-cluster',1],
 ['ViT',4,'视觉 Transformer（Vision Transformer）：把一张图片切成 14×14 或 16×16 像素小方块（Patch）线性映射成视觉词元，与文本词元拼进同一序列统一建模。','tokenization-embedding',1],
 ['eBPF',1,'内核扩展伯克利包过滤器：无需重编内核即可在内核态安全挂载沙箱字节码，实现零拷贝套接字直通转发、超低开销网络策略与系统调用级可观测。','k8s-networking',1],
 ['Cilium',2,'基于 eBPF 的新一代云原生容器网络与安全方案：用内核哈希表与套接字直通取代冗长的千条 iptables 链表扫描，大幅降低大规模集群转发延迟。','k8s-networking',1],
 ['Service Mesh',2,'服务网格（如 Istio / Envoy）：将超时重试、mTLS 双向加密、金丝雀切流下沉到基础设施代理层（Sidecar 边车或 Ambient 节点无边车模式），对业务代码零侵入。','k8s-networking',1],
 ['LSM-Tree',1,'日志结构合并树（如 RocksDB）：把随机写全部转为内存跳表（MemTable）+ 磁盘顺序追加不可变 SSTable，后台分层归并（Compaction），专为超高写入吞吐设计。','database-index-locks',1],
 ['列式存储',1,'按列而非按行连续存放数据的分析型引擎（如 ClickHouse / Parquet）：聚合统计只读目标几列且同类数据压缩率极高，配合 SIMD 向量化扫描快百倍。','database-index-locks',1],
 ['Kafka',3,'基于分区顺序追加日志（Partitioned Log）的高吞吐流平台：消息落盘不随消费即删，支持多消费者组按位点（Offset）独立并发读取与历史重放。','message-delivery',1],
 ['约束解码',7,'结构化输出硬护栏（Constrained Decoding / XGrammar）：每步解码前用有限状态机（FSM）按 JSON Schema 动态掩码屏蔽违规词元，100% 保证工具参数语法合法。','agent-runtime',1],
 ['Subagent',7,'子智能体上下文隔离：主智能体遇到海量文件检索或独立子任务时派生拥有干净独立上下文窗口的子代理执行，只把精炼结论传回主对话防窗口污染。','agent-runtime',1],
 ['Computer Use',7,'视觉与图形界面操控智能体：在受控虚拟桌面或无头浏览器沙箱中通过“截图感知 → 坐标点击/键入 → 状态校验”闭环操作无 API 的传统软件与网页。','agent-runtime',1],
 ['延迟工具双网关',7,'规模化工具暴露范式（search_tools + execute_tool）：顶层仅常驻少数核心工具与统一执行网关，按需检索完整参数说明书而不动态改写顶层声明，稳守推理前缀 KV 缓存命中率。','mcp-protocol',1],
 ['工具可见性投影',7,'将工具箱严格拆分为“已注册、本轮可见、顶层常驻、获准执行”四态：搜到工具说明书只代表信息披露，每次调用仍须回到统一执行器重判权限。','mcp-protocol',1],
 ['多阶段上下文压缩',7,'长程会话瘦身机制：先定点折叠超长旧工具输出，再归档早期轮次；严格区分可回落的“当前窗口占用”与单调递增的“任务累计消耗”双账本。','agent-memory',1],
 ['成对调用裁剪',7,'压缩或裁剪对话历史时，强制将工具调用请求（tool_use）与工具返回结果（tool_result）成对同留或同裁，严防半截孤儿块引发下游模型接口报 400 协议错。','agent-memory',1],
 ['原话证据提取',7,'自动沉淀跨会话长期记忆时，强制绑定用户原话片段而非保存模型的猜测总结，检索前先过租户与未撤回硬资格过滤，杜绝脑补幻觉滚雪球自证。','agent-memory',1],
 ['陈旧证据失效',7,'测试或构建绿灯证据必须绑定当时的精确工作树哈希；一旦后续发生哪怕一行代码或配置改动，旧验证证据立即自动标为陈旧（Stale）强制重验。','agent-runtime',1],
 ['完成门禁',7,'宿主在将模型最终完工回复推送用户前执行的硬核拦截检查：核验无挂起子任务、无陈旧测试证据、无偷勾计划项，并严格区分完成、停止与预算耗尽终态。','agent-runtime',1],
 ['滚动滑窗脱敏',7,'流式输出隐私保护机制：维护略长于敏感模式前缀的保留窗口（Holdback Buffer），防止手机号或密钥被流式分块从中间劈开导致逐块正则漏检泄密。','agent-runtime',1],
 ['子智能体权限衰减',7,'派生子智能体时遵循窄上下文契约（禁复制全量父历史）与权限求交单调衰减（父有效权限 ∩ 子角色上限），父级中途降权时实时联动吊销在途子代理权限。','durable-workflows',1],
 ['迟到句柄回收',7,'异步取消竞态防护（Late Handle Reaper）：在子进程或沙箱创建完成瞬间原子检查任务取消墓碑位，当场销毁取消后才诞生的迟到句柄，消灭孤儿泄漏进程。','agent-sandbox',1],
 ['跨域授权隔离',7,'按执行通道、目标域名与动作类别隔离授权：终端联网、带登录态无头浏览器与外部 MCP 绝不互相借用联网批条，且只读模式硬上限压倒一切局部放行规则。','agent-security',1],
 ['快照游标重连',7,'流式长任务断线重连协议：下发带精确事件水位序号（snapshot_seq）的状态快照，再无缝推送大于该水位的增量事件流，实现刷新与跨端漫游不重不漏。','agent-recovery',1],
 ['工作区信任门禁',7,'克隆或打开外部陌生仓库时的首道供应链防线：未获人工显式路径与哈希授信前，一律禁跑仓库自带本地 MCP 子进程、钩子脚本与注入环境变量。','agent-security',1],
 ['前缀亲和路由',6,'多租户推理集群网关调度策略：按会话稳定前缀块哈希结合有界负载水位将多轮请求导向已驻留对应物理 KV 块的节点，避免轮询打散导致缓存命中归零。','model-serving',1],
 ['会话状态迁移',7,'平台热发版不断流机制：为持久化会话携带显式 schema_version 并通过纯函数单向升级链平滑演进结构，保留未知扩展字段防灰度回滚崩盘。','agent-recovery',1],
 ['统一无头内核',7,'跨终端架构范式：将主循环、工具网关、压缩与安全门禁收归唯一无头运行时内核（Headless Core），CLI、网页与桌面端仅作纯事件流渲染瘦壳。','agent-runtime',1],
 ['溢出落盘检视',7,'超大工具输出防爆窗机制：仅抽取头尾关键采样摘要送入模型窗口，同时将数兆完整原始输出转存受控会话临时文件供按行或正则分页精读。','agent-memory',1],
 ['审批哈希绑定',7,'高危操作人机审批防调包铁律（防 TOCTOU）：将规范化工具参数、目标文件哈希与工作树版本强绑入单次短时效令牌，底层一变旧批条即刻作废。','kairo-practice',1],
 ['读写调用栅栏',7,'单轮多工具并发调度协议：将无副作用只读调用并发扇出提速，遇到写文件或外部变更时树立串行栅栏隔离，并捕获一切单点异常保证结果块成对闭合。','mcp-protocol',1],
 ['唯一锚点补丁',7,'代码修改安全范式：拒绝高成本易截断的整文件重写，强制要求原始片段唯一命中上下文锚点并配合基线新鲜度锁与原子替换落盘。','agent-sandbox',1],
 ['宿主旁路事实',7,'防子智能体幻觉或被注入欺骗的独立核验源：由宿主内核直接生成受访域名、拦截事件与截图证据清单，主代理一律以宿主事实为准拒信口头自报。','agent-security',1],
 ['无损偏置均衡',4,'现代混合专家（MoE）负载均衡技术：不在损失函数中强加干扰语言主梯度的辅助惩罚，仅动态微调不入反传梯度的路由偏置分实现自然均衡。','moe-routing',1],
 ['分块预填充',6,'消除长提示词阻塞流式吐字的调度技术（Chunked Prefill）：将数万词长文切成小微块，每步顺带捎上在途解码词元同批前向，压平单字延迟毛刺。','model-serving',1],
 ['ReadIndex',3,'Raft/etcd 高性能线性一致读机制：主节点无需写磁盘日志，仅发一轮轻量心跳向多数派确认自身合法领导权并追平提交位点即可安全返回最新值。','control-plane-consensus',1]
];
const beginnerGlossaryMap=new Map(beginnerGlossary.map(([term,cat,def,ch,inline])=>[term,{term,cat,category:beginnerGlossaryCategories[cat],def,ch,inline}]));
const inlineGlossaryTerms=beginnerGlossary.filter(x=>x[4]).map(x=>x[0]).sort((a,b)=>b.length-a.length);
const inlineGlossaryRegex=new RegExp(inlineGlossaryTerms.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');

let activeGlossaryDialog=null,activeGlossaryPopover=null,activeGlossaryAnchor=null;
function closeGlossaryPopover(){
 if(activeGlossaryPopover){activeGlossaryPopover.remove();activeGlossaryPopover=null;activeGlossaryAnchor=null;}
}
function positionGlossaryPopover(){
 if(!activeGlossaryPopover||!activeGlossaryAnchor||!activeGlossaryAnchor.isConnected)return closeGlossaryPopover();
 const rect=activeGlossaryAnchor.getBoundingClientRect();
 if(rect.bottom<-20||rect.top>window.innerHeight+20)return closeGlossaryPopover();
 const pRect=activeGlossaryPopover.getBoundingClientRect();
 const left=Math.min(window.innerWidth-pRect.width-12,Math.max(12,rect.left+(rect.width-pRect.width)/2));
 const below=rect.bottom+8+pRect.height<=window.innerHeight-8;
 const top=below?rect.bottom+8:Math.max(12,rect.top-pRect.height-8);
 activeGlossaryPopover.style.left=Math.round(left)+'px';
 activeGlossaryPopover.style.top=Math.round(top)+'px';
}

function openGlossaryDialog(initialQuery=''){
 if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishGlossaryDialog(initialQuery));return;}
 closeGlossaryPopover();
 if(!activeGlossaryDialog){
  const dlg=document.createElement('dialog');
  dlg.className='reader-dialog glossary-dialog';
  dlg.setAttribute('aria-labelledby','glossary-dialog-title');
  dlg.innerHTML='<div class="reader-dialog-head"><h2 id="glossary-dialog-title">基础设施白话术语词典（'+beginnerGlossary.length+' 词）</h2><button type="button" data-glossary-close aria-label="关闭词典">关闭 ×</button></div>'+
   '<div class="glossary-dialog-controls"><input type="search" class="glossary-dialog-search" placeholder="输入缩写或概念，如 KV Cache、Pod、幂等、AllReduce…" aria-label="搜索术语"><div class="glossary-cats" role="tablist" aria-label="按技术领域筛选术语"><button type="button" class="active" data-glossary-cat="all">全部 ('+beginnerGlossary.length+')</button>'+
   beginnerGlossaryCategories.map((c,i)=>'<button type="button" data-glossary-cat="'+i+'">'+escapeHTML(c)+'</button>').join('')+'</div></div>'+
   '<div class="glossary-list" aria-live="polite"></div>';
  const input=dlg.querySelector('.glossary-dialog-search'),list=dlg.querySelector('.glossary-list');
  let currentCat='all';
  function render(){
   const q=input.value.trim().toLowerCase();
   const rows=beginnerGlossary.filter(([term,cat,def])=>(currentCat==='all'||String(cat)===currentCat)&&(!q||term.toLowerCase().includes(q)||def.toLowerCase().includes(q)||beginnerGlossaryCategories[cat].toLowerCase().includes(q)));
   if(!rows.length){list.innerHTML='<div class="glossary-empty">没有找到匹配“'+escapeHTML(input.value.trim())+'”的术语，试试缩短关键词或用全站搜索（⌘K / Ctrl+K）。</div>';return;}
   list.innerHTML=rows.map(([term,cat,def,ch])=>{
    const meta=typeof articleById==='function'?articleById(ch):null;
    const chLabel=meta?meta.number+' '+meta.title:ch;
    return '<article class="glossary-card"><div class="glossary-card-top"><strong>'+escapeHTML(term)+'</strong><span class="glossary-cat-pill">'+escapeHTML(beginnerGlossaryCategories[cat])+'</span></div><p>'+escapeHTML(def)+'</p><a href="'+escapeHTML(hostedPath('/article/'+ch+'/'))+'">深入讲解：'+escapeHTML(chLabel)+' →</a></article>';
   }).join('');
  }
  input.addEventListener('input',render);
  dlg.querySelector('.glossary-cats').addEventListener('click',e=>{
   const btn=e.target.closest('[data-glossary-cat]');
   if(!btn)return;
   currentCat=btn.dataset.glossaryCat;
   dlg.querySelectorAll('[data-glossary-cat]').forEach(b=>b.classList.toggle('active',b===btn));
   render();
  });
  const close=()=>{dlg.close();if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');};
  dlg.querySelector('[data-glossary-close]').addEventListener('click',close);
  dlg.addEventListener('close',()=>{if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');});
  dlg.addEventListener('click',e=>{if(e.target===dlg){const box=dlg.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)close();}});
  dlg._renderWith=q=>{currentCat='all';dlg.querySelectorAll('[data-glossary-cat]').forEach(b=>b.classList.toggle('active',b.dataset.glossaryCat==='all'));input.value=q||'';render();};
  document.body.appendChild(dlg);
  activeGlossaryDialog=dlg;
 }
 activeGlossaryDialog._renderWith(initialQuery);
 document.body.classList.add('reader-modal-open');
 if(!activeGlossaryDialog.open)activeGlossaryDialog.showModal();
 activeGlossaryDialog.querySelector('.glossary-dialog-search')?.focus({preventScroll:true});
}

function showGlossaryPopover(anchorEl,entry){
 closeGlossaryPopover();
 const pop=document.createElement('div');
 pop.className='glossary-popover';
 pop.setAttribute('role','dialog');
 pop.setAttribute('aria-label',entry.term+' 术语解释');
 const meta=typeof articleById==='function'?articleById(entry.ch):null;
 const chLabel=meta?meta.number+' '+(typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle(meta):meta.title):entry.ch;
 pop.innerHTML='<div class="glossary-pop-head"><div><strong>'+escapeHTML(entry.term)+'</strong><span class="glossary-cat-pill">'+escapeHTML(entry.category)+'</span></div><button type="button" class="glossary-pop-close" aria-label="关闭解释">×</button></div>'+
  '<p>'+escapeHTML(entry.def)+'</p>'+
  '<div class="glossary-pop-foot"><a href="'+escapeHTML(hostedPath('/article/'+entry.ch+'/'))+'">对应章节：'+escapeHTML(chLabel)+' →</a><button type="button" data-pop-all>全部词典 ↗</button></div>';
 document.body.appendChild(pop);
 activeGlossaryPopover=pop;
 activeGlossaryAnchor=anchorEl;
 positionGlossaryPopover();
 pop.querySelector('.glossary-pop-close').addEventListener('click',closeGlossaryPopover);
 pop.querySelector('[data-pop-all]').addEventListener('click',()=>openGlossaryDialog(entry.term));
}

function initInlineGlossary(article,signal){
 const skipSelector='pre,code,a,button,summary,figure,table,h1,h2,h3,h4,h5,h6,.glossary-term,.first-concept-term,.interactive,.position-lab,.callout>strong,.sec-human-callout>strong,.lecture-primer,.infra-insight-note,.chapter-mastery-card,.micro-sim-card';
 const seen=new Set();
 const blocks=article.querySelectorAll('.sec-human-prose > p, .module-human-lead > p, .article-section > p, .article-section > ul > li, .article-section > ol > li, .knowledge-point > p, .knowledge-point > ul > li');
 for(const block of blocks){
  if(seen.size>=24)break;
  const walker=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
  const textNodes=[];
  let node;
  while((node=walker.nextNode())){
   if(node.nodeValue&&node.nodeValue.length>=2&&!node.parentElement?.closest(skipSelector))textNodes.push(node);
  }
  for(const textNode of textNodes){
   if(seen.size>=24)break;
   const raw=textNode.nodeValue;
   inlineGlossaryRegex.lastIndex=0;
   let match,cursor=0,frag=null;
   while((match=inlineGlossaryRegex.exec(raw))!==null){
    const term=match[0],at=match.index;
    if(seen.has(term)||seen.size>=24)continue;
    const before=raw.slice(0,at),after=raw.slice(at+term.length);
    if(/[A-Za-z0-9_]/.test(term[0])&&/[A-Za-z0-9_.-]$/.test(before))continue;
    if(/[A-Za-z0-9_]/.test(term[term.length-1])&&/^[A-Za-z0-9_.-]/.test(after))continue;
    seen.add(term);
    if(!frag)frag=document.createDocumentFragment();
    if(at>cursor)frag.appendChild(document.createTextNode(raw.slice(cursor,at)));
    const span=document.createElement('span');
    span.className='glossary-term';
    span.tabIndex=0;
    span.setAttribute('role','button');
    span.dataset.glossaryTerm=term;
    span.textContent=term;
    frag.appendChild(span);
    cursor=at+term.length;
   }
   if(frag){
    if(cursor<raw.length)frag.appendChild(document.createTextNode(raw.slice(cursor)));
    textNode.replaceWith(frag);
   }
  }
 }
 article.addEventListener('click',e=>{
  const el=e.target.closest('.glossary-term');
  if(!el)return;
  e.stopPropagation();
  const entry=beginnerGlossaryMap.get(el.dataset.glossaryTerm);
  if(entry)showGlossaryPopover(el,entry);
 },{signal});
 article.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const el=e.target.closest?.('.glossary-term');
  if(!el)return;
  e.preventDefault();
  const entry=beginnerGlossaryMap.get(el.dataset.glossaryTerm);
  if(entry)showGlossaryPopover(el,entry);
 },{signal});
 document.addEventListener('click',e=>{
  if(activeGlossaryPopover&&!activeGlossaryPopover.contains(e.target)&&!e.target.closest?.('.glossary-term'))closeGlossaryPopover();
 },{signal});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeGlossaryPopover();},{signal});
 window.addEventListener('scroll',()=>{if(activeGlossaryPopover)positionGlossaryPopover();},{passive:true,signal});
 window.addEventListener('resize',()=>{if(activeGlossaryPopover)positionGlossaryPopover();},{passive:true,signal});
 signal.addEventListener('abort',closeGlossaryPopover,{once:true});
}

function readingMinutes(text){const han=(text.match(/[\u3400-\u9fff]/g)||[]).length,words=(text.replace(/[\u3400-\u9fff]/g,' ').match(/[A-Za-z0-9_]+/g)||[]).length;return han/350+words/180;}
// Last section and completion per chapter, kept in this browser only; entries older than 60 days are ignored.
function readingResumeStore(){const value=readStore('infraguide-reading-position',{});return value&&typeof value==='object'&&!Array.isArray(value)?value:{};}
function canonicalChapterFromPath(pathname){
 const clean=String(pathname||'').replace(/^\/infra-guide(?=\/)/,'');
 const m=clean.match(/^\/article\/([a-z0-9-]+)\/?$/);
 if(m)return m[1];
 const t=clean.match(/^\/track\/(cloud|ai|agent)\/?$/);
 if(!t)return '';return (typeof trackDefinitions!=='undefined'&&trackDefinitions[t[1]]?.start)||({cloud:'cloud-overview',ai:'transformer-model',agent:'agent-runtime'}[t[1]]||'');
}
function saveChapterReadingState(key,patch){
 const next=readingResumeStore(),prev=next[key]&&typeof next[key]==='object'?next[key]:{};
 next[key]={...prev,...patch,done:Boolean(prev.done||patch.done),at:Date.now()};
 const keys=Object.keys(next);if(keys.length>120)keys.sort((a,b)=>(next[a].at||0)-(next[b].at||0)).slice(0,keys.length-120).forEach(k=>delete next[k]);
 writeStore('infraguide-reading-position',next);
}
function initReadingProgress(article,toolbar,signal){
 const bar=document.createElement('span');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');
 const remaining=document.createElement('span');remaining.className='reading-remaining';
 toolbar.appendChild(bar);toolbar.querySelector('.reading-display')?.prepend(remaining);
 // Count prose a reader actually meets on the visible page.
 function computeVisibleMinutes(){
  const prose=[...article.querySelectorAll('h1,h2,h3,h4,p,li,th,td,figcaption,blockquote')].filter(el=>!el.closest('pre,details:not([open]),.reading-toolbar,.chapter-compass,.lecture-primer,.infra-insight-note,.chapter-mastery-card,.micro-sim-card,li li,blockquote p,td p')&&(!el.getClientRects||el.getClientRects().length>0)).map(el=>el.textContent).join(' ');
  return Math.max(3,Math.round(readingMinutes(prose)));
 }
 let total=computeVisibleMinutes();
 const key=location.pathname,chapterId=canonicalChapterFromPath(documentPathname());
 let shown='',markedDone=Boolean(readingResumeStore()[key]?.done);
 signal.addEventListener('abort',()=>{bar.remove();remaining.remove();},{once:true});
 return function update(recalc=false){
  if(recalc){total=computeVisibleMinutes();shown='';}
  // 0 at the page position where the chapter first fills the screen, 1 when its end reaches the bottom edge.
  const box=article.getBoundingClientRect(),top=box.top+window.scrollY,start=Math.max(0,top-window.innerHeight),end=Math.max(start+1,top+box.height-window.innerHeight);
  const ratio=Math.min(1,Math.max(0,(window.scrollY-start)/(end-start)));
  bar.style.transform='scaleX('+ratio.toFixed(4)+')';
  const left=Math.max(1,Math.ceil(total*(1-ratio)));
  const _en=(typeof getInfraLang==='function'&&getInfraLang()==='en');const text=_en?(ratio>=0.98?'Completed ✓':ratio<0.02?'~'+total+' min read':'~'+left+' min left'):(ratio>=0.98?'已读完':ratio<0.02?'约 '+total+' 分钟':'剩余约 '+left+' 分钟');
  if(text!==shown){shown=text;remaining.textContent=text;remaining.title='按正文字数估算，全文约 '+total+' 分钟';}
  if(ratio>=0.98&&!markedDone&&window.scrollY>0){markedDone=true;saveChapterReadingState(key,{chapter:chapterId,done:true});}
 };
}
function initReadingResume(toolbar,sections,signal){
 const key=location.pathname,store=readingResumeStore(),saved=store[key];
 const chapterId=canonicalChapterFromPath(documentPathname());
 const fresh=saved&&typeof saved.id==='string'&&Date.now()-Number(saved.at||0)<60*864e5;
 const target=fresh&&!location.hash&&sections.find(section=>section.id===saved.id);
 if(target&&target!==sections[0]&&!target.closest('details:not([open])')){
  const heading=target.matches('h3,h4')?target:target.querySelector('h2,summary');
  const note=document.createElement('p');note.className='reader-resume';
  const go=document.createElement('a');go.href=location.pathname+location.search+'#'+target.id;
  const _enRes=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  go.textContent=(_enRes?'Resume reading: ':'继续上次阅读：')+(heading?.textContent||'').trim().replace(/^(\d{2})(?=\D)/,'$1 · ')+' ↓';
  const close=document.createElement('button');close.type='button';close.setAttribute('aria-label','不再提示上次位置');close.textContent='×';
  note.append(go,close);toolbar.after(note);
  go.addEventListener('click',event=>{event.preventDefault();history.pushState(null,'',go.getAttribute('href'));note.remove();target.scrollIntoView({behavior:'instant',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});},{signal});
  close.addEventListener('click',()=>note.remove(),{signal});
  signal.addEventListener('abort',()=>note.remove(),{once:true});
 }
 let last=fresh?saved.id:'';
 return function remember(active){
  if(!active||active===last)return;last=active;
  const sec=sections.find(s=>s.id===active),heading=sec&&(sec.matches('h3,h4')?sec:sec.querySelector('h2,summary'));
  const label=(heading?.textContent||'').trim().replace(/^(\d{2})(?=\D)/,'$1 · ');
  saveChapterReadingState(key,{id:active,label,chapter:chapterId});
 };
}

function initModuleCompass(article,toolbar,signal){
 const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,'');
 const moduleId=cleanPath.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
 if(!moduleId||!toolbar||typeof articles==='undefined')return;
 const mod=typeof moduleFor==='function'&&moduleFor(moduleId);
 const modChapters=articles.filter(a=>a.module===moduleId);
 if(!mod||!modChapters.length)return;
 const doneSet=collectChapterStatus().done;
 const readCount=modChapters.filter(a=>doneSet.has(a.id)).length;
 const totalMins=modChapters.reduce((sum,a)=>sum+(chapterReadingMinutes[a.id]||14),0);
 const trackLabel=(typeof trackDefinitions!=='undefined'&&trackDefinitions[mod.track]?.label)||'系统知识';
 const modGuide=typeof plainModuleGuides==='object'&&plainModuleGuides?plainModuleGuides[moduleId]:null;
 const startCollapsed=false;
 const inserted=[],restores=[];

 let leadEl=null;
 if(modGuide){
  leadEl=document.createElement('section');
  leadEl.className='module-human-lead';
  leadEl.setAttribute('aria-label','本领域白话导读与生活比喻');
  const chainHTML=modChapters.map((a,idx)=>{
   const shortTitle=typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle(a):a.title.split(/[：:]/)[0];
   const chSub=typeof plainChapterGuides==='object'&&plainChapterGuides&&plainChapterGuides[a.id]?plainChapterGuides[a.id].subtitle:'';
   const genConcept=typeof conceptGenealogyCards==='object'&&conceptGenealogyCards&&conceptGenealogyCards[a.id]?conceptGenealogyCards[a.id].concept:'';
   const isDone=doneSet.has(a.id);
   const mfcMins=chapterReadingMinutes[a.id]||14;
   const mfcHasDeep=Boolean(chapterMicroSimMap[a.id]&&deepMicroSimDefinitions[chapterMicroSimMap[a.id]]);
   return '<a class="mfc-step'+(isDone?' is-done':'')+'" href="'+escapeHTML(hostedPath('/article/'+a.id+'/'))+'">'+
    '<span class="mfc-idx">第 '+(idx+1)+' 步 · '+escapeHTML(a.number)+' · 约 '+mfcMins+' 分钟'+(mfcHasDeep?' · ⚡ 双层沙盘':'')+(isDone?' ✓':'')+'</span>'+
    '<strong>'+escapeHTML(shortTitle)+'</strong>'+
    (genConcept?'<em class="mfc-concept">🧬 '+escapeHTML(genConcept)+'</em>':'')+
    (chSub?'<small>'+escapeHTML(chSub)+'</small>':'')+
   '</a>';
  }).join('');
  leadEl.innerHTML='<div class="mhl-eyebrow">📖 领域白话总览 · '+escapeHTML(mod.n+' '+mod.name)+'</div>'+
   '<h2>'+formatLectureInline(modGuide.headline)+'</h2>'+
   (Array.isArray(modGuide.story)?modGuide.story:[modGuide.story]).filter(Boolean).map(p=>'<p>'+formatLectureInline(p)+'</p>').join('')+
   (modGuide.analogy?'<aside class="pg-analogy-card"><strong>🏠 生活比喻秒懂本领域</strong><p>'+formatLectureInline(modGuide.analogy)+'</p></aside>':'')+
   '<div class="module-flow-chain" aria-label="本领域章节前后递进顺序"><div class="mfc-head"><strong>🗺️ 30 秒看清本领域 '+modChapters.length+' 章递进顺序</strong><span>从第 1 步顺着往下读，上一章刚好是下一章的铺垫</span></div><div class="mfc-grid">'+chainHTML+'</div></div>';
 }

 const compass=document.createElement('section');
 compass.className='chapter-compass module-compass'+(startCollapsed?' is-collapsed':'');
 compass.setAttribute('aria-label','本模块章节路线与阅读进度');
 const itemsHTML=modChapters.map(a=>{
  const mins=chapterReadingMinutes[a.id]||14,scene=chapterAnimatedScenes[a.id],isDone=doneSet.has(a.id);
  const prio=defaultChapterPriorityLabel(a.id);
  const shortTitle=typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle(a):a.title;
  const chSub=typeof plainChapterGuides==='object'&&plainChapterGuides&&plainChapterGuides[a.id]?plainChapterGuides[a.id].subtitle:'';
  return '<a class="module-compass-item'+(isDone?' is-done':'')+'" href="'+escapeHTML(hostedPath('/article/'+a.id+'/'))+'"><div><strong>'+escapeHTML(a.number+' '+shortTitle)+'</strong>'+(chSub?'<span class="module-item-sub">'+escapeHTML(chSub)+'</span>':'')+'<small>'+escapeHTML(prio)+' · 约 '+mins+' 分钟'+(scene?' · 动画 '+scene:'')+(isDone?' · ✓ 已读':'')+'</small></div><span>→</span></a>';
 }).join('');
 compass.innerHTML='<div class="compass-bar"><div class="compass-loc"><span class="compass-track">'+escapeHTML(trackLabel+' · '+mod.n+' '+mod.name)+'</span><span>共 '+modChapters.length+' 章 · 已读 '+readCount+'/'+modChapters.length+' · 合计约 '+totalMins+' 分钟</span></div><div class="module-compass-actions"><a class="compass-start-link" href="'+escapeHTML(hostedPath('/article/'+modChapters[0].id+'/'))+'">读本模块第 1 章 →</a><button type="button" class="compass-fold-btn" data-compass-fold aria-expanded="'+(!startCollapsed)+'">'+(startCollapsed?'展开章节清单 ▾':'收起清单 ▴')+'</button></div></div>'+
  '<div class="compass-body"><p class="compass-kicker">本模块下属 '+modChapters.length+' 章阅读清单（每章已配完整白话精讲与交互图示）：</p><div class="module-compass-grid">'+itemsHTML+'</div></div>';

 const insertAfter=article.querySelector(':scope > .reader-resume')||toolbar;
 if(leadEl){insertAfter.after(leadEl,compass);inserted.push(leadEl,compass);}
 else{insertAfter.after(compass);inserted.push(compass);}

 // Tuck dense formal reference blocks beneath the interactive concept map into a collapsible drawer
 const conceptMap=article.querySelector(':scope > .field-concept-map');
 const refBlocks=[...article.querySelectorAll(':scope > .concept-path, :scope > .knowledge-body, :scope > .field-map-practice, :scope > .knowledge-examples, :scope > .knowledge-references')];
 if(conceptMap&&refBlocks.length){
  const refDrawer=document.createElement('details');
  refDrawer.className='module-reference-drawer';
  const refBody=document.createElement('div');
  refBody.className='module-reference-drawer-body';
  refDrawer.innerHTML='<summary>📚 展开本领域详细术语定义汇编、推导公式与实验索引</summary>';
  refDrawer.appendChild(refBody);
  for(const b of refBlocks){
   const parent=b.parentNode,next=b.nextSibling;
   restores.push(()=>parent.insertBefore(b,next));
   refBody.appendChild(b);
  }
  conceptMap.after(refDrawer);
  inserted.push(refDrawer);
  const openIfHashInside=()=>{
   const hid=location.hash?decodeURIComponent(location.hash.slice(1)):'';
   const t=hid&&document.getElementById(hid);
   if(t&&refDrawer.contains(t)){
    for(let p=t;p&&p!==article;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
   }
  };
  openIfHashInside();
  window.addEventListener('hashchange',openIfHashInside,{signal});
  article.addEventListener('click',e=>{
   const a=e.target.closest('a[href*="#"]');
   if(!a)return;
   const hid=a.getAttribute('href').split('#')[1];
   const t=hid&&document.getElementById(decodeURIComponent(hid));
   if(t&&refDrawer.contains(t)){
    for(let p=t;p&&p!==article;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
   }
  },{signal});
 }

 const foldBtn=compass.querySelector('[data-compass-fold]');
 foldBtn.addEventListener('click',()=>{
  const next=!compass.classList.contains('is-collapsed');
  compass.classList.toggle('is-collapsed',next);
  foldBtn.setAttribute('aria-expanded',String(!next));
  foldBtn.textContent=next?'展开章节清单 ▾':'收起清单 ▴';
 },{signal});
 signal.addEventListener('abort',()=>{restores.reverse().forEach(fn=>fn());inserted.forEach(el=>el.remove());},{once:true});
}

function initChapterCompass(article,toolbar,signal){
 const chapterId=canonicalChapterFromPath(documentPathname());
 if(!chapterId){initModuleCompass(article,toolbar,signal);return;}
}

function initChapterCompanionTools(article,toolbar,signal){
 const chapterId=canonicalChapterFromPath(documentPathname());
 const display=toolbar?.querySelector('.reading-display');
 if(!display)return;
 const glossaryBtn=document.createElement('button');
 glossaryBtn.type='button';
 glossaryBtn.dataset.openGlossary='1';
 glossaryBtn.title='打开基础设施白话术语词典';
 glossaryBtn.textContent='术语';
 glossaryBtn.addEventListener('click',()=>openGlossaryDialog(''),{signal});
 display.querySelector('[data-reader-large]')?.before(glossaryBtn);
 signal.addEventListener('abort',()=>glossaryBtn.remove(),{once:true});
 if(!chapterId)return;
 // Enrich bottom continuation cards with estimated reading minutes & completion state.
 const doneSet=collectChapterStatus().done;
 for(const link of article.querySelectorAll('.article-nav a[href*="/article/"], .goal-reading-nav a[href*="/article/"]')){
  const nextId=new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
  const mins=nextId&&chapterReadingMinutes[nextId];
  if(!mins)continue;
  const small=link.querySelector('small');
  if(small&&!small.dataset.timed){
   small.dataset.timed='1';
   const dir=link.dataset.readingDirection;
   const status=doneSet.has(nextId)?' · ✓ 已读':'';
   small.textContent=dir==='next'?'下一篇 · 约 '+mins+' 分钟'+status+' →':'← 上一篇 · 约 '+mins+' 分钟'+status;
  }else if(!small&&!link.dataset.timed&&link.textContent.includes('下一章')){
   link.dataset.timed='1';
   link.textContent=link.textContent.replace(/\s*→$/,'（约 '+mins+' 分钟） →');
  }
 }
}
function collectChapterStatus(){
 const manual=readStore('cloudinfra-progress',{}),positions=readingResumeStore();
 const done=new Set(),inProgress=new Map();
 let latest=null;
 if(manual&&typeof manual==='object')for(const [k,v] of Object.entries(manual))if(v)done.add(k);
 const cutoff=Date.now()-60*864e5;
 for(const [pathKey,entry] of Object.entries(positions)){
  if(!entry||typeof entry!=='object'||Number(entry.at||0)<cutoff)continue;
  const id=entry.chapter||canonicalChapterFromPath(pathKey);
  if(!id)continue;
  if(entry.done)done.add(id);
  else if(entry.id&&entry.id!=='section-1'&&!done.has(id))inProgress.set(id,entry);
  if(entry.id&&(!latest||Number(entry.at||0)>Number(latest.at||0)))latest={id,path:pathKey,section:entry.id,label:entry.label||'',at:entry.at,done:Boolean(entry.done)};
 }
 for(const id of done)inProgress.delete(id);
 return {done,inProgress,latest};
}

function initHomeInteractive(signal){
 const panorama=document.querySelector('.request-panorama');
 if(panorama&&typeof homeRequestHops!=='undefined'&&Array.isArray(homeRequestHops)){
  const tabs=[...panorama.querySelectorAll('[data-hop-index]')];
  const domainEl=panorama.querySelector('[data-hop-domain]'),titleEl=panorama.querySelector('[data-hop-title]');
  const whatEl=panorama.querySelector('[data-hop-what]'),flowEl=panorama.querySelector('[data-hop-flow]'),riskEl=panorama.querySelector('[data-hop-risk]');
  const sceneLink=panorama.querySelector('[data-hop-scene]'),chapterLink=panorama.querySelector('[data-hop-chapter]');
  const prevBtn=panorama.querySelector('[data-hop-prev]'),nextBtn=panorama.querySelector('[data-hop-next]');
  let idx=0;
  function selectHop(nextIdx,focusTab=false){
   idx=Math.max(0,Math.min(homeRequestHops.length-1,nextIdx));
   const isEn=(typeof getInfraLang==='function'&&getInfraLang()==='en');
   const h=(isEn&&typeof homeRequestHopsEn!=='undefined'&&homeRequestHopsEn[idx])?homeRequestHopsEn[idx]:homeRequestHops[idx];
   tabs.forEach((btn,i)=>{btn.classList.toggle('active',i===idx);btn.setAttribute('aria-selected',String(i===idx));if(focusTab&&i===idx)btn.focus({preventScroll:true});});
   if(domainEl){domainEl.className='panorama-badge tag-'+h.tag;domainEl.textContent=h.no+' · '+h.domain;}
   if(titleEl)titleEl.textContent=h.title;
   if(whatEl)whatEl.textContent=h.what;
   if(flowEl)flowEl.textContent=h.flow;
   if(riskEl)riskEl.textContent=h.risk;
   if(sceneLink){sceneLink.href=hostedPath('/courses/?scene='+h.scene+(isEn?'&lang=en':''));sceneLink.textContent=isEn?('Watch 3-Min Animated Studio ('+h.scene+') ↗'):('看 3 分钟动画图解（'+h.scene+'） ↗');}
   if(chapterLink){chapterLink.href=hostedPath('/article/'+h.chapter+'/'+(isEn?'?lang=en':''));chapterLink.textContent=isEn?('Read Entry Chapter: '+h.chapterLabel+' →'):('读对应入门章：'+h.chapterLabel+' →');}
   if(prevBtn)prevBtn.disabled=idx===0;
   if(nextBtn)nextBtn.disabled=idx===homeRequestHops.length-1;
  }
  panorama.addEventListener('hop-lang-sync',()=>selectHop(idx,false),{signal});
  tabs.forEach(btn=>btn.addEventListener('click',()=>selectHop(Number(btn.dataset.hopIndex)),{signal}));
  panorama.querySelector('.panorama-rail')?.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight'){e.preventDefault();selectHop((idx+1)%homeRequestHops.length,true);}
   else if(e.key==='ArrowLeft'){e.preventDefault();selectHop((idx-1+homeRequestHops.length)%homeRequestHops.length,true);}
  },{signal});
  prevBtn?.addEventListener('click',()=>selectHop(idx-1),{signal});
  nextBtn?.addEventListener('click',()=>selectHop(idx+1),{signal});
 }
 const finder=document.querySelector('.persona-finder');
 if(finder){
  const pTabs=[...finder.querySelectorAll('[data-persona-tab]')];
  const panels=[...finder.querySelectorAll('[data-persona-panel]')];
  function selectPersona(id,focusTab=false){
   pTabs.forEach(t=>{const on=t.dataset.personaTab===id;t.classList.toggle('active',on);t.setAttribute('aria-selected',String(on));if(focusTab&&on)t.focus({preventScroll:true});});
   panels.forEach(p=>{p.hidden=p.dataset.personaPanel!==id;});
  }
  pTabs.forEach(t=>t.addEventListener('click',()=>selectPersona(t.dataset.personaTab),{signal}));
  finder.querySelector('.persona-tabs')?.addEventListener('keydown',e=>{
   if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
   e.preventDefault();
   const cur=Math.max(0,pTabs.findIndex(t=>t.classList.contains('active')));
   const next=e.key==='ArrowRight'?(cur+1)%pTabs.length:(cur-1+pTabs.length)%pTabs.length;
   selectPersona(pTabs[next].dataset.personaTab,true);
  },{signal});
 }
}

function initOutlineControls(signal){
 const fullOutline=document.getElementById('full-outline');
 if(!fullOutline)return;

 // Upgrade /outline/ top title, description, quick-jump pills, and fold legacy 3-col panorama into a sleek 1-line beginner guide!
 const mainCol=document.querySelector('main.collection');
 if(mainCol&&!mainCol.dataset.sixPillarOutlineReady){
  mainCol.dataset.sixPillarOutlineReady='1';
  const bc=mainCol.querySelector('.breadcrumb'),eye=mainCol.querySelector(':scope > .eyebrow'),h1=mainCol.querySelector(':scope > h1'),desc=mainCol.querySelector(':scope > p.description');
  if(bc){bc.innerHTML='<a href="'+escapeHTML(hostedPath('/'))+'">InfraAtlas</a><span>／ 六层全栈系统与智能底座大纲（99 章）</span>';bc.dataset.zhHtml=bc.innerHTML;}
  if(eye){eye.textContent='SIX-LAYER FULL-STACK CURRICULUM · 六大系统支柱 · 26 个核心子域 · 99 章精讲';eye.dataset.zhText=eye.textContent;}
  if(h1){h1.textContent='六层全栈系统与智能底座大纲';h1.dataset.zhText=h1.textContent;}
  if(desc){desc.textContent='从硅片缓存与智算互连、操作系统与网络内核、分布式存储与 PB 级 AI Data，到云原生可靠性、万卡大模型训推强化与生产级智能体运行时——全站 99 章 · 838 节按六层架构全景展开。';desc.dataset.zhText=desc.textContent;}
  const pathNav=mainCol.querySelector('.path-links');
  if(pathNav){
   pathNav.innerHTML=infraSixPillars.map(p=>{
    const cnt=p.groups.reduce((s,g)=>s+g.ids.length,0);
    return '<a href="#outline-pillar-'+p.id+'" data-jump-pillar="'+p.id+'">'+escapeHTML(p.code+' '+p.short)+' ('+cnt+') ↓</a>';
   }).join('')+
   '<a href="'+escapeHTML(hostedPath('/courses/?deck=overview'))+'">🎬 16:9 动画剧场 (126 幕) ↗</a>'+
   '<a href="'+escapeHTML(hostedPath('/roadmap/'))+'">🧭 7 大岗位学习路线 →</a>';
  }
  const pano=mainCol.querySelector(':scope > .domain-panorama');
  if(pano&&!pano.closest('details.outline-panorama-fold')){
   const fold=document.createElement('details');
   fold.className='interview-guide-fold outline-panorama-fold';
   const sum=document.createElement('summary');
   sum.innerHTML='<span>🧭 <b>零基础第一次看大纲？</b>点此展开「12 个生活直觉问题速览 · 3 分钟找准切入口」</span><em>展开新手导览 ▾</em>';
   pano.before(fold);
   fold.append(sum,pano);
  }
 }

 // Physically reorganize #full-outline from legacy 3-track (Cloud/AI/Agent) into 6 Full-Stack Pillars & 26 Open Sub-Domains!
 if(!fullOutline.dataset.sixPillarRebuilt){
  const chapterNodeMap=new Map();
  for(const a of fullOutline.querySelectorAll('.outline-chapter')){
   const chId=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
   if(chId&&!chapterNodeMap.has(chId))chapterNodeMap.set(chId,a);
  }
  if(chapterNodeMap.size>=90){
   fullOutline.dataset.sixPillarRebuilt='1';
   const h2=fullOutline.querySelector(':scope > h2');
   const introP=fullOutline.querySelector(':scope > p');
   if(h2){h2.textContent='六层全栈课程目录（01 硬件底座 → 06 智能体系统 · 共 99 章）';h2.dataset.zhText=h2.textContent;}
   if(introP){introP.textContent='全部 26 个核心子域默认展开以便直接扫读；可点击下方「01–06 系统层」或「基础必修 / 双层沙盘 / 收藏」胶囊一键聚焦目标章节。';introP.dataset.zhText=introP.textContent;}
   fullOutline.querySelectorAll(':scope > .outline-tree').forEach(t=>t.remove());

   infraSixPillars.forEach((p,pIdx)=>{
    const sec=document.createElement('section');
    sec.className='outline-tree pillar-outline-section pillar-tone-'+p.id;
    sec.id='outline-pillar-'+p.id;
    sec.dataset.pillarSection=p.id;
    const pChaptersTotal=p.groups.reduce((s,g)=>s+g.ids.filter(id=>chapterNodeMap.has(id)).length,0);
    const pDoneTotal=p.groups.reduce((s,g)=>s+g.ids.filter(id=>chapterNodeMap.get(id)?.dataset.readingState==='done').length,0);
    const head=document.createElement('div');
    head.className='pillar-outline-head';
    if(pIdx===0)head.id='outline-cloud'; // preserve legacy anchor fallback
    head.innerHTML=
     '<div class="poh-main"><div class="poh-title-row"><span class="poh-code">'+escapeHTML(p.code)+'</span><h3 class="poh-title">'+escapeHTML(p.label)+'</h3><span class="poh-en">'+escapeHTML(p.en)+'</span></div>'+
     '<p class="poh-desc">'+escapeHTML(p.desc)+'</p></div>'+
     '<div class="poh-meta"><span class="poh-count" data-poh-count>'+(pDoneTotal>0?'已读 '+pDoneTotal+' / ':'共 ')+pChaptersTotal+' 章</span>'+
     '<a class="poh-entry" href="'+escapeHTML(hostedPath(p.entry))+'">进入本层开篇 →</a></div>';
    sec.appendChild(head);

    const groupsWrap=document.createElement('div');
    groupsWrap.className='pillar-outline-groups';
    for(const g of p.groups){
     const links=g.ids.map(id=>chapterNodeMap.get(id)).filter(Boolean);
     if(!links.length)continue;
     const det=document.createElement('details');
     det.className='fp-outline-group';
     det.dataset.directoryModule=g.code.toLowerCase();
     det.dataset.fpGkey=p.id+':'+g.code;
     det.open=true;
     const doneInG=links.filter(l=>l.dataset.readingState==='done').length;
     const actInG=links.filter(l=>l.dataset.readingState==='active').length;
     const sum=document.createElement('summary');
     sum.innerHTML='<span class="fp-gcode">'+escapeHTML(g.code)+'</span><strong class="fp-gname">'+escapeHTML(g.name)+'</strong>'+
      ((doneInG||actInG)?'<em class="outline-module-progress">'+(doneInG?'已读 '+doneInG+'/'+links.length:'')+(doneInG&&actInG?' · ':'')+(actInG?'进行中 '+actInG:'')+'</em>':'')+
      '<span class="fp-gcount-pill">'+links.length+' 章</span>';
     det.appendChild(sum);
     const grid=document.createElement('div');
     grid.className='outline-group-grid';
     for(const link of links){
      const chId=new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]||'';
      link.dataset.pillar=p.id;
      link.dataset.chId=chId;
      const prioEl=link.querySelector('.chapter-priority');
      if(prioEl&&!link.dataset.zhPrio)link.dataset.zhPrio=(prioEl.dataset.zhText||prioEl.textContent||'').trim();
      // Clean main title text node while preserving .chapter-priority and .chapter-meta-badges!
      const tn=[...link.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
      if(tn){
       const meta=typeof articleById==='function'?articleById(chId):null;
       const cleanT=cleanPillarChapterTitles[chId];
       if(cleanT&&meta?.number){
        tn.textContent=' '+meta.number+' '+cleanT+' →';
       }
       link.dataset.zhMainText=tn.textContent;
      }
      grid.appendChild(link);
     }
     det.appendChild(grid);
     groupsWrap.appendChild(det);
    }
    sec.appendChild(groupsWrap);
    fullOutline.appendChild(sec);
   });
  }
 }

 const firstTree=fullOutline.querySelector('.outline-tree');
 if(!firstTree)return;
 const allChapters=[...fullOutline.querySelectorAll('.outline-chapter')];
 const detailsList=[...fullOutline.querySelectorAll('details[data-directory-module]')];
 if(!allChapters.length)return;

 // Ensure data-pillar, data-deepsim & .outline-plain-sub are populated BEFORE counting!
 for(const link of allChapters){
  const chId=link.dataset.chId||new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]||'';
  if(!link.dataset.pillar&&chId)link.dataset.pillar=chapterToPillarMap.get(chId)||'cloud';
  const prioEl=link.querySelector('.chapter-priority');
  if(prioEl&&!link.dataset.zhPrio)link.dataset.zhPrio=(prioEl.dataset.zhText||prioEl.textContent||'').trim();
  const hasDeepSim=Boolean(chId&&chapterMicroSimMap[chId]&&deepMicroSimDefinitions[chapterMicroSimMap[chId]]);
  if(hasDeepSim)link.dataset.deepsim='1';
  if(!link.querySelector('.outline-plain-sub')&&typeof plainChapterGuides==='object'&&plainChapterGuides){
   const sub=chId&&plainChapterGuides[chId]?.subtitle;
   if(sub){
    const span=document.createElement('span');
    span.className='outline-plain-sub';
    span.textContent='💡 '+sub+(hasDeepSim?' · ⚡ 双层沙盘':'');
    span.dataset.zhText=span.textContent;
    const badges=link.querySelector('.chapter-meta-badges');
    if(badges)badges.before(span);else link.appendChild(span);
   }
  }
 }

 const getPrio=link=>link.dataset.zhPrio||(link.querySelector('.chapter-priority')?.textContent||'').trim();
 const basicCount=allChapters.filter(l=>getPrio(l)==='基础必修').length;
 const spineCount=allChapters.filter(l=>{const p=getPrio(l);return p==='基础必修'||p==='岗位重点';}).length;
 const deepCount=allChapters.filter(l=>getPrio(l)==='专题深入').length;
 const starredCount=allChapters.filter(l=>l.dataset.starred==='1').length;
 const deepSimCount=allChapters.filter(l=>l.dataset.deepsim==='1').length;

 const bar=document.createElement('div');
 bar.className='outline-controls';
 bar.setAttribute('role','region');
 bar.setAttribute('aria-label','六层系统架构筛选与快速检索');
 bar.innerHTML=
  '<div class="outline-pillar-strip" role="tablist" aria-label="按六层系统架构筛选">'+
   '<button type="button" class="active" data-outline-pillar="all">🏛️ 全部六大系统层 ('+allChapters.length+')</button>'+
   infraSixPillars.map(p=>'<button type="button" data-outline-pillar="'+p.id+'">'+escapeHTML(p.code+' '+p.short)+' ('+allChapters.filter(l=>l.dataset.pillar===p.id).length+')</button>').join('')+
  '</div>'+
  '<div class="outline-controls-row2">'+
   '<div class="outline-filter-pills" role="group" aria-label="按阅读优先级筛选">'+
    '<button type="button" class="active" data-outline-filter="all">全部 ('+allChapters.length+')</button>'+
    '<button type="button" data-outline-filter="basic">新手必读 · 基础必修 ('+basicCount+')</button>'+
    '<button type="button" data-outline-filter="spine">核心主干 ('+spineCount+')</button>'+
    '<button type="button" data-outline-filter="deep">专题深入 ('+deepCount+')</button>'+
    '<button type="button" data-outline-filter="deepsim">⚡ 双层推演沙盘 ('+deepSimCount+')</button>'+
    '<button type="button" data-outline-filter="starred">⭐ 收藏与笔记 ('+starredCount+')</button>'+
   '</div>'+
   '<div class="outline-tools-right">'+
    '<input type="search" class="outline-search" placeholder="🔍 搜 99 章标题、编号或概念（如 KV Cache、RoCE、AI Data、GRPO）…" aria-label="按关键词筛选大纲章节">'+
    '<button type="button" data-outline-expand>收起全部子域</button>'+
    '<button type="button" data-export-notes>📥 导出笔记</button>'+
    '<button type="button" data-open-toolkit>显存·容量速算尺</button>'+
    '<button type="button" data-open-glossary>术语词典</button>'+
   '</div>'+
  '</div>'+
  '<p class="outline-filter-status" aria-live="polite" hidden></p>';
 firstTree.before(bar);

 let mode='all',pillarFilter='all',allExpanded=true;
 const searchInput=bar.querySelector('.outline-search'),expandBtn=bar.querySelector('[data-outline-expand]'),statusEl=bar.querySelector('.outline-filter-status');

 function applyFilter(){
  const isEnNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  const q=searchInput.value.trim().toLowerCase();
  const filtering=mode!=='all'||pillarFilter!=='all'||q.length>0;
  let shown=0;
  for(const link of allChapters){
   const prio=getPrio(link);
   const matchMode=mode==='all'||(mode==='basic'&&prio==='基础必修')||(mode==='spine'&&(prio==='基础必修'||prio==='岗位重点'))||(mode==='deep'&&prio==='专题深入')||(mode==='starred'&&link.dataset.starred==='1')||(mode==='deepsim'&&link.dataset.deepsim==='1');
   const chId=link.dataset.chId||'';
   const ed=getChapterEnBrief(chId);
   const enHay=ed?(ed.titleEn+' '+ed.dirTitleEn+' '+(ed.subtitleEn||'')):'';
   const matchQuery=!q||link.textContent.toLowerCase().includes(q)||(link.getAttribute('title')||'').toLowerCase().includes(q)||enHay.toLowerCase().includes(q);
   const matchPillar=pillarFilter==='all'||link.dataset.pillar===pillarFilter;
   const visible=matchMode&&matchPillar&&matchQuery;
   link.hidden=!visible;
   if(visible)shown++;
  }
  for(const d of detailsList){
   const hasVisible=[...d.querySelectorAll('.outline-chapter')].some(l=>!l.hidden);
   d.hidden=!hasVisible;
   if(filtering&&hasVisible)d.open=true;
   else if(!filtering)d.open=allExpanded;
  }
  for(const tree of fullOutline.querySelectorAll('.outline-tree')){
   tree.hidden=![...tree.querySelectorAll('.outline-chapter')].some(l=>!l.hidden);
  }
  if(filtering){
   statusEl.hidden=false;
   const pObj=infraSixPillars.find(x=>x.id===pillarFilter);
   const pName=pillarFilter==='all'?'':(isEnNow?(infraPillarMetaEn[pillarFilter]?.navLabel||pillarFilter):(pObj?pObj.code+' '+pObj.label:''));
   const modeNameZh={basic:'新手必读（基础必修）',spine:'核心主干（必修 + 岗位重点）',deep:'专题深入',deepsim:'双层推演沙盘',starred:'收藏与笔记章节',all:'全部优先级'}[mode]||'全部';
   const modeNameEn={basic:'Core Foundations',spine:'Role Spine',deep:'Advanced Deep-Dives',deepsim:'Dual-Layer Sandboxes',starred:'Bookmarked & Notes',all:'All Priorities'}[mode]||'All';
   const summaryParts=[pName,(mode!=='all'?(isEnNow?modeNameEn:modeNameZh):''),(q?(isEnNow?'matching "'+searchInput.value.trim()+'"':'含“'+searchInput.value.trim()+'”'):'')].filter(Boolean).join(' · ');
   statusEl.innerHTML=isEnNow
    ?('<span>Active Filter: <b>'+escapeHTML(summaryParts||'Filtered')+'</b> — Showing <b>'+shown+'</b> / '+allChapters.length+' chapters</span><button type="button" data-outline-reset>Reset Filters ×</button>')
    :('<span>当前筛选：<b>'+escapeHTML(summaryParts||'全部')+'</b> — 共匹配 <b>'+shown+'</b> / '+allChapters.length+' 章</span><button type="button" data-outline-reset>清除筛选 ×</button>');
   statusEl.querySelector('[data-outline-reset]')?.addEventListener('click',()=>{
    mode='all';pillarFilter='all';searchInput.value='';
    bar.querySelectorAll('[data-outline-pillar]').forEach(b=>b.classList.toggle('active',b.dataset.outlinePillar==='all'));
    bar.querySelectorAll('[data-outline-filter]').forEach(b=>b.classList.toggle('active',b.dataset.outlineFilter==='all'));
    applyFilter();
   });
  }else statusEl.hidden=true;
 }

 // Wire BOTH .outline-pillar-strip AND .outline-filter-pills!
 bar.querySelector('.outline-pillar-strip').addEventListener('click',e=>{
  const pBtn=e.target.closest('[data-outline-pillar]');
  if(!pBtn)return;
  pillarFilter=pBtn.dataset.outlinePillar;
  bar.querySelectorAll('[data-outline-pillar]').forEach(b=>b.classList.toggle('active',b===pBtn));
  applyFilter();
 },{signal});

 bar.querySelector('.outline-filter-pills').addEventListener('click',e=>{
  const btn=e.target.closest('[data-outline-filter]');
  if(!btn)return;
  mode=btn.dataset.outlineFilter;
  bar.querySelectorAll('[data-outline-filter]').forEach(b=>b.classList.toggle('active',b===btn));
  applyFilter();
 },{signal});

 document.querySelector('.path-links')?.addEventListener('click',e=>{
  const j=e.target.closest('[data-jump-pillar]');
  if(!j)return;
  const pid=j.dataset.jumpPillar;
  if(pillarFilter!=='all'&&pillarFilter!==pid){
   pillarFilter='all';
   bar.querySelectorAll('[data-outline-pillar]').forEach(b=>b.classList.toggle('active',b.dataset.outlinePillar==='all'));
   applyFilter();
  }
 },{signal});

 searchInput.addEventListener('input',applyFilter,{signal});
 expandBtn.addEventListener('click',()=>{
  const isEnNow=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  allExpanded=!allExpanded;
  detailsList.forEach(d=>{if(!d.hidden)d.open=allExpanded;});
  expandBtn.textContent=isEnNow?(allExpanded?'Collapse All Sub-Domains':'Expand All Sub-Domains'):(allExpanded?'收起全部子域':'展开全部子域');
 },{signal});
 bar.querySelector('[data-export-notes]')?.addEventListener('click',()=>exportStudyMarkdown(),{signal});
 bar.querySelector('[data-open-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog('ai'),{signal});
 bar.querySelector('[data-open-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});

 // Sync language if user arrived in EN mode!
 if(typeof getInfraLang==='function'&&getInfraLang()==='en')applyInfraLanguage('en');
}
function initRoadmapJumpRail(done,signal){
 if(typeof plainChapterGuides==='object'&&plainChapterGuides){
  for(const link of document.querySelectorAll('.roadmap-step a[id^="route-chapter-"]')){
   if(link.querySelector('.roadmap-plain-sub'))continue;
   const chId=new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
   const sub=chId&&plainChapterGuides[chId]?.subtitle;
   if(sub){
    const span=document.createElement('span');
    span.className='roadmap-plain-sub';
    span.textContent='💡 '+sub;
    link.appendChild(span);
   }
  }
 }
 for(const course of document.querySelectorAll('.complete-course')){
  const steps=[...course.querySelectorAll(':scope > .roadmap-step')];
  if(steps.length<2)continue;
  const trackId=course.closest('.route-block')?.id?.replace(/^route-/,'')||'cloud';
  const rail=document.createElement('nav');
  rail.className='stage-jump-rail';
  rail.setAttribute('aria-label','按阶段快速跳转');
  steps.forEach((step,idx)=>{
   if(!step.id)step.id='stage-'+trackId+'-'+(idx+1);
   const title=(step.querySelector('h3')?.textContent||'阶段 '+(idx+1)).trim();
   const links=[...step.querySelectorAll('a[id^="route-chapter-"]')];
   let mins=0,readCount=0;
   for(const a of links){
    const id=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
    if(id){mins+=chapterReadingMinutes[id]||15;if(done.has(id))readCount++;}
   }
   const chip=document.createElement('a');
   chip.className='stage-jump-chip';
   chip.href=location.pathname+location.search+'#'+step.id;
   chip.innerHTML='<b>0'+(idx+1)+'</b><span>'+escapeHTML(title)+'</span><small>'+(readCount?readCount+'/'+links.length+' 已读':links.length+' 章 · 约 '+mins+' 分')+'</small>';
   chip.addEventListener('click',e=>{e.preventDefault();step.scrollIntoView({behavior:'smooth',block:'start'});},{signal});
   rail.appendChild(chip);
  });
  (course.querySelector(':scope > summary')||steps[0]).after(rail);
 }
}

function initLabsHub(done,inProgress,signal){
 const nav=document.querySelector('.lab-track-nav');
 if(!nav)return;
 const units=[...document.querySelectorAll('.lab-learning-unit')];
 if(!units.length)return;

 const starters=[
  {track:'cloud',badge:'Cloud · 零依赖精选',title:'CPU 时间与请求等待是两笔账',env:'Python 3.9+ 标准库 · 10 秒跑完',why:'亲眼对比墙钟耗时与进程 CPU 记账，一眼看懂“机器空闲却请求很慢”。',targetId:'lab-cloud-cpu'},
  {track:'ai',badge:'AI · 零依赖精选',title:'手算 Attention 与逐词元增量计算',env:'Python 3.9+ 标准库 · 无需 GPU',why:'不用装 PyTorch 也能跑通因果掩码与 KV 缓存复用，验证误差为 0。',targetId:'lab-ai-attention'},
  {track:'agent',badge:'Agent · 零依赖精选',title:'重试两次，为什么只有一次业务效果',env:'Python 3.9+ 标准库 / SQLite',why:'模拟工具提交后进程崩溃，验证原操作号（op_id）如何防止重复写入。',targetId:'lab-agent-effects'}
 ];
 const shelf=document.createElement('section');
 shelf.className='labs-starter-shelf';
 shelf.setAttribute('aria-label','零配置新手入门实验精选');
 shelf.innerHTML='<div class="starter-shelf-head"><div><strong>第一次跑实验？先从这 3 个零配置脚本开始</strong><span>只需本机自带 Python 3.9+ 标准库，无需安装 Docker、K8s 或 GPU 驱动</span></div></div>'+
  '<div class="starter-shelf-grid">'+starters.map(s=>'<a class="starter-lab-card" data-starter-target="'+s.targetId+'" href="'+escapeHTML(hostedPath('/labs/?track='+s.track+'#'+s.targetId))+'"><small>'+escapeHTML(s.badge)+'</small><strong>'+escapeHTML(s.title)+'</strong><p>'+escapeHTML(s.why)+'</p><span>'+escapeHTML(s.env)+' →</span></a>').join('')+'</div>';
 nav.before(shelf);
 shelf.addEventListener('click',e=>{
  const card=e.target.closest('[data-starter-target]');
  if(!card)return;
  const localEl=document.getElementById(card.dataset.starterTarget);
  if(localEl&&!localEl.hidden){
   e.preventDefault();
   const parentOpt=localEl.closest('details.lab-optional');
   if(parentOpt)parentOpt.open=true;
   localEl.scrollIntoView({behavior:'smooth',block:'center'});
  }
 },{signal});

 const classify=unit=>{
  const env=(unit.querySelector('.lab-environment')?.textContent||'').trim();
  const kind=(unit.querySelector('.lab-evidence-kind')?.textContent||'').trim();
  if(kind.includes('目标环境手册'))return 'handbook';
  if(/标准库/.test(env)&&!/Docker|kind|Kubernetes|MySQL|PostgreSQL|Redis|Prometheus|Cilium|SPIRE|Kueue|Qdrant|QEMU/i.test(env))return 'stdlib';
  if(/Docker|kind|Kubernetes|MySQL|PostgreSQL|Redis|Prometheus|Cilium|SPIRE|Kueue|Qdrant|QEMU/i.test(env))return 'cluster';
  return 'local';
 };
 const unitData=units.map(unit=>{
  const cat=classify(unit);
  unit.dataset.labEnvCat=cat;
  const chHref=unit.querySelector('[data-lab-mechanism],[data-lab-run]')?.getAttribute('href')||'';
  const chId=chHref.match(/\/article\/([a-z0-9-]+)\//)?.[1]||'';
  const metaRow=unit.querySelector('.lab-unit-meta');
  if(chId&&metaRow){
   const wrap=document.createElement('span');
   wrap.className='chapter-meta-badges';
   const scene=chapterAnimatedScenes[chId];
   if(scene){const s=document.createElement('span');s.className='chapter-scene-pill';s.textContent='动画 '+scene;wrap.appendChild(s);}
   if(done.has(chId)){const b=document.createElement('span');b.className='chapter-status-pill is-done';b.textContent='✓ 章节已读';wrap.appendChild(b);}
   else if(inProgress.has(chId)){const b=document.createElement('span');b.className='chapter-status-pill is-active';b.textContent='章节阅读中';wrap.appendChild(b);}
   if(wrap.childNodes.length)metaRow.appendChild(wrap);
  }
  return {unit,cat,text:unit.textContent.toLowerCase()};
 });

 const countCat=c=>unitData.filter(u=>c==='all'||(c==='local'?(u.cat==='stdlib'||u.cat==='local'):u.cat===c)).length;
 const bar=document.createElement('div');
 bar.className='outline-controls lab-filter-bar';
 bar.setAttribute('role','region');
 bar.setAttribute('aria-label','按运行环境与关键词筛选实验');
 bar.innerHTML='<div class="outline-filter-pills" role="group" aria-label="按实验运行环境筛选">'+
  '<button type="button" class="active" data-lab-filter="all">全部 ('+unitData.length+')</button>'+
  '<button type="button" data-lab-filter="stdlib">零依赖 · 标准库 ('+countCat('stdlib')+')</button>'+
  '<button type="button" data-lab-filter="local">本机 Python / PyTorch ('+countCat('local')+')</button>'+
  '<button type="button" data-lab-filter="cluster">容器 / K8s / 数据库 ('+countCat('cluster')+')</button>'+
  '<button type="button" data-lab-filter="handbook">目标硬件手册 ('+countCat('handbook')+')</button></div>'+
  '<div class="outline-tools-right"><input type="search" class="outline-search lab-search-input" placeholder="搜实验名、.py 脚本或技术词…" aria-label="搜索实验任务"><button type="button" data-lab-compact aria-pressed="false" title="在紧凑两列目录与完整卡片之间切换">🗂️ 紧凑速览</button><button type="button" data-open-glossary>术语词典 ('+beginnerGlossary.length+')</button></div>'+
  '<p class="outline-filter-status" aria-live="polite" hidden></p>';
 nav.after(bar);

 const catalogPage=document.querySelector('.lab-catalog-page');
 const compactBtn=bar.querySelector('[data-lab-compact]');
 let isCompact=readStore('infraguide-labs-compact',false)===true;
 const syncCompact=()=>{
  catalogPage?.classList.toggle('is-compact-labs',isCompact);
  if(compactBtn){
   compactBtn.setAttribute('aria-pressed',String(isCompact));
   compactBtn.classList.toggle('active',isCompact);
   compactBtn.textContent=isCompact?'📋 展开详情':'🗂️ 紧凑速览';
  }
 };
 syncCompact();
 compactBtn?.addEventListener('click',()=>{
  isCompact=!isCompact;
  writeStore('infraguide-labs-compact',isCompact);
  syncCompact();
 },{signal});

 let mode='all';
 const searchInput=bar.querySelector('.lab-search-input'),statusEl=bar.querySelector('.outline-filter-status');
 const optDetails=[...document.querySelectorAll('details.lab-optional')];
 const savedOpt=new Map(optDetails.map(d=>[d,d.open]));
 function applyLabFilter(){
  const q=searchInput.value.trim().toLowerCase();
  const filtering=mode!=='all'||q.length>0;
  let shown=0;
  for(const item of unitData){
   const matchMode=mode==='all'||(mode==='local'?(item.cat==='stdlib'||item.cat==='local'):item.cat===mode);
   const matchQ=!q||item.text.includes(q);
   const vis=matchMode&&matchQ;
   item.unit.hidden=!vis;
   if(vis)shown++;
  }
  for(const d of optDetails){
   const hasVis=[...d.querySelectorAll('.lab-learning-unit')].some(u=>!u.hidden);
   d.hidden=filtering&&!hasVis;
   if(filtering&&hasVis)d.open=true;
   else if(!filtering)d.open=Boolean(savedOpt.get(d));
  }
  for(const sec of document.querySelectorAll('.lab-track-section')){
   sec.hidden=filtering&&![...sec.querySelectorAll('.lab-learning-unit')].some(u=>!u.hidden);
  }
  if(filtering){
   statusEl.hidden=false;
   const labelMap={all:'全部环境',stdlib:'零依赖 Python 标准库',local:'本机 Python / PyTorch',cluster:'容器 / K8s / 数据库',handbook:'目标硬件手册'}[mode];
   statusEl.innerHTML='<span>当前筛选：<b>'+escapeHTML(labelMap+(q?' · 含“'+searchInput.value.trim()+'”':''))+'</b>，共匹配 <b>'+shown+'</b> / '+unitData.length+' 项任务</span><button type="button" data-lab-reset>清除筛选 ×</button>';
   statusEl.querySelector('[data-lab-reset]')?.addEventListener('click',()=>{
    mode='all';searchInput.value='';
    bar.querySelectorAll('[data-lab-filter]').forEach(b=>b.classList.toggle('active',b.dataset.labFilter==='all'));
    applyLabFilter();
   });
  }else statusEl.hidden=true;
 }
 bar.querySelector('.outline-filter-pills').addEventListener('click',e=>{
  const btn=e.target.closest('[data-lab-filter]');
  if(!btn)return;
  mode=btn.dataset.labFilter;
  bar.querySelectorAll('[data-lab-filter]').forEach(b=>b.classList.toggle('active',b===btn));
  applyLabFilter();
 },{signal});
 searchInput.addEventListener('input',applyLabFilter,{signal});
 bar.querySelector('[data-open-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog('ai'),{signal});
 bar.querySelector('[data-open-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
}

function initProblemsHub(done,inProgress,signal){
 const firstTrack=document.querySelector('.problem-track');
 if(!firstTrack)return;
 const triage=document.createElement('section');
 triage.className='problem-triage-guide';
 triage.setAttribute('aria-label','基础设施排障三步心智模型');
 triage.innerHTML='<div class="triage-head"><strong>排障第一性原理：遇到线上异常，先按这 3 步缩小包围圈</strong><span>先定边界与等待类型，再点下方具体现象核对证据</span></div>'+
  '<div class="triage-steps">'+
  '<div class="triage-step"><span>01</span><div><b>找最后成功阶段</b><p>沿“DNS → TCP/TLS → 网关 → 进程 → 存储”顺藤摸瓜，先确认请求最后成功停在哪一跳。</p></div></div>'+
  '<div class="triage-step"><span>02</span><div><b>分清计算忙与排队等</b><p>CPU 低而响应慢，优先排查锁竞争、连接池耗尽、下游 I/O 等待或容器配额节流，切忌盲目加机器。</p></div></div>'+
  '<div class="triage-step"><span>03</span><div><b>看权威落盘而非口头状态</b><p>HTTP 200、Synced 绿灯或模型回答“已完成”都不算数，必须核对 Pod UID、WAL 连续性与接收方回执。</p></div></div></div>';
 firstTrack.before(triage);

 const tracks=[...document.querySelectorAll('.problem-track')];
 const allRows=[...document.querySelectorAll('.problem-list a')];
 for(const row of allRows){
  const chId=new URL(row.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
  const bodyDiv=row.querySelector('div');
  if(!chId||!bodyDiv)continue;
  const meta=typeof articleById==='function'?articleById(chId):null;
  const mins=chapterReadingMinutes[chId],scene=chapterAnimatedScenes[chId];
  const metaBar=document.createElement('div');
  metaBar.className='problem-meta-row';
  if(meta){
   const c=document.createElement('span');
   c.className='problem-ch-pill';
   c.textContent=meta.number+' '+(typeof chapterDirectoryTitle==='function'?chapterDirectoryTitle(meta):meta.title);
   metaBar.appendChild(c);
  }
  if(mins){const t=document.createElement('span');t.className='chapter-time-pill';t.textContent='约 '+mins+' 分钟';metaBar.appendChild(t);}
  if(scene){const s=document.createElement('span');s.className='chapter-scene-pill';s.textContent='动画 '+scene;metaBar.appendChild(s);}
  if(done.has(chId)){const b=document.createElement('span');b.className='chapter-status-pill is-done';b.textContent='✓ 已读';metaBar.appendChild(b);}
  else if(inProgress.has(chId)){const b=document.createElement('span');b.className='chapter-status-pill is-active';b.textContent='阅读中';metaBar.appendChild(b);}
  bodyDiv.appendChild(metaBar);
 }

 const countByTrack=id=>document.querySelectorAll('#problems-'+id+' .problem-list a').length;
 const bar=document.createElement('div');
 bar.className='outline-controls problem-controls';
 bar.setAttribute('role','region');
 bar.setAttribute('aria-label','故障现象领域筛选与检索');
 bar.innerHTML='<div class="outline-filter-pills" role="group" aria-label="按技术领域筛选故障现象">'+
  '<button type="button" class="active" data-problem-filter="all">全部现象 ('+allRows.length+')</button>'+
  '<button type="button" data-problem-filter="cloud">Cloud 排障 ('+countByTrack('cloud')+')</button>'+
  '<button type="button" data-problem-filter="ai">AI 训练与推理 ('+countByTrack('ai')+')</button>'+
  '<button type="button" data-problem-filter="agent">Agent 执行与权限 ('+countByTrack('agent')+')</button></div>'+
  '<div class="outline-tools-right"><input type="search" class="outline-search problem-search-input" placeholder="搜故障现象（如 403、OOM、超时）…" aria-label="搜索现场故障现象"><button type="button" data-open-glossary>术语词典 ('+beginnerGlossary.length+')</button></div>'+
  '<p class="outline-filter-status" aria-live="polite" hidden></p>';
 triage.after(bar);

 let mode='all';
 const searchInput=bar.querySelector('.problem-search-input'),statusEl=bar.querySelector('.outline-filter-status');
 function applyProblemFilter(){
  const q=searchInput.value.trim().toLowerCase();
  const filtering=mode!=='all'||q.length>0;
  let shown=0;
  for(const tr of tracks){
   const tKey=tr.id.replace(/^problems-/,'');
   const matchTrack=mode==='all'||mode===tKey;
   let visInTrack=0;
   for(const a of tr.querySelectorAll('.problem-list a')){
    const vis=matchTrack&&(!q||a.textContent.toLowerCase().includes(q));
    a.hidden=!vis;
    if(vis){shown++;visInTrack++;}
   }
   tr.hidden=visInTrack===0;
  }
  if(filtering){
   const isProbEn=typeof getInfraLang==='function'&&getInfraLang()==='en';
   statusEl.hidden=false;
   statusEl.innerHTML=isProbEn
    ?('<span>Matched <b>'+shown+'</b> / '+allRows.length+' production symptoms</span><button type="button" data-problem-reset>Show All ×</button>')
    :('<span>共匹配 <b>'+shown+'</b> / '+allRows.length+' 个现场问题</span><button type="button" data-problem-reset>显示全部 ×</button>');
   statusEl.querySelector('[data-problem-reset]')?.addEventListener('click',()=>{
    mode='all';searchInput.value='';
    bar.querySelectorAll('[data-problem-filter]').forEach(b=>b.classList.toggle('active',b.dataset.problemFilter==='all'));
    applyProblemFilter();
   });
  }else statusEl.hidden=true;
 }
 bar.querySelector('.outline-filter-pills').addEventListener('click',e=>{
  const btn=e.target.closest('[data-problem-filter]');
  if(!btn)return;
  mode=btn.dataset.problemFilter;
  bar.querySelectorAll('[data-problem-filter]').forEach(b=>b.classList.toggle('active',b===btn));
  applyProblemFilter();
 },{signal});
 searchInput.addEventListener('input',applyProblemFilter,{signal});
 bar.querySelector('[data-open-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog('ai'),{signal});
 bar.querySelector('[data-open-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
}

function readBookmarks(){
 const raw=readStore('infraguide-bookmarks',{});
 const set=new Set();
 if(raw&&typeof raw==='object'&&!Array.isArray(raw))for(const [k,v] of Object.entries(raw))if(v)set.add(k);
 return set;
}
function toggleBookmark(chId){
 const raw=readStore('infraguide-bookmarks',{});
 const store=(raw&&typeof raw==='object'&&!Array.isArray(raw))?raw:{};
 const next=!store[chId];
 if(next)store[chId]=Date.now();else delete store[chId];
 writeStore('infraguide-bookmarks',store);
 return next;
}
function readStudyNotes(){
 const raw=readStore('infraguide-notes',{});
 return (raw&&typeof raw==='object'&&!Array.isArray(raw))?raw:{};
}
function saveStudyNote(chId,text){
 const store=readStudyNotes();
 if(String(text||'').trim())store[chId]={text:String(text),at:Date.now()};
 else delete store[chId];
 writeStore('infraguide-notes',store);
}
function collectQuizSummary(){
 const state=readStore('infraguide-quiz-state',{});
 const qMap=typeof chapterQuizzes==='object'&&chapterQuizzes?chapterQuizzes:{};
 let answered=0,correct=0,total=0;
 for(const [chId,arr] of Object.entries(qMap)){
  if(!Array.isArray(arr))continue;
  total+=arr.length;
  const chAns=state&&typeof state[chId]==='object'?state[chId]:null;
  if(!chAns)continue;
  arr.forEach((item,idx)=>{
   if(typeof chAns[idx]==='number'){
    answered++;
    if(chAns[idx]===item.ans)correct++;
   }
  });
 }
 return {answered,correct,total};
}
function exportStudyMarkdown(){
 const {done}=collectChapterStatus();
 const bookmarks=readBookmarks();
 const notesObj=readStudyNotes();
 const quizSum=collectQuizSummary();
 const courseRaw=readStore('infraguide-course-progress',null);
 const courseDone=courseRaw?.done&&typeof courseRaw.done==='object'?Object.keys(courseRaw.done).filter(k=>courseRaw.done[k]).length:0;
 const checksRaw=readStore('cloudinfra-checks',{});
 const ivDone=checksRaw&&typeof checksRaw==='object'?Object.entries(checksRaw).filter(([k,v])=>k.startsWith('interview:')&&v).length:0;
 const totalChapters=typeof articles!=='undefined'&&Array.isArray(articles)?articles.length:82;
 const ivTotal=12+((typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)||Number(typeof interviewBankData==='object'&&interviewBankData?.totalBankCount)||0);
 const isEnMd = typeof getInfraLang === 'function' && getInfraLang() === 'en';
 const dateStr=new Date().toISOString().slice(0,10);
 const chMeta=id=>typeof articleById==='function'?articleById(id):null;
 const chSub=id=>typeof plainChapterGuides==='object'&&plainChapterGuides?.[id]?.subtitle||'';
 const lines=isEnMd?[
  '# InfraAtlas Six-Layer Systems & AI Infrastructure Study Notes',
  '',
  '> Exported: '+dateStr+' · Covering 01 Hardware Fabric -> 06 Agent Systems (99 Chapters)',
  '',
  '## 📊 Mastery Overview',
  '',
  '- **Chapters Completed**: '+done.size+' / '+totalChapters+' chapters',
  '- **16:9 Animated Studio**: '+courseDone+' / 126 episodes',
  '- **Scenario Diagnostics**: '+quizSum.correct+' / '+quizSum.answered+' correct ('+quizSum.total+' total)',
  '- **System Design Interview Bank**: '+ivDone+' / '+ivTotal+' mastered',
  '- **Bookmarked Chapters**: '+bookmarks.size+' · **Personal Notes**: '+Object.keys(notesObj).length,
  ''
 ]:[
  '# InfraAtlas 六层全栈系统学习笔记与复习提纲',
  '',
  '> 导出日期：'+dateStr+' · 覆盖 InfraAtlas 六层全栈系统（01 硬件体系 → 06 智能体系统 · 99 章）',
  '',
  '## 📊 学习进度总览',
  '',
  '- **章节深度阅读**：已读 '+done.size+' / '+totalChapters+' 章',
  '- **16:9 配音动画课**：已看 '+courseDone+' / 126 幕',
  '- **实战情境诊断题**：已答对 '+quizSum.correct+' / '+quizSum.answered+' 题（全站题库 '+quizSum.total+' 题）',
  '- **大厂高频面试题**：已掌握 '+ivDone+' / '+ivTotal+' 题',
  '- **重点收藏章节**：'+bookmarks.size+' 章 · **随手笔记**：'+Object.keys(notesObj).length+' 篇',
  ''
 ];
 const fmtTitle=id=>{
  const m=chMeta(id),eb=isEnMd?getChapterEnBrief(id):null;
  if(isEnMd&&eb?.titleEn)return (m?.number?m.number+' ':'')+eb.titleEn;
  return m?m.number+' '+m.title:id;
 };
 const fmtSub=id=>{
  const eb=isEnMd?getChapterEnBrief(id):null;
  return isEnMd?(eb?.subtitleEn||''):chSub(id);
 };
 if(bookmarks.size){
  lines.push(isEnMd?'## ⭐ Bookmarked Chapters':'## ⭐ 重点收藏章节','');
  for(const id of bookmarks){
   const title=fmtTitle(id),sub=fmtSub(id);
   lines.push('- **'+title+'**'+(done.has(id)?(isEnMd?' (✓ Read)':'（✓ 已读）'):'')+(sub?(isEnMd?'  \n  💡 Key Takeaway: ':'  \n  💡 一句话重点：')+sub:''));
  }
  lines.push('');
 }
 const noteKeys=Object.keys(notesObj).filter(k=>notesObj[k]?.text?.trim());
 if(noteKeys.length){
  lines.push(isEnMd?'## 📝 Personal Chapter Notes':'## 📝 章节随手笔记','');
  for(const id of noteKeys){
   lines.push('### '+fmtTitle(id),'',notesObj[id].text.trim(),'');
  }
 }
 if(!bookmarks.size&&!noteKeys.length){
  lines.push(isEnMd?'## 🧭 Recommended Core Reading Spine (Bookmark or take notes in any chapter to enrich this export)':'## 🧭 推荐起步必读清单（可在任意章节顶部点击「收藏」或「随手笔记」丰富本手册）','');
  for(const id of ['cloud-overview','linux-resource','vpc-network','database-index-locks','kubernetes-basics','transformer-model','gpu-memory','distributed-training','model-serving','rl-post-training','agent-runtime','agent-recovery']){
   if(chMeta(id))lines.push('- ['+(done.has(id)?'x':' ')+'] **'+fmtTitle(id)+'** — '+fmtSub(id));
  }
  lines.push('');
 }
 try{
  const blob=new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=(isEnMd?'InfraAtlas-Study-Notes-':'InfraAtlas-个人学习笔记-')+dateStr+'.md';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  if(typeof toast==='function')toast('已导出个人学习笔记 (.md)');
 }catch{}
}

function initInterviewEnhancements(signal){
 const filterBar=document.querySelector('.interview-filter');
 if(!filterBar||filterBar.querySelector('[data-interview-expand]'))return;
 if(!globalThis.__infraInterviewBankLoaded&&!(typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)&&!globalThis.__infraInterviewBankFailed){
  ensureInterviewBankLoaded(()=>{if(!signal?.aborted)initCollectionWorkbench();});
  return;
 }
 document.querySelectorAll('.interview-bank-card,.interview-bank-subhead,.interview-core-lead').forEach(el=>el.remove());

 // Collapse tall meta-instructions above the fold into a sleek 1-line expandable guide while keeping all DOM links intact
 const entrySec=document.querySelector('.interview-entry');
 if(entrySec&&!entrySec.closest('details.interview-guide-fold')&&entrySec.parentNode){
  const fold=document.createElement('details');
  fold.className='interview-guide-fold';
  const sum=document.createElement('summary');
  sum.innerHTML='<span>🧭 <b>第一次准备面试？</b>点此展开「六步复习路线 · 腾讯/阿里/字节岗位重点 · 岗位覆盖对照表 · 模拟面试入口」</span><em>展开指南 ▾</em>';
  const body=document.createElement('div');
  body.className='igf-body';
  entrySec.before(fold);
  fold.append(sum,body);
  const extras=[...document.querySelectorAll('main > details.interview-extra')];
  body.append(entrySec,...extras);
  signal?.addEventListener?.('abort',()=>{
   if(fold.parentNode){
    fold.before(entrySec,...extras);
    fold.remove();
   }
  },{once:true});
 }

 // Surface a scannable 10-second oral opener on the 12 core interview cards
 for(const coreCard of document.querySelectorAll('.interview-card')){
  const firstDd=(coreCard.querySelector('details dd')?.textContent||'').trim();
  const h3=coreCard.querySelector('h3');
  if(firstDd&&h3&&!coreCard.querySelector('.interview-core-lead')){
   const leadDiv=document.createElement('div');
   leadDiv.className='ibc-intent interview-core-lead';
   leadDiv.innerHTML='<b>⚡ 10 秒破题结论：</b><span>'+escapeHTML(firstDd)+'</span>';
   h3.after(leadDiv);
  }
 }

 const bankQuestions=typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)?interviewBankData.questions:[];
 const savedChecks=readStore('cloudinfra-checks',{});
 if(bankQuestions.length){
  const byTrack={cloud:[],ai:[],agent:[]};
  for(const q of bankQuestions)if(byTrack[q.track])byTrack[q.track].push(q);
  for(const [tKey,items] of Object.entries(byTrack)){
   const grp=document.querySelector('[data-interview-track="'+tKey+'"]');
   if(!grp||!items.length)continue;
   const subHead=document.createElement('div');
   subHead.className='interview-bank-subhead';
   subHead.innerHTML='<span class="ibc-badge">🔥 大厂高频深挖真题（+'+items.length+' 题）</span><span>全部配齐“面试官潜台词 + 30秒结论 + 核心机制 + 具象算例 + 生产边界 + 连环追问”</span>';
   grp.appendChild(subHead);
   for(const item of items){
    const card=document.createElement('div');
    card.className='interview-bank-card';
    card.dataset.bankCat=item.cat||'';
    card.dataset.bankArticle=item.article||'';
    card.dataset.bankId=item.id||'';
    const isChecked=Boolean(savedChecks&&savedChecks['interview:'+item.id]);
    const scene=chapterAnimatedScenes[item.article];
    const meta=typeof articleById==='function'?articleById(item.article):null;
    card.innerHTML='<div class="ibc-top"><span class="ibc-cat-pill">'+escapeHTML(item.cat||'高频追问')+'</span><span class="ibc-id-pill">'+(meta?escapeHTML(meta.number+' 关联'):'实战真题')+'</span></div>'+
     '<h3>'+escapeHTML(item.q)+'</h3>'+
     (item.intent?'<div class="ibc-intent"><b>🎯 面试官潜台词：</b><span>'+escapeHTML(item.intent)+'</span></div>':'')+
     '<details><summary>展开白话四步满分答法（结论 · 机制 · 算例 · 边界）</summary><dl>'+
     '<dt>30秒结论</dt><dd>'+escapeHTML(item.lead)+'</dd>'+
     '<dt>核心机制</dt><dd>'+escapeHTML(item.mechanism)+'</dd>'+
     '<dt>具象算例</dt><dd>'+escapeHTML(item.example)+'</dd>'+
     '<dt>生产边界</dt><dd>'+escapeHTML(item.boundary)+'</dd>'+
     '</dl></details>'+
     '<div class="interview-follow"><strong>继续追问</strong><p>'+escapeHTML(item.follow)+'</p></div>'+
     '<div class="interview-bottom"><label><input type="checkbox" data-check="interview:'+escapeHTML(item.id)+'"'+(isChecked?' checked':'')+'> 我能独立解释并回答追问</label>'+
     '<span class="interview-links">'+(scene?'<a href="'+escapeHTML(hostedPath('/courses/?scene='+scene))+'">动画图解 ('+escapeHTML(scene)+') ↗</a> · ':'')+
     '<a href="'+escapeHTML(hostedPath('/article/'+item.article+'/'))+'">深入章节'+(meta?' ('+escapeHTML(meta.number)+')':'')+' →</a></span></div>';
    grp.appendChild(card);
   }
  }
 }

 const allCardSelector='.interview-card, .interview-bank-card';
 const totalCards=document.querySelectorAll(allCardSelector).length;
 const updateProgressLine=()=>{
  const progEl=document.getElementById('interview-progress');
  if(!progEl)return;
  const cnt=[...document.querySelectorAll('[data-check^="interview:"]')].filter(i=>i.checked).length;
  const _enProg=(typeof getInfraLang==='function'&&getInfraLang()==='en');progEl.textContent=_enProg?('Self-assessed '+cnt+' / '+totalCards+' mastered (12 Core Pillars + '+bankQuestions.length+' Principal Deep-Dives) · Saved locally'):('已自评掌握 '+cnt+' / '+totalCards+(bankQuestions.length?'（含 12 道跨层必背母题 + '+bankQuestions.length+' 道大厂高频真题）':'')+' · 仅存当前浏览器');
 };
 updateProgressLine();
 const eyebrow=document.querySelector('.collection > .eyebrow');
 if(eyebrow&&bankQuestions.length)eyebrow.textContent='INTERVIEW HUB · '+totalCards+' 道大厂高频真题与白话拆解';

 const extra=document.createElement('div');
 extra.className='interview-flashcard-tools';
 extra.innerHTML='<button type="button" class="flashcard-launch-btn" data-interview-flashcard aria-pressed="false">🃏 抽卡盲测模式 ('+totalCards+'题)</button>'+
  '<button type="button" data-interview-unmastered aria-pressed="false">只看未掌握</button>'+
  '<button type="button" data-interview-expand>全部展开核对</button>'+
  '<button type="button" data-open-glossary>白话术语词典</button>'+
  '<input type="search" class="outline-search interview-search-input" data-interview-search placeholder="搜真题关键词（如 GRPO、KV Cache、OOM、Raft、幂等）…" aria-label="即时搜索面试题">';
 filterBar.after(extra);
 let onlyUnmastered=false,allOpen=false,deckOpen=false;
 const fcBtn=extra.querySelector('[data-interview-flashcard]'),unBtn=extra.querySelector('[data-interview-unmastered]'),expBtn=extra.querySelector('[data-interview-expand]'),searchInp=extra.querySelector('[data-interview-search]');

 const deckPanel=document.createElement('section');
 deckPanel.className='flashcard-deck-panel';
 deckPanel.setAttribute('aria-label','面试核心题抽卡主动回忆工作台');
 deckPanel.hidden=true;
 extra.after(deckPanel);

 let deckCards=[],deckIdx=0,revealed=false;
 const trackNames={cloud:'Cloud Infra',ai:'AI Infra',agent:'Agent Infra'};
 function buildDeck(shuffle=false){
  const activeTrack=filterBar.querySelector('[data-interview-filter].active')?.dataset.interviewFilter||'all';
  const q=(searchInp?.value||'').trim().toLowerCase();
  const pool=[];
  for(const grp of document.querySelectorAll('[data-interview-track]')){
   const t=grp.dataset.interviewTrack||'cloud';
   if(activeTrack!=='all'&&t!==activeTrack)continue;
   for(const card of grp.querySelectorAll(allCardSelector)){
    const inp=card.querySelector('input[data-check]');
    if(onlyUnmastered&&inp?.checked)continue;
    if(q&&!card.textContent.toLowerCase().includes(q))continue;
    pool.push({card,track:t,inp});
   }
  }
  if(shuffle){
   for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
  }
  deckCards=pool;
  deckIdx=0;
  revealed=false;
 }
 function renderDeck(){
  if(!deckOpen)return;
  if(!deckCards.length){
   deckPanel.innerHTML='<div class="fc-empty"><strong>🎉 当前筛选范围内题目已全部掌握或无匹配项！</strong><button type="button" class="wc-btn" data-fc-reset-filter>重置筛选查看全部 '+totalCards+' 题</button></div>';
   return;
  }
  if(deckIdx>=deckCards.length)deckIdx=0;
  if(deckIdx<0)deckIdx=deckCards.length-1;
  const item=deckCards[deckIdx];
  const q=(item.card.querySelector('h3')?.textContent||'').trim();
  const intent=(item.card.querySelector('.ibc-intent span')?.textContent||'').trim();
  const follow=(item.card.querySelector('.interview-follow p')?.textContent||'').trim();
  const dlHTML=item.card.querySelector('details dl')?.outerHTML||'';
  const linksHTML=item.card.querySelector('.interview-links')?.innerHTML||'';
  const isDone=Boolean(item.inp?.checked);
  const masteredTotal=[...document.querySelectorAll('[data-check^="interview:"]')].filter(i=>i.checked).length;

   const _enDeck=(typeof getInfraLang==='function'&&getInfraLang()==='en');
   const enPitchBox=item.card.querySelector('.ibc-en-pitch-panel');
   const enFollowTxt=(enPitchBox?.querySelector('.ibc-en-f')?.textContent||'').replace(/^⚡\s*Follow-Up Defense:\s*/,'').trim();
   const enAnsHTML=enPitchBox?('<div class="ibc-en-pitch-panel" style="margin:0"><p class="ibc-en-a">'+escapeHTML(enPitchBox.querySelector('.ibc-en-a')?.textContent||'')+'</p>'+(enFollowTxt?'<p class="ibc-en-f"><strong>⚡ Follow-Up Defense:</strong> '+escapeHTML(enFollowTxt)+'</p>':'')+'</div>'):dlHTML;
   deckPanel.innerHTML=_enDeck
    ?('<div class="fc-head">'+
      '<div class="fc-meta"><span class="dt-badge">ACTIVE RECALL</span><strong>Card '+(deckIdx+1)+' / '+deckCards.length+'</strong><span class="fc-track-pill">'+escapeHTML(trackNames[item.track]||item.track)+'</span>'+(isDone?'<span class="chapter-status-pill is-done">✓ Mastered</span>':'')+'</div>'+
      '<div class="fc-actions"><span class="fc-score">Mastered '+masteredTotal+' / '+totalCards+'</span><button type="button" class="wc-btn" data-fc-shuffle>🔀 Shuffle</button><button type="button" class="wc-btn" data-fc-close>Close ×</button></div></div>'+
      '<div class="fc-stage">'+
      '<h3 class="fc-question">'+escapeHTML(q)+'</h3>'+
      (enFollowTxt?'<div class="fc-followup"><b>⚡ Interviewer Follow-Up Trap:</b> <span>'+escapeHTML(enFollowTxt)+'</span></div>':'')+
      (!revealed
       ?'<button type="button" class="fc-reveal-btn" data-fc-reveal>💡 Pitch your 60s answer out loud (Conclusion → Mechanism → Math → Guardrail), then click to flip ↻</button>'
       :'<div class="fc-answer">'+enAnsHTML+(linksHTML?'<div class="fc-links">Deep-Dive &amp; 16:9 Studio: '+linksHTML+'</div>':'')+'</div>'+
        '<div class="fc-rate-bar"><button type="button" class="fc-rate-btn retry" data-fc-rate="retry">🤔 Needs Retry · Keep in Queue →</button><button type="button" class="fc-rate-btn pass" data-fc-rate="pass">✅ Nailed It · Mark Mastered &amp; Next →</button></div>')+
      '</div>'+
      '<div class="fc-nav"><button type="button" class="wc-btn" data-fc-prev>← Previous</button><span>Active recall boosts system design retention 3× vs passive reading</span><button type="button" class="wc-btn" data-fc-next>Next Card →</button></div>')
    :('<div class="fc-head">'+
      '<div class="fc-meta"><span class="dt-badge">主动回忆抽卡</span><strong>第 '+(deckIdx+1)+' / '+deckCards.length+' 题</strong><span class="fc-track-pill">'+escapeHTML(trackNames[item.track]||item.track)+'</span>'+(isDone?'<span class="chapter-status-pill is-done">✓ 已掌握</span>':'')+'</div>'+
      '<div class="fc-actions"><span class="fc-score">总掌握 '+masteredTotal+' / '+totalCards+'</span><button type="button" class="wc-btn" data-fc-shuffle>🔀 随机洗牌</button><button type="button" class="wc-btn" data-fc-close>收起 ×</button></div></div>'+
      '<div class="fc-stage">'+
      '<h3 class="fc-question">'+escapeHTML(q)+'</h3>'+
      (intent?'<div class="ibc-intent"><b>🎯 面试官潜台词：</b><span>'+escapeHTML(intent)+'</span></div>':'')+
      (follow?'<div class="fc-followup"><b>面试官连环追问：</b><span>'+escapeHTML(follow)+'</span></div>':'')+
      (!revealed
       ?'<button type="button" class="fc-reveal-btn" data-fc-reveal>💡 先在脑中按“结论 → 机制 → 算例 → 边界”默述 30 秒，点击翻转核对参考答案 ↻</button>'
       :'<div class="fc-answer">'+dlHTML+(linksHTML?'<div class="fc-links">关联深读与动画：'+linksHTML+'</div>':'')+'</div>'+
        '<div class="fc-rate-bar"><button type="button" class="fc-rate-btn retry" data-fc-rate="retry">🤔 卡壳了 · 留待下轮重测 →</button><button type="button" class="fc-rate-btn pass" data-fc-rate="pass">✅ 已能脱稿讲清 · 标记掌握并下一题 →</button></div>')+
      '</div>'+
      '<div class="fc-nav"><button type="button" class="wc-btn" data-fc-prev>← 上一题</button><span>快捷键提示：点击翻转自检比直接看答案记忆留存率高 3 倍</span><button type="button" class="wc-btn" data-fc-next>下一题 →</button></div>');
 }

 deckPanel.addEventListener('click',e=>{
  if(e.target.closest('[data-fc-reveal]')){revealed=true;renderDeck();return;}
  if(e.target.closest('[data-fc-prev]')){deckIdx--;revealed=false;renderDeck();return;}
  if(e.target.closest('[data-fc-next]')){deckIdx++;revealed=false;renderDeck();return;}
  if(e.target.closest('[data-fc-shuffle]')){buildDeck(true);renderDeck();return;}
  if(e.target.closest('[data-fc-close]')){deckOpen=false;deckPanel.hidden=true;fcBtn.classList.remove('active');fcBtn.setAttribute('aria-pressed','false');return;}
  if(e.target.closest('[data-fc-reset-filter]')){
   onlyUnmastered=false;if(searchInp)searchInp.value='';unBtn.classList.remove('active');unBtn.setAttribute('aria-pressed','false');
   syncUnmastered();buildDeck(false);renderDeck();return;
  }
  const rate=e.target.closest('[data-fc-rate]')?.dataset.fcRate;
  if(rate){
   const cur=deckCards[deckIdx];
   if(cur?.inp){
    const want=rate==='pass';
    if(cur.inp.checked!==want){
     cur.inp.checked=want;
     cur.inp.dispatchEvent(new Event('change',{bubbles:true}));
    }
   }
   if(onlyUnmastered&&rate==='pass'){buildDeck(false);}else{deckIdx++;revealed=false;}
   renderDeck();
  }
 },{signal});

 deckPanel._rerenderDeck=renderDeck;
 fcBtn.addEventListener('click',()=>{
  deckOpen=!deckOpen;
  deckPanel.hidden=!deckOpen;
  fcBtn.classList.toggle('active',deckOpen);
  fcBtn.setAttribute('aria-pressed',String(deckOpen));
  if(deckOpen){buildDeck(false);renderDeck();}
 },{signal});

 function syncUnmastered(){
  const activeTrack=filterBar.querySelector('[data-interview-filter].active')?.dataset.interviewFilter||'all';
  const q=(searchInp?.value||'').trim().toLowerCase();
  for(const grp of document.querySelectorAll('[data-interview-track]')){
   const trackMatch=activeTrack==='all'||grp.dataset.interviewTrack===activeTrack;
   let vis=0,bankVis=0;
   for(const card of grp.querySelectorAll(allCardSelector)){
    const checked=Boolean(card.querySelector('input[data-check]')?.checked);
    const matchQ=!q||card.textContent.toLowerCase().includes(q);
    const show=trackMatch&&(!onlyUnmastered||!checked)&&matchQ;
    card.hidden=!show;
    if(show){vis++;if(card.classList.contains('interview-bank-card'))bankVis++;}
   }
   const sub=grp.querySelector('.interview-bank-subhead');
   if(sub)sub.hidden=bankVis===0;
   grp.hidden=!trackMatch||vis===0;
  }
  if(deckOpen){buildDeck(false);renderDeck();}
 }
 unBtn.addEventListener('click',()=>{
  onlyUnmastered=!onlyUnmastered;
  unBtn.classList.toggle('active',onlyUnmastered);
  unBtn.setAttribute('aria-pressed',String(onlyUnmastered));
  syncUnmastered();
 },{signal});
 searchInp?.addEventListener('input',syncUnmastered,{signal});
 filterBar.addEventListener('click',()=>requestAnimationFrame(syncUnmastered),{signal});
 document.addEventListener('change',e=>{
  if(e.target?.matches?.('input[data-check^="interview:"]')){
   requestAnimationFrame(updateProgressLine);
   if(onlyUnmastered)syncUnmastered();else if(deckOpen)renderDeck();
  }
 },{signal});
 expBtn.addEventListener('click',()=>{
  allOpen=!allOpen;
  document.querySelectorAll('.interview-card details, .interview-bank-card details').forEach(d=>{d.open=allOpen;});
  expBtn.textContent=allOpen?'全部收起自测':'全部展开核对';
 },{signal});
 extra.querySelector('[data-open-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
}

function initWorkshopCoachBar(signal){
 const nav=document.querySelector('.workshop-nav');
 if(!nav||typeof nav.after!=='function')return;
 if(!globalThis.__infraInterviewBankLoaded&&!Object.keys((typeof interviewBankData==='object'&&interviewBankData?.workshopGuides)||{}).length&&!globalThis.__infraInterviewBankFailed){
  ensureInterviewBankLoaded(()=>{if(!signal?.aborted)initCollectionWorkbench();});
  return;
 }
 const unitSlug=documentPathname().match(/^\/interview\/([a-z0-9-]+)\/?$/)?.[1]||'';
 const wg=unitSlug&&typeof interviewBankData==='object'&&interviewBankData?.workshopGuides?interviewBankData.workshopGuides[unitSlug]:null;
 let guideBox=null;
 if(wg&&wg.headline){
  guideBox=document.createElement('section');
  guideBox.className='workshop-plain-guide';
  guideBox.setAttribute('aria-label','本页白话面试备战指南');
  guideBox.innerHTML='<div class="wpg-head"><span class="dt-badge">白话备战导读</span><strong>🧭 '+escapeHTML(wg.headline)+'</strong></div>'+
   '<p>'+escapeHTML(wg.body)+'</p>'+
   (wg.tip?'<div class="wpg-tip"><b>💡 考场加分铁律：</b><span>'+escapeHTML(wg.tip)+'</span></div>':'');
  nav.after(guideBox);
 }
 const bar=document.createElement('section');
 bar.className='workshop-coach-bar';
 bar.setAttribute('aria-label','模拟面试限时计时与四步表达框架');
 bar.innerHTML='<div class="wc-top">'+
  '<div class="wc-timer-wrap"><span class="wc-badge">模拟面试台</span><strong class="wc-clock" data-wc-clock>15:00</strong>'+
  '<button type="button" class="wc-btn primary" data-wc-toggle>▶ 开始 15 分钟限时作答</button>'+
  '<button type="button" class="wc-btn" data-wc-reset>↺ 重置</button></div>'+
  '<div class="wc-tools"><button type="button" class="wc-btn" data-wc-expand>展开全部参考推导</button>'+
  '<button type="button" class="wc-btn" data-wc-toolkit>🧮 速算尺</button>'+
  '<button type="button" class="wc-btn" data-wc-glossary>术语词典</button></div></div>'+
  '<div class="wc-rubric"><span>开口作答自检四步法：</span>'+
  '<button type="button" data-wc-step aria-pressed="false">① 先给定量结论</button>'+
  '<button type="button" data-wc-step aria-pressed="false">② 拆数据面/控制面机制</button>'+
  '<button type="button" data-wc-step aria-pressed="false">③ 手算一组边界数字</button>'+
  '<button type="button" data-wc-step aria-pressed="false">④ 点明故障退化与兜底</button></div>';
 (guideBox||nav).after(bar);

 let secs=900,timerId=null,allOpen=false;
 const clockEl=bar.querySelector('[data-wc-clock]'),toggleBtn=bar.querySelector('[data-wc-toggle]'),expBtn=bar.querySelector('[data-wc-expand]');
 const renderClock=()=>{
  const m=String(Math.floor(secs/60)).padStart(2,'0'),s=String(secs%60).padStart(2,'0');
  clockEl.textContent=m+':'+s;
  clockEl.classList.toggle('is-urgent',secs>0&&secs<=120);
 };
 const isWcEn=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
 const stopTimer=()=>{if(timerId){clearInterval(timerId);timerId=null;}toggleBtn.textContent=isWcEn()?(secs===0?'⏰ Time Up':(secs<900?'▶ Resume Timer':'▶ Start 15-Min Timed Drill')):(secs===0?'⏰ 时间到':(secs<900?'▶ 继续计时':'▶ 开始 15 分钟限时作答'));};
 toggleBtn.addEventListener('click',()=>{
  if(timerId){stopTimer();return;}
  if(secs===0)secs=900;
  toggleBtn.textContent=isWcEn()?'⏸ Pause Timer':'⏸ 暂停计时';
  timerId=setInterval(()=>{
   secs=Math.max(0,secs-1);
   renderClock();
   if(secs===0)stopTimer();
  },1000);
 },{signal});
 bar.querySelector('[data-wc-reset]').addEventListener('click',()=>{stopTimer();secs=900;renderClock();toggleBtn.textContent=isWcEn()?'▶ Start 15-Min Timed Drill':'▶ 开始 15 分钟限时作答';},{signal});
 bar.querySelectorAll('[data-wc-step]').forEach(btn=>btn.addEventListener('click',()=>{
  const next=!btn.classList.contains('is-done');
  btn.classList.toggle('is-done',next);
  btn.setAttribute('aria-pressed',String(next));
 },{signal}));
 expBtn.addEventListener('click',()=>{
  allOpen=!allOpen;
  document.querySelectorAll('main details').forEach(d=>{d.open=allOpen;});
  expBtn.textContent=isWcEn()?(allOpen?'Collapse Reference Derivations':'Expand Reference Derivations'):(allOpen?'收起全部参考推导':'展开全部参考推导');
 },{signal});
 bar.querySelector('[data-wc-toolkit]').addEventListener('click',()=>openInfraToolkitDialog('cloud'),{signal});
 bar.querySelector('[data-wc-glossary]').addEventListener('click',()=>openGlossaryDialog(''),{signal});
 signal.addEventListener('abort',()=>{if(timerId)clearInterval(timerId);bar.remove();guideBox?.remove();},{once:true});
}

function initSearchGlossaryHook(){
 const input=document.getElementById('search-input'),status=document.getElementById('search-status'),dialog=document.getElementById('search-dialog');
 if(!input||!status||input.dataset.glossaryBound||typeof status.after!=='function')return;
 input.dataset.glossaryBound='1';
 const box=document.createElement('div');
 box.id='search-glossary-hit';
 box.className='search-glossary-hit';
 box.hidden=true;
 status.after(box);
  function updateHit(){
   const isEnSearch=(typeof getInfraLang==='function'&&getInfraLang()==='en');
   const raw=(input.value||'').trim();
   if(raw.length<2){box.hidden=true;box.innerHTML='';return;}
   const q=raw.toLowerCase();
   if(isEnSearch){
    if(!(typeof infraEnglishEditions==='object'&&infraEnglishEditions)){
     ensureEnglishEditionsLoaded(()=>{updateHit();translateLiveSearchResults();});
    }
    const enTerms=q.split(/\s+/).filter(Boolean);
    const matchAllEn=str=>{const low=str.toLowerCase();return enTerms.every(t=>low.includes(t));};
    let enTermHit=null;
    const enChHits=[];
    const sourceEntries=(typeof infraEnglishEditions==='object'&&infraEnglishEditions)
     ?Object.entries(infraEnglishEditions)
     :Object.keys(typeof infraChapterPackManifest==='object'&&infraChapterPackManifest?.briefs||{}).map(k=>[k,getChapterEnBrief(k)]);
    for(const [chId,ed] of sourceEntries){
     if(!ed)continue;
     if(!enTermHit&&Array.isArray(ed.termsEn)){
      const tm=ed.termsEn.find(([zhT,enT,defEn])=>matchAllEn(String(enT||'')+' '+String(defEn||''))||String(zhT||'').toLowerCase()===q);
      if(tm)enTermHit={enT:tm[1],zhT:tm[0],defEn:tm[2],chId};
     }
     const meta=typeof articleById==='function'?articleById(chId):null;
     const chHay=((meta?.number||'')+' '+(ed.titleEn||'')+' '+(ed.dirTitleEn||'')+' '+(ed.subtitleEn||'')+' '+(ed.summaryEn||'')+' '+chId);
     let matchedSecIdx=-1,matchedSecTitle='';
     if(Array.isArray(ed.sectionTitlesEn)){
      for(let si=0;si<ed.sectionTitlesEn.length;si++){
       const sHay=(ed.sectionTitlesEn[si]||'')+' '+((ed.sectionTakeawaysEn&&ed.sectionTakeawaysEn[si])||'')+' '+((ed.sectionsEn&&ed.sectionsEn[si]?.gistEn)||'');
       if(matchAllEn(sHay+' '+(ed.dirTitleEn||''))){
        if(matchAllEn(ed.sectionTitlesEn[si]||'')){matchedSecIdx=si;matchedSecTitle=ed.sectionTitlesEn[si];break;}
        if(matchedSecIdx<0){matchedSecIdx=si;matchedSecTitle=ed.sectionTitlesEn[si];}
       }
      }
     }
     if(matchAllEn(chHay)||matchedSecIdx>=0){
      const tLow=(ed.titleEn||'').toLowerCase(),dLow=(ed.dirTitleEn||'').toLowerCase();
      const score=(tLow.includes(q)?8:0)+(dLow.includes(q)?6:0)+(enTerms.filter(t=>tLow.includes(t)).length*3)+(matchedSecIdx>=0?2:0)+(matchAllEn(chHay)?2:0);
      enChHits.push({chId,ed,score,secIdx:matchedSecIdx,secTitle:matchedSecTitle});
     }
    }
    enChHits.sort((a,b)=>b.score-a.score);
    const topEn=enChHits.slice(0,5);
    if(!enTermHit&&!topEn.length){box.hidden=true;box.innerHTML='';return;}
    let html='';
    if(enTermHit){
     const pId=chapterToPillarMap.get(enTermHit.chId)||'ai';
     const pLbl=infraPillarMetaEn[pId]?.navLabel||'Systems';
     html+='<div class="search-glossary-top"><span><b>Glossary · '+escapeHTML(enTermHit.enT)+'</b><em class="glossary-cat-pill">'+escapeHTML(pLbl)+'</em></span><button type="button" data-search-open-glossary>All 423 Terms ↗</button></div><p>'+escapeHTML(enTermHit.defEn)+'</p>';
    }
    if(topEn.length){
     html+='<div class="search-plain-chapters"><div class="spc-label">📖 Instant English Chapter, Section &amp; 16:9 Studio Matches ('+enChHits.length+')</div>'+topEn.map(({chId,ed,secIdx,secTitle})=>{
      const sc=chapterAnimatedScenes[chId];
      const meta=typeof articleById==='function'?articleById(chId):null;
      const num=meta?.number?meta.number+' ':'';
      const secHash=secIdx>=0?'#section-'+(secIdx+1):'';
      const subLine=secIdx>=0?('§'+String(secIdx+1).padStart(2,'0')+' · '+secTitle+' — '+(ed.subtitleEn||'')):('💡 '+(ed.subtitleEn||ed.summaryEn||''));
      return '<div class="spc-row"><a class="spc-item" href="'+escapeHTML(hostedPath('/article/'+chId+'/?lang=en'+secHash))+'"><strong>'+escapeHTML(num+(ed.titleEn||chId))+'</strong><span>'+escapeHTML(subLine)+'</span></a>'+
       (sc?'<a class="spc-video-pill" href="'+escapeHTML(hostedPath('/courses/?lang=en#'+sc+'/0'))+'">🎬 Studio '+escapeHTML(sc)+' ↗</a>':'')+'</div>';
     }).join('')+'</div>';
    }
    box.hidden=false;
    box.innerHTML=html;
    box.querySelector('[data-search-open-glossary]')?.addEventListener('click',()=>{dialog?.close?.();openGlossaryDialog(enTermHit.enT);});
    box.querySelectorAll('.spc-item,.spc-video-pill').forEach(link=>link.addEventListener('click',()=>dialog?.close?.()));
    return;
   }
   const hit=beginnerGlossary.find(([t])=>t.toLowerCase()===q)
    ||beginnerGlossary.find(([t])=>t.toLowerCase().startsWith(q))
    ||beginnerGlossary.find(([t])=>t.toLowerCase().includes(q))
    ||beginnerGlossary.find(([, ,def])=>def.toLowerCase().includes(q));
   const plainHits=[];
   if(typeof plainChapterGuides==='object'&&plainChapterGuides&&typeof articles!=='undefined'){
    for(const a of articles){
     const g=plainChapterGuides[a.id];
     if(!g)continue;
     const hay=(a.number+' '+a.title+' '+g.subtitle+' '+(g.analogy?.title||'')+' '+(g.analogy?.body||'')+' '+(g.pain?.[0]||'')+' '+(g.calcTitle||'')).toLowerCase();
     if(hay.includes(q)){
      const score=(a.title.toLowerCase().includes(q)?4:0)+(g.subtitle.toLowerCase().includes(q)?3:0)+((g.analogy?.title||'').toLowerCase().includes(q)?2:1);
      plainHits.push({a,g,score});
     }
    }
    plainHits.sort((x,y)=>y.score-x.score);
   }
   const topChapters=plainHits.slice(0,3);
   if(!hit&&!topChapters.length){box.hidden=true;box.innerHTML='';return;}
   let html='';
   if(hit){
    const [term,cat,def]=hit;
    html+='<div class="search-glossary-top"><span><b>术语速解 · '+escapeHTML(term)+'</b><em class="glossary-cat-pill">'+escapeHTML(beginnerGlossaryCategories[cat])+'</em></span><button type="button" data-search-open-glossary>词典全文 ↗</button></div><p>'+escapeHTML(def)+'</p>';
   }
   if(topChapters.length){
    html+='<div class="search-plain-chapters"><div class="spc-label">📖 白话章节与配音动画秒懂直达</div>'+topChapters.map(({a,g})=>{
     const sc=chapterAnimatedScenes[a.id];
     return '<div class="spc-row"><a class="spc-item" href="'+escapeHTML(hostedPath('/article/'+a.id+'/'))+'"><strong>'+escapeHTML(a.number+' '+a.title)+'</strong><span>💡 '+escapeHTML(String(g.subtitle||'').replace(/`/g,''))+'</span></a>'+
      (sc?'<a class="spc-video-pill" href="'+escapeHTML(hostedPath('/courses/#'+sc+'/0'))+'" title="直接打开 3 分钟配音动画剧场">🎬 动画 '+escapeHTML(sc)+' ↗</a>':'')+'</div>';
    }).join('')+'</div>';
   }
   box.hidden=false;
   box.innerHTML=html;
   box.querySelector('[data-search-open-glossary]')?.addEventListener('click',()=>{dialog?.close?.();openGlossaryDialog(hit[0]);});
   box.querySelectorAll('.spc-item,.spc-video-pill').forEach(link=>link.addEventListener('click',()=>dialog?.close?.()));
  }
 const resultsBox=document.getElementById('search-results');
 function translateLiveSearchResults(){
  if(typeof getInfraLang!=='function'||getInfraLang()!=='en'||!resultsBox)return;
  const sTitleEl=document.getElementById('search-title');
  if(sTitleEl)sTitleEl.textContent='Search InfraAtlas';
  if(status){
   const st=status.textContent||'';
   if(st.includes('可搜')||st.includes('建议'))status.textContent='Search across 99 chapters, 838 sections & 423 glossary terms — type any keyword above.';
   else if(st.startsWith('找到 ')){
    const m=st.match(/找到\s*(\d+)/);
    status.textContent=m?('Found '+m[1]+' matches'+(Number(m[1])>24?' (showing top 24 — add keywords to narrow)':'')):st;
   }else if(st.includes('没有找到匹配内容')){
    status.textContent=box.hidden?'No exact matches — try GPU, RoCE, KV Cache, Raft, or GRPO.':'Direct English chapter & glossary matches found above:';
   }
  }
  const emptyP=resultsBox.querySelector('p.search-empty');
  if(emptyP){
   emptyP.textContent=box.hidden?'Try "FlashAttention", "RoCE", "KV Cache", "Raft", or "GRPO". Separate multiple keywords with spaces.':'See instant English chapter & studio matches above.';
  }
  const matchBadgeMap={'从这里开始':'Start Here','标题匹配':'Title Match','小节标题匹配':'Section Match','概念匹配':'Concept Match','简介或主题匹配':'Topic Match','正文匹配':'Content Match','源码匹配':'Code Match','标题与正文匹配':'Title & Body Match','关键词分布在本页':'Page Match'};
  resultsBox.querySelectorAll('a.search-result').forEach(a=>{
   if(a.dataset.enTranslated==='1')return;
   a.dataset.enTranslated='1';
   const rawHref=a.getAttribute('href')||'';
   if(rawHref&&!rawHref.includes('lang=en')){
    const [baseH,hashH]=rawHref.split('#');
    a.setAttribute('href',baseH+(baseH.includes('?')?'&':'?')+'lang=en'+(hashH?'#'+hashH:''));
   }
   const chId=rawHref.match(/\/article\/([a-z0-9-]+)\//)?.[1];
   const modId=rawHref.match(/\/module\/([a-z0-9-]+)\//)?.[1];
   const ed=getChapterEnBrief(chId);
   const meta=chId&&typeof articleById==='function'?articleById(chId):null;
   const pId=chId?(chapterToPillarMap.get(chId)||'ai'):(modId?(moduleToPillarMap[modId]||'cloud'):null);
   const pLbl=pId&&infraPillarMetaEn[pId]?infraPillarMetaEn[pId].navLabel:'Systems';
   const sm=a.querySelector('small'),stEl=a.querySelector('strong'),pEl=a.querySelector('p');
   const badgeZh=sm?.querySelector('span')?.textContent?.trim()||'';
   const badgeEn=matchBadgeMap[badgeZh]||'English Edition';
   if(ed){
    if(sm)sm.innerHTML='Chapter '+escapeHTML(meta?.number||chId)+' · '+escapeHTML(pLbl)+'<span>'+escapeHTML(badgeEn)+'</span>';
    if(stEl&&ed.titleEn)stEl.textContent=(meta?.number?meta.number+' ':'')+ed.titleEn;
    if(pEl&&(ed.subtitleEn||ed.summaryEn))pEl.textContent=ed.subtitleEn||ed.summaryEn;
   }else if(modId&&typeof infraModuleMetaEn==='object'&&infraModuleMetaEn[modId]){
    const [mTitleEn,mDescEn]=infraModuleMetaEn[modId];
    const slugRaw=(rawHref.match(/#knowledge-([a-z0-9-]+)/)?.[1]||rawHref.match(/[?&]concept=([a-z0-9-]+)/)?.[1]||modId);
    const asciiToken=((stEl?.textContent||'').match(/[A-Za-z][A-Za-z0-9_+./ -]{1,28}/)?.[0]||'').trim();
    const conceptLbl=asciiToken||(slugRaw.replace(/^[a-z]{2,3}-/,'').replace(/-/g,' ').toUpperCase());
    if(sm)sm.innerHTML='System Concept · '+escapeHTML(pLbl)+'<span>'+escapeHTML(badgeEn)+'</span>';
    if(stEl)stEl.textContent=conceptLbl+' — '+mTitleEn;
    if(pEl)pEl.textContent=mDescEn;
   }else if(sm){
    sm.innerHTML='Systems Reference · '+escapeHTML(pLbl)+'<span>'+escapeHTML(badgeEn)+'</span>';
   }
  });
 }
 if(resultsBox&&typeof MutationObserver==='function'&&!resultsBox.dataset.enObsBound){
  resultsBox.dataset.enObsBound='1';
  const obs=new MutationObserver(()=>translateLiveSearchResults());
  obs.observe(resultsBox,{childList:true});
  document.getElementById('search-open')?.addEventListener('click',()=>setTimeout(translateLiveSearchResults,15));
 }
 let enHitIdx=-1;
 input.addEventListener('input',()=>{enHitIdx=-1;updateHit();setTimeout(translateLiveSearchResults,10);});
 input.addEventListener('keydown',e=>{
  if(!dialog?.open||typeof getInfraLang!=='function'||getInfraLang()!=='en'||box.hidden)return;
  const spcItems=[...box.querySelectorAll('a.spc-item')];
  if(!spcItems.length)return;
  const mainItems=resultsBox?[...resultsBox.querySelectorAll('a.search-result')]:[];
  const items=[...spcItems,...mainItems];
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();
   e.stopImmediatePropagation();
   enHitIdx=enHitIdx<0?(e.key==='ArrowDown'?0:items.length-1):(enHitIdx+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
   items.forEach((a,i)=>{
    a.classList.toggle('selected',i===enHitIdx);
    if(i===enHitIdx)a.scrollIntoView({block:'nearest'});
   });
  }else if(e.key==='Enter'){
   e.preventDefault();
   e.stopImmediatePropagation();
   const chosen=items[Math.max(0,enHitIdx)];
   if(chosen){dialog.close();location.assign(chosen.href);}
  }
 },true);
 dialog?.addEventListener?.('close',()=>{enHitIdx=-1;box.hidden=true;box.innerHTML='';});
}

const fullStackAtlasFloors=[
 {
  floor:'06 · 智能体系统层',
  tone:'agent',
  title:'06 · 智能体系统与运行时（Agent Systems · 15 章）',
  desc:'把大模型锻造成可恢复、零越权、真验收的生产自治系统：覆盖主循环门禁、双网关保缓存协议、微虚机沙箱与工作流评测',
  connector:'⇅ 调用 05 大模型推理网关拿行动建议 · 经 03/04 存储与沙箱落盘权威回执',
  blocks:[
   {id:'ag-core',code:'G1–G2',name:'主循环、双网关与安全沙箱',hook:'顶层常驻保缓存，零信任门卫管执行',what:'把大模型关在“参谋室”只提结构化工具请求；宿主用常驻核心工具 + search/execute 双网关守住 92% 前缀缓存，配合权限天花板与微虚机沙箱阻断越权。',trap:'最痛的坑：每轮动态改写顶层 tools 数组击穿 KV 缓存，或直接拼接模型字符串执行命令。',start:'agent-runtime',startLabel:'G1 智能体主循环与完成门禁',scene:'G01',mod:'/track/agent/',chapters:['agent-runtime','mcp-protocol','tool-gateway-discovery','agent-security','agent-sandbox']},
   {id:'ag-state',code:'G3–G4',name:'断网续传、压缩与子代理工作流',hook:'先领唯一小票号，成对压缩不断单',what:'调支付或写库接口最怕“其实已成功，回信半路断网”。提前发唯一流水号、把每步进展存盘，并给新接管者发递增代际号（栅栏令牌），跨天任务断电也能无缝接着跑。',trap:'最痛的坑：接口超时就换新单号重发导致双倍扣款，或纯下标切片拆散 tool_use/result 触发 400 报错。',start:'agent-recovery',startLabel:'G4 幂等回执与崩溃恢复',scene:'G03',mod:'/module/agent/',chapters:['agent-memory','context-cache-compaction','agent-recovery','durable-workflows','subagent-browser-harness']},
   {id:'ag-eval',code:'G5',name:'前置权限检索、追踪与四元组验收',hook:'索引内层先验权，Pass^3 全分母结案',what:'检索知识库时在向量与倒排内层前置下推租户位图；运行中支持安全边界插话转向（Steering），结案锁死四元组指纹按全分母与连续三次全绿 Pass^3 打分。',trap:'最痛的坑：先取全局 Top-10 再后置过滤权限导致小租户 0 召回，或把超时崩溃样本从评测分母里剔除。',start:'agent-evaluation',startLabel:'G9 四元组消融评测与 Pass^k',scene:'G09',mod:'/module/agent/',chapters:['agent-retrieval','agent-observability','agent-evaluation','kairo-practice','production-readiness']}
  ]
 },
 {
  floor:'05 · 大模型与强化层',
  tone:'ai',
  title:'05 · 大模型系统与训推强化（LLM & RL Systems · 33 章）',
  desc:'统合 Transformer/MLA 数学结构、FlashAttention 算子、万卡 3D 并行容错、PagedAttention 推理网关与 GRPO 强化后训练',
  connector:'⇅ 吃进 03 PB 级装箱语料 · 跑在 01/04 NVLink + RoCEv2 与 K8s 拓扑集群之上',
  blocks:[
   {id:'ai-arch',code:'M1',name:'Transformer、注意力与微分账本',hook:'切词查卡片 → 因果注意力 → 反向激活账',what:'从“晚饭吃火锅配肥__”讲起：词元怎么查表变张量、靠因果掩码注意力融合上下文、经 RoPE 旋转位置编码与前馈层深加工，再算清反向传播激活显存。',trap:'最痛的坑：张量维度广播静默算错，或训练时漏遮未来词元导致模型偷看答案。',start:'transformer-model',startLabel:'A1.1 Transformer 全貌推导',scene:'A01',mod:'/track/ai/',chapters:['transformer-model','tokenization-embedding','attention-mechanics','transformer-block','position-encoding','autograd-training']},
   {id:'ai-gpu',code:'M2',name:'IO 感知 FlashAttention 与算子剖析',hook:'片上 SRAM 分块在线归一化免写巨表',what:'利用在线最大值重缩放把 O(T²) 注意力矩阵锁在微秒级片上 SRAM 内流式算完，配合 Nsight 剖析器精准定位张量核利用率与寄存器溢出。',trap:'最痛的坑：把序列注意力中间表写回慢速 HBM 撑爆显存，或未同步流就用 CPU 秒表测 CUDA 耗时。',start:'flash-attention-io',startLabel:'A1.9 FlashAttention 分块推导',scene:'A08',mod:'/module/model-foundations/',chapters:['flash-attention-io','operator-profiling']},
   {id:'ai-train',code:'M3',name:'万卡 3D 并行、通信与有效算力',hook:'16Ψ 显存分片 + 反向分桶重叠 + 秒级自愈',what:'掰手指算清 16Ψ 混合精度稳态账本，将高带宽张量并行（TP）锁在机内 NVLink、流水线与 FSDP 跨 RoCE 交换机，靠两阶段异步检查点守住万卡 90%+ 有效算力。',trap:'最痛的坑：跨 PCIe/万兆网硬跑逐层 TP 同步，或单节点坏卡导致全集群同步干等半小时。',start:'gpu-memory',startLabel:'A2.3 16Ψ 训练显存账本',scene:'A04',mod:'/module/training/',chapters:['gpu-cluster','distributed-training','gpu-memory','tensor-parallel-math','ddp-code','training-communication','multinode-lab','checkpoint-recovery','training-performance','megascale-goodput','training-lab']},
   {id:'ai-serve',code:'M4',name:'分页 KV 推理、PD 分离与前缀网关',hook:'PagedAttention 零碎片 + 投机解码提速',what:'把首字计算密集型 Prefill 与逐字访存密集型 Decode 解耦分池，用虚拟页表管理 KV 缓存消灭碎片，叠加 FP8 量化、MoE 路由与前缀感知网关吞吐翻倍。',trap:'最痛的坑：长提示词大块预填充阻塞在线解码流导致 TPOT 尾延迟剧烈抖动。',start:'model-serving',startLabel:'A3.4 Prefill、Decode 与 KV 缓存',scene:'A09',mod:'/module/platform/',chapters:['training-platform','gpu-scheduling','kubernetes-training','model-serving','quantization-serving','inference-performance','moe-routing','speculative-decoding','llm-gateway-routing','ai-lifecycle']},
   {id:'ai-rl',code:'M5',name:'强化学习后训练与判题沙箱（RL）',hook:'GRPO 砍评论家省半显存 + 训推共卡防刷分',what:'拆解经典 PPO 四模型 36Ψ 显存墙與组相对策略优化（GRPO）免价值网机制，靠混合共卡睡眠唤醒消除长尾采样空转，并用隔离验证器防奖励黑客。',trap:'最痛的坑：未修正长度归一化偏差导致模型狂写废话骗分，或推理引擎与训练器权重热同步失步。',start:'rl-post-training',startLabel:'A3.10 强化学习后训练系统全景',scene:'A17',mod:'/module/platform/',chapters:['rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']}
  ]
 },
 {
  floor:'04 · 云原生与容灾层',
  tone:'cloud',
  title:'04 · 云原生与可靠性工程（Cloud-Native & SRE · 21 章）',
  desc:'通过微虚拟机隔离、Kubernetes 声明式控制面、GitOps 持续调谐与多窗口 SLO 容灾让大规模服务弹性演进',
  connector:'⇅ 向下调度 02 内核 Cgroup/eBPF 与 03 持久存储 · 向上托举 AI 与微服务工作负载',
  blocks:[
   {id:'cl-k8s',code:'N1–N2',name:'微虚拟机、容器与 K8s 控制面编排',hook:'<5ms 快照微虚机 + 声明式调谐闭环',what:'分清共享内核容器与独立内核 Firecracker 微虚机的安全边界；顺着 etcd Watch、调度器打分、CNI 网络与三种探针吃透 Kubernetes 自愈机制。',trap:'最痛的坑：在存活探针（Liveness）里查下游慢库引发全站容器级联重启雪崩！',start:'kubernetes-basics',startLabel:'C4.2 Kubernetes 控制面与探针',scene:'C15',mod:'/module/native/',chapters:['cloud-overview','cloud-compute','container-runtime','firecracker-microvm','kubernetes-basics','k8s-workloads','scheduling-resources','k8s-networking','config-secrets','k8s-autoscaling']},
   {id:'cl-sre',code:'N3–N4',name:'GitOps 交付、OIDC 零信任与 SLO 止血',hook:'短票无静默密钥 + 14.4× 燃烧率 15 分钟止血',what:'用不可变制品签名、Terraform 状态租约与 GitOps 控制器锁死线上环境；把可用性折算成月度错误预算，故障时遵循“先切流回滚止血、再深挖根因”铁律。',trap:'最痛的坑：把多实例各自的 p99 直接求平均掩盖单分片雪崩，或单可用区掉线后剩余容量雪崩过载。',start:'slo',startLabel:'C9.1 SLI、SLO 与错误预算燃烧率',scene:'C10',mod:'/module/sre/',chapters:['serverless-execution','delivery','terraform-state','gitops-reconciliation','iam-security','elasticity','slo','observability','incident','resilience','cloud-service-lab']}
  ]
 },
 {
  floor:'03 · 数据与 AI Data 层',
  tone:'cloud',
  title:'03 · 数据系统与 AI Data（Storage, DB & AI Data · 16 章）',
  desc:'上半场打通 B+Tree/LSM 事务库、Raft 共识与十亿向量检索；下半场贯通大厂 PB 级语料去重、序列装箱与合成数据飞轮',
  connector:'⇅ 落盘于 01 NVMe 闪存阵列 · 同时向在线微服务与万卡预训练集群高吞吐供数',
  blocks:[
   {id:'da-sys',code:'D1–D3',name:'事务引擎、LSM 列存、Raft 与向量检索',hook:'组提交零丢账 + DiskANN 省 48 倍主存',what:'对比 B+Tree 原地页改写与 LSM-Tree 顺序追加压缩，串起 MVCC 快照、Raft 法定多数派、事务发件箱以及前置位图过滤的混合向量检索。',trap:'最痛的坑：在数据库事务内夹杂外部慢 RPC 耗尽连接池，或向量后置过滤导致小租户搜出空白。',start:'database-index-locks',startLabel:'C3.2 B+Tree 索引、MVCC 与行锁',scene:'C04',mod:'/module/cloud-data/',chapters:['training-storage','storage-recovery','k8s-storage','database-index-locks','mysql-recovery','mysql-replication','lsm-columnar-storage','control-plane-consensus','cache-consistency','message-delivery','vector-hybrid-search']},
   {id:'da-ai',code:'D4–D6',name:'AI Data：PB 级去重、装箱与合成飞轮',hook:'MinHash 去重防污染 + BFD 装箱省半算力',what:'揭秘大厂 AI Data 全链路：精细过滤与 LSH 近重复剔除、评测集 N-gram 防泄漏、变长序列 BFD 装箱消除 52% 填充空转，以及验证器闭环合成轨迹与多模态飞轮。',trap:'最痛的坑：评测题混入预训练语料制造虚假高分，或朴素定长 Padding 白烧一半万卡算力。',start:'ai-data-curation-dedup',startLabel:'D4.1 PB 级语料清洗、去重与防污染',scene:'A35',mod:'/article/ai-data-curation-dedup/',chapters:['ai-data-curation-dedup','ai-data-mixing-packing','data-pipeline','ai-synthetic-data','ai-multimodal-flywheel']}
  ]
 },
 {
  floor:'02 · 操作系统与网络内核层',
  tone:'cloud',
  title:'02 · 操作系统与网络内核（OS & Network Kernels · 8 章）',
  desc:'把裸金属硬件抽象为受控计算与通信原语：覆盖进程调度、虚拟内存 OOM、并发锁、TCP/epoll、io_uring 与 eBPF',
  connector:'⇅ 直接受控于 01 CPU 页表与中断控制器 · 支撑上层一切容器、存储与 RPC 通信',
  blocks:[
   {id:'sys-kern',code:'S1–S4',name:'CFS 调度、OOM 账本、io_uring 与 eBPF',hook:'分清在核忙与脱核等，双环批处理零拷贝',what:'用 cgroup 节流计数、缺页账本与六段网络时延拆解“机器空闲却巨慢”的悬案；用 io_uring 共享双环批处理与 eBPF 套接字直通旁路内核协议栈税。',trap:'最痛的坑：0.5 核容器开 16 线程瞬间刷爆配额被内核罚站 90ms，或短连接每次白交 3×RTT 握手税。',start:'linux-resource',startLabel:'P0.1 进程、线程与 CFS 配额记账',scene:'C02',mod:'/module/foundation/',chapters:['linux-resource','virtual-memory-oom','concurrency-pools','vpc-network','network-diagnosis','tcp-event-loop','io-uring-ebpf','distributed-systems']}
  ]
 },
 {
  floor:'01 · 硬件体系与智算互连层',
  tone:'ai',
  title:'01 · 硬件体系与智算互连（Silicon & Interconnects · 6 章）',
  desc:'一切性能定律的物理起点：CPU 超标量与 NUMA/CXL、GPU 线程束与脉动阵列、NVLink/RoCEv2 智算无损网络及 NVMe 闪存介质',
  connector:'',
  blocks:[
   {id:'hw-arch',code:'H1–H2',name:'CPU/GPU/TPU 芯片微架构与 NVLink/RoCE 互连',hook:'64B 缓存一致性 → Roofline 屋顶线 → 超节点互连',what:'从 64B 伪共享乒乓、HBM3e 带宽墙、GPU 线程束合并访存与 TPU 脉动阵列权重固定数据流，一路算清 NVLink 5 机柜级互连、RoCEv2 PFC/ECN 与 SSD 写放大。',trap:'最痛的坑：忽视 53× 的 NVLink 与 PCIe 带宽鸿沟乱摆并行策略，或随机小块覆写触发闪存垃圾回收尾延迟尖峰。',start:'cpu-cache-numa-cxl',startLabel:'P0.5 CPU 缓存一致性、NUMA 与 CXL',scene:'C36',mod:'/article/cpu-cache-numa-cxl/',chapters:['cpu-cache-numa-cxl','gpu-execution','tpu-npu-accelerators','roofline-model','nvlink-rdma-fabric','pcie-nvme-media']}
  ]
 }
];
function initFullStackAtlas(beforeEl,done,signal){
 if(!beforeEl||typeof beforeEl.before!=='function')return;
 const allBlocks=fullStackAtlasFloors.flatMap(f=>f.blocks.map(b=>({...b,tone:f.tone,floor:f.floor})));
 let activeId='ai-arch';
 const sec=document.createElement('section');
 sec.className='fullstack-atlas';
 sec.setAttribute('aria-label','Cloud、AI 与 Agent 三层全栈架构一张图全景导览');

 const floorsHTML=fullStackAtlasFloors.map(f=>
  '<div class="atlas-floor tone-'+f.tone+'">'+
   '<div class="atlas-floor-head"><div><span class="atlas-floor-tag">'+escapeHTML(f.floor)+'</span><h3>'+escapeHTML(f.title)+'</h3></div><p>'+escapeHTML(f.desc)+'</p></div>'+
   '<div class="atlas-blocks" role="tablist" aria-label="'+escapeHTML(f.title)+'">'+f.blocks.map(b=>{
    const readCnt=b.chapters.filter(c=>done.has(c)).length;
    const isAct=b.id===activeId;
    return '<button type="button" role="tab" class="atlas-block'+(isAct?' active':'')+'" aria-selected="'+isAct+'" data-atlas-id="'+b.id+'">'+
     '<div class="ab-top"><span class="ab-code">'+escapeHTML(b.code)+'</span><span class="ab-prog'+(readCnt===b.chapters.length?' is-done':'')+'">'+(readCnt>0?'✓ '+readCnt+'/'+b.chapters.length+' 章':b.chapters.length+' 章')+'</span></div>'+
     '<strong>'+escapeHTML(b.name)+'</strong>'+
     '<small>'+escapeHTML(b.hook)+'</small>'+
    '</button>';
   }).join('')+'</div>'+
  '</div>'+
  (f.connector?'<div class="atlas-connector" aria-hidden="true"><span>'+escapeHTML(f.connector)+'</span></div>':'')
 ).join('');

 sec.innerHTML='<div class="atlas-header"><div><span class="cfs-eyebrow">ONE-PICTURE FULL-STACK MAP · 一张图看懂全站 99 章</span><h2>🗺️ 1 分钟建立全局观：从硬件内核、数据与 AI Data 到训推与智能体的全栈大厦</h2><p>现代全栈计算机与智能基础设施由六层紧密咬合而成：从 <b>01 芯片互连</b>与 <b>02 操作系统内核</b>，到 <b>03 数据系统与 AI Data</b>、<b>04 云原生编排</b>、<b>05 万卡大模型训推与强化学习</b>，直至 <b>06 生产级智能体系统</b>。<b>点击下方任意一块积木</b>，立刻用人话看懂它解决什么瓶颈、从哪章读起：</p></div></div>'+
  '<div class="atlas-stack">'+floorsHTML+'</div>'+
  '<div class="atlas-inspector" data-atlas-inspector aria-live="polite"></div>';

 const inspector=sec.querySelector('[data-atlas-inspector]');
 function renderInspector(id){
  const b=allBlocks.find(x=>x.id===id)||allBlocks[0];
  activeId=b.id;
  const isEn=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  const bEn=isEn&&typeof fullStackAtlasBlocksEn==='object'?fullStackAtlasBlocksEn[b.id]:null;
  const floorNum=(b.floor.match(/^0[1-6]/)||['05'])[0];
  const fKey=b.tone==='agent'?'agent':b.tone==='ai'?'ai':('cloud_'+floorNum);
  const fEn=isEn&&typeof fullStackAtlasFloorsEn==='object'?fullStackAtlasFloorsEn[fKey]:null;
  sec.querySelectorAll('[data-atlas-id]').forEach(btn=>{
   const on=btn.dataset.atlasId===b.id;
   btn.classList.toggle('active',on);
   btn.setAttribute('aria-selected',String(on));
  });
  const qSuffix=isEn?'?lang=en':'';
  const scHref=hostedPath('/courses/?scene='+b.scene+(isEn?'&lang=en':''));
  const modHref=hostedPath(b.mod+(isEn?(b.mod.includes('?')?'&lang=en':'?lang=en'):''));
  inspector.innerHTML='<div class="ai-head"><span class="ab-code tone-'+b.tone+'">'+escapeHTML((fEn?fEn.floor:b.floor)+' · '+b.code)+'</span><strong>'+escapeHTML((bEn?bEn.name:b.name)+(isEn?': ':'：')+(bEn?bEn.hook:b.hook))+'</strong></div>'+
   '<div class="ai-grid">'+
    '<div class="ai-box"><b>'+(isEn?'💡 First-Principles Role: What Bottleneck Does It Solve?':'💡 用人话说，这块到底在干嘛？')+'</b><p>'+escapeHTML(bEn?bEn.what:b.what)+'</p></div>'+
    '<div class="ai-box warn"><b>'+(isEn?'⚠️ Classic Production Pitfall':'⚠️ 不懂这块，现实里最容易踩什么坑？')+'</b><p>'+escapeHTML(bEn?bEn.trap:b.trap)+'</p></div>'+
   '</div>'+
   '<div class="ai-actions">'+
    '<a class="btn" href="'+escapeHTML(hostedPath('/article/'+b.start+'/'+qSuffix))+'">📖 '+(isEn?'Start with Canonical Chapter: '+(bEn?bEn.startLabel:b.startLabel):'先读白话开篇：'+b.startLabel)+' →</a>'+
    '<a class="btn secondary" href="'+escapeHTML(scHref)+'">🎬 '+(isEn?'Watch 3-Min Animated Studio ('+b.scene+')':'看 3 分钟配音动画（'+b.scene+'）')+' ↗</a>'+
    '<a class="inline-link" href="'+escapeHTML(modHref)+'">'+(isEn?'View All Layer Chapters →':'查看本模块全部章节 →')+'</a>'+
   '</div>';
 }
 renderInspector(activeId);
 sec.addEventListener('atlas-lang-sync',()=>renderInspector(activeId),{signal});
 sec.addEventListener('click',e=>{
  const btn=e.target.closest('[data-atlas-id]');
  if(btn)renderInspector(btn.dataset.atlasId);
 },{signal});
 beforeEl.before(sec);
 signal?.addEventListener?.('abort',()=>sec.remove(),{once:true});
}

function initCollectionWorkbench(){
 collectionAbort?.abort();
 collectionAbort=new AbortController();
 const signal=collectionAbort.signal;
 document.querySelectorAll('.learning-workbench,.fullstack-atlas,.chapter-meta-badges,.outline-module-progress,.outline-controls,.stage-jump-rail,.labs-starter-shelf,.problem-triage-guide,.problem-meta-row,.interview-flashcard-tools,.flashcard-deck-panel,.interview-bank-card,.interview-bank-subhead,.interview-core-lead,.decision-tree-hub,.workshop-coach-bar,.workshop-plain-guide,.role-sprint-banner,.resources-live-bar,.featured-episodes-strip').forEach(el=>el.remove());
 const path=documentPathname();
 const isHome=path==='/',isOutline=path==='/outline/',isRoadmap=path.startsWith('/roadmap/');
 const isLabs=path==='/labs/',isProblems=path==='/problems/',isInterview=path==='/interview/';
 const isResources=path==='/resources/';
 const isWorkshop=path.startsWith('/interview/')&&!isInterview;
 if(isHome){initHomeInteractive(signal);initHomeSixPillarGrid();}
 const {done,inProgress,latest}=collectChapterStatus();
 if(isHome){
  initFullStackAtlas(document.getElementById('system-panorama'),done,signal);
  const atlasEl=document.querySelector('.fullstack-atlas'),finderEl=document.querySelector('.persona-finder');
  if(atlasEl&&finderEl&&finderEl.parentNode){
   const origParent=finderEl.parentNode,origNext=finderEl.nextSibling;
   atlasEl.after(finderEl);
   signal?.addEventListener?.('abort',()=>{if(origParent.isConnected)origParent.insertBefore(finderEl,origNext);},{once:true});
  }
 }
 // /outline/ renders the dedicated 6-Pillar 99-Chapter Curriculum Atlas directly above the fold
 if(isLabs)initLabsHub(done,inProgress,signal);
 if(isProblems){initProblemsHub(done,inProgress,signal);initDecisionTreeWidget(document.querySelector('.problem-triage-guide'),signal);}
 if(isInterview)initInterviewEnhancements(signal);
 if(isWorkshop)initWorkshopCoachBar(signal);
 if(isResources)initResourcesHub(done,inProgress,signal);
 if(!isHome&&!isOutline&&!isRoadmap){initBilingualEngine(null,signal);return;}
 const courseRaw=readStore('infraguide-course-progress',null);
 const courseDone=courseRaw?.done&&typeof courseRaw.done==='object'?Object.keys(courseRaw.done).filter(k=>courseRaw.done[k]).length:0;
 const courseLast=courseRaw?.last?.id?courseRaw.last:null;
 const checksRaw=readStore('cloudinfra-checks',{});
 const checksCount=checksRaw&&typeof checksRaw==='object'?Object.values(checksRaw).filter(Boolean).length:0;
 const bookmarks=readBookmarks(),notesObj=readStudyNotes(),quizSum=collectQuizSummary();
 const noteCount=Object.keys(notesObj).filter(k=>notesObj[k]?.text?.trim()).length;
 const ivTotal=12+((typeof interviewBankData==='object'&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)||Number(typeof interviewBankData==='object'&&interviewBankData?.totalBankCount)||0);
 const hasAnyActivity=done.size>0||inProgress.size>0||courseDone>0||Boolean(courseLast)||checksCount>0||bookmarks.size>0||noteCount>0||quizSum.answered>0;
 const totalChapters=typeof articles!=='undefined'&&Array.isArray(articles)?articles.length:82;
 if(hasAnyActivity||isOutline||isRoadmap){
  const bench=document.createElement('section');
  bench.className='learning-workbench'+(hasAnyActivity?'':' is-welcome');
  bench.setAttribute('aria-label','本浏览器学习进度与快捷续学');
  const articleInfo=id=>typeof articleById==='function'&&articleById(id);
  const resumeActions=[];
  if(latest){
   const meta=articleInfo(latest.id);
   const title=meta?meta.number+' '+meta.title:latest.id;
   const sub=latest.label?' · '+latest.label:'';
   const href=hostedPath('/article/'+latest.id+'/')+(latest.section&&!latest.done?'#'+latest.section:'');
   resumeActions.push('<a class="workbench-resume-btn primary" href="'+escapeHTML(href)+'">继续阅读：'+escapeHTML(title+sub)+' →</a>');
  }
  if(courseLast){
   const stepHash=Number.isInteger(courseLast.step)?'/'+courseLast.step:'';
   resumeActions.push('<a class="workbench-resume-btn" href="'+escapeHTML(hostedPath('/courses/#'+courseLast.id+stepHash))+'">继续动画课：'+escapeHTML(courseLast.id)+' ↗</a>');
  }else if(!latest){
   resumeActions.push('<a class="workbench-resume-btn primary" href="'+escapeHTML(hostedPath('/courses/?deck=overview'))+'">先看 30 幕全景动画课 ↗</a>');
   resumeActions.push('<a class="workbench-resume-btn" href="'+escapeHTML(hostedPath('/track/cloud/'))+'">读第一课 C1.1 →</a>');
   resumeActions.push('<button type="button" class="workbench-resume-btn" data-bench-toolkit>速算与延迟尺</button>');
   resumeActions.push('<button type="button" class="workbench-resume-btn" data-bench-glossary>白话术语词典</button>');
  }else{
   resumeActions.push('<button type="button" class="workbench-resume-btn" data-bench-toolkit>速算与延迟尺</button>');
  }
  resumeActions.push('<button type="button" class="workbench-resume-btn" data-bench-export>📥 导出笔记 (.md)</button>');
  const readPct=Math.min(100,Math.round(done.size/totalChapters*100));
  const coursePct=Math.min(100,Math.round(courseDone/126*100));
  const headCopy=hasAnyActivity
   ?'<strong>个人学习工作台</strong><span>进度、收藏（'+bookmarks.size+'）与笔记（'+noteCount+'）自动保存在当前浏览器</span>'
   :'<strong>第一次来？先选一种最轻松的切入方式</strong><span>无需注册登录 · 阅读进度、随手笔记、诊断题与动画记录自动保存在本浏览器</span>';
  bench.innerHTML='<div class="workbench-head"><div>'+headCopy+'</div><div class="workbench-actions">'+resumeActions.join('')+'</div></div>'+
   '<div class="workbench-metrics">'+
   '<a class="workbench-metric" href="'+escapeHTML(hostedPath('/outline/'))+'"><div class="metric-top"><span>章节深度阅读</span><b>'+(hasAnyActivity?done.size+' / '+totalChapters+' 章':'含 13 章零基础必修')+'</b></div><div class="metric-bar"><i style="width:'+readPct+'%"></i></div><small>'+(inProgress.size?'进行中 '+inProgress.size+' 章 · 收藏 '+bookmarks.size+' 章':'全站共 '+totalChapters+' 章 · 支持收藏重点与随手记笔记')+'</small></a>'+
   '<a class="workbench-metric" href="'+escapeHTML(hostedPath('/courses/'))+'"><div class="metric-top"><span>16:9 配音动画剧场</span><b>'+(hasAnyActivity?courseDone+' / 126 幕':'126 幕配音推演')+'</b></div><div class="metric-bar"><i style="width:'+coursePct+'%"></i></div><small>'+(courseLast?'上次停在 '+escapeHTML(courseLast.id)+' · 全站共 126 幕':'100% 覆盖 99 章 · 96 节精讲 + 全景 30 幕')+'</small></a>'+
   '<a class="workbench-metric" href="'+escapeHTML(hostedPath('/interview/'))+'"><div class="metric-top"><span>真题与情境演练</span><b>'+(hasAnyActivity?'已打卡 '+(checksCount+quizSum.correct)+' 项':ivTotal+' 道大厂高频真题')+'</b></div><div class="metric-bar"><i style="width:'+Math.min(100,(checksCount+quizSum.correct)*2)+'%"></i></div><small>'+(quizSum.answered?'章末情境题已答对 '+quizSum.correct+'/'+quizSum.answered+' · ':'')+'共 '+ivTotal+' 道白话拆解面试题与抽卡盲测</small></a>'+
   '</div>';
  const anchor=isHome?document.querySelector('.infra-hero'):document.querySelector('.collection > .description');
  anchor?.after(bench);
  bench.querySelector('[data-bench-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog('ai'),{signal});
  bench.querySelector('[data-bench-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
  bench.querySelector('[data-bench-export]')?.addEventListener('click',()=>exportStudyMarkdown(),{signal});
 }
 if(!isOutline&&!isRoadmap){initBilingualEngine(null,signal);return;}
 // Annotate chapter rows on /outline/, /roadmap/, and /roadmap/<role>/ with reading time + status + star/note pills.
 const selector=isOutline?'.outline-chapter':'[id^="route-chapter-"], [id^="goal-chapter-"]';
 for(const link of document.querySelectorAll(selector)){
  const id=new URL(link.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
  if(!id)continue;
  const mins=chapterReadingMinutes[id],scene=chapterAnimatedScenes[id];
  const isDone=done.has(id),prog=inProgress.get(id);
  const isStarred=bookmarks.has(id),hasNote=Boolean(notesObj[id]?.text?.trim());
  if(isStarred||hasNote)link.dataset.starred='1';else delete link.dataset.starred;
  const wrap=document.createElement('span');
  wrap.className='chapter-meta-badges';
  if(mins){const t=document.createElement('span');t.className='chapter-time-pill';t.textContent='约 '+mins+' 分钟';wrap.appendChild(t);}
  if(scene){const s=document.createElement('span');s.className='chapter-scene-pill';s.textContent='动画 '+scene;wrap.appendChild(s);}
  if(isStarred){const st=document.createElement('span');st.className='chapter-star-pill';st.textContent='⭐ 收藏';wrap.appendChild(st);}
  if(hasNote){const nt=document.createElement('span');nt.className='chapter-note-pill';nt.textContent='📝 笔记';wrap.appendChild(nt);}
  if(isDone){
   const b=document.createElement('span');b.className='chapter-status-pill is-done';b.textContent='✓ 已读';wrap.appendChild(b);
   link.dataset.readingState='done';
  }else if(prog){
   const b=document.createElement('span');b.className='chapter-status-pill is-active';b.textContent='阅读中';wrap.appendChild(b);
   link.dataset.readingState='active';
  }
  if(wrap.childNodes.length)link.appendChild(wrap);
 }
 if(isOutline){
  for(const detail of document.querySelectorAll('details[data-directory-module]')){
   const links=[...detail.querySelectorAll('.outline-chapter')];
   if(!links.length)continue;
   const doneInMod=links.filter(l=>l.dataset.readingState==='done').length;
   const activeInMod=links.filter(l=>l.dataset.readingState==='active').length;
   if(doneInMod||activeInMod){
    const badge=document.createElement('em');
    badge.className='outline-module-progress';
    badge.textContent=(doneInMod?'已读 '+doneInMod+'/'+links.length:'')+(doneInMod&&activeInMod?' · ':'')+(activeInMod?'进行中 '+activeInMod:'');
    detail.querySelector(':scope > summary')?.appendChild(badge);
    if(activeInMod&&!location.hash)detail.open=true;
   }
  }
  initOutlineControls(signal);
 }
 if(isRoadmap){
  initRoadmapJumpRail(done,signal);
  initRoleRoadmapHub(path,done,signal);
  const myth=document.querySelector('.roadmap-mythbuster')||document.querySelector('.learning-workbench');
  if(myth&&path==='/roadmap/')initDecisionTreeWidget(myth,signal);
 }
 initBilingualEngine(null,signal);
}

const careerRoleDefinitions=[
 ['cloud-platform','云平台与容器工程','Cloud'],
 ['cloud-sre','SRE 与稳定性工程','Cloud'],
 ['ai-training','AI 分布式训练与平台','AI'],
 ['ai-inference','AI 模型推理与服务','AI'],
 ['ai-operators','GPU 与算子性能优化','AI'],
 ['agent-app','Agent 应用与工作流','Agent'],
 ['agent-platform','Agent 平台与安全治理','Agent']
];

function initRoleRoadmapHub(path,done,signal){
 const firstRoute=document.querySelector('.route-block');
 if(!firstRoute||typeof firstRoute.before!=='function')return;
 const activeRole=path.match(/^\/roadmap\/([a-z0-9-]+)\/?$/)?.[1]||'';
 const goalEl=document.getElementById('learning-goal');
 const activeRoute=goalEl?.closest('.route-block');
 if(activeRole&&activeRoute&&activeRoute!==firstRoute){
  // Promote the chosen role's track block right to the top so AI/Agent role learners don't scroll past 2000px of Cloud first!
  firstRoute.before(activeRoute);
 }

 const banner=document.createElement('section');
 banner.className='role-sprint-banner';
 banner.setAttribute('aria-label','七大工程岗位路线切换与进度仪表盘');

 let summaryHTML='';
 if(activeRole&&goalEl){
  const goalLinks=[...goalEl.querySelectorAll('a[id^="goal-chapter-"]')];
  const chapters=goalLinks.map(a=>{
   const id=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]||'';
   const rawTitle=(a.querySelector('span')?.textContent||a.textContent).replace(/✓\s*已读|阅读中|约\s*\d+\s*分钟|动画\s*[A-Z0-9]+/g,'').trim();
   const shortTitle=rawTitle.split(/[：:]/)[0].trim();
   return {id,href:a.getAttribute('href'),title:shortTitle||rawTitle.slice(0,20)};
  }).filter(x=>x.id);
  const readCount=chapters.filter(c=>done.has(c.id)).length;
  const remMins=chapters.filter(c=>!done.has(c.id)).reduce((s,c)=>s+(chapterReadingMinutes[c.id]||15),0);
  const nextCh=chapters.find(c=>!done.has(c.id))||chapters[0];
  const pct=chapters.length?Math.round(readCount/chapters.length*100):0;
  summaryHTML='<div class="rsb-sprint">'+
   '<div class="rsb-info"><strong>本岗位路线已掌握 '+readCount+' / '+chapters.length+' 章（'+pct+'%）</strong>'+
   '<span>'+(remMins>0?'预计剩余核心阅读约 '+Math.max(1,Math.round(remMins/60*10)/10)+' 小时':'🎉 已读完本岗位全部核心章节，可直接演练三项验收！')+'</span>'+
   '<div class="metric-bar"><i style="width:'+pct+'%"></i></div></div>'+
   (nextCh?'<a class="btn" href="'+escapeHTML(nextCh.href)+'">🚀 '+(readCount>0?'继续下一章：':'从第 1 章开读：')+escapeHTML(nextCh.title)+' →</a>':'')+
   '</div>';
 }

 banner.innerHTML='<div class="rsb-head"><div><span class="dt-badge">岗位学习导航</span><strong>按目标工程岗位直达精选必读主干（共 7 条岗位专精路线）</strong></div>'+
  '<a class="rsb-all" href="'+escapeHTML(hostedPath('/roadmap/'))+'"'+(activeRole?'':' aria-current="page"')+'>三大方向完整路线</a></div>'+
  '<div class="rsb-pills">'+careerRoleDefinitions.map(([slug,label,tag])=>
   '<a class="rsb-pill'+(activeRole===slug?' active':'')+'" href="'+escapeHTML(hostedPath('/roadmap/'+slug+'/'))+'"><small>'+tag+'</small><span>'+escapeHTML(label)+'</span></a>'
  ).join('')+'</div>'+summaryHTML;

 (activeRoute||firstRoute).before(banner);
 signal?.addEventListener?.('abort',()=>banner.remove(),{once:true});
}

function initResourcesHub(done,inProgress,signal){
 const jumps=document.querySelector('.resource-jumps');
 const rows=[...document.querySelectorAll('.resource-row')];
 if(!jumps||!rows.length||typeof jumps.after!=='function')return;

 const collectionEl=document.querySelector('.collection');
 collectionEl?.classList.add('has-live-resources-bar');
 signal?.addEventListener?.('abort',()=>collectionEl?.classList.remove('has-live-resources-bar'),{once:true});

 const banner=document.querySelector('.course-theater-banner');
 if(banner&&!banner.querySelector('.featured-episodes-strip')){
  const strip=document.createElement('div');
  strip.className='featured-episodes-strip';
  const picks=[
   ['A01','AI 入门','一句话怎样变成模型输入','拿「吃·火锅」看懂词表编号与特征向量'],
   ['A08','GPU 算子','FlashAttention 与分块省显存','留在芯片高速缓存当场算完免写巨表'],
   ['A25','分布式训练','DDP 免同步梯度累积与跳步','拆 4 小锅前 3 锅本地攒梯度省 75% 通信'],
   ['A18','强化学习','PPO 裁剪与 GRPO 组内比拼','砍掉评论家模型立省一半显存'],
   ['C12','云原生共识','多数派提交与防双主脑裂','三台记账机断网凑满两票才落槌'],
   ['G03','Agent 韧性','工具调用超时与唯一单号幂等','网络断联重发绝不重复扣第二次钱']
  ];
  strip.innerHTML='<div class="fes-label">🎬 <b>不知道先看哪一集？点开这 6 幕王牌动画立竿见影：</b></div><div class="fes-grid">'+picks.map(([id,tag,t,sub])=>
   '<a class="fes-card" href="'+escapeHTML(hostedPath('/courses/#'+id+'/0'))+'"><div class="fes-top"><span>▶ '+escapeHTML(id)+'</span><em>'+escapeHTML(tag)+'</em></div><strong>'+escapeHTML(t)+'</strong><small>'+escapeHTML(sub)+'</small></a>'
  ).join('')+'</div>';
  banner.appendChild(strip);
 }

 const rowMeta=rows.map(row=>{
  const chLinks=[...row.querySelectorAll('.path-links a[href*="/article/"]')];
  let readPrereq=0;
  for(const a of chLinks){
   const chId=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
   if(!chId)continue;
   if(done.has(chId)){
    readPrereq++;
    if(!a.querySelector('.chapter-status-pill')){
     const b=document.createElement('span');b.className='chapter-status-pill is-done';b.textContent=' ✓ 已读';a.appendChild(b);
    }
   }else if(inProgress.has(chId)&&!a.querySelector('.chapter-status-pill')){
    const b=document.createElement('span');b.className='chapter-status-pill is-active';b.textContent=' 阅读中';a.appendChild(b);
   }
  }
  const track=row.closest('.resource-track')?.id||'';
  const metaText=(row.querySelector('.resource-meta')?.textContent||'');
  const isZh=/中文|译文/.test(metaText);
  const hasVideo=/视频|公开课|录像/.test(row.textContent);
  return {row,track,isZh,hasVideo,text:row.textContent.toLowerCase(),ready:chLinks.length>0&&readPrereq>0};
 });

 const bar=document.createElement('div');
 bar.className='outline-controls resources-live-bar';
 bar.setAttribute('role','region');
 bar.setAttribute('aria-label','外部延伸资料按方向与关键词即时检索');
 const readyCount=rowMeta.filter(r=>r.ready).length;
 const zhCount=rowMeta.filter(r=>r.isZh).length;
 const vidCount=rowMeta.filter(r=>r.hasVideo).length;
 const countTrack=t=>rowMeta.filter(r=>r.track===t).length;
 bar.innerHTML='<div class="outline-filter-pills" role="group" aria-label="按技术方向与先修状态筛选">'+
  '<button type="button" class="active" data-res-filter="all">全部资料 ('+rowMeta.length+')</button>'+
  '<button type="button" data-res-filter="cloud">Cloud ('+countTrack('cloud')+')</button>'+
  '<button type="button" data-res-filter="ai">AI ('+countTrack('ai')+')</button>'+
  '<button type="button" data-res-filter="agent">Agent ('+countTrack('agent')+')</button>'+
  '<button type="button" data-res-filter="zh">🇨🇳 中文友好 ('+zhCount+')</button>'+
  '<button type="button" data-res-filter="video">🎥 含视频 ('+vidCount+')</button>'+
  (readyCount?'<button type="button" data-res-filter="ready">✓ 先修章已读 ('+readyCount+')</button>':'')+
  '</div>'+
  '<div class="outline-tools-right"><input type="search" class="outline-search res-search-input" placeholder="搜论文、公开课或技术词（如 Transformer、DDP、MCP）…" aria-label="即时搜索资料与视频"><button type="button" data-res-toolkit>🧮 速算尺</button><button type="button" data-open-glossary>术语词典</button></div>'+
  '<p class="outline-filter-status" aria-live="polite" hidden></p>';
 jumps.after(bar);

 let mode='all';
 const input=bar.querySelector('.res-search-input'),statusEl=bar.querySelector('.outline-filter-status');
 function apply(){
  const q=input.value.trim().toLowerCase();
  const filtering=mode!=='all'||q.length>0;
  let shown=0;
  for(const item of rowMeta){
   const matchMode=mode==='all'||(mode==='ready'?item.ready:mode==='zh'?item.isZh:mode==='video'?item.hasVideo:item.track===mode);
   const vis=matchMode&&(!q||item.text.includes(q));
   item.row.style.display=vis?'':'none';
   if(vis&&!item.row.hidden)shown++;
  }
  for(const sec of document.querySelectorAll('.resource-track')){
   const hasVis=[...sec.querySelectorAll('.resource-row')].some(r=>r.style.display!=='none'&&!r.hidden);
   sec.style.display=(filtering&&!hasVis)?'none':'';
  }
  if(filtering){
   statusEl.hidden=false;
   statusEl.innerHTML='<span>即时筛选命中 <b>'+shown+'</b> / '+rowMeta.length+' 项延伸资料</span><button type="button" data-res-reset>显示全部 ×</button>';
   statusEl.querySelector('[data-res-reset]')?.addEventListener('click',()=>{
    mode='all';input.value='';
    bar.querySelectorAll('[data-res-filter]').forEach(b=>b.classList.toggle('active',b.dataset.resFilter==='all'));
    apply();
   });
  }else statusEl.hidden=true;
 }
 bar.querySelector('.outline-filter-pills').addEventListener('click',e=>{
  const btn=e.target.closest('[data-res-filter]');
  if(!btn)return;
  mode=btn.dataset.resFilter;
  bar.querySelectorAll('[data-res-filter]').forEach(b=>b.classList.toggle('active',b===btn));
  apply();
 },{signal});
 input.addEventListener('input',apply,{signal});
 bar.querySelector('[data-res-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog('ai'),{signal});
 bar.querySelector('[data-open-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
}

const infraLatencyScaleRows=[
 ['CPU 寄存器 / L1 缓存读取','0.5 ~ 1 ns','1 秒（伸手拿桌上的水杯）',8,'算子融合把逐元素操作留在寄存器里，省掉一切远程搬运'],
 ['GPU 片上共享内存（SRAM）','~20 ~ 30 ns','30 秒（走到客厅冰箱）',18,'FlashAttention 与矩阵分块 Tiling 死守的超高速复用舞台'],
 ['主机 DRAM / GPU HBM 显存单次寻址','~80 ~ 100 ns','1.5 分钟（下楼去小区快递柜）',28,'算得快不如搬得少：频繁落盘 HBM 会让 Tensor Core 九成时间饿肚子'],
 ['机内 NVLink 跨卡同步往返','~1 ~ 2 µs','25 分钟（骑车去邻街超市）',42,'带宽达 900 GB/s，是高频层内张量并行（TP）唯一允许待的舒适圈'],
 ['机间 RDMA / RoCE 高速网络往返','~2 ~ 5 µs','1 小时（跨区地铁通勤）',50,'带宽约 50 GB/s（比 NVLink 慢 18 倍），适合流水线 PP 与梯度归约'],
 ['本机 NVMe SSD 随机读 4KB','~70 ~ 100 µs','1.1 天（坐跨省高铁出差）',64,'比内存慢上千倍！数据库必须靠内存缓冲池与联合覆盖索引少回表'],
 ['同可用区（Same-AZ）VPC 网络 RTT','~250 ~ 400 µs','4 天（国内双飞短途旅行）',74,'微服务切忌在循环里串行发几十次 RPC，合并批量请求立省百毫秒'],
 ['8B 模型在 80G 卡吐出 1 个词（TPOT）','~6 ~ 15 ms','3 ~ 6 个月（种一季庄稼等秋收）',86,'受限于把十几 GB 权重从 HBM 完整搬一遍，靠 INT4 量化与拼批分摊'],
 ['跨地域 / 跨洋光缆网络往返（RTT）','~80 ~ 150 ms','3 ~ 5 年（完成一次本科学业！）',100,'物理光速铁律不可逾越：严禁把同步事务锁或 TP 通信横跨异地机房']
];

let activeToolkitDialog=null;

function openInfraToolkitDialog(initialTab='ai'){
 if(typeof getInfraLang==='function'&&getInfraLang()==='en'){ensureEnglishUiLoaded(api=>api.openEnglishToolkitDialog(initialTab));return;}
 closeGlossaryPopover();
 if(!activeToolkitDialog){
  const dlg=document.createElement('dialog');
  dlg.className='reader-dialog toolkit-dialog';
  dlg.setAttribute('aria-labelledby','toolkit-dialog-title');
  dlg.innerHTML='<div class="reader-dialog-head"><h2 id="toolkit-dialog-title">基础设施心算沙盘与延迟比例尺</h2><button type="button" data-toolkit-close aria-label="关闭速算工具">关闭 ×</button></div>'+
   '<div class="toolkit-tabs" role="tablist" aria-label="心算工具切换">'+
   '<button type="button" role="tab" class="active" data-tk-tab="ai" aria-selected="true">🧮 AI 显存与吞吐速算</button>'+
   '<button type="button" role="tab" data-tk-tab="cloud" aria-selected="false">⚡ 云并发与错误预算</button>'+
   '<button type="button" role="tab" data-tk-tab="scale" aria-selected="false">⏱️ 硬件延迟人类比例尺</button></div>'+
   '<div class="toolkit-body">'+
   '<section data-tk-panel="ai" class="toolkit-panel">'+
   '<p class="toolkit-lead">点选模型规格与并发参数，即时核算在线推理显存、单流极限吐字速度与混合精度训练稳态账本：</p>'+
   '<div class="tk-controls-grid">'+
   '<label><span>模型参数量 Ψ</span><select data-ai-params><option value="1.5">1.5B（端侧轻量）</option><option value="8" selected>7B / 8B（主力单卡级）</option><option value="14">14B（中等均衡级）</option><option value="32">32B（高阶推理级）</option><option value="72">70B / 72B（旗舰多卡级）</option></select></label>'+
   '<label><span>部署精度 / 量化</span><select data-ai-prec><option value="2" selected>BF16 / FP16（2 Bytes/参）</option><option value="1">FP8 / INT8（1 Byte/参）</option><option value="0.55">INT4 W4A16（含比例尺 ≈0.55 B/参）</option></select></label>'+
   '<label><span>上下文长度 T</span><select data-ai-ctx><option value="4096">4K（常规对话）</option><option value="8192" selected>8K（标准长文）</option><option value="32768">32K（长文档/代码库）</option><option value="131072">128K（超长上下文）</option></select></label>'+
   '<label><span>并发请求数 B</span><select data-ai-batch><option value="1">1（单用户极速流）</option><option value="8" selected>8（中小团队并发）</option><option value="32">32（线上高吞吐批）</option><option value="64">64（满载大并发）</option></select></label>'+
   '<label class="tk-span-2"><span>目标单卡硬件规格（显存容量 · HBM 带宽）</span><select data-ai-gpu><option value="24,1000">24 GB · 1.0 TB/s（消费级旗舰卡）</option><option value="80,2039">80 GB · 2.0 TB/s（主流云训练/推理卡）</option><option value="80,3350" selected>80 GB · 3.35 TB/s（新一代 HBM3 旗舰卡）</option><option value="141,4800">141 GB · 4.8 TB/s（超大显存 HBM3e 卡）</option></select></label>'+
   '</div>'+
   '<div class="tk-results" data-ai-output></div>'+
   '</section>'+
   '<section data-tk-panel="cloud" class="toolkit-panel" hidden>'+
   '<p class="toolkit-lead">基于 Little 定律（L = λ × W）与 Google SRE 多窗口错误预算模型，核算连接池下限与告警红线：</p>'+
   '<div class="tk-controls-grid">'+
   '<label><span>目标峰值请求率（QPS）</span><select data-cl-qps><option value="100">100 QPS</option><option value="500" selected>500 QPS</option><option value="2000">2,000 QPS</option><option value="10000">10,000 QPS</option></select></label>'+
   '<label><span>单请求平均耗时（RT）</span><select data-cl-rt><option value="10">10 ms（纯内存/缓存命中）</option><option value="50" selected>50 ms（常规查库与RPC）</option><option value="250">250 ms（跨服务慢查询）</option><option value="1500">1,500 ms（外部慢接口/AI调用）</option></select></label>'+
   '<label class="tk-span-2"><span>承诺月度可用性目标（30 天 SLO）</span><select data-cl-slo><option value="0.99">99.0%（两个 9 · 内部工具级）</option><option value="0.999" selected>99.9%（三个 9 · 标准核心在线服务）</option><option value="0.9995">99.95%（三个半 9 · 高可靠交易网关）</option><option value="0.9999">99.99%（四个 9 · 金融/核心底座级）</option></select></label>'+
   '</div>'+
   '<div class="tk-results" data-cl-output></div>'+
   '</section>'+
   '<section data-tk-panel="scale" class="toolkit-panel" hidden>'+
   '<p class="toolkit-lead">人脑对“纳秒”和“微秒”毫无体感——把 <b>1 纳秒等比放大为人类 1 秒</b>，所有系统架构取舍瞬间一目了然：</p>'+
   '<div class="tk-scale-list">'+infraLatencyScaleRows.map(([name,real,human,pct,law])=>
    '<div class="tk-scale-row"><div class="tk-scale-top"><strong>'+escapeHTML(name)+'</strong><span><b>'+escapeHTML(real)+'</b><em>≈ '+escapeHTML(human)+'</em></span></div>'+
    '<div class="tk-scale-bar"><i style="width:'+pct+'%"></i></div><small>'+escapeHTML(law)+'</small></div>').join('')+'</div>'+
   '</section></div>';

  const close=()=>{dlg.close();if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');};
  dlg.querySelector('[data-toolkit-close]').addEventListener('click',close);
  dlg.addEventListener('close',()=>{if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');});
  dlg.addEventListener('click',e=>{if(e.target===dlg){const b=dlg.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close();}});

  const renderAI=()=>{
   const psi=Number(dlg.querySelector('[data-ai-params]').value);
   const bytesPerParam=Number(dlg.querySelector('[data-ai-prec]').value);
   const ctx=Number(dlg.querySelector('[data-ai-ctx]').value);
   const batch=Number(dlg.querySelector('[data-ai-batch]').value);
   const [gpuMem,gpuBw]=dlg.querySelector('[data-ai-gpu]').value.split(',').map(Number);
   const weightGB=psi*bytesPerParam;
   // GQA-aware KV cache approximation (~16 KB/token per 1B params in BF16, scaled if FP8 selected)
   const kvBytesPerTokPerB=bytesPerParam<=1?9200:16384;
   const kvGB=(psi*kvBytesPerTokPerB*ctx*batch)/1e9;
   const overheadGB=Math.max(1.2,(weightGB+kvGB)*0.12);
   const inferTotalGB=weightGB+kvGB+overheadGB;
   const inferCards=Math.max(1,Math.ceil(inferTotalGB/(gpuMem*0.9)));
   const singleDecodeTokPerSec=Math.round((gpuBw/(weightGB/inferCards))*0.78);
   const trainSteadyGB=psi*16;
   const trainMinCards=Math.max(1,Math.ceil((trainSteadyGB*1.25)/(gpuMem*0.88)));
   const wPct=Math.min(88,Math.max(8,Math.round(weightGB/inferTotalGB*100)));
   const kvPct=Math.min(88,Math.max(6,Math.round(kvGB/inferTotalGB*100)));
   dlg.querySelector('[data-ai-output]').innerHTML=
    '<div class="tk-kpi-grid">'+
    '<div class="tk-kpi"><span>在线推理总显存预算</span><strong>'+inferTotalGB.toFixed(1)+' GB</strong><small>权重 '+weightGB.toFixed(1)+'G + KV 缓存 '+kvGB.toFixed(1)+'G + 运行余量 '+overheadGB.toFixed(1)+'G</small></div>'+
    '<div class="tk-kpi"><span>推荐最少推理卡数</span><strong>'+inferCards+' 张 × '+gpuMem+'G</strong><small>'+(inferCards===1?'单卡可装下，优先开 PagedAttention 提并发':'单卡装不下，需开 TP='+inferCards+' 张量并行切分')+'</small></div>'+
    '<div class="tk-kpi"><span>单流 Decode 估算速度</span><strong>~'+singleDecodeTokPerSec+' tok/s</strong><small>受限于 HBM 带宽（理论上限 = 带宽 ÷ 权重字节）</small></div>'+
    '<div class="tk-kpi"><span>若做 BF16 全参训练稳态</span><strong>'+trainSteadyGB.toFixed(0)+' GB（16Ψ）</strong><small>含激活至少需 <b>'+trainMinCards+' 张</b> '+gpuMem+'G 卡开 FSDP/ZeRO</small></div>'+
    '</div>'+
    '<div class="tk-stack-bar" aria-label="推理显存构成比例"><i class="seg-w" style="width:'+wPct+'%" title="模型权重"></i><i class="seg-kv" style="width:'+kvPct+'%" title="KV Cache"></i><i class="seg-oh" style="flex:1" title="激活与框架余量"></i></div>'+
    '<div class="tk-legend"><span><b class="dot-w"></b>模型权重（'+wPct+'%）</span><span><b class="dot-kv"></b>KV Cache（'+kvPct+'%）</span><span><b class="dot-oh"></b>工作区余量</span><a href="'+escapeHTML(hostedPath('/article/gpu-memory/'))+'">原理：A2.3 显存预算 →</a><a href="'+escapeHTML(hostedPath('/article/model-serving/'))+'">A3.4 推理缓存 →</a></div>';
  };

  const renderCloud=()=>{
   const qps=Number(dlg.querySelector('[data-cl-qps]').value);
   const rtMs=Number(dlg.querySelector('[data-cl-rt]').value);
   const slo=Number(dlg.querySelector('[data-cl-slo]').value);
   const inFlight=qps*(rtMs/1000);
   const safePool=Math.max(4,Math.ceil(inFlight*1.6));
   const errRate=1-slo;
   const monthMins=30*24*60*errRate;
   const fastBurnErrPct=(errRate*14.4*100);
   const badPerMillion=Math.round(1e6*errRate);
   dlg.querySelector('[data-cl-output]').innerHTML=
    '<div class="tk-kpi-grid">'+
    '<div class="tk-kpi"><span>稳态同时在途请求数（L=λW）</span><strong>'+inFlight.toFixed(1)+' 个</strong><small>并发槽位若低于 '+Math.ceil(inFlight)+'，请求必定开始排队积压</small></div>'+
    '<div class="tk-kpi"><span>建议最小线程/连接池总容量</span><strong>'+safePool+' 槽位</strong><small>已预留 60% 波峰缓冲；注意若 RT 恶化 5 倍需同步限流！</small></div>'+
    '<div class="tk-kpi"><span>30 天允许累计故障预算</span><strong>'+(monthMins>=1?monthMins.toFixed(1)+' 分钟':(monthMins*60).toFixed(0)+' 秒')+'</strong><small>每 100 万笔有效请求最多允许失败 '+badPerMillion.toLocaleString()+' 笔</small></div>'+
    '<div class="tk-kpi"><span>14.4× 紧急呼叫错误率红线</span><strong>'+fastBurnErrPct.toFixed(2)+'%</strong><small>1h 与 5m 双窗口错误率同超此值应在 2 小时内烧穿月预算前报警</small></div>'+
    '</div>'+
    '<div class="tk-legend"><span>架构警示：切勿让单事务包含慢外部调用拉长 RT</span><a href="'+escapeHTML(hostedPath('/article/concurrency-pools/'))+'">原理：P0.3 并发与连接池 →</a><a href="'+escapeHTML(hostedPath('/article/slo/'))+'">C9.1 错误预算与燃烧率 →</a></div>';
  };

  dlg.querySelectorAll('[data-ai-params],[data-ai-prec],[data-ai-ctx],[data-ai-batch],[data-ai-gpu]').forEach(el=>el.addEventListener('change',renderAI));
  dlg.querySelectorAll('[data-cl-qps],[data-cl-rt],[data-cl-slo]').forEach(el=>el.addEventListener('change',renderCloud));
  dlg._selectTab=tabId=>{
   dlg.querySelectorAll('[data-tk-tab]').forEach(b=>{
    const on=b.dataset.tkTab===tabId;
    b.classList.toggle('active',on);
    b.setAttribute('aria-selected',String(on));
   });
   dlg.querySelectorAll('[data-tk-panel]').forEach(p=>{p.hidden=p.dataset.tkPanel!==tabId;});
  };
  dlg.querySelector('.toolkit-tabs').addEventListener('click',e=>{
   const b=e.target.closest('[data-tk-tab]');
   if(b)dlg._selectTab(b.dataset.tkTab);
  });
  dlg.querySelector('.toolkit-body').addEventListener('click',e=>{
   if(e.target.closest('a[href]'))close();
  });
  renderAI();
  renderCloud();
  document.body.appendChild(dlg);
  activeToolkitDialog=dlg;
 }
 activeToolkitDialog._selectTab(initialTab||'ai');
 document.body.classList.add('reader-modal-open');
 if(!activeToolkitDialog.open)activeToolkitDialog.showModal();
}

const decisionTreesData=[
 {
  id:'ai-train',label:'大模型训练并行选型',
  start:'q1',
  nodes:{
   q1:{q:'单张 GPU 装得下“参数量 × 16 字节”的混合精度稳态训练状态吗？（例如 7B 需约 112GB）',opts:[
    ['装得下（小模型或 LoRA 微调）','q2_fit'],
    ['装不下（7B~70B+ 全参预训练/微调）','q2_big']
   ]},
   q2_fit:{q:'训练时主要遇到的是吞吐不够快，还是长文本序列把激活值撑爆了？',opts:[
    ['吞吐慢，想用多卡线性加速','res_ddp'],
    ['长序列（8K~32K+）前向激活报 OOM','res_ckpt']
   ]},
   q2_big:{q:'你的算力集群属于单机多卡（NVLink 互联），还是跨多机百卡规模？',opts:[
    ['单机 8 卡或少量节点（≤32B 模型）','res_fsdp'],
    ['多机大规模集群（70B+ 旗舰模型）','res_3d']
   ]},
   res_ddp:{done:true,title:'推荐方案：标准 DDP 数据并行 + 梯度桶重叠',detail:'每卡保留完整状态，反向传播边算边桶化 AllReduce 梯度，配置最简、通信损耗最低；注意设好 sampler.set_epoch 与 LOCAL_RANK 绑卡。',ch:'ddp-code',chTitle:'A2.4 写对一份 DDP 训练程序'},
   res_ckpt:{done:true,title:'推荐方案：FlashAttention + 激活重计算（Checkpointing）+ 融合交叉熵',detail:'用片上在线 Softmax 消除 O(T²) 注意力矩阵，前向只存块入口激活（省 70% 激活显存），输出头用融合线性交叉熵削平 Logits 峰值。',ch:'flash-attention-io',chTitle:'A1.9 FlashAttention 与分块'},
   res_fsdp:{done:true,title:'推荐方案：FSDP / ZeRO-2 或 ZeRO-3 分片数据并行',detail:'将 12Ψ 优化器状态、梯度乃至权重均分到 8 张卡（7B 单卡稳态骤降至 ~14GB），配合异步 AllGather 预取隐藏通信延迟，免去侵入改模型层代码。',ch:'distributed-training',chTitle:'A2.2 并行策略：DDP、FSDP、TP 与 PP'},
   res_3d:{done:true,title:'推荐方案：机内 TP + 机间 1F1B PP + 外层 FSDP/ZeRO-1（3D 并行）',detail:'高频同步的张量并行（TP≤8）严格锁在机内 900GB/s NVLink 域；跨机慢速网卡走微批流水线（PP）只传薄激活；最外层套数据并行扩全局吞吐。',ch:'tensor-parallel-math',chTitle:'A1.10 张量与流水线并行推导'}
  }
 },
 {
  id:'ai-serve',label:'在线推理延迟与显存调优',
  start:'q1',
  nodes:{
   q1:{q:'当前线上模型服务最刺痛用户的核心瓶颈是哪一项？',opts:[
    ['首字太慢（TTFT 动辄几秒）','q2_ttft'],
    ['吐字卡顿（TPOT 慢于阅读速度）','q2_tpot'],
    ['并发稍微一高就爆显存（OOM）','res_kv']
   ]},
   q2_ttft:{q:'输入提示词是“多轮共享长系统提示/文档”，还是“每次全新的超长输入”？',opts:[
    ['大量重复系统提示词、工具定义或多轮前缀','res_prefix'],
    ['全新长文涌入且阻塞了同卡正在生成的请求','res_prefill']
   ]},
   q2_tpot:{q:'观察监控，当前单卡并发批大小（Batch）处于低水位还是满载水位？',opts:[
    ['并发很低（B=1~4），GPU 算力空转卡在读权重带宽','res_spec'],
    ['并发极高（B>64），算力与带宽双双过载排队','res_goodput']
   ]},
   res_prefix:{done:true,title:'推荐方案：开启前缀缓存复用（Prefix Caching / RadixAttention）',detail:'直接零拷贝复用相同系统提示词与多轮历史的物理 KV 块，省掉成千上万词元的重复 Prefill 矩阵乘，首字延迟立降数倍。',ch:'model-serving',chTitle:'A3.4 Prefill、Decode 与 KV Cache'},
   res_prefill:{done:true,title:'推荐方案：Chunked Prefill（分块预填充）+ FP8 算力量化 / PD 分离',detail:'将超长提示词切块交错调度防卡死在途 Decode；大吞吐计算受限区启用硬件原生 W8A8（FP8）翻倍 Tensor Core 算力，高负载下拆分为独立 Prefill 与 Decode 池。',ch:'inference-performance',chTitle:'A3.6 推理性能口径与调度'},
   res_spec:{done:true,title:'推荐方案：W4A16 权重量化省带宽 + 无损推测解码（Speculative Decoding）',detail:'4-bit 打包权重直接砍掉 ~70% HBM 搬运字节；再配小草稿模型连猜多词交大模型单步并行验真，数学分布 100% 无损且单流提速约 2 倍。',ch:'speculative-decoding',chTitle:'A3.9 推测解码与无损验证'},
   res_goodput:{done:true,title:'推荐方案：收紧单实例 max_num_seqs 并发上限 + 网关准入限流',detail:'越过延迟拐点（Knee Point）盲目攒大 Batch 只会让全员违约；按 P99 TPOT 红线锁定单卡最佳并发水位并扩容副本数。',ch:'inference-performance',chTitle:'A3.6 统一 TTFT、TPOT 与 Goodput'},
   res_kv:{done:true,title:'推荐方案：PagedAttention 分页块管理 + GQA 模型 + KV Cache FP8 量化',detail:'消除连续预分配的 60%+ 显存碎片，利用 GQA 省掉 75% 键值头，再将历史 KV 压至 8 位存储，单卡最大并发连接数可翻 3~5 倍。',ch:'attention-mechanics',chTitle:'A1.3 Attention 深入推导与 GQA'}
  }
 },
 {
  id:'cloud-debug',label:'云服务慢与网络报错定位',
  start:'q1',
  nodes:{
   q1:{q:'线上告警发生时，客户端看到的是明确连接/状态码报错，还是请求极慢？',opts:[
    ['明确报错（Timeout / Refused / 502）','q2_err'],
    ['请求巨慢，但登机看整机 CPU 却很闲（<15%）','q2_slow']
   ]},
   q2_err:{q:'报错的具体形态与出现时机是什么？',opts:[
    ['毫秒级秒回 Connection refused','res_refused'],
    ['卡住几秒后报 Connection timed out','res_timeout'],
    ['仅在滚动发版或缩容期间偶发 502 / Reset','res_drain']
   ]},
   q2_slow:{q:'慢请求是单容器呈现规律性百毫秒毛刺，还是并发一高全员挂起等待？',opts:[
    ['宿主机空闲，唯独容器内接口周期性卡顿','res_throttle'],
    ['QPS 卡在固定上限，线程全停在等待栈上','res_lock']
   ]},
   res_refused:{done:true,title:'定位结论：四层网络与安全组全通！问题出在目标监听端口',detail:'对端内核亲自回了 RST 包，说明路由和防火墙没拦；立刻在目标容器跑 ss -lntp 核查进程是否存活、端口是否写错或误绑在了 127.0.0.1。',ch:'vpc-network',chTitle:'C2.1 云网络路由、安全组与回包'},
   res_timeout:{done:true,title:'定位结论：数据包在去程或回程被静默丢弃（Drop）',detail:'重点核查子网路由表最长前缀匹配、目标安全组入站白名单、无状态网络 ACL 是否漏放回程临时高端口，或跨节点 CNI 隧道 MTU 分片黑洞。',ch:'vpc-network',chTitle:'C2.1 云网络全链路排查'},
   res_drain:{done:true,title:'定位结论：EndpointSlice 摘流与容器 SIGTERM 退出异步竞态',detail:'老容器收到停止信号秒关监听，但网关/kube-proxy 转发列表尚未同步剔除该 IP。务必配齐 Readiness 探针 + preStop 延迟等待 + 进程内优雅连接排空。',ch:'kubernetes-basics',chTitle:'C4.2 Kubernetes 调谐与优雅终止'},
   res_throttle:{done:true,title:'定位结论：容器 cgroup CPU Quota 耗尽触发内核周期性冻结',detail:'多线程服务配了过低的 resources.limits.cpu，几毫秒烧光 100ms 周期额度后全进程被内核硬暂停；核查 cpu.stat 中 nr_throttled 指标并放宽/移除低 CPU Limit。',ch:'linux-resource',chTitle:'P0.1 为什么机器空闲程序仍很慢'},
   res_lock:{done:true,title:'定位结论：数据库连接池耗尽、热点行锁排队或下游同步阻塞',detail:'对比墙钟时间远大于进程 CPU 时间：严查事务块内是否夹杂了外部慢 RPC 拉长行锁持有时间，或联合索引失效触发全表扫描拖死连接池。',ch:'database-index-locks',chTitle:'C3.2 数据库索引、事务与锁等待'}
  }
 },
 {
  id:'agent-arch',label:'Agent 权限与幂等恢复设计',
  start:'q1',
  nodes:{
   q1:{q:'你的 Agent 工具调用会执行哪一类外部动作？',opts:[
    ['运行模型动态生成的 Python / Shell 代码','res_sandbox'],
    ['修改业务状态（扣款、改库、发工单、删资源）','q2_write'],
    ['纯只读检索内部知识库与业务报表','res_rag']
   ]},
   q2_write:{q:'执行过程中最担心遇到越权诱导，还是超时重启引发重复执行/半途卡死？',opts:[
    ['外部邮件/网页间接提示词注入诱导越权改数据','res_auth'],
    ['工具已生效但回包断连/容器重启，怕扣两次钱或丢进度','res_recover']
   ]},
   res_sandbox:{done:true,title:'架构处方：微虚拟机强隔离沙箱 + 封禁云元数据 IP + 进程树硬限额',detail:'绝不在宿主进程裸跑生成代码；放入独立内核沙箱（MicroVM / gVisor），只读挂载根文件系统，设死 memory.max 与 pids.max，并默认拦截 169.254.169.254 与外网出口。',ch:'agent-sandbox',chTitle:'G3 Agent 沙箱隔离与生命周期'},
   res_auth:{done:true,title:'架构处方：服务端确定性策略拦截 + 最小作用域令牌 + 参数意图绑定审批',detail:'永不把提示词当安全边界！按单任务签发限时最小权限凭证，高危写操作的人工审批票据必须密码学绑定具体目标 ID 与金额摘要，提交前二次验签防篡改。',ch:'agent-security',chTitle:'G2 Agent 权限边界与意图绑定'},
   res_recover:{done:true,title:'架构处方：预写持久意图 + 全局透传 op_id 同事务回执 + 确定性重放工作流',detail:'发请求前先落盘唯一 op_id，接收方将“改业务表 + 写去重回执”包入同一本地原子事务；崩溃恢复时先对账权威回执并按确定性事件历史续跑，最后独立核验真实产物结案。',ch:'agent-recovery',chTitle:'G4 持久化、幂等与崩溃恢复'},
   res_rag:{done:true,title:'架构处方：BM25 + 向量混合召回 + 交付前源库 ACL 二次验权与引用溯源',detail:'用稀疏+稠密双路 RRF 融合兼顾专有词与语义；将片段塞进提示词前必须核验当前提问者文档读权限与最新生效版本号，强制输出可核查段落引用。',ch:'agent-retrieval',chTitle:'G8 检索增强、权限复检与证据交付'}
  }
 },
 {
  id:'agent-triage',label:'Agent 烧钱、死循环与假完工急诊',
  start:'q1',
  nodes:{
   q1:{q:'线上智能体此刻最刺痛团队的运行异常属于哪一类？',opts:[
    ['词元账单暴涨 / 多轮首字延迟高（前缀缓存不命中）','q2_cache'],
    ['死循环原地打转 / 改坏代码却拿旧绿灯谎报“已修好”','q2_loop'],
    ['点停止后残留孤儿进程 / 多子代理工作区冲突丢文件','q2_cancel']
   ]},
   q2_cache:{q:'排查提示词前缀结构，变化源来自数百个工具声明还是长会话历史？',opts:[
    ['接入百级 MCP 工具，或搜到工具后动态改写顶层 tools 数组','res_gateway'],
    ['系统提示词开头塞了秒级动态时间，或长会话粗暴截断报 400','res_compact']
   ]},
   q2_loop:{q:'智能体是卡在重复报错循环，还是交付了未经最新验证的半成品？',opts:[
    ['反复拿同一组错参撞同一报错，或空勾计划清单刷进度','res_loop'],
    ['单测跑绿后又顺手改了一行文件，没重测就直接流式报喜','res_stale']
   ]},
   q2_cancel:{q:'故障出在取消竞态残留进程，还是并行子智能体（Subagent）协作？',opts:[
    ['点停止瞬间沙箱子进程刚创建完，沦为杀不死的孤儿进程','res_reaper'],
    ['并行子代理抢本地端口互踩，或清理工作树误删新建文件','res_subagent']
   ]},
   res_gateway:{done:true,title:'急诊处方：切换“核心常驻 + search_tools / execute_tool 双网关”稳守前缀缓存',detail:'严禁每搜到一个工具就动态改写顶层 tools 数组击穿 Prefix KV Cache！保持顶层常驻声明恒定（~2400 词元），按需以文本披露说明书并经统一执行器重判权限，缓存命中率立升至 90%+。',ch:'mcp-protocol',chTitle:'G1.1 MCP 工具协议与双网关投影'},
   res_compact:{done:true,title:'急诊处方：三段式静态前缀排布 + 成对裁剪分阶段上下文压缩',detail:'将动态时间与脏文件状态移至最末尾用户附注；压缩时严分窗口占用与累计消耗双账本，强制将 tool_use 与 tool_result 成对同留同裁，且摘要绝不升格为 System 指令。',ch:'agent-memory',chTitle:'G5 上下文分阶段压缩与长期记忆'},
   res_loop:{done:true,title:'急诊处方：参数+观察滑窗指纹熔断（免误杀只读深挖）+ 宿主状态权威',detail:'按“工具名+规范参数+返回摘要”检测原地踏步并注入换路提示，同时放行翻阅不同文件的合法只读调查；明确区分完成、停止与预算耗尽终态。',ch:'agent-runtime',chTitle:'G1 Agent 运行循环与门禁控制'},
   res_stale:{done:true,title:'急诊处方：验证证据绑定工作树哈希（改码即标 Stale）+ 完成门禁拦截',detail:'任何文件写入自动废止此前旧树上的测试绿灯证据；宿主在推送完工总结前先过完成门禁核验无陈旧证据与挂起任务，并配独立干净上下文 Diff 自审。',ch:'agent-evaluation',chTitle:'G6 轨迹断言、证据保鲜与联合验收'},
   res_reaper:{done:true,title:'急诊处方：原子取消墓碑锁 + 迟到句柄收割器（Late Handle Reaper）',detail:'资源工厂交出子进程或容器句柄瞬间原子核对任务取消墓碑，发现已取消当场连根销毁进程组；文件级 Undo 校验基线快照哈希，严禁用粗暴重置冲掉用户手改代码。',ch:'agent-sandbox',chTitle:'G3 零信任沙箱与迟到句柄回收'},
   res_subagent:{done:true,title:'急诊处方：窄上下文契约 + 权限求交单调衰减 + 增强型工作树回收核验',detail:'子代理禁复制全量父对话，权限取父当前权限与子角色交集（父降权同步吊销）；隔离测试端口与临时库，清理工作树前必须同时核验受控差异与未跟踪新文件双双为空。',ch:'durable-workflows',chTitle:'G7 持久工作流与多智能体协同'}
  }
 }
];


function initDecisionTreeWidget(anchor,signal){
 if(!anchor||typeof anchor.after!=='function')return;
 const box=document.createElement('section');
 box.className='decision-tree-hub';
 box.setAttribute('aria-label','交互式架构选型与排障决策树');
 let treeIdx=0,history=[];
 box.innerHTML='<div class="dt-head"><div><span class="dt-badge">交互决策树</span><strong>遇到具体架构选型或线上异常？点选 2 步直达工程处方</strong></div>'+
  '<div class="dt-tabs" role="tablist">'+decisionTreesData.map((t,i)=>
   '<button type="button" role="tab" class="'+(i===0?'active':'')+'" data-dt-tree="'+i+'">'+escapeHTML(t.label)+'</button>').join('')+'</div></div>'+
  '<div class="dt-stage" data-dt-stage></div>';

 const stage=box.querySelector('[data-dt-stage]');
 function renderStep(){
  const enDt=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  const activeTrees=(enDt&&Array.isArray(decisionTreesEnData))?decisionTreesEnData:decisionTreesData;
  if(treeIdx>=activeTrees.length)treeIdx=0;
  const dtBadge=box.querySelector('.dt-badge'),dtStrong=box.querySelector('.dt-head strong');
  if(dtBadge)dtBadge.textContent=enDt?'ARCHITECTURE DECISION TREE':'交互决策树';
  if(dtStrong)dtStrong.textContent=enDt?'Facing an Architecture Trade-Off or Production Incident? Pick 2 Clues for a Prescription':'遇到具体架构选型或线上异常？点选 2 步直达工程处方';
  const tabsWrap=box.querySelector('.dt-tabs');
  if(tabsWrap)tabsWrap.innerHTML=activeTrees.map((t,i)=>'<button type="button" role="tab" class="'+(i===treeIdx?'active':'')+'" data-dt-tree="'+i+'">'+escapeHTML(t.label)+'</button>').join('');
  const tree=activeTrees[treeIdx];
  const curId=history.length&&tree.nodes[history[history.length-1].next]?history[history.length-1].next:tree.start;
  const node=tree.nodes[curId]||tree.nodes[tree.start];
  const trailHTML=history.length
   ?'<div class="dt-trail"><span>'+(enDt?'Selected: ':'已选条件：')+history.map(h=>'<b>'+escapeHTML(h.choice)+'</b>').join(' → ')+'</span><button type="button" data-dt-reset>'+(enDt?'↺ Restart':'↺ 重新选择')+'</button></div>'
   :'';
  if(node.done){
   stage.innerHTML=trailHTML+
    '<div class="dt-result"><strong>✅ '+escapeHTML(node.title)+'</strong><p>'+escapeHTML(node.detail)+'</p>'+
    '<div class="dt-result-actions"><a class="btn" href="'+escapeHTML(hostedPath('/article/'+node.ch+'/'))+'">'+(enDt?'Read Deep-Dive: ':'深入阅读：')+escapeHTML(node.chTitle)+' →</a>'+
    '<button type="button" class="btn secondary" data-dt-back>'+(enDt?'← Previous Step':'← 返回上一步')+'</button></div></div>';
  }else{
   stage.innerHTML=trailHTML+
    '<div class="dt-question"><p>Q'+(history.length+1)+'. '+escapeHTML(node.q)+'</p><div class="dt-options">'+
    node.opts.map(([label,next])=>'<button type="button" class="dt-opt-btn" data-dt-next="'+escapeHTML(next)+'" data-dt-label="'+escapeHTML(label)+'"><span>'+escapeHTML(label)+'</span><b>→</b></button>').join('')+
    '</div></div>';
  }
 }
 box._syncDtLang=()=>{history=[];renderStep();};
 box.addEventListener('click',e=>{
  const tBtn=e.target.closest('[data-dt-tree]');
  if(tBtn){
   treeIdx=Number(tBtn.dataset.dtTree);history=[];
   box.querySelectorAll('[data-dt-tree]').forEach((b,i)=>b.classList.toggle('active',i===treeIdx));
   renderStep();return;
  }
  const opt=e.target.closest('[data-dt-next]');
  if(opt){history.push({choice:opt.dataset.dtLabel,next:opt.dataset.dtNext});renderStep();return;}
  if(e.target.closest('[data-dt-reset]')){history=[];renderStep();return;}
  if(e.target.closest('[data-dt-back]')){history.pop();renderStep();}
 },{signal});
 renderStep();
 anchor.after(box);
}

const chapterLecturePrimers={};
function getChapterEnBrief(chId){
 if(!chId)return null;
 if(typeof infraEnglishEditions==="object"&&infraEnglishEditions&&infraEnglishEditions[chId])return infraEnglishEditions[chId];
 const p=globalThis.__infraChapterEnPitches?.[chId];
 if(p)return p;
 const b=typeof infraChapterPackManifest==="object"&&infraChapterPackManifest?.briefs?.[chId];
 if(Array.isArray(b))return {dirTitleEn:b[0],titleEn:b[1],subtitleEn:b[2]};
 return null;
}
globalThis.__registerInfraChapterPack=function(id,pack){
 if(!id||!pack)return;
 if(pack.guide&&typeof plainChapterGuides==="object"&&plainChapterGuides){
  const g=pack.guide;
  if(!g.flowSteps&&Array.isArray(g.flow))g.flowSteps=g.flow.map(s=>[s.stage||s[0]||"",s.action||s[1]||"",s.out||s[2]||""]);
  if(!g.calcBody&&g.calcHtml)g.calcBody=g.calcHtml;
  plainChapterGuides[id]=g;
 }
 if(Array.isArray(pack.secRewrites)&&typeof fullSectionRewrites==="object"&&fullSectionRewrites)fullSectionRewrites[id]=pack.secRewrites;
 if(Array.isArray(pack.quizzes)&&typeof chapterQuizzes==="object"&&chapterQuizzes){
  for(const q of pack.quizzes){if(!q.opts&&Array.isArray(q.options))q.opts=q.options;if(typeof q.ans!=="number"&&typeof q.answer==="number")q.ans=q.answer;if(!q.why&&q.explain)q.why=q.explain;}
  chapterQuizzes[id]=pack.quizzes;
 }
 if(pack.genealogy&&typeof conceptGenealogyCards==="object"&&conceptGenealogyCards)conceptGenealogyCards[id]=pack.genealogy;
 if(pack.primer)chapterLecturePrimers[id]=pack.primer;
 if(pack.walkthrough)chapterDeepWalkthroughs[id]=pack.walkthrough;
 if(pack.simKey&&pack.sim)microSimDefinitions[pack.simKey]=pack.sim;
 if(pack.simKey&&pack.deepSim)deepMicroSimDefinitions[pack.simKey]=pack.deepSim;
 if(pack.diagrams&&typeof plainDiagramGuides==="object"&&plainDiagramGuides)Object.assign(plainDiagramGuides,pack.diagrams);
 if(pack.enPitch)(globalThis.__infraChapterEnPitches||={})[id]=pack.enPitch;
 (globalThis.__infraLoadedChapterPacks||={})[id]=true;
};
const _chapterPackLoading=new Map();
function ensureChapterPackLoaded(chapterId,cb){
 if(!chapterId){cb?.(false);return;}
 if(globalThis.__infraLoadedChapterPacks?.[chapterId]||Array.isArray(typeof fullSectionRewrites==="object"&&fullSectionRewrites?.[chapterId])){cb?.(true);return;}
 if(globalThis.__infraFailedChapterPacks?.[chapterId]||typeof document.createElement!=="function"||!document.head){cb?.(false);return;}
 let p=_chapterPackLoading.get(chapterId);
 if(!p){
  p=new Promise(resolve=>{
   const s=document.createElement("script");
   const h=typeof infraChapterPackManifest==="object"&&infraChapterPackManifest?.hashes?.[chapterId];
   s.src=hostedPath("/chapter-packs/"+chapterId+".js")+(h?"?v="+h:"");
   s.async=true;
   s.onload=()=>resolve(Boolean(globalThis.__infraLoadedChapterPacks?.[chapterId]));
   s.onerror=()=>{_chapterPackLoading.delete(chapterId);(globalThis.__infraFailedChapterPacks||={})[chapterId]=true;resolve(false);};
   document.head.appendChild(s);
  });
  _chapterPackLoading.set(chapterId,p);
 }
 p.then(ok=>cb?.(ok));
}
globalThis.__registerInfraInterviewBank=function(data){
 if(!data||typeof data!=="object")return;
 if(typeof interviewBankData==="object"&&interviewBankData){
  if(Array.isArray(data.questions))interviewBankData.questions=data.questions;
  if(data.workshopGuides)interviewBankData.workshopGuides=data.workshopGuides;
 }
 globalThis.__infraInterviewBankLoaded=true;
};
let _ivBankLoading=null;
function ensureInterviewBankLoaded(cb){
 if(globalThis.__infraInterviewBankLoaded||(typeof interviewBankData==="object"&&Array.isArray(interviewBankData?.questions)&&interviewBankData.questions.length)){cb?.(true);return;}
 if(globalThis.__infraInterviewBankFailed||typeof document.createElement!=="function"||!document.head){cb?.(false);return;}
 if(!_ivBankLoading){
  _ivBankLoading=new Promise(resolve=>{
   const s=document.createElement("script");
   const h=typeof infraChapterPackManifest==="object"&&infraChapterPackManifest?.ivHash;
   s.src=hostedPath("/interview-bank-data.js")+(h?"?v="+h:"");
   s.async=true;
   s.onload=()=>resolve(Boolean(globalThis.__infraInterviewBankLoaded));
   s.onerror=()=>{_ivBankLoading=null;globalThis.__infraInterviewBankFailed=true;resolve(false);};
   document.head.appendChild(s);
  });
 }
 _ivBankLoading.then(ok=>cb?.(ok));
}

// formatLectureInline is hoisted near top of file for shared use across chapters and modules.

const codeHighlightRegex=/(\/\*[\s\S]*?\*\/)|(^|[ \t])((?:#|\/\/|-- )[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(^[ \t-]*)([A-Za-z_][\w.-]*)(?=[ \t]*:(?:[ \t\n]|$))|(^|[ \t])(--[a-zA-Z0-9][\w-]*)|\b(def|class|return|import|from|as|for|while|if|elif|else|with|try|except|finally|raise|async|await|yield|pass|break|continue|lambda|in|not|and|or|is|True|False|None|const|let|var|function|export|default|new|typeof|SELECT|FROM|WHERE|INSERT|INTO|VALUES|UPDATE|SET|DELETE|BEGIN|COMMIT|ROLLBACK|CREATE|TABLE|INDEX|ON|JOIN|LEFT|INNER|ORDER|GROUP|BY|LIMIT|AND|OR|NOT|NULL|EXPLAIN|apiVersion|kind|metadata|spec|status)\b|\b(\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:Gi|Mi|Ki|GB|MB|KB|TB|ms|us|ns)?)\b/gm;

function highlightCodeHTML(raw){
 codeHighlightRegex.lastIndex=0;
 let out='',last=0,m;
 while((m=codeHighlightRegex.exec(raw))!==null){
  if(m.index>last)out+=escapeHTML(raw.slice(last,m.index));
  if(m[1]!==undefined)out+='<span class="tok-cmt">'+escapeHTML(m[1])+'</span>';
  else if(m[3]!==undefined)out+=escapeHTML(m[2])+'<span class="tok-cmt">'+escapeHTML(m[3])+'</span>';
  else if(m[4]!==undefined)out+='<span class="tok-str">'+escapeHTML(m[4])+'</span>';
  else if(m[6]!==undefined)out+=escapeHTML(m[5])+'<span class="tok-key">'+escapeHTML(m[6])+'</span>';
  else if(m[8]!==undefined)out+=escapeHTML(m[7])+'<span class="tok-key">'+escapeHTML(m[8])+'</span>';
  else if(m[9]!==undefined)out+='<span class="tok-kw">'+escapeHTML(m[9])+'</span>';
  else if(m[10]!==undefined)out+='<span class="tok-num">'+escapeHTML(m[10])+'</span>';
  else out+=escapeHTML(m[0]);
  last=m.index+m[0].length;
 }
 if(last<raw.length)out+=escapeHTML(raw.slice(last));
 return out;
}

function initCodeBlockPolish(scope){
 if(!scope||typeof scope.querySelectorAll!=='function')return;
 for(const pre of scope.querySelectorAll('.code-block pre')){
  if(pre.dataset.codePolished==='1')continue;
  const codeEl=pre.querySelector('code');
  if(!codeEl||typeof codeEl.before!=='function')continue;
  const raw=codeEl.textContent||'';
  pre.dataset.codePolished='1';
  codeEl.innerHTML=highlightCodeHTML(raw);
  const lines=raw.replace(/\n$/,'').split('\n').length;
  if(lines>=2){
   const gutter=document.createElement('span');
   gutter.className='code-ln';
   gutter.setAttribute('aria-hidden','true');
   let nums='';
   for(let i=1;i<=lines;i++)nums+=(i>1?'\n':'')+i;
   gutter.textContent=nums;
   pre.classList.add('has-line-numbers');
   codeEl.before(gutter);
  }
 }
}

function initLectureEnhancements(article,signal){
 if(!article||typeof article.querySelector!=='function')return;
 article.querySelectorAll('.lecture-primer,.infra-insight-note,.chapter-video-card,.deep-walkthrough-section,.chapter-advanced-drawer,.chapter-quiz-card').forEach(el=>el.remove());
 const chapterId=canonicalChapterFromPath(documentPathname());
 if(!chapterId)return;
 const injected=[];
 const isUnified=article.dataset.unifiedBook==='1';
 const primer=chapterLecturePrimers[chapterId];
 if(primer&&!isUnified){
  const sec1=article.querySelector('#section-1');
  const h2=sec1?.querySelector(':scope > h2')||sec1?.querySelector('h2');
  if(h2&&typeof h2.after==='function'){
   const openAttr=typeof window.innerWidth==='number'&&window.innerWidth<=650?'':' open';
   const thead='<thead><tr>'+primer.headers.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead>';
   const tbody='<tbody>'+primer.rows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+'</tbody>';
   const box=document.createElement('aside');
   box.className='lecture-primer';
   box.setAttribute('aria-label','工程视野导读与工业级规格对照');
   box.innerHTML='<div class="lecture-primer-head"><span class="lecture-primer-badge">工程导读</span><span>'+formatLectureInline(primer.headline)+'</span></div>'+
    '<p>'+formatLectureInline(primer.why)+'</p>'+
    '<div class="lecture-analogy"><b>🎯 秒懂类比：</b>'+formatLectureInline(primer.analogy)+'</div>'+
    '<details class="lecture-map-details"'+openAttr+'><summary>📊 '+formatLectureInline(primer.mapTitle)+'</summary><div class="table-wrap"><table>'+thead+tbody+'</table></div></details>';
   h2.after(box);
   injected.push(box);
  }
  if(Array.isArray(primer.notes)){
   for(const [secNo,noteText] of primer.notes){
    const sec=article.querySelector('#section-'+secNo);
    if(!sec||typeof sec.appendChild!=='function')continue;
    const note=document.createElement('div');
    note.className='infra-insight-note';
    note.innerHTML='<strong>💡 工程优化映射：</strong>'+formatLectureInline(noteText);
    sec.appendChild(note);
    injected.push(note);
   }
  }
 }
 initChapterVideoTheater(article,chapterId,injected,signal);
 initChapterDeepWalkthrough(article,chapterId,injected,signal);
 initChapterMicroSim(article,chapterId,injected,signal);
 initChapterQuizCard(article,chapterId,injected,signal);
 initChapterMasteryCard(article,chapterId,injected,signal);
 // Tuck dense industrial deep-walkthrough specs into a clean expandable drawer in the bottom appendix zone
 const dw=article.querySelector(':scope > .deep-walkthrough-section');
 if(dw&&isUnified&&typeof dw.before==='function'){
  const adv=document.createElement('details');
  adv.className='chapter-advanced-drawer';
  adv.innerHTML='<summary>🏗️ 展开工业级架构规格对照与底层张量参数映射</summary>';
  const appendixAnchor=article.querySelector(':scope > .guided-contract')||article.querySelector(':scope > #chapter-practice')||article.querySelector(':scope > .chapter-further');
  if(appendixAnchor?.before)appendixAnchor.before(adv);
  else dw.before(adv);
  adv.appendChild(dw);
  injected.push(adv);
 }
 signal?.addEventListener?.('abort',()=>injected.forEach(el=>el.remove()),{once:true});
}

const microSimDefinitions={};

const chapterMicroSimMap={
 "model-serving": "prefill-decode",
 "transformer-model": "sim-transformer-model",
 "flash-attention-io": "online-softmax",
 "attention-mechanics": "sim-attention-mechanics",
 "distributed-training": "zero-sharding",
 "gpu-memory": "sim-gpu-memory",
 "kubernetes-basics": "k8s-drain",
 "k8s-workloads": "k8s-three-probes",
 "vpc-network": "vpc-route-return",
 "database-index-locks": "mvcc-locks",
 "mysql-recovery": "sim-mysql-recovery",
 "agent-recovery": "agent-idempotency",
 "durable-workflows": "sim-durable-workflows",
 "tensor-parallel-math": "tensor-3d-parallel",
 "operator-profiling": "sim-operator-profiling",
 "moe-routing": "moe-speculative",
 "speculative-decoding": "sim-speculative-decoding",
 "quantization-serving": "quantization-outlier",
 "roofline-model": "roofline-bottleneck",
 "gpu-execution": "sim-gpu-execution",
 "transformer-block": "decoder-residual-norm",
 "control-plane-consensus": "raft-quorum",
 "mysql-replication": "sim-mysql-replication",
 "storage-recovery": "sim-storage-recovery",
 "cache-consistency": "cache-stampede",
 "concurrency-pools": "threadpool-backpressure",
 "tcp-event-loop": "epoll-framing",
 "network-diagnosis": "sim-network-diagnosis",
 "linux-resource": "cfs-cpu-throttle",
 "agent-security": "mcp-security-gate",
 "mcp-protocol": "sim-mcp-protocol",
 "agent-runtime": "sim-agent-runtime",
 "agent-sandbox": "sim-agent-sandbox",
 "agent-retrieval": "hybrid-rag-acl",
 "agent-memory": "sim-agent-memory",
 "agent-evaluation": "sim-agent-evaluation",
 "ddp-code": "sim-ddp-code",
 "training-communication": "ring-allreduce-ckpt",
 "multinode-lab": "sim-multinode-lab",
 "checkpoint-recovery": "sim-checkpoint-recovery",
 "training-performance": "sim-training-performance",
 "training-lab": "sim-training-lab",
 "gpu-cluster": "sim-gpu-cluster",
 "data-pipeline": "dataloader-prefetch",
 "training-platform": "sim-training-platform",
 "gpu-scheduling": "gang-gpu-scheduling",
 "kubernetes-training": "sim-kubernetes-training",
 "ai-lifecycle": "sim-ai-lifecycle",
 "tokenization-embedding": "sim-tokenization-embedding",
 "position-encoding": "token-rope-autograd",
 "autograd-training": "sim-autograd-training",
 "inference-performance": "sim-inference-performance",
 "slo": "slo-tail-latency",
 "observability": "sim-observability",
 "incident": "sim-incident",
 "production-readiness": "sim-production-readiness",
 "cloud-overview": "sim-cloud-overview",
 "virtual-memory-oom": "oom-cgroup-container",
 "cloud-compute": "sim-cloud-compute",
 "container-runtime": "sim-container-runtime",
 "cloud-service-lab": "sim-cloud-service-lab",
 "scheduling-resources": "sim-scheduling-resources",
 "k8s-networking": "sim-k8s-networking",
 "k8s-storage": "sim-k8s-storage",
 "config-secrets": "sim-config-secrets",
 "k8s-autoscaling": "k8s-net-storage-hpa",
 "elasticity": "sim-elasticity",
 "distributed-systems": "sim-distributed-systems",
 "serverless-execution": "serverless-ack-inbox",
 "message-delivery": "mq-visibility-retry",
 "training-storage": "storage-three-types",
 "delivery": "canary-rollback-gate",
 "terraform-state": "sim-terraform-state",
 "gitops-reconciliation": "terraform-gitops-reconcile",
 "iam-security": "iam-scoped-token",
 "resilience": "sim-resilience",
 "agent-observability": "sim-agent-observability",
 "kairo-practice": "agent-trace-kairo",
 "rl-post-training": "rl-memory-hybrid-sim",
 "rl-rollout-engine": "sim-rl-rollout-engine",
 "ppo-dpo-grpo": "rl-grpo-clip-sim",
 "rl-verifier-sandbox": "sim-rl-verifier-sandbox"
};


const chapterDeepWalkthroughs={};
function initChapterVideoTheater(article,chapterId,injected,signal){
 const sceneId=chapterId&&chapterAnimatedScenes[chapterId];
 const sec1=article?.querySelector('#section-1');
 if(!sceneId||!sec1||typeof sec1.appendChild!=='function')return;
 article.querySelectorAll('.chapter-video-card').forEach(el=>el.remove());

 const isOv=/^S\d{2}$/.test(sceneId),isS3=/^[ACG](?:1[1-9]|[2-6]\d)$/.test(sceneId),isS2=/^[ACG](?:0[7-9]|10)$/.test(sceneId);
 const seasonLabel=isOv?'全景串讲动画课':isS3?'第三季生产精讲课':isS2?'第二季系统进阶课':'第一季入门核心课';
 const fullUrl=hostedPath('/courses/#'+sceneId+'/0');
 const embedUrl=hostedPath('/courses/?embed=1&autostart=1#'+sceneId+'/0');
 const h1Text=(article.querySelector('h1')?.textContent||'本章核心机制').trim();
 const plainSub=(typeof plainChapterGuides==='object'&&plainChapterGuides?.[chapterId]?.subtitle||'').replace(/`/g,'').trim();

 const card=document.createElement('section');
 card.className='chapter-video-card';
 card.id='chapter-video-lesson';
 card.setAttribute('aria-label','本章配套 16:9 配音动画视频剧场');
 card.innerHTML='<div class="cvc-bar">'+
  '<div class="cvc-meta"><span class="cvc-badge">🎬 16:9 配音视频课 · '+escapeHTML(sceneId)+'</span><strong>'+escapeHTML(seasonLabel)+'：边听边看 3 分钟吃透本章动态流转</strong></div>'+
  '<a class="cvc-ext" href="'+escapeHTML(fullUrl)+'">全屏剧场 ↗</a></div>'+
  '<div class="cvc-stage" data-cvc-stage>'+
  '<button type="button" class="cvc-poster" data-cvc-play aria-label="在本页直接播放 '+escapeHTML(sceneId)+' 配音动画视频课">'+
  '<span class="cvc-play-ring" aria-hidden="true">▶</span>'+
  '<span class="cvc-poster-title">'+escapeHTML(h1Text)+'</span>'+
  (plainSub?'<span class="cvc-poster-hook">💡 一眼看懂：'+escapeHTML(plainSub)+'</span>':'')+
  '<span class="cvc-poster-sub">点击在当前页免跳转直接播放 · 真人感中文配音 + 16:9 流光动态图解 + 逐句大字幕</span>'+
  '</button></div>';

 card.querySelector('[data-cvc-play]')?.addEventListener('click',()=>{
  const stage=card.querySelector('[data-cvc-stage]');
  if(!stage)return;
  stage.classList.add('is-playing');
  const _langParam=(typeof getInfraLang==='function'&&getInfraLang()==='en')?'&lang=en':'';const _dynUrl=hostedPath('/courses/?embed=1&autostart=1'+_langParam+'#'+sceneId+'/0');stage.innerHTML='<iframe class="cvc-iframe" src="'+escapeHTML(_dynUrl)+'" title="'+escapeHTML(sceneId+' '+h1Text)+'" allow="autoplay; fullscreen"></iframe>';
 },{signal});

 const videoAnchor=article.querySelector(':scope > .chapter-calc-card')||article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop()||sec1;
 videoAnchor.after(card);
 injected.push(card);
}

function initChapterDeepWalkthrough(article,chapterId,injected,signal){
 const spec=chapterId&&chapterDeepWalkthroughs[chapterId];
 const lastSec=article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();
 if(!spec||!lastSec||typeof lastSec.after!=='function')return;
 article.querySelectorAll('.deep-walkthrough-section').forEach(el=>el.remove());

 const sec=document.createElement('section');
 sec.className='deep-walkthrough-section';
 sec.setAttribute('aria-label',spec.title);
 const pillarsHTML=spec.pillars.map(([k,v])=>'<div class="dw-pillar"><strong>'+escapeHTML(k)+'</strong><p>'+escapeHTML(v)+'</p></div>').join('');
 sec.innerHTML='<div class="dw-head"><span class="dw-eyebrow">INDUSTRIAL END-TO-END DEEP DIVE · 工业级全链路深度精讲</span><h3>'+escapeHTML(spec.title)+'</h3><p>'+escapeHTML(spec.lead)+'</p></div>'+
  '<figure class="dw-figure">'+spec.svg+'<figcaption>图：工业界生产规格端到端数据流、模块边界与性能瓶颈全景对照</figcaption></figure>'+
  '<div class="code-block"><div class="code-head"><span>'+escapeHTML(spec.codeTitle)+'</span></div><pre><code>'+escapeHTML(spec.code)+'</code></pre></div>'+
  '<div class="dw-pillars">'+pillarsHTML+'</div>';

 const anchor=article.querySelector(':scope > .chapter-video-card')||lastSec;
 anchor.after(sec);
 initCodeBlockPolish(sec);
 injected.push(sec);
}


const trackSubwayMaps={
 cloud:[
  ['第 1 站 · 单机与网络大门','搞懂机器看着很闲程序为什么巨卡，以及网址怎么一步步找到真实服务器','cloud-overview','C1.1 云的全局图',['cloud-overview','linux-resource','virtual-memory-oom','concurrency-pools','distributed-systems','cloud-compute','vpc-network','network-diagnosis','tcp-event-loop']],
  ['第 2 站 · 数据防丢与抗并发','搞懂数据库索引为什么快百倍、抢同一行怎么防死锁、断电重启怎么不丢账','database-index-locks','C3.2 索引与锁竞争',['training-storage','database-index-locks','cache-consistency','storage-recovery','mysql-recovery','mysql-replication']],
  ['第 3 站 · 容器与 K8s 自动排班','把程序装进集装箱交给 K8s 全自动排工位、分清三种探针、坏了自动自愈','kubernetes-basics','C4.2 K8s 全景',['container-runtime','kubernetes-basics','k8s-workloads','scheduling-resources','k8s-networking','k8s-storage','config-secrets','k8s-autoscaling','control-plane-consensus']],
  ['第 4 站 · 自动交付与高可用止血','消息削峰不丢单、合并代码自动灰度上线、算清 99.9% 容错账与 15 分钟止血','slo','C9.1 SLO 错误预算',['serverless-execution','message-delivery','delivery','terraform-state','gitops-reconciliation','iam-security','elasticity','slo','observability','incident','resilience','cloud-service-lab']]
 ],
 ai:[
  ['第 1 站 · 掀开大模型猜词黑盒','用圆桌接龙看懂切词查性格卡片、注意力回头抓重点、算错倒推微调参数','transformer-model','A1.1 Transformer 全貌',['transformer-model','tokenization-embedding','attention-mechanics','transformer-block','position-encoding','autograd-training']],
  ['第 2 站 · 显卡车间与省显存算子','分清卡在算力还是卡在搬数据，用分块在线归一化把大表留在芯片里算完','gpu-execution','A1.7 GPU 执行层次',['gpu-execution','roofline-model','flash-attention-io','tensor-parallel-math','operator-profiling']],
  ['第 3 站 · 多机多卡分工训练','掰手指算清 16 倍显存底账，吃透数据并行 / 全分片 / 流水线与断电秒续训','gpu-memory','A2.3 训练显存账本',['gpu-cluster','distributed-training','gpu-memory','ddp-code','training-communication','data-pipeline','multinode-lab','checkpoint-recovery','training-performance','training-lab']],
  ['第 4 站 · 快吐字推理与强化思考','靠显存草稿本分页复用、量化投机提速，再用 GRPO 强化与判题沙箱训出长推理','model-serving','A3.4 KV Cache 推理',['training-platform','gpu-scheduling','kubernetes-training','model-serving','quantization-serving','inference-performance','ai-lifecycle','moe-routing','speculative-decoding','rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']]
 ],
 agent:[
  ['第 1 站 · 参谋大脑与门卫分工','大模型只准动嘴提建议，门卫管统一插座、硬权限拦截与无网沙箱防骗局','agent-runtime','G1 Agent 任务与循环',['agent-runtime','mcp-protocol','agent-security','agent-sandbox']],
  ['第 2 站 · 断网续传与长工作流','每次写库先领唯一小票号防双倍扣款，跨天任务每步存档、换人接管防旧覆盖','agent-recovery','G4 幂等与崩溃恢复',['agent-recovery','durable-workflows']],
  ['第 3 站 · 记忆整理与带权限检索','超长对话摘重点，先卡租户权限与最新版本再翻外部资料库，杜绝张冠李戴','agent-retrieval','G7 检索与上下文',['agent-memory','agent-retrieval']],
  ['第 4 站 · 全链路追踪与真实验收','绝不听模型口头自吹“已办妥”，按完整追踪树与数据库真实落盘产物打分结案','agent-evaluation','G9 任务评估与基准',['agent-observability','agent-evaluation','kairo-practice','production-readiness']]
 ]
};

function initTrackEntryCockpit(article,signal){
 const overview=article?.querySelector(':scope > .track-entry-overview');
 if(!overview||typeof overview.appendChild!=='function')return;
 overview.querySelectorAll('.track-cockpit-strip,.track-subway-grid').forEach(el=>el.remove());
 const trackKey=overview.querySelector('h2[id^="track-overview-"]')?.id.replace('track-overview-','')||'cloud';
 const sceneMap={cloud:'C01',ai:'A01',agent:'G01'};
 const {done}=collectChapterStatus();
 const seen=new Set(),chapters=[];
 for(const a of document.querySelectorAll('.sidebar details a[href*="/article/"]')){
  if(a.closest('summary'))continue;
  const id=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
  if(!id||seen.has(id))continue;
  seen.add(id);
  const title=a.textContent.trim().split(/[：:]/)[0].trim();
  chapters.push({id,href:a.getAttribute('href'),title});
 }
 const readCount=chapters.filter(c=>done.has(c.id)).length;
 const remMins=chapters.filter(c=>!done.has(c.id)).reduce((s,c)=>s+(chapterReadingMinutes[c.id]||15),0);
 const nextUnread=chapters.find(c=>!done.has(c.id));
 const pct=chapters.length?Math.round(readCount/chapters.length*100):0;

 const stages=trackSubwayMaps[trackKey];
 let subwayEl=null;
 if(Array.isArray(stages)){
  subwayEl=document.createElement('div');
  subwayEl.className='track-subway-grid';
  subwayEl.setAttribute('role','list');
  subwayEl.setAttribute('aria-label','本方向四站白话通关地铁图');
  subwayEl.innerHTML=stages.map(([stTitle,stDesc,startId,startLabel,ids])=>{
   const rCnt=ids.filter(x=>done.has(x)).length;
   return '<div class="tsg-card" role="listitem">'+
    '<div class="tsg-top"><strong>'+escapeHTML(stTitle)+'</strong><span class="tsg-count'+(rCnt===ids.length?' is-done':'')+'">'+(rCnt>0?'已读 '+rCnt+'/'+ids.length:'共 '+ids.length+' 章')+'</span></div>'+
    '<p>'+escapeHTML(stDesc)+'</p>'+
    '<a class="tsg-link" href="'+escapeHTML(hostedPath('/article/'+startId+'/'))+'">起点：'+escapeHTML(startLabel)+' →</a>'+
   '</div>';
  }).join('');
  overview.appendChild(subwayEl);
 }

 const strip=document.createElement('div');
 strip.className='track-cockpit-strip';
 strip.innerHTML='<div class="tc-top"><strong>本方向学习进度：已掌握 '+readCount+' / '+chapters.length+' 章（'+pct+'%）</strong>'+
  '<span>'+(remMins>0?'预计剩余主干阅读约 '+Math.max(1,Math.round(remMins/60*10)/10)+' 小时':'🎉 本方向全部章节已通关！')+'</span></div>'+
  '<div class="metric-bar"><i style="width:'+pct+'%"></i></div>'+
  '<div class="tc-actions">'+
  (readCount>0&&nextUnread?'<a class="tc-btn primary" href="'+escapeHTML(nextUnread.href)+'">🚀 继续下一未读章：'+escapeHTML(nextUnread.title)+' →</a>':'')+
  '<a class="tc-btn" href="'+escapeHTML(hostedPath('/courses/?scene='+(sceneMap[trackKey]||'C01')))+'">🎬 看本方向 10 幕动画图解课 ↗</a>'+
  '<button type="button" class="tc-btn" data-tc-toolkit>🧮 显存·容量速算尺</button>'+
  '<button type="button" class="tc-btn" data-tc-glossary>术语词典</button></div>';
 overview.appendChild(strip);
 strip.querySelector('[data-tc-toolkit]')?.addEventListener('click',()=>openInfraToolkitDialog(trackKey==='cloud'?'cloud':'ai'),{signal});
 strip.querySelector('[data-tc-glossary]')?.addEventListener('click',()=>openGlossaryDialog(''),{signal});
 signal?.addEventListener?.('abort',()=>{strip.remove();subwayEl?.remove();},{once:true});
}

function initReadableArticleFlow(article,toolbar,signal){
 if(!article||typeof article.querySelectorAll!=='function'||article.dataset.unifiedBook==='1')return;
 const isDesktop=typeof window.innerWidth!=='number'||window.innerWidth>650;
 const candidates=[...article.querySelectorAll('.article-section details:not(.article-case):not(.lecture-map-details), details.concept-review, details.references')].filter(d=>{
  const sum=(d.querySelector(':scope > summary')?.textContent||'').trim();
  if(!sum)return false;
  if(/展开参考答案|展开推理|留下本章阅读记录|分享这一章|展开完整\s*\S+\.(py|sh|go|yaml|sql|js|ts|cu)|选读实战|本章实战与验收/.test(sum))return false;
  return true;
 });
 function applyUnfold(unfold){
  for(const d of candidates){
   d.open=unfold;
   d.classList.toggle('editorial-unfolded',unfold);
  }
 }
 const wantUnfold=readStore('infraguide-unfold-details',false)===true&&isDesktop;
 if(wantUnfold)applyUnfold(true);
}

const deepMicroSimDefinitions=Object.assign({},typeof infraChapterPackManifest==="object"&&infraChapterPackManifest?.deepSims?infraChapterPackManifest.deepSims:{});

function buildEnglishMicroSim(chapterId, useDeep) {
  const ed = chapterId && typeof infraEnglishEditions === 'object' && infraEnglishEditions ? infraEnglishEditions[chapterId] : null;
  if (!ed) return null;
  const km = Array.isArray(ed.keyMetricsEn) ? ed.keyMetricsEn : [];
  const fsSteps = Array.isArray(ed.flowStepsEn) ? ed.flowStepsEn : [];
  const secs = Array.isArray(ed.sectionsEn) ? ed.sectionsEn : [];
  const secTitles = Array.isArray(ed.sectionTitlesEn) ? ed.sectionTitlesEn : [];
  if (!useDeep && fsSteps.length >= 3) {
    const tones = ['blue', 'amber', 'green', 'green'];
    const slotTones = [['new', 'read', 'shared', 'shared'], ['read', 'new', 'shared', 'shared'], ['shared', 'new', 'read', 'shared'], ['shared', 'read', 'new', 'shared']];
    return {
      title: 'First-Principles Mechanism Sandbox: ' + (ed.titleEn || chapterId),
      steps: fsSteps.map(([stTab, stAct, stOut], idx) => {
        const m1 = km[idx % Math.max(1, km.length)] || ['Stage Contract', 'Deterministic State', 'Verified transition'];
        const m2 = km[(idx + 1) % Math.max(1, km.length)] || ['Production Bound', 'Bounded Overhead', 'Zero silent corruption'];
        const cleanStage = String(stTab || ('Step ' + (idx + 1))).replace(/^[①②③④⑤0-9.\s]+/, '').trim();
        return {
          tab: '0' + (idx + 1) + ' · ' + cleanStage,
          badge: idx === 0 ? 'Stage 01 · Input & Framing' : idx === fsSteps.length - 1 ? 'Closed-Loop Verified ✓' : ('Stage 0' + (idx + 1) + ' · State Transition'),
          badgeTone: tones[idx % tones.length],
          summary: String(stAct || '') + (stOut ? ' -> ' + String(stOut) : ''),
          slots: [
            ['01 ' + (String(fsSteps[0]?.[0] || 'Input').replace(/^[①②③④0-9.\s]+/, '').slice(0, 22)), slotTones[idx % 4][0]],
            [cleanStage.slice(0, 24), slotTones[idx % 4][1]],
            [String(m1[0] || 'Invariant').slice(0, 24), slotTones[idx % 4][2]],
            [idx === fsSteps.length - 1 ? 'SLO Guardrail ✓' : 'Next Stage ->', slotTones[idx % 4][3]]
          ],
          metrics: [
            ['Active Mechanism Stage', cleanStage],
            ['Stage Output Guarantee', String(stOut || m1[2] || '').slice(0, 72)],
            [String(m1[0] || 'Primary Metric'), String(m1[1] || '')],
            [String(m2[0] || 'System Bound'), String(m2[1] || '')]
          ]
        };
      })
    };
  }
  if (secs.length >= 3) {
    const pickIdxs = secs.length >= 4 ? [0, 1, Math.floor(secs.length / 2), secs.length - 1] : [0, 1, 2];
    const badgeLabels = ['① Failure Mode & Bottleneck', '② Core Mechanism & Math', '③ Contention & Edge-Case Stress', '④ Production Guardrail & Audit'];
    const tones = ['red', 'blue', 'amber', 'green'];
    return {
      title: 'Deep-Dive Stress-Test Sandbox: ' + (ed.titleEn || chapterId),
      steps: pickIdxs.map((sIdx, i) => {
        const sObj = secs[sIdx] || secs[0];
        const sTitle = secTitles[sIdx] || ('Section 0' + (sIdx + 1));
        const pList = Array.isArray(sObj.parasEn) ? sObj.parasEn : [];
        const bodyTxt = pList[Math.min(i, Math.max(0, pList.length - 1))] || sObj.gistEn || ed.summaryEn || '';
        const firstSent = bodyTxt.split(/(?<=\.)\s+/).slice(0, 2).join(' ');
        const mA = km[i % Math.max(1, km.length)] || ['Quantitative Bound', 'Verified', 'Production telemetry'];
        const mB = km[(i + 2) % Math.max(1, km.length)] || ['Guardrail Policy', 'Fail-Closed', 'Zero silent regression'];
        return {
          tab: '0' + (i + 1) + ' · ' + sTitle.slice(0, 28),
          badge: badgeLabels[i % badgeLabels.length],
          badgeTone: tones[i % tones.length],
          summary: (sObj.gistEn ? ('[' + sObj.gistEn + '] ') : '') + firstSent,
          slots: [
            [i === 0 ? 'Naive Bottleneck!' : 'Workload Arrival', i === 0 ? 'err' : 'read'],
            [sTitle.slice(0, 22), 'new'],
            [String(mA[0] || 'Ledger Check').slice(0, 22), 'shared'],
            [i === pickIdxs.length - 1 ? 'Production Verified ✓' : 'Guardrail Gate', 'shared']
          ],
          metrics: [
            ['Focus Subsystem', sTitle],
            [String(mA[0] || 'Verified Bound'), String(mA[1] || '')],
            [String(mB[0] || 'Engineering Impact'), String(mB[1] || '')],
            ['Operational Takeaway', String(ed.sectionTakeawaysEn?.[sIdx] || mA[2] || '').slice(0, 76)]
          ]
        };
      })
    };
  }
  return null;
}

function initChapterMicroSim(article,chapterId,injected,signal){
 const simKey=chapterId&&chapterMicroSimMap[chapterId];
 const sim=simKey&&microSimDefinitions[simKey]?.steps?microSimDefinitions[simKey]:null;
 const lastSec=article.querySelector(':scope > .chapter-qna-recap')||article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();
 if(!sim||!lastSec||typeof lastSec.after!=='function')return;
 article.querySelectorAll('.micro-sim-card').forEach(el=>el.remove());

 const deepSim=simKey&&deepMicroSimDefinitions[simKey]?.steps?deepMicroSimDefinitions[simKey]:null;
 const box=document.createElement('section');
 box.className='micro-sim-card';
 box.id='chapter-sandbox';
 box.setAttribute('aria-label',sim.title);
 let idx=0,useDeep=false;
 const activeSim=()=>useDeep&&deepSim?deepSim:sim;

 const modeToggleHTML=deepSim
  ?'<div class="msim-mode-switch"><button type="button" class="is-on" data-msim-mode="base">🌱 基础推演</button><button type="button" data-msim-mode="deep">⚡ 深水区推演</button></div>'
  :'';
 box.innerHTML='<div class="msim-head"><div><span class="msim-eyebrow">INTERACTIVE MECHANISM SANDBOX</span><strong data-msim-title>🎛️ '+escapeHTML(sim.title)+'</strong></div><div class="msim-head-right">'+modeToggleHTML+'<button type="button" class="msim-play-btn" data-msim-play aria-pressed="false">▶ 自动连播</button><span class="msim-pill" data-msim-badge></span></div></div>'+
  '<div class="msim-tabs" role="tablist" data-msim-tabs></div>'+
  '<div class="msim-body" data-msim-body></div>';

 const titleEl=box.querySelector('[data-msim-title]'),tabsEl=box.querySelector('[data-msim-tabs]'),badgeEl=box.querySelector('[data-msim-badge]'),bodyEl=box.querySelector('[data-msim-body]'),playBtn=box.querySelector('[data-msim-play]');
 let playTimer=null;
 const isEnSim=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
 const currentSimObj=()=>{
  if(isEnSim()){
   const enBuilt=buildEnglishMicroSim(chapterId,useDeep&&Boolean(deepSim));
   if(enBuilt)return enBuilt;
  }
  return activeSim();
 };
 function stopPlay(){
  if(playTimer){clearInterval(playTimer);playTimer=null;}
  if(playBtn){playBtn.textContent=isEnSim()?'▶ Auto-Play':'▶ 自动连播';playBtn.setAttribute('aria-pressed','false');playBtn.classList.remove('is-playing');}
 }
 signal?.addEventListener?.('abort',stopPlay,{once:true});
 function render(){
  const enMode=isEnSim();
  const cur=currentSimObj();
  if(idx>=cur.steps.length)idx=0;
  const st=cur.steps[idx];
  if(titleEl)titleEl.textContent='🎛️ '+cur.title;
  box.querySelectorAll('[data-msim-mode]').forEach(mb=>{
   const isDp=mb.dataset.msimMode==='deep';
   mb.classList.toggle('is-on',isDp===useDeep);
   mb.textContent=enMode?(isDp?'⚡ Deep-Dive Stress Test':'🌱 First-Principles Sim'):(isDp?'⚡ 深水区推演':'🌱 基础推演');
  });
  if(playBtn&&!playTimer)playBtn.textContent=enMode?'▶ Auto-Play':'▶ 自动连播';
  else if(playBtn&&playTimer)playBtn.textContent=enMode?'⏸ Pause':'⏸ 暂停连播';
  if(tabsEl)tabsEl.innerHTML=cur.steps.map((s,i)=>'<button type="button" role="tab" class="'+(i===idx?'active':'')+'" aria-selected="'+String(i===idx)+'" data-msim-step="'+i+'">'+escapeHTML(s.tab)+'</button>').join('');
  badgeEl.className='msim-pill tone-'+(st.badgeTone||'blue');
  badgeEl.textContent=st.badge;
  const pct=cur.steps.length>1?Math.round((idx/(cur.steps.length-1))*100):100;
  const railHTML='<div class="msim-rail" aria-hidden="true"><div class="msim-rail-bar"><i style="width:'+pct+'%"></i></div><div class="msim-rail-nodes">'+
   cur.steps.map((s,i)=>'<span class="msim-rail-node'+(i===idx?' is-cur':i<idx?' is-done':'')+'"><b>0'+(i+1)+'</b><small>'+escapeHTML(String(s.tab||'').replace(/^\d+[\s·.]*/,''))+'</small></span>').join('')+
   '</div></div>';
  bodyEl.innerHTML=railHTML+
   '<p class="msim-summary">'+formatLectureInline(st.summary)+'</p>'+
   '<div class="msim-slots">'+st.slots.map(([label,tone],si)=>(si?'<em class="msim-slot-arr" aria-hidden="true">→</em>':'')+'<span class="msim-slot slot-'+escapeHTML(tone)+'">'+escapeHTML(label)+'</span>').join('')+'</div>'+
   '<div class="msim-metrics">'+st.metrics.map(([k,v])=>'<div class="msim-metric"><span>'+escapeHTML(k)+'</span><b>'+formatLectureInline(v)+'</b></div>').join('')+'</div>'+
   '<div class="msim-foot">'+
   (enMode
    ?'<div class="msim-legend" aria-label="Legend"><span><i class="dot-new"></i>Active / Write</span><span><i class="dot-read"></i>Read / Flow</span><span><i class="dot-shared"></i>Verified / Cached</span><span><i class="dot-err"></i>Bottleneck / Fault</span></div>'+
     '<div class="msim-stepper"><button type="button" data-msim-nav="-1"'+(idx===0?' disabled':'')+'>← Prev Step</button><em>'+(idx+1)+' / '+cur.steps.length+'</em><button type="button" class="primary" data-msim-nav="1">'+(idx===cur.steps.length-1?'↺ Replay Sim':'Next Step →')+'</button></div>'
    :'<div class="msim-legend" aria-label="图例说明"><span><i class="dot-new"></i>新建/激活</span><span><i class="dot-read"></i>读取/流转</span><span><i class="dot-shared"></i>达标/复用</span><span><i class="dot-err"></i>瓶颈/异常</span></div>'+
     '<div class="msim-stepper"><button type="button" data-msim-nav="-1"'+(idx===0?' disabled':'')+'>← 上一步</button><em>'+(idx+1)+' / '+cur.steps.length+'</em><button type="button" class="primary" data-msim-nav="1">'+(idx===cur.steps.length-1?'↺ 重头再看':'下一步推演 →')+'</button></div>')+
   '</div>';
 }
 box._syncSimLang=render;
 box.addEventListener('click',e=>{
  const mBtn=e.target.closest('[data-msim-mode]');
  if(mBtn){stopPlay();useDeep=mBtn.dataset.msimMode==='deep';idx=0;render();return;}
  if(e.target.closest('[data-msim-play]')){
   if(playTimer){stopPlay();return;}
   playBtn.textContent=isEnSim()?'⏸ Pause':'⏸ 暂停连播';
   playBtn.setAttribute('aria-pressed','true');
   playBtn.classList.add('is-playing');
   playTimer=setInterval(()=>{idx=(idx+1)%currentSimObj().steps.length;render();},2500);
   return;
  }
  const navBtn=e.target.closest('[data-msim-nav]');
  if(navBtn){
   stopPlay();
   const d=Number(navBtn.dataset.msimNav),len=currentSimObj().steps.length;
   idx=d>0?(idx+1)%len:Math.max(0,idx-1);
   render();
   return;
  }
  const btn=e.target.closest('[data-msim-step]');
  if(btn){stopPlay();idx=Number(btn.dataset.msimStep);render();}
 },{signal});
 render();
 const mainSecs=[...article.querySelectorAll('.article-section[id^="section-"]')];
 const midAnchor=(article.dataset.unifiedBook==='1'&&mainSecs.length>=4)?mainSecs[mainSecs.length>=6?2:1]:null;
 const anchor=midAnchor||article.querySelector(':scope > .deep-walkthrough-section')||article.querySelector(':scope > .chapter-video-card')||lastSec;
 anchor.after(box);
 injected.push(box);
}


// === Six-Pillar Modern Computer Systems & AI Infrastructure Taxonomy (01 Architecture -> 06 Agent Systems) ===
const infraSixPillars=[
 {
  id:'hardware',code:'01',short:'硬件体系',label:'硬件体系与智算互连',en:'ARCHITECTURE & FABRIC',
  entry:'/article/gpu-execution/',
  tagline:'CPU/Cache/NUMA · HBM/CXL · GPU/TPU/NPU · PCIe/NVMe · NVLink/RDMA 机房',
  desc:'整座计算机大厦的硅片、存储介质与光互连物理地基：打通计算芯片微架构、内存带宽墙、异构加速器、SSD 物理层与超节点智算网络。',
  groups:[
   {code:'H1',name:'计算芯片、多级缓存与 HBM/CXL 内存墙',ids:['cpu-cache-numa-cxl']},
   {code:'H2',name:'GPU/TPU/NPU 微架构与 Roofline 屋顶定律',ids:['gpu-execution','tpu-npu-accelerators','roofline-model']},
   {code:'H3',name:'PCIe 机内总线拓扑与 NVMe 闪存介质',ids:['pcie-nvme-media']},
   {code:'H4',name:'NVLink 超节点、IB/RoCE 光网与液冷机房',ids:['nvlink-rdma-fabric']}
  ]
 },
 {
  id:'systems',code:'02',short:'系统内核',label:'操作系统与网络内核',en:'OS KERNEL & NETWORKING',
  entry:'/article/linux-resource/',
  tagline:'进程调度 · 虚拟内存与 OOM · 并发锁 · TCP/epoll/io_uring · eBPF',
  desc:'把裸金属硬件抽象为受控计算资源的操作系统内核与网络栈：覆盖 CFS 节流、Cgroup 账本、线程池背压、异步 I/O、eBPF 与分布式失败原语。',
  groups:[
   {code:'S1',name:'进程调度、Cgroup 隔离与虚拟内存 OOM',ids:['linux-resource','virtual-memory-oom']},
   {code:'S2',name:'并发原语、锁竞争与线程池容量背压',ids:['concurrency-pools']},
   {code:'S3',name:'网络边界、TCP/epoll、io_uring 与 eBPF',ids:['vpc-network','network-diagnosis','tcp-event-loop','io-uring-ebpf']},
   {code:'S4',name:'分布式超时未知态、重试风暴与幂等原语',ids:['distributed-systems']}
  ]
 },
 {
  id:'data',code:'03',short:'数据·AI Data',label:'数据系统与 AI Data',en:'STORAGE, DB & AI DATA',
  entry:'/article/database-index-locks/',
  tagline:'存储/事务/共识检索 + PB 级语料去重 · 配比装箱 · 合成轨迹与数据飞轮',
  desc:'上半场打通存储介质、B+Tree/LSM 事务库、Raft 共识与缓存检索；下半场贯通大厂 AI Data 语料清洗去重、Lance/Parquet 装箱配比、合成拒绝采样与异构数据飞轮。',
  groups:[
   {code:'D1',name:'块、文件、对象存储与持久卷恢复',ids:['training-storage','storage-recovery','k8s-storage']},
   {code:'D2',name:'事务数据库、B+Tree/LSM 引擎与高可用',ids:['database-index-locks','mysql-recovery','mysql-replication','lsm-columnar-storage']},
   {code:'D3',name:'分布式共识、缓存一致性、MQ 与向量检索',ids:['control-plane-consensus','cache-consistency','message-delivery','vector-hybrid-search']},
   {code:'D4',name:'AI Data：PB 级语料清洗、去重与防污染',ids:['ai-data-curation-dedup']},
   {code:'D5',name:'AI Data：数据湖格式、配比退火与装箱喂数',ids:['ai-data-mixing-packing','data-pipeline']},
   {code:'D6',name:'AI Data：合成轨迹、多模态管线与数据飞轮',ids:['ai-synthetic-data','ai-multimodal-flywheel']}
  ]
 },
 {
  id:'cloud',code:'04',short:'云原生',label:'云原生与可靠性工程',en:'CLOUD-NATIVE & SRE',
  entry:'/track/cloud/',
  tagline:'虚拟化与微虚机 · Kubernetes 编排 · GitOps 交付 · SLO 与多活容灾',
  desc:'让大规模分布式服务弹性、零信任且不停机演进：打通微虚拟机隔离、Kubernetes 控制面与网络调度、声明式持续调谐以及全链路 SRE 容灾工程。',
  groups:[
   {code:'N1',name:'云计算架构、微虚拟机与容器运行时隔离',ids:['cloud-overview','cloud-compute','container-runtime','firecracker-microvm']},
   {code:'N2',name:'Kubernetes 控制面、拓扑调度与服务网络',ids:['kubernetes-basics','k8s-workloads','scheduling-resources','k8s-networking','config-secrets','k8s-autoscaling']},
   {code:'N3',name:'平台工程：Serverless、IaC、安全与容量',ids:['serverless-execution','delivery','terraform-state','gitops-reconciliation','iam-security','elasticity']},
   {code:'N4',name:'SRE 可观测性、故障时间线与容灾实战',ids:['slo','observability','incident','resilience','cloud-service-lab']}
  ]
 },
 {
  id:'ai',code:'05',short:'大模型系统',label:'大模型系统与训推强化',en:'AI & RL SYSTEMS',
  entry:'/track/ai/',
  tagline:'Transformer/MLA · FlashAttention 算子 · 万卡 3D 并行 · PD 推理与 GRPO',
  desc:'统合模型数学架构与万卡算力系统工程：覆盖注意力演进、CUDA/Triton 算子、FSDP/3D 并行与掉卡自愈、高吞吐推理网关及强化学习后训练系统。',
  groups:[
   {code:'M1',name:'模型架构、注意力演进与自动微分账本',ids:['transformer-model','tokenization-embedding','attention-mechanics','transformer-block','position-encoding','autograd-training']},
   {code:'M2',name:'IO 感知注意力（FlashAttention）与算子剖析',ids:['flash-attention-io','operator-profiling']},
   {code:'M3',name:'万卡分布式预训练、3D 并行与容错自愈',ids:['gpu-cluster','distributed-training','gpu-memory','tensor-parallel-math','ddp-code','training-communication','multinode-lab','checkpoint-recovery','training-performance','megascale-goodput','training-lab']},
   {code:'M4',name:'AI 作业调度平台与大模型推理服务引擎',ids:['training-platform','gpu-scheduling','kubernetes-training','model-serving','quantization-serving','inference-performance','moe-routing','speculative-decoding','llm-gateway-routing','ai-lifecycle']},
   {code:'M5',name:'强化学习与推理后训练系统（RL Systems）',ids:['rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox']}
  ]
 },
 {
  id:'agent',code:'06',short:'智能体系统',label:'智能体系统与运行时',en:'AGENT SYSTEMS & HARNESS',
  entry:'/track/agent/',
  tagline:'无头主循环与门禁 · 双网关与沙箱 · 上下文压缩检索 · 工作流评测',
  desc:'把大模型锻造成可恢复、零越权、真验收的生产自治系统：覆盖执行状态机、双网关保缓存工具协议、多模态隔离沙箱、上下文工程与稳健度门禁。',
  groups:[
   {code:'G1',name:'运行时主循环、流式状态机与完工门禁',ids:['agent-runtime']},
   {code:'G2',name:'工具协议、双网关路由、零信任权限与沙箱',ids:['mcp-protocol','tool-gateway-discovery','agent-security','agent-sandbox']},
   {code:'G3',name:'上下文前缀缓存、成对压缩与混合检索',ids:['agent-memory','context-cache-compaction','agent-retrieval']},
   {code:'G4',name:'持久状态、断线续传与多智能体工作流',ids:['agent-recovery','durable-workflows','subagent-browser-harness']},
   {code:'G5',name:'全链路追踪、四元组评测与生产系统验收',ids:['agent-observability','agent-evaluation','kairo-practice','production-readiness']}
  ]
 }
];

const cleanPillarChapterTitles={
 'kairo-practice':'生产级智能体端到端综合验收',
 'agent-runtime':'智能体执行主循环与完工门禁',
 'mcp-protocol':'MCP 协议与双网关工具路由',
 'agent-security':'零信任身份边界与权限门禁',
 'agent-sandbox':'代码与工具安全执行沙箱',
 'agent-memory':'上下文缓存、压缩与长期记忆',
 'agent-retrieval':'混合检索、前置 ACL 与出处校验',
 'agent-recovery':'副作用回执、幂等与断线续传',
 'durable-workflows':'持久工作流、代际锁与子代理编排',
 'agent-observability':'因果追踪、Steering 与成本归因',
 'agent-evaluation':'四元组消融评测与稳健度门禁',
 'gpu-execution':'GPU 微架构、线程束与存储金字塔',
 'roofline-model':'Roofline 算术强度与硬件瓶颈定律',
 'data-pipeline':'分布式数据分片、预取流水与组批'
};

const crossPillarBridges={
 'gpu-execution':['ai','flash-attention-io','05 FlashAttention 片上分块'],
 'roofline-model':['ai','model-serving','05 Prefill 算力墙与 Decode 带宽墙'],
 'virtual-memory-oom':['ai','gpu-memory','05 大模型 16Ψ 显存账本'],
 'tcp-event-loop':['ai','training-communication','05 NCCL 跨机集合通信'],
 'distributed-systems':['agent','agent-recovery','06 智能体副作用幂等恢复'],
 'database-index-locks':['agent','agent-retrieval','06 混合检索与新鲜度锁'],
 'control-plane-consensus':['cloud','kubernetes-basics','04 K8s 控制面调谐闭环'],
 'message-delivery':['agent','durable-workflows','06 持久工作流事件重放'],
 'data-pipeline':['ai','distributed-training','05 分布式预训练主循环'],
 'container-runtime':['agent','agent-sandbox','06 智能体安全沙箱底座'],
 'scheduling-resources':['ai','gpu-scheduling','05 GPU 拓扑感知队列调度'],
 'k8s-networking':['systems','vpc-network','02 VPC 路由与网络返回路径'],
 'flash-attention-io':['hardware','gpu-execution','01 GPU SRAM/HBM 物理层次'],
 'operator-profiling':['hardware','roofline-model','01 Roofline 物理屋顶模型'],
 'gpu-cluster':['data','data-pipeline','03 AI Data 数据分片与预取'],
 'training-communication':['systems','tcp-event-loop','02 内核网络与连接传输栈'],
 'kubernetes-training':['cloud','k8s-workloads','04 K8s 工作负载编排底座'],
 'model-serving':['agent','mcp-protocol','06 双网关保前缀 KV 缓存'],
 'rl-verifier-sandbox':['agent','agent-sandbox','06 隔离沙箱与迟到句柄回收'],
 'mcp-protocol':['ai','model-serving','05 Prefix KV 缓存物理底座'],
 'agent-sandbox':['cloud','container-runtime','04 Cgroup 与容器隔离底座'],
 'agent-retrieval':['data','database-index-locks','03 索引结构与并发一致性'],
 'agent-recovery':['systems','distributed-systems','02 超时未知态与幂等原语'],
 'durable-workflows':['data','message-delivery','03 事务发件箱与可见性续租'],
 'production-readiness':['cloud','resilience','04 多活容灾与 RPO/RTO']
};

const chapterToPillarMap=(()=>{
 const m=new Map();
 for(const p of infraSixPillars)for(const g of p.groups)for(const id of g.ids)m.set(id,p.id);
 return m;
})();

const moduleToPillarMap={
 'foundation':'systems',
 'network':'systems',
 'cloud-data':'data',
 'compute':'cloud',
 'native':'cloud',
 'serverless':'cloud',
 'cloud-delivery':'cloud',
 'cloud-security':'cloud',
 'cloud-capacity':'cloud',
 'sre':'cloud',
 'model-foundations':'ai',
 'training':'ai',
 'platform':'ai',
 'agent':'agent',
 'practice':'agent'
};

function hasPublishedChapter(id){
 if(typeof articles!=='undefined'&&Array.isArray(articles))return articles.some(a=>a.id===id);
 if(typeof plainChapterGuides==='object'&&plainChapterGuides)return Boolean(plainChapterGuides[id]);
 return Object.hasOwn(chapterReadingMinutes,id);
}

function resolveActivePillarId(currentChapterId){
 if(currentChapterId&&chapterToPillarMap.has(currentChapterId))return chapterToPillarMap.get(currentChapterId);
 const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,'');
 const modMatch=cleanPath.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
 if(modMatch&&moduleToPillarMap[modMatch])return moduleToPillarMap[modMatch];
 const trkMatch=cleanPath.match(/^\/track\/([a-z0-9-]+)\/?$/)?.[1];
 if(trkMatch==='cloud')return 'cloud';
 if(trkMatch==='ai')return 'ai';
 if(trkMatch==='agent')return 'agent';
 return 'cloud';
}

function polishArticleBreadcrumb(article){
 if(!article)return;
 const curChapter=canonicalChapterFromPath(documentPathname());
 const pid=resolveActivePillarId(curChapter);
 const pillar=infraSixPillars.find(p=>p.id===pid);
 if(!pillar)return;
 const bcLinks=article.querySelectorAll('.breadcrumb a');
 if(bcLinks.length>=2){
  const modLink=bcLinks[1];
  if(modLink&&modLink.textContent.includes('Kairo')){
   modLink.textContent=pillar.code+' '+pillar.label;
  }
 }
}

function initSixPillarHeaderNav(){
 const topNav=document.querySelector('header .top-nav');
 if(!topNav)return;
 if(topNav.dataset.sixPillarNavReady==='1'){syncSixPillarHeaderActive();return;}
 topNav.dataset.sixPillarNav='1';
 topNav.dataset.sixPillarNavReady='1';
 topNav.innerHTML=
  '<a href="'+escapeHTML(hostedPath('/outline/'))+'">全栈大纲</a>'+
  infraSixPillars.map(p=>'<a href="'+escapeHTML(hostedPath(p.entry))+'" data-pillar-nav="'+p.id+'" class="'+(p.id==='ai'?'ai-nav':'')+'">'+escapeHTML(p.code+' '+p.short)+'</a>').join('')+
  '<a href="'+escapeHTML(hostedPath('/courses/'))+'">剧场</a>'+
  '<a href="'+escapeHTML(hostedPath('/labs/'))+'">实验</a>'+
  '<a href="'+escapeHTML(hostedPath('/interview/'))+'">面试</a>';
 syncSixPillarHeaderActive();
}

function syncSixPillarHeaderActive(){
 const topNav=document.querySelector('header .top-nav');
 if(!topNav||topNav.dataset.sixPillarNav!=='1')return;
 const cleanPath=String(documentPathname()||'').replace(/^\/infra-guide(?=\/)/,'');
 const curChapter=canonicalChapterFromPath(cleanPath);
 let activePid=null;
 if(curChapter&&chapterToPillarMap.has(curChapter))activePid=chapterToPillarMap.get(curChapter);
 else if(cleanPath.startsWith('/module/')||cleanPath.startsWith('/track/'))activePid=resolveActivePillarId(null);
 for(const a of topNav.querySelectorAll('a')){
  const pid=a.dataset.pillarNav;
  if(pid)a.classList.toggle('active',pid===activePid);
  else{
   const href=new URL(a.href,location.href).pathname.replace(/^\/infra-guide(?=\/)/,'');
   a.classList.toggle('active',href!=='/'&&cleanPath.startsWith(href));
  }
 }
}

function initSixPillarSidebar(sidebar,signal){
 if(!sidebar)return;
 const byId=new Map();
 if(typeof articles!=='undefined'&&Array.isArray(articles)){
  for(const a of articles)byId.set(a.id,{id:a.id,number:a.number,title:a.title});
 }else{
  for(const aEl of document.querySelectorAll('.sidebar a[href*="/article/"]')){
   const cid=new URL(aEl.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
   if(cid&&!byId.has(cid)){
    const txt=(aEl.textContent||'').trim();
    const num=txt.match(/^([A-Z]\d*(?:\.\d+)?)\s+/)?.[1]||'';
    byId.set(cid,{id:cid,number:num,title:aEl.getAttribute('title')||txt});
   }
  }
  if(typeof plainChapterGuides==='object'&&plainChapterGuides){
   for(const [cid,g] of Object.entries(plainChapterGuides)){
    if(!byId.has(cid))byId.set(cid,{id:cid,number:'',title:g.subtitle||cid});
   }
  }
 }
 if(!byId.size)return;

 const curChapter=canonicalChapterFromPath(documentPathname())||
  sidebar.querySelector('[aria-current="page"]')?.getAttribute('href')?.match(/\/article\/([a-z0-9-]+)\/?/)?.[1]||null;
 let selectedPillar=resolveActivePillarId(curChapter);
 let searchQuery='';
 const collapsedStoreKey='infraguide-sidebar-collapsed-v2';
 let collapsedSet=new Set(readStore(collapsedStoreKey,[]));

 function pillarResolvedGroups(pillar){
  return pillar.groups.map(g=>({
   code:g.code,
   name:g.name,
   chapters:g.ids.map(id=>byId.get(id)).filter(Boolean)
  })).filter(g=>g.chapters.length>0);
 }

 function renderChapterItem(a){
  const isCurrent=a.id===curChapter;
  const rawTitle=cleanPillarChapterTitles[a.id]||(typeof chapterDirectoryTitle==='function'&&typeof articles!=='undefined'?chapterDirectoryTitle(a):(a.title||'').split(/[：:]/)[0]);
  const hasDeep=Boolean(chapterMicroSimMap[a.id]&&deepMicroSimDefinitions[chapterMicroSimMap[a.id]]);
  const bridge=crossPillarBridges[a.id];
  const bridgeTarget=bridge&&byId.has(bridge[1])?bridge:null;
  const href=typeof readingArticleURL==='function'?readingArticleURL(a.id):hostedPath('/article/'+a.id+'/');
  const bHref=bridgeTarget?(typeof readingArticleURL==='function'?readingArticleURL(bridgeTarget[1]):hostedPath('/article/'+bridgeTarget[1]+'/')):'';
  return '<div class="fp-side-item'+(isCurrent?' is-current':'')+'">'+
   '<a href="'+escapeHTML(href)+'" title="'+escapeHTML(a.title)+'"'+(isCurrent?' class="current" aria-current="page"':'')+'>'+
    (a.number?'<span class="fp-ch-num">'+escapeHTML(a.number)+'</span>':'')+
    '<span class="fp-ch-lbl">'+escapeHTML(rawTitle)+(hasDeep?'<em class="fp-deep-dot" title="含双层深水区交互沙盘">⚡</em>':'')+'</span>'+
   '</a>'+
   (bridgeTarget?'<a class="fp-bridge-chip" href="'+escapeHTML(bHref)+'" title="跨层系统底座联动跳读">↔ '+escapeHTML(bridgeTarget[2])+'</a>':'')+
  '</div>';
 }

 function renderBody(){
  const q=searchQuery.trim().toLowerCase();
  const {done}=collectChapterStatus();
  const bodyEl=sidebar.querySelector('[data-fp-body]');
  const headMeta=sidebar.querySelector('[data-fp-meta]');
  const progEl=sidebar.querySelector('.side-progress');
  sidebar.querySelectorAll('[data-fp-tab]').forEach(btn=>{
   const on=!q&&btn.dataset.fpTab===selectedPillar;
   btn.classList.toggle('is-active',on);
   btn.setAttribute('aria-selected',String(on));
  });

  if(q){
   let totalHits=0;
   const blocks=infraSixPillars.map(p=>{
    const hits=pillarResolvedGroups(p).flatMap(g=>g.chapters).filter(a=>{
     const eb=getChapterEnBrief(a.id);
     const t=(cleanPillarChapterTitles[a.id]||a.title||'')+' '+(a.number||'')+' '+(plainChapterGuides?.[a.id]?.subtitle||'')+' '+(eb?eb.titleEn+' '+eb.dirTitleEn:'');
     return t.toLowerCase().includes(q);
    });
    if(!hits.length)return '';
    totalHits+=hits.length;
    return '<details class="fp-group" open data-directory-module="'+p.id+'"><summary><span class="fp-gcode">'+escapeHTML(p.code)+'</span><span class="fp-gname">'+escapeHTML(p.label)+'</span><b class="fp-gcount">'+hits.length+'</b></summary><div class="side-links">'+hits.map(a=>renderChapterItem(a)).join('')+'</div></details>';
   }).join('');
   if(headMeta)headMeta.innerHTML='<div><strong>🔍 跨六大系统层检索结果</strong><small>共匹配 '+totalHits+' 章，点击直接跳转</small></div>';
   if(bodyEl)bodyEl.innerHTML=blocks||'<p class="fp-empty">未找到匹配章节，试试搜“GPU”、“AI Data”、“KV”、“Raft”或“沙箱”</p>';
   syncSidebarProgress(sidebar);
   return;
  }

  const pillar=infraSixPillars.find(p=>p.id===selectedPillar)||infraSixPillars[0];
  const groups=pillarResolvedGroups(pillar);
  const allChapters=groups.flatMap(g=>g.chapters);
  const readCount=allChapters.filter(a=>done.has(a.id)).length;
  if(headMeta){
   headMeta.innerHTML='<div><strong>'+escapeHTML(pillar.code+' · '+pillar.label)+'</strong><small>'+escapeHTML(pillar.tagline)+'</small></div><button type="button" class="fp-fold-btn" data-fp-toggle-all>'+(groups.length>1&&groups.every(g=>collapsedSet.has(pillar.id+':'+g.code)&&!g.chapters.some(a=>a.id===curChapter))?'展开':'收起')+'</button>';
  }
  if(bodyEl){
   bodyEl.innerHTML=groups.map(g=>{
    const gKey=pillar.id+':'+g.code;
    const hasActive=g.chapters.some(a=>a.id===curChapter);
    const isOpen=hasActive||!collapsedSet.has(gKey);
    const gDone=g.chapters.filter(a=>done.has(a.id)).length;
    return '<details class="fp-group" data-fp-gkey="'+escapeHTML(gKey)+'" data-directory-module="'+escapeHTML(g.code.toLowerCase())+'"'+(isOpen?' open':'')+'>'+
     '<summary><span class="fp-gcode">'+escapeHTML(g.code)+'</span><span class="fp-gname">'+escapeHTML(g.name)+'</span><b class="fp-gcount">'+(gDone>0?gDone+'/':'')+g.chapters.length+'</b></summary>'+
     '<div class="side-links">'+g.chapters.map(a=>renderChapterItem(a)).join('')+'</div></details>';
   }).join('');
  }
  if(progEl){
   const b=progEl.querySelector('b'),bar=progEl.querySelector('.progress-bar span'),lbl=progEl.querySelector('[data-fp-prog-label]');
   if(lbl)lbl.textContent='本领域阅读进度（'+pillar.short+'）';
   if(b)b.textContent=readCount+' / '+allChapters.length;
   if(bar)bar.style.width=(allChapters.length?Math.round(readCount/allChapters.length*100):0)+'%';
  }
  syncSidebarProgress(sidebar);
  if(typeof syncSidebarEnglish==='function'&&getInfraLang()==='en')syncSidebarEnglish(sidebar,true);
 }

 const pillarCounts=Object.fromEntries(infraSixPillars.map(p=>[p.id,pillarResolvedGroups(p).reduce((s,g)=>s+g.chapters.length,0)]));
 sidebar.classList.add('fp-sidebar-upgraded');
 sidebar.innerHTML=
  '<div class="fp-top-links"><a class="side-home" href="'+escapeHTML(hostedPath('/outline/'))+'">← 六层全栈系统大纲</a><a class="side-home" href="'+escapeHTML(hostedPath('/roadmap/'))+'">岗位路线 →</a></div>'+
  '<div class="fp-pillar-tabs" role="tablist" aria-label="切换六大计算机与智能系统领域">'+
   infraSixPillars.map(p=>'<button type="button" role="tab" class="fp-ptab" data-fp-tab="'+p.id+'" aria-selected="'+(p.id===selectedPillar)+'"><span>'+escapeHTML(p.code)+'</span><strong>'+escapeHTML(p.short)+'</strong><em>'+pillarCounts[p.id]+'</em></button>').join('')+
  '</div>'+
  '<div class="fp-search-wrap"><input type="search" class="fp-search-input" placeholder="🔍 搜本层或全栈章节（如 GPU / AI Data / 沙箱）…" aria-label="检索左侧章节目录"></div>'+
  '<div class="fp-pillar-meta" data-fp-meta></div>'+
  '<div class="fp-groups-body" data-fp-body></div>'+
  '<div class="side-progress"><div><span data-fp-prog-label>本领域阅读进度</span><b>0 / 0</b></div><div class="progress-bar"><span style="width:0%"></span></div><span>六层体系秒切 · 上下游底座联动</span></div>';

 renderBody();

 sidebar.addEventListener('click',e=>{
  const tab=e.target.closest('[data-fp-tab]');
  if(tab){
   selectedPillar=tab.dataset.fpTab;
   searchQuery='';
   const inp=sidebar.querySelector('.fp-search-input');
   if(inp)inp.value='';
   renderBody();
   return;
  }
  const foldBtn=e.target.closest('[data-fp-toggle-all]');
  if(foldBtn){
   const pillar=infraSixPillars.find(p=>p.id===selectedPillar)||infraSixPillars[0];
   const groups=pillarResolvedGroups(pillar);
   const allCollapsed=groups.every(g=>collapsedSet.has(pillar.id+':'+g.code)&&!g.chapters.some(a=>a.id===curChapter));
   for(const g of groups){
    const k=pillar.id+':'+g.code;
    if(allCollapsed)collapsedSet.delete(k);
    else if(!g.chapters.some(a=>a.id===curChapter))collapsedSet.add(k);
   }
   writeStore(collapsedStoreKey,[...collapsedSet]);
   renderBody();
   return;
  }
 },{signal});

 sidebar.addEventListener('toggle',e=>{
  const det=e.target;
  if(det?.tagName==='DETAILS'&&det.dataset.fpGkey&&!searchQuery){
   if(det.open)collapsedSet.delete(det.dataset.fpGkey);
   else collapsedSet.add(det.dataset.fpGkey);
   writeStore(collapsedStoreKey,[...collapsedSet]);
  }
 },true);

 const searchInp=sidebar.querySelector('.fp-search-input');
 searchInp?.addEventListener('input',()=>{
  searchQuery=searchInp.value||'';
  renderBody();
 },{signal});

 document.addEventListener('click',e=>{
  if(e.target.closest('[data-read]')){
   requestAnimationFrame(()=>{
    const fresh=document.querySelector('.sidebar');
    if(fresh&&!fresh.classList.contains('fp-sidebar-upgraded'))initSixPillarSidebar(fresh,signal);
   });
  }
 },{signal});
}

function initHomeSixPillarGrid(){
 const heroH1=document.querySelector('.infra-hero h1');
 if(heroH1)heroH1.textContent='现代计算机系统与智能基础设施指南';
 const heroEye=document.querySelector('.infra-hero .eyebrow');
 if(heroEye)heroEye.innerHTML='<span class="dot"></span> MODERN COMPUTER SYSTEMS &amp; AI INFRASTRUCTURE · 从硅片、内核、AI Data 到万卡训推与智能体系统';
 const grid=document.getElementById('module-grid');
 if(!grid)return;
 grid.classList.add('six-pillar-home-grid');
 grid.setAttribute('aria-label','六层现代计算机系统与智能基础设施架构');
 grid.innerHTML=infraSixPillars.map(p=>{
  const chs=p.groups.flatMap(g=>g.ids).filter(hasPublishedChapter);
  return '<a class="track-card fp-home-card pillar-'+p.id+'" href="'+escapeHTML(hostedPath(p.entry))+'">'+
   '<span class="track-index">LAYER '+escapeHTML(p.code)+' · '+escapeHTML(p.en)+' · '+chs.length+' 章</span>'+
   '<h2>'+escapeHTML(p.label)+'<span>↗</span></h2>'+
   '<h3>'+escapeHTML(p.tagline)+'</h3>'+
   '<p>'+escapeHTML(p.desc)+'</p>'+
   '<div class="fp-card-groups">'+p.groups.map(g=>'<span>'+escapeHTML(g.code+' '+g.name)+'</span>').join('')+'</div>'+
  '</a>';
 }).join('');
}

function syncSidebarProgress(sidebar){
 if(!sidebar||typeof sidebar.querySelectorAll!=='function')return;
 const {done,inProgress}=collectChapterStatus();
 const links=[...sidebar.querySelectorAll('details a[href*="/article/"]:not(.fp-bridge-chip)')];
 const trackIds=new Set();
 let readInTrack=0;
 for(const a of links){
  const id=new URL(a.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1];
  if(!id)continue;
  const inSummary=Boolean(a.closest('summary'));
  if(!inSummary){
   trackIds.add(id);
   a.classList.toggle('is-read-chapter',done.has(id));
   a.classList.toggle('is-reading-chapter',!done.has(id)&&inProgress.has(id));
  }
 }
 for(const id of trackIds)if(done.has(id))readInTrack++;
 const progBox=sidebar.querySelector('.side-progress');
 if(progBox&&trackIds.size>0){
  const b=progBox.querySelector('b'),barSpan=progBox.querySelector('.progress-bar span');
  if(b)b.textContent=readInTrack+' / '+trackIds.size;
  if(barSpan)barSpan.style.width=Math.min(100,Math.round(readInTrack/trackIds.size*100))+'%';
 }
}

function initReaderKeyboardShortcuts(article,signal){
 if(!article||typeof document.addEventListener!=='function')return;
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey)return;
  const tag=(e.target?.tagName||'').toLowerCase();
  if(tag==='input'||tag==='textarea'||tag==='select'||e.target?.isContentEditable)return;
  if(document.querySelector('dialog[open]'))return;
  if(e.key==='['){
   const prev=article.querySelector('.article-nav a[data-reading-direction="previous"], .article-nav a[data-reading-direction="prev"]');
   if(prev){e.preventDefault();prev.click();}
  }else if(e.key===']'){
   const next=article.querySelector('.article-nav a[data-reading-direction="next"]');
   if(next){e.preventDefault();next.click();}
  }else if(e.key==='c'){
   e.preventDefault();openInfraToolkitDialog('ai');
  }else if(e.key==='g'){
   e.preventDefault();openGlossaryDialog('');
  }
 },{signal});
}


function buildEnglishScenarioQuiz(chapterId) {
  const ed = chapterId && typeof infraEnglishEditions === 'object' && infraEnglishEditions ? infraEnglishEditions[chapterId] : null;
  if (!ed) return null;
  const ip = ed.interviewPitchEn || {};
  const km = Array.isArray(ed.keyMetricsEn) ? ed.keyMetricsEn : [];
  const secs = Array.isArray(ed.sectionsEn) ? ed.sectionsEn : [];
  const tks = Array.isArray(ed.sectionTakeawaysEn) ? ed.sectionTakeawaysEn : [];
  const m0 = km[0] || ['Core Invariant', 'Deterministic Bound', 'Eliminates cascading tail latency'];
  const m1 = km[1] || km[0] || ['Capacity Ledger', 'Bounded Overhead', 'Prevents resource exhaustion'];
  const pitchFirst = String(ip.pitchEn || ed.summaryEn || '').split(/(?<=\.)\s+/).slice(0, 2).join(' ');
  const followTxt = String(ip.followUpEn || ip.pitfallsEn || tks[tks.length - 1] || ed.summaryEn || '');
  const q1 = {
    q: ip.questionEn || ('During a production incident on ' + (ed.titleEn || chapterId) + ', which architectural diagnosis and remediation path is sound?'),
    opts: [
      'Blindly scale hardware replicas 4x without inspecting ' + String(m0[0]).toLowerCase() + ' or isolating control-plane vs data-plane contention.',
      pitchFirst || ('Enforce ' + m0[0] + ' (' + m0[1] + ') and verify state transitions against explicit telemetry bounds.'),
      'Disable backpressure, timeouts, and admission guardrails so all queued requests execute unboundedly in parallel.'
    ],
    ans: 1,
    why: (m0[0] + ': ' + m0[1] + ' — ' + m0[2] + '. ') + (tks[0] || '')
  };
  const lastSecTitle = (ed.sectionTitlesEn && ed.sectionTitlesEn[ed.sectionTitlesEn.length - 1]) || 'Production Guardrails';
  const lastGist = (secs[secs.length - 1] && secs[secs.length - 1].gistEn) || tks[tks.length - 1] || followTxt;
  const q2 = {
    q: 'When hardening "' + (ed.dirTitleEn || ed.titleEn || chapterId) + '" (' + lastSecTitle + ') against tail-latency spikes and silent corruption, which production rule holds?',
    opts: [
      lastGist + (m1[1] ? ' (Verified bound: ' + m1[1] + ').' : ''),
      'Rely on best-effort client retries without idempotency keys, versioned epochs, or bounded queues.',
      'Bypass observability spans and pre-flight verification gates to shave a few microseconds off the happy path.'
    ],
    ans: 0,
    why: followTxt || (m1[0] + ' (' + m1[1] + '): ' + m1[2])
  };
  return [q1, q2];
}

function initChapterQuizCard(article,chapterId,injected,signal){
 const anchor=article.querySelector(':scope > .chapter-connection');
 const qList=chapterId&&typeof chapterQuizzes==='object'&&chapterQuizzes?chapterQuizzes[chapterId]:null;
 if(!anchor||!Array.isArray(qList)||!qList.length||!qList[0]?.q||typeof anchor.before!=='function')return;
 article.querySelectorAll('.chapter-quiz-card').forEach(el=>el.remove());

 const readState=()=>{
  const all=readStore('infraguide-quiz-state',{});
  return (all&&typeof all==='object'&&!Array.isArray(all)&&all[chapterId]&&typeof all[chapterId]==='object')?all[chapterId]:{};
 };
 const saveChoice=(qIdx,optIdx)=>{
  const all=readStore('infraguide-quiz-state',{});
  const store=(all&&typeof all==='object'&&!Array.isArray(all))?all:{};
  const ch=(store[chapterId]&&typeof store[chapterId]==='object')?store[chapterId]:{};
  if(optIdx===null){delete store[chapterId];}
  else{ch[qIdx]=optIdx;store[chapterId]=ch;}
  writeStore('infraguide-quiz-state',store);
 };

 const card=document.createElement('section');
 card.className='chapter-quiz-card';
 card.id='chapter-scenario-quiz';
 card.setAttribute('aria-label','本章实战情境诊断小测');

 function render(){
  const enQuiz=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  const activeList=(enQuiz&&buildEnglishScenarioQuiz(chapterId))||qList.map(item=>({
   q:item.q,
   opts:item.opts||item.options||[],
   ans:typeof item.ans==='number'?item.ans:item.answer,
   why:item.why||item.explain||''
  }));
  const cur=readState();
  let answered=0,correct=0;
  activeList.forEach((q,qi)=>{
   if(typeof cur[qi]==='number'){answered++;if(cur[qi]===q.ans)correct++;}
  });
  const allRight=answered===activeList.length&&correct===activeList.length;
  card.classList.toggle('is-cleared',allRight);
  const badgeText=enQuiz
   ?(answered===0?activeList.length+' Scenarios · Click to Diagnose':(allRight?'🎉 Cleared '+correct+'/'+activeList.length:'Score '+correct+' / '+activeList.length))
   :(answered===0?'共 '+activeList.length+' 题 · 点击选项即判分':(allRight?'🎉 全对通关 '+correct+'/'+activeList.length:'已答对 '+correct+' / '+activeList.length));
  card.innerHTML='<div class="cqc-head"><div><span class="cqc-eyebrow">'+(enQuiz?'PRODUCTION INCIDENT & ARCHITECTURE DIAGNOSTIC':'SCENARIO DIAGNOSTIC · 现场情境二选一/三选一')+'</span><h2>'+(enQuiz?'🧪 Scenario Quiz: How Would You Diagnose These On-Call Trade-Offs?':'🧪 实战小测：如果线上今天就遇到这两个问题，你会怎么判？')+'</h2></div>'+
   '<div class="cqc-head-right"><span class="cqc-score-pill" data-quiz-score>'+escapeHTML(badgeText)+'</span>'+(answered>0?'<button type="button" class="cqc-reset-btn" data-quiz-reset>'+(enQuiz?'↺ Reset':'↺ 重测')+'</button>':'')+'</div></div>'+
   '<div class="cqc-list">'+activeList.map((q,qi)=>{
    const chosen=typeof cur[qi]==='number'?cur[qi]:null;
    const isAnswered=chosen!==null;
    const isRight=chosen===q.ans;
    return '<div class="quiz-q-block'+(isAnswered?' is-answered':'')+'" data-quiz-block="'+qi+'">'+
     '<strong class="quiz-q-title"><span class="quiz-q-num">Q'+(qi+1)+'</span>'+formatLectureInline(q.q)+'</strong>'+
     '<div class="quiz-opts" role="group" aria-label="Question '+(qi+1)+'">'+q.opts.map((opt,oi)=>{
      let cls='quiz-opt-btn';
      if(isAnswered){
       if(oi===q.ans)cls+=' is-answer';
       if(oi===chosen)cls+=(isRight?' is-correct':' is-wrong');
      }
      return '<button type="button" class="'+cls+'" data-quiz-q="'+qi+'" data-quiz-opt="'+oi+'" aria-pressed="'+(oi===chosen)+'"><span class="quiz-opt-letter">'+'ABCD'[oi]+'</span><span>'+formatLectureInline(opt)+'</span></button>';
     }).join('')+'</div>'+
     (isAnswered?'<div class="quiz-explain '+(isRight?'is-right':'is-hint')+'"><strong>'+(enQuiz?(isRight?'✅ Spot-On Engineering Diagnosis: ':'💡 Close — Correct Answer is '+'ABCD'[q.ans]+': '):(isRight?'✅ 判断一针见血！':'💡 差一点，正确选项是 '+'ABCD'[q.ans]+'：'))+'</strong><span>'+formatLectureInline(q.why)+'</span></div>':'')+
     '</div>';
   }).join('')+'</div>';
 }
 card._syncQuizLang=render;
 render();
 anchor.before(card);
 injected.push(card);

 card.addEventListener('click',e=>{
  if(e.target.closest('[data-quiz-reset]')){saveChoice(0,null);render();return;}
  const optBtn=e.target.closest('[data-quiz-opt]');
  if(!optBtn)return;
  const qi=Number(optBtn.dataset.quizQ),oi=Number(optBtn.dataset.quizOpt);
  if(Number.isInteger(qi)&&Number.isInteger(oi)){saveChoice(qi,oi);render();}
 },{signal});
}

function initChapterMasteryCard(article,chapterId,injected,signal){
 const anchor=article.querySelector(':scope > .chapter-connection');
 const checkLabels=[...article.querySelectorAll('#self-check .checklist label')];
 if(!anchor||!checkLabels.length||typeof anchor.before!=='function')return;
 article.querySelectorAll('.chapter-mastery-card').forEach(el=>el.remove());

 const items=checkLabels.map(lbl=>{
  const inp=lbl.querySelector('input[data-check]');
  return inp?{inp,text:lbl.textContent.trim()}:null;
 }).filter(Boolean);
 if(!items.length)return;

 const hasExercise=Boolean(article.querySelector('#transfer-practice'));
 const hasReview=Boolean(article.querySelector('.guided-review, #concept-path'));
 const card=document.createElement('section');
 card.className='chapter-mastery-card';
 card.setAttribute('aria-label','本章核心通关自检与实战练习');

 function syncCard(){
  const isEnCard=(typeof getInfraLang==='function'&&getInfraLang()==='en');
  const doneCount=items.filter(x=>x.inp.checked).length;
  const allCleared=doneCount===items.length;
  card.classList.toggle('is-cleared',allCleared);
  const badge=card.querySelector('[data-mastery-status]');
  if(badge)badge.textContent=isEnCard
   ?(allCleared?'🎉 Chapter Cleared ('+doneCount+'/'+items.length+')':'Mastered '+doneCount+' / '+items.length)
   :(allCleared?'🎉 已通关本章 ('+doneCount+'/'+items.length+')':'已掌握 '+doneCount+' / '+items.length);
  card.querySelectorAll('[data-mastery-idx]').forEach((btn,idx)=>{
   const on=Boolean(items[idx]?.inp.checked);
   btn.classList.toggle('is-checked',on);
   btn.setAttribute('aria-pressed',String(on));
  });
 }
 card._syncMasteryLang=syncCard;

 card.innerHTML='<div class="mastery-head"><div><span class="mastery-eyebrow">CHAPTER CHECKPOINT</span><h2>读完自测：不看正文，你能讲清这 '+items.length+' 件事吗？</h2></div><span class="mastery-status-pill" data-mastery-status></span></div>'+
  '<div class="mastery-list">'+items.map((item,i)=>
   '<button type="button" class="mastery-item" data-mastery-idx="'+i+'" aria-pressed="'+Boolean(item.inp.checked)+'"><span class="mastery-box" aria-hidden="true">✓</span><span class="mastery-text">'+escapeHTML(item.text)+'</span></button>'
  ).join('')+'</div>'+
  '<div class="mastery-foot"><span>点击条目即可打卡保存 · 趁热打铁巩固吸收：</span><div class="mastery-actions">'+
  (hasExercise?'<button type="button" data-mastery-open="exercise">✍️ 做一道迁移演算题 ↓</button>':'')+
  (hasReview?'<button type="button" data-mastery-open="review">🎯 面试追问与概念复盘 ↓</button>':'')+
  '<button type="button" data-mastery-open="toolkit">🧮 显存·容量速算尺</button></div></div>';

 anchor.before(card);
 injected.push(card);
 syncCard();

 card.addEventListener('click',e=>{
  const itemBtn=e.target.closest('[data-mastery-idx]');
  if(itemBtn){
   const target=items[Number(itemBtn.dataset.masteryIdx)]?.inp;
   if(target){
    target.checked=!target.checked;
    target.dispatchEvent(new Event('change',{bubbles:true}));
    syncCard();
   }
   return;
  }
  const act=e.target.closest('[data-mastery-open]')?.dataset.masteryOpen;
  if(!act)return;
  if(act==='toolkit'){
   const isCloud=/^(cloud|linux|virtual|concurrency|distributed-systems|vpc|network|tcp|training-storage|database|cache|storage|mysql|container|k8s|kubernetes-basics|scheduling|config|control-plane|serverless|message|delivery|terraform|gitops|iam|elasticity|slo|observability|incident|resilience)/.test(chapterId||'');
   openInfraToolkitDialog(isCloud?'cloud':'ai');
   return;
  }
  const practice=article.querySelector('#chapter-practice');
  if(practice)practice.open=true;
  if(act==='exercise'){
   article.querySelector('#transfer-practice')?.scrollIntoView({behavior:'smooth',block:'center'});
  }else if(act==='review'){
   const cr=article.querySelector('.concept-review');
   if(cr)cr.open=true;
   (article.querySelector('.guided-review')||cr||practice)?.scrollIntoView({behavior:'smooth',block:'center'});
  }
 },{signal});

 document.addEventListener('change',e=>{
  if(e.target?.matches?.('#self-check input[data-check]'))syncCard();
 },{signal});
}

let sharedBackToTopBtn=null;

function mountLiveChapterCalculator(slot,profile,signal){
 if(!slot)return;
 const specs={

  'vector-lsm-ledger':{
   title:'⚡ 亲手拨动参数算账：十亿向量索引显存/主存账本（HNSW vs DiskANN）与 LSM 布隆过滤器开销',
   groups:[
    ['vecs','向量库规模（1536 维）',[['10','1,000 万条 (中型知识库)'],['100','1 亿条 (大型企业多租户)'],['1000','10 亿条 (超大规模全网库)']],'100'],
    ['idx','向量索引存储架构',[['hnsw','❌ 纯内存 HNSW (FP16 向量 + 32 邻居边全驻 RAM)'],['diskann','✅ DiskANN (64B PQ 压缩驻 RAM + 4KB 扇区落 NVMe)']],'diskann'],
    ['acl','多租户权限过滤时机',[['post','❌ 后置过滤 Top-10 (1% 小租户极易 0 召回)'],['pre','✅ 图内前置 Roaring 位图掩码 (稳守 96% 召回)']],'pre']
   ],
   compute(st){
    const nMillion=Number(st.vecs);
    const hnswRamGB=Math.round(nMillion*1e6*(1536*2+32*2*4)/1e9*10)/10;
    const diskannRamGB=Math.round(nMillion*1e6*68/1e9*10)/10;
    const ramGB=st.idx==='hnsw'?hnswRamGB:diskannRamGB;
    const bloomMB=Math.round(nMillion*1e6*10/8/1e6);
    const recall=st.acl==='post'?'~9%（严重召回饥饿 ❌）':'96.4%（借道跳板零越权 ✓）';
    const saveRatio=Math.round((hnswRamGB/Math.max(0.1,diskannRamGB))*10)/10;
    const verdict=st.idx==='diskann'&&st.acl==='pre'
     ?'🟢 生产黄金组合：'+nMillion+'M 向量仅占 '+ramGB+' GB 主存（较纯内存 HNSW 省 '+saveRatio+'×），配 '+bloomMB+' MB 布隆位图与图内前置 ACL 掩码，5ms 内稳拿 '+recall+'。'
     :st.acl==='post'
     ?'🔴 后置过滤事故高危：先取全局 Top-10 再按 1% 租户权限剔除，期望仅剩 0.1 条结果（'+recall+'），普通员工频繁搜出空白！必须改为图内前置位图过滤。'
     :'🟠 天价主存账单：纯内存 HNSW 存放 '+nMillion+'M 条 1536 维向量需高达 '+ramGB+' GB 昂贵主存；超 5,000 万规模强烈建议切换 DiskANN PQ+NVMe 分层索引。';
    return {
     metrics:[
      ['当前架构主存常驻占用',ramGB+' GB RAM'],
      ['对比纯内存 HNSW 省内存',st.idx==='diskann'?'省 '+saveRatio+'× ('+hnswRamGB+'→'+ramGB+' GB)':'1.0× (全量驻留主存)'],
      ['配套 10-bit 布隆位图体积',bloomMB+' MB (FPR ~0.82%)'],
      ['1% 占比小租户有效召回率',recall]
     ],
     pct:Math.min(100,Math.max(8,Math.round(Math.log10(ramGB+1)*30))),
     tone:st.idx==='diskann'&&st.acl==='pre'?'good':st.acl==='post'?'bad':'warn',
     verdict
    };
   }
  },
  'kernel-iouring-ebpf':{
   title:'⚡ 亲手拨动参数算账：微秒级 I/O 系统调用税（pread vs io_uring）与微虚机快照冷启动账本',
   groups:[
    ['iops','目标单核随机 4KB 负载',[['100','10 万 IOPS (常规库表)'],['500','50 万 IOPS (高频缓存/日志)'],['1200','120 万 IOPS (NVMe 极限压测)']],'500'],
    ['ioapi','内核 I/O 提交与数据面路径',[['sync','❌ 传统每次系统调用 (pread + KPTI 切栈 ~950ns/次)'],['uring','✅ io_uring 双环批处理 64 笔 + 固定缓冲 (~65ns/笔)']],'uring'],
    ['sandbox','多租户沙箱启动与隔离方式',[['cold','🐢 常规虚机冷引导加载依赖 (~1850 ms)'],['snap','⚡ Firecracker 内存快照 CoW 恢复 (~4.8 ms)']],'snap']
   ],
   compute(st){
    const kIops=Number(st.iops);
    const nsPerIo=st.ioapi==='sync'?950:65;
    const cpuCorePct=Math.min(199,Math.round((kIops*1000*nsPerIo)/1e9*100*10)/10);
    const syscallsPerSec=st.ioapi==='sync'?(kIops+'0,000 次/秒'):(Math.round(kIops*1000/64).toLocaleString()+' 次/秒 (攒 64 批)');
    const bootMs=st.sandbox==='snap'?4.8:1850;
    const verdict=st.ioapi==='uring'&&st.sandbox==='snap'&&cpuCorePct<=85
     ?'🟢 内核零损耗快车道：双环批处理把每秒系统调用压至 '+syscallsPerSec+'，单核仅花 '+cpuCorePct+'% CPU 即跑通 '+kIops+'K IOPS，且独立内核微虚机 '+bootMs+' ms 闪电就绪！'
     :cpuCorePct>=100
     ?'🔴 单核系统调用彻底被打爆：传统单笔切换开销吃掉 '+cpuCorePct+'% 单核预算（上限卡死在 ~105 万次切换以内），NVMe 闪存通道闲置一半而 CPU 100% 满载！'
     :'🟠 隔离冷启动拖后腿：I/O 切换占 '+cpuCorePct+'% 单核，但每次冷引导耗时 '+bootMs+' ms 会直接吃穿交互式工具调用超时预算，需启用预热内存快照 + 熵池重播。';
    return {
     metrics:[
      ['每秒特权级系统调用次数',syscallsPerSec],
      ['单核仅用于切换的 CPU 占比',cpuCorePct+'% 单核周期'],
      ['沙箱硬件级隔离冷启动延迟',bootMs+' ms (含独立 Guest 内核)'],
      ['本机网格 eBPF Sockmap 旁路','省去 2 趟 TCP/IP 协议栈封解包']
     ],
     pct:Math.min(100,Math.max(8,Math.round(cpuCorePct/1.3))),
     tone:st.ioapi==='uring'&&st.sandbox==='snap'&&cpuCorePct<=85?'good':cpuCorePct>=100?'bad':'warn',
     verdict
    };
   }
  },
  'hw-fabric':{
   title:'⚡ 亲手拨动参数算账：硬件互连带宽阶梯（HBM3e / NVLink5 / PCIe5 / DDR5 / RoCE）与闪存写放大',
   groups:[
    ['link','传输通道 / 内存层级',[['hbm','HBM3e 堆叠显存 (3350 GB/s)'],['nvlink','NVLink5 超节点 (1800 GB/s)'],['ddr5','8通道 DDR5 主存 (307.2 GB/s)'],['pcie5','PCIe 5.0 x16 总线 (63.02 GB/s)'],['roce','400G RoCEv2 跨机网卡 (50 GB/s)']],'hbm'],
    ['payload','单次搬运张量 / 检查点体积',[['14','7B 权重 (14 GB)'],['140','70B 权重 (140 GB)'],['640','70B 完整训练状态 (640 GB)']],'140'],
    ['flash','NVMe 落盘写入模式',[['seq','✅ LSM/WAL 顺序追加 (WAF 1.05)'],['rand','❌ 随机小块覆写触发 GC (WAF 3.20)']],'seq']
   ],
   compute(st){
    const bwMap={hbm:3350,nvlink:1800,ddr5:307.2,pcie5:63.02,roce:50};
    const bw=bwMap[st.link]||307.2,gb=Number(st.payload),waf=st.flash==='seq'?1.05:3.2;
    const ms=Math.round((gb/bw)*1000*10)/10;
    const nandWriteGB=Math.round(gb*waf*10)/10;
    const vsHbm=Math.round((3350/bw)*10)/10;
    const verdict=bw>=1800
     ?'🟢 超高带宽热区：搬运 '+gb+' GB 仅需 '+ms+' ms，适合承载高频张量并行（TP）与自回归解码权重读取；落盘实际闪存写入 '+nandWriteGB+' GB。'
     :bw>=300
     ?'🟠 主机内存温区：带宽为 HBM3e 的 1/'+vsHbm+'，搬运 '+gb+' GB 耗时 '+ms+' ms，适合做异步检查点锁页缓冲与温 KV 卸载。'
     :'🔴 跨总线 / 跨机窄瓶颈：带宽仅为 HBM3e 的 1/'+vsHbm+'，搬运 '+gb+' GB 需 '+ms+' ms！严禁在此通道跑逐层 TP 同步'+(waf>2?'，且随机覆写使物理闪存磨损暴涨 3.2 倍！':'。');
    return {
     metrics:[
      ['当前物理通道净带宽',bw+' GB/s'],
      ['搬运 '+gb+' GB 理论纯耗时',ms+' ms'],
      ['相对 HBM3e 带宽折损倍数',vsHbm+'× 差距'],
      ['NVMe 物理闪存实际写入量',nandWriteGB+' GB (WAF '+waf+')']
     ],
     pct:Math.min(100,Math.max(6,Math.round(Math.log10(ms+1)*36))),
     tone:bw>=1800&&waf<1.5?'good':bw>=300&&waf<1.5?'warn':'bad',
     verdict
    };
   }
  },
  'ai-data-goodput':{
   title:'⚡ 亲手拨动参数算账：万卡集群有效算力（Goodput）与预训练序列装箱（BFD Packing）收益账本',
   groups:[
    ['gpus','训练集群规模',[['1000','1,000 卡中型集群'],['4000','4,000 卡大型集群'],['10000','10,000 卡超大规模集群']],'10000'],
    ['ckpt','检查点与自愈架构',[['sync','❌ 同步写对象存储 + 冷重启'],['async','✅ 两阶段异步锁页内存 + 热备秒级重配']],'async'],
    ['pack','数据管线序列组织',[['pad','❌ 朴素定长补齐 (浪费 ~52.8%)'],['bfd','✅ BFD 装箱 + cu_seqlens (浪费 ~5.6%)']],'bfd']
   ],
   compute(st){
    const gpus=Number(st.gpus),nodes=gpus/8,mtbfH=Math.round((3600/nodes)*100)/100;
    const rawMfu=0.54;
    const avail=st.ckpt==='async'
     ?Math.max(0.5,1-(3.2/303.2)-(192/(mtbfH*3600)))
     :Math.max(0.2,1-(300/2100)-(1620/(mtbfH*3600)));
    const padEff=st.pack==='bfd'?0.944:0.472;
    const effGoodput=Math.round(rawMfu*avail*padEff*1000)/10;
    const usefulGpuEq=Math.round(gpus*(avail*padEff));
    const verdict=(st.ckpt==='async'&&st.pack==='bfd')
     ?'🟢 工业级满血闭环：集群每 '+mtbfH+'h 发生一次节点故障仍保持 '+Math.round(avail*100)+'% 可用率，叠加 BFD 无损装箱后端到端有效算力达 '+effGoodput+'%（等效 '+usefulGpuEq.toLocaleString()+' 张卡全力产出真词元）！'
     :'🔴 算力巨额漏损：全集群每 '+mtbfH+'h 故障一次，'+(st.ckpt==='sync'?'同步慢恢复吞噬大量挂钟时间；':'')+(st.pack==='pad'?'超半数矩阵乘空转在 <PAD> 零词元上；':'')+'端到端真实词元有效算力仅剩 '+effGoodput+'%！';
    return {
     metrics:[
      ['全集群平均故障间隔 (MTBF)',mtbfH+' 小时'],
      ['集群时间可用率 × 非填充率',Math.round(avail*100)+'% × '+Math.round(padEff*100)+'%'],
      ['端到端真实词元 Goodput',effGoodput+'% (基准 MFU 54%)'],
      ['等效满血产出 GPU 卡数',usefulGpuEq.toLocaleString()+' / '+gpus.toLocaleString()+' 卡']
     ],
     pct:Math.min(100,Math.max(10,Math.round(effGoodput*1.7))),
     tone:(st.ckpt==='async'&&st.pack==='bfd')?'good':(st.ckpt==='async'||st.pack==='bfd')?'warn':'bad',
     verdict
    };
   }
  },
  'agent-gateway':{
   title:'⚡ 亲手拨动参数算账：工具暴露策略 vs 前缀 KV 缓存（Prefix Cache）真实成本',
   groups:[
    ['tools','接入工具总数',[['30','30 个工具'],['150','150 个工具'],['400','400 个企业 MCP 工具']],'400'],
    ['turns','任务对话轮数',[['8','8 轮短排障'],['20','20 轮常规任务'],['40','40 轮长程编码']],'20'],
    ['mode','工具投影架构',[['all','❌ 全量塞进顶层 tools'],['dynamic','⚠️ 搜后动态改写顶层 tools'],['gateway','✅ 核心常驻 + search/execute 双网关']],'gateway']
   ],
   compute(st){
    const nTools=Number(st.tools),turns=Number(st.turns),mode=st.mode;
    const histAvg=14000; // average growing conversation tokens per turn
    const fullSchema=nTools*240;
    let topSchema=fullSchema,cacheHit=0.88,extraLookup=0;
    if(mode==='all'){topSchema=fullSchema;cacheHit=0.85;}
    else if(mode==='dynamic'){topSchema=Math.min(fullSchema,3200+Math.round(nTools*28));cacheHit=0.26;extraLookup=1800;}
    else{topSchema=2400;cacheHit=0.92;extraLookup=2200;}
    // Cached prefix tokens typically bill/compute at ~10% effective cost vs uncached prefill
    const perTurnRaw=topSchema+histAvg;
    const effPerTurn=Math.round(perTurnRaw*(1-cacheHit*0.9))+Math.round(extraLookup/Math.max(1,turns/3));
    const totalEffK=Math.round((effPerTurn*turns)/1000);
    const baselineAllK=Math.round(((fullSchema+histAvg)*(1-0.85*0.9)*turns+fullSchema*1.2)/1000);
    const dynamicBreakK=Math.round(((Math.min(fullSchema,6000)+histAvg)*(1-0.26*0.9)*turns)/1000);
    const verdict=mode==='gateway'
     ?'🟢 架构最优：顶层声明恒定仅 '+topSchema.toLocaleString()+' 词元，跨 '+turns+' 轮稳守 '+Math.round(cacheHit*100)+'% 前缀 KV 缓存命中，且经统一网关重验权限！'
     :mode==='dynamic'
     ?'🟠 隐形踩坑：每搜到新工具就动态改写顶层 tools，直接击穿前缀缓存（命中跌至 '+Math.round(cacheHit*100)+'%），'+turns+' 轮被迫反复重算历史上下文！'
     :'🔴 严重超支：每轮携带 '+fullSchema.toLocaleString()+' 声明词元挤占窗口、稀释注意力，首轮预填充极慢且误调工具率飙升！';
    return {
     metrics:[
      ['每轮顶层声明体积',topSchema.toLocaleString()+' 词元'],
      ['前缀 KV 缓存命中率',Math.round(cacheHit*100)+'%'],
      [turns+' 轮折算有效预填充账单',totalEffK.toLocaleString()+' K 词元'],
      ['对照：动态改写击穿缓存账单',dynamicBreakK.toLocaleString()+' K 词元']
     ],
     pct:Math.min(100,Math.max(8,Math.round((totalEffK/Math.max(baselineAllK,dynamicBreakK,1))*100))),
     tone:mode==='gateway'?'good':mode==='dynamic'?'warn':'bad',
     verdict
    };
   }
  },
  'vram-train':{
   title:'⚡ 亲手拨动参数算账：大模型训练 / 分片 / 强化学习（PPO vs GRPO）单卡显存账本',
   groups:[
    ['b','模型参数规模',[['7','7B 模型'],['14','14B 模型'],['32','32B 模型'],['70','70B 模型']],'7'],
    ['mode','并行与训练范式',[['infer','推理 FP16 (2Ψ)'],['adam','全参预训练 (16Ψ)'],['zero3','8卡 ZeRO-3 / FSDP'],['ppo','经典 PPO 四模型 (36Ψ)'],['grpo','GRPO 去价值网 (18Ψ)']],'ppo']
   ],
   compute(st){
    const psi=Number(st.b),m=st.mode;
    let steady=2*psi,act=Math.round(psi*0.35*10)/10,note='';
    if(m==='infer'){steady=2*psi;act=Math.max(2,Math.round(psi*0.25));note='仅权重 + 基础键值缓存';}
    else if(m==='adam'){steady=16*psi;act=Math.max(4,Math.round(psi*0.6));note='权重2Ψ + 梯度2Ψ + FP32主权重与动量12Ψ';}
    else if(m==='zero3'){steady=Math.round((16*psi/8)*10)/10;act=Math.max(4,Math.round(psi*0.55));note='8 卡均摊 16Ψ 稳态，保留单卡前向激活缓冲';}
    else if(m==='ppo'){steady=36*psi;act=Math.max(8,Math.round(psi*0.8));note='Actor(16Ψ) + Critic(16Ψ) + Ref(2Ψ) + Reward(2Ψ)';}
    else{steady=18*psi;act=Math.max(8,Math.round(psi*0.85));note='砍掉 16Ψ Critic 与 2Ψ Reward，同题组采样自构优势';}
    const total=Math.round((steady+act)*10)/10;
    const min80=Math.max(1,Math.ceil(total/72));
    const verdict=total<=22
     ?'🟢 单张消费级 24GB 显卡即可装下（'+note+'）。'
     :total<=74
     ?'🟢 单张数据中心 80GB 显卡可稳跑（'+note+'）。'
     :'🔴 单卡峰值达 '+total+' GB 超出 80GB 上限！至少需 '+min80+' 张 80GB 显卡开启分片/卸载（'+note+'）。';
    return {
     metrics:[
      ['稳态模型与优化器占用',steady+' GB'],
      ['激活与运行缓冲预留',act+' GB'],
      ['单卡若不切分总峰值',total+' GB'],
      ['建议 80GB 显卡最少张数',min80+' 张']
     ],
     pct:Math.min(100,Math.round((total/80)*100)),
     tone:total<=74?'good':total<=160?'warn':'bad',
     verdict
    };
   }
  },
  'kv-serving':{
   title:'⚡ 亲手拨动参数算账：注意力架构（MHA / GQA / MLA）与在线并发容量对比',
   groups:[
    ['arch','模型与注意力架构',[['mha','70B 传统 MHA'],['gqa','70B GQA (8×压缩)'],['mla','70B 级 MLA (潜在压缩)']],'gqa'],
    ['ctx','单请求上下文长度',[['4','4K 词元'],['32','32K 长文档'],['128','128K 超长窗口']],'32'],
    ['prec','KV 缓存精度',[['2','FP16 / BF16 (2B)'],['1','FP8 量化 (1B)']],'2']
   ],
   compute(st){
    const ctxK=Number(st.ctx),bytes=Number(st.prec),arch=st.arch;
    // 70B: 80 layers, d=8192 -> MHA 2*80*8192 = 1.31MB/tok @2B; GQA 8x = 0.164MB/tok @2B; MLA ~ 0.045MB/tok @2B
    const perTokMB2B=arch==='mha'?2.5:arch==='gqa'?0.3125:0.09;
    const singleGB=Math.round((ctxK*1024*perTokMB2B*(bytes/2)/1024)*100)/100;
    const poolGB=96; // 4x80G=320G minus ~140G weights & runtime = ~160G, take 2x80G FP8/4x80G BF16 usable 96GB KV pool
    const pagedConc=Math.max(1,Math.floor((poolGB*0.95)/Math.max(0.05,singleGB)));
    const naiveConc=Math.max(1,Math.floor((poolGB*0.38)/Math.max(0.05,singleGB)));
    const verdict=singleGB>32
     ?'🔴 单条请求 KV 就吞掉 '+singleGB+' GB！必须升级 GQA / MLA 压缩或开启 FP8 KV 量化。'
     :'🟢 单条请求仅占 '+singleGB+' GB：配合 PagedAttention 零碎片分页，96GB 缓存池可同时服务约 '+pagedConc+' 路长请求（传统连续预留仅 '+naiveConc+' 路）！';
    return {
     metrics:[
      ['单请求 KV 缓存体积',singleGB+' GB'],
      ['PagedAttention 并发上限',pagedConc+' 路并发'],
      ['传统连续预留并发上限',naiveConc+' 路并发'],
      ['分页 + 架构吞吐增益',Math.max(1,Math.round((pagedConc/naiveConc)*10)/10)+'×']
     ],
     pct:Math.min(100,Math.max(6,Math.round((singleGB/48)*100))),
     tone:singleGB<=8?'good':singleGB<=24?'warn':'bad',
     verdict
    };
   }
  },
  'cloud-capacity':{
   title:'⚡ 亲手拨动参数算账：突发洪峰排队积压、扩容冷启动与跨可用区安全水位',
   groups:[
    ['qps','突发到达流量 (旧容量 120/s)',[['180','180 QPS'],['300','300 QPS'],['480','480 QPS']],'180'],
    ['boot','新副本冷启动就绪耗时',[['20','20s 极速轻量镜像'],['60','60s 常规预热'],['120','120s 重型加载']],'120'],
    ['az','同城可用区数量',[['2','双可用区 (2 AZ)'],['3','三可用区 (3 AZ)'],['4','四可用区 (4 AZ)']],'3']
   ],
   compute(st){
    const qIn=Number(st.qps),tBoot=Number(st.boot),nAz=Number(st.az);
    const backlog=(qIn-120)*tBoot;
    const newCap=Math.round(qIn*1.25);
    const drainSec=Math.ceil(backlog/Math.max(1,newCap-qIn));
    const safeWater=Math.round(((nAz-1)/nAz)*0.85*100);
    const verdict=backlog>10000
     ?'🔴 冷启动 '+tBoot+'s 期间攒下 '+backlog.toLocaleString()+' 笔巨量积压！必须缩短镜像启动耗时、提前预热并配队列上限防超时雪崩。'
     :'🟢 峰值积压控制在 '+backlog.toLocaleString()+' 笔，扩容至 '+newCap+' QPS 后约 '+drainSec+'s 清空积压；'+nAz+' 可用区日常 CPU 水位请严控 ≤ '+safeWater+'% 以防单区断电过载。';
    return {
     metrics:[
      ['冷启动空窗期峰值积压',backlog.toLocaleString()+' 笔请求'],
      ['扩至 '+newCap+'/s 后排空耗时',drainSec+' 秒'],
      [nAz+' 区容灾日常安全水位','≤ '+safeWater+'%'],
      ['99.95% 月度故障预算','21.6 分钟']
     ],
     pct:Math.min(100,Math.max(10,Math.round((backlog/20000)*100))),
     tone:backlog<=4000?'good':backlog<=12000?'warn':'bad',
     verdict
    };
   }
  },
  'storage-db':{
   title:'⚡ 亲手拨动参数算账：数据库索引路径、WAL 刷盘与存储分片吞吐对比',
   groups:[
    ['path','查询与读取路径',[['scan','❌ 无索引全表硬扫 (100万行)'],['idx','⚠️ 二级索引回表 (200行)'],['cover','✅ 覆盖索引 + 顺序 WAL / 百兆分片']],'cover'],
    ['pool','并发工作连接数',[['12','12 精简匹配池'],['48','48 常规连接池'],['200','200 膨胀争抢池']],'12'],
    ['sync','持久化安全等级',[['sync1','双一强刷盘 (RPO=0)'],['group','组提交批量刷盘'],['async','异步刷盘 (有丢账风险)']],'group']
   ],
   compute(st){
    const p=st.path,pool=Number(st.pool),sync=st.sync;
    const baseMs=p==='scan'?420:p==='idx'?4.5:0.8;
    const poolPenalty=pool===200?3.4:pool===48?1.25:1.0;
    const syncMs=sync==='sync1'?1.8:sync==='group'?0.5:0.1;
    const p99=Math.round((baseMs*poolPenalty+syncMs)*10)/10;
    const qps=Math.round((1000/Math.max(0.5,p99))*Math.min(pool,24));
    const verdict=p==='scan'
     ?'🔴 全表扫描每次硬翻百万行（P99 约 '+p99+' ms），哪怕几个慢查询并发也会瞬间占满连接池拖垮全站！'
     :pool===200
     ?'🟠 索引虽快，但 200 个连接争抢底层磁盘与锁导致上下文切换放大，P99 劣化至 '+p99+' ms！收紧连接池反而更快。'
     :'🟢 架构健康：覆盖索引免回表 + '+(sync==='async'?'注意异步刷盘断电可能丢最近 1 秒流水':'零丢账组提交顺序落盘')+'，P99 稳在 '+p99+' ms（约 '+qps.toLocaleString()+' QPS）。';
    return {
     metrics:[
      ['单次请求 P99 尾延迟',p99+' ms'],
      ['估算稳态吞吐上限',qps.toLocaleString()+' QPS'],
      ['锁与连接争用系数',poolPenalty+'×'],
      ['断电恢复点 (RPO)',sync==='async'?'可能丢 ~1s':'0 丢账 ✓']
     ],
     pct:Math.min(100,Math.max(8,Math.round((p99/120)*100))),
     tone:p99<=5&&sync!=='async'?'good':p99<=30?'warn':'bad',
     verdict
    };
   }
  },
  'net-latency':{
   title:'⚡ 亲手拨动参数算账：网络六段握手税、长连接复用与容器 CFS 配额节流',
   groups:[
    ['rtt','物理网络往返 RTT',[['1','同可用区 (1 ms)'],['20','跨城专线 (20 ms)'],['120','跨洋公网 (120 ms)']],'20'],
    ['conn','连接与内核转发',[['short','❌ 每次新建 TLS 短连接 (3×RTT)'],['pool','✅ 长连接池复用 (0 握手税)'],['ebpf','🚀 长连接 + eBPF 套接字直通']],'pool'],
    ['cfs','容器 CPU 配额与线程',[['throt','0.5核配额 / 16线程争抢'],['fit','2核配额 / 事件循环非阻塞']],'fit']
   ],
   compute(st){
    const rtt=Number(st.rtt),conn=st.conn,cfs=st.cfs;
    const handshake=conn==='short'?rtt*3:0;
    const kernelSave=conn==='ebpf'?0.2:1.2;
    const cfsWait=cfs==='throt'?88:0;
    const bizMs=8;
    const totalMs=Math.round((handshake+rtt+bizMs+kernelSave+cfsWait)*10)/10;
    const verdict=conn==='short'&&rtt>=20
     ?'🔴 每次短连接白交 '+handshake+' ms 建连加密过路费，还没进业务代码时间就耗掉大半！务必开启长连接池且上游保活小于下游。'
     :cfs==='throt'
     ?'🟠 网络虽快，但 16 个线程瞬间刷爆 0.5 核 CFS 时间券被内核强按暂停 88 ms！调高配额或收敛工作线程数。'
     :'🟢 链路丝滑：免除握手税与 CFS 节流罚站，10 连发单次耗时压至 '+totalMs+' ms！';
    return {
     metrics:[
      ['建连与 TLS 握手税',handshake+' ms'],
      ['CFS 配额节流罚站',cfsWait+' ms'],
      ['单次请求总墙钟耗时',totalMs+' ms'],
      ['10 次连续调用总耗时',Math.round(totalMs*10/100)/10+' 秒']
     ],
     pct:Math.min(100,Math.max(8,Math.round((totalMs/350)*100))),
     tone:totalMs<=35?'good':totalMs<=120?'warn':'bad',
     verdict
    };
   }
  },
  'control-governance':{
   title:'⚡ 亲手拨动参数算账：共识多数派票数、SLO 错误预算燃烧率与发布防线',
   groups:[
    ['nodes','etcd / 共识集群规模',[['3','3 节点 (推荐奇数)'],['4','4 节点 (偶数陷阱)'],['5','5 节点 (高容灾奇数)']],'3'],
    ['err','当前线上错误率 (目标 99.9%)',[['0.04','0.04% 健康日常'],['0.72','0.72% (7.2× 预警)'],['1.44','1.44% (14.4× 紧急传呼)']],'0.04'],
    ['sec','凭据与发布策略',[['raw','❌ 静态长密钥 + 全量硬发'],['safe','✅ 1h 短令牌 + 金丝雀自动回滚']],'safe']
   ],
   compute(st){
    const n=Number(st.nodes),err=Number(st.err),sec=st.sec;
    const quorum=Math.floor(n/2)+1;
    const faultTol=n-quorum;
    const burnRate=Math.round((err/0.1)*10)/10;
    const exhaustHrs=Math.round((720/Math.max(0.1,burnRate))*10)/10;
    const verdict=n===4
     ?'🟠 4 节点需要 3 票法定多数，最多也只能挂 1 台——比 3 节点多花机器和写延迟，容错却毫无增加！请选 3 或 5 节点。'
     :burnRate>=14.4
     ?'🔴 燃烧率高达 '+burnRate+'×，整月 43.2 分钟错误预算将在 '+exhaustHrs+' 小时内彻底烧穿！黄金 5 分钟内立即回滚止血！'
     :sec==='raw'
     ?'🟠 预算尚稳，但静态长密钥 + 全量硬切一旦泄漏或踩坑即引发全站事故；建议切换 1h OIDC 短票与 5% 灰度门禁。'
     :'🟢 控制面稳健：'+n+' 节点凑 '+quorum+' 票即提交（容忍挂 '+faultTol+' 台），当前燃烧率仅 '+burnRate+'×，安全与灰度护栏全绿。';
    return {
     metrics:[
      ['法定多数派 (Quorum)',quorum+' / '+n+' 票'],
      ['最大容忍宕机节点数',faultTol+' 台'],
      ['99.9% 错误预算燃烧率',burnRate+'×'],
      ['照此速度预算耗尽时间',exhaustHrs>720?'充裕 (>30天)':exhaustHrs+' 小时']
     ],
     pct:Math.min(100,Math.max(8,Math.round((burnRate/16)*100))),
     tone:burnRate<=2&&n!==4&&sec==='safe'?'good':burnRate<14.4?'warn':'bad',
     verdict
    };
   }
  },
  'nccl-comm':{
   title:'⚡ 亲手拨动参数算账：多机 Ring AllReduce 通信耗时与反向分桶重叠率',
   groups:[
    ['param','梯度同步总参数量',[['7','7B (14 GB 梯度)'],['32','32B (64 GB 梯度)'],['70','70B (140 GB 梯度)']],'7'],
    ['net','跨机互联总线带宽',[['1.25','10GbE 慢网误绑 (1.25 GB/s)'],['25','200Gb RDMA (25 GB/s)'],['50','400Gb RDMA (50 GB/s)']],'50'],
    ['ov','梯度分桶重叠策略',[['serial','❌ 全算完再串行通信'],['bucket','✅ 25MB 梯度桶边算边传 (85%重叠)']],'bucket']
   ],
   compute(st){
    const gBytes=Number(st.param)*2,bw=Number(st.net),ov=st.ov;
    // Ring AllReduce volume = 2*(N-1)/N * M ~ 1.875 * gBytes for 16 GPUs
    const commVol=Math.round(gBytes*1.875*10)/10;
    const rawSec=Math.round((commVol/bw)*100)/100;
    const exposedSec=ov==='bucket'?Math.round(rawSec*0.18*100)/100:rawSec;
    const verdict=bw<5
     ?'🔴 警告：误绑千兆/万兆普通网桥导致单步通信暴涨至 '+rawSec+' 秒！必须显式指定 NCCL_SOCKET_IFNAME 走 RDMA 高速口！'
     :ov==='serial'
     ?'🟠 串行等待白白暴露 '+rawSec+' 秒纯通信空转；开启反向 25MB 梯度分桶异步重叠可压至 '+exposedSec+' 秒。'
     :'🟢 高速闭环：单卡收发约 '+commVol+' GB 经 RDMA + 反向分桶掩盖后，暴露在关键路径上的通信尾巴仅 '+exposedSec+' 秒！';
    return {
     metrics:[
      ['单卡环形收发总量 ~2M',commVol+' GB'],
      ['裸通信物理传输耗时',rawSec+' 秒'],
      ['关键路径实际暴露耗时',exposedSec+' 秒'],
      ['计算掩盖通信节省比例',ov==='bucket'?'82% 隐藏':'0%']
     ],
     pct:Math.min(100,Math.max(8,Math.round((exposedSec/5)*100))),
     tone:exposedSec<=0.6?'good':exposedSec<=2.5?'warn':'bad',
     verdict
    };
   }
  }
 };
 const cfg=specs[profile];
 if(!cfg)return;
 const state={};
 for(const [gk,,opts,def] of cfg.groups)state[gk]=def||opts[0][0];
 const box=document.createElement('div');
 box.className='live-calc-box';
 box.innerHTML='<div class="lcb-title">'+escapeHTML(cfg.title)+'</div>'+
  '<div class="lcb-controls">'+cfg.groups.map(([gk,gLabel,opts])=>
   '<div class="lcb-group"><span>'+escapeHTML(gLabel)+'</span><div class="lcb-pills">'+
   opts.map(([val,lbl])=>'<button type="button" data-lcb-k="'+escapeHTML(gk)+'" data-lcb-v="'+escapeHTML(val)+'">'+escapeHTML(lbl)+'</button>').join('')+
   '</div></div>'
  ).join('')+'</div>'+
  '<div class="lcb-meter"><i data-lcb-bar></i></div>'+
  '<div class="lcb-metrics" data-lcb-metrics></div>'+
  '<p class="lcb-verdict" data-lcb-verdict></p>';
  function renderCalc(){
   const isEnCalc=(typeof getInfraLang==='function'&&getInfraLang()==='en');
   const enSpec=(isEnCalc&&liveCalcEnSpecs)?liveCalcEnSpecs[profile]:null;
   const titleEl=box.querySelector('.lcb-title');
   if(titleEl)titleEl.textContent=enSpec?enSpec.title:(isEnCalc?cfg.title.replace('⚡ 亲手拨动参数算账：','⚡ Interactive Back-of-Envelope Calculator: '):cfg.title);
   const grpEls=box.querySelectorAll('.lcb-group');
   cfg.groups.forEach(([gk,gLabel,opts],gi)=>{
    const eg=enSpec?.groups?.[gi];
    const gSpan=grpEls[gi]?.querySelector(':scope > span');
    if(gSpan)gSpan.textContent=eg?eg[1]:gLabel;
    opts.forEach(([val,lbl],oi)=>{
     const btn=grpEls[gi]?.querySelector('[data-lcb-v="'+val+'"]');
     if(btn)btn.textContent=(eg&&eg[2]?.[oi]?.[1])?eg[2][oi][1]:lbl;
    });
   });
   box.querySelectorAll('[data-lcb-k]').forEach(btn=>{
    const on=state[btn.dataset.lcbK]===btn.dataset.lcbV;
    btn.classList.toggle('is-on',on);
    btn.setAttribute('aria-pressed',String(on));
   });
   const res=cfg.compute(state);
   const enOut=enSpec?.verdict?enSpec.verdict(state,res):null;
   const bar=box.querySelector('[data-lcb-bar]');
   if(bar){bar.style.width=res.pct+'%';bar.dataset.tone=res.tone;}
   const met=box.querySelector('[data-lcb-metrics]');
   const finalMetrics=enOut?enSpec.metrics.map((mk,mi)=>[mk,enOut.vals[mi]]):res.metrics;
   if(met)met.innerHTML=finalMetrics.map(([k,v])=>'<div class="lcb-stat"><small>'+escapeHTML(k)+'</small><strong>'+escapeHTML(v)+'</strong></div>').join('');
   const vd=box.querySelector('[data-lcb-verdict]');
   if(vd){vd.textContent=enOut?enOut.verdict:res.verdict;vd.dataset.tone=res.tone;}
  }
  box._syncCalcLang=renderCalc;
 box.addEventListener('click',e=>{
  const btn=e.target.closest('[data-lcb-k]');
  if(!btn)return;
  state[btn.dataset.lcbK]=btn.dataset.lcbV;
  renderCalc();
 },{signal});
 renderCalc();
 slot.replaceChildren(box);
}

function initUnifiedBookChapter(article,toolbar,signal){
 const chapterId=canonicalChapterFromPath(documentPathname());
 const guide=chapterId&&typeof plainChapterGuides==='object'&&plainChapterGuides?plainChapterGuides[chapterId]:null;
 const secRewrites=chapterId&&typeof fullSectionRewrites==='object'&&fullSectionRewrites?fullSectionRewrites[chapterId]:null;
 const sec1=article?.querySelector('#section-1');
 if(!guide||!Array.isArray(secRewrites)||!sec1||!toolbar||typeof sec1.before!=='function')return null;

 const inserted=[],restores=[];
 article.dataset.unifiedBook='1';

 // Open any case wrapper so all numbered sections flow in one seamless linear chapter
 for(const caseEl of article.querySelectorAll('details.article-case')){
  const wasOpen=caseEl.open;
  caseEl.open=true;
  caseEl.classList.add('unified-case-open');
  restores.push(()=>{caseEl.open=wasOpen;caseEl.classList.remove('unified-case-open');});
 }
 const tocBox=document.querySelector('.toc');
 if(tocBox){
  for(const tc of tocBox.querySelectorAll('details.chapter-toc-case-details')){
   const wasOpen=tc.open;
   tc.open=true;
   tc.classList.add('unified-toc-case-open');
   restores.push(()=>{tc.open=wasOpen;tc.classList.remove('unified-toc-case-open');});
  }
 }

 const allSecs=[...article.querySelectorAll('.article-section[id^="section-"]')];
 const sceneId=chapterAnimatedScenes[chapterId];
 const labsEl=article.querySelector('#chapter-experiments');

 // 0. 3-Card Chapter Story Bridge: Prev Chapter -> This Chapter Breakthrough -> Next Chapter
 const prevLink=article.querySelector('.article-nav a[data-reading-direction="previous"], .article-nav a[data-reading-direction="prev"]');
 const nextLink=article.querySelector('.article-nav a[data-reading-direction="next"]');
 const prevId=prevLink?new URL(prevLink.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]:null;
 const nextId=nextLink?new URL(nextLink.href,location.href).pathname.match(/\/article\/([a-z0-9-]+)\/?$/)?.[1]:null;
 const prevMeta=prevId&&typeof articleById==='function'?articleById(prevId):null;
 const nextMeta=nextId&&typeof articleById==='function'?articleById(nextId):null;
 const curMeta=typeof articleById==='function'?articleById(chapterId):null;
 const prevGuide=prevId&&plainChapterGuides[prevId];
 const nextGuide=nextId&&plainChapterGuides[nextId];

 const bridge=document.createElement('nav');
 bridge.className='chapter-story-bridge';
 bridge.setAttribute('aria-label','前后章节来龙去脉导览');
 const prevCardHTML=prevMeta&&prevLink
  ?'<a class="csb-card csb-link" href="'+escapeHTML(prevLink.getAttribute('href'))+'"><span class="csb-kicker">⬅️ 上一章解决了什么</span><strong>'+escapeHTML(prevMeta.number+' '+prevMeta.title.split(/[：:]/)[0])+'</strong><p>'+escapeHTML(prevGuide?.subtitle||'铺垫了上一环的基础运行机制')+'</p></a>'
  :'<div class="csb-card is-origin"><span class="csb-kicker">🌟 本主线起点开篇</span><strong>零先修包袱 · 直接开读</strong><p>从日常点单、排工位与接龙猜词的生活直觉出发，带你一步步推开底层大门。</p></div>';
 const curWhy=(Array.isArray(guide.pain)&&guide.pain[0])?guide.pain[0]:guide.subtitle;
 const curCardHTML='<div class="csb-card is-current"><span class="csb-kicker">📍 本章接着破什么局（'+(curMeta?escapeHTML(curMeta.number):'当前章')+'）</span><strong>'+escapeHTML(guide.subtitle)+'</strong><p>'+escapeHTML(curWhy)+'</p></div>';
 const nextCardHTML=nextMeta&&nextLink
  ?'<a class="csb-card csb-link" href="'+escapeHTML(nextLink.getAttribute('href'))+'"><span class="csb-kicker">➡️ 读完本章往哪走</span><strong>'+escapeHTML(nextMeta.number+' '+nextMeta.title.split(/[：:]/)[0])+'</strong><p>'+escapeHTML(nextGuide?.subtitle||'继续推进下一环的关键系统机制')+'</p></a>'
  :'<div class="csb-card is-finale"><span class="csb-kicker">🏁 本主线收官闭环</span><strong>串点成线 · 可进面试台自检</strong><p>读完本章已打通整条链路，可前往面试题库抽卡盲测或跑通综合实验。</p></div>';
 bridge.innerHTML=prevCardHTML+curCardHTML+nextCardHTML;

 // Build 30-second clickable section roadmap items
 const secMapItems=allSecs.map((sec,idx)=>{
  const h2Text=(sec.querySelector(':scope > h2')?.textContent||'').replace(/^\s*0?\d+\s*/,'').trim();
  const rw=secRewrites[idx]||{};
  const gist=(rw.gist||'').trim()||(rw.callout||'').split(/[：:；。！]/)[0].trim();
  const numStr=String(idx+1).padStart(2,'0');
  return '<a class="csm-item" href="'+escapeHTML(location.pathname+location.search+'#'+sec.id)+'" data-csm-target="'+escapeHTML(sec.id)+'">'+
   '<span class="csm-num">'+numStr+'</span>'+
   '<span class="csm-body"><strong>'+escapeHTML(h2Text||('第 '+(idx+1)+' 节'))+'</strong>'+(gist?'<small>'+formatLectureInline(gist)+'</small>':'')+'</span></a>';
 }).join('');

 // 1. Top-of-chapter human lead banner + everyday analogy + 30s section roadmap + bookmark + study notes + TTS
 const hasSpeech=typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
 const initStarred=readBookmarks().has(chapterId);
 const existingNote=(readStudyNotes()[chapterId]?.text||'');
 const approxChars=Math.max(2000,Math.round(secRewrites.reduce((s,r)=>s+(Array.isArray(r?.paras)?r.paras.join('').length:0),0)/100)*100);
 const lead=document.createElement('section');
 lead.className='chapter-human-lead';
 lead.setAttribute('aria-label','本章白话导读与生活比喻');
 lead.innerHTML='<div class="chl-top"><span class="chl-badge">📖 全章深度精讲 · 共 '+allSecs.length+' 节 · 约 '+approxChars.toLocaleString('zh-CN')+' 字来龙去脉推演</span><div class="chl-pills">'+
  '<button type="button" class="chl-pill chl-star-btn'+(initStarred?' is-starred':'')+'" data-chl-star aria-pressed="'+initStarred+'">'+(initStarred?'⭐ 已收藏':'☆ 收藏本章')+'</button>'+
  '<button type="button" class="chl-pill chl-note-btn'+(existingNote.trim()?' has-note':'')+'" data-chl-note aria-expanded="false">'+(existingNote.trim()?'📝 已有笔记':'📝 随手笔记')+'</button>'+
  (hasSpeech?'<button type="button" class="chl-pill chl-listen-btn" data-chl-listen>🎧 听本章朗读</button>':'')+
  (sceneId?'<a class="chl-pill" href="'+escapeHTML(hostedPath('/courses/#'+sceneId+'/0'))+'" data-chl-video>🎬 3 分钟配音动画课（'+escapeHTML(sceneId)+'）</a>':'')+
  '<a class="chl-pill" href="'+escapeHTML(location.pathname+location.search+'#chapter-mental-math')+'" data-chl-calc>🧮 实时算账器 ↓</a>'+'\n  <a class="chl-pill'+(Boolean(chapterMicroSimMap[chapterId]&&deepMicroSimDefinitions[chapterMicroSimMap[chapterId]])?' chl-pill-deep':'')+'" href="'+escapeHTML(location.pathname+location.search+'#chapter-sandbox')+'" data-chl-sandbox="'+(Boolean(chapterMicroSimMap[chapterId]&&deepMicroSimDefinitions[chapterMicroSimMap[chapterId]])?'deep':'base')+'">'+(Boolean(chapterMicroSimMap[chapterId]&&deepMicroSimDefinitions[chapterMicroSimMap[chapterId]])?'⚡ 双层推演沙盘 ↓':'🎛️ 交互沙盘 ↓')+'</a>'+(labsEl?'<a class="chl-pill" href="'+escapeHTML(location.pathname+location.search+'#chapter-experiments')+'" data-chl-labs>🔬 本章可复现实验 ↓</a>':'')+
  '</div></div>'+
  '<div class="chapter-note-drawer" data-note-drawer hidden>'+
  '<div class="cnd-head"><strong>📝 本章随手学习笔记</strong><span class="cnd-status" data-note-status>'+(existingNote.trim()?'已保存在当前浏览器':'输入即自动保存在本浏览器')+'</span></div>'+
  '<textarea class="cnd-textarea" data-note-input rows="3" placeholder="记下你读懂这一章时的顿悟、关键心算式、或者面试前要快速扫一眼的一句话重点…"></textarea>'+
  '<div class="cnd-foot"><button type="button" class="cnd-btn" data-note-export>📥 导出全站笔记 (.md)</button><button type="button" class="cnd-btn" data-note-close>收起笔记 ▲</button></div></div>'+
  '<div class="chapter-tts-bar" data-tts-bar hidden><span class="tts-status" data-tts-status>准备就绪</span><div class="tts-controls"><button type="button" data-tts-act="toggle">⏸ 暂停</button><button type="button" data-tts-act="next">⏭ 下一段</button><button type="button" data-tts-act="rate">1.0x</button><button type="button" data-tts-act="stop">⏹ 停止</button></div></div>'+
  '<p class="chl-subtitle">💡 <b>一句话读懂本章：</b>'+formatLectureInline(guide.subtitle)+'</p>'+
  (guide.analogy?'<div class="chl-analogy"><strong>🏠 '+escapeHTML(guide.analogy.title)+'</strong><p>'+formatLectureInline(guide.analogy.body)+'</p></div>':'')+
  ((()=>{
   const gen=typeof conceptGenealogyCards==='object'&&conceptGenealogyCards?conceptGenealogyCards[chapterId]:null;
   if(!gen||!gen.before||!gen.breakthrough)return '';
   return '<div class="concept-genealogy-card" aria-label="核心概念来龙去脉与前沿演进">'+
    '<div class="cgc-head"><span class="cgc-badge">🧬 概念来龙去脉谱</span><strong>'+escapeHTML(gen.concept||'本章核心机制演进坐标')+'</strong></div>'+
    '<div class="cgc-grid">'+
     '<div class="cgc-step tone-old"><span>① 前身为何撞墙</span><p>'+formatLectureInline(gen.before)+'</p></div>'+
     '<div class="cgc-step tone-trap"><span>② 拍脑袋修补陷阱</span><p>'+formatLectureInline(gen.trap||'')+'</p></div>'+
     '<div class="cgc-step tone-win"><span>③ 本章破局精髓</span><p>'+formatLectureInline(gen.breakthrough)+'</p></div>'+
     '<div class="cgc-step tone-next"><span>④ 边界与 2026 前沿</span><p>'+formatLectureInline(gen.frontier||'')+'</p></div>'+
    '</div></div>';
  })())+
  (secMapItems?'<div class="chapter-section-map" aria-label="本章各小节白话脉络速览"><div class="csm-head"><strong>📑 30 秒看清本章 '+allSecs.length+' 节脉络</strong><span>先扫一眼每节大白话主线，点击任意一节可直接跳读</span></div><div class="csm-grid">'+secMapItems+'</div></div>':'');

 const gcEl=article.querySelector(':scope > .guided-contract');
 const practiceEl=article.querySelector(':scope > #chapter-practice');
 if(gcEl&&practiceEl?.before&&gcEl.parentNode){
  const origGcParent=gcEl.parentNode,origGcNext=gcEl.nextSibling;
  practiceEl.before(gcEl);
  restores.push(()=>origGcParent.insertBefore(gcEl,origGcNext));
 }
 if(labsEl&&labsEl.tagName==='DETAILS'){
  const wasLabsOpen=labsEl.open;
  labsEl.open=true;
  restores.push(()=>{labsEl.open=wasLabsOpen;});
 }

 const leadAnchor=sec1;
 leadAnchor.before(bridge);
 leadAnchor.before(lead);
 inserted.push(bridge,lead);

 lead.addEventListener('click',e=>{
  const calcLink=e.target.closest('[data-chl-calc]');
  if(calcLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   const t=document.getElementById('chapter-mental-math')||document.querySelector('.live-calc-box');
   if(t){e.preventDefault();revealAndScrollToTarget(t,true);return;}
  }
  const sbLink=e.target.closest('[data-chl-sandbox]');
  if(sbLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   const t=document.getElementById('chapter-sandbox');
   if(t){e.preventDefault();if(sbLink.dataset.chlSandbox==='deep'){t.querySelector('[data-msim-mode="deep"]')?.click();}t.scrollIntoView({behavior:'smooth',block:'start'});return;}
  }
  const vidLink=e.target.closest('[data-chl-video]');
  if(vidLink&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   const vc=document.getElementById('chapter-video-lesson');
   if(vc){
    e.preventDefault();
    vc.scrollIntoView({behavior:'smooth',block:'center'});
    vc.querySelector('[data-cvc-play]')?.click();
    return;
   }
  }
  const csm=e.target.closest('[data-csm-target]');
  if(!csm)return;
  const targetEl=document.getElementById(csm.dataset.csmTarget);
  if(targetEl){
   e.preventDefault();
   revealAndScrollToTarget(targetEl,csm.getAttribute('href'));
  }
 },{signal});

 const starBtn=lead.querySelector('[data-chl-star]'),noteBtn=lead.querySelector('[data-chl-note]'),noteDrawer=lead.querySelector('[data-note-drawer]'),noteInput=lead.querySelector('[data-note-input]'),noteStatus=lead.querySelector('[data-note-status]');
 if(noteInput)noteInput.value=existingNote;
 starBtn?.addEventListener('click',()=>{
  const on=toggleBookmark(chapterId);
  const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
  starBtn.classList.toggle('is-starred',on);
  starBtn.setAttribute('aria-pressed',String(on));
  starBtn.textContent=enNow?(on?'⭐ Bookmarked':'☆ Bookmark'):(on?'⭐ 已收藏':'☆ 收藏本章');
 },{signal});
 noteBtn?.addEventListener('click',()=>{
  const open=noteDrawer.hidden;
  noteDrawer.hidden=!open;
  noteBtn.setAttribute('aria-expanded',String(open));
  if(open)noteInput?.focus({preventScroll:true});
 },{signal});
 noteInput?.addEventListener('input',()=>{
  saveStudyNote(chapterId,noteInput.value);
  const has=Boolean(noteInput.value.trim());
  const enNow=typeof getInfraLang==='function'&&getInfraLang()==='en';
  noteBtn?.classList.toggle('has-note',has);
  if(noteBtn)noteBtn.textContent=enNow?(has?'📝 Notes Saved':'📝 Study Notes'):(has?'📝 已有笔记':'📝 随手笔记');
  if(noteStatus)noteStatus.textContent=enNow?(has?'✓ Auto-saved locally in this browser':'Note cleared'):(has?'✓ 已自动保存到本浏览器':'笔记已清空');
 },{signal});
 lead.querySelector('[data-note-export]')?.addEventListener('click',()=>exportStudyMarkdown(),{signal});
 lead.querySelector('[data-note-close]')?.addEventListener('click',()=>{noteDrawer.hidden=true;noteBtn?.setAttribute('aria-expanded','false');},{signal});

 lead.querySelector('[data-chl-labs]')?.addEventListener('click',e=>{
  e.preventDefault();
  revealAndScrollToTarget(labsEl,e.currentTarget.getAttribute('href'));
 },{signal});

 // 2. Rewrite each numbered section in-place while keeping live figures/widgets and surfacing 1 concise code snippet
 allSecs.forEach((sec,idx)=>{
  const secData=secRewrites[idx];
  const h2=sec.querySelector(':scope > h2');
  if(!secData||!Array.isArray(secData.paras)||!secData.paras.length||!h2)return;

  const origChildren=[...sec.childNodes];
  restores.push(()=>{
   sec.querySelectorAll(':scope > .sec-human-prose, :scope > .section-lab-drawer').forEach(el=>el.remove());
   for(const n of origChildren)sec.appendChild(n);
  });

  const visualEls=[...sec.querySelectorAll('figure, .interactive, .position-lab, #attention-demo, #scaling-demo, #kv-demo, #slo-demo, #topology-demo')].filter(el=>
   !el.closest('details:not(.article-case)')&&!el.parentElement?.closest('figure, .interactive, .position-lab, #attention-demo, #scaling-demo, #kv-demo, #slo-demo, #topology-demo')
  );
  const primaryCodeBlock=[...sec.querySelectorAll('.code-block')].find(cb=>{
   if(cb.closest('details:not(.article-case)')||visualEls.some(v=>v.contains(cb)))return false;
   const raw=(cb.querySelector('pre code')?.textContent||cb.querySelector('pre')?.textContent||'').trim();
   if(!raw||/^[{\[]/.test(raw))return false;
   const lines=raw.split('\n');
   if(lines.length<2||lines.length>28)return false;
   return raw.length/lines.length<=95;
  });
  const primaryTableWrap=!secData.table?[...sec.querySelectorAll('.table-wrap, table')].map(el=>el.closest('.table-wrap')||el).find((tw,i,arr)=>{
   if(arr.indexOf(tw)!==i||tw.closest('details:not(.article-case)')||visualEls.some(v=>v.contains(tw)))return false;
   const rows=tw.querySelectorAll('tbody tr, tr');
   return rows.length>=2&&rows.length<=10&&(tw.textContent||'').length<=1800;
  }):null;
  const hasCode=Boolean(sec.querySelector('pre code'));

  const proseBox=document.createElement('div');
  proseBox.className='sec-human-prose';
  if(secData.gist){
   const rib=document.createElement('div');
   rib.className='sec-gist-ribbon';
   rib.innerHTML='<b>🎯 本节先抓重点：</b><span>'+formatLectureInline(secData.gist)+'</span>';
   proseBox.appendChild(rib);
  }
  const isFiveAct=secData.paras.length>=5;
  const actMeta=[
   ['来龙 · 痛点','origin'],
   ['破局 · 原理','core'],
   ['手算 · 实例','math'],
   ['排障 · 暗礁','trap'],
   ['去脉 · 演进','next']
  ];
  const appendPara=(txt,pIdx)=>{
   if(!txt)return;
   const p=document.createElement('p');
   const tag=(isFiveAct&&pIdx<5)?'<span class="act-kicker tone-'+actMeta[pIdx][1]+'">'+actMeta[pIdx][0]+'</span>':'';
   p.innerHTML=tag+formatLectureInline(txt);
   proseBox.appendChild(p);
  };
  appendPara(secData.paras[0],0);
  if(secData.paras.length>1)appendPara(secData.paras[1],1);

  for(const vEl of visualEls){
   if(vEl.tagName==='FIGURE'&&!vEl.querySelector('.fig-human-guide')){
    const imgSrc=vEl.querySelector('img')?.getAttribute('src')||'';
    const svgStem=imgSrc.match(/([^/]+)\.svg(?:\?|$)/)?.[1]||'';
    const diagText=svgStem&&typeof plainDiagramGuides==='object'&&plainDiagramGuides?plainDiagramGuides[svgStem]:'';
    if(diagText){
     const dlOrig=vEl.querySelector('figcaption a[download]');
     const dlHref=dlOrig?dlOrig.getAttribute('href'):'';
     const guideBar=document.createElement('div');
     guideBar.className='fig-human-guide';
     guideBar.innerHTML='<div class="fhg-top"><span class="fhg-badge">👀 3 秒看懂上图</span>'+(dlHref?'<a class="fhg-dl" href="'+escapeHTML(dlHref)+'" download>下载高清矢量图 (SVG) ↗</a>':'')+'</div><p>'+formatLectureInline(diagText)+'</p>';
     vEl.appendChild(guideBar);
     restores.push(()=>guideBar.remove());
    }
   }
   proseBox.appendChild(vEl);
  }

  if(secData.table&&Array.isArray(secData.table.headers)&&Array.isArray(secData.table.rows)){
   const tw=document.createElement('div');
   tw.className='table-wrap sec-human-table';
   tw.innerHTML='<div class="sec-inline-table-head"><span>📊 本节核心数据 / 机制对照</span><small>结合正文的阿拉伯数字一步步对账</small></div><table><thead><tr>'+secData.table.headers.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead><tbody>'+
    secData.table.rows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
   proseBox.appendChild(tw);
  }else if(primaryTableWrap){
   if(!primaryTableWrap.querySelector('.sec-inline-table-head')){
    const tHead=document.createElement('div');
    tHead.className='sec-inline-table-head';
    tHead.innerHTML='<span>📊 本节核心算例 / 对比表</span><small>无需翻找抽屉 · 直接对照上方正文验算</small>';
    primaryTableWrap.prepend(tHead);
    restores.push(()=>tHead.remove());
   }
   primaryTableWrap.classList.add('sec-surfaced-table');
   restores.push(()=>primaryTableWrap.classList.remove('sec-surfaced-table'));
   proseBox.appendChild(primaryTableWrap);
  }

  for(let k=2;k<secData.paras.length;k++)appendPara(secData.paras[k],k);

  if(primaryCodeBlock){
   if(!primaryCodeBlock.querySelector('.sec-inline-code-head')){
    const cHead=document.createElement('div');
    cHead.className='sec-inline-code-head';
    cHead.innerHTML='<span>💻 本节关键代码 / 命令对照</span><small>可对照上方白话逐行印证</small>';
    primaryCodeBlock.prepend(cHead);
    restores.push(()=>cHead.remove());
   }
   proseBox.appendChild(primaryCodeBlock);
  }

  if(secData.callout){
   const co=document.createElement('aside');
   co.className='sec-human-callout';
   co.innerHTML='<strong>💡 一句话点透：</strong><span>'+formatLectureInline(secData.callout)+'</span>';
   proseBox.appendChild(co);
  }

  const keepAtTop=n=>n===h2||(n.nodeType===1&&(n.classList?.contains('legacy-subsection-anchor')||n.matches?.('a[href*="#reader-trial-"], p:has(> a[href*="#reader-trial-"])')));
  const toDrawer=[...sec.childNodes].filter(n=>!keepAtTop(n));
  const hasElementContent=toDrawer.some(n=>n.nodeType===1);
  const drawerHasCode=toDrawer.some(n=>n.nodeType===1&&(n.matches?.('pre, .code-block')||n.querySelector?.('pre code')));

  h2.after(proseBox);
  if(hasElementContent){
   const drawer=document.createElement('details');
   drawer.className='section-lab-drawer';
   const sum=document.createElement('summary');
   sum.textContent=(drawerHasCode||hasCode)?'🔬 展开本节完整实验脚本与验证输出':'📐 展开本节原始推导与补充记录';
   const body=document.createElement('div');
   body.className='section-lab-drawer-body';
   for(const n of toDrawer)body.appendChild(n);
   drawer.append(sum,body);
   proseBox.after(drawer);
  }
 });

 // 2b. Inject 4-step visual causal flow strip right after Section 1 so every chapter has an architectural overview diagram
 if(Array.isArray(guide.flowSteps)&&guide.flowSteps.length>=3&&guide.flowTitle){
  const flowBox=document.createElement('section');
  flowBox.className='chapter-flow-strip';
  flowBox.setAttribute('aria-label','本章四步核心流程图解');
  flowBox.innerHTML='<div class="cfs-head"><span class="cfs-eyebrow">VISUAL FLOW · 四步串起全局</span><strong>🗺️ '+escapeHTML(guide.flowTitle)+'</strong></div>'+
   '<div class="pg-flow-grid" role="list">'+guide.flowSteps.map(([st,act,out])=>
    '<div class="pg-flow-step" role="listitem"><div class="pg-flow-top"><strong>'+escapeHTML(st)+'</strong><p>'+formatLectureInline(act)+'</p></div><span class="pg-flow-tag">'+formatLectureInline(out)+'</span></div>'
   ).join('')+'</div>';
  sec1.after(flowBox);
  inserted.push(flowBox);
 }

 const endAnchor=article.querySelector(':scope > details.article-case')||[...article.querySelectorAll(':scope > .article-section')].pop();

 // 3a. End-of-chapter finger-math comparison ledger + live interactive parameter calculator
 const calcProfile=(()=>{
  const agentSet=new Set(['mcp-protocol','agent-runtime','agent-memory','agent-retrieval','agent-observability','agent-evaluation','durable-workflows','agent-security','agent-sandbox','agent-recovery','kairo-practice','tool-gateway-discovery','context-cache-compaction','subagent-browser-harness']);
  const hwSet=new Set(['cpu-cache-numa-cxl','tpu-npu-accelerators','pcie-nvme-media','nvlink-rdma-fabric','firecracker-microvm']);
  const aidataSet=new Set(['ai-data-curation-dedup','ai-data-mixing-packing','ai-synthetic-data','ai-multimodal-flywheel','megascale-goodput']);
  const vramSet=new Set(['gpu-memory','distributed-training','ddp-code','tensor-parallel-math','checkpoint-recovery','rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox','training-lab','training-performance','training-platform','kubernetes-training','gpu-scheduling','autograd-training']);
  const kvSet=new Set(['llm-gateway-routing','model-serving','inference-performance','quantization-serving','speculative-decoding','attention-mechanics','position-encoding','moe-routing','transformer-model','transformer-block','tokenization-embedding','ai-lifecycle','gpu-execution','roofline-model','flash-attention-io','operator-profiling','gpu-cluster']);
  const cloudSet=new Set(['k8s-autoscaling','elasticity','scheduling-resources','k8s-workloads','resilience','slo','cloud-compute','serverless-execution','cloud-service-lab','production-readiness','virtual-memory-oom','concurrency-pools','distributed-systems']);
  const storageSet=new Set(['lsm-columnar-storage','vector-hybrid-search','database-index-locks','mysql-recovery','mysql-replication','cache-consistency','storage-recovery','training-storage','k8s-storage','message-delivery','data-pipeline']);
  const netSet=new Set(['io-uring-ebpf','linux-resource','vpc-network','network-diagnosis','tcp-event-loop','k8s-networking','container-runtime','cloud-overview']);
  const govSet=new Set(['control-plane-consensus','kubernetes-basics','config-secrets','delivery','terraform-state','gitops-reconciliation','iam-security','observability','incident']);
  const ncclSet=new Set(['training-communication','multinode-lab']);
  if(chapterId==='lsm-columnar-storage'||chapterId==='vector-hybrid-search')return 'vector-lsm-ledger';
  if(chapterId==='io-uring-ebpf'||chapterId==='firecracker-microvm')return 'kernel-iouring-ebpf';
  if(hwSet.has(chapterId))return 'hw-fabric';
  if(aidataSet.has(chapterId))return 'ai-data-goodput';
  if(agentSet.has(chapterId))return 'agent-gateway';
  if(vramSet.has(chapterId))return 'vram-train';
  if(kvSet.has(chapterId))return 'kv-serving';
  if(cloudSet.has(chapterId))return 'cloud-capacity';
  if(storageSet.has(chapterId))return 'storage-db';
  if(netSet.has(chapterId))return 'net-latency';
  if(govSet.has(chapterId))return 'control-governance';
  if(ncclSet.has(chapterId))return 'nccl-comm';
  return 'cloud-capacity';
 })();
 if(calcProfile){
  const pillsWrap=lead.querySelector('.chl-pills');
  if(pillsWrap){
   const calcPill=document.createElement('a');
   calcPill.className='chl-pill chl-calc-pill';
   calcPill.href=location.pathname+location.search+'#chapter-mental-math';
   calcPill.textContent='🧮 交互算账器 ↓';
   pillsWrap.appendChild(calcPill);
  }
 }
 if(guide.calcTitle&&Array.isArray(guide.calcHeaders)&&Array.isArray(guide.calcRows)&&endAnchor?.after){
  const calcCard=document.createElement('section');
  calcCard.className='chapter-calc-card';
  calcCard.id='chapter-mental-math';
  calcCard.setAttribute('aria-label','本章心算对比账本');
  const thead='<thead><tr>'+guide.calcHeaders.map(h=>'<th>'+formatLectureInline(h)+'</th>').join('')+'</tr></thead>';
  const tbody='<tbody>'+guide.calcRows.map(r=>'<tr>'+r.map(c=>'<td>'+formatLectureInline(c)+'</td>').join('')+'</tr>').join('')+'</tbody>';
  calcCard.innerHTML='<div class="ccc-head"><span class="cfs-eyebrow">MENTAL MATH · 算笔明白账</span><h2>🧮 '+escapeHTML(guide.calcTitle)+'</h2>'+(guide.calcIntro?'<p>'+formatLectureInline(guide.calcIntro)+'</p>':'')+'</div>'+
   '<div class="live-calc-slot" data-live-calc-slot></div>'+
   '<div class="table-wrap">'+('<table>'+thead+tbody+'</table>')+'</div>'+
   (guide.calcTakeaway?'<div class="pg-takeaway"><b>🎯 一句话抓住本质：</b>'+formatLectureInline(guide.calcTakeaway)+'</div>':'');
  endAnchor.after(calcCard);
  inserted.push(calcCard);
  if(calcProfile){
   const slot=calcCard.querySelector('[data-live-calc-slot]');
   mountLiveChapterCalculator(slot,calcProfile,signal);
  }
 }

 // 3b. End-of-chapter 3 Q&A recap with optional active-recall answer masking
 if(Array.isArray(guide.qna)&&guide.qna.length){
  const recap=document.createElement('section');
  recap.className='chapter-qna-recap';
  recap.setAttribute('aria-label','本章核心追问与避坑复盘');
  recap.innerHTML='<div class="cqr-head-row"><div class="cqr-head"><span class="cqr-eyebrow">QUICK RECAP · 读完回味</span><h2>💬 合上书本前，这 3 个关键追问你能答上来吗？</h2></div><button type="button" class="cqr-mask-btn" data-qna-mask-toggle aria-pressed="false">🙈 遮住答案先自测</button></div>'+
   '<div class="pg-qna-list">'+guide.qna.map(([q,a])=>'<div class="pg-qna-card"><strong>💬 '+formatLectureInline(q)+'</strong><p class="pg-qna-ans">'+formatLectureInline(a)+'</p><button type="button" class="pg-qna-peek" hidden>👁️ 点击揭晓答案</button></div>').join('')+'</div>';
  const qnaAnchor=article.querySelector(':scope > .chapter-calc-card')||endAnchor;
  if(qnaAnchor?.after){qnaAnchor.after(recap);inserted.push(recap);}
  const maskBtn=recap.querySelector('[data-qna-mask-toggle]');
  let masked=false;
  maskBtn?.addEventListener('click',()=>{
   masked=!masked;
   maskBtn.setAttribute('aria-pressed',String(masked));
   maskBtn.textContent=masked?'👁️ 展开全部答案':'🙈 遮住答案先自测';
   recap.querySelectorAll('.pg-qna-card').forEach(c=>{
    c.classList.toggle('is-masked',masked);
    const peek=c.querySelector('.pg-qna-peek');
    if(peek)peek.hidden=!masked;
   });
  },{signal});
  recap.addEventListener('click',e=>{
   const peek=e.target.closest('.pg-qna-peek');
   if(!peek)return;
   const card=peek.closest('.pg-qna-card');
   card?.classList.remove('is-masked');
   peek.hidden=true;
  },{signal});
 }

 // 3c. Wire paragraph-by-paragraph highlighted TTS audiobook mode (bilingual zh-CN & en-US)
 if(hasSpeech){
  const listenBtn=lead.querySelector('[data-chl-listen]'),ttsBar=lead.querySelector('[data-tts-bar]'),ttsStatus=lead.querySelector('[data-tts-status]');
  const isTtsEn=()=>typeof getInfraLang==='function'&&getInfraLang()==='en';
  const rates=[1,1.25,1.5];
  let rateIdx=0,pIdx=0,paused=false,active=false,paras=[];
  const clearHi=()=>article.querySelectorAll('.is-speaking-para').forEach(el=>el.classList.remove('is-speaking-para'));
  const stopTTS=()=>{
   active=false;paused=false;
   try{window.speechSynthesis.cancel();}catch{}
   clearHi();
   if(ttsBar)ttsBar.hidden=true;
   if(listenBtn)listenBtn.textContent=isTtsEn()?'🎧 Listen':'🎧 听本章朗读';
  };
  const speakCurrent=()=>{
   if(!active||pIdx>=paras.length){stopTTS();return;}
   const enNow=isTtsEn();
   clearHi();
   const el=paras[pIdx];
   el.classList.add('is-speaking-para');
   const rect=el.getBoundingClientRect();
   if(rect.top<90||rect.bottom>window.innerHeight-60)el.scrollIntoView({behavior:'smooth',block:'center'});
   if(ttsStatus)ttsStatus.textContent=enNow?('🎧 Speaking paragraph '+(pIdx+1)+' / '+paras.length):('🎧 正在朗读第 '+(pIdx+1)+' / '+paras.length+' 段');
   const u=new SpeechSynthesisUtterance(el.textContent||'');
   u.lang=enNow?'en-US':'zh-CN';
   u.rate=rates[rateIdx];
   u.onend=()=>{if(active&&!paused){pIdx++;speakCurrent();}};
   u.onerror=()=>stopTTS();
   try{window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}catch{stopTTS();}
  };
  listenBtn?.addEventListener('click',()=>{
   if(active){stopTTS();return;}
   const enNow=isTtsEn();
   paras=enNow?[...article.querySelectorAll('.sec-en-prose-block > .sec-en-gist, .sec-en-prose-block > .sec-en-para')]:[];
   if(!paras.length)paras=[...article.querySelectorAll('.sec-human-prose > p')];
   if(!paras.length)return;
   active=true;paused=false;pIdx=0;
   if(ttsBar)ttsBar.hidden=false;
   listenBtn.textContent=enNow?'⏹ Stop Audio':'⏹ 退出朗读';
   const tBtn=ttsBar?.querySelector('[data-tts-act="toggle"]'),nBtn=ttsBar?.querySelector('[data-tts-act="next"]'),sBtn=ttsBar?.querySelector('[data-tts-act="stop"]');
   if(tBtn)tBtn.textContent=enNow?'⏸ Pause':'⏸ 暂停';
   if(nBtn)nBtn.textContent=enNow?'⏭ Next':'⏭ 下一段';
   if(sBtn)sBtn.textContent=enNow?'⏹ Stop':'⏹ 停止';
   speakCurrent();
  },{signal});
  ttsBar?.addEventListener('click',e=>{
   const act=e.target.closest('[data-tts-act]')?.dataset.ttsAct;
   if(!act)return;
   if(act==='stop'){stopTTS();return;}
   if(act==='next'){paused=false;pIdx++;speakCurrent();return;}
   if(act==='rate'){
    rateIdx=(rateIdx+1)%rates.length;
    e.target.textContent=rates[rateIdx].toFixed(rates[rateIdx]===1?1:2).replace(/0$/,'')+'x';
    if(active&&!paused)speakCurrent();
    return;
   }
   if(act==='toggle'){
    if(!active)return;
    const enNow=isTtsEn();
    if(!paused){paused=true;try{window.speechSynthesis.pause();}catch{}e.target.textContent=enNow?'▶ Resume':'▶ 继续';if(ttsStatus)ttsStatus.textContent=enNow?('⏸ Paused ('+(pIdx+1)+' / '+paras.length+')'):('⏸ 已暂停（第 '+(pIdx+1)+' / '+paras.length+' 段）');}
    else{paused=false;try{window.speechSynthesis.resume();}catch{}e.target.textContent=enNow?'⏸ Pause':'⏸ 暂停';if(ttsStatus)ttsStatus.textContent=enNow?('🎧 Speaking paragraph '+(pIdx+1)+' / '+paras.length):('🎧 正在朗读第 '+(pIdx+1)+' / '+paras.length+' 段');}
   }
  },{signal});
  signal.addEventListener('abort',stopTTS,{once:true});
 }

 // 4. Auto-open any collapsed drawer if URL hash or internal anchor click targets an ID inside it
 function revealHashTarget(rawHash){
  if(!rawHash)return;
  let id='';
  try{id=decodeURIComponent(rawHash.replace(/^#/,''));}catch{return;}
  if(!id)return;
  const target=document.getElementById(id);
  if(!target||!article.contains(target))return;
  for(let p=target;p&&p!==article;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;
 }
 if(location.hash)revealHashTarget(location.hash);
 window.addEventListener('hashchange',()=>revealHashTarget(location.hash),{signal});
 article.addEventListener('click',e=>{
  const a=e.target.closest('a[href*="#"]');
  if(!a)return;
  const idx=a.getAttribute('href').indexOf('#');
  if(idx>=0)revealHashTarget(a.getAttribute('href').slice(idx));
 },{signal});

 signal.addEventListener('abort',()=>{
  delete article.dataset.unifiedBook;
  restores.reverse().forEach(fn=>fn());
  inserted.forEach(el=>el.remove());
 },{once:true});

 return true;
}

function initBackToTopButton(){
 if(sharedBackToTopBtn||!document.body||typeof document.body.appendChild!=='function'||typeof window.addEventListener!=='function')return;
 const btn=document.createElement('button');
 btn.type='button';
 btn.className='back-to-top-btn';
 btn.setAttribute('aria-label','回到页面顶部');
 btn.title='回到顶部';
 btn.textContent='↑';
 const sync=()=>btn.classList.toggle('is-visible',(window.scrollY||0)>420);
 btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 window.addEventListener('scroll',sync,{passive:true});
 document.body.appendChild(btn);
 sharedBackToTopBtn=btn;
 sync();
}


;(()=>{
 Object.assign(chapterReadingMinutes,{"cpu-cache-numa-cxl":18,"tpu-npu-accelerators":18,"pcie-nvme-media":18,"nvlink-rdma-fabric":18,"ai-data-curation-dedup":18,"ai-data-mixing-packing":18,"ai-synthetic-data":18,"ai-multimodal-flywheel":18});
 Object.assign(chapterMicroSimMap,{"cpu-cache-numa-cxl":"sim-cpu-cache-numa-cxl","tpu-npu-accelerators":"sim-tpu-npu-accelerators","pcie-nvme-media":"sim-pcie-nvme-media","nvlink-rdma-fabric":"sim-nvlink-rdma-fabric","ai-data-curation-dedup":"sim-ai-data-curation-dedup","ai-data-mixing-packing":"sim-ai-data-mixing-packing","ai-synthetic-data":"sim-ai-synthetic-data","ai-multimodal-flywheel":"sim-ai-multimodal-flywheel"});
})();


;(()=>{
 Object.assign(chapterReadingMinutes,{"io-uring-ebpf":18,"lsm-columnar-storage":18,"vector-hybrid-search":18,"firecracker-microvm":18,"megascale-goodput":18,"llm-gateway-routing":18,"tool-gateway-discovery":18,"context-cache-compaction":18,"subagent-browser-harness":18});
 Object.assign(chapterMicroSimMap,{"io-uring-ebpf":"sim-io-uring-ebpf","lsm-columnar-storage":"sim-lsm-columnar-storage","vector-hybrid-search":"sim-vector-hybrid-search","firecracker-microvm":"sim-firecracker-microvm","megascale-goodput":"sim-megascale-goodput","llm-gateway-routing":"sim-llm-gateway-routing","tool-gateway-discovery":"sim-tool-gateway-discovery","context-cache-compaction":"sim-context-cache-compaction","subagent-browser-harness":"sim-subagent-browser-harness"});
})();




/* === Native Bilingual (中文 | EN) Zero-Reload Engine & Interview Pitch Cards === */
const infraPillarMetaEn = {
  hardware: {
    shortName: "Hardware",
    navLabel: "01 Hardware",
    title: "Architecture & Interconnect Fabric",
    label: "01 · Architecture & Interconnect Fabric",
    tagline: "CPU/Cache/NUMA · HBM3e/CXL · GPU/TPU/NPU · PCIe/NVMe · NVLink/RDMA Pods",
    desc: "Physical silicon, memory hierarchy, systolic/SIMT accelerators, flash media WAF, and lossless optical/liquid-cooled supernodes.",
    groups: [
      ["H1", "Compute Silicon, Cache Coherency & HBM/CXL Memory Wall"],
      ["H2", "GPU SIMT, TPU Systolic Arrays & Roofline Bounds"],
      ["H3", "Intra-Node PCIe Switch Topology & NVMe Flash Media"],
      ["H4", "NVLink Supernodes, Lossless RDMA Fat-Trees & Liquid Cooling"]
    ]
  },
  systems: {
    shortName: "OS & Net",
    navLabel: "02 OS & Net",
    title: "OS Kernel & Networking Stack",
    label: "02 · OS Kernel & Networking Stack",
    tagline: "CFS & cgroups · Virtual Memory OOM · Locks & Pools · TCP/epoll/io_uring · eBPF",
    desc: "Operating system scheduling, virtual memory accounting, concurrency backpressure, async ring I/O, eBPF dataplanes, and partial failure primitives.",
    groups: [
      ["S1", "Process Scheduling, cgroup Isolation & Virtual Memory OOM"],
      ["S2", "Concurrency Primitives, Lock Contention & Bounded Pools"],
      ["S3", "VPC Routing, TCP/epoll, io_uring & eBPF Dataplanes"],
      ["S4", "Distributed Timeouts, Retry Storms & Idempotency Contracts"]
    ]
  },
  data: {
    shortName: "Data·AI",
    navLabel: "03 Data · AI Data",
    title: "Storage, Databases & AI Data",
    label: "03 · Storage, Databases & AI Data",
    tagline: "Block/Object/LSM · Raft & Vector RRF + PB-Scale Dedup · Sequence Packing · Data Flywheel",
    desc: "Upper half covers durable storage, B+Tree/LSM engines, Raft consensus & HNSW hybrid search; lower half covers big-tech AI Data curation, packing, synthesis & Ray flywheels.",
    groups: [
      ["D1", "Block, File & Object Storage Durability & Recovery"],
      ["D2", "Transactional Engines, B+Tree/LSM Compaction & Columnar"],
      ["D3", "Raft Consensus, Cache Consistency, MQ & Vector Hybrid Search"],
      ["D4", "AI Data I: WARC Extraction, MinHash Dedup & Decontamination"],
      ["D5", "AI Data II: Lake Formats (Lance/Parquet), Annealing & BFD Packing"],
      ["D6", "AI Data III: Anti-Collapse Synthesis, Rejection Sampling & Flywheel"]
    ]
  },
  cloud: {
    shortName: "Cloud",
    navLabel: "04 Cloud-Native",
    title: "Cloud-Native & SRE Reliability",
    label: "04 · Cloud-Native & SRE Reliability",
    tagline: "Firecracker MicroVMs · Kubernetes Control Plane · GitOps · Zero-Trust IAM · Multi-Region SRE",
    desc: "Hardware-isolated microVMs, declarative Kubernetes reconciliation & CNI networking, serverless elasticity, workload identity, and SLO incident engineering.",
    groups: [
      ["N1", "Cloud Architecture, Firecracker MicroVMs & Container Isolation"],
      ["N2", "Kubernetes Control Plane, Topology Scheduling & Service Mesh"],
      ["N3", "Platform Engineering: Serverless, IaC, Zero-Trust IAM & Capacity"],
      ["N4", "SRE Observability, Error Budgets, Tail Tracing & Failover Drills"]
    ]
  },
  ai: {
    shortName: "AI & RL",
    navLabel: "05 AI & RL",
    title: "LLM Systems & RL Post-Training",
    label: "05 · LLM Systems & RL Post-Training",
    tagline: "Transformer/MLA · FlashAttention · 10k-GPU 3D Sharding & Goodput · PD Serving & GRPO",
    desc: "End-to-end scaling from attention kernels and FSDP/3D parallelism to 10k-GPU fault-tolerant Goodput, prefix-affinity serving gateways, and PPO/DPO/GRPO systems.",
    groups: [
      ["M1", "Transformer Architecture, RoPE/MLA & Autograd Memory Ledger"],
      ["M2", "IO-Aware FlashAttention, Tensor Parallelism & Kernel Profiling"],
      ["M3", "10k-GPU Sharding, Collectives & Fault-Tolerant Goodput"],
      ["M4", "GPU Gang Scheduling, KV Cache Engines & Prefix-Affinity Gateways"],
      ["M5", "RL Post-Training Systems (PPO / DPO / GRPO & Verifier Sandboxes)"]
    ]
  },
  agent: {
    shortName: "Agents",
    navLabel: "06 Agent Systems",
    title: "Agent Systems & Runtime Harness",
    label: "06 · Agent Systems & Runtime Harness",
    tagline: "Bounded Loops · Dual Meta-Tool Gateways · 3-Zone Prefix Compaction · Subagents & Evals",
    desc: "Production agent harnesses: state-machine loops, cache-preserving tool gateways, paired context compaction, narrow-contract worktree subagents, and four-tuple evals.",
    groups: [
      ["G1", "Execution Loop, Streaming State Machines & Completion Gates"],
      ["G2", "MCP Lifecycle, Dual Tool Gateways, Intent Binding & Sandboxes"],
      ["G3", "Three-Zone Prefix Caching, Paired Compaction & Verifiable RAG"],
      ["G4", "Durable Checkpoints, Narrow-Contract Subagents & Browser Harness"],
      ["G5", "Trajectory Tracing, Four-Tuple Evals & Production Readiness"]
    ]
  }
};

function getInfraLang() {
  try {
    const params = new URLSearchParams(location.search);
    const q = params.get("lang");
    if (q === "en" || q === "zh") {
      try { localStorage.setItem("infraguide-lang", q); } catch {}
      return q;
    }
    const saved = localStorage.getItem("infraguide-lang");
    if (saved === "en" || saved === "zh") return saved;
  } catch {}
  return "zh";
}

function setInfraLang(nextLang) {
  const lang = nextLang === "en" ? "en" : "zh";
  try { localStorage.setItem("infraguide-lang", lang); } catch {}
  try {
    const url = new URL(location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
  } catch {}
  if (lang === "en" && !(typeof infraEnglishEditions === "object" && infraEnglishEditions)) {
    applyInfraLanguage("en");
    ensureEnglishEditionsLoaded(() => {
      if (getInfraLang() !== "en") return;
      const art = document.querySelector(".doc-layout .article");
      if (art) initChapterInterviewPitchCard(art, comfortAbort?.signal);
      applyInfraLanguage("en");
    });
    return;
  }
  applyInfraLanguage(lang);
}

function ensureHeaderLangSwitch() {
  if (typeof document.createElement !== "function") return;
  const searchBtn = document.getElementById("search-open");
  const host = searchBtn?.parentElement || document.querySelector(".top-actions, header .topbar-inner, header");
  if (!host) return;
  let sw = document.querySelector(".infra-lang-switch");
  if (!sw) {
    sw = document.createElement("div");
    sw.className = "infra-lang-switch";
    sw.setAttribute("role", "group");
    sw.setAttribute("aria-label", "Language Switch / 语言切换");
    sw.innerHTML = "<button type=\"button\" class=\"infra-lang-btn\" data-set-lang=\"zh\">中文</button><button type=\"button\" class=\"infra-lang-btn\" data-set-lang=\"en\">EN</button>";
    if (searchBtn) searchBtn.before(sw);
    else host.prepend(sw);
  }
  if (!sw.dataset.langBound) {
    sw.dataset.langBound = "1";
    sw.addEventListener("click", e => {
      const btn = e.target.closest("[data-set-lang]");
      if (!btn) return;
      setInfraLang(btn.dataset.setLang);
    });
  }
  const cur = getInfraLang();
  sw.querySelectorAll("[data-set-lang]").forEach(b => {
    const active = b.dataset.setLang === cur;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
}

function rememberZhText(el) {
  if (!el) return "";
  if (el.dataset.zhText === undefined) el.dataset.zhText = el.textContent || "";
  return el.dataset.zhText;
}
function rememberZhHTML(el) {
  if (!el) return "";
  if (el.dataset.zhHtml === undefined) el.dataset.zhHtml = el.innerHTML || "";
  return el.dataset.zhHtml;
}

const infraModuleMetaEn = {
  'foundation': ['OS Kernel, Processes, Virtual Memory & Concurrency', 'Master Linux CFS bandwidth quotas, demand paging, cgroup OOM ledgers, mutex contention, and bounded worker pools.'],
  'network': ['VPC Boundaries, TCP/epoll, io_uring & eBPF Data Planes', 'Trace packets from DNS and TLS handshakes through Linux socket queues, shared-ring async I/O, and eBPF Sockmap bypass.'],
  'cloud-data': ['Durable Storage, B+Tree/LSM Engines, Consensus & Vector Search', 'Connect NVMe media and atomic manifests to MVCC row locks, Raft majority quorums, cache leases, and DiskANN hybrid retrieval.'],
  'compute': ['Cloud Virtualization, Containers & Firecracker MicroVMs', 'Compare KVM hardware virtualization, shared-kernel namespaces/cgroups, and <5ms CoW memory-snapshot microVMs.'],
  'native': ['Kubernetes Declarative Control Plane, Scheduling & Networking', 'Walk etcd watch loops, multi-dimensional Pod bin-packing, CNI packet return paths, CSI volumes, and HPA stabilization.'],
  'serverless': ['Event-Driven Serverless Runtimes & Transactional Messaging', 'Balance scale-to-zero cold starts against transactional outboxes, visibility leases, and idempotent consumer deduplication.'],
  'cloud-delivery': ['Artifact Promotion, Terraform State Locks & GitOps Reconciliation', 'Eliminate configuration drift with immutable digests, remote state leases, and continuous controller convergence.'],
  'cloud-security': ['Zero-Trust Identity, Short-Lived OIDC Credentials & RBAC', 'Replace static secrets with workload-attested tokens, explicit policy boundaries, and auditable admission gates.'],
  'cloud-capacity': ['Little\'s Law Capacity Planning, Queue Backpressure & Multi-AZ Sizing', 'Size replica headroom for N-1 zone loss, bound cold-start queue backlog, and shed excess load before cascading timeouts.'],
  'sre': ['Multi-Window SLO Burn Rates, Distributed Tracing & Incident Recovery', 'Quantify monthly error budgets, correlate tail-latency critical paths, and execute 15-minute rollback playbooks.'],
  'model-foundations': ['Transformer Math, GPU Warp Hierarchy, Roofline & FlashAttention', 'Derive exact tensor shapes, RoPE/SwiGLU blocks, HBM vs SRAM arithmetic intensity, and tiled online-softmax kernels.'],
  'training': ['10,000-GPU Distributed Training, 3D Parallelism, AI Data & Goodput', 'Account every byte of the 16Ψ AdamW ledger across DDP, FSDP/ZeRO-3, NVLink TP, BFD sequence packing, and async checkpoints.'],
  'platform': ['GPU Cluster Scheduling, Paged KV Serving, Gateways & RL Post-Training', 'Unify gang-scheduled training queues, PagedAttention/MLA serving, prefix-aware routing, speculative decoding, and GRPO rollouts.'],
  'agent': ['Production Agent Runtimes, Dual-Gateway MCP, Sandboxes & Context', 'Engineer headless state machines, prefix-safe tool gateways, zero-trust microVM sandboxes, paired compaction, and crash recovery.'],
  'practice': ['End-to-End Full-Stack Capstone Labs & Production Readiness Gates', 'Validate cross-layer invariants under fault injection across Cloud networking, GPU serving pools, and auditable Agent workflows.']
};




let homeRequestHopsEn, fullStackAtlasFloorsEn, fullStackAtlasBlocksEn, decisionTreesEnData, liveCalcEnSpecs, trackSubwayMapsEn, syncSidebarEnglish;
let _enUiApi = null, _enUiLoading = null;
function getEnUiApi() {
  if (_enUiApi) return _enUiApi;
  if (typeof globalThis.__infraBuildEnUi !== "function") return null;
  _enUiApi = globalThis.__infraBuildEnUi({
    escapeHTML, hostedPath, documentPathname, canonicalChapterFromPath,
    getChapterEnBrief,
    articleById: typeof articleById === "function" ? articleById : undefined,
    chapterToPillarMap, moduleToPillarMap, infraSixPillars,
    infraPillarMetaEn, infraModuleMetaEn,
    getInfraLang, setInfraLang, ensureHeaderLangSwitch,
    rememberZhText, rememberZhHTML, formatLectureInline,
    closeGlossaryPopover, ensureEnglishEditionsLoaded,
    syncSixLayerContinuationLabel,
    initSystemInteractive: typeof initSystemInteractive === "function" ? initSystemInteractive : undefined,
    sinusoidalPositionDemoHTML: typeof sinusoidalPositionDemoHTML === "function" ? sinusoidalPositionDemoHTML : undefined
  });
  ({
    homeRequestHopsEn, fullStackAtlasFloorsEn, fullStackAtlasBlocksEn,
    decisionTreesEnData, liveCalcEnSpecs, trackSubwayMapsEn, syncSidebarEnglish
  } = _enUiApi);
  return _enUiApi;
}
function ensureEnglishUiLoaded(cb) {
  const ready = getEnUiApi();
  if (ready) { cb?.(ready); return; }
  if (typeof document.createElement !== "function" || !document.head) return;
  if (!_enUiLoading) {
    _enUiLoading = new Promise(resolve => {
      const s = document.createElement("script");
      const uiH = typeof infraChapterPackManifest === "object" && infraChapterPackManifest?.enUiHash;
      s.src = hostedPath("/i18n-en-ui.js") + (uiH ? "?v=" + uiH : "");
      s.async = true;
      s.onload = () => resolve(Boolean(getEnUiApi()));
      s.onerror = () => { _enUiLoading = null; resolve(false); };
      document.head.appendChild(s);
    });
  }
  _enUiLoading.then(() => { const api = getEnUiApi(); if (api) cb?.(api); });
}
function applyInfraLanguage(lang) {
  if (typeof document.createElement !== "function") return;
  const isEn = lang === "en";
  document.documentElement.dataset.infraLang = lang;
  document.documentElement.lang = isEn ? "en" : "zh-CN";
  const api = getEnUiApi();
  if (api) { api.applyInfraLanguage(lang); return; }
  if (!isEn) {
    delete document.documentElement.dataset.enViewMode;
    ensureHeaderLangSwitch();
    syncSixLayerContinuationLabel("zh");
    return;
  }
  ensureHeaderLangSwitch();
  syncSixLayerContinuationLabel("en");
  ensureEnglishUiLoaded(loaded => {
    if (getInfraLang() === "en") loaded.applyInfraLanguage("en");
  });
}

function initChapterInterviewPitchCard(article, signal) {
  if (!article || typeof document.createElement !== "function") return;
  const chId = canonicalChapterFromPath(documentPathname());
  const ed = chId ? ((typeof infraEnglishEditions === "object" && infraEnglishEditions && infraEnglishEditions[chId]) || globalThis.__infraChapterEnPitches?.[chId] || null) : null;
  if (!ed || !ed.interviewPitchEn?.pitchEn || article.querySelector(".en-interview-card")) return;

  const card = document.createElement("details");
  card.className = "en-interview-card";
  if (getInfraLang() === "en") card.open = true;

  const termsHTML = (ed.termsEn || []).map(([zhT, enT, defT]) =>
    "<div class=\"eic-term-item\"><div class=\"eic-term-pair\"><span class=\"eic-term-en\">" + escapeHTML(enT) + "</span><span class=\"eic-term-zh\">" + escapeHTML(zhT) + "</span></div><p class=\"eic-term-def\">" + escapeHTML(defT) + "</p></div>"
  ).join("");

  card.innerHTML =
    "<summary><span class=\"eic-sum-left\"><span class=\"eic-pill\">BILINGUAL · INTERVIEW PITCH</span><span>🎤 中英核心术语对照 &amp; System Design 英文面试表达卡</span></span><span class=\"eic-toggle-hint\">展开 60 秒英文面试回答 ▾</span></summary>" +
    "<div class=\"eic-body\">" +
    "<div class=\"eic-pitch-box\">" +
    "<p class=\"eic-q\">Q: " + escapeHTML(ed.interviewPitchEn.questionEn || ("How would you architect and reason about " + ed.titleEn + "?")) + "</p>" +
    "<p class=\"eic-pitch\">\"" + escapeHTML(ed.interviewPitchEn.pitchEn) + "\"</p>" +
    (ed.interviewPitchEn.pitfallsEn ? "<p class=\"eic-pitfall\"><strong>⚠️ Follow-Up Trap &amp; Defense:</strong> " + escapeHTML(ed.interviewPitchEn.pitfallsEn) + "</p>" : "") +
    "<div class=\"eic-actions\">" +
    "<button type=\"button\" class=\"eic-act-btn\" data-eic-copy>📋 Copy English Pitch</button>" +
    "<button type=\"button\" class=\"eic-act-btn\" data-eic-speak>🔊 Listen (en-US)</button>" +
    "<button type=\"button\" class=\"eic-act-btn\" data-eic-full-en>🌐 Switch Page to Full EN View</button>" +
    "</div></div>" +
    (termsHTML ? "<div class=\"eic-terms-grid\">" + termsHTML + "</div>" : "") +
    "</div>";

  card.querySelector("[data-eic-copy]")?.addEventListener("click", e => {
    const btn = e.currentTarget;
    navigator.clipboard?.writeText(ed.interviewPitchEn.pitchEn);
    btn.textContent = "✅ Copied!";
    setTimeout(() => { btn.textContent = "📋 Copy English Pitch"; }, 1600);
  }, { signal });

  card.querySelector("[data-eic-speak]")?.addEventListener("click", e => {
    const btn = e.currentTarget;
    if (typeof SpeechSynthesisUtterance !== "function" || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(ed.interviewPitchEn.pitchEn);
      u.lang = "en-US";
      u.rate = 1.02;
      u.onend = () => { btn.textContent = "🔊 Listen (en-US)"; };
      btn.textContent = "⏹ Speaking...";
      window.speechSynthesis.speak(u);
    } catch {}
  }, { signal });

  card.querySelector("[data-eic-full-en]")?.addEventListener("click", () => {
    setInfraLang(getInfraLang() === "en" ? "zh" : "en");
  }, { signal });

  const lead = article.querySelector(".chapter-human-lead") || article.querySelector("h1");
  if (lead?.after) lead.after(card);
  signal?.addEventListener("abort", () => card.remove(), { once: true });
}

let _enEditionsLoading = null;
function ensureEnglishEditionsLoaded(cb) {
  if (typeof infraEnglishEditions === "object" && infraEnglishEditions) { cb?.(); return; }
  if (globalThis.infraEnglishEditions && typeof globalThis.infraEnglishEditions === "object") {
    try { infraEnglishEditions = globalThis.infraEnglishEditions; } catch {}
    cb?.();
    return;
  }
  if (typeof document.createElement !== "function" || !document.head) return;
  if (!_enEditionsLoading) {
    _enEditionsLoading = new Promise(resolve => {
      const s = document.createElement("script");
      const enH = typeof infraChapterPackManifest === "object" && infraChapterPackManifest?.enHash;
      s.src = hostedPath("/i18n-en-editions.js") + (enH ? "?v=" + enH : "");
      s.async = true;
      s.onload = () => {
        if (globalThis.infraEnglishEditions) {
          try { infraEnglishEditions = globalThis.infraEnglishEditions; } catch {}
        }
        resolve(true);
      };
      s.onerror = () => { _enEditionsLoading = null; resolve(false); };
      document.head.appendChild(s);
    });
  }
  _enEditionsLoading.then(() => cb?.());
}

function syncSixLayerContinuationLabel(lang) {
  const seqLbl = document.querySelector(".reading-sequence-label");
  if (!seqLbl) return;
  const curId = canonicalChapterFromPath(documentPathname());
  const pId = curId ? chapterToPillarMap.get(curId) : null;
  const pZh = pId ? infraSixPillars.find(p => p.id === pId) : null;
  const pEn = pId ? infraPillarMetaEn[pId] : null;
  if (!pZh || !pEn) return;
  if (lang === "en") {
    seqLbl.textContent = "Continue in Full-Stack Layer · " + pEn.title;
  } else {
    seqLbl.textContent = "按六层全栈主线连续精读 · " + pZh.code + " " + pZh.label;
  }
}

function initBilingualEngine(article, signal) {
  if (typeof document.createElement !== "function") return;
  ensureHeaderLangSwitch();
  const curLang = getInfraLang();
  syncSixLayerContinuationLabel(curLang);
  if (curLang === "en") {
    applyInfraLanguage("en");
    ensureEnglishEditionsLoaded(() => {
      if (signal?.aborted || getInfraLang() !== "en") return;
      if (article) initChapterInterviewPitchCard(article, signal);
      applyInfraLanguage("en");
      setTimeout(() => { if (!signal?.aborted && getInfraLang() === "en") applyInfraLanguage("en"); }, 0);
    });
  } else {
    if (article) initChapterInterviewPitchCard(article, signal);
    applyInfraLanguage("zh");
  }
}

function initReadingComfort(){
 if(typeof document.createElement!=='function')return; // Static rendering has no browser DOM.
 comfortAbort?.abort();
 initSixPillarHeaderNav();
 syncSixPillarHeaderActive();
 initSearchGlossaryHook();
 initBackToTopButton();
 const article=document.querySelector('.doc-layout .article'),root=document.documentElement;
 const preference=readStore('infraguide-reading',{large:false,focus:false});
 root.classList.toggle('reading-large',!!article&&preference.large===true);
 root.classList.toggle('reading-focus',!!article&&preference.focus===true);
 if(!article){
  root.classList.remove('reading-controls-ready');
  initCollectionWorkbench();
  initCodeBlockPolish(document.getElementById('app'));
  return;
 }
 const pendingChId=canonicalChapterFromPath(documentPathname());
 if(pendingChId&&!globalThis.__infraLoadedChapterPacks?.[pendingChId]&&!Array.isArray(typeof fullSectionRewrites==='object'&&fullSectionRewrites?.[pendingChId])&&!globalThis.__infraFailedChapterPacks?.[pendingChId]){
  root.classList.add('reading-controls-ready');
  ensureChapterPackLoaded(pendingChId,()=>initReadingComfort());
  return;
 }
 collectionAbort?.abort();
 comfortAbort=new AbortController();
 const signal=comfortAbort.signal;
 // The sticky toolbar replaces the repeated inline mobile contents only when it works.
 root.classList.add('reading-controls-ready');
 const toolbar=article.querySelector('.reading-toolbar');
 ensureToolbarLeftGroup(toolbar);
 initReadingConceptReturn(article,toolbar);
 initReadingGateReturn(toolbar);
 initChapterCompanionTools(article,toolbar,signal);
 const buttons={large:toolbar.querySelector('[data-reader-large]'),focus:toolbar.querySelector('[data-reader-focus]')};
 function sync(){
  buttons.large.setAttribute('aria-pressed',root.classList.contains('reading-large'));
  buttons.large.title=root.classList.contains('reading-large')?'当前大字，点击恢复标准字号':'当前标准字号，点击放大';
  buttons.focus.setAttribute('aria-pressed',root.classList.contains('reading-focus'));
  buttons.focus.textContent=root.classList.contains('reading-focus')?'退出专注':'专注阅读';
 }
 sync();
 function change(key){
  root.classList.add('reading-reflow');
  const line=toolbar.getBoundingClientRect().bottom+12;
  const anchor=[...article.querySelectorAll('h1,h2,h3,p,.table-wrap,figure,.code-block')].find(el=>!el.closest('details:not([open])')&&el.getClientRects().length&&el.getBoundingClientRect().bottom>line);
  const before=anchor?.getBoundingClientRect().top;
  root.classList.toggle('reading-'+key);
  writeStore('infraguide-reading',{large:root.classList.contains('reading-large'),focus:root.classList.contains('reading-focus')});
  sync();
  if(anchor)window.scrollTo({top:window.scrollY+anchor.getBoundingClientRect().top-before,behavior:'instant'});
  root.classList.remove('reading-reflow');
  updateCurrent();
 }
 buttons.large.addEventListener('click',()=>change('large'),{signal});
 buttons.focus.addEventListener('click',()=>change('focus'),{signal});

 initUnifiedBookChapter(article,toolbar,signal);

 const navLinks=[...document.querySelectorAll('.toc a')];
 const desktopTargets=new Map(navLinks.filter(link=>link.dataset.toc).map(link=>[link.dataset.toc,link]));
 // The static track entry carries the same outline without any request query.
 if(article.querySelector(':scope > .track-entry-overview')){
  const current=location.pathname+location.search;
  for(const [id,link] of desktopTargets)link.setAttribute('href',current+'#'+encodeURIComponent(id));
 }
 const sections=[...article.querySelectorAll('.concept-path[id],.article-section[id],.knowledge-point[id],.knowledge-examples[id],.field-concept-map[id],.chapter-lab-links[id],.article-section h3[id],.article-section h4[id]')].filter(el=>el.matches('h3,h4')?(!el.closest('.section-lab-drawer')&&(desktopTargets.has(el.id)||!el.closest('details'))):(!el.closest('.module-reference-drawer')&&el.querySelector('h2,summary')));
 // Authored details can have public fragments without adding entries to the outline.
 const optionalDetails=[...article.querySelectorAll('.article-section[id] details:not(.article-case)')]
  .filter(detail=>detail.id||detail.querySelector('h3,h4,[id]'))
  .map(detail=>({detail,section:detail.closest('.article-section[id]'),summary:detail.querySelector(':scope > summary')}));
 const directory=document.createElement('dialog');
 directory.className='reader-dialog reader-directory';
 directory.setAttribute('aria-labelledby','reader-directory-title');
 directory.innerHTML='<div class="reader-dialog-head"><h2 id="reader-directory-title">本页目录</h2><button type="button" data-reader-close aria-label="关闭目录">关闭 <span aria-hidden="true">×</span></button></div><nav class="reader-directory-links" aria-label="本页知识点"></nav>';
 const directoryNav=directory.querySelector('nav');
 const directoryCaseLinks=[];
 for(const section of sections){
  const link=document.createElement('a');
  const desktopTarget=desktopTargets.get(section.id);
  link.href=desktopTarget?.getAttribute('href')||location.pathname+location.search+'#'+section.id;
  const heading=section.matches('h3,h4')?section:section.querySelector('h2,summary');
  const outlineLabel=section.id==='concept-path'||section.matches('.chapter-lab-links,.applied-exercise,.references');
  link.textContent=(outlineLabel?desktopTarget||heading:heading).textContent.trim().replace(/^(\d{2})(?=\D)/,'$1 · ');
  link.dataset.readerTarget=section.id;
  if(section.matches('h3,h4'))link.classList.add('reader-subheading-'+section.tagName.slice(1));
  const caseBody=section.closest('details.article-case');
  if(caseBody){
   link.hidden=!caseBody.open;
   directoryCaseLinks.push({link,caseBody});
  }
  link.addEventListener('click',event=>{event.preventDefault();closeModal(directory);history.pushState(null,'',link.getAttribute('href'));
   // A directory target may live inside the optional practice/further-reading block.
   // pushState does not fire hashchange, so reveal it before attempting to scroll.
   for(let parent=section;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
   const child=section.querySelector(':scope > details.article-case');if(child)child.open=true;
   section.scrollIntoView({behavior:'instant',block:'start'});section.setAttribute('tabindex','-1');section.focus({preventScroll:true});updateCurrent();},{signal});
  directoryNav.appendChild(link);
 }
 // Prerequisite pages without numbered sections still have the top-level map.
 if(!sections.length){const link=document.createElement('a');link.href=location.pathname+location.search+'#main';link.textContent=article.querySelector('h1').textContent;link.onclick=()=>closeModal(directory);directoryNav.appendChild(link);}
 polishArticleBreadcrumb(article);
 const sidebar=document.querySelector('.sidebar');
 let chapters;
 if(sidebar){
  initSixPillarSidebar(sidebar,signal);
  const overview=sidebar.querySelector('[data-track-overview]')?.cloneNode(true);
  if(overview){
   overview.classList.remove('side-home');
   overview.addEventListener('click',()=>closeModal(directory),{signal});
   directoryNav.prepend(overview);
  }
  chapters=document.createElement('details');chapters.className='reader-chapters';
  const summary=document.createElement('summary');summary.textContent='切换六层系统领域与章节';chapters.appendChild(summary);
  const chapterList=document.createElement('div');chapterList.className='reader-chapter-list';
  for(const group of sidebar.querySelectorAll('details'))chapterList.appendChild(group.cloneNode(true));
  chapters.appendChild(chapterList);directoryNav.before(chapters);
  const currentChapter=chapterList.querySelector('[aria-current="page"]');
  chapters.addEventListener('toggle',()=>{
   if(!chapters.open||!currentChapter)return;
   const item=currentChapter.getBoundingClientRect();
   const top=summary.getBoundingClientRect().bottom,bottom=chapters.getBoundingClientRect().bottom;
   if(item.top<top||item.bottom>bottom)chapters.scrollTop+=(item.top+item.bottom-top-bottom)/2;
  },{signal});
 }
 document.body.appendChild(directory);
 toolbar.querySelector('[data-reader-contents]').addEventListener('click',openDirectory,{signal});

 function openDirectory(){
  updateCurrent();
  if(chapters)chapters.open=false;
  document.body.classList.add('reader-modal-open');
  directory.showModal();
  const current=directoryNav.querySelector('[aria-current="location"]:not([hidden])');
  if(!current)return;
  const item=current.getBoundingClientRect();
  const frame=directoryNav.getBoundingClientRect();
  if(item.top<frame.top||item.bottom>frame.bottom){
   directoryNav.scrollTop+=(item.top+item.bottom-frame.top-frame.bottom)/2;
  }
  current.focus({preventScroll:true});
 }
 function unlockModal(){if(!document.querySelector('dialog.reader-dialog[open]'))document.body.classList.remove('reader-modal-open');}
 function closeModal(dialog){dialog.close();unlockModal();}
 for(const dialog of [directory]){
  dialog.querySelector('[data-reader-close]').addEventListener('click',()=>closeModal(dialog),{signal});
  dialog.addEventListener('close',unlockModal,{signal});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const box=dialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)closeModal(dialog);}},{signal});
 }
 signal.addEventListener('abort',()=>{directory.close();directory.remove();unlockModal();},{once:true});

 function linkTarget(link){const url=new URL(link.href,location.href),section=url.searchParams.get('section'),id=url.hash?decodeURIComponent(url.hash.slice(1)):section?(/^\d+$/.test(section)?'section-'+section:section):'';if(url.pathname!==location.pathname&&!article.contains(document.getElementById(id)))return '';return id;}
 const targets=new Map(navLinks.map(link=>[link,linkTarget(link)]));
 initChapterCompass(article,toolbar,signal);
 initTrackEntryCockpit(article,signal);
 initLectureEnhancements(article,signal);
 initCodeBlockPolish(article);
 initInlineGlossary(article,signal);
 initReaderKeyboardShortcuts(article,signal);
 initReadableArticleFlow(article,toolbar,signal);
 initBilingualEngine(article,signal);

 // Enrich right-hand TOC & mobile directory with interactive highlights, and auto-open closed <details> on any #anchor click
 const tocContainer=document.querySelector('.toc');
 const extraTocNodes=[];
 if(tocContainer&&article.dataset.unifiedBook==='1'){
  const tailLink=tocContainer.querySelector('a[href$="#concept-path"], a[href$="#chapter-experiments"], a[href$="#transfer-practice"], a[href$="#self-check"], a[href$="#references"]');
  const extras=[
   ['chapter-sandbox','🎛️ 交互机制沙盒'],
   ['chapter-mental-math','🧮 算笔明白账'],
   ['chapter-video-lesson','🎬 3 分钟配音动画'],
   ['chapter-scenario-quiz','🧪 实战情境小测']
  ];
  for(const [id,label] of extras){
   const el=document.getElementById(id);
   if(!el)continue;
   const a=document.createElement('a');
   a.className='toc-extra-item';
   a.href=location.pathname+location.search+'#'+id;
   a.textContent=label;
   if(tailLink?.before)tailLink.before(a);
   else tocContainer.appendChild(a);
   extraTocNodes.push(a);
  }
 }
 signal.addEventListener('abort',()=>extraTocNodes.forEach(n=>n.remove()),{once:true});

 const interceptInPageAnchor=e=>{
  const a=e.target?.closest?.('a[href*="#"]');
  if(!a||a.hasAttribute('download'))return;
  let url;
  try{url=new URL(a.href,location.href);}catch{return;}
  if(url.pathname!==location.pathname||!url.hash)return;
  const id=decodeURIComponent(url.hash.slice(1));
  const targetEl=id&&document.getElementById(id);
  if(targetEl&&article.contains(targetEl)){
   e.preventDefault();
   revealAndScrollToTarget(targetEl,a.getAttribute('href'));
  }
 };
 tocContainer?.addEventListener('click',interceptInPageAnchor,{signal});
 article.addEventListener('click',interceptInPageAnchor,{signal});
 if(location.hash){
  const initId=decodeURIComponent(location.hash.slice(1));
  const initTarget=initId&&document.getElementById(initId);
  if(initTarget&&article.contains(initTarget)&&initTarget.closest('details:not([open])')){
   revealAndScrollToTarget(initTarget,null);
  }
 }
 const updateProgress=initReadingProgress(article,toolbar,signal);
 const rememberPosition=initReadingResume(toolbar,sections,signal);
 const directoryLinks=[...directoryNav.querySelectorAll('[data-reader-target]')];
 let queued=false,lastActive='';
 function updateCurrent(recalcProgress=false){
  queued=false;
  const edge=toolbar.getBoundingClientRect().bottom+48;
  const visibleSections=sections.filter(s=>!s.closest('details:not([open])')&&s.getClientRects().length);
  let active=visibleSections[0]?.id||sections[0]?.id||'';
  for(const section of visibleSections){if(section.getBoundingClientRect().top<=edge)active=section.id;else break;}
  const optional=optionalDetails.find(({detail,summary})=>!detail.closest('details:not([open])')&&detail.getClientRects().length&&
   (summary||detail).getBoundingClientRect().bottom<=edge&&detail.getBoundingClientRect().bottom>edge);
  if(optional)active=optional.section.id;
  for(const {link,caseBody} of directoryCaseLinks)link.hidden=!caseBody.open;
  updateProgress(recalcProgress);
  const mainSecs=sections.filter(s=>/^section-\d+$/.test(s.id));
  if(mainSecs.length){
   const passedIds=new Set();
   for(const s of mainSecs){if(s.getClientRects().length&&s.getBoundingClientRect().top<=edge+120)passedIds.add(s.id);}
   const tocBox=document.querySelector('.toc');
   if(tocBox){
    let badge=tocBox.querySelector('.toc-read-meter');
    if(!badge){
     badge=document.createElement('div');
     badge.className='toc-read-meter';
     const h=tocBox.querySelector('h2, .toc-title, strong')||tocBox.firstElementChild;
     if(h?.after)h.after(badge);else tocBox.prepend(badge);
    }
    badge.textContent=(typeof getInfraLang==='function'&&getInfraLang()==='en')?('Read '+passedIds.size+' / '+mainSecs.length+' sections'):('本页已读 '+passedIds.size+' / '+mainSecs.length+' 节');
    badge.classList.toggle('is-complete',passedIds.size===mainSecs.length);
    for(const link of navLinks){
     const tid=targets.get(link);
     if(tid&&/^section-\d+$/.test(tid))link.classList.toggle('is-section-read',passedIds.has(tid));
    }
   }
   const lastSec=mainSecs[mainSecs.length-1];
   if(window.scrollY>180&&lastSec&&lastSec.getBoundingClientRect().bottom<=window.innerHeight+160){
    const chId=canonicalChapterFromPath(documentPathname());
    if(chId&&!article.dataset.autoMarkedRead){
     article.dataset.autoMarkedRead='1';
     const prog=readStore('cloudinfra-progress',{});
     if(prog&&typeof prog==='object'&&!prog[chId]){
      prog[chId]=true;
      writeStore('cloudinfra-progress',prog);
      if(sidebar)syncSidebarProgress(sidebar);
     }
    }
   }
  }
  if(active===lastActive)return;lastActive=active;
  if(window.scrollY>0)rememberPosition(active);
  for(const link of navLinks){
   const current=targets.get(link)===active;
   link.classList.toggle('active',current);
   if(!current){link.removeAttribute('aria-current');continue;}
   link.setAttribute('aria-current','location');
   const caseGroup=link.closest('.chapter-toc-case-details');
   if(caseGroup){
    caseGroup.open=true;
    const toc=caseGroup.closest('.toc'),frame=toc.getBoundingClientRect(),item=link.getBoundingClientRect();
    if(item.top<frame.top)toc.scrollTop+=item.top-frame.top;
    else if(item.bottom>frame.bottom)toc.scrollTop+=item.bottom-frame.bottom;
   }
  }
  for(const link of directoryLinks){if(link.dataset.readerTarget===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');}
 }
 function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>updateCurrent(false));}}
 window.addEventListener('scroll',schedule,{passive:true,signal});
 window.addEventListener('resize',schedule,{passive:true,signal});
 article.addEventListener('toggle',()=>requestAnimationFrame(()=>updateCurrent(true)),{capture:true,signal});
 schedule();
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
const searchCatalog={"url":"/reader-assets/search-catalog.98a67a831448.json","sha256":"98a67a8314483cffc32d5a78839f0819b3f5b0fdd9d161559f41a7e20b064d31"},searchSuggestions=[{"id":"article:cloud-overview","type":"article","titleText":"云计算架构：服务模型、资源与责任边界","desc":"服务已经启动，用户却仍可能访问失败。沿着一次查询请求，建立资源、数据、身份与可靠性的共同地图。","module":"compute","number":"C1.1","path":"/article/cloud-overview/"},{"id":"knowledge:mf-tensors","type":"knowledge","titleText":"Token、张量形状与预测目标","desc":"基础单位是有效预测目标。这里把模型处理文本的基本单位称为词元（token）。分词器（tokenizer）把文本变成编号；嵌入查表（Embedding）把编号变成向量；输出层为词表里的每个词元算出一个未归一化得分（logit）。输入长度、模型维度和词表大小分别影响不同的内存与计算。","module":"model-foundations","path":"/module/model-foundations/","anchor":"knowledge-mf-tensors"},{"id":"knowledge:tr-ddp","type":"knowledge","titleText":"DDP：副本一致与全局目标是两件检查","desc":"分布式数据并行（DDP）让每个工作进程持有模型副本，并在反向中对梯度做跨 rank 平均。它不替你切分输入，也不知道每个 rank 有多少有效目标。","module":"training","path":"/module/training/","anchor":"knowledge-tr-ddp"},{"id":"knowledge:sv-kv","type":"knowledge","titleText":"KV Cache：GQA 字节账、分块与增长","desc":"普通全注意力、各层相同 KV 头数且 K/V 维度相同的逻辑缓存量，可从层数、KV 头数、头维、位置数与字节数直接推导。使用 KV 头数，而非查询头数。","module":"platform","path":"/module/platform/","anchor":"knowledge-sv-kv"},{"id":"knowledge:ag-runtime","type":"knowledge","titleText":"运行时：任务、运行、步骤与效果身份","desc":"智能体（Agent）运行时执行“提出动作→检查权限和参数→安排执行→调用工具→保存回执→验收结果”的循环。模型输出是待解释的提议，执行器管理可信身份、状态、预算和实际动作。","module":"agent","path":"/module/agent/","anchor":"knowledge-ag-runtime"},{"id":"knowledge:ag-recovery","type":"knowledge","titleText":"持久执行：恢复、取消与效果回执","desc":"持久执行记录可恢复的决策与步骤结果。重放使用已经记录的结果继续推进；重新执行外部动作需要接收方幂等或查询协议。","module":"agent","path":"/module/agent/","anchor":"knowledge-ag-recovery"}],searchKnowledgeCount=96;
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
 $('#search-status').textContent='正在搜索相关内容…';
 $('#search-results').innerHTML='<p class="search-empty">正在查找匹配的章节、知识点和代码。</p>';
 try{
  await new Promise(resolve=>setTimeout(resolve,100));
  if(!current())return;
  const candidates=await loadSearchCandidates(query,current);
  if(current())renderSearch(latestSearchQuery,rankSiteSearch(latestSearchQuery,candidates),searchKnowledgeCount);
 }catch(error){
  if(!current())return;
  $('#search-status').textContent='搜索数据加载失败，可重试。';
  $('#search-results').innerHTML='<button type="button" class="btn secondary" data-search-retry>重试搜索</button>';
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
function applyTheme(dark){document.documentElement.classList.toggle('dark',dark);$('#theme').setAttribute('aria-label',dark?'切换浅色模式':'切换深色模式')}
applyTheme(readStore('cloudinfra-dark',false)===true);$('#theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark');applyTheme(dark);writeStore('cloudinfra-dark',dark)};
$('#mobile-menu').onclick=()=>{const open=$('.top-nav').classList.toggle('mobile-open');$('#mobile-menu').setAttribute('aria-expanded',open)};
listen(document,'click',e=>{const r=e.target.closest('[data-read]');if(r){progress[r.dataset.read]=!progress[r.dataset.read];const saved=writeStore('cloudinfra-progress',progress);r.classList.toggle('done',progress[r.dataset.read]);r.textContent=progress[r.dataset.read]?'✓ 已读 · 点击取消':'标记为已读';const a=articles.find(a=>a.id===r.dataset.read);$('.sidebar').outerHTML=sidebar(a.module,a.id);normalizeInternalLinks();toast(saved?(progress[a.id]?'已保存阅读进度':'已取消已读标记'):'本次进度已更新，浏览器存储不可用')}});
listen(document,'change',e=>{if(e.target.matches('[data-check]')){checks[e.target.dataset.check]=e.target.checked;if(!writeStore('cloudinfra-checks',checks))toast('浏览器存储不可用，勾选仅在本次会话保留')}});
$('.skip').onclick=e=>{e.preventDefault();$('#main')?.focus();$('#main')?.scrollIntoView()};
listen(document,'click',async e=>{const b=e.target.closest('[data-copy-code]');if(!b)return;const code=b.closest('.code-block').querySelector('code').textContent;try{await navigator.clipboard.writeText(code);b.textContent='已复制';toast('代码已复制');setTimeout(()=>b.textContent='复制代码',1800)}catch{toast('无法访问剪贴板，请选中代码复制')}});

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
