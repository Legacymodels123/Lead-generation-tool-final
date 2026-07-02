export const loopwerkSettings = {
  siteName: "Loopwerk",
  tagline: "Installatie en onderhoud voor verwarming en sanitair",
  locale: "nl-NL",
  contact: {
    phone: "0541 123 456",
    phoneHref: "tel:+31541123456",
    email: "info@loopwerk.nl",
    emailHref: "mailto:info@loopwerk.nl",
    address: {
      street: "Industrieweg 14",
      city: "Winterswijk",
      postalCode: "7102 BL",
    },
    responseTime: "Binnen 24 uur reactie op werkdagen",
  },
  company: {
    foundedYear: 2012,
    teamSize: 8,
    installationsCompleted: 450,
    serviceRadiusKm: 40,
  },
  navigation: [
    { label: "Diensten", href: "/diensten" },
    { label: "Over ons", href: "/over-ons" },
    { label: "Contact", href: "/contact" },
  ],
  metadata: {
    title: "Loopwerk — Installatie en onderhoud",
    description:
      "Loopwerk plaatst en onderhoudt verwarming en sanitair in Winterswijk en omgeving. 450 installaties sinds 2012.",
    ogImage: "/loopwerk/og.png",
  },
} as const;

export type LoopwerkSettings = typeof loopwerkSettings;
