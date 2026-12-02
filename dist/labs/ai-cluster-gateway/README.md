# 万卡训练集群 Goodput 与多租户推理网关路由实验账本

本实验使用纯 Python 3 标准库复算万卡训练集群故障恢复有效算力（Goodput）与大模型推理网关负载有界前缀亲和路由的定量收益。

## 运行命令

```sh
python3 -B ai_cluster_gateway_lab.py > result.json
python3 -m json.tool result.json
```

## 核验指标

1. **`megascale_goodput`**：1250 台 8 卡节点平均 `2.88 小时` 发生一次硬件/光模块故障；异步主机锁页内存快照与热备重配把集群 Goodput 从 `0.3784` 提升至 `0.5243`（每天挽回 `64,844` 有效卡时）。
2. **`prefix_affinity_gateway`**：16 副本集群下带负载上限的前缀亲和哈希把 KV 缓存命中率从轮询的 `20.0%` 提升至 `95.0%`，平均首字延迟（TTFT）从 `1564.0 ms` 降至 `229.0 ms`（`6.83×` 提速）。
