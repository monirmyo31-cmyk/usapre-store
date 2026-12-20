// Big play button, "Watch the video" starts it, and a clear message if loading gets stuck.
(() => {
  const v = document.querySelector('.film video'); if (!v) return;
  const b = document.querySelector('.playbtn'), m = document.querySelector('.vmsg');
  let timer, stuck = false, tries = 0;
  const say = t => { if (m.textContent !== t) m.textContent = t; };
  const stop = () => { stuck = false; clearTimeout(timer); };
  const failed = () => { stop(); say('The video could not load here. Try the link below.'); b.hidden = false; };
  const attempt = () => {
    const p = v.play();
    if (p) p.catch(e => { if (e.name === 'AbortError') return; e.name === 'NotAllowedError' ? (stop(), say(''), b.hidden = false) : failed(); });
  };
  const watch = () => {
    stop(); stuck = true;
    timer = setTimeout(() => {
      if (v.paused || v.ended) return;
      if (tries++) return failed();
      say('Slow connection. Trying again...');
      const at = v.currentTime; v.load();
      if (at) v.addEventListener('loadedmetadata', () => { v.currentTime = at; }, { once: true });
      attempt(); watch();
    }, 8000);
  };
  const start = () => { tries = 0; b.hidden = true; v.controls = true; if (v.readyState < 3) say('Loading the video...'); if (v.error || v.networkState === 3) v.load(); watch(); attempt(); };
  v.controls = false; b.hidden = false;
  b.addEventListener('click', start);
  v.addEventListener('playing', () => { stop(); tries = 0; say(''); b.hidden = true; v.controls = true; });
  v.addEventListener('waiting', () => { if (!v.paused) { say('Loading the video...'); watch(); } });
  v.addEventListener('progress', () => { if (stuck) watch(); }); // data still arriving: keep waiting
  v.addEventListener('pause', stop);
  v.addEventListener('error', failed);
  v.querySelector('source').addEventListener('error', failed);
  document.querySelectorAll('a[href="#video"]').forEach(a => a.addEventListener('click', start));
})();
