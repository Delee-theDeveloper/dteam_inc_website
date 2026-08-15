# D.T.E.A.M. Inc. — image assets

All photos here were pulled from the live Wix site at **dteaminc.org**, re-encoded for the
web, and renamed. Nothing on the site hotlinks to `static.wixstatic.com` any more — every
reference is a relative path into this folder, so it works on GitHub Pages.

To swap any photo: drop a new file in with the **same filename**. No code changes needed.

## Brand marks

| File | Source | Used in |
|---|---|---|
| `DTEAM sm logo.png` | Supplied by D.T.E.A.M. (original, untouched) | master copy — not referenced by the site |
| `dteam-logo.png` | Cropped from the master | Footer (full lockup with tagline) |
| `dteam-logo-mark.png` | Cropped from the master | Header (puzzle wordmark, tagline set in HTML) |
| `favicon.png` | Cropped from the master | Browser tab icon |
| `dteam-logo-legacy.png` | Old purple/red/yellow logo from dteaminc.org | **not used** — kept for reference only |

## Photos

| File | Source page | Used in |
|---|---|---|
| `hero-family-support.jpg` | dteaminc.org (home) | Homepage hero background |
| `about-autism-awareness.jpg` | dteaminc.org (home) | About section portrait |
| `autism-visual-supports.jpg` | dteaminc.org (home) | Parent Corner featured program card |
| `programs-learning-tools.jpg` | dteaminc.org (home) | "Our Work" grid — Programs & services |
| `technology-mentorship.jpg` | dteaminc.org (home) | "Our Work" grid — Technology initiatives |
| `alice-activated.jpg` | dteaminc.org/a-l-i-c-e | "Our Work" grid — A.L.I.C.E. safety innovation |
| `evv-cares-riverfront.jpg` | dteaminc.org/evvcares2 | "Our Work" grid — Evv Cares 2.0 |
| `impact-student-success.jpg` | dteaminc.org (home) | Impact section |
| `alice-awareness-news.jpg` | dteaminc.org/a-l-i-c-e | **not placed** — advocacy news collage, available if you want an A.L.I.C.E. page |
| `alice-night-road.jpg` | dteaminc.org/a-l-i-c-e | **not placed** — mood image, available for an A.L.I.C.E. page |

## Partner & sponsor logos

| File | Used in |
|---|---|
| `partner-city-of-evansville.png` | Community partnerships |
| `partner-evansville-police.png` | Community partnerships |
| `partner-united-way-swin.png` | Community partnerships |
| `evv-cares-logo.png` | Community partnerships |
| `sponsor-red-bull.png` | Fundraiser sponsors |
| `sponsor-jack-daniels.png` | Fundraiser sponsors (white artwork — CSS-inverted to display) |
| `sponsor-high-noon.png` | Fundraiser sponsors |
| `sponsor-atlas.png` | Fundraiser sponsors |
| `sponsor-mos-house.png` | Fundraiser sponsors (white artwork — CSS-inverted to display) |
| `sponsor-tru-event-rental.png` | Fundraiser sponsors (very light artwork — CSS-darkened) |

## Still needed — DJ Fest photos

| File | What to photograph | Size |
|---|---|---|
| `dj-fest-crowd.jpg` | The room at DJ Fest — crowd, energy, people dancing | 1200 × 900 (4:3) |
| `dj-fest-djs.jpg` | DJs performing, decks, stage | 1000 × 750 (4:3) |
| `dj-fest-community.jpg` | Families and guests together at the event | 1000 × 750 (4:3) |

Until these exist, those spots show a labeled dashed placeholder naming the exact file to
drop in — the pages still work, nothing breaks.

A `team.jpg` volunteer group shot is still worth having, but nothing references it right
now: the Get Involved section uses `about-autism-awareness.jpg` instead.

## Tips

- **Format:** JPG for photos, PNG for logos. Keep each photo under ~400 KB.
- **Cropping:** the site uses `object-fit: cover`, so keep faces near the center — edges get
  cropped at some screen sizes.
- **Hero:** the only image that is *not* lazy-loaded. Keep it small (200–350 KB).
- **Consent:** confirm you have photo releases for identifiable participants, especially minors.
- **Alt text:** each image has descriptive alt text in the HTML. If you swap in a photo showing
  something different, update the `alt` attribute to match.
