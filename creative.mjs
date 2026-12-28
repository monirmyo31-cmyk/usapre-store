// USAPRE Creative Studio: its page, homepage section, form questions and terms.
// Every price and limit comes from creative-prices.json, saved from the RE:FRAME dashboard (/public/prices.json). Change them there, not here.
import { readFileSync } from 'node:fs';

const list = JSON.parse(readFileSync('creative-prices.json', 'utf8'));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const usd = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });
const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
const slug = p => p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const lower = s => s[0].toLowerCase() + s.slice(1);

// Packages shown without a price, with a "Talk to us" button. Take a name out to show its price from the list again.
const PRICE_ON_REQUEST = [];
const priced = p => !PRICE_ON_REQUEST.includes(p.name);

const monthly = list.packages.filter(p => p.billing === 'monthly');
const once = list.packages.find(p => p.billing === 'once');
const extra = name => list.extras.find(e => e.name === name);
const from = Math.min(...monthly.filter(priced).map(p => p.price_usd));
// Said on the page only while every monthly package costs the same per video.
const rates = [...new Set(monthly.filter(priced).map(p => p.price_usd / p.videos))];
const EACH = rates.length === 1 ? usd(rates[0]) : '';
const range = field => [...new Set(list.packages.map(p => p[field]))].sort((a, b) => a - b);
const [days, rounds] = [range('first_version_days'), range('revision_rounds_per_video')];
const most = Math.max(...monthly.map(p => p.videos));
const costOf = p => !priced(p) ? 'ask us for the price' : `${usd(p.price_usd)}${p.billing === 'once' ? ' once' : ' a month'}`;

export const START = usd(from);
export const PAGE = 'creative-studio.html';
export const START_LINE = EACH ? `${EACH} a video, from ${START} a month` : `From ${START} a month`;
const ask = p => `contact.html?tool=video${p ? '&pick=' + slug(p) : ''}#counter`;

export const FAQ = [
  ['Do we have to film anything new?', 'No. We work from the videos you already have, such as old posts, phone clips, ads and event footage. If a clip is too dark, shaky or short to use, we tell you before we start.'],
  ['What counts as one finished video?', `One idea, edited up to your package's length, with captions and original music. A different idea or a different edit is a new video.`],
  ['How do changes work?', `Each video comes with ${rounds.length > 1 ? 'revision rounds' : many(rounds[0], 'revision round')}. One round is one combined list of changes, sent within 7 days of getting the video.${extra('Extra revision round') ? ` Another round is ${usd(extra('Extra revision round').price_usd)}.` : ''} If we made the mistake, we fix it free and it doesn't use a round.`],
  ['When do I get my videos?', `The first version is ready in ${days.join(' to ')} days${days.length > 1 ? ', depending on your package' : ''}. The days start once we have your clips and you've picked an idea. After that, monthly videos arrive in weekly batches.`],
  ['Do you use AI?', 'Yes, to go through your footage, find ideas and speed up the editing. A person checks every video before you see it, and nothing is posted without your OK.'],
  ['Do you post the videos for us?', 'No. You get the finished files, ready to post on your own accounts.'],
  ['Will the videos bring me more customers?', "Nobody can promise views or sales, and we don't either. You get more good videos to post without filming more."],
  ['How do I cancel?', 'Email support@usapre.com before your next monthly charge. There is no long contract and no cancellation fee. Videos you did not use do not carry over.'],
];

export const TOOL = {
  id: 'video', name: 'Creative Studio', page: PAGE.replace('.html', ''), service: true, seoTitle: 'New Marketing Videos From Footage You Already Have | USAPRE',
  seoDesc: `Send us the videos your business already has and get new ones, ready to post. ${many(monthly[0].videos, 'video')} a month from ${START}${once ? `, or try one for ${usd(once.price_usd)}` : ''}.`,
  who: 'For businesses with videos sitting on a phone', audience: 'Local businesses that already have video footage',
  short: 'Send us the videos you already have. We turn them into new ones, ready to post.',
  lead: 'Send us the videos you already have. We turn them into new ones, ready to post.',
  cta: 'Get new videos', job: 'I need fresh videos without filming',
};
export const OFFERS = list.packages.filter(priced).map(p => ({ '@type': 'Offer', name: p.name, price: p.price_usd, priceCurrency: 'USD', url: `https://usapre.com/${PAGE}#packages`, availability: 'https://schema.org/InStock', description: `${many(p.videos, 'finished video')}${p.billing === 'monthly' ? ' a month' : ''}` }));

const REMIXES = [
  ['social', 'Fast social cut', '7 seconds. A new shot on every other beat.', 'words on screen and drums'],
  ['cinematic', 'Cinematic', '10 seconds. Slow camera, evening light.', 'three slow shots with soft music'],
  ['offer', 'Offer ad', '9 seconds. Car, price, what to do next.', 'a price and a message button'],
];
const clip = (file, poster, w, h, label) => `<div class="clip"><video controls playsinline preload="none" width="${w}" height="${h}" poster="${poster}" aria-label="${label}"><source src="${file}" type="video/mp4"></video></div>`;
/** One clip and the three videos made from it. */
const demo = `<div class="remix"><figure class="was">${clip('video/monster.mp4?v=7', 'video/monster.jpg?v=7', 1280, 720, 'The original clip: a wide 30 second video about listing a car')}<figcaption><b>The video we started with</b>30 seconds, wide</figcaption></figure>${REMIXES.map(([id, name, what, seen]) => `<figure>${clip(`video/remix/remix-${id}.mp4?v=1`, `video/remix/remix-${id}.jpg?v=1`, 720, 1280, `${name}: ${seen}`)}<figcaption><b>${name}</b>${what}</figcaption></figure>`).join('')}</div>
<script>/* a clean picture until you press play, and one video at a time */document.querySelectorAll('.remix video').forEach((v,i,all)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Play: '+v.closest('figure').querySelector('figcaption b').textContent);v.controls=false;v.after(b);b.onclick=()=>v.play().catch(()=>{v.controls=true;b.remove()});v.addEventListener('play',()=>{v.controls=true;b.remove();all.forEach(o=>o!==v&&o.pause())})})</script>`;
const SAMPLE = "A sample we made from USAPRE's own video. The car and the price are made up.";

const plan = p => `<li><h3>${esc(p.name)}</h3><p class="amount">${priced(p) ? `<b>${usd(p.price_usd)}</b> a month` : '<b>Ask us</b> for the price'}</p><p class="count">${many(p.videos, 'video')} a month</p><ul><li>Up to ${p.max_seconds} seconds each</li><li>${many(p.revision_rounds_per_video, 'revision round')} per video</li><li>${p.formats_per_video === 1 ? '1 format' : `${p.formats_per_video} formats`} per video</li><li>First videos in ${p.first_version_days} days</li>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul><a class="btn" href="${ask(p)}">${priced(p) ? `Choose ${esc(p.name)}` : 'Talk to us'}</a></li>`;

export const main = qa => `
<section class="board t-video"><div class="wrap prod">
<div class="info"><h1>Your content. Reimagined.</h1><p class="who">USAPRE Creative Studio</p><p class="lead">${TOOL.lead}</p><div class="cost"><span class="price"><b>${START_LINE}</b></span>${once ? `<span class="fee">or try one video for ${usd(once.price_usd)}</span>` : ''}</div><div class="acts"><a class="btn" href="${ask(once)}">${once ? 'Try one video' : TOOL.cta}</a><a class="btn alt" href="#packages">See the packages</a></div></div>
<div class="shot"><img src="img/tools/video.jpg" srcset="img/tools/video-600.webp 600w, img/tools/video-1200.webp 1200w" sizes="(max-width:800px) 100vw, 50vw" width="1200" height="1248" alt="A business video being cut and captioned on a monitor" fetchpriority="high"></div>
</div></section>
<section class="band" id="sample"><div class="wrap"><h2>One video in. Three new ones out.</h2>${demo}<p class="made">${SAMPLE}</p></div></section>
<section class="band mist" id="how"><div class="wrap"><h2>You send clips. We do the rest.</h2><div class="ways">
<div><h3>Send what you have</h3><p>Old posts, phone clips, ads. Tell us what you want more of, such as visits, bookings or calls.</p></div>
<div><h3>Pick an idea</h3><p>We go through your footage and send you ideas for each video. You choose the one you like.</p></div>
<div><h3>Say yes, then post</h3><p>Watch it, ask for changes, or approve it. Nothing goes out without your OK.</p></div></div></div></section>
<section class="band" id="packages"><div class="wrap"><h2>Pick how many videos you need</h2>${EACH ? `\n<p class="lead">Monthly videos are ${EACH} each. Bigger packages add more videos and more formats.</p>` : ''}
${once ? `<div class="first"><div><h3>${esc(once.name)}: one video for ${usd(once.price_usd)}</h3><p>Up to ${once.max_seconds} seconds, ${many(once.revision_rounds_per_video, 'revision round')}, first version in ${once.first_version_days} days. Subscribe within 14 days and we take the ${usd(once.price_usd)} off your first month.</p></div><a class="btn" href="${ask(once)}">Try one video</a></div>` : ''}
<ul class="plans">${monthly.map(plan).join('')}</ul>
<p class="made">Monthly packages renew until you cancel. Need more than ${most} videos a month? <a href="${ask()}">Ask for a custom price</a>.</p></div></section>
<section class="band mist" id="limits"><div class="wrap"><h2>What you pay for, and what you don't</h2><div class="ways lists">
<div><h3>In every package</h3><ul>${list.included_in_all.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
<div><h3>Costs extra</h3><ul>${list.extras.map(e => `<li>${esc(e.name)}<b>${usd(e.price_usd)}</b></li>`).join('')}</ul><p>${list.extras.filter(e => !['video', 'round', 'format'].includes(e.unit)).map(e => `${esc(e.name)} is priced per ${esc(e.unit)}.`).join(' ')} You say yes before we charge any of these.</p></div>
<div><h3>Not included</h3><ul>${list.not_included.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div></div></section>
<section class="band" id="rules"><div class="wrap two"><div><h2>What we need from you</h2><dl class="feat"><dt>Clips we can use</dt><dd>The biggest files you have. Straight from the phone is fine.</dd><dt>The right to use them</dt><dd>You own the footage, or you have permission from the people who do. We ask you to sign that before we deliver.</dd><dt>One person who decides</dt><dd>Someone who picks the ideas and approves the videos.</dd></dl></div>
<div class="demo t-video"><h3>The house rules</h3><ul class="house">${list.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div></div></section>
<section class="band mist" id="questions"><div class="wrap"><h2>Questions</h2><div class="qa">${qa}</div></div></section>
<section class="band last"><div class="wrap"><h2>Your next video is already on your phone.</h2><a class="btn" href="${ask(once)}">${once ? `Try one video for ${usd(once.price_usd)}` : TOOL.cta}</a></div></section>`;

/** Front page: the same sample, under the phone calls. */
export const homeSection = `<section id="studio"><h2>You already filmed your next ad.</h2><p class="say">${TOOL.lead} ${START_LINE}${once ? `, or try one for ${usd(once.price_usd)}` : ''}.</p>${demo}<p class="made">${SAMPLE}</p><a class="go" href="${PAGE}">See Creative Studio</a></section>`;

/** Contact form: shown when Creative Studio is chosen. */
export const formFields = `<div id="studio-row" hidden><label for="pick">Package<select id="pick">${list.packages.map(p => `<option value="${slug(p)}">${esc(p.name)}: ${many(p.videos, 'video')}, ${costOf(p)}</option>`).join('')}<option value="custom">Something else</option></select></label>
<label for="social">Where can we see your videos?<input id="social" autocomplete="off" placeholder="Instagram, Facebook, TikTok or a folder link"></label>
<label class="own" for="own"><input id="own" type="checkbox"><span>We own this footage or have permission to use it.</span></label></div>`;

const revision = extra('Extra revision round');
export const termsRow = `<tr><th scope="row">Creative Studio</th><td>None</td><td>${list.packages.map(p => `${esc(p.name)}: ${costOf(p)}, ${many(p.videos, 'video')}`).join('. ')}. Extras are listed on the <a href="${PAGE}#limits">Creative Studio page</a>, and you agree to each one before we charge it.</td></tr>`;
export const terms = `<h2 id="studio">Creative Studio</h2><p>We make new videos from footage you send us or tell us to use. The number of videos, their length, formats and revision rounds are the ones listed for your package on the day you buy.</p>
<h3>Your footage</h3><p>You confirm that you own the footage, or have permission from its owner and from the people in it, to use and change it for advertising. You give us permission to edit it for your videos. We use it only for your work, and we show it as an example of ours only if you agree in writing.</p>
<h3>Finished videos</h3><p>Once you have paid, the finished videos are yours to use for your business. Raw project files are not included.</p>
<h3>Changes</h3><p>${list.rules.filter(r => /round|concept|format/i.test(r)).map(esc).join(' ')}${revision ? ` An extra round costs ${usd(revision.price_usd)}.` : ''}</p>
<h3>Time</h3><p>The days until the first version start when we have usable footage and you have picked an idea.</p>
<h3>Months</h3><p>${esc(list.rules.find(r => /roll over/i.test(r)) ?? '')} You can cancel any time, and we finish the videos you already paid for.</p>
${once ? `<h3>${esc(once.name)}</h3><p>This is a one-time purchase and does not renew. If you start a monthly package within 14 days of getting the video, we take the ${usd(once.price_usd)} off your first month.</p>` : ''}
<h3>Approval</h3><p>We do not publish anything for you. You approve each video before you get the final file, and you check that prices and offers in it are right.</p>`;
export const homeFaq = `Creative Studio starts at ${START} a month for ${many(monthly[0].videos, 'video')}.`;
