"""Build both distributions from the Edge extension using Python 3.9+."""
import base64
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent
src = root / "BiliWide"
dist = root / "dist"
dist.mkdir(exist_ok=True)


def read(name):
    return (src / name).read_text(encoding="utf-8-sig").strip()


manifest = json.loads(read("manifest.json"))
content, = manifest["content_scripts"]
css, = content["css"]
js, = content["js"]
license_text = (root / "LICENSE").read_text(encoding="utf-8").strip()
if read("LICENSE") != license_text:
    raise ValueError("BiliWide/LICENSE must match LICENSE")
icon = base64.b64encode((src / manifest["icons"]["32"]).read_bytes()).decode()
matches = "\n".join("// @match        " + url for url in content["matches"])
raw = "https://raw.githubusercontent.com/V-Nevada/BiliWide/main/dist/BiliWide"
header = f"""// ==UserScript==
// @name         B站窗口加宽 · BiliWide
// @namespace    https://github.com/V-Nevada/BiliWide
// @version      {manifest['version']}
// @description  加宽普通视频页的播放器和评论区，保留上方标题及右侧推荐。
// @author       V-Nevada
// @homepageURL  https://github.com/V-Nevada/BiliWide
// @license      LicenseRef-MITNC-1.0
// @updateURL    {raw}.meta.js
// @downloadURL  {raw}.user.js
{matches}
// @run-at       {content['run_at']}
// @noframes
// @grant        none
// @icon         data:image/png;base64,{icon}
// ==/UserScript==
"""
script = f"""
/*
{license_text}
*/

(() => {{
  const style = document.createElement('style');
  style.textContent = {json.dumps(read(css), ensure_ascii=False)};
  (document.head || document.documentElement).appendChild(style);
}})();

{read(js)}
"""
(dist / "BiliWide.meta.js").write_bytes(header.encode())
(dist / "BiliWide.user.js").write_bytes((header + script).encode())
files = {"manifest.json", "LICENSE", css, js, *manifest["icons"].values(),
         *manifest["action"]["default_icon"].values()}
with ZipFile(dist / "BiliWide-Edge.zip", "w", ZIP_DEFLATED) as archive:
    for name in sorted(files):
        archive.write(src / name, "BiliWide/" + name)
