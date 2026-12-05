import wixWindowFrontend from "wix-window-frontend";

// Trash category page — product list for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the new trash category page. It
// reads ALL trash products from the page dataset and sends them to the HTML
// embed, which renders the list rows. It also opens the "Color Chart"
// lightbox when the visitor clicks the Color Options download card.
// CHECK THESE THREE IDS in the editor before publishing:
//   1. The dataset element ID below ("dataset1") - add a dataset to the
//      page, connect it to the trash collection (the same collection
//      the trash product pages use), sort it by Sort Order, then click the
//      dataset in the editor and read its ID in the Properties panel.
//      Change the string below if yours is different.
//   2. The HtmlComponent ID ("html1") - click the HTML embed and read its ID.
//      Change it below if yours is different.
//   3. The section ID below ("section1") - the section the embed sits in.
//      Click the section in the editor and read its ID; change the string
//      below if yours is different.
// No other changes needed. The embed's file is trash-category-page.html.

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dataset1");
  var compReady = false;
  var itemsReady = false;
  var items = [];

  function send() {
    if (compReady && itemsReady) {
      html.postMessage({ type: "items", items: items });
    }
  }

  dataset.onReady(function () {
    dataset.getItems(0, 50).then(function (result) {
      items = result.items || [];
      itemsReady = true;
      // Diagnostic: if the list is empty or wrong after this, the keys
      // logged here tell us which field names the collection actually uses.
      console.log("Trash category page: dataset returned " + items.length + " items; first item keys:", items.length ? Object.keys(items[0]) : []);
      send();
    }).catch(function (err) {
      console.warn("Trash category page: dataset getItems failed", err);
      items = [];
      itemsReady = true;
      send();
    });
  });

  // The embed says "ready" once its iframe has loaded. Only then is it
  // safe to post the items - posting earlier would be lost.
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
          console.warn("Trash category page: could not resize section", err);
        }
      }
      return;
    }
    // The embed asks for the "Color Chart" lightbox when the visitor clicks
    // the Color Options download card. Post back whether it opened, so the
    // embed knows whether to fall back to opening the chart image in a tab.
    // The same branch serves the "Click here" buttons in the About copy
    // (Filter / Planter / Lifting Slots on the planters page) — the embed
    // posts the same openLightbox message with the popup's title as the name;
    // there is no image URL for those, so a failure just logs here and the
    // embed does nothing (its lightboxFailed handler only opens a tab when
    // data.url is set).
    if (event.data && event.data.type === "openLightbox") {
      try {
        var opened = wixWindowFrontend.openLightbox(event.data.name);
        html.postMessage({ type: "lightboxOpened", name: event.data.name });
        if (opened && opened.catch) {
          opened.catch(function (err) {
            console.error("Trash category page: could not open lightbox", event.data.name, err);
            html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
          });
        }
      } catch (err) {
        console.error("Trash category page: could not open lightbox", event.data.name, err);
        html.postMessage({ type: "lightboxFailed", name: event.data.name, url: event.data.url });
      }
      return;
    }
  });
});
