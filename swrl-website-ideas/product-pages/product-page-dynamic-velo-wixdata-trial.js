// Product page — TRIAL Velo: fetch the full gallery with wix-data.
// Same job as product-page-dynamic-velo.js, plus one extra step: after the
// dataset gives the current product, this queries the collection directly
// for the same product and uses THAT item only if its Media Gallery holds
// MORE photos than the dataset item's. If the query fails, returns nothing,
// or returns no more photos, the dataset item is used exactly as before —
// the trial can never make the page worse than the current Velo.
//
// WHY: the live page's gallery comes from dataset.getCurrentItem(), and in
// production that has been returning just 1 photo per planter, so the embed
// falls back to the gallery baked into the HTML at build time — which is why
// a photo newly added in the CMS does not appear until a re-export + rebuild
// + re-paste. A direct wix-data query should return the full Media Gallery
// field, so if it does, new CMS photos appear automatically with no rebuild.
// This trial tests whether it does — it is not yet proven on the live site.
//
// BEFORE PASTING, check the collection ID:
//   Content Manager -> open "Self Watering Planters Products" -> Settings.
//   The ID shown there goes in COLLECTION_ID below. If the query logs
//   "wix-data query failed" in the browser console, the ID (or the
//   collection's read permission for site visitors) is the first thing to
//   check — the page still works on the dataset item meanwhile.
//
// TEST (after pasting + publishing):
//   1. Open a product page, open the browser console.
//   2. Look for "Product page: dataset gallery N photo(s), wix-data gallery
//      M photo(s)". If M is the full gallery count, the trial worked — the
//      new photo should be visible. If M is still 1, the truncation is not
//      in the dataset read, and the fix is elsewhere; revert to
//      product-page-dynamic-velo.js (the current live Velo).
//   3. Either way, keep the current Velo file untouched as the rollback.
//
// CHECK THESE THREE IDS in the editor before publishing (same as the
// current Velo): dynamicDataset, html1, section1.

import wixWindowFrontend from "wix-window-frontend";
import wixData from "wix-data";

// Collection ID from Content Manager -> collection Settings. Verify it
// there; do not guess. (Display name is "Self Watering Planters Products".)
var COLLECTION_ID = "Self Watering Planters Products";

$w.onReady(function () {
  var html = $w("#html1");
  var dataset = $w("#dynamicDataset");
  var compReady = false;
  var itemReady = false;
  var currentItem = null;
  var querySettled = false;

  function send() {
    if (compReady && itemReady && currentItem) {
      html.postMessage({ type: "product", item: currentItem });
    }
  }

  function galleryCount(item) {
    if (!item) return 0;
    // Media Gallery field ID is "mediagallery" (lowercase) — try it first.
    var g = item.mediagallery || item.mediaGallery || item.gallery || item.media || [];
    if (g && typeof g === "object" && !Array.isArray(g) && Array.isArray(g.items)) g = g.items;
    return Array.isArray(g) ? g.length : 0;
  }

  function finishWithDatasetItem() {
    if (querySettled) return;
    querySettled = true;
    itemReady = true;
    send();
  }

  dataset.onReady(function () {
    currentItem = dataset.getCurrentItem();
    // Diagnostic: if the gallery is still empty after this, the keys logged
    // here tell us which field name the collection actually uses.
    console.log("Product page: dataset item keys:", Object.keys(currentItem || {}));
    var datasetCount = galleryCount(currentItem);

    // Safety net: if the query has not answered in 2.5s, go ahead with the
    // dataset item. A late query result is ignored after this.
    setTimeout(finishWithDatasetItem, 2500);

    wixData.query(COLLECTION_ID)
      .eq("title", currentItem.title)
      .limit(1)
      .find()
      .then(function (results) {
        if (querySettled) return;
        querySettled = true;
        var queried = results && results.items && results.items[0];
        var queriedCount = galleryCount(queried);
        console.log("Product page: dataset gallery " + datasetCount +
          " photo(s), wix-data gallery " + queriedCount + " photo(s) for " + currentItem.title);
        // Only swap in the queried item when it genuinely carries more
        // gallery photos. Otherwise the dataset item stands.
        if (queried && queriedCount > datasetCount) {
          currentItem = queried;
        }
        itemReady = true;
        send();
      })
      .catch(function (err) {
        if (querySettled) return;
        console.warn("Product page: wix-data query failed, using dataset item", err);
        finishWithDatasetItem();
      });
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
