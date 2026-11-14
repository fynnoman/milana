export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mb-zahnabrechnung.de";

export const SITE = {
  url: SITE_URL,
  brand: "MB Zahnabrechnung",
  legalName: "Milana Kollmann · Zahnärztliche Abrechnung",
  owner: {
    name: "Milana Kollmann",
    jobTitle: "Zahnärztliche Abrechnung",
  },
  contact: {
    email: "info@mb-zahnabrechnung.de",
    emailHref: "mailto:info@mb-zahnabrechnung.de",
    phone: "+49 153 10299142",
    phoneHref: "tel:+4915310299142",
  },
  address: {
    streetAddress: "Etzelbachstr. 11",
    postalCode: "66809",
    addressLocality: "Nalbach",
    addressRegion: "Saarland",
    addressCountry: "DE",
  },
  areaServed: {
    primary: "Deutschland",
    local: "Saarland",
    cityFocus: "Saarlouis",
  },
  softwares: [
    "CHARLY",
    "DAMPSOFT DS-Win-Plus",
    "evident",
    "ivoris",
    "Z1",
    "LinuDent",
  ],
} as const;

export const SERVICES = [
  {
    slug: "privatabrechnung",
    n: "01",
    title: "Privatabrechnung",
    short: "Privatabrechnung",
    lead: "GOZ · GOÄ · BEB · BEL II",
    intro:
      "Externe Privatabrechnung für Zahnarztpraxen, remote in Ihrer Praxissoftware. Jede Position wird geprüft, §2-Begründungen werden sauber ausformuliert, Analogpositionen, Materialkosten und das Eigenlabor nach BEL und BEB werden mitgenommen. Monats- oder Quartalsabrechnung nach Ihrem Wunsch.",
    points: [
      "GOZ inklusive §2-Begründungen",
      "Analog- und Verlangensleistungen",
      "Fremd- und Eigenlabor nach BEB und BEL II",
      "Prüfung jeder Position",
      "Monats- oder Quartalsabrechnung",
    ],
    accent: "Kernstück",
  },
  {
    slug: "kzv-abrechnung",
    n: "02",
    title: "KZV-Abrechnung",
    short: "KZV",
    lead: "BEMA · Quartalsabschluss · Gutachten",
    intro:
      "BEMA-Abrechnung für Vertragszahnarztpraxen, inklusive PAR, ZE und KBR. Bei Gutachten bereite ich die Unterlagen sorgfältig auf und begleite den Vorgang bis zur Klärung. Bei Wirtschaftlichkeitsprüfungen stehe ich an Ihrer Seite.",
    points: [
      "PAR- und ZE-Abrechnung",
      "Gutachten-Dossiers vorbereiten",
      "Begleitung im Widerspruchsverfahren",
      "Unterstützung bei Wirtschaftlichkeitsprüfung",
    ],
    accent: "Vertragszahnärztlich",
  },
  {
    slug: "hkp",
    n: "03",
    title: "HKP-Erstellung",
    short: "HKP",
    lead: "Heil- und Kostenpläne · Kostenvoranschläge",
    intro:
      "Prüfung, Erstellung und Überarbeitung von Heil- und Kostenplänen sowie Kostenvoranschlägen für ZE, PAR, KFO und KBR. Auf Wunsch inklusive Alternativplänen und einer verständlichen Patientenerklärung.",
    points: [
      "Heil- und Kostenpläne",
      "Kostenvoranschläge",
      "Alternativpläne für Patient:innen",
      "Klare Patientenkommunikation",
    ],
    accent: "Planungssicher",
  },
  {
    slug: "reklamationsmanagement",
    n: "04",
    title: "Reklamationsmanagement",
    short: "Reklamationen",
    lead: "Erstattungsstellen · Beihilfe · PKV",
    intro:
      "Bei Rechnungskürzungen durch Beihilfestellen oder private Krankenversicherungen schreibe ich die Nachbegründung im Namen der Praxis. Fachlich fundiert, ruhig im Ton, mit Blick auf eine gute Lösung.",
    points: [
      "Prüfberichte lesen und einordnen",
      "Nachbegründungen formulieren",
      "Widerspruch bis zur Klärung",
    ],
    accent: "In Ruhe geklärt",
  },
  {
    slug: "praxisberatung",
    n: "05",
    title: "Praxisberatung",
    short: "Praxisberatung",
    lead: "Prozesse · Leistungserfassung · Dokumentation",
    intro:
      "Gemeinsamer Blick auf Ihre Abrechnungsabläufe und die Übergaben zwischen Behandlung, Assistenz und Verwaltung. Ich kontrolliere die Leistungserfassung und Dokumentation, damit jede erbrachte Leistung sauber bei der Abrechnung ankommt.",
    points: [
      "Kontrolle der Leistungserfassung und Dokumentation",
      "Prozess-Sichtung im Abrechnungsablauf",
      "Klare Schnittstellen zwischen den Rollen",
      "Ruhige Umsetzung Schritt für Schritt",
    ],
    accent: "Nah an der Praxis",
  },
] as const;

export type Service = (typeof SERVICES)[number];
