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


