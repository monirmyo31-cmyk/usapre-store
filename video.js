// The page downloads the video itself (with resume when the connection stalls), then hands the
// finished file to the player. iPhone's own video loader was getting stuck on some connections.
(() => {
  const v = document.querySelector('.film video'); if (!v) return;
  const b = document.querySelector('.playbtn'), m = document.querySelector('.vmsg'), s = v.querySelector('source');
  const url = s.src, small = url.replace('.mp4', '-s.mp4'), MAX = 8, QUIET = 5000, SLOW = 80; // SLOW: KB a second
  let state = 'idle', wanted = false, pct = 0, file = null, step = 0, codes = [], guard;
  const say = t => { if (m.textContent !== t) m.textContent = t; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const show = () => { b.hidden = false; v.controls = false; };
  s.remove(); v.load(); show();

  const failed = why => { state = 'failed'; wanted = false; show(); say('The video could not load here (' + why + '). Tap play to try again, or use the link below.'); };
  const play = () => {
    b.hidden = true; v.controls = true; say(v.readyState ? '' : 'Starting the video...');
    clearTimeout(guard); if (!v.readyState) guard = setTimeout(() => next('wait'), 6000);
    const p = v.play();
    if (p) p.catch(e => { if (e.name === 'NotAllowedError') { clearTimeout(guard); show(); say('Ready. Tap Play video.'); } });
  };
  const use = src => { v.src = src; if (wanted) play(); };
  // Three ways to hand the file over, tried in order: finished file, normal link, file written into the page.
  const ready = f => { state = 'ready'; file = f; step = 0; codes = []; use(URL.createObjectURL(f)); };
  const next = why => {
    clearTimeout(guard); codes.push(why);
    if (++step === 2) { const fr = new FileReader(); fr.onload = () => use(fr.result); fr.onerror = () => next('read'); fr.readAsDataURL(file); }
    else if (step === 1) use(url);
    else failed('player ' + codes.join(', '));
  };

  const download = async () => {
    state = 'loading'; pct = 0;
    let parts = [], got = 0, total = 0, why = '', from = url;
    for (let n = 0; n < MAX; n++) {
      const stop = new AbortController(), t0 = Date.now(), g0 = got;
      let crawl = false;
      let timer; const alive = () => { clearTimeout(timer); timer = setTimeout(() => stop.abort(), QUIET); };
      try {
        alive();
        const r = await fetch(from, { signal: stop.signal, credentials: n % 2 ? 'omit' : 'same-origin', headers: got ? { Range: 'bytes=' + got + '-' } : {} });
        if (!r.ok) throw new Error('error ' + r.status);
        if (r.status !== 206) { parts = []; got = 0; total = +r.headers.get('content-length') || 0; }
        const read = r.body.getReader();
        for (;;) {
          const { done, value } = await read.read(); if (done) break;
          alive(); parts.push(value); got += value.length;
          const ms = Date.now() - t0, pace = (got - g0) / ms;
          // Some connections crawl. Drop it and take the small version over a new one.
          if (from === url && ms > 2000 && pace < SLOW && (total - got) / pace > 4000) { crawl = true; stop.abort(); throw new Error('crawl'); }
          if (total) { pct = Math.min(99, Math.floor(got / total * 100)); if (wanted) say('Loading the video... ' + pct + '%'); }
        }
        if (total && got < total) throw new Error('cut off');
        clearTimeout(timer);
        return ready(new Blob(parts, { type: 'video/mp4' }));
      } catch (e) {
        clearTimeout(timer);
        if (from === url && (crawl || n > 0 || e.name === 'AbortError')) { from = small; parts = []; got = total = 0; if (crawl) continue; }
        why = e.name === 'AbortError' ? 'too slow' : /^error|cut/.test(e.message) ? e.message : 'no connection';
        if (total && got >= total) { parts = []; got = 0; }
        await wait(400 * (n + 1));
      }
    }
    failed(why);
  };

  const start = () => {
    wanted = true;
    if (state === 'ready') return play();
    v.load(); // inside the tap, so phones allow sound once the download ends
    b.hidden = true; say('Loading the video... ' + pct + '%');
    if (state !== 'loading') download();
  };
  b.addEventListener('click', start);
  document.querySelectorAll('a[href="#video"]').forEach(a => a.addEventListener('click', start));
  v.addEventListener('playing', () => { say(''); b.hidden = true; v.controls = true; });
  v.addEventListener('loadedmetadata', () => { clearTimeout(guard); if (wanted) say(''); });
  v.addEventListener('error', () => { if (state === 'ready') next(v.error ? v.error.code : 0); });
  // starts downloading when the video is about to come into view, so the page itself opens fast
  if (window.IntersectionObserver) { const near = new IntersectionObserver(e => { if (e[0].isIntersecting) { near.disconnect(); if (state === 'idle') download(); } }, { rootMargin: '400px' }); near.observe(v); } else download();
})();
