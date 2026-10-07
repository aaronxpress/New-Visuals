// Disciplines used by the hero buttons, the portfolio list, the contact tabs, the About page and
// the gallery pages (/weddings, /family, /business). Placeholder copy: replace with your own.
export const CATS = [
  {
    id: "business",
    t: "Business",
    text: "New photos for your socials or website: your business, your team and your products.",
    headline: "Brands, told the way they feel from the inside.",
    intro:
      "Want to put your business in the spotlight with fresh photos for your socials or website? Together we capture your company, your team and your products in one session.",
  },
  {
    id: "weddings",
    t: "Weddings",
    text: "The whole day, from the first nerves to the last dance, told quietly and honestly.",
    headline: "Your day, as it really felt.",
    intro:
      "I'd love to join you on your big day, so afterwards you have a carefree gallery to look back on with a huge smile. A wedding gift is always included.",
  },
  {
    id: "family",
    t: "Family",
    text: "Communions, pregnancies, newborns, engagements, love shoots, four-legged friends and the whole family.",
    headline: "The little everyday, made to last.",
    intro:
      "A communion, pregnancy, newborn, engagement or love shoot, photos with your four-legged friend or the whole family: it all fits in a relaxed lifestyle session where everyone can simply be themselves.",
  },
];

// Team members on the About page. Placeholder names: replace with your own.
// Photos: add portraits to src/assets/team/ named 1-name.jpg, 2-name.jpg, ... (they're matched to
// this list in order). Without a photo, a placeholder frame is shown.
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
