/* On-Demand English UI Engine, Interactive Calculators & Dialogs (dist/i18n-en-ui.js)
   Loaded asynchronously only when getInfraLang() === 'en' or user toggles EN, saving ~230 KB of initial JS download & parse for default zh readers. */
'use strict';
/*__INFRA_EN_BRIEFS_START__*/
globalThis.__infraEnChapterBriefs={"linux-resource":["Processes, Threads & CPU Accounting","Processes, Threads, and Resource Accounting: Why Idle Hosts Run Slow","Decomposing tail latency into on-CPU execution versus off-CPU waiting across Linux schedulers, cgroup CFS quotas, and blocking I/O boundaries."],"virtual-memory-oom":["Virtual Memory & Container OOM","Virtual Memory and OOM Kills: Why Export Jobs Get Terminated","Tracing virtual address reservations, demand paging, page cache accounting, and cgroup memory watermarks to prevent sudden container OOM kills."],"concurrency-pools":["Concurrency, Locks & Thread Pools","Concurrency, Thread Pools, and Overload Control: Locks, Queuing, and Capacity","Distinguishing concurrency from parallelism, shrinking critical sections, sizing pools via Little's Law, and enforcing bounded queues with backpressure."],"distributed-systems":["Timeouts, Retries & Idempotency","Timeouts, Retries, and Idempotency: Taming the Unknown Outcome","Bounding retry amplification, propagating end-to-end deadlines, jittering exponential backoff, and enforcing authoritative idempotency keys."],"cpu-cache-numa-cxl":["CPU Caches, NUMA & HBM/CXL","Silicon Pipelines and the Memory Wall: Caches, NUMA, HBM, and CXL","Quantifying superscalar out-of-order stalls, 64-byte MESI false sharing, hugepage TLB reach, dual-socket NUMA hops, and DDR5/HBM3e/CXL memory tiers."],"sched-ext-hugepages":["sched_ext BPF & HugePage Memory","Programmable Kernel Scheduling & HugePage Memory: Linux sched_ext (BPF), 2 MiB/1 GiB HugeTLB & THP Compaction Stall Mitigation","Why does a 128 GiB in-memory engine burn 20% CPU without touching swap while suffering 42 ms P999 spikes—and how do pre-reserved HugeTLB pools and Linux sched_ext L3-aware BPF schedulers fix both?"],"cloud-overview":["Cloud Service Models & Planes","Cloud Architecture Fundamentals: Service Models, Control Planes, and Responsibility Boundaries","Mapping end-to-end request hops, separating data planes from control planes, and defining failure and ownership boundaries across IaaS, PaaS, and AI runtimes."],"cloud-compute":["Virtualization, vCPUs & Capacity","Cloud Compute Capacity: Virtualization, Instance Sizing, and Throughput Budgets","Modeling bare metal, VMs, and containers while converting CPU-seconds, tail payload distributions, memory footprints, and open-loop load tests into verifiable sizing."],"pcie-nvme-media":["PCIe Topologies, P2P DMA & NVMe","System Interconnects and Flash Media: PCIe Topologies, P2P DMA, and NVMe SSD Internals","Dissecting PCIe Root Complexes, BAR-mapped Peer-to-Peer DMA, lockless NVMe queue pairs, NAND program/erase asymmetry, and FTL write amplification."],"firecracker-microvm":["Firecracker MicroVMs & Snapshot Clone","Secure MicroVMs & Sub-10ms Sandbox Infrastructure: Firecracker, KVM EPT, and Snapshot Cloning","Hardware-enforced multi-tenant isolation, minimalist virtio-mmio VMM design, lazy UFFD demand restore, and PRNG entropy re-seeding"],"vpc-network":["VPC Routing, NAT & Security","Cloud Virtual Networking: DNS, Routing, Security Controls, and Return Paths","Tracing forward and reverse packet paths across DNS TTL caches, VPC route tables, stateful security groups, stateless NACLs, NAT gateways, and L7 ingress proxies."],"network-diagnosis":["TCP Wire Timing & TTFB Triage","Network Latency Diagnosis: Connections, Time-to-First-Byte, and Wire Timing","Separating TCP byte-stream delivery from application message framing and pinpointing latency across six phase timestamps from DNS to payload drain."],"tcp-event-loop":["TCP Streams & epoll Event Loops","TCP Byte Streams and Event Loops: Non-Blocking Sockets to Linux epoll","Connecting TCP sequence accounting, length-prefixed framing, half-close semantics, socket backpressure, and Level/Edge-Triggered epoll state machines."],"nvlink-rdma-fabric":["NVLink, RDMA Clos & Liquid Cooling","AI Supernode Interconnects: NVLink Backplanes, IB/RoCE Fat-Trees, and Liquid Cooling","Co-designing rack-scale NVLink copper fabrics, rail-optimized 3-tier Clos RDMA networks, ECN/PFC lossless flow control, and 126 kW liquid-cooled power envelopes."],"io-uring-ebpf":["io_uring Async I/O & eBPF Dataplane","Asynchronous I/O & Programmable Kernel Dataplanes: io_uring Dual Rings and eBPF Acceleration","Amortizing KPTI syscall taxes with shared lockless SQ/CQ rings, pinned DMA buffers, verified eBPF bytecode, XDP, and sockmap socket splicing"],"cpo-ocs-liquid-power":["CPO Photonics, OCS & 120 kW Racks","Silicon Photonics & 120 kW Rack Infrastructure: Co-Packaged Optics (CPO), OCS Dynamic Topologies & Liquid-Power Co-Design","Why do 1.6T pluggable transceivers burn 13.8 kW per rack while 72 GPUs trip busbars in 80 microseconds—and how do CPO, MEMS optical switches, and cold-plate loops stabilize gigawatt AI clusters?"],"training-storage":["Block, File & Object Storage","Cloud Storage Paradigms: Block, File, Object, and AI Data Pipelines","Contrasting block LBAs, POSIX filesystems, and immutable HTTP object stores while engineering high-throughput sharded pipelines that keep accelerators fed."],"database-index-locks":["B+Tree Indexes, MVCC & Row Locks","Relational Database Access: B+Tree Indexes, MVCC Snapshots, and Lock Contention","Separating bad execution plans from row-lock convoys via composite B+Tree leftmost prefixes, covering indexes, selectivity math, and MVCC transaction isolation."],"cache-consistency":["Cache Consistency & Stampede Defense","Cache Consistency and Stampede Defense: Why Stale Values Resurface","Preventing stale cache-aside backfills, coordinating outbox/CDC invalidations with monotonic version fencing, and bounding origin load with singleflight coalescing."],"storage-recovery":["Atomic Manifests & Recovery","Atomic Storage Publication and Recovery: Versions, Commit Pointers, and Checksums","Decoupling slow multi-file payload writes from atomic manifest pointer swaps, CAS fencing competing writers, and verifying end-to-end consumer recovery."],"mysql-recovery":["MySQL Undo, Redo & PITR","MySQL Crash and Point-in-Time Recovery: Undo, Redo, and Two-Phase Binlog","Unifying InnoDB Write-Ahead Logging, undo rollback, XA two-phase redo/binlog commit, physical backup coordinates, and exact-boundary Point-in-Time Recovery."],"mysql-replication":["MySQL MVCC, GTIDs & Failover","MySQL Replication and Failover: MVCC Read Views, GTIDs, and Split-Brain Prevention","Separating local MVCC snapshot visibility from asynchronous replica lag, tracking transaction sets via GTIDs, and fencing old primaries during switchover."],"lsm-columnar-storage":["LSM-Tree Compaction & Columnar Engine","Dual Paradigms of Storage Engines: LSM-Tree Log-Structured Compaction & Parquet Columnar Encoding","Navigating the RUM conjecture from sequential WAL/MemTable ingestion and Bloom-pruned Leveled Compaction to PAX columnar projection, RLE/Dictionary encoding, and vectorized HTAP"],"vector-hybrid-search":["HNSW, IVF-PQ & Hybrid RRF Search","Vector Search Engines & Multi-Tenant Hybrid Retrieval: HNSW, IVF-PQ, and Reciprocal Rank Fusion","Memory-bandwidth trade-offs in high-dimensional ANN indexing, inline bitmap pre-filtering, and calibration-free hybrid ranking"],"serverless-wal-pageserver":["Serverless WAL & Pageserver DB","Disaggregated Storage-Compute Databases: WAL-is-the-Database, Multi-Tenant Pageserver Materialization & Copy-on-Write Branching","How do Aurora and Neon eliminate 8 KiB dirty-page flushes, scale idle Postgres compute to zero, and fork a 2.4 TiB production database into 50 isolated CI/Agent branches in 14 milliseconds?"],"container-runtime":["OverlayFS, Namespaces & Cgroups","Linux Container Internals: OverlayFS, Namespaces, Cgroups, and PID 1 Signals","Demystifying containers as standard Linux host processes governed by OverlayFS copy-on-write mounts, namespace views, cgroup v2 budgets, and PID 1 signal semantics."],"kubernetes-basics":["K8s Control Plane & Reconciliation","Kubernetes Control Plane Architecture: Declarative Objects, Reconciliation, and Pod Lifecycles","Tracing level-triggered controller loops from `kubectl apply` and `etcd` persistence through scheduling, `kubelet` probes, `EndpointSlices`, and parallel teardown."],"k8s-workloads":["Workloads, Rollouts & PDBs","Kubernetes Workloads: Rollout Budgets, Disruption Guards, and Graceful Draining","Governing stateless and stateful lifecycles via ReplicaSet surge/unavailability math, probe thresholds, PodDisruptionBudgets, and zero-drop teardown."],"scheduling-resources":["K8s Scheduling, QoS & Topology","Kubernetes Scheduling and QoS: Resource Requests, Topology Spread, and Preemption","Tracing Pod admission quotas, `requests` versus `limits` accounting, two-phase Filter/Score node placement, affinity/taint rules, and priority preemption."],"k8s-networking":["K8s CNI, Services & NetworkPolicy","Kubernetes Networking: CNI Pod Fabrics, Service VIPs, Conntrack, and Ingress","Tracing Pod-to-Pod packets across CNI interfaces, CoreDNS `ndots` lookups, `kube-proxy` IPVS/eBPF DNAT, SNAT source preservation, NetworkPolicies, and L7 Ingress."],"k8s-storage":["K8s PVCs, CSI Topology & Snapshots","Kubernetes Stateful Storage: CSI Provisioning, Topology Binding, and Volume Recovery","Connecting PersistentVolumeClaims, `WaitForFirstConsumer` zone topology, `RWO` multi-attach fencing, online CSI expansion, and crash-consistent `VolumeSnapshots`."],"config-secrets":["Configs, Secrets & Key Rotation","Configuration and Secret Rollouts: Atomic Snapshots, Blast Radius, and Rotation","Governing ConfigMap and Secret propagation paths, symlink atomic reloads, canary blast-radius limits, KMS encryption, and dual-valid credential rotation."],"k8s-autoscaling":["K8s HPA, Lag & Queue Budgets","Kubernetes Elasticity: HPA Control Math, Scale-Up Lag, and Downstream Budgets","Auditing HorizontalPodAutoscaler ratio math, `requests` denominator pitfalls, missing-metric conservatism, cold-start capacity gaps, and downstream DB caps."],"control-plane-consensus":["etcd Raft, Revisions & Watches","Control-Plane Consensus Storage: Raft Quorums, MVCC Revisions, Watches, and Recovery","Tracing Raft majority log commits, global monotonic MVCC `revisions`, `List-then-Watch` bookmark consistency, lease TTL limits, and authoritative snapshot recovery."],"cilium-ebpf-cell-architecture":["Cilium eBPF Mesh & Shuffle Cells","Sidecarless eBPF Service Mesh & Cell-Based Blast-Radius Isolation: Cilium Socket-LB, Maglev Hashing & Shuffle-Sharding Cells","Why do 20,000 Kubernetes Services choke linear iptables while poison-pill requests take down all 3 Availability Zones—and how do Cilium Socket-LB, Maglev prime rings, and C(64,4) Shuffle Sharding stop both?"],"serverless-execution":["Serverless Runtimes, Retries & Cost","Serverless and Event-Driven Runtimes: Cold Starts, At-Least-Once Triggers, and Cost Math","Separating synchronous, asynchronous, and poll-based retry semantics while mastering microVM warm reuse, visibility-timeout races, partial batch failures, and GB-second billing."],"message-delivery":["Message Brokers, ACKs & Prefetch","Message Brokers and Delivery Guarantees: Publisher Confirms, Consumer ACKs, and Prefetch","Tracing end-to-end durability across RabbitMQ/broker publisher confirms, persistent queues, `basic.qos` prefetch windows, manual post-commit ACKs, and idempotent consumers."],"delivery":["Safe Delivery, Schema Migration & Rollback","Platform Delivery and Safe Rollbacks: Expand-Contract Migrations, Canaries, and Contracts","Orchestrating zero-downtime releases across immutable artifacts, mixed-version `v1 + v2` fleets, Expand-and-Contract schema migrations, canary gates, and rollback invariants."],"terraform-state":["Terraform State and Drift","Terraform State and Drift: Configuration, Locking, Refresh, and Resource Ownership","Trace declarative HCL through provider plans, state locks, and live cloud APIs to prevent split-brain mutations and silent infrastructure drift."],"gitops-reconciliation":["GitOps Control Loop","GitOps Reconciliation: From Git Desired State to Cluster Processes and Traffic","Connect Git commits, controller sync loops, Kubernetes API objects, and live process behavior to distinguish green control-plane badges from real service health."],"iam-security":["IAM & Least Privilege","Identity and Least Privilege: Workload Principals, Delegation, and Policy Evaluation","Build verifiable workload identity chains from cryptographic attestation to policy evaluation, short-lived credential rotation, and side-effect-free authorization audits."],"elasticity":["Capacity & Elasticity Timing","Capacity and Elasticity: Failure Domains, Scale-Out Critical Paths, and Queueing","Model autoscaling reaction lag, AZ failure domains, and bounded request queues together so flash traffic spikes survive the cold-start capacity gap."],"slo":["SLIs, SLOs, and Error Budgets","Reliability Engineering Targets: SLIs, SLOs, Error Budgets, and Burn-Rate Alerting","Define user-centric good-event ratios, request-weighted global availability, and multi-window burn-rate alerts that turn reliability targets into concrete release decisions."],"observability":["Metrics, Logs, and Traces","Observability Engineering: Scoping with Metrics, Explaining Causality with Logs and Traces","Combine RED/USE metrics, native histograms, bounded label cardinality, and W3C distributed traces to isolate tail-latency anomalies without breaking telemetry pipelines."],"incident":["Systematic Incident Diagnosis","Incident Diagnosis: Impact Accounting, Competing Hypotheses, and Latency Decomposition","Separate slow SQL execution from connection-pool queueing across a 1,000-request workload using falsifiable probes, per-stage stopwatch budgets, and controlled replay."],"resilience":["Disaster Recovery, RPO & RTO","Recovery Engineering: Failure Domains, RPO/RTO Critical Paths, and Verification Drills","Define recovery targets across coupled data stores, compute RPO and RTO budgets, fence stale writers, and prove backup viability through end-to-end consumer drills."],"transformer-model":["Transformer End-to-End","Transformer Architecture End-to-End: Tensor Shapes, Parameter Ledgers, and Autoregressive Decoding","Trace next-token prediction from token IDs through decoder layers to vocabulary logits while auditing exact tensor shapes, parameter counts, and prefill-versus-decode execution timelines."],"tokenization-embedding":["Tokenization & Embeddings","Tokenization, Vocabulary, and Embeddings: Subwords, Shifted Labels, and Loss Denominators","Walk raw UTF-8 text through BPE subword vocabularies, embedding lookups, shifted causal targets, padding masks, and scatter-add embedding gradients."],"attention-mechanics":["Attention, KV Cache & GQA","Scaled Dot-Product Attention: QKV Projections, Masking Coordinates, KV Cache, and GQA","Derive scaled dot-product attention, multi-head subspace splits, incremental KV caching, and Grouped-Query Attention from exact tensor shapes and HBM byte ledgers."],"transformer-block":["Decoder Block, RMSNorm & SwiGLU","The Decoder Block: Pre-Norm Residuals, RMSNorm, SwiGLU Feed-Forward Networks, and State Accounting","Dissect Pre-Norm residual highways, LayerNorm versus RMSNorm statistics, and gated SwiGLU MLPs while auditing every parameter and activation byte in a modern LLM block."],"position-encoding":["Positional Encoding & RoPE","Positional Encoding and RoPE: Injecting Relative Phase into Attention Dot Products","Prove how 2D complex-plane rotations turn absolute token indices into exact relative offsets inside Q·K dot products, and audit KV-cache offsets and long-context scaling."],"autograd-training":["Cross-Entropy & Autograd","Cross-Entropy and Reverse-Mode Autograd: Closing One Exact Parameter Update","Hand-derive log-sum-exp cross-entropy gradients, trace reverse-mode tape execution, and guarantee mathematical equivalence between full-batch and variable-length micro-batch updates."],"gpu-execution":["GPU Warps, SRAM & Coalescing","GPU Execution and Memory Hierarchy: Warps, Coalescing, SRAM Tiling, and Async Timing","Map tensor operators onto thread blocks, SIMT warps, coalesced HBM transactions, on-chip shared memory tiles, kernel fusion, and CUDA event synchronization."],"roofline-model":["Roofline & Arithmetic Intensity","The Roofline Model: Arithmetic Intensity, Ridge Points, and Bottleneck-Driven Optimization","Compute exact FLOP-to-byte arithmetic intensity across batch regimes, locate hardware ridge points, and bound maximum end-to-end speedup with Amdahl's Law."],"flash-attention-io":["FlashAttention & Online Softmax","FlashAttention and IO-Aware Tiling: Online Softmax and Activation Recomputation","Derive single-pass blockwise online softmax rescaling by hand and prove how SRAM tiling plus backward recomputation eliminate O(T²) HBM materialization."],"tensor-parallel-math":["Tensor & Pipeline Parallelism","Tensor and Pipeline Parallelism: Sharded Matrix Algebra, Collectives, and Bubble Schedules","Derive Megatron-style column-then-row matrix sharding, conjugate forward/backward collectives, process-group topologies, and 1F1B pipeline bubble bounds."],"operator-profiling":["Custom Kernels & Profiling","Custom Operators and Performance Profiling: Numerical Contracts, Reductions, and Execution Evidence","Move from contiguous tensor contracts and numerically stable tree reductions to tiled GEMMs, warmup-isolated benchmarking, and flame-graph / PMU profiling."],"tpu-npu-accelerators":["GPUs, TPUs, and NPU Microarchitectures","Heterogeneous AI Accelerators: GPU SIMT, TPU Systolic Arrays, and NPU Dataflow Microarchitectures","Compare GPU SIMT warp execution against TPU weight-stationary systolic arrays and NPU scratchpad/DMA pipelines, quantifying SRAM energy savings and XLA static-shape boundaries."],"gpu-cluster":["Cloud Training Lifecycle","Cloud Training End-to-End: Gang Scheduling, Topology Placement, Update Windows, and Checkpointing","Trace a multi-worker training job from gang admission and topology-aware placement through sharded data ingestion, first optimizer step, and atomic checkpoint commit."],"distributed-training":["DDP, FSDP/ZeRO, TP & PP","Distributed Parallelism Strategies: Choosing Across DDP, FSDP/ZeRO, TP, and PP","Unify gradient normalization math across ranks, compare replicated DDP against ZeRO/FSDP state sharding and TP/PP graph partitioning, and select topologies from hardware limits."],"gpu-memory":["GPU Memory & Mixed Precision","GPU Memory Ledgers and Mixed Precision: Parameters, Optimizer States, Activations, and Recomputation","Audit every byte of mixed-precision training across BF16/FP16 master weights, AdamW moments, activation peaks, gradient accumulation, and selective activation checkpointing."],"ddp-code":["Correct DDP Implementation","Writing Correct DistributedDataParallel (DDP) Training Loops: Samplers, `no_sync`, and Save Boundaries","Audit every line of a multi-process DDP training loop across `DistributedSampler.set_epoch`, `no_sync()` accumulation windows, rank-0 logging, and step-aligned checkpoints."],"training-communication":["NCCL Collectives & Overlap","NCCL and Collective Communication: Ring Math, Bucketed Overlap, and Hang Diagnosis","Compute exact Ring/Tree collective byte budgets, trace DDP backward bucket overlap and straggler waits, and diagnose collective mismatches and hangs systematically."],"data-pipeline":["High-Throughput Data Pipelines","Training Data Pipelines: Sharding, Sequence Packing, Prefetch Overlap, and Stateful Checkpointing","Keep GPUs 100% fed across multi-worker streaming datasets using leak-free sharding, causal block-diagonal sequence packing, pinned-memory prefetching, and resumable state."],"multinode-lab":["Multi-Node DDP Verification Lab","Multi-Node Distributed Training Lab: From Pre-Flight Network Checks to End-to-End Verification","Bring up a 2-node, 4-GPU distributed training job systematically from NIC/firewall validation and `torchrun` rendezvous to shared checkpointing and crash recovery."],"checkpoint-recovery":["Atomic Checkpointing & Recovery","Checkpointing and Fault-Tolerant Recovery: Atomic Multi-Shard Commits and Continuity Proofs","Design complete, atomic distributed checkpoints covering sharded weights, optimizer moments, RNG states, and data cursors, and prove uninterrupted vs. resumed training parity."],"training-performance":["Scaling Efficiency & Cost/Token","Training Performance and Cost Engineering: Fair Scaling Benchmarks, Timeline Attribution, and $/Token","Design controlled strong- and weak-scaling experiments, attribute GPU timeline gaps across data, compute, and collectives, and optimize end-to-end dollars per converged token."],"megascale-goodput":["10k-GPU Fault Tolerance & Goodput","Mega-Scale 10,000-GPU Training Goodput: Self-Healing Fault Tolerance, Async Checkpointing & Silent Data Corruption Guards","Beating the 2.88-hour inverse-scale MTBF wall with two-phase pinned-DRAM snapshots, collective flight recorders, 42-second warm-spare reconfiguration, and sub-millisecond SDCchecksums"],"training-platform":["AI Training Platform Architecture","AI Training Platforms: Job Contracts, Attempt State Machines, Elastic Fault Handling, and Artifact Lineage","Architect multi-tenant AI training platforms around explicit Job/Attempt/Worker contracts, explainable wait states, failure-class routing, and verifiable checkpoint lineage."],"gpu-scheduling":["GPU Queueing & Gang Scheduling","GPU Queueing and Gang Scheduling: Quota Admission to Topology Feasibility","Bridge multi-tenant quota accounting, NVLink/RDMA topology placement, and atomic gang reservation without deadlocking cluster capacity"],"kubernetes-training":["Kubernetes Training Jobs","Distributed Training on Kubernetes: Pod Primitives to Gang Job Controllers","Bridge standard Kubernetes batch semantics and collective training contracts so multi-node jobs launch, rendezvous, and fail atomically"],"model-serving":["Prefill, Decode & KV Cache","LLM Serving Mechanics: Prefill, Autoregressive Decode, and KV Cache Capacity","Decompose LLM inference into compute-bound prefill and bandwidth-bound decode while budgeting paged KV cache capacity to the exact byte"],"quantization-serving":["Model Quantization & Packing","Model Quantization for Inference: Scales, Group Packing, Calibration, and Execution","Cut weight and KV memory traffic by 2x–4x via group-wise affine scaling, outlier-aware calibration, and hardware-aligned bit-packed kernels"],"inference-performance":["Serving Benchmarks & SLOs","Benchmarking LLM Serving: TTFT, TPOT, Open-Loop Load, and SLO Capacity","Standardize TTFT, TPOT, goodput, and open-loop arrival protocols so benchmarks accurately predict production tail latency and replica capacity"],"ai-lifecycle":["Model Delivery & Rollback","Production Model Delivery: Artifact Bundles, Eval Gates, Canarying, and Rollback","Bind weights, tokenizers, chat templates, and runtime flags into immutable bundles governed by slice evals and atomic rollback pointers"],"moe-routing":["MoE Routing & Expert Parallelism","Mixture-of-Experts Routing and Execution: Top-k Gating, Capacity, and Expert Parallelism","Decouple total parameter capacity from active FLOPs while mastering token permutation, capacity-factor overflow, and All-to-All communication"],"speculative-decoding":["Speculative Decoding","Speculative Decoding: Lossless Rejection Sampling, Parallel Verification, and KV Rollback","Accelerate memory-bound decode with zero distribution drift via draft speculation, single-pass target verification, and exact KV rollback"],"rl-post-training":["RL Post-Training Systems","RL Post-Training Systems: Four-Model Dataflows, 36Ψ Memory Ledger, and KL Control","Architect distributed RLHF pipelines across Actor, Critic, Reference, and Reward models while mastering the 36Ψ memory wall and unbiased KL estimation"],"ppo-dpo-grpo":["PPO, DPO & GRPO Algorithms","Alignment and Reasoning RL Algorithms: PPO, DPO, and GRPO Mechanics","Derive GAE bootstrapping, PPO clipped surrogates, offline DPO implicit rewards, and critic-free GRPO group normalization with length-bias fixes"],"rl-rollout-engine":["Hybrid RL Rollout Engines","Hybrid RL Engines and Rollout Scheduling: Tail Bubbles, Sleep/Wake, and Weight Resharding","Eliminate the 75%+ rollout straggler bottleneck through colocated sleep/wake HBM state machines, in-memory NCCL weight resharding, and partial rollouts"],"rl-verifier-sandbox":["Verifiable Rewards & RL Sandboxes","Verifiable Rewards and Multi-Turn RL Environments: Rule Judges, Sandboxes, and Loss Masking","Defeat Goodhart reward hacking with deterministic RLVR judges, 10k-RPS isolated code sandboxes, and strict environment-observation loss masking"],"ai-data-curation-dedup":["PB Pretraining Data & Dedup","Petabyte Pretraining Corpus Engineering: High-Fidelity Extraction, MinHash Dedup, and Decontamination","Engineer 10T+ token pretraining pipelines across formula-preserving WARC extraction, sublinear MinHash-LSH deduplication, classifier cascades, and 13-gram benchmark decontamination"],"ai-data-mixing-packing":["Data Formats, Mixing & Packing","AI Data Lake Formats, Domain Mixing, and Lossless Sequence Packing","Connect Lance/Parquet storage layouts, deterministic resume cursors, Best-Fit-Decreasing varlen packing, and mid-training curriculum annealing"],"ai-synthetic-data":["Synthetic Data & Distillation","Synthetic Data and Trajectory Distillation: Instruction Evolution, Collapse Defense, and Execution Filtering","Scale post-frontier training data beyond human text ceilings via persona-anchored instruction evolution, entropy collapse guardrails, and sandbox rejection sampling"],"ai-multimodal-flywheel":["Multimodal Streaming & Flywheel","Heterogeneous Streaming Preprocessing and Data Flywheels: Ray Data, Backpressure, and Hard Mining","Eliminate GPU input starvation across multimodal decoding pipelines via Ray Data block streaming, bounded-memory backpressure, and active hard-example flywheels"],"llm-gateway-routing":["Multi-Tenant LLM Gateway & Prefix Routing","Multi-Tenant LLM Inference Gateway: Load-Bounded Prefix Affinity, Weighted Token Buckets & Cross-Pool Failover","Replacing stateless L7 round-robin thrashing with KV-aware block-hash routing (6.83x TTFT speedup), PD-disaggregated orchestration, 1:4 speculative token accounting, and tenant-salted cache isolation"],"mla-dualpipe-kv-pool":["MLA Attention, DualPipe & KV Pools","Multi-Head Latent Attention & Disaggregated KV Pools: MLA Low-Rank Compression, DualPipe Bidirectional Overlap & RDMA KV Fabric","How does DeepSeek-style MLA shrink a 240 GiB 64K KV cache down to 4.22 GiB without losing multi-head expressivity—unlocking 93 ms RDMA cross-node KV pools and DualPipe zero-stall MoE training?"],"agent-runtime":["Agent Runtime Architecture","Agent Runtime Architecture: From Model Proposals to Verified Task Completion","Transform probabilistic LLM next-step proposals into bounded, auditable, and side-effect-safe execution loops with independent completion verification"],"mcp-protocol":["MCP Protocol & Lifecycle","Model Context Protocol (MCP) in Production: Discovery, Invocation, Progress, and Cancellation","Master JSON-RPC framing, Streamable HTTP vs. stateful initialization, progress notifications, and end-to-end cancellation across real MCP SDK boundaries"],"agent-security":["Agent Auth & Intent Binding","Agent Authorization Boundaries: Delegation, Intent Binding, and Commit-Time Revalidation","Prevent confused-deputy privilege escalation and TOCTOU revocation bypasses via scoped delegation, canonical parameter binding, and commit-time policy checks"],"agent-sandbox":["Agent Execution Sandboxes","Agent Execution Sandboxes: Isolation Boundaries, Resource Budgets, and Teardown","Contain untrusted LLM-generated code across kernel isolation boundaries, capability drops, cgroup process-tree budgets, egress proxies, and verifiable teardown"],"agent-recovery":["Agent Crash Recovery & Idempotency","Agent Crash Recovery: Write-Ahead Intent, Idempotency, and Reconciliation","Bridge the post-effect crash window between external tool execution and local state persistence via write-ahead op IDs and receiver deduplication"],"agent-memory":["Context, State & Memory","Agent Context, Execution State, and Long-Term Memory: Lifecycle Separation","Decouple ephemeral prompt context, authoritative workflow state, and provenance-tagged long-term memory to prevent context bloat, stale overwrites, and memory poisoning"],"agent-evaluation":["Agent Evaluation & Grading","Agent Evaluation Engineering: Outcome Verification, Trajectory Audits, Refusal Precision, and Cost","Evaluate agents rigorously across reproducible environment snapshots, trajectory safety gates, refusal precision, paired confidence intervals, and cost-normalized pass rates"],"durable-workflows":["Durable Workflows & Fencing","Durable Agent Workflows: Event-Sourced Replay, Lease Fencing, and Atomic Commit","Survive worker crashes, multi-hour human approvals, and split-brain lease handoffs via deterministic event replay and epoch-fenced effect commits"],"agent-retrieval":["Verifiable RAG & Citations","Verifiable Agent Retrieval (RAG): Hybrid RRF, Token Budgeting, ACL Re-Checks, and Citations","Ground agent claims in traceable source versions through BM25+dense hybrid RRF, exact BPE token budgeting, assembly-time ACL revalidation, and verified citations"],"agent-observability":["Agent Observability & Cost","Agent Observability: Distributed Trace Propagation, Retry Spans, and Cost Attribution","Correlate multi-turn LLM calls, tool retries, critical-path wait times, and cost-per-verified-task without head-sampling blind spots"],"kairo-practice":["Production Coding Agent Acceptance","End-to-End Production Coding Agent Runtime: Integration Contracts and Adversarial Verification","Onboard and certify an end-to-end production coding agent runtime via caller-owned evidence ledgers, dual-timeline SLAs, and adversarial negative-control matrices"],"tool-gateway-discovery":["Dual Meta-Tool Gateway & R/W Fence","Dynamic Tool Discovery & Execution Gateway: Dual Meta-Tools and Read/Write Concurrency Fences","Preserving 100% KV Prefix Cache Stability Across Hundreds of MCP Tools While Enforcing Fenced Execution and Out-of-Band Credential Isolation"],"context-cache-compaction":["KV Prefix Zones & Paired Compaction","Context Prefix Caching & Paired Staged Compaction: Three-Zone Layout and Large-Output Spill","Exploiting 0.1x KV Cache Economics Without Triggering Orphan Tool-Result 400 Crashes, Cache Thrashing, or Context Rot"],"subagent-browser-harness":["Narrow-Contract Subagents & Browser Sandbox","Narrow-Contract Multi-Agent Orchestration & Browser Sandboxes: Double-Empty GC and Host Facts","Eliminating 47.22x Context Fork Amplification, Guarding Parallel Git Worktrees, and Defeating Indirect DOM Prompt Injection via Out-of-Band Telemetry"],"multimodal-computer-use-cascades":["Computer-Use GUI & Model Cascades","Multimodal Computer-Use Harnesses & Model Routing Cascades: Set-of-Mark Grounding, Deterministic Trajectory Replay & Cost-Quality Cascades","How do production GUI agents slash 4K vision tokens 3.21x, eliminate Retina misclicks and mid-animation races, replay flaky 20-step trajectories deterministically, and cut LLM bills by 71.0%?"],"training-lab":["Lab S1: DDP & Exact Recovery","Capstone Lab S1: Two-Process Distributed Training, Exact Checkpointing, and Fault Counterexamples","Prove bit-exact equivalence between uninterrupted 4-epoch DDP training and mid-run step-2 crash recovery across weights, Adam moments, and RNG states"],"cloud-service-lab":["Lab S2: Probes & Rollout Verification","Capstone Lab S2: Kubernetes Service Probes, Zero-Downtime Rollouts, and Rollback Verification","Connect application health signals, EndpointSlice traffic draining, rolling v1-to-v2 updates, and instant rollback across local processes and Kubernetes clusters"],"production-readiness":["Capstone S3: Full-Stack Readiness","Capstone S3: End-to-End Production Readiness Review Across Cloud, AI, and Agent Infra","Unify cloud ingress, capacity queuing, immutable model/index lineage, crash-safe agent commits, and SLO game-days into one auditable production architecture"]};
/*__INFRA_EN_BRIEFS_END__*/
globalThis.__infraBuildEnUi = function(env) {
  const {
    escapeHTML, hostedPath, documentPathname, canonicalChapterFromPath,
    getChapterEnBrief, articleById, chapterToPillarMap, moduleToPillarMap,
    infraSixPillars,
    getInfraLang, setInfraLang, ensureHeaderLangSwitch,
    rememberZhText, rememberZhHTML, formatLectureInline,
    closeGlossaryPopover, ensureEnglishEditionsLoaded,
    syncSixLayerContinuationLabel, initSystemInteractive, sinusoidalPositionDemoHTML, initAttentionDemo, initScalingDemo
  } = env;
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

globalThis.__infraPillarMetaEn = infraPillarMetaEn;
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

globalThis.__infraModuleMetaEn = infraModuleMetaEn;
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

const frontierExtraEn = [
  ["Co-Packaged Optics (CPO)","共封装光学","Co-packages silicon-photonics engines within <15mm of the switch/XPU ASIC to eliminate 15W DSP retimers, cutting 576-port 1.6T rack optical draw by 10.08 kW (3.69x).","cpo-ocs-liquid-power"],
  ["External Laser SFP (ELSFP)","外置热插拔激光源","Places heat-sensitive InP CW lasers on the cool front faceplate for field hot-swapping while feeding unmodulated light into internal CPO modulators over PM fiber.","cpo-ocs-liquid-power"],
  ["MEMS Optical Circuit Switch (OCS)","全光电路交换机","Steers collimated beams directly in free space via 3D MEMS micro-mirrors with zero O-E-O transceiver tax and ~12 ms dynamic pod topology reconfiguration.","cpo-ocs-liquid-power"],
  ["Cold-Plate Direct Liquid Cooling","微通道冷板液冷","Micro-fin copper cold plates capture ~88% of 120kW rack heat directly from GPU/switch dies while keeping supply coolant >= Dew Point + 3°C to prevent condensation.","cpo-ocs-liquid-power"],
  ["Synchronous dI/dt Power Transient","瞬态齐步电流浪涌","Sub-millisecond 68+ kW current step when 72 GPUs exit an AllReduce barrier simultaneously into FP8 GEMMs; buffered locally by rack-busbar supercapacitors.","cpo-ocs-liquid-power"],
  ["Pre-Reserved HugeTLB (2MB / 1GB)","静态硬件大页快表","Terminates x86-64 page walks at PMD/PUD levels to expand 1536-entry STLB reach 512x (6 MiB -> 3 GiB) while eliminating >40 ms THP direct-compaction stalls.","sched-ext-hugepages"],
  ["eBPF sched_ext (scx)","可编程内核调度类","Linux 6.12+ BPF-extensible scheduler class enabling live hot-swappable LLC/NUMA-local dispatch queues with automatic watchdog fallback to EEVDF.","sched-ext-hugepages"],
  ["GetPage@LSN Materialization","按位点多版本物化","Core disaggregated database primitive where stateless compute passes a causal LSN so the Pageserver reconstructs the exact 8KB page from immutable Image/Delta layers.","serverless-wal-pageserver"],
  ["Quorum Safekeeper WAL Service","多数派日志守卫","Paxos/Raft consensus ring accepting compact 128-byte WAL records across AZs instead of 8KB dirty pages, eliminating 64x network write amplification.","serverless-wal-pageserver"],
  ["Zero-Copy Database Branching","零拷贝秒级分支","Creates isolated TB-scale database branches in <20 ms by recording a single parent-timeline LSN pointer with zero initial storage duplication.","serverless-wal-pageserver"],
  ["Socket-Level eBPF Service LB","套接字层直译负载均衡","Intercepts connect()/sendmsg() syscalls to rewrite ClusterIP to Pod IP once in O(1) (~0.4 us), bypassing O(N) per-packet iptables chain traversal.","cilium-ebpf-cell-architecture"],
  ["Maglev Consistent Hashing","Maglev 一致性哈希","Prime-sized (M=65,537) permutation lookup table used in Cilium XDP/eBPF for O(1) packet dispatch while preserving >99% of active flows on backend churn.","cilium-ebpf-cell-architecture"],
  ["Combinatorial Shuffle Sharding","组合混洗分片单元化","Assigns each tenant k=4 nodes out of an N=64 fleet to form C(64,4)=635,376 virtual shards, shrinking single-tenant poison-pill blast radius to 0.00016%.","cilium-ebpf-cell-architecture"],
  ["Sidecarless eBPF Service Mesh","无边车服务网格","Replaces per-Pod Envoy proxies with host kernel eBPF L4 transport and shared per-node L7 proxies, saving TBs of fleet RAM and extra TCP stack traversals.","cilium-ebpf-cell-architecture"],
  ["MLA Matrix Absorption","潜注意力矩阵吸收","Folds MLA key/value up-projection matrices algebraically into W_Q and W_O during inference so compressed latent vectors never expand back to full MHA KV in HBM.","mla-dualpipe-kv-pool"],
  ["Decoupled RoPE Pathway","解耦旋转位置通路","Dedicated narrow positional key/query vector (e.g. d_R=64) paired with MLA latent vectors so rotary phases remain position-sensitive without breaking matrix absorption.","mla-dualpipe-kv-pool"],
  ["DualPipe Bidirectional Overlap","双向对称微批重叠","Mirrors pipeline endpoints to inject microbatches from both ends simultaneously, halving pipeline bubbles and hiding cross-node MoE All-to-All inside local GEMMs.","mla-dualpipe-kv-pool"],
  ["Disaggregated RDMA KV Memory Pool","跨机 RDMA KV 记忆池","Pools host DRAM and NVMe across serving nodes over RDMA so 128K warm-prefix requests fetch KV blocks in ~378 ms instead of paying 4.2s full prefill recomputation.","mla-dualpipe-kv-pool"],
  ["Set-of-Mark (SoM) Visual Grounding","视觉数字角标锚定","Fuses accessibility-tree bounding boxes onto GUI screenshots as numbered [#1..#N] tags, cutting HiDPI coordinate click errors below 1.8% and vision tokens by 3.2x.","multimodal-computer-use-cascades"],
  ["DOM Quiescence Barrier","界面静默同步屏障","Enforces post-action layout, animation, and in-flight XHR stabilization (e.g. 180 ms quiet window) before capturing the next GUI observation frame.","multimodal-computer-use-cascades"],
  ["Verifier-Gated Model Cascade","验证器门控模型级联","Routes ~74% of routine GUI/tool steps through a fast small model gated by deterministic post-condition checks, escalating only ambiguous steps to a frontier model (-70% cost).","multimodal-computer-use-cascades"],
  ["Inline Bitmap Filtered HNSW","前置位图向量图检索","Evaluates tenant/ACL bitmaps on every HNSW neighbor hop rather than post-filtering global Top-K, preventing zero-hit starvation for selective filters.","vector-hybrid-search"],
  ["BFD Lossless Sequence Packing","最佳适应无损序列装箱","Packs variable-length documents via Best-Fit Decreasing with cu_seqlens block-diagonal masks to cut <PAD> FLOP waste from ~52% to <6% with zero cross-doc leakage.","ai-data-mixing-packing"],
  ["Two-Stage Pinned-DRAM Checkpointing","两阶段锁页异步快照","Copies GPU optimizer shards to pinned host DRAM at 300 GB/s (~3.2s pause) so training resumes immediately while background workers flush to object storage.","megascale-goodput"],
  ["NCCL In-Process Flight Recorder","集合通信飞行记录仪","Ring-buffers recent collective op metadata and sequence IDs inside every rank to pinpoint the exact hung or straggler GPU within seconds of a watchdog timeout.","megascale-goodput"],
  ["Hysteresis Pair-Aligned Compaction","迟滞水位成对压缩","Triggers context compaction only above an 85% high-water mark down to 55% while keeping tool_use/tool_result pairs intact, preserving Prefix KV Cache across dozens of turns.","context-cache-compaction"],
  ["Out-of-Band Credential Broker","带外凭据代签网关","Keeps raw API secrets completely outside LLM prompts and sandboxes, injecting short-lived auth headers only at an egress proxy boundary after policy validation.","tool-gateway-discovery"],
  ["Path MTU (PMTU) Blackhole","路径 MTU 静默黑洞","Silent packet drop when DF=1 segments exceed an overlay tunnel MTU (e.g. 1440B) while firewalls block ICMP Type 3 Code 4; small payloads pass while >2KB responses hang.","network-diagnosis"],
  ["TCP BBR Congestion Control","BBR 带宽时延积拥塞控制","Model-based transport pacing against measured Bottleneck Bandwidth x Min-RTT instead of packet loss, preventing Mathis throughput collapse on high-RTT WAN links.","network-diagnosis"],
  ["Kingman Queueing Knee","金曼排队尾延迟拐点","Queueing law W_q ∝ ρ/(1-ρ) showing wait time jumps 4x at 80% CPU and 19x on 95% micro-bursts, dictating <=50-55% steady CPU targets for online RPCs.","cloud-compute"],
  ["Control/Data-Plane Static Stability","控制面与数据面静态稳定性","Architectural invariant ensuring existing data-plane nodes continue serving 100% traffic from local signed LKG snapshots and pre-provisioned AZ headroom when the control plane dies.","cloud-overview"],
  ["Expand-Migrate-Contract DDL","四步无损扩缩模式演进","Zero-downtime stateful schema protocol (nullable Expand -> Dual-Write & Backfill -> Switch Reads -> Contract) preserving N/N-1 image rollback safety at every step.","delivery"],
  ["PyTorch DCP Elastic Resharding","拓扑无关弹性重切分快照","Stores distributed checkpoints by global logical tensor slice coordinates instead of per-rank files, enabling seamless training resharding from 128 to 512 GPUs.","checkpoint-recovery"],
  ["Three-Phase Dual-Key Rotation","三阶段双活密钥轮转","Zero-401 credential rollover state machine: (1) publish [Key_v2, Key_v1] to verifiers while signing Key_v1, (2) flip signers to Key_v2, (3) revoke Key_v1 after 1x Max_TTL.","config-secrets"],
  ["Kubelet subPath Inode Pinning","subPath 绑定挂载不热更陷阱","Mounting a single ConfigMap/Secret file via subPath bind-mounts the initial inode directly, bypassing Kubelet ..data atomic symlink swaps until Pod restart.","config-secrets"],
  ["EndpointSlice vs. SIGTERM Race","端点摘流与进程退出竞态","Parallel K8s termination race where local SIGTERM arrives before cluster-wide kube-proxy/ALB pruning completes; cured via preStop delay + gRPC GOAWAY + bounded drain.","k8s-networking"],
  ["Balloon Overprovisioning Pods","低优占位气垫热缓冲池","Low-priority (PriorityClass -10) placeholder pods holding warm VM capacity and pre-pulled images so burst production pods preempt in <2s instead of waiting 4 minutes for cold nodes.","elasticity"],
  ["Adaptive Vegas Concurrency Limit","自适应排队延迟并发限流","Dynamically shrinks per-pod max_inflight via Little’s Law (L = λ·W) when RTT_sample drifts above no-load RTT, paired with LIFO CoDel queueing to shed overload cleanly.","elasticity"],
  ["Metastable Retry-Storm Collapse","亚稳态重试风暴死锁","Self-sustaining outage where nested retries (3x3=9x) and zombie timed-out queries pin 100% CPU indefinitely even after external user traffic drops to 1/3 baseline.","incident"],
  ["Token-Bucket Retry Budget","全局令牌桶重试预算","Caps retries at <=10% of healthy request volume at a single boundary layer so transient single-node blips retry seamlessly while fleet-wide outages fast-fail in milliseconds.","incident"],
  ["End-to-End Deadline Propagation","全链路剩余截止时间透传","Propagates remaining timeout budget (e.g. grpc-timeout) across hops so downstream workers immediately drop queued requests whose caller deadline already expired.","incident"],
  ["Honest PaLM 6ND MFU Formula","PaLM 6ND 诚实模型算力利用率","Measures strictly minimal algorithmic FLOPs per token (2N fwd + 4N bwd + 12·L·d·S_causal) against active-precision silicon peak, excluding activation-recompute HFU bloat.","training-performance"],
  ["Two-Level Shard & Ring Shuffling","分片与环形缓冲两级洗牌","Combines per-epoch 200MB WebDataset/Parquet shard permutation with per-worker 50k-sample RAM shuffle rings to achieve 10+ GB/s sequential I/O without locality overfitting.","training-storage"],
  ["Four-Step Crash-Safe Atomic Rename","四步断电原子文件发布","write(tmp) -> fsync(tmp_fd) -> rename(tmp, dst) -> fsync(parent_dir_fd) within the same filesystem, preventing 0-byte journal reorder corruption and torn reads.","storage-recovery"],
  ["8-Rail Optimized Fat-Tree Fabric","八轨导轨优化无阻塞胖树","Connects NIC_i across all cluster nodes to Rail-i Leaf switches so same-rank cross-node DP/PP collectives traverse 1 deterministic Leaf hop with zero Spine contention.","gpu-cluster"],
  ["Gray-Failure Straggler Triangulation","暗病降频慢卡交叉定界","Identifies silent thermal/ECC-throttled GPUs in <30s by correlating minimum barrier wait time with >3σ local compute/P2P latency outliers rather than blaming fast waiting peers.","gpu-cluster"],
  ["Deterministic StatefulDataLoader","有状态精确游标数据加载器","Checkpoints per-rank shard index, byte offset, shuffle-ring seed, and 4-way RNG dicts alongside model/Adam state to eliminate post-recovery data-replay loss spikes.","training-platform"],
  ["Immutable 4-Tuple Training Lineage","训练四元不可变血缘契约","Cryptographically seals Git Commit SHA, container image@sha256, LakeFS dataset snapshot + mix manifest, and parallel topology config at job submission for exact reproducibility.","training-platform"],
  ["Fused Chunked Linear Cross-Entropy","分块融合线性交叉熵内核","Streams [B·S, d] x [d, V] vocab projections and online LogSumExp gradients in SRAM tiles without materializing multi-GB FP32 logit tensors in HBM (e.g. Liger Kernel).","autograd-training"],
  ["Multi-Window Burn-Rate Alerting","多窗口错误预算燃烧率告警","Pages on-call only when both long (1h) and short (5m) windows exceed 14.4x error-budget burn simultaneously, cutting false pages while resetting 5 minutes after mitigation.","slo"],
  ["High-Cardinality Label Explosion","高基数指标标签笛卡尔爆炸","Putting unbounded IDs (user_id, request_id) into Prometheus metric labels multiplies active TSDB series into millions and triggers OOM; keep high-cardinality attributes in traces/logs.","observability"],
  ["Tail-Based Distributed Trace Sampling","尾部缓冲全链路采样","Buffers trace spans for a few seconds at collector gateways to retain 100% of 5xx errors and >P99 latency outliers while sampling routine healthy traffic at <1%.","observability"],
  ["Transactional Outbox & CDC Relay","本地同事务发件箱模式","Eliminates dual-write DB/MQ inconsistency by committing domain mutations and outbox events inside one ACID transaction, relayed asynchronously via Binlog/WAL CDC.","message-delivery"],
  ["IaC Terraform State Drift","基础设施状态账本漂移","Divergence among Git HCL code, locked state JSON, and live cloud APIs caused by out-of-band console edits; guarded via scheduled read-only plan drift detection and remote state locking.","terraform-state"],
  ["Explicit-Deny IAM Precedence","显式拒绝一票否决铁律","Zero-trust policy invariant where a single matching Explicit Deny rule unconditionally overrides any combination of Allow roles or wildcard grants.","iam-security"],
  ["128-Byte Spatial False-Sharing Padding","双缓存行空间预取对齐","Pads hot per-core ring-buffer cursors to 128 bytes (2 x 64B) to defeat Xeon adjacent pair-prefetchers and eliminate cross-socket MESI RFO invalidation storms.","cpu-cache-numa-cxl"],
  ["CXL Type-3 MGLRU Memory Tiering","CXL 无计算节点冷热页分层","Demotes cold LRU pages from 85ns local DDR5 onto ~240ns PCIe 5.0 CXL DRAM pools via kswapd while rate-limiting hint-fault promotions to cut server DRAM BOM by ~38%.","cpu-cache-numa-cxl"],
  ["XLA Power-of-Two Shape Bucketing","脉动阵列幂次形状预编译分桶","Quantizes variable sequence lengths into 6-8 pre-compiled buckets before serving traffic so XLA never triggers 25s live JIT recompilation freezes or host OOMs.","tpu-npu-accelerators"],
  ["NAND Foreground-GC Write Amplification","闪存前台垃圾回收写放大悬崖","Page-write (16KB) vs. block-erase (8MB) asymmetry causing >90%-full SSDs under random overwrites to hit 10-15x WAF; mitigated via 25% OP, periodic fstrim, and NVMe FDP.","pcie-nvme-media"],
  ["RoCEv2 ASIC PFC Watchdog","无损网络暂停风暴硬件看门狗","Hardware switch timer (100-200ms) that automatically drops/quarantines a wedged NIC spamming L2 PFC PAUSE frames before hop-by-hop backpressure freezes an entire 2,000-GPU pod.","nvlink-rdma-fabric"],
  ["Kleppmann Monotonic Fencing Token","单调递增代际剑栏令牌","Monotonic lock epoch validated atomically by downstream storage (rejecting epoch < max_seen_epoch) so a worker waking from a 25s GC pause cannot corrupt state after lease loss.","durable-workflows"],
  ["Out-of-Band BROWSER_HOST_FACTS","特权宿主带外浏览器事实清单","Unforgeable Chromium-host telemetry reporting true visited/blocked origins and payment gates directly to the parent agent, defeating web indirect prompt-injection spoofing.","subagent-browser-harness"],
  ["VMGENID Snapshot CSPRNG Reseeding","微虚机快照克隆熵池重混洗","128-bit ACPI hardware generation interrupt injected on Firecracker snapshot restore so cloned kernels and runtimes reseed PRNGs immediately, preventing catastrophic AES-GCM/TLS nonce reuse.","firecracker-microvm"],
  ["Token-Budgeted Chunked Prefill","定额分块预填充融合调度","Slices long 32K prompts into ~2K chunks piggybacked alongside active 1-token Decode steps on every tick, eliminating 1.4s Decode ITL freezes while sharing HBM weight reads.","model-serving"],
  ["CFS Multi-Core Quota Throttling","CFS 多核并行配额节流陷阱","A 16-thread container with a 200ms/100ms (2-CPU) CFS quota burns its entire budget in 12.5ms of parallel burst and gets frozen for 87.5ms even on an 85%-idle host.","linux-resource"],
  ["eBPF Off-CPU Block Flamegraph","内核调度切出阻塞火焰图","Hooks kernel sched_switch events via eBPF to attribute exact wall-clock sleep stacks across mutex contention, page-cache I/O faults, socket waits, and CFS throttling.","linux-resource"],
  ["Lua Monotonic Version Cache Fencing","缓存版本号原子条件回填","Prevents paused slow readers from overwriting fresher DB updates in Cache-Aside Redis by validating incoming_ver > max_seen_ver inside an atomic Lua CAS.","cache-consistency"],
  ["Auxiliary-Loss-Free MoE Bias Balancing","无辅助损失动态偏置路由均衡","Balances expert shard load via a gradient-free per-expert bias term b_i added only during Top-K selection while preserving clean unbiased gating weights g_i.","moe-routing"],
  ["OpenMetrics Trace Exemplars","直方图追踪样本锚点","Attaches sampled trace_id pointers directly onto high-latency Prometheus histogram buckets without adding unbounded user_id labels to TSDB inverted indexes.","observability"],
  ["Geo-Unitized RZone Active-Active","按用户分片单元化异地多活","Homes each user shard deterministically inside one self-contained regional cell (1.5ms local 3-AZ quorum writes + async cross-region standby with <45s fenced failover).","resilience"],
  ["EPOLLET Drain-Until-EAGAIN Rule","边缘触发非阻塞读干铁律","Linux Edge-Triggered epoll notifies only on empty-to-readable buffer transitions; handlers must loop non-blocking reads until EAGAIN or residual bytes stall forever.","tcp-event-loop"],
  ["Singleflight Stampede Coalescing","热点缓存击穿单飞合并","Deduplicates thousands of concurrent cache-miss requests for an expired hot key into one in-flight database query whose result fans out to all waiting callers.","cache-consistency"],
  ["Roofline Ridge Arithmetic Intensity","屋顶线算力带宽拐点强度","Hardware balance ratio (Peak FLOPS / Peak Memory Bandwidth, ~295 FLOPs/Byte on H100 FP16) separating memory-bandwidth-bound Decode (~1 FLOP/B) from compute-bound GEMMs.","roofline-model"],
  ["Grouped-Query Attention (GQA) KV Sharing","分组查询注意力显存缩减","Shares 1 Key/Value head pair across G (e.g. 8) Query heads, slashing KV-cache HBM footprint and per-step Decode memory traffic by 8x with negligible perplexity loss.","attention-mechanics"],
  ["SwiGLU 8/3d Tensor-Core Alignment","门控前馈网参数等价对齐","Three-matrix gated FFN scaling hidden width to (8/3)d rounded to multiples of 256 so total parameter count (12d^2) matches classic 4d MLPs at peak Tensor Core efficiency.","transformer-block"],
  ["YaRN Frequency-Split RoPE Scaling","分频旋转位置编码长窗外推","Preserves high-frequency RoPE dimensions for sharp local token order while interpolating low-frequency dimensions and attention temperature to scale context cleanly to 128K+.","position-encoding"],
  ["1F1B Pipeline Bubble Ratio (p-1)/m","一前向一反向微批气泡收敛","Interleaves forward and backward micro-batches across p pipeline stages so peak activation memory caps at p micro-batches and idle bubble fraction shrinks to (p-1)/m.","tensor-parallel-math"],
  ["Agent pass^k Compound Reliability","智能体连续 k 次全胜可靠度","Measures p^k consistency across k trials (where an 80%-accurate agent collapses to 32.8% at k=5), exposing brittle stochastic tool loops hidden by optimistic pass@k.","agent-evaluation"],
  ["Kingman Queueing Knee Utilization","排队论高水位非线性延迟拐点","Wait time scales proportional to rho/(1-rho) × variance; running thread pools or GPUs at 95% utilization multiplies queueing tail latency 19x compared with 50% load.","concurrency-pools"],
  ["r^k Cascading Retry Amplification","多跳级联重试指数放大风暴","Retrying r times across k microservice hops multiplies leaf DB load by r^k (3^4 = 81x!); mitigated via single-layer retries, <=10% global retry budgets, and deadline propagation.","distributed-systems"],
  ["Full-Jitter Exponential Backoff","全抖动随机退避防同步脉冲","Draws retry sleep uniformly from [0, min(cap, base * 2^attempt)] to de-correlate thousands of simultaneously failing clients and eliminate synchronized retry spikes.","distributed-systems"],
  ["Container PID-1 Zombie & SIGTERM Trap","容器一号进程信号屏蔽与孤儿收割","Linux ignores unhandled SIGTERM sent to PID 1 and leaks zombie child entries unless an init reaper (tini / --init) forwards signals and calls waitpid.","container-runtime"],
  ["OverlayFS Copy-Up Open Stall","联合文件系统首次写上拷阻塞","Opening a large read-only lowerdir image file with O_RDWR blocks open() synchronously while the kernel copies the entire file to upperdir; mount mutable data on Volumes.","container-runtime"],
  ["K8s EndpointSlice vs. SIGTERM Drain Race","滚动摘流与容器终止异步竞态","Pod deletion fires kubelet SIGTERM and EndpointSlice removal in parallel; add a 5-10s preStop hook before draining in-flight sockets so ingress proxies stop routing first.","k8s-workloads"],
  ["HPA Requests-Denominator Misscaling","自动扩缩分母配置失真与冷启时差","Kubernetes HPA computes utilization relative to requests.cpu (not limits) and lags flash spikes by 60-90s of boot warmup; pair accurate requests with KEDA queue-depth triggers.","k8s-autoscaling"],
  ["MQ Visibility-Timeout Lease Heartbeat","消息可见性超时动态心跳续租","Extends broker message invisibility leases periodically while a live worker is still processing slow jobs, preventing premature redelivery and concurrent duplicate execution.","message-delivery"],
  ["Lossless Semi-Sync AFTER_SYNC Commit","无损半同步复制先确认后引擎提交","Holds InnoDB local commit until at least one replica ACKs binary-log receipt, guaranteeing zero phantom reads if the primary crashes before failover.","mysql-replication"],
  ["Byte-Level BPE Fertility & Compute Tax","字节级子词切分膨胀率与算力税","Poorly covered scripts/digits fragment into 3x more BPE tokens, inflating O(S^2) Prefill compute by 9x and shrinking usable context capacity.","tokenization-embedding"],
  ["SIMT 32-Thread Warp Branch Divergence","线程束条件分支掩码串行退化","Divergent if/else paths inside a 32-thread GPU warp execute serially under complementary active-lane predicates, halving effective SIMT instruction throughput.","gpu-execution"],
  ["Shared-Memory 32-Bank Stride Padding","片上共享内存存储体冲突错位填充","Adding +1 column padding to SRAM tile rows shifts column-wise thread accesses across all 32 banks, eliminating 32-way serialized bank-conflict stalls.","gpu-execution"],
  ["Megatron Conjugate f/g Tensor Sharding","行列配对张量并行共轭通信算子","Column-parallel W1 paired with row-parallel W2 eliminates intermediate MLP collectives, requiring just 1 AllReduce in forward (g) and 1 conjugate AllReduce in backward (f).","tensor-parallel-math"],
  ["CUDA Graph CPU Launch-Bubble Capture","计算图录制消除驱动发射气泡","Captures hundreds of microsecond Decode kernels into a single replayable GPU execution graph, eliminating 5-10us per-kernel CPU driver launch overhead.","operator-profiling"],
  ["AWQ / SmoothQuant Outlier Channel Scaling","激活离群通道等价数学迁移量化","Rescales persistent 100x outlier activation channels into offline weight columns (X/s * sW) so low-bit INT4/INT8 quantization preserves full-precision perplexity.","quantization-serving"],
  ["5-Tuple Bitwise-Exact Checkpoint State","五元组全状态确定性断点续训","Persists FP32 master weights, Adam moments (m,v), LR schedule step, per-rank CPU/CUDA RNG states, and exact DataLoader shard offsets via atomic two-phase manifest swaps.","checkpoint-recovery"],
  ["Data-Plane Static Stability","数据面脱离控制面静态稳定铁律","Architectural invariant requiring existing data-plane nodes/proxies to keep serving live traffic from last-known-good local state even during a 100% control-plane blackout.","cloud-overview"],
  ["Hypervisor CPU Steal Time (%st)","虚拟化宿主机物理核被窃取时间","Percentage of time a runnable guest vCPU waits involuntarily in the hypervisor queue because noisy co-located tenant VMs are occupying physical host cores.","cloud-compute"],
  ["Bandwidth-Delay Product (BDP) Window Cap","带宽时延积接收窗口吞吐上限","Maximum single-TCP throughput equals min(cwnd, rwnd) / RTT; an undersized 4MB socket buffer caps a 10Gbps transoceanic link (150ms RTT) to just ~213 Mbps.","network-diagnosis"],
  ["WaitForFirstConsumer Topology PVC Binding","延迟至首容器调度确定可用区绑盘","Defers cloud block-volume provisioning until the K8s scheduler picks a concrete node AZ, preventing cross-AZ unmountable PVC/Pod deadlocks.","k8s-storage"],
  ["ConfigMap subPath Inode Freeze Trap","单文件子路径挂载丧失符号链接热更新","Mounting a ConfigMap key via subPath binds the original file inode directly instead of the atomic ..data symlink, permanently disabling live config reloads.","config-secrets"],
  ["Dual-Valid Overlapping Key Rotation","新旧双钥匙并存无感零停机轮换","Four-phase secret rotation: accept (v1 + v2) at verifiers -> roll out v2 to callers -> audit zero v1 usage for 24h -> revoke v1 cleanly.","config-secrets"],
  ["3-AZ 53% Steady-State Capacity Ceiling","三机房容灾日常五成水位硬红线","Surviving a full 1-of-3 AZ blackout while keeping surviving zones below the 80% queueing knee caps normal daily cluster utilization at (2/3) * 80% = 53.3%.","elasticity"],
  ["6d Attention-vs-FFN FLOP Crossover","注意力反超前馈网算力序列长度拐点","Per-layer self-attention FLOPs (4BS^2d) overtake SwiGLU FFN FLOPs (24BSd^2) once context length S exceeds 6 * d_model (e.g. S > 24,576 at d = 4,096).","transformer-model"],
  ["Cross-Shard Global Grad-Norm AllReduce","混合并行分片全局梯度范数归约裁剪","Sums squared parameter gradients across all non-replicated TP, PP, and ZeRO-3 process groups via scalar AllReduce(SUM) before taking sqrt for mathematically exact clipping.","autograd-training"],
  ["Reverse-Layer 25MB DDP Bucket Overlap","反向逆序参数分桶通信计算重叠","Packs backward gradients in reverse layer order (Layer L -> 1) into 25MB buckets so Ring AllReduce launches immediately behind lower-layer backward GEMMs.","training-communication"],
  ["Python Refcount Copy-on-Write Worker Leak","多进程列表引用计数脏页写放大泄漏","Reading Python list/dict objects inside forked DataLoader workers increments PyObject refcounts and dirties 4KB pages, multiplying RAM N-fold; fix via NumPy/Arrow arrays.","data-pipeline"],
  ["All-or-Nothing Atomic Gang Scheduling","整组齐聚原子预留防互锁调度","Binds multi-node collective GPU jobs only when 100% of required ranks fit simultaneously (Kueue / Volcano), eliminating partial-allocation dining-philosophers deadlocks.","gpu-scheduling"],
  ["externalTrafficPolicy Local Source-IP Fidelity","节点本地直通保客户端真实源地址","Disables cross-node kube-proxy SNAT hops to preserve real client source IPs and cut 1 network hop, requiring topology-balanced pod placement across ingress nodes.","k8s-networking"],
  ["Double-Binary-Tree O(log N) AllReduce","双二叉树对数跳数大规模集合归约","Replaces 2N-hop linear-latency Ring AllReduce on small/medium collective payloads at 1,000+ GPUs with O(log N) tree height while preserving full bidirectional link bandwidth.","training-communication"],
  ["Priority-Tiered Admission Load Shedding","按业务关键度分级主动丢弃保核削峰","Drops Tier-2/3 background and recommendation traffic at ingress first during overload spikes so Tier-0 checkout/auth SLOs remain 100% intact.","elasticity"],
  ["Expand-and-Contract Zero-Downtime Schema","扩张回填收缩三步无感库表迁移","Migrates live DB columns across mixed v1+v2 fleets in 3 safe releases: add nullable column + dual-write -> backfill & cut over reads -> drop legacy column.","delivery"],
  ["Readiness-Probe Shared-DB Cascade Trap","就绪探针深绑共享数据库引发全网摘流雪崩","Querying a shared DB inside Kubernetes readinessProbes causes transient DB blips to simultaneously unready 100% of app pods, triggering a total ingress 503 blackout.","cloud-service-lab"],
  ["Recursive Synthetic Model Collapse","自举合成语料多代训练尾部坍缩","Training generations of models purely on unfiltered synthetic outputs erodes tail distributions and variance; prevented via real-data anchoring and sandbox execution verifiers.","ai-synthetic-data"],
  ["Native-Resolution Dynamic Patch Packing (NaViT)","原生比例动态视觉分块序列装箱","Tokenizes variable-aspect images into native patches packed with 2D RoPE and block-diagonal masks, preserving fine OCR detail lost by 224x224 square resizing.","ai-multimodal-flywheel"],
  ["Critical Batch Size (Gradient Noise Scale)","临界批大小与梯度信噪比边际拐点","Batch threshold B_crit beyond which doubling global batch size no longer halves optimization steps needed for convergence, inflating total GPU-hours and $/token.","training-performance"],
  ["45-Second Pre-Flight GPU Cluster Burn-In","分布式作业启动前硬件与通信体检门禁","Automated pre-job check validating HBM ECC, PCIe Gen5 width, NVLink bandwidth, and RoCE AllReduce baselines to quarantine sick nodes before gang launch.","gpu-cluster"],
  ["NCCL_SOCKET_IFNAME Bridge Deadlock","跨机集合通信误绑容器虚拟网桥死锁","Failing to exclude docker0/virbr0 lets ranks advertise unroutable 172.17.x.x IPs to c10d TCPStore, hanging multi-node rendezvous inside init_process_group.","multinode-lab"],
  ["Floating-Point Atomic-Add Non-Associativity","并发浮点原子累加乱序非结合律漂移","Because (a+b)+c != a+(b+c) in IEEE-754 floats, non-deterministic GPU atomicAdd scheduling shifts gradients by ~1e-6 unless fixed-tree deterministic kernels are enabled.","training-lab"],
  ["Job-Attempt-Worker Fencing Hierarchy","三层训练作业企图代际隔离状态机","Separates logical immutable Jobs from monotonic retry Attempts so zombie workers from a crashed attempt can never corrupt checkpoints of the newly spawned attempt.","training-platform"],
  ["K8s JobSet / PyTorchJob Indexed Gang Controller","有角色序号与联动重启的分布式训练控制器","Provides deterministic rank-0 master DNS discovery, gang co-scheduling, and exit-code-aware failure policies missing from stateless Kubernetes Deployments.","kubernetes-training"],
  ["Hash-Locked Model Artifact Bundle","权重分词器聊天模板强绑定不可变制品束","Cryptographically pins .safetensors weights, tokenizer.json, chat_template.jinja, and engine flags together so mismatched chat templates never silently tank accuracy.","ai-lifecycle"],
  ["Full-Stack Production Readiness Review (PRR)","云智一体上线前容量混沌与止血通关评审","Pre-launch gate auditing end-to-end bottleneck sizing, 5 chaos fault-injection drills, idempotent effect ledgers, cost circuit breakers, and 5-minute 3AM runbooks.","production-readiness"],
  ["Dark / Shadow Traffic LLM Mirroring","线上真实请求异步双跑影子灰度验真","Tees 1-5% of live prompts asynchronously to a candidate quantized/engine pool (discarding responses) to validate output KL divergence and tail latency at zero user risk.","ai-lifecycle"],
  ["Active Hard-Example Telemetry Flywheel","线上高熵犹豫与失败轨迹自动挖掘飞轮","Mines high-entropy/user-edited/verifier-failed production interactions through PII scrubbing and 13-gram decontamination back into targeted post-training mixes.","ai-multimodal-flywheel"],
  ["Feature-Flag Sunset & Combinatorial Debt Guard","动态特性开关过期清理防组合状态爆炸","Enforces mandatory 30-day retirement TTLs and tested default-off states on release flags so dormant flags never revive catastrophic untested code paths.","delivery"],
  ["Linux Pressure Stall Information (PSI)","Linux资源失速压力指标","Kernel /proc/pressure/{cpu,memory,io} accounting measuring exact wall-clock stall ratios (some vs full) to trigger load shedding long before average CPU hits 100%.","linux-resource"],
  ["cgroup v2 memory.high Elastic Throttling","内存高水位同步回收节流线","Soft-throttle boundary below memory.max that forces allocating threads into synchronous page reclaim and backpressure instead of immediate Exit-137 OOM kills.","virtual-memory-oom"],
  ["InnoDB Gap-Lock Concurrent Insert Deadlock","间隙锁重叠兼容与并发插入死锁","Under REPEATABLE READ, two transactions locking a missing range via SELECT FOR UPDATE both acquire shared-compatible gap locks and then mutually deadlock upon INSERT.","database-index-locks"],
  ["etcd MVCC Revision Compaction & BoltDB Defrag","etcd历史修订裁剪与物理碎片整理","Pairs periodic logical MVCC revision compaction with rolling member-by-member physical BoltDB defragmentation to prevent 8GB quota NOSPACE read-only lockouts.","control-plane-consensus"],
  ["Pod SIGTERM vs EndpointSlice Drain Race","容器停机信号与网关摘流并发竞态","Because kubelet SIGTERM runs concurrently with asynchronous EndpointSlice/Envoy propagation, pods must sleep 5-10s in preStop before closing listeners to prevent 502s.","k8s-workloads"],
  ["Combinatorial Shuffle Sharding (Virtual Bulkheads)","组合洗牌分片爆炸半径隔离","Assigns each tenant a unique k-of-N worker subset so a poison-pill tenant crashing its k workers impacts only 1/C(N,k) peers (0.00016% at k=4, N=64 vs 12.5% standard sharding).","resilience"],
  ["CUDA Register Pressure & Occupancy Cliff","SM寄存器分摊上限与驻留线程束断崖","Exceeding per-thread register thresholds across an SM 65,536-register file halves resident warps or spills variables to local memory, crippling HBM latency hiding.","gpu-execution"],
  ["FP8 Roofline Ridge-Point Doubling (591 FLOPs/B)","FP8算力翻倍导致屋顶线平衡点右移","Doubling H100 Tensor Core peak to 1,979 TFLOPS at fixed 3.35 TB/s HBM3 bandwidth shifts the compute-bound ridge from 295 to 591 FLOPs/Byte, requiring larger batches or fusion.","roofline-model"],
  ["FlashAttention-3 Hopper Warp-Specialized Ping-Pong","FA3异步TMA与WGMMA双线程束乒乓重叠","Overlaps asynchronous Hopper WGMMA matrix multiplies on one warp group with SFU exp() softmax rescaling on another plus TMA loads, reaching ~75% H100 FLOPs utilization.","flash-attention-io"],
  ["Node-Limited MoE Routing & EPLB Hot Replication","跨节点受限专家路由与热点专家动态复制","Caps per-token routed target nodes (M<=4) to bound IB/RoCE All-to-All fanout while replicating hot experts redundantly across EP ranks during inference.","moe-routing"],
  ["Asymmetric Clip-Higher (DAPO Entropy Preservation)","非对称放宽上裁剪边界防策略熵坍缩","Decouples PPO/GRPO clipping into eps_low=0.20 and eps_high=0.28 so rare high-advantage reasoning tokens can grow in probability without premature entropy collapse.","ppo-dpo-grpo"],
  ["GRPO Zero-Variance Group Dynamic Filtering","全对全错零方差采样组动态剔除补采","Filters rollout prompt groups where all G completions score identically (std=0, zero gradient) and dynamically backfills informative mixed-outcome groups.","ppo-dpo-grpo"],
  ["UID-Separated Two-Process RLVR Judge Isolation","双进程跨用户权限隔离防代码篡改判题","Executes untrusted LLM code under an unprivileged UID without test-fixture visibility while an isolated judge UID grades outputs, blocking monkey-patch reward hacks.","rl-verifier-sandbox"],
  ["Container /dev/shm 64MB tmpfs SIGBUS Crash","容器默认64MB共享内存耗尽SIGBUS崩溃","Default 64MB Docker/K8s /dev/shm causes lazy mmap page faults in PyTorch DataLoader and NCCL SHM to raise uncatchable hardware SIGBUS crashes unless backed by 64Gi memory emptyDir.","gpu-cluster"],
  ["Zero-TTFT Async Shadow LLM-as-a-Judge","零首字延迟损耗异步旁路在线轨迹评测","Samples 1-5% of live multi-agent OpenTelemetry trajectories off the critical path for automated rubric grading, catching prompt/tool regressions at 0ms user latency cost.","agent-observability"],
  ["perf c2c Remote HITM (False-Sharing Counter)","跨路修改态缓存行命中伪共享计数器","Definitive PMU event showing a load hitting a Modified cache line in a remote socket private cache, pinpointing exact struct offsets suffering false sharing.","cpu-cache-numa-cxl"],
  ["XLA GSPMD Automatic Sharding Compiler","XLA逻辑网格自动分布式并行编译器","Propagates lightweight logical tensor-mesh annotations across the entire HLO graph to synthesize optimal AllGather/ReduceScatter collectives and compute overlap.","tpu-npu-accelerators"],
  ["IOMMU Pass-Through DMA Bypass (iommu=pt)","宿主机可信设备DMA恒等映射免页表击落","Bypasses dynamic per-IOVA page-table allocation and IOTLB shootdowns for trusted bare-metal 400G NICs and GPUs while retaining SR-IOV capability.","pcie-nvme-media"],
  ["Rail-Optimized GPU Clos Network Topology","同轨网卡直连优化的超节点网络拓扑","Connects same-index NICs across GPU servers into dedicated Rail Leaf switches so intra-node NVSwitch + single-hop rail switching eliminates massive cross-rail spines.","nvlink-rdma-fabric"],
  ["epoll EPOLLET EAGAIN Drain Starvation Bug","边缘触发未读至EAGAIN引发套接字假死","Under edge-triggered epoll, stopping before read() returns EAGAIN leaves unread bytes stranded without future wakeup events, hanging requests indefinitely.","tcp-event-loop"],
  ["conntrack Parallel DNS UDP Race (5s Stall)","并发A与AAAA域名查询连接跟踪丢包毛刺","Concurrent IPv4 A and IPv6 AAAA UDP packets sharing one source port can collide during Linux conntrack insertion, silently dropping one packet into a 5-second timeout.","vpc-network"],
  ["InnoDB Doublewrite Buffer (Torn-Page Guard)","双写缓冲防止16KB数据页断电半写损坏","Sequential staging area that persists full 16KB pages before random data-file flushes so partial 4KB sector power-loss writes can be reconstructed before Redo replay.","mysql-recovery"],
  ["Singleflight Request Coalescing (Stampede Shield)","单飞请求合并防御热点缓存过期踩踏","Deduplicates thousands of concurrent misses on an expired hot key into a single in-flight database query whose result fans out to all waiting callers.","cache-consistency"],
  ["Cilium eBPF Maglev Consistent-Hash Load Balancing","内核eBPF确定性排列哈希无损扩缩负载均衡","Uses 65,537-slot permutation tables in XDP/TC to distribute L4 flows statelessly across gateways while keeping 98%+ active TCP connections stable during node scaling.","cilium-ebpf-cell-architecture"],
  ["Multi-Window Multi-Burn-Rate SLO Alerting","长短双窗口错误预算燃烧率精准告警","Pages on-call only when both long and short windows (e.g. 1h + 5m at 14.4x burn) breach simultaneously, eliminating flapping false alarms while resetting within 5m of recovery.","slo"],
  ["Selective Activation Checkpointing (Attention-Only)","仅重算高显存低算力注意力中间态的选择性检查点","Discards O(s^2) softmax/dropout intermediates while keeping expensive linear GEMM outputs, saving ~65% attention activation HBM for under 2% extra FLOPs.","gpu-memory"],
  ["Zero-Bubble Pipeline Parallelism (Split B / W)","拆分激活求导与权重求导填平气泡的流水线并行","Splits backward passes into critical-path activation gradients (B) and deferrable weight gradients (W) slotted into pipeline warmup/cooldown gaps to approach 0% bubble waste.","distributed-training"],
  ["W4A16 Marlin vs W8A8 FP8 Batch Crossover","4比特仅权重量化与原生FP8的批量性能交叉点","W4A16 wins at small Decode batches (B<=32) via 2x lower HBM weight traffic, whereas native W8A8 FP8 overtakes it at B>=64 once compute and dequantization ALU dominate.","quantization-serving"],
  ["MLA Matrix Absorption (Zero-Expansion Decode)","多头潜注意力推理期上下投影矩阵吸收技巧","Folds key up-projection W^UK into query W^UQ and value W^UV into output W^O so autoregressive Decode attends directly over 512-d compressed latents without expanding KV.","mla-dualpipe-kv-pool"],
  ["CaMeL Taint-Tracked Agent Dataflow Isolation","防间接提示词注入的污点数据流与控制流隔离","Labels untrusted retrieved web/email content as tainted capabilities and blocks tainted values from controlling outbound URLs, recipients, or privileged tool arguments.","agent-security"],
  ["Kingman Queueing Knee (rho/(1-rho) Amplification)","排队拐点双曲线延迟放大定律","Explains why p99 latency explodes hyperbolically above 80-85% pool utilization as bursts interact with rho/(1-rho); mandates <=70% steady-state capacity targets.","concurrency-pools"],
  ["Same-Pool Parent-Child Starvation Deadlock","同线程池父子嵌套同步等待饥饿死锁","Occurs when parent tasks occupy all N worker threads while blocking synchronously on child tasks queued behind the exact same bounded pool; prevented via isolated child pools or async continuations.","concurrency-pools"],
  ["Firecracker userfaultfd Working-Set Prefetch","微虚拟机快照恢复热点页流式预取","Eliminates 100k+ synchronous 4KB KVM EPT demand-paging exits after 5ms snapshot restore by streaming contiguous 2MB hot working-set chunks ahead of vCPU execution.","firecracker-microvm"],
  ["VMGENID Snapshot Entropy Reseeding Gate","克隆微虚拟机硬件代际中断与随机数重注熵","Prevents cloned microVMs from emitting identical TLS nonces and UUIDs by reseeding guest kernel CRNG and user-space OpenSSL/language PRNGs before serving requests.","firecracker-microvm"],
  ["Two-Phase Immutable Manifest Checkpoint Commit","对象存储无目录锁两阶段原子清单提交","Uploads rank shards via invisible Multipart Uploads, verifies all ETags on Rank 0, and flips a single conditional PUT pointer (If-Match) for atomic crash-safe visibility.","training-storage"],
  ["MySQL Lossless Semi-Sync (AFTER_SYNC)","无损半同步复制提交前等待位点","Holds InnoDB engine commit after binlog flush until at least one replica fsyncs its relay log, closing the AFTER_COMMIT local phantom-read window on primary crash.","mysql-replication"],
  ["K8s Unfiltered LIST Deserialization OOM Storm","控制面全量LIST十倍反序列化内存放大风暴","Concurrent cluster-wide LIST calls bypassing the Watch Cache expand ~10x into Go heap structs and JSON buffers inside kube-apiserver; mitigated via Watch Cache and node-scoped selectors.","kubernetes-basics"],
  ["Kubernetes API Priority and Fairness (APF)","API优先级与公平性洗牌分片控制面限流","Protects kube-apiserver from rogue clients via priority queues, combinatorial shuffle sharding, and dynamic LIST seat-width scaling so kubelet heartbeats never starve.","kubernetes-basics"],
  ["topologySpreadConstraints matchLabelKeys","滚动发布新版本独立拓扑均衡核算键","Scopes pod-template-hash into AZ skew calculations so incoming ReplicaSet revisions balance cleanly (4:4:4) without interference from terminating old-revision pods.","scheduling-resources"],
  ["K8s ndots:5 Eight-Fold DNS Amplification","容器默认五点阈值引发的八倍DNS查询与连接跟踪风暴","Default ndots:5 forces external domains (<5 dots) through 3 internal search suffixes × A/AAAA (8 UDP packets), exhausting host nf_conntrack tables unless FQDN dots or NodeLocal DNSCache are used.","k8s-networking"],
  ["Megatron Sequence Parallelism (SP Activation Split)","序列并行零通信增量切分归一化激活显存","Replaces pure-TP AllReduce with ReduceScatter + AllGather along the sequence axis so RMSNorm, residual, and Dropout activations shard 1/TP across GPUs at zero extra NVLink bytes.","tensor-parallel-math"],
  ["Lance Random-Access Multimodal Columnar Format","面向AI随机采样与零拷贝演化的列式数据湖格式","Provides O(1) row-offset point lookups (50-100x less I/O amplification than Parquet row-groups on 3% quality sampling) plus zero-copy score-column evolution without rewriting media blobs.","ai-data-mixing-packing"],
  ["CPython fork() Refcount Copy-on-Write OOM","Python多进程只读列表引用计数写时复制内存爆炸","Reading shared Python lists/dicts in forked DataLoader workers mutates object-header ob_refcnt, dirtying 4KB pages into N-fold physical RAM copies; cured via zero-refcount Arrow/memmap arrays.","ai-multimodal-flywheel"],
  ["CUDA Virtual Memory Sleep/Wake (cuMemUnmap)","基于固定虚拟地址解映射物理页的共卡休眠唤醒","Releases hundreds of GBs of colocated vLLM KV physical HBM during RL training via cuMemUnmap while preserving fixed virtual addresses so captured CUDA Graphs never require 30s re-capture.","rl-post-training"],
  ["Contextual Chunk Header Retrieval (Orphan-Pronoun Fix)","前置篇章面包屑与去代词背景头的上下文检索增强","Prepends prompt-cached document hierarchy and pronoun-resolved context summaries to every chunk before hybrid BM25 + Dense indexing, cutting enterprise RAG retrieval misses by ~50-67%.","agent-retrieval"],
  ["OverlayFS Full-File Copy-Up Stall","联合文件系统首次写整文件同步上拷停顿","First writable open() on a multi-GB base-image file synchronously copies the entire file from LowerDir to UpperDir before returning; bypassed via native Volume mounts.","container-runtime"],
  ["CSI WaitForFirstConsumer Topology Binding","延迟至调度落点确定后再同区建盘绑定","Defers zonal PVC provisioning until kube-scheduler selects a concrete node with sufficient GPU/RAM, eliminating cross-AZ volume-affinity scheduling deadlocks.","k8s-storage"],
  ["kubelet ..data Atomic Symlink Swap & subPath Pin","配置卷双层符号链接原子热更与subPath锁死盲区","kubelet atomically flips ..data symlinks to prevent torn config reads, whereas subPath bind-mounts pin the original file inode and disable hot-reloads permanently.","config-secrets"],
  ["Kafka max.poll.interval Rebalance Livelock","单批消费超时引发的无限重平衡与重复投递活锁","Oversized poll batches exceeding max.poll.interval.ms under slow RPCs evict consumers before offset commit, looping un-acked batches endlessly across peers.","message-delivery"],
  ["Terraform Declarative moved & removed Blocks","声明式状态地址无损迁移免销毁重建语法块","Remaps resource addresses across module refactors or state splits with zero cloud resource destruction (0 to destroy), protecting stateful production databases.","terraform-state"],
  ["OIDC Workload Identity sub-Pinning Guard","零静态密钥工作负载联邦与精确主体防混淆越权","Exchanges short-lived projected JWTs for STS roles without static AK/SKs; requires strict StringEquals pinning on sub (namespace/SA or repo/main) to block privilege escalation.","iam-security"],
  ["Overprovisioned Priority Balloon Warm Pool","低优占位气球Pod实现秒级抢占免冷启扩容池","Runs PriorityClass -10 pause pods on pre-pulled warm nodes so burst scale-out pods preempt capacity in <2s while background node autoscalers replenish headroom.","elasticity"],
  ["Additive Histogram Bucket Quantile Merging","可加直方图全局合桶求分位数防平均p99失真","Sums raw _bucket counters across all replicas before evaluating histogram_quantile(0.99), avoiding the mathematical fraud of averaging per-pod p99s.","observability"],
  ["Trace-ID-Routed Tail-Based Sampling","按追踪ID哈希汇聚的尾部100%异常留存采样网关","Buffers complete spans per trace_id for 5-10s before sampling so 100% of 5xx errors and tail-latency anomalies are captured while down-sampling healthy baseline traffic.","observability"],
  ["Metastable Retry Amplification & 10% Retry Budget","亚稳态连环重试风暴与客户端百分之十自适应重试预算","Caps per-client retries at <=10% of healthy traffic alongside single-layer retries, Full Jitter, and deadline propagation so transient blips never lock clusters in zombie overload.","incident"],
  ["YaRN Wavelength-Partitioned RoPE Scaling","分频段波长保持局部精度与注意力温度补偿长窗外推","Leaves high-frequency short-wavelength RoPE dimensions unscaled while interpolating out-of-bound low frequencies and sharpening Softmax temperature for 128K+ contexts.","position-encoding"],
  ["Per-Head QK-Norm & Output Logit z-loss","注意力查询键归一化与配分正则根治预训练损失尖峰","Applies RMSNorm to Q and K before RoPE to upper-bound pre-softmax dot products while 1e-4 log^2(Z) z-loss prevents BF16 vocabulary logit overflow spikes.","autograd-training"],
  ["Cycle-Walking Feistel Bijective O(1) Shuffler","基于密码学可逆置换网络的无内存十亿样本确定性洗牌","Generates collision-free random permutations over billions of training samples in 16 bytes of RAM, enabling O(1) exact mid-epoch resume from a single global sample counter.","data-pipeline"],
  ["EAGLE / MTP Feature-Level Speculative Draft Head","复用顶层语义特征的超轻量多词元投机头与动态步长降级","Predicts multi-token drafts (>82% acceptance) from top hidden states without a separate 7B draft model, dialing draft length gamma->0 automatically above Compute-Bound batch knees.","speculative-decoding"],
  ["Bounded-Load Radix-Prefix Affinity Spillover","兼顾九成KV缓存命中与防单点过载的有界前缀溢出路由","Routes multi-turn prompts to warm-KV replicas up to an 80% in-flight token knee before deterministically spilling onto secondary consistent-hash replicas.","llm-gateway-routing"],
  ["Control-Plane-Independent Static Stability","零控制面依赖的数据面静态稳定性","Architectural property where surviving AZ data planes absorb full failover load via pre-provisioned headroom without making a single Control-Plane config or VM-launch API call.","cloud-overview"],
  ["x86 SMT 50%-Utilization Latency Knee","超线程五十利用率同核争抢延迟拐点","Crossing 50% vCPU load on 2-way SMT cloud instances co-schedules sibling hyperthreads onto shared physical ALU ports and L1 caches, stretching compute-bound request latency ~1.6x.","cloud-compute"],
  ["Open-Loop Coordinated-Omission Benchmark Bias","闭环压测掩盖排队停顿的协同遗漏统计偏差","Closed-loop load generators pause request emission when servers stall (compressing a 1s freeze into 1 sample instead of 1,000), requiring open-loop arrival-rate generators for true p99 sizing.","cloud-compute"],
  ["Cross-Account Air-Gapped WORM PITR Vault","跨账号气隙隔离防勒索一次写多次读时间点恢复库","Streams base backups and contiguous WAL logs one-way into an isolated cloud account locked under S3 Object Lock Compliance WORM to survive DROP TABLE sync-replication and root ransomware.","storage-recovery"],
  ["FaaS Post-Return cgroup-Freezer Thaw Ghost","无服务器函数返回冰封引发的跨请求幽灵异步任务","Un-awaited background coroutines freeze at 0% CPU when a serverless handler returns and unexpectedly resume minutes later inside a subsequent tenant request sharing that warm sandbox.","serverless-execution"],
  ["MySQL Metadata Lock (MDL) Exclusive Queue Cascade","慢事务堵住DDL引发后续全表查询连环锁死","An ALTER TABLE blocked behind one long-running SELECT sits at the head of the exclusive MDL queue and blocks every new SELECT/INSERT on that hot table unless bounded by lock_wait_timeout.","delivery"],
  ["Un-Diluted Simultaneous Canary-vs-Baseline Gate","防九成存量流量稀释误判的同刻等量基线金丝雀门禁","Compares fresh v2-canary pods strictly against equal-sized fresh v1-baseline pods launched at the same instant, eliminating 10x fleet dilution and cold-cache/JIT age bias.","cloud-service-lab"],
  ["Fused Linear Cut-Cross-Entropy (Zero Logit HBM)","免物化20GB词表打分巨表的片上分块融合交叉熵","Streams vocabulary projections tile-by-tile inside Triton SRAM with online LogSumExp instead of materializing [B*S, V] FP32 logits in HBM, cutting 20+ GB peak memory to <80 MB.","transformer-model"],
  ["BPE Boundary Token Healing","修复提示词末尾空格或标点截断合并偏差的词元缝合","Backs up 1 prompt-boundary token before prefill and constrains decode step 1 with a character-prefix mask so BPE emits natural merged subwords across prompt boundaries.","tokenization-embedding"],
  ["Attention Sink Initial-Token Pinning (StreamingLLM)","流式长对话永久保留前四起始词防注意力失焦崩盘","Preserves the first 4 initial tokens permanently inside rolling KV windows (with in-cache relative RoPE indices) to absorb spare Softmax probability mass over multi-million-token streams.","attention-mechanics"],
  ["Peri-LN / Sandwich-Norm Deep Residual Stabilization","兼顾恒等梯度高速路与防百层方差膨胀的前后双归一化","Wraps sublayers with both pre-input and post-output RMSNorms before adding back onto the unwrapped residual stream, preventing variance dilution and BF16 spikes at 100+ layers.","transformer-block"],
  ["Pre-AllReduce Tensor Core SDC Sentinel & Hot Burn","集合归约前局部范数哨兵与满载高温黄金校验猎杀静默算错","Intercepts non-ECC Tensor Core ALU silent bit-flips via 40us pre-AllReduce norm checks and periodic 78C in-situ deterministic CRC64 golden kernels before corrupted gradients poison all ranks.","gpu-cluster"],
  ["NCCL Flight Recorder Ring-Buffer Deadlock Trace","集合通信环形黑匣子秒级定位唯一未入屏障真凶卡","Captures recent collective sequence IDs and states in per-rank ring buffers dumped automatically on watchdog timeout, separating 511 waiting victim ranks from the 1 hung culprit.","training-communication"],
  ["K8s Native Sidecar Automatic Batch Teardown (KEP-753)","原生边车随训练主容器退出自动联动收割归还显卡","Declaring logging/telemetry agents in initContainers with restartPolicy: Always lets kubelet terminate them automatically the instant the main training container exits, preventing stranded GPUs.","kubernetes-training"],
  ["In-Domain Quantization Calibration & Bundle Pinning","同分布多工具校准量化与六合一不可变模型制品束","Calibrates W4A16/FP8 scales strictly on production multilingual/JSON-tool distributions and cryptographically bundles weights, tokenizer, chat_template.jinja, and stop_token_ids together.","ai-lifecycle"],
  ["Two-Touch CXL Page-Promotion Hysteresis","两触迟滞CXL热页晋升阻尼","Requires cold CXL pages to accumulate multiple hits across consecutive MGLRU/PEBS intervals under a MB/s migration token bucket before promoting to DDR5, eliminating ping-pong thrashing and IPI TLB shootdown storms.","cpu-cache-numa-cxl"],
  ["Sub-NUMA Clustering (SNC / NPS4) Quadrant Affinity","单插槽多芯粒象限局部亲和绑定","Co-pins threads and memory allocations within the same intra-socket chiplet memory-controller quadrant to avoid 25-40ns cross-die fabric hops inside high-core-count CPUs.","cpu-cache-numa-cxl"],
  ["Dynamic Dew-Point Coolant Supply Clamp","液冷供水温度动态露点防凝露锁","Continuously clamps CDU secondary coolant temperature >= ambient dew point + 3C (typically 32-40C warm water) so humid datacenter air never condenses onto manifolds or GPU PCBs.","cpo-ocs-liquid-power"],
  ["Sub-Atmospheric Negative-Pressure Liquid Loop","微负压亚大气压防喷溅液冷环路","Operates cold-plate secondary loops slightly below 1 atm so micro-fissures draw air inward to trigger bubble sensors rather than spraying conductive coolant across 120kW GPU racks.","cpo-ocs-liquid-power"],
  ["Out-of-Band 200ms BMC Emergency Power Cap","液冷失流带外毫秒级功耗迫降护栏","Wires CDU differential-pressure loss directly to hardware power-brake pins to throttle GPU TDP to 30% within 200ms, preventing stagnant cold-plate thermal trips during pump failovers.","cpo-ocs-liquid-power"],
  ["sched_ext In-Kernel Watchdog EEVDF Fallback","自定义eBPF调度器超时内核热回退保险","Monitors every runnable thread in kernel space and atomically unloads a buggy or stalled sched_ext BPF scheduler back to native Linux EEVDF within 5-30s with zero reboot or SSH lockout.","sched-ext-hugepages"],
  ["io_uring DEFER_TASKRUN Cooperative Completion","消除异步中断打断缓存的协同完成收割","Suppresses mid-execution hardware interrupt task_work preemption so completions batch cleanly at io_uring_enter(GETEVENTS), beating SQPOLL throughput with zero dedicated polling kthreads.","io-uring-ebpf"],
  ["io_uring Register-Restrictions Opcode Allowlist","异步环操作码内核白名单沙箱锁","Locks an io_uring instance via IORING_REGISTER_RESTRICTIONS to a minimal fixed set of file/socket opcodes while seccomp blocks raw io_uring_setup inside untrusted multi-tenant sandboxes.","io-uring-ebpf"],
  ["Statically Stable Thin Cell Router","零远程库依赖的内存快照单元路由器","Routes tenant traffic at the edge using signed in-memory immutable mapping snapshots (<10MB) so surviving cells keep serving 100% of requests even if the global control plane goes completely dark.","cilium-ebpf-cell-architecture"],
  ["Fenced Three-Phase Live Cell Tenant Migration","带墓碑栅栏的无脑裂在线跨单元热迁","Streams tenant-filtered WAL to a target cell (<20ms lag), briefly pauses writes (~1s) while committing a moved_to fencing tombstone on the source cell, and atomically flips edge routing maps.","cilium-ebpf-cell-architecture"],
  ["Serverless SQL Proxy Cold-Wake Connection Hold","存算分离缩容归零无感连接挂起唤醒","Terminates client TLS and buffers initial SQL packets at an always-on edge proxy while claiming a pre-warmed Postgres microVM in ~90ms, waking scale-to-zero databases in ~300ms with zero connection errors.","serverless-wal-pageserver"],
  ["Working-Set Page-Coordinate Wake Prefetch","休眠前热页坐标清单保存与唤醒批预取","Persists a tiny 32KB manifest of hot B+Tree (relnode, block) coordinates before compute scale-to-zero so wake-up fires one pipelined BatchGetPage@LSN stream instead of 1,000 serial page faults.","serverless-wal-pageserver"],
  ["LSM Key-Value Separation (WiscKey / Integrated BlobDB)","大对象键值物理分离降十倍写放大引擎","Writes values >=1KB once to immutable append-only .blob files while storing only compact offset pointers in the LSM tree, cutting large-payload compaction write amplification from ~35x to <3.5x.","lsm-columnar-storage"],
  ["Compaction-Coupled Blob Garbage Collection","内嵌于LSM归并流水的零反查Blob空间回收","Relocates surviving blobs inline during bottom-level LSM compaction whenever a blob file exceeds 30% garbage ratio, bounding space amplification <=1.35x without expensive reverse tree lookups.","lsm-columnar-storage"],
  ["Segmented HNSW Tombstone Vacuum & Neighbor Repair","分段式向量索引墓碑后台重建防孤岛塌图","Pairs a real-time RAM delta buffer with immutable sealed HNSW segments that automatically compact and re-wire bridge neighbors above 12% tombstone ratios, preventing long-running recall collapse.","vector-hybrid-search"],
  ["Chunk-SHA256 Differential Vector Re-Embedding","文档切片哈希差量重嵌入降墓碑抖动","Diffs SHA-256 digests per text chunk on document edits so only the 2-3 modified chunks re-embed and tombstone, eliminating ~85% of vector index churn and GPU embedding spend.","vector-hybrid-search"],
  ["Flash-Decoding Split-KV LogSumExp Parallelism","长上下文单流解码KV序列切分十倍加速核","Shards 128K KV history across dozens of parallel thread blocks when Decode L_q=1 (rescuing 132 SMs from 90% starvation) and merges partial outputs bit-exactly via scalar LogSumExp rescaling.","flash-attention-io"],
  ["Peer-Mirrored Host-DRAM Checkpoint Ring","跨机柜邻居主机内存环形互备十秒免盘自愈","Mirrors sharded optimizer snapshots over RDMA into anti-affiliated peer host DDR5 every 50 steps so warm spares recover crashed ranks in <10s directly from peer RAM with zero object-store reads.","megascale-goodput"],
  ["In-Process NCCL Communicator Abort & Dynamic Re-Init","免重启Python进程的集合通信组原地热重构","Aborts hung collectives via ncclCommAbort and rebuilds NCCL rings dynamically with a swapped-in warm spare, skipping 45-second Python/PyTorch/CUDA cold process restarts across 8,000 surviving GPUs.","megascale-goodput"],
  ["Disaggregated KV-Pool Prefix Truncation Fallback","跨机KV池抖动最长有效前缀截断回退本地重算","Enforces strict 120ms deadlines and per-block CRC32C checks on remote RDMA KV reads, keeping verified leading prefix blocks and locally re-prefilling only missing suffixes for 0.00% user 5xx errors.","mla-dualpipe-kv-pool"],
  ["Dual-Clip PPO Negative-Advantage Ratio Ceiling","异步强化学习负优势双边重要性比率硬封顶","Bounds negative-advantage policy updates via max(min(r*A, clip(r)*A), c*A) (c=3.0) to close the unbounded -r*|A| gradient explosion hole in asynchronous off-policy RL post-training.","ppo-dpo-grpo"],
  ["Off-Policy Trajectory Staleness TTL Fence","异步采样轨迹版本滞后寿命门禁","Tags async RL rollout segments with exact behavior-policy versions and discards or re-evaluates trajectories whose version lag exceeds k_max steps to prevent stale gradient collapse.","ppo-dpo-grpo"],
  ["Out-of-Band Opaque-Handle Credential Broker","大模型与沙箱双盲的带外域名绑定凭据代填网关","Exposes only worthless opaque capability handles inside prompts and network-isolated sandboxes while a host egress proxy verifies strict target-host allowlists before injecting real API tokens.","tool-gateway-discovery"],
  ["Host-Deterministic Header & Falsified Dead-End Ledger","抗多代压缩失忆的宿主真值头与已证伪死胡同账本","Combines runtime-extracted file/git/test ground truth with a mandatory \"Tried & Falsified Dead-Ends\" compaction slot and paginated transcript spill pointers to prevent 200-turn summary amnesia.","context-cache-compaction"],
  ["Action-Reversibility Cascade Gate & Frozen-Clock GUI Replay","基于动作可逆性的级联升级门与冻结时钟GUI评测沙箱","Escalates irreversible GUI actions (payments, deletes) before execution in model cascades, while gating CI via CoW-cloned self-hosted web apps with pinned virtual clocks and SQL state grading.","multimodal-computer-use-cascades"],
  ["NVMe Flexible Data Placement (FDP Reclaim Units)","免主机GC的热度句柄物理擦除块隔离","Lets io_uring tag standard block writes with Reclaim Unit Handles so the SSD FTL segregates short-lived WAL from cold SSTables into separate erase superblocks, driving NAND WAF down to ~1.05x.","pcie-nvme-media"],
  ["Multi-Tenant KSM CoW Timing Side-Channel Ban","多租户公有云严禁内核同页合并防侧信道准则","Forbids cross-VM Kernel Samepage Merging because Copy-on-Write page-fault latency (~3us vs ~80ns) leaks neighbor memory fingerprints; relies on read-only base snapshots + virtio-balloon free-page reporting instead.","firecracker-microvm"],
  ["Raft Pre-Vote & Non-Voting Learner Staging","预投票防孤岛任期冲主与无投票权追快照扩容","Prevents partitioned followers from inflating Terms and unseating healthy Leaders on heal, while staging blank new members as non-voting Learners until snapshot catch-up finishes so majority quorum never stalls.","control-plane-consensus"],
  ["Kubernetes Watch Bookmarks (410 Relist Shield)","控制面静默监听流全局版本书签心跳防LIST雪崩","Streams periodic lightweight BOOKMARK frames carrying the latest global etcd resourceVersion over quiet Watch connections so rolling API Server restarts never trigger 5,000-node 410 Gone full Relist OOMs.","kubernetes-basics"],
  ["Slotted Hot-Row Inventory Sharding & Micro-Batching","秒杀单热点行多槽拆分与微批扣减合并抗锁坍塌","Splits single-row hot counters across 32-64 hashed sub-slots (or coalesces 2ms micro-batches) to defeat InnoDB lock-table mutex and O(N^2) deadlock-detection CPU collapse, scaling flash sales past 50,000+ TPS.","database-index-locks"],
  ["InnoDB Checkpoint-Age Crash-Recovery Bound","决定断电前滚阻塞耗时的未刷脏页LSN跨度上限","Bounds crash-to-ready port-3306 RTO under ~20s by tuning NVMe adaptive background flushing (`dirty_pages_pct_lwm`) to cap un-checkpointed redo LSN span <=4-6GB while Undo rolls back asynchronously.","mysql-recovery"],
  ["Clustered SemDeDup & Paraphrase Clean-Room Gate","簇内亚线性语义去重与抗改写跨语种评测防污染","Partitions billions of embeddings into 50k K-Means clusters for tractable intra-cluster semantic dedup while combining AST normalization + multilingual dense search to purge paraphrased/translated eval leaks.","ai-data-curation-dedup"],
  ["RegMix Proxy Mixture & WSD Decay-Coupled Annealing","微型代理模型领域配比寻优与WSD衰减期平滑退火","Solves optimal domain weights via <0.3%-FLOPs 500M proxy regressions (`max_epochs <= 4`) and ramps verified math/code mixes smoothly during the final 15% WSD LR decay with 30% general replay anchors.","ai-data-mixing-packing"],
  ["3D Torus Geometric Mapping & MEMS OCS Wrap-Around","无脊交换机三维环面空间轴同构并行与全光绕行","Maps TP/PP/FSDP strictly onto physical (X, Y, Z) direct-neighbor ICI axes wrapped by 0-Watt 12ms MEMS optical switches, slashing network hardware cost and power by >40% on dense collectives.","tpu-npu-accelerators"],
  ["UEC Per-Packet Spraying & NIC OOO Direct Placement","超以太网逐包负载均衡喷洒与网卡硬件乱序直写显存","Embeds self-describing target HBM offsets per RDMA packet with hardware bitmap tracking and Selective Retransmission so switches spray elephant flows across all Spine links at >93% utilization.","nvlink-rdma-fabric"],
  ["CUDA VMM Expandable-Segments Defragmentation","基于虚拟显存页表缝合零同步停顿消除变长碎片","Decouples contiguous 64-bit virtual tensor addresses from non-contiguous 20MB physical HBM chunks via `cuMemCreate`/`cuMemMap`, eliminating variable-length allocator fragmentation OOMs and `cudaFree` sync stalls.","gpu-memory"],
  ["2D Ulysses-Ring Context Parallelism & ZigZag Slicing","机内头转置叠跨机环传与首尾对称折返因果配平","Pairs intra-node NVLink Ulysses All-to-All (up to GQA head count) with inter-node Ring-Attention over symmetric `(i, 2*CP-1-i)` ZigZag token chunks so 1M-token causal masks achieve 0% FLOPs imbalance.","distributed-training"],
  ["S-LoRA Unified Paged Pool & Segmented Gather-GEMM","键值与千租户低秩权重统一分页及单核异构收集矩阵乘","Co-manages active variable-rank LoRA weights and KV blocks inside one zero-fragmentation page table while executing 64 distinct-tenant adapter projections in a single fused BGMV/MBGMM kernel (<7% tax).","model-serving"],
  ["Exact-Token-ID Mid-Stream Gateway Failover","基于已发词元ID缓冲与状态机快进的流式断链无感续写","Resumes broken SSE tool-call streams transparently on a backup replica by re-prefilling `prompt_ids + emitted_token_ids` and fast-forwarding XGrammar JSON FSM states without re-tokenizing split UTF-8 strings.","llm-gateway-routing"],
  ["EPLB Dynamic Hot-Expert Lossless Replication","在线MoE推理热点专家跨节点多副本无损动态均衡","Uses ~12% redundant physical expert slots to asynchronously clone burst-hot experts across nodes in <5ms and atomically swap dispatch tables at step boundaries, cutting EP skew from 3.4x to 1.1x.","moe-routing"],
  ["CFS Bandwidth Burst Credit Bucket (cpu.max.burst)","容器空闲周期攒微秒额度抗泊松微突发机制","Banks unused per-period CPU microseconds during quiet intervals into a bounded credit buffer so transient RPC bursts avoid nr_throttled stalls (-90% tail spikes) without removing hard average multi-tenant limits.","linux-resource"],
  ["MADV_FREE Lazy-Reclaim Phantom RSS OOM","宿主机空闲期懒回收引发的容器假高水位暴毙","Occurs when allocators mark freed pages MADV_FREE—leaving them charged to the container local cgroup ledger while host RAM stays plentiful, risking sudden cgroup OOMKills unless MADV_DONTNEED decay is enforced.","virtual-memory-oom"],
  ["Gradient2 / Vegas Adaptive Concurrency Limiter","基于空载与实时延迟梯度自动寻拐点的并发限流器","Continuously tracks RTT_noload / RTT_sample to expand concurrency when queues are empty and shrink multiplicatively the instant internal queueing begins, surviving downstream brownouts without static QPS tuning.","concurrency-pools"],
  ["eBPF SK_REUSEPORT Core-Local Socket Steering","零锁分流同核缓存亲和与零RST热重启套接字路由","Steers incoming connections into per-CPU accept queues matching the NIC softirq core while draining retiring workers via REUSEPORT_SOCKARRAY so rolling proxy restarts emit zero handshake TCP RSTs.","tcp-event-loop"],
  ["VPC Gateway Endpoint & Happy-Eyeballs 250ms Race","免公网NAT流量税与端口枯竭私网直通及双栈竞速","Routes intra-region S3/registry traffic privately at $0/GB (saving 64k SNAT ports and NAT fees) while racing IPv4 fallback 250ms behind IPv6 SYN per RFC 8305 to mask dual-stack routing blackholes.","vpc-network"],
  ["Heavy-Hitter L1 Promotion & RESP3 Tracking Broadcast","百万QPS单热键动态近端缓存与服务端毫秒失效推送","Promotes >500-QPS/pod hot keys detected via Count-Min Sketch into 30ns in-process L1 caches (>99.7% Redis offload) while Redis 6+ CLIENT TRACKING BCAST pushes sub-15ms invalidations across all pods.","cache-consistency"],
  ["MySQL WRITESET Row-Hash Parallel Replication","基于主键行哈希无冲突判定的从库64核满速并行回放","Tracks modified unique-key hashes on the primary to assign minimal non-conflicting logical timestamps so even single-threaded primary batch transactions replay across 32-64 replica workers with commit-order preservation.","mysql-replication"],
  ["Deadlock-Free maxUnavailable PDB & StatefulSet Partition","防缩容锁死节点驱逐预算与有状态单序号分区金丝雀","Uses maxUnavailable>=1 + AlwaysAllow unhealthy eviction so scale-downs never freeze node drains at disruptionsAllowed=0, while rollingUpdate.partition=N-1 isolates StatefulSet canaries strictly to ordinal N-1.","k8s-workloads"],
  ["Cilium eBPF Direct Server Return (DSR)","兼顾真实源IP与零Pod偏载的内核单跳直回负载均衡","Balances ingress uniformly across all Pods cluster-wide without SNAT, passing original VIP metadata to remote nodes whose egress eBPF replies straight back to clients—saving 95% east-west return bandwidth.","k8s-networking"],
  ["Request-Weighted Event SLI & Rule of the Extra Nine","防时间片等权平均欺诈的请求加权SLI与硬依赖多一9铁律","Computes availability strictly as total_good_events / total_valid_events (never averaging 1-minute ratios!) while requiring every synchronous hard dependency to run >=10x more reliable (99.99%) than the 99.9% parent.","slo"],
  ["Hopper TMA Cluster Multicast & Warp Specialization","硬件五维异步张量搬运组播与动静寄存器分家流水","Offloads 5D tile addressing and cross-SM weight multicasting to dedicated TMA silicon while Producer warps donate registers (`setmaxnreg`) to Consumer WGMMA warps, pushing H100 kernels past 80% FLOPs utilization.","gpu-execution"],
  ["700W TDP Power-Throttled Dynamic Roofline","高翻转矩阵乘撞功耗墙降频的真实稳态算力屋顶","Explains why real normal-distribution BF16 GEMMs hit the 700W TDP cap and down-clock from 1.98GHz to ~1.53GHz (~760 TFLOPS true ceiling), exposing `torch.zeros()` low-switching 920-TFLOPS benchmarks as artifacts.","roofline-model"],
  ["NCCL Double-Binary-Tree Logarithmic AllReduce","破除千卡大环线性跳数墙的互补双二叉树集合通信","Overlays two red-black complementary binary trees to cut serial collective hops from linear `2(N-1)` (~16ms at 2,048 GPUs) down to logarithmic `2*log2(N)` (~0.18ms) while preserving full bidirectional link bandwidth.","training-communication"],
  ["N-D Bounding-Box Elastic Checkpoint Resharding (DCP)","基于逻辑张量几何求交的零转换跨拓扑秒级断点续训","Indexes distributed shards by canonical N-D logical tensor coordinates rather than rank IDs so resized clusters (`1024 -> 960` GPUs or new TP/PP/FSDP meshes) range-read intersecting slices directly in ~25 seconds.","checkpoint-recovery"],
  ["Asymmetric Per-Channel-Key / Per-Token-Value 4-Bit KV (KIVI)","针对Key通道离群与Value词元分布的异构四比特KV压缩","Quantizes `Key` caches per-channel within PagedKV blocks (taming persistent fixed-channel outliers) and `Value` caches per-token alongside a 64-token BF16 tail window—quadrupling 128K concurrency at <0.2% loss.","quantization-serving"]
];
globalThis.__infraFrontierExtraEn = frontierExtraEn;
let activeEnGlossaryDialog = null, _enGlossaryOpener = null;
function openEnglishGlossaryDialog(initialQuery = '') {
  if (document.activeElement && document.activeElement !== document.body && !document.activeElement.closest?.('dialog.glossary-dialog')) _enGlossaryOpener = document.activeElement;
  else if (globalThis.__infraLastModalOpener) _enGlossaryOpener = globalThis.__infraLastModalOpener;
  closeGlossaryPopover();
  if (!(typeof infraEnglishEditions === 'object' && infraEnglishEditions)) {
    ensureEnglishEditionsLoaded(() => openEnglishGlossaryDialog(initialQuery));
    return;
  }
  globalThis.__infraLastModalOpener = null;
  if (!activeEnGlossaryDialog) {
    const enRows = [];
    const seenTerms = new Set();
    if (typeof infraEnglishEditions === 'object' && infraEnglishEditions) {
      for (const [chId, ed] of Object.entries(infraEnglishEditions)) {
        const pId = chapterToPillarMap.get(chId) || 'cloud';
        const pEn = infraPillarMetaEn[pId];
        const pLabel = pEn ? pEn.navLabel : 'Systems';
        for (const [zhT, enT, defEn] of (ed.termsEn || [])) {
          const key = String(enT || '').toLowerCase();
          if (!key || seenTerms.has(key)) continue;
          seenTerms.add(key);
          enRows.push({ enT, zhT, defEn, chId, pId, pLabel, titleEn: ed.dirTitleEn || ed.titleEn || chId });
        }
      }
    }
    for (const [enT, zhT, defEn, chId] of frontierExtraEn) {
      const key = enT.toLowerCase();
      if (seenTerms.has(key)) continue;
      seenTerms.add(key);
      const pId = chapterToPillarMap.get(chId) || 'ai';
      const pEn = infraPillarMetaEn[pId];
      const ed = infraEnglishEditions?.[chId];
      enRows.push({ enT, zhT, defEn, chId, pId, pLabel: pEn ? pEn.navLabel : 'Systems', titleEn: ed?.dirTitleEn || ed?.titleEn || chId });
    }
    const dlg = document.createElement('dialog');
    dlg.className = 'reader-dialog glossary-dialog';
    dlg.setAttribute('aria-labelledby', 'en-glossary-dialog-title');
    const pillarButtons = infraSixPillars.map(p => {
      const pEn = infraPillarMetaEn[p.id];
      const cnt = enRows.filter(r => r.pId === p.id).length;
      return '<button type="button" role="tab" aria-selected="false" tabindex="-1" data-glossary-cat="' + p.id + '">' + escapeHTML((pEn ? pEn.navLabel : p.code) + ' (' + cnt + ')') + '</button>';
    }).join('');
    dlg.innerHTML =
      '<div class="reader-dialog-head"><h2 id="en-glossary-dialog-title">Systems &amp; AI Infrastructure Glossary (' + enRows.length + ' Terms)</h2><button type="button" data-glossary-close aria-label="Close Glossary">Close ×</button></div>' +
      '<div class="glossary-dialog-controls"><input type="search" class="glossary-dialog-search" placeholder="Search concepts or acronyms (e.g. KV Cache, RoCEv2, Raft, GRPO, io_uring, HNSW)..." aria-label="Search glossary">' +
      '<div class="glossary-cats" role="tablist" aria-label="Filter by system layer"><button type="button" role="tab" aria-selected="true" tabindex="0" class="active" data-glossary-cat="all">All Layers (' + enRows.length + ')</button>' + pillarButtons + '</div></div>' +
      '<div class="glossary-list" aria-live="polite"></div>';
    const input = dlg.querySelector('.glossary-dialog-search'), list = dlg.querySelector('.glossary-list'), catsEl = dlg.querySelector('.glossary-cats');
    let curCat = 'all', navigatingAway = false;
    function selectCat(catId, focusTab = false) {
      curCat = catId;
      dlg.querySelectorAll('[data-glossary-cat]').forEach(b => {
        const on = b.dataset.glossaryCat === catId;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (focusTab && on) b.focus({ preventScroll: true });
      });
      render();
    }
    function render() {
      const normGl = s => String(s || '').toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-');
      const q = normGl(input.value.trim());
      const hits = enRows.filter(r => (curCat === 'all' || r.pId === curCat) && (!q || normGl(r.enT).includes(q) || normGl(r.zhT).includes(q) || normGl(r.defEn).includes(q)));
      if (!hits.length) {
        list.innerHTML = '<div class="glossary-empty">No glossary term matched "' + escapeHTML(input.value.trim()) + '". Try a shorter keyword or press ⌘K / Ctrl+K for full-site search.</div>';
        return;
      }
      list.innerHTML = hits.map(r => {
        const meta = typeof articleById === 'function' ? articleById(r.chId) : null;
        const num = meta?.number ? meta.number + ' ' : '';
        return '<article class="glossary-card"><div class="glossary-card-top"><strong>' + escapeHTML(r.enT) + ' <small class="eic-term-zh" style="font-weight:500;opacity:0.68">(' + escapeHTML(r.zhT) + ')</small></strong><span class="glossary-cat-pill">' + escapeHTML(r.pLabel) + '</span></div><p>' + escapeHTML(r.defEn) + '</p><a href="' + escapeHTML(hostedPath('/article/' + r.chId + '/?lang=en')) + '">Deep-Dive Chapter: ' + escapeHTML(num + r.titleEn) + ' →</a></article>';
      }).join('');
    }
    input.addEventListener('input', render);
    catsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-glossary-cat]');
      if (btn) selectCat(btn.dataset.glossaryCat, false);
    });
    catsEl.addEventListener('keydown', e => {
      const tabs = [...catsEl.querySelectorAll('[data-glossary-cat]')];
      if (!tabs.length) return;
      const idx = Math.max(0, tabs.findIndex(b => b.dataset.glossaryCat === curCat));
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next >= 0) { e.preventDefault(); selectCat(tabs[next].dataset.glossaryCat, true); }
    });
    const close = () => { dlg.close(); };
    dlg.querySelector('[data-glossary-close]').addEventListener('click', close);
    list.addEventListener('click', e => { if (e.target.closest('a[href]')) { navigatingAway = true; close(); } });
    dlg.addEventListener('close', () => {
      if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open');
      const op = _enGlossaryOpener; _enGlossaryOpener = null;
      if (!navigatingAway && op?.isConnected) op.focus?.({ preventScroll: true });
      navigatingAway = false;
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) { const box = dlg.getBoundingClientRect(); if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) close(); } });
    dlg._renderWith = q => { input.value = q || ''; selectCat('all', false); };
    document.body.appendChild(dlg);
    activeEnGlossaryDialog = dlg;
  }
  activeEnGlossaryDialog._renderWith(initialQuery);
  document.body.classList.add('reader-modal-open');
  if (!activeEnGlossaryDialog.open) activeEnGlossaryDialog.showModal();
  activeEnGlossaryDialog.querySelector('.glossary-dialog-search')?.focus({ preventScroll: true });
}



const infraLatencyScaleRowsEn = [
  ['L1 Data Cache Hit (4 cycles)', '1.1 ns', '1.1 seconds', 4, 'Stay cache-resident via contiguous AoS/SoA layouts & cache-line alignment (64B).'],
  ['Branch Mispredict / L3 Hit', '14 ns', '14 seconds', 12, 'Avoid unpredictable pointer chasing inside hot inner kernel loops.'],
  ['Local DDR5 DRAM Access', '85 ns', '1.4 minutes', 24, 'Cross-socket NUMA (~145ns) or CXL (~240ns) doubles/triples memory stall cycles.'],
  ['NVLink 5 Intra-Rack Hop', '1.2 us', '20 minutes', 36, 'Fast enough for per-layer Tensor Parallelism (TP=8) AllReduce collectives.'],
  ['io_uring NVMe 4KB Random Read', '75 us', '21 hours', 54, 'Batch 64 SQEs via shared rings to eliminate per-I/O KPTI syscall overhead.'],
  ['Intra-AZ Datacenter RPC / RoCE', '250 us', '2.9 days', 68, 'Use kernel-bypass RDMA & 25MB backward buckets to hide cross-node AllReduce.'],
  ['Cross-Region Metro Fiber RTT', '20 ms', '7.6 months', 84, 'Never pay 3x RTT short-lived TLS handshakes per call—enforce keep-alive pools!'],
  ['Trans-Oceanic WAN Packet RTT', '120 ms', '3.8 years', 100, 'Replicate read caches globally and use async outbox + idempotent op_id writes.']
];
let activeEnToolkitDialog = null, _enToolkitOpener = null;
function openEnglishToolkitDialog(initialTab = 'ai') {
  if (document.activeElement && document.activeElement !== document.body && !document.activeElement.closest?.('dialog.toolkit-dialog')) _enToolkitOpener = document.activeElement;
  else if (globalThis.__infraLastModalOpener) _enToolkitOpener = globalThis.__infraLastModalOpener;
  globalThis.__infraLastModalOpener = null;
  closeGlossaryPopover();
  if (!activeEnToolkitDialog) {
    let navigatingAway = false;
    const dlg = document.createElement('dialog');
    dlg.className = 'reader-dialog toolkit-dialog';
    dlg.setAttribute('aria-labelledby', 'en-toolkit-dialog-title');
    dlg.innerHTML =
      '<div class="reader-dialog-head"><h2 id="en-toolkit-dialog-title">Systems Capacity Estimator &amp; Latency Scale</h2><button type="button" data-toolkit-close aria-label="Close">Close ×</button></div>' +
      '<div class="toolkit-tabs" role="tablist" aria-label="Engineering calculators">' +
      '<button type="button" role="tab" id="en-tk-tab-ai" aria-controls="en-tk-panel-ai" tabindex="0" class="active" data-tk-tab="ai" aria-selected="true">🧮 LLM VRAM &amp; Decode Speed</button>' +
      '<button type="button" role="tab" id="en-tk-tab-cloud" aria-controls="en-tk-panel-cloud" tabindex="-1" data-tk-tab="cloud" aria-selected="false">⚡ Little\'s Law &amp; SLO Burn</button>' +
      '<button type="button" role="tab" id="en-tk-tab-frontier" aria-controls="en-tk-panel-frontier" tabindex="-1" data-tk-tab="frontier" aria-selected="false">🔬 CPO Rack, MLA &amp; Cascades</button><button type="button" role="tab" id="en-tk-tab-scale" aria-controls="en-tk-panel-scale" tabindex="-1" data-tk-tab="scale" aria-selected="false">⏱️ Latency Human Scale (1ns = 1s)</button></div>' +
      '<div class="toolkit-body">' +
      '<section id="en-tk-panel-ai" role="tabpanel" aria-labelledby="en-tk-tab-ai" data-tk-panel="ai" class="toolkit-panel">' +
      '<p class="toolkit-lead">Dial model scale, quantization, context window, and batch concurrency to compute serving HBM, decode tok/s, and 16Ψ training state:</p>' +
      '<div class="tk-controls-grid">' +
      '<label><span>Model Parameters (Ψ)</span><select data-ai-params><option value="1.5">1.5B (Edge)</option><option value="8" selected>7B / 8B (Single-GPU Workhorse)</option><option value="14">14B (Balanced)</option><option value="32">32B (Reasoning Dense)</option><option value="72">70B / 72B (Multi-GPU Flagship)</option></select></label>' +
      '<label><span>Serving Precision</span><select data-ai-prec><option value="2" selected>BF16 / FP16 (2 Bytes/param)</option><option value="1">FP8 / INT8 (1 Byte/param)</option><option value="0.55">INT4 W4A16 (~0.55 B/param)</option></select></label>' +
      '<label><span>Context Length (T)</span><select data-ai-ctx><option value="4096">4K (Chat)</option><option value="8192" selected>8K (Standard)</option><option value="32768">32K (Long Doc/Repo)</option><option value="131072">128K (Ultra-Long)</option></select></label>' +
      '<label><span>Concurrent Batch (B)</span><select data-ai-batch><option value="1">1 (Single Stream)</option><option value="8" selected>8 (Team Concurrency)</option><option value="32">32 (High-Throughput Batch)</option><option value="64">64 (Peak Saturation)</option></select></label>' +
      '<label class="tk-span-2"><span>Target Accelerator (HBM Capacity · Bandwidth)</span><select data-ai-gpu><option value="24,1000">24 GB · 1.0 TB/s (Workstation GPU)</option><option value="80,2039">80 GB · 2.0 TB/s (A100 SXM)</option><option value="80,3350" selected>80 GB · 3.35 TB/s (H100 SXM HBM3)</option><option value="141,4800">141 GB · 4.8 TB/s (H200 HBM3e)</option></select></label>' +
      '</div><div class="tk-results" data-ai-output></div></section>' +
      '<section id="en-tk-panel-cloud" role="tabpanel" aria-labelledby="en-tk-tab-cloud" data-tk-panel="cloud" class="toolkit-panel" hidden>' +
      '<p class="toolkit-lead">Apply Little\'s Law (L = lambda * W) and multi-window SRE error-budget burn rates to size pools and paging thresholds:</p>' +
      '<div class="tk-controls-grid">' +
      '<label><span>Peak Arrival Rate (QPS)</span><select data-cl-qps><option value="100">100 QPS</option><option value="500" selected>500 QPS</option><option value="2000">2,000 QPS</option><option value="10000">10,000 QPS</option></select></label>' +
      '<label><span>Mean Latency (W)</span><select data-cl-rt><option value="10">10 ms (Cache/In-Memory)</option><option value="50" selected>50 ms (OLTP + RPC)</option><option value="250">250 ms (Heavy Fan-Out)</option><option value="1500">1,500 ms (External / LLM Tool)</option></select></label>' +
      '<label class="tk-span-2"><span>30-Day Availability SLO Target</span><select data-cl-slo><option value="0.99">99.0% (Two Nines · Internal)</option><option value="0.999" selected>99.9% (Three Nines · Core Production)</option><option value="0.9995">99.95% (3.5 Nines · Payment/Gateway)</option><option value="0.9999">99.99% (Four Nines · Critical Tier-0)</option></select></label>' +
      '</div><div class="tk-results" data-cl-output></div></section>' +
      '<section id="en-tk-panel-frontier" role="tabpanel" aria-labelledby="en-tk-tab-frontier" data-tk-panel="frontier" class="toolkit-panel" hidden>' +
      '<p class="toolkit-lead">Couple silicon-photonics, 120kW direct-to-chip liquid cooling, MLA latent KV compression, and verifier-gated model cascades:</p>' +
      '<div class="tk-controls-grid">' +
      '<label><span>1.6T Optical Ports per Rack</span><select data-fr-ports><option value="288">288 ports (36-GPU Half-Rack)</option><option value="576" selected>576 ports (72-GPU Supernode Rack)</option><option value="1152">1,152 ports (Dual-Spine Pod)</option></select></label>' +
      '<label><span>Steady Rack Load · Coolant ΔT</span><select data-fr-rack><option value="82,10">82 kW · ΔT=10°C (88% DLC capture)</option><option value="122.4,11.5" selected>122.4 kW · ΔT=11.5°C (72-GPU NVL72)</option><option value="180,12.5">180 kW · ΔT=12.5°C (Next-Gen Ultra-Dense)</option></select></label>' +
      '<label><span>Context Sequence Tokens (60 Layers)</span><select data-fr-tokens><option value="32768">32K Tokens (Long Doc)</option><option value="131072" selected>128K Tokens (Repo Reasoning)</option><option value="524288">512K Tokens (Multi-Turn Global)</option></select></label>' +
      '<label><span>Draft-Tier Verifier Pass Rate</span><select data-fr-pass><option value="0.55">55% (Hard GUI Actions)</option><option value="0.74" selected>74% (Standard Coding &amp; Browser)</option><option value="0.88">88% (Structured Triage)</option></select></label>' +
      '</div><div class="tk-results" data-fr-output></div></section>' +
      '<section id="en-tk-panel-scale" role="tabpanel" aria-labelledby="en-tk-tab-scale" data-tk-panel="scale" class="toolkit-panel" hidden>' +
      '<p class="toolkit-lead">Human intuition struggles with nanoseconds vs milliseconds—scale <b>1 nanosecond -> 1 human second</b> and architectural laws jump off the page:</p>' +
      '<div class="tk-scale-list">' + infraLatencyScaleRowsEn.map(([name, real, human, pct, law]) =>
        '<div class="tk-scale-row"><div class="tk-scale-top"><strong>' + escapeHTML(name) + '</strong><span><b>' + escapeHTML(real) + '</b><em>≈ ' + escapeHTML(human) + '</em></span></div><div class="tk-scale-bar"><i style="width:' + pct + '%"></i></div><small>' + escapeHTML(law) + '</small></div>'
      ).join('') + '</div></section></div>';
    const close = () => { dlg.close(); };
    dlg.querySelector('[data-toolkit-close]').addEventListener('click', close);
    dlg.addEventListener('close', () => {
      if (!document.querySelector('dialog.reader-dialog[open]')) document.body.classList.remove('reader-modal-open');
      const op = _enToolkitOpener; _enToolkitOpener = null;
      if (!navigatingAway && op?.isConnected) op.focus?.({ preventScroll: true });
      navigatingAway = false;
    });
    dlg.addEventListener('click', e => { if (e.target === dlg) { const b = dlg.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) close(); } });
    const renderAI = () => {
      const psi = Number(dlg.querySelector('[data-ai-params]').value), bpp = Number(dlg.querySelector('[data-ai-prec]').value);
      const ctx = Number(dlg.querySelector('[data-ai-ctx]').value), batch = Number(dlg.querySelector('[data-ai-batch]').value);
      const [gpuMem, gpuBw] = dlg.querySelector('[data-ai-gpu]').value.split(',').map(Number);
      const wGB = psi * bpp, kvGB = (psi * (bpp <= 1 ? 9200 : 16384) * ctx * batch) / 1e9;
      const ohGB = Math.max(1.2, (wGB + kvGB) * 0.12), totGB = wGB + kvGB + ohGB;
      const cards = Math.max(1, Math.ceil(totGB / (gpuMem * 0.9)));
      const tokSec = Math.round((gpuBw / (wGB / cards)) * 0.78);
      const trGB = psi * 16, trCards = Math.max(1, Math.ceil((trGB * 1.25) / (gpuMem * 0.88)));
      const wPct = Math.min(88, Math.max(8, Math.round(wGB / totGB * 100))), kvPct = Math.min(88, Math.max(6, Math.round(kvGB / totGB * 100)));
      dlg.querySelector('[data-ai-output]').innerHTML =
        '<div class="tk-kpi-grid">' +
        '<div class="tk-kpi"><span>Total Serving HBM Footprint</span><strong>' + totGB.toFixed(1) + ' GB</strong><small>Weights ' + wGB.toFixed(1) + 'G + KV ' + kvGB.toFixed(1) + 'G + Runtime ' + ohGB.toFixed(1) + 'G</small></div>' +
        '<div class="tk-kpi"><span>Minimum Serving GPUs</span><strong>' + cards + ' x ' + gpuMem + 'GB</strong><small>' + (cards === 1 ? 'Fits single GPU — enable PagedAttention' : 'Shard across TP=' + cards + ' over NVLink') + '</small></div>' +
        '<div class="tk-kpi"><span>Single-Stream Decode Ceiling</span><strong>~' + tokSec + ' tok/s</strong><small>Memory-bandwidth bound (HBM BW / Weight Bytes)</small></div>' +
        '<div class="tk-kpi"><span>BF16 AdamW Training State</span><strong>' + trGB.toFixed(0) + ' GB (16Ψ)</strong><small>Needs >= <b>' + trCards + ' x ' + gpuMem + 'GB</b> GPUs with FSDP/ZeRO-3</small></div></div>' +
        '<div class="tk-stack-bar"><i class="seg-w" style="width:' + wPct + '%"></i><i class="seg-kv" style="width:' + kvPct + '%"></i><i class="seg-oh" style="flex:1"></i></div>' +
        '<div class="tk-legend"><span><b class="dot-w"></b>Weights (' + wPct + '%)</span><span><b class="dot-kv"></b>KV Cache (' + kvPct + '%)</span><span><b class="dot-oh"></b>Workspace</span><a href="' + escapeHTML(hostedPath('/article/gpu-memory/?lang=en')) + '">Deep-Dive: A2.3 16Ψ Ledger →</a><a href="' + escapeHTML(hostedPath('/article/model-serving/?lang=en')) + '">A3.4 Paged KV Serving →</a></div>';
    };
    const renderCloud = () => {
      const qps = Number(dlg.querySelector('[data-cl-qps]').value), rt = Number(dlg.querySelector('[data-cl-rt]').value), slo = Number(dlg.querySelector('[data-cl-slo]').value);
      const inf = qps * (rt / 1000), pool = Math.max(4, Math.ceil(inf * 1.6)), err = 1 - slo, mins = 30 * 24 * 60 * err, burnPct = err * 14.4 * 100;
      dlg.querySelector('[data-cl-output]').innerHTML =
        '<div class="tk-kpi-grid">' +
        '<div class="tk-kpi"><span>Steady In-Flight Concurrency (L=λW)</span><strong>' + inf.toFixed(1) + ' reqs</strong><small>Queues grow unboundedly if pool < ' + Math.ceil(inf) + ' slots</small></div>' +
        '<div class="tk-kpi"><span>Recommended Worker/Conn Pool</span><strong>' + pool + ' slots</strong><small>Includes 60% burst headroom; shed load if W spikes 5x</small></div>' +
        '<div class="tk-kpi"><span>30-Day Error Budget</span><strong>' + (mins >= 1 ? mins.toFixed(1) + ' min' : (mins * 60).toFixed(0) + ' sec') + '</strong><small>Max ' + Math.round(1e6 * err).toLocaleString() + ' failed requests per 1M</small></div>' +
        '<div class="tk-kpi"><span>14.4x Fast-Burn Page Threshold</span><strong>' + burnPct.toFixed(2) + '% err</strong><small>Page on-call when both 1h &amp; 5m windows exceed this rate</small></div></div>' +
        '<div class="tk-legend"><span>Guardrail: Never hold DB transactions open across slow external RPCs</span><a href="' + escapeHTML(hostedPath('/article/concurrency-pools/?lang=en')) + '">P0.3 Concurrency &amp; Pools →</a><a href="' + escapeHTML(hostedPath('/article/slo/?lang=en')) + '">C9.1 SLO Burn Rates →</a></div>';
    };
    dlg.querySelectorAll('[data-ai-params],[data-ai-prec],[data-ai-ctx],[data-ai-batch],[data-ai-gpu]').forEach(el => el.addEventListener('change', renderAI));
    dlg.querySelectorAll('[data-cl-qps],[data-cl-rt],[data-cl-slo]').forEach(el => el.addEventListener('change', renderCloud));
    dlg._selectTab = (tabId, focusTab = false) => {
      dlg.querySelectorAll('[data-tk-tab]').forEach(b => {
        const on = b.dataset.tkTab === tabId;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (focusTab && on) b.focus({ preventScroll: true });
      });
      dlg.querySelectorAll('[data-tk-panel]').forEach(p => { p.hidden = p.dataset.tkPanel !== tabId; });
    };
    const tkTabsEl = dlg.querySelector('.toolkit-tabs');
    tkTabsEl.addEventListener('click', e => { const b = e.target.closest('[data-tk-tab]'); if (b) dlg._selectTab(b.dataset.tkTab, false); });
    tkTabsEl.addEventListener('keydown', e => {
      const tabs = [...tkTabsEl.querySelectorAll('[data-tk-tab]')];
      if (!tabs.length) return;
      const curIdx = Math.max(0, tabs.findIndex(b => b.classList.contains('active')));
      let next = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (curIdx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (curIdx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next >= 0) { e.preventDefault(); dlg._selectTab(tabs[next].dataset.tkTab, true); }
    });
    dlg.querySelector('.toolkit-body').addEventListener('click', e => { if (e.target.closest('a[href]')) { navigatingAway = true; close(); } });
    const renderFrontier = () => {
      const ports = Number(dlg.querySelector('[data-fr-ports]').value);
      const [rackKw, dT] = dlg.querySelector('[data-fr-rack]').value.split(',').map(Number);
      const seqTok = Number(dlg.querySelector('[data-fr-tokens]').value);
      const passRate = Number(dlg.querySelector('[data-fr-pass]').value);
      const plugKw = (ports * 24.0) / 1000, cpoKw = (ports * 6.5) / 1000, savedKw = plugKw - cpoKw;
      const flowLpm = ((rackKw * 0.88) / (4.184 * dT)) * 60;
      const mhaGiB = (seqTok * 60 * 2 * 128 * 128 * 2) / (1024 ** 3);
      const mlaGiB = (seqTok * 60 * (512 + 64) * 2) / (1024 ** 3);
      const savedCostPct = (1 - (0.08 + (1 - passRate) * 1.0)) * 100;
      dlg.querySelector('[data-fr-output]').innerHTML =
        '<div class="tk-kpi-grid">' +
        '<div class="tk-kpi"><span>CPO Rack Optical Power Saved</span><strong>-' + savedKw.toFixed(2) + ' kW</strong><small>' + plugKw.toFixed(2) + ' kW → ' + cpoKw.toFixed(2) + ' kW (3.69x efficiency with front-panel ELSFP)</small></div>' +
        '<div class="tk-kpi"><span>Required Cold-Plate Coolant Flow</span><strong>' + flowLpm.toFixed(1) + ' L/min</strong><small>Removes ' + (rackKw * 0.88).toFixed(1) + ' kW; keep T_supply >= Dew Point + 3°C</small></div>' +
        '<div class="tk-kpi"><span>MLA Latent KV Footprint (56.9x Ratio)</span><strong>' + mlaGiB.toFixed(2) + ' GiB</strong><small>Standard MHA requires ' + mhaGiB.toFixed(1) + ' GiB; spill cold blocks via RDMA KV pool</small></div>' +
        '<div class="tk-kpi"><span>Verifier Cascade Inference Savings</span><strong>' + savedCostPct.toFixed(1) + '% Saved</strong><small>8% draft tier cost + automatic frontier escalation on verifier reject</small></div></div>' +
        '<div class="tk-legend"><a href="' + escapeHTML(hostedPath('/article/cpo-ocs-liquid-power/?lang=en')) + '">C2.6 CPO, OCS &amp; 120kW Rack →</a><a href="' + escapeHTML(hostedPath('/article/mla-dualpipe-kv-pool/?lang=en')) + '">A3.19 MLA &amp; RDMA KV Pool →</a><a href="' + escapeHTML(hostedPath('/article/multimodal-computer-use-cascades/?lang=en')) + '">G14 Computer-Use Cascades →</a></div>';
    };
    dlg.querySelectorAll('[data-fr-ports],[data-fr-rack],[data-fr-tokens],[data-fr-pass]').forEach(el => el.addEventListener('change', renderFrontier));
    renderAI(); renderCloud(); renderFrontier();
    document.body.appendChild(dlg);
    activeEnToolkitDialog = dlg;
  }
  activeEnToolkitDialog._selectTab(initialTab || 'ai', false);
  document.body.classList.add('reader-modal-open');
  if (!activeEnToolkitDialog.open) activeEnToolkitDialog.showModal();
  activeEnToolkitDialog.querySelector('[data-tk-tab].active')?.focus({ preventScroll: true });
}



const decisionTreesEnData = [
  {
    label: 'LLM Training & Sharding',
    start: 'q1',
    nodes: {
      q1: { q: 'Does a single 80GB GPU fit the 16Ψ mixed-precision training state (e.g. 7B needs ~112 GB)?', opts: [['Fits comfortably (< 60 GB)', 'res_ddp'], ['Exceeds 80 GB — needs sharding across GPUs', 'q2']] },
      q2: { q: 'Do all GPUs reside inside one NVLink node (900-1800 GB/s), or span multiple RDMA nodes?', opts: [['Single 8-GPU NVLink node or <= 32B across a few nodes', 'res_fsdp'], ['70B+ across dozens/hundreds of nodes', 'res_3d']] },
      res_ddp: { done: true, title: 'Prescription: PyTorch DDP + 25MB Async Backward Gradient Buckets', detail: 'Replicate model states per GPU and overlap Ring AllReduce inside 25MB backward buckets to hide >80% of communication latency.', ch: 'ddp-code', chTitle: 'A2.4 Two-Process DDP & Gradient Buckets' },
      res_fsdp: { done: true, title: 'Prescription: ZeRO-3 / FSDP Sharding + Selective Activation Checkpointing', detail: 'Shard 16Ψ weights, gradients, and Adam moments across data-parallel ranks while prefetching the next layer AllGather asynchronously.', ch: 'distributed-training', chTitle: 'A2.2 DDP, FSDP/ZeRO, TP & PP' },
      res_3d: { done: true, title: 'Prescription: 3D Parallelism (Intra-Node TP=8 + Inter-Node PP + FSDP) + Two-Stage Async Checkpointing', detail: 'Keep chatty per-layer Tensor Parallelism strictly inside NVLink domains, pipeline stages across RoCE switches, and snapshot optimizer state to pinned host DRAM.', ch: 'megascale-goodput', chTitle: 'A2.10 10,000-GPU Goodput & Fault Tolerance' }
    }
  },
  {
    label: 'LLM Serving & KV Latency',
    start: 'q1',
    nodes: {
      q1: { q: 'Which latency metric is breaching SLO right now: Time-To-First-Token (TTFT) or Inter-Token Latency (TPOT)?', opts: [['TTFT spikes under long prompts or bursts', 'res_pd'], ['TPOT / concurrency collapses due to HBM exhaustion', 'res_kv']] },
      res_pd: { done: true, title: 'Prescription: Prefill-Decode Disaggregation + Prefix-Aware KV Routing', detail: 'Isolate compute-bound chunked prefill away from latency-sensitive decode batches and route shared system/RAG prefixes to warm KV cache instances.', ch: 'llm-gateway-routing', chTitle: 'A3.9 LLM Gateway & Prefix-Aware Routing' },
      res_kv: { done: true, title: 'Prescription: PagedAttention + GQA/MLA + FP8 KV Quantization', detail: 'Eliminate contiguous KV fragmentation (<4% waste), halve KV bandwidth via FP8 quantization, and use speculative decoding when batch size is small.', ch: 'model-serving', chTitle: 'A3.4 KV Cache & Continuous Batching' }
    }
  },
  {
    label: 'Cloud & Network Triage',
    start: 'q1',
    nodes: {
      q1: { q: 'p99 latency jumped 10x, yet host CPU utilization looks low (< 25%). What do container metrics show?', opts: [['cgroup nr_throttled / throttled_usec is climbing', 'res_cfs'], ['Zero throttling — threads sit off-CPU waiting on I/O or sockets', 'res_net']] },
      res_cfs: { done: true, title: 'Prescription: Fix Linux CFS Quota Bursting & Right-Size Worker Threads', detail: '16 worker threads can burn a 50ms/100ms CPU limit in 3.1ms and stall throttled for 96.9ms while the host sits idle. Raise CPU limits or align thread count.', ch: 'linux-resource', chTitle: 'P0.1 Processes, Threads & CFS Accounting' },
      res_net: { done: true, title: 'Prescription: Decompose DNS -> TCP/TLS -> Pool Wait -> Downstream Storage', detail: 'Eliminate per-RPC TLS handshakes via keep-alive pools (upstream idle < downstream idle) and check connection-pool queuing vs lock contention.', ch: 'network-diagnosis', chTitle: 'C2.2 Six-Segment Network Latency Diagnosis' }
    }
  },
  {
    label: 'Agent Auth & Idempotency',
    start: 'q1',
    nodes: {
      q1: { q: 'What failure mode are you hardening your Agent runtime against?', opts: [['Prompt injection tricking tools into unauthorized writes/exfiltration', 'res_sec'], ['Worker crash or timeout causing duplicate refunds/writes on retry', 'res_idem']] },
      res_sec: { done: true, title: 'Prescription: Zero-Trust Capability Gate + Split Shell/Browser Execution Planes', detail: 'Never trust LLM arguments or external MCP readOnly hints; enforce deterministic host RBAC ceilings and isolate browser cookies away from code sandboxes.', ch: 'agent-security', chTitle: 'G2 Identity, Permissions & Prompt Injection' },
      res_idem: { done: true, title: 'Prescription: Write-Ahead Intent Log + Deterministic op_id Idempotency Receipts', detail: 'Persist slot-bound idempotency keys before invoking external APIs so crashed workers replay stored receipts with zero duplicate side-effects.', ch: 'agent-recovery', chTitle: 'G4 Side-Effects, Idempotency & Crash Recovery' }
    }
  },
  {
    label: 'Agent Cost, Cache & Gates',
    start: 'q1',
    nodes: {
      q1: { q: 'Where is your multi-turn Agent harness bleeding tokens or shipping broken edits?', opts: [['400+ MCP tools busting Prefix KV Cache every turn', 'res_gw'], ['Agent claims "All tests pass!" after making a last-second unverified edit', 'res_gate']] },
      res_gw: { done: true, title: 'Prescription: Frozen Top-Level Core Tools + search_tools / execute_tool Dual Gateway', detail: 'Keep top-level tools[] byte-identical (~2,400 tokens) to preserve 92%+ Prefix KV Cache hits while disclosing schemas as ordinary tool_result text.', ch: 'tool-gateway-discovery', chTitle: 'G2.2 Dual-Gateway Tool Discovery' },
      res_gate: { done: true, title: 'Prescription: Tree-Hash-Bound Verification Ledger + Pre-Completion Gate', detail: 'Invalidate prior test green-lights immediately whenever tree_hash changes (H2 != H1) and block final completion summaries until fresh verification passes.', ch: 'agent-runtime', chTitle: 'G1 Agent Runtime Loop & Completion Gates' }
    }
  },
  {
    label: '01-04 Rack Optics, Kernel & Serverless WAL',
    start: 'q1',
    nodes: {
      q1: { q: 'Where is your systems stack hitting a physical or kernel wall right now?', opts: [['120kW GPU rack transceiver overheating / link flaps / dI/dt power trips', 'res_cpo'], ['128GB RAM service losing 30% throughput + >40ms stalls with zero swap', 'res_huge'], ['20k-Service K8s mesh latency, Serverless DB stale reads, or empty filtered vector RAG', 'q2_data_mesh']] },
      q2_data_mesh: { q: 'Which distributed data or cloud-native dataplane symptom matches your telemetry?', opts: [['20,000+ K8s Services O(N) iptables tax, TB-scale sidecars, or single-tenant poison-pill blast radius', 'res_cilium'], ['Serverless Postgres replica misses recent writes or TB-scale branch clones take 30+ minutes', 'res_wal'], ['Multi-tenant filtered vector search returns 0 hits or 10B vectors blow past DRAM budget', 'res_vec']] },
      res_cpo: { done: true, title: 'Prescription: 1.6T Co-Packaged Optics (6.5W/port) + Front-Panel ELSFP + 12ms MEMS OCS + ΔT≥11.5°C Cold-Plate DLC', detail: 'Eliminate 24W DSP retimers via <15mm substrate co-packaging (saving 10.08 kW across 576 ports), move lasers to cool front-panel hot-swappable ELSFPs, bypass spine faults in 12 ms via 0-Watt MEMS OCS mirrors, and buffer 68 kW dI/dt steps with rack supercapacitors.', ch: 'cpo-ocs-liquid-power', chTitle: 'C1.5 Co-Packaged Optics, MEMS OCS & 120kW Liquid Racks' },
      res_huge: { done: true, title: 'Prescription: Pre-Reserved 2MB/1GB HugeTLB + THP madvise + eBPF sched_ext LLC-Local Dispatch', detail: '4KB pages cover only 6 MiB in a 1536-entry STLB (burning 18%+ CPU in 4-level page walks) while THP=always triggers >40 ms direct-compaction freezes. Pre-reserve HugeTLB for 512x STLB reach and pin producer-consumer threads inside shared L3 CCDs via sched_ext.', ch: 'sched-ext-hugepages', chTitle: 'P0.5 HugeTLB Reach & eBPF sched_ext Kernel Scheduling' },
      res_cilium: { done: true, title: 'Prescription: Cilium Socket-Level connect() eBPF + Maglev 65537 Ring + C(64,4) Shuffle Sharding', detail: 'Translate ClusterIP at connect() in O(1) (~0.4 us) without per-Pod sidecars, retain 99.2% of flows on node churn via Maglev permutation tables, and assign each tenant k=4 of 64 nodes (635,376 virtual shards) to shrink poison-pill blast radius to 0.00016%.', ch: 'cilium-ebpf-cell-architecture', chTitle: 'C4.8 Cilium Socket eBPF, Maglev & Shuffle Sharding' },
      res_wal: { done: true, title: 'Prescription: Quorum Safekeeper 128B WAL Durability + Pageserver GetPage@LSN Materialization', detail: 'Eliminate 64x 8KB dirty-page network amplification by committing 128B WAL records to Paxos/Raft Safekeepers, pass causal LSNs on read queries for exact GetPage@LSN consistency, and clone TB-scale branches in <20 ms via O(1) LSN timeline pointers.', ch: 'serverless-wal-pageserver', chTitle: 'C3.9 The Log Is the Database & Serverless Pageservers' },
      res_vec: { done: true, title: 'Prescription: Inline Bitmap Filtered HNSW + 30x Product Quantization (PQ) + Dimensionless RRF Hybrid Search', detail: 'Never post-filter global Top-K (which starves low-selectivity tenants)! Evaluate tenant bitmaps inline during HNSW graph hops, compress cold embeddings 30x via subspace PQ codebooks, and fuse BM25 exact IDs with dense recall via Reciprocal Rank Fusion (RRF).', ch: 'vector-hybrid-search', chTitle: 'C3.8 Filtered HNSW, Product Quantization & RRF Hybrid Search' }
    }
  },
  {
    label: '05-06 MLA/DualPipe, Goodput & GUI Cascades',
    start: 'q1',
    nodes: {
      q1: { q: 'Which frontier LLM training, long-context serving, or multimodal GUI Agent bottleneck is hitting production?', opts: [['64K-128K KV Cache exhausts 80GB HBM, or cross-node MoE pipeline/All-to-All stalls exceed 35%', 'q2_mla'], ['10,000-GPU run crashes every ~3 hours, or 16-replica LLM serving gets 7x worse TTFT behind L7 round-robin', 'q2_fleet'], ['Multimodal browser/desktop GUI Agent misclicks HiDPI coordinates, burns $0.40/task, or hallucinates success', 'res_gui']] },
      q2_mla: { q: 'Is the bottleneck long-context inference KV memory or distributed MoE training communication bubbles?', opts: [['Even GQA-8 burns tens of GiB per 128K request and recomputes 4+ seconds of prefill on replica hops', 'res_mla'], ['1F1B pipeline bubbles + cross-node MoE expert All-to-All stalls waste >35% step time', 'res_dualpipe']] },
      q2_fleet: { q: 'Are you fighting 10k-GPU pretraining Goodput erosion or stateless LLM gateway cache thrashing?', opts: [['10,000-GPU cluster MTBF is ~2.9h; sync object-store checkpoints & cold restarts burn 25% wall time', 'res_goodput_10k'], ['Multi-turn chats & shared system prompts scatter across 16 replicas, dropping KV prefix hits near 0%', 'res_llm_gw']] },
      res_mla: { done: true, title: 'Prescription: Multi-Head Latent Attention (MLA 56.9x Matrix Absorption) + Disaggregated RDMA KV Memory Pool', detail: 'Compress multi-head K/V jointly into d_c=512 latent vectors + d_R=64 decoupled RoPE while absorbing up-projections into W_Q and W_O at inference; pull warm prefix blocks zero-recompute over RDMA to cut 128K cross-replica TTFT from 4,200 ms to 378 ms.', ch: 'mla-dualpipe-kv-pool', chTitle: 'A3.15 MLA Latent KV Compression & Disaggregated RDMA KV Pool' },
      res_dualpipe: { done: true, title: 'Prescription: DualPipe Bidirectional Microbatch Overlap + Auxiliary-Loss-Free Dynamic Bias Load Balancing', detail: 'Inject microbatch streams from both pipeline ends to halve PP bubbles while hiding cross-node MoE Dispatch/Combine All-to-All behind local GEMMs; balance expert load via gradient-free dynamic routing bias updates without polluting language loss.', ch: 'mla-dualpipe-kv-pool', chTitle: 'A3.15 DualPipe Overlap & Lossless MoE Balancing' },
      res_goodput_10k: { done: true, title: 'Prescription: Goodput ETTR Ledger + Two-Stage Pinned-DRAM Async Checkpointing (3.2s Stall) + Warm Spare Swap', detail: 'Stage 640GB optimizer shards to pinned host DRAM at 300 GB/s in 3.2s so GPUs resume immediately while background threads flush to object storage; pair NCCL Flight Recorders with pre-warmed standby nodes to sustain >90% fleet Goodput.', ch: 'megascale-goodput', chTitle: 'A2.10 10,000-GPU Goodput, Async Checkpoints & Self-Healing' },
      res_llm_gw: { done: true, title: 'Prescription: Load-Bounded Prefix-Tree Affinity Routing + Streaming Token-Budget Admission Control', detail: 'Hash canonical prefix blocks at the gateway to route multi-turn requests to replicas holding warm Radix KV pages (>88% hit rate), spill gracefully to secondary replicas above queue knee-points, and rate-limit by estimated prefill+decode tokens rather than raw QPS.', ch: 'llm-gateway-routing', chTitle: 'A3.14 Stateful LLM Gateway & Prefix-Affinity Routing' },
      res_gui: { done: true, title: 'Prescription: Set-of-Mark (SoM) Visual Bounding-Box Anchors + 180ms DOM Quiescence Barrier + Verifier Model Cascade', detail: 'Overlay accessibility-tree [#1..#N] tags on interactive boxes (<1.8% click error, 3.2x fewer vision tokens), wait for 180ms DOM/network quiescence after every action, and gate fast draft models with deterministic post-condition verifiers to cut spend by ~70%.', ch: 'multimodal-computer-use-cascades', chTitle: 'G6.4 Multimodal GUI SoM Grounding, Quiescence & Model Cascades' }
    }
  },
  {
    id: 'ai-data-storage',
    label: '03 AI Data, LSM Storage & Vector Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Does your Layer-03 symptom originate in the LLM corpus & multimodal feeding pipeline, or in online LSM storage & billion-vector retrieval?',
        opts: [
          ['LLM repetition loops, inflated benchmark scores that fail in prod, or 45% padding waste / cross-doc bleed', 'q2_corpus'],
          ['Periodic 0% GPU starvation sawtooths or creeping host RAM until container Cgroup OOM-Kill', 'res_feed'],
          ['Sudden LSM-Tree write stalls under burst ingestion, or 0% recall / multi-TB RAM on filtered vector search', 'q2_store']
        ]
      },
      q2_corpus: {
        q: 'Which corpus curation or sequence-packing defect matches your training telemetry?',
        opts: [
          ['Near-duplicate web boilerplate causing repetition collapse, or benchmark test leakage inflating evals', 'res_dedup'],
          ['Short-doc PAD waste burning half of FLOPs, or concatenated docs bleeding context across boundaries', 'res_pack']
        ]
      },
      q2_store: {
        q: 'Is the bottleneck write-heavy LSM/columnar compaction or selective multi-tenant vector filtering?',
        opts: [
          ['L0 SSTable backlog triggering LSM Write Stalls while point lookups thrash NVMe IOPS', 'res_lsm'],
          ['Billion-scale pure-DRAM HNSW burning >3 TB RAM, or <0.5% ACL filters returning empty results', 'res_vec']
        ]
      },
      res_dedup: { done: true, title: 'Prescription: SHA-256 Exact + 128-Perm MinHash LSH Sublinear Dedup + 13-Gram Benchmark Decontamination', detail: 'Strip exact duplicates first, cluster near-duplicate templates via 5-gram shingles + banded LSH (b=20, r=6), and run strict 13-gram clean-room decontamination against every public and internal eval suite before training.', ch: 'ai-data-curation-dedup', chTitle: 'D4.1 PB-Scale Corpus Curation, MinHash LSH & Decontamination' },
      res_pack: { done: true, title: 'Prescription: Best-Fit-Decreasing Sequence Packing (>98% Fill) + Varlen cu_seqlens Block-Diagonal Masks + RoPE Reset', detail: 'Pack variable-length documents via BFD to eliminate PAD FLOPs, pass exact document boundary offsets (cu_seqlens) into FlashAttention varlen kernels to block cross-document attention bleed, and reset RoPE position_ids to 0 at every boundary.', ch: 'ai-data-mixing-packing', chTitle: 'D5.1 AI Data Lakes, Varlen Sequence Packing & Annealing' },
      res_feed: { done: true, title: 'Prescription: Zero-Refcount Arrow/mmap Offsets (No fork CoW OOM) + Double-Buffered Pinned DMA Stream + O(1) Cursor Resume', detail: 'Replace Python lists in forked DataLoader workers with zero-refcount Arrow/memmap arrays, evict streaming OS page cache via POSIX_FADV_DONTNEED, overlap PCIe H2D copies via pinned memory + dedicated CUDA streams, and checkpoint stateless sample cursors atomically.', ch: 'ai-multimodal-flywheel', chTitle: 'D6.2 Heterogeneous Multimodal Streaming & Data Flywheels' },
      res_lsm: { done: true, title: 'Prescription: 10-Bit/Key LSM Bloom Filters (99% Miss Bypass) + Smooth L0 Compaction Pacing + Columnar Pushdown', detail: 'Pace foreground writes smoothly before hitting hard L0 SSTable stop thresholds, short-circuit 99% of negative point lookups in RAM via 10-bit Bloom filters, and offload analytical scans to dictionary/RLE-encoded Parquet/Lance columnar blocks.', ch: 'lsm-columnar-storage', chTitle: 'D2.4 LSM-Tree Write Engines & PAX Columnar Encodings' },
      res_vec: { done: true, title: 'Prescription: RAM PQ Codes + 4KB NVMe DiskANN (-95% DRAM) + Selectivity-Aware 3-Tier Hybrid Filtering & RRF', detail: 'Keep only 64-96B Product Quantization codes in DRAM while co-locating adjacency + full-precision vectors in single 4KB NVMe sectors read via io_uring; route by RoaringBitmap selectivity (two-hop graph bridge vs. <0.5% exact SIMD inverted scan) fused with BM25 via RRF.', ch: 'vector-hybrid-search', chTitle: 'D3.4 Billion-Scale DiskANN, PQ Compression & Filtered Hybrid Search' }
    }
  },
  {
    id: 'kernel-network-triage',
    label: '02 Kernel OOM, PMTU/BBR & Socket Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which Layer-02 OS kernel, virtual memory, or packet-transport anomaly matches your live incident?',
        opts: [
          ['Host still has 40+ GB free RAM, yet container process dies abruptly with SIGKILL (Exit 137)', 'res_cgroup_oom'],
          ['Cross-region / overlay link: <1KB calls pass instantly while >2KB hangs 100%, or 10Gbps link collapses under 0.1% loss', 'q2_net'],
          ['High-QPS node burns >45% sys/softirq CPU in syscalls, or RPCs hit suspiciously round 1,000ms / 200ms tail spikes', 'q2_sock']
        ]
      },
      q2_net: {
        q: 'Inspecting tcpdump / curl timings, is it a payload-size freeze or a high-RTT throughput cliff?',
        opts: [
          ['Small (<1.4KB) payloads succeed, whereas >2KB responses vanish silently with zero ACK until timeout', 'res_pmtu'],
          ['WAN / cross-region link (RTT >= 60ms) drops from 900 MB/s to <5 MB/s on 0.1% random packet loss', 'res_bbr']
        ]
      },
      q2_sock: {
        q: 'Profiling kernel CPU and socket counters, where are cycles or packets stalling?',
        opts: [
          ['Million-IOPS storage or proxy workers spend >45% CPU crossing user/kernel syscall rings & copying buffers', 'res_iouring'],
          ['Exact 1.0s connect spikes, ListenOverflows / SYN drops in netstat -s, or ephemeral TIME_WAIT exhaustion', 'res_tcp_queue']
        ]
      },
      res_cgroup_oom: { done: true, title: 'Prescription: Audit cgroup memory.events (oom_kill) + Separate Anon RSS vs. Page Cache + Cap Off-Heap / fork CoW', detail: 'Idle host RAM never rescues a container hitting its Cgroup v2 memory.max wall! Inspect memory.stat (anon vs. file) for off-heap DirectBuffer / native allocator growth or Python multiprocessing fork Copy-on-Write bloat; cap managed heaps <=75% of container limit and drop streaming file cache via POSIX_FADV_DONTNEED.', ch: 'virtual-memory-oom', chTitle: 'P0.2 Virtual Memory, Page Cache & Container Cgroup OOM' },
      res_pmtu: { done: true, title: 'Prescription: Unblock ICMP Type 3 Code 4 + Enable Tunnel TCP MSS Clamping (--clamp-mss-to-pmtu) & PLPMTUD', detail: 'Classic Path MTU Blackhole: VXLAN/IPsec/WireGuard encapsulation subtracts 50-60B so full 1500B DF=1 segments drop, while firewalls block ICMP Fragmentation Needed! Permit ICMP Type 3 Code 4 end-to-end, clamp MSS to 1380B at tunnel edges, and enable net.ipv4.tcp_mtu_probing=1.', ch: 'network-diagnosis', chTitle: 'C2.2 TCP/TLS Latency Segmentation, Packet Capture & PMTU Blackholes' },
      res_bbr: { done: true, title: 'Prescription: Switch from Loss-Based CUBIC to Model-Based TCP BBR + fq Pacing + Socket Buffers >= 2x BDP', detail: 'By the Mathis bound, 0.1% loss at 80ms RTT mathematically caps single-stream CUBIC below ~0.6 MB/s! Enable net.ipv4.tcp_congestion_control=bbr with fq qdisc and raise tcp_rmem/tcp_wmem max above 2x Bandwidth-Delay Product (e.g. 256 MB) to saturate 10Gbps WAN links.', ch: 'network-diagnosis', chTitle: 'C2.2 Long-Fat Network Throughput Cliffs & TCP BBR Pacing' },
      res_iouring: { done: true, title: 'Prescription: Adopt Shared-Ring io_uring Batching (Registered Zero-Copy Buffers) + eBPF XDP / sockmap Bypass', detail: 'Amortize syscall/KPTI context-switch overhead via lockless SQ/CQ shared memory rings with IORING_REGISTER_BUFFERS pinned DMA, and short-circuit local proxy socket splicing in-kernel via eBPF sockmap.', ch: 'io-uring-ebpf', chTitle: 'P0.4 Shared-Ring io_uring Async I/O & Verifiable eBPF Dataplanes' },
      res_tcp_queue: { done: true, title: 'Prescription: Align listen() Backlog & net.core.somaxconn (Eliminate 1s SYN Retransmits) + Set TCP_NODELAY & Connection Pools', detail: 'Exact 1,000ms spikes trace to accept-queue overflow dropping SYN packets into 1s minRTO timers; exact 40-200ms spikes trace to Nagle + Delayed-ACK deadlocks when TCP_NODELAY is off! Raise somaxconn + app backlog, enable TCP_NODELAY, and reuse persistent upstream pools.', ch: 'tcp-event-loop', chTitle: 'C2.3 TCP State Machines, Accept Queues & Non-Blocking Event Loops' }
    }
  },
  {
    id: 'silicon-pcie-rdma-triage',
    label: '01 Silicon NUMA, PCIe/NVMe & RDMA Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Where in Layer-01 Silicon, Host Interconnect, or Lossless RDMA Fabric is hardware efficiency collapsing?',
        opts: [
          ['64-core lock-free code runs 10x slower than 1 core, or TPU/NPU serving hits 25s freezes & <5% MXU utilization', 'q2_compute'],
          ['8-NVMe GPUDirect Storage caps at 16 GB/s (of 112 GB/s), or 90%-full TLC SSD random writes drop 15x to <400 MB/s', 'q2_pcie_ssd'],
          ['One wedged NIC freezes all 2,048 GPUs across Leaf/Spine in 50ms, or 400G MoE All-to-All stalls at 55% bandwidth', 'q2_rdma']
        ]
      },
      q2_compute: {
        q: 'Is the microarchitectural bottleneck on multi-socket CPU Cache / CXL memory or Systolic-Array XLA accelerators?',
        opts: [
          ['Per-thread atomic counters show CPI > 3.5 (perf c2c Remote HITM storm), or CXL memory triples pointer-chase stalls', 'res_numa_cxl'],
          ['Variable prompt lengths trigger 25s XLA JIT recompilation OOMs, or small-batch / unaligned dims starve 128x128 MXUs', 'res_tpu_xla']
        ]
      },
      q2_pcie_ssd: {
        q: 'Does storage profiling point to PCIe Root-Complex P2P detours or NAND FTL foreground garbage collection?',
        opts: [
          ['nvidia-smi topo -m reports SYS (across CPU Root Complex / UPI) instead of PIX (shared PCIe Switch) between SSD & GPU', 'res_pcie_gds'],
          ['Drive stays >90% full under random 4KB overwrites, driving NAND Write Amplification (WAF) above 10-15x', 'res_nvme_waf']
        ]
      },
      q2_rdma: {
        q: 'Are switch counters showing fabric-wide L2 pause propagation or uneven uplink utilization across Spine links?',
        opts: [
          ['Continuous PFC PAUSE frames from one sick port fill Leaf/Spine ingress headroom and freeze innocent victim jobs', 'res_pfc_storm'],
          ['A few 400G elephant RDMA QPs hash-collide onto one Spine uplink while sibling uplinks sit idle (ECMP polarization)', 'res_ecmp_spray']
        ]
      },
      res_numa_cxl: { done: true, title: 'Prescription: 128-Byte Cache-Line Padding (Defeat Spatial Pair-Prefetch False Sharing) + MGLRU DDR5/CXL Tiering', detail: 'Packing hot per-thread atomics into one 64B MESI cache line sparks cross-socket RFO invalidation storms; pad shared ring cursors to alignas(128) or aggregate via thread_local. Keep hot indexes on 85ns local DDR5 while kswapd demotes cold LRU pages to ~240ns CPU-less CXL nodes with rate-limited promotion hysteresis.', ch: 'cpu-cache-numa-cxl', chTitle: 'H1.1 Cache Coherence, NUMA Topology & CXL Memory Tiering' },
      res_tpu_xla: { done: true, title: 'Prescription: Power-of-Two Shape Buckets (100% Warmup Pre-Compile, Zero Live JIT) + 128/256 Alignment & GQA Row-Folding', detail: 'Bucket variable lengths into 6-8 fixed shapes pre-compiled before readiness so XLA never JIT-stalls live traffic! Pad all tensor axes to multiples of 128 (256 for FP8) and fold GQA query groups (B x G) into the 128x128 MXU systolic row axis during Decode for 8x higher silicon utilization.', ch: 'tpu-npu-accelerators', chTitle: 'H2.2 Systolic Arrays (TPU/NPU) vs. SIMT & XLA Static Compilation' },
      res_pcie_gds: { done: true, title: 'Prescription: Enforce PIX Same-PCIe-Switch NVMe-to-GPU Affinity + Redistribute Shards Over 900 GB/s NVSwitch', detail: 'Crossing CPU Root Complexes (SYS) breaks direct BAR1 Peer-to-Peer DMA into host-DRAM bounce buffers and IOMMU thrashing! Pin each local GPU rank to read strictly from its PIX-co-located NVMe SSD via cuFileRead (55+ GB/s/node), then exchange shards intra-node over NVSwitch.', ch: 'pcie-nvme-media', chTitle: 'H3.1 PCIe P2P Switch Topology & GPUDirect Storage' },
      res_nvme_waf: { done: true, title: 'Prescription: Cap SSD Fill <=78% + 25% Over-Provisioning & Periodic fstrim + 2MB-Aligned O_DIRECT Appends & NVMe FDP', detail: 'NAND writes 16KB pages but erases 8MB blocks—random overwrites at >90% fullness force synchronous FTL block relocation (WAF > 12x)! Schedule BLKDISCARD/TRIM, drive NVMe parallelism via io_uring QD>=64 + 4KB-aligned O_DIRECT sequential writes, and isolate short-lived WAL from cold SSTables via NVMe FDP.', ch: 'pcie-nvme-media', chTitle: 'H3.1 NAND Erase-Block Write Amplification & Flash-Aware I/O' },
      res_pfc_storm: { done: true, title: 'Prescription: Shallow ECN Marking (K_min < K_max << PFC_XOFF) Driving Per-QP DCQCN + 150ms ASIC PFC Watchdog', detail: 'Never let L2 hop-by-hop PFC manage steady-state congestion! Mark ECN early (150-600KB) so hardware CNPs throttle only hot QPs via DCQCN well below PFC_XOFF (~2.5MB + 512KB cable headroom), and arm 150ms switch PFC Watchdogs to drop/quarantine wedged ports before pause storms spread.', ch: 'nvlink-rdma-fabric', chTitle: 'H4.1 Lossless RoCEv2 Watermarks, DCQCN & PFC Storm Breakers' },
      res_ecmp_spray: { done: true, title: 'Prescription: Multi-QP Striping (QPS_PER_CONNECTION=4) + Adaptive Packet Spraying (NIC OOO Direct Placement) + NVLS SHARP', detail: 'Static 5-tuple ECMP polarizes 400G elephant RDMA flows onto colliding Spine links! Increase entropy via 4+ QPs per connection or enable Spectrum-X/UEC per-packet adaptive spraying with NIC out-of-order placement (>91% fabric utilization), while halving intra-rack AllReduce traffic via NVLink SHARP.', ch: 'nvlink-rdma-fabric', chTitle: 'H4.1 Elephant-Flow Polarization, Packet Spraying & NVSwitch SHARP' }
    }
  },
  {
    label: '05 RL Post-Training (PPO/GRPO) Reward Hacking, KL Spike & Rollout Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Is your RL post-training pipeline (PPO / GRPO / RLVR) bottlenecked by GPU memory & rollout bubbles, or collapsing mid-run from reward hacking / KL spikes?',
        opts: [
          ['4-model HBM OOMs (36Ψ memory wall), or 75%+ GPU time sits idle waiting for a few 32K long-CoT stragglers', 'q2_sys'],
          ['Reward curve skyrockets while real eval accuracy craters, or KL turns negative / importance ratios explode to NaN', 'q2_algo']
        ]
      },
      q2_sys: {
        q: 'Does profiling point to multi-model HBM exhaustion / slow weight sync, or synchronous long-tail rollout bubbles?',
        opts: [
          ['Actor + Critic + Ref + RM exceed HBM capacity, or cross-cluster weight broadcasts stall steps for minutes', 'res_rl_colocate'],
          ['2 out of 64 group rollouts hit 32K max tokens while 62 sibling GPUs sit idle for 40 seconds', 'res_rl_rollout']
        ]
      },
      q2_algo: {
        q: 'Is policy collapse driven by Goodhart verifier exploits, or numerical KL / MoE off-policy ratio instability?',
        opts: [
          ['Policy hacks length bonuses, mutates unit tests, or memorizes tool/compiler stdout tokens', 'res_rl_verifier'],
          ['Single-sample BF16 KL turns negative, or FP8 Rollout vs. BF16 Actor MoE routing mismatches trigger ratio spikes', 'res_rl_kl_moe']
        ]
      },
      res_rl_colocate: { done: true, title: 'Prescription: Critic-Free GRPO (-16Ψ HBM) + Colocated Sleep/Wake KV Offload & In-Memory NCCL Weight Resharding', detail: 'Eliminate the 16Ψ Critic network via group-normalized GRPO; during Rollout, offload Adam states to pinned CPU DRAM and wake vLLM Paged KV pools, then sleep KV pools and reshard weights (TP->FSDP) over NVLink/NCCL in <2 seconds.', ch: 'rl-post-training', chTitle: 'A3.10 36Ψ Four-Model RL Memory Ledger & Colocated Engines' },
      res_rl_rollout: { done: true, title: 'Prescription: Partial Rollout Continuation Across Steps + Length-Unbiased Dr.GRPO Normalization', detail: 'Pause over-budget long-CoT trajectories at step boundaries and carry their prefix KV caches into the next rollout window (slashing 75% straggler idle bubbles), while removing 1/|o_i| length division bias so wrong answers stop padding to 32K.', ch: 'rl-rollout-engine', chTitle: 'A3.12 Hybrid RL Rollout Scheduling & Tail-Bubble Elimination' },
      res_rl_verifier: { done: true, title: 'Prescription: Air-Gapped Deterministic RLVR Sandboxes (Read-Only Hidden Tests) + 100% Observation Loss Masking', detail: 'Neural Reward Models rapidly succumb to Goodhart adversarial verbosity! Grade math/code inside networkless microVMs against read-only hidden test suites, and zero-mask 100% of environment/tool observation tokens during policy-gradient backprop.', ch: 'rl-verifier-sandbox', chTitle: 'A3.13 Verifiable Rule Judges, RL Sandboxes & Loss Masking' },
      res_rl_kl_moe: { done: true, title: 'Prescription: FP32 Schulman k3 Unbiased Non-Negative KL (r - log r - 1 >= 0) + MoE Rollout Expert-ID Replay', detail: 'Never use signed single-sample k1 = log(pi_theta/pi_ref) inside rewards! Compute strictly non-negative k3 KL in FP32, and record exact Top-K routed expert IDs during FP8 Rollout to replay identically during BF16 Actor forward passes.', ch: 'ppo-dpo-grpo', chTitle: 'A3.11 PPO/DPO/GRPO Clipped Surrogates & Unbiased KL Control' }
    }
  },
  {
    label: '03 Vector 0-Recall, Corpus Contamination & DataLoader Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Is the failure occurring in your online multi-tenant RAG vector engine or your offline/streaming AI training data pipeline?',
        opts: [
          ['Small tenants get 0 search results, exact SKU/error codes miss, or 100M+ HNSW vectors exhaust 300+ GB DRAM', 'q2_vector'],
          ['Trained LLM loops repetitively / aces contaminated benchmarks while failing live prompts, or GPUs starve on I/O', 'q2_aidata']
        ]
      },
      q2_vector: {
        q: 'Is the vector engine failing on filtered recall / exact keyword misses, or hitting an in-memory DRAM cost wall?',
        opts: [
          ['Tenants owning 1% of docs frequently see empty Top-10 results, or dense embeddings miss exact hex error codes', 'res_vec_hybrid'],
          ['100M+ 1536-d vectors in pure-RAM HNSW consume >330 GB DRAM and trigger frequent node OOM kills', 'res_vec_diskann']
        ]
      },
      q2_aidata: {
        q: 'Does training telemetry show corpus quality / benchmark leakage degradation, or sawtooth GPU input starvation?',
        opts: [
          ['Model degenerates into repetitive boilerplate loops, or scores 90% on GSM8K/MMLU yet fails paraphrased holds-outs', 'res_data_dedup'],
          ['Multimodal CPU decoding OOMs host RAM, or naive padding wastes 50% FLOPs / cross-contaminates packed docs', 'res_data_pack']
        ]
      },
      res_vec_hybrid: { done: true, title: 'Prescription: In-Graph Pre-Filtered Roaring ACL Bitmaps (Never Post-Filter Top-K!) + BM25 + Dense RRF (k=60)', detail: 'Fetching global Top-10 before filtering a 1% tenant leaves 0.1 expected hits! Evaluate Roaring ACL bitmaps inline during HNSW neighbor expansion, and fuse lexical BM25 with dense ANN via calibration-free Reciprocal Rank Fusion (RRF).', ch: 'vector-hybrid-search', chTitle: 'D3.4 Pre-Filtered Multi-Tenant HNSW & Hybrid RRF Search' },
      res_vec_diskann: { done: true, title: 'Prescription: DiskANN Tiered Indexing (64B PQ Codes in RAM + Single-Hop 4KB-Aligned NVMe Full-Vector Fetch)', detail: 'Keep only compact 64-byte Product-Quantized routing codes in DRAM (10x+ RAM savings) while storing co-located full-precision vectors + Vamana adjacency lists in 4KB-aligned NVMe sectors fetched via io_uring O_DIRECT in <5ms.', ch: 'vector-hybrid-search', chTitle: 'D3.4 HNSW, IVF-PQ & DiskANN Memory-Bandwidth Trade-offs' },
      res_data_dedup: { done: true, title: 'Prescription: 128-Perm MinHash-LSH Near-Dedup + Suffix-Array Substring Pruning + 13-Gram Benchmark Decontamination', detail: 'Boilerplate web duplicates induce repetition collapse while leaked eval items inflate scores! Run distributed MinHash-LSH + exact substring dedup across petabyte shards and purge every 13-gram normalized match against all eval suites.', ch: 'ai-data-curation-dedup', chTitle: 'D4.1 Petabyte Extraction, MinHash-LSH Dedup & Decontamination' },
      res_data_pack: { done: true, title: 'Prescription: Best-Fit-Decreasing Lossless Packing + Block-Diagonal cu_seqlens Masks + Bounded Ray Data Backpressure', detail: 'Eliminate pad waste via BFD sequence packing paired with FlashAttention varlen cu_seqlens (blocking cross-document attention leakage!), and bound streaming CPU-to-GPU queues so bursty multimodal decoders never OOM host memory.', ch: 'ai-data-mixing-packing', chTitle: 'D5.1 Lossless Varlen Packing Masks & Streaming Backpressure' }
    }
  },
  {
    label: '04 K8s Rolling-Update 502s, Probe Cascades & Graceful Drain Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'What Kubernetes availability failure is striking during rolling deployments or downstream latency blips?',
        opts: [
          ['Service handles SIGTERM cleanly in code, yet every daytime rolling update drops dozens of HTTP 502 / Connection Reset requests', 'q2_drain'],
          ['A brief 200ms MySQL/Redis blip flips 100% of app pods Unready (total 503 blackout), or slow-loading pods loop in CrashLoopBackOff', 'q2_probe']
        ]
      },
      q2_drain: {
        q: 'Packet & container logs during Pod termination show:',
        opts: [
          ['App closes its listening socket 20ms after Pod deletion while remote Envoy/kube-proxy nodes forward traffic for another 1-2s', 'res_prestop_drain'],
          ['Graceful shutdown handler never logs SIGTERM at all—containers freeze for 30s and die abruptly with Exit 137 (SIGKILL)', 'res_pid1_exec']
        ]
      },
      q2_probe: {
        q: 'Is the failure a fleet-wide simultaneous 503 unready cascade or a cold-start restart loop?',
        opts: [
          ['readinessProbe runs SELECT 1 against a shared DB; one DB hiccup removes every pod from Service EndpointSlices at once', 'res_probe_decouple'],
          ['Loading 40GB weights or JVM warmup takes 75s, causing livenessProbe to kill the pod at 30s in an infinite restart loop', 'res_startup_probe']
        ]
      },
      res_prestop_drain: { done: true, title: 'Prescription: Add preStop sleep 8s (Absorb Async EndpointSlice Propagation) + HTTP/2 GOAWAY + Grace-Period Inequality', detail: 'kubelet sends SIGTERM (~20ms) concurrently with cluster-wide EndpointSlice -> kube-proxy/Envoy removal (1-3s)! Keep listeners open during a 5-10s preStop sleep until proxies finish draining, emit HTTP/2 GOAWAY / Connection: close on SIGTERM, and size terminationGracePeriodSeconds >= preStop + max_inflight_req.', ch: 'k8s-workloads', chTitle: 'C4.3 Parallel SIGTERM vs. EndpointSlice Race & Zero-502 Deploys' },
      res_pid1_exec: { done: true, title: 'Prescription: Use JSON Exec-Array ENTRYPOINT ["./server"] (or tini) So /bin/sh PID 1 Never Swallows SIGTERM', detail: 'Shell-form ENTRYPOINT "./server" runs /bin/sh -c as PID 1, which ignores/drops forwarded SIGTERM signals so your shutdown hook never fires before kubelet escalates to SIGKILL! Always use exec-array form or an init reaper (tini/dumb-init).', ch: 'container-runtime', chTitle: 'C4.1 Container PID 1 Signal Forwarding & Namespace Lifecycles' },
      res_probe_decouple: { done: true, title: 'Prescription: Decouple Readiness Probes from Shared Downstream DBs + Restrict Liveness Strictly to Local Deadlocks', detail: 'Never query shared databases inside readinessProbes—transient DB latency instantly unreadies 100% of replicas into a total 503 outage! Check only local listener readiness and warmup flags; handle downstream DB blips via in-app circuit breakers.', ch: 'cloud-service-lab', chTitle: 'C10.1 Kubernetes Probe Contracts & Cascade Prevention' },
      res_startup_probe: { done: true, title: 'Prescription: Shield Heavy Weight/JIT Initialization Behind a Dedicated startupProbe Before Handing Off to Liveness', detail: 'Configure startupProbe (e.g. failureThreshold: 30, periodSeconds: 5 = 150s cold-start umbrella) so heavy LLM weight loads or XLA/JIT warmups finish safely while keeping post-startup livenessProbes fast and responsive.', ch: 'k8s-workloads', chTitle: 'C4.3 Coordinating Startup, Readiness & Liveness Probe State Machines' }
    }
  },
  {
    label: '01/05 1,000-GPU Gray-Failure Stragglers, PCIe Downgrade & RDMA Fallback Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'How is your multi-node GPU training cluster failing—silent 10x step slowdowns or immediate startup crashes/hangs?',
        opts: [
          ['512-GPU job runs without crashing, yet step time degrades 5-15x while healthy ranks wait at NCCL AllReduce barriers', 'q2_slow'],
          ['torchrun :29500 rendezvous succeeds yet first collective hangs forever, or workers crash abruptly with Bus error (SIGBUS)', 'q2_crash']
        ]
      },
      q2_slow: {
        q: 'Startup logs and hardware telemetry indicate:',
        opts: [
          ['400G RoCE NICs deliver only ~1 GB/s across nodes and logs quietly print "NCCL INFO Using network Socket"', 'res_memlock_rdma'],
          ['1 of 64 nodes has a degraded optical transceiver (4 GB/s), PCIe link width dropped from Gen5 x16 to Gen3 x4, or thermal throttling', 'res_pairwise_burnin']
        ]
      },
      q2_crash: {
        q: 'Does the crash/hang strike during local shared-memory tensor IPC or cross-node gradient bucket transfers?',
        opts: [
          ['Multi-worker DataLoader or intra-node NCCL SHM crashes immediately with uncatchable Bus error (core dumped)', 'res_shm_sigbus'],
          ['Logs show Connect to 172.17.0.1 timed out, OR 4-byte scalar all_reduce passes while the first 25MB gradient bucket hangs forever', 'res_ifname_mtu']
        ]
      },
      res_memlock_rdma: { done: true, title: 'Prescription: Grant Container RLIMIT_MEMLOCK=unlimited (IPC_LOCK) & Gate Startup Logs on "NCCL INFO Using network IB"', detail: 'Missing memlock quota causes ibv_reg_mr RDMA page pinning to fail, making NCCL silently fall back from 400G RoCE to TCP Sockets (20x slower)! Grant IPC_LOCK + unlimited memlock in Pod templates and fail-fast if startup logs ever select Socket.', ch: 'gpu-cluster', chTitle: 'A2.1 Container RDMA Memory-Pinning & Silent-Fallback Guards' },
      res_pairwise_burnin: { done: true, title: 'Prescription: 45-Second 2-Round Shifted Pairwise Pre-Flight Burn-In + PCIe Gen5 x16 Link Audit & Auto-Cordon', detail: 'A single 64-node ring slows everyone to the sickest link without naming the culprit! Run 2 shifted rounds of parallel pairwise AllReduce ((0<->1, 2<->3) then (1<->2, 3<->4)) plus PCIe Gen5 x16 width checks pre-job to uniquely pinpoint, cordon, and hot-swap gray-failure nodes in <45s.', ch: 'gpu-cluster', chTitle: 'A2.1 45-Second Pre-Flight Burn-In & Gray-Failure Quarantine' },
      res_shm_sigbus: { done: true, title: 'Prescription: Mount Memory-Backed emptyDir (medium: Memory, sizeLimit: 64Gi) at /dev/shm in Every AI Training Pod', detail: 'Docker/K8s defaults /dev/shm to a tiny 64MB tmpfs! Lazy mmap writes from PyTorch DataLoader tensor IPC or NCCL SHM exhausting 64MB trigger hardware SIGBUS crashes that bypass Python try/except blocks.', ch: 'gpu-cluster', chTitle: 'A2.1 Defeating Default 64MB /dev/shm SIGBUS Container Crashes' },
      res_ifname_mtu: { done: true, title: 'Prescription: Pin NCCL/GLOO_SOCKET_IFNAME (Exclude docker0) & Verify End-to-End Jumbo Frames via ping -M do -s 8972', detail: 'Unfiltered NIC discovery advertises unroutable local docker0 (172.17.0.1) IPs to TCPStore; meanwhile, NIC MTU 9000 paired with an unconfigured MTU 1500 switch port lets 100B handshakes pass while silently blackholing full 25MB RDMA gradient frames!', ch: 'multinode-lab', chTitle: 'A2.7 Multi-Node NIC Binding, Ephemeral Ports & MTU Blackholes' }
    }
  },
  {
    label: '03 AI Data Lake Small-File Storms, Packing Bleed & Multimodal Starvation Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Where is your AI Data Lake or distributed training feed stalling or degrading model quality?',
        opts: [
          ['Tens of millions of raw 30KB S3/OSS files stall LIST for 30+ min & cap at 1 GB/s, or 3% Parquet sampling causes 25x read amplification', 'q2_storage'],
          ['Forked DataLoader workers OOM 1 TB host RAM every few hours, or <eos>-packed training induces cross-document hallucinations', 'q2_pack_mem']
        ]
      },
      q2_storage: {
        q: 'Does storage telemetry point to small-object HTTP TTFB throttling or columnar row-group random-read amplification?',
        opts: [
          ['Direct GETs across 80M+ tiny .jpg/.json objects trigger S3 503 SlowDown limits and massive per-request API bills', 'res_tar_manifest'],
          ['Sampling 3% top-scored rows from a 2 PB Parquet lake reads 25x extra bytes, and adding new score columns rewrites all 2 PB', 'res_lance_lake']
        ]
      },
      q2_pack_mem: {
        q: 'Is the defect host Cgroup Exit-137 OOM across epochs or cross-topic entity bleed on long-context evals?',
        opts: [
          ['DataLoader(num_workers=16) reading a shared 45 GB Python list[dict] bloats host RAM 16x across one shuffled epoch', 'res_arrow_cow'],
          ['Concatenating docs with <eos> under a dense 8192 causal mask lets later docs attend to earlier unrelated docs at shifted RoPE offsets', 'res_varlen_pack']
        ]
      },
      res_tar_manifest: { done: true, title: 'Prescription: Pack into 256MB Shards (WebDataset/Lance) + Precomputed Manifest (Zero LIST) + Two-Phase Atomic Pointer Commit', detail: 'Eliminate 30ms TTFB small-GET storms! Bundle ~4,000 samples per 256MB shard indexed by a single immutable manifest (1 GET startup, -99.97% API calls) streamed via 16MB parallel HTTP Ranges (120+ GB/s); commit checkpoints by verifying all Multipart ETags before a single conditional PUT to latest.json.', ch: 'training-storage', chTitle: 'C3.1 Object-Storage Physics, Shard Containers & Two-Phase Atomic Commits' },
      res_lance_lake: { done: true, title: 'Prescription: Adopt Lance v2 O(1) Row-Offset Random-Access Format + Zero-Copy Score-Column Evolution', detail: 'Lance stores direct O(1) row-offset lookup headers for sub-millisecond point fetches (cutting 3% annealing sample I/O amplification 50x vs Parquet row-groups) and appends new quality-score columns via manifest versioning without rewriting 2 PB of raw media!', ch: 'ai-data-mixing-packing', chTitle: 'A3.15 Lance vs. Parquet Physical Layouts & Dynamic Annealing Mixes' },
      res_arrow_cow: { done: true, title: 'Prescription: Zero-Refcount Arrow / numpy.memmap Index Arrays (Defeat fork CoW 16x OOM) + Ray Data Bounded Backpressure', detail: 'Even reading a shared Python list[dict] in forked workers increments CPython ob_refcnt headers, dirtying 4KB pages into 16x physical RAM copies! Store indices in zero-refcount Arrow/memmap buffers, drop single-pass page cache via POSIX_FADV_DONTNEED, and bound Ray Data queues feeding GPU NVDEC.', ch: 'ai-multimodal-flywheel', chTitle: 'A3.17 Defeating Python fork Refcount CoW OOMs & Streaming Data Flywheels' },
      res_varlen_pack: { done: true, title: 'Prescription: BFD Sequence Packing (>98.5% Fill) + FlashAttention varlen cu_seqlens Block-Diagonal Mask + Boundary RoPE Reset', detail: 'Pass exact document boundary offsets (cu_seqlens) to flash_attn_varlen_func to physically skip cross-doc tiles (zero attention bleed + 35% fewer attention FLOPs!), reset position_ids to 0 at every boundary, and balance DP microbatches by quadratic ∑L_i² FLOPs.', ch: 'ai-data-mixing-packing', chTitle: 'A3.15 Lossless Varlen Packing Masks & Quadratic FLOP Balancing' }
    }
  },
  {
    label: '06 Multi-Agent Tool Loops, Context 400 Crashes & Duplicate Side-Effect Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which production Agent / MCP runtime failure is breaking long-horizon workflows?',
        opts: [
          ['Context compaction triggers HTTP 400 unexpected tool_result_id errors, or per-turn sliding windows crash Prefix KV Cache hits to 0%', 'q2_ctx_cache'],
          ['Agents spin 100+ retries on failing tools / indirect prompt injections, or timeout retries execute duplicate charges & tickets', 'q2_loop_effect']
        ]
      },
      q2_ctx_cache: {
        q: 'Is the context bug an immediate API 400 protocol rejection or an 8x spike in TTFT and input token spend?',
        opts: [
          ['Fixed-count message slicing dropped Assistant(tool_use) while leaving its paired Tool(tool_result) orphaned at the window head', 'res_paired_compact'],
          ['Popping 1 oldest message every turn or mutating 100+ top-level MCP tool schemas invalidates the entire prefix block-hash chain', 'res_step_dual_gw']
        ]
      },
      q2_loop_effect: {
        q: 'Are you fighting runaway token/hijack loops or duplicate external side effects after worker crashes?',
        opts: [
          ['Agent repeats identical failing tool arguments in an infinite loop, or untrusted web text hijacks outbound tool parameters', 'res_loop_taint_breaker'],
          ['Tool server committed the DB write before a gateway timeout, and Agent retry executed the mutation a second time', 'res_slot_idempotency']
        ]
      },
      res_paired_compact: { done: true, title: 'Prescription: Paired Tool-Turn Atomic Compaction (Keep or Evict tool_use + All Matching tool_results Together) + Spill-to-Disk', detail: 'Never slice inside an open tool-call group! Align compaction cut points strictly on closed plain-text turn boundaries, and spill >32KB tool outputs to session files while injecting compact head/tail summaries into context.', ch: 'context-cache-compaction', chTitle: 'G6.2 Paired Tool-Boundary Compaction & Spill-to-Disk Guardrails' },
      res_step_dual_gw: { done: true, title: 'Prescription: Frozen 3-Zone Prefix + Step-Function Archival (96K->36K) + Dual Meta-Tool Gateway (search_tools / execute_tool)', detail: 'Never pop(1) per turn! Freeze top-level schemas via two static meta-tools (search_tools + execute_tool), append-only between 36K->96K for >90% KV cache hit rates, and compact in a single 60K block step only at the high-water mark.', ch: 'tool-gateway-discovery', chTitle: 'G6.1 Dual Meta-Tool Discovery Gateway & High-Hit Prefix Caching' },
      res_loop_taint_breaker: { done: true, title: 'Prescription: Canonical-Arg Loop Circuit Breaker (>=2 Identical Failures) + CaMeL Taint-Tracked Dataflow Isolation', detail: 'Hash (tool_name, canonical_args) to trip circuit breakers on repeated identical failures alongside hard per-run USD/step caps; taint-label untrusted retrieved text so it can never rewrite outbound URLs, recipients, or exceed read-only ceilings.', ch: 'agent-security', chTitle: 'G5 CaMeL Taint Isolation, Loop Breakers & Least-Privilege Ceilings' },
      res_slot_idempotency: { done: true, title: 'Prescription: Pre-Write Deterministic Slot Idempotency Keys op_id=(run_id, step_seq, call_idx) + Transactional Receiver Inbox', detail: 'Persist intent + deterministic op_id before sending any network packet! Tool servers record inbox(op_id, receipt) inside the exact same ACID transaction as the business mutation so retries return the original receipt with zero duplicate side effects.', ch: 'agent-recovery', chTitle: 'G4 Deterministic Slot Idempotency Receipts & Exactly-Once Crash Recovery' }
    }
  },
  {
    label: '02/04 Metastable Retry Storms, High-Cardinality TSDB OOMs & Flash-Crowd Scaling Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which production resilience, autoscaling, or telemetry failure is striking your fleet?',
        opts: [
          ['A 15s blip already healed yet internal QPS stays locked at 10x & 2% success for 40+ min; OR a 12s 6x traffic spike crushes pods before HPA nodes boot', 'q2_sre'],
          ['Dashboards report a sunny 35ms p99 while users time out en masse, OR a newly deployed metric OOM-kills a 128 GB Prometheus cluster', 'q2_obs']
        ]
      },
      q2_sre: {
        q: 'Is the outage a self-sustaining post-blip retry deadlock or a 4-minute cold-start scaling vacuum?',
        opts: [
          ['Multi-tier retries (3x3x3 = 27x) peg 100% CPU executing timed-out zombie requests long after external load returned to normal', 'res_metastable_retry'],
          ['Traffic surges 6x in 12s while VM provisioning + 12GB image pull + model warmup takes 260s, collapsing steady-state pods at T+15s', 'res_balloon_shed']
        ]
      },
      q2_obs: {
        q: 'Does the observability failure stem from non-additive percentile averaging or label-cardinality explosion?',
        opts: [
          ['Dashboard queries avg(pod_latency_p99), letting 49 idle fast pods mask 1 degraded pod absorbing half of all stalled requests', 'res_hist_quantile'],
          ['Engineers added user_id / trace_id to a Histogram label-set, exploding Head-block active series into the hundreds of millions', 'res_card_tail']
        ]
      },
      res_metastable_retry: { done: true, title: 'Prescription: Single-Layer Retries + End-to-End Deadline Cancellation + Full Jitter + 10% Client Retry Budgets', detail: 'Never stack retries across tiers! Propagate remaining deadline ms across every hop to drop expired callers in <0.1ms (zero zombie CPU), randomize backoff with Full Jitter, and enforce a 10% token-bucket Retry Budget (flip retry budget to 0% + CoDel queue-age shedding to escape live metastable lockups in seconds!).', ch: 'incident', chTitle: 'C9.3 Metastable Retry Collapse, Retry Budgets & Escape Playbooks' },
      res_balloon_shed: { done: true, title: 'Prescription: 0ms Adaptive Shedding + PriorityClass -10 Pre-Pulled Balloon Warm Pools + Unclipped RPS Scaling & Slow-Start', detail: 'Bridge the 260s cold-start gap via pre-pulled low-priority Balloon Pods preempted by real scale-out pods in <15s while Karpenter backfills headroom asynchronously; scale on unclipped ingress RPS/queue depth (with 600s scale-down stabilization) and ramp cold-cache pods via 60s Envoy Slow-Start.', ch: 'elasticity', chTitle: 'C8.1 Scaling-Loop Latency Inequalities, Balloon Pools & 3-AZ N-1 Math' },
      res_hist_quantile: { done: true, title: 'Prescription: Never Average Percentiles! Merge Raw Buckets via sum by (le) Before Evaluating histogram_quantile(0.99)', detail: 'Percentiles are mathematically non-additive! Emit shared-boundary Histogram buckets (or exponential Native Histograms / DDSketch), aggregate raw bucket counts across all replicas first, and compute the fleet-wide 99th percentile once.', ch: 'observability', chTitle: 'C9.2 Percentile Aggregation Traps & High-Precision Histograms' },
      res_card_tail: { done: true, title: 'Prescription: Ban High-Cardinality Metric Labels (Enforce sample_limit + Exemplars) + Trace-ID-Sharded Tail-Based Sampling', detail: 'Keep metric labels strictly bounded (<10k series, guarded by scrape sample_limit), move user_id to ClickHouse logs bridged via OTel Exemplars, and hash-route spans by trace_id to Tail-Sampling Collectors that retain 100% of 5xx/slow traces!', ch: 'observability', chTitle: 'C9.2 TSDB Cardinality Bulkheads & Distributed Tail Sampling' }
    }
  },
  {
    label: '04 Cloud-Native Cross-AZ PVC Deadlocks, Global Config Blackouts, IaC Drift & OIDC Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Where in Kubernetes storage/config or cloud IaC/IAM delivery is your platform breaking?',
        opts: [
          ['Zonal RWO PVCs strand GPU Pods in volume node affinity conflict, OR a ConfigMap edit either never reloads or crashes all 500 replicas in 60s', 'q2_k8s_cfg_vol'],
          ['Morning CI terraform apply reverts a 3AM emergency console hotfix, OR leaked static AK/SKs / wildcard OIDC policies expose cloud storage', 'q2_iac_iam']
        ]
      },
      q2_k8s_cfg_vol: {
        q: 'Is the failure in CSI zonal volume binding / partitioned-node detach or ConfigMap mount propagation?',
        opts: [
          ['Immediate binding provisioned the disk in a GPU-less AZ; OR someone ran delete pod --force on a partitioned node and corrupted ext4', 'res_wffc_fencing'],
          ['subPath bind-mounts pinned the old file inode forever; OR un-staged global live config reload killed 100% of AZs simultaneously', 'res_immutable_ring']
        ]
      },
      q2_iac_iam: {
        q: 'Are you dealing with monolithic Terraform state drift/refactor destroy plans or static cloud credentials?',
        opts: [
          ['Monolith tfstate takes 20m to plan, module renames propose destroying prod RDS, and blind auto-apply overwrites emergency hotfixes', 'res_tf_moved_drift'],
          ['Static long-lived AK/SKs sit in CI/Pod env vars, or OIDC Trust Policies check iss/aud without pinning exact sub claims', 'res_oidc_sub_pin']
        ]
      },
      res_wffc_fencing: { done: true, title: 'Prescription: Enforce WaitForFirstConsumer Zonal Binding + Fencing-First Non-Graceful Node Shutdown Taints', detail: 'Defer PVC provisioning until kube-scheduler picks a GPU-feasible node (plus fsGroupChangePolicy: OnRootMismatch to skip 15m recursive chowns); never --force delete RWO pods on partitioned hosts—fence VM/LUN I/O first, then apply out-of-service=nodeshutdown:NoExecute!', ch: 'k8s-storage', chTitle: 'C4.6 CSI Topology Delay Binding, Anti-Corruption Fencing & Node Shutdown' },
      res_immutable_ring: { done: true, title: 'Prescription: Hash-Suffixed immutable:true ConfigMaps via Canary Rollouts + Non-Fatal Ringed Dynamic Flag Delivery', detail: 'subPath bind-mounts pin old inodes and break kubelet ..data symlink swaps! Roll static config via hash-suffixed immutable:true ConfigMaps (1%->10%->100% canary); for sub-second dynamic flags, retain last-known-good RAM snapshots on parse failure and propagate ring-by-ring across AZs.', ch: 'config-secrets', chTitle: 'C4.7 ..data Atomic Symlink Swaps, Immutable Configs & Ringed Rollouts' },
      res_tf_moved_drift: { done: true, title: 'Prescription: 4-Tier State Partitioning (prevent_destroy Locks) + Drift Freeze Gates + Declarative moved/removed Blocks', detail: 'Split state by blast radius (12s plans), freeze auto-apply whenever scheduled plan -detailed-exitcode detects 3AM hotfix drift (apply strictly approved binary tfplans!), and refactor addresses cleanly via HCL moved {} blocks verified at 0 to destroy.', ch: 'terraform-state', chTitle: 'C6.2 State Blast-Radius Partitioning, Drift Gates & Zero-Destroy Refactors' },
      res_oidc_sub_pin: { done: true, title: 'Prescription: Projected JWT OIDC Workload Federation + Strict StringEquals sub & SourceVpce Pinning + 10s TokenIssueTime Kill-Switch', detail: 'Eliminate static AK/SKs! Exchange auto-rotating 15-60m projected JWTs via STS AssumeRoleWithWebIdentity with strict StringEquals on sub (exact namespace/SA or protected main branch) + VPC Endpoint conditions, and revoke compromised sessions in <10s via TokenIssueTime < NOW() inline Deny policies!', ch: 'iam-security', chTitle: 'C7.1 OIDC Workload Federation, Confused-Deputy Guards & Instant Revocation' }
    }
  },
  {
    label: '05 1,000-GPU Loss Spikes, Silent Tensor-Core SDC, 128K RoPE Collapse & 20GB LM-Head OOM Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which numerical instability or memory cliff is hitting your large-scale pretraining or long-context run?',
        opts: [
          ['Loss explodes vertically to NaN mid-run, OR all 4,096 GPUs report 0 ECC errors yet loss wobbles erratically and evals stall', 'q2_spike_sdc'],
          ['Feeding 128K into an 8K model outputs gibberish (or evicting token #0 breaks streaming), OR a 152k-vocab LM Head OOMs 20+ GB HBM', 'q2_rope_head']
        ]
      },
      q2_spike_sdc: {
        q: 'Rewinding 200 steps before the crash and replaying deterministically shows:',
        opts: [
          ['The explosion reproduces at the exact same step 18,400 with pre-softmax logits > 100 and grad_norm spiking to 600+', 'res_qknorm_skip'],
          ['Spikes wander non-deterministically with 0 HBM ECC errors because one hot 700W GPU Tensor Core ALU silently flips BF16 bits', 'res_sdc_sentinel']
        ]
      },
      q2_rope_head: {
        q: 'Is the failure in long-range positional phase / rolling KV sinks or vocabulary projection memory & alignment?',
        opts: [
          ['Out-of-distribution low-frequency RoPE phases invert past 8K, or rolling KV eviction dropped initial Attention Sink tokens #0..#3', 'res_yarn_sink'],
          ['Materializing [32768, 152064] FP32 logits burns 20 GB HBM in Cross-Entropy, or resizing vocab to 32,005 slowed LM-Head GEMMs by 32%', 'res_cut_ce_align']
        ]
      },
      res_qknorm_skip: { done: true, title: 'Prescription: Rewind 200 Steps + Quarantine Outlier Batch + Pre-Step Spike Skip Guard, Plus Per-Head QK-Norm & Output z-loss', detail: 'Exact-step reproduction proves data-curvature resonance rather than random ECC flips! Rewind to a clean pre-drift checkpoint, skip the outlier batch cursor, and drop steps via zero_grad() if grad_norm > 8x median; architecturally bound logits via per-head QK-Norm, 1e-4 log^2(Z) z-loss, Peri-LN, and FP32 master weights.', ch: 'autograd-training', chTitle: 'A1.6 Loss-Spike Rescue SOPs, QK-Norm & Mixed-Precision Ledgers' },
      res_sdc_sentinel: { done: true, title: 'Prescription: 40us Pre-AllReduce Local-Norm Sentinel + 78°C In-Situ Deterministic CRC64 Golden Burn Kernels', detail: 'Tensor Core FMA datapaths lack full ECC! AllGather 4-byte pre-reduction local grad norms before AllReduce mixes corruption across all 4,096 ranks, and run 2-second deterministic WGMMA golden checksum probes during hot checkpoint windows every 200 steps to isolate 1-ULP rogue GPUs in <3 minutes!', ch: 'gpu-cluster', chTitle: 'A2.1 Hunting Silent Data Corruption (SDC) Across 10,000-GPU Fleets' },
      res_yarn_sink: { done: true, title: 'Prescription: YaRN Wavelength-Partitioned RoPE Scaling (High-Freq=1.0 + Attention Temp Sharpening) + Pinned 4-Token Attention Sinks', detail: 'Keep short-wavelength high-frequency RoPE dimensions unscaled for crisp local syntax while interpolating out-of-bound low frequencies and sharpening logits by 0.1*ln(s)+1; permanently pin tokens #0..#3 inside rolling KV caches with in-cache relative RoPE indices computed in FP32!', ch: 'position-encoding', chTitle: 'A1.5 YaRN Multi-Scale RoPE Extrapolation & Streaming Attention Sinks' },
      res_cut_ce_align: { done: true, title: 'Prescription: Fused Linear Cut-Cross-Entropy (20 GB -> <80 MB Logit HBM) + pad_to_multiple_of=128 Vocab Tensor-Core Alignment', detail: 'Never materialize [B*S, V] FP32 logits in HBM! Stream vocab tiles inside Triton SRAM with online LogSumExp (Liger / Cut-Cross-Entropy) to slash peak logit memory by 99.6%, and always pad vocabulary sizes to multiples of 128 to preserve aligned fast-path Tensor Core kernels!', ch: 'transformer-model', chTitle: 'A1.1 6ND FLOPs Ledgers, Fused Cross-Entropy & Vocab Hardware Alignment' }
    }
  },
  {
    label: '05/06 Speculative-Decoding Batch Regression, Stateful LLM Gateway Hotspots & Serving Accuracy-Drop Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Is your production LLM serving stack suffering throughput/queue regressions under load or accuracy collapse after deployment?',
        opts: [
          ['Speculative decoding (2.6x faster at Batch=1) drops throughput -38% at Batch=96, OR one hot-prefix / 120K tenant starves a 64-replica pool', 'q2_perf_gw'],
          ['A fine-tuned model scoring 94.5% offline suffers 38% JSON tool failures & endless self-chat in prod, OR trailing prompt spaces tank accuracy', 'q2_qual_tpl']
        ]
      },
      q2_perf_gw: {
        q: 'Does telemetry point to Compute-Bound speculative draft waste or stateful gateway routing / QPS-limit blind spots?',
        opts: [
          ['At Batch=96, verifying 6 draft tokens/req pushes 576 tokens past the FP8 Roofline ridge, burning 45% of saturated Tensor Cores on rejected tokens', 'res_eagle_dyn'],
          ['Strict prefix hashing pins 80 RPS onto Replica #17 while 63 peers sit idle, OR an 8-QPS 120K batch tenant exhausts shared KV pages', 'res_bounded_gw']
        ]
      },
      q2_qual_tpl: {
        q: 'Is the quality regression caused by train-vs-serve template/calibration drift or subword prompt-boundary splitting?',
        opts: [
          ['Gateway hand-formatted old prompt strings, missed the new <|im_end|> stop token ID, and calibrated INT4 on English Wikipedia instead of tool JSON', 'res_hash_bundle'],
          ['Prompts ending in "http:" or a trailing space split natural BPE merges, distorting first-token completion distributions', 'res_token_healing']
        ]
      },
      res_eagle_dyn: { done: true, title: 'Prescription: <1.5%-Param 1-Layer Feature Draft Heads (EAGLE-2 / MTP, >82% Accept) + Load-Adaptive Draft Controller (gamma -> 0 at B>=64)', detail: 'Eliminate standalone 7B draft models! Tap top hidden states into a 1-layer EAGLE/MTP head and dynamically scale draft length by active batch size: run gamma=5 at B<=16 for 150+ tok/s latency, taper to gamma=2 at B<=48, and dial gamma->0 above Compute-Bound knees (B>=64) to protect peak throughput!', ch: 'speculative-decoding', chTitle: 'A3.9 Speculative Decoding Roofline Crossovers, EAGLE/MTP & Dynamic gamma(B)' },
      res_bounded_gw: { done: true, title: 'Prescription: 80%-Knee Bounded-Load Prefix Spillover Routing + 3D Quadratic-ITPM / OTPM / KV-Page Fair Admission', detail: 'Route to warm-KV replicas up to an 80% in-flight token knee before deterministically spilling onto secondary consistent-hash peers (>90% KV hit rate, zero hot-node collapse); replace blind QPS caps with quadratic-weighted ITPM, 4x-weighted OTPM, and <=15% per-tenant physical KV-page bulkheads!', ch: 'llm-gateway-routing', chTitle: 'A3.18 Bounded-Load Radix Affinity & 3D Physical-Cost LLM Gateways' },
      res_hash_bundle: { done: true, title: 'Prescription: 6-Part Hash-Locked Model Bundles (Embedded chat_template.jinja & Stop IDs) + In-Domain Calibration + XGrammar + Shadow Canary', detail: 'Never hand-concatenate prompts in gateways! Render strictly via the bundle embedded chat_template.jinja + exact stop_token_ids, calibrate W4A16/FP8 on multilingual tool-call JSON paired with XGrammar FSM decoding (0% syntax errors), gate inside the quantized vLLM image, mirror 2% shadow traffic, and keep <1s blue/green rollback!', ch: 'ai-lifecycle', chTitle: 'A3.7 Hash-Locked Model Bundles, In-Domain Quantization & Shadow Rollbacks' },
      res_token_healing: { done: true, title: 'Prescription: Enable Serving-Engine Token Healing (1-Token Boundary Rollback + Prefix Character Mask) + Incremental UTF-8 SSE Decoding', detail: 'Strip split trailing boundary tokens (":" or trailing space) before Prefill and apply a character-prefix FSM constraint on step 1 so BPE emits natural merged tokens ("://"); buffer multi-byte UTF-8 continuation tokens incrementally across SSE chunks so split CJK/emoji bytes never emit replacement garbage!', ch: 'tokenization-embedding', chTitle: 'A1.2 BPE Boundary Splits, Token Healing & Streaming Byte-Level Decoding' }
    }
  },
  {
    label: '01/03/04 CXL Page-Thrashing, LSM Blob Stalls, HNSW Tombstone Decay & K8s 410 Relist Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which progressive degradation or control-plane storm is hitting your memory pool, storage engine, or Kubernetes fleet?',
        opts: [
          ['DDR5+CXL tiering burns 20% CPU in TLB shootdowns, OR 16KB feature blobs in RocksDB suffer 35x Write Amplification & stalls', 'q2_mem_lsm'],
          ['HNSW Top-10 recall drops from 97% to 78% after 2 weeks of deletes, OR rolling kube-apiserver triggers 5,000-node 410 Gone LIST OOMs', 'q2_vec_k8s']
        ]
      },
      q2_mem_lsm: {
        q: 'Does profiling point to DDR5<->CXL page-migration ping-pong or multi-level LSM compaction rewriting large values?',
        opts: [
          ['Working set slightly exceeds DDR5, sparking 400k+/s single-touch 4KB page promotions/demotions and cross-core IPI TLB shootdowns', 'res_cxl_hysteresis'],
          ['32B keys carry 16KB values that get rewritten repeatedly across L0->L6 compactions, saturating NVMe write bandwidth', 'res_lsm_blobdb']
        ]
      },
      q2_vec_k8s: {
        q: 'Is the failure inside mutable HNSW graph routing or quiet DaemonSet Watch connections?',
        opts: [
          ['Soft tombstone bits sever upper-layer HNSW bridge hubs, wasting distance checks on dead nodes and stranding live subgraphs', 'res_seg_hnsw'],
          ['A quiet CRD stayed unchanged while global etcd compaction advanced, expiring idle client resourceVersions into 410 Relist storms', 'res_watch_bookmark']
        ]
      },
      res_cxl_hysteresis: { done: true, title: 'Prescription: Two-Touch MGLRU/PEBS Promotion Hysteresis + <=512 MB/s Migration Token Bucket + MPOL_PREFERRED CXL Streaming Pin', detail: 'Never promote CXL pages on a single hinting fault! Require >=4 hits across two consecutive windows under a <=10% link-bandwidth token bucket, and pin one-pass scan buffers directly on CXL with promotion disabled—cutting IPI TLB shootdown CPU below 1%.', ch: 'cpu-cache-numa-cxl', chTitle: 'H1.1 CXL Tiering Hysteresis & Sub-NUMA Quadrant Affinity' },
      res_lsm_blobdb: { done: true, title: 'Prescription: Key-Value Separation (WiscKey / Integrated BlobDB >=1KB) + 30%-Garbage Inline Compaction GC + NVMe FDP Handles', detail: 'Append values >=1KB once to immutable .blob files while keeping tiny <64B pointers in the LSM tree (cutting WAF from ~35x to <3.5x); couple Blob GC inline with bottom-level LSM compaction above 30% garbage ratio and tag lifetimes via NVMe FDP Reclaim Unit Handles!', ch: 'lsm-columnar-storage', chTitle: 'C3.7 WiscKey/BlobDB Key-Value Separation & Space-Amp Control' },
      res_seg_hnsw: { done: true, title: 'Prescription: LSM-Style Mutable RAM Delta Buffer + Immutable Sealed HNSW Compaction (>12% Tombstone Rebuild) + Chunk-SHA256 Diffs', detail: 'Replace monolithic in-place HNSW soft deletes with a 64MB real-time SIMD delta buffer (<20ms freshness) plus sealed HNSW segments that rebuild/rewire bridge neighbors in the background past 12% tombstones, and diff chunk SHA-256 hashes on edits to cut churn by 85%!', ch: 'vector-hybrid-search', chTitle: 'C3.8 Segmented HNSW Tombstone Vacuum & Incremental Re-Embedding' },
      res_watch_bookmark: { done: true, title: 'Prescription: Enable Watch Bookmarks (60s Zero-Payload Global RV Sync) + Streaming WatchList Initial Sync', detail: 'Because etcd shares one monotonic revision counter cluster-wide, quiet Watch streams expire after 5-minute compactions! Enable allowWatchBookmarks=true so API Servers advance idle client cursors every ~60s (0 Relist storms on rolling restarts) and stream cold startups via WatchList!', ch: 'kubernetes-basics', chTitle: 'C4.2 Global Revision Compaction, Watch Bookmarks & Control-Plane Stability' }
    }
  },
  {
    label: '05/06 Long-Context Decode Starvation, HBM Fragmentation, Async RL Collapse & Compaction Amnesia Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which deep-systems failure is bottlenecking your long-context LLM engine, async RL pipeline, or 200-turn Agent harness?',
        opts: [
          ['90% of H100 SMs sit idle during 128K small-batch Decode, OR PyTorch throws 2GB CUDA OOM with 14.8GB sitting reserved-unallocated', 'q2_gpu_mem_dec'],
          ['Async RL (k=3 lag) explodes importance ratios past 50x into NaN, OR a 200-turn Agent forgets falsified dead-ends after 5 compactions', 'q2_rl_agent']
        ]
      },
      q2_gpu_mem_dec: {
        q: 'Is GPU inefficiency driven by low CTA grid parallelism during Decode or virtual-physical allocator fragmentation?',
        opts: [
          ['Decode L_q=1 at Batch=1 x GQA-8 launches only 8 thread blocks on a 132-SM H100, leaving 124 SMs completely idle', 'res_flash_decoding'],
          ['Variable sequence lengths leave 14+ GB of non-adjacent cached segments unable to fit one contiguous 2GB tensor without sync cudaFree', 'res_vmm_expandable']
        ]
      },
      q2_rl_agent: {
        q: 'Is the collapse an unbounded negative-advantage RL gradient spike or lossy recursive summary-of-summary drift?',
        opts: [
          ['Off-policy lag + FP8/BF16 kernel drift drives r_t >> 1+eps on negative-advantage tokens where one-sided PPO clipping fails to clip -50|A|', 'res_async_dualclip'],
          ['Five rounds of free-form prose summarization erase exact file:line anchors and tried failures, looping the Agent on broken patches', 'res_det_compaction']
        ]
      },
      res_flash_decoding: { done: true, title: 'Prescription: Flash-Decoding Split-KV Parallelism (64 KV Splits Saturating All 132 SMs) + Bit-Exact Scalar LogSumExp Reduction', detail: 'Parallelize across the 128K KV sequence axis! Launch 8x64 = 512 CTAs to saturate 3.35 TB/s HBM3, emitting partial outputs O_k and scalar LSE_k = m_k + ln(l_k) merged in a 9us tail reduction via exp(LSE_k - LSE_total)—10.6x faster Decode with zero approximation!', ch: 'flash-attention-io', chTitle: 'A1.9 FlashAttention SRAM Tiling & Flash-Decoding Split-KV Parallelism' },
      res_vmm_expandable: { done: true, title: 'Prescription: Enable PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True (CUDA VMM cuMemCreate / cuMemMap Virtual Stitching)', detail: 'Decouple 64-bit contiguous virtual tensor pointers from 20MB physical HBM handles via GPU page tables! Stitch non-adjacent free physical chunks under one virtual range with zero cudaDeviceSynchronize() stalls—unlocking ~12GB extra usable HBM on 80GB GPUs!', ch: 'gpu-memory', chTitle: 'A2.3 16Ψ Memory Ledgers & CUDA Virtual-Memory Defragmentation' },
      res_async_dualclip: { done: true, title: 'Prescription: Dual-Clip PPO Negative Ceiling (c=3.0) + Hard Staleness TTL Fence (lag<=3) + MoE Rollout Expert-ID Replay', detail: 'Bound negative-advantage updates via max(min(r*A, clip(r)*A), 3.0*A) so high off-policy ratios never detonate gradients; replay exact Rollout Top-K expert IDs during Actor passes, and track per-segment behavior logprobs across partial-rollout weight updates!', ch: 'ppo-dpo-grpo', chTitle: 'A3.11 Async Off-Policy RL Stability, Dual-Clip Bounds & Unbiased KL' },
      res_det_compaction: { done: true, title: 'Prescription: Host-Extracted Deterministic State Header + Mandatory "Falsified Dead-Ends" Slot + Paginated transcript.jsonl Spill', detail: 'Never let LLMs paraphrase file/git/test ground truth from memory! Inject runtime-extracted modified paths, tree hashes, and failing test names verbatim, enforce a dedicated "DO NOT REPEAT" dead-end schema slot, and cap spilled transcript reads to <=200 lines per call!', ch: 'context-cache-compaction', chTitle: 'G6.2 Three-Zone Prefix Layout, Paired Compaction & Anti-Amnesia Ledgers' }
    }
  },
  {
    label: '02/04 MADV_FREE Phantom OOM, NAT Port Exhaustion, PDB Drain Deadlocks & Source-IP Skew Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which deceptive kernel, VPC networking, or Kubernetes cluster-operations trap is impacting production?',
        opts: [
          ['Container RSS stays stuck at 92% after bursts until Exit-137 OOM, OR intra-region S3 pulls burn $80k/mo in NAT fees & drop connections', 'q2_mem_nat'],
          ['kubectl drain / Cluster Autoscaler hangs for hours on HTTP 429, OR setting externalTrafficPolicy: Local overloads lone Pods by 5x', 'q2_pdb_dsr']
        ]
      },
      q2_mem_nat: {
        q: 'Does telemetry point to lazy virtual-memory page reclamation or private-subnet traffic routing through public NAT?',
        opts: [
          ['Host has 100GB free RAM, yet jemalloc MADV_FREE leaves freed lazyfree pages charged to the container local cgroup ledger', 'res_madv_dontneed'],
          ['Missing VPC Endpoints force 1,000 pods through one NAT EIP to the same S3 VIP:443, exhausting its 64,512 SNAT 5-tuple ports', 'res_vpce_eyeballs']
        ]
      },
      q2_pdb_dsr: {
        q: 'Is cluster maintenance blocked by zero-allowance Eviction budgets, or is L4 node-level balancing skewing Pod traffic?',
        opts: [
          ['Single-replica minAvailable:1 or scaled-down workloads behind integer PDBs lock disruptionsAllowed=0 permanently', 'res_pdb_maxunavail'],
          ['Cloud L4 LB splits traffic 50/50 per Node regardless of whether a node hosts 1 Pod or 8 Pods (or Cluster SNAT erases client IPs)', 'res_ebpf_dsr']
        ]
      },
      res_madv_dontneed: { done: true, title: 'Prescription: Set jemalloc muzzy_decay_ms:0 (Immediate MADV_DONTNEED Unmap) + Cap Allocator Arenas to Container vCPU Limits', detail: 'MADV_FREE defers PTE unmapping until host-wide kswapd pressure, stranding freed pages on your container cgroup bill! Force MADV_DONTNEED decay to return RSS immediately and cap MALLOC_ARENA_MAX / narenas to container vCPUs rather than 128-core host /proc/cpuinfo.', ch: 'virtual-memory-oom', chTitle: 'P0.2 MADV_FREE Phantom RSS, Arena Bloat & Container Cgroup OOMs' },
      res_vpce_eyeballs: { done: true, title: 'Prescription: Provision Free Gateway VPC Endpoints (Allowlist aws:sourceVpce) + RFC 8305 250ms Happy-Eyeballs Dual-Stack Racing', detail: 'Route same-region S3/ECR traffic over private backbone Gateway Endpoints ($0/GB, 0 NAT ports!); pool public egress over IPv6 Egress-Only IGWs and race IPv4 SYN 250ms behind IPv6 SYN so partial IPv6 blackholes never stall for 30s.', ch: 'vpc-network', chTitle: 'C2.1 VPC Endpoints, SNAT 5-Tuple Ceilings & Dual-Stack Happy Eyeballs' },
      res_pdb_maxunavail: { done: true, title: 'Prescription: CEL Admission Enforcing maxUnavailable>=1 + AlwaysAllow Unhealthy Eviction + StatefulSet rollingUpdate.partition=N-1', detail: 'Mandate maxUnavailable:1 instead of fixed integer minAvailable so HPA scale-downs never deadlock drains (while still blocking a 2nd node drain if 1 of 3 Raft pods is already crashed!), and isolate StatefulSet canaries strictly to ordinal N-1 via partition.', ch: 'k8s-workloads', chTitle: 'C4.3 Deadlock-Free PDB Governance & StatefulSet Partition Canaries' },
      res_ebpf_dsr: { done: true, title: 'Prescription: Enable Cilium eBPF Direct Server Return (DSR) — or Binary PROXY Protocol v2 on Spoof-Filtered Cloud VPCs', detail: 'Distribute uniformly across all Pods cluster-wide without SNAT while remote Pod egress eBPF replies straight back as VIP:Port (100% real client IPs, zero skew, -95% return bandwidth); where cloud SDN blocks VIP spoofing, pair Cluster balancing with NLB PROXY Protocol v2!', ch: 'k8s-networking', chTitle: 'C4.5 Source-IP Preservation, eBPF DSR & Per-Pod Load Uniformity' }
    }
  },
  {
    label: '05/06 2048-GPU Ring Latency Wall, 4-Bit KV Recall Collapse, RAG Revocation Leaks & 10x Token-Bill Triage',
    start: 'q1',
    nodes: {
      q1: {
        q: 'Which large-scale AI cluster or enterprise Agent governance anomaly matches your live incident?',
        opts: [
          ['25MB Ring AllReduce slows 10x from 32 to 2,048 GPUs, OR 4-bit INT4 KV Cache crashes 128K Needle-in-a-Haystack from 99% to 31%', 'q2_tree_kivi'],
          ['Revoked docs still leak in RAG for 40s (or LLMs cite real docs for fake claims), OR USD bills jump 10x while total_tokens stays flat', 'q2_rag_cost']
        ]
      },
      q2_tree_kivi: {
        q: 'Is the bottleneck linear O(N) collective hop latency or orthogonal Key vs. Value outlier channels?',
        opts: [
          ['At N=2,048 GPUs, 4,094 serial Ring hops burn ~16.4ms in pure hop latency—16x longer than the 1.0ms payload bandwidth term!', 'res_double_tree'],
          ['Key tensors harbor 20x persistent outliers on fixed feature channels, so Per-Token INT4 crushes the other 126 channels to zero', 'res_kivi_asym']
        ]
      },
      q2_rag_cost: {
        q: 'Does the audit trace to asynchronous vector-ACL TOCTOU + unverified citations, or silent Prefix-KV cache busting?',
        opts: [
          ['CDC lag leaves stale ACL bitmaps active in HNSW for 40s, while free-text `[Doc-12]` tags lack verbatim quote & NLI checks', 'res_rag_recheck'],
          ['Dynamic prompt timestamps turned 0.1x cached reads into 1.25x cache writes while stuck subagents spun without root dollar caps', 'res_token_econ']
        ]
      },
      res_double_tree: { done: true, title: 'Prescription: NCCL Double Binary Tree AllReduce (2N -> 2*log2 N Hops) + 2D HSDP Pod-Scoped FSDP Sharding', detail: 'Two complementary red-black binary trees preserve full-duplex bandwidth while cutting 2,048-GPU hop latency from ~16.4ms down to ~0.18ms (11x faster!); for ZeRO-3/FSDP, bound FSDP rings inside 64-128-GPU rail pods and run Tree AllReduce across pods (2D HSDP)!', ch: 'training-communication', chTitle: 'A2.5 Alpha-Beta Collective Crossovers, Double Binary Trees & 2D HSDP' },
      res_kivi_asym: { done: true, title: 'Prescription: Asymmetric KIVI 4-Bit KV Cache (Per-Channel / Pre-RoPE Key Scales + Per-Token Value Scales + 64-Token BF16 Tail)', detail: 'Quantize Key per-channel within 32/64-token PagedKV blocks to isolate fixed outlier channels, quantize Value per-token immediately, and buffer the newest 64 tokens in BF16 until a full page forms—3.7x higher 128K capacity at <0.2% recall delta!', ch: 'quantization-serving', chTitle: 'A3.5 Orthogonal Key/Value Outlier Geometry & Asymmetric 4-Bit KV' },
      res_rag_recheck: { done: true, title: 'Prescription: <2ms Assembly-Time Primary ACL/SHA Revalidation (Plus BYOK No-Text Vectors) + Verbatim Span & 12ms NLI Entailment Gate', detail: 'Batch-verify Top-20 candidate doc_ids against the primary transactional ACL/version table right before prompt assembly (scrubbing revoked docs from chat history too!), and require exact substring-matched quotes validated by a fast NLI cross-encoder to block negation flips!', ch: 'agent-retrieval', chTitle: 'G7 Assembly-Time ACL Revalidation, Verbatim Grounding & BYOK RAG' },
      res_token_econ: { done: true, title: 'Prescription: 4-Bucket micro_usd OTel Ledgers (0.1x Cache Read vs 5x Reasoning Out) + root_task_id Envelopes + 3-Turn Zero-Progress Breaker', detail: 'Separate cached_read, cache_write, uncached_in, and reasoning_out dollars on every Span (paging if Prefix Hit Ratio <80%), propagate one immutable root_task_id cap across all subagents/retries, and abort 3-turn zero-progress error loops—optimizing Cost per Verified Task!', ch: 'agent-observability', chTitle: 'G10 4-Bucket Token Economics, Zero-Progress Breakers & Verified-Task Cost' }
    }
  }
];



const trackSubwayMapsEn = {
  cloud: [
    ['Station 01 · Kernel, Processes & Network Edge', 'Diagnose why idle hosts suffer 500ms stalls, CFS quota throttling, OOM kills, and 6-segment TCP/TLS latency.', 'cloud-overview', 'C1.1 Cloud & Responsibility Model'],
    ['Station 02 · Durable Storage, B+Tree/LSM & Consensus', 'Master covering indexes, MVCC row locks, group-commit WAL durability, Raft quorums, and vector hybrid search.', 'database-index-locks', 'C3.2 B+Tree Indexes & Locks'],
    ['Station 03 · Containers, MicroVMs & Kubernetes Control Plane', 'Trace namespaces/cgroups, Firecracker snapshot restore, declarative Pod reconciliation, CNI routing, and HPA.', 'kubernetes-basics', 'C4.2 Kubernetes Architecture'],
    ['Station 04 · GitOps Delivery, Multi-Window SLOs & Multi-AZ SRE', 'Prevent message loss with transactional outboxes, gate rollouts via OIDC canaries, and stop error-budget burn in 15 min.', 'slo', 'C9.1 SLOs & Error Budgets']
  ],
  ai: [
    ['Station 01 · Transformer Math, RoPE & Autograd Ledger', 'Trace discrete token IDs [B, T] through causal QKV attention, RMSNorm/SwiGLU blocks, and backward activation memory.', 'transformer-model', 'A1.1 Transformer End-to-End'],
    ['Station 02 · GPU Warps, Roofline & FlashAttention Kernels', 'Separate compute-bound vs HBM-bound regimes and keep O(T^2) attention scores fused inside on-chip SRAM.', 'gpu-execution', 'A1.7 GPU Execution Hierarchy'],
    ['Station 03 · 10,000-GPU 3D Parallelism, AI Data & Goodput', 'Calculate the 16Ψ AdamW ledger, shard via FSDP/TP/PP over NVLink+RoCE, pack varlen tokens, and heal faults asynchronously.', 'gpu-memory', 'A2.3 16Ψ Training Memory Ledger'],
    ['Station 04 · Paged KV Serving, PD Disaggregation & GRPO RL', 'Serve long contexts with PagedAttention, prefix-aware gateways, speculative decoding, and critic-free GRPO rollouts.', 'model-serving', 'A3.4 KV Cache & Continuous Batching']
  ],
  agent: [
    ['Station 01 · Runtime Loop, Dual-Gateway MCP & MicroVM Sandboxes', 'Freeze top-level schemas for 92% KV cache hits, enforce zero-trust RBAC ceilings, and reap late handles on cancel.', 'agent-runtime', 'G1 Agent Runtime & Gates'],
    ['Station 02 · Idempotent Side-Effects, Cursors & Subagent Trees', 'Bind slot op_ids to prevent duplicate writes on crash, resume SSE via snapshot+cursor, and isolate subagent worktrees.', 'agent-recovery', 'G4 Idempotency & Crash Recovery'],
    ['Station 03 · 3-Zone Prefix Compaction & Pre-Filtered Hybrid RAG', 'Pair tool_use/tool_result cuts to prevent HTTP 400s and push tenant ACL bitmaps inside lexical+vector indexes.', 'agent-retrieval', 'G7 Hybrid Retrieval & ACLs'],
    ['Station 04 · Causal Tracing, Steering & 4-Tuple Pass^k Evals', 'Steer mid-flight trajectories at safe tool boundaries and gate releases on Pass^3 across full denominators.', 'agent-evaluation', 'G9 4-Tuple Evals & Pass^k']
  ]
};



const liveCalcEnSpecs = {
  'cpo-liquid-rack': {
    title: '⚡ Interactive Back-of-Envelope: 1.6T CPO Rack Optical Power, MEMS OCS & 120kW Cold-Plate Coolant Flow',
    groups: [
      ['ports', '1.6T Scale-Out Ports / Rack', [['288', '288 Ports (36-GPU Half Rack)'], ['576', '576 Ports (72-GPU Supernode Rack)'], ['1152', '1,152 Ports (Dual-Spine Pod)']]],
      ['optics', 'Optical Engine & Core Fabric', [['plug', '❌ Legacy Pluggable DSP Optics (24W/port + O-E-O Spine)'], ['cpo', '✅ Co-Packaged Silicon Photonics (6.5W/port + ELSFP + MEMS OCS)']]],
      ['rack', 'Steady Rack Thermal Load & Coolant ΔT', [['122.4,11.5', '122.4 kW · ΔT=11.5°C (88% DLC Capture)'], ['122.4,7', '⚠️ 122.4 kW · ΔT=7°C (High-Flow Low-ΔT)'], ['180,12.5', '180 kW · ΔT=12.5°C (Next-Gen Ultra-Dense)']]]
    ],
    metrics: ['Total Rack Optical Power', 'Power Saved vs Pluggable DSP', 'Required CDU Coolant Flow', 'Fabric Reconfiguration & Bypass'],
    verdict(st) {
      const ports = Number(st.ports);
      const [kw, dT] = st.rack.split(',').map(Number);
      const plugKw = +(ports * 24 / 1000).toFixed(2), cpoKw = +(ports * 6.5 / 1000).toFixed(2);
      const savedKw = +(plugKw - cpoKw).toFixed(2);
      const flowLpm = +(((kw * 0.88) / (4.184 * dT)) * 60).toFixed(1);
      return {
        vals: [
          (st.optics === 'cpo' ? cpoKw : plugKw) + ' kW (' + (st.optics === 'cpo' ? '6.5W/port' : '24.0W/port') + ')',
          st.optics === 'cpo' ? ('Saves ' + savedKw + ' kW (3.69x)') : '0 kW (Baseline)',
          flowLpm + ' L/min (Removes ' + (kw * 0.88).toFixed(1) + ' kW)',
          st.optics === 'cpo' ? '12 ms 0-Watt MEMS All-Optical Bypass ✓' : 'Multi-tier O-E-O Packet Core'
        ],
        verdict: st.optics === 'cpo' && dT >= 11
          ? '🟢 120kW Supernode Sweet Spot: ' + ports + '-port CPO draws only ' + cpoKw + ' kW (-' + savedKw + ' kW / 3.69x) while ' + flowLpm + ' L/min cold-plate DLC (T_supply >= Dew Point + 3°C) & supercaps tame 68.4 kW dI/dt bursts.'
          : st.optics === 'plug'
          ? '🔴 Pluggable DSP Thermal Wall: ' + ports + ' front-panel DSP transceivers burn ' + plugKw + ' kW and risk >70°C laser drift/link flaps; migrate to CPO + front-panel hot-swappable ELSFP.'
          : '🟠 Excessive Pump Pressure Drop: Narrow ' + dT + '°C ΔT forces ' + flowLpm + ' L/min per rack; widen ΔT to 11.5°C for year-round compressor-free dry-cooler rejection.'
      };
    }
  },
  'sched-hugepages-wal': {
    title: '⚡ Interactive Back-of-Envelope: 128 GiB STLB Reach, sched_ext LLC Locality & Serverless WAL Write Amplification',
    groups: [
      ['page', 'Page-Table Granularity (128 GiB Resident)', [['4k', '❌ 4 KiB Pages + Dynamic THP (6 MiB STLB Reach)'], ['2m', '✅ Pre-Reserved 2 MiB HugeTLB (3 GiB STLB Reach)'], ['1g', '🚀 1 GiB HugeTLB Pages (Full Direct Reach)']]],
      ['sched', 'Multi-Chiplet CPU Dispatch Policy', [['cfs', 'Default Cross-CCD Wakeup Migration (L3 Thrash)'], ['scx', '✅ sched_ext BPF Shared-LLC Domain DispatchQueue']]],
      ['wal', 'Database Durability Path (128B Row Update)', [['mono', '❌ Monolithic 8 KiB Dirty-Page Flush (64x Write Amp)'], ['pageserver', '✅ Safekeeper 128B WAL Quorum + LSN Pageserver']]]
    ],
    metrics: ['1536-Entry STLB Direct Reach', 'Tail P999 Request Latency', 'Network Bytes per 128B Commit', 'Database Branch Clone Time'],
    verdict(st) {
      const reach = st.page === '4k' ? '6 MiB (18.4% CPU in Page Walks ❌)' : st.page === '2m' ? '3.0 GiB (-94.7% Page-Walk Stalls ✓)' : '128 GiB Full Reach (~0.2% Walk Tax ✓)';
      const p99 = st.page === '4k' ? '42.8 ms (THP Direct-Compaction Stall)' : st.sched === 'scx' ? '1.35 ms (Zero Compaction + 94% LLC Hit ✓)' : '2.40 ms (Cross-CCD Cache Penalty)';
      const netAmp = st.wal === 'mono' ? '8,192 B/tx (16.4x Net Amplification ❌)' : '128 B WAL Record (16.4x Leaner + O(1) Branch ✓)';
      return {
        vals: [reach, p99, netAmp, st.wal === 'pageserver' ? '< 80 ms (O(1) LSN Timeline Pointer)' : 'Minutes of Full Physical Copy'],
        verdict: st.page !== '4k' && st.sched === 'scx' && st.wal === 'pageserver'
          ? '🟢 Full-Stack Kernel & Storage Optimum: Pre-reserved HugeTLB eliminates 94.7% of page-walk stalls and THP jitter, sched_ext pins threads inside shared L3 CCDs, and WAL-is-the-DB ships 128 B records!'
          : st.page === '4k'
          ? '🔴 STLB Misses + THP Compaction Spikes: Random hits across 128 GiB trigger 4-level page walks while synchronous THP memory compaction freezes worker threads for >40 ms!'
          : '🟠 Sub-Optimal Cross-Layer Coupling: Combine sched_ext LLC-aware BPF queues with Safekeeper 128B WAL streaming to eliminate 8 KiB dirty-page network amplification.'
      };
    }
  },
  'cilium-cells-maglev': {
    title: '⚡ Interactive Back-of-Envelope: 10k-Service eBPF Maglev Load Balancing & C(N, K) Shuffle-Sharding Blast Radius',
    groups: [
      ['svc', 'Cluster Kubernetes Service Count', [['1000', '1,000 Services (Mid Cluster)'], ['10000', '10,000 Services (Large Multi-Tenant)'], ['30000', '30,000 Services (Hyperscale Fleet)']]],
      ['dataplane', 'Service Mesh & ClusterIP Dataplane', [['iptables', '❌ kube-proxy Linear iptables + Per-Pod Sidecars'], ['ebpf', '✅ Cilium Socket connect() eBPF + Maglev Ring + Sidecarless']]],
      ['sharding', '64-Node Tenant Blast-Radius Topology', [['shared', '❌ Shared Global Pool (1 Poison Pill Hits 100% Tenants)'], ['cell8', '8 Hard Cells (12.5% Blast Radius)'], ['shuffle', '✅ Shuffle Sharding C(64, 4) = 635,376 Virtual Shards (0.00016%)']]]
    ],
    metrics: ['First-Packet Service Lookup Tax', 'Mesh Proxy RAM & Stack Crossings', 'Single-Tenant Poison-Pill Blast Radius', 'Connection Retention on Node Scale'],
    verdict(st) {
      const nSvc = Number(st.svc);
      const lookupUs = st.dataplane === 'iptables' ? +(nSvc * 0.018 + 24).toFixed(1) : 0.4;
      const blast = st.sharding === 'shared' ? '100% Fleet Outage ❌' : st.sharding === 'cell8' ? '12.5% (1 of 8 Cells)' : '0.00016% (1 / 635,376 Shards ✓)';
      return {
        vals: [
          '~' + lookupUs + ' us (' + (st.dataplane === 'ebpf' ? 'O(1) Maglev 65537 Ring' : 'O(N) Linear Rule Chain') + ')',
          st.dataplane === 'iptables' ? '~75 MB/Pod x Fleet + 2x TCP Traversals' : '0 Pod Sidecars (Node eBPF + On-Demand L7)',
          blast,
          st.dataplane === 'ebpf' ? '99.2% Minimal Disruption (Maglev Permutation)' : 'Prone to Flow Resets on Churn'
        ],
        verdict: st.dataplane === 'ebpf' && st.sharding === 'shuffle'
          ? '🟢 Carrier-Grade Zero-Trust Mesh: Socket-level connect() translation keeps ' + nSvc.toLocaleString() + '-service lookup at 0.4 us O(1) while C(64,4) shuffle sharding confines poison-pill retries to 0.00016%!'
          : st.sharding === 'shared'
          ? '🔴 Cascading Fleet Outage Risk: One tenant poison-pill request retrying across a shared 64-node pool topples every worker and takes down 100% of customers!'
          : '🟠 O(N) Rule-Chain & Sidecar Tax: ' + nSvc.toLocaleString() + ' iptables rules add ~' + lookupUs + ' us per flow and stall control-plane updates—upgrade to Cilium eBPF + Maglev.'
      };
    }
  },
  'mla-cascade-frontier': {
    title: '⚡ Interactive Back-of-Envelope: 60-Layer MLA Latent KV Compression, RDMA KV Pool & Verifier Model Cascades',
    groups: [
      ['attn', 'KV Cache Architecture (128K Context · 60 Layers)', [['mha', '❌ Standard MHA (128 Full K/V Heads)'], ['gqa8', 'GQA-8 (8 Grouped KV Heads)'], ['mla', '✅ MLA Low-Rank Latent (d_c=512 + d_R=64 Absorbed · 56.9x Ratio)']]],
      ['kvpool', 'Cross-Instance Prefix Memory Tier', [['recompute', '❌ Recompute Full Prefill on Node Hop (~4,200 ms TTFT)'], ['rdma', '✅ Cross-Node RDMA Global DRAM/NVMe KV Pool (~378 ms TTFT)']]],
      ['cascade', 'Multimodal Computer-Use Model Routing', [['frontier', '100% Frontier Model Calls (100% Cost Baseline)'], ['naive', 'Unverified Small Model Only (Cheap but Misclicks GUI ❌)'], ['verified', '✅ Set-of-Mark + 180ms Quiescence + Verifier Cascade (74% Draft Pass)']]]
    ],
    metrics: ['128K Single-Request KV Footprint', 'Cross-Instance Warm-Prefix TTFT', 'Cascade Cost & Task Accuracy', 'MoE Cross-Node All-to-All Overlap'],
    verdict(st) {
      const seq = 131072;
      const mhaGiB = +((seq * 60 * 2 * 128 * 128 * 2) / (1024 ** 3)).toFixed(2);
      const gqaGiB = +(mhaGiB / 16).toFixed(2);
      const mlaGiB = +((seq * 60 * (512 + 64) * 2) / (1024 ** 3)).toFixed(2);
      const kvGiB = st.attn === 'mha' ? mhaGiB : st.attn === 'gqa8' ? gqaGiB : mlaGiB;
      const ttft = st.kvpool === 'rdma' ? '378 ms (RDMA Zero-Recompute · 11.1x Faster ✓)' : '4,200 ms (Full GEMM Recompute Stall)';
      const costAcc = st.cascade === 'frontier' ? '100% Cost · 86.0% Success' : st.cascade === 'naive' ? '8% Cost · 61.5% Success (Severe GUI Drift ❌)' : '34.0% Cost (Saves ~66-71%) · 87.2% Success ✓';
      return {
        vals: [
          kvGiB + ' GiB (' + (st.attn === 'mla' ? '56.9x Smaller' : st.attn === 'gqa8' ? '16x Smaller' : '1.0x Baseline') + ')',
          ttft,
          costAcc,
          'DualPipe Bidirectional Microbatch Overlap (-50% Bubble)'
        ],
        verdict: st.attn === 'mla' && st.kvpool === 'rdma' && st.cascade === 'verified'
          ? '🟢 Frontier Serving & Agent Stack: 128K KV shrinks from ' + mhaGiB + ' GiB to ' + mlaGiB + ' GiB (56.9x), RDMA KV pooling cuts warm TTFT to 378 ms, and verifier-gated cascades slash inference spend by ~70%!'
          : st.cascade === 'naive'
          ? '🔴 Unverified GUI Misclick Hazard: Without a 180 ms DOM quiescence barrier and deterministic post-condition verifier, small models click mid-animation targets and hallucinate completion!'
          : '🟠 Long-Context HBM & Prefill Bottleneck: Single-stream KV still consumes ' + kvGiB + ' GiB; adopt MLA matrix-absorbed latent projection + cross-node RDMA KV pooling.'
      };
    }
  },
  'vector-lsm-ledger': {
    title: '⚡ Interactive Back-of-Envelope: Billion-Vector Index RAM (HNSW vs DiskANN) & LSM Bloom Filter',
    groups: [
      ['vecs', 'Corpus Scale (1536-dim)', [['10', '10M Vectors (Mid KB)'], ['100', '100M Vectors (Multi-Tenant)'], ['1000', '1B Vectors (Web-Scale)']]],
      ['idx', 'Vector Index Tiering', [['hnsw', '❌ Pure-RAM HNSW (FP16 + 32-deg Graph)'], ['diskann', '✅ DiskANN (64B PQ in RAM + 4KB NVMe)']]],
      ['acl', 'Multi-Tenant ACL Filter', [['post', '❌ Post-Filter Top-10 (Starves 1% Tenant)'], ['pre', '✅ In-Graph Roaring Bitmap Mask (96% Recall)']]]
    ],
    metrics: ['Resident Host RAM', 'RAM Saved vs Pure HNSW', '10-bit LSM Bloom Filter', '1% Small-Tenant Recall'],
    verdict(st, res) {
      const nM = Number(st.vecs);
      const hnsw = Math.round(nM * 1e6 * (1536 * 2 + 32 * 2 * 4) / 1e9 * 10) / 10;
      const disk = Math.round(nM * 1e6 * 68 / 1e9 * 10) / 10;
      const ram = st.idx === 'hnsw' ? hnsw : disk;
      const bloom = Math.round(nM * 1e6 * 10 / 8 / 1e6);
      const ratio = Math.round((hnsw / Math.max(0.1, disk)) * 10) / 10;
      return {
        vals: [ram + ' GB RAM', st.idx === 'diskann' ? (ratio + 'x smaller (' + hnsw + '->' + ram + ' GB)') : '1.0x (All in RAM)', bloom + ' MB (FPR ~0.82%)', st.acl === 'post' ? '~9% (Severe Starvation ❌)' : '96.4% (Zero Leakage ✓)'],
        verdict: st.idx === 'diskann' && st.acl === 'pre'
          ? '🟢 Production Sweet Spot: ' + nM + 'M vectors need only ' + ram + ' GB RAM (' + ratio + 'x smaller than HNSW) + ' + bloom + ' MB Bloom filter, sustaining 96.4% tenant recall under 5 ms.'
          : st.acl === 'post'
          ? '🔴 Post-Filter Starvation: Fetching global Top-10 before applying a 1% tenant ACL leaves ~0.1 valid hits! Switch to in-graph Roaring Bitmap pre-filtering.'
          : '🟠 Expensive DRAM Bill: Pure-RAM HNSW for ' + nM + 'M 1536-d vectors consumes ' + ram + ' GB DRAM; tier with DiskANN PQ + NVMe beyond 50M vectors.'
      };
    }
  },
  'kernel-iouring-ebpf': {
    title: '⚡ Interactive Back-of-Envelope: Syscall Tax (pread vs io_uring) & MicroVM Snapshot Restore',
    groups: [
      ['iops', 'Single-Core 4KB Target Load', [['100', '100K IOPS (OLTP)'], ['500', '500K IOPS (Hot WAL/Cache)'], ['1200', '1.2M IOPS (NVMe Saturation)']]],
      ['ioapi', 'Kernel I/O Submission Path', [['sync', '❌ Legacy Syscall per I/O (pread + KPTI ~950ns)'], ['uring', '✅ io_uring Shared Rings Batch-64 (~65ns/op)']]],
      ['sandbox', 'Sandbox Isolation Boot Mode', [['cold', '🐢 Cold Guest Boot + Runtime Init (~1850 ms)'], ['snap', '⚡ Firecracker CoW Memory Snapshot (~4.8 ms)']]]
    ],
    metrics: ['Privilege Transitions / sec', 'Single-Core Syscall CPU Tax', 'Hardware-Isolated Boot Latency', 'eBPF Sockmap Mesh Bypass'],
    verdict(st) {
      const k = Number(st.iops), ns = st.ioapi === 'sync' ? 950 : 65;
      const pct = Math.min(199, Math.round((k * 1000 * ns) / 1e9 * 100 * 10) / 10);
      const sys = st.ioapi === 'sync' ? (k + '0,000 /s') : (Math.round(k * 1000 / 64).toLocaleString() + ' /s (Batch 64)');
      const boot = st.sandbox === 'snap' ? 4.8 : 1850;
      return {
        vals: [sys, pct + '% of 1 Core', boot + ' ms (Dedicated Guest Kernel)', 'Skips 2x TCP/IP StackTraversals'],
        verdict: st.ioapi === 'uring' && st.sandbox === 'snap' && pct <= 85
          ? '🟢 Zero-Copy Fast Path: Shared-ring batching cuts syscalls to ' + sys + ' (' + pct + '% of 1 core for ' + k + 'K IOPS) while CoW microVMs restore in ' + boot + ' ms!'
          : pct >= 100
          ? '🔴 Single-Core Syscall Wall: Per-I/O KPTI mode switches consume ' + pct + '% of a core (~1.05M ceiling), bottlenecking CPU while NVMe queues sit idle!'
          : '🟠 Cold-Boot Penalty: I/O takes ' + pct + '% CPU, but ' + boot + ' ms cold VM boot blows interactive tool SLAs—enable demand-paged memory snapshots + RNG reseed.'
      };
    }
  },
  'hw-fabric': {
    title: '⚡ Interactive Back-of-Envelope: Interconnect Bandwidth Hierarchy (HBM3e / NVLink5 / PCIe5 / RoCE) & NAND WAF',
    groups: [
      ['link', 'Memory / Interconnect Tier', [['hbm', 'HBM3e Stack (3350 GB/s)'], ['nvlink', 'NVLink5 Domain (1800 GB/s)'], ['ddr5', '8-Ch DDR5 Host (307.2 GB/s)'], ['pcie5', 'PCIe 5.0 x16 (63.02 GB/s)'], ['roce', '400G RoCEv2 NIC (50 GB/s)']]],
      ['payload', 'Tensor / Checkpoint Payload', [['14', '7B Weights (14 GB)'], ['140', '70B Weights (140 GB)'], ['640', '70B Full Train State (640 GB)']]],
      ['flash', 'NVMe Write Pattern', [['seq', '✅ Sequential LSM/WAL Append (WAF 1.05)'], ['rand', '❌ Random 4KB Overwrite + GC (WAF 3.20)']]]
    ],
    metrics: ['Effective Link Bandwidth', 'Ideal Transfer Time', 'Gap vs On-Package HBM3e', 'Physical NAND Bytes Written'],
    verdict(st) {
      const bwMap = { hbm: 3350, nvlink: 1800, ddr5: 307.2, pcie5: 63.02, roce: 50 };
      const bw = bwMap[st.link] || 307.2, gb = Number(st.payload), waf = st.flash === 'seq' ? 1.05 : 3.2;
      const ms = Math.round((gb / bw) * 1000 * 10) / 10, nand = Math.round(gb * waf * 10) / 10, vs = Math.round((3350 / bw) * 10) / 10;
      return {
        vals: [bw + ' GB/s', ms + ' ms', vs + 'x slower', nand + ' GB (WAF ' + waf + ')'],
        verdict: bw >= 1800
          ? '🟢 Ultra-Bandwidth Hot Tier: Moving ' + gb + ' GB takes just ' + ms + ' ms—ideal for per-layer Tensor Parallelism (TP) and autoregressive weight streaming.'
          : bw >= 300
          ? '🟠 Host DRAM Warm Tier: ' + vs + 'x below HBM3e (' + ms + ' ms for ' + gb + ' GB)—use for pinned async checkpoint staging and warm KV cache offload.'
          : '🔴 Narrow Bus / Cross-Node Bottleneck: ' + vs + 'x slower than HBM3e (' + ms + ' ms)! Never run per-layer TP AllReduce over PCIe/RoCE' + (waf > 2 ? ', and avoid 3.2x random NAND GC amplification!' : '.')
      };
    }
  },
  'ai-data-goodput': {
    title: '⚡ Interactive Back-of-Envelope: 10,000-GPU Cluster Goodput & BFD Sequence Packing Ledger',
    groups: [
      ['gpus', 'Training Fleet Size', [['1000', '1,000 GPUs'], ['4000', '4,000 GPUs'], ['10000', '10,000 GPUs (Mega-Scale)']]],
      ['ckpt', 'Checkpointing & Recovery', [['sync', '❌ Sync Object-Store + Cold Restart'], ['async', '✅ Two-Stage Pinned RAM + Warm Spare']]],
      ['pack', 'Sequence Packing Pipeline', [['pad', '❌ Naive Max-Length Padding (~52.8% Waste)'], ['bfd', '✅ BFD Packing + cu_seqlens (~5.6% Waste)']]]
    ],
    metrics: ['Cluster-Wide MTBF', 'Availability x Non-Pad Ratio', 'End-to-End Token Goodput', 'Effective Productive GPUs'],
    verdict(st) {
      const gpus = Number(st.gpus), mtbfH = Math.round((3600 / (gpus / 8)) * 100) / 100;
      const avail = st.ckpt === 'async' ? Math.max(0.5, 1 - (3.2 / 303.2) - (192 / (mtbfH * 3600))) : Math.max(0.2, 1 - (300 / 2100) - (1620 / (mtbfH * 3600)));
      const padEff = st.pack === 'bfd' ? 0.944 : 0.472;
      const goodput = Math.round(0.54 * avail * padEff * 1000) / 10;
      const eq = Math.round(gpus * avail * padEff);
      return {
        vals: [mtbfH + ' hours', Math.round(avail * 100) + '% x ' + Math.round(padEff * 100) + '%', goodput + '% (54% Raw MFU)', eq.toLocaleString() + ' / ' + gpus.toLocaleString() + ' GPUs'],
        verdict: st.ckpt === 'async' && st.pack === 'bfd'
          ? '🟢 Production Mega-Scale Loop: Despite a node failure every ' + mtbfH + 'h, async checkpointing + BFD varlen packing sustain ' + goodput + '% true Goodput (' + eq.toLocaleString() + ' productive GPUs)!'
          : '🔴 Severe Goodput Leakage: Fleet fails every ' + mtbfH + 'h; sync stalls and <PAD> matrix FLOPs slash end-to-end effective Goodput down to ' + goodput + '%!'
      };
    }
  },
  'agent-gateway': {
    title: '⚡ Interactive Back-of-Envelope: Tool Exposure Strategy vs Prefix KV Cache Billing',
    groups: [
      ['tools', 'Connected MCP Tools', [['30', '30 Tools'], ['150', '150 Tools'], ['400', '400 Enterprise Tools']]],
      ['turns', 'Agent Trajectory Turns', [['8', '8 Turns (Triage)'], ['20', '20 Turns (Coding)'], ['40', '40 Turns (Long-Horizon)']]],
      ['mode', 'Tool Projection Architecture', [['all', '❌ Dump All Schemas in Top-Level'], ['dynamic', '⚠️ Mutate Top-Level Tools per Turn'], ['gateway', '✅ Frozen Core + search/execute Gateway']]]
    ],
    metrics: ['Top-Level Schema Tokens/Turn', 'Prefix KV Cache Hit Rate', 'Effective Billed Prefill Tokens', 'Mutated-Prefix Baseline Cost'],
    verdict(st) {
      const nT = Number(st.tools), turns = Number(st.turns), mode = st.mode, full = nT * 240;
      let top = full, hit = 0.85, extra = 0;
      if (mode === 'dynamic') { top = Math.min(full, 3200 + Math.round(nT * 28)); hit = 0.26; extra = 1800; }
      else if (mode === 'gateway') { top = 2400; hit = 0.92; extra = 2200; }
      const effK = Math.round(((Math.round((top + 14000) * (1 - hit * 0.9)) + Math.round(extra / Math.max(1, turns / 3))) * turns) / 1000);
      const dynK = Math.round(((Math.min(full, 6000) + 14000) * (1 - 0.26 * 0.9) * turns) / 1000);
      return {
        vals: [top.toLocaleString() + ' tokens', Math.round(hit * 100) + '%', effK.toLocaleString() + ' K tokens', dynK.toLocaleString() + ' K tokens'],
        verdict: mode === 'gateway'
          ? '🟢 Prefix-Safe Gateway: Top-level schema stays frozen at ' + top.toLocaleString() + ' tokens, preserving ' + Math.round(hit * 100) + '% KV cache hits across ' + turns + ' turns with central RBAC!'
          : mode === 'dynamic'
          ? '🟠 Hidden Cache Busting: Mutating top-level tools[] invalidates the KV prefix hash (hit rate drops to 26%), forcing expensive full-history prefill every turn!'
          : '🔴 Context Bloating: Stuffing ' + full.toLocaleString() + ' schema tokens every turn dilutes attention, inflates TTFT, and spikes tool-selection hallucinations!'
      };
    }
  },
  'vram-train': {
    title: '⚡ Interactive Back-of-Envelope: LLM Training / ZeRO-3 / RL (PPO vs GRPO) Single-GPU VRAM Ledger',
    groups: [
      ['b', 'Model Parameter Scale', [['7', '7B Model'], ['14', '14B Model'], ['32', '32B Model'], ['70', '70B Model']]],
      ['mode', 'Parallelism & Training Paradigm', [['infer', 'FP16 Inference (2Ψ)'], ['adam', 'Full AdamW Pretrain (16Ψ)'], ['zero3', '8-GPU ZeRO-3 / FSDP'], ['ppo', 'Classic 4-Model PPO (36Ψ)'], ['grpo', 'Critic-Free GRPO (18Ψ)']]]
    ],
    metrics: ['Steady Model + Optimizer', 'Activation & Workspace Buffer', 'Unsharded Single-GPU Peak', 'Minimum 80GB GPUs Needed'],
    verdict(st) {
      const psi = Number(st.b), m = st.mode;
      let steady = 2 * psi, act = Math.max(2, Math.round(psi * 0.25)), note = 'FP16 weights + baseline KV cache';
      if (m === 'adam') { steady = 16 * psi; act = Math.max(4, Math.round(psi * 0.6)); note = '2Ψ weights + 2Ψ grads + 12Ψ FP32 master & Adam moments'; }
      else if (m === 'zero3') { steady = Math.round((16 * psi / 8) * 10) / 10; act = Math.max(4, Math.round(psi * 0.55)); note = '16Ψ sharded across 8 GPUs + per-GPU forward activations'; }
      else if (m === 'ppo') { steady = 36 * psi; act = Math.max(8, Math.round(psi * 0.8)); note = 'Actor(16Ψ) + Critic(16Ψ) + Ref(2Ψ) + Reward(2Ψ)'; }
      else if (m === 'grpo') { steady = 18 * psi; act = Math.max(8, Math.round(psi * 0.85)); note = 'Drops 16Ψ Critic & 2Ψ Reward via group-relative advantage'; }
      const total = Math.round((steady + act) * 10) / 10;
      const min80 = Math.max(1, Math.ceil(total / 72));
      return {
        vals: [steady + ' GB', act + ' GB', total + ' GB', min80 + (min80 === 1 ? ' GPU' : ' GPUs')],
        verdict: total <= 22
          ? '🟢 Fits on a single 24GB consumer GPU (' + note + ').'
          : total <= 74
          ? '🟢 Fits comfortably on a single 80GB H100/A100 GPU (' + note + ').'
          : '🔴 Peak ' + total + ' GB exceeds 80GB HBM! Shard across at least ' + min80 + ' x 80GB GPUs with ZeRO-3/FSDP (' + note + ').'
      };
    }
  },
  'kv-serving': {
    title: '⚡ Interactive Back-of-Envelope: Attention Architecture (MHA / GQA / MLA) & Paged KV Concurrency',
    groups: [
      ['arch', '70B Attention Architecture', [['mha', '70B Legacy MHA'], ['gqa', '70B GQA (8x KV Compression)'], ['mla', '70B Latent MLA (DeepSeek-style)']]],
      ['ctx', 'Per-Request Context Length', [['4', '4K Tokens'], ['32', '32K Long Doc'], ['128', '128K Repo Context']]],
      ['prec', 'KV Cache Precision', [['2', 'FP16 / BF16 (2 Bytes)'], ['1', 'FP8 Quantized KV (1 Byte)']]]
    ],
    metrics: ['Single-Request KV Footprint', 'PagedAttention Max Concurrency', 'Contiguous Pre-Alloc Concurrency', 'Paging + Architecture Gain'],
    verdict(st) {
      const ctxK = Number(st.ctx), bytes = Number(st.prec), arch = st.arch;
      const perTokMB2B = arch === 'mha' ? 2.5 : arch === 'gqa' ? 0.3125 : 0.09;
      const singleGB = Math.round((ctxK * 1024 * perTokMB2B * (bytes / 2) / 1024) * 100) / 100;
      const paged = Math.max(1, Math.floor((96 * 0.95) / Math.max(0.05, singleGB)));
      const naive = Math.max(1, Math.floor((96 * 0.38) / Math.max(0.05, singleGB)));
      const gain = Math.max(1, Math.round((paged / naive) * 10) / 10);
      return {
        vals: [singleGB + ' GB', paged + ' concurrent reqs', naive + ' concurrent reqs', gain + 'x throughput'],
        verdict: singleGB > 32
          ? '🔴 A single request consumes ' + singleGB + ' GB of KV cache! Compress with GQA/MLA or enable FP8 KV quantization.'
          : '🟢 Only ' + singleGB + ' GB/req: with zero-fragmentation PagedAttention, a 96GB KV pool serves ~' + paged + ' concurrent long requests (vs ' + naive + ' contiguous)!'
      };
    }
  },
  'cloud-capacity': {
    title: '⚡ Interactive Back-of-Envelope: Traffic Spike Queue Backlog, Cold-Start Lag & Multi-AZ Headroom',
    groups: [
      ['qps', 'Burst Arrival Rate (Old Cap 120/s)', [['180', '180 QPS'], ['300', '300 QPS'], ['480', '480 QPS']]],
      ['boot', 'Replica Cold-Start Readiness', [['20', '20s Slim Image'], ['60', '60s Standard Warmup'], ['120', '120s Heavy Init']]],
      ['az', 'Availability Zones (AZs)', [['2', '2 AZs'], ['3', '3 AZs'], ['4', '4 AZs']]]
    ],
    metrics: ['Cold-Start Peak Queue Backlog', 'Drain Time After Scaling', 'Max Safe Steady CPU Watermark', '99.95% Monthly Error Budget'],
    verdict(st) {
      const qIn = Number(st.qps), tBoot = Number(st.boot), nAz = Number(st.az);
      const backlog = (qIn - 120) * tBoot, newCap = Math.round(qIn * 1.25);
      const drainSec = Math.ceil(backlog / Math.max(1, newCap - qIn));
      const safeWater = Math.round(((nAz - 1) / nAz) * 0.85 * 100);
      return {
        vals: [backlog.toLocaleString() + ' queued reqs', drainSec + ' sec (@ ' + newCap + '/s)', '<= ' + safeWater + '% (' + nAz + '-AZ)', '21.6 min / month'],
        verdict: backlog > 10000
          ? '🔴 ' + tBoot + 's cold-start accumulates ' + backlog.toLocaleString() + ' queued requests! Slim container images, pre-warm pools, and enforce bounded load shedding.'
          : '🟢 Backlog peaks at ' + backlog.toLocaleString() + ' reqs and drains in ~' + drainSec + 's once scaled to ' + newCap + ' QPS; cap steady CPU <= ' + safeWater + '% to survive 1-AZ loss.'
      };
    }
  },
  'storage-db': {
    title: '⚡ Interactive Back-of-Envelope: B+Tree Index Path, Group-Commit WAL Durability & Pool Contention',
    groups: [
      ['path', 'Query Access Path', [['scan', '❌ Full Table Scan (1M Rows)'], ['idx', '⚠️ Secondary Index + Heap Lookup'], ['cover', '✅ Covering Index + Seq WAL']]],
      ['pool', 'Worker Connection Pool', [['12', '12 Right-Sized Pool'], ['48', '48 Moderate Pool'], ['200', '200 Oversized Contended Pool']]],
      ['sync', 'WAL fsync Durability', [['sync1', 'Sync Every Txn (RPO=0)'], ['group', 'Group Commit Batch fsync'], ['async', 'Async Flush (~1s Data-Loss Risk)']]]
    ],
    metrics: ['Per-Query p99 Tail Latency', 'Estimated Steady Throughput', 'Lock & Context-Switch Tax', 'Crash Recovery Point (RPO)'],
    verdict(st) {
      const p = st.path, pool = Number(st.pool), sync = st.sync;
      const baseMs = p === 'scan' ? 420 : p === 'idx' ? 4.5 : 0.8;
      const pen = pool === 200 ? 3.4 : pool === 48 ? 1.25 : 1.0;
      const syncMs = sync === 'sync1' ? 1.8 : sync === 'group' ? 0.5 : 0.1;
      const p99 = Math.round((baseMs * pen + syncMs) * 10) / 10;
      const qps = Math.round((1000 / Math.max(0.5, p99)) * Math.min(pool, 24));
      return {
        vals: [p99 + ' ms', qps.toLocaleString() + ' QPS', pen + 'x penalty', sync === 'async' ? '~1s Loss Risk' : 'Zero Data Loss (RPO=0) ✓'],
        verdict: p === 'scan'
          ? '🔴 Full table scan reads 1M rows per query (p99 ~' + p99 + ' ms), exhausting the connection pool within seconds under concurrency!'
          : pool === 200
          ? '🟠 Index is fast, but 200 connections thrash row locks and CPU caches, inflating p99 to ' + p99 + ' ms! Shrinking the pool increases throughput.'
          : '🟢 Healthy OLTP Path: Covering index + ' + (sync === 'async' ? 'warning: async flush risks 1s of committed txns on power loss' : 'zero-loss group-commit WAL') + ' holds p99 at ' + p99 + ' ms (~' + qps.toLocaleString() + ' QPS).'
      };
    }
  },
  'net-latency': {
    title: '⚡ Interactive Back-of-Envelope: TCP/TLS Handshake Tax, Keep-Alive Pooling & Container CFS Throttling',
    groups: [
      ['rtt', 'Physical Network RTT', [['1', 'Intra-AZ (1 ms)'], ['20', 'Cross-Region Metro (20 ms)'], ['120', 'Trans-Oceanic WAN (120 ms)']]],
      ['conn', 'Connection & Kernel Path', [['short', '❌ Short-Lived TLS per Call (3x RTT)'], ['pool', '✅ Keep-Alive Pool (0 Handshake Tax)'], ['ebpf', '🚀 Keep-Alive + eBPF Sockmap Bypass']]],
      ['cfs', 'Container CPU Quota & Threads', [['throt', '0.5 vCPU Quota / 16 Worker Threads'], ['fit', '2 vCPU Quota / Non-Blocking Event Loop']]]
    ],
    metrics: ['TCP + TLS Handshake Tax', 'Linux CFS Quota Throttle Stall', 'Single-RPC Wall-Clock Latency', '10 Sequential RPCs Total'],
    verdict(st) {
      const rtt = Number(st.rtt), conn = st.conn, cfs = st.cfs;
      const hs = conn === 'short' ? rtt * 3 : 0, kSave = conn === 'ebpf' ? 0.2 : 1.2, cfsWait = cfs === 'throt' ? 88 : 0;
      const total = Math.round((hs + rtt + 8 + kSave + cfsWait) * 10) / 10;
      return {
        vals: [hs + ' ms', cfsWait + ' ms', total + ' ms', Math.round(total * 10 / 100) / 10 + ' sec'],
        verdict: conn === 'short' && rtt >= 20
          ? '🔴 Paying ' + hs + ' ms of TCP+TLS handshake overhead on every RPC before running a single line of business logic! Enable keep-alive pooling with upstream idle < downstream idle.'
          : cfs === 'throt'
          ? '🟠 Network is fast, but 16 threads burn the 50ms/100ms CFS quota in 3ms and stall throttled for 88 ms! Raise CPU limit or right-size thread count.'
          : '🟢 Clean Fast Path: Zero handshake tax and zero CFS throttling keep end-to-end RPC latency at ' + total + ' ms!'
      };
    }
  },
  'control-governance': {
    title: '⚡ Interactive Back-of-Envelope: Raft Majority Quorum, Multi-Window SLO Burn Rate & Canary Guardrails',
    groups: [
      ['nodes', 'etcd / Raft Cluster Size', [['3', '3 Nodes (Recommended Odd)'], ['4', '4 Nodes (Even-Number Trap)'], ['5', '5 Nodes (High-HA Odd)']]],
      ['err', 'Live Error Rate (99.9% SLO)', [['0.04', '0.04% Healthy Steady'], ['0.72', '0.72% (7.2x Ticket Alert)'], ['1.44', '1.44% (14.4x Page Now!)']]],
      ['sec', 'Identity & Rollout Policy', [['raw', '❌ Static Long-Lived Key + Big-Bang Push'], ['safe', '✅ 1h OIDC Token + Automated Canary Rollback']]]
    ],
    metrics: ['Commit Majority Quorum', 'Max Tolerated Dead Nodes', '99.9% Error-Budget Burn Rate', 'Time Until Monthly Budget = 0'],
    verdict(st) {
      const n = Number(st.nodes), err = Number(st.err), sec = st.sec;
      const q = Math.floor(n / 2) + 1, ft = n - q, burn = Math.round((err / 0.1) * 10) / 10;
      const hrs = Math.round((720 / Math.max(0.1, burn)) * 10) / 10;
      return {
        vals: [q + ' / ' + n + ' votes', ft + (ft === 1 ? ' node' : ' nodes'), burn + 'x burn', hrs > 720 ? 'Ample (>30 days)' : hrs + ' hours'],
        verdict: n === 4
          ? '🟠 4-Node Even Trap: Needs 3/4 votes to commit, tolerating only 1 dead node—more write latency and cost than 3 nodes with zero extra fault tolerance! Use 3 or 5.'
          : burn >= 14.4
          ? '🔴 ' + burn + 'x burn rate exhausts the entire 43.2-min monthly 99.9% error budget in ' + hrs + ' hours! Page on-call and auto-rollback within 5 minutes!'
          : sec === 'raw'
          ? '🟠 SLO burn is low, but static keys + big-bang deploys turn a single leak or bad config into a fleet-wide outage; enforce 1h OIDC tokens + 5% canary gates.'
          : '🟢 Resilient Control Plane: ' + q + '/' + n + ' quorum tolerates ' + ft + ' dead node(s), burn rate is ' + burn + 'x, and short-lived OIDC + canary rollback guardrails are active.'
      };
    }
  },
  'nccl-comm': {
    title: '⚡ Interactive Back-of-Envelope: Multi-Node Ring AllReduce Latency & Backward Bucket Overlap',
    groups: [
      ['param', 'Synchronized Gradient Scale', [['7', '7B (14 GB Grads)'], ['32', '32B (64 GB Grads)'], ['70', '70B (140 GB Grads)']]],
      ['net', 'Inter-Node Fabric Bandwidth', [['1.25', '10GbE Misbound NIC (1.25 GB/s)'], ['25', '200Gb RDMA (25 GB/s)'], ['50', '400Gb RDMA (50 GB/s)']]],
      ['ov', 'Backward Overlap Strategy', [['serial', '❌ Wait Full Backward Then Sync'], ['bucket', '✅ 25MB Async Gradient Buckets (82% Hidden)']]]
    ],
    metrics: ['Per-GPU Ring Volume (~2M)', 'Raw Wire Transfer Time', 'Exposed Critical-Path Stall', 'Compute-Communication Overlap'],
    verdict(st) {
      const gBytes = Number(st.param) * 2, bw = Number(st.net), ov = st.ov;
      const vol = Math.round(gBytes * 1.875 * 10) / 10, raw = Math.round((vol / bw) * 100) / 100;
      const exp = ov === 'bucket' ? Math.round(raw * 0.18 * 100) / 100 : raw;
      return {
        vals: [vol + ' GB', raw + ' sec', exp + ' sec', ov === 'bucket' ? '82% Hidden' : '0% Overlap'],
        verdict: bw < 5
          ? '🔴 Misbound Management NIC: Ring AllReduce stalls ' + raw + 's per step over 10GbE! Pin NCCL_SOCKET_IFNAME / IB_HCA onto the 200G/400G RDMA fabric!'
          : ov === 'serial'
          ? '🟠 Serial barrier leaves GPUs idle for ' + raw + 's every step; overlapping 25MB backward gradient buckets hides 82% of communication (' + exp + 's exposed).'
          : '🟢 High-Efficiency Overlap: Streaming ' + vol + ' GB over RDMA inside 25MB backward buckets leaves only ' + exp + 's of exposed communication tail!'
      };
    }
  }
};



function syncSidebarEnglish(sidebar, isEn) {
  if (!sidebar) return;
  const topLinks = sidebar.querySelectorAll(".fp-top-links a");
  if (topLinks[0]) { rememberZhText(topLinks[0]); topLinks[0].textContent = isEn ? "← Full 6-Layer Index" : topLinks[0].dataset.zhText; }
  if (topLinks[1]) { rememberZhText(topLinks[1]); topLinks[1].textContent = isEn ? "Career Tracks →" : topLinks[1].dataset.zhText; }

  sidebar.querySelectorAll(".fp-ptab[data-fp-tab]").forEach(btn => {
    const pEn = infraPillarMetaEn[btn.dataset.fpTab];
    const st = btn.querySelector("strong");
    if (st && pEn) { rememberZhText(st); st.textContent = isEn ? pEn.shortName : st.dataset.zhText; }
  });

  const sInp = sidebar.querySelector(".fp-search-input");
  if (sInp) {
    if (!sInp.dataset.zhPh) sInp.dataset.zhPh = sInp.placeholder || "";
    sInp.placeholder = isEn ? "🔍 Search all 105 chapters (EN / ZH)..." : sInp.dataset.zhPh;
    sInp.setAttribute("aria-label", isEn ? "Search all 105 textbook chapters" : "检索左侧章节目录");
    if ((sInp.value || "").trim() && typeof sidebar._rerenderSidebar === "function") {
      sidebar._rerenderSidebar();
      return;
    }
  }

  const activeTab = sidebar.querySelector(".fp-ptab.is-active")?.dataset.fpTab;
  const activePEn = activeTab ? infraPillarMetaEn[activeTab] : null;
  const metaBox = sidebar.querySelector("[data-fp-meta]");
  if (metaBox && activePEn) {
    const st = metaBox.querySelector("strong"), sm = metaBox.querySelector("small"), fb = metaBox.querySelector("[data-fp-toggle-all]");
    if (st) { rememberZhText(st); st.textContent = isEn ? activePEn.label : st.dataset.zhText; }
    if (sm) { rememberZhText(sm); sm.textContent = isEn ? activePEn.tagline : sm.dataset.zhText; }
    if (fb) { rememberZhText(fb); fb.textContent = isEn ? (fb.dataset.zhText === "展开" ? "Expand" : "Fold") : fb.dataset.zhText; }
  }

  sidebar.querySelectorAll(".fp-group[data-fp-gkey]").forEach(det => {
    const [pid, gcode] = (det.dataset.fpGkey || "").split(":");
    const pEn = infraPillarMetaEn[pid];
    const gMatch = pEn?.groups.find(([c]) => c === gcode);
    const gname = det.querySelector("summary .fp-gname");
    if (gname && gMatch) { rememberZhText(gname); gname.textContent = isEn ? gMatch[1] : gname.dataset.zhText; }
  });

  sidebar.querySelectorAll('.fp-side-item > a[href*="/article/"]').forEach(a => {
    const m = (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = getChapterEnBrief(m[1]);
    const lbl = a.querySelector(".fp-ch-lbl");
    if (lbl && ed?.dirTitleEn) {
      rememberZhHTML(lbl);
      const hasDeep = lbl.dataset.zhHtml.includes("fp-deep-dot");
      lbl.innerHTML = isEn ? (escapeHTML(ed.dirTitleEn) + (hasDeep ? "<em class=\"fp-deep-dot\" title=\"Dual-Layer Interactive Sandbox\">⚡</em>" : "")) : lbl.dataset.zhHtml;
    }
  });
  sidebar.querySelectorAll(".fp-bridge-chip").forEach(chip => {
    const m = (chip.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = getChapterEnBrief(m[1]);
    if (!ed?.dirTitleEn) return;
    rememberZhText(chip);
    const numCode = (chip.dataset.zhText.match(/↔\s*(\d{2})/) || ["", ""])[1];
    chip.textContent = isEn ? ("↔ " + (numCode ? numCode + " " : "") + ed.dirTitleEn) : chip.dataset.zhText;
  });
  const progLbl = sidebar.querySelector("[data-fp-prog-label]");
  if (progLbl && activePEn) {
    rememberZhText(progLbl);
    progLbl.textContent = isEn ? ("Layer Progress (" + activePEn.shortName + ")") : progLbl.dataset.zhText;
  }
  const progSub = sidebar.querySelector(".side-progress > span:last-child");
  if (progSub) {
    rememberZhText(progSub);
    progSub.textContent = isEn ? "6-Layer Atlas · Cross-Stack Links" : progSub.dataset.zhText;
  }
  sidebar.querySelectorAll("a.side-home").forEach(a => {
    const h = a.getAttribute("href") || "";
    if (h.includes("/roadmap")) { rememberZhText(a); a.textContent = isEn ? "Career Tracks →" : a.dataset.zhText; }
    else if (h.includes("/outline")) { rememberZhText(a); a.textContent = isEn ? "← Full 6-Layer Index" : a.dataset.zhText; }
  });
}




const fullStackAtlasFloorsEn = {
  agent: {
    floor: '06 · Agent Systems Layer',
    title: '06 · Agent Systems & Runtimes (16 Chapters)',
    desc: 'Turn LLMs into crash-recoverable, least-privilege, verifiably evaluated autonomous systems: runtime harnesses, cache-preserving dual tool gateways, microVM sandboxes, and Pass^k evaluation.',
    connector: '⇅ Calls 05 LLM Serving Gateway for action proposals · Commits durable receipts via 03/04 Storage & Sandboxes'
  },
  ai: {
    floor: '05 · LLM & RL Systems Layer',
    title: '05 · LLM Training, Serving & RL Systems (34 Chapters)',
    desc: 'Unifies Transformer/MLA math, FlashAttention SRAM kernels, 10k-GPU 3D parallelism & goodput, PagedAttention serving gateways, and GRPO post-training.',
    connector: '⇅ Consumes 03 PB-scale packed AI Data · Executes atop 01/04 NVLink + RoCEv2 & K8s GPU clusters'
  },
  cloud_04: {
    floor: '04 · Cloud-Native & SRE Layer',
    title: '04 · Cloud-Native Orchestration & SRE (22 Chapters)',
    desc: 'Scale elastic production fleets safely via Firecracker microVMs, Kubernetes declarative reconciliation, GitOps delivery, and multi-window SLO error budgets.',
    connector: '⇅ Orchestrates 02 Kernel cgroups/eBPF & 03 Durable Storage · Hosts AI & microservice workloads above'
  },
  cloud_03: {
    floor: '03 · Storage, DB & AI Data Layer',
    title: '03 · Data Systems & AI Data Pipelines (17 Chapters)',
    desc: 'Bridges B+Tree/LSM transactional engines, Raft consensus & billion-scale vector search with PB-scale AI corpus deduplication, sequence packing, and synthetic data flywheels.',
    connector: '⇅ Persists onto 01 NVMe flash arrays · Feeds both online microservices and 10k-GPU training clusters'
  },
  cloud_02: {
    floor: '02 · OS & Network Kernel Layer',
    title: '02 · Operating System & Network Kernels (9 Chapters)',
    desc: 'Abstracts bare-metal silicon into controlled compute and I/O primitives: CFS scheduling, virtual memory & OOM accounting, locks, TCP/epoll, io_uring, and eBPF.',
    connector: '⇅ Driven directly by 01 CPU page tables & interrupt controllers · Powers every container, DB & RPC above'
  },
  cloud_01: {
    floor: '01 · Silicon & AI Interconnect Layer',
    title: '01 · Hardware Architecture & AI Interconnects (7 Chapters)',
    desc: 'Physical root of all performance laws: superscalar CPUs & NUMA/CXL, GPU SIMT warps & systolic Tensor Cores, NVLink/RoCEv2 lossless fabrics, and NVMe flash media.',
    connector: ''
  }
};

const fullStackAtlasBlocksEn = {
  'ag-core': {
    name: 'Runtime Harness, Dual Gateways & Sandboxes',
    hook: 'Pinned prefix cache + zero-trust execution gate',
    what: 'Keep the LLM in an untrusted planning room emitting structured tool intents; preserve 92%+ KV cache hit rates via search_tools/execute_tool dual gateways while enforcing permission ceilings inside microVM sandboxes.',
    trap: 'Mutating top-level tool schemas every turn (busting KV prefix cache) or passing raw model strings into shell execution.',
    startLabel: 'G1 Agent Runtime Loop & Completion Gates'
  },
  'ag-state': {
    name: 'Crash Recovery, Compaction & Subagent Swarms',
    hook: 'Idempotency receipts + paired turn compaction',
    what: 'Issue unique client idempotency keys before external mutations, checkpoint step lineage with monotonic fencing tokens, and compact context without splitting tool_use/tool_result pairs.',
    trap: 'Generating a fresh request ID on timeout (causing double charges) or slicing message arrays mid-tool-call (triggering HTTP 400).',
    startLabel: 'G4 Idempotency Receipts & Crash Recovery'
  },
  'ag-eval': {
    name: 'Pre-Filtered RAG, Tracing & Pass^k Evaluation',
    hook: 'In-index ACL bitmaps + full-denominator Pass^3',
    what: 'Push tenant ACL bitmaps inside vector/BM25 traversal before Top-K pruning, support safe mid-turn steering, and gate releases on locked 4-tuple fingerprints with Pass^3 reliability.',
    trap: 'Post-filtering global Top-10 vector hits (yielding zero recall for small tenants) or dropping crashed runs from evaluation denominators.',
    startLabel: 'G9 4-Tuple Ablation & Pass^k Evaluation'
  },
  'ai-arch': {
    name: 'Transformer Math, Attention & Autograd Ledgers',
    hook: 'Token lookup -> causal attention -> activation budget',
    what: 'Trace token IDs through embeddings, causal QKV attention, RoPE rotary coordinates, SwiGLU FFNs, and backward activation memory ledgers with exact tensor shapes.',
    trap: 'Silent broadcasting bugs across batch/head axes or leaking future tokens via misconfigured causal masks.',
    startLabel: 'A1.1 End-to-End Transformer Derivation'
  },
  'ai-gpu': {
    name: 'IO-Aware FlashAttention & Kernel Profiling',
    hook: 'On-chip SRAM tiling + single-pass online softmax',
    what: 'Keep O(T^2) attention scores inside microsecond on-chip SRAM tiles via online max-rescaling without materializing giant HBM matrices, verified with Nsight compute Roofline counters.',
    trap: 'Writing intermediate N x N attention tables back to HBM or timing asynchronous CUDA kernels without stream synchronization.',
    startLabel: 'A1.9 FlashAttention SRAM Tiling'
  },
  'ai-train': {
    name: '10k-GPU 3D Parallelism, Collectives & Goodput',
    hook: '16-psi memory ledger + overlapped buckets + fast heal',
    what: 'Derive the 16-psi mixed-precision memory budget, confine high-bandwidth TP inside NVLink nodes while spanning PP/FSDP over RoCEv2, and sustain 90%+ cluster goodput via async checkpoints.',
    trap: 'Running per-layer TP All-Reduce across slow PCIe/Ethernet links or letting one straggler rank stall 10,000 GPUs.',
    startLabel: 'A2.3 16-Psi Training Memory Ledger'
  },
  'ai-serve': {
    name: 'Paged KV Serving, P/D Split & Prefix Gateways',
    hook: 'Zero-waste PagedAttention + speculative decoding',
    what: 'Decouple compute-bound Prefill from bandwidth-bound Decode pools, eliminate KV fragmentation via virtual block tables, and stack FP8 quantization, MoE routing, and prefix-aware gateways.',
    trap: 'Colocating long-prompt prefill chunks with live decode batches, spiking p99 inter-token latency (TPOT).',
    startLabel: 'A3.4 Prefill, Decode & Paged KV Cache'
  },
  'ai-rl': {
    name: 'RL Post-Training & Verifier Sandboxes',
    hook: 'Critic-free GRPO + hybrid sleep/wake rollout engines',
    what: 'Contrast 4-model PPO (36-psi VRAM wall) against critic-free group-relative GRPO, eliminate rollout bubble idle time via colocation sleep/wake weight sync, and isolate code/math verifiers.',
    trap: 'Length-bias reward hacking from unnormalized sequence advantages or stale rollout policy weights.',
    startLabel: 'A3.10 RL Post-Training Architecture'
  },
  'cl-k8s': {
    name: 'MicroVMs, Containers & K8s Control Loops',
    hook: '<5ms snapshot microVMs + level-triggered reconcile',
    what: 'Separate shared-kernel cgroup/namespace containers from hardware-isolated Firecracker microVMs, and trace etcd watches, scheduler predicates, CNI datapaths, and probe lifecycles.',
    trap: 'Querying shared slow databases inside Liveness probes—triggering cluster-wide cascading Pod restarts!',
    startLabel: 'C4.2 Kubernetes Control Plane & Probes'
  },
  'cl-sre': {
    name: 'GitOps Delivery, OIDC Zero-Trust & SLO Burn',
    hook: 'Short-lived OIDC tokens + 14.4x burn-rate mitigation',
    what: 'Lock production drift with signed immutable artifacts, Terraform state leases, and GitOps controllers; translate availability into error budgets and mitigate before root-causing.',
    trap: 'Averaging per-pod p99 latencies (hiding single-shard meltdowns) or running 3 AZs above 66.7% load without N-1 failover headroom.',
    startLabel: 'C9.1 SLIs, SLOs & Error-Budget Burn'
  },
  'da-sys': {
    name: 'B+Tree/LSM Engines, Raft & Vector Search',
    hook: 'WAL group commit + DiskANN 48x RAM reduction',
    what: 'Contrast in-place B+Tree page updates with append-only LSM compaction, connecting MVCC snapshots, Raft quorum leases, transactional outboxes, and HNSW/DiskANN hybrid vector search.',
    trap: 'Holding open DB transactions across slow external RPCs (exhausting connection pools) or post-filtering vector ANN results.',
    startLabel: 'C3.2 B+Tree Indexes, MVCC & Locks'
  },
  'da-ai': {
    name: 'AI Data: PB Dedup, Packing & Synthetic Flywheels',
    hook: 'MinHash decontamination + BFD varlen packing',
    what: 'Cleanse trillions of multimodal tokens via MinHash LSH dedup and benchmark decontamination, pack variable-length sequences without cross-doc leakage, and stream CPU/GPU stages via Ray.',
    trap: 'Padding short sequences to max_seq_len (wasting >50% Tensor Core FLOPs) or leaking eval benchmarks into pre-training corpora.',
    startLabel: 'D4.1 PB-Scale Curation & Deduplication'
  },
  'sys-kern': {
    name: 'CFS Scheduling, OOM Ledgers, io_uring & eBPF',
    hook: 'On-CPU vs. Off-CPU + zero-copy dual ring buffers',
    what: 'Distinguish On-CPU saturation from Off-CPU lock/I/O waits, reconcile RSS/PSS/cgroup page-cache memory ledgers, and bypass syscall/copy overhead with io_uring and eBPF.',
    trap: 'Misreading host free RAM while container cgroup memory.current hits OOM-kill, or spinning thousands of threads on blocking syscalls.',
    startLabel: 'P0.1 Processes, cgroups & Off-CPU Waits'
  },
  'hw-arch': {
    name: 'CPU/GPU/TPU Microarchitecture & NVLink/RoCE',
    hook: '64B cache lines -> Roofline bounds -> rail-optimized fabric',
    what: 'Connect superscalar pipelines, MESI false sharing, NUMA/CXL tiers, GPU SIMT warp divergence, systolic Tensor Cores, and PFC/ECN lossless RoCEv2 rail-optimized fat-trees.',
    trap: 'Ignoring PCIe vs. NVLink 14x bandwidth cliffs during tensor sharding or triggering RoCE PFC head-of-line pause storms.',
    startLabel: 'H1.1 CPU Superscalar, Cache Coherence & CXL'
  }
};

const homeRequestHopsEn = [
  {
    no: '01', domain: '01-02 · Network Edge', tag: 'cloud',
    title: 'How Does a URL Reach a Healthy Server?',
    what: 'Your browser resolves DNS, completes a TLS 1.3 cryptographic handshake, and hits an L7 load-balancing gateway that routes the request to a warm, readiness-verified backend.',
    flow: 'Click "Generate Monthly Report" -> DNS Resolution -> TLS Handshake -> L7 Gateway Routing',
    risk: 'Stale DNS TTL caching dead IPs, expired TLS certificates, or routing traffic to unready Pods before Readiness probes pass (502 errors).',
    scene: 'C03', chapter: 'vpc-network', chapterLabel: 'C2.1 Cloud Networking & Ingress'
  },
  {
    no: '02', domain: '02-04 · Containers & Kernels', tag: 'cloud',
    title: 'How Do Containers Share Hosts Safely?',
    what: 'Kubernetes schedules the Pod onto a node with sufficient headroom while Linux namespaces isolate its view and cgroup v2 enforces hard CPU quota and memory ceilings.',
    flow: 'Gateway Forward -> Pod Scheduled on Node -> Executes Inside cgroup CPU & Memory Budgets',
    risk: 'Host looks 50% idle yet one container crosses memory.max and gets OOM-killed—or cpu.max silently throttles multi-threaded bursts.',
    scene: 'C08', chapter: 'linux-resource', chapterLabel: 'P0.1 Processes, cgroups & Wait States'
  },
  {
    no: '03', domain: '06 · Zero-Trust Agent Gate', tag: 'agent',
    title: 'How Do We Stop AI from Reading Other Users Data?',
    what: 'The LLM only emits structured tool proposals; an external deterministic policy gateway verifies OIDC identity and tenant ACL ceilings before touching any database.',
    flow: 'LLM Proposes query_invoices -> Policy Gateway Verifies Tenant Identity -> Scoped Read-Only SQL Executes',
    risk: 'Prompt injection hidden in untrusted documents tricking an unguarded tool runner into exfiltrating cross-tenant records.',
    scene: 'G02', chapter: 'agent-security', chapterLabel: 'G2 Agent Permission Boundaries'
  },
  {
    no: '04', domain: '05 · GPU LLM Serving', tag: 'ai',
    title: 'How Do GPUs Stream Tokens So Quickly?',
    what: 'Serving splits into two physical phases: compute-bound Prefill processes your prompt in parallel, then bandwidth-bound Decode appends tokens one by one using PagedAttention KV Cache.',
    flow: 'Ingest Invoice Rows -> Parallel Prefill Populates KV Blocks -> Autoregressive Decode Streams Summary',
    risk: 'KV Cache fragmentation exhausting HBM under high concurrency, or chunkless long prompts stalling decode TPOT.',
    scene: 'A06', chapter: 'model-serving', chapterLabel: 'A3.4 Prefill, Decode & KV Cache'
  },
  {
    no: '05', domain: '03 + 06 · Durable Commit', tag: 'agent',
    title: 'Network Dropped Mid-Write—How Do We Prevent Double Billing?',
    what: 'Before mutating state, the caller attaches a unique idempotency key; the database commits business rows and the receipt atomically in one WAL transaction.',
    flow: 'Write with Idempotency Key -> Atomic DB + Receipt Commit -> Safe Retry Replays Original Receipt',
    risk: 'Retrying a timed-out HTTP POST with a brand-new ID when the first commit actually succeeded—charging the user twice.',
    scene: 'G03', chapter: 'agent-recovery', chapterLabel: 'G4 Durable State & Idempotent Recovery'
  },
  {
    no: '06', domain: '04 + 06 · SLO & Resilience', tag: 'cloud',
    title: 'How Do We Detect Degradation & Fail Over in Seconds?',
    what: 'Distributed trace spans attribute every millisecond across hops, while multi-window SLO burn-rate alerts trigger traffic drain or rollback long before monthly error budgets vanish.',
    flow: 'Verify Committed Output -> Aggregate End-to-End Trace & SLI -> Auto-Alert & Rollback on 14.4x Burn',
    risk: 'Trusting HTTP 200 while payloads are empty, or never game-day testing multi-AZ failover until a real outage hits.',
    scene: 'C10', chapter: 'slo', chapterLabel: 'C9.1 SLIs, SLOs & Error Budgets'
  }
];

const interviewWorkshopEnSpecs = {
  plan: {
    eyebrow: 'INTERVIEW WORKSHOP · 6-STEP PREPARATION SEQUENCE',
    title: '6-Step System Design & Infrastructure Prep Plan',
    desc: 'Build a Closed-Loop Preparation Workflow: Trace One Request -> Narrow via Evidence -> Implement Deterministically -> Specialize by Role -> Compose Full-Stack Design -> Blind Oral Recall.',
    bc: '6-Step Prep Sequence',
    guideHeadline: 'Never Cram Blindly: Master the 6-Step Closed Loop from Request Tracing to Blind Spoken Recall',
    guideBody: 'Interviewers rapidly probe down to physical mechanisms when you recite memorized bullet points. Follow these 6 steps to trace one end-to-end request across DNS, TCP/TLS, K8s scheduling, WAL commit, GPU serving, and Agent sandboxes.',
    guideTip: 'Spend the final 48 hours doing 90-second blind spoken drills out loud rather than passively re-reading notes—spoken fluency under follow-up pressure decides Staff/Principal leveling.',
    cards: [
      ['01 · Trace & Isolate', 'Draw one complete request path (DNS -> Gateway -> Compute -> Storage / GPU / Tool) and separate On-CPU busy time from Off-CPU queueing/lock waits.'],
      ['02 · Verify & Specialize', 'Write runnable stdlib/SQL/concurrency reproducers and align your depth with one target role track (Cloud SRE, AI Training/Serving, or Agent Infra).'],
      ['03 · Compose & Blind-Drill', 'Combine local mechanisms into N-1 multi-AZ designs with explicit RPO/RTO numbers, then practice 2-minute closed-book spoken pitches.']
    ]
  },
  companies: {
    eyebrow: 'INTERVIEW WORKSHOP · ROLE & LEVELING RUBRICS',
    title: 'Big-Tech Infrastructure Role Comparison & Leveling Matrix',
    desc: 'Map real Cloud SRE, Kubernetes Platform, Distributed LLM/RL Training, High-Throughput Inference, and Agent Runtime job descriptions to concrete technical competencies.',
    bc: 'Role & Company Rubrics',
    guideHeadline: 'Match Your Prep to the Exact Role Boundary: Cloud SRE vs. LLM Serving Kernel vs. Agent Sandbox Infra',
    guideBody: 'Job titles like "AI Infra Engineer" or "Platform SRE" span vastly different day-to-day bottlenecks across teams. Compare concrete role expectations first so you invest 80% of your prep on the exact failure modes your panel owns.',
    guideTip: 'Ask your recruiter upfront whether the team owns cluster scheduling/networking, training/inference engines, or Agent runtime/evaluation—tailoring your project stories to their exact layer doubles signal clarity.',
    cards: [
      ['01 · Cloud & Site Reliability', 'Evaluates Linux cgroups/page-cache accounting, K8s reconciliation & Pod lifecycle, multi-AZ N-1 capacity math, and evidence-driven outage triage.'],
      ['02 · AI Training & Serving Systems', 'Evaluates Roofline arithmetic intensity, FlashAttention SRAM tiling, 3D parallelism (TP/PP/ZeRO), PagedAttention KV budgets, and collective goodput.'],
      ['03 · Agent Runtime & Platform', 'Evaluates zero-trust tool gateways, microVM/namespace sandboxes, durable state machines with idempotency keys, and offline/online trajectory evaluation.']
    ]
  },
  experiences: {
    eyebrow: 'INTERVIEW WORKSHOP · 35 REAL-WORLD INTERVIEW DEBRIEFS',
    title: '35 Real-World Infrastructure Interview Debriefs & Follow-Up Chains',
    desc: 'Deconstruct real technical interview rounds across Cloud Backend/SRE, AI Compute Scheduling, LLM Inference, and Serverless/Agent platforms into verifiable follow-up chains.',
    bc: '35 Interview Debriefs',
    guideHeadline: 'Turn One Surface Question into a 3-Layer Follow-Up Defense',
    guideBody: 'Strong panels rarely stop at your first answer: "Deleted a huge log file—why is disk still 100%?" leads straight to open file descriptors, page cache, and container overlayfs mounts. Practice answering three follow-ups deep.',
    guideTip: 'Anchor every project story on one real production metric shift (e.g., p99 TTFT 1.8s -> 320ms or ETCD lease timeouts -> 0) and be ready to sketch the failure state machine on a whiteboard.',
    cards: [
      ['01 · OS, Network & Storage Roots', 'Unlinked open files (lsof), select/poll/epoll ET vs. LT, virtual memory page faults, TCP half-open power loss, and MySQL WAL/MVCC crash recovery.'],
      ['02 · Containers, K8s & Multi-AZ', 'OverlayFS + namespaces + cgroups, kube-scheduler affinity vs. taints, Conntrack NAT return paths, PVC retention, and 3-AZ MQ/service routing.'],
      ['03 · AI Compute & Agent Faults', 'Operator fusion vs. single-kernel tuning, FP16/BF16/FP32 master weight accumulation, FSDP activation OOM, P/D disaggregation, and crashed Agent sandbox recovery.']
    ]
  },
  cloud: {
    eyebrow: 'INTERVIEW WORKSHOP · CLOUD & KERNEL DEPTH AUDIT',
    title: 'Cloud-Native, Kernel & Multi-AZ SRE Competency Deep Dive',
    desc: 'Audit your mastery across Linux process/memory accounting, Kubernetes control loops, VPC/NAT packet paths, consensus leases, and multi-AZ disaster recovery.',
    bc: 'Cloud & SRE Depth',
    guideHeadline: 'Bridge the Gap Between "Knowing K8s YAML" and Production Kernel/Control-Plane Mastery',
    guideBody: 'Senior Cloud & AI-SRE loops test what happens underneath abstractions: how cpu.max throttles multi-threaded bursts, why RSS double-counts shared pages vs. PSS, and how etcd Raft quorum interacts with split-brain fencing.',
    guideTip: 'Whenever discussing Kubernetes scheduling or networking, state both the control-plane object transition (API Server / etcd revision) and the Linux kernel primitive enforcing it (cgroup v2 / netfilter / eBPF).',
    cards: [
      ['01 · Cloud / AI-SRE Track', 'Focus on Linux off-CPU/eBPF diagnostics, cgroup throttling & OOM-killer scores, multi-AZ N-1 failover budgets, and SLO burn-rate alerting.'],
      ['02 · Cloud-Native Platform R&D', 'Focus on custom controllers, informer level-triggered reconciliation, optimistic concurrency (resourceVersion), webhook admission, and gang scheduling.'],
      ['03 · IaaS, Virtualization & Storage', 'Focus on KVM/QEMU vCPU scheduling & two-stage EPT paging, virtio queues, VPC overlay encapsulation, and Raft/WAL replication durability.']
    ]
  },
  coding: {
    eyebrow: 'INTERVIEW WORKSHOP · LIVE SYSTEMS CODING DRILL',
    title: 'Live Systems Coding: O(1) Max-Stack & DAG Job Dependency Scheduler',
    desc: 'Practice bug-free systems data structures and topological concurrency scheduling with explicit invariants, edge-case self-tests, and complexity bounds.',
    bc: 'Live Systems Coding',
    guideHeadline: 'State Invariants & Edge Cases Before Writing Line 1 of Code',
    guideBody: 'Most live-coding rejections come from rushing into loops while missing duplicate maximums, empty inputs, dependency cycles, or tie-breaking order. Define your state invariant and time/space bounds first, then write clean modular code.',
    guideTip: 'Never say "Done!" on the last bracket—walk through empty input, single node, duplicate max values, and a 2-node cycle out loud before handing control back to the interviewer.',
    cards: [
      ['01 · Warmup: O(1) Max-Stack', 'Maintain paired value + running-maximum state (or <= / >= duplicate guard on auxiliary stack) so push, pop, top, and get_max all run in strict O(1) time.'],
      ['02 · Core: DAG Topological Scheduler', 'Use Kahn in-degree queue + cycle detection (visited < total_nodes) to emit deterministic runnable batches and reject circular job dependencies cleanly.'],
      ['03 · Black-Box Verification', 'Verify duplicate peaks (push 5, 5 -> pop -> max still 5), disconnected subgraphs, and deterministic tie-breaking under bounded worker concurrency.']
    ],
    promptCode: '# 1. O(1) MaxStack: push(x), pop(), top(), get_max() — duplicate peaks: push(5), push(5), pop() => get_max() == 5\n# 2. DAG Batch Scheduler: schedule_dag(nodes, deps) -> list[list[str]] | raise ValueError("cycle detected")'
  },
  database: {
    eyebrow: 'INTERVIEW WORKSHOP · DATABASE & TRANSACTION DIAGNOSTICS',
    title: 'Database Diagnostics: Composite Indexes, Sort Elimination & WAL Snapshots',
    desc: 'Compare three execution plans on a 16,000-row multi-tenant job table, then verify MVCC snapshot visibility across two concurrent SQLite WAL connections.',
    bc: 'Database Diagnostics',
    guideHeadline: 'Never Guess on Slow Queries: Check Scanned Rows in EXPLAIN & Snapshot Boundaries in MVCC',
    guideBody: 'Database loops always probe two classics: "Why is LIMIT 5 still slow with an index?" and "Why do two connections read different states?". Align composite index prefix/sort order with MVCC read-view creation to answer with surgical precision.',
    guideTip: 'When told "a DB call took 700ms", split the latency budget first: 680ms waiting for an exhausted connection pool, 680ms blocked on a row lock, or 500,000 rows scanned + filesorted on disk?',
    cards: [
      ['01 · Composite Index Prefix & Order', 'Querying tenant_id=7 AND status="queued" ORDER BY created_at DESC, id DESC LIMIT 5: covering index (tenant_id, status, created_at DESC, id DESC) eliminates full scan + temp B-tree sort.'],
      ['02 · Stale Read vs. Slow Query', 'Under WAL snapshot isolation, Connection A first SELECT pins its read view (queued -> queued) even after Connection B commits running; starting a new transaction sees running.'],
      ['03 · Write Amplification Trade-Off', 'LIMIT 5 caps returned bytes, not scanned rows—yet every extra secondary index adds B+Tree page splits and WAL write amplification on high-throughput job updates.']
    ],
    promptCode: 'SELECT id, status, created_at FROM jobs\n WHERE tenant_id = 7 AND status = \'queued\'\n ORDER BY created_at DESC, id DESC LIMIT 5;\n-- Compare: Full Scan + Temp B-Tree vs Index(tenant_id) vs Covering Index(tenant_id, status, created_at DESC, id DESC)'
  },
  design: {
    eyebrow: 'INTERVIEW WORKSHOP · PRINCIPAL SYSTEM DESIGN DRILL',
    title: 'System Design: 3-AZ N-1 Capacity Math & Atomic Training Job Submission',
    desc: 'Prove why aggregate 3-AZ capacity still melts down on single-AZ loss, and design idempotent gang-scheduled GPU job submission with crash-safe recovery.',
    bc: 'System Design',
    guideHeadline: 'Calculate N-1 Capacity & Idempotency Receipts Before Drawing Boxes and Arrows',
    guideBody: 'Resilient architectures are derived from back-of-envelope math and failure invariants: surviving 1-of-3 AZ loss requires <= 66.7% steady utilization across 3 AZs, atomic gang reservation prevents GPU deadlocks, and idempotency keys stop duplicate side effects.',
    guideTip: 'Spend the first 3 minutes aligning QPS/GPU scale, consistency boundaries, and explicit RPO/RTO targets with your interviewer—this prevents 80% of mid-interview redesigns.',
    cards: [
      ['01 · 3-AZ N-1 Surviving Capacity', 'If peak load needs 90 pods and each AZ caps at 40 pods (120 total), losing 1 AZ leaves only 80 pods (< 90) -> overload cascade! Each surviving AZ must hold peak / (N - 1) headroom.'],
      ['02 · Idempotent Training Submission', 'Client retries on timeout using client_request_id; API gateway + transactional state store guarantee exactly one queued gang job and return the original receipt without double-billing GPUs.'],
      ['03 · Lease Heartbeats & Checkpoint Resume', 'Separate control-plane lease expiry from worker checkpoint lineage so preempted ranks fencing-stop stale writers before resuming from the latest committed step.']
    ],
    promptCode: 'Peak Load = 90 RPS | Single-Pod Capacity = 40 RPS | 3 Availability Zones (AZ-A / AZ-B / AZ-C)\n• 1/1/1 Pods (120 RPS) -> Lose 1 AZ => 80 RPS (< 90 RPS: Overload Cascade!)\n• 2/1/1 Pods (160 RPS) -> Lose AZ-A => 80 RPS (< 90 RPS: Still Fails N-1!)\n• 2/2/1 Pods (200 RPS) -> Lose Any AZ => >= 120 RPS (>= 90 RPS: N-1 Safe)'
  }
};

const careerRoleEnSpecs = {
  'cloud-platform': {
    title: 'Cloud-Native & Platform Engineering Roadmap',
    desc: 'Master Linux process/cgroup isolation, Kubernetes declarative controllers, etcd consensus, VPC/Service networking, and safe progressive delivery.',
    label: 'Cloud Platform & K8s',
    tag: 'Containers · K8s · Control Plane'
  },
  'cloud-sre': {
    title: 'SRE, Observability & Production Resilience Roadmap',
    desc: 'Master tail-latency attribution, off-CPU/kernel bottlenecks, WAL/replication failover, multi-AZ N-1 capacity planning, and SLO error-budget governance.',
    label: 'SRE & Resilience',
    tag: 'Linux · Multi-AZ · On-Call Triage'
  },
  'ai-training': {
    title: 'Distributed LLM & RL Training Systems Roadmap',
    desc: 'Master Transformer memory math, 3D parallelism (DP/TP/PP/ZeRO/FSDP), RDMA/RoCE collectives, async checkpointing, 10k-GPU goodput, and GRPO post-training.',
    label: 'Distributed LLM & RL Training',
    tag: '3D Parallel · Collective · GRPO'
  },
  'ai-inference': {
    title: 'High-Throughput LLM Serving & Gateway Roadmap',
    desc: 'Master Prefill vs. Decode physics, PagedAttention KV Cache, continuous batching, speculative decoding, P/D disaggregation, quantization, and multi-tenant LLM gateways.',
    label: 'LLM Serving & Inference',
    tag: 'KV Cache · vLLM/SGLang · P/D Split'
  },
  'ai-operators': {
    title: 'GPU Architecture, FlashAttention & Kernel Profiling Roadmap',
    desc: 'Master GPU SIMT warps, HBM/SRAM Roofline bounds, tiling & online softmax in FlashAttention, Triton/CUDA kernel fusion, and Nsight profiling.',
    label: 'GPU Kernels & Profiling',
    tag: 'SIMT · SRAM Tiling · Roofline'
  },
  'agent-platform': {
    title: 'Agent Runtime, Sandbox & Durable Execution Roadmap',
    desc: 'Master ReAct/DAG state harnesses, zero-trust MCP/tool gateways, idempotency receipts, MicroVM/container sandboxes, and crash-recoverable durable execution.',
    label: 'Agent Runtime & Sandbox Infra',
    tag: 'Harness · MicroVM · Durable State'
  },
  'agent-app': {
    title: 'Production Agent Context, Memory & Evaluation Roadmap',
    desc: 'Master hybrid vector/BM25 RAG, context compaction, multi-agent browser/subagent orchestration, trajectory tracing, and regression evaluation gates.',
    label: 'Production Agent & Eval',
    tag: 'Context · Subagents · Eval Gates'
  }
};
globalThis.__infraCareerRoleEnSpecs = careerRoleEnSpecs;

function applyInfraLanguageFull(lang) {
  if (typeof document.createElement !== "function") return;
  const isEn = lang === "en";
  document.documentElement.dataset.infraLang = lang;
  document.documentElement.lang = isEn ? "en" : "zh-CN";
  if (typeof document.title === "string") {
    if (document.documentElement.dataset.zhDocTitle === undefined || document.documentElement.dataset.zhDocTitlePath !== documentPathname()) {
      document.documentElement.dataset.zhDocTitle = document.title;
      document.documentElement.dataset.zhDocTitlePath = documentPathname();
    }
    if (!isEn) {
      document.title = document.documentElement.dataset.zhDocTitle;
    } else {
      const pClean = documentPathname();
      const chCur = canonicalChapterFromPath(pClean);
      const chBrief = chCur ? getChapterEnBrief(chCur) : null;
      const hubTitles = {
        "/": "InfraAtlas · Modern Computer Systems, AI Data, LLM/RL & Agent Infrastructure",
        "/outline/": "Full-Stack 6-Layer Systems & AI Infrastructure Curriculum (105 Chapters) · InfraAtlas",
        "/labs/": "Hands-On Reproducible Verification Labs (202 Tasks) · InfraAtlas",
        "/interview/": "402-Q Systems & AI Infrastructure Interview Bank · InfraAtlas",
        "/roadmap/": "7 Engineering Role Roadmaps · InfraAtlas",
        "/problems/": "Production Incident & Troubleshooting Symptom Index · InfraAtlas",
        "/resources/": "Authoritative Papers, Specs & Courses · InfraAtlas",
        "/about/": "Methodology, Verification Scope & 15-Min Guided Trial · InfraAtlas",
        "/start/": "Getting Started · InfraAtlas"
      };
      const modMatch = pClean.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1];
      const roleMatch = pClean.match(/^\/roadmap\/([a-z0-9-]+)\/?$/)?.[1];
      const ivMatch = pClean.match(/^\/interview\/([a-z0-9-]+)\/?$/)?.[1];
      const trackMatch = pClean.match(/^\/track\/([a-z0-9-]+)\/?$/)?.[1];
      if (hubTitles[pClean]) document.title = hubTitles[pClean];
      else if (modMatch && infraModuleMetaEn[modMatch]) document.title = infraModuleMetaEn[modMatch][0] + " · InfraAtlas";
      else if (roleMatch && careerRoleEnSpecs[roleMatch]) document.title = careerRoleEnSpecs[roleMatch].title + " · InfraAtlas";
      else if (ivMatch && interviewWorkshopEnSpecs[ivMatch]) document.title = interviewWorkshopEnSpecs[ivMatch].title + " · InfraAtlas";
      else if (trackMatch) {
        const trackTitleMap = { cloud: "01-04 Systems, Kernel & Cloud-Native Track", ai: "05 LLM Training, Serving & RL Systems Track", agent: "06 Production Agent Systems Track" };
        document.title = (trackTitleMap[trackMatch] || "Systems Track") + " · InfraAtlas";
      } else if (chBrief?.titleEn) {
        const meta = typeof articleById === "function" ? articleById(chCur) : null;
        document.title = (meta?.number ? meta.number + " " : "") + chBrief.titleEn + " · InfraAtlas";
      }
    }
  }
  ensureHeaderLangSwitch();
  if (typeof syncSixLayerContinuationLabel === "function") syncSixLayerContinuationLabel(lang);

  // 1. Header Top Navigation (exact route & data-pillar-nav matching!)
  const exactRouteLabels = {
    "/outline/": "Curriculum",
    "/courses/": "Studio",
    "/labs/": "Labs",
    "/interview/": "Interviews",
    "/roadmap/": "Roadmaps",
    "/resources/": "Resources"
  };
  document.querySelectorAll("header .top-nav a").forEach(a => {
    const pid = a.dataset.pillarNav;
    if (pid && infraPillarMetaEn[pid]) {
      rememberZhText(a);
      a.textContent = isEn ? infraPillarMetaEn[pid].navLabel : a.dataset.zhText;
      return;
    }
    const cleanHref = (a.getAttribute("href") || "").replace(/^https?:\/\/[^/]+/, "").replace(/^\/infra-guide(?=\/)/, "");
    if (exactRouteLabels[cleanHref]) {
      rememberZhText(a);
      a.textContent = isEn ? exactRouteLabels[cleanHref] : a.dataset.zhText;
    }
  });


  const brandSub = document.querySelector("[data-brand-sub]");
  if (brandSub) {
    rememberZhText(brandSub);
    brandSub.textContent = isEn ? "SYSTEMS · AI · AGENT" : brandSub.dataset.zhText;
  }

  // Translate .skip, footer.footer, #search-open & Reading Toolbar buttons cleanly (restoring exact ZH on toggle back!)
  document.querySelectorAll(".skip, .skip-link").forEach(skipEl => {
    rememberZhText(skipEl);
    skipEl.textContent = isEn ? "Skip to main content" : skipEl.dataset.zhText;
  });
  const footerSpans = document.querySelectorAll("footer.footer .container > span");
  if (footerSpans[0]) {
    rememberZhText(footerSpans[0]);
    footerSpans[0].textContent = isEn ? "© 2026 InfraAtlas · Modern Computer Systems & AI Infrastructure Atlas" : footerSpans[0].dataset.zhText;
  }
  if (footerSpans[1]) {
    rememberZhHTML(footerSpans[1]);
    footerSpans[1].innerHTML = isEn
      ? ('Original Engineering Content · <a href="' + hostedPath('/about/?lang=en') + '">About</a> · <a href="' + hostedPath('/roadmap/?lang=en') + '">Roadmaps</a>')
      : footerSpans[1].dataset.zhHtml;
  }
  const bttBtn = document.querySelector(".back-to-top-btn");
  if (bttBtn) {
    bttBtn.setAttribute("aria-label", isEn ? "Back to top of page" : "回到页面顶部");
    bttBtn.title = isEn ? "Back to top" : "回到顶部";
  }
  const sTitle = document.getElementById("search-title");
  if (sTitle) {
    rememberZhText(sTitle);
    sTitle.textContent = isEn ? "Search InfraAtlas" : sTitle.dataset.zhText;
  }
  const sDialogInp = document.getElementById("search-input");
  if (sDialogInp) {
    if (!sDialogInp.dataset.zhPh) sDialogInp.dataset.zhPh = sDialogInp.getAttribute("placeholder") || "";
    sDialogInp.setAttribute("placeholder", isEn ? "Search 105 chapters, 886 sections, or 705 terms (e.g. FlashAttention, RoCE, KV Cache, GRPO)..." : sDialogInp.dataset.zhPh);
  }
  const sDialogHint = document.querySelector("#search-dialog .search-hint");
  if (sDialogHint) {
    rememberZhHTML(sDialogHint);
    sDialogHint.innerHTML = isEn ? "105 Chapters · 886 Sections · 705 Terms <span>↑ ↓ Navigate · Enter Open</span>" : sDialogHint.dataset.zhHtml;
  }
  document.querySelectorAll("[data-copy-code]").forEach(btn => {
    rememberZhText(btn);
    if (btn.dataset.zhText === "Copy") btn.dataset.zhText = "复制代码";
    if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
    if (btn.textContent.trim() === "复制代码" || btn.textContent.trim() === "复制") btn.textContent = "Copy";
  });
  document.querySelectorAll(".chapter-time-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    const m = el.dataset.zhText.match(/(\d+)/);
    if (m) el.textContent = "~" + m[1] + " min";
  });
  document.querySelectorAll(".chapter-scene-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    el.textContent = el.dataset.zhText.replace(/^动画\s*/, "Studio ");
  });
  document.querySelectorAll(".chapter-status-pill").forEach(el => {
    rememberZhText(el);
    if (!isEn) { el.textContent = el.dataset.zhText; return; }
    el.textContent = el.dataset.zhText.replace("✓ 已读", "✓ Read").replace("阅读中", "In Progress");
  });
  document.querySelectorAll("details.en-interview-card > summary, .chapter-interview-pitch-card > summary").forEach(sum => {
    const titleSp = sum.querySelector(".eic-sum-left > span:last-child");
    const hintSp = sum.querySelector(".eic-toggle-hint");
    if (titleSp) { rememberZhText(titleSp); titleSp.textContent = isEn ? "🎤 Bilingual Systems Glossary & 60s System Design Pitch" : titleSp.dataset.zhText; }
    if (hintSp) { rememberZhText(hintSp); hintSp.textContent = isEn ? "Expand 60s Spoken Pitch ▾" : hintSp.dataset.zhText; }
  });
  document.querySelectorAll("details.en-interview-card").forEach(card => {
    const drillA = card.querySelector("[data-eic-drill]");
    if (drillA) {
      const ch = drillA.dataset.eicChapter || "";
      const cnt = Number(drillA.dataset.eicCnt || globalThis.__infraChapterIvCounts?.[ch] || 0);
      drillA.textContent = isEn
        ? (cnt ? "🃏 Drill All " + cnt + " Chapter Q&As →" : "🃏 Drill Chapter Q&As →")
        : (cnt ? "🃏 抽测本章全部 " + cnt + " 道面试真题 →" : "🃏 本章面试真题抽测 →");
      drillA.title = isEn ? "Shortcut: I" : "快捷键：I";
      if (ch) drillA.setAttribute("href", hostedPath("/interview/?chapter=" + encodeURIComponent(ch) + (isEn ? "&lang=en" : "")));
    }
    const fullBtn = card.querySelector("[data-eic-full-en]");
    if (fullBtn) fullBtn.textContent = isEn ? "🌐 Switch Back to Chinese View" : "🌐 Switch Page to Full EN View";
  });
  document.querySelectorAll(".figure-zoom-hint").forEach(el => {
    rememberZhText(el);
    el.textContent = isEn ? "Click to Zoom ↗" : el.dataset.zhText;
  });
  document.querySelectorAll(".completion button[data-read]").forEach(btn => {
    const doneNow = btn.classList.contains("done");
    btn.textContent = isEn ? (doneNow ? "✓ Completed · Click to Undo" : "Mark as Read") : (doneNow ? "✓ 已读 · 点击取消" : "标记为已读");
  });
  document.querySelectorAll(".outline-module-progress").forEach(em => {
    rememberZhText(em);
    em.textContent = isEn
      ? em.dataset.zhText
          .replace(/已读\s*(\d+\/\d+|\d+)/g, "$1 Read")
          .replace(/进行中\s*(\d+)/g, "$1 In Progress")
      : em.dataset.zhText;
  });
  document.querySelectorAll(".chapter-scene-pill").forEach(sPill => {
    rememberZhText(sPill);
    sPill.textContent = isEn ? sPill.dataset.zhText.replace(/^动画\s*/, "🎬 ") : sPill.dataset.zhText;
  });
  document.querySelectorAll(".chapter-iv-pill").forEach(ivPill => {
    rememberZhText(ivPill);
    const cnt = ivPill.dataset.ivCnt || (ivPill.dataset.zhText.match(/\d+/) || [""])[0];
    ivPill.textContent = isEn ? ("🃏 " + (cnt ? cnt + " Q&As" : "Q&As")) : ivPill.dataset.zhText;
    const ivCh = ivPill.dataset.ivCh || "";
    if (ivCh) {
      ivPill.title = isEn
        ? ("Drill " + (cnt || "3") + " interview Q&As for this chapter ↗")
        : ("一键直达本章 " + (cnt || "3") + " 道面试真题抽测 ↗");
      if (ivPill.tagName === "A") {
        ivPill.setAttribute("href", hostedPath("/interview/?chapter=" + encodeURIComponent(ivCh) + (isEn ? "&lang=en" : "")));
      }
    }
  });
  document.querySelectorAll(".chapter-status-pill").forEach(stPill => {
    rememberZhText(stPill);
    if (!isEn) { stPill.textContent = stPill.dataset.zhText; return; }
    const raw = stPill.dataset.zhText;
    if (stPill.classList.contains("is-done") || raw.includes("已读")) {
      stPill.textContent = raw.includes("章节") ? "✓ Chapter Read" : "✓ Read";
    } else {
      stPill.textContent = raw.includes("章节") ? "Chapter In Progress" : "In Progress";
    }
  });
  const searchBtnSpan = document.querySelector("#search-open > span");
  if (searchBtnSpan) {
    rememberZhText(searchBtnSpan);
    searchBtnSpan.textContent = isEn ? "Search" : searchBtnSpan.dataset.zhText;
  }
  const rToolbar = document.querySelector(".reading-toolbar");
  if (rToolbar) {
    rToolbar.setAttribute("aria-label", isEn ? "Reading Controls" : "阅读工具");
    const cBtn = rToolbar.querySelector("[data-reader-contents]");
    const gBtn = rToolbar.querySelector("[data-open-glossary]");
    const lBtn = rToolbar.querySelector("[data-reader-large]");
    const fBtn = rToolbar.querySelector("[data-reader-focus]");
    const kbBtn = rToolbar.querySelector("[data-reader-shortcuts]");
    if (cBtn) { rememberZhHTML(cBtn); cBtn.innerHTML = isEn ? "Contents <span aria-hidden=\"true\">≡</span>" : cBtn.dataset.zhHtml; }
    if (gBtn) { rememberZhText(gBtn); gBtn.textContent = isEn ? "Glossary" : gBtn.dataset.zhText; gBtn.title = isEn ? "Open Bilingual Infrastructure Glossary (G)" : "打开基础设施白话术语词典 (G)"; }
    if (lBtn) {
      rememberZhText(lBtn);
      lBtn.textContent = isEn ? "Large" : lBtn.dataset.zhText;
      const isLg = document.documentElement.classList.contains("reading-large");
      lBtn.title = isEn ? (isLg ? "Large font active — click for standard size" : "Standard font — click for large text") : (isLg ? "当前大字，点击恢复标准字号" : "当前标准字号，点击放大");
    }
    if (fBtn) {
      rememberZhText(fBtn);
      const isFc = document.documentElement.classList.contains("reading-focus");
      fBtn.textContent = isEn ? (isFc ? "Exit Focus" : "Focus") : (isFc ? "退出专注" : fBtn.dataset.zhText);
      fBtn.title = isEn ? (isFc ? "Exit Focus Reading Mode (F)" : "Toggle Focus Reading Mode (F)") : (isFc ? "退出专注阅读模式 (F)" : "开启专注阅读模式 (F)");
    }
    if (kbBtn) { kbBtn.setAttribute("aria-label", isEn ? "Reader Keyboard Shortcuts (?)" : "阅读快捷键速查 (?)"); kbBtn.title = isEn ? "Reader Keyboard Shortcuts (?)" : "阅读快捷键速查 (?)"; }
  }
  const btBtn = document.querySelector(".back-to-top-btn");
  if (btBtn) {
    btBtn.setAttribute("aria-label", isEn ? "Back to top of page" : "回到页面顶部");
    btBtn.title = isEn ? "Back to top" : "回到顶部";
  }
  document.querySelectorAll("[data-msim-mode]").forEach(mBtn => {
    rememberZhText(mBtn);
    if (mBtn.dataset.msimMode === "base") mBtn.textContent = isEn ? "🌱 Foundation Walkthrough" : mBtn.dataset.zhText;
    else if (mBtn.dataset.msimMode === "deep") mBtn.textContent = isEn ? "⚡ Deep-Dive Stress Test" : mBtn.dataset.zhText;
  });

  // 2. Home Hero & 6-Pillar Matrix (#module-grid .fp-home-card)
  const heroH1 = document.querySelector(".infra-hero h1");
  if (heroH1) {
    rememberZhText(heroH1);
    heroH1.textContent = isEn ? "Modern Computer Systems & AI Infrastructure" : heroH1.dataset.zhText;
  }
  const heroEye = document.querySelector(".infra-hero .eyebrow");
  if (heroEye) {
    rememberZhHTML(heroEye);
    heroEye.innerHTML = isEn
      ? "<span class=\"dot\"></span> MODERN COMPUTER SYSTEMS &amp; AI INFRASTRUCTURE · 105 CHAPTERS ACROSS 6 FULL-STACK LAYERS"
      : heroEye.dataset.zhHtml;
  }
  const heroSub = document.querySelector(".infra-hero .hero-sub, .infra-hero .hero-lead > p, .infra-hero > p");
  if (heroSub) {
    rememberZhText(heroSub);
    heroSub.textContent = isEn
      ? "First-principles engineering textbook, interactive dual-layer sandboxes, 132 animated scenes, and zero-dependency Python verification labs — from silicon caches and OS kernels to PB-scale AI Data, 10k-GPU RL training, and Agent runtime harnesses."
      : heroSub.dataset.zhText;
  }
  document.querySelectorAll(".fp-home-card").forEach(card => {
    const cls = [...card.classList].find(c => c.startsWith("pillar-"));
    const pid = cls ? cls.slice("pillar-".length) : "";
    const pEn = infraPillarMetaEn[pid];
    if (!pEn) return;
    const idxEl = card.querySelector(".track-index");
    const h2 = card.querySelector("h2");
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (idxEl) {
      rememberZhText(idxEl);
      idxEl.textContent = isEn ? idxEl.dataset.zhText.replace(/(\d+)\s*章/, "$1 Chapters") : idxEl.dataset.zhText;
    }
    if (h2) { rememberZhHTML(h2); h2.innerHTML = isEn ? (escapeHTML(pEn.title) + "<span>↗</span>") : h2.dataset.zhHtml; }
    if (h3) { rememberZhText(h3); h3.textContent = isEn ? pEn.tagline : h3.dataset.zhText; }
    if (p) { rememberZhText(p); p.textContent = isEn ? pEn.desc : p.dataset.zhText; }
    card.querySelectorAll(".fp-card-groups > span").forEach((sp, i) => {
      if (!pEn.groups[i]) return;
      rememberZhText(sp);
      sp.textContent = isEn ? (pEn.groups[i][0] + " " + pEn.groups[i][1]) : sp.dataset.zhText;
    });
  });
  const globalColSumMap = {
    "面试覆盖对照 · 按岗位看本站能练什么": "Role Coverage Matrix · Map Target Job Rubrics to InfraAtlas Modules",
    "做一轮模拟面试 · 编码、设计、项目各一题": "Run a Full Mock Loop · Systems Coding, Architecture Design & Project Deep-Dive",
    "核对实现、复杂度和边界": "Verify Implementation, Complexity & Failure Edge Cases",
    "核对约束与追问": "Verify Architectural Constraints & Follow-Up Probes",
    "核对回答是否经得起追问": "Verify Depth Against Principal Follow-Up Questions",
    "对照关键关系与判断依据": "Verify Core Subsystem Trade-Offs & Decision Criteria",
    "核对答案": "Verify Reference Answer & Evidence"
  };
  document.querySelectorAll("main.collection details > summary").forEach(sum => {
    const base = (sum.dataset.zhText || sum.textContent || "").trim();
    if (globalColSumMap[base]) {
      rememberZhText(sum);
      sum.textContent = isEn ? globalColSumMap[base] : sum.dataset.zhText;
    }
  });


  // Home CTA buttons, HOW TO READ 4-step blueprint & Full-Stack Atlas reversible EN chrome
  const heroBtns = document.querySelectorAll(".infra-hero .buttons > a.btn");
  if (heroBtns.length === 3) {
    const enBtnLabels = ["Browse All 105 Chapters →", "16:9 Animated Studio ↗", "402-Q Interview Bank →"];
    heroBtns.forEach((b, i) => { rememberZhText(b); b.textContent = isEn ? enBtnLabels[i] : b.dataset.zhText; });
  }
  const routeLinks = document.querySelectorAll(".home-route-link > a");
  if (routeLinks.length === 3) {
    const rlEn = ["1-Min Architecture Map ↓", "7 Career Roadmaps →", "Hands-On Labs →"];
    routeLinks.forEach((a, i) => { rememberZhText(a); a.textContent = isEn ? rlEn[i] : a.dataset.zhText; });
  }
  const bpHead = document.querySelector(".hero-blueprint .blueprint-head > span:last-child");
  if (bpHead) { rememberZhText(bpHead); bpHead.textContent = isEn ? "4-Step Mastery Loop" : bpHead.dataset.zhText; }
  const bpSteps = document.querySelectorAll(".hero-blueprint .blueprint-step");
  if (bpSteps.length === 4) {
    const bpEn = [
      ["01 · Bilingual Textbook", "105 chapters / 886 sections in idiomatic EN & Chinese", "105 Ch →"],
      ["02 · 16:9 Animated Studio", "132 visual episodes with synced voiceover & captions", "132 Ep ↗"],
      ["03 · Dual-Layer Sandboxes", "105 interactive stress-test sandboxes + Python labs", "Run Labs →"],
      ["04 · Roadmaps & Interviews", "7 role tracks + 300 System Design interview Q&As", "7 Tracks →"]
    ];
    bpSteps.forEach((st, i) => {
      const sStrong = st.querySelector("strong"), sSpan = st.querySelector("span"), sEm = st.querySelector("em");
      if (sStrong) { rememberZhText(sStrong); sStrong.textContent = isEn ? bpEn[i][0] : sStrong.dataset.zhText; }
      if (sSpan) { rememberZhText(sSpan); sSpan.textContent = isEn ? bpEn[i][1] : sSpan.dataset.zhText; }
      if (sEm) { rememberZhText(sEm); sEm.textContent = isEn ? bpEn[i][2] : sEm.dataset.zhText; }
    });
  }
  const atlasEye = document.querySelector(".fullstack-atlas .atlas-header .cfs-eyebrow");
  const atlasH2 = document.querySelector(".fullstack-atlas .atlas-header h2");
  if (atlasEye) { rememberZhText(atlasEye); atlasEye.textContent = isEn ? "ONE-PICTURE FULL-STACK MAP · ALL 105 CHAPTERS AT A GLANCE" : atlasEye.dataset.zhText; }
  if (atlasH2) { rememberZhText(atlasH2); atlasH2.textContent = isEn ? "🗺️ 1-Minute Architecture Map: From Silicon & Kernels to AI Data, 10k-GPU RL, and Agents" : atlasH2.dataset.zhText; }
  const atlasP = document.querySelector(".fullstack-atlas .atlas-header p");
  if (atlasP) {
    rememberZhHTML(atlasP);
    atlasP.innerHTML = isEn
      ? "Click any building block below to inspect what bottleneck it solves, how layers compose end-to-end, and which canonical chapter to read first:"
      : atlasP.dataset.zhHtml;
  }
  const atlasSec = document.querySelector(".fullstack-atlas");
  if (atlasSec) {
    const floorKeys = ["agent", "ai", "cloud_04", "cloud_03", "cloud_02", "cloud_01"];
    atlasSec.querySelectorAll(".atlas-floor").forEach((fl, idx) => {
      const fEn = fullStackAtlasFloorsEn[floorKeys[idx]];
      if (!fEn) return;
      const tagEl = fl.querySelector(".atlas-floor-tag"), h3El = fl.querySelector(".atlas-floor-head h3"), pEl = fl.querySelector(".atlas-floor-head p");
      if (tagEl) { rememberZhText(tagEl); tagEl.textContent = isEn ? fEn.floor : tagEl.dataset.zhText; }
      if (h3El) { rememberZhText(h3El); h3El.textContent = isEn ? fEn.title : h3El.dataset.zhText; }
      if (pEl) { rememberZhText(pEl); pEl.textContent = isEn ? fEn.desc : pEl.dataset.zhText; }
    });
    atlasSec.querySelectorAll(".atlas-connector > span").forEach((sp, idx) => {
      const fEn = fullStackAtlasFloorsEn[floorKeys[idx]];
      if (!fEn || !fEn.connector) return;
      rememberZhText(sp);
      sp.textContent = isEn ? fEn.connector : sp.dataset.zhText;
    });
    atlasSec.querySelectorAll(".atlas-block[data-atlas-id]").forEach(btn => {
      const bEn = fullStackAtlasBlocksEn[btn.dataset.atlasId];
      if (!bEn) return;
      const stEl = btn.querySelector("strong"), smEl = btn.querySelector("small"), prEl = btn.querySelector(".ab-prog");
      if (stEl) { rememberZhText(stEl); stEl.textContent = isEn ? bEn.name : stEl.dataset.zhText; }
      if (smEl) { rememberZhText(smEl); smEl.textContent = isEn ? bEn.hook : smEl.dataset.zhText; }
      if (prEl) { rememberZhText(prEl); prEl.textContent = isEn ? prEl.dataset.zhText.replace(/\s*章$/, " Ch") : prEl.dataset.zhText; }
    });
    atlasSec.dispatchEvent(new CustomEvent("atlas-lang-sync"));
  }
  // Translate Home .persona-finder (4-tab 30s entry selector)
  const pFinder = document.querySelector(".persona-finder");
  if (pFinder) {
    const pfH2 = pFinder.querySelector(".section-heading h2"), pfP = pFinder.querySelector(".section-heading p");
    if (pfH2) { rememberZhText(pfH2); pfH2.textContent = isEn ? "Not Sure Where to Start? Pick Your Entry Point in 30 Seconds" : pfH2.dataset.zhText; }
    if (pfP) { rememberZhText(pfP); pfP.textContent = isEn ? "Every layer can be entered independently: jump straight into LLM Systems without finishing Cloud first, or start Agent Systems without multi-GPU training." : pfP.dataset.zhText; }
    const pfTabEn = {
      zero: "Zero-Prereq · 30-Min Tour",
      cloud: "Backend / SRE · Kernel & K8s",
      ai: "AI Infra · Training, Serving & RL",
      interview: "Interviews · Staff System Design"
    };
    pFinder.querySelectorAll("[data-persona-tab]").forEach(tb => {
      const lbl = pfTabEn[tb.dataset.personaTab];
      if (!lbl) return;
      rememberZhText(tb);
      tb.textContent = isEn ? lbl : tb.dataset.zhText;
    });
    const pfPanelsEn = {
      zero: {
        h3: "Brand New to Infrastructure? Build Your Mental Model in 30 Minutes",
        p: "Zero setup required. Start from everyday analogies—trace one order across networking, containers, GPU token generation, and crash-safe commits.",
        steps: [
          ["Step 1 · 8 min", "Read C1.1 What Cloud Infrastructure Actually Does: Follow One Request End-to-End →"],
          ["Step 2 · 10 min", "Read A1.1 How Transformers Predict the Next Token Step by Step →"],
          ["Step 3 · 10 min", "Read G1 How Agent Harnesses Call Tools Safely Without Going Rogue →"]
        ]
      },
      cloud: {
        h3: "Backend & SRE Engineers: Master Linux Kernels, Storage & Kubernetes",
        p: "Go beneath YAML files: connect cgroup throttling, virtual memory OOMs, B+Tree/LSM locks, etcd Raft consensus, and multi-AZ N-1 failover.",
        steps: [
          ["Stop 1 · OS Kernel", "P0.1 Processes, cgroups & Off-CPU Waits: Why Latency Spikes at 20% CPU →"],
          ["Stop 2 · Storage", "C3.2 B+Tree Indexes, MVCC Snapshots & Row-Lock Contention →"],
          ["Stop 3 · Kubernetes", "C4.2 Kubernetes Control Plane, Scheduler Predicates & Probe Traps →"],
          ["Full Role Track", "Open the Cloud Platform or SRE Production Resilience Roadmap →"]
        ]
      },
      ai: {
        h3: "Transitioning to AI Infra: Master GPU Kernels, 3D Parallelism, KV Serving & RL",
        p: "Start straight from token embeddings and matrix shapes—derive the 16-psi memory ledger, FlashAttention SRAM tiling, PagedAttention, and GRPO.",
        steps: [
          ["Stop 1 · Model Math", "A1.1 End-to-End Transformer Architecture, Shapes & Parameter Ledger →"],
          ["Stop 2 · VRAM Math", "A2.3 Why a 7B Model Needs 14 GB for Weights Yet >112 GB During Training →"],
          ["Stop 3 · Serving & RL", "A3.4 Paged KV Cache Serving & A3.10 RL Post-Training Architecture →"],
          ["Full Role Track", "Follow the Distributed LLM Training or High-Throughput Serving Roadmap →"]
        ]
      },
      interview: {
        h3: "Preparing for Principal / Staff Loops? Practice Quantitative Spoken Trade-Offs",
        p: "Strong System Design answers follow four beats: Quantitative Conclusion -> Control/Data Plane Mechanism -> Back-of-Envelope Math -> Failure Guardrail.",
        steps: [
          ["Step 1 · Blind Drill", "Practice 300 System Design & Infra Q&As with Active-Recall Flashcards →"],
          ["Step 2 · Role Rubrics", "Compare Cloud SRE, AI Systems, and Agent Infra Leveling Expectations →"],
          ["Step 3 · Timed Sprint", "Run 15-Minute Timed Mock Workshops (Database, Coding & 3-AZ Design) →"]
        ]
      }
    };
    pFinder.querySelectorAll("[data-persona-panel]").forEach(pn => {
      const spec = pfPanelsEn[pn.dataset.personaPanel];
      if (!spec) return;
      const h3 = pn.querySelector(".persona-copy h3"), p = pn.querySelector(".persona-copy p");
      if (h3) { rememberZhText(h3); h3.textContent = isEn ? spec.h3 : h3.dataset.zhText; }
      if (p) { rememberZhText(p); p.textContent = isEn ? spec.p : p.dataset.zhText; }
      pn.querySelectorAll(".persona-steps li a").forEach((a, idx) => {
        if (!spec.steps[idx]) return;
        const sm = a.querySelector("small"), sp = a.querySelector("span");
        if (sm) { rememberZhText(sm); sm.textContent = isEn ? spec.steps[idx][0] : sm.dataset.zhText; }
        if (sp) { rememberZhText(sp); sp.textContent = isEn ? spec.steps[idx][1] : sp.dataset.zhText; }
      });
    });
  }
  // Translate Home #system-panorama (.request-panorama 6-hop relay) & #sample-readings & .home-tools
  const sysPan = document.getElementById("system-panorama");
  if (sysPan) {
    const spEye = sysPan.querySelector(".panorama-header .eyebrow"), spH2 = sysPan.querySelector(".panorama-header h2"), spP = sysPan.querySelector(".panorama-header p"), spStart = sysPan.querySelector(".panorama-header a");
    if (spEye) { rememberZhHTML(spEye); spEye.innerHTML = isEn ? "<span class=\"dot\"></span> END-TO-END REQUEST WALKTHROUGH" : spEye.dataset.zhHtml; }
    if (spH2) { rememberZhText(spH2); spH2.textContent = isEn ? "How Hardware, Kernel, Cloud, AI & Agent Layers Relay One Real Request" : spH2.dataset.zhText; }
    if (spP) { rememberZhText(spP); spP.textContent = isEn ? "Click through the 6 hops triggered when a user clicks 'Summarize my monthly invoices into a report'—see what each layer executes and where production outages happen:" : spP.dataset.zhText; }
    if (spStart) { rememberZhText(spStart); spStart.textContent = isEn ? "Start Reading Chapter 1 →" : spStart.dataset.zhText; }
    sysPan.querySelectorAll("[data-hop-index]").forEach((btn, idx) => {
      const hEn = homeRequestHopsEn[idx];
      if (!hEn) return;
      const sm = btn.querySelector("small, span"), st = btn.querySelector("strong");
      if (sm) { rememberZhText(sm); sm.textContent = isEn ? (hEn.no + " · " + hEn.domain) : sm.dataset.zhText; }
      if (st) { rememberZhText(st); st.textContent = isEn ? hEn.title : st.dataset.zhText; }
    });
    const prevHop = sysPan.querySelector("[data-hop-prev]"), nextHop = sysPan.querySelector("[data-hop-next]");
    if (prevHop) { rememberZhText(prevHop); prevHop.textContent = isEn ? "← Prev Hop" : prevHop.dataset.zhText; }
    if (nextHop) { rememberZhText(nextHop); nextHop.textContent = isEn ? "Next Hop →" : nextHop.dataset.zhText; }
    const boxLabels = sysPan.querySelectorAll(".panorama-grid .panorama-box > strong");
    if (boxLabels[0]) { rememberZhText(boxLabels[0]); boxLabels[0].textContent = isEn ? "Exact Execution Path" : boxLabels[0].dataset.zhText; }
    if (boxLabels[1]) { rememberZhText(boxLabels[1]); boxLabels[1].textContent = isEn ? "Classic Production Pitfall" : boxLabels[1].dataset.zhText; }
    sysPan.dispatchEvent(new CustomEvent("hop-lang-sync"));
  }
  const sampleSec = document.getElementById("sample-readings");
  if (sampleSec) {
    const sH2 = sampleSec.querySelector(".section-heading h2"), sP = sampleSec.querySelector(".section-heading p");
    if (sH2) { rememberZhText(sH2); sH2.textContent = isEn ? "Try a 5-Minute Sample Chapter Across Three Core Domains" : sH2.dataset.zhText; }
    if (sP) {
      rememberZhHTML(sP);
      sP.innerHTML = isEn
        ? 'Jump straight into three representative chapters featuring first-principles derivations, interactive sandboxes, and 16:9 studio episodes. <a class="inline-link" href="' + hostedPath('/about/?lang=en#reader-trial') + '">Take the 15-Min Guided Trial →</a>'
        : sP.dataset.zhHtml;
    }
    const sampleCardsEn = [
      {
        metaB: "~5 min",
        h3: "What Does '99.9% Availability' Actually Permit?",
        p: "Derive SLIs, error budgets, and multi-window burn-rate alerts from 1,000 concrete user requests—zero hand-wavy statistics.",
        outB: "Key Takeaway",
        outP: "Calculate instantly: if 990 of 1,000 requests succeed, how much monthly error budget remains before a release freeze?",
        link: "Read Sample Chapter (C9.1 SLO) →",
        small: "First-Principles Math · Zero Setup"
      },
      {
        metaB: "~6 min",
        h3: "Why Does LLM Decoding Need a Paged KV Cache?",
        p: "See why re-reading a 10,000-token prompt on every generated word turns GPUs into slideshows—and how PagedAttention eliminates HBM fragmentation.",
        outB: "Key Takeaway",
        outP: "Understand immediately why Time-to-First-Token (TTFT) is compute-bound while Inter-Token Latency (TPOT) is HBM bandwidth-bound.",
        link: "Read Sample Chapter (A3.4 KV Serving) →",
        small: "Interactive Sandbox + Live VRAM Calculator"
      },
      {
        metaB: "~6 min",
        h3: "Network Dropped Mid-Payment: How Do Agents Avoid Double Charging?",
        p: "Trace how pre-allocated idempotency keys, WAL atomic receipts, and lease fencing tokens make autonomous tool execution crash-safe.",
        outB: "Key Takeaway",
        outP: "Answer with certainty: when an HTTP tool call times out, why must retries never generate a fresh transaction ID?",
        link: "Read Sample Chapter (G4 Recovery) →",
        small: "State-Machine Sandbox · Production Ready"
      }
    ];
    sampleSec.querySelectorAll(".start-card").forEach((card, idx) => {
      const sc = sampleCardsEn[idx];
      if (!sc) return;
      const mB = card.querySelector(".start-meta b"), h3 = card.querySelector("h3"), p = card.querySelector(":scope > p");
      const outB = card.querySelector(".start-outcome strong"), outP = card.querySelector(".start-outcome p");
      const lnk = card.querySelector("a.inline-link"), sm = card.querySelector("small");
      if (mB) { rememberZhText(mB); mB.textContent = isEn ? sc.metaB : mB.dataset.zhText; }
      if (h3) { rememberZhText(h3); h3.textContent = isEn ? sc.h3 : h3.dataset.zhText; }
      if (p) { rememberZhText(p); p.textContent = isEn ? sc.p : p.dataset.zhText; }
      if (outB) { rememberZhText(outB); outB.textContent = isEn ? sc.outB : outB.dataset.zhText; }
      if (outP) { rememberZhText(outP); outP.textContent = isEn ? sc.outP : outP.dataset.zhText; }
      if (lnk) { rememberZhText(lnk); lnk.textContent = isEn ? sc.link : lnk.dataset.zhText; }
      if (sm) { rememberZhText(sm); sm.textContent = isEn ? sc.small : sm.dataset.zhText; }
    });
  }
  const homeToolsLinks = document.querySelectorAll("nav.home-tools a");
  if (homeToolsLinks.length === 4) {
    const htEn = ["Full 105-Chapter Curriculum →", "202 Verification Labs →", "Troubleshooting Index →", "Papers & 16:9 Studio →"];
    homeToolsLinks.forEach((a, idx) => { rememberZhText(a); a.textContent = isEn ? htEn[idx] : a.dataset.zhText; });
  }


  // Translate .learning-workbench reversibly in EN mode (leaving default ZH 100% intact!)
  const bench = document.querySelector(".learning-workbench");
  if (bench) {
    const wbStrong = bench.querySelector(".workbench-head > div > strong");
    const wbSpan = bench.querySelector(".workbench-head > div > span");
    if (wbStrong) { rememberZhText(wbStrong); wbStrong.textContent = isEn ? (bench.classList.contains("is-welcome") ? "New Here? Pick Your Fastest Entry Point" : "Personal Study Workbench") : wbStrong.dataset.zhText; }
    if (wbSpan) { rememberZhText(wbSpan); wbSpan.textContent = isEn ? "Zero sign-up required · Reading progress, bookmarks, notes & studio history stay locally in your browser" : wbSpan.dataset.zhText; }
    bench.querySelectorAll(".workbench-resume-btn").forEach(rb => {
      if (rb.hasAttribute("data-bench-export") || rb.hasAttribute("data-bench-toolkit") || rb.hasAttribute("data-bench-glossary")) return;
      rememberZhText(rb);
      if (rb.dataset.zhHref === undefined) rb.dataset.zhHref = rb.getAttribute("href") || "";
      if (!isEn) {
        rb.textContent = rb.dataset.zhText;
        if (rb.dataset.zhHref) rb.setAttribute("href", rb.dataset.zhHref);
        return;
      }
      const rawHref = rb.dataset.zhHref;
      if (rawHref && !rawHref.includes("lang=en")) {
        const [bHref, hHash] = rawHref.split("#");
        rb.setAttribute("href", bHref + (bHref.includes("?") ? "&" : "?") + "lang=en" + (hHash ? "#" + hHash : ""));
      }
      const chId = rawHref.match(/\/article\/([a-z0-9-]+)\//)?.[1];
      if (chId) {
        const ed = getChapterEnBrief(chId);
        const meta = typeof articleById === "function" ? articleById(chId) : null;
        const tEn = ed?.dirTitleEn || ed?.titleEn || chId;
        if (/^读第一课/.test(rb.dataset.zhText)) {
          rb.textContent = "Start Chapter " + (meta?.number || "C1.1") + ": " + tEn + " →";
        } else {
          const secM = rawHref.match(/#section-(\d+)/);
          rb.textContent = "Resume Reading: " + (meta?.number ? meta.number + " " : "") + tEn + (secM ? " (§" + secM[1].padStart(2, "0") + ")" : "") + " →";
        }
      } else if (rawHref.includes("/courses/")) {
        if (/^先看\s*30\s*幕/.test(rb.dataset.zhText)) {
          rb.textContent = "Watch 30-Scene Overview Studio ↗";
        } else {
          const scM = rawHref.match(/(?:[?&]scene=|#)([A-Z0-9]+)/) || rb.dataset.zhText.match(/([A-Z]\d{2,3})/);
          rb.textContent = "Resume Studio" + (scM ? ": Episode " + scM[1] : "") + " ↗";
        }
      } else {
        rb.textContent = rb.dataset.zhText
          .replace(/^继续阅读：/, "Resume Reading: ")
          .replace(/^继续动画课：/, "Resume Studio: ")
          .replace(/^先看 30 幕全景动画课/, "Watch 30-Scene Overview Studio")
          .replace(/^读第一课 C1\.1.*/, "Start Chapter C1.1 →");
      }
    });
    const expBtn = bench.querySelector("[data-bench-export]");
    if (expBtn) { rememberZhText(expBtn); expBtn.textContent = isEn ? "📥 Export Notes (.md)" : expBtn.dataset.zhText; }
    const tkBtn = bench.querySelector("[data-bench-toolkit]");
    if (tkBtn) { rememberZhText(tkBtn); tkBtn.textContent = isEn ? "Latency & Numbers Scale" : tkBtn.dataset.zhText; }
    const glBtn = bench.querySelector("[data-bench-glossary]");
    if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? "Plain Glossary" : glBtn.dataset.zhText; }
    const mCards = bench.querySelectorAll(".workbench-metric");
    if (mCards.length === 3) {
      const mTitles = ["Deep Chapter Reading", "16:9 Animated Studio", "Interview Q&As & Drills"];
      const mSmalls = ["All 105 chapters · Bookmarks & inline study notes", "132 episodes (102 deep-dives + 30 overview scenes)", "300 System Design & Infra Q&As + flashcard deck"];
      mCards.forEach((mc, idx) => {
        const ms = mc.querySelector(".metric-top > span"), mb = mc.querySelector(".metric-top > b"), msm = mc.querySelector("small");
        if (ms) { rememberZhText(ms); ms.textContent = isEn ? mTitles[idx] : ms.dataset.zhText; }
        if (mb) {
          rememberZhText(mb);
          mb.textContent = isEn
            ? mb.dataset.zhText.replace(/含\s*(\d+)\s*章零基础必修/, "$1 Core Foundations").replace("章", "Ch").replace("幕配音推演", "Episodes").replace("幕", "Ep").replace(/已打卡\s*(\d+)\s*项/, "$1 Checked").replace(/(\d+)\s*道大厂高频真题/, "$1 Core Q&As")
            : mb.dataset.zhText;
        }
        if (msm) { rememberZhText(msm); msm.textContent = isEn ? mSmalls[idx] : msm.dataset.zhText; }
      });
    }
  }

  // 3. Left Sidebar
  syncSidebarEnglish(document.querySelector(".sidebar"), isEn);

  // 4. Outline Page & Decision Tree Sync
  document.querySelectorAll(".decision-tree-hub").forEach(dt => {
    if (dt.dataset.lastLang !== lang) { dt.dataset.lastLang = lang; dt._syncDtLang?.(); }
  });
  document.querySelectorAll("[data-outline-pillar]").forEach(btn => {
    const pid = btn.dataset.outlinePillar;
    rememberZhText(btn);
    if (pid === "all") btn.textContent = isEn ? "🏛️ All 6 Layers (105)" : btn.dataset.zhText;
    else if (infraPillarMetaEn[pid]) {
      const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
      btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? " (" + cntM[1] + ")" : "")) : btn.dataset.zhText;
    }
  });
  document.querySelectorAll("[data-outline-filter]").forEach(btn => {
    rememberZhText(btn);
    if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
    const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ["", ""])[1];
    const map = { all: "All Chapters", basic: "Core Foundations", spine: "Role Spine", deep: "Advanced Deep-Dives", deepsim: "⚡ Dual-Layer Sandboxes", starred: "⭐ Bookmarked & Notes" };
    const lbl = map[btn.dataset.outlineFilter];
    if (lbl) btn.textContent = lbl + (cnt ? " (" + cnt + ")" : "");
  });
  document.querySelectorAll('#full-outline .outline-chapter[href*="/article/"]').forEach(card => {
    const m = (card.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
    if (!m) return;
    const ed = typeof infraEnglishEditions === "object" && infraEnglishEditions ? infraEnglishEditions[m[1]] : null;
    if (!ed) return;
    const st = card.querySelector("strong, .outline-title");
    const sub = card.querySelector(".outline-plain-sub");
    if (st && ed.titleEn) { rememberZhText(st); st.textContent = isEn ? ed.titleEn : st.dataset.zhText; }
    if (sub && ed.subtitleEn) { rememberZhText(sub); sub.textContent = isEn ? ed.subtitleEn : sub.dataset.zhText; }
  });


  document.querySelectorAll('.outline-controls').forEach(b => b._syncFilterStatusLang?.());


  // 4b. Workbench Pages (/courses/, /labs/, /roadmap/, /interview/) reversible EN chrome
  const pathClean = documentPathname().replace(/^\/infra-guide(?=\/)/, '');
  if (pathClean.startsWith('/outline')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Full-Stack Systems & AI Infrastructure Curriculum (105 Chapters)' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'From silicon caches & interconnects, OS/network kernels, durable storage & PB-scale AI Data to Cloud-Native SRE, 10k-GPU LLM/RL clusters, and Agent runtimes — all 105 chapters and 886 sections organized across 6 full-stack layers.' : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? 'SIX-LAYER FULL-STACK CURRICULUM · 6 SYSTEM PILLARS · 26 SUB-DOMAINS · 105 CHAPTERS' : eyeEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Full-Stack 6-Layer Curriculum (105 Chapters)</span>' : bcEl.dataset.zhHtml; }
    const foldSum = document.querySelector('details.outline-panorama-fold > summary');
    if (foldSum) {
      rememberZhHTML(foldSum);
      foldSum.innerHTML = isEn
        ? '<span>🧭 <b>New to Systems &amp; AI Infrastructure?</b> Expand the 12 Everyday Intuition Questions to Pick Your Entry Point</span><em>Expand Guide ▾</em>'
        : foldSum.dataset.zhHtml;
    }
    document.querySelectorAll('.path-links a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const pid = a.dataset.jumpPillar;
      if (pid && infraPillarMetaEn[pid]) {
        const cntM = a.dataset.zhText.match(/\((\d+)\)/);
        a.textContent = infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ') ↓' : ' ↓');
      } else if ((a.getAttribute('href') || '').includes('/courses/')) {
        a.textContent = '🎬 16:9 Studio (132 Ep) ↗';
      } else if ((a.getAttribute('href') || '').includes('/roadmap/')) {
        a.textContent = '🧭 7 Career Roadmaps →';
      } else if ((a.getAttribute('href') || '').includes('/interview/')) {
        a.textContent = '🎯 Interview Prep: 6-Step Review Sequence →';
      } else if ((a.getAttribute('href') || '').includes('sample-readings')) {
        a.textContent = '📖 New Here? Pick a 5-Min Sample Chapter →';
      }
    });
    const foH2 = document.querySelector('#full-outline > h2');
    const foP = document.querySelector('#full-outline > p');
    if (foH2) { rememberZhText(foH2); foH2.textContent = isEn ? 'Six-Layer Full-Stack Chapter Directory (01 Silicon -> 06 Agent Systems · 105 Chapters)' : foH2.dataset.zhText; }
    if (foP) { rememberZhText(foP); foP.textContent = isEn ? 'All 26 sub-domains start expanded for instant scanning; filter by system layer (01-06), Core Foundations, Dual-Layer Sandboxes, or keyword below.' : foP.dataset.zhText; }
    const oSearch = document.querySelector('.outline-controls .outline-search');
    if (oSearch) { if (!oSearch.dataset.zhPh) oSearch.dataset.zhPh = oSearch.placeholder || ''; oSearch.placeholder = isEn ? '🔍 Search all 105 chapters by title, ID, or concept (e.g. KV Cache, RoCE, AI Data, GRPO)...' : oSearch.dataset.zhPh; }
    const oExp = document.querySelector('[data-outline-expand]');
    if (oExp) { rememberZhText(oExp); if (isEn) oExp.textContent = oExp.textContent.includes('展开') || oExp.textContent.includes('Expand') ? 'Expand All Sub-Domains' : 'Collapse All Sub-Domains'; else oExp.textContent = oExp.dataset.zhText; }
    const oNotes = document.querySelector('[data-export-notes]');
    if (oNotes) { rememberZhText(oNotes); oNotes.textContent = isEn ? '📥 Export Notes' : oNotes.dataset.zhText; }
    const oTk = document.querySelector('.outline-controls [data-open-toolkit]');
    if (oTk) { rememberZhText(oTk); oTk.textContent = isEn ? 'VRAM & Latency Scale' : oTk.dataset.zhText; }
    const oGl = document.querySelector('.outline-controls [data-open-glossary]');
    if (oGl) { rememberZhText(oGl); oGl.textContent = isEn ? 'Glossary (705)' : oGl.dataset.zhText; }

    // Translate all 6 Pillar Section Headers & 26 Sub-Domain Summaries
    document.querySelectorAll('.pillar-outline-section').forEach(sec => {
      const pid = sec.dataset.pillarSection;
      const pEn = pid ? infraPillarMetaEn[pid] : null;
      if (!pEn) return;
      const tEl = sec.querySelector('.poh-title'), dEl = sec.querySelector('.poh-desc'), cntEl = sec.querySelector('[data-poh-count]'), entEl = sec.querySelector('.poh-entry');
      if (tEl) { rememberZhText(tEl); tEl.textContent = isEn ? pEn.title : tEl.dataset.zhText; }
      if (dEl) { rememberZhText(dEl); dEl.textContent = isEn ? pEn.desc : dEl.dataset.zhText; }
      if (cntEl) { rememberZhText(cntEl); cntEl.textContent = isEn ? cntEl.dataset.zhText.replace('已读 ', 'Read ').replace('共 ', '').replace(' 章', ' Chapters') : cntEl.dataset.zhText; }
      if (entEl) { rememberZhText(entEl); entEl.textContent = isEn ? 'Open Layer Lead →' : entEl.dataset.zhText; }
      sec.querySelectorAll('details.fp-outline-group[data-fp-gkey]').forEach(det => {
        const [, gcode] = (det.dataset.fpGkey || '').split(':');
        const gMatch = pEn.groups.find(([c]) => c === gcode);
        const gNameEl = det.querySelector('.fp-gname'), gCntEl = det.querySelector('.fp-gcount-pill');
        if (gNameEl && gMatch) { rememberZhText(gNameEl); gNameEl.textContent = isEn ? gMatch[1] : gNameEl.dataset.zhText; }
        if (gCntEl) { rememberZhText(gCntEl); gCntEl.textContent = isEn ? gCntEl.dataset.zhText.replace(' 章', ' Ch') : gCntEl.dataset.zhText; }
      });
    });

    // Translate all 99 .outline-chapter titles, plain subtitles, priority pills & meta badges!
    document.querySelectorAll('#full-outline .outline-chapter').forEach(link => {
      const chId = link.dataset.chId || (link.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1] || '';
      const ed = getChapterEnBrief(chId);
      const pr = link.querySelector('.chapter-priority');
      if (pr) {
        rememberZhText(pr);
        const pMap = { '基础必修': 'Core', '岗位重点': 'Role Key', '专题深入': 'Deep-Dive' };
        pr.textContent = isEn ? (pMap[pr.dataset.zhText.trim()] || pr.dataset.zhText) : pr.dataset.zhText;
      }
      const tn = [...link.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
      if (tn && ed?.titleEn) {
        if (link.dataset.zhMainText === undefined) link.dataset.zhMainText = tn.textContent;
        const num = (link.dataset.zhMainText.match(/[A-Z0-9.]+/) || [''])[0];
        tn.textContent = isEn ? (' ' + (num ? num + ' ' : '') + ed.titleEn + ' →') : link.dataset.zhMainText;
      }
      const pSub = link.querySelector('.outline-plain-sub');
      if (pSub && ed?.subtitleEn) {
        rememberZhText(pSub);
        pSub.textContent = isEn ? ('💡 ' + ed.subtitleEn + (link.dataset.deepsim === '1' ? ' · ⚡ Dual-Layer Sandbox' : '')) : pSub.dataset.zhText;
      }
      const tPill = link.querySelector('.chapter-time-pill');
      if (tPill) { rememberZhText(tPill); const m = tPill.dataset.zhText.match(/(\d+)/); tPill.textContent = isEn && m ? (m[1] + ' min') : tPill.dataset.zhText; }
      const sPill = link.querySelector('.chapter-scene-pill');
      if (sPill) { rememberZhText(sPill); sPill.textContent = isEn ? sPill.dataset.zhText.replace('动画 ', '🎬 ') : sPill.dataset.zhText; }
      const stPill = link.querySelector('.chapter-status-pill');
      if (stPill) { rememberZhText(stPill); stPill.textContent = isEn ? (stPill.classList.contains('is-done') ? '✓ Read' : 'Reading') : stPill.dataset.zhText; }
    });
  } else if (pathClean.startsWith('/labs')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Hands-On Reproducible Verification Labs (202 Tasks)' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Zero-dependency Python scripts, SQLite/socket state machines, and cluster harnesses across Hardware, OS/Storage, AI Data, Cloud-Native, LLM Training/Serving, and Agent Runtimes.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Hands-On Verification Labs</span>' : bcEl.dataset.zhHtml; }
    const allTab = document.querySelector('.lab-track-nav a[href*="#labs-all"]');
    if (allTab) { rememberZhHTML(allTab); allTab.innerHTML = isEn ? allTab.dataset.zhHtml.replace('全部', 'All Labs') : allTab.dataset.zhHtml; }
    const shelf = document.querySelector('.labs-starter-shelf');
    if (shelf) {
      rememberZhHTML(shelf);
      if (isEn) {
        const cards = [...shelf.querySelectorAll('.starter-lab-card')];
        const stHead = shelf.querySelector('.starter-shelf-head strong'), stSub = shelf.querySelector('.starter-shelf-head span');
        if (stHead) stHead.textContent = 'Running Your First Lab? Start With These 3 Zero-Config Scripts';
        if (stSub) stSub.textContent = 'Requires only Python 3.9+ standard library — zero Docker, Kubernetes, or GPU drivers needed';
        const stEn = [
          ['Cloud · Zero-Dep Pick', 'CPU Time vs. Wall-Clock Wait Are Two Separate Ledgers', 'Contrast on-CPU accounting against off-CPU socket/lock stalls in 10 seconds.', 'Python 3.9+ Stdlib · 10s Run →'],
          ['AI · Zero-Dep Pick', 'Hand-Verify Causal Attention & Incremental KV Cache', 'Run exact causal masking and step-by-step KV reuse in pure Python with 0.0 numerical drift.', 'Python 3.9+ Stdlib · No GPU →'],
          ['Agent · Zero-Dep Pick', 'Why Two Retries Produce Exactly One Business Side-Effect', 'Simulate post-commit worker crashes and verify how idempotent op_id receipts prevent double writes.', 'Python 3.9+ / SQLite →']
        ];
        cards.forEach((c, idx) => {
          if (!stEn[idx]) return;
          const sm = c.querySelector('small'), st = c.querySelector('strong'), p = c.querySelector('p'), sp = c.querySelector('span');
          if (sm) sm.textContent = stEn[idx][0];
          if (st) st.textContent = stEn[idx][1];
          if (p) p.textContent = stEn[idx][2];
          if (sp) sp.textContent = stEn[idx][3];
        });
      } else {
        shelf.innerHTML = shelf.dataset.zhHtml;
      }
    }
    const labPillarStrip = document.querySelector('.lab-pillar-strip');
    if (labPillarStrip) {
      labPillarStrip.setAttribute('aria-label', isEn ? 'Filter verification labs by 6-Layer architecture' : '按六层系统架构筛选实验');
      labPillarStrip.querySelectorAll('[data-lab-pillar]').forEach(btn => {
        const pid = btn.dataset.labPillar;
        rememberZhText(btn);
        const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
        if (pid === 'all') btn.textContent = isEn ? ('🏛️ All 6 Layers' + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
        else if (infraPillarMetaEn[pid]) btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
      });
    }
    document.querySelectorAll('[data-lab-filter]').forEach(btn => {
      rememberZhText(btn);
      if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
      const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ["", ""])[1];
      const lMap = { all: 'All Tasks', stdlib: 'Zero-Dep Python Stdlib', local: 'Local Python / PyTorch', cluster: 'Docker / K8s / DB', handbook: 'Hardware Handbooks' };
      const lbl = lMap[btn.dataset.labFilter];
      if (lbl) btn.textContent = lbl + (cnt ? ' (' + cnt + ')' : '');
    });
    const lSearch = document.querySelector('.lab-search-input');
    if (lSearch) { if (!lSearch.dataset.zhPh) lSearch.dataset.zhPh = lSearch.placeholder || ''; lSearch.placeholder = isEn ? 'Search 202 labs by .py filename, chapter, or mechanism...' : lSearch.dataset.zhPh; }
    const lComp = document.querySelector('[data-lab-compact]');
    if (lComp) {
      rememberZhText(lComp);
      lComp.textContent = isEn ? (lComp.getAttribute('aria-pressed') === 'true' ? '📋 Detailed Cards' : '🗂️ Compact Grid') : lComp.dataset.zhText;
      lComp.title = isEn ? 'Toggle between compact 2-column directory and full lab cards' : '在紧凑两列目录与完整卡片之间切换';
    }
    const lTk = document.querySelector('.lab-filter-bar [data-open-toolkit]');
    if (lTk) { rememberZhText(lTk); lTk.textContent = isEn ? '🧮 Capacity Scale' : lTk.dataset.zhText; }
    const lGl = document.querySelector('.lab-filter-bar [data-open-glossary]');
    if (lGl) { rememberZhText(lGl); lGl.textContent = isEn ? 'Glossary (705)' : lGl.dataset.zhText; }
    document.querySelector('.lab-filter-bar')?._syncFilterStatusLang?.();
    const labIntro = document.getElementById('labs-all');
    if (labIntro) {
      rememberZhHTML(labIntro);
      labIntro.innerHTML = isEn
        ? '<p>Select a full-stack track below, read the chapter mechanism, run the deterministic reproducer script, and verify observed output against execution logs. Optional prerequisite tasks fill specific OS/SQL/math gaps on demand.</p><p>Every lab specifies what to observe, required runtime environment, and exact verification scope. Downloaded ZIP archives bundle standalone scripts—execute the exact filename listed under each task.</p>'
        : labIntro.dataset.zhHtml;
    }
    document.querySelectorAll('.lab-track-nav a').forEach(a => {
      rememberZhHTML(a);
      if (!isEn) { a.innerHTML = a.dataset.zhHtml; return; }
      const cnt = a.querySelector('span')?.outerHTML || '';
      const h = a.getAttribute('href') || '';
      if (h.includes('#labs-all')) a.innerHTML = 'All Labs ' + cnt;
      else if (h.includes('cloud')) a.innerHTML = '01-04 Systems &amp; Cloud ' + cnt;
      else if (h.includes('ai')) a.innerHTML = '05 LLM &amp; RL Systems ' + cnt;
      else if (h.includes('agent')) a.innerHTML = '06 Agent Systems ' + cnt;
    });
    document.querySelectorAll('.lab-track-section').forEach(sec => {
      const h2 = sec.querySelector(':scope > h2'), lead = sec.querySelector(':scope > .lab-track-lead');
      const sid = sec.id || '';
      if (h2) {
        rememberZhText(h2);
        if (isEn) {
          if (sid.includes('cloud')) h2.textContent = '01-04 Hardware, OS Kernel, Storage & Cloud-Native Labs';
          else if (sid.includes('ai')) h2.textContent = '05 GPU Kernels, Distributed Training, AI Data, Serving & RL Labs';
          else if (sid.includes('agent')) h2.textContent = '06 Agent Harnesses, Zero-Trust Gateways, Sandboxes & Eval Labs';
        } else h2.textContent = h2.dataset.zhText;
      }
      if (lead) {
        rememberZhText(lead);
        if (isEn) {
          if (sid.includes('cloud')) lead.textContent = 'Separate on-CPU work from off-CPU waits first, then verify WAL durability, consensus leases, container/MicroVM isolation, and multi-AZ recovery.';
          else if (sid.includes('ai')) lead.textContent = 'Derive exact tensor shapes, online softmax tiling, 16-psi memory ledgers, DDP/FSDP collectives, Paged KV serving, and GRPO rollouts.';
          else if (sid.includes('agent')) lead.textContent = 'Verify structured tool gateways, tenant ACL isolation, idempotency receipts across crashes, paired turn compaction, and Pass^k gates.';
        } else lead.textContent = lead.dataset.zhText;
      }
    });
    document.querySelectorAll('details.lab-optional > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Optional System Prerequisites: Virtual Memory, Concurrency, SQL & Caching' : sum.dataset.zhText;
    });
    {
      document.querySelectorAll('.lab-learning-unit').forEach((u, uIdx) => {
        const chLink = u.querySelector('a[href*="/article/"]');
        const chId = (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        const ordEl = u.querySelector('.lab-order');
        if (ordEl) {
          rememberZhText(ordEl);
          ordEl.textContent = isEn ? (ordEl.dataset.zhText.includes('选读') ? 'Opt' : ordEl.dataset.zhText) : ordEl.dataset.zhText;
        }
        u.querySelectorAll('.lab-unit-meta > span').forEach(sp => {
          if (sp.classList.contains('chapter-meta-badges')) {
            const sPill = sp.querySelector('.chapter-scene-pill');
            const stPill = sp.querySelector('.chapter-status-pill');
            if (sPill) { rememberZhText(sPill); sPill.textContent = isEn ? sPill.dataset.zhText.replace(/^动画\s*/, '🎬 ') : sPill.dataset.zhText; }
            if (stPill) {
              rememberZhText(stPill);
              if (!isEn) stPill.textContent = stPill.dataset.zhText;
              else stPill.textContent = (stPill.classList.contains('is-done') || stPill.dataset.zhText.includes('已读')) ? '✓ Chapter Read' : 'Chapter In Progress';
            }
            return;
          }
          rememberZhText(sp);
          if (!isEn) { sp.textContent = sp.dataset.zhText; return; }
          if (sp.classList.contains('lab-evidence-kind')) {
            const rawK = sp.dataset.zhText;
            if (rawK.includes('模型')) sp.textContent = 'Deterministic State Model';
            else if (rawK.includes('SQLite') || rawK.includes('InnoDB') || rawK.includes('MySQL') || rawK.includes('Postgres')) sp.textContent = 'Live Transactional DB & WAL Trace';
            else if (rawK.includes('Kubernetes') || rawK.includes('kind') || rawK.includes('容器') || rawK.includes('Docker')) sp.textContent = 'Live Container & K8s Reconcile';
            else if (rawK.includes('Metal') || rawK.includes('CUDA') || rawK.includes('MPS') || rawK.includes('Triton')) sp.textContent = 'Hardware Accelerator Kernel Probe';
            else if (rawK.includes('Gloo') || rawK.includes('DDP') || rawK.includes('FSDP') || rawK.includes('多进程')) sp.textContent = 'Multi-Process Collective Run';
            else if (rawK.includes('MCP') || rawK.includes('回执') || rawK.includes('HTTP')) sp.textContent = 'Live HTTP / MCP & Receipt Trace';
            else sp.textContent = 'Native Runtime Execution Trace';
            return;
          }
          sp.textContent = sp.dataset.zhText
            .replace('按需先修', 'Optional Prereq')
            .replace('状态与失败', 'State & Failure')
            .replace('综合验收', 'End-to-End Capstone')
            .replace('本机执行', 'Local Execution')
            .replace(/^本机\s+/, 'Local ')
            .replace('隔离容器', 'Container / K8s')
            .replace('基础机制', 'Core Mechanism')
            .replace('基础模型与 SQL', 'Core Model & SQL')
            .replace('目标环境手册', 'Cluster / GPU Runbook')
            .replace('端到端综合', 'End-to-End Capstone')
            .replace('原生算子与框架', 'Native Kernel & Runtime');
        });
        const h3 = u.querySelector('h3');
        const descP = u.querySelector('.lab-unit-body > p:not(.lab-environment):not(.lab-scope)');
        if (h3 && ed?.titleEn) {
          rememberZhText(h3);
          const taskNo = (h3.dataset.zhText.match(/^[A-Z0-9.-]+\s*/) || [''])[0];
          h3.textContent = isEn ? ('Lab ' + (taskNo || '#' + (uIdx + 1) + ' ') + ed.titleEn) : h3.dataset.zhText;
        }
        if (descP && ed?.subtitleEn) {
          rememberZhText(descP);
          descP.textContent = isEn ? ed.subtitleEn : descP.dataset.zhText;
        }
        const envP = u.querySelector('.lab-environment');
        if (envP) {
          rememberZhHTML(envP);
          if (isEn) {
            let envEn = envP.dataset.zhHtml
              .replace('>环境<', '>Environment<')
              .replace(/零外部依赖/g, 'Zero External Deps')
              .replace(/标准库复算/g, 'Stdlib Replay')
              .replace(/标准库/g, 'Zero-Dep Stdlib')
              .replace(/无需 GPU/g, 'No GPU Required')
              .replace(/双栈回环/g, 'Dual-Stack Loopback')
              .replace(/回环/g, 'Loopback')
              .replace(/本机 Unix 套接字/g, 'Local Unix Socket')
              .replace(/套接字/g, 'Socket')
              .replace(/已缓存/g, 'Cached')
              .replace(/固定镜像/g, 'Pinned Image')
              .replace(/镜像内/g, 'In-Image ')
              .replace(/固定提交的/g, 'Pinned-Commit')
              .replace(/固定源码/g, 'Pinned Source')
              .replace(/源码/g, 'Source')
              .replace(/需下载同站 ([^<]+) 实验包/g, 'Bundled $1 Lab ZIP')
              .replace(/固定 ([^<]+) 实验包/g, 'Pinned $1 Lab ZIP')
              .replace(/参考模式只需/g, 'Reference mode needs only')
              .replace(/原测量使用/g, 'Original benchmark on')
              .replace(/记录版本/g, 'Recorded ')
              .replace(/本次/g, 'Pinned ')
              .replace(/双精度/g, 'FP64')
              .replace(/编译器/g, 'Compiler')
              .replace(/实测/g, 'Verified')
              .replace(/本地/g, 'Local ')
              .replace(/本机/g, 'Local ')
              .replace(/文件/g, 'File')
              .replace(/两个加载进程/g, '2× DataLoader Workers')
              .replace(/两个\s*/g, '2× ')
              .replace(/两进程/g, '2-Process')
              .replace(/四进程/g, '4-Process')
              .replace(/规则另需/g, 'Rule check requires')
              .replace(/执行另需计算能力/g, 'Execution requires SM ')
              .replace(/执行需计算能力/g, 'Execution requires SM ')
              .replace(/兼容驱动/g, 'compatible driver')
              .replace(/目标为两台 Linux 与四张完整 GPU/g, 'Target: 2× Linux Hosts &amp; 4× Full GPUs')
              .replace(/按实验说明安装固定/g, 'Install pinned')
              .replace(/预算用/g, 'Budget uses ')
              .replace(/，分片需/g, '; sharding uses')
              .replace(/缓存需/g, 'Cache replay uses ')
              .replace(/工具链/g, 'Toolchain')
              .replace(/两台 GPU 机器 · 共同网络与匹配运行时/g, '2× GPU Hosts · Shared Fabric &amp; Matched Runtime')
              .replace(/官方/g, 'Official ')
              .replace(/子进程/g, 'Subprocess')
              .replace(/固定\s*Local\s*模型与运行时/g, 'Pinned Local Model &amp; Runtime')
              .replace(/需支持/g, 'with ')
              .replace(/（见 requirements）/g, ' (see requirements)')
              .replace(/公开复核/g, 'Public Replay:')
              .replace(/原实验\s*Local\s*/g, 'Original:')
              .replace(/真实 Kairo 版本、接口与独立测试环境/g, 'Live Kairo Version, API &amp; Isolated Testbed')
              .replace(/命令/g, 'CLI')
              .replace(/；/g, '; ')
              .replace(/\s*与\s*/g, ' &amp; ')
              .replace(/和/g, '&amp;')
              .replace(/或/g, 'or')
              .replace(/容器/g, 'Container')
              .replace(/目标环境/g, 'Target Cluster')
              .replace(/单节点/g, 'Single-Node')
              .replace(/多进程/g, 'Multi-Process')
              .replace(/引擎/g, ' Engine')
              .replace(/镜像/g, 'Image')
              .replace(/调度/g, 'Scheduler ')
              .replace(/实验包/g, 'Lab ZIP')
              .replace(/固定\s*/g, 'Pinned ')
              .replace(/\s*进程/g, ' Processes')
              .replace(/需\s+/g, 'requires ');
            envP.innerHTML = envEn;
          } else envP.innerHTML = envP.dataset.zhHtml;
        }
        u.querySelectorAll('details.lab-source-list span').forEach(sp => {
          rememberZhText(sp);
          if (!isEn) { sp.textContent = sp.dataset.zhText; return; }
          sp.textContent = sp.dataset.zhText.replace('目标环境待验', 'Target Env Runbook').replace('本机已验', 'Verified Locally');
        });
        const scopeP = u.querySelector('.lab-scope');
        if (scopeP) {
          rememberZhHTML(scopeP);
          if (isEn) {
            scopeP.innerHTML = '<strong>Verification Scope</strong> Deterministic execution trace, boundary invariants &amp; counterexample checks.';
          } else scopeP.innerHTML = scopeP.dataset.zhHtml;
        }
        u.querySelectorAll('.lab-unit-actions a').forEach(a => {
          rememberZhText(a);
          if (!isEn) { a.textContent = a.dataset.zhText; return; }
          if (a.hasAttribute('data-lab-mechanism')) a.textContent = 'Read Mechanism';
          else if (a.hasAttribute('data-lab-run')) a.textContent = 'Run with Chapter →';
          else if (a.hasAttribute('download')) a.textContent = 'Download Lab ZIP ↓';
          else if ((a.getAttribute('href') || '').includes('validation.json') || a.dataset.zhText.includes('记录')) a.textContent = 'Execution Log ↗';
          else if (a.classList.contains('lab-field-practice-return')) a.textContent = 'Concept Graph →';
        });
        const srcSum = u.querySelector('details.lab-source-list > summary');
        if (srcSum) {
          rememberZhText(srcSum);
          if (isEn) {
            const cnt = (srcSum.dataset.zhText.match(/（(\d+)）|\((\d+)\)/) || [])[1] || '';
            srcSum.textContent = 'View Source & Input Files' + (cnt ? ' (' + cnt + ')' : '');
          } else srcSum.textContent = srcSum.dataset.zhText;
        }
      });
      const labCatNote = document.querySelector('.lab-catalog-note');
      if (labCatNote) {
        rememberZhText(labCatNote);
        labCatNote.textContent = isEn
          ? 'Local execution records bind to pinned source commits and tool versions. Target cloud, multi-GPU, Kubernetes/CSI, and production cluster runbooks state required environments explicitly.'
          : labCatNote.dataset.zhText;
      }
      document.querySelectorAll('main.collection a[href*="/roadmap/"]').forEach(a => {
        if ((a.dataset.zhText || a.textContent || '').includes('回到系统学习路线')) {
          rememberZhText(a);
          a.textContent = isEn ? 'Back to 7 Role Roadmaps →' : a.dataset.zhText;
        }
      });
    }
  } else if (pathClean.startsWith('/roadmap')) {
    const roleSlug = pathClean.match(/^\/roadmap\/([a-z0-9-]+)\/?$/)?.[1] || '';
    const rSpec = roleSlug ? careerRoleEnSpecs[roleSlug] : null;
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? (rSpec ? rSpec.title : 'Role-Based Systems & AI Infrastructure Roadmaps') : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? (rSpec ? rSpec.desc : 'Structured role-focused tracks spanning Cloud & Kernel Systems, AI Data & 10k-GPU LLM/RL Training/Serving, and Production Agent Runtimes. Every track can be entered independently.') : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? (rSpec ? ('ROLE SPRINT ROADMAP · ' + rSpec.tag.toUpperCase()) : 'SEVEN ENGINEERING TRACKS · FULL-STACK SYSTEMS & AI INFRA') : eyeEl.dataset.zhText; }
    if (bcEl) {
      rememberZhHTML(bcEl);
      bcEl.innerHTML = isEn
        ? (rSpec
          ? ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <a href="' + hostedPath('/roadmap/?lang=en') + '">Roadmaps</a> / <span>' + escapeHTML(rSpec.label) + '</span>')
          : ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>7 Role-Based Learning Roadmaps</span>'))
        : bcEl.dataset.zhHtml;
    }
    const mb = document.querySelector('.roadmap-mythbuster');
    if (mb) {
      rememberZhHTML(mb);
      mb.innerHTML = isEn
        ? '<div><strong>Enter Any Track Independently</strong><span>No need to read Chapters 1-99 linearly before building</span></div><ul><li><b>Cloud &amp; Kernel Track</b> — Processes, virtual memory, eBPF, storage engines, Kubernetes &amp; multi-AZ SRE</li><li><b>AI &amp; RL Systems Track</b> — Jump straight from tokens &amp; matrices into FlashAttention, 3D sharding, KV serving &amp; GRPO</li><li><b>Agent Systems Track</b> — Build zero-trust tool gateways, microVM sandboxes &amp; durable harnesses without training GPUs first</li></ul>'
        : mb.dataset.zhHtml;
    }
    // Translate .role-sprint-banner & .rsb-pill across /roadmap/ and /roadmap/<role>/
    const rsb = document.querySelector('.role-sprint-banner');
    if (rsb) {
      const rBadge = rsb.querySelector('.rsb-head .dt-badge');
      const rStrong = rsb.querySelector('.rsb-head strong');
      const rAll = rsb.querySelector('.rsb-all');
      if (rBadge) { rememberZhText(rBadge); rBadge.textContent = isEn ? 'ROLE TRACK NAVIGATOR' : rBadge.dataset.zhText; }
      if (rStrong) { rememberZhText(rStrong); rStrong.textContent = isEn ? 'Jump Straight to Core Chapters Across 7 Engineering Specializations' : rStrong.dataset.zhText; }
      if (rAll) { rememberZhText(rAll); rAll.textContent = isEn ? 'All 7 Role Tracks' : rAll.dataset.zhText; }
      rsb.querySelectorAll('.rsb-pill').forEach(pill => {
        const pHref = pill.getAttribute('href') || '';
        const pSlug = pHref.match(/\/roadmap\/([a-z0-9-]+)\//)?.[1] || '';
        const pSpec = careerRoleEnSpecs[pSlug];
        if (!pSpec) return;
        const pB = pill.querySelector('b, strong') || pill.firstElementChild;
        const pSp = pill.querySelector('span:last-child, small');
        if (pB && pSp && pB !== pSp) {
          rememberZhText(pB); rememberZhText(pSp);
          pB.textContent = isEn ? pSpec.label : pB.dataset.zhText;
          pSp.textContent = isEn ? pSpec.tag : pSp.dataset.zhText;
        } else {
          rememberZhHTML(pill);
          pill.innerHTML = isEn ? ('<strong>' + escapeHTML(pSpec.label) + '</strong><span>' + escapeHTML(pSpec.tag) + '</span>') : pill.dataset.zhHtml;
        }
      });
      const rSprintStrong = rsb.querySelector('.rsb-info > strong');
      const rSprintSpan = rsb.querySelector('.rsb-info > span');
      const rSprintBtn = rsb.querySelector('.rsb-sprint a.btn:not([data-rsb-drill]):not([data-rsb-deck])');
      const rDrillBtn = rsb.querySelector('[data-rsb-drill]');
      const rDeckBtn = rsb.querySelector('[data-rsb-deck]');
      if (rSprintStrong) {
        rememberZhText(rSprintStrong);
        if (isEn) {
          const m = rSprintStrong.dataset.zhText.match(/(\d+)\s*\/\s*(\d+)\s*章（(\d+)%）/);
          rSprintStrong.textContent = m ? ('Role Mastery: ' + m[1] + ' / ' + m[2] + ' Core Chapters (' + m[3] + '%)') : rSprintStrong.dataset.zhText;
        } else rSprintStrong.textContent = rSprintStrong.dataset.zhText;
      }
      if (rSprintSpan) {
        rememberZhText(rSprintSpan);
        if (isEn) {
          const hm = rSprintSpan.dataset.zhText.match(/([0-9.]+)\s*小时/);
          rSprintSpan.textContent = hm ? ('Estimated ~' + hm[1] + ' hrs of focused reading remaining') : '🎉 All core chapters for this role completed — ready for verification labs!';
        } else rSprintSpan.textContent = rSprintSpan.dataset.zhText;
      }
      if (rSprintBtn) {
        rememberZhText(rSprintBtn);
        if (rSprintBtn.dataset.zhHref === undefined) rSprintBtn.dataset.zhHref = rSprintBtn.getAttribute('href') || '';
        if (isEn) {
          const chId = (rSprintBtn.dataset.zhHref || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
          const ed = getChapterEnBrief(chId);
          const isResume = rSprintBtn.dataset.zhText.includes('继续');
          rSprintBtn.textContent = '🚀 ' + (isResume ? 'Continue Next: ' : 'Start Chapter 1: ') + (ed?.dirTitleEn || ed?.titleEn || chId || 'Open') + ' →';
          if (rSprintBtn.dataset.zhHref && !rSprintBtn.dataset.zhHref.includes('lang=en')) {
            rSprintBtn.setAttribute('href', rSprintBtn.dataset.zhHref + (rSprintBtn.dataset.zhHref.includes('?') ? '&' : '?') + 'lang=en');
          }
        } else {
          rSprintBtn.textContent = rSprintBtn.dataset.zhText;
          if (rSprintBtn.dataset.zhHref) rSprintBtn.setAttribute('href', rSprintBtn.dataset.zhHref);
        }
      }
      if (rDrillBtn) {
        rememberZhText(rDrillBtn);
        if (rDrillBtn.dataset.zhHref === undefined) rDrillBtn.dataset.zhHref = rDrillBtn.getAttribute('href') || '';
        const qCnt = rDrillBtn.dataset.rsbQcnt || '';
        rDrillBtn.textContent = isEn ? ('🃏 Drill All ' + (qCnt ? qCnt + ' ' : '') + 'Role Q&As ↗') : rDrillBtn.dataset.zhText;
        rDrillBtn.setAttribute('href', isEn ? (rDrillBtn.dataset.zhHref + (rDrillBtn.dataset.zhHref.includes('?') ? '&lang=en' : '?lang=en')) : rDrillBtn.dataset.zhHref);
      }
      if (rDeckBtn) {
        rememberZhText(rDeckBtn);
        if (rDeckBtn.dataset.zhHref === undefined) rDeckBtn.dataset.zhHref = rDeckBtn.getAttribute('href') || '';
        rDeckBtn.textContent = isEn ? '⚡ Blind Flashcard Deck ↗' : rDeckBtn.dataset.zhText;
        rDeckBtn.setAttribute('href', isEn ? (rDeckBtn.dataset.zhHref + (rDeckBtn.dataset.zhHref.includes('?') ? '&lang=en' : '?lang=en')) : rDeckBtn.dataset.zhHref);
      }
    }
    document.querySelectorAll('.route-selector a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const h = a.getAttribute('href') || '';
      if (h.includes('cloud')) a.textContent = 'Cloud & Kernel Track ↓';
      else if (h.includes('ai')) a.textContent = 'AI & RL Systems Track ↓';
      else if (h.includes('agent')) a.textContent = 'Agent Systems Track ↓';
    });
    document.querySelectorAll('.route-block > .route-title h2').forEach(h2 => {
      rememberZhText(h2);
      if (!isEn) { h2.textContent = h2.dataset.zhText; return; }
      const t = h2.dataset.zhText.trim();
      if (t === 'Cloud Infra') h2.textContent = 'Cloud, Kernel & Storage Infrastructure';
      else if (t === 'AI Infra') h2.textContent = 'LLM Training, GPU Kernels & Serving Systems';
      else if (t === 'Agent Infra') h2.textContent = 'Agent Runtime, Sandboxes & Evaluation';
    });
    document.querySelectorAll('.learning-goal-label').forEach(lbl => {
      rememberZhText(lbl);
      lbl.textContent = isEn ? 'Role Focus' : lbl.dataset.zhText;
    });
    document.querySelectorAll('details.complete-course > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Complete Track Curriculum, Concept Graph & Stage Milestones (Click to Expand)' : sum.dataset.zhText;
      if (!roleSlug && sum.parentElement) {
        if (isEn) {
          if (sum.parentElement.open) sum.parentElement.dataset.wasOpenZh = '1';
          sum.parentElement.open = false;
        } else if (sum.parentElement.dataset.wasOpenZh === '1') {
          sum.parentElement.open = true;
        }
      }
    });
    const goalEvNote = document.querySelector('#learning-goal .evidence-note');
    if (goalEvNote) {
      rememberZhText(goalEvNote);
      if (isEn) {
        const cnt = (goalEvNote.dataset.zhText.match(/\d+/) || [''])[0];
        goalEvNote.textContent = (cnt ? cnt + ' Core Chapters — ' : '') + 'Complete Foundation chapters first as needed, then focus on Role Priority chapters.';
      } else goalEvNote.textContent = goalEvNote.dataset.zhText;
    }
    document.querySelectorAll('#learning-goal a small').forEach(sm => {
      rememberZhText(sm);
      if (!isEn) { sm.textContent = sm.dataset.zhText; return; }
      sm.textContent = sm.dataset.zhText
        .replace('先修基础', 'Foundation')
        .replace('岗位重点', 'Role Priority')
        .replace('拓展进阶', 'Advanced');
    });
    const goalH2 = document.querySelector('#learning-goal h2');
    if (goalH2 && rSpec) {
      rememberZhText(goalH2);
      goalH2.textContent = isEn ? (rSpec.label + ' — Core Spine & Verification Gates') : goalH2.dataset.zhText;
    }
    const goalLeadP = document.querySelector('#learning-goal > p');
    if (goalLeadP && rSpec) {
      rememberZhText(goalLeadP);
      goalLeadP.textContent = isEn ? rSpec.desc : goalLeadP.dataset.zhText;
    }
    document.querySelectorAll('#learning-goal nav.goal-actions > a').forEach((a, idx) => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      if (idx === 0) a.textContent = 'Start Chapter 1 →';
      else if ((a.getAttribute('href') || '').includes('#goal-gate')) a.textContent = 'View Verification Gates ↓';
      else a.textContent = 'Hands-On Labs →';
    });
    document.querySelectorAll('details.goal-practice > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Hands-On Diagnostic Scenario & Pre-Flight Check (Click to Expand)' : sum.dataset.zhText;
    });
    const gateSec = document.getElementById('goal-gate');
    if (gateSec) {
      const gH3 = gateSec.querySelector(':scope > h3, :scope > h2');
      const gLead = gateSec.querySelector(':scope > p');
      if (gH3) { rememberZhText(gH3); gH3.textContent = isEn ? 'Role Readiness & Reproducible Verification Gates' : gH3.dataset.zhText; }
      if (gLead) { rememberZhText(gLead); gLead.textContent = isEn ? 'Complete these deterministic verification tasks to prove production-grade mastery across normal execution, boundary sizing, and failure recovery:' : gLead.dataset.zhText; }
      gateSec.querySelectorAll('.goal-gate-checks > li').forEach((li, gIdx) => {
        const chLink = li.querySelector('a[href*="/article/"]');
        const chId = (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const eb = getChapterEnBrief(chId);
        const h4 = li.querySelector('h4'), p = li.querySelector(':scope > p'), moreSum = li.querySelector('details.goal-gate-more > summary');
        if (h4 && eb?.dirTitleEn) { rememberZhText(h4); h4.textContent = isEn ? ('Gate 0' + (gIdx + 1) + ' · Verify ' + eb.dirTitleEn) : h4.dataset.zhText; }
        if (p && eb?.subtitleEn) { rememberZhText(p); p.textContent = isEn ? eb.subtitleEn : p.dataset.zhText; }
        if (moreSum) {
          rememberZhText(moreSum);
          const cnt = (moreSum.dataset.zhText.match(/\d+/) || [''])[0];
          moreSum.textContent = isEn ? ('Additional Verification Runs' + (cnt ? ' (' + cnt + ')' : '')) : moreSum.dataset.zhText;
        }
        li.querySelectorAll('a').forEach(a => {
          const ah = a.getAttribute('href') || '';
          if (ah.includes('/labs/')) { rememberZhText(a); a.textContent = isEn ? 'Open Lab Record →' : a.dataset.zhText; }
          else if (ah.includes('/article/')) {
            const lCh = ah.match(/\/article\/([a-z0-9-]+)\//)?.[1];
            const leb = getChapterEnBrief(lCh);
            if (leb?.dirTitleEn) { rememberZhText(a); a.textContent = isEn ? ('Run: ' + leb.dirTitleEn + ' →') : a.dataset.zhText; }
          }
        });
      });
    }
    document.querySelectorAll('.stage-jump-rail .stage-jump-chip').forEach((chip, sIdx) => {
      const sp = chip.querySelector('span'), sm = chip.querySelector('small');
      if (sp) { rememberZhText(sp); sp.textContent = isEn ? ('Stage 0' + (sIdx + 1)) : sp.dataset.zhText; }
      if (sm) {
        rememberZhText(sm);
        const nums = sm.dataset.zhText.match(/\d+/g) || [];
        if (nums.length >= 2) sm.textContent = isEn ? (nums[0] + ' Ch · ~' + nums[1] + ' min') : sm.dataset.zhText;
      }
    });
    const roleHrefMap = {
      'cloud-platform': 'Cloud Platform & K8s',
      'cloud-sre': 'SRE & Production Resilience',
      'ai-training': 'Distributed LLM & RL Training',
      'ai-inference': 'High-Throughput LLM Serving',
      'ai-operators': 'GPU Kernels & Profiling',
      'agent-platform': 'Agent Runtime & Sandbox Infra',
      'agent-app': 'Production Agent Applications'
    };
    document.querySelectorAll('.learning-goal-options a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const href = a.getAttribute('href') || '';
      const slug = Object.keys(roleHrefMap).find(k => href.includes('/roadmap/' + k + '/'));
      a.textContent = slug ? roleHrefMap[slug] : 'Complete Track';
    });
    {
      document.querySelectorAll('.roadmap-step a[id^="route-chapter-"], #learning-goal a[id^="goal-chapter-"]').forEach(a => {
        const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        if (!ed) return;
        const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        const spTitle = !tn ? a.querySelector(':scope > span:not(.chapter-meta-badges):not(.roadmap-plain-sub)') : null;
        const pSub = a.querySelector('.roadmap-plain-sub');
        if (tn && ed.titleEn) {
          if (a.dataset.zhLeadText === undefined) a.dataset.zhLeadText = tn.textContent;
          const num = (a.dataset.zhLeadText.match(/^[A-Z0-9.]+/) || [''])[0];
          tn.textContent = isEn ? ((num ? num + ' ' : '') + ed.titleEn + ' ↗ ') : a.dataset.zhLeadText;
        } else if (spTitle && ed.titleEn) {
          rememberZhText(spTitle);
          const num = (spTitle.dataset.zhText.match(/^[A-Z0-9.]+/) || [''])[0];
          spTitle.textContent = isEn ? ((num ? num + ' ' : '') + ed.titleEn) : spTitle.dataset.zhText;
        }
        if (pSub && ed.subtitleEn) {
          rememberZhText(pSub);
          pSub.textContent = isEn ? ('💡 ' + ed.subtitleEn) : pSub.dataset.zhText;
        }
      });
    }
  } else if (pathClean.startsWith('/interview')) {
    const unitSlug = pathClean.match(/^\/interview\/([a-z0-9-]+)\/?$/)?.[1] || '';
    const wSpec = unitSlug ? interviewWorkshopEnSpecs[unitSlug] : null;
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const eyeEl = document.querySelector('main.collection > .eyebrow');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? (wSpec ? wSpec.title : 'System Design & Infrastructure Interview Prep (402 Q&As)') : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? (wSpec ? wSpec.desc : 'Practice Principal-level architectural trade-offs across all 105 canonical chapters using the Conclusion -> Mechanism -> Back-of-Envelope Math -> Production Guardrail framework.') : descEl.dataset.zhText; }
    if (eyeEl) { rememberZhText(eyeEl); eyeEl.textContent = isEn ? (wSpec ? wSpec.eyebrow : 'INTERVIEW HUB · 402 PRINCIPAL SYSTEM DESIGN & INFRA Q&AS') : eyeEl.dataset.zhText; }
    if (bcEl) {
      rememberZhHTML(bcEl);
      bcEl.innerHTML = isEn
        ? (wSpec
          ? ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <a href="' + hostedPath('/interview/?lang=en') + '">Interview Hub</a> / <span>' + escapeHTML(wSpec.bc) + '</span>')
          : ('<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>System Design &amp; Infra Interview Hub</span>'))
        : bcEl.dataset.zhHtml;
    }
    // Translate .workshop-nav tabs across all /interview/* pages
    const wNavMap = {
      '/interview/': 'Interview Hub',
      '/interview/plan/': 'Prep Sequence',
      '/interview/companies/': 'Role Rubrics',
      '/interview/experiences/': '35 Debriefs',
      '/interview/cloud/': 'Cloud Depth',
      '/interview/coding/': 'Live Coding',
      '/interview/database/': 'Database',
      '/interview/design/': 'System Design'
    };
    document.querySelectorAll('.workshop-nav a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const cleanH = (a.getAttribute('href') || '').split('?')[0].replace(/^\/infra-guide(?=\/)/, '');
      if (wNavMap[cleanH]) a.textContent = wNavMap[cleanH];
    });
    // Translate .workshop-plain-guide & .workshop-coach-bar on /interview/<unit>/ sub-routes
    if (wSpec) {
      const wpg = document.querySelector('.workshop-plain-guide');
      if (wpg) {
        const bEl = wpg.querySelector('.dt-badge'), stEl = wpg.querySelector('.wpg-head strong'), pEl = wpg.querySelector(':scope > p'), tipB = wpg.querySelector('.wpg-tip > b'), tipSp = wpg.querySelector('.wpg-tip > span');
        if (bEl) { rememberZhText(bEl); bEl.textContent = isEn ? 'PLAIN-ENGLISH PREP GUIDE' : bEl.dataset.zhText; }
        if (stEl) { rememberZhText(stEl); stEl.textContent = isEn ? ('🧭 ' + wSpec.guideHeadline) : stEl.dataset.zhText; }
        if (pEl) { rememberZhText(pEl); pEl.textContent = isEn ? wSpec.guideBody : pEl.dataset.zhText; }
        if (tipB) { rememberZhText(tipB); tipB.textContent = isEn ? '💡 Interviewer Bonus Rule: ' : tipB.dataset.zhText; }
        if (tipSp) { rememberZhText(tipSp); tipSp.textContent = isEn ? wSpec.guideTip : tipSp.dataset.zhText; }
      }
      const wcBar = document.querySelector('.workshop-coach-bar');
      if (wcBar) {
        const wcBadge = wcBar.querySelector('.wc-badge'), wcTog = wcBar.querySelector('[data-wc-toggle]'), wcRes = wcBar.querySelector('[data-wc-reset]');
        const wcExp = wcBar.querySelector('[data-wc-expand]'), wcTk = wcBar.querySelector('[data-wc-toolkit]'), wcGl = wcBar.querySelector('[data-wc-glossary]');
        const wcRubSpan = wcBar.querySelector('.wc-rubric > span');
        const wcSteps = wcBar.querySelectorAll('[data-wc-step]');
        if (wcBadge) { rememberZhText(wcBadge); wcBadge.textContent = isEn ? 'Mock Interview Desk' : wcBadge.dataset.zhText; }
        if (wcTog) {
          rememberZhText(wcTog);
          if (isEn) {
            const t = wcTog.textContent;
            if (t.includes('暂停')) wcTog.textContent = '⏸ Pause Timer';
            else if (t.includes('继续')) wcTog.textContent = '▶ Resume Timer';
            else if (t.includes('时间到')) wcTog.textContent = '⏰ Time Up';
            else if (!t.includes('Timer') && !t.includes('Drill')) wcTog.textContent = '▶ Start 15-Min Timed Drill';
          } else wcTog.textContent = wcTog.dataset.zhText;
        }
        if (wcRes) { rememberZhText(wcRes); wcRes.textContent = isEn ? '↺ Reset' : wcRes.dataset.zhText; }
        if (wcExp) { rememberZhText(wcExp); wcExp.textContent = isEn ? (wcExp.textContent.includes('收起') || wcExp.textContent.includes('Collapse') ? 'Collapse Reference Derivations' : 'Expand Reference Derivations') : wcExp.dataset.zhText; }
        if (wcTk) { rememberZhText(wcTk); wcTk.textContent = isEn ? '🧮 Capacity Scale' : wcTk.dataset.zhText; }
        if (wcGl) { rememberZhText(wcGl); wcGl.textContent = isEn ? 'Glossary (705)' : wcGl.dataset.zhText; }
        if (wcRubSpan) { rememberZhText(wcRubSpan); wcRubSpan.textContent = isEn ? '4-Step Spoken Self-Check:' : wcRubSpan.dataset.zhText; }
        const stepEnLabels = ['① State Quantitative Conclusion', '② Split Data vs. Control Plane', '③ Back-of-Envelope Boundary Math', '④ Failure Degradation & Guardrail'];
        wcSteps.forEach((st, idx) => {
          if (!stepEnLabels[idx]) return;
          rememberZhText(st);
          st.textContent = isEn ? stepEnLabels[idx] : st.dataset.zhText;
        });
      }
      // Inject clean English Workshop Executive Walkthrough & fold all Chinese workshop reference sections cleanly
      const mainCol = document.querySelector('main.collection');
      if (mainCol && Array.isArray(wSpec.cards)) {
        const deckAnchor = document.querySelector('.workshop-coach-bar') || document.querySelector('.workshop-plain-guide') || document.querySelector('.workshop-nav');
        let enDeck = mainCol.querySelector(':scope > .en-workshop-exec-deck');
        let zhFold = mainCol.querySelector(':scope > details.en-zh-workshop-fold');
        if (isEn) {
          if (!enDeck) {
            enDeck = document.createElement('section');
            enDeck.className = 'en-workshop-exec-deck';
            enDeck.innerHTML =
              '<div class="ewed-head"><span class="ewed-kicker">ENGLISH MOCK WORKSHOP BRIEFING · KEY MECHANISMS &amp; SCORING ANCHORS</span><strong>Practice Out Loud with the 15-Minute Timer Above, Then Verify Against the Reference Traces Below</strong></div>' +
              '<div class="ewed-grid">' + wSpec.cards.map(([ct, cb]) =>
                '<article class="ewed-card"><h3>' + escapeHTML(ct) + '</h3><p>' + escapeHTML(cb) + '</p></article>'
              ).join('') + '</div>' +
              (wSpec.promptCode ? '<div class="code-block" style="margin:0.85rem 0 0"><div class="code-head"><span>Reference Prompt &amp; Verification Listing</span><button type="button" data-copy-code>Copy</button></div><pre class="ewed-code"><code>' + escapeHTML(wSpec.promptCode) + '</code></pre></div>' : '');
          }
          if (deckAnchor && enDeck.previousElementSibling !== deckAnchor) deckAnchor.after(enDeck);
          if (!zhFold) {
            zhFold = document.createElement('details');
            zhFold.className = 'en-zh-workshop-fold';
            zhFold.open = false;
            const sum = document.createElement('summary');
            sum.innerHTML = '<span>📖 <b>Expand Verbatim Reference Derivations, SQL/Python Listings &amp; Step-by-Step Rubric</b></span><em>Toggle Reference ▾</em>';
            const inner = document.createElement('div');
            inner.className = 'en-zh-workshop-inner';
            zhFold.appendChild(sum);
            zhFold.appendChild(inner);
            const retLinks = mainCol.querySelector(':scope > .workshop-return, :scope > p.path-links');
            if (retLinks) mainCol.insertBefore(zhFold, retLinks);
            else mainCol.appendChild(zhFold);
          }
          const inner = zhFold.querySelector('.en-zh-workshop-inner');
          const keepSel = '.breadcrumb, .eyebrow, h1, p.description, .learning-workbench, .workshop-nav, .workshop-plain-guide, .workshop-coach-bar, .en-workshop-exec-deck, details.en-zh-workshop-fold, .workshop-return, p.path-links';
          [...mainCol.children].forEach(ch => {
            if (!ch.matches(keepSel) && inner) inner.appendChild(ch);
          });
        } else {
          if (enDeck) enDeck.remove();
          if (zhFold) {
            const inner = zhFold.querySelector('.en-zh-workshop-inner');
            if (inner) { while (inner.firstChild) mainCol.insertBefore(inner.firstChild, zhFold); }
            zhFold.remove();
          }
        }
      }
      document.querySelectorAll('main.collection > p.path-links a, main.collection > .workshop-return a').forEach(a => {
        rememberZhText(a);
        if (!a.dataset.zhHref) a.dataset.zhHref = a.getAttribute('href') || '';
        if (!isEn) {
          a.textContent = a.dataset.zhText;
          if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
          return;
        }
        const zt = a.dataset.zhText.trim();
        if (zt.includes('学习顺序')) a.textContent = '6-Step Prep Sequence →';
        else if (zt.includes('面试总览')) a.textContent = '← Back to 402-Q Interview Hub';
        else if (zt.includes('实验') || zt.includes('验证范围')) a.textContent = 'Cloud Verification Labs & ZIPs →';
        else if (zt.includes('系统知识') || zt.includes('Cloud')) a.textContent = 'Read Cloud & Kernel Track →';
        else if (zt.includes('课程') || zt.includes('文档')) a.textContent = 'Curated Papers, Specs & Studio →';
        else if (zt.includes('岗位')) a.textContent = 'Role & Company Rubrics →';
        else if (zt.includes('面经')) a.textContent = '35 Interview Debriefs →';
        else if (zt.includes('编码')) a.textContent = 'Live Systems Coding Drill →';
        else if (zt.includes('数据库')) a.textContent = 'Database Diagnostics Drill →';
        else if (zt.includes('设计')) a.textContent = '3-AZ System Design Drill →';
        const rawH = a.dataset.zhHref;
        if (rawH && !rawH.includes('lang=en')) {
          const [bH, hH] = rawH.split('#');
          a.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
        }
      });
    }
    const ctrlH2 = document.querySelector('.interview-intro > strong, .interview-controls h2');
    const ctrlP = document.querySelector('.interview-intro > p:not(#interview-progress), .interview-controls > p:not(#interview-progress)');
    if (ctrlH2) { rememberZhText(ctrlH2); ctrlH2.textContent = isEn ? 'How to Run a 2-Minute Mock Interview Loop' : ctrlH2.dataset.zhText; }
    if (ctrlP) { rememberZhText(ctrlP); ctrlP.textContent = isEn ? 'Pitch your architecture out loud in 60-120 seconds before revealing the reference framework; then test yourself against the interviewer follow-up trap.' : ctrlP.dataset.zhText; }
    const allFilterBtn = document.querySelector('[data-interview-filter="all"]');
    const ivTot = document.querySelectorAll('.interview-card, .interview-bank-card').length || 402;
    if (allFilterBtn) { rememberZhText(allFilterBtn); allFilterBtn.textContent = isEn ? ('All ' + ivTot + ' Q&As') : allFilterBtn.dataset.zhText; }
    const ivPillarStrip = document.querySelector('.interview-pillar-strip');
    if (ivPillarStrip) {
      ivPillarStrip.setAttribute('aria-label', isEn ? 'Filter interview Q&As by 6-Layer architecture' : '按六层系统架构筛选面试题');
      ivPillarStrip.querySelectorAll('[data-interview-pillar]').forEach(btn => {
        const pid = btn.dataset.interviewPillar;
        rememberZhText(btn);
        const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
        if (pid === 'all') btn.textContent = isEn ? ('🏛️ All 6 Layers' + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
        else if (infraPillarMetaEn[pid]) btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
      });
    }
    const ivRoleStrip = document.querySelector('.interview-role-strip');
    if (ivRoleStrip) {
      ivRoleStrip.setAttribute('aria-label', isEn ? 'Filter interview Q&As by 7 target engineering roles' : '按七大目标工程岗位筛选面试真题');
      ivRoleStrip.querySelectorAll('[data-interview-role]').forEach(btn => {
        const rid = btn.dataset.interviewRole;
        rememberZhText(btn);
        const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
        if (rid === 'all') btn.textContent = isEn ? ('🎯 All 7 Roles' + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
        else if (careerRoleEnSpecs[rid]) btn.textContent = isEn ? (careerRoleEnSpecs[rid].label + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
      });
    }
    const rndBtn = document.querySelector('[data-interview-random]');
    if (rndBtn) {
      rememberZhText(rndBtn);
      rndBtn.textContent = isEn ? '🎲 Random Mock Q&A' : rndBtn.dataset.zhText;
      rndBtn.title = isEn ? 'Shortcut: R' : '快捷键：R';
    }
    const unBtn = document.querySelector('[data-interview-unmastered]');
    if (unBtn) { rememberZhText(unBtn); unBtn.textContent = isEn ? 'Unmastered Only' : unBtn.dataset.zhText; }
    const glBtn = document.querySelector('.interview-flashcard-tools [data-open-glossary]');
    if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? 'Plain-English Glossary' : glBtn.dataset.zhText; }
    const progEl = document.getElementById('interview-progress');
    if (progEl) {
      rememberZhText(progEl);
      const cnt = [...document.querySelectorAll('[data-check^="interview:"]')].filter(i => i.checked).length;
      const tot = ivTot;
      progEl.textContent = isEn
        ? ('Self-assessed ' + cnt + ' / ' + tot + ' mastered (12 Core Pillars + ' + Math.max(0, tot - 12) + ' Principal Deep-Dives) · Saved locally')
        : progEl.dataset.zhText;
    }
    const igfSum = document.querySelector('details.interview-guide-fold > summary');
    if (igfSum) {
      rememberZhHTML(igfSum);
      igfSum.innerHTML = isEn
        ? '<span>🧭 <b>New to Infra System Design Interviews?</b> Expand the 6-Step Prep Plan, Big-Tech Role Rubrics &amp; Timed Mock Workshops</span><em>Expand Guide ▾</em>'
        : igfSum.dataset.zhHtml;
    }
    const colSumMap = {
      '面试覆盖对照 · 按岗位看本站能练什么': 'Role Coverage Matrix · Map Target Job Rubrics to InfraAtlas Modules',
      '做一轮模拟面试 · 编码、设计、项目各一题': 'Run a Full Mock Loop · Systems Coding, Architecture Design & Project Deep-Dive',
      '核对实现、复杂度和边界': 'Verify Implementation, Complexity & Failure Edge Cases',
      '核对约束与追问': 'Verify Architectural Constraints & Follow-Up Probes',
      '核对回答是否经得起追问': 'Verify Depth Against Principal Follow-Up Questions',
      '对照关键关系与判断依据': 'Verify Core Subsystem Trade-Offs & Decision Criteria'
    };
    document.querySelectorAll('main.collection details > summary').forEach(sum => {
      const base = (sum.dataset.zhText || sum.textContent || '').trim();
      if (colSumMap[base]) {
        rememberZhText(sum);
        sum.textContent = isEn ? colSumMap[base] : sum.dataset.zhText;
      }
    });
    const sInp = document.querySelector('[data-interview-search]');
    if (sInp) {
      if (!sInp.dataset.zhPh) sInp.dataset.zhPh = sInp.getAttribute('placeholder') || '';
      sInp.setAttribute('placeholder', isEn ? ('Search all ' + ivTot + ' Q&As by keyword (e.g. KV Cache, MLA, CPO, GetPage@LSN, GRPO, BROWSER_HOST_FACTS)...') : sInp.dataset.zhPh);
    }
    const fcBtn = document.querySelector('[data-interview-flashcard]');
    if (fcBtn) { rememberZhText(fcBtn); fcBtn.textContent = isEn ? ('🃏 Start Blind Flashcard Drill (' + ivTot + ' Q&As)') : fcBtn.dataset.zhText; }
    const exBtn = document.querySelector('[data-interview-expand]');
    if (exBtn) {
      rememberZhText(exBtn);
      if (isEn) {
        exBtn.textContent = exBtn.dataset.enMasked === '1' ? '👁️ Reveal All Reference Answers' : '👁️ Mask Answers for Blind Self-Test';
      } else {
        exBtn.dataset.enMasked = '0';
        exBtn.textContent = exBtn.dataset.zhText;
        document.querySelectorAll('.interview-card .interview-core-lead, .interview-bank-card .ibc-en-pitch-panel').forEach(el => {
          el.style.filter = ''; el.style.cursor = ''; el.title = ''; el.dataset.enMasked = '0';
        });
      }
    }
    document.querySelectorAll('.interview-bank-subhead').forEach(sh => {
      rememberZhHTML(sh);
      sh.innerHTML = isEn
        ? '<span class="ibc-badge">🔥 Principal &amp; Staff System Design Deep-Dive Bank</span><span>60s Spoken English Pitch, Back-of-Envelope Numbers &amp; Follow-Up Trap Defense</span>'
        : sh.dataset.zhHtml;
    });
    const ivNote = document.querySelector('main.collection > .track-note');
    if (ivNote) {
      rememberZhHTML(ivNote);
      ivNote.innerHTML = isEn
        ? '<b>Unfamiliar with a Term? Anchor It on the Six-Layer System Map</b><p>Locate its subsystem boundary and physical bottleneck first before diving into implementation details. When unsure of a vendor-specific internal, state the observable telemetry you would inspect rather than guessing buzzwords.</p><a href="' + hostedPath('/outline/?lang=en') + '">Open 105-Chapter Syllabus →</a>'
        : ivNote.dataset.zhHtml;
    }
    document.querySelectorAll('.interview-card, .interview-bank-card').forEach(card => {
      const lbl = card.querySelector('.interview-bottom > label');
      if (lbl) {
        const tn = [...lbl.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        if (tn) {
          if (lbl.dataset.zhLabel === undefined) lbl.dataset.zhLabel = tn.textContent;
          tn.textContent = isEn ? ' I can defend this & handle follow-ups' : lbl.dataset.zhLabel;
        }
      }
      card.querySelectorAll('.interview-links a').forEach(a => {
        rememberZhText(a);
        if (a.dataset.zhHref === undefined) a.dataset.zhHref = a.getAttribute('href') || '';
        if (!isEn) {
          a.textContent = a.dataset.zhText;
          if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
          return;
        }
        const h = a.dataset.zhHref;
        if (h && !h.includes('lang=en')) {
          const [bH, hH] = h.split('#');
          a.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
        }
        if (h.includes('/courses/')) {
          const sc = (a.dataset.zhText.match(/\(([A-Z0-9]+)\)/) || ['', ''])[1];
          a.textContent = '🎬 Studio' + (sc ? ' (' + sc + ')' : '') + ' ↗';
        } else if (h.includes('/article/')) {
          const num = (a.dataset.zhText.match(/\(([A-Z0-9.]+)\)/) || ['', ''])[1];
          a.textContent = '📖 Deep-Dive Chapter' + (num ? ' (' + num + ')' : '') + ' →';
        } else if (h.includes('/interview/')) {
          a.textContent = '🧪 Mock Workshop →';
        } else if (h.includes('/labs/')) {
          a.textContent = '🔬 Verification Lab →';
        }
      });
      const deckPanel = document.querySelector('.flashcard-deck-panel');
      if (deckPanel && !deckPanel.hidden) deckPanel._rerenderDeck?.();
    });
    if (typeof infraEnglishEditions === 'object' && infraEnglishEditions) {
      const chBankOcc = new Map();
      document.querySelectorAll('.interview-card, .interview-bank-card').forEach(card => {
        const isCore = card.classList.contains('interview-card');
        const chLink = card.querySelector('a[href*="/article/"]');
        const chId = card.dataset.bankArticle || (chLink?.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = chId ? infraEnglishEditions[chId] : null;
        if (!ed || !ed.interviewPitchEn) return;
        const occ = isCore ? 0 : ((chBankOcc.get(chId) || 0) + 1);
        if (!isCore) chBankOcc.set(chId, occ);
        const h3 = card.querySelector('h3');
        const secTitles = Array.isArray(ed.sectionTitlesEn) ? ed.sectionTitlesEn : [];
        const secTks = Array.isArray(ed.sectionTakeawaysEn) ? ed.sectionTakeawaysEn : [];
        const secsEn = Array.isArray(ed.sectionsEn) ? ed.sectionsEn : [];
        const secIdx = secTitles.length ? ((occ - 1 + secTitles.length) % secTitles.length) : 0;
        const qEn = card.dataset.enQ || ((occ <= 1 && ed.interviewPitchEn.questionEn)
          ? ed.interviewPitchEn.questionEn
          : ('System Design Follow-Up (' + (ed.dirTitleEn || chId) + ' · ' + (secTitles[secIdx] || 'Mechanism') + '): How do you size, diagnose, and guard this boundary in production?'));
        const spokenPitch = card.dataset.enPitch || ((occ <= 1 || !secsEn[secIdx])
          ? (ed.interviewPitchEn.pitchEn || ed.summaryEn || '')
          : ((secsEn[secIdx].gistEn ? secsEn[secIdx].gistEn + ' ' : '') + ((secsEn[secIdx].parasEn && secsEn[secIdx].parasEn[1]) || secTks[secIdx] || ed.interviewPitchEn.pitchEn || '')));
        const trapDefense = card.dataset.enPitfalls || ((occ <= 1 || !secsEn[secIdx])
          ? (ed.interviewPitchEn.pitfallsEn || secTks[secTks.length - 1] || '')
          : (((secsEn[secIdx].parasEn && secsEn[secIdx].parasEn[2]) || secTks[secIdx] || ed.interviewPitchEn.pitfallsEn || '')));

        if (h3 && qEn) { rememberZhText(h3); h3.textContent = isEn ? qEn : h3.dataset.zhText; }
        if (isCore) {
          const lead = card.querySelector('.interview-core-lead');
          if (lead && spokenPitch) {
            rememberZhHTML(lead);
            lead.innerHTML = isEn
              ? ('<b>🎙️ 60s English Pitch:</b> ' + escapeHTML(spokenPitch) + (trapDefense ? '<br><b>⚠️ Follow-Up Trap:</b> ' + escapeHTML(trapDefense) : ''))
              : lead.dataset.zhHtml;
          }
        }
        let panel = card.querySelector('.ibc-en-pitch-panel');
        if (isEn && spokenPitch) {
          if (!panel) {
            const meta = typeof articleById === 'function' ? articleById(chId) : null;
            const pId = chapterToPillarMap.get(chId) || 'ai';
            const pLbl = infraPillarMetaEn[pId]?.navLabel || 'Systems';
            panel = document.createElement('div');
            panel.className = 'ibc-en-pitch-panel';
            panel.innerHTML =
              '<div class="ibc-en-head"><span class="ibc-en-tag">🎙️ 60S PRINCIPAL SPOKEN FRAMEWORK · ' + escapeHTML(pLbl.toUpperCase() + (meta?.number ? ' · ' + meta.number : '')) + '</span></div>' +
              '<p class="ibc-en-a">' + escapeHTML(spokenPitch) + '</p>' +
              (trapDefense ? '<p class="ibc-en-f"><strong>⚡ Follow-Up Defense:</strong> ' + escapeHTML(trapDefense) + '</p>' : '');
            if (!isCore && h3?.after) h3.after(panel);
            else if (isCore) { panel.hidden = true; card.appendChild(panel); }
          } else if (!isCore) {
            panel.hidden = false;
          }
        } else if (panel) {
          panel.hidden = true;
        }
      });
    }
    document.querySelector('.interview-filter-status')?._syncIvStatusLang?.();
  } else if (pathClean.startsWith('/problems')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Production Incident & Troubleshooting Symptom Index' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Jump from observable on-call symptoms directly to the authoritative kernel, storage, GPU, or Agent telemetry check.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>Production Troubleshooting Index</span>' : bcEl.dataset.zhHtml; }
    const triage = document.querySelector('.problem-triage-guide');
    if (triage) {
      rememberZhHTML(triage);
      if (isEn) {
        triage.innerHTML =
          '<div class="triage-head"><strong>First-Principles On-Call Triage: Narrow Any Outage in 3 Steps</strong><span>Isolate the boundary and wait state before scaling or restarting</span></div>' +
          '<div class="triage-steps">' +
          '<div class="triage-step"><span>01</span><div><b>Find the Last Successful Hop</b><p>Walk DNS -> TCP/TLS -> Gateway -> Worker -> Storage to pinpoint the exact boundary where requests stop advancing.</p></div></div>' +
          '<div class="triage-step"><span>02</span><div><b>Separate On-CPU Busy vs. Off-CPU Wait</b><p>Low host CPU + high p99 points to CFS quota throttling, lock contention, exhausted connection pools, or downstream I/O stalls.</p></div></div>' +
          '<div class="triage-step"><span>03</span><div><b>Check Durable Receipts Over Verbal Status</b><p>Never trust HTTP 200 or an LLM claiming "Done!"—verify Pod UIDs, committed WAL LSNs, and idempotent receiver receipts.</p></div></div></div>';
      } else {
        triage.innerHTML = triage.dataset.zhHtml;
      }
    }
    const probPillarStrip = document.querySelector('.problem-pillar-strip');
    if (probPillarStrip) {
      probPillarStrip.setAttribute('aria-label', isEn ? 'Filter production symptoms by 6-Layer architecture' : '按六层系统架构筛选故障现象');
      probPillarStrip.querySelectorAll('[data-problem-pillar]').forEach(btn => {
        const pid = btn.dataset.problemPillar;
        rememberZhText(btn);
        const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
        if (pid === 'all') btn.textContent = isEn ? ('🏛️ All 6 Layers' + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
        else if (infraPillarMetaEn[pid]) btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
      });
    }
    document.querySelectorAll('[data-problem-filter]').forEach(btn => {
      rememberZhText(btn);
      if (!isEn) { btn.textContent = btn.dataset.zhText; return; }
      const cnt = (btn.dataset.zhText.match(/\((\d+)\)/) || ['', ''])[1];
      const pMap = { all: 'All Symptoms', cloud: 'Cloud & Kernel', ai: 'LLM Training & Serving', agent: 'Agent Runtime & Auth' };
      const lbl = pMap[btn.dataset.problemFilter];
      if (lbl) btn.textContent = lbl + (cnt ? ' (' + cnt + ')' : '');
    });
    const pInp = document.querySelector('.problem-search-input');
    if (pInp) { if (!pInp.dataset.zhPh) pInp.dataset.zhPh = pInp.placeholder || ''; pInp.placeholder = isEn ? 'Search symptoms (e.g. OOM, p99, 403, deadlock, KV Cache)...' : pInp.dataset.zhPh; }
    const pTk = document.querySelector('.problem-controls [data-open-toolkit]');
    if (pTk) { rememberZhText(pTk); pTk.textContent = isEn ? '🧮 Capacity Scale' : pTk.dataset.zhText; }
    const pGl = document.querySelector('.problem-controls [data-open-glossary]');
    if (pGl) { rememberZhText(pGl); pGl.textContent = isEn ? 'Glossary (705)' : pGl.dataset.zhText; }
    document.querySelector('.problem-controls')?._syncProblemStatusLang?.();
    {
      document.querySelectorAll('.problem-list a').forEach(a => {
        const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
        const ed = getChapterEnBrief(chId);
        if (!ed) return;
        const h3 = a.querySelector('h3'), p = a.querySelector('p'), chPill = a.querySelector('.problem-ch-pill');
        if (h3 && (ed.interviewPitchEn?.questionEn || ed.titleEn)) { rememberZhText(h3); h3.textContent = isEn ? (ed.interviewPitchEn?.questionEn || ed.titleEn) : h3.dataset.zhText; }
        if (p && ed.subtitleEn) { rememberZhText(p); p.textContent = isEn ? ed.subtitleEn : p.dataset.zhText; }
        if (chPill && ed.dirTitleEn) {
          rememberZhText(chPill);
          const num = (chPill.dataset.zhText.match(/^[A-Z0-9.]+/) || [''])[0];
          chPill.textContent = isEn ? ((num ? num + ' ' : '') + ed.dirTitleEn) : chPill.dataset.zhText;
        }
      });
    }
    const podEv = document.getElementById('pod-evidence');
    if (podEv) {
      rememberZhHTML(podEv);
      if (isEn) {
        podEv.innerHTML =
          '<h2>Form a Hypothesis Before Opening the Next Piece of Evidence</h2>' +
          '<p>Synthetic on-call drill: you only observe Pod phase <code>Pending</code>—does that prove kube-scheduler failed to place it? Name one decisive field before expanding:</p>' +
          '<details><summary>Evidence 1: PodScheduled=True, nodeName=node-a, container waiting on ImagePullBackOff</summary><p>The Pod is already bound to <code>node-a</code>; inspect image digests, registry pull secrets, network egress, and kubelet events. <code>Pending</code> spans pre-start container setup—never equate it blindly with scheduling failure.</p>' +
          '<details><summary>Evidence 2: UID=p-17 unchanged, app container restartCount 0 -> 1</summary><p>The exact same Pod sandbox stayed alive while kubelet restarted its container in-place. Inspect <code>lastState.terminated</code> exit code and previous logs rather than assuming Pod eviction.</p>' +
          '<details><summary>Evidence 3: Original UID=p-17 replaced by new object UID=p-28</summary><p>A brand-new Pod object was created by the controller despite identical labels. Correlate ReplicaSet events to distinguish rolling updates, node eviction, or preemption.</p></details></details></details>' +
          '<p><a href="' + hostedPath('/article/k8s-workloads/?lang=en') + '">Read Container States &amp; Controllers →</a> <a href="' + hostedPath('/article/kubernetes-basics/?lang=en') + '">Read Pod Lifecycle →</a></p>';
      } else {
        podEv.innerHTML = podEv.dataset.zhHtml;
      }
    }
  } else if (pathClean.startsWith('/resources')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Primary Papers, System Specs & 16:9 Animated Studio' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Curated seminal systems papers, kernel/protocol specifications, and our 126-scene narrated visual studio.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>Papers, Specs &amp; Studio</span>' : bcEl.dataset.zhHtml; }
    const ctb = document.querySelector('.course-theater-banner');
    if (ctb) {
      const topSpan = ctb.querySelector('.course-theater-top > span'), topA = ctb.querySelector('.course-theater-top > a');
      const cH2 = ctb.querySelector('h2'), cP = ctb.querySelector('p');
      if (topSpan) { rememberZhText(topSpan); topSpan.textContent = isEn ? 'ORIGINAL 16:9 VISUAL STUDIO · SYNCHRONIZED VOICEOVER & SUBTITLES' : topSpan.dataset.zhText; }
      if (topA) { rememberZhText(topA); topA.textContent = isEn ? 'Instructor Teleprompter Mode ↗' : topA.dataset.zhText; }
      if (cH2) { rememberZhText(cH2); cH2.textContent = isEn ? 'Trace One Request End-to-End Across Hardware, Kernels, AI Data, 10k-GPU RL & Agents (126 Animated Scenes + 102 Voiceover Episodes)' : cH2.dataset.zhText; }
      if (cP) { rememberZhText(cP); cP.textContent = isEn ? '100% aligned with all 105 chapters — featuring beat-synced English & Chinese cinema subtitles, interactive timeline scrubbing, and one-click chapter deep links.' : cP.dataset.zhText; }
      const ctbBtns = ctb.querySelectorAll('.path-links a');
      const ctbEnLabels = ['30-Scene Overview →', 'Cloud & Kernel · 35 Ep ↗', 'LLM & Training · 26 Ep ↗', 'RL Post-Training · 4 Ep ↗', 'Agent Systems · 14 Ep ↗'];
      ctbBtns.forEach((a, idx) => {
        if (!ctbEnLabels[idx]) return;
        rememberZhText(a);
        a.textContent = isEn ? ctbEnLabels[idx] : a.dataset.zhText;
      });
      const fesLbl = ctb.querySelector('.featured-episodes-strip .fes-label');
      if (fesLbl) {
        rememberZhHTML(fesLbl);
        fesLbl.innerHTML = isEn ? '🎬 <b>Not Sure Which Episode to Watch First? Start with These 6 Flagship Animations:</b>' : fesLbl.dataset.zhHtml;
      }
      const fesEn = [
        ['LLM Foundations', 'How Text Becomes Tensor Shapes', 'Trace token IDs, positional rows & embedding lookups'],
        ['GPU Kernels', 'FlashAttention & SRAM Tiling', 'Compute online softmax in SRAM without O(T^2) HBM tables'],
        ['Distributed Training', 'DDP no_sync Gradient Accumulation', 'Accumulate 3 micro-batches locally to cut All-Reduce by 75%'],
        ['RL Post-Training', 'PPO Clipping vs. Critic-Free GRPO', 'Eliminate the value critic to halve RLHF memory footprint'],
        ['Consensus & SRE', 'Raft Quorum & Split-Brain Fencing', 'Require majority votes so network partitions never double-write'],
        ['Agent Resilience', 'Idempotency Keys & Crash Recovery', 'Retry timed-out tool calls safely with zero duplicate charges']
      ];
      ctb.querySelectorAll('.featured-episodes-strip .fes-card').forEach((c, idx) => {
        if (!fesEn[idx]) return;
        const em = c.querySelector('.fes-top em'), st = c.querySelector('strong'), sm = c.querySelector('small');
        if (em) { rememberZhText(em); em.textContent = isEn ? fesEn[idx][0] : em.dataset.zhText; }
        if (st) { rememberZhText(st); st.textContent = isEn ? fesEn[idx][1] : st.dataset.zhText; }
        if (sm) { rememberZhText(sm); sm.textContent = isEn ? fesEn[idx][2] : sm.dataset.zhText; }
      });
    }
    const rlb = document.querySelector('.resources-live-bar');
    if (rlb) {
      const resPillarStrip = rlb.querySelector('.resource-pillar-strip');
      if (resPillarStrip) {
        resPillarStrip.setAttribute('aria-label', isEn ? 'Filter primary papers & courses by 6-Layer architecture' : '按六层系统架构筛选权威文献与课程');
        resPillarStrip.querySelectorAll('[data-res-pillar]').forEach(btn => {
          const pid = btn.dataset.resPillar;
          rememberZhText(btn);
          const cntM = btn.dataset.zhText.match(/\((\d+)\)/);
          if (pid === 'all') btn.textContent = isEn ? ('🏛️ All 6 Layers' + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
          else if (infraPillarMetaEn[pid]) btn.textContent = isEn ? (infraPillarMetaEn[pid].navLabel + (cntM ? ' (' + cntM[1] + ')' : '')) : btn.dataset.zhText;
        });
      }
      const rInp = rlb.querySelector('.res-search-input');
      if (rInp) { if (!rInp.dataset.zhPh) rInp.dataset.zhPh = rInp.placeholder || ''; rInp.placeholder = isEn ? 'Search 33 primary papers, specs & docs (e.g. Transformer, Raft, FlashAttention)...' : rInp.dataset.zhPh; }
      const rMap = { all: 'All Resources', cloud: 'Cloud & Kernel', ai: 'AI & LLM', agent: 'Agent Systems', zh: '🇨🇳 Chinese Friendly', video: '🎥 With Video', ready: '✓ Prereqs Read' };
      rlb.querySelectorAll('button[data-res-filter]').forEach(b => {
        rememberZhText(b);
        if (!isEn) { b.textContent = b.dataset.zhText; return; }
        const key = b.dataset.resFilter || '';
        const cnt = (b.dataset.zhText.match(/\((\d+)\)/) || ['', ''])[1];
        if (rMap[key]) b.textContent = rMap[key] + (cnt ? ' (' + cnt + ')' : '');
      });
      const rTk = rlb.querySelector('[data-res-toolkit]'), rGl = rlb.querySelector('[data-open-glossary]');
      if (rTk) { rememberZhText(rTk); rTk.textContent = isEn ? '🧮 Capacity Scale' : rTk.dataset.zhText; }
      if (rGl) { rememberZhText(rGl); rGl.textContent = isEn ? 'Glossary (705)' : rGl.dataset.zhText; }
      rlb._syncFilterStatusLang?.();
    }
    document.querySelectorAll('.resource-jumps a').forEach(a => {
      rememberZhText(a);
      if (!isEn) { a.textContent = a.dataset.zhText; return; }
      const h = a.getAttribute('href') || '';
      if (h.includes('#cloud')) a.textContent = '01-04 Systems & Cloud ↓';
      else if (h.includes('#ai')) a.textContent = '05 LLM & RL Systems ↓';
      else if (h.includes('#agent')) a.textContent = '06 Agent Systems ↓';
    });
    document.querySelectorAll('main.collection .evidence-note').forEach((enEl, idx) => {
      rememberZhText(enEl);
      if (!isEn) { enEl.textContent = enEl.dataset.zhText; return; }
      enEl.textContent = idx === 0
        ? 'Every reference lists its verification date, primary authors, and direct chapter mapping across the 6-Layer curriculum.'
        : 'Open lectures and archival papers build mechanistic clarity; always verify live API versions, driver dependencies, and hardware constraints when deploying.';
    });
    document.querySelectorAll('.resource-track > h2').forEach(h2 => {
      rememberZhText(h2);
      if (!isEn) { h2.textContent = h2.dataset.zhText; return; }
      const secId = h2.parentElement?.id || '';
      if (secId === 'cloud') h2.textContent = '01-04 Hardware, OS Kernel, Storage & Cloud-Native Primary References';
      else if (secId === 'ai') h2.textContent = '05 GPU Architecture, Distributed LLM Training, Serving & RL Papers';
      else if (secId === 'agent') h2.textContent = '06 Agent Runtime, MCP Protocol, Sandboxes & Evaluation Specs';
    });
    document.querySelectorAll('.resource-start b').forEach(b => {
      rememberZhText(b);
      b.textContent = isEn ? 'Start Here:' : b.dataset.zhText;
    });
    document.querySelectorAll('.resource-row .path-links a[href*="/article/"]').forEach(a => {
      const chId = (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1];
      const eb = getChapterEnBrief(chId);
      if (!eb?.dirTitleEn) return;
      rememberZhText(a);
      const meta = typeof articleById === 'function' ? articleById(chId) : null;
      a.textContent = isEn ? ((meta?.number ? meta.number + ' ' : '') + eb.dirTitleEn + ' →') : a.dataset.zhText;
    });
    document.querySelectorAll('.resource-row details > summary').forEach(sum => {
      rememberZhText(sum);
      sum.textContent = isEn ? 'Prerequisites, Verification Checklist & Linked Chapters ▾' : sum.dataset.zhText;
    });
    const resTitleEnMap = {
      'resource-k8s-basics': 'Kubernetes Official Basics Tutorial (ZH Edition)',
      'resource-aws-reliability': 'AWS Well-Architected Framework: Reliability Pillar (ZH)',
      'resource-cncf-aliyun': 'CNCF × Alibaba Cloud-Native Open Video Course (ZH)',
      'resource-mit-os': 'MIT 6.S081: Operating System Engineering (2020)',
      'resource-cs144': 'Stanford CS144: Introduction to Computer Networking',
      'resource-cmu-db': 'CMU 15-445/645: Database Systems (2024 Archive)',
      'resource-cambridge-ds': 'Cambridge Distributed Systems 8-Lecture Series (Kleppmann)',
      'resource-linux-cgroup': 'Linux Kernel Official Control Group v2 Documentation',
      'resource-terraform-state': 'Terraform Official Docs: State Locking & Drift Detection',
      'resource-lambda-environment': 'AWS Lambda Execution Environment & Cold-Start Lifecycle',
      'resource-d2l-zh': 'Dive into Deep Learning (D2L) Interactive Book & Lectures (ZH)',
      'resource-one-gpu-lm': 'One GPU LM: Train a Compact Language Model from Scratch (ZH)',
      'resource-aliyun-dlc-contract': 'PAI-DLC: Distributed Training Runtime & Resource Contracts (ZH)',
      'resource-cs336': 'Stanford CS336: Language Modeling from Scratch (2026)',
      'resource-pytorch-ddp': 'PyTorch Official DistributedDataParallel (DDP) Video Series',
      'resource-fsdl-llmops': 'Full Stack Deep Learning: LLMOps Lecture (2023 Archive)',
      'resource-cuda-model': 'NVIDIA CUDA C++ Programming Guide: Execution & Memory Model',
      'resource-nccl-ops': 'NVIDIA NCCL Collective Operations & Ring/Tree Topologies',
      'resource-flash-paper': 'FlashAttention: Fast and Memory-Efficient Exact Attention (Paper)',
      'resource-paged-paper': 'Efficient Memory Management for LLM Serving with PagedAttention (Paper)',
      'resource-vllm-benchmark': 'vLLM Serving Benchmark CLI & TTFT/TPOT Metrics Guide',
      'resource-hf-agents': 'Hugging Face AI Agents Course: Foundations Unit (Bilingual)',
      'resource-ntu-genai': 'NTU Machine Learning 2025: Generative AI & Agents (Hung-yi Lee)',
      'resource-berkeley-agents': 'UC Berkeley LLM Agents MOOC Lecture Series (2024 Archive)',
      'resource-otel-traces': 'OpenTelemetry Specification: Traces, Spans & Context Propagation',
      'resource-gvisor-security': 'gVisor Container Runtime Architecture & Security Model'
    };
    document.querySelectorAll('a[href*="#resource-"]').forEach(a => {
      const rid = (a.getAttribute('href') || '').split('#')[1] || '';
      if (!resTitleEnMap[rid]) return;
      rememberZhText(a);
      a.textContent = isEn ? (resTitleEnMap[rid] + ' ↓') : a.dataset.zhText;
    });
    document.querySelectorAll('.resource-row').forEach(row => {
      const rid = row.id || '';
      const h3a = row.querySelector('h3 a');
      if (h3a && resTitleEnMap[rid]) {
        rememberZhText(h3a);
        h3a.textContent = isEn ? (resTitleEnMap[rid] + ' ↗') : h3a.dataset.zhText;
      }
      const metaSp = row.querySelector('.resource-meta > span:first-child');
      if (metaSp) {
        rememberZhText(metaSp);
        if (isEn) {
          metaSp.textContent = metaSp.dataset.zhText
            .replace('中文图文 / 英文导览', 'Bilingual Guide')
            .replace('中文译文', 'Chinese Translation')
            .replace('中文', 'Chinese')
            .replace('英文', 'English')
            .replace('图文 / 练习 / 导览回放', 'Interactive + Exercises + Replay')
            .replace('图文 / 实作录屏', 'Walkthrough + Screencast')
            .replace('图文 / 实操', 'Tutorial / Hands-On')
            .replace('讲义 / 实验 / 视频选段', 'Notes / Labs / Video')
            .replace('在线书 / 归档课程录像', 'Online Book / Lecture Videos')
            .replace('代码 / 实验', 'Code / Reproducible Lab')
            .replace('产品文档 / 配置对照', 'Production Docs / Config')
            .replace('视频 / 完整代码', 'Video / Full Source')
            .replace('单讲视频 / 讲义', 'Lecture Video / Slides')
            .replace('技术文档 / 图示', 'Technical Docs / Diagrams')
            .replace('文档 / 压测', 'Docs / Benchmarking')
            .replace('课程视频 / 讲义', 'Lecture Videos / Slides')
            .replace('系列讲座视频', 'Lecture Series')
            .replace('系列视频课', 'Video Course')
            .replace('课程录像', 'Lecture Recordings')
            .replace('架构文档', 'Architecture Guide')
            .replace('技术文档', 'Technical Specification')
            .replace('原论文', 'Primary Paper')
            .replace('在线书', 'Online Book')
            .replace('自学课程', 'Self-Paced Course')
            .replace('工程文章', 'Engineering Monograph');
        } else metaSp.textContent = metaSp.dataset.zhText;
      }
      const leadP = row.querySelector(':scope > p:not(.resource-access):not(.resource-checked)');
      if (leadP) {
        const chIds = [...row.querySelectorAll('.path-links a[href*="/article/"]')].map(a => (a.getAttribute('href') || '').match(/\/article\/([a-z0-9-]+)\//)?.[1]).filter(Boolean);
        const firstBrief = chIds.length ? getChapterEnBrief(chIds[0]) : null;
        if (firstBrief?.subtitleEn || firstBrief?.dirTitleEn) {
          rememberZhHTML(leadP);
          leadP.innerHTML = isEn
            ? ('<b>Start Here: </b>' + escapeHTML(firstBrief.subtitleEn || ('Pair directly with ' + firstBrief.dirTitleEn + ' to verify core invariants.')))
            : leadP.dataset.zhHtml;
        }
      }
      const accP = row.querySelector('.resource-access');
      if (accP) {
        rememberZhText(accP);
        accP.textContent = isEn ? 'Open online access; hands-on verification exercises run locally or in a test environment.' : accP.dataset.zhText;
      }
      const chkP = row.querySelector('.resource-checked');
      if (chkP) {
        rememberZhText(chkP);
        if (isEn) {
          const dm = chkP.dataset.zhText.match(/\d{4}-\d{2}-\d{2}/);
          chkP.textContent = 'Link verified ' + (dm ? dm[0] : '2026-11');
        } else chkP.textContent = chkP.dataset.zhText;
      }
      const pubSp = row.querySelector('.resource-meta > span:nth-child(2)');
      if (pubSp) {
        rememberZhText(pubSp);
        if (isEn) {
          pubSp.textContent = pubSp.dataset.zhText
            .replace('阿里云 PAI 官方文档', 'Alibaba Cloud PAI Docs')
            .replace('阿里云', 'Alibaba Cloud')
            .replace('李沐 / D2L 原作者', 'Mu Li & D2L Authors')
            .replace('台湾大学 / 李宏毅', 'NTU / Hung-yi Lee')
            .replace('原作者', 'Original Authors')
            .replace('官方文档', 'Official Docs');
        } else pubSp.textContent = pubSp.dataset.zhText;
      }
      row.querySelectorAll('a.resource-video').forEach(va => {
        rememberZhText(va);
        va.textContent = isEn ? 'Lecture Videos & Syllabus ↗' : va.dataset.zhText;
      });
      row.querySelectorAll('a').forEach(ea => {
        const zt = (ea.dataset.zhText || ea.textContent || '').trim();
        if (zt === '英文原文 ↗') {
          rememberZhText(ea);
          ea.textContent = isEn ? 'Original English Edition ↗' : ea.dataset.zhText;
        }
      });
    });
  } else if (pathClean.startsWith('/about')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'First-Principles Engineering & Verification Standards' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Every chapter in InfraAtlas follows a strict 4-step contract: Bottleneck -> Mechanism & Back-of-Envelope Ledger -> Runnable Verification -> Production Guardrail.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>Engineering &amp; Evidence Standards</span>' : bcEl.dataset.zhHtml; }
    const mainAb = document.querySelector('main.collection');
    if (mainAb) {
      let enAb = mainAb.querySelector('.en-about-standards');
      if (isEn) {
        if (!enAb) {
          enAb = document.createElement('section');
          enAb.className = 'en-about-standards';
          enAb.innerHTML =
            '<div class="ewed-grid" style="margin:1.2rem 0">' +
            '<article class="ewed-card"><h3>01 · Six-Layer Full-Stack Architecture</h3><p>105 original chapters and 886 sections spanning 01 Silicon &amp; Interconnects (7), 02 OS &amp; Network Kernels (9), 03 Storage &amp; AI Data (17), 04 Cloud-Native &amp; SRE (22), 05 LLM &amp; RL Systems (34), and 06 Agent Systems (16).</p></article>' +
            '<article class="ewed-card"><h3>02 · Four-Step Pedagogical Contract</h3><p>Every concept begins with concrete physical bottlenecks, derives exact state transitions and back-of-envelope capacity/latency ledgers, verifies behavior via runnable code, and states explicit failure boundaries.</p></article>' +
            '<article class="ewed-card"><h3>03 · Deterministic Execution Evidence</h3><p>202 lab tasks and 156 reproducible ZIP archives bind directly to verified execution traces across Linux namespaces/cgroups, SQLite/MySQL WAL, Kubernetes/Cilium/CSI, Metal/MPS GPU kernels, distributed DDP/FSDP, and MCP sandboxes.</p></article>' +
            '</div>' +
            '<section id="reader-trial" class="en-edition-blueprint" style="margin-top:1rem">' +
            '<div class="eeb-head"><div><span class="eeb-kicker">15-MINUTE GUIDED TRIAL · VERIFY CLARITY FOR YOURSELF</span><h2 class="eeb-title">Three Representative Chapters Across Cloud, LLM Serving &amp; Agent Resilience</h2><p class="eeb-sub">Each chapter pairs bilingual prose with a dual-layer interactive sandbox, a live engineering calculator, and a 3-minute narrated 16:9 Studio episode.</p></div></div>' +
            '<div class="eeb-sec-list">' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/slo/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">C9.1</span><p class="eeb-sec-text"><strong>SLIs, SLOs &amp; Multi-Window Error-Budget Burn</strong><br>Derive availability math and 14.4x fast-burn mitigation thresholds from raw request histograms.</p></a>' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/model-serving/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">A3.4</span><p class="eeb-sec-text"><strong>Prefill vs. Decode &amp; PagedAttention KV Cache</strong><br>Prove why prefill is compute-bound, decode is HBM bandwidth-bound, and virtual block tables eliminate fragmentation.</p></a>' +
            '<a class="eeb-sec-card" href="' + hostedPath('/article/agent-recovery/?lang=en') + '" style="text-decoration:none"><span class="eeb-sec-num">G4</span><p class="eeb-sec-text"><strong>Durable Execution, Idempotency Receipts &amp; Crash Recovery</strong><br>Guarantee exactly-once external side effects across process crashes and network timeouts.</p></a>' +
            '</div></section>';
          descEl?.after(enAb);
        }
        enAb.hidden = false;
      } else if (enAb) {
        enAb.hidden = true;
      }
      mainAb.querySelectorAll(':scope > .quality-section, :scope > nav.path-links').forEach(sec => { sec.hidden = isEn; });
    }
  } else if (pathClean.startsWith('/courses')) {
    const badgeEl = document.getElementById('deck-badge');
    if (badgeEl) { rememberZhText(badgeEl); badgeEl.textContent = isEn ? 'ANIMATED STUDIO' : badgeEl.dataset.zhText; }
  } else if (pathClean.startsWith('/start')) {
    const h1El = document.querySelector('main.collection h1');
    const descEl = document.querySelector('main.collection > p.description');
    const bcEl = document.querySelector('main.collection .breadcrumb');
    if (h1El) { rememberZhText(h1El); h1El.textContent = isEn ? 'Entry Hub Merged into Home' : h1El.dataset.zhText; }
    if (descEl) { rememberZhText(descEl); descEl.textContent = isEn ? 'Choose your engineering specialization from Home, try a 5-minute sample chapter, or open the full 105-chapter curriculum.' : descEl.dataset.zhText; }
    if (bcEl) { rememberZhHTML(bcEl); bcEl.innerHTML = isEn ? '<a href="' + hostedPath('/?lang=en') + '">InfraAtlas</a> / <span>Getting Started</span>' : bcEl.dataset.zhHtml; }
    const startLinksEn = ['Open InfraAtlas Home →', '105-Chapter Curriculum →', '7 Career Roadmaps →'];
    document.querySelectorAll('main.collection .path-links a').forEach((a, idx) => {
      rememberZhText(a);
      if (!a.dataset.zhHref) a.dataset.zhHref = a.getAttribute('href') || '';
      if (!isEn) {
        a.textContent = a.dataset.zhText;
        if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
        return;
      }
      if (startLinksEn[idx]) a.textContent = startLinksEn[idx];
      const rawH = a.dataset.zhHref;
      if (rawH && !rawH.includes('lang=en')) {
        a.setAttribute('href', rawH + (rawH.includes('?') ? '&' : '?') + 'lang=en');
      }
    });
  }

  // 5. Active Chapter Page
  const article = document.querySelector(".article");
  if (!article) return;
  const modSlug = pathClean.match(/^\/module\/([a-z0-9-]+)\/?$/)?.[1] || "";
  if (modSlug && infraModuleMetaEn[modSlug]) {
    const [mTitleEn, mDescEn] = infraModuleMetaEn[modSlug];
    const pId = moduleToPillarMap[modSlug] || "cloud";
    const pEn = infraPillarMetaEn[pId];
    const mH1 = article.querySelector("h1");
    const mEye = article.querySelector(".eyebrow");
    const mBc = article.querySelector(".breadcrumb");
    if (mH1) { rememberZhText(mH1); mH1.textContent = isEn ? mTitleEn : mH1.dataset.zhText; }
    if (mEye) { rememberZhText(mEye); mEye.textContent = isEn ? ((pEn ? pEn.label.toUpperCase() : "SYSTEMS") + " · MODULE DEEP DIVE") : mEye.dataset.zhText; }
    if (mBc) { rememberZhHTML(mBc); mBc.innerHTML = isEn ? ('<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>' + escapeHTML(pEn ? pEn.label : "Systems") + '</span> / <span>' + escapeHTML(mTitleEn) + '</span>') : mBc.dataset.zhHtml; }
    const tocHead = document.querySelector(".toc h2, .toc .toc-title, .toc strong");
    if (tocHead && !tocHead.classList.contains("toc-read-meter")) { rememberZhText(tocHead); tocHead.textContent = isEn ? "Module Knowledge Map" : tocHead.dataset.zhText; }
    let modEnBanner = article.querySelector(".en-module-blueprint");
    if (isEn) {
      if (!modEnBanner) {
        modEnBanner = document.createElement("section");
        modEnBanner.className = "en-edition-blueprint en-module-blueprint";
        const chLinks = [...new Set([...article.querySelectorAll('a[href*="/article/"]')].map(a => (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//)?.[1]).filter(Boolean))];
        const chCards = chLinks.map(cid => {
          const ced = getChapterEnBrief(cid);
          const cmeta = typeof articleById === "function" ? articleById(cid) : null;
          if (!ced) return "";
          return '<a class="eeb-sec-card" href="' + escapeHTML(hostedPath('/article/' + cid + '/?lang=en')) + '" style="text-decoration:none"><span class="eeb-sec-num">' + escapeHTML(cmeta?.number || cid) + '</span><p class="eeb-sec-text"><strong>' + escapeHTML(ced.titleEn) + '</strong><br>' + escapeHTML(ced.subtitleEn || "") + '</p></a>';
        }).filter(Boolean).join("");
        modEnBanner.innerHTML =
          '<div class="eeb-head"><div><span class="eeb-kicker">MODULE ARCHITECTURE ATLAS · ' + escapeHTML((pEn ? pEn.label : "SYSTEMS").toUpperCase()) + '</span>' +
          '<h2 class="eeb-title">' + escapeHTML(mTitleEn) + '</h2><p class="eeb-sub">' + escapeHTML(mDescEn) + '</p></div></div>' +
          (chCards ? '<div class="eeb-sec-list">' + chCards + '</div>' : '');
        const tb = article.querySelector(".reading-toolbar") || mH1;
        if (tb?.after) tb.after(modEnBanner);
      }
      modEnBanner.hidden = false;
      article.querySelectorAll('section.mechanism-widget').forEach(w => {
        if (!modEnBanner.contains(w)) {
          if (!w._zhAnchor) { w._zhAnchor = document.createComment('mech-anchor'); w.before(w._zhAnchor); }
          modEnBanner.appendChild(w);
        }
        w._syncMechLang?.();
      });
      article.querySelectorAll(':scope > :not(.breadcrumb):not(.eyebrow):not(h1):not(.reading-toolbar):not(.en-module-blueprint)').forEach(el => { el.hidden = true; });
      const tocNav = document.querySelector('.toc');
      if (tocNav) {
        rememberZhHTML(tocNav);
        const chLinks = [...new Set([...modEnBanner.querySelectorAll('a[href*="/article/"]')].map(a => [a.getAttribute('href'), a.querySelector('strong')?.textContent || '']))];
        tocNav.innerHTML = '<div class="toc-title">Module Chapters (' + chLinks.length + ')</div>' + chLinks.map(([h, t], idx) => '<a href="' + escapeHTML(h) + '">' + (idx + 1) + '. ' + escapeHTML(t) + '</a>').join('');
      }
    } else if (modEnBanner) {
      modEnBanner.querySelectorAll('section.mechanism-widget').forEach(w => {
        if (w._zhAnchor?.parentNode) { w._zhAnchor.replaceWith(w); w._zhAnchor = null; }
        w._syncMechLang?.();
      });
      modEnBanner.hidden = true;
      article.querySelectorAll(':scope > [hidden]').forEach(el => { if (el !== modEnBanner) el.hidden = false; });
      const tocNav = document.querySelector('.toc');
      if (tocNav && tocNav.dataset.zhHtml !== undefined) tocNav.innerHTML = tocNav.dataset.zhHtml;
    }
    return;
  }
  const chId = canonicalChapterFromPath(documentPathname());
  const ed = chId && typeof infraEnglishEditions === "object" && infraEnglishEditions ? infraEnglishEditions[chId] : null;
  if (!ed) return;

  const h1 = article.querySelector("h1");
  if (h1 && ed.titleEn) {
    rememberZhText(h1);
    const numPrefix = (h1.dataset.zhText.match(/^[A-Z0-9.]+\s+/) || [""])[0];
    h1.textContent = isEn ? (numPrefix + ed.titleEn) : h1.dataset.zhText;
  }
  const chlSub = article.querySelector(".chapter-human-lead .chl-sub");
  if (chlSub && ed.subtitleEn) {
    rememberZhText(chlSub);
    chlSub.textContent = isEn ? ed.subtitleEn : chlSub.dataset.zhText;
  }


  // Translate Section H2s & Right-Hand TOC links using ed.sectionTitlesEn (100% reversible to ZH!)
  if (Array.isArray(ed.sectionTitlesEn)) {
    article.querySelectorAll(':scope > .article-section[id^="section-"]').forEach((sec, idx) => {
      const h2 = sec.querySelector('h2');
      const enH = ed.sectionTitlesEn[idx];
      if (!h2 || !enH) return;
      rememberZhHTML(h2);
      const idxSpan = h2.querySelector('.section-index');
      const idxHTML = idxSpan ? idxSpan.outerHTML : '<span class="section-index">' + String(idx + 1).padStart(2, '0') + '</span>';
      h2.innerHTML = isEn ? (idxHTML + escapeHTML(enH)) : h2.dataset.zhHtml;
    });
    const tocEl = document.querySelector('.toc');
    if (tocEl) {
      const tocHead = tocEl.querySelector('h2, .toc-title, strong');
      if (tocHead && !tocHead.classList.contains('toc-read-meter')) {
        rememberZhText(tocHead);
        tocHead.textContent = isEn ? 'On This Page' : tocHead.dataset.zhText;
      }
      tocEl.querySelectorAll('a[href*="#section-"]').forEach(a => {
        const m = (a.getAttribute('href') || '').match(/#section-(\d+)$/);
        if (!m) return;
        const idx = Number(m[1]) - 1;
        const enH = ed.sectionTitlesEn[idx];
        if (!enH) return;
        rememberZhText(a);
        a.textContent = isEn ? ((idx + 1) + '. ' + enH) : a.dataset.zhText;
      });
    }
  }


  document.querySelectorAll(".live-calc-box").forEach(b => b._syncCalcLang?.());
  document.querySelectorAll(".micro-sim-card").forEach(b => b._syncSimLang?.());
  document.querySelectorAll(".chapter-quiz-card").forEach(b => b._syncQuizLang?.());
  document.querySelectorAll(".chapter-qna-recap").forEach(b => b._syncQnaMaskLang?.());
  if (typeof initSystemInteractive === "function" && article.querySelector("#kv-demo, #slo-demo, #sinusoidal-position-demo")) {
    const pe = document.getElementById("sinusoidal-position-demo");
    if (pe && typeof sinusoidalPositionDemoHTML === "function") pe.outerHTML = sinusoidalPositionDemoHTML();
    initSystemInteractive();
  }
  if (typeof initAttentionDemo === "function" && article.querySelector("[data-attention-demo]")) {
    const attRoot = article.querySelector("[data-attention-demo]");
    const leadP = attRoot.querySelector(":scope > p:first-of-type");
    if (leadP) {
      rememberZhText(leadP);
      leadP.textContent = isEn
        ? "Four fixed toy vectors illustrate causal masking. Select Query Pos 0, keep Q and K fixed, and perturb Pos 3's Value V from [5, −5] to [999, −999]. With the causal mask active, Pos 0 cannot see Pos 3 (0.0% weight); disable the mask to observe how future leakage corrupts Pos 0's output."
        : leadP.dataset.zhText;
    }
    attRoot.querySelectorAll(".table-wrap").forEach(tw => {
      if (isEn) tw.dataset.enTable = "1";
      else delete tw.dataset.enTable;
    });
    const mainThs = attRoot.querySelectorAll(":scope > .table-wrap th, :scope > table th");
    const mainThEn = ["Pos", "Query Q", "Key K", "Value V"];
    mainThs.forEach((th, idx) => { if (mainThEn[idx]) { rememberZhText(th); th.textContent = isEn ? mainThEn[idx] : th.dataset.zhText; } });
    const subDet = attRoot.querySelector(":scope > details");
    if (subDet) {
      const subSum = subDet.querySelector(":scope > summary"), subP = subDet.querySelector(":scope > p");
      if (subSum) { rememberZhText(subSum); subSum.textContent = isEn ? "Compare All 4 Positions (Masked vs. Unmasked Reference Table)" : subSum.dataset.zhText; }
      if (subP) { rememberZhText(subP); subP.textContent = isEn ? "Only Pos 3 Value V is perturbed in each row; outputs rounded to 3 decimals." : subP.dataset.zhText; }
      const subThEn = ["Query Pos", "Causal Mask", "Original V Output", "Perturbed Pos-3 V Output"];
      subDet.querySelectorAll("th").forEach((th, idx) => { if (subThEn[idx]) { rememberZhText(th); th.textContent = isEn ? subThEn[idx] : th.dataset.zhText; } });
      subDet.querySelectorAll("td").forEach(td => {
        const raw = (td.dataset.zhText || td.textContent || "").trim();
        if (raw === "开启" || raw === "关闭") {
          rememberZhText(td);
          td.textContent = isEn ? (raw === "开启" ? "Enabled" : "Disabled") : td.dataset.zhText;
        }
      });
    }
    const pracA = attRoot.querySelector(".practice-links a");
    if (pracA) { rememberZhText(pracA); pracA.textContent = isEn ? "Inspect Fixed Vectors & Python Verification Record (validation.json) →" : pracA.dataset.zhText; }
    initAttentionDemo();
  }
  const _runScaling = initScalingDemo || globalThis.initScalingDemo;
  if (typeof _runScaling === "function" && article.querySelector("#scaling-demo")) {
    _runScaling();
  }
  document.querySelectorAll("[data-mobile-domain-summary]").forEach(el => {
    el.textContent = isEn ? "Switch 6-Layer Domains & Chapters" : "切换六层系统领域与章节";
  });
    const topoEl = document.querySelector('[data-training-topology]');
    if (topoEl) {
      if (topoEl.dataset.zhHtml === undefined) topoEl.dataset.zhHtml = topoEl.innerHTML;
      if (isEn) {
        if (!topoEl.dataset.enApplied) {
          topoEl.innerHTML =
            '<p><strong>From 1 GPU to 2 Nodes (4 Ranks)</strong>. Each worker reads 64 samples per micro-step and accumulates 2 micro-batches. Adding each worker expands effective batch coverage by +128 samples per optimizer step. Expand each topology tier to trace process placement and rendezvous:</p>' +
            '<details class="topology-tier" open><summary>1 GPU · 1 Process · 128 Samples / Step</summary><div class="topology-body"><p>Node A or Node B standalone. Training rank 0 binds exclusively to local GPU 0.</p><div class="topology-diagram"><div class="topology-node"><strong>Single Node · rank 0</strong><div class="topology-gpus"><span>GPU 0</span></div></div></div><p>Run independently on A and B using <code>--standalone</code> local rendezvous first to verify single-GPU forward/backward/step parity.</p></div></details>' +
            '<details class="topology-tier"><summary>1 Node × 2 GPUs · 2 Processes · 256 Samples / Step</summary><div class="topology-body"><p>Single host. Process rank 0 binds to GPU 0; process rank 1 binds to GPU 1.</p><div class="topology-diagram"><div class="topology-node"><strong>Single Node · rank 0, 1</strong><div class="topology-gpus"><span>GPU 0</span><span>GPU 1</span></div></div></div><p>Still uses localhost rendezvous. Each rank consumes a disjoint data shard while gradient AllReduce stays strictly on intra-node GPU interconnect.</p></div></details>' +
            '<details class="topology-tier"><summary>2 Nodes × 4 GPUs · 4 Processes · 512 Samples / Step</summary><div class="topology-body"><p>Node A GPUs 0, 1 map to global ranks 0, 1; Node B GPUs 0, 1 map to global ranks 2, 3 across the inter-node fabric.</p><div class="topology-diagram"><div class="topology-node"><strong>Node A · rank 0, 1</strong><div class="topology-gpus"><span>GPU 0</span><span>GPU 1</span></div></div><div class="network-bridge">⇄<br>Inter-Node Fabric</div><div class="topology-node"><strong>Node B · rank 2, 3</strong><div class="topology-gpus"><span>GPU 0</span><span>GPU 1</span></div></div></div><p>Both launchers point to Node A\'s rendezvous endpoint so all 4 ranks join one process group and synchronize gradients over cross-node NCCL/RDMA.</p></div></details>' +
            '<p>Diagram illustrates the physical launch topology. Two-launcher, four-process CPU/Gloo parity is verified locally; physical two-host GPU/NCCL acceptance follows the <a href="' + hostedPath('/article/multinode-lab/?lang=en#native-preflight-run') + '">Dual-Node Preflight Runbook</a>.</p>';
          topoEl.dataset.enApplied = '1';
        }
      } else if (topoEl.dataset.enApplied) {
        topoEl.innerHTML = topoEl.dataset.zhHtml;
        delete topoEl.dataset.enApplied;
      }
    }
  const trm = document.querySelector(".toc .toc-read-meter");
  if (trm) { const m = trm.textContent.match(/(\d+)\s*\/\s*(\d+)/); if (m) trm.textContent = isEn ? ("Read " + m[1] + " / " + m[2] + " sections") : ("本页已读 " + m[1] + " / " + m[2] + " 节"); }
  const trackOv = article.querySelector(':scope > .track-entry-overview');
  if (trackOv) {
    const tKey = trackOv.querySelector('h2[id^="track-overview-"]')?.id.replace('track-overview-', '') || 'cloud';
    const trackOvSpecsEn = {
      cloud: [
        '01-04 Systems, Storage & Cloud-Native Track Overview',
        'Follow one request from DNS/TLS and Linux kernel scheduling through transactional WAL/Raft storage into Kubernetes reconciliation and multi-AZ SRE.',
        [['Kernel & Network Foundations', 'Processes, Virtual Memory, epoll & eBPF'], ['Storage & Distributed Data', 'B+Tree/LSM, WAL, Consensus & Hybrid Vector Search'], ['Kubernetes & Production SRE', 'Control Loops, Multi-AZ Delivery & SLO Burn Rates']]
      ],
      ai: [
        '05 LLM Training, GPU Kernels & Serving Track Overview',
        'Start from how one token flows through causal attention, then scale across GPU SRAM tiling, 10k-GPU 3D parallelism, Paged KV serving, and GRPO.',
        [['Model & GPU Compute', 'Transformer Tensors, CUDA Warps & FlashAttention'], ['Distributed Training & Recovery', '3D Parallelism, Collectives, Data Packing & DCP'], ['Serving, Quantization & RL', 'Paged KV Cache, Continuous Batching & GRPO']]
      ],
      agent: [
        '06 Production Agent Runtime & Security Track Overview',
        'Treat the LLM as an untrusted proposer inside a deterministic harness enforcing zero-trust MCP gates, MicroVM sandboxes, crash recovery, and Pass^k evals.',
        [['Harness & Tool Contracts', 'ReAct State Machines, MCP Schemas & Policy Gates'], ['Isolation, Memory & Recovery', 'MicroVM Sandboxes, Live-ACL RAG & Idempotent Receipts'], ['Observability & Release Gates', 'Distributed OTel Traces, Multi-Agent Budgets & Pass^k']]
      ]
    };
    const ovSpec = trackOvSpecsEn[tKey] || trackOvSpecsEn.cloud;
    const ovH2 = trackOv.querySelector('.track-entry-head h2'), ovJump = trackOv.querySelector('.track-entry-head a'), ovP = trackOv.querySelector(':scope > p'), ovRoad = trackOv.querySelector('[data-track-roadmap]');
    if (ovH2) { rememberZhText(ovH2); ovH2.textContent = isEn ? ovSpec[0] : ovH2.dataset.zhText; }
    if (ovJump) { rememberZhText(ovJump); ovJump.textContent = isEn ? 'Read Chapter 1 ↓' : ovJump.dataset.zhText; }
    if (ovP) { rememberZhText(ovP); ovP.textContent = isEn ? ovSpec[1] : ovP.dataset.zhText; }
    if (ovRoad) {
      rememberZhText(ovRoad);
      if (!ovRoad.dataset.zhHref) ovRoad.dataset.zhHref = ovRoad.getAttribute('href') || '';
      ovRoad.textContent = isEn ? '7 Role Roadmaps →' : ovRoad.dataset.zhText;
      if (isEn && ovRoad.dataset.zhHref && !ovRoad.dataset.zhHref.includes('lang=en')) {
        const [bH, hH] = ovRoad.dataset.zhHref.split('#');
        ovRoad.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
      } else if (!isEn && ovRoad.dataset.zhHref) {
        ovRoad.setAttribute('href', ovRoad.dataset.zhHref);
      }
    }
    trackOv.querySelectorAll('.track-entry-links > a:not([data-track-roadmap])').forEach(a => {
      rememberZhText(a);
      if (!a.dataset.zhHref) a.dataset.zhHref = a.getAttribute('href') || '';
      if (!isEn) {
        a.textContent = a.dataset.zhText;
        if (a.dataset.zhHref) a.setAttribute('href', a.dataset.zhHref);
        return;
      }
      a.textContent = a.dataset.zhText.includes('Agent') ? 'Agent Architecture Concept Map →' : 'OS & Kernel Foundations →';
      const rawH = a.dataset.zhHref;
      if (rawH && !rawH.includes('lang=en')) {
        const [bH, hH] = rawH.split('#');
        a.setAttribute('href', bH + (bH.includes('?') ? '&' : '?') + 'lang=en' + (hH ? '#' + hH : ''));
      }
    });
    trackOv.querySelectorAll(':scope > ol > li').forEach((li, liIdx) => {
      const pair = ovSpec[2][liIdx];
      if (!pair) return;
      const bEl = li.querySelector('b'), aEl = li.querySelector('a');
      if (bEl) { rememberZhText(bEl); bEl.textContent = isEn ? pair[0] : bEl.dataset.zhText; }
      if (aEl) { rememberZhText(aEl); aEl.textContent = isEn ? pair[1] : aEl.dataset.zhText; }
    });
    const subGrid = trackOv.querySelector('.track-subway-grid');
    if (subGrid && trackSubwayMapsEn[tKey]) {
      rememberZhHTML(subGrid);
      if (isEn) {
        const cards = [...subGrid.querySelectorAll('.tsg-card')];
        trackSubwayMapsEn[tKey].forEach(([stTitle, stDesc, startId, startLabel], idx) => {
          const c = cards[idx];
          if (!c) return;
          const st = c.querySelector('.tsg-top strong'), cnt = c.querySelector('.tsg-count'), p = c.querySelector('p'), a = c.querySelector('.tsg-link');
          if (st) st.textContent = stTitle;
          if (cnt) cnt.textContent = cnt.textContent.replace('已读 ', 'Read ').replace(/^共\s*(\d+)\s*章$/, '$1 Ch');
          if (p) p.textContent = stDesc;
          if (a) { a.textContent = 'Start: ' + startLabel + ' →'; a.href = hostedPath('/article/' + startId + '/?lang=en'); }
        });
      } else {
        subGrid.innerHTML = subGrid.dataset.zhHtml;
      }
    }
    const strip = trackOv.querySelector('.track-cockpit-strip');
    if (strip) {
      const tcStrong = strip.querySelector('.tc-top strong'), tcSpan = strip.querySelector('.tc-top span');
      if (tcStrong) { rememberZhText(tcStrong); if (isEn) { const m = tcStrong.dataset.zhText.match(/(\d+)\s*\/\s*(\d+)\s*章（(\d+%)）/); tcStrong.textContent = m ? ('Track Mastery Progress: ' + m[1] + ' / ' + m[2] + ' Chapters (' + m[3] + ')') : 'Track Mastery Progress'; } else tcStrong.textContent = tcStrong.dataset.zhText; }
      if (tcSpan) { rememberZhText(tcSpan); if (isEn) { const hm = tcSpan.dataset.zhText.match(/([0-9.]+)\s*小时/); tcSpan.textContent = hm ? ('~' + hm[1] + ' hours of core reading remaining') : '🎉 All chapters in this track completed!'; } else tcSpan.textContent = tcSpan.dataset.zhText; }
      const studioA = strip.querySelector('.tc-actions a[href*="/courses/"]');
      if (studioA) { rememberZhText(studioA); studioA.textContent = isEn ? '🎬 Watch 10-Scene Track Studio ↗' : studioA.dataset.zhText; }
      const tkBtn = strip.querySelector('[data-tc-toolkit]');
      if (tkBtn) { rememberZhText(tkBtn); tkBtn.textContent = isEn ? '🧮 Capacity & Latency Scale' : tkBtn.dataset.zhText; }
      const glBtn = strip.querySelector('[data-tc-glossary]');
      if (glBtn) { rememberZhText(glBtn); glBtn.textContent = isEn ? 'Glossary' : glBtn.dataset.zhText; }
    }
  }
  // Translate Chapter Top Action Pills & Right-TOC Extra Jump Links reversibly
  const starBtn = article.querySelector("[data-chl-star]");
  if (starBtn) { rememberZhText(starBtn); if (isEn) starBtn.textContent = starBtn.classList.contains("is-starred") ? "⭐ Bookmarked" : "☆ Bookmark"; else starBtn.textContent = starBtn.dataset.zhText; }
  const noteBtn = article.querySelector("[data-chl-note]");
  if (noteBtn) { rememberZhText(noteBtn); noteBtn.textContent = isEn ? (noteBtn.classList.contains("has-note") ? "📝 Notes Saved" : "📝 Study Notes") : noteBtn.dataset.zhText; }
  const noteDrawerEl = article.querySelector("[data-note-drawer]");
  if (noteDrawerEl) {
    const nHead = noteDrawerEl.querySelector(".cnd-head > strong"), nStat = noteDrawerEl.querySelector("[data-note-status]"), nInp = noteDrawerEl.querySelector("[data-note-input]"), nExp = noteDrawerEl.querySelector("[data-note-export]"), nCls = noteDrawerEl.querySelector("[data-note-close]");
    if (nHead) { rememberZhText(nHead); nHead.textContent = isEn ? "📝 Personal Chapter Study Notes" : nHead.dataset.zhText; }
    if (nStat) { rememberZhText(nStat); nStat.textContent = isEn ? (nInp?.value.trim() ? "Saved locally in this browser" : "Auto-saved locally in this browser") : nStat.dataset.zhText; }
    if (nInp) { if (!nInp.dataset.zhPh) nInp.dataset.zhPh = nInp.getAttribute("placeholder") || ""; nInp.setAttribute("placeholder", isEn ? "Jot down key back-of-envelope formulas, debugging commands, or interview follow-ups..." : nInp.dataset.zhPh); }
    if (nExp) { rememberZhText(nExp); nExp.textContent = isEn ? "📥 Export All Notes (.md)" : nExp.dataset.zhText; }
    if (nCls) { rememberZhText(nCls); nCls.textContent = isEn ? "Collapse Notes ▲" : nCls.dataset.zhText; }
  }
  const listenBtn = article.querySelector("[data-chl-listen]");
  const ttsBarEl = article.querySelector("[data-tts-bar]");
  if (ttsBarEl && !ttsBarEl.hidden) ttsBarEl.querySelector('[data-tts-act="stop"]')?.click();
  if (listenBtn) { rememberZhText(listenBtn); listenBtn.textContent = isEn ? "🎧 Listen" : listenBtn.dataset.zhText; }
  if (ttsBarEl) {
    const tSt = ttsBarEl.querySelector("[data-tts-status]"), tTg = ttsBarEl.querySelector('[data-tts-act="toggle"]'), tNx = ttsBarEl.querySelector('[data-tts-act="next"]'), tSp = ttsBarEl.querySelector('[data-tts-act="stop"]');
    if (tSt) { rememberZhText(tSt); tSt.textContent = isEn ? "Ready" : tSt.dataset.zhText; }
    if (tTg) { rememberZhText(tTg); tTg.textContent = isEn ? "⏸ Pause" : tTg.dataset.zhText; }
    if (tNx) { rememberZhText(tNx); tNx.textContent = isEn ? "⏭ Next" : tNx.dataset.zhText; }
    if (tSp) { rememberZhText(tSp); tSp.textContent = isEn ? "⏹ Stop" : tSp.dataset.zhText; }
  }
  const vidBtn = article.querySelector("[data-chl-video]");
  if (vidBtn) {
    rememberZhText(vidBtn);
    if (!vidBtn.dataset.zhHref) vidBtn.dataset.zhHref = vidBtn.getAttribute("href") || "";
    vidBtn.textContent = isEn ? "🎬 3-Min Studio Video" : vidBtn.dataset.zhText;
    if (vidBtn.dataset.zhHref) {
      const [bH, fH] = vidBtn.dataset.zhHref.split("#");
      vidBtn.setAttribute("href", isEn && !bH.includes("lang=en") ? (bH + (bH.includes("?") ? "&" : "?") + "lang=en" + (fH ? "#" + fH : "")) : vidBtn.dataset.zhHref);
    }
  }
  article.querySelectorAll("[data-chl-calc]").forEach(cb => { rememberZhText(cb); cb.textContent = isEn ? "🧮 Live Calculator ↓" : cb.dataset.zhText; });
  article.querySelectorAll("[data-chl-drill]").forEach(db => {
    rememberZhText(db);
    if (db.dataset.zhHref === undefined) db.dataset.zhHref = db.getAttribute("href") || "";
    const cnt = Number(db.dataset.chlDrillCnt || globalThis.__infraChapterIvCounts?.[chId] || 0);
    db.textContent = isEn
      ? (cnt ? "🃏 Drill " + cnt + " Q&As ↗" : "🃏 Drill Q&As ↗")
      : (cnt && !/\(\d+题\)/.test(db.dataset.zhText) ? "🃏 本章面试抽测 (" + cnt + "题) ↗" : db.dataset.zhText);
    db.title = isEn ? "Shortcut: I" : "快捷键：I";
    db.setAttribute("href", isEn ? (db.dataset.zhHref + (db.dataset.zhHref.includes("?") ? "&lang=en" : "?lang=en")) : db.dataset.zhHref);
  });
  article.querySelectorAll("[data-chl-labs]").forEach(lb => { rememberZhText(lb); lb.textContent = isEn ? "🔬 Reproducible Labs ↓" : lb.dataset.zhText; });
  const chlBadge = article.querySelector(".chl-badge");
  if (chlBadge) {
    rememberZhText(chlBadge);
    const secCnt = article.querySelectorAll(':scope > .article-section[id^="section-"]').length;
    chlBadge.textContent = isEn ? ("📖 Full-Chapter Deep Dive · " + secCnt + " Sections · First-Principles Derivation") : chlBadge.dataset.zhText;
  }
  const artBc = article.querySelector(".breadcrumb");
  if (artBc) {
    rememberZhHTML(artBc);
    const pId = chapterToPillarMap.get(chId) || "ai";
    const pEn = infraPillarMetaEn[pId];
    const numPrefix = ((h1?.dataset.zhText || h1?.textContent || "").match(/^[A-Z0-9.]+/) || [""])[0];
    artBc.innerHTML = isEn
      ? ('<a href="' + hostedPath('/') + '">InfraAtlas</a> / <span>' + escapeHTML(pEn ? pEn.label : "Systems") + '</span>' + (numPrefix ? ' / <span>' + escapeHTML(numPrefix) + '</span>' : ''))
      : artBc.dataset.zhHtml;
  }
  document.querySelectorAll('.toc a:not(.toc-extra-item):not([href*="#section-"])').forEach(a => {
    rememberZhText(a);
    if (a.dataset.zhHidden === undefined) a.dataset.zhHidden = a.hidden ? "1" : "0";
    if (!isEn) {
      a.textContent = a.dataset.zhText;
      a.hidden = a.dataset.zhHidden === "1";
      return;
    }
    const h = a.getAttribute("href") || "";
    const txt = a.dataset.zhText.trim();
    if (h.includes("#concept-path") || txt.includes("概念路径")) a.textContent = "Concept Path";
    else if (h.includes("#concept-review") || txt.includes("概念回顾")) a.textContent = "Concept Review";
    else if (h.includes("#chapter-experiments") || txt.includes("实验")) a.textContent = "Hands-On Labs";
    else if (h.includes("#transfer-practice") || txt.includes("迁移练习")) a.textContent = "Transfer Practice";
    else if (h.includes("#self-check") || txt.includes("自我检验")) a.textContent = "Self-Check";
    else if (h.includes("#references") || txt.includes("参考资料")) a.textContent = "References";
    else if (a.matches(".chapter-toc-level-3, .chapter-toc-level-4")) {
      const tocId = a.dataset.toc || (h.split("#")[1] || "");
      if (!tocId || /^subsection-/.test(tocId)) {
        a.hidden = true;
      } else {
        a.textContent = "↳ Case: " + tocId.replace(/-/g, " ").replace(/\b[a-z]/g, c => c.toUpperCase());
      }
    }
  });
  const sbBtn = article.querySelector("[data-chl-sandbox]");
  if (sbBtn) { rememberZhText(sbBtn); sbBtn.textContent = isEn ? "⚡ Dual-Layer Sandbox ↓" : sbBtn.dataset.zhText; }
  document.querySelectorAll(".toc .toc-extra-item").forEach(a => {
    rememberZhText(a);
    if (!isEn) { a.textContent = a.dataset.zhText; return; }
    const h = a.getAttribute("href") || "";
    if (h.includes("#chapter-sandbox")) a.textContent = "🎛️ Interactive Sandbox";
    else if (h.includes("#chapter-mental-math")) a.textContent = "🧮 Live Calculator";
    else if (h.includes("#chapter-video-lesson")) a.textContent = "🎬 3-Min Studio Video";
    else if (h.includes("#chapter-scenario-quiz") || h.includes("#chapter-quiz-card")) a.textContent = "🧪 Scenario Quiz";
  });

  let blueprint = article.querySelector(".en-edition-blueprint");
  if (isEn) {
    if (!blueprint) {
      blueprint = document.createElement("section");
      blueprint.className = "en-edition-blueprint";
      blueprint.setAttribute("aria-label", "English Systems Engineering Edition");
      const metricRows = (ed.keyMetricsEn || []).map(([mName, mVal, mWhy]) =>
        "<tr><td><strong>" + escapeHTML(mName) + "</strong></td><td><code>" + escapeHTML(mVal) + "</code></td><td>" + escapeHTML(mWhy) + "</td></tr>"
      ).join("");
      const secCards = (ed.sectionTakeawaysEn || []).map((txt, idx) =>
        "<a class=\"eeb-sec-card\" href=\"" + location.pathname + location.search + "#section-" + (idx + 1) + "\" style=\"text-decoration:none\">" +
        "<span class=\"eeb-sec-num\">Section 0" + (idx + 1) + "</span><p class=\"eeb-sec-text\">" + escapeHTML(txt) + "</p></a>"
      ).join("");
      blueprint.innerHTML =
        "<div class=\"eeb-head\"><div><span class=\"eeb-kicker\">ENGLISH SYSTEMS EDITION · FIRST-PRINCIPLES ARCHITECTURE</span>" +
        "<h2 class=\"eeb-title\">" + escapeHTML(ed.titleEn) + "</h2>" +
        "<p class=\"eeb-sub\">" + escapeHTML(ed.subtitleEn || "") + "</p></div>" +
        "<div class=\"eeb-mode-bar\"><button type=\"button\" class=\"eeb-mode-btn is-active\" data-en-mode=\"pure\">🇬🇧 Pure English</button><button type=\"button\" class=\"eeb-mode-btn\" data-en-mode=\"bilingual\">⇄ Bilingual View</button><button type=\"button\" class=\"eeb-mode-btn\" data-switch-back-zh>中文</button></div></div>" +
        "<p class=\"eeb-summary\">" + escapeHTML(ed.summaryEn || "") + "</p>" +
        (metricRows ? "<div class=\"table-wrap\"><table><thead><tr><th>Mechanism / Metric</th><th>Verified Bound</th><th>Production Engineering Impact</th></tr></thead><tbody>" + metricRows + "</tbody></table></div>" : "") +
        "<div class=\"eeb-sec-list\">" + secCards + "</div>";
      blueprint.querySelector("[data-switch-back-zh]")?.addEventListener("click", () => setInfraLang("zh"));
      blueprint.querySelectorAll("[data-en-mode]").forEach(mb => {
        mb.addEventListener("click", () => {
          const m = mb.dataset.enMode || "pure";
          try { localStorage.setItem("infraguide-en-mode", m); } catch {}
          document.documentElement.dataset.enViewMode = m;
          blueprint.querySelectorAll("[data-en-mode]").forEach(x => x.classList.toggle("is-active", x === mb));
        });
      });
      const anchor = article.querySelector(".en-interview-card") || article.querySelector(".chapter-human-lead") || h1;
      if (anchor?.after) anchor.after(blueprint);
    }
    blueprint.hidden = false;

    const savedEnMode = (() => { try { return localStorage.getItem("infraguide-en-mode") || "pure"; } catch { return "pure"; } })();
    document.documentElement.dataset.enViewMode = savedEnMode;
    blueprint.querySelectorAll("[data-en-mode]").forEach(x => x.classList.toggle("is-active", x.dataset.enMode === savedEnMode));

    if (Array.isArray(ed.analogyEn) && ed.analogyEn.length >= 2) {
      const anBox = article.querySelector(".chl-analogy");
      if (anBox) {
        rememberZhHTML(anBox);
        anBox.innerHTML = "<strong>💡 " + escapeHTML(ed.analogyEn[0]) + "</strong><p>" + escapeHTML(ed.analogyEn[1]) + "</p>";
      }
    }
    if (Array.isArray(ed.flowStepsEn) && ed.flowStepsEn.length >= 3) {
      const flStrip = article.querySelector(".chapter-flow-strip");
      if (flStrip) {
        rememberZhHTML(flStrip);
        flStrip.innerHTML = "<div class=\"cfs-head\"><span class=\"cfs-eyebrow\">VISUAL ARCHITECTURE FLOW · END-TO-END PIPELINE</span><strong>🗺️ End-to-End Systems &amp; Mechanism Walkthrough</strong></div>" +
          "<div class=\"pg-flow-grid\" role=\"list\">" + ed.flowStepsEn.map(([st, act, out]) =>
            "<div class=\"pg-flow-step\" role=\"listitem\"><div class=\"pg-flow-top\"><strong>" + escapeHTML(st) + "</strong><p>" + escapeHTML(act) + "</p></div><span class=\"pg-flow-tag\">" + escapeHTML(out) + "</span></div>"
          ).join("") + "</div>";
      }
    }

    if (Array.isArray(ed.sectionsEn) && ed.sectionsEn.length > 0) {
      article.dataset.hasFullEn = "1";
      const actLabels = ["Bottleneck", "Mechanism & Ledger", "Production Guardrail"];
      article.querySelectorAll(':scope > .article-section[id^="section-"]').forEach((sec, idx) => {
        const sEn = ed.sectionsEn[idx];
        if (!sEn) return;
        let block = sec.querySelector(".sec-en-prose-block");
        if (!block) {
          block = document.createElement("div");
          block.className = "sec-en-prose-block";
          block.innerHTML =
            "<div class=\"sec-en-gist\">🎯 " + formatLectureInline(sEn.gistEn || "") + "</div>" +
            (sEn.parasEn || []).map((pTxt, pIdx) =>
              "<p class=\"sec-en-para\"><span class=\"en-act-tag\">" + escapeHTML(actLabels[pIdx] || "Analysis") + "</span>" + formatLectureInline(pTxt) + "</p>"
            ).join("");
          const h2 = sec.querySelector("h2");
          if (h2?.after) h2.after(block);
        }
        block.hidden = false;
      });
      if (!article.dataset.enInlineGlossaryReady) {
        article.dataset.enInlineGlossaryReady = "1";
        const pIdCur = chapterToPillarMap.get(chId) || "ai";
        const catLblCur = infraPillarMetaEn[pIdCur]?.navLabel || "Systems";
        const candidates = [];
        const addTerm = (rawEn, defEn, targetCh, catLbl) => {
          if (!rawEn || !defEn) return;
          const full = String(rawEn).trim();
          const variants = [full];
          const paren = full.match(/\(([A-Za-z0-9_+/-]{3,18})\)/)?.[1];
          const lead = full.split(/\s*\(/)[0].trim();
          if (lead && lead.length >= 4 && lead !== full) variants.push(lead);
          if (paren && paren.length >= 3) variants.push(paren);
          for (const kw of variants) {
            if (kw.length >= 3 && /^[A-Za-z0-9][A-Za-z0-9_+./ -]*[A-Za-z0-9]$/.test(kw)) {
              candidates.push({ kw, title: full, def: defEn, ch: targetCh, cat: catLbl });
            }
          }
        };
        for (const [, enT, defEn] of (ed.termsEn || [])) addTerm(enT, defEn, chId, catLblCur);
        if (typeof infraEnglishEditions === "object" && infraEnglishEditions) {
          for (const [otherId, oEd] of Object.entries(infraEnglishEditions)) {
            if (otherId === chId || candidates.length >= 160) continue;
            const oPid = chapterToPillarMap.get(otherId) || "cloud";
            const oCat = infraPillarMetaEn[oPid]?.navLabel || "Systems";
            for (const [, enT, defEn] of (oEd.termsEn || []).slice(0, 2)) addTerm(enT, defEn, otherId, oCat);
          }
        }
        const uniqMap = new Map();
        for (const c of candidates) {
          const low = c.kw.toLowerCase();
          if (!uniqMap.has(low)) uniqMap.set(low, c);
        }
        const sortedTerms = [...uniqMap.values()].sort((a, b) => b.kw.length - a.kw.length);
        if (sortedTerms.length) {
          const rx = new RegExp("\\b(" + sortedTerms.map(c => c.kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\b", "gi");
          const matchedSet = new Set();
          for (const para of article.querySelectorAll(".sec-en-prose-block > .sec-en-para")) {
            if (matchedSet.size >= 14) break;
            const walker = document.createTreeWalker(para, NodeFilter.SHOW_TEXT);
            const tNodes = [];
            let tn;
            while ((tn = walker.nextNode())) {
              if (tn.nodeValue && tn.nodeValue.length >= 4 && !tn.parentElement?.closest("code, a, button, .en-act-tag, .glossary-term")) tNodes.push(tn);
            }
            for (const node of tNodes) {
              if (matchedSet.size >= 14) break;
              const txt = node.nodeValue;
              rx.lastIndex = 0;
              let m, cur = 0, frag = null;
              while ((m = rx.exec(txt)) !== null) {
                const hitTxt = m[0], low = hitTxt.toLowerCase();
                if (matchedSet.has(low) || matchedSet.size >= 14) continue;
                const spec = uniqMap.get(low);
                if (!spec) continue;
                matchedSet.add(low);
                if (!frag) frag = document.createDocumentFragment();
                if (m.index > cur) frag.appendChild(document.createTextNode(txt.slice(cur, m.index)));
                const sp = document.createElement("span");
                sp.className = "glossary-term";
                sp.tabIndex = 0;
                sp.setAttribute("role", "button");
                sp.dataset.enTerm = spec.title;
                sp.dataset.enTermDef = spec.def;
                sp.dataset.enTermCh = spec.ch;
                sp.dataset.enTermCat = spec.cat;
                sp.textContent = hitTxt;
                frag.appendChild(sp);
                cur = m.index + hitTxt.length;
              }
              if (frag) {
                if (cur < txt.length) frag.appendChild(document.createTextNode(txt.slice(cur)));
                node.replaceWith(frag);
              }
            }
          }
        }
      }
    }

    // Translate 3-card Chapter Story Bridge, Calc Card Header, Q&A Recap & Deep Walkthrough Header
    const csb = article.querySelector(".chapter-story-bridge");
    if (csb) {
      rememberZhHTML(csb);
      const cards = [...csb.querySelectorAll(".csb-card")];
      cards.forEach((c, ci) => {
        const kick = c.querySelector(".csb-kicker"), st = c.querySelector("strong"), p = c.querySelector("p");
        const hrefM = (c.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//);
        const linkEd = hrefM ? getChapterEnBrief(hrefM[1]) : null;
        if (ci === 0) {
          if (kick) kick.textContent = linkEd ? "⬅️ Previous Foundation" : "🌟 Pillar Entry Point";
          if (st && linkEd) { const num = (st.textContent.match(/^[A-Z0-9.]+/) || [""])[0]; st.textContent = (num ? num + " " : "") + linkEd.dirTitleEn; }
          else if (st) st.textContent = "Zero Hidden Prerequisites";
          if (p) p.textContent = linkEd ? (linkEd.subtitleEn || linkEd.summaryEn || "") : "Builds intuition from first principles with concrete numbers and runnable verification.";
        } else if (ci === 1) {
          if (kick) { const numM = kick.textContent.match(/（([^）]+)）/); kick.textContent = "📍 This Chapter's Core Breakthrough" + (numM ? " (" + numM[1] + ")" : ""); }
          if (st) st.textContent = ed.titleEn || "";
          if (p) p.textContent = ed.subtitleEn || "";
        } else if (ci === 2) {
          if (kick) kick.textContent = linkEd ? "➡️ Where to Go Next" : "🏁 Track Capstone";
          if (st && linkEd) { const num = (st.textContent.match(/^[A-Z0-9.]+/) || [""])[0]; st.textContent = (num ? num + " " : "") + linkEd.dirTitleEn; }
          else if (st) st.textContent = "Ready for Interview Drills & Labs";
          if (p) p.textContent = linkEd ? (linkEd.subtitleEn || linkEd.summaryEn || "") : "Validate end-to-end mastery in the 402-Q Interview Hub and reproducible labs.";
        }
      });
    }
    const calcCard = article.querySelector(".chapter-calc-card");
    if (calcCard) {
      const cEye = calcCard.querySelector(".ccc-head .cfs-eyebrow");
      const cH2 = calcCard.querySelector(".ccc-head h2");
      const cP = calcCard.querySelector(".ccc-head p");
      if (cEye) { rememberZhText(cEye); cEye.textContent = "MENTAL MATH · BACK-OF-ENVELOPE LEDGER"; }
      if (cH2) { rememberZhText(cH2); cH2.textContent = "🧮 Quantitative Capacity & Latency Ledger: " + (ed.dirTitleEn || ed.titleEn); }
      if (cP) { rememberZhText(cP); cP.textContent = ed.subtitleEn || ""; }
      let enTk = calcCard.querySelector(".pg-en-takeaway");
      if (!enTk && ed.summaryEn) {
        enTk = document.createElement("div");
        enTk.className = "pg-takeaway pg-en-takeaway";
        enTk.innerHTML = "<b>🎯 First-Principles Quantitative Takeaway: </b>" + escapeHTML(ed.summaryEn);
        calcCard.appendChild(enTk);
      }
      if (enTk) enTk.hidden = false;
    }
    const qnaRecap = article.querySelector(".chapter-qna-recap");
    if (qnaRecap && Array.isArray(ed.sectionTakeawaysEn) && ed.sectionTakeawaysEn.length >= 2) {
      const qEye = qnaRecap.querySelector(".cqr-eyebrow");
      const qH2 = qnaRecap.querySelector(".cqr-head h2");
      const qMask = qnaRecap.querySelector("[data-qna-mask-toggle]");
      if (qEye) { rememberZhText(qEye); qEye.textContent = "QUICK RECAP · ACTIVE RECALL"; }
      if (qH2) { rememberZhText(qH2); qH2.textContent = "💬 Before Closing This Chapter: Can You Defend These 3 Core Trade-Offs?"; }
      if (qMask) { rememberZhText(qMask); qMask.textContent = qMask.getAttribute("aria-pressed") === "true" ? "👁️ Reveal All Answers" : "🙈 Mask Answers to Self-Test"; }
      const qListEl = qnaRecap.querySelector(".pg-qna-list");
      if (qListEl) {
        rememberZhHTML(qListEl);
        qListEl.dataset.enRendered = "1";
        const pairs = [
          [ed.interviewPitchEn?.questionEn || ("How do you summarize the core architecture of " + ed.titleEn + " in 60 seconds?"), ed.interviewPitchEn?.pitchEn || ed.summaryEn],
          ["What is the primary quantitative invariant in " + ((ed.sectionTitlesEn && ed.sectionTitlesEn[0]) || "Section 01") + "?", ed.sectionTakeawaysEn[0]],
          ["What production guardrail prevents tail-latency or correctness regressions in " + ((ed.sectionTitlesEn && ed.sectionTitlesEn[ed.sectionTitlesEn.length - 1]) || "production") + "?", ed.interviewPitchEn?.followUpEn || ed.sectionTakeawaysEn[ed.sectionTakeawaysEn.length - 1]]
        ];
        qListEl.innerHTML = pairs.map(([qT, aT]) =>
          '<div class="pg-qna-card"><strong>💬 ' + escapeHTML(qT) + '</strong><p class="pg-qna-ans">' + escapeHTML(aT) + '</p><button type="button" class="pg-qna-peek" hidden>👁️ Click to Reveal Answer</button></div>'
        ).join("");
      }
    }
    const dwSec = article.querySelector(".deep-walkthrough-section");
    if (dwSec) {
      const dwEye = dwSec.querySelector(".dw-eyebrow"), dwH3 = dwSec.querySelector(".dw-head h3"), dwP = dwSec.querySelector(".dw-head p"), dwCap = dwSec.querySelector("figcaption");
      if (dwEye) { rememberZhText(dwEye); dwEye.textContent = "INDUSTRIAL END-TO-END ARCHITECTURE DEEP DIVE"; }
      if (dwH3) { rememberZhText(dwH3); dwH3.textContent = "End-to-End Production Architecture & Dataflow: " + (ed.titleEn || ""); }
      if (dwP) { rememberZhText(dwP); dwP.textContent = ed.summaryEn || ""; }
      if (dwCap) { rememberZhText(dwCap); dwCap.textContent = "Figure: Production-grade end-to-end dataflow, subsystem boundaries, and critical-path invariants."; }
    }

    // Translate inline 16:9 video card & helper badges cleanly in EN mode
    const vidCard = article.querySelector(".chapter-video-card");
    if (vidCard) {
      vidCard.setAttribute("aria-label", "16:9 Narrated Animated Studio Episode");
      const vBadge = vidCard.querySelector(".cvc-badge");
      const vStrong = vidCard.querySelector(".cvc-meta strong");
      const vExt = vidCard.querySelector(".cvc-ext");
      const vPlay = vidCard.querySelector("[data-cvc-play]");
      const vPTitle = vidCard.querySelector(".cvc-poster-title");
      const vPHook = vidCard.querySelector(".cvc-poster-hook");
      const vPSub = vidCard.querySelector(".cvc-poster-sub");
      if (vBadge) { rememberZhText(vBadge); vBadge.textContent = vBadge.dataset.zhText.replace("16:9 配音视频课", "16:9 Animated Studio"); }
      if (vStrong) { rememberZhText(vStrong); vStrong.textContent = "Visual Walkthrough: Watch the 3-minute animated flow & state transitions"; }
      if (vExt) {
        rememberZhText(vExt);
        if (!vExt.dataset.zhHref) vExt.dataset.zhHref = vExt.getAttribute("href") || "";
        vExt.textContent = "Full Studio ↗";
        if (vExt.dataset.zhHref && !vExt.dataset.zhHref.includes("lang=en")) {
          const [bH, fH] = vExt.dataset.zhHref.split("#");
          vExt.setAttribute("href", bH + (bH.includes("?") ? "&" : "?") + "lang=en" + (fH ? "#" + fH : ""));
        }
      }
      if (vPlay) {
        if (!vPlay.dataset.zhAria) vPlay.dataset.zhAria = vPlay.getAttribute("aria-label") || "";
        vPlay.setAttribute("aria-label", "Play inline 16:9 Studio episode" + (ed.titleEn ? ": " + ed.titleEn : ""));
      }
      if (vPTitle && ed.titleEn) { rememberZhText(vPTitle); vPTitle.textContent = ed.titleEn; }
      if (vPHook && ed.subtitleEn) { rememberZhText(vPHook); vPHook.textContent = "💡 Key Insight: " + ed.subtitleEn; }
      if (vPSub) { rememberZhText(vPSub); vPSub.textContent = "Click to play inline · Synchronized voiceover + 16:9 animated architecture diagram"; }
    }
    article.querySelectorAll(".fhg-badge").forEach(el => { rememberZhText(el); el.textContent = "👀 Architecture Diagram Guide"; });
    article.querySelectorAll(".fhg-dl").forEach(el => { rememberZhText(el); el.textContent = "Download Vector SVG ↗"; });
    article.querySelectorAll(".sec-inline-table-head").forEach(el => { rememberZhHTML(el); el.innerHTML = "<span>📊 Quantitative Mechanism &amp; Trade-Off Matrix</span><small>Verify alongside section back-of-envelope numbers</small>"; });
    article.querySelectorAll(".sec-inline-code-head").forEach(el => { rememberZhHTML(el); el.innerHTML = "<span>💻 Reference Implementation &amp; CLI Snippet</span><small>Executable verification excerpt</small>"; });
    article.querySelectorAll(".section-lab-drawer > summary").forEach(el => { rememberZhText(el); el.textContent = "🔬 Expand Full Verification Script, Derivation & Raw Output"; });
    article.querySelectorAll(".chapter-advanced-drawer > summary").forEach(el => { rememberZhText(el); el.textContent = "🏗️ Expand Industrial End-to-End Architecture Deep Dive & Production Code"; });
    article.querySelectorAll("details.guided-contract > summary").forEach(el => { rememberZhText(el); el.textContent = "Prerequisites & Verification Contract"; });
    article.querySelectorAll("details.chapter-practice > summary").forEach(el => { rememberZhText(el); el.textContent = "Practice, Concept Review & Self-Check"; });
    article.querySelectorAll("details.chapter-further > summary, details.references > summary").forEach(el => { rememberZhText(el); el.textContent = "References & Further Reading"; });
    article.querySelectorAll('a.inline-link[href*="/roadmap/"]').forEach(el => { rememberZhText(el); el.textContent = "7 Role Roadmaps →"; });
    article.querySelectorAll("nav.article-nav a").forEach(a => {
      rememberZhHTML(a);
      const isPrev = a.dataset.readingDirection !== "next";
      const sm = a.querySelector("small");
      const rawSm = sm ? sm.textContent : "";
      const minM = rawSm.match(/(\d+)\s*(?:分钟|min)/);
      const doneBadge = (rawSm.includes("已读") || rawSm.includes("✓")) ? " · ✓ Read" : "";
      const smEn = isPrev
        ? (rawSm.includes("开始之前") ? "← Before You Begin" : ("← Previous Chapter" + (minM ? " · ~" + minM[1] + " min" : "") + doneBadge))
        : ("Next Chapter" + (minM ? " · ~" + minM[1] + " min" : "") + doneBadge + " →");
      const targetCh = (a.getAttribute("href") || "").match(/\/article\/([a-z0-9-]+)\//)?.[1];
      const tBrief = targetCh ? getChapterEnBrief(targetCh) : null;
      const tMeta = targetCh && typeof articleById === "function" ? articleById(targetCh) : null;
      const titleEn = tBrief?.dirTitleEn
        ? ((tMeta?.number ? tMeta.number + " " : "") + tBrief.dirTitleEn)
        : ((a.getAttribute("href") || "").includes("/roadmap/") ? "Complete Track Roadmap" : (tBrief?.titleEn || "Continue Reading"));
      a.innerHTML = "<small>" + escapeHTML(smEn) + "</small>" + escapeHTML(titleEn);
      const curHref = a.getAttribute("href") || "";
      if (curHref && !curHref.includes("lang=en")) {
        const [bH, hH] = curHref.split("#");
        a.setAttribute("href", bH + (bH.includes("?") ? "&" : "?") + "lang=en" + (hH ? "#" + hH : ""));
      }
    });
    article.querySelectorAll(".chapter-map-link").forEach(el => { rememberZhText(el); el.textContent = "Module Concept Graph →"; });
    article.querySelectorAll("details.chapter-lab-links > summary").forEach(el => {
      rememberZhText(el);
      const cnt = (el.dataset.zhText.match(/\d+/) || [""])[0];
      el.textContent = "Hands-On Verification Labs" + (cnt ? " (" + cnt + ")" : "");
    });
    article.querySelectorAll("details.chapter-lab-links ul li").forEach((li, lIdx) => {
      const mainA = li.querySelector("a:not(.chapter-lab-evidence)"), evA = li.querySelector("a.chapter-lab-evidence"), bSp = li.querySelector("span");
      if (mainA) {
        rememberZhText(mainA);
        const hFrag = ((mainA.getAttribute("href") || "").split("#")[1] || ("verification-" + (lIdx + 1))).replace(/-/g, " ");
        mainA.textContent = "Lab #" + (lIdx + 1) + ": " + hFrag + " →";
      }
      if (bSp) { rememberZhText(bSp); bSp.textContent = bSp.dataset.zhText.includes("含") ? "Includes Target-Env Steps" : "Target-Env Runbook"; }
      if (evA) { rememberZhText(evA); evA.textContent = "Execution Record ↗"; }
    });
    article.querySelectorAll(".code-block .code-toolbar > span").forEach(sp => {
      if (!/[\u4e00-\u9fff]/.test(sp.dataset.zhHtml || sp.innerHTML)) return;
      rememberZhHTML(sp);
      const sm = sp.querySelector("small");
      sp.innerHTML = "Reference Listing " + (sm ? sm.outerHTML : "");
    });
    article.querySelectorAll(".article-section .code-block").forEach(cb => {
      const codeEl = cb.querySelector("pre, code");
      if (codeEl && /[\u4e00-\u9fff]/.test(codeEl.textContent || "")) {
        cb.dataset.hasCjkCode = "1";
        if (cb.previousElementSibling?.classList.contains("sec-inline-code-head")) {
          cb.previousElementSibling.dataset.hasCjkCode = "1";
        }
      }
    });
    article.querySelectorAll("button[data-copy-code]").forEach(btn => { rememberZhText(btn); if (btn.dataset.zhText === "Copy") btn.dataset.zhText = "复制代码"; btn.textContent = "Copy"; });
    article.querySelectorAll("p[data-download-note] a[download]").forEach(a => {
      rememberZhText(a);
      const zipM = (a.getAttribute("href") || a.dataset.zhText).match(/([A-Za-z0-9_.-]+\.zip)/i);
      a.textContent = "📦 Download Full Lab Archive" + (zipM ? " (" + zipM[1] + ")" : "") + " ↗";
    });
    const rAct = article.querySelector(".reader-actions");
    if (rAct) {
      const raH2 = rAct.querySelector(":scope > h2"), raDets = rAct.querySelectorAll(":scope > details");
      if (raH2) { rememberZhText(raH2); raH2.textContent = "Feedback & Share Chapter"; }
      const d0 = raDets[0], d1 = raDets[1];
      if (d0) {
        const s0 = d0.querySelector(":scope > summary"), l0 = d0.querySelectorAll("label"), b0 = d0.querySelector("[data-download-note]"), n0 = d0.querySelector(".evidence-note");
        if (s0) { rememberZhText(s0); s0.textContent = "Save Personal Exercise Results & Study Feedback"; }
        if (l0[0]?.firstChild?.nodeType === 3) { if (!l0[0].dataset.zhLbl) l0[0].dataset.zhLbl = l0[0].firstChild.nodeValue; l0[0].firstChild.nodeValue = "My Exercise Calculation or Lab Output"; }
        if (l0[1]?.firstChild?.nodeType === 3) { if (!l0[1].dataset.zhLbl) l0[1].dataset.zhLbl = l0[1].firstChild.nodeValue; l0[1].firstChild.nodeValue = "Questions or Edge Cases to Revisit"; }
        const ta0 = d0.querySelector("[data-reader-answer]"), ta1 = d0.querySelector("[data-reader-question]");
        if (ta0) { if (!ta0.dataset.zhPh) ta0.dataset.zhPh = ta0.placeholder || ""; ta0.placeholder = "Record your back-of-envelope numbers or key lab takeaway..."; }
        if (ta1) { if (!ta1.dataset.zhPh) ta1.dataset.zhPh = ta1.placeholder || ""; ta1.placeholder = "Note a specific assumption, code line, or follow-up question..."; }
        if (b0) { rememberZhText(b0); b0.textContent = "Download Study Log (.txt) ↓"; }
        if (n0) { rememberZhText(n0); n0.textContent = "Stored locally only — nothing is transmitted automatically."; }
      }
      if (d1) {
        const s1 = d1.querySelector(":scope > summary"), l1 = d1.querySelector("label"), n1 = d1.querySelector(".evidence-note"), inp1 = d1.querySelector(".share-url");
        if (s1) { rememberZhText(s1); s1.textContent = "Share This Chapter"; }
        if (l1?.firstChild?.nodeType === 3) { if (!l1.dataset.zhLbl) l1.dataset.zhLbl = l1.firstChild.nodeValue; l1.firstChild.nodeValue = "Canonical Chapter Link"; }
        if (n1) { rememberZhText(n1); n1.textContent = "Click to select or copy the canonical chapter URL."; }
        if (inp1 && !d1.querySelector("[data-copy-share-url]")) {
          const cpBtn = document.createElement("button");
          cpBtn.type = "button";
          cpBtn.className = "btn secondary";
          cpBtn.dataset.copyShareUrl = "1";
          cpBtn.style.marginTop = "8px";
          cpBtn.textContent = "📋 Copy Chapter Link";
          cpBtn.addEventListener("click", () => {
            const enNow = typeof getInfraLang === "function" && getInfraLang() === "en";
            const urlVal = inp1.value + (enNow && !inp1.value.includes("lang=en") ? "?lang=en" : "");
            navigator.clipboard?.writeText?.(urlVal)?.catch?.(() => {});
            cpBtn.textContent = enNow ? "✅ Link Copied!" : "✅ 已复制链接！";
            setTimeout(() => { cpBtn.textContent = (typeof getInfraLang === "function" && getInfraLang() === "en") ? "📋 Copy Chapter Link" : "📋 复制章节链接"; }, 1500);
          });
          inp1.after(cpBtn);
        } else if (d1.querySelector("[data-copy-share-url]")) {
          d1.querySelector("[data-copy-share-url]").textContent = "📋 Copy Chapter Link";
        }
      }
    }
    const mCard = article.querySelector(".chapter-mastery-card");
    if (mCard) {
      const mH2 = mCard.querySelector(".mastery-head h2"), mFootSp = mCard.querySelector(".mastery-foot > span");
      const mTexts = [...mCard.querySelectorAll(".mastery-text")];
      if (mH2) { rememberZhText(mH2); mH2.textContent = "Active Recall: Can You Explain These " + mTexts.length + " Core Mechanisms Without Looking?"; }
      mTexts.forEach((mt, idx) => {
        const tk = (ed.sectionTakeawaysEn && ed.sectionTakeawaysEn[idx]) || ed.subtitleEn || "";
        if (tk) { rememberZhText(mt); mt.textContent = tk; }
      });
      if (mFootSp) { rememberZhText(mFootSp); mFootSp.textContent = "Click any checkpoint to save · Reinforce immediately:"; }
      const bEx = mCard.querySelector('[data-mastery-open="exercise"]'), bRev = mCard.querySelector('[data-mastery-open="review"]'), bIv = mCard.querySelector('[data-mastery-open="interview"]'), bTk = mCard.querySelector('[data-mastery-open="toolkit"]');
      if (bEx) { rememberZhText(bEx); bEx.textContent = "✍️ Transfer Exercise ↓"; }
      if (bRev) { rememberZhText(bRev); bRev.textContent = "🎯 Interview Pitch & Review ↓"; }
      if (bIv) { rememberZhText(bIv); bIv.textContent = "🃏 Flashcard Drill ↗"; }
      if (bTk) { rememberZhText(bTk); bTk.textContent = "🧮 Capacity & Latency Scale"; }
      mCard._syncMasteryLang?.();
    }

    const interviewCard = article.querySelector("details.en-interview-card");
    if (interviewCard) interviewCard.open = true;

    article.querySelectorAll(":scope > .article-section[id^=\"section-\"]").forEach((sec, idx) => {
      const tk = ed.sectionTakeawaysEn?.[idx];
      if (!tk) return;
      let banner = sec.querySelector(".sec-en-takeaway-banner");
      if (!banner) {
        banner = document.createElement("div");
        banner.className = "sec-en-takeaway-banner";
        banner.innerHTML = "<strong>🇬🇧 Section " + String(idx + 1).padStart(2, "0") + " Key Takeaway:</strong><span>" + escapeHTML(tk) + "</span>";
        const h2 = sec.querySelector("h2");
        if (h2?.after) h2.after(banner);
      }
      banner.hidden = false;
    });
    article.querySelectorAll("details").forEach(det => {
      if (det.classList.contains("en-interview-card") || det.closest(".en-interview-card, .en-edition-blueprint")) return;
      const sum = det.querySelector(":scope > summary");
      if (!sum) return;
      const cur = (sum.textContent || "").trim();
      if (!/[\u4e00-\u9fff]/.test(cur)) return;
      rememberZhText(sum);
      const codeM = cur.match(/^(?:展开完整\s*)?([A-Za-z0-9_./-]+\.[A-Za-z0-9]+)\s*(?:完整源码)?/);
      if (codeM || det.classList.contains("full-code")) {
        const fn = codeM ? codeM[1] : (cur.match(/([A-Za-z0-9_./-]+\.[A-Za-z0-9]+)/)?.[1] || "Source");
        sum.textContent = "Expand Full Source (" + fn + ") · Byte-Identical to Archive";
      } else if (det.querySelector("[data-attention-demo]")) {
        sum.textContent = "Interactive 4-Position Causal Mask & Value Perturbation Lab";
      } else if (det.querySelector("#scaling-demo, #sinusoidal-position-demo, [data-training-topology]")) {
        sum.textContent = "Interactive Parameter & Topology Sandbox";
      } else {
        det.dataset.zhLegacyDetail = "1";
      }
    });
  } else {
    if (blueprint) blueprint.hidden = true;
    delete article.dataset.hasFullEn;
    article.querySelectorAll(".sec-en-takeaway-banner, .sec-en-prose-block").forEach(b => { b.hidden = true; });
    const anBox = article.querySelector(".chl-analogy"); if (anBox?.dataset.zhHtml !== undefined) anBox.innerHTML = anBox.dataset.zhHtml;
    const flStrip = article.querySelector(".chapter-flow-strip"); if (flStrip?.dataset.zhHtml !== undefined) flStrip.innerHTML = flStrip.dataset.zhHtml;
    const csb = article.querySelector(".chapter-story-bridge"); if (csb?.dataset.zhHtml !== undefined) csb.innerHTML = csb.dataset.zhHtml;
    const qListEl = article.querySelector(".chapter-qna-recap .pg-qna-list"); if (qListEl?.dataset.zhHtml !== undefined) qListEl.innerHTML = qListEl.dataset.zhHtml;
    article.querySelectorAll(".pg-en-takeaway").forEach(el => { el.hidden = true; });
    article.querySelectorAll(".ccc-head .cfs-eyebrow, .ccc-head h2, .ccc-head p, .cqr-eyebrow, .cqr-head h2, [data-qna-mask-toggle], .dw-eyebrow, .dw-head h3, .dw-head p, .deep-walkthrough-section figcaption").forEach(el => { if (el.dataset.zhText !== undefined) el.textContent = el.dataset.zhText; });
    article.querySelectorAll(".fhg-badge, .fhg-dl, .section-lab-drawer > summary, p[data-download-note] a[download], .chapter-advanced-drawer > summary, details.guided-contract > summary, details.chapter-practice > summary, details.chapter-further > summary, details.references > summary, a.inline-link[href*=\"/roadmap/\"], .chapter-map-link, details.chapter-lab-links > summary, details.chapter-lab-links ul li a, details.chapter-lab-links ul li span, button[data-copy-code], .chapter-mastery-card .mastery-head h2, .chapter-mastery-card .mastery-text, .chapter-mastery-card .mastery-foot > span, .chapter-mastery-card [data-mastery-open], .cvc-badge, .cvc-meta strong, .cvc-ext, .cvc-poster-title, .cvc-poster-hook, .cvc-poster-sub").forEach(el => { if (el.dataset.zhText !== undefined) el.textContent = el.dataset.zhText; });
    article.querySelectorAll(".sec-inline-table-head, .sec-inline-code-head, .code-block .code-toolbar > span, nav.article-nav a").forEach(el => { if (el.dataset.zhHtml !== undefined) el.innerHTML = el.dataset.zhHtml; });
    const rActZh = article.querySelector(".reader-actions");
    if (rActZh) {
      rActZh.querySelectorAll("h2, details > summary, [data-download-note], .evidence-note").forEach(el => { if (el.dataset.zhText !== undefined) el.textContent = el.dataset.zhText; });
      rActZh.querySelectorAll("label").forEach(l => { if (l.dataset.zhLbl && l.firstChild?.nodeType === 3) l.firstChild.nodeValue = l.dataset.zhLbl; });
      rActZh.querySelectorAll("textarea").forEach(ta => { if (ta.dataset.zhPh !== undefined) ta.placeholder = ta.dataset.zhPh; });
      const cpBtn = rActZh.querySelector("[data-copy-share-url]");
      if (cpBtn) cpBtn.textContent = "📋 复制章节链接";
    }
    article.querySelectorAll("details[data-zh-legacy-detail]").forEach(det => { delete det.dataset.zhLegacyDetail; });
    article.querySelectorAll("details > summary").forEach(sum => { if (sum.dataset.zhText !== undefined) sum.textContent = sum.dataset.zhText; });
    article.querySelector(".chapter-mastery-card")?._syncMasteryLang?.();
    const vidCardZh = article.querySelector(".chapter-video-card");
    if (vidCardZh) {
      vidCardZh.setAttribute("aria-label", "本章配套 16:9 配音动画视频剧场");
      const vExtZh = vidCardZh.querySelector(".cvc-ext"), vPlayZh = vidCardZh.querySelector("[data-cvc-play]");
      if (vExtZh?.dataset.zhHref) vExtZh.setAttribute("href", vExtZh.dataset.zhHref);
      if (vPlayZh?.dataset.zhAria) vPlayZh.setAttribute("aria-label", vPlayZh.dataset.zhAria);
    }
  }
  document.querySelectorAll(".reader-resume a").forEach(a => {
    rememberZhText(a);
    if (!isEn) {
      a.textContent = a.dataset.zhText;
      return;
    }
    const hashId = (a.getAttribute("href") || "").split("#")[1] || "";
    const targetEl = hashId ? document.getElementById(hashId) : null;
    let enHeading = "";
    if (targetEl) {
      const hEl = targetEl.matches("h2,h3,h4,summary") ? targetEl : targetEl.querySelector("h2,h3,summary");
      const cand = (hEl?.textContent || "").trim();
      if (cand && !/[\u4e00-\u9fff]/.test(cand)) enHeading = cand;
    }
    if (!enHeading) {
      const secM = hashId.match(/section-(\d+)/i) || a.dataset.zhText.match(/(\d{2})\s*·/);
      enHeading = secM ? ("Section " + String(secM[1]).padStart(2, "0")) : "Saved Position";
    }
    a.textContent = "Resume reading: " + enHeading + " ↓";
  });
}



  globalThis.__infraHomeRequestHopsEn = homeRequestHopsEn;
  globalThis.__infraFullStackAtlasFloorsEn = fullStackAtlasFloorsEn;
  globalThis.__infraFullStackAtlasBlocksEn = fullStackAtlasBlocksEn;
  globalThis.__infraDecisionTreesEnData = decisionTreesEnData;
  globalThis.__infraTrackSubwayMapsEn = trackSubwayMapsEn;
  return {
    homeRequestHopsEn,
    fullStackAtlasFloorsEn,
    fullStackAtlasBlocksEn,
    decisionTreesEnData,
    liveCalcEnSpecs,
    infraPillarMetaEn,
    infraModuleMetaEn,
    buildEnglishMicroSim,
    buildEnglishScenarioQuiz,
    trackSubwayMapsEn,
    syncSidebarEnglish,
    openEnglishGlossaryDialog,
    openEnglishToolkitDialog,
    applyInfraLanguage: applyInfraLanguageFull
  };
};
