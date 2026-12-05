// Request a Quote page — Page Code (Velo)
// Paste into the Page Code panel for the Request a Quote page
// (Dev Mode on), then Publish.
// Fills the "Leave us a message..." field (#textBox10) from the
// ?message= parameter sent by the Quote Builder and the Planter
// Spacing Estimator, e.g. /request-quote?message=...

import wixLocationFrontend from 'wix-location-frontend';

$w.onReady(function () {
  const message = wixLocationFrontend.query.message;
  if (message) {
    $w('#textBox10').value = message;
  }
});
