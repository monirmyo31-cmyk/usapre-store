// Plays the sample calls on the front page. One at a time.
(() => {
  const calls = [...document.querySelectorAll('.call')].map(el => {
    const au = el.querySelector('audio'), btn = el.querySelector('.play'), bar = el.querySelector('input'), left = el.querySelector('output'), err = el.querySelector('.err');
    const secs = +bar.max, name = btn.getAttribute('aria-label').replace('Play: ', '');
    const time = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const draw = () => { const t = au.currentTime; bar.value = t; bar.setAttribute('aria-valuetext', time(t) + ' of ' + time(secs)); el.style.setProperty('--at', Math.min(100, t / secs * 100) + '%'); left.textContent = time(t || secs); };
    const state = () => { el.classList.toggle('on', !au.paused); btn.setAttribute('aria-label', (au.paused ? 'Play: ' : 'Pause: ') + name); };
    const play = () => { calls.forEach(c => c.au !== au && c.au.pause()); err.textContent = ''; au.play().catch(e => { if (e.name !== 'AbortError') err.textContent = 'This call did not load. Check your connection and press play again.'; }); };
    btn.onclick = () => au.paused ? play() : au.pause();
    bar.oninput = () => { au.currentTime = +bar.value; draw(); };
    au.ontimeupdate = draw; au.onplay = au.onpause = state; au.onended = () => { au.currentTime = 0; state(); draw(); };
    return { au, play, btn };
  });
  document.getElementById('hear').onclick = () => { document.getElementById('assistant').scrollIntoView(); calls[0].play(); calls[0].btn.focus({ preventScroll: true }); };
  document.getElementById('try')?.addEventListener('click', () => calls.forEach(c => c.au.pause()));
})();
