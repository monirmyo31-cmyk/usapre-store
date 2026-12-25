// Voicemail Assistant setup fee. To end the sale: set SALE = false, change the setup fee back to $399 on the same Stripe payment link, then rebuild.
export const SALE = true;
export const SETUP = SALE ? {
  html: '+ <s><span class="sr">Regular price </span>$399</s> <span class="sr">now </span>$199 one-time setup <em class="off">50% off, limited time</em>',
  text: '+ $199 one-time setup (50% off for a limited time, regular price $399)',
  say: '$199 one-time setup fee (50% off for a limited time, regular price $399)',
  short: '$199 setup (limited time)', first: '$278', terms: '$199 for a limited time (regular price $399)' } : {
  html: '+ $399 one-time setup', text: '+ $399 one-time setup', say: '$399 one-time setup fee', short: '$399 setup', first: '$478', terms: '$399' };
