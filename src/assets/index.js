import newborn from "./photos/newborn.jpg";
import bouquet from "./photos/bouquet.jpg";
import ringRose from "./photos/ring-rose.jpg";
import ringsHands from "./photos/rings-hands.jpg";
import phone from "./photos/phone.jpg";
import contactBg from "./photos/contact-bg.jpg";

// Order matters: the collage and portfolio previews pick photos by index.
export const PHOTOS = [newborn, bouquet, ringRose, ringsHands, phone];
export const PHOTO_ALTS = [
  {
    en: "Newborn asleep in his father's arms",
    nl: "Pasgeboren baby slapend in de armen van zijn papa",
  },
  { en: "Pastel wedding bouquet with rings", nl: "Pastelkleurig bruidsboeket met ringen" },
  { en: "Engagement ring resting in a white rose", nl: "Verlovingsring in een witte roos" },
  {
    en: "Wedding rings on the bride and groom's hands",
    nl: "Trouwringen aan de handen van het bruidspaar",
  },
  {
    en: "Hands holding a phone with a studio's Instagram open",
    nl: "Handen met een gsm waarop Instagram openstaat",
  },
];

export const CONTACT_BG = contactBg;
export const HERO_VIDEO = "/hero.mp4";
export const HERO_POSTER = "/poster.jpg";

// Team portraits for the About page, matched to TEAM in src/data.js by file-name order.
const teamModules = import.meta.glob("./team/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
});
export const TEAM_PHOTOS = Object.keys(teamModules)
  .sort()
  .map((path) => teamModules[path]);

// Gallery pages: every image in src/assets/galleries/<category>/ is shown automatically, sorted
// by file name (name them 01-first-look.jpg, 02-....jpg to control the order). The file name
// becomes the alt text, so "02-first-dance.jpg" is described as "First dance".
const toAlt = (path) =>
  path
    .split("/")
    .pop()
    .replace(/\.\w+$/, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());

const collect = (modules) =>
  Object.keys(modules)
    .sort()
    .map((path) => ({ src: modules[path], alt: toAlt(path) }));

const FOLDERS = {
  weddings: collect(
    import.meta.glob("./galleries/weddings/*.{jpg,jpeg,png,webp,avif}", {
      eager: true,
      import: "default",
    }),
  ),
  family: collect(
    import.meta.glob("./galleries/family/*.{jpg,jpeg,png,webp,avif}", {
      eager: true,
      import: "default",
    }),
  ),
  business: collect(
    import.meta.glob("./galleries/business/*.{jpg,jpeg,png,webp,avif}", {
      eager: true,
      import: "default",
    }),
  ),
};

// Until a folder has photos, its page previews the layout with the site's existing photos.
const SAMPLES = [
  ...PHOTOS.map((src, k) => ({ src, alt: PHOTO_ALTS[k] })),
  {
    src: contactBg,
    alt: {
      en: "Black and white detail of flowers and a wedding dress",
      nl: "Zwart-wit detail van bloemen en een trouwjurk",
    },
  },
  {
    src: HERO_POSTER,
    alt: {
      en: "Florist arranging flowers in a bright room",
      nl: "Bloemiste schikt bloemen in een lichte kamer",
    },
  },
];
const SAMPLE_ORDER = {
  weddings: [3, 1, 5, 2, 6, 0, 4],
  family: [0, 6, 1, 4, 3, 5, 2],
  business: [4, 6, 2, 5, 0, 3, 1],
};
const sample = (id) => SAMPLE_ORDER[id].map((k) => SAMPLES[k]);

export const gallery = (id) => (FOLDERS[id].length ? FOLDERS[id] : sample(id));
export const isSampleGallery = (id) => FOLDERS[id].length === 0;
