// Disciplines used by the hero buttons, the portfolio list, the contact form, the About page and
// the gallery pages (/weddings, /family, /business). Every text has an English and a Dutch version.
export const CATS = [
  {
    id: "business",
    t: { en: "Business", nl: "Zakelijk" },
    text: {
      en: "New photos for your socials or website: your business, your team and your products.",
      nl: "Nieuwe foto's voor je socials of website: je zaak, je team en je producten.",
    },
    headline: {
      en: "Brands, told the way they feel from the inside.",
      nl: "Je zaak, zoals ze aanvoelt van binnenuit.",
    },
    intro: {
      en: "Want to put your business in the spotlight with fresh photos for your socials or website? Together we capture your company, your team and your products in one session.",
      nl: "Wil je je zaak in de kijker zetten met nieuwe foto's voor je socials of website? Samen leggen we je bedrijf, je personeel en je producten vast in één sessie.",
    },
  },
  {
    id: "weddings",
    t: { en: "Weddings", nl: "Huwelijk" },
    text: {
      en: "The whole day, from the first nerves to the last dance, told quietly and honestly.",
      nl: "De hele dag, van de eerste zenuwen tot de laatste dans, rustig en eerlijk verteld.",
    },
    headline: { en: "Your day, as it really felt.", nl: "Jullie dag, zoals hij echt voelde." },
    intro: {
      en: "I'd love to join you on your big day, so afterwards you have a carefree gallery to look back on with a huge smile. A wedding gift is always included.",
      nl: "Ik loop graag jullie grote dag mee, zodat jullie achteraf een zorgeloze galerij hebben om met een gigantische glimlach op terug te kijken. Een huwelijkscadeau is altijd inbegrepen.",
    },
  },
  {
    id: "family",
    t: { en: "Family", nl: "Familie" },
    text: {
      en: "Communions, pregnancies, newborns, engagements, love shoots, four-legged friends and the whole family.",
      nl: "Communies, zwangerschappen, newborns, verlovingen, loveshoots, je viervoeter en de hele familie.",
    },
    headline: {
      en: "The little everyday, made to last.",
      nl: "Het kleine alledaagse, voor altijd.",
    },
    intro: {
      en: "A communion, pregnancy, newborn, engagement or love shoot, photos with your four-legged friend or the whole family: it all fits in a relaxed lifestyle session where everyone can simply be themselves.",
      nl: "Een communie, zwangerschap, newborn, verloving of loveshoot, foto's met je viervoeter of met de hele familie: het past allemaal in een ontspannen lifestyle shoot waarin iedereen gewoon zichzelf kan zijn.",
    },
  },
];

// Team members on the About page (section currently hidden). Placeholder names: replace them.
// Photos: add portraits to src/assets/team/ named 1-name.jpg, 2-name.jpg, ... (matched in order).
export const TEAM = [
  {
    name: "[Name]",
    role: "Founder & photographer",
    bio: "A short line about who they are, what they love to shoot and what clients can expect.",
  },
  {
    name: "[Name]",
    role: "Videographer",
    bio: "A short line about who they are, what they love to film and how they work on the day.",
  },
  {
    name: "[Name]",
    role: "Second shooter & editor",
    bio: "A short line about who they are and the part they play in every story.",
  },
];

export const catById = (id) => CATS.find((c) => c.id === id);
