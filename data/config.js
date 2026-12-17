/* ==========================================================================
   Site configuration: personal information, links, biography, people.
   Edit this file to update anything about you. Every page reads from it.

   Conventions used across the data files
   - A link set to null or "" is never rendered as a link (no broken links).
   - Text wrapped in [[double brackets]] is a placeholder. While
     showPlaceholders is true it is shown highlighted; set it to false
     before deploying and anything still marked as a placeholder is hidden.
   ========================================================================== */

window.SITE = {
  // Turn off before going public. Placeholder items are then hidden.
  showPlaceholders: false,

  name: "Eli Underwood",
  // Name variants that should be bolded in author lists.
  selfNames: ["Eli Underwood", "Eli A. Underwood"],

  // Email is stored in two parts and assembled in the browser,
  // which keeps the plain address out of the HTML source.
  email: { user: "eli.underwood", domain: "duke.edu" },

  links: {
    scholar: "https://scholar.google.com/citations?user=9uhb-OAAAAAJ&hl=en",
  },

  // Homepage biography. Plain HTML; {Name} tokens link to entries in `people`.
  // A string is a paragraph; an array of strings is a bulleted list.
  bio: [
    `I'm a senior at {Duke University} studying electrical engineering and computer science with a concentration in machine learning. My research interests lie in computer vision, particularly 3D reconstruction, generative modeling, and visual perception across diverse sensing modalities. I'm especially interested in combining learned priors from large-scale pretrained models with physical measurements and geometric constraints to enable new capabilities in reconstruction and perception.`,
    `During my time as an undergraduate, I've been fortunate to work with:`,
    [
      `Prof. {Leslie Collins}'s {Applied Machine Learning Lab} at Duke, on label-efficient learning for synthetic aperture radar.`,
      `Prof. {Ramesh Raskar}'s {Camera Culture Group} at the {MIT Media Lab}, on generative 3D scene reconstruction from a single viewpoint using video diffusion and two-bounce LiDAR.`,
      `Prof. {Matias Di Martino} in the {Brain Stimulation Engineering Lab} at Duke, on joint alignment and reconstruction of incomplete point clouds using 3D morphable models.`,
      `Dr. {Marc Bosch} in the {Intelligent Systems Center} at {Johns Hopkins University Applied Physics Laboratory}, on perceptual similarity for remote sensing imagery using large-scale pretrained model priors.`,
    ],
  ],

  // People, groups, and institutions. Used by the bio, author lists and
  // experience entries. A null url renders the name as plain text.
  people: {
    "Duke University": "https://www.duke.edu/",
    "Leslie Collins": "https://ece.duke.edu/people/leslie-collins/",
    "Leslie M. Collins": "https://ece.duke.edu/people/leslie-collins/",
    "Applied Machine Learning Lab": "https://amll.pratt.duke.edu/",
    "Matias Di Martino": "https://matiasdm.github.io/",
    "J. Matias Di Martino": "https://matiasdm.github.io/",
    "Angel V. Peterchev": "https://bme.duke.edu/people/angel-peterchev/",
    "Brain Stimulation Engineering Lab": "https://sites.google.com/view/bsel/research",
    "Ramesh Raskar": "https://www.media.mit.edu/people/raskar/overview/",
    "Camera Culture Group": "https://www.media.mit.edu/groups/camera-culture/overview/",
    "MIT Media Lab": "https://www.media.mit.edu/",
    "Tzofi Klinghoffer": "https://www.tzofi.com/",
    "Johns Hopkins University Applied Physics Laboratory": "https://www.jhuapl.edu/",
    "Intelligent Systems Center": "https://www.jhuapl.edu/work/labs-and-facilities/intelligent-systems-center",
    "Marc Bosch": "https://scholar.google.com/citations?user=mjlhwZEAAAAJ&hl=en",
  },


  // Hidden entirely while empty. Add verified entries only, e.g.
  // { year: "2026", text: "Name of award, granting body" }
  honors: [],

  lastUpdated: "December 2026",
};
