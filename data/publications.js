/* ==========================================================================
   Selected publications and preprints, in display order.

   Fields
     id          short unique id (used for anchors)
     title       full paper title
     authors     list of names; your name is bolded automatically.
                 Append * for equal contribution. Names found in
                 SITE.people are linked.
     venue       venue and year, e.g. "WACV 2027 (accepted)", "arXiv preprint, 2026"
     description optional one- or two-sentence summary (currently unused)
     teaser      { image, video?, alt, labels?, placeholder? }
                 image: still image or poster, 16:10 (1280x800 or 960x600)
                 video: optional short muted loop (mp4), plays when visible
                 labels: optional [{ text, left|right, top|bottom }] overlays, in percent
     links       { paper, project, code, video, data, slides }. null = hidden.
     bibtex      optional; adds a BibTeX toggle
     featured    true gives the entry a subtle highlight
     compact     true renders a text-only entry (no figure)
     placeholder true hides the whole entry when SITE.showPlaceholders is false

   Venues, years and arXiv links match Google Scholar / arXiv as of Dec 2026.
   ========================================================================== */

window.PUBLICATIONS = [
  {
    id: "platogrt",
    title: "Coloring Plato's Cave: Generative Single-View 3D Reconstruction from RGB and Two-Bounce LiDAR",
    authors: ["Eli Underwood*", "Tzofi Klinghoffer*", "Leslie M. Collins", "Ramesh Raskar"],
    venue: "arXiv preprint, 2026",
    teaser: {
      image: "assets/teasers/platogrt.jpg",
      video: "assets/teasers/platogrt.mp4",
      alt: "Input RGB view of a room with an occluder (left), and our reconstruction orbiting around it in RGB and depth (right), revealing a cow hidden behind the occluder.",
      labels: [
        { text: "Input", left: 0, top: 0 },
        { text: "Ours", left: 63.3, top: 0 },
        { text: "RGB", right: 0, bottom: 50.7 },
        { text: "Depth", right: 0, bottom: 0 },
      ],
    },
    links: {
      paper: "https://arxiv.org/abs/2612.20292",
      project: "https://platogrt.github.io/",
    },
    featured: true,
  },

  {
    id: "rigid-morphable",
    title: "Joint Rigid Alignment and Morphable Reconstruction from Partial 3D Face Scans",
    authors: ["Eli Underwood", "Nicolas Rondan", "Angel V. Peterchev", "J. Matias Di Martino"],
    venue: "arXiv preprint, 2026",
    teaser: {
      image: "assets/teasers/rigid-morphable.png",
      alt: "A partial face scan (orange), the morphed template completing the head (blue), and the scan aligned to it.",
    },
    links: {
      paper: "https://arxiv.org/abs/2610.39161",
    },
  },

  {
    id: "rspd",
    title: "Rethinking Perceptual Similarity for Remote Sensing: Multi-Layer Attention Scoring and Human Preference Benchmarking",
    authors: ["Eli Underwood", "Marc Bosch", "Neil Joshi", "Jeffrey Wen", "Myron Brown"],
    venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV), 2027 (accepted)",
    teaser: {
      image: "assets/teasers/rspd.jpg",
      alt: "A reference satellite image and a candidate with a tower inserted. Below, a row of seven heatmaps labelled layerwise perceptual distance, one for each RemoteCLIP layer RSPD compares (0, 1, 2, 3, 4, 8 and 9), shows where the two images' features disagree, patch by patch; lines from all seven layers join into a single RSPD score.",
    },
    links: {
      paper: "https://arxiv.org/abs/2611.21816",
    },
  },

  {
    id: "preserving-manifold",
    title: "Preserving the Manifold: Frozen Expert Alignment for Label-Efficient SAR Scene Understanding",
    authors: ["Eli Underwood", "Taylor McKechnie", "Leslie M. Collins"],
    venue: "ECCV TerraBytes II Workshop, 2026",
    teaser: {
      image: "assets/teasers/preserving-manifold.svg",
      alt: "Diagram: a SAR image passes through a frozen CROMA encoder and a residual bridge, class names pass through a frozen CLIP text encoder, and both meet on a shared embedding sphere where image and text points for each class cluster together.",
    },
    links: {
      paper: "https://arxiv.org/abs/2610.25429",
    },
  },

  {
    id: "sar-atr-survey",
    title: "Data-Efficient Deep Learning for SAR Automatic Target Recognition: A Comprehensive Survey",
    authors: ["Eli Underwood", "Taylor McKechnie", "Leslie M. Collins"],
    venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing (JSTARS), 2026",
    teaser: {
      image: "assets/teasers/sar-atr-survey.svg",
      alt: "Masked image modeling on a SAR image: most patches are hidden, an encoder and decoder learn to predict them, and the full image is the target.",
    },
    links: {
      paper: "https://ieeexplore.ieee.org/abstract/document/11595190",
    },
  },

  {
    id: "wpt",
    title: "Stepless Frequency Regulation for High Power Load-Independent Wireless Power Transfer with LCC Compensation",
    authors: ["Eli Underwood", "Hui Wang", "Stefan M. Goetz"],
    venue: "IEEE Transportation Electrification Conference and Expo, Asia-Pacific (ITEC Asia-Pacific), 2025",
    teaser: {
      image: "assets/teasers/wpt.png",
      alt: "Circuit diagram of the proposed wireless power transfer system: an inverter with LCC compensation and switched capacitors drives a transmitter coil, which couples at frequencies f1 and f2 to two receiver coils, each with a capacitor, rectifier and load.",
    },
    links: {
      paper: "https://ieeexplore.ieee.org/abstract/document/11344946",
    },
  },
];
