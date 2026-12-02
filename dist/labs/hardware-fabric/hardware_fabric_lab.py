"""Deterministic Hardware Architecture & Interconnect Fabric lab:
1. CPU 64B cache-line false sharing vs cache-line padding + NUMA/DDR5/HBM3e/CXL hierarchy
2. GPU SIMT tile vs TPU 2D Weight-Stationary Systolic Array SRAM read accounting
3. PCIe Gen5 x16 P2P DMA vs CPU bounce + NAND Flash GC Write Amplification Factor (WAF)
4. Scale-Up NVLink5 supernode vs Scale-Out 400G RoCEv2 3-tier Fat-Tree radix & rack liquid cooling budget

Run with standard Python 3 (zero external dependencies):
    python3 -B hardware_fabric_lab.py > result.json
"""
from __future__ import annotations
import json
import platform


def compute_cache_numa_cxl() -> dict:
    cache_line_bytes = 64
    iterations = 500_000
    # Two adjacent 8-byte int64 counters share one 64B cache line -> every alternating core write invalidates peer's line
    packed_offsets = (0, 8)
    same_line_packed = (packed_offsets[0] // cache_line_bytes) == (packed_offsets[1] // cache_line_bytes)
    packed_bounces = iterations * 2 if same_line_packed else 2

    # Padded counters aligned to 64B boundaries live in separate cache lines -> only initial cold load bounce
    padded_offsets = (0, 64)
    same_line_padded = (padded_offsets[0] // cache_line_bytes) == (padded_offsets[1] // cache_line_bytes)
    padded_bounces = iterations * 2 if same_line_padded else 1

    # DDR5-4800 8-channel: 4.8 GT/s * 8 bytes/ch * 8 ch = 307.2 GB/s
    ddr5_8ch_bw_gbps = round(4.8 * 8 * 8, 2)
    hbm3e_bw_gbps = 3350.0
    return {
        "cache_line_bytes": cache_line_bytes,
        "packed_false_sharing_bounces": packed_bounces,
        "padded_cache_line_bounces": padded_bounces,
        "ddr5_8ch_bw_gbps": ddr5_8ch_bw_gbps,
        "hbm3e_bw_gbps": hbm3e_bw_gbps,
        "hbm_vs_ddr5_ratio": round(hbm3e_bw_gbps / ddr5_8ch_bw_gbps, 2),
        "numa_local_ns": 78.0,
        "numa_remote_ns": 142.0,
        "cxl_pool_ns": 245.0,
    }


def compute_systolic_vs_simt() -> dict:
    dim = 128
    macs_per_cycle = dim * dim  # 16,384 MACs/cycle
    m = n = k = 128
    total_macs = m * n * k  # 2,097,152 MACs
    # Unbuffered scalar MACs read A and B from SRAM every op: 2 * M * N * K = 4,194,304 reads
    naive_sram_reads = 2 * total_macs
    # Weight-stationary systolic array: preload B once (K*N = 16,384), stream A once (M*K = 16,384), drain C (M*N = 16,384) -> 49,152 SRAM accesses
    systolic_sram_reads = (k * n) + (m * k) + (m * n)
    freq_ghz = 1.5
    # 2 FLOPs per MAC * 16,384 MACs * 1.5e9 / 1e12 = 49.152 TFLOPS per systolic core
    bf16_peak_tflops = round(2.0 * macs_per_cycle * freq_ghz / 1000.0, 3)
    return {
        "array_dim": dim,
        "macs_per_cycle": macs_per_cycle,
        "tile_m_n_k": [m, n, k],
        "naive_sram_reads": naive_sram_reads,
        "systolic_sram_reads": systolic_sram_reads,
        "sram_read_reduction_x": round(naive_sram_reads / systolic_sram_reads, 2),
        "bf16_peak_tflops_at_1_5ghz": bf16_peak_tflops,
    }


def compute_pcie_and_nvme() -> dict:
    # PCIe Gen5: 32 GT/s * (128/130 encoding) * 16 lanes / 8 bits = 63.015 -> 63.02 GB/s unidirectional
    pcie_gen5_x16_uni_gbps = round(32.0 * (128.0 / 130.0) * 16.0 / 8.0, 2)
    nand_page_kb = 16
    nand_block_pages = 256
    # Random overwrite at 75% valid pages per victim block: copying 174 valid pages to reclaim 82 free pages -> WAF ~ 3.2
    valid_ratio_random = 11.0 / 16.0
    greedy_gc_waf = round(1.0 / (1.0 - valid_ratio_random), 2)  # 1 / (5/16) = 3.2
    sequential_append_waf = 1.05
    return {
        "pcie_gen5_x16_uni_gbps": pcie_gen5_x16_uni_gbps,
        "p2p_switch_hops": 1,
        "cpu_bounce_hops": 4,
        "nand_page_kb": nand_page_kb,
        "nand_block_pages": nand_block_pages,
        "greedy_gc_waf": greedy_gc_waf,
        "sequential_append_waf": sequential_append_waf,
    }


def compute_fabric_and_power() -> dict:
    nvlink5_per_gpu_gbps = 1800.0
    roce_400g_gbps = 50.0  # 400 Gbps = 50 GB/s
    radix = 64
    # 3-tier non-blocking Clos / Fat-Tree max endpoints: (k^3) / 4 = 64^3 / 4 = 65,536 ports; with 2:1 or dual-plane 32,768 GPUs per pod/rail
    fattree_3tier_radix64_max_gpus = (radix ** 3) // 8  # 32,768 GPUs
    # 72-GPU liquid-cooled rack: 72 * 1.4kW GPU/CPU/NVSwitch + 25.2kW optics/PSU = 126.0 kW
    rack_72gpu_tdp_kw = 126.0
    return {
        "nvlink5_per_gpu_gbps": nvlink5_per_gpu_gbps,
        "roce_400g_gbps": roce_400g_gbps,
        "scaleup_vs_scaleout_x": round(nvlink5_per_gpu_gbps / roce_400g_gbps, 1),
        "fattree_3tier_radix64_max_gpus": fattree_3tier_radix64_max_gpus,
        "rack_72gpu_tdp_kw": rack_72gpu_tdp_kw,
        "ecn_kmin_kb": 256,
        "pfc_xon_xoff_kb": 1024,
    }


def main() -> None:
    report = {
        "python": platform.python_version(),
        "status": "passed",
        "cache_numa_cxl": compute_cache_numa_cxl(),
        "systolic_vs_simt": compute_systolic_vs_simt(),
        "pcie_and_nvme": compute_pcie_and_nvme(),
        "fabric_and_power": compute_fabric_and_power(),
    }
    assert report["cache_numa_cxl"]["packed_false_sharing_bounces"] == 1_000_000
    assert report["cache_numa_cxl"]["padded_cache_line_bounces"] == 1
    assert report["systolic_vs_simt"]["sram_read_reduction_x"] == 85.33
    assert report["pcie_and_nvme"]["greedy_gc_waf"] == 3.2
    assert report["fabric_and_power"]["scaleup_vs_scaleout_x"] == 36.0
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
