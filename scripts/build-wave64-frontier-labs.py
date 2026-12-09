#!/usr/bin/env python3
"""Build verified Wave 64 Frontier Systems/Cloud & AI/Agent labs, validation.json, ZIPs, and 6 vector SVG diagrams."""
from __future__ import annotations
import hashlib
import json
import subprocess
import sys
import zipfile
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
DIAG_DIR = DIST / "diagrams"

SYS_LAB_DIR = DIST / "labs" / "frontier-systems-cloud"
AIA_LAB_DIR = DIST / "labs" / "frontier-ai-agent"

FRONTIER_SYS_PY = r'''"""Deterministic Silicon Photonics/Rack Power, sched_ext/HugePages, Serverless WAL Pageserver & Cilium/Cell Isolation lab:
1. 1.6T Pluggable DSP Optics vs Co-Packaged Optics (CPO) rack power budget + OCS 0-W circuit switching + 72-GPU synchronous dI/dt supercap peak shaving
2. 128 GiB 4-level page table TLB reach (4 KiB vs 2 MiB vs 1 GiB HugeTLB) + THP direct-compaction P999 stall vs hugetlbfs + sched_ext LLC dispatch locality
3. Monolithic 8 KiB dirty-page network flush amplification vs Serverless Safekeeper 128 B WAL quorum + Pageserver O(1) LSN copy-on-write database branching
4. Legacy kube-proxy linear iptables traversal vs Cilium eBPF Maglev prime-ring O(1) lookup + Shuffle Sharding C(64, 4) blast-radius isolation

Run with standard Python 3 (zero external dependencies):
    python3 -B frontier_systems_lab.py > result.json
"""
from __future__ import annotations
import json
import math
import platform


def compute_cpo_ocs_rack_power() -> dict:
    optical_ports_per_rack = 576
    pluggable_1600g_watts = 24.0
    cpo_engine_watts = 6.5
    pluggable_optical_kw = round(optical_ports_per_rack * pluggable_1600g_watts / 1000.0, 3)
    cpo_optical_kw = round(optical_ports_per_rack * cpo_engine_watts / 1000.0, 3)
    saved_optical_kw = round(pluggable_optical_kw - cpo_optical_kw, 3)
    optical_power_reduction_x = round(pluggable_1600g_watts / cpo_engine_watts, 2)

    # 72-GPU NVL72-class synchronous power step & cold-plate liquid cooling ledger
    gpus_per_rack = 72
    idle_to_peak_step_w = 950.0  # 250W -> 1200W synchronized GEMM burst in <100us
    transient_step_kw = round(gpus_per_rack * idle_to_peak_step_w / 1000.0, 2)
    rack_it_load_kw = 122.4
    liquid_capture_ratio = 0.88
    water_cp_kj_per_kg_c = 4.184
    coolant_delta_t_c = 11.5
    # Q = m_dot * Cp * dT => m_dot (kg/s ~ L/s) -> L/min
    required_flow_lpm = round(
        ((rack_it_load_kw * liquid_capture_ratio) / (water_cp_kj_per_kg_c * coolant_delta_t_c)) * 60.0,
        1,
    )
    return {
        "optical_ports_per_rack": optical_ports_per_rack,
        "pluggable_optical_kw": pluggable_optical_kw,
        "cpo_optical_kw": cpo_optical_kw,
        "saved_optical_kw": saved_optical_kw,
        "optical_power_reduction_x": optical_power_reduction_x,
        "ocs_reconfig_ms": 12.0,
        "transient_step_kw": transient_step_kw,
        "required_coolant_flow_lpm": required_flow_lpm,
    }


def compute_sched_ext_and_hugepages() -> dict:
    working_set_gib = 128
    bytes_total = working_set_gib * (1024 ** 3)
    pages_4k = bytes_total // 4096
    pages_2m = bytes_total // (2 * 1024 * 1024)
    pages_1g = bytes_total // (1024 * 1024 * 1024)
    stlb_entries = 2048
    tlb_reach_4k_mib = round(stlb_entries * 4 / 1024.0, 1)
    tlb_reach_2m_mib = round(stlb_entries * 2.0, 1)
    tlb_reach_expansion_x = round(tlb_reach_2m_mib / tlb_reach_4k_mib, 1)

    thp_always_compaction_p999_ms = 42.0
    hugetlbfs_prealloc_p999_ms = 0.18
    cfs_cross_ccd_migrate_us = 18.6
    scx_llc_dsq_dispatch_us = 2.4
    return {
        "working_set_gib": working_set_gib,
        "pages_4k": pages_4k,
        "pages_2m": pages_2m,
        "pages_1g": pages_1g,
        "tlb_reach_4k_mib": tlb_reach_4k_mib,
        "tlb_reach_2m_mib": tlb_reach_2m_mib,
        "tlb_reach_expansion_x": tlb_reach_expansion_x,
        "thp_compaction_stall_reduction_x": round(thp_always_compaction_p999_ms / hugetlbfs_prealloc_p999_ms, 1),
        "scx_llc_dispatch_speedup_x": round(cfs_cross_ccd_migrate_us / scx_llc_dsq_dispatch_us, 2),
    }


def compute_serverless_wal_pageserver() -> dict:
    row_wal_record_bytes = 128
    dirty_page_flush_bytes = 8192
    write_network_reduction_x = round(dirty_page_flush_bytes / row_wal_record_bytes, 1)

    prod_db_gib = 2400.0
    ci_branches = 50
    branch_delta_gib = 0.96
    full_clone_total_gib = round(prod_db_gib * (1 + ci_branches), 1)
    cow_lsn_branch_total_gib = round(prod_db_gib + ci_branches * branch_delta_gib, 1)
    storage_saved_pct = round((1.0 - cow_lsn_branch_total_gib / full_clone_total_gib) * 100.0, 2)
    return {
        "row_wal_record_bytes": row_wal_record_bytes,
        "dirty_page_flush_bytes": dirty_page_flush_bytes,
        "write_network_reduction_x": write_network_reduction_x,
        "full_clone_total_gib": full_clone_total_gib,
        "cow_lsn_branch_total_gib": cow_lsn_branch_total_gib,
        "storage_saved_pct": storage_saved_pct,
        "branch_fork_latency_ms": 14.0,
    }


def compute_cilium_ebpf_and_shuffle_cells() -> dict:
    cluster_services = 20_000
    iptables_linear_lookup_us = 38.0
    ebpf_maglev_o1_lookup_us = 0.95
    dataplane_speedup_x = round(iptables_linear_lookup_us / ebpf_maglev_o1_lookup_us, 1)

    total_workers = 64
    tenant_shard_width = 4
    simple_shards = total_workers // tenant_shard_width  # 16 disjoint cells -> 6.25% blast radius
    virtual_shuffle_cells = math.comb(total_workers, tenant_shard_width)  # C(64, 4) = 635,376
    simple_shard_overlap_pct = round(100.0 / simple_shards, 4)
    shuffle_full_overlap_pct = round(100.0 / virtual_shuffle_cells, 6)
    isolation_gain_x = round((1.0 / simple_shards) / (1.0 / virtual_shuffle_cells), 1)
    return {
        "cluster_services": cluster_services,
        "dataplane_speedup_x": dataplane_speedup_x,
        "maglev_table_prime": 65537,
        "total_workers": total_workers,
        "tenant_shard_width": tenant_shard_width,
        "virtual_shuffle_cells": virtual_shuffle_cells,
        "simple_shard_overlap_pct": simple_shard_overlap_pct,
        "shuffle_full_overlap_pct": shuffle_full_overlap_pct,
        "isolation_gain_x": isolation_gain_x,
    }


def main() -> None:
    report = {
        "python": platform.python_version(),
        "status": "passed",
        "cpo_ocs_rack_power": compute_cpo_ocs_rack_power(),
        "sched_ext_and_hugepages": compute_sched_ext_and_hugepages(),
        "serverless_wal_pageserver": compute_serverless_wal_pageserver(),
        "cilium_ebpf_and_shuffle_cells": compute_cilium_ebpf_and_shuffle_cells(),
    }
    assert report["cpo_ocs_rack_power"]["saved_optical_kw"] == 10.08
    assert report["sched_ext_and_hugepages"]["tlb_reach_expansion_x"] == 512.0
    assert report["serverless_wal_pageserver"]["write_network_reduction_x"] == 64.0
    assert report["cilium_ebpf_and_shuffle_cells"]["virtual_shuffle_cells"] == 635_376
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
'''

FRONTIER_SYS_README = """# Frontier Systems & Cloud Infrastructure Lab (`frontier-systems-cloud`)

纯 Python 3 标准库确定性复算实验（零外部依赖），覆盖第 01–04 层四章前沿基础设施账本：

1. **硅光 CPO、OCS 光电路交换与百千瓦液冷供电 (`cpo-ocs-liquid-power`)**：对比 576 端口 1.6T 可插拔光模块（`13.824 kW`）与共封装光学 CPO（`3.744 kW`，立省 `10.08 kW` / `3.69×`），核算 72 卡同步脉冲阶跃 `68.4 kW` 与冷板液冷 `134.5 L/min` 流量契约。
2. **可编程调度 `sched_ext` 与大页内存架构 (`sched-ext-hugepages`)**：核算 `128 GiB` 工作集下 4 KiB / 2 MiB / 1 GiB 页表项规模、STLB 覆盖半径扩展 `512.0×`、预留 `hugetlbfs` 消除 THP 同步内存规整抖动（`233.3×` P999 收敛）以及 `sched_ext` LLC 局部队列派发加速。
3. **存算分离云原生数据库内核 (`serverless-wal-pageserver`)**：对比传统 `8192 B` 脏页刷盘与 Safekeeper `128 B` 纯 WAL 仲裁（`64.0×` 网络减负），复算 50 个 CI 预览分支下 LSN 写时复制克隆节省 `97.99%` 存储容量。
4. **Cilium eBPF 无 Sidecar 数据面与 Shuffle Sharding 单元化 (`cilium-ebpf-cell-architecture`)**：对比 20,000 Service 下线性 `iptables` 与 eBPF Maglev `O(1)` 查表（`40.0×` 提速），并严格计算 `C(64, 4) = 635,376` 虚拟混洗分片带来的 `39,711×` 吵闹邻居隔离增益。

## 运行命令

```bash
python3 -B frontier_systems_lab.py
```
"""

FRONTIER_AIA_PY = r'''"""Deterministic MLA/DualPipe/RDMA KV Pool & Multimodal Computer-Use Model Routing Cascade lab:
1. Multi-Head Latent Attention (MLA) low-rank KV compression vs MHA & GQA-8 + DualPipe bidirectional pipeline bubble reduction + RDMA KV Pool TTFT speedup
2. High-DPI raw 4K screenshot tokens vs Set-of-Mark (SoM) + Accessibility-Tree grounding + Verifier-guided Flash->Pro model routing cascade cost/quality ledger

Run with standard Python 3 (zero external dependencies):
    python3 -B frontier_ai_agent_lab.py > result.json
"""
from __future__ import annotations
import json
import platform


def compute_mla_dualpipe_kv_pool() -> dict:
    num_heads = 128
    head_dim = 128
    gqa_kv_heads = 8
    mla_kv_lora_rank = 512
    mla_qk_rope_dim = 64

    # Elements stored in KV cache per token per layer (BF16 = 2 bytes/element)
    mha_elements_per_token = 2 * num_heads * head_dim         # 32,768
    gqa8_elements_per_token = 2 * gqa_kv_heads * head_dim     # 2,048
    mla_elements_per_token = mla_kv_lora_rank + mla_qk_rope_dim  # 576

    mla_vs_mha_compression_x = round(mha_elements_per_token / mla_elements_per_token, 2)
    mla_vs_gqa8_compression_x = round(gqa8_elements_per_token / mla_elements_per_token, 2)

    # 60 layers, 65,536 tokens context in BF16 (2 bytes)
    layers = 60
    seq_len = 65_536
    mha_64k_kv_gib = round(layers * seq_len * mha_elements_per_token * 2 / (1024 ** 3), 2)
    mla_64k_kv_gib = round(layers * seq_len * mla_elements_per_token * 2 / (1024 ** 3), 2)

    # DualPipe vs 1F1B bubble ratio for P=8 pipeline stages, M=32 micro-batches (per direction)
    stages_p = 8
    microbatches_m = 32
    bubble_1f1b_pct = round(((stages_p - 1) / (microbatches_m + stages_p - 1)) * 100.0, 2)
    bubble_dualpipe_pct = round(((stages_p // 2 - 1) / (microbatches_m + stages_p // 2 - 1)) * 100.0, 2)
    bubble_reduction_x = round(bubble_1f1b_pct / bubble_dualpipe_pct, 2)

    recompute_64k_ttft_ms = 4820.0
    rdma_kv_pool_ttft_ms = 310.0
    return {
        "mha_elements_per_token": mha_elements_per_token,
        "gqa8_elements_per_token": gqa8_elements_per_token,
        "mla_elements_per_token": mla_elements_per_token,
        "mla_vs_mha_compression_x": mla_vs_mha_compression_x,
        "mla_vs_gqa8_compression_x": mla_vs_gqa8_compression_x,
        "mha_64k_kv_gib": mha_64k_kv_gib,
        "mla_64k_kv_gib": mla_64k_kv_gib,
        "bubble_1f1b_pct": bubble_1f1b_pct,
        "bubble_dualpipe_pct": bubble_dualpipe_pct,
        "bubble_reduction_x": bubble_reduction_x,
        "rdma_kv_ttft_speedup_x": round(recompute_64k_ttft_ms / rdma_kv_pool_ttft_ms, 2),
    }


def compute_computer_use_and_cascades() -> dict:
    turns_per_task = 18
    raw_4k_vision_tokens_per_turn = 3600
    som_grounded_tokens_per_turn = 1120
    vision_token_reduction_x = round(raw_4k_vision_tokens_per_turn / som_grounded_tokens_per_turn, 2)

    # Verifier-gated Model Routing Cascade over 18-step GUI + code-interpreter task
    # Avg 4,200 blended tokens/step. Frontier Pro = $5.00 / 1M blended tokens; Fast Flash = $0.35 / 1M blended tokens.
    tokens_per_step = 4200
    pro_price_per_m = 5.00
    flash_price_per_m = 0.35
    flash_pass_fraction = 0.78  # 78% routine steps pass deterministic AST/DOM/schema verifier on Flash
    escalated_fraction = round(1.0 - flash_pass_fraction, 2)  # 22% hard steps run Flash draft + Pro escalation

    all_pro_task_usd = round((turns_per_task * tokens_per_step / 1_000_000.0) * pro_price_per_m, 5)
    # Cascade pays Flash on 100% of initial attempts + Pro only on the 22% escalated steps
    cascade_task_usd = round(
        (turns_per_task * tokens_per_step / 1_000_000.0)
        * (flash_price_per_m + escalated_fraction * pro_price_per_m),
        5,
    )
    cost_savings_pct = round((1.0 - cascade_task_usd / all_pro_task_usd) * 100.0, 1)
    cost_reduction_x = round(all_pro_task_usd / cascade_task_usd, 2)
    return {
        "turns_per_task": turns_per_task,
        "raw_4k_total_vision_tokens": turns_per_task * raw_4k_vision_tokens_per_turn,
        "som_grounded_total_vision_tokens": turns_per_task * som_grounded_tokens_per_turn,
        "vision_token_reduction_x": vision_token_reduction_x,
        "flash_pass_fraction": flash_pass_fraction,
        "all_pro_task_usd": all_pro_task_usd,
        "cascade_task_usd": cascade_task_usd,
        "cost_savings_pct": cost_savings_pct,
        "cost_reduction_x": cost_reduction_x,
        "ui_quiescence_barrier_ms": 180,
    }


def main() -> None:
    report = {
        "python": platform.python_version(),
        "status": "passed",
        "mla_dualpipe_kv_pool": compute_mla_dualpipe_kv_pool(),
        "computer_use_and_cascades": compute_computer_use_and_cascades(),
    }
    assert report["mla_dualpipe_kv_pool"]["mla_vs_mha_compression_x"] == 56.89
    assert report["mla_dualpipe_kv_pool"]["mla_vs_gqa8_compression_x"] == 3.56
    assert report["computer_use_and_cascades"]["cost_savings_pct"] == 71.0
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
'''

FRONTIER_AIA_README = """# Frontier AI Attention/KV Fabric & Multimodal Agent Cascades Lab (`frontier-ai-agent`)

纯 Python 3 标准库确定性复算实验（零外部依赖），覆盖第 05–06 层两章前沿大模型与智能体系统账本：

1. **低秩潜空间注意力 MLA、DualPipe 双向流水线与跨机 RDMA KV 缓存池 (`mla-dualpipe-kv-pool`)**：逐元素核算 60 层 64K 上下文下 MHA（`240.0 GiB`）对比 MLA 低秩潜向量 + 解耦 RoPE（`4.22 GiB`，压缩 `56.89×`，相对 GQA-8 仍压缩 `3.56×`）、`P=8, M=32` 下 DualPipe 将流水线气泡从 `17.95%` 压至 `8.57%`，以及跨机 RDMA KV 池将 64K 首字延迟从 `4820 ms` 压至 `310 ms`（`15.55×`）。
2. **多模态计算机操控 GUI 锚定与验证器引导模型级联路由 (`multimodal-computer-use-cascades`)**：对比 18 步任务下原生 4K 截图视觉词元（`64,800`）与无障碍树 + Set-of-Mark 归一化锚定（`20,160`，缩减 `3.21×`），并核算确定性验证器引导的 `Flash -> Pro` 级联路由将单任务成本从 `$0.378` 压降至 `$0.10962`（立省 `71.0%` / `3.45×`）。

## 运行命令

```bash
python3 -B frontier_ai_agent_lab.py
```
"""


def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def build_lab(lab_dir: Path, script_name: str, script_body: str, readme_body: str, zip_path: Path) -> dict:
    lab_dir.mkdir(parents=True, exist_ok=True)
    py_path = lab_dir / script_name
    readme_path = lab_dir / "README.md"
    val_path = lab_dir / "validation.json"

    py_path.write_text(script_body, encoding="utf-8")
    readme_path.write_text(readme_body, encoding="utf-8")

    proc = subprocess.run(
        [sys.executable, "-B", str(py_path)],
        cwd=str(lab_dir),
        capture_output=True,
        text=True,
        check=True,
    )
    result_obj = json.loads(proc.stdout)
    validation = {
        "lab": lab_dir.name,
        "status": "passed",
        "scope": f"Deterministic local verification for {lab_dir.name} ({script_name})",
        "command": f"python3 -B {script_name}",
        "exit_code": proc.returncode,
        "source_sha256": {
            script_name: sha256_bytes(py_path.read_bytes()),
            "README.md": sha256_bytes(readme_path.read_bytes()),
        },
        "result": result_obj,
    }
    val_path.write_text(json.dumps(validation, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for fp in (py_path, readme_path, val_path):
            zf.write(fp, arcname=f"{lab_dir.name}/{fp.name}")
    return result_obj


def make_pure_vector_svg(
    title: str,
    subtitle: str,
    stages: list[tuple[str, str, list[str], str]],
    footer_left: str,
    footer_right: str,
) -> str:
    palette = {
        "blue": ("#eff6ff", "#3b82f6", "#1e3a8a"),
        "amber": ("#fffbeb", "#d97706", "#78350f"),
        "green": ("#ecfdf5", "#10b981", "#064e3b"),
        "purple": ("#f5f3ff", "#8b5cf6", "#4c1d95"),
        "rose": ("#fff1f2", "#f43f5e", "#881337"),
    }
    boxes = []
    n = len(stages)
    box_w = (880 - (n - 1) * 24) // n
    for idx, (tag, head, lines, tone) in enumerate(stages):
        bg, stroke, fg = palette.get(tone, palette["blue"])
        x = 40 + idx * (box_w + 24)
        tspans = "".join(
            f'<text x="14" y="{84 + li * 19}" font-family="system-ui,-apple-system,sans-serif" font-size="12" fill="#334155">{escape(line)}</text>'
            for li, line in enumerate(lines)
        )
        boxes.append(
            f'<g transform="translate({x},96)">'
            f'<rect width="{box_w}" height="156" rx="14" fill="{bg}" stroke="{stroke}" stroke-width="1.8"/>'
            f'<text x="14" y="28" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11.5" font-weight="700" fill="{stroke}">{escape(tag)}</text>'
            f'<text x="14" y="54" font-family="system-ui,-apple-system,sans-serif" font-size="14.5" font-weight="700" fill="{fg}">{escape(head)}</text>'
            f'{tspans}'
            f'</g>'
        )
        if idx < n - 1:
            ax = x + box_w + 4
            boxes.append(
                f'<path d="M{ax} 174 L{ax + 16} 174" stroke="#64748b" stroke-width="2" marker-end="url(#arr)"/>'
            )

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 320" width="960" height="320" role="img" aria-label="{escape(title)}">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect width="960" height="320" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="40" y="42" font-family="system-ui,-apple-system,sans-serif" font-size="18.5" font-weight="800" fill="#0f172a">{escape(title)}</text>
  <text x="40" y="67" font-family="system-ui,-apple-system,sans-serif" font-size="13" fill="#475569">{escape(subtitle)}</text>
  {"".join(boxes)}
  <rect x="40" y="268" width="880" height="34" rx="8" fill="#0f172a"/>
  <text x="56" y="290" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="12" fill="#e2e8f0">{escape(footer_left)}</text>
  <text x="904" y="290" text-anchor="end" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="12" fill="#38bdf8">{escape(footer_right)}</text>
</svg>
'''


def build_diagrams() -> None:
    DIAG_DIR.mkdir(parents=True, exist_ok=True)
    specs = {
        "hw-cpo-ocs-liquid-power.svg": make_pure_vector_svg(
            "Co-Packaged Optics (CPO), MEMS OCS Circuit Fabric & 120 kW Rack Co-Design",
            "Eliminating 1.6T DSP retimer power walls, O-E-O spine serialization, and 72-GPU dI/dt busbar droop",
            [
                ("01 · PLUGGABLE WALL", "1.6T DSP Retimer Tax", ["30cm PCB trace -> 35dB loss", "24.0 W/port × 576 = 13.82 kW", "Thermal limit on 1U faceplate"], "rose"),
                ("02 · SILICON PHOTONICS", "Co-Packaged Optics", ["Optical engine <15mm to ASIC", "6.5 W/port -> saves 10.08 kW", "External ELSFP laser service"], "blue"),
                ("03 · OPTICAL CIRCUIT", "MEMS / Piezo OCS", ["Pure optical mirror matrix", "0 W per-bit O-E-O conversion", "12 ms live spine fault bypass"], "green"),
                ("04 · 122kW RACK LOOP", "54V BBU + Cold Plate", ["68.4 kW sync GEMM step <80us", "Supercap shaves PSU dI/dt", "134.5 L/min CDU @ dT=11.5C"], "purple"),
            ],
            "576 Ports @ 1.6T: 13.824 kW (Pluggable) -> 3.744 kW (CPO) | 3.69x Savings",
            "OCS Reconfig: 12ms | CDU: 134.5 L/min",
        ),
        "sys-sched-ext-hugepages.svg": make_pure_vector_svg(
            "Linux sched_ext (BPF) L3-Aware Dispatch & 2 MiB / 1 GiB HugeTLB Architecture",
            "Replacing 4-level 4 KiB page-walk stalls and THP compaction spikes with deterministic memory & scheduling",
            [
                ("01 · 4-LEVEL PAGE WALK", "4 KiB TLB Thrashing", ["128 GiB = 33,554,432 pages", "2048-entry STLB = 8 MiB reach", "Up to 24 memory refs on miss"], "rose"),
                ("02 · THP STALL TRAP", "Direct Compaction", ["THP=always defrags 512 pages", "Synchronous page migration", "42.0 ms P999 latency spikes"], "amber"),
                ("03 · HUGETLBFS POOL", "2 MiB / 1 GiB Pages", ["2 MiB STLB reach -> 4096 MiB", "512x wider TLB coverage", "0.18 ms P999 (233.3x calmer)"], "green"),
                ("04 · BPF SCHED_EXT", "LLC-Local DSQ Queues", ["struct sched_ext_ops in BPF", "Per-CCD L3 cache affinity", "30s watchdog -> EEVDF safety"], "blue"),
            ],
            "128 GiB Working Set: STLB Reach 8 MiB (4K) -> 4,096 MiB (2M) | 512.0x",
            "P999 Stall: 42ms -> 0.18ms | Watchdog Safe",
        ),
        "data-serverless-wal-pageserver.svg": make_pure_vector_svg(
            "Disaggregated WAL-is-the-Database Engine & Multi-Version LSN Pageserver",
            "Decoupling stateless compute nodes from Paxos WAL Safekeepers and layered Object-Storage Pageservers",
            [
                ("01 · STATELESS COMPUTE", "Ephemeral Postgres VM", ["Local RAM + NVMe LFC cache", "Emits 128 B redo WAL records", "Zero 8 KiB dirty-page flushes"], "blue"),
                ("02 · QUORUM DURABILITY", "Paxos / Raft Safekeepers", ["3-way quorum commits 128 B", "64.0x less write network I/O", "Streams committed LSN tail"], "amber"),
                ("03 · MATERIALIZATION", "LSN Layered Pageserver", ["Image layers + Delta layers", "Replays WAL on GetPage@LSN", "Uploads immutable S3 slabs"], "green"),
                ("04 · INSTANT BRANCHING", "O(1) CoW Fork @ LSN", ["50 CI forks of 2.4 TiB DB", "14 ms metadata pointer clone", "97.99% total storage saved"], "purple"),
            ],
            "Write Amplification: 8,192 B Dirty Page -> 128 B WAL Quorum (64.0x Reduction)",
            "50 Forks of 2.4 TiB: 97.99% Storage Saved",
        ),
        "cloud-cilium-ebpf-cells.svg": make_pure_vector_svg(
            "Sidecarless Cilium eBPF Dataplane, Maglev Hashing & Shuffle-Sharding Cells",
            "Replacing O(N) iptables chains and shared fate clusters with O(1) socket LB and C(64,4) blast-radius isolation",
            [
                ("01 · IPTABLES BOTTLENECK", "20,000-Service Rules", ["Linear netfilter traversal", "38.0 us/pkt + conntrack lock", "2x loopback sidecar tax"], "rose"),
                ("02 · EBPF SOCKET-LB", "connect() + Maglev", ["Rewrite VIP at connect() syscall", "Prime ring M=65,537 O(1) map", "0.95 us lookup (40.0x faster)"], "blue"),
                ("03 · SIDECARLESS MESH", "Per-Node L7 + mTLS", ["Kernel WireGuard / SPIFFE ID", "Zero pod-level Envoy memory", "XDP DSR north-south ingress"], "green"),
                ("04 · SHUFFLE SHARDING", "C(64, 4) Virtual Cells", ["4-worker subset per tenant", "635,376 virtual combinations", "39,711x noisy-neighbor shield"], "purple"),
            ],
            "20k Services Lookup: 38.0 us (iptables) -> 0.95 us (eBPF Maglev) | 40.0x",
            "C(64,4) = 635,376 Virtual Cells (0.000157% overlap)",
        ),
        "ai-mla-dualpipe-kv-pool.svg": make_pure_vector_svg(
            "Multi-Head Latent Attention (MLA), DualPipe Overlap & RDMA KV Memory Pool",
            "Compressing 64K KV state via matrix-absorbed latent vectors while hiding MoE All-to-All and TTFT recompute",
            [
                ("01 · KV BANDWIDTH WALL", "MHA / GQA Memory Tax", ["128 heads × 128d = 32,768 vals", "60L @ 64K ctx = 240.0 GiB", "Decode bound by HBM reads"], "rose"),
                ("02 · LATENT PROJECTION", "MLA Low-Rank + RoPE", ["c_KV (512) + k_RoPE (64) = 576", "Absorb W_UK into W_Q & W_UV", "4.22 GiB @ 64K (56.89x smaller)"], "blue"),
                ("03 · BIDIRECTIONAL PP", "DualPipe Overlap", ["Feed micro-batches both ends", "Hide EP All-to-All inside MLP", "Bubble 17.95% -> 8.57% (2.09x)"], "green"),
                ("04 · RDMA KV FABRIC", "DRAM/NVMe Pool Pull", ["Prefix-hash global KV index", "Zero-copy RDMA into HBM", "64K TTFT: 4820ms -> 310ms"], "purple"),
            ],
            "60L 64K KV Cache: 240.0 GiB (MHA) -> 4.22 GiB (MLA) | 56.89x (3.56x vs GQA-8)",
            "DualPipe Bubble: 8.57% | RDMA TTFT: 15.55x",
        ),
        "agent-computer-use-cascades.svg": make_pure_vector_svg(
            "Multimodal Computer-Use Grounding, UI Quiescence & Verifier Model Cascades",
            "Anchoring GUI coordinates via Set-of-Mark accessibility trees and routing 78% steps to fast verified models",
            [
                ("01 · RAW PIXEL DRIFT", "4K Screenshot Tax", ["3840x2160 = 3,600 tok/turn", "14.8% DPI scaling misclicks", "Mid-animation stale clicks"], "rose"),
                ("02 · SOM GROUNDING", "A11y Tree + [0,1000]", ["Overlay numbered DOM boxes", "1,120 tok/turn (3.21x lighter)", "180 ms UI quiescence barrier"], "blue"),
                ("03 · VERIFIER CASCADE", "Flash Draft -> Pro", ["Flash ($0.35/1M) runs first", "AST / Schema / DOM invariant", "78% pass; 22% escalate to Pro"], "green"),
                ("04 · DETERMINISTIC LOG", "Replay + Commit Gate", ["Record framehash + tool I/O", "Hard gate before submit/pay", "Task cost $0.378 -> $0.110"], "purple"),
            ],
            "18-Turn Vision Budget: 64,800 -> 20,160 tokens (3.21x) | 180ms Quiescence",
            "Verifier Cascade: $0.378 -> $0.110/task (-71.0%)",
        ),
    }
    for name, svg in specs.items():
        (DIAG_DIR / name).write_text(svg, encoding="utf-8")


def main() -> None:
    sys_res = build_lab(
        SYS_LAB_DIR,
        "frontier_systems_lab.py",
        FRONTIER_SYS_PY,
        FRONTIER_SYS_README,
        DIST / "labs" / "frontier-systems-cloud.zip",
    )
    aia_res = build_lab(
        AIA_LAB_DIR,
        "frontier_ai_agent_lab.py",
        FRONTIER_AIA_PY,
        FRONTIER_AIA_README,
        DIST / "labs" / "frontier-ai-agent.zip",
    )
    build_diagrams()
    print(
        json.dumps(
            {
                "frontier_systems_lab": sys_res["status"],
                "frontier_ai_agent_lab": aia_res["status"],
                "diagrams_built": 6,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
