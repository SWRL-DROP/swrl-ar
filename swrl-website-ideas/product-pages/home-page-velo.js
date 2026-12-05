// Home page — resize for the HTML embed (#html1).
// Paste this into the PAGE CODE tab of the home page. The family blocks
// are fixed site copy (not CMS products), so there is no dataset to read and
// no lightbox to open — this Velo only grows the embed to fit its content.
// The embed (#html1) sits in section3 — that is the section ID below.
// The OVERALL RULE for growing sections is the Custom Code
// (product-page-resize-custom-code.html, Body-end, applied to All pages):
// it grows whatever section holds a resizing embed, with no section IDs
// hardcoded, so every section auto-sizes. This Velo's section line is
// best-effort backup only — Velo does not officially expose a settable
// height on sections, so it may not take. The embed's file is home-page.html.

$w.onReady(function () {
  var html = $w("#html1");

  html.onMessage(function (event) {
    // The embed says "ready" once its iframe has loaded. Nothing to send
    // back on this page - the shell has everything it needs already.
    if (event.data === "ready") {
      return;
    }
    // The embed reports its content height so the box grows to fit it
    // instead of scrolling inside itself. Growing the embed alone does
    // NOT grow its section, so the section is grown too - otherwise the
    // page below does not move down and the extra content overlaps it.
    // NOTE: Velo does not officially expose a settable height on sections,
    // so this is best-effort and guarded - if it does not take, the embed
    // still grows and nothing else breaks (see the console warning).
    // The Custom Code (product-page-resize-custom-code.html, Body-end,
    // applied to All pages) does the real section growing on the published
    // site, for every section, with no section IDs hardcoded.
    if (event.data && event.data.type === "resize") {
      var h = Number(event.data.height);
      if (h > 100 && h < 20000) {
        html.height = h;
        try {
          var section = $w("#section3");
          var offset = html.top - section.top;
          if (!(offset >= 0) || offset > 2000) { offset = 0; }
          section.height = offset + h + 24;
        } catch (err) {
          console.warn("Home page: could not resize section", err);
        }
      }
      return;
    }
  });
});
