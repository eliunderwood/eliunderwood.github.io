# Eli Underwood: academic website

Static site (HTML, CSS, vanilla JS). No build step, no dependencies, no analytics.

```
index.html                 homepage
data/config.js             name, links, bio (paragraphs and bullet lists), people/lab URLs, honors
data/publications.js       publication entries
css/style.css              styles
js/site.js                 homepage renderer
assets/portrait/           portrait.jpg (square, ~400x400)
assets/teasers/            publication figures, 16:10 (SVG 1200x750 or 1280x800 JPG), optional .mp4 loops
design/teasers/            editable teaser sources (src/*.py), PNG exports, before/after preview; not needed for deploy
assets/fonts/              self-hosted Inter (no Google Fonts requests)
```

## Preview locally

```bash
cd "Academic Webstie" && python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works, but the teaser video
plays most reliably over a local server.

## Editing

- **Placeholders.** Anything in `[[double brackets]]` is a placeholder and shows highlighted in
  yellow. Entries with `placeholder: true` are demo-only. Before publishing, set
  `showPlaceholders: false` in `data/config.js`: placeholder text, entries, and the demo banner
  disappear, and missing paper links are hidden rather than shown as broken.
- **Add a publication.** Copy an entry in `data/publications.js`. Put a 1280x800 figure in
  `assets/teasers/`. For an animated teaser, add a short muted `.mp4` as `teaser.video`
  (the image becomes its poster).
- **Change a preprint's status.** Edit its `venue` (e.g. `"CVPR 2027"`) and add `links.paper`.
- **Honors.** Add verified entries to `honors` in `data/config.js`; the section stays hidden
  while the list is empty.
- **Project pages.** PlatoGRT links to its own site, https://platogrt.github.io/. Set `links.project`
  on any publication to add a "Project page" link (the figure and title link there too).

## Deploy with GitHub Pages

1. Set `showPlaceholders: false`, and replace `https://example.com/` in the
   `<link rel="canonical">` tag of `index.html` with your final URL.
2. Create a repository (`<username>.github.io` for a root site), commit this folder, and push.
3. Repository Settings, then Pages: deploy from branch `main`, folder `/ (root)`.
4. Custom domain: add a `CNAME` file containing just the domain (e.g. `eliunderwood.com`),
   create the DNS records GitHub lists, then enable "Enforce HTTPS".

`.nojekyll` is included so GitHub serves every file as is.

## Media notes

- The PlatoGRT teaser (`assets/teasers/platogrt.mp4`) is cut from an orbit video on
  platogrt.github.io.
- Homepage teasers for the other papers are SVGs built by the scripts in `design/teasers/src/`
  from figures in the manuscripts: the face-scan point clouds (Figure 4, Val self-occlusion example; installed as a PNG export)
  and the SAR example image from the Preserving the Manifold sources (used in both SAR diagrams). The embedding
  sphere in the Preserving teaser is schematic, not a computed result.
- The RSPD teaser (`assets/teasers/rspd.jpg`, a JPEG export of `design/teasers/rspd-v5-2.svg`) uses the
  Figure 5 "Synthetic" reference and candidate A. Its heatmaps are computed, not drawn: `rspd_attention.py` runs
  RemoteCLIP ViT-B-32 the way the released scorer (github.com/pubgeo/rspd) does, and each map is
  1 − cosine between the two images' projected features, per 7×7 patch, at that layer, divided by the layer's Q95 scale
  from the released calibration. This per-patch view is made for the teaser; RSPD itself takes one cosine per layer over all
  tokens and averages the seven calibrated layer distances. `rspd_teaser_v5.py` builds the figure from the saved
  results in `design/teasers/src/data/`.
- The portrait was cropped to a square and downsampled slightly.
