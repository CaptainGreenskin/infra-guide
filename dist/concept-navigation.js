/* Concept names for scanning a directory. Full article titles remain the page title. */
const conceptDirectoryTitles={
 'linux-resource':'进程、线程与资源',
 'virtual-memory-oom':'虚拟内存与 OOM',
 'concurrency-pools':'并发、锁与线程池',
 'distributed-systems':'超时、重试与幂等',
 'cloud-overview':'云计算架构与服务模型',
 'cloud-compute':'虚拟化与计算资源',
 'vpc-network':'DNS、路由与网络边界',
 'network-diagnosis':'网络诊断与请求时序',
 'tcp-event-loop':'TCP、I/O 与 epoll',
 'training-storage':'块、文件与对象存储',
 'database-index-locks':'SQL 索引、事务与锁',
 'cache-consistency':'缓存一致性与击穿',
 'storage-recovery':'存储版本、发布与恢复',
 'mysql-recovery':'MySQL 日志与恢复',
 'mysql-replication':'MySQL 复制与切换',
 'container-runtime':'容器、镜像与隔离',
 'kubernetes-basics':'Kubernetes 对象与控制面',
 'k8s-workloads':'工作负载与滚动更新',
 'scheduling-resources':'调度、亲和与拓扑',
 'k8s-networking':'Pod、Service 与容器网络',
 'k8s-storage':'PVC、持久卷与恢复',
 'config-secrets':'配置、密钥与生效过程',
 'k8s-autoscaling':'HPA 与节点容量',
 'control-plane-consensus':'etcd、多数派与恢复',
 'serverless-execution':'Serverless 与事件驱动',
 'message-delivery':'消息投递与确认',
 'delivery':'制品、发布与回退',
 'terraform-state':'Terraform 状态与漂移',
 'gitops-reconciliation':'GitOps 与持续调谐',
 'iam-security':'身份、授权与最小权限',
 'elasticity':'容量、排队与弹性',
 'slo':'SLI、SLO 与错误预算',
 'observability':'指标、日志与追踪',
 'incident':'故障诊断与时间线',
 'resilience':'RPO、RTO 与恢复工程',
 'transformer-model':'Transformer 整体结构',
 'tokenization-embedding':'Token、词表与 Embedding',
 'attention-mechanics':'Attention、QKV 与多头',
 'transformer-block':'FFN、残差与归一化',
 'position-encoding':'位置编码与 RoPE',
 'autograd-training':'损失、梯度与参数更新',
 'gpu-execution':'GPU 执行与存储层次',
 'roofline-model':'Roofline 与性能瓶颈',
 'flash-attention-io':'FlashAttention 与分块',
 'tensor-parallel-math':'张量并行与流水线并行',
 'operator-profiling':'算子实现与性能分析',
 'gpu-cluster':'云上训练的完整流程',
 'distributed-training':'DDP、FSDP 与并行策略',
 'gpu-memory':'训练显存与混合精度',
 'ddp-code':'DDP 程序与全局目标',
 'training-communication':'NCCL 与集合通信',
 'data-pipeline':'数据读取、分片与组批',
 'multinode-lab':'两机四卡 DDP 实战',
 'checkpoint-recovery':'检查点与训练恢复',
 'training-performance':'训练性能、扩展与成本',
 'training-platform':'训练作业与平台契约',
 'gpu-scheduling':'GPU 队列、配额与调度',
 'kubernetes-training':'Kubernetes 训练作业',
 'model-serving':'Prefill、Decode 与 KV Cache',
 'quantization-serving':'量化、打包与校准',
 'inference-performance':'TTFT、TPOT 与服务吞吐',
 'ai-lifecycle':'模型产物、评估与发布',
 'moe-routing':'MoE 路由与专家执行',
 'speculative-decoding':'推测解码与缓存回退',
 'rl-post-training':'强化后训练与四模型账本',
 'ppo-dpo-grpo':'PPO、DPO 与 GRPO 算法',
 'rl-rollout-engine':'训推共卡与采样调度',
 'rl-verifier-sandbox':'可验证奖励与判题沙箱',
 'io-uring-ebpf':"io_uring 异步 I/O 与 eBPF 数据面",
 'lsm-columnar-storage':"LSM-Tree 归并引擎与列式存储",
 'vector-hybrid-search':"向量检索引擎与多租户混合搜索",
 'firecracker-microvm':"安全微虚拟机与快照克隆隔离底座",
 'megascale-goodput':"万卡集群容错自愈与有效算力",
 'llm-gateway-routing':"多租户推理网关与前缀亲和路由",
 'tool-gateway-discovery':"工具动态发现双网关与读写栅栏",
 'context-cache-compaction':"上下文前缀缓存与成对压缩机制",
 'subagent-browser-harness':"多智能体窄契约与浏览器沙箱",
 'cpo-ocs-liquid-power':"硅光 CPO、OCS 光交换与百千瓦液冷",
 'sched-ext-hugepages':"sched_ext BPF 调度与大页内存架构",
 'serverless-wal-pageserver':"存算分离数据库与秒级分支克隆",
 'cilium-ebpf-cell-architecture':"无 Sidecar eBPF 网格与混洗单元容灾",
 'mla-dualpipe-kv-pool':"MLA 低秩潜注意力与跨机 KV 记忆池",
 'multimodal-computer-use-cascades':"多模态 GUI 操控与验证器模型级联",
 'cpu-cache-numa-cxl':"CPU 缓存一致性、NUMA 与内存墙",
 'tpu-npu-accelerators':"GPU、TPU 脉动阵列与 NPU 架构",
 'pcie-nvme-media':"PCIe 总线拓扑与 NVMe 闪存介质",
 'nvlink-rdma-fabric':"NVLink 超节点、RDMA 胖树与机房物理层",
 'ai-data-curation-dedup':"PB 级语料清洗、去重与评测防污染",
 'ai-data-mixing-packing':"数据湖格式、配比退火与装箱掩码",
 'ai-synthetic-data':"合成数据、防坍缩采样与拒绝采样",
 'ai-multimodal-flywheel':"异构流式预处理、多模态管线与数据飞轮",
 'agent-runtime':'Agent 组成与执行循环',
 'mcp-protocol':'MCP 工具协议与 SDK',
 'agent-security':'Agent 身份与权限',
 'agent-sandbox':'沙箱与执行隔离',
 'agent-recovery':'持久状态、幂等与恢复',
 'agent-memory':'上下文、状态与长期记忆',
 'agent-evaluation':'任务评估与产物验收',
 'durable-workflows':'持久工作流与接管',
 'agent-retrieval':'检索、证据与上下文',
 'agent-observability':'任务追踪与成本归因',
 'kairo-practice':'Kairo 接入与综合验收',
 'training-lab':'训练与恢复综合实战',
 'cloud-service-lab':'云服务发布与观测实战',
 'production-readiness':'跨领域系统设计实战'
};
const conceptDirectoryGroups={
 'transformer-model':'模型结构与计算',
 'gpu-execution':'GPU 与算子',
 'training-platform':'训练作业平台',
 'model-serving':'推理服务',
 'moe-routing':'专家模型与生成优化',
 'rl-post-training':'强化学习与推理后训练',
 'ai-data-curation-dedup':'AI Data 与大模型语料工程',
 'agent-runtime':'任务与工具',
 'agent-recovery':'状态、恢复与验收',
 'durable-workflows':'工作流、检索与观测',
 'kairo-practice':'Kairo 接入'
};
const trainingDirectoryGroupTitles=['训练状态与资源','分布式执行与数据供给','多机训练、恢复与性能'];
// Both course directories use the same subject names and group boundaries.
function courseDirectoryEntries(chapters){
 const groups=[];let current;
 for(const article of chapters){
  const title=conceptDirectoryGroups[article.id]||(article.module==='training'?trainingDirectoryGroupTitles[article.group]:'')||'';
  if(!current||current.module!==article.module||(title&&title!==current.title)){
   current={id:article.id,module:article.module,title,entries:[]};groups.push(current);
  }
  current.entries.push({article,label:chapterDirectoryTitle(article),fullTitle:article.title});
 }
 return groups;
}
// A section has one visible topic in the body and in both contents controls.
// Original authored titles still identify the source lesson; section URLs are stable.
const conceptSectionTitles={
 ...progressiveCloudSectionTitles,
 ...progressiveAiSectionTitles,
 ...progressiveAgentSectionTitles,
 'multinode-lab':['启动器、训练进程与通信组','设备、网络与共享存储','从单机到双机的启动流程','训练计数、检查点与恢复','失败定位与资源退出','CPU对照与真实模型迁移'],
 'training-lab':['完整训练状态与恢复边界','更新语义与恢复对照','两进程训练与新进程恢复实战','状态比较与运行日志','配置与优化器反例','恢复差异的定位方法','GPU、多机与集群验收'],
 'durable-workflows':['任务目标与步骤依赖','历史、检查点与事实复用','确定性重放与活动结果','工具提交与框架恢复','执行接管与代际安装','旧写隔离与业务去重','接管窗口与提交恢复','计划、审批与持久等待','工作流恢复与框架实战','工作流升级与历史保留'],
 'cloud-service-lab':['服务实例、探针与控制链','探针条件与容器重启','Service 请求与后端条件','模板修订、发布与回退','原生实验、源码与验收'],
 'cloud-overview':['云计算的基本对象','一次云上请求','运行职责、数据面与控制面','HTTP 状态与健康检查','Cloud、AI 与 Agent 的关系'],
 'transformer-model':['Transformer 整体结构','词元编号、嵌入与张量','矩阵乘法与线性层','解码器块：注意力与前馈网络','模型形状与参数账本','计算量与存储规模','训练与自回归生成','序列长度与注意力复杂度','标签对齐与因果验证'],
 'training-storage':['存储接口与读写路径',...progressiveCloudSectionTitles['training-storage'].slice(1)],
 'model-serving':['模型服务的对象与生成路径',...progressiveAiSectionTitles['model-serving'].slice(1)],
 'operator-profiling':['算子、类型与内存布局','稳定 Softmax 与数值参考','GPU 线程映射与树形归约','GEMM 访问、分块与同步','FLOP、字节与算术强度','预热、异步计时与测量边界','CPU 轨迹与 GPU 采集边界','CPU/CUDA 实现与数值验收','算子正确性与性能判据'],
 'production-readiness':['服务目标与任务契约','进程职责与持久记录','任务负载与执行槽预算','身份、来源与模型版本','效果提交与进程恢复','独立产物验收与评估集合','观测记录与执行边界','HTTP、模型与任务恢复实战'],
 'training-platform':['作业、worker、rank 与执行轮次','准入、启动与训练生命周期','任务契约与控制器协调','训练终态与不可变产物','失败分类、重试与取消','控制、执行与发布的交接','提交、等待与终态仲裁练习'],
 'agent-runtime':['Agent 的组成与职责','工具调用契约','执行循环与预算','错误分类与重试','任务状态与操作身份','任务完成与产物验证','Kairo 接入关系','HTTP 工具实战','流式工具调用'],
 'rl-post-training':['预训练、微调与强化目标差异','RLHF 四模型分工与数据流','36Ψ 静态显存账本核算','经验缓冲区张量契约','同策略新鲜度与陈旧边界','KL 散度位置与无偏估计','四模型账本与轨迹核对实战','轻量化推理强化演进路线'],
 'ppo-dpo-grpo':['策略梯度方差与优势基线','GAE 四步轨迹逐项手算','PPO 悲观概率比裁剪','DPO 闭式偏好对数比','GRPO 同题组采样去价值网','长度归一化偏差与工程修正','PPO 与 GRPO 数值核对实战','三大后训练算法选型表'],
 'rl-rollout-engine':['自回归采样耗时与长尾偏斜','训推分离与训推共卡权衡','共卡睡眠唤醒显存状态机','训练到推理内存态热重分片','前缀缓存共享与分段续写','异策略步差与重要性修正','长尾气泡率对比调度实战','后训练容量与经验池容错'],
 'rl-verifier-sandbox':['古德哈特定律与奖励黑客','可验证奖励双层判题契约','高并发无网判题沙箱池','多轮工具观测词元损失掩码','过程奖励与结果奖励取舍','强化训练四大健康监控信号','防作弊判题与掩码核对实战','AI 后训练与 Agent 全栈闭环'],
 'io-uring-ebpf':["阻塞系统调用墙与幽灵熔断页表税","epoll 就绪通知模型在存储文件上的失效边界","io_uring 共享双环队列与无锁内存序契约","注册缓冲区钉页、固定描述符与内核轮询线程","eBPF 字节码静态验证器与即时编译安全沙箱","XDP 驱动层早丢包与 sockmap 本机套接字拼接","确定性实验：复算双环批提交与套接字直连账本","锁页内存配额耗尽、轮询空转与容器特权边界"],
 'lsm-columnar-storage':["B+Tree 原地随机覆写与 LSM 顺序追加范式","分层归并策略、墓碑清理与写停顿背压控制","布隆过滤器位图剪枝与稀疏围栏指针加速","行存与列存物理布局：Parquet 行组与页切片","字典编码、游程压缩与块级极值谓词下推","向量化执行引擎与读写分离 HTAP 双存储桥接","确定性实验：复算布隆点查开销与列存扫描减负","海量小文件风暴、宽表内存膨胀与大值分离治理"],
 'vector-hybrid-search':["高维空间距离退化与精确全扫带宽墙","分层可导航小世界图与内存容量账本","倒排聚类乘积量化与非对称距离重排","多租户过滤饥饿陷阱与前置位图游走","词法稀疏与稠密语义倒数排名融合","不可变段增量摄取与墓碑归并回收","确定性实验：复算量化压缩比与混合检索","多租户吵闹邻居治理与分级隔离架构"],
 'firecracker-microvm':["共享内核容器边界与多租户逃逸风险","硬件虚拟化指令环与二维扩展页表","极简微虚机设备模型与百毫秒冷启动","写时复制内存快照与按需缺页克隆","克隆熵池碰撞隐患与随机数重播种","纵深防御围栏与容器运行时标准编排","确定性实验：复算快照提速与系统调用收敛","缺页风暴治理与高密超卖容量规划"],
 'megascale-goodput':["规模反比故障定律与有效算力账本","两阶段异步检查点与锁页内存双缓冲","集合通信黑匣子与慢节点在线定界","热备节点池顶替与通信域快速重配","静默数据损坏机理与轻量校验护栏","固定并行度顶替与弹性优化器重分片","确定性实验：复算万卡集群有效算力账本","万卡预训练全链路容错红线与演进趋势"],
 'llm-gateway-routing':["传统七层轮询失效与重算雪崩困局","负载有界前缀亲和与块哈希路由机制","预填充与解码分离架构下的网关协同","非对称加权令牌桶与预扣退补限流","流式首字超时重试与中途断连边界","跨地域多池健康熔断与分级削峰降级","确定性实验：复算前缀亲和与首字提速","多租户缓存盐值隔离与网关安全边界"],
 'tool-gateway-discovery':["百级工具全量注入引发的上下文与缓存雪崩","固定双元工具网关架构与前缀缓存零失效","混合工具索引与即时参数模式按需注入","只读并发扇出与可变写操作独占栅栏调度","结构化参数校验与可执行错误自愈提示","幂等键去重与风险分级人工审批拦截器","确定性实验：双元网关词元账本与三波次栅栏","凭据代理句柄隔离与零明文密钥注入机制"],
 'context-cache-compaction':["自回归前缀精确匹配与缓存折扣经济学","冻结区、温摘要区与热尾部三温区排布","超长工具输出落盘转储与首尾预览句柄","调用与结果成对原子切分防协议崩溃契约","高低水位线迟滞触发与分阶段滚动压缩","无损锚点账本：路径行号与退出码保真","确定性实验：三温区成对切分与落盘核对","百轮自治排障会话的上下文腐化治理体系"],
 'subagent-browser-harness':["全量历史克隆引发的词元爆炸与注意力污染","窄契约任务简报与反应式唤醒信箱机制","并行代码工作树隔离与双空回收守卫契约","多模态浏览器沙箱与单向分仓文件隔离","恶意网页间接提示词注入与不可信回包隔离","宿主带外遥测事实表与完工声明交叉核验","确定性实验：窄契约减负、双空守卫与反欺骗","支付与人机验证硬停机及原会话续跑闭环"],
 'cpu-cache-numa-cxl':["超标量乱序流水线与分支停顿","多级缓存金字塔与 64B 缓存行","MESI 一致性协议与伪共享风暴","硬件预取、TLB 大页与页表遍历","双路 NUMA 拓扑与跨插槽延迟账本","DDR5、HBM3e 与 CXL 内存墙分级","实战：复算伪共享与多级内存带宽账本","生产绑核隔离与分层内存选型准则"],
 'tpu-npu-accelerators':["冯·诺依曼取指税与专用加速演进","GPU SIMT 线程束与寄存器文件功耗","TPU 脉动阵列与邻居直传微架构","权重驻留、输出驻留与 85 倍访存折减","片上大容量暂存器与 DMA 双缓冲","NPU 异构计算核与静态图 XLA 编译","实战：复算脉动阵列访存折减与算力账本","动态稀疏算子退化与训推选型边界"],
 'pcie-nvme-media':["PCIe 分层协议与通道带宽预算","根复合体、PCIe Switch 与拓扑树","MMIO、BAR 窗口与 P2P DMA 直通","NVMe 多队列提交与门铃中断机制","NAND 闪存页写块擦物理不对称性","FTL 映射表、垃圾回收与写放大账本","实验验证：PCIe 跳数与闪存 WAF 推演","ZNS 顺序写、CXL 与生产存储排障"],
 'nvlink-rdma-fabric':["Scale-Up 与 Scale-Out 双层带宽阶差","NVLink 交换网与机柜铜缆超节点背板","RDMA 内核旁路与三层 Clos 胖树拓扑","轨道优化布线与 ECMP 哈希极化治理","RoCEv2 无损控制：ECN 门限与 PFC 反压","光模块链路预算、闪断率与铜缆距离墙","实验验证：胖树规模、水线与机柜功耗核算","126 kW 冷板液冷、母排供电与同步冲击"],
 'ai-data-curation-dedup':["Scaling Law 下的数据质量杠杆与脏语料代价","WARC 高保真正文抽取：数学公式与代码缩进保护","MinHash 与 LSH 局部敏感分桶去重原理","分布式连通分量归并：百亿文档跨分片去重管线","启发式规则、PPL 困惑度分桶与分类器级联过滤","评测集防污染与 13-gram 泄漏硬拦截","确定性实验：复算 LSH S 曲线与防污染流水线","数据血缘账本、PII 隐私脱敏与合成数据防坍缩"],
 'ai-data-mixing-packing':["Parquet、Lance 与词元二进制存储选型","确定性流式分片与断点精确续训游标契约","BFD 无损装箱、块对角掩码与位置重置","变长前缀索引 cu_seqlens 与零补齐算子直通","多源领域配比（Data Mixing）与动态权重优化","课程学习与退火阶段（Mid-training）高质冲刺","确定性实验：复算 BFD 装箱率与跨文档掩码隔离","多模态交错存储与在线实时采样治理闭环"],
 'ai-synthetic-data':["人类语料枯竭与合成数据范式跃迁","指令双向演化与复杂度拓扑控制","递归自训练的模式坍缩与熵衰减账本","多锚点种子注入与多样性覆盖度采样","执行拒绝采样与可验证推理轨迹提纯","同源错题回收与难负例偏好对构造","确定性实验：熵坍缩对比与拒绝采样漏斗","合成管线防污染门禁与推理数据闭环"],
 'ai-multimodal-flywheel':["多模态喂数墙与训前异构算力失衡","批式落盘困局与流式块流水线模型","异构阶段弹性配比与有界内存背压","多模态解码卸载、动态分块与词元打包","跨阶段确定性断点续训与乱序可复现","线上难例挖掘、主动筛选与数据飞轮","确定性实验：异构扩缩容、背压与难例挖掘","飞轮防退化护栏、旧分布混配与版本溯源"],
 'cpo-ocs-liquid-power':["224G 铜线插损与可插拔 DSP 功耗墙","CPO 共封装硅光与 ELSFP 外置激光解耦","OCS 全光电路交换与 12ms 动态重配","百千瓦机柜 72 卡同步脉冲与电容削峰","单相冷板液冷流量方程与防凝露红线","光电与供电遥测自愈及慢卡热备隔离","确定性实验：CPO 节电、脉冲与冷板流量","光纤洁净度、顶置电源与电网谐波红线"],
 'sched-ext-hugepages':["四级页表遍历税与 128GiB 快表击穿","2MiB/1GiB 大页硬件短路与元数据折叠","透明大页同步规整毛刺与分级治理","Linux 6.12 sched_ext 可编程调度架构","末级缓存域派发队列与吵闹邻居隔离","内核调度看门狗与 EEVDF 自动回退","确定性实验：快表覆盖扩张与局部派发","大页圈地假性 OOM、跨槽错配与保底带宽"],
 'serverless-wal-pageserver':["单体云数据库全页写与脏页刷盘放大","日志即数据库契约与 Safekeeper 仲裁","Pageserver 多版本分层与按位点拼页","14ms 零拷贝写时复制数据库分支","Scale-to-Zero 冷启与本地文件页缓存","单主写一致性、LSN 追尾与回收地平线","确定性实验：64 倍写减负与分支存储账","长增量链读雪崩、孤儿锁 GC 与连接风暴"],
 'cilium-ebpf-cell-architecture':["万级服务线性规则链与边车代理内存税","Cilium Socket-LB 系统调用源头地址翻译","XDP 层 Maglev 素数环一致性哈希","无 Sidecar 分层网格与内核身份加密","跨可用区毒丸共死与密封单元化架构","C(64,4) 组合混洗分片与爆炸半径收敛","确定性实验：40 倍查表与混洗分片账本","跟踪表满溢、薄路由层腐化与重试预算"],
 'mla-dualpipe-kv-pool':["长上下文解码 HBM 容量与带宽双高墙","MLA 矩阵结合吸收与解耦旋转位置编码","MoE 跨机通信墙与 DualPipe 双向重叠","跨机 RDMA 全局 DRAM/NVMe 记忆池","MLA 低秩压缩与跨机 PD 分离带宽账","记忆池热点多副本扩散与拥塞重算折返","确定性实验：56.89 倍压缩与首字提速","双模态算子切换、双份权重与指纹盐值"],
 'multimodal-computer-use-cascades':["高分屏视觉词元爆炸与缩放坐标漂移","Set-of-Mark 双模态锚定与两帧滑窗","180ms 界面静默屏障与派发前命中复核","不可变轨迹账本与时间旅行分叉回放","多步智能体成本分布与级联路由经济学","外部确定性验证器引导的大小模型级联","确定性实验：视觉压缩与 71% 级联省钱账","不可逆提交门禁、角标防遮挡与缓存粘性"]
};
function chapterDirectoryTitle(article){return conceptDirectoryTitles[article.id]||article.title;}
function chapterSectionTitle(article,index){return conceptSectionTitles[article.id]?.[index]||article.sections[index][0];}
const optionalConceptReviews=new Set(['cloud-overview','transformer-model','agent-runtime','cloud-compute','kubernetes-basics','tokenization-embedding','attention-mechanics','agent-security','agent-memory','transformer-block','position-encoding','agent-sandbox','agent-recovery','cloud-service-lab','storage-recovery','k8s-storage','autograd-training','gpu-memory','durable-workflows','vpc-network','network-diagnosis','training-communication','data-pipeline','agent-observability','serverless-execution','message-delivery','model-serving','inference-performance','agent-evaluation','agent-retrieval','linux-resource','virtual-memory-oom','concurrency-pools','distributed-systems','training-platform','gpu-scheduling','kubernetes-training','mcp-protocol','kairo-practice','operator-profiling','training-storage','database-index-locks','cache-consistency','gpu-execution','roofline-model','flash-attention-io','tensor-parallel-math','container-runtime','k8s-workloads','scheduling-resources','checkpoint-recovery','training-performance','k8s-networking','config-secrets','k8s-autoscaling','quantization-serving','ai-lifecycle','delivery','resilience','multinode-lab','terraform-state','iam-security','gpu-cluster','distributed-training','production-readiness','tcp-event-loop','mysql-recovery','mysql-replication','ddp-code','training-lab','slo','observability','incident','control-plane-consensus','gitops-reconciliation','elasticity','moe-routing','speculative-decoding','rl-post-training','ppo-dpo-grpo','rl-rollout-engine','rl-verifier-sandbox','cpu-cache-numa-cxl','tpu-npu-accelerators','pcie-nvme-media','nvlink-rdma-fabric','ai-data-curation-dedup','ai-data-mixing-packing','ai-synthetic-data','ai-multimodal-flywheel','io-uring-ebpf','lsm-columnar-storage','vector-hybrid-search','firecracker-microvm','megascale-goodput','llm-gateway-routing','tool-gateway-discovery','context-cache-compaction','subagent-browser-harness','cpo-ocs-liquid-power','sched-ext-hugepages','serverless-wal-pageserver','cilium-ebpf-cell-architecture','mla-dualpipe-kv-pool','multimodal-computer-use-cascades']);
function chapterInitialConceptTerms(article){return optionalConceptReviews.has(article.id)?new Set():conceptSeen(chapterConceptPaths[article.id]);}
const optionalCaseSections={'agent-runtime':[7,8]};
function isOptionalCaseSection(article,index){return optionalCaseSections[article.id]?.includes(index)||false;}
function chapterSectionBody(article,index,html){
 return isOptionalCaseSection(article,index)
  ?'<details class="article-case"><summary>展开实战：运行方法、结果对照与变化题</summary>'+html+'</details>'
  :html;
}

// Reviewed standalone bodies carry their own definitions; their old preview is a chapter-end review.
function chapterReadingContentsHTML(article,navigation=chapterNavigation(article),url=readingArticleURL(article.id)){
 const topics=chapterContentsHTML(article,navigation,url);
 const concept=conceptTOCLink(url,optionalConceptReviews.has(article.id)?'概念回顾':'概念起点与关系');
 const link=(id,label)=>'<a data-toc="'+id+'" href="'+url+'#'+id+'">'+label+'</a>';
 const practice=labLearningCatalog.some(unit=>unit.chapter===article.id)
  ?link('chapter-experiments','本章实战与验收')
  :'';
 const transfer=article.exercise?link('transfer-practice','迁移练习'):'';
 return (optionalConceptReviews.has(article.id)?topics+concept:concept+topics)+practice+transfer+
  link('self-check','自我检验')+link('references','参考资料');
}

// These standalone chapters define their objects in authored prose. Do not
// append a second generic definition or reinterpret a mathematical symbol.
function chapterConceptProse(article,html,seen){return optionalConceptReviews.has(article.id)?html:explainFirstConceptTerms(html,seen);}
