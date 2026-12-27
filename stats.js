// Visitor statistics (Google Analytics). Visitors in Europe are asked first; everyone can turn it off on the privacy page.
(() => {
  const ID = 'G-WQJ0H1S0QP', KEY = 'stats';
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch {} };
  let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch {}
  const europe = /^(Europe\/|Arctic\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe|Faeroe)|Asia\/(Nicosia|Famagusta)|Africa\/Ceuta|Iceland|Portugal|Poland|GB|Eire)/.test(zone);
  let on = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  const start = () => {
    window['ga-disable-' + ID] = false;
    if (on) return; on = true;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; const add = () => document.head.append(s); if (document.readyState === 'complete') add(); else addEventListener('load', () => setTimeout(add, 0));
  };
  const stop = () => {
    window['ga-disable-' + ID] = true;
    document.cookie.split('; ').map(c => c.split('=')[0]).filter(n => /^_ga/.test(n)).forEach(n => ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(d => { document.cookie = n + '=; Max-Age=0; path=/' + d; }));
  };
  const send = (name, data) => { if (on && !window['ga-disable-' + ID]) gtag('event', name, { ...data, transport_type: 'beacon' }); };

  const ask = () => {
    const box = document.createElement('div'); box.className = 'okstats'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Visitor statistics');
    box.innerHTML = '<p>Can we use cookies to count visits and see which pages people like? <a href="privacy.html#stats">Learn more</a></p><button class="btn" type="button">Yes</button><button class="btn" type="button">No</button>';
    const [yes, no] = box.querySelectorAll('button');
    yes.onclick = () => { save('yes'); box.remove(); start(); };
    no.onclick = () => { save('no'); box.remove(); };
    document.body.append(box);
  };

  const choice = saved();
  if (choice === 'no') stop(); else if (choice === 'yes' || !europe) start(); else ask();

  // Which buttons people use. Never sends what they type.
  const page = (location.pathname.split('/').pop() || 'home').replace('.html', '').replace('index', 'home');
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (/buy\.stripe\.com|gumroad\.com/.test(a.hostname)) send(/free/.test(a.pathname) ? 'free_sample_click' : 'buy_click', { from_page: page, link_url: a.origin + a.pathname });
    else if (/\/free-trial/.test(a.pathname)) send('trial_click', { from_page: page });
    else if (/#counter$/.test(a.href)) send('ask_click', { from_page: page, tool: new URL(a.href).searchParams.get('tool') || 'any' });
    else if (a.protocol === 'mailto:') send('email_click', { from_page: page });
  });
  document.addEventListener('asked', e => send('generate_lead', { tool: e.detail }));
  document.addEventListener('tried', e => send('try_now', { step: e.detail }));
  const played = new Set();
  document.addEventListener('play', e => {
    const call = e.target.dataset?.call, id = call || 'video'; if (played.has(id)) return; played.add(id);
    if (call) send('sample_call_play', { from_page: page, call }); else send('video_play', { from_page: page });
  }, true);

  // On/off switch on the privacy page.
  const sw = document.getElementById('stats-switch');
  if (sw) {
    const say = document.getElementById('stats-now'), live = () => on && !window['ga-disable-' + ID];
    const draw = () => { say.textContent = live() ? 'Visitor statistics are on for this browser.' : 'Visitor statistics are off for this browser.'; sw.textContent = live() ? 'Turn them off' : 'Turn them on'; };
    sw.onclick = () => { if (live()) { save('no'); stop(); } else { save('yes'); start(); } document.querySelector('.okstats')?.remove(); draw(); };
    sw.hidden = false; draw();
  }
})();
