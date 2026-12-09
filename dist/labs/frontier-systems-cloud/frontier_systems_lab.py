"""Deterministic Silicon Photonics/Rack Power, sched_ext/HugePages, Serverless WAL Pageserver & Cilium/Cell Isolation lab:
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
