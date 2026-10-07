// Packages shown in the "Investment" section of each gallery page.
// Only the €250 starting price is real. The other prices and all the inclusions are
// placeholders: replace them with your own before launch.
// Belgian law: prices shown to consumers must include VAT.
export const VAT_NOTE = "All prices include 21% VAT. Travel within 30 km is included.";

export const PRICING = {
  weddings: [
    {
      name: "Essential",
      price: 250,
      note: "For intimate ceremonies and city hall weddings.",
      features: [
        "1 hour of coverage",
        "Ceremony & couple portraits",
        "50+ edited photos",
        "Online gallery",
      ],
    },
    {
      name: "Half day",
      price: 1250,
      note: "From the ceremony through the reception.",
      features: [
        "5 hours of coverage",
        "Ceremony, portraits & reception",
        "300+ edited photos",
        "Online gallery & sneak peek within a week",
      ],
      featured: true,
    },
    {
      name: "Full day",
      price: 2250,
      note: "The whole story, from getting ready to the first dance.",
      features: [
        "10 hours of coverage",
        "Getting ready to first dance",
        "600+ edited photos",
        "Engagement shoot included",
      ],
    },
  ],
  family: [
    {
      name: "Mini",
      price: 250,
      note: "A short, relaxed session outdoors.",
      features: ["30 minutes", "1 location", "15 edited photos", "Online gallery"],
    },
    {
      name: "Classic",
      price: 395,
      note: "Time for everyone, including grandparents.",
      features: ["1 hour", "At home or outdoors", "40 edited photos", "Online gallery"],
      featured: true,
    },
    {
      name: "Newborn",
      price: 450,
      note: "Gentle, unhurried newborn session at home.",
      features: ["Up to 2.5 hours", "At your home", "30 edited photos", "Family photos included"],
    },
  ],
  business: [
    {
      name: "Portrait",
      price: 250,
      note: "Professional headshots for one person.",
      features: [
        "45 minutes",
        "On location or at your office",
        "5 edited portraits",
        "Web & print license",
      ],
    },
    {
      name: "Team",
      price: 650,
      note: "Consistent portraits for your whole team.",
      features: [
        "Half day",
        "Up to 15 people",
        "3 edited photos per person",
        "Web & print license",
      ],
      featured: true,
    },
    {
      name: "Brand story",
      price: 1200,
      note: "Imagery for your website, socials and campaigns.",
      features: ["Full day", "Concept & shot list", "80+ edited photos", "Short video on request"],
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
