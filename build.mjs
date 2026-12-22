// Builds the store pages. Edit the settings below, then run:  node build.mjs
// "node build.mjs --release" fails while the contact address is missing.
import { writeFileSync, mkdirSync } from 'node:fs';

const CONTACT_EMAIL = 'support@usapre.com';   // where "Get it set up" requests go
const FORM_KEY = 'a52c77fd-1d8d-43bd-b6a0-152c8e2ed6d3';   // public key of the form delivery service (sends the store form to CONTACT_EMAIL)
const PRICE = {             // shown on the yellow sticker; '' = "Ask for a price"
  voicemail: ['$79', '/month', '+ $399 one-time setup'],
  setter: ['$99', '/month per agent', '+ $499 one-time setup'],
  monster: ['$19', '/month per person', ''],
  callready: ['$9', '', 'Pay once'],
};

const shadow = (y, r = 84) => `<ellipse cx="120" cy="${y}" rx="${r}" ry="8" fill="#b9c9e0"/>`;
const svg = (label, inner) => `<svg viewBox="0 0 240 170" role="img" aria-label="${label}">${inner}</svg>`;
const art = {
  voicemail: svg('Desk phone with a message light', `${shadow(150, 88)}<path d="M48 78h144l14 58a10 10 0 0 1-10 12H44a10 10 0 0 1-10-12z" fill="#d93a25"/><path d="M192 78l14 58a10 10 0 0 1-10 12h-30l-8-70z" fill="#b22c1a"/><path d="M36 62c0-30 168-30 168 0v12a8 8 0 0 1-8 8h-32a8 8 0 0 1-8-8v-6c-20-5-52-5-72 0v6a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="#10192b"/><path d="M44 56c14-17 138-17 152 0" fill="none" stroke="#4b5b7a" stroke-width="4" stroke-linecap="round"/><g fill="#fff">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${84 + c * 26 + (c - 1) * r * 2}" y="${92 + r * 17}" width="20" height="12" rx="3"/>`).join('')).join('')}</g><circle cx="186" cy="26" r="20" fill="#ffe14a"/><path d="M177 18h18v12h-10l-5 6v-6h-3z" fill="#10192b"/>`),
  setter: svg('Calendar with a booked appointment', `${shadow(154)}<rect x="46" y="28" width="148" height="122" rx="10" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M46 62V38a10 10 0 0 1 10-10h128a10 10 0 0 1 10 10v24z" fill="#127a50"/><g fill="#10192b"><rect x="76" y="16" width="9" height="26" rx="4.5"/><rect x="155" y="16" width="9" height="26" rx="4.5"/></g><g fill="#d5e0ef">${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${63 + c * 30}" y="${72 + r * 24}" width="24" height="17" rx="3"/>`).join('')).join('')}</g><rect x="117" y="91" width="36" height="27" rx="5" fill="#ffe14a" stroke="#10192b" stroke-width="3"/><path d="M127 104l6 6 11-12" fill="none" stroke="#10192b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  monster: svg('Orange monster with a car in its mouth', `${shadow(156, 86)}<path d="M66 40L54 12l30 14zM174 40l12-28-30 14z" fill="#10192b"/><path d="M52 154V76c0-82 136-82 136 0v78l-17-11-17 11-17-11-17 11-17-11-17 11-17-11z" fill="#f5922a"/><path d="M160 27c18 10 28 27 28 49v78l-17-11-11 7z" fill="#d97714"/><g fill="#fff"><circle cx="97" cy="54" r="17"/><circle cx="143" cy="54" r="17"/></g><g class="eyes" fill="#10192b"><circle cx="98" cy="56" r="8"/><circle cx="142" cy="56" r="8"/></g><path d="M66 82h108v22c0 34-108 34-108 0z" fill="#10192b"/><path d="M72 82h12l-6 11zM156 82h12l-6 11z" fill="#fff"/><path d="M80 115v-6c1-7 6-9 13-10l10-11h30l13 11c10 1 14 3 14 10v6z" fill="#fff"/><path d="M99 99l7-7h10v7zM120 92h11l8 7h-19z" fill="#1e5aa8"/><g fill="#10192b" stroke="#fff" stroke-width="3"><circle cx="99" cy="115" r="7"/><circle cx="142" cy="115" r="7"/></g>`),
  video: svg('Film clapperboard with a captioned video', `${shadow(156)}<rect x="44" y="58" width="152" height="94" rx="9" fill="#10192b"/><path d="M42 54l7-25a6 6 0 0 1 7-4l134 8-4 23z" fill="#10192b"/><path d="M62 27l-12 27h22l12-25zM106 30l-12 24h22l12-23zM150 33l-12 22h22l11-21z" fill="#fff"/><rect x="54" y="68" width="132" height="74" rx="5" fill="#7a2f8f"/><path d="M110 78l26 15-26 15z" fill="#ffe14a"/><rect x="74" y="118" width="92" height="16" rx="4" fill="#fff"/><path d="M82 126h26M114 126h16M136 126h22" stroke="#10192b" stroke-width="5" stroke-linecap="round"/>`),
  callready: svg('Call center headset', `${shadow(158, 80)}<path d="M62 98V84c0-76 116-76 116 0v14" fill="none" stroke="#10192b" stroke-width="13"/><path d="M74 58c14-26 78-26 92 0" fill="none" stroke="#4b5b7a" stroke-width="4" stroke-linecap="round"/><rect x="46" y="84" width="33" height="52" rx="14" fill="#1e5aa8"/><rect x="161" y="84" width="33" height="52" rx="14" fill="#1e5aa8"/><path d="M180 84c8 0 14 6 14 14v24c0 8-6 14-14 14z" fill="#143f78"/><path d="M62 134c4 16 20 17 42 16" fill="none" stroke="#10192b" stroke-width="6" stroke-linecap="round"/><rect x="100" y="141" width="32" height="16" rx="8" fill="#d93a25"/><path d="M98 76h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6h-22l-10 9v-9h-12a6 6 0 0 1-6-6V82a6 6 0 0 1 6-6z" fill="#ffe14a"/><path d="M103 87h34M103 97h22" stroke="#10192b" stroke-width="4" stroke-linecap="round"/>`),
  website: svg('Web page under construction with a crane hook', `${shadow(154, 88)}<rect x="40" y="40" width="160" height="110" rx="9" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M40 62V49a9 9 0 0 1 9-9h142a9 9 0 0 1 9 9v13z" fill="#0b7285"/><g fill="#fff"><circle cx="53" cy="51" r="4"/><circle cx="66" cy="51" r="4"/><circle cx="79" cy="51" r="4"/></g><rect x="52" y="72" width="62" height="10" rx="3" fill="#10192b"/><g fill="#d5e0ef"><rect x="52" y="90" width="56" height="7" rx="3"/><rect x="52" y="102" width="46" height="7" rx="3"/></g><rect x="52" y="118" width="40" height="18" rx="4" fill="#d93a25"/><rect x="126" y="104" width="62" height="34" rx="5" fill="none" stroke="#8fa2bd" stroke-width="3" stroke-dasharray="7 6"/><path d="M157 4v34" stroke="#10192b" stroke-width="4"/><path d="M157 38l-25 22M157 38l25 22" stroke="#10192b" stroke-width="3"/><rect x="126" y="60" width="62" height="34" rx="5" fill="#ffe14a" stroke="#10192b" stroke-width="3"/><path d="M136 86l12-13 9 8 7-6 13 11z" fill="#10192b"/>`),
  marketing: svg('Megaphone announcing an ad', `${shadow(156, 82)}<path d="M84 104l12 42a7 7 0 0 0 7 5h11a7 7 0 0 0 7-9l-11-36z" fill="#10192b"/><path d="M66 60h34v52H66a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18z" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M98 58l66-34v122l-66-34z" fill="#b02a6b"/><path d="M98 92l66 12v42l-66-34z" fill="#8a1f53"/><rect x="158" y="16" width="14" height="138" rx="7" fill="#10192b"/><path d="M184 58l18-13M188 85h24M184 112l18 13" stroke="#ffe14a" stroke-width="9" stroke-linecap="round"/><path d="M60 78v16" stroke="#8fa2bd" stroke-width="5" stroke-linecap="round"/>`),
};

const tools = [
  { id: 'voicemail', name: 'Voicemail Assistant', page: 'voicemail-assistant', who: 'For trades, repair shops and local service businesses',
    short: 'Answers the calls you miss, takes the message and books the visit.',
    lead: "When you can't pick up, an assistant answers for your business, helps the caller and passes you the details.",
    status: 'Pay online now. Then we set it up with you, one business at a time. You keep your own number.', cta: 'Buy now', buy: 'https://buy.stripe.com/bJefZj1zla08eQKaMTbII00', job: "I miss calls while I'm working",
    feats: [['Answers missed calls', 'Callers reach an assistant that knows your services, hours and service area.'],
      ['Takes real messages', 'Name, number and what they need. Urgent jobs are flagged first.'],
      ['Books visits', 'It offers your open times and saves the visit as a request for you to confirm.'],
      ['Knows your regulars', 'Import your contacts and known callers are greeted by name.'],
      ['Lets you practice first', 'Talk to your own assistant in the app and hear how it handles a customer.']],
    demo: `<div class="card"><i>Urgent</i><b>Dana, (216) 555-0142</b><p>Walk-in cooler is warm and stock is at risk. Asked for someone today.</p><div class="chips"><span>Call back</span><span>Read the call</span></div></div><div class="card"><b>Visit request, Tuesday 10:00 AM</b><p>Ice machine not filling. New customer, address saved.</p><div class="chips"><span class="on">Confirm</span><span>Cancel</span></div></div>`,
    facts: ['$79 a month includes 200 minutes of answered calls. Extra minutes are 35 cents each.', 'Your phone carrier forwards unanswered calls to the assistant. Nothing is installed on your phone for calls to work.', 'Your business gets its own assistant line.', 'You see messages, bookings and call transcripts in a simple phone app.', 'Text alerts need a carrier registration before they can be switched on. Until then, everything shows in the app.', 'The assistant is AI. Bookings are requests until you confirm them.'] },
  { id: 'setter', name: 'Appointment Setter', page: 'appointment-setter', soon: true, who: 'For insurance agents and agencies',
    short: 'Dials your leads for you and shows who it is while it rings.',
    lead: 'It calls your leads one after another and shows who it is while it rings. You do the talking. If a lead calls back, the assistant answers and books a time.',
    status: "Not on sale yet. Ask to be told when it's ready and you pay nothing now.", cta: "Tell me when it's ready", job: 'I spend my day dialing instead of talking',
    feats: [['Power dialer', 'It dials your list one lead at a time. When a person answers, they are talking to you.'],
      ['Lead card on every call', 'Name, state, notes and their local time, on screen while it rings.'],
      ['One-tap results', 'Appointment set, call back, not interested. Then the next lead dials. Export the list to Excel any time.'],
      ['Do-not-call list', 'People who ask not to be called go on the list and are skipped.'],
      ['Books call-backs', 'When a lead calls you back, they pick a day and time, and you get a short summary.']],
    demo: `<div class="card"><b>Now talking with Robert</b><p>Ohio, 2:14 PM his time. Clicked a benefits card on Facebook.</p><div class="chips"><span class="on">Appointment set</span><span>Call back</span><span>Not interested</span><span>Do not call</span></div></div><div class="card"><b>Booked for Thursday, 3:30 PM</b><p>Wants to go over benefits with his wife on the call.</p></div>`,
    facts: ['With the power dialer, you talk to your leads yourself.', 'No price is shown yet and no payment is taken.', 'Leads are called during the day in their own time zone.', 'You are responsible for your own licensing, calling permissions and company approvals.', 'It does not give quotes or insurance advice.'] },
  { id: 'monster', name: 'Marketplace Car Lister', page: 'marketplace-car-lister', who: 'For car dealerships',
    short: "Facebook Marketplace ads from your car photos. Snap the car, type the miles, and the ad is ready to post.",
    lead: "Take photos, add the mileage, and it fills in the car's details, suggests a price and writes the ad.",
    status: 'Works on iPhone, Android, Windows and Mac.', cta: "Let's set it up", job: 'Listing every car takes too long',
    feats: [['Reads the car from photos', 'Make, model, colors, features, and the VIN or mileage if a photo shows it.'],
      ['Fills in the specs', 'Trim, engine, drive and equipment, from the photos, the VIN or one typed line.'],
      ['Suggests a price', 'It looks at similar cars for sale near you and shows you the links.'],
      ['Writes each ad', 'Tabs for Facebook, Craigslist, Instagram and more, with one-tap copy buttons.'],
      ['Exports your inventory', 'Feed files for sites that take dealer inventory.']],
    demo: `<div class="card"><p>2023 Honda Accord EX-L hybrid, 32k miles, $27,500, white, black leather</p></div><div class="card"><b>2023 Honda Accord EX-L Hybrid</b><p>32,000 miles, white with black leather. $27,500.</p><div class="chips"><span class="on">Copy for Facebook</span><span>Copy for Craigslist</span><span>Instagram</span></div></div>`,
    facts: ['Two plans. One person is $19 a month with no setup fee. A whole dealership, 2 or more people, pays a $499 one-time setup fee plus a monthly total based on how many reps you have.', "It prepares the ad and you post it. Facebook Marketplace and Craigslist don't let outside apps post single cars for you.", 'Photo reading and price lookup use your own AI account, and we help you set it up.', 'If no VIN is visible, it may ask you to confirm the year.', 'Check the details and price before you post. Every field can be edited.', 'Inventory feeds need an account with each listing site.'] },
  { id: 'website', name: 'Website Redesigner', page: 'website-redesigner', service: true, who: 'Upgrade your website right now',
    h1: 'Upgrade your website right now', audience: 'Businesses with a website that could look better', seoTitle: 'Website Redesigner: upgrade your business website | USAPRE',
    seoDesc: 'Send us your website and we redesign it. Good sites get better, bad ones get fixed. No website yet? We build your first one. Ask for a price.',
    short: 'Got a good website? We make it better. Got a bad one? We fix it up so you can be proud to send people there.',
    lead: 'People look you up before they call. Send us your website and we redesign it, so they like what they see.',
    status: 'Every website is different, so send us yours and we give you a price.', cta: 'Talk to us about your website', job: 'My website needs an upgrade',
    feats: [['Your site is already good', 'We keep your logo, your colors and what works. Then we make the first screen hit harder, the buttons clearer and the phone view better.'],
      ['Your site looks bad', 'We rebuild the look from the ground up around your business and your photos. Your phone number, address, services and prices carry over.'],
      ["You don't have a site", 'Tell us what you do and send your photos and logo. We build your first one.'],
      ['Your customers are on their phones', 'We design it for a small screen too, so calling you takes one tap.'],
      ['You see it before anyone else', 'You look over the new version and ask for changes before it goes live.']],
    demo: `<div class="card"><i>Before</i><b>A roofing company's old website</b><p>Tiny words, dozens of menu buttons, and the phone number is hard to find.</p></div><div class="card"><b>After</b><p>Big photos of the work, five clear sections, and a call button that stays on the screen.</p><div class="chips"><span class="on">Looks good</span><span>Change something</span></div></div>`,
    facts: ['There is no set price. It depends on your website and what you want changed.', 'You know the price before you decide.', "We don't make up reviews, awards or numbers. What your site says about you stays true.", 'Small or blurry photos hold a website back. Send the biggest ones you have.', 'Your current website stays up while we work on the new one.'] },
  { id: 'marketing', name: 'Marketing', page: 'marketing', service: true, who: 'For businesses that want more customers',
    short: 'Want to run ads for your business? Tell us what you sell and we help you get it in front of people.',
    lead: "Tell us what you want to promote and who you want to reach. We put together a plan for your ads and go over it with you.",
    status: 'Every business is different, so contact us first and we give you a price for yours.', cta: 'Contact us now', job: 'I want to run ads for my business',
    feats: [['Start with your goal', 'More calls, more bookings, more sales, or getting your name out there.'],
      ['Get a plan', 'What to advertise, who should see it and where it should run.'],
      ['Get a price', 'We tell you what it costs before any work starts.'],
      ['Run your ads', 'Nothing runs until you say yes to it.']],
    demo: `<div class="card"><i>Request</i><b>Ads for a repair shop</b><p>We want more calls from people who live near us.</p></div><div class="card"><b>Your ad plan</b><p>Ready for you to look over</p><div class="chips"><span class="on">Looks good</span><span>Change something</span></div></div>`,
    facts: ['There is no set price. It depends on what you want to run.', 'You know the price and your ad budget before you decide.', "Nobody can promise how many customers an ad will bring, and we don't either."] },
  { id: 'callready', name: 'CallReady', page: 'callready', who: 'For Arabic speakers going for call center jobs',
    short: 'Practice the English interview out loud, with instant feedback.',
    lead: 'A speaking course for call center interviews. You hear the interviewer or the customer, answer out loud, and see what you did well and what you missed.',
    status: 'Pay once and start right away. No subscription.', cta: 'Buy now', buy: 'https://monirmyo.gumroad.com/l/callready', free: 'https://monirmyo.gumroad.com/l/callready-free', job: 'I have a call center interview in English',
    feats: [['25 interview questions', 'Each has a follow-up that pushes back, like a real interviewer.'],
      ['20 customer calls', 'Turn by turn, from friendly to furious.'],
      ['6 levels', 'From phone screening to Team Leader. Every level is open from day one.'],
      ['Pronunciation drills', '24 sound pairs and 46 sentences to hear and repeat.'],
      ['A model answer every time', 'With a short tip in Egyptian Arabic and English.']],
    demoNote: 'CallReady on a phone', demo: `<img src="img/callready.png" width="1280" height="720" alt="CallReady: 6 levels, 25 interview questions with follow-ups, 20 customer calls, for computer and phone" style="border-radius:8px;height:auto">`,
    facts: ['On a computer it is one file that opens in Google Chrome. On a phone it is a private link you add to your home screen.', 'Speaking needs Chrome with internet, and Chrome may send your audio to Google to turn it into text. You can type instead.', "Feedback covers what you said. It doesn't grade your accent or grammar.", 'The recorded voices are AI-generated.', 'It is practice, not a certificate or a job promise.'] },
  { id: 'video', name: 'Video Editing Tool', page: 'video-editing-tool', soon: true, who: 'For businesses and creators who post video',
    short: 'Being built: upload your videos and get them back edited, captioned and ready to post.',
    lead: 'You film it and upload it. The tool is being built to handle the editing, captions and subtitles.',
    status: "Not on sale yet. Ask to be told when it's ready and you pay nothing now.", cta: "Tell me when it's ready", job: 'I film videos but never get them edited',
    feats: [['Upload your video', 'Send the raw clip straight from your phone or computer.'],
      ['Editing', 'Turn raw footage into a clean finished video.'],
      ['Captions and subtitles', 'Words on screen, so people can follow with the sound off.'],
      ['Ready to post', 'Get back a finished video that looks good for your audience.']],
    demoNote: 'How it is planned to work', demo: `<div class="card"><b>1. Upload</b><p>Your raw video</p></div><div class="card"><b>2. Edit and caption</b><p>The tool does this part</p></div><div class="card"><b>3. Download</b><p>Your finished video, ready to post</p></div>`,
    facts: ['This tool is still being built, so details can change.', 'No price has been set and no payment is taken.'] },
];

const price = t => t.soon ? '<span class="price soon">Coming soon</span>' : PRICE[t.id] ? `<div class="cost"><span class="price"><b>${PRICE[t.id][0]}</b>${PRICE[t.id][1]}</span>${PRICE[t.id][2] ? `<span class="fee">${PRICE[t.id][2]}</span>` : ''}</div>` : '<span class="price">Ask for a price</span>';
const href = t => t.buy || `index.html?tool=${t.id}#counter`;
const pageHref = t => `${t.page}.html`;

const SITE = 'https://usapre.com/';
const SOCIAL = ['https://www.facebook.com/profile.php?id=61598060512797', 'https://www.youtube.com/@usaprecom', 'https://www.linkedin.com/company/usaprecom'];   // add Instagram / YouTube here when they exist
const GOOGLE_VERIFY = '';   // Google Search Console verification code, once the owner has one
const ORG = { '@type': 'Organization', '@id': SITE + '#org', name: 'USAPRE', legalName: 'USA Preservation LLC', url: SITE, email: CONTACT_EMAIL, logo: SITE + 'img/icon.svg', sameAs: SOCIAL,
  address: { '@type': 'PostalAddress', streetAddress: '17785 Whitney Road', addressLocality: 'Strongsville', addressRegion: 'OH', postalCode: '44136', addressCountry: 'US' } };
const shell = (title, desc, path, main, image = 'video/voicemail.jpg', ld = null) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="https://usapre.com/${path}">${GOOGLE_VERIFY ? `\n<meta name="google-site-verification" content="${GOOGLE_VERIFY}">` : ''}
<meta property="og:site_name" content="USAPRE"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://usapre.com/${path}"><meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${SITE}${image}">${ld ? `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=swap">
<link rel="stylesheet" href="store.css?v=16">
<script src="stats.js?v=2" defer></script>
</head>
<body>
<header class="sign"><div class="wrap"><a class="logo" href="index.html">USAPRE</a><nav aria-label="Main"><a href="index.html#tools">All tools</a><a href="index.html#buying">How buying works</a><a class="help" href="index.html#counter">Ask for help</a></nav></div></header><div class="awning" aria-hidden="true"></div>
<main>${main}</main>
<footer><div class="wrap"><b>USAPRE</b><a class="mail" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>${tools.map(t => `<a href="${pageHref(t)}">${t.name}</a>`).join('')}<a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of service</a><span>&copy; 2026 USAPRE</span></div></footer>${path ? '' : '<a class="dock" href="#counter">Ask for help</a>'}
</body>
</html>
`;

const pack = t => `<li class="pack t-${t.id}"><div class="top"><h3><a href="${pageHref(t)}">${t.name}</a></h3><span>${t.who}</span></div><div class="bubble">${art[t.id]}</div><div class="body"><p>${t.short}</p><div class="buy">${price(t)}<a class="btn" href="${href(t)}">${t.cta}</a><a class="more" href="${pageHref(t)}">See what it does</a></div></div></li>`;

const shows = [
  { id: 'voicemail', tab: 'A missed call', title: 'A missed call becomes a booked visit', head: 'Incoming call, 6:42 PM',
    steps: [['them', 'Hi, our walk-in cooler stopped getting cold.'], ['us', "Sorry about that. I'm the assistant for the shop. Is there food at risk right now?"], ['them', 'Yes, we open at eleven tomorrow.'], ['us', 'I can request 8:00 AM tomorrow. What name and address should I put down?']],
    out: ['Visit request', 'Tomorrow, 8:00 AM', 'Walk-in cooler not cooling. Food at risk.', 'Waiting for you to confirm'] },
  { id: 'monster', tab: 'A car to list', title: 'One line becomes a finished ad', head: 'New car',
    steps: [['them', '2023 Accord EX-L hybrid, 32k miles, white, black leather'], ['us', 'Found it: 2023 Honda Accord EX-L Hybrid.'], ['us', 'Filled in the engine, drive, interior and features.'], ['them', 'Price it at $27,500']],
    out: ['Ad ready', '2023 Honda Accord EX-L Hybrid', '32,000 miles. White, black leather. $27,500.', 'Copy for Facebook or Craigslist'] },
  { id: 'setter', tab: 'Leads to call', title: 'Your leads, dialed for you', head: 'Robert, Ohio. Picked up.',
    steps: [['them', 'Hello?'], ['us', "Hi Robert, it's Chris. You clicked a card on Facebook about benefits."], ['them', 'Yes, I did.'], ['us', 'What day is good to go over it?'], ['them', 'Thursday, after three.']],
    out: ['Appointment set', 'Thursday, 3:30 PM', 'Clicked a benefits card on Facebook.', 'Saved. The next lead is dialing.'] },
];
const show = (s, i) => `<div class="show t-${s.id}" id="show${i}" role="tabpanel" aria-labelledby="tab${i}"${i ? ' hidden' : ''}><div class="phone"><p class="cap">${s.head}</p>${s.steps.map(([w, x]) => `<p class="say ${w}">${x}</p>`).join('')}</div><div class="result"><h3>${s.title}</h3><div class="ticket"><span>${s.out[0]}</span><b>${s.out[1]}</b><p>${s.out[2]}</p><em>${s.out[3]}</em></div><div class="acts"><a class="btn" href="${pageHref(tools.find(t => t.id === s.id))}">See ${tools.find(t => t.id === s.id).name}</a><button class="btn alt replay" type="button">Play it again</button></div></div></div>`;
const watch = `<section class="band watch" id="watch"><div class="wrap"><div class="wtop"><h2>Watch them work</h2><div class="tabs" role="tablist" aria-label="Examples">${shows.map((s, i) => `<button type="button" role="tab" id="tab${i}" aria-controls="show${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${s.tab}</button>`).join('')}</div></div>${shows.map(show).join('')}<p class="made">Examples with made-up details.</p></div></section>`;

const home = `
<section class="board" id="tools"><div class="wrap">
<div class="head"><h1>The tool store for your business</h1><p>Tools that answer your calls, book your appointments and write your listings. Need a better website or ads? We do those for you.</p></div>
<div class="pick"><b>What do you need fixed?</b><ul>${tools.filter(t => !['callready', 'video'].includes(t.id)).map(t => `<li class="t-${t.id}"><a href="${pageHref(t)}">${t.job}</a></li>`).join('')}</ul></div><ul class="wall">${tools.map(pack).join('\n')}</ul>
</div></section>
${watch}
<section class="band"><div class="wrap find"><div><h2>What do you need fixed?</h2><p>Start with the problem and go straight to the right tool.</p></div>
<ul class="jobs">${tools.map(t => `<li class="t-${t.id}"><a href="${pageHref(t)}">${t.job}<span>${t.name}</span></a></li>`).join('')}</ul></div></section>
<section class="band mist" id="buying"><div class="wrap"><h2>Three ways to buy</h2><div class="ways">
<div><h3>Buy it and start now</h3><p>CallReady</p><ol><li>Pay online at checkout.</li><li>Open your download or your phone link.</li><li>Start using it right away.</li></ol></div>
<div><h3>Have it set up for you</h3><p>Voicemail Assistant (pay online first), Marketplace Car Lister</p><ol><li>Pay online, or tell us which tool you want and what your business does.</li><li>We set it up with your business details.</li><li>You try it first, then start using it.</li></ol></div>
<div><h3>Tell us what you want</h3><p>Website Redesigner, Marketing</p><ol><li>Contact us and tell us exactly what you want.</li><li>We give you a price.</li><li>If you say yes, we get to work.</li></ol></div>
</div></div></section>
<section class="band counter" id="counter"><div class="wrap"><div><h2>Ask at the counter</h2><p>Tell us what you want and a little about your business. We'll reply with the next steps to get you set up.</p></div>
<form id="ask"><label for="tool">Tool<select id="tool">${tools.map(t => `<option value="${t.id}">${t.name}${t.soon ? ' (coming soon)' : ''}</option>`).join('')}<option value="">Not sure yet</option></select></label>
<div id="plans" hidden><fieldset><legend>Pick your plan</legend>
<label class="plan"><input type="radio" name="plan" value="one" checked><span>Just me</span><b>$19 a month</b></label>
<label class="plan"><input type="radio" name="plan" value="team"><span>Whole dealership</span><b>$499 setup</b></label></fieldset>
<div id="reps" hidden><label for="people">How many reps do you have?<input id="people" type="number" inputmode="numeric" min="2" max="200" step="1"></label><p class="teamout" role="status"></p><p class="setupfee" hidden>Plus a $499 one-time setup fee.</p></div></div>
<label for="who">Your name<input id="who" autocomplete="name" required></label>
<label for="mail">Your email<input id="mail" type="email" autocomplete="email" required></label>
<label for="biz">Your business<input id="biz" autocomplete="organization"></label>
<label for="site" id="site-row" hidden>Your website now<input id="site" inputmode="url" autocomplete="url" placeholder="yourbusiness.com, or none yet"></label>
<label for="msg"><span id="ask-what">What do you need it to do?</span><textarea id="msg"></textarea></label>
<button class="btn" type="submit">Send</button><p id="note" role="status">This goes straight to us. We reply to your email.</p></form>
</div></section>
<script>{
const to=${JSON.stringify(CONTACT_EMAIL)},key=${JSON.stringify(FORM_KEY)},$=i=>document.getElementById(i),ask=new URLSearchParams(location.search),q=ask.get('tool');
if(q&&[...$('tool').options].some(o=>o.value===q))$('tool').value=q;
const whole=()=>document.querySelector('[name=plan]:checked').value==='team';
const quote=()=>{if(!whole())return '$19 a month';const n=Number($('people').value);return Number.isInteger(n)&&n>=2&&n<=200?'$'+(n*1330/100).toLocaleString('en-US',{minimumFractionDigits:2}).replace('.00','')+' a month':''};
const asks={website:'What do you want to change?',marketing:'What do you want to promote?'};
const plans=()=>{$('ask-what').textContent=asks[$('tool').value]||'What do you need it to do?';$('plans').hidden=$('tool').value!=='monster';$('site-row').hidden=$('tool').value!=='website';$('reps').hidden=!whole();document.querySelector('.teamout').textContent=quote()||($('people').value?'Type a number from 2 to 200.':'');document.querySelector('.setupfee').hidden=!quote()};
if(ask.get('plan')==='team')document.querySelector('[value=team]').checked=true;
$('tool').addEventListener('change',plans);$('people').addEventListener('input',plans);document.querySelectorAll('[name=plan]').forEach(r=>r.addEventListener('change',plans));plans();
$('ask').addEventListener('submit',async e=>{
  e.preventDefault();
  const t=$('tool').selectedOptions[0].text,car=$('tool').value==='monster';
  if(car&&!quote()){$('people').focus();return}
  const row={access_key:key,subject:'Tool request: '+t,from_name:'usapre.com',email:$('mail').value,Tool:t};
  if(car){row.Plan=whole()?'Whole dealership, '+$('people').value+' reps':'One person';row.Price=quote()+(whole()?', plus $499 one-time setup':'')}
  row.Name=$('who').value;row.Business=$('biz').value||'none given';
  if($('tool').value==='website')row['Website now']=$('site').value||'none given';
  row.Message=$('msg').value||'none given';
  const send=$('ask').querySelector('[type=submit]'),stop=new AbortController(),late=setTimeout(()=>stop.abort(),20000);
  send.disabled=true;$('note').textContent='Sending...';
  try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(row),signal:stop.signal});
    if(!r.ok||!(await r.json()).success)throw 0;
    $('note').textContent='Sent. We will reply to '+row.email+'.';$('msg').value='';
    document.dispatchEvent(new CustomEvent('asked',{detail:$('tool').value||'not_sure'}));
  }catch{$('note').textContent='That did not send. Please try again, or write to '+to+'.'}
  clearTimeout(late);send.disabled=false;
});
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,tabs=[...document.querySelectorAll('[role=tab]')],panels=[...document.querySelectorAll('.show')];
let timer;
const play=p=>{clearInterval(timer);const parts=[...p.querySelectorAll('.say,.ticket')];parts.forEach(e=>e.classList.remove('wait'));if(still)return;parts.forEach(e=>e.classList.add('wait'));let n=0;const next=()=>{parts[n++].classList.remove('wait');if(n===parts.length)clearInterval(timer)};next();timer=setInterval(next,1100)};
const pick=i=>{tabs.forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1;panels[j].hidden=j!==i});play(panels[i])};
tabs.forEach((b,i)=>{b.onclick=()=>pick(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const j=(i+d+tabs.length)%tabs.length;pick(j);tabs[j].focus()}}});
document.querySelectorAll('.replay').forEach((b,i)=>b.onclick=()=>play(panels[i]));
const seen=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){seen.disconnect();play(panels.find(p=>!p.hidden))}},{threshold:.35});seen.observe(document.getElementById('watch'));
const eyes=document.querySelector('.eyes');
if(eyes&&!still)addEventListener('pointermove',e=>{const r=eyes.ownerSVGElement.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/3,d=Math.hypot(x,y)||1,k=Math.min(7,d/20);eyes.setAttribute('transform','translate('+x/d*k+' '+y/d*k+')')},{passive:true});
}</script>`;

const product = t => `
<section class="board t-${t.id}"><div class="wrap prod">
<div class="pack"><div class="top"><h3>${t.name}</h3><span>${t.who}</span></div><div class="bubble">${art[t.id]}</div></div>
<div class="info"><h1>${t.h1 || t.name}</h1><p class="lead">${t.lead}</p>${price(t)}<div class="acts"><a class="btn" href="${href(t)}">${t.cta}</a>${t.free ? `<a class="btn alt" href="${t.free}">Try the free sample</a>` : '<a class="btn alt" href="#video">Watch the video</a>'}</div><p class="stat">${t.status}</p></div>
</div></section>
<section class="band film t-${t.id}" id="video"><div class="wrap"><h2>${t.soon ? 'Watch how it is planned to work' : 'Watch how it works'}</h2>
<div class="screen"><video controls playsinline preload="none" width="1280" height="720" poster="video/${t.id}.jpg?v=3" aria-label="${t.name} example video"><source src="video/${t.id}.mp4?v=3" type="video/mp4"><track kind="captions" src="video/${t.id}.vtt?v=3" srclang="en" label="English"></video><button class="playbtn" type="button" hidden><span>Play video</span></button></div>
<p class="vmsg" role="status"></p><p class="vlink"><a href="video/${t.id}.mp4?v=3">Video not playing? Open it by itself</a></p>
<p>Example with made-up details. The voices are AI.</p></div></section>
<section class="band" id="inside"><div class="wrap two"><div><h2>${t.soon ? 'What it will do' : t.service ? 'How it works' : 'What it does'}</h2><dl class="feat">${t.feats.map(f => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl></div>
<div class="demo"><small>${t.demoNote || 'Example with made-up details'}</small>${t.demo}</div></div></section>
<section class="band mist"><div class="wrap"><h2>${t.soon ? 'Good to know' : 'Good to know before you buy'}</h2><ul class="facts">${t.facts.map(f => `<li>${f}</li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap"><h2>More tools on the wall</h2><div class="others">${tools.filter(o => o !== t).map(o => `<a class="t-${o.id}" href="${pageHref(o)}">${o.name}</a>`).join('')}</div></div></section>
<script src="video.js?v=3" defer></script>`;

const privacy = `<section class="band"><div class="wrap legal"><h1>Privacy policy</h1>
<p>Last updated: December 22, 2026</p>
<p>USAPRE (registered as USA Preservation LLC) sells software tools for businesses, including a phone assistant that uses AI to answer missed calls for local businesses.</p>
<h2>What we collect</h2><p>When you call a business that uses our service, we collect your phone number, what you tell the assistant (such as your name, address and the reason for your call), and a text transcript of the call.</p>
<h2>How we use it</h2><p>We use this information only to pass your message or booking request to the business you called, and to send that business a text message about your call.</p>
<h2>Text messages</h2><p>Text messages are sent only to the business owner about calls to their business. We do not sell or share phone numbers or text message opt-in data with third parties for marketing purposes.</p>
<h2>Asking about a tool</h2><p>If you use the form on this site or email us, we use what you send to reply to you and set the tool up. A form delivery service passes the form to us by email. It keeps a copy for up to three years, and may record your IP address, browser and the page you sent it from.</p>
<h2 id="stats">Visitor statistics and cookies</h2><p>We use Google Analytics to understand how people use this website. It uses cookies and collects your approximate location (such as country, region and city, worked out from your internet connection), your type of device and browser, the site or ad that sent you here, the pages you view and for how long, and the buttons you press. It does not collect your exact GPS location or what you type in our form.</p>
<p>Google processes this information for us. We keep Google's advertising features turned off. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. If you are in Europe, we ask before turning this on.</p>
<p><span id="stats-now" role="status"></span></p><p><button class="btn" type="button" id="stats-switch" hidden>Turn them off</button></p>
<h2>Purchases</h2><p>Online purchases are completed on our checkout provider's site, under that provider's own privacy policy.</p>
<h2>Sharing</h2><p>We do not sell personal information. Information is shared only with the business you called and with the service providers we need to run the phone line, the assistant and this website, including Google for visitor statistics and the service that delivers our form.</p>
<h2>Your choices</h2><p>You can ask the business you called to delete the details from your call.</p></div></section>`;

mkdirSync('img', { recursive: true });
const terms = `<section class="band"><div class="wrap legal"><h1>Terms of service</h1>
<p>Last updated: December 22, 2026</p>
<p>These terms cover the call alert text messages sent by USAPRE (registered as USA Preservation LLC) as part of the Voicemail Assistant.</p>
<h2>What the program is</h2><p>The program is called USAPRE Voicemail Assistant call alerts. Our phone assistant answers calls that a business owner misses. After a call, we text the owner the caller's name, phone number and message, or their booking request. We do not send marketing texts in this program.</p>
<h2>Who gets the texts</h2><p>Only business owners who use the Voicemail Assistant and have agreed to get these texts on the cell number they gave us.</p>
<h2>How often</h2><p>Message frequency varies. It depends on how many calls the assistant answers, usually one text for each caller.</p>
<h2>Cost</h2><p>Message and data rates may apply, depending on your mobile plan.</p>
<h2>How to stop</h2><p>Reply STOP to any of these texts to end them. Reply START to get them again.</p>
<h2>How to get help</h2><p>Reply HELP to any of these texts, or email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
<h2>Delivery</h2><p>Texts can be delayed or not arrive. Wireless carriers are not liable for delayed or undelivered messages.</p>
<h2>Privacy</h2><p>Our <a href="privacy.html">privacy policy</a> explains how we handle information. We do not sell or share phone numbers or text message opt-in data with third parties for marketing purposes.</p></div></section>`;

const optin = `<section class="band"><div class="wrap legal"><h1>How business owners agree to call alert texts</h1>
<p>Last updated: December 22, 2026</p>
<p>USAPRE (registered as USA Preservation LLC) texts business owners about calls our Voicemail Assistant answered for them. Owners agree by phone. We do not text callers or the public, and we do not send marketing texts in this program.</p>
<h2>What we do</h2><p>Before we turn on texts for a business, we speak with the owner by phone, read the script below and ask which cell number to use. We turn texts on only if the owner says yes. If the owner says no, we do not text them.</p>
<h2>The script we read</h2>
<p>"This is USAPRE. When our Voicemail Assistant answers a call you missed, we can text you the caller's name, phone number and message, or their booking request. You'll usually get one text for each caller, so how many you get depends on your calls. Message and data rates may apply. You can reply STOP at any time to end the texts, or HELP for help. Our terms and privacy policy are at usapre.com. Do you agree to get these texts, and what cell number should we send them to?"</p>
<h2>More information</h2><p>Read our <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>, or email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p></div></section>`;

writeFileSync('img/icon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1e5aa8"/><path d="M14 48V18h8l10 15 10-15h8v30h-9V33l-9 13-9-13v15z" fill="#ffe14a"/></svg>');
const HOME_DESC = 'Business tools from USAPRE: a voicemail assistant that answers missed calls, an appointment setter for insurance agents, a Facebook Marketplace car lister, plus websites and marketing.';
writeFileSync('index.html', shell('USAPRE | Business tools: missed-call assistant, appointment setter, car lister', HOME_DESC, '', home, 'video/voicemail.jpg',
  { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebSite', name: 'USAPRE', url: SITE, publisher: { '@id': SITE + '#org' } }] }));
const num = p => (p && p[0] ? p[0].replace(/\D/g, '') : null);
for (const t of tools) {
  const ld = { '@context': 'https://schema.org', '@type': 'Service', name: t.name, description: t.lead || t.short, audience: { '@type': 'Audience', audienceType: t.audience || t.who.replace(/^For /, '') }, provider: ORG, areaServed: 'US', url: SITE + pageHref(t), image: SITE + 'video/' + t.id + '.jpg' };
  if (!t.soon && num(PRICE[t.id])) ld.offers = { '@type': 'Offer', price: num(PRICE[t.id]), priceCurrency: 'USD', url: SITE + pageHref(t), availability: 'https://schema.org/InStock' };
  writeFileSync(pageHref(t), shell(t.seoTitle || `${t.name} ${t.who.replace(/^For /, 'for ')} | USAPRE`, t.seoDesc || `${t.short} ${t.who}.`, pageHref(t), product(t), 'video/' + t.id + '.jpg', ld));
}
const day = new Date().toISOString().slice(0, 10);
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...tools.map(pageHref), 'privacy.html', 'terms.html'].map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
// Old address of the car tool, kept so links already sent out still work.
writeFileSync('website-builder.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Website Redesigner | USAPRE</title><link rel="canonical" href="https://usapre.com/website-redesigner.html"><meta http-equiv="refresh" content="0; url=website-redesigner.html"><p><a href="website-redesigner.html">Website Redesigner</a></p></html>');
writeFileSync('upload-monster.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Marketplace Car Lister | USAPRE</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=marketplace-car-lister.html"><p><a href="marketplace-car-lister.html">Marketplace Car Lister</a></p></html>');
writeFileSync('privacy.html', shell('Privacy policy | USAPRE', 'How USAPRE handles information.', 'privacy.html', privacy));
writeFileSync('terms.html', shell('Terms of service | USAPRE', 'Terms for USAPRE call alert text messages.', 'terms.html', terms));
writeFileSync('text-alerts.html', shell('Call alert text consent | USAPRE', 'How business owners agree to USAPRE call alert texts.', 'text-alerts.html', optin));

const open = [!CONTACT_EMAIL && 'contact address', ...tools.filter(t => !t.soon && !PRICE[t.id]).map(t => `price for ${t.name}`), !FORM_KEY && 'form key'].filter(Boolean);
console.log(open.length ? `Built. Still open: ${open.join(', ')}` : 'Built. Ready.');
if (process.argv.includes('--release') && !(CONTACT_EMAIL && FORM_KEY)) process.exit(1);
