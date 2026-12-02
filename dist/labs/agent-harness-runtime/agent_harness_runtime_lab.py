"""Deterministic Agent Systems Runtime & Harness lab:
1. Dual Meta-Tool Gateway (search_tools + execute_tool) vs 400-schema eager injection KV-cache preservation + Read/Write execution fence
2. Three-temperature prefix layout cost, paired tool_use/tool_result atomic compaction, and 184KB stdout spill-to-disk preview
3. Narrow-contract Subagent brief vs full-history fork token amplification, Worktree double-empty GC guard, and BROWSER_HOST_FACTS verification

Run with standard Python 3 (zero external dependencies):
    python3 -B agent_harness_runtime_lab.py > result.json
"""
from __future__ import annotations
import json
import platform


def compute_dual_gateway_and_fence() -> dict:
    catalog_tools = 400
    tokens_per_schema = 320
    eager_schema_tokens = catalog_tools * tokens_per_schema  # 128,000 tokens!
    dual_gateway_schema_tokens = 760  # fixed [search_tools, execute_tool]

    # Schedule: 4 read calls, 1 mutating edit_file, 3 read calls
    ops = ["read", "read", "read", "read", "write", "read", "read", "read"]
    serial_waves = len(ops)
    fenced_waves = 0
    idx = 0
    while idx < len(ops):
        if ops[idx] == "write":
            fenced_waves += 1
            idx += 1
        else:
            fenced_waves += 1
            while idx < len(ops) and ops[idx] == "read":
                idx += 1

    return {
        "catalog_tools": catalog_tools,
        "eager_schema_tokens": eager_schema_tokens,
        "dual_gateway_schema_tokens": dual_gateway_schema_tokens,
        "schema_token_reduction_pct": round((1.0 - dual_gateway_schema_tokens / eager_schema_tokens) * 100.0, 2),
        "mid_session_mcp_add_prefix_preserved": True,
        "serial_waves": serial_waves,
        "read_parallel_write_fenced_waves": fenced_waves,
    }


def compute_three_zone_compaction() -> dict:
    messages = [
        {"role": "user", "kind": "prompt", "tokens": 600},
        {"role": "assistant", "kind": "tool_use", "call_id": "c1", "tokens": 350},
        {"role": "tool", "kind": "tool_result", "call_id": "c1", "tokens": 9200},
        {"role": "assistant", "kind": "tool_use", "call_id": "c2", "tokens": 410},
        {"role": "tool", "kind": "tool_result", "call_id": "c2", "tokens": 8400},
        {"role": "assistant", "kind": "tool_use", "call_id": "c3", "tokens": 380},
        {"role": "tool", "kind": "tool_result", "call_id": "c3", "tokens": 1900},
    ]
    # Naive cut at index 4 splits assistant tool_use(c2) from tool_result(c2) -> API 400 error!
    naive_tail = messages[4:]
    naive_orphan_results = sum(
        1
        for m in naive_tail
        if m.get("kind") == "tool_result"
        and not any(x.get("kind") == "tool_use" and x.get("call_id") == m["call_id"] for x in naive_tail)
    )
    # Paired atomic cut snaps cut index to start of a complete (tool_use, tool_result) pair
    safe_cut = 3
    while safe_cut < len(messages) and messages[safe_cut].get("kind") == "tool_result":
        safe_cut += 1
    paired_tail = messages[safe_cut:]
    paired_orphan_results = sum(
        1
        for m in paired_tail
        if m.get("kind") == "tool_result"
        and not any(x.get("kind") == "tool_use" and x.get("call_id") == m["call_id"] for x in paired_tail)
    )

    raw_stdout_chars = 184_320
    inline_preview_cap_chars = 2_048
    return {
        "naive_cut_orphan_tool_results": naive_orphan_results,
        "paired_cut_orphan_tool_results": paired_orphan_results,
        "raw_stdout_chars": raw_stdout_chars,
        "spilled_inline_preview_chars": inline_preview_cap_chars,
        "inline_blowup_reduction_x": round(raw_stdout_chars / inline_preview_cap_chars, 1),
        "cached_prefix_discount_x": 0.1,
    }


def compute_subagent_and_browser_sandbox() -> dict:
    parent_context_tokens = 85_000
    num_workers = 6
    fork_all_prompt_tokens = parent_context_tokens * num_workers  # 510,000 tokens
    narrow_brief_tokens = 1_800
    narrow_total_prompt_tokens = narrow_brief_tokens * num_workers  # 10,800 tokens

    # Double-empty worktree GC invariant
    dirty_worktree = {"uncommitted_files": 2, "unmerged_commits": 0}
    clean_merged_worktree = {"uncommitted_files": 0, "unmerged_commits": 0}
    can_gc = lambda wt: wt["uncommitted_files"] == 0 and wt["unmerged_commits"] == 0

    # Out-of-band BROWSER_HOST_FACTS verification vs untrusted subagent text
    subagent_claimed_origin = "https://console.internal.example"
    host_facts_visited_origins = ["https://docs.public.example"]
    claim_verified = subagent_claimed_origin in host_facts_visited_origins

    return {
        "num_workers": num_workers,
        "fork_all_prompt_tokens": fork_all_prompt_tokens,
        "narrow_brief_total_tokens": narrow_total_prompt_tokens,
        "token_amplification_reduction_x": round(fork_all_prompt_tokens / narrow_total_prompt_tokens, 2),
        "dirty_worktree_gc_allowed": can_gc(dirty_worktree),
        "clean_worktree_gc_allowed": can_gc(clean_merged_worktree),
        "spoofed_browser_origin_verified": claim_verified,
    }


def main() -> None:
    report = {
        "python": platform.python_version(),
        "status": "passed",
        "dual_gateway_and_fence": compute_dual_gateway_and_fence(),
        "three_zone_compaction": compute_three_zone_compaction(),
        "subagent_and_browser_sandbox": compute_subagent_and_browser_sandbox(),
    }
    assert report["dual_gateway_and_fence"]["schema_token_reduction_pct"] == 99.41
    assert report["three_zone_compaction"]["naive_cut_orphan_tool_results"] == 1
    assert report["three_zone_compaction"]["paired_cut_orphan_tool_results"] == 0
    assert report["subagent_and_browser_sandbox"]["dirty_worktree_gc_allowed"] is False
    assert report["subagent_and_browser_sandbox"]["spoofed_browser_origin_verified"] is False
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
