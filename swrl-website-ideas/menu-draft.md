# swrl.com Menu — New Draft (2026-11-14)

A new top-level navigation for swrl.com, built around the B2B buyers and the
product families, with the new tools and the For Municipalities page given a
home. The current site's nav is a flat product list; this version groups the
14 planters under one dropdown, gives the calculators a Tools menu, and keeps
Request a Quote as the green CTA on the right.

## Top-level menu (8 items + CTA)

1. **Home** — `/`
2. **Planters** ▾ — category: `/self-watering-planters-and-baskets`
   - All Self-Watering Planters (category page)
   - 54" Rectangular — `/self-watering-planters-and-baskets-products/54-inch-rectangular`
   - 48" Flat End — `…/48-inch-flat-end`
   - 48" Round End — `…/48-inch-round-end`
   - 48" Divider — `…/48-inch-divider`
   - Round — 30" / 36" / 42" (three links)
   - Square — 34" / 20" (two links)
   - 33" Conical — `…/33-inch-conical`
   - 36" Bowl — `…/36-inch-bowl-planter`
   - Sconce — `…/sconce`
   - Hanging Baskets — 20" / 24" (two links)
3. **Trash & Recycling** ▾
   - In-Ground Trash Cans (live category page)
   - In-Ground Recycling Containers (live category page)
4. **Dog Stations**
   - Dog House Stations & Waste Bags (live category page)
5. **More Products** ▾
   - Bulb Eater 3 / 3L (live page)
   - Get-a-Grip Stair Treads (live page)
6. **For Municipalities** — new page (draft built Nov 14, 2026; not live yet)
7. **Tools** ▾
   - Planter Spacing Estimator — `/planter-estimator` (LIVE)
   - Planter Project Calculator (draft; no live URL yet)
   - Streetscape Project Planner (draft; no live URL yet)
   - Watering Labour Savings Calculator (draft; no live URL yet)
   - Trash Comparison Calculator (draft; no live URL yet)
   - Collection Savings Estimator (draft; no live URL yet)
8. **Contact** — contact page (sales@swrl.com, 1-888-888-7975)
- **[Request a Quote]** — green button, right side — `/request-quote`

## Design notes

- Top level stays at 8 links + CTA so it fits on desktop without wrapping.
  The Planters dropdown is the longest (14 models, grouped by shape so it
  scans); everything else is 2–6 links.
- The two tools that are already live (Estimator) sit in Tools alongside the
  drafts — when a draft calculator goes live on Wix, add its link here and
  nowhere else, so there is one place for every tool.
- "For Municipalities" is a top-level item, not buried under Products — it is
  the buyer page for the biggest segment, and the outreach templates already
  point municipalities there.
- No "same build" style repetition: each dropdown item is one line, no
  marketing copy in the menu itself.

## Wix implementation

Wix menus are built in the editor, not by pasting code — this draft is a
structure to rebuild, not a paste-in file.

1. In the Wix editor, select the header menu → **Manage Menu**.
2. Add the new top-level pages first (For Municipalities, Tools landing pages
   if any — the Tools items link straight to the calculator pages, no landing
   page needed).
3. Drag each item under its parent to make it a sub-item (that creates the
   dropdown). Wix shows sub-items as a dropdown on desktop and as an
   expandable group on mobile.
4. Set **Request a Quote** as a separate button element in the header (not a
   menu item) so it keeps the green button styling.
5. Publish, then check on a phone: the mobile menu should list the same 8
   items with the dropdowns expandable.

## Open questions for Dean

- Should **Dog Stations** stay top-level, or fold into **More Products**?
  (It is a real product line, so it is top-level in this draft.)
- Should the Planters dropdown list all 14 models, or only the shape groups
  (Rectangular / Round / Square / Conical / Bowl / Hanging / Sconce) with the
  models on the category page? This draft lists the models.
- Is there a **Tools** landing page wanted, or do the calculator links go
  straight to each tool? This draft links straight to each tool.
