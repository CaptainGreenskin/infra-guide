# Frontier Systems & Cloud Infrastructure Lab (`frontier-systems-cloud`)

纯 Python 3 标准库确定性复算实验（零外部依赖），覆盖第 01–04 层四章前沿基础设施账本：

1. **硅光 CPO、OCS 光电路交换与百千瓦液冷供电 (`cpo-ocs-liquid-power`)**：对比 576 端口 1.6T 可插拔光模块（`13.824 kW`）与共封装光学 CPO（`3.744 kW`，立省 `10.08 kW` / `3.69×`），核算 72 卡同步脉冲阶跃 `68.4 kW` 与冷板液冷 `134.5 L/min` 流量契约。
2. **可编程调度 `sched_ext` 与大页内存架构 (`sched-ext-hugepages`)**：核算 `128 GiB` 工作集下 4 KiB / 2 MiB / 1 GiB 页表项规模、STLB 覆盖半径扩展 `512.0×`、预留 `hugetlbfs` 消除 THP 同步内存规整抖动（`233.3×` P999 收敛）以及 `sched_ext` LLC 局部队列派发加速。
3. **存算分离云原生数据库内核 (`serverless-wal-pageserver`)**：对比传统 `8192 B` 脏页刷盘与 Safekeeper `128 B` 纯 WAL 仲裁（`64.0×` 网络减负），复算 50 个 CI 预览分支下 LSN 写时复制克隆节省 `97.99%` 存储容量。
4. **Cilium eBPF 无 Sidecar 数据面与 Shuffle Sharding 单元化 (`cilium-ebpf-cell-architecture`)**：对比 20,000 Service 下线性 `iptables` 与 eBPF Maglev `O(1)` 查表（`40.0×` 提速），并严格计算 `C(64, 4) = 635,376` 虚拟混洗分片带来的 `39,711×` 吵闹邻居隔离增益。

## 运行命令

```bash
python3 -B frontier_systems_lab.py
```
