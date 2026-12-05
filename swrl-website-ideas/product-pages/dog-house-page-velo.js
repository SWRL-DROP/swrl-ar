// Dog House page — Page Code (Velo) for the /dog-house-station-and-waste-bags page.
// Paste this into the PAGE CODE tab of the Dog House Station & Waste Bags page
// in the editor. The FULL page lives in the HTML embed (#html1) — file
// dog-house-page.html — main section (hero, station photo + bullets, 3 icon
// rows, 5-photo strip) + the 4 products in the compact list view + the
// Downloads section with the Dog House & Waste Bag Flyer PDF.
// NOTE: there is NO video on this page — the top is the H1 over a static
// hero image, included in the embed.
//
// This page needs no dataset and no lightbox:
//   - The Download opens its PDF directly in a new tab.
//   - The embed's auto-resize is handled by the v1 Custom Code
//     (product-page-resize-custom-code.html, Settings -> Custom Code,
//     Body-end, applied to All pages), which grows the embed and its
//     section on the published site.
// So this file is only a small onReady that keeps the page's element IDs
// in one place. CHECK THE ID below in the editor before publishing:
//   1. The HtmlComponent ID ("html1") - click the HTML embed and read its ID
//      in the Properties panel. Change the string below if yours is different.
// No other changes needed.

$w.onReady(function () {
  // The embed holds the full page; nothing to wire up.
  // Keeping the reference here so a future handler has the element ID in
  // one place.
  var html = $w("#html1");
  html.onMessage(function (event) {
    // The embed only posts {type:"resize"} / "ready" for the Custom Code;
    // nothing for the page code to answer. Logged for diagnostics.
    if (event && event.data && event.data.type) {
      console.log("Dog House embed message:", event.data.type);
    }
  });
});
