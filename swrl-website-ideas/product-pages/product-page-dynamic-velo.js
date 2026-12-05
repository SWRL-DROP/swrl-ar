// Product page — dynamic data for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the Self Watering Planters Products
// (Title) dynamic page. It reads the product the visitor is viewing from the
// page dataset and sends it to the HTML embed, which renders the page.
// It also opens the "Color Chart" lightbox when the visitor clicks the
// Color Options download card in the embed.
// It also grows the embed to the viewport height and scrolls it into view
// when the visitor taps Expand on the 3D view, so the expanded view covers
// the phone screen instead of sitting mid-page inside the embed box.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dynamicDataset") - click the dataset
//      in the editor and read its ID in the Properties panel. Change the
//      string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in
//      ("Products (Item)" on this page). Click the section in the editor
//      and read its ID; change the string below if yours is different.
// No other changes needed. The embed's file is product-page-dynamic.html.

import wixWindowFrontend from "wix-window-frontend";

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dynamicDataset");
  var compReady = false;
  var itemReady = false;
  var currentItem = null;
  var arExpanded = false;

  function send() {
    if (compReady && itemReady && currentItem) {
      html.postMessage({ type: "product", item: currentItem });
    }
  }

  dataset.onReady(function () {
    currentItem = dataset.getCurrentItem();
    itemReady = true;
    // Diagnostic: if the gallery is still empty after this, the keys logged
    // here tell us which field name the collection actually uses.
    console.log("Product page: dataset item keys:", Object.keys(currentItem || {}));
    send();
  });

  // The embed says "ready" once its iframe has loaded. Only then is it
  // safe to post the product - posting earlier would be lost.
  html.onMessage(function (event) {
    if (event.data === "ready") {
      compReady = true;
      send();
      return;
    }
    // The embed reports its content height so the box grows to fit it
    // instead of scrolling inside itself. Growing the embed alone does
    // NOT grow its section, so the section is grown too - otherwise the
    // page below does not move down and the extra content overlaps it.
    // NOTE: Velo does not officially expose a settable height on sections,
    // so this is best-effort and guarded - if it does not take, the embed
    // still grows and nothing else breaks (see the console warning).
    // The embed's expanded 3D view lives in a fixed overlay inside the
    // iframe, so it only covers the embed box - on a phone that sits
    // mid-page and is not centred on the screen. Grow the embed to the
    // viewport height and scroll it to the top, so the overlay covers the
    // phone screen.
    if (event.data && event.data.type === "arExpand") {
      arExpanded = true;
      try {
        var vp = wixWindowFrontend.getBoundingRect();
        var vh = vp && vp.window ? vp.window.height : 800;
        if (!(vh > 200)) { vh = 800; }
        var eh = Math.max(400, vh - 8);
        html.height = eh;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + eh + 24;
        } catch (err) {
          console.warn("Product page: could not resize section", err);
        }
        // Let the layout settle after the grow, then bring the embed to
        // the top of the screen.
        setTimeout(function () {
          try { html.scrollTo(); } catch (err) {}
        }, 60);
      } catch (err) {
        console.warn("Product page: could not expand embed", err);
      }
      return;
    }
    if (event.data && event.data.type === "arCollapse") {
      // The embed's closeAR() already reports its collapsed height, and
      // the resize branch restores the embed + section. Just clear the flag.
      arExpanded = false;
      return;
    }
    if (event.data && event.data.type === "resize") {
      // While the 3D view is expanded the shell's resize reports its
      // collapsed content height - honouring one would shrink the embed
      // back down under the overlay. The embed stays viewport-height
      // until the collapse message clears this flag.
      if (arExpanded) { return; }
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Product page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card.
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Product page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Product page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
    }
  });
});
