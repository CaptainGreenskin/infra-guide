# 智能体工具双网关、三温区成对压缩与多智能体沙箱实验账本

本实验使用纯 Python 3 标准库复算生产级智能体运行时（Agent Harness）的工具网关保缓存、成对压缩防孤儿块与子智能体窄契约隔离账本。

## 运行命令

```sh
python3 -B agent_harness_runtime_lab.py > result.json
python3 -m json.tool result.json
```

## 核验指标

1. **`dual_gateway_and_fence`**：`search_tools + execute_tool` 双元工具网关把 400 工具全量注入的 `128,000` 词元压缩至 `760` 词元（节省 `99.41%` 并保住 100% KV 前缀缓存），读并行/写独占栅栏将 8 次调用从 8 轮串行收敛至 3 轮。
2. **`three_zone_compaction`**：成对原子切分把孤儿 `tool_result` 协议错误从 `1` 降为 `0`；超长输出落盘预览将 `184,320` 字符输出压缩 `90.0×` 至 `2,048` 字符摘要。
3. **`subagent_and_browser_sandbox`**：窄契约派发相比全量历史克隆节省 `47.22×` 提示词元；Git Worktree 双空守卫拦截脏目录误删，宿主带外 `BROWSER_HOST_FACTS` 拦截未访问域名的伪造完工声明。
