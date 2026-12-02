# 硬件体系与智算互连实验：缓存伪共享、脉动阵列、PCIe/NVMe 写放大与超节点光网账本

本实验用纯 Python 3 标准库复算硬件体系层的四组关键物理账本，零外部依赖即可在任意机器运行核对。

## 运行命令

```sh
python3 -B hardware_fabric_lab.py > result.json
python3 -m json.tool result.json
```

## 四组确定性物理账本

1. **`cache_numa_cxl`**：64B 缓存行伪共享导致百万次 MESI 无效化乒乓 vs 64B 对齐填充降为 1 次冷加载；DDR5 8 通道（`307.2 GB/s`）与 HBM3e（`3350 GB/s`，`10.91×`）带宽鸿沟。
2. **`systolic_vs_simt`**：`128×128` 权重驻留脉动阵列把 `128³` 矩阵块片上 SRAM 读写从 `4,194,304` 次压降至 `49,152` 次（`85.33×` 减负）。
3. **`pcie_and_nvme`**：PCIe Gen5 x16 单向有效载荷带宽 `63.02 GB/s`、同 Switch P2P 1 跳直通 vs 绕主存 4 跳；NAND 随机覆写垃圾回收写放大 `WAF = 3.2` vs 顺序追加 `1.05`。
4. **`fabric_and_power`**：NVLink5 超节点（`1800 GB/s`）与 400G RoCEv2（`50 GB/s`）的 `36×` 带宽比、64 端口三层胖树集群规模与 `126 kW` 单柜液冷热预算。
