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
