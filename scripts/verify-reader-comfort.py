#!/usr/bin/env python3
"""Real-browser checks for article reading aids (optional; needs Python Playwright + Chrome, WebKit for iPhone).

    python3 scripts/verify-reader-comfort.py [--browsers chrome webkit] [--articles transformer-model k8s-workloads]

Asserts on each article: the remaining-time hint and progress bar move with
scrolling and reach "已读完" at the end; a revisit without a fragment offers the
saved section and jumps to it; links with a fragment do not show the offer;
large-text mode still toggles; no page errors or horizontal overflow.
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
    plain_state = page.evaluate("""() => ({
        mode: document.querySelector('.article')?.dataset.activeReadingMode || '',
        sheetVisible: Boolean(document.querySelector('.plain-guide-sheet')?.getClientRects().length),
        pgSecs: document.querySelectorAll('.plain-guide-sheet .pg-section').length,
        flowSteps: document.querySelectorAll('.plain-guide-sheet .pg-flow-step').length,
        qnas: document.querySelectorAll('.plain-guide-sheet .pg-qna-card').length,
        techHidden: ![...document.querySelectorAll('.article > .article-section')].some(s => s.getClientRects().length > 0)
    })""")
    assert plain_state == {'mode': 'plain', 'sheetVisible': True, 'pgSecs': 4, 'flowSteps': 4, 'qnas': 3, 'techHidden': True}, (label, article, 'default plain mode', plain_state)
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
    assert jumped['hash'] and jumped['resume'] is None and jumped['ratio'] > 0.15, (label, article, jumped)
    page.goto(url + '#section-2', wait_until='networkidle')
    assert page.evaluate("document.querySelector('.article')?.dataset.activeReadingMode") == 'deep', (label, article, 'hash deep mode auto-switch')
    assert page.locator('.section-plain-hint').first.is_visible(), (label, article, 'per-section plain hint visible in deep mode')
    assert page.evaluate(STATE)['resume'] is None, (label, article, 'fragment link must not offer resume')
    page.click('[data-reader-large]')
    assert page.evaluate("document.documentElement.classList.contains('reading-large')"), (label, article, 'large text')
    page.click('[data-reader-large]')
    next_label = page.evaluate("document.querySelector('.article-nav a[data-reading-direction=\"next\"] small')?.textContent || ''")
    assert '下一篇 · 约 ' in next_label and '分钟' in next_label, (label, article, 'next chapter reading time', next_label)
    # Chapter Compass & Beginner Glossary checks
    compass = page.evaluate("""() => ({
        exists: Boolean(document.querySelector('.chapter-compass')),
        steps: document.querySelectorAll('.compass-step').length,
        terms: document.querySelectorAll('.glossary-term').length
    })""")
    assert compass['exists'] and compass['steps'] == 3 and compass['terms'] >= 1, (label, article, 'compass/glossary', compass)
    page.click('[data-compass-fold]')
    folded_one = page.evaluate("document.querySelector('.chapter-compass')?.classList.contains('is-collapsed')")
    page.click('[data-compass-fold]')
    folded_two = page.evaluate("document.querySelector('.chapter-compass')?.classList.contains('is-collapsed')")
    assert folded_one != folded_two, (label, article, 'compass fold toggle')
    page.evaluate("localStorage.removeItem('infraguide-compass-collapsed')")
    page.locator('.article-section .glossary-term').first.click()
    assert page.locator('.glossary-popover').is_visible(), (label, article, 'glossary popover visible')
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, article, 'popover overflow')
    page.click('.glossary-pop-close')
    assert page.locator('.glossary-popover').count() == 0, (label, article, 'glossary popover closed')
    page.click('[data-open-glossary]')
    assert page.locator('dialog.glossary-dialog[open]').is_visible(), (label, article, 'glossary dialog open')
    page.fill('.glossary-dialog-search', 'KV Cache')
    assert page.locator('.glossary-card').count() >= 1, (label, article, 'glossary search results')
    page.click('[data-glossary-close]')
    lecture = page.evaluate("""() => ({
        primer: Boolean(document.querySelector('.lecture-primer')),
        analogy: Boolean(document.querySelector('.lecture-analogy')),
        rows: document.querySelectorAll('.lecture-map-details tbody tr').length,
        notes: document.querySelectorAll('.infra-insight-note').length,
        codePolished: document.querySelectorAll('.code-block pre[data-code-polished="1"]').length
    })""")
    assert lecture['primer'] and lecture['analogy'] and lecture['rows'] >= 3 and lecture['notes'] >= 1, (label, article, 'lecture primer', lecture)
    if page.locator('.code-block pre').count() >= 1:
        assert lecture['codePolished'] >= 1, (label, article, 'code block syntax polish', lecture)
    assert page.locator('.chapter-mastery-card').is_visible() and page.locator('[data-mastery-idx]').count() >= 2, (label, article, 'mastery card')
    page.click('[data-mastery-idx="0"]')
    assert '1 /' in (page.locator('[data-mastery-status]').text_content() or '') or '已通关' in (page.locator('[data-mastery-status]').text_content() or ''), (label, article, 'mastery check toggle')
    page.click('[data-mastery-open="toolkit"]')
    assert page.locator('dialog.toolkit-dialog[open]').is_visible(), (label, article, 'toolkit dialog open')
    page.click('[data-tk-tab="scale"]')
    assert page.locator('.tk-scale-row').count() >= 8, (label, article, 'toolkit scale rows')
    page.click('[data-toolkit-close]')
    assert page.locator('dialog.toolkit-dialog[open]').count() == 0, (label, article, 'toolkit dialog closed')
    if article in ('transformer-model', 'k8s-workloads', 'agent-runtime'):
        assert page.locator('.micro-sim-card').is_visible(), (label, article, 'micro-sim visible')
        page.click('[data-msim-step="1"]')
        assert page.locator('[data-msim-step="1"].active').count() == 1, (label, article, 'micro-sim step switch')
    if article in ('transformer-model', 'agent-runtime'):
        assert page.locator('.chapter-video-card').is_visible(), (label, article, 'inline chapter video card')
        assert page.locator('.deep-walkthrough-section').is_visible(), (label, article, 'industrial deep walkthrough')
    if label == 'chrome desktop':
        assert page.locator('.toc-read-meter').is_visible(), (label, article, 'toc read meter')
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
            page.click('[data-outline-filter="basic"]')
            visible_basic = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            assert visible_basic == 13, (label, 'outline basic filter', visible_basic)
            page.click('[data-outline-reset]')
            visible_all = page.evaluate("[...document.querySelectorAll('#full-outline .outline-chapter')].filter(a => !a.hidden).length")
            plain_subs = page.locator('#full-outline .outline-plain-sub').count()
            assert visible_all == 82 and plain_subs == 82, (label, 'outline reset filter & 82 plain subtitles', visible_all, plain_subs)
        if route == '/roadmap/':
            assert page.locator('.roadmap-mythbuster').is_visible(), (label, 'roadmap mythbuster')
            assert page.locator('.stage-jump-chip').count() >= 5, (label, 'roadmap stage jump rail')
    # Check Labs zero-install starter shelf & environment filter
    page.goto(base + '/labs/', wait_until='networkidle')
    assert page.locator('.starter-lab-card').count() == 3, (label, 'labs starter shelf')
    page.click('[data-lab-filter="stdlib"]')
    stdlib_count = page.evaluate("[...document.querySelectorAll('.lab-learning-unit')].filter(u => !u.hidden).length")
    assert 10 <= stdlib_count < 100, (label, 'labs stdlib filter', stdlib_count)
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/labs/ overflow')
    # Check Problems 3-step triage, interactive decision tree, chapter badges & search
    page.goto(base + '/problems/', wait_until='networkidle')
    assert page.locator('.triage-step').count() == 3 and page.locator('.problem-ch-pill').count() == 20, (label, 'problems triage/badges')
    assert page.locator('.decision-tree-hub').is_visible(), (label, 'decision tree visible')
    page.click('[data-dt-next="q2_fit"]')
    page.click('[data-dt-next="res_ddp"]')
    assert page.locator('.dt-result').is_visible(), (label, 'decision tree result')
    page.fill('.problem-search-input', '403')
    vis_probs = page.evaluate("[...document.querySelectorAll('.problem-list a')].filter(a => !a.hidden).length")
    assert vis_probs == 1, (label, 'problems search 403', vis_probs)
    assert not page.evaluate('document.documentElement.scrollWidth > innerWidth'), (label, '/problems/ overflow')
    # Check Module compass & glossary button on /module/model-foundations/
    page.goto(base + '/module/model-foundations/', wait_until='networkidle')
    assert page.locator('.module-compass').is_visible() and page.locator('.module-compass-item').count() >= 8, (label, 'module compass')
    assert page.locator('.reading-toolbar [data-open-glossary]').is_visible(), (label, 'module glossary btn')
    # Check Interview flashcard controls & Search instant glossary hit
    page.goto(base + '/interview/', wait_until='networkidle')
    page.click('[data-interview-flashcard]')
    assert page.locator('.flashcard-deck-panel').is_visible(), (label, 'interview flashcard deck open')
    page.click('[data-fc-reveal]')
    assert page.locator('.fc-answer').is_visible(), (label, 'interview flashcard answer reveal')
    page.click('[data-fc-close]')
    page.click('[data-interview-expand]')
    open_details = page.evaluate("[...document.querySelectorAll('.interview-card details')].filter(d => d.open).length")
    assert open_details == 12, (label, 'interview expand all', open_details)
    page.click('#search-open')
    page.fill('#search-input', 'KV Cache')
    assert page.locator('#search-glossary-hit').is_visible(), (label, 'search glossary hit')
    page.click('#search-close')
    # Check Interview practice workshop coach bar & 15-min timer controls
    page.goto(base + '/interview/design/', wait_until='networkidle')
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
                print(f'PASS {label}: {len(args.articles)} articles + workbench (/ /outline/ /roadmap/) - time, progress, resume, pills, large text')
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
