// Inhalte der Startseite – Texte aus dem Flyer.
// Gesundheitsbezogene Werbung: keine Heilversprechen formulieren (HWG/UWG), Hinweis immer mitführen.

export const methoden = [
  {
    nr: 'I',
    id: 'emotion-code',
    title: 'Emotion Code®',
    claim: 'Eingeschlossene Emotionen lösen',
    text: 'Manchmal tragen wir unbewusst alte Emotionen in uns, die Energie und Lebensfreude nehmen. Mit dem Emotion Code® können solche eingeschlossenen Emotionen gefunden und gelöst werden – auch eine sogenannte Herzmauer, die sich nach Dr. Nelson als Schutz um das Herz bilden kann.',
  },
  {
    nr: 'II',
    id: 'body-code',
    title: 'Body Code®',
    claim: 'Innere Blockaden ausgleichen',
    text: 'Der Body Code® schließt die Arbeit mit dem Emotion Code® ein und betrachtet zusätzlich weitere Bereiche, etwa Energien, Kreisläufe und Systeme, Ernährung und Lebensstil. So entsteht Raum für Leichtigkeit und innere Balance.',
  },
  {
    nr: 'III',
    id: 'belief-code',
    title: 'Belief Code®',
    claim: 'Hinderliche Glaubenssätze erkennen',
    text: 'Mit dem Belief Code® kann ich bei Ihnen fehlerhafte Glaubenssysteme lösen, um Körper und Seele in Einklang zu bringen.',
  },
];

export const fuerWen = [
  'Menschen, die sich mehr innere Balance und Ausgeglichenheit wünschen',
  'Alle, die ihre Lebensfreude stärken und mehr Leichtigkeit in ihren Alltag einladen möchten',
  'Personen, die ihr allgemeines Wohlbefinden und ihre innere Harmonie wiederherstellen wollen',
  'Tiere – auch unsere tierischen Begleiter können eingeschlossene Emotionen tragen',
];

export const anwendungen = [
  'emotionale Belastungen, Stress und innere Unruhe',
  'einschränkende Glaubenssätze und blockierende Muster',
  'energetische Dysbalancen im körperlichen, emotionalen oder mentalen Bereich',
  'der Wunsch nach persönlicher Weiterentwicklung und innerer Balance',
];

export const ablauf = [
  {
    title: 'Ihr Anliegen',
    text: 'Am Anfang einer Sitzung schauen wir gemeinsam, welches Anliegen und Ziel für Sie im Vordergrund steht.',
  },
  {
    title: 'Die Verbindung',
    text: 'Danach verbinde ich mich mit Ihrem Unterbewusstsein und lasse mir behutsam zeigen, wo ich Sie am besten unterstützen kann.',
  },
  {
    title: 'Das Lösen',
    text: 'Schritt für Schritt dürfen Blockaden, alte Muster oder belastende Emotionen bewusst werden und sich lösen.',
  },
];

// Häufige Fragen – Startseite (Akkordeon + FAQPage-Daten für Suchmaschinen).
// Dauer/Kosten bewusst offen gelassen – bei Bedarf konkrete Angaben ergänzen.
export const faq = [
  {
    frage: 'Was ist der Emotion Code®?',
    antwort:
      'Der Emotion Code® ist eine energetische Methode nach Dr. Bradley Nelson. Ziel ist es, eingeschlossene Emotionen aufzuspüren, die unbewusst Energie und Lebensfreude nehmen können, und diese sanft zu lösen. Body Code® und Belief Code® bauen darauf auf und betrachten zusätzlich weitere Ebenen.',
  },
  {
    frage: 'Was ist eine Herzmauer?',
    antwort:
      'Die Herzmauer (englisch Heart-Wall) ist ein zentraler Begriff von Dr. Bradley Nelson. Er beschreibt damit eine energetische Schutzmauer aus eingeschlossenen Emotionen, die das Unterbewusstsein nach seelischen Verletzungen um das Herz aufbauen kann. Sie soll vor weiterem Schmerz schützen, kann aber auch Nähe und Lebensfreude dämpfen. Im Emotion Code® kann sie Schritt für Schritt gelöst werden. Ausführlich beschreibt Dr. Nelson sie in seinen Büchern „Der Emotionscode“ und „The Heart Code“.',
  },
  {
    frage: 'Muss ich für eine Sitzung zu Ihnen kommen?',
    antwort:
      'Nein. Die Sitzungen können vor Ort stattfinden oder aus der Ferne per Festnetz oder Handy durchgeführt werden. Sie suchen sich einfach einen ruhigen Platz, an dem Sie ungestört sind.',
  },
  {
    frage: 'Arbeiten Sie auch mit Tieren?',
    antwort:
      'Ja. Mein eigener Weg zum Emotion Code® begann mit unserem Hund – deshalb liegt mir die Arbeit mit Tieren besonders am Herzen. Ich begleite Menschen und Tiere gleichermaßen.',
  },
  {
    frage: 'Welche Methode ist für mich die richtige?',
    antwort:
      'Das müssen Sie vorab nicht wissen. Im Gespräch zu Beginn klären wir Ihr Anliegen, und in der Sitzung zeigt sich, ob der Emotion Code®, der Body Code® oder der Belief Code® passt. Ich bin in allen drei Stufen zertifiziert.',
  },
  {
    frage: 'Wie lange dauert eine Sitzung und was kostet sie?',
    antwort:
      'Das hängt von Ihrem Anliegen ab. Rufen Sie mich gern unverbindlich an oder schreiben Sie mir – dann besprechen wir Dauer und Kosten ganz in Ruhe.',
  },
  {
    frage: 'Ersetzt die Energiearbeit eine ärztliche Behandlung?',
    antwort:
      'Nein. Die angebotenen Methoden sind energetische Anwendungen und ersetzen keine ärztliche Diagnose oder Behandlung. Es wird ausdrücklich kein Heilversprechen abgegeben. Bitte setzen Sie laufende Behandlungen und Medikamente nicht eigenmächtig ab.',
  },
];

// Stimmen von Klientinnen und Klienten – PLATZHALTER, vor dem Livegang durch echte Rückmeldungen ersetzen.
// • Nur mit schriftlicher Einwilligung veröffentlichen (DSGVO); Vorname + Initial reicht.
// • Heilmittelwerbegesetz § 11: keine Heilung von Beschwerden schildern lassen, sondern das Erleben
//   der Sitzung (z. B. „ruhiger“, „leichter“, „gut aufgehoben“). Im Zweifel kürzen.
// • Echte Stimme eingetragen? Dann `platzhalter: false` setzen. Solange eine Stimme Platzhalter ist,
//   wird sie auf der Seite gestrichelt markiert und der Build gibt eine Warnung aus.
export const stimmen = [
  {
    platzhalter: true,
    text: 'Hier steht die Rückmeldung einer Klientin in ihren eigenen Worten: zwei bis vier Sätze darüber, wie sie die Sitzung erlebt hat und wie sie sich danach gefühlt hat.',
    name: 'Vorname N.',
    kontext: 'Sitzung vor Ort',
  },
  {
    platzhalter: true,
    text: 'Hier steht eine Stimme zu einer Fernsitzung per Telefon: zum Beispiel, wie vertraut sich das Gespräch angefühlt hat, obwohl man sich nicht gegenübersaß.',
    name: 'Vorname N.',
    kontext: 'Sitzung per Telefon',
  },
  {
    platzhalter: true,
    text: 'Hier steht die Rückmeldung einer Tierhalterin oder eines Tierhalters: was sie bei ihrem Tier während oder nach der Sitzung beobachtet haben.',
    name: 'Vorname N. mit Hund/Katze/Pferd',
    kontext: 'Sitzung für ein Tier',
  },
];
