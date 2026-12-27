<div align="center">
  <img src="BiliWide/icons/128.png" width="96" alt="BiliWide">
  <h1>BiliWide · B站窗口加宽</h1>
  <p>在 Edge 里放大哔哩哔哩的窗口播放器，保留左上方标题和右侧推荐。</p>
  <p><a href="https://github.com/V-Nevada/BiliWide/releases/latest/download/BiliWide-Edge.zip"><strong>下载 Edge 扩展</strong></a>　·　<a href="https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide.user.js"><strong>一键安装油猴脚本</strong></a></p>
</div>

**两种方式任选一种。** 已安装 Tampermonkey 的用户可以直接选油猴版。切换版本时，请先停用原来的扩展或脚本，避免重复执行。

## 使用效果

标题居左，播放量、弹幕数、发布时间及版权信息靠右，播放器紧接标题栏。空间不足时，信息移到下一行。

打开普通 BV、av 视频或「稍后再看」播放页，BiliWide 会根据窗口宽高自动分配播放器与推荐栏的空间。滚到评论区时，即使播放器切换为悬浮小窗，评论区仍然与原先的播放器等宽。返回顶部后无需手动调整。

在 Edge 网页可视区域为 1840 × 895 CSS 像素的一次测试中，播放器从 1025 × 577 扩大到 1284 × 722，左侧留白从 187 缩小到 20 像素。实际尺寸取决于窗口大小、浏览器缩放和页面布局。

## 安装

### 油猴脚本

1. 在 Edge 安装 [Tampermonkey](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)。如果提示缺少脚本执行权限，按[官方说明](https://www.tampermonkey.net/faq.php?ext=iikm&q=Q209)开启「允许用户脚本」或开发人员模式。
2. 点击[安装 BiliWide.user.js](https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide.user.js)，在油猴确认页点击「安装」，刷新视频页。
3. 如果只看到源码，打开油猴管理面板的「实用工具」，用「从 URL 安装」导入下面的地址。

```text
https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide.user.js
```

油猴按你的更新设置从 GitHub 检查新版。也可以在管理面板手动检查更新。

### Edge 独立扩展

1. 下载并解压 [BiliWide-Edge.zip](https://github.com/V-Nevada/BiliWide/releases/latest/download/BiliWide-Edge.zip)，将 BiliWide 文件夹保存在固定位置。
2. 在 Edge 地址栏打开 `edge://extensions/`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择包含 `manifest.json` 的 BiliWide 文件夹。
4. 刷新已打开的视频页。扩展自动生效，无需点击图标。

更新时，用新版文件覆盖原目录，在扩展管理页点击「重新加载」，然后刷新视频页。禁用扩展并刷新即可恢复原版布局。

## 适用范围

- 支持普通视频页及「稍后再看」播放页（`/list/watchlater`）。「稍后再看」管理页（`/watchlater/`）和其他播单保持原样。首页、搜索、动态、直播和番剧页不受影响。
- 网页可视宽度小于 1100 CSS 像素时保留原版布局。宽屏、网页全屏和全屏交由原播放器处理。
- 窗口较矮时会限制播放器高度，尽量让进度条留在视野内。弹幕输入框可能需要向下滚动才能看到。
- 两版均在本地调整布局，播放页脚本不发起网络请求，不保存浏览记录，也不需要登录信息。

## 开发与测试

Edge 扩展使用 Manifest V3，可直接加载 `BiliWide/` 目录。油猴版复用同一份 CSS、JavaScript、图标、匹配范围和版本号。

- `layout.js` 计算两栏宽度及播放器高度，响应窗口和页面尺寸变化。
- `layout.css` 限定布局规则的生效条件，包括普通播放和滚动后的小窗模式。
- `manifest.json` 声明页面匹配范围、内容脚本和图标。

发布时更新 `BiliWide/manifest.json` 中的版本号，在仓库根目录用 Python 3.9+ 运行 `python build.py`。将 `dist/BiliWide.user.js` 和 `dist/BiliWide.meta.js` 随源码提交到 main，再将 `dist/BiliWide-Edge.zip` 和 `dist/BiliWide.user.js` 上传到同一个 Release。请勿直接编辑生成文件。

修改后请测试稍后再看切集、窗口缩放、滚动到评论区再返回顶部、切换宽屏与全屏，并检查非视频页是否保持原样。若 B 站改版导致失效，欢迎在 Issues 中附上公开视频链接、Edge 版本、窗口尺寸和缩放比例。

本项目由社区独立开发，与哔哩哔哩官方无关联。

## 许可证

BiliWide 的所有当前分发版本均采用 [MIT + NO CLAUDE（MITNC-1.0）](LICENSE)。本项目源码公开，许可证第 2 节对 Anthropic 及其他列明的主体设有限制。使用和分发前请阅读完整条款。

© 2026 V-Nevada
