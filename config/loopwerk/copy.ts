import { loopwerkSettings } from "./settings";

const { company, contact } = loopwerkSettings;

export const loopwerkCopy = {
  common: {
    ctaContact: "Neem contact op",
    ctaCall: `Bel ${contact.phone}`,
    ctaServices: "Bekijk diensten",
    liveBadge: "Vandaag bereikbaar",
  },
  home: {
    meta: {
      title: "Loopwerk — Verwarming en sanitair, goed geïnstalleerd",
      description: `Installatiebedrijf in Winterswijk. ${company.installationsCompleted} installaties sinds ${company.foundedYear}.`,
    },
    hero: {
      title: "Verwarming en sanitair, goed geïnstalleerd",
      subtitle: `Sinds ${company.foundedYear} doen we ${company.installationsCompleted} installaties per jaar in een straal van ${company.serviceRadiusKm} km rond Winterswijk. Geen verrassingen op de factuur.`,
      handwrittenAccent: "meten, monteren, klaar",
      ctaPrimary: "Plan een afspraak",
      ctaSecondary: "Bekijk wat we doen",
    },
    services: {
      title: "Wat we voor je doen",
      items: [
        {
          title: "CV-ketel en warmtepomp",
          description:
            "Plaatsing van ketels en warmtepompen van Nefit, Vaillant en Daikin. Gemiddeld 1 dag werk per installatie.",
        },
        {
          title: "Onderhoud en storingsdienst",
          description:
            "Jaarlijks onderhoud voor 180 vaste klanten. Storing? We bellen je terug binnen 4 uur op werkdagen.",
        },
        {
          title: "Sanitair en leidingwerk",
          description:
            "Badkamer, keuken en leidingen. Laatste project: 3 badkamers in 2 weken in een rijtjeswoning.",
        },
      ],
    },
    proof: {
      title: "Cijfers uit de werkplaats",
      stats: [
        { value: String(company.foundedYear), label: "Opgericht" },
        { value: String(company.teamSize), label: "Monteurs en planners" },
        { value: String(company.installationsCompleted), label: "Installaties afgerond" },
        { value: `${company.serviceRadiusKm} km`, label: "Werkgebied rond Winterswijk" },
      ],
    },
    cta: {
      title: "Vertel wat er moet gebeuren",
      description: `${contact.responseTime}. Je spreekt direct met een planner, niet met een callcenter.`,
    },
  },
  diensten: {
    meta: {
      title: "Diensten — Loopwerk",
      description:
        "CV-ketel, warmtepomp, onderhoud en sanitair. Vaste prijzen waar mogelijk, altijd met offerte vooraf.",
    },
    hero: {
      title: "Diensten",
      subtitle: "Drie hoofdlijnen. Alles met offerte en planning vooraf.",
    },
    items: [
      {
        title: "CV-ketel plaatsen of vervangen",
        description:
          "We verwijderen je oude ketel, plaatsen de nieuwe en leggen het af op gas en rookgas. Meestal klaar in 1 werkdag.",
        priceHint: "Vanaf €2.400 inclusief montage (ketel afhankelijk)",
      },
      {
        title: "Warmtepomp",
        description:
          "Hybride of volledig elektrisch. We meten eerst je woning en rekenen het rendement door met je huidige gasverbruik.",
        priceHint: "Indicatie na gratis intake op locatie",
      },
      {
        title: "Onderhoudscontract",
        description:
          "Jaarlijkse controle, prioriteit bij storing en 10% korting op onderdelen. 180 klanten lopen dit contract.",
        priceHint: "€149 per jaar voor een CV-ketel",
      },
      {
        title: "Sanitair en renovatie",
        description:
          "Van een losse kraan tot een complete badkamer. We coördineren tegelzetter en loodgieter als je dat wilt.",
        priceHint: "Offerte binnen 3 werkdagen na opname",
      },
    ],
    cta: {
      title: "Welke klus heb je?",
      description: "Stuur een foto of beschrijf het probleem. We bellen je terug met een plan.",
      handwrittenAccent: "foto helpt",
    },
  },
  overOns: {
    meta: {
      title: "Over ons — Loopwerk",
      description: `Team van ${company.teamSize} mensen in Winterswijk. Installatiebedrijf sinds ${company.foundedYear}.`,
    },
    hero: {
      title: "Over Loopwerk",
      subtitle: `Een werkplaats met ${company.teamSize} mensen. Geen verkoopkantoor, wel een magazijn vol onderdelen.`,
    },
    story: {
      paragraphs: [
        `Loopwerk startte in ${company.foundedYear} als eenmanszaak in Winterswijk. Nu zijn we met ${company.teamSize} monteurs, planners en een magazijnmedewerker.`,
        `We doen gemiddeld ${Math.round(company.installationsCompleted / (2026 - company.foundedYear))} installaties per jaar in een straal van ${company.serviceRadiusKm} kilometer. Dat zijn vooral CV-ketels, warmtepompen en badkamers.`,
        "Je spreekt altijd met iemand die het werk kent. Geen scripts, geen wachtrij. Als we iets niet goed doen, komen we terug tot het klopt.",
      ],
    },
    values: {
      title: "Hoe we werken",
      items: [
        {
          title: "Offerte vooraf",
          description: "Je krijgt een vaste prijs of een heldere ureninschatting. Geen meerwerk zonder overleg.",
        },
        {
          title: "Eigen bus en voorraad",
          description: "4 servicebussen en 1.200 onderdelen op voorraad. Minder wachten op bestellingen.",
        },
        {
          title: "Terugkomen als het moet",
          description: "Garantie op montage: 2 jaar. Bij een fout van ons lossen we het op zonder discussie.",
        },
      ],
    },
    cta: {
      title: "Kom langs in de werkplaats",
      description: "Op afspraak kun je ons magazijn en een lopend project bekijken.",
      handwrittenAccent: "op afspraak",
    },
  },
  contact: {
    meta: {
      title: "Contact — Loopwerk",
      description: `Bel ${contact.phone} of mail ${contact.email}. ${contact.responseTime}.`,
    },
    hero: {
      title: "Contact",
      subtitle: contact.responseTime,
    },
    form: {
      title: "Stuur je vraag",
      description: "Vul het formulier in. We bellen je terug met een concreet voorstel.",
      fields: {
        name: "Naam",
        phone: "Telefoon",
        email: "E-mail",
        message: "Wat moet er gebeuren?",
      },
      submit: "Verstuur bericht",
      note: "We gebruiken je gegevens alleen om op je vraag te reageren.",
    },
    direct: {
      title: "Direct bereikbaar",
      phoneLabel: "Telefoon",
      emailLabel: "E-mail",
      addressLabel: "Werkplaats",
      hoursLabel: "Openingstijden kantoor",
      hours: "Ma–vr 07:30–17:00",
    },
  },
  footer: {
    rights: `© ${new Date().getFullYear()} Loopwerk`,
    loginLabel: "Medewerkers",
    loginHref: "/login",
  },
} as const;

export type LoopwerkCopy = typeof loopwerkCopy;
