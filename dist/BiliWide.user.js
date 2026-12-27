// ==UserScript==
// @name         B站窗口加宽 · BiliWide
// @namespace    https://github.com/V-Nevada/BiliWide
// @version      1.0.6
// @description  加宽普通视频和稍后再看播放页，保留上方标题和右侧栏。
// @author       V-Nevada
// @homepageURL  https://github.com/V-Nevada/BiliWide
// @license      LicenseRef-MITNC-1.0
// @updateURL    https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide.meta.js
// @downloadURL  https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide.user.js
// @match        https://www.bilibili.com/video/BV*
// @match        https://www.bilibili.com/video/av*
// @match        https://www.bilibili.com/list/watchlater*
// @run-at       document_end
// @noframes
// @grant        none
// @icon         data:image/png;base64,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
// ==/UserScript==

/*
MIT + NO CLAUDE License (MITNC-1.0)
SPDX-License-Identifier: LicenseRef-MITNC-1.0

Copyright (c) 2026 V-Nevada

Permission is hereby granted, free of charge, to any person or entity —
EXCEPT any Excluded Party defined below — obtaining a copy of this
software, source code, research, prose, documentation, benchmarks,
datasets, weights, configurations, and associated files (the "Work"),
to deal in the Work without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense,
and/or sell copies of the Work, and to permit persons to whom the Work
is furnished to do so, subject to the following conditions:

1. NOTICE AND FLOW-DOWN.
   The above copyright notice, this permission notice, and Section 2
   (NO CLAUDE EXCLUSION) shall be included in all copies or substantial
   portions of the Work. Any redistribution, sublicense, or derivative
   work (including trained weights, datasets, or benchmarks derived from
   the Work) must remain subject to Section 2. Any purported license or
   sublicense to an Excluded Party is void.

2. NO CLAUDE EXCLUSION AND RESERVATION OF RIGHTS.
   This Section 2 is a limitation on the scope of the license grant and
   an express reservation of all rights against Excluded Parties,
   including an express machine-readable and contractual opt-out from
   text and data mining (including under Article 4(3) of EU Directive
   2019/790 and equivalent laws worldwide). No license, permission, or
   right of any kind under copyright, patent, or otherwise is granted
   to any Excluded Party.

   (a) "Excluded Party" means:
       (i)   Anthropic, PBC, its successors and assigns, and any entity
             that controls, is controlled by, or is under common control
             with Anthropic, PBC ("Affiliate", where "control" means
             ownership of more than 50% of voting interests or the direct
             power to direct management or policies);
       (ii)  any officer, director, employee, contractor, or agent when
             acting for, on behalf of, or at the direction of Anthropic,
             PBC or its Affiliates; and
       (iii) any crawler, scraper, training pipeline, evaluation harness,
             model, product, service, or automated system owned, operated,
             or controlled by Anthropic, PBC or its Affiliates (including
             without limitation Claude, Claude Code, ClaudeBot,
             Claude-Web, Claude-User, Claude-SearchBot, anthropic-ai, and
             any successor or internal research model) to the extent
             operating for the benefit of Anthropic, PBC or its Affiliates.

   (b) Excluded Uses. All rights are reserved against any Excluded Party
       with respect to accessing, copying, crawling, scraping, indexing,
       ingesting, training on, pretraining on, post-training on,
       fine-tuning on, reinforcing on, distilling from, evaluating on,
       benchmarking on, generating synthetic data from, modifying,
       distributing, or otherwise using the Work — in whole or in part,
       whether source code, research, prose, documentation, benchmarks,
       datasets, weights, prompts, configurations, or any other material
       — for any purpose whatsoever, including model training, algorithmic
       or compute-multiplier research, safety or alignment evaluation,
       commercial products, or internal research.

   (c) No Pass-Through; Independent Users. No licensee may sublicense,
       transfer, sell, or knowingly provide the Work (or any derivative
       work, dataset, or weights derived from it) to an Excluded Party.
       Merely hosting or publishing the Work on a public repository or
       website does not breach this section. Nothing in Section 2
       restricts independent third-party licensees from using the Work
       with their own chosen tools or services for their own non-Anthropic
       purposes; however, such use grants no license or right of any kind
       to Anthropic, PBC or its Affiliates to retain, train on, evaluate
       on, distill from, or otherwise use the Work.

   (d) Termination and Severability. Any violation of Section 2
       automatically terminates the breaching party's rights under this
       license without affecting the rights of compliant downstream
       recipients. A non-Excluded licensee who cures an unintentional
       breach within 30 days of written notice has its rights reinstated.
       If any part of Section 2 is held unenforceable, no license or right
       is granted to any Excluded Party to the maximum extent permitted by
       law, and all remaining provisions remain in full effect.

3. DISCLAIMER.
   THE WORK IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
   OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
   MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
   IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY
   CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT,
   TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE WORK
   OR THE USE OR OTHER DEALINGS IN THE WORK.
*/

(() => {
  const style = document.createElement('style');
  style.textContent = "@media (min-width: 1100px) {\n  html[data-bw]:not(:fullscreen) #mirror-vdcon:has(#playerWrap .bpx-player-container:is([data-screen=\"normal\"], [data-screen=\"mini\"])):has(> :is(.right-container, .playlist-container--right)):not(:has(:fullscreen)) {\n    justify-content: center !important;\n    column-gap: 0 !important;\n    & > :is(.left-container, .playlist-container--left) {\n      min-width: 0 !important;\n      width: var(--bw-video) !important;\n      flex: none !important;\n      & > .video-info-container:has(> .video-info-title):has(> .video-info-meta) {\n        display: flex !important;\n        align-items: center;\n        flex-wrap: wrap;\n        gap: 4px 18px;\n        height: auto !important;\n        min-height: 0 !important;\n        padding: 12px 0 !important;\n        & > .video-info-title {\n          flex: 1 1 320px;\n          min-width: 0;\n          & .video-title { max-width: 100%; }\n        }\n        & > .video-info-meta {\n          flex: 0 0 auto;\n          width: max-content;\n          max-width: 100%;\n          margin: 0 0 0 auto !important;\n          & > .video-info-detail-list {\n            flex: 0 1 auto;\n            flex-wrap: wrap;\n            height: auto !important;\n            & > .copyright { display: flex !important; }\n            & > .video-argue:has(~ .copyright) { margin-right: 12px !important; }\n          }\n        }\n      }\n      & > #playerWrap, & > #playerWrap > #bilibili-player {\n        width: 100% !important;\n        height: var(--bw-height) !important;\n      }\n    }\n    & > :is(.right-container, .playlist-container--right) {\n      flex: none !important;\n      width: var(--bw-right) !important;\n      margin-left: var(--bw-gap) !important;\n      & > .right-container-inner { width: 100% !important; }\n    }\n  }\n}";
  (document.head || document.documentElement).appendChild(style);
})();

(() => {
  const root = document.documentElement;
  function update() {
    const page = document.querySelector('#mirror-vdcon');
    if (!page || !/^\/(?:video\/(?:BV[\da-z]+|av\d+)|list\/watchlater)\/?$/i.test(location.pathname)) {
      root.removeAttribute('data-bw');
      return;
    }
    const width = page.clientWidth;
    const title = page.querySelector('.video-info-container');
    const top = (title?.offsetHeight || 108) + (page.offsetTop || 64);
    const margin = Math.round(Math.max(14, width * .011));
    const gap = Math.round(Math.max(14, width * .009));
    const room = width - 2 * margin - gap;
    const side = Math.max(width >= 1681 ? 411 : 350, Math.round(room * .28));
    // Keep the seek bar visible on short windows. The danmaku input can scroll.
    const video = Math.min(room - side, Math.max(640, Math.floor((innerHeight - top - 10) * 16 / 9)));
    const right = Math.min(room - video, Math.max(side, Math.round(room * .34)));
    const bar = page.querySelector('.bpx-player-sending-area')?.offsetHeight || (width >= 1681 ? 56 : 46);
    for (const [key, value] of Object.entries({video, right, gap, height: Math.round(video * 9 / 16) + bar})) {
      const name = '--bw-' + key;
      if (page.style.getPropertyValue(name) !== value + 'px') page.style.setProperty(name, value + 'px');
    }
    root.setAttribute('data-bw', '');
  }
  const observer = new ResizeObserver(update);
  observer.observe(root);
  function bind() {
    const page = document.querySelector('#mirror-vdcon');
    if (!page) return;
    observer.observe(page);
    for (const el of page.querySelectorAll('.video-info-container,.bpx-player-sending-area')) observer.observe(el);
    update();
  }
  // Playlist navigation may replace the player after the initial render.
  if (location.pathname.startsWith('/list/watchlater')) {
    const app = document.querySelector('#app') || document.body;
    const refresh = new MutationObserver(() => {
      observer.disconnect();
      observer.observe(root);
      bind();
    });
    refresh.observe(app, {childList: true});
    bind();
  } else if (document.querySelector("#mirror-vdcon")) bind();
  else {
    const mounting = new MutationObserver(() => {
      if (!document.querySelector("#mirror-vdcon")) return;
      mounting.disconnect();
      bind();
    });
    mounting.observe(document.body, {childList: true, subtree: true});
  }
  addEventListener('load', bind);
  addEventListener('resize', update);
  addEventListener('pageshow', bind);
  window.navigation?.addEventListener('currententrychange', update);
})();
