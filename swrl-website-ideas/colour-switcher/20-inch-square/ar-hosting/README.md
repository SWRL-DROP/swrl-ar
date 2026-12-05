# Hosting the 20" Square USDZ properly (fallback if auto-USDZ doesn't work)

Problem: Wix Media Manager rejects .usdz uploads, and the temporary Muse link
for planter-20in-square.usdz expires Dec 5, 2026 and serves it as
application/octet-stream, which iPhone Quick Look may refuse. Quick Look needs
the file served over HTTPS as model/vnd.usdz+zip.

This folder is ready to drag-and-drop deploy — it contains only:
- planter-20in-square.usdz (2,007,805 bytes, black, 19.6" x 23" real-world
  scale; md5 b748e973ae2bf9be0fda90cf9d9de6e2, identical to the source file)
- _headers — tells the host to serve every .usdz as model/vnd.usdz+zip:
    /*.usdz
      Content-Type: model/vnd.usdz+zip

## Option A — Netlify Drop (no account setup beyond sign-in)
1. Go to https://app.netlify.com/drop and drag this whole folder in.
2. You get a https://<name>.netlify.app URL; the file is at
   https://<name>.netlify.app/planter-20in-square.usdz
3. Verify before using it: curl -I that URL must show
   content-type: model/vnd.usdz+zip. If it shows anything else, do not use it.

## Option B — Cloudflare Pages (drag-and-drop)
1. Cloudflare dashboard > Workers & Pages > Create > Pages > "Direct Uploads",
   drag this folder in. Same _headers file applies (Cloudflare Pages docs:
   "_headers rules override what Cloudflare ordinarily sends").
2. Same curl -I check as above.

## Then
In planter-20in-square-viewer-colours-ar.html, replace the ios-src URL with
the new https://.../planter-20in-square.usdz URL, paste into a NEW Wix
HtmlComponent, Publish, and open the published page in Safari on the iPhone
(not inside an app) and tap the AR button.

GitHub Pages is NOT a fallback here: it has no custom-header setting, so it
cannot be made to serve model/vnd.usdz+zip.
