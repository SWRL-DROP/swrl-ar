import wixWindowFrontend from "wix-window-frontend";

// Trash product page — dynamic data for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the In Ground Trash Products (Title)
// dynamic page. It reads the product the visitor is viewing from the
// page dataset and sends it to the HTML embed, which renders the page.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dynamicDataset") - click the dataset
//      in the editor and read its ID in the Properties panel. Change the
//      string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in.
//      Click the section in the editor and read its ID; change the string
//      below if yours is different.
// No other changes needed. The embed's file is trash-product-page-dynamic.html.

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dynamicDataset");
  var compReady = false;
  var itemReady = false;
  var currentItem = null;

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
    console.log("Trash product page: dataset item keys:", Object.keys(currentItem || {}));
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
    // The Custom Code (product-page-resize-custom-code.html, Body-end) does
    // the real section growing on the published site.
    if (event.data && event.data.type === "resize") {
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section1");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Trash product page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card. Post back whether it opened, so the
    // embed knows whether to fall back to opening the chart image in a tab.
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Trash product page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Trash product page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
      return;
    }
  });
});
