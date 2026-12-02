# 系统内核、存储引擎、混合检索与微虚机隔离实验账本

本实验使用纯 Python 3 标准库复算操作系统内核、LSM/列存、HNSW 向量混合检索与 Firecracker 微虚拟机的四组核心工程账本。

## 运行命令

```sh
python3 -B systems_storage_lab.py > result.json
python3 -m json.tool result.json
```

## 核验指标

1. **`io_uring_and_ebpf`**：`io_uring` 64-SQE 批提交减少 `64×` 特权级切换（SQPOLL 稳态 `0` 次陷入），eBPF `sockmap` 将本机转发延迟从 `14.4 us` 压至 `1.8 us`（`8.0×`）。
2. **`lsm_and_columnar`**：10 bits/key 布隆过滤器把四层 LSM 点查期望磁盘读控制在 `1.0246` 次；64 列宽表投影 3 列叠加编码压缩实现 `68.27×` 扫描减负。
3. **`hnsw_and_hybrid_rrf`**：百万维向量 `HNSW FP16`（`2082.8 MiB`）与 `IVF-PQ`（`68.7 MiB`，`30.32×` 压缩）显存对比，以及租户前置过滤 `RRF(k=60)` 零跨租户泄漏核验。
4. **`microvm_and_snapshot`**：Firecracker 冷启动（`125 ms`）与 UFFD 按需缺页快照克隆（`9.5 ms`，`13.16×` 提速）及 seccomp 白名单收敛 `89.3%` 系统调用暴露面。
