# AI Data 大模型数据工程实验：MinHash 去重防污染、BFD 序列装箱掩码、防坍缩拒绝采样与异构数据飞轮

本实验用纯 Python 3 标准库实现一线大模型团队 `AI Data` 全生命周期的四组核心机制核对，零外部依赖即可复现全部数值。

## 运行命令

```sh
python3 -B ai_data_engine_lab.py > result.json
python3 -m json.tool result.json
```

## 四组确定性核对内容

1. **`minhash_and_decontam`**：128 哈希（`16 bands × 8 rows`）S-曲线概率阈值（`J=0.5 → 6.07%`，`J=0.85 → 99.01%`）、近似重复文档剔除与 5-gram 评测集防污染拦截。
2. **`packing_and_mixing`**：Best-Fit Decreasing（BFD）装箱将 6 条不等长样本从 6 个槽（Padding 空算浪费 `52.8%`）压实进 3 个槽（浪费仅 `5.6%`），并校验跨文档 `cu_seqlens` 阻断 `100` 条越界注意力边。
3. **`synthetic_and_rejection`**：量化模型递归自吞噬导致的主题熵坍缩（`3.12 → 0.84 bits`）vs 外部知识种子锚定多样性（`2.96 bits`），配合沙箱执行拒绝采样过滤作弊轨迹并挖掘 DPO 硬负例。
4. **`ray_pipeline_and_flywheel`**：多模态解码 CPU 瓶颈导致 GPU 利用率跌至 `25%` vs 异构流式弹性扩缩拉升至 `96%`，以及带隐私脱敏门禁的线上难例挖掘飞轮。
