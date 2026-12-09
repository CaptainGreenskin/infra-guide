# Frontier AI Attention/KV Fabric & Multimodal Agent Cascades Lab (`frontier-ai-agent`)

纯 Python 3 标准库确定性复算实验（零外部依赖），覆盖第 05–06 层两章前沿大模型与智能体系统账本：

1. **低秩潜空间注意力 MLA、DualPipe 双向流水线与跨机 RDMA KV 缓存池 (`mla-dualpipe-kv-pool`)**：逐元素核算 60 层 64K 上下文下 MHA（`240.0 GiB`）对比 MLA 低秩潜向量 + 解耦 RoPE（`4.22 GiB`，压缩 `56.89×`，相对 GQA-8 仍压缩 `3.56×`）、`P=8, M=32` 下 DualPipe 将流水线气泡从 `17.95%` 压至 `8.57%`，以及跨机 RDMA KV 池将 64K 首字延迟从 `4820 ms` 压至 `310 ms`（`15.55×`）。
2. **多模态计算机操控 GUI 锚定与验证器引导模型级联路由 (`multimodal-computer-use-cascades`)**：对比 18 步任务下原生 4K 截图视觉词元（`64,800`）与无障碍树 + Set-of-Mark 归一化锚定（`20,160`，缩减 `3.21×`），并核算确定性验证器引导的 `Flash -> Pro` 级联路由将单任务成本从 `$0.378` 压降至 `$0.10962`（立省 `71.0%` / `3.45×`）。

## 运行命令

```bash
python3 -B frontier_ai_agent_lab.py
```
