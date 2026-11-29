// Zentrale Angaben der Website.
// ⚠ PLATZHALTER vor dem Livegang ersetzen: Anschrift (Impressum!), Aufsichtsbehörde, Domain.

export const site = {
  name: 'Claras Energietempel',
  /** Schreibweise im Logo (wie auf dem Flyer) */
  logoName: "Clara's Energietempel",
  claim: 'Emotion Code®, Body Code® & Belief Code®',
  description:
    'Claras Energietempel – Clarissa Apel begleitet Menschen und Tiere mit dem Emotion Code®, Body Code® und Belief Code® nach Dr. Bradley Nelson. Sitzungen vor Ort oder aus der Ferne per Telefon.',
  owner: 'Clarissa Apel',
  email: 'Claras-Energietempel@t-online.de',
  phone: { display: '09561 / 429656', href: '+499561429656' },
  mobile: { display: '0151 / 40323924', href: '+4915140323924' },
  /** PLATZHALTER – echte Anschrift eintragen (Pflichtangabe im Impressum) */
  address: { street: 'Straße Hausnummer', zip: 'PLZ', city: 'Ort', country: 'DE' },
  /** PLATZHALTER – in Bayern z. B. „das Bayerische Landesamt für Datenschutzaufsicht (BayLDA)“ */
  dataProtectionAuthority: 'die Datenschutz-Aufsichtsbehörde des Bundeslands',
  /** = stone in tailwind.config.mjs */
  themeColor: '#edeee7',
};

export const nav = [
  { href: '/', label: 'Startseite' },
  { href: '/ueber-mich', label: 'Über mich' },
  { href: '/#methoden', label: 'Methoden' },
  { href: '/#ablauf', label: 'Ablauf' },
  { href: '/#fragen', label: 'Fragen' },
  { href: '/kontakt', label: 'Kontakt' },
];
