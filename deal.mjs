// Voicemail Assistant free trial. The phone system counts the same days and minutes (lib/trial.mjs in the voicemail-assistant project).
export const TRIAL = { days: 10, minutes: 200 };
// Where the trial form sends people. A payment method is asked for there, and only there. The days count from that checkout.
export const TRIAL_CHECKOUT = 'https://buy.stripe.com/fZubJ32Dp4FO23Y9IPbII01';
// Voicemail Assistant setup fee. To end the sale: set SALE = false, change the setup fee back to $399 on the same Stripe payment link, then rebuild.
export const SALE = true;
export const SETUP = SALE ? {
  html: '+ <s><span class="sr">Regular price </span>$399</s> <span class="sr">now </span>$199 one-time setup <em class="off">Limited time: 50% off, ends January&nbsp;31</em>',
  text: '+ $199 one-time setup (limited time: 50% off until January 31, 2027, regular price $399)',
  say: '$199 one-time setup fee (limited time: 50% off until January 31, 2027, regular price $399)',
  plain: '+ $199 one-time setup', short: '$199 setup until January 31', first: '$278', terms: '$199 through January 31, 2027 (regular price $399)' } : {
  html: '+ $399 one-time setup', plain: '+ $399 one-time setup', text: '+ $399 one-time setup', say: '$399 one-time setup fee', short: '$399 setup', first: '$478', terms: '$399' };
