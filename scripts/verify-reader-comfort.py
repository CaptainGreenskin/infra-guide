#!/usr/bin/env python3
"""Real-browser checks for article reading aids (optional; needs Python Playwright + Chrome, WebKit for iPhone).

    python3 scripts/verify-reader-comfort.py [--browsers chrome webkit] [--articles transformer-model k8s-workloads]

Asserts on each article: unified full-section human prose renders across every
section with inline figures and expandable lab drawers; the single-row sticky
toolbar stays compact; remaining-time hint and progress bar move with scrolling
and reach "已读完" at the end; a revisit without a fragment offers the saved
section and jumps to it; links with a fragment do not show the offer;
large-text mode toggles; no page errors or horizontal overflow.
"""
from __future__ import annotations

import argparse
import functools
import http.server
import re
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

DIST = Path(__file__).resolve().parent.parent / 'dist'
STATE = """() => ({ remaining: document.querySelector('.reading-remaining')?.textContent || '',
  ratio: Number((document.querySelector('.reading-progress')?.style.transform.match(/[\\d.]+/) || [0])[0]),
  resume: document.querySelector('.reader-resume a')?.textContent || null, hash: location.hash,
  overflow: document.documentElement.scrollWidth > innerWidth })"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page, base: str, article: str, label: str) -> None:
    url = f'{base}/article/{article}/'
    page.goto(url, wait_until='networkidle')
    book_state = page.evaluate("""() => {
        const secs = [...document.querySelectorAll('.article .article-section[id^="section-"]')];
        const visSecs = secs.filter(s => s.getClientRects().length > 0);
        const proseBoxes = secs.map(s => s.querySelectorAll(':scope > .sec-human-prose > p').length);
        const proseChars = [...document.querySelectorAll('.sec-human-prose > p')].reduce((n, p) => n + (p.textContent || '').length, 0);
        const tbRect = document.querySelector('.reading-toolbar')?.getBoundingClientRect();
        return {
            unified: document.querySelector('.article')?.dataset.unifiedBook || '',
            bridgeCards: document.querySelectorAll('.chapter-story-bridge .csb-card').length,
            genealogySteps: document.querySelectorAll('.concept-genealogy-card .cgc-step').length,
            secMapItems: document.querySelectorAll('.chapter-section-map .csm-item').length,
            gistRibbons: document.querySelectorAll('.sec-gist-ribbon').length,
            callouts: document.querySelectorAll('.sec-human-callout').length,
            leadVisible: Boolean(document.querySelector('.chapter-human-lead')?.getClientRects().length),
            analogyVisible: Boolean(document.querySelector('.chl-analogy')?.getClientRects().length),
            totalSecs: secs.length,
            visSecs: visSecs.length,
            minParasPerSec: proseBoxes.length ? Math.min(...proseBoxes) : 0,
            actKickers: document.querySelectorAll('.sec-human-prose .act-kicker').length,
            proseChars,
            flowSteps: document.querySelectorAll('.chapter-flow-strip .pg-flow-step').length,
            calcVisible: Boolean(document.querySelector('.chapter-calc-card')?.getClientRects().length),
            qnas: document.querySelectorAll('.chapter-qna-recap .pg-qna-card').length,
            drawers: document.querySelectorAll('.section-lab-drawer').length,
            tbHeight: tbRect ? Math.round(tbRect.height) : 999,
            terms: document.querySelectorAll('.glossary-term').length,
        };
    }""")
    assert (
        book_state['unified'] == '1'
        and book_state['bridgeCards'] == 3
        and book_state['genealogySteps'] == 4
        and book_state['secMapItems'] == book_state['totalSecs']
        and book_state['gistRibbons'] == book_state['totalSecs']
        and book_state['callouts'] == book_state['totalSecs']
        and book_state['leadVisible']
        and book_state['analogyVisible']
        and book_state['totalSecs'] >= 5
        and book_state['visSecs'] == book_state['totalSecs']
        and book_state['minParasPerSec'] >= 5
        and book_state['actKickers'] == book_state['totalSecs'] * 5
        and book_state['proseChars'] >= 5000
        and book_state['flowSteps'] == 4
        and book_state['calcVisible']
        and book_state['qnas'] == 3
        and book_state['drawers'] >= 1
        and book_state['tbHeight'] <= 70
        and book_state['terms'] >= 1
    ), (label, article, 'unified book chapter state', book_state)

    if article in ('transformer-model', 'agent-runtime'):
        assert book_state['minParasPerSec'] >= 5 and book_state['proseChars'] >= 6500, (label, article, 'deep 5-act book prose thickness', book_state)
    top = page.evaluate(STATE)
    assert re.fullmatch(r'约 \d+ 分钟', top['remaining']) and top['ratio'] < 0.05 and not top['overflow'], (label, article, top)
    total = int(re.search(r'\d+', top['remaining']).group())
    page.evaluate('scrollTo(0, document.documentElement.scrollHeight * 0.45)')
    page.wait_for_timeout(400)
    mid = page.evaluate(STATE)
    assert 0.2 < mid['ratio'] < 0.8 and mid['remaining'].startswith('剩余约'), (label, article, mid)
    assert int(re.search(r'\d+', mid['remaining']).group()) <= total, (label, article, mid)
    page.evaluate('scrollTo(0, document.documentElement.scrollHeight)')
    page.wait_for_timeout(400)
    end = page.evaluate(STATE)
    assert end['remaining'] == '已读完' and end['ratio'] > 0.97, (label, article, end)
    page.evaluate('scrollTo(0, document.documentElement.scrollHeight * 0.45)')
    page.wait_for_timeout(400)
    page.goto(url, wait_until='networkidle')
    again = page.evaluate(STATE)
    assert again['resume'] and again['resume'].startswith('继续上次阅读：'), (label, article, again)
    page.click('.reader-resume a')
    page.wait_for_timeout(300)
    jumped = page.evaluate(STATE)
    assert jumped['hash'] and jumped['resume'] is None and jumped['ratio'] > 0.12, (label, article, jumped)
    page.goto(url + '#section-2', wait_until='networkidle')
    assert page.evaluate(STATE)['resume'] is None, (label, article, 'fragment link must not offer resume')
    # Test expanding a per-section lab drawer
    first_drawer = page.locator('.section-lab-drawer > summary').first
    first_drawer.click()
    assert page.evaluate("document.querySelector('.section-lab-drawer')?.open === true"), (label, article, 'lab drawer open')
    first_drawer.click()
    page.click('[data-reader-large]')
    assert page.evaluate("document.documentElement.classList.contains('reading-large')"), (label, article, 'large text')
    page.click('[data-reader-large]')
    next_label = page.evaluate("document.querySelector('.article-nav a[data-reading-direction=\"next\"] small')?.textContent || ''")
    assert '下一篇 · 约 ' in next_label and '分钟' in next_label, (label, article, 'next chapter reading time', next_label)
    # Inline glossary popover & searchable dictionary modal
    page.locator('.article-section .glossary-term').first.click()
    assert page.locator('.glossary-popover').is_visible(), (label, article, 'glossary popover visible')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, article, 'popover overflow')
    page.click('.glossary-pop-close')
    assert page.locator('.glossary-popover').count() == 0, (label, article, 'glossary popover closed')
    page.click('[data-open-glossary]')
    assert page.locator('dialog.glossary-dialog[open]').is_visible(), (label, article, 'glossary dialog open')
    page.fill('.glossary-dialog-search', 'MLA')
    assert page.locator('.glossary-card').count() >= 1, (label, article, '2026 frontier glossary MLA search results')
    page.click('[data-glossary-close]')
    if page.locator('.code-block pre').count() >= 1:
        polished = page.evaluate("document.querySelectorAll('.code-block pre[data-code-polished=\"1\"]').length")
        assert polished >= 1, (label, article, 'code block syntax polish', polished)
    assert page.locator('.live-calc-box').is_visible(), (label, article, 'live chapter engineering calculator')
    assert page.locator('.chapter-quiz-card').is_visible() and page.locator('.quiz-q-block').count() >= 2, (label, article, 'scenario quiz card')
    page.click('[data-quiz-q="0"][data-quiz-opt="0"]')
    assert page.locator('.quiz-explain').first.is_visible(), (label, article, 'scenario quiz explanation')
    page.click('[data-chl-star]')
    assert '已收藏' in (page.locator('[data-chl-star]').text_content() or ''), (label, article, 'bookmark star toggle')
    page.click('[data-chl-note]')
    assert page.locator('[data-note-drawer]').is_visible(), (label, article, 'study note drawer open')
    page.fill('[data-note-input]', '重点复盘笔记：算清显存与通信边界')
    assert '自动保存' in (page.locator('[data-note-status]').text_content() or ''), (label, article, 'study note auto save')
    page.click('[data-note-close]')
    assert page.locator('.chapter-mastery-card').is_visible() and page.locator('[data-mastery-idx]').count() >= 2, (label, article, 'mastery card')
    page.click('[data-mastery-idx="0"]')
    assert '1 /' in (page.locator('[data-mastery-status]').text_content() or '') or '已通关' in (page.locator('[data-mastery-status]').text_content() or ''), (label, article, 'mastery check toggle')
    page.click('[data-mastery-open="toolkit"]')
    assert page.locator('dialog.toolkit-dialog[open]').is_visible(), (label, article, 'toolkit dialog open')
    page.click('[data-tk-tab="scale"]')
    assert page.locator('.tk-scale-row').count() >= 8, (label, article, 'toolkit scale rows')
    page.click('[data-toolkit-close]')
    assert page.locator('dialog.toolkit-dialog[open]').count() == 0, (label, article, 'toolkit dialog closed')
    assert page.locator('.infra-lang-switch').count() == 1 and page.locator('.en-interview-card').count() == 1, (label, article, 'bilingual switch & interview pitch card')
    page.click('[data-set-lang="en"]')
    assert page.evaluate("document.documentElement.dataset.infraLang === 'en' && location.search.includes('lang=en')"), (label, article, 'switch to EN updates dataset & URL')
    assert page.locator('.en-edition-blueprint').is_visible() and page.locator('.sec-en-prose-block').first.is_visible() and page.locator('.sec-en-para').count() >= 15, (label, article, 'EN blueprint & full-section English prose visible')
    if page.locator('.sec-human-prose > p').count() >= 1:
        assert not page.locator('.sec-human-prose > p').first.is_visible(), (label, article, 'Pure EN mode hides Chinese prose paragraphs')
        page.click('[data-en-mode="bilingual"]')
        assert page.locator('.sec-en-prose-block').first.is_visible() and page.locator('.sec-human-prose > p').first.is_visible(), (label, article, 'Bilingual side-by-side mode shows both EN and ZH prose')
        page.click('[data-en-mode="pure"]')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, article, 'EN view zero horizontal overflow')
    page.click('[data-set-lang="zh"]')
    assert page.evaluate("document.documentElement.dataset.infraLang === 'zh' && !location.search.includes('lang=en')"), (label, article, 'switch back to ZH restores state')
    assert not page.locator('.sec-en-prose-block').first.is_visible(), (label, article, 'ZH mode hides EN prose blocks')
    if page.locator('.sec-human-prose > figure').count() >= 1:
        assert page.locator('.sec-human-prose > figure .fig-human-guide').count() >= 1, (label, article, 'inline svg fig-human-guide present')
        assert page.locator('.sec-human-prose > figure .fig-human-guide').first.is_visible(), (label, article, 'inline svg fig-human-guide visible')
        old_cap_vis = page.evaluate("(() => { const fc = document.querySelector('.sec-human-prose > figure:has(.fig-human-guide) > figcaption'); return fc ? getComputedStyle(fc).display !== 'none' : false; })()")
        assert not old_cap_vis, (label, article, 'old cryptic figcaption hidden when fig-human-guide present')
    if article in ('transformer-model', 'k8s-workloads', 'agent-runtime', 'rl-post-training', 'linux-resource', 'vpc-network', 'transformer-block'):
        assert page.locator('.micro-sim-card').is_visible(), (label, article, 'micro-sim visible')
        assert page.locator('.micro-sim-card .msim-legend').is_visible(), (label, article, 'micro-sim legend visible')
        page.click('[data-msim-nav="1"]')
        assert page.locator('[data-msim-step="1"].active').count() == 1, (label, article, 'micro-sim stepper next switch')
        if page.locator('[data-msim-mode="deep"]').count() == 1:
            page.click('[data-msim-mode="deep"]')
            assert '深水区沙盘' in (page.locator('[data-msim-title]').text_content() or ''), (label, article, 'dual-layer deep-dive sandbox toggle')
            page.click('[data-msim-mode="base"]')
        msim_title = page.locator('.micro-sim-card h3, .micro-sim-head strong, .micro-sim-card').first.text_content() or ''
        if article == 'transformer-model':
            assert '接龙' in msim_title or '打分' in msim_title, (label, article, 'bespoke transformer-model microsim', msim_title)
        elif article == 'k8s-workloads':
            assert '三种探针' in msim_title, (label, article, 'topic-exact k8s probes microsim', msim_title)
        elif article == 'linux-resource':
            assert 'CFS 配额消费券' in msim_title, (label, article, 'topic-exact cfs microsim', msim_title)
        elif article == 'vpc-network':
            assert 'VPC 路由回程' in msim_title, (label, article, 'topic-exact vpc microsim', msim_title)
        elif article == 'transformer-block':
            assert 'Pre-Norm 残差高速公路' in msim_title, (label, article, 'topic-exact decoder microsim', msim_title)
    if article in ('transformer-model', 'agent-runtime', 'rl-post-training'):
        assert page.locator('.chapter-video-card').is_visible(), (label, article, 'inline chapter video card')
        assert page.locator('.chapter-video-card .cvc-poster-hook').count() == 1, (label, article, 'chapter video card plain hook preview')
    if article == 'transformer-model':
        dark_svg_filter = page.evaluate("""() => {
            document.documentElement.classList.add('dark');
            const el = document.querySelector('.doc-layout .article figure:not(.dw-figure) img[src*=".svg"]');
            const flt = el ? getComputedStyle(el).filter : '';
            document.documentElement.classList.remove('dark');
            return flt;
        }""")
        assert 'invert' in dark_svg_filter, (label, article, 'dark-mode eye-comfort filter on SVG diagrams', dark_svg_filter)
    if article in ('transformer-model', 'agent-runtime'):
        adv = page.locator('.chapter-advanced-drawer > summary')
        assert adv.is_visible(), (label, article, 'advanced drawer summary visible')
        adv.click()
        assert page.locator('.deep-walkthrough-section').is_visible(), (label, article, 'industrial deep walkthrough inside drawer')
        adv.click()
    raw_tick_count = page.evaluate("""() => {
        const nodes = [...document.querySelectorAll('.sec-human-prose > p, .sec-gist-ribbon, .sec-human-callout, .chapter-qna-recap')];
        return nodes.filter(n => (n.textContent || '').includes('`')).length;
    }""")
    assert raw_tick_count == 0, (label, article, 'zero unformatted raw backticks in human prose', raw_tick_count)
    if article == 'ddp-code':
        assert page.locator('.sec-human-prose > .code-block .sec-inline-code-head').count() >= 2, (label, article, 'in-place concise code blocks surfaced in prose')
        assert '第三季生产精讲课' in (page.locator('.chapter-video-card').text_content() or ''), (label, article, 'A25 season 3 label fixed')
    if label == 'chrome desktop':
        assert page.locator('.sidebar [data-fp-tab]').count() == 6, (label, article, 'six-pillar sidebar switcher')
        assert page.locator('.sidebar details.fp-group[open]').count() >= 1, (label, article, 'groups open by default in 6-pillar sidebar')
        page.click('.sidebar [data-fp-tab="hardware"]')
        assert '硬件体系与智算互连' in (page.locator('.sidebar [data-fp-meta]').text_content() or ''), (label, article, 'in-place switch to Hardware pillar')
        page.click('.sidebar [data-fp-tab="data"]')
        assert '数据系统与 AI Data' in (page.locator('.sidebar [data-fp-meta]').text_content() or ''), (label, article, 'in-place switch to Data & AI Data pillar')
        assert page.locator('.toc-read-meter').is_visible(), (label, article, 'toc read meter')
        assert page.locator('.toc .toc-extra-item').count() >= 3, (label, article, 'toc interactive highlight jump links')
        cp_link = page.locator('.toc a[href$="#concept-path"]')
        if cp_link.count() == 1:
            cp_link.click()
            page.wait_for_timeout(120)
            assert page.locator('#concept-path').is_visible(), (label, article, 'clicking TOC #concept-path auto-opens nested details')
    page.evaluate('window.scrollTo(0, 700)')
    page.wait_for_timeout(120)
    assert page.evaluate("document.querySelector('.back-to-top-btn')?.classList.contains('is-visible')"), (label, article, 'back-to-top visible')
    page.evaluate('window.scrollTo(0, 0)')
    page.wait_for_timeout(120)
    assert not page.evaluate("document.querySelector('.back-to-top-btn')?.classList.contains('is-visible')"), (label, article, 'back-to-top hidden at top')


def check_workbench(page, base: str, label: str) -> None:
    for route in ('/', '/outline/', '/roadmap/'):
        page.goto(base + route, wait_until='networkidle')
        info = page.evaluate("""() => ({
            bench: Boolean(document.querySelector('.learning-workbench')),
            metrics: document.querySelectorAll('.workbench-metric').length,
            resume: document.querySelector('.workbench-resume-btn')?.textContent || '',
            donePills: document.querySelectorAll('.chapter-status-pill.is-done').length,
            timePills: document.querySelectorAll('.chapter-time-pill').length,
            overflow: document.documentElement.scrollWidth > innerWidth
        })""")
        assert info['bench'] and info['metrics'] == 3 and '继续阅读：' in info['resume'] and not info['overflow'], (label, route, info)
        if route == '/':
            assert page.locator('.fullstack-atlas .atlas-block').count() == 14, (label, 'fullstack 14-block atlas')
            page.click('[data-atlas-id="ag-state"]')
            assert '唯一流水号' in (page.locator('[data-atlas-inspector]').text_content() or ''), (label, 'atlas block inspector switch')
            assert page.locator('.panorama-hop').count() == 6 and page.locator('.persona-tab').count() == 4, (label, route)
            page.click('[data-hop-index="3"]')
            hop_title = page.locator('[data-hop-title]').text_content() or ''
            assert 'GPU 推理' in hop_title, (label, 'hop switch', hop_title)
            page.click('[data-persona-tab="ai"]')
            assert page.locator('[data-persona-panel="ai"]').is_visible(), (label, 'persona switch')
        if route in ('/outline/', '/roadmap/'):
            assert info['donePills'] >= 1 and info['timePills'] >= 20, (label, route, info)
        if route == '/outline/':
            assert page.locator('.domain-col').count() == 3, (label, 'domain panorama')
            assert page.locator('[data-outline-filter="starred"]').is_visible() and page.locator('[data-export-notes]').is_visible(), (label, 'outline starred & export buttons')
            page.click('[data-outline-filter="starred"]')
            starred_vis = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert starred_vis >= 1, (label, 'outline starred filter matches bookmarked chapters', starred_vis)
            page.click('[data-outline-filter="deepsim"]')
            vis_deepsim = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert vis_deepsim >= 21, (label, 'outline deepsim filter', vis_deepsim)
            assert page.locator('[data-outline-pillar]').count() == 7, (label, 'outline 6-pillar strip')
            page.click('[data-outline-filter="all"]')
            page.click('[data-outline-pillar="data"]')
            vis_data = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert vis_data == 16, (label, 'outline data & AI Data pillar filter exact 16 chapters', vis_data)
            pillar_texts = page.locator('[data-outline-pillar]').all_inner_texts()
            assert all('(0)' not in t for t in pillar_texts), (label, 'no zero-count pillar buttons', pillar_texts)
            page.click('[data-outline-pillar="all"]')
            page.click('[data-outline-filter="deepsim"]')
            vis_deepsim = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert vis_deepsim >= 21, (label, 'outline deepsim filter', vis_deepsim)
            page.click('[data-outline-filter="basic"]')
            visible_basic = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert visible_basic >= 13, (label, 'outline basic filter', visible_basic)
            page.click('[data-outline-reset]')
            visible_all = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            plain_subs = page.locator('#full-outline .outline-plain-sub').count()
            assert visible_all >= 82 and plain_subs == visible_all, (label, 'outline reset filter & plain subtitles', visible_all, plain_subs)
        if route == '/roadmap/':
            assert page.locator('.roadmap-mythbuster').is_visible(), (label, 'roadmap mythbuster')
            assert page.locator('.stage-jump-chip').count() >= 5, (label, 'roadmap stage jump rail')
    # Check Track Entry 4-stage subway map on /track/ai/
    page.goto(base + '/track/ai/', wait_until='networkidle')
    assert page.locator('.track-subway-grid .tsg-card').count() == 4, (label, '/track/ai/ 4-stage subway map')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/track/ai/ overflow')
    # Check Labs zero-install starter shelf, compact toggle & environment filter
    page.goto(base + '/labs/', wait_until='networkidle')
    assert page.locator('.starter-lab-card').count() == 3, (label, 'labs starter shelf')
    page.click('[data-lab-compact]')
    assert page.evaluate("document.querySelector('.lab-catalog-page')?.classList.contains('is-compact-labs')"), (label, 'labs compact view toggled on')
    page.click('[data-lab-compact]')
    assert not page.evaluate("document.querySelector('.lab-catalog-page')?.classList.contains('is-compact-labs')"), (label, 'labs compact view toggled off')
    page.click('[data-lab-filter="stdlib"]')
    stdlib_count = page.evaluate("[...document.querySelectorAll('.lab-learning-unit')].filter(u => !u.hidden).length")
    assert 10 <= stdlib_count < 100, (label, 'labs stdlib filter', stdlib_count)
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/labs/ overflow')
    # Check Problems 3-step triage, interactive decision tree, chapter badges & search
    page.goto(base + '/problems/', wait_until='networkidle')
    assert page.locator('.triage-step').count() == 3 and page.locator('.problem-ch-pill').count() == 24, (label, 'problems triage/badges')
    assert page.locator('.decision-tree-hub').is_visible(), (label, 'decision tree visible')
    page.click('[data-dt-next="q2_fit"]')
    page.click('[data-dt-next="res_ddp"]')
    assert page.locator('.dt-result').is_visible(), (label, 'decision tree result')
    page.fill('.problem-search-input', '403')
    vis_probs = page.evaluate("[...document.querySelectorAll('.problem-list a')].filter(a => !a.hidden).length")
    assert vis_probs == 1, (label, 'problems search 403', vis_probs)
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/problems/ overflow')
    # Check Module human lead, sequential flowchain, compass, chapter subtitles & glossary button on /module/model-foundations/
    page.goto(base + '/module/model-foundations/', wait_until='networkidle')
    assert page.locator('.module-human-lead').is_visible(), (label, 'module human lead visible')
    assert page.locator('.module-flow-chain .mfc-step').count() >= 8, (label, 'module sequential flowchain steps')
    assert page.locator('.module-compass').is_visible() and page.locator('.module-compass-item').count() >= 8, (label, 'module compass')
    assert page.locator('.module-item-sub').count() >= 8, (label, 'module item plain subtitles')
    assert page.locator('.module-reference-drawer > summary').is_visible(), (label, 'module reference drawer')
    assert page.locator('.reading-toolbar [data-open-glossary]').is_visible(), (label, 'module glossary btn')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/module/model-foundations/ overflow')
    # Check Interview 64+ question bank, keyword search, flashcard controls & Search instant glossary hit
    page.goto(base + '/interview/', wait_until='networkidle')
    assert page.locator('details.interview-guide-fold').count() == 1, (label, 'interview guide folded above the fold')
    assert page.locator('.interview-core-lead').count() == 12, (label, '12 core interview cards have 10s oral opener')
    bank_n = page.locator('.interview-bank-card').count()
    assert bank_n >= 52, (label, '>=52 plain-Chinese interview bank cards', bank_n)
    page.fill('[data-interview-search]', 'execute_tool')
    d11_hits = page.evaluate("[...document.querySelectorAll('.interview-card, .interview-bank-card')].filter(c => !c.hidden).length")
    assert 1 <= d11_hits <= 6, (label, 'interview search execute_tool #D11', d11_hits)
    page.fill('[data-interview-search]', 'GRPO')
    grpo_hits = page.evaluate("[...document.querySelectorAll('.interview-card, .interview-bank-card')].filter(c => !c.hidden).length")
    assert 1 <= grpo_hits <= 8, (label, 'interview search GRPO', grpo_hits)
    page.fill('[data-interview-search]', '')
    page.click('[data-interview-flashcard]')
    assert page.locator('.flashcard-deck-panel').is_visible(), (label, 'interview flashcard deck open')
    assert f'/ {12 + bank_n}' in (page.locator('.fc-score').text_content() or ''), (label, 'flashcard total score')
    page.click('[data-fc-reveal]')
    assert page.locator('.fc-answer').is_visible(), (label, 'interview flashcard answer reveal')
    page.click('[data-fc-close]')
    page.click('[data-interview-expand]')
    open_details = page.evaluate("[...document.querySelectorAll('.interview-card details')].filter(d => d.open).length")
    open_bank = page.evaluate("[...document.querySelectorAll('.interview-bank-card details')].filter(d => d.open).length")
    assert open_details == 12 and open_bank == bank_n, (label, 'interview expand all 12 + bank', open_details, open_bank)
    page.click('#search-open')
    page.fill('#search-input', 'KV Cache')
    assert page.locator('#search-glossary-hit').is_visible(), (label, 'search glossary hit')
    page.fill('#search-input', '扣两次钱')
    assert page.locator('#search-glossary-hit .spc-item').count() >= 1, (label, 'search plain-Chinese symptom direct chapter hit')
    assert page.locator('#search-glossary-hit .spc-video-pill').count() >= 1, (label, 'search direct 16:9 cinema pill')
    page.click('#search-close')
    # Check Interview practice workshop plain guide, coach bar & 15-min timer controls
    page.goto(base + '/interview/design/', wait_until='networkidle')
    assert page.locator('.workshop-plain-guide').is_visible(), (label, 'workshop plain guide')
    assert page.locator('.workshop-coach-bar').is_visible(), (label, 'workshop coach bar')
    page.locator('[data-wc-step]').first.click()
    assert page.locator('[data-wc-step].is-done').count() == 1, (label, 'workshop rubric toggle')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/interview/design/ overflow')
    # Check 7-role career roadmap switcher & #route-ai promotion above #route-cloud
    page.goto(base + '/roadmap/ai-training/', wait_until='networkidle')
    assert page.locator('.role-sprint-banner').is_visible() and page.locator('.rsb-pill').count() == 7, (label, 'role sprint banner')
    ai_before_cloud = page.evaluate("""() => {
        const ai = document.getElementById('route-ai'), cloud = document.getElementById('route-cloud');
        return Boolean(ai && cloud && (ai.compareDocumentPosition(cloud) & Node.DOCUMENT_POSITION_FOLLOWING));
    }""")
    assert ai_before_cloud, (label, '/roadmap/ai-training/ #route-ai promoted to top')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/roadmap/ai-training/ overflow')
    # Check Resources instant direction & search filter bar
    page.goto(base + '/resources/', wait_until='networkidle')
    assert page.locator('.featured-episodes-strip .fes-card').count() == 6, (label, 'resources 6 featured must-watch episodes')
    assert page.locator('.resources-live-bar').is_visible(), (label, 'resources live bar')
    page.fill('.res-search-input', 'Transformer')
    tf_vis = page.evaluate("[...document.querySelectorAll('.resource-row')].filter(r => r.style.display !== 'none' && !r.hidden).length")
    assert 1 <= tf_vis <= 10, (label, 'resources search Transformer', tf_vis)
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/resources/ overflow')


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--browsers', nargs='+', default=['chrome', 'webkit'], choices=['chrome', 'webkit'])
    parser.add_argument('--articles', nargs='+', default=['transformer-model', 'k8s-workloads', 'agent-runtime'])
    args = parser.parse_args()
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(DIST)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_address[1]}'
    try:
        with sync_playwright() as p:
            for name in args.browsers:
                browser = p.chromium.launch(channel='chrome') if name == 'chrome' else p.webkit.launch()
                ctx = browser.new_context(**({'viewport': {'width': 1440, 'height': 900}} if name == 'chrome' else p.devices['iPhone 13']))
                page = ctx.new_page()
                errors: list[str] = []
                page.on('pageerror', lambda e: errors.append(str(e)))
                label = 'chrome desktop' if name == 'chrome' else 'webkit iPhone'
                for article in args.articles:
                    check(page, base, article, label)
                check_workbench(page, base, label)
                assert not errors, (label, errors)
                browser.close()
                print(f'PASS {label}: {len(args.articles)} articles + workbench (/ /outline/ /roadmap/ /module/*) - unified book, progress, resume, glossary')
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
