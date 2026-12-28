// Builds the store pages. Edit the settings below, then run:  node build.mjs
// "node build.mjs --release" fails while the contact address is missing.
import { guides } from './guides.mjs';
import { SETUP, TRIAL, TRIAL_CHECKOUT } from './deal.mjs';
import * as studio from './creative.mjs';
import { samples } from './calls/samples.mjs';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';

const CONTACT_EMAIL = 'support@usapre.com';   // where "Get it set up" requests go
const FORM_KEY = 'a52c77fd-1d8d-43bd-b6a0-152c8e2ed6d3';   // public key of the form delivery service (sends the store form to CONTACT_EMAIL)
const PRICE = {             // shown on the yellow sticker; '' = "Ask for a price"
  voicemail: ['$79', '/month', SETUP.html, SETUP.text],
  setter: ['$99', '/month per agent', '+ $499 one-time setup'],
  monster: ['$19', '/month per person', ''],
  video: ['From ' + studio.START, '/month', ''],   // from creative-prices.json
};

const shadow = (y, r = 84) => `<ellipse cx="120" cy="${y}" rx="${r}" ry="8" fill="#b9c9e0"/>`;
const svg = (label, inner) => `<svg viewBox="0 0 240 170" role="img" aria-label="${label}">${inner}</svg>`;
const art = {
  voicemail: svg('Desk phone with a message light', `${shadow(150, 88)}<path d="M48 78h144l14 58a10 10 0 0 1-10 12H44a10 10 0 0 1-10-12z" fill="#d93a25"/><path d="M192 78l14 58a10 10 0 0 1-10 12h-30l-8-70z" fill="#b22c1a"/><path d="M36 62c0-30 168-30 168 0v12a8 8 0 0 1-8 8h-32a8 8 0 0 1-8-8v-6c-20-5-52-5-72 0v6a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8z" fill="#10192b"/><path d="M44 56c14-17 138-17 152 0" fill="none" stroke="#4b5b7a" stroke-width="4" stroke-linecap="round"/><g fill="#fff">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${84 + c * 26 + (c - 1) * r * 2}" y="${92 + r * 17}" width="20" height="12" rx="3"/>`).join('')).join('')}</g><circle cx="186" cy="26" r="20" fill="#ffe14a"/><path d="M177 18h18v12h-10l-5 6v-6h-3z" fill="#10192b"/>`),
  setter: svg('Calendar with a booked appointment', `${shadow(154)}<rect x="46" y="28" width="148" height="122" rx="10" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M46 62V38a10 10 0 0 1 10-10h128a10 10 0 0 1 10 10v24z" fill="#127a50"/><g fill="#10192b"><rect x="76" y="16" width="9" height="26" rx="4.5"/><rect x="155" y="16" width="9" height="26" rx="4.5"/></g><g fill="#d5e0ef">${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${63 + c * 30}" y="${72 + r * 24}" width="24" height="17" rx="3"/>`).join('')).join('')}</g><rect x="117" y="91" width="36" height="27" rx="5" fill="#ffe14a" stroke="#10192b" stroke-width="3"/><path d="M127 104l6 6 11-12" fill="none" stroke="#10192b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
  monster: svg('Orange monster with a car in its mouth', `${shadow(156, 86)}<path d="M66 40L54 12l30 14zM174 40l12-28-30 14z" fill="#10192b"/><path d="M52 154V76c0-82 136-82 136 0v78l-17-11-17 11-17-11-17 11-17-11-17 11-17-11z" fill="#f5922a"/><path d="M160 27c18 10 28 27 28 49v78l-17-11-11 7z" fill="#d97714"/><g fill="#fff"><circle cx="97" cy="54" r="17"/><circle cx="143" cy="54" r="17"/></g><g class="eyes" fill="#10192b"><circle cx="98" cy="56" r="8"/><circle cx="142" cy="56" r="8"/></g><path d="M66 82h108v22c0 34-108 34-108 0z" fill="#10192b"/><path d="M72 82h12l-6 11zM156 82h12l-6 11z" fill="#fff"/><path d="M80 115v-6c1-7 6-9 13-10l10-11h30l13 11c10 1 14 3 14 10v6z" fill="#fff"/><path d="M99 99l7-7h10v7zM120 92h11l8 7h-19z" fill="#1e5aa8"/><g fill="#10192b" stroke="#fff" stroke-width="3"><circle cx="99" cy="115" r="7"/><circle cx="142" cy="115" r="7"/></g>`),
  video: svg('Film clapperboard with a captioned video', `${shadow(156)}<rect x="44" y="58" width="152" height="94" rx="9" fill="#10192b"/><path d="M42 54l7-25a6 6 0 0 1 7-4l134 8-4 23z" fill="#10192b"/><path d="M62 27l-12 27h22l12-25zM106 30l-12 24h22l12-23zM150 33l-12 22h22l11-21z" fill="#fff"/><rect x="54" y="68" width="132" height="74" rx="5" fill="#7a2f8f"/><path d="M110 78l26 15-26 15z" fill="#ffe14a"/><rect x="74" y="118" width="92" height="16" rx="4" fill="#fff"/><path d="M82 126h26M114 126h16M136 126h22" stroke="#10192b" stroke-width="5" stroke-linecap="round"/>`),
  website: svg('Web page under construction with a crane hook', `${shadow(154, 88)}<rect x="40" y="40" width="160" height="110" rx="9" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M40 62V49a9 9 0 0 1 9-9h142a9 9 0 0 1 9 9v13z" fill="#0b7285"/><g fill="#fff"><circle cx="53" cy="51" r="4"/><circle cx="66" cy="51" r="4"/><circle cx="79" cy="51" r="4"/></g><rect x="52" y="72" width="62" height="10" rx="3" fill="#10192b"/><g fill="#d5e0ef"><rect x="52" y="90" width="56" height="7" rx="3"/><rect x="52" y="102" width="46" height="7" rx="3"/></g><rect x="52" y="118" width="40" height="18" rx="4" fill="#d93a25"/><rect x="126" y="104" width="62" height="34" rx="5" fill="none" stroke="#8fa2bd" stroke-width="3" stroke-dasharray="7 6"/><path d="M157 4v34" stroke="#10192b" stroke-width="4"/><path d="M157 38l-25 22M157 38l25 22" stroke="#10192b" stroke-width="3"/><rect x="126" y="60" width="62" height="34" rx="5" fill="#ffe14a" stroke="#10192b" stroke-width="3"/><path d="M136 86l12-13 9 8 7-6 13 11z" fill="#10192b"/>`),
  marketing: svg('Megaphone announcing an ad', `${shadow(156, 82)}<path d="M84 104l12 42a7 7 0 0 0 7 5h11a7 7 0 0 0 7-9l-11-36z" fill="#10192b"/><path d="M66 60h34v52H66a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18z" fill="#fff" stroke="#10192b" stroke-width="4"/><path d="M98 58l66-34v122l-66-34z" fill="#b02a6b"/><path d="M98 92l66 12v42l-66-34z" fill="#8a1f53"/><rect x="158" y="16" width="14" height="138" rx="7" fill="#10192b"/><path d="M184 58l18-13M188 85h24M184 112l18 13" stroke="#ffe14a" stroke-width="9" stroke-linecap="round"/><path d="M60 78v16" stroke="#8fa2bd" stroke-width="5" stroke-linecap="round"/>`),
};

const tools = [
  { id: 'voicemail', name: 'Voicemail Assistant', page: 'voicemail-assistant', seoTitle: 'Missed Call Answering Service for Small Business | USAPRE', seoDesc: `Voicemail Assistant answers the calls your business misses, takes the message and books the visit. Keep your number. Try it free for ${TRIAL.days} days.`, who: 'For trades, repair shops and local service businesses',
    short: 'Answers the calls you miss, takes the message and books the visit.',
    lead: "When you can't pick up, an assistant answers for your business, helps the caller and passes you the details.",
    status: 'We set it up with you, one business at a time. You keep your own number.', cta: 'Start my free trial', trial: 'free-trial.html', buy: 'https://buy.stripe.com/bJefZj1zla08eQKaMTbII00', job: "I miss calls while I'm working",
    feats: [['Answers missed calls', 'Callers reach an assistant that knows your services, hours and service area.'],
      ['Takes real messages', 'Name, number and what they need. Urgent jobs are flagged first.'],
      ['Books visits', 'It offers your open times and saves the visit and sends you the details.'],
      ['Knows your regulars', 'It remembers people who have called before and greets them by name.'],
      ['Changes with a phone call', 'Call our AI technician to change your hours or greeting. It makes the change, tests it and lets you hear it while you are on the line.']],
    demo: `<div class="card"><i>Urgent</i><b>Dana, (216) 555-0142</b><p>Walk-in cooler is warm and stock is at risk. Asked for someone today.</p><div class="chips"><span>Call back</span><span>Read the call</span></div></div><div class="card"><b>Visit request, Tuesday 10:00 AM</b><p>Ice machine not filling. New customer, address saved.</p><div class="chips"><span class="on">Call back</span><span>Read the call</span></div></div>`,
    facts: [`The free trial is ${TRIAL.days} days and up to ${TRIAL.minutes} minutes of answered calls. It starts when you finish checkout. Cancel before it ends and you pay nothing.`, '$79 a month includes 200 minutes of answered calls. Extra minutes are 35 cents each.', 'Your phone carrier forwards unanswered calls to the assistant. Nothing is installed on your phone for calls to work.', 'Your business gets its own assistant line.', 'You get an email alert when a caller leaves a message or books a visit. Your messages and call transcripts are kept in a simple phone app.', 'Text alerts need a carrier registration before they can be switched on. Until then, alerts come by email.', 'The assistant is AI. If a booked time does not work for you, call the customer back to change it.'] },
  { id: 'setter', name: 'Appointment Setter', page: 'appointment-setter', soon: true, seoTitle: 'Power Dialer for Insurance Agents, Coming Soon | USAPRE', seoDesc: 'Appointment Setter dials your insurance leads one after another and shows who it is while it rings. Coming soon. Ask us to tell you when it is ready.', who: 'For insurance agents and agencies',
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
  { id: 'monster', name: 'Marketplace Car Lister', page: 'marketplace-car-lister', seoTitle: 'Facebook Marketplace Car Listing Tool for Dealers | USAPRE', seoDesc: 'Marketplace Car Lister writes your Facebook Marketplace and Craigslist car ads from photos. $19 a month for one person, plans for whole dealerships.', who: 'For car dealerships',
    short: "Facebook Marketplace ads from your car photos. Snap the car, type the miles and your price, and the ad is ready to post.",
    lead: "Take photos, type the mileage and your price, and it fills in the car's details and writes the ad.",
    status: 'Works on iPhone, Android, Windows and Mac.', cta: "Let's set it up", job: 'Listing every car takes too long',
    feats: [['Reads the car from photos', 'Make, model, colors, features, and the VIN or mileage if a photo shows it.'],
      ['Fills in the specs', 'Trim, engine, drive and equipment, from the photos, the VIN or one typed line.'],
      ['Uses your price', 'You type the mileage and what you want for the car. The ad uses your number.'],
      ['Writes each ad', 'Tabs for Facebook, Craigslist, Instagram and more, with one-tap copy buttons.'],
      ['Exports your inventory', 'Feed files for sites that take dealer inventory.']],
    demo: `<div class="card"><p>2023 Honda Accord EX-L hybrid, 32k miles, $27,500, white, black leather</p></div><div class="card"><b>2023 Honda Accord EX-L Hybrid</b><p>32,000 miles, white with black leather. $27,500.</p><div class="chips"><span class="on">Copy for Facebook</span><span>Copy for Craigslist</span><span>Instagram</span></div></div>`,
    facts: ['Two plans. One person is $19 a month with no setup fee. A whole dealership, 2 or more people, pays a $499 one-time setup fee plus a monthly total based on how many reps you have. The $499 setup covers one dealership location. Each extra location has its own setup fee.', "It prepares the ad and you post it. Facebook Marketplace and Craigslist don't let outside apps post single cars for you.", 'Photo reading uses your own AI account, and we help you set it up.', 'If no VIN is visible, it may ask you to confirm the year.', 'Check the details and price before you post. Every field can be edited.', 'Inventory feeds need an account with each listing site.'] },
  { id: 'website', name: 'Website Redesigner', page: 'website-redesigner', service: true, who: 'Upgrade your website right now',
    h1: 'Upgrade your website right now', audience: 'Businesses with a website that could look better', seoTitle: 'Website Redesign Service for Small Business | USAPRE',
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
  { id: 'marketing', name: 'Marketing', page: 'marketing', service: true, seoTitle: 'Advertising Help for Small Business | USAPRE Marketing', seoDesc: 'Want more calls or bookings? We plan ads for your business, tell you the price first and run nothing until you say yes.', who: 'For businesses that want more customers',
    short: 'Want to run ads for your business? Tell us what you sell and we help you get it in front of people.',
    lead: "Tell us what you want to promote and who you want to reach. We put together a plan for your ads and go over it with you.",
    status: 'Every business is different, so contact us first and we give you a price for yours.', cta: 'Contact us now', job: 'I want to run ads for my business',
    feats: [['Start with your goal', 'More calls, more bookings, more sales, or getting your name out there.'],
      ['Get a plan', 'What to advertise, who should see it and where it should run.'],
      ['Get a price', 'We tell you what it costs before any work starts.'],
      ['Run your ads', 'Nothing runs until you say yes to it.']],
    demo: `<div class="card"><i>Request</i><b>Ads for a repair shop</b><p>We want more calls from people who live near us.</p></div><div class="card"><b>Your ad plan</b><p>Ready for you to look over</p><div class="chips"><span class="on">Looks good</span><span>Change something</span></div></div>`,
    facts: ['There is no set price. It depends on what you want to run.', 'You know the price and your ad budget before you decide.', "Nobody can promise how many customers an ad will bring, and we don't either."] },

  studio.TOOL,
];

const FREE = `${TRIAL.days} days free.`;
const price = t => t.soon ? '<span class="price soon">Coming soon</span>' : PRICE[t.id] ? `<div class="cost">${t.trial ? `<b class="free">${FREE}</b>` : ''}<span class="price">${t.trial ? 'Then ' : ''}<b>${PRICE[t.id][0]}</b>${PRICE[t.id][1]}</span>${PRICE[t.id][2] ? `<span class="fee">${PRICE[t.id][2]}</span>` : ''}</div>` : '<span class="price">Ask for a price</span>';
const PIC = { voicemail: 'Voicemail Assistant answering a call on a phone', monster: 'A white car in front of a phone showing its finished ad', website: 'A redesigned roofing website on a laptop', marketing: 'An ad for a local business on a standing screen', setter: 'A calendar and a phone showing a booked appointment', video: 'A business video being cut and captioned on a monitor' };
const CANCEL = ['How do I cancel?', `Email ${CONTACT_EMAIL} before your next monthly charge. There is no cancellation fee, and it keeps working until the end of the month you paid for.`];
const TRY = `You get ${TRIAL.days} days free, with up to ${TRIAL.minutes} minutes of answered calls. The days start when you finish checkout, and we set it up with you. Cancel before the ${TRIAL.days} days are up and you pay nothing. If you keep it, you pay the setup fee and the first month when the free days end.`;
const FAQ = {
  voicemail: [['What does the Voicemail Assistant do?', 'It answers calls your business misses, talks with the caller, takes the message and books a visit. You get an alert with the details, and your messages and call transcripts are kept in a phone app.'],
    ['How does the free trial work?', TRY],
    ['How much does it cost?', `Nothing for the first ${TRIAL.days} days. After that it is $79 a month plus a ${SETUP.say}. The month includes 200 minutes of answered calls, and extra minutes are 35 cents each. You keep the setup price shown at checkout on the day you start.`],
    ['Do I keep my own phone number?', 'Yes. Your phone carrier forwards the calls you do not answer to your assistant. Your customers call the same number as always.'],
    ['How do I change my hours or greeting?', 'Call our AI technician from the cell phone we have on file and enter your PIN. Tell it what you want changed, such as your hours, greeting, services or common answers. It makes the change, tests it and lets you hear your assistant answer before you hang up. If a change does not pass the test, your old setting goes back.'], CANCEL],
  monster: [['What does Marketplace Car Lister do?', 'It turns photos of a car into a ready-to-post ad. You type the mileage and your price, it fills in the details from the photos, and it writes the ad for Facebook Marketplace, Craigslist, Instagram and more.'],
    ['How much does it cost?', '$19 a month for one person, with no setup fee. A dealership with 2 or more people pays a $499 one-time setup fee plus a monthly total based on how many reps it has. The $499 setup covers one dealership location. Each extra location has its own setup fee.'],
    ['Does it post the ad for me?', 'It prepares the ad and you post it with copy buttons. Facebook Marketplace and Craigslist do not let outside apps post single cars for you.'], CANCEL],
  website: [['What if my website is already good?', 'We keep your logo, your colors and what works, then make the first screen stronger, the buttons clearer and the phone view better.'],
    ['What if I do not have a website?', 'Tell us what your business does and send your photos and logo. We build your first one.'],
    ['How much does a redesign cost?', 'It depends on your website and what you want changed. We give you a price in writing first, and nothing starts until you say yes.'],
    ['Does my website go down during the work?', 'No. Your current website stays up while we work on the new one, and you look it over before it goes live.']],
  marketing: [['What does USAPRE do for my marketing?', 'We put together an ad plan for your business: what to advertise, who should see it and where it should run. Nothing runs until you say yes to it.'],
    ['How much does it cost?', 'It depends on what you want to run. You know our price and your ad budget before you decide.'],
    ['Do you promise results?', 'No. Nobody can promise how many customers an ad will bring, and we do not either.']],
  setter: [['What will Appointment Setter do?', 'It dials your list one lead at a time and shows who it is while it rings. You do the talking. If a lead calls back, the assistant answers and books a time.'],
    ['Can I buy it now?', 'Not yet. Ask us to tell you when it is ready, and you pay nothing now.'],
    ['Who is it for?', 'Insurance agents and agencies. You are responsible for your own licensing, calling permissions and company approvals.']],
  video: studio.FAQ,
  home: [['What is USAPRE?', 'USAPRE makes tools for American businesses and is based in Strongsville, Ohio. Voicemail Assistant answers missed calls and Marketplace Car Lister writes car ads. Creative Studio turns videos you already have into new ones. We also redesign websites and help with marketing.'],
    ['Can I try the Voicemail Assistant for free?', `Yes. ${TRY}`],
    ['How much do the tools cost?', `Voicemail Assistant is free for ${TRIAL.days} days, then $79 a month plus a ${SETUP.say}. Marketplace Car Lister is $19 a month for one person. ${studio.homeFaq} Websites and marketing are priced for each business before any work starts.`],
    ['Can the Voicemail Assistant use my phone number?', 'Yes. You keep your own number. Your phone carrier forwards the calls you do not answer to your assistant.'],
    CANCEL, ['How do I reach USAPRE?', `Use the contact form on usapre.com or email ${CONTACT_EMAIL}. We reply by email.`]] };
const qa = id => FAQ[id].map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a.replace(CONTACT_EMAIL, `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`)}</p></details>`).join('');
const qaData = id => ({ '@type': 'FAQPage', mainEntity: FAQ[id].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const TERMS_NOTE = { voicemail: 'Cancel before the ' + TRIAL.days + ' days are up and you pay nothing. <a href="terms.html#trial">Free trial terms</a>. Rather start on the paid plan now? <a href="https://buy.stripe.com/bJefZj1zla08eQKaMTbII00" target="_blank" rel="noopener">Buy it online</a>. It renews at $79 a month until you cancel. The setup fee is non-refundable. <a href="terms.html#paying">Terms and refunds</a>' };
const href = t => t.trial || t.buy || `contact.html?tool=${t.id}#counter`;
const pageHref = t => `${t.page}.html`;

const SITE = 'https://usapre.com/';
const SOCIAL = ['https://www.facebook.com/profile.php?id=61598185731571', 'https://www.youtube.com/@usaprecom', 'https://www.linkedin.com/company/usaprecom'];   // add Instagram / YouTube here when they exist
const GOOGLE_VERIFY = '';   // Google Search Console verification code, once the owner has one
const ORG = { '@type': 'Organization', '@id': SITE + '#org', name: 'USAPRE', legalName: 'USA Preservation LLC', url: SITE, email: CONTACT_EMAIL, logo: SITE + 'img/logo.png', description: 'USAPRE makes tools for American businesses that answer missed calls and write car listings, makes new marketing videos from footage a business already has, redesigns websites and runs marketing. Based in Strongsville, Ohio.', areaServed: 'US', sameAs: SOCIAL,
  address: { '@type': 'PostalAddress', streetAddress: '17785 Whitney Road', addressLocality: 'Strongsville', addressRegion: 'OH', postalCode: '44136', addressCountry: 'US' } };
// Chat apps show the picture on the very first share only when the page tells them its size.
const SHARE_ALT = { 'img/usapre-share.jpg': 'USAPRE logo, tools that work while you work: a laptop, phones, screens and a car' };
const pictureSize = file => { const b = readFileSync(file); let i = 2; while (i < b.length && !(b[i + 1] >= 0xc0 && b[i + 1] <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(b[i + 1]))) i += 2 + b.readUInt16BE(i + 2);
  return `<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="${b.readUInt16BE(i + 7)}"><meta property="og:image:height" content="${b.readUInt16BE(i + 5)}">${SHARE_ALT[file] ? `<meta property="og:image:alt" content="${SHARE_ALT[file]}">` : ''}`; };

const shell = (title, desc, path, main, image = 'video/voicemail.jpg', ld = null) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="https://usapre.com/${path}">${GOOGLE_VERIFY ? `\n<meta name="google-site-verification" content="${GOOGLE_VERIFY}">` : ''}
<meta property="og:site_name" content="USAPRE"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://usapre.com/${path}"><meta property="og:image" content="${SITE}${image}">${pictureSize(image)}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${desc}"><meta name="twitter:image" content="${SITE}${image}">${ld ? `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
<link rel="icon" href="/favicon.ico?u=2" sizes="48x48"><link rel="icon" href="/img/striped-u-96.png?u=2" sizes="96x96" type="image/png"><link rel="icon" href="/img/striped-u-192.png?u=2" sizes="192x192" type="image/png"><link rel="icon" href="/img/striped-u.svg?u=2" sizes="any" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/striped-u-180.png?u=2"><link rel="manifest" href="/site.webmanifest"><meta name="theme-color" content="#0f3d2e">
<link rel="preload" href="fonts/red-hat-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="store.css?v=27">
<script src="stats.js?v=6" defer></script>
</head>
<body>
<header class="sign"><div class="wrap"><a class="logo" href="index.html"><img class="u" src="img/usapre-u.svg?v=3" alt="" width="84" height="84"><img class="n" src="img/usapre-name.svg" alt="USAPRE" width="542" height="100"></a><nav aria-label="Main"><a href="index.html">All tools</a><a href="contact.html#buying">How buying works</a><a class="login" href="https://account.usapre.com/#login">Log in</a><a class="help" href="contact.html#counter">Talk to us</a></nav></div></header>
<main>${main}</main>
<footer><div class="wrap"><b>USAPRE</b><a class="mail" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>${tools.map(t => `<a href="${pageHref(t)}">${t.name}</a>`).join('')}<a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of service</a><span>&copy; 2026 USAPRE</span></div></footer>
</body>
</html>
`;

const pack = t => `<li class="pack t-${t.id}"><div class="top"><h3><a href="${pageHref(t)}">${t.name}</a></h3><span>${t.who}</span></div><div class="bubble">${art[t.id]}</div><div class="body"><p>${t.short}</p><div class="buy">${price(t)}<a class="btn" href="${href(t)}">${t.cta}</a><a class="more" href="${pageHref(t)}">See what it does</a></div></div></li>`;

// The contact page: the form, then how buying works.
const contact = `
<section class="band counter" id="counter"><div class="wrap"><div><h1>Contact us</h1><p>Tell us what you want and a little about your business. We'll reply with the next steps to get you set up.</p></div>
<form id="ask"><label for="tool">Tool<select id="tool">${tools.map(t => `<option value="${t.id}">${t.name}${t.soon ? ' (coming soon)' : ''}</option>`).join('')}<option value="">Not sure yet</option></select></label>
<div id="plans" hidden><fieldset><legend>Pick your plan</legend>
<label class="plan"><input type="radio" name="plan" value="one" checked><span>Just me</span><b>$19 a month</b></label>
<label class="plan"><input type="radio" name="plan" value="team"><span>Whole dealership</span><b>$499 setup</b></label></fieldset>
<div id="reps" hidden><label for="people">How many reps do you have?<input id="people" type="number" inputmode="numeric" min="2" max="200" step="1"></label><p class="teamout" role="status"></p><p class="setupfee" hidden>Plus a $499 one-time setup fee. It covers one dealership location. Each extra location has its own setup fee.</p></div></div>
<label for="who">Your name<input id="who" autocomplete="name" required></label>
<label for="mail">Your email<input id="mail" type="email" autocomplete="email" required></label>
<label for="biz">Your business<input id="biz" autocomplete="organization"></label>
<label for="site" id="site-row" hidden>Your website now<input id="site" inputmode="url" autocomplete="url" placeholder="yourbusiness.com, or none yet"></label>
${studio.formFields}
<label for="msg"><span id="ask-what">What do you need it to do?</span><textarea id="msg"></textarea></label>
<button class="btn" type="submit">Send</button><p id="note" role="status">This goes straight to us. We reply to your email.</p></form>
</div></section>
<script>{
const to=${JSON.stringify(CONTACT_EMAIL)},key=${JSON.stringify(FORM_KEY)},$=i=>document.getElementById(i),ask=new URLSearchParams(location.search),q=ask.get('tool');
if(q&&[...$('tool').options].some(o=>o.value===q))$('tool').value=q;
const whole=()=>document.querySelector('[name=plan]:checked').value==='team';
const quote=()=>{if(!whole())return '$19 a month';const n=Number($('people').value);return Number.isInteger(n)&&n>=2&&n<=200?'$'+(n*1330/100).toLocaleString('en-US',{minimumFractionDigits:2}).replace('.00','')+' a month':''};
const vid=()=>$('tool').value==='video';
const asks={website:'What do you want to change?',marketing:'What do you want to promote?',video:'What do you want your videos to do?'};
const plans=()=>{$('ask-what').textContent=asks[$('tool').value]||'What do you need it to do?';$('plans').hidden=$('tool').value!=='monster';$('site-row').hidden=$('tool').value!=='website';$('studio-row').hidden=!vid();$('own').required=vid();$('reps').hidden=!whole();document.querySelector('.teamout').textContent=quote()||($('people').value?'Type a number from 2 to 200.':'');document.querySelector('.setupfee').hidden=!quote()};
if([...$('pick').options].some(o=>o.value===ask.get('pick')))$('pick').value=ask.get('pick');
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
  if(vid()){row.Package=$('pick').selectedOptions[0].text;row['Their videos']=$('social').value||'none given';row['Owns the footage']=$('own').checked?'yes, confirmed':'no'}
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
}</script>
<section class="band mist" id="buying"><div class="wrap"><h2>How buying works</h2><div class="ways">
<div><h3>Have it set up for you</h3><p>Voicemail Assistant (${TRIAL.days} days free), Marketplace Car Lister</p><ol><li>Start your free trial, or tell us which tool you want and what your business does.</li><li>We set it up with your business details.</li><li>You try it first, then decide.</li></ol></div>
<div><h3>Tell us what you want</h3><p>Website Redesigner, Marketing</p><ol><li>Contact us and tell us exactly what you want.</li><li>We give you a price.</li><li>If you say yes, we get to work.</li></ol></div>
<div><h3>Pick a package</h3><p>Creative Studio</p><ol><li>Choose <a href="${studio.PAGE}#packages">how many videos</a> you need and show us your footage.</li><li>We check that we can use it and send you a payment link.</li><li>You pick the ideas and approve the videos.</li></ol></div>
</div></div></section>`;

// The free trial page: who they are, then we set it up with them.
const trial = `
<section class="band counter" id="counter"><div class="wrap"><div><h1>Try it free for ${TRIAL.days} days.</h1><p>Voicemail Assistant answers the calls you miss, takes the message and books the visit.</p>
<ol class="next"><li><b>Start your trial</b>Fill this in and finish at checkout. Your ${TRIAL.days} days start then, with up to ${TRIAL.minutes} minutes of calls.</li><li><b>We set it up with you</b>Your services, your hours, your own number.</li><li><b>You talk to it first</b>Hear how it handles a customer before they do.</li><li><b>Keep it or don't</b>Cancel before the ${TRIAL.days} days are up and you pay nothing. Keep it and it's $79 a month ${SETUP.html}</li></ol></div>
<form id="ask"><div class="pair"><label for="first">First name<input id="first" autocomplete="given-name" required></label><label for="last">Last name<input id="last" autocomplete="family-name" required></label></div>
<label for="biz">Business name<input id="biz" autocomplete="organization" required></label>
<label for="tel">Phone your customers call<input id="tel" type="tel" autocomplete="tel" required></label>
<label for="mail">Your email<input id="mail" type="email" autocomplete="email" required></label>
<button class="btn" type="submit">Start my free trial</button><p id="note" role="status">Next is checkout, then we call or email you to set it up. By starting, you agree to our <a href="terms.html#trial">terms</a>.</p></form>
</div></section>
<script>{
const to=${JSON.stringify(CONTACT_EMAIL)},$=i=>document.getElementById(i),f=$('ask'),v=i=>$(i).value.trim();
// The same code goes in our email and on the checkout, so we can match the two. Nothing personal goes in the address.
const code='trial-'+[...crypto.getRandomValues(new Uint8Array(6))].map(n=>n.toString(16).padStart(2,'0')).join(''),pay=${JSON.stringify(TRIAL_CHECKOUT)}+'?client_reference_id='+code;
$('tel').addEventListener('input',()=>$('tel').setCustomValidity(''));
f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(v('tel').replace(/\\D/g,'').length<10){$('tel').setCustomValidity('Type the whole number, with the area code.');$('tel').reportValidity();return}
  const row={access_key:${JSON.stringify(FORM_KEY)},subject:'Free trial: '+v('biz'),from_name:'usapre.com',email:v('mail'),Tool:'Voicemail Assistant, ${TRIAL.days}-day free trial','First name':v('first'),'Last name':v('last'),Business:v('biz'),Phone:v('tel'),'Checkout code':code};
  const send=f.querySelector('[type=submit]'),stop=new AbortController(),late=setTimeout(()=>stop.abort(),20000);
  send.disabled=true;$('note').textContent='Sending...';
  try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(row),signal:stop.signal});
    if(!r.ok||!(await r.json()).success)throw 0;
    document.dispatchEvent(new CustomEvent('asked',{detail:'voicemail_trial'}));
    const h=document.createElement('h2'),p=document.createElement('p'),a=document.createElement('a');h.textContent='Almost done, '+v('first')+'.';h.tabIndex=-1;
    p.textContent='Taking you to checkout to start your ${TRIAL.days} free days...';a.className='btn';a.href=pay;a.textContent='Go to checkout';
    f.replaceChildren(h,p,a);h.focus();setTimeout(()=>{location.href=pay},700);
  }catch{$('note').textContent='That did not send. Please try again, or write to '+to+'.';send.disabled=false}
  clearTimeout(late);
});
}</script>`;

const product = t => `
<section class="board t-${t.id}"><div class="wrap prod">
<div class="info"><h1>${t.h1 || t.name}</h1><p class="who">${t.h1 ? t.name : t.who}</p><p class="lead">${t.lead}</p>${price(t)}<div class="acts"><a class="btn" href="${href(t)}">${t.cta}</a>${t.free ? `<a class="btn alt" href="${t.free}">Try the free sample</a>` : '<a class="btn alt" href="#video">Watch the video</a>'}</div>${TERMS_NOTE[t.id] ? `<p class="stat fine">${TERMS_NOTE[t.id]}</p>` : ''}<p class="stat">${t.status}</p></div>
<div class="shot"><img src="img/tools/${t.id}.jpg" srcset="img/tools/${t.id}-600.webp 600w, img/tools/${t.id}-1200.webp 1200w" sizes="(max-width:800px) 100vw, 50vw" width="1200" height="1248" alt="${PIC[t.id]}" fetchpriority="high"></div>
</div></section>
<section class="band film t-${t.id}" id="video"><div class="wrap"><h2>${t.soon ? 'Watch how it is planned to work' : 'Watch how it works'}</h2>
<div class="screen"><video controls playsinline preload="none" width="1280" height="720" poster="video/${t.id}.jpg?v=7" aria-label="${t.name} example video"><source src="video/${t.id}.mp4?v=7" type="video/mp4"><track kind="captions" src="video/${t.id}.vtt?v=7" srclang="en" label="English"></video><button class="playbtn" type="button" hidden><span>Play video</span></button></div>
<p class="vmsg" role="status"></p><p class="vlink"><a href="video/${t.id}.mp4?v=7">Video not playing? Open it by itself</a></p>
<p>Example with made-up details.</p></div></section>
<section class="band t-${t.id}" id="inside"><div class="wrap two"><div><h2>${t.soon ? 'What it will do' : t.service ? 'How it works' : 'What it does'}</h2><dl class="feat">${t.feats.map(f => `<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')}</dl></div>
<div class="demo"><small>${t.demoNote || 'Example with made-up details'}</small>${t.demo}</div></div></section>
<section class="band mist"><div class="wrap"><h2>${t.soon ? 'Good to know' : 'Good to know before you buy'}</h2><ul class="facts">${t.facts.map(f => `<li>${f}</li>`).join('')}</ul></div></section>
<section class="band" id="questions"><div class="wrap"><h2>Questions</h2><div class="qa">${qa(t.id)}</div></div></section>
<section class="band mist"><div class="wrap"><h2>More tools</h2><div class="others">${tools.filter(o => o !== t).map(o => `<a class="t-${o.id}" href="${pageHref(o)}">${o.name}</a>`).join('')}</div>${guides.some(g => g.tool === t.id) ? `<h2 style="margin-top:44px">Helpful pages</h2><div class="others">${guides.filter(g => g.tool === t.id).map(g => `<a href="${g.page}">${g.name}</a>`).join('')}</div>` : ''}</div></section>
<script src="video.js?v=4" defer></script>`;

const privacy = `<section class="band"><div class="wrap legal"><h1>Privacy policy</h1>
<p>Last updated: December 26, 2026</p>
<p>USAPRE (registered as USA Preservation LLC) sells software tools for businesses, including a phone assistant that uses AI to answer missed calls for local businesses.</p>
<h2>What we collect</h2><p>When you call a business that uses our service, we collect your phone number, what you tell the assistant (such as your name, address and the reason for your call), and a text transcript of the call.</p>
<h2>How we use it</h2><p>We use this information only to pass your message or booking request to the business you called, and to send that business a text message about your call.</p>
<h2>Text messages</h2><p>Text messages are sent only to the business owner about calls to their business. We do not sell or share phone numbers or text message opt-in data with third parties for marketing purposes.</p>
<h2>Asking about a tool</h2><p>If you use the form on this site or email us, we use what you send to reply to you and set the tool up. A form delivery service passes the form to us by email. It keeps a copy for up to three years, and may record your IP address, browser and the page you sent it from.</p>
<h2 id="footage">Videos you send us</h2><p>If you use Creative Studio, we keep the footage, brand details and comments you send so we can make your videos. We do not sell them or use them for another customer.</p>
<h2 id="account">Your account</h2><p>If you create an account, we keep your first and last name, your email address, your business name if you add it, whether you want offers by email, the ideas and votes you send, and which of our tools you have. We use this to log you in, show you your tools, answer you and run the feature board. If you buy a tool, we look up your plan at our checkout provider using your email address. We never see your card number.</p>
<p>There is no password. We email you a code each time you log in. Your browser keeps one cookie that remembers you are logged in, for up to 60 days, and a short-lived one while you type your code. They are not used for advertising, and we do not use visitor statistics on the account pages. We also count tries from an internet address for up to a day, to stop break-ins.</p>
<p>Other people see only your first name and your idea on the feature board, and only after we approve the idea. We email you about new tools and offers only if you ticked that box, and you can untick it any time in your account.</p>
<p>You can delete your account yourself on your account page. That removes your details, ideas and votes right away. Our backup copies are erased within 30 days. Messages you sent us and records of what you paid are kept as our business and tax rules need.</p>
<h2 id="talks">Talking with our assistant</h2><p>If you press "Try now" on this website and talk or type with our assistant, we save what you and the assistant say for up to 30 days, so we can answer you and make the assistant better. With it we save the country your browser's time zone points to and the buttons you press in that window. We don't save your IP address with it, and we don't keep a recording of your voice. If you talk out loud, our phone service provider carries your voice and turns it into text. If you ask us to get back to you, we use the details you give us for that. Please don't give the assistant card numbers or passwords.</p>
<h2 id="stats">Visitor statistics and cookies</h2><p>We use Google Analytics to understand how people use this website. It uses cookies and collects your approximate location (such as country, region and city, worked out from your internet connection), your type of device and browser, the site or ad that sent you here, the pages you view and for how long, and the buttons you press. It does not collect your exact GPS location, what you type in our form or what you say to our assistant.</p>
<p>Google processes this information for us. We keep Google's advertising features turned off. Read <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>. If you are in Europe, we ask before turning this on.</p>
<p><span id="stats-now" role="status"></span></p><p><button class="btn" type="button" id="stats-switch" hidden>Turn them off</button></p>
<h2>Purchases</h2><p>Online purchases are completed on our checkout provider's site, under that provider's own privacy policy.</p>
<h2>Sharing</h2><p>We do not sell personal information. Information is shared only with the business you called and with the service providers we need to run the phone line, the assistant and this website, including Google for visitor statistics, the service that delivers our form, and the services that host your account and send our emails.</p>
<h2>Your choices</h2><p>You can ask the business you called to delete the details from your call. You can change or delete your account on your account page, or write to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p></div></section>`;

mkdirSync('img', { recursive: true });
const terms = `<section class="band"><div class="wrap legal"><h1>Terms of service</h1>
<p>Last updated: December 26, 2026</p>
<p>These terms cover what you buy or try from USAPRE (registered as USA Preservation LLC), and the call alert texts sent as part of the Voicemail Assistant. By paying or starting a free trial, you agree to them for yourself or for the business you are buying for.</p>
<ul class="jump"><li><a href="#trial">Free trial</a></li><li><a href="#paying">Paying</a></li><li><a href="#cancel">Canceling</a></li><li><a href="#refunds">Refunds</a></li><li><a href="#using">Using the tools</a></li><li><a href="#studio">Creative Studio</a></li><li><a href="#texts">Call alert texts</a></li></ul>
<h2 id="trial">Free trial</h2><p>New Voicemail Assistant customers get ${TRIAL.days} days free, with up to ${TRIAL.minutes} minutes of answered calls. You give a payment method at checkout, and nothing is charged that day. It is one free trial for each business.</p>
<h3>When it starts</h3><p>The ${TRIAL.days} days start when you finish checkout. Checkout shows the date they end.</p>
<h3>When it ends</h3><p>After ${TRIAL.days} days we charge your payment method for the setup fee and the first month, at the prices shown at checkout on the day you started. After that we charge the monthly price every month until you cancel. If you use all ${TRIAL.minutes} minutes early, we contact you about what to do next, and we don't charge you early without your OK.</p>
<h3>If you don't want to keep it</h3><p>Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> before the ${TRIAL.days} days are up and you pay nothing. What counts is when you send the email. Then turn off call forwarding on your phone, so the calls you miss go to your own voicemail again. The steps are in your app, and we can help.</p>
<h2 id="paying">Paying</h2>
<div class="rates"><table><thead><tr><th scope="col">Tool</th><th scope="col">Setup, one time</th><th scope="col">Price</th></tr></thead><tbody>
<tr><th scope="row">Voicemail Assistant</th><td>${SETUP.terms}</td><td>$79 a month, with 200 minutes of answered calls. Extra minutes are 35 cents each.</td></tr>
<tr><th scope="row">Marketplace Car Lister</th><td>None for one person. $499 for a dealership (2 or more people). The $499 setup covers one dealership location. Each extra location has its own setup fee.</td><td>$19 a month for one person. For a dealership, the monthly total depends on how many reps you have, and we tell you the total before you pay.</td></tr>
${studio.termsRow}
<tr><th scope="row">Website Redesigner, Marketing</th><td colspan="2">We give you a price in writing first. It says what is included, when you pay, and what happens if you cancel. Nothing starts until you say yes.</td></tr></tbody></table></div>
<p>Setup and the first month are charged when you buy, or when your free trial ends if you started with one. Checkout shows the amounts first. Tools marked "Coming soon" are not on sale, and we take no payment for them.</p>
<h3>Monthly plans renew by themselves</h3><p>We charge your payment method every month, starting from the day you buy or the day your free trial ends, until you cancel. There is no long contract and no cancellation fee.</p>
<h3>If a payment fails</h3><p>We may pause your tool until the payment goes through.</p>
<h3>If a price changes</h3><p>We email you at least 30 days before you pay a new monthly price, so you can cancel first.</p>
<h2 id="cancel">Canceling</h2><p>Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> from the address you bought with and say you want to cancel. Do this before your next monthly charge. Your tool keeps working until the end of the month you already paid for, and you are not charged again.</p>
<h2 id="refunds">Refunds</h2>
<h3>Setup fees</h3><p>All setup fees are non-refundable.</p>
<h3>Monthly price</h3><p>We do not refund part of a month. Cancel any time to stop the next charge.</p>
<h3>If we can't turn your tool on</h3><p>We refund the monthly price you paid.</p>
<h3>Charged twice or by mistake</h3><p>We refund the wrong charge in full.</p>
<h3>How to ask</h3><p>Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a> with the name and email you used at checkout. These rules do not take away any refund rights the law gives you.</p>
<h2 id="using">Using the tools</h2>
<h3>What we ask of you</h3><p>Give us correct information and keep it up to date. Follow the laws and rules for your own business, including calling, texting, call recording, licensing and advertising rules, and the rules of any site you post on. Only call or text people you are allowed to contact. Keep your passwords private.</p>
<h3>What the tools can and can't do</h3><p>Some of our tools use AI, and AI can make mistakes. Check prices, hours, bookings and car details before you rely on them. The Voicemail Assistant is not an emergency service and can't call 911. Marketplace Car Lister prepares the ad, and you check it and post it. We do not promise a number of calls, bookings, customers or sales.</p>
<h3>When something goes down</h3><p>Our tools depend on phone, internet and other services that can stop working. We work to get your tool back, but we can't promise it never stops.</p>
<h3>Your information</h3><p>Your business information and your customers' information stay yours. Our <a href="privacy.html">privacy policy</a> explains how we handle it.</p>
<h3 id="account">Your account</h3><p>An account is free and is for people 18 or older. Use your own email, and keep the codes we send you to yourself. Deleting your account does not cancel a plan you pay for, so cancel the plan first.</p>
<h3 id="board">The feature board</h3><p>We check every idea before it shows, and we can turn one down or take it off. Do not post private information, ads, insults or anything you have no right to share. We can use your idea to improve our tools without paying you. A vote or a "Planned" label is not a promise that we will build it.</p>
<h3>Turning off an account</h3><p>We can turn off an account used for fraud, spam, illegal calls or to harm others. If we close a tool for any other reason, we give you 30 days' notice and refund the time you paid for and did not get.</p>
<h3>Limits</h3><p>The tools are provided as they are. As far as the law allows, we are not responsible for lost sales, lost calls or other indirect losses, and the most we owe you for a problem is what you paid us in the three months before it happened.</p>
<h3>Law and changes</h3><p>The laws of Ohio apply to these terms. If we change them, we post the new version here and email customers on a monthly plan at least 30 days before it applies to them.</p>
${studio.terms}
<h2 id="texts">Call alert texts</h2><p>This part covers the call alert text messages sent by USAPRE (registered as USA Preservation LLC) as part of the Voicemail Assistant.</p>
<h3>What the program is</h3><p>The program is called USAPRE Voicemail Assistant call alerts. Our phone assistant answers calls that a business owner misses. After a call, we text the owner the caller's name, phone number and message, or their booking request. We do not send marketing texts in this program.</p>
<h3>Who gets the texts</h3><p>Only business owners who use the Voicemail Assistant and have agreed to get these texts on the cell number they gave us.</p>
<h3>How often</h3><p>Message frequency varies. It depends on how many calls the assistant answers, usually one text for each caller.</p>
<h3>Cost</h3><p>Message and data rates may apply, depending on your mobile plan.</p>
<h3>How to stop</h3><p>Reply STOP to any of these texts to end them. Reply START to get them again.</p>
<h3>How to get help</h3><p>Reply HELP to any of these texts, or email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p>
<h3>Delivery</h3><p>Texts can be delayed or not arrive. Wireless carriers are not liable for delayed or undelivered messages.</p>
<h3>Privacy</h3><p>Our <a href="privacy.html">privacy policy</a> explains how we handle information. We do not sell or share phone numbers or text message opt-in data with third parties for marketing purposes.</p>
<h2>Credits</h2><p>The 3D car on our home page is based on <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept">Car Concept</a> by Darmstadt Graphics Group and Khronos, used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. We changed the paint, removed the logos and added our plates.</p></div></section>`;

const optin = `<section class="band"><div class="wrap legal"><h1>How business owners agree to call alert texts</h1>
<p>Last updated: December 22, 2026</p>
<p>USAPRE (registered as USA Preservation LLC) texts business owners about calls our Voicemail Assistant answered for them. Owners agree by phone. We do not text callers or the public, and we do not send marketing texts in this program.</p>
<h2>What we do</h2><p>Before we turn on texts for a business, we speak with the owner by phone, read the script below and ask which cell number to use. We turn texts on only if the owner says yes. If the owner says no, we do not text them.</p>
<h2>The script we read</h2>
<p>"This is USAPRE. When our Voicemail Assistant answers a call you missed, we can text you the caller's name, phone number and message, or their booking request. You'll usually get one text for each caller, so how many you get depends on your calls. Message and data rates may apply. You can reply STOP at any time to end the texts, or HELP for help. Our terms and privacy policy are at usapre.com. Do you agree to get these texts, and what cell number should we send them to?"</p>
<h2>More information</h2><p>Read our <a href="terms.html">Terms of Service</a> and <a href="privacy.html">Privacy Policy</a>, or email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.</p></div></section>`;

const HOME_DESC = 'Business tools from USAPRE: a voicemail assistant that answers missed calls, an appointment setter for insurance agents, a Facebook Marketplace car lister, plus websites and marketing.';
const HOME_TITLE = 'USAPRE | Missed Call Answering, Car Ads and Website Redesign for Business', V = 16,   // raise V when home.js changes
  TALK = 3;
// The front page is The Light: one product per screen. home.js and home.css are built from USAPRE Concepts/src (site.js, site.css).
const front = shell(HOME_TITLE, HOME_DESC, '', '', 'img/usapre-share.jpg',
  { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebSite', '@id': SITE + '#site', name: 'USAPRE', alternateName: 'usapre.com', url: SITE, publisher: { '@id': SITE + '#org' } }, qaData('home')] });
const costText = t => t.soon ? 'Coming soon' : PRICE[t.id] ? [t.trial && `${TRIAL.days}-day free trial, then`, PRICE[t.id][0] + PRICE[t.id][1], PRICE[t.id][3] || PRICE[t.id][2]].filter(Boolean).join(' ') : 'Ask for a price';
// [wall, floor] colors must match `look` in site-3d.js. Pictures in img/home are taken from the 3D itself (stills.py).
const ROOM = { intro: ['#eef0ea', '#ccd5ca'], voicemail: ['#e3ebe2', '#b9cabb'], monster: ['#efe9dd', '#d3c5ab'], website: ['#e2eaec', '#b7c9ce'], marketing: ['#f1e5de', '#d9bcab'], setter: ['#e8ebdc', '#c4cba6'], video: ['#ebe6ea', '#c8bcc8'] };
const HOME = {   // order, one line and the everyday problem for each tool
  voicemail: ['Answers the calls you miss, takes the message and books the visit.', 'I miss calls while I work'],
  monster: ['Snap the car, type the miles, and the ad is ready to post.', 'Listing every car takes too long'],
  website: ['Got a good website? We make it better. Got a bad one? We fix it up.', 'My website needs an upgrade'],
  marketing: ['Tell us what you sell and we help you get it in front of people.', 'We need more customers'],
  setter: ['Dials your leads for you and shows who it is while it rings.', 'I want to automate my dialing'],
  video: ['Send us the videos you already have and get new ones, ready to post.', studio.TOOL.job] };
const homeCost = { voicemail: `<span class="free">${FREE}</span> Then $79 a month ${SETUP.html}`, monster: '$19 a month per person', video: studio.START_LINE };
const shot = (id, first) => { const set = [640, 1000, 1600].map(w => `img/home/${id}-${w}.webp ${w}w`).join(', '); return `<div class="room" style="--floor:${ROOM[id][1]}" aria-hidden="true"><img ${first ? `src="img/home/${id}-1000.webp" srcset="${set}" fetchpriority="high"` : `data-src="${set}"`} sizes="(max-width:800px) 100vw, 60vw" alt="" draggable="false"></div>`; };
const homeTools = Object.keys(HOME).map(id => tools.find(t => t.id === id));
const paneOf = t => `<div class="pane" role="group" aria-label="${t.name}" style="--room:${ROOM[t.id][0]}"><h2>${t.name}</h2><p>${HOME[t.id][0]}</p><b class="cost">${homeCost[t.id] || (t.soon ? 'Coming soon' : 'Ask for a price')}</b><div class="cta"><a class="go" href="${href(t)}">${t.cta}</a><a class="more" href="${pageHref(t)}">See how it works</a></div>${t.trial ? '<p class="fine">Cancel anytime. <a href="terms.html#trial">Free trial terms</a></p>' : ''}${shot(t.id)}</div>`;
const VM = homeTools[0];
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const bars = wave => { const h = wave.split(' '); return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${h.length * 5 - 2} 100' preserveAspectRatio='none'>${h.map((v, i) => `<rect x='${i * 5}' y='${(100 - v) / 2}' width='3' height='${v}'/>`).join('')}</svg>`).replaceAll("'", '%27')}")`; };
const callOf = c => `<div class="call"><div class="top"><button class="play" type="button" aria-label="Play: ${c.title}"><svg class="a" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg><svg class="b" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg></button><div><h3>${c.title}</h3><p>${c.sub}</p></div></div><div class="track"><div class="wave"><i style='--bars:${bars(c.wave)}'></i><input type="range" min="0" max="${c.secs}" step="1" value="0" aria-label="Place in the call: ${c.title}"></div><output>${clock(c.secs)}</output></div><p class="err" role="status"></p><audio preload="none" src="${c.file}" data-call="${c.id}"></audio><details><summary>Read this call</summary><dl>${c.lines.map(([who, words]) => `<dt>${who}</dt><dd>${words}</dd>`).join('')}</dl></details></div>`;
// Voicemail Assistant on the front page: hear it, see the price, start the trial or buy.
const assistant = `<section id="assistant"><div class="sell"><div><h2>Hear it answer a call.</h2><p class="say">Two sample calls with our AI assistant. The people and businesses are made up, and the caller is a computer voice too.</p><div class="calls">${samples.map(callOf).join('')}</div></div><div class="deal"><h3>${VM.name}</h3><b class="cost"><span class="free">${FREE}</span>Then $79 a month ${SETUP.html}</b><ul><li>Keep your own number. We get the calls you don't answer.</li><li>Urgent jobs are flagged first.</li><li>You get an alert with the name, number and what they need.</li><li>200 minutes of calls a month, then 35 cents a minute.</li></ul><a class="go" href="${VM.trial}">${VM.cta}</a><a class="go line" href="${VM.buy}" target="_blank" rel="noopener">Skip the trial and buy now</a><p class="fine">Cancel the trial before the ${TRIAL.days} days are up and you pay nothing. The paid plan renews at $79 a month until you cancel. The setup fee is non-refundable. <a href="terms.html#trial">Trial terms</a>, <a href="terms.html#paying">refunds</a> and <a href="${pageHref(VM)}">everything it does</a>.</p></div></div></section>
<script src="calls/player.js?v=1" defer></script>`;
const homePage = tryIt => front.slice(0, front.indexOf('<link rel="preload"')) + `<link rel="preload" href="/fonts/red-hat-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<style>${readFileSync('home.css', 'utf8')}${readFileSync('calls/section.css', 'utf8')}${tryIt ? readFileSync('try/button.css', 'utf8') : ''}</style>
<script>/* old links to the form still work */if(/^#(counter|buying)$/.test(location.hash))location.replace('contact.html'+location.search+location.hash)</script>
<script src="stats.js?v=6" defer></script>
<script>/* a dropped connection: ask for the page's script again, up to 8 times */function again(n){setTimeout(function(){var s=document.createElement('script');s.type='module';s.src='home.js?v=${V}&r='+n;s.onerror=function(){n<8&&again(n+1)};document.head.append(s)},600*n)}</script>
<script type="module" src="home.js?v=${V}" onerror="again(1)"></script>
</head>
<body>
<header><a class="logo" href="index.html"><img class="u" src="img/usapre-u.svg?v=3" alt="" width="84" height="84"><img class="n" src="img/usapre-name.svg" alt="USAPRE" width="542" height="100"></a><nav aria-label="Main"><a href="#assistant">Hear a call</a><a href="#needs">What we fix</a><a href="#how">How it works</a><a class="login" href="https://account.usapre.com/#login">Log in</a><a class="talk" href="contact.html#counter">Talk to us</a></nav></header>
${tryIt ? `<button id="try" type="button" aria-haspopup="dialog" title="Talk to our assistant"><i aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>Try now</button>
<script>{const b=document.getElementById('try'),load=n=>import('./try/window.js?v=${TALK}'+(n?'&r='+n:'')).catch(e=>{if(n>3)throw e;return new Promise(r=>setTimeout(r,400*(n+1))).then(()=>load(n+1))}),get=()=>m||=load(0).then(w=>w.warm().then(()=>w)).catch(e=>{m=0;throw e}),warm=()=>{get().catch(()=>{})},low=()=>b.classList.toggle('low',scrollY>(innerWidth<801?80:innerHeight*.5));let m;b.onpointerenter=b.onfocus=warm;b.onclick=()=>{b.classList.add('wait');get().then(w=>w.open(b)).catch(()=>{location.href='contact.html#counter'}).finally(()=>b.classList.remove('wait'))};addEventListener('load',()=>setTimeout(warm,1200));addEventListener('scroll',low,{passive:true});low()}</script>
` : ''}<main>
<section id="top" class="stage" aria-roledescription="carousel" aria-label="Our tools"><canvas id="gl" aria-hidden="true"></canvas><div id="panes"><div class="pane on" style="--room:${ROOM.intro[0]}"><h1>We answer the calls you miss.</h1><p>Voicemail Assistant picks up when you can't, takes the message and books the visit.</p><b class="cost"><span class="free">${FREE}</span> Then $79 a month ${SETUP.plain}</b><div class="cta"><a class="go" href="${VM.trial}">${VM.cta}</a><button class="more" id="hear" type="button">Hear a sample call</button></div>${shot('intro', true)}</div>${homeTools.map(paneOf).join('')}</div><script>{const e=document.querySelector('.pane');e.style.setProperty('--cut',e.firstElementChild.offsetTop+'px')}</script><i id="beam" aria-hidden="true"></i>
<div id="bar"><button id="prev" type="button" aria-label="Previous tool"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="tabs">${homeTools.map(t => `<button type="button" aria-label="${t.name}">${t.name}</button>`).join('')}</div><button id="next" type="button" aria-label="Next tool"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></section>
${assistant}
${studio.homeSection}
<section id="needs"><h2>What do you need fixed?</h2><ul>${homeTools.map(t => `<li><button type="button">${HOME[t.id][1]}<span>${t.name}</span></button></li>`).join('')}</ul></section>
<section id="how"><h2>We do the setup. You try it first.</h2><div class="steps"><div><h3>Tell us what you need</h3><p>Pick a tool, or just describe the problem.</p></div><div><h3>We set it up</h3><p>With your business name, your hours and your prices.</p></div><div><h3>You try it</h3><p>Test it yourself before your customers ever use it.</p></div></div></section>
<section id="ask"><h2>Questions</h2><div>${qa('home')}</div></section>
<section id="talk"><h2>Tell us about your business.</h2><a class="go" href="contact.html#counter">Talk to us</a></section>
</main>
<noscript><style>#try{display:none}.stage{height:auto;min-height:0}#bar{display:none}#panes,.pane{position:relative;inset:auto}.pane{visibility:visible;padding-top:110px}.room img:not([src]){display:none}</style></noscript>
<footer><b>USAPRE</b><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>${homeTools.map(t => `<a href="${pageHref(t)}">${t.name}</a>`).join('')}<a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><span>Screens show made-up examples.</span></footer>
</body>
</html>
`;
writeFileSync('index.html', homePage(true));
writeFileSync('contact.html', shell('Contact USAPRE | Ask about a tool', 'Tell USAPRE what you need: a missed-call assistant, a car lister, a better website or ads. We reply by email.', 'contact.html', contact, 'img/usapre-share.jpg'));
writeFileSync('free-trial.html', shell(`Voicemail Assistant Free Trial, ${TRIAL.days} Days | USAPRE`, `Let an assistant answer the calls your business misses, free for ${TRIAL.days} days. We set it up with you, and you keep your own number.`, 'free-trial.html', trial));
const num = p => (p && p[0] ? p[0].replace(/\D/g, '') : null);
for (const t of tools) {
  const ld = { '@type': 'Service', name: t.name, description: t.lead || t.short, audience: { '@type': 'Audience', audienceType: t.audience || t.who.replace(/^For /, '') }, provider: { '@id': SITE + '#org' }, areaServed: 'US', url: SITE + pageHref(t), image: SITE + 'img/tools/' + t.id + '.jpg' };
  if (!t.soon && num(PRICE[t.id])) ld.offers = { '@type': 'Offer', price: num(PRICE[t.id]), priceCurrency: 'USD', url: SITE + pageHref(t), availability: 'https://schema.org/InStock', ...(t.trial && { description: `${TRIAL.days}-day free trial` }) };
  if (t === studio.TOOL) ld.offers = studio.OFFERS;
  writeFileSync(pageHref(t), shell(t.seoTitle || `${t.name} ${t.who.replace(/^For /, 'for ')} | USAPRE`, t.seoDesc || `${t.short} ${t.who}.`, pageHref(t), t === studio.TOOL ? studio.main(qa('video')) : product(t), t === studio.TOOL ? 'img/tools/video.jpg' : 'video/' + t.id + '.jpg', { '@context': 'https://schema.org', '@graph': [ORG, ld, qaData(t.id), { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'USAPRE', item: SITE }, { '@type': 'ListItem', position: 2, name: t.name, item: SITE + pageHref(t) }] }] }));
}
for (const g of guides) {
  const t = tools.find(t => t.id === g.tool), ld = { '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebPage', name: g.h1, description: g.desc, url: SITE + g.page, about: { '@type': 'Service', name: t.name, url: SITE + pageHref(t), provider: { '@id': SITE + '#org' } } }, { '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }, { '@type': 'BreadcrumbList', itemListElement: [['USAPRE', SITE], [t.name, SITE + pageHref(t)], [g.name, SITE + g.page]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }] };
  writeFileSync(g.page, shell(g.title, g.desc, g.page, `<section class="band"><div class="wrap legal"><h1>${g.h1}</h1><p class="lead">${g.lead}</p>${g.body}<p class="acts">${t.trial ? `<a class="btn" href="${t.trial}">${t.cta}</a><a class="btn alt" href="${pageHref(t)}">See ${t.name}</a>` : `<a class="btn" href="${pageHref(t)}">See ${t.name}</a>`}</p></div></section><section class="band mist" id="questions"><div class="wrap"><h2>Questions</h2><div class="qa">${g.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`, 'img/tools/' + g.tool + '.jpg', ld));
}
// CallReady is sold on Gumroad only. Old links to its page go there.
writeFileSync('callready.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>CallReady</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=https://monirmyo.gumroad.com/l/callready"><p><a href="https://monirmyo.gumroad.com/l/callready">CallReady</a></p></html>');
const day = new Date().toISOString().slice(0, 10);
writeFileSync('site.webmanifest', JSON.stringify({ name: 'USAPRE', short_name: 'USAPRE', start_url: '/', display: 'browser', background_color: '#eff2eb', theme_color: '#0f3d2e', icons: [{ src: '/img/striped-u-192.png?u=2', sizes: '192x192', type: 'image/png' }, { src: '/img/striped-u-512.png?u=2', sizes: '512x512', type: 'image/png' }, { src: '/img/striped-u-mask-512.png?u=2', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }));
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...tools.map(pageHref), ...guides.map(g => g.page), 'free-trial.html', 'contact.html', 'privacy.html', 'terms.html'].map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
// Old address of the car tool, kept so links already sent out still work.
writeFileSync('website-builder.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Website Redesigner | USAPRE</title><link rel="canonical" href="https://usapre.com/website-redesigner.html"><meta http-equiv="refresh" content="0; url=website-redesigner.html"><p><a href="website-redesigner.html">Website Redesigner</a></p></html>');
writeFileSync('upload-monster.html', '<!doctype html><html lang="en"><meta charset="utf-8"><title>Marketplace Car Lister | USAPRE</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=marketplace-car-lister.html"><p><a href="marketplace-car-lister.html">Marketplace Car Lister</a></p></html>');
writeFileSync('video-editing-tool.html', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Creative Studio | USAPRE</title><link rel="canonical" href="${SITE}${studio.PAGE}"><meta http-equiv="refresh" content="0; url=${studio.PAGE}"><p><a href="${studio.PAGE}">Creative Studio</a></p></html>`);
writeFileSync('privacy.html', shell('Privacy policy | USAPRE', 'How USAPRE handles information.', 'privacy.html', privacy));
writeFileSync('terms.html', shell('Terms of service | USAPRE', 'USAPRE terms: prices, monthly billing, how to cancel, refunds, and call alert texts.', 'terms.html', terms));
writeFileSync('text-alerts.html', shell('Call alert text consent | USAPRE', 'How business owners agree to USAPRE call alert texts.', 'text-alerts.html', optin));

writeFileSync('404.html', shell('Page not found | USAPRE', 'That page is not here. Find the tool you need at usapre.com.', '404.html', `<section class="band"><div class="wrap legal"><h1>That page isn't here.</h1><p>The address may be old or have a typo. Here is everything we do.</p></div><div class="wrap"><div class="others">${tools.map(t => `<a href="${pageHref(t)}">${t.name}</a>`).join('')}<a href="contact.html">Contact us</a></div></div></section>`).replace('<link rel="canonical" href="https://usapre.com/404.html">', '<meta name="robots" content="noindex"><base href="/">'));
writeFileSync('llms.txt', `# USAPRE\n\n> ${ORG.description} Legal name: USA Preservation LLC. Contact: ${CONTACT_EMAIL}. Address: 17785 Whitney Road, Strongsville, Ohio 44136.\n\n## Tools and services\n\n${homeTools.map(t => `- [${t.name}](${SITE}${pageHref(t)}): ${HOME[t.id][0]} ${t.audience ? `For ${t.audience[0].toLowerCase() + t.audience.slice(1)}` : t.who}. ${costText(t)}.`).join('\n')}\n\n## Questions\n\n${FAQ.home.map(([q, a]) => `### ${q}\n\n${a}`).join('\n\n')}\n\n## Guides\n\n${guides.map(g => `- [${g.name}](${SITE}${g.page}): ${g.desc}`).join('\n')}\n\n## More\n\n- [Start a free trial of Voicemail Assistant](${SITE}free-trial.html)\n- [Contact](${SITE}contact.html)\n- [Terms, billing and refunds](${SITE}terms.html)\n- [Privacy policy](${SITE}privacy.html)\n`);
const open = [!CONTACT_EMAIL && 'contact address', ...tools.filter(t => !t.soon && !PRICE[t.id]).map(t => `price for ${t.name}`), !FORM_KEY && 'form key'].filter(Boolean);
console.log(open.length ? `Built. Still open: ${open.join(', ')}` : 'Built. Ready.');
if (process.argv.includes('--release') && !(CONTACT_EMAIL && FORM_KEY)) process.exit(1);
