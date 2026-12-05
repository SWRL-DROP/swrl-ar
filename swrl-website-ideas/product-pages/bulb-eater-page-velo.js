// Bulb Eater page — Page Code (Velo) for the /bulb-eater page.
// Paste this into the PAGE CODE tab of the Bulb Eater page in the editor.
// The page itself lives in the HTML embed (#html1) — file
// bulb-eater-page.html — which holds the whole page: the main section
// (intro + video + benefits + photos), the 2 products in the compact list
// view, and the Downloads section with all 9 PDFs.
//
// This page needs no dataset and no lightbox:
//   - The Downloads open their PDFs directly in a new tab.
//   - The video is a YouTube embed inside the HTML.
//   - The embed's auto-resize is handled by the v1 Custom Code
//     (product-page-resize-custom-code.html, Settings -> Custom Code,
//     Body-end, applied to All pages), which grows the embed and its
//     section on the published site.
// So this file is only a small onReady that keeps the page's element IDs
// in one place. CHECK THE ID below in the editor before publishing:
//   1. The HtmlComponent ID ("html1") - click the HTML embed and read its
//      ID in the Properties panel. Change the string below if yours is
//      different.
// No other changes needed.

$w.onReady(function () {
  // The embed holds the whole Bulb Eater page; nothing to wire up.
  // Keeping the reference here so a future handler (e.g. a lightbox) has
  // the element ID in one place.
  var html = $w("#html1");
  html.onMessage(function (event) {
    // The embed only posts {type:"resize"} / "ready" for the Custom Code;
    // nothing for the page code to answer. Logged for diagnostics.
    if (event && event.data && event.data.type) {
      console.log("Bulb Eater embed message:", event.data.type);
    }
  });
});
