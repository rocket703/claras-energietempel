# Claras Energietempel – Website

Website für Clarissa Apel (Emotion Code®, Body Code®, Belief Code®). Entstanden aus dem
Kursanbieter-Template „Lichtung“: [Astro](https://astro.build) (statisch) + Tailwind, Hosting auf Cloudflare Pages.
Blog, Termine und /admin wurden entfernt.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## Seiten

| Route | Inhalt |
|---|---|
| `/` | Hero (Emblem) · **Wer** · **Was** (#methoden) · **Mit wem** (#fuer-wen) · **Ablauf** (#ablauf) · **FAQ** (#faq) · Kontakt-Aufruf |
| `/ueber-mich` | Geschichte, Stationen, Zertifizierung |
| `/kontakt` | Telefon, Mobil, E-Mail, Formular |
| `/impressum`, `/datenschutz`, `/404` | |

## Wo was steht

- `src/config/site.ts` – Name, Kontakt, **Anschrift (Platzhalter!)**, Navigation
- `src/data/inhalte.ts` – Methoden, Für wen, Anwendungsgebiete, Ablauf, FAQ
- `tailwind.config.mjs` – Farben (`brand` Waldgrün, `gold` Lebensbaum, `paper`, `ink`)
- `src/styles/global.css` – Schriften (Marcellus, DM Sans, Cormorant Italic – selbst gehostet), Bausteine
- `src/components/Lebensbaum.astro` – Baum-Motiv (SVG), `Emblem.astro` – rundes Logo wie Flyer-Titel, `Logo.astro` – Kopfzeile
- `src/components/BildPlatzhalter.astro` – markiert fehlende Fotos (Startseite „Clarissa mit Hund“, Über mich „Porträt“)
- `public/og-image.png`, `favicon.svg`, `apple-touch-icon.png` – aus dem Lebensbaum generiert

## Formular

Sendet per `POST` an `PUBLIC_FORM_ACTION` (Mailtory, siehe `.env.example`). Ohne Variable öffnet sich das E-Mail-Programm.

## Vor dem Livegang

- [ ] Anschrift in `site.ts` (Impressum-Pflicht) und Aufsichtsbehörde eintragen
- [ ] Domain prüfen: `astro.config.mjs` und `public/robots.txt` (aktuell `www.claras-energietempel.de`)
- [ ] Echte Fotos statt `BildPlatzhalter`; Logo als Vektordatei, falls vorhanden
- [ ] FAQ „Dauer und Kosten“ ggf. konkretisieren
- [ ] Texte mit der Kundin abstimmen (keine Heilversprechen – HWG), Impressum & Datenschutz rechtlich prüfen
- [ ] Formular auf der Live-Domain testen
