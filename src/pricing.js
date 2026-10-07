// Packages shown in the "Investment" section of each gallery page, in English and Dutch.
// Only the €250 starting price is real. The other prices and all the inclusions are
// placeholders: replace them with your own before launch.
// Belgian law: prices shown to consumers must include VAT.
export const VAT_NOTE = {
  en: "All prices include 21% VAT. Travel within 30 km is included.",
  nl: "Alle prijzen inclusief 21% btw. Verplaatsing binnen 30 km inbegrepen.",
};

export const PRICING = {
  weddings: [
    {
      name: { en: "Essential", nl: "Essentieel" },
      price: 250,
      note: {
        en: "For intimate ceremonies and city hall weddings.",
        nl: "Voor intieme ceremonies en een huwelijk op het stadhuis.",
      },
      features: {
        en: [
          "1 hour of coverage",
          "Ceremony & couple portraits",
          "50+ edited photos",
          "Online gallery",
        ],
        nl: [
          "1 uur fotografie",
          "Ceremonie & koppelportretten",
          "50+ bewerkte foto's",
          "Online galerij",
        ],
      },
    },
    {
      name: { en: "Half day", nl: "Halve dag" },
      price: 1250,
      note: {
        en: "From the ceremony through the reception.",
        nl: "Van de ceremonie tot en met de receptie.",
      },
      features: {
        en: [
          "5 hours of coverage",
          "Ceremony, portraits & reception",
          "300+ edited photos",
          "Online gallery & sneak peek within a week",
        ],
        nl: [
          "5 uur fotografie",
          "Ceremonie, portretten & receptie",
          "300+ bewerkte foto's",
          "Online galerij & sneak peek binnen een week",
        ],
      },
      featured: true,
    },
    {
      name: { en: "Full day", nl: "Volledige dag" },
      price: 2250,
      note: {
        en: "The whole story, from getting ready to the first dance.",
        nl: "Het hele verhaal, van de voorbereidingen tot de openingsdans.",
      },
      features: {
        en: [
          "10 hours of coverage",
          "Getting ready to first dance",
          "600+ edited photos",
          "Engagement shoot included",
        ],
        nl: [
          "10 uur fotografie",
          "Van voorbereidingen tot openingsdans",
          "600+ bewerkte foto's",
          "Verlovingsshoot inbegrepen",
        ],
      },
    },
  ],
  family: [
    {
      name: { en: "Mini", nl: "Mini" },
      price: 250,
      note: { en: "A short, relaxed session outdoors.", nl: "Een korte, ontspannen shoot buiten." },
      features: {
        en: ["30 minutes", "1 location", "15 edited photos", "Online gallery"],
        nl: ["30 minuten", "1 locatie", "15 bewerkte foto's", "Online galerij"],
      },
    },
    {
      name: { en: "Classic", nl: "Klassiek" },
      price: 395,
      note: {
        en: "Time for everyone, including grandparents.",
        nl: "Tijd voor iedereen, ook voor de grootouders.",
      },
      features: {
        en: ["1 hour", "At home or outdoors", "40 edited photos", "Online gallery"],
        nl: ["1 uur", "Thuis of buiten", "40 bewerkte foto's", "Online galerij"],
      },
      featured: true,
    },
    {
      name: { en: "Newborn", nl: "Newborn" },
      price: 450,
      note: {
        en: "Gentle, unhurried newborn session at home.",
        nl: "Een rustige newbornshoot bij jullie thuis, zonder haast.",
      },
      features: {
        en: ["Up to 2.5 hours", "At your home", "30 edited photos", "Family photos included"],
        nl: ["Tot 2,5 uur", "Bij jullie thuis", "30 bewerkte foto's", "Gezinsfoto's inbegrepen"],
      },
    },
  ],
  business: [
    {
      name: { en: "Portrait", nl: "Portret" },
      price: 250,
      note: {
        en: "Professional headshots for one person.",
        nl: "Professionele portretfoto's voor één persoon.",
      },
      features: {
        en: [
          "45 minutes",
          "On location or at your office",
          "5 edited portraits",
          "Web & print license",
        ],
        nl: [
          "45 minuten",
          "Op locatie of op kantoor",
          "5 bewerkte portretten",
          "Licentie voor web & print",
        ],
      },
    },
    {
      name: { en: "Team", nl: "Team" },
      price: 650,
      note: {
        en: "Consistent portraits for your whole team.",
        nl: "Portretten in één stijl voor je hele team.",
      },
      features: {
        en: ["Half day", "Up to 15 people", "3 edited photos per person", "Web & print license"],
        nl: [
          "Halve dag",
          "Tot 15 personen",
          "3 bewerkte foto's per persoon",
          "Licentie voor web & print",
        ],
      },
      featured: true,
    },
    {
      name: { en: "Brand story", nl: "Brand story" },
      price: 1200,
      note: {
        en: "Imagery for your website, socials and campaigns.",
        nl: "Beelden voor je website, socials en campagnes.",
      },
      features: {
        en: ["Full day", "Concept & shot list", "80+ edited photos", "Short video on request"],
        nl: [
          "Volledige dag",
          "Concept & shotlist",
          "80+ bewerkte foto's",
          "Korte video op aanvraag",
        ],
      },
    },
  ],
};

const euro = new Intl.NumberFormat("nl-BE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});
export const formatPrice = (amount) => euro.format(amount);
export const startingPrice = (id) => Math.min(...PRICING[id].map((p) => p.price));
