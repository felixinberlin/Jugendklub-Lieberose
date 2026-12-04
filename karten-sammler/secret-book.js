/**
 * 📕 secret-book.js – „Das Buch der Mysterien und Faszinationen“
 *
 * Wird erst sichtbar, wenn ein Auserwählter eine geheime Lese-Kombination auf dem Tisch bildet.
 */

const GeheimBuch = (() => {
  const TITLE = 'DAS BUCH DER MYSTERIEN UND FASZINATIONEN';

  const CHAPTERS = [
    {
      id: 'cap_1',
      roman: 'I',
      title: 'Kapitel I · Das erste Korn',
      minimalMaisChapter: true,
      image: '../mais.png',
      text: 'Am Anfang war nichts als ein einzelnes Korn in der Mitte des Tisches – still, golden und ganz allein. Wer das Korn versteht, beginnt das Buch zu lesen.',
      match: (slots) => slots[4]?.def.id === 'mais' && slots.every((s, idx) => idx === 4 || !s)
    },
    {
      id: 'cap_2',
      roman: 'II',
      title: 'Kapitel II · Die erste Verfolgung',
      text: 'In der obersten Zeile rannte die Katze der Maus hinterher, doch die grüne Gurke öffnete am Ende der Reihe ein flimmerndes Tor. So lernte die erste Welt, dass Flucht und Tempo der Schlüssel zu neuen Dimensionen sind.',
      match: (slots) => slots[0]?.def.id === 'katze' && slots[1]?.def.id === 'maus' && slots[2]?.def.id === 'gurke'
    },
    {
      id: 'cap_3',
      roman: 'III',
      title: 'Kapitel III · Das Wurzel-Geflüster',
      text: 'Quer durch die zweite Zeile sandte die Donner-Ranke einen Funken zum Pilz im Zentrum, bis der Kristall-Kaktus ihn in tausend Splitter brach. Alle Pflanzen des Multiversums sprechen heimlich unter der Tischplatte miteinander.',
      match: (slots) => slots[3]?.def.id === 'ranke' && slots[4]?.def.id === 'pilz' && slots[5]?.def.id === 'kaktus'
    },
    {
      id: 'cap_4',
      roman: 'IV',
      title: 'Kapitel IV · Zwischen zwei Sekunden',
      text: 'Unten von Platz 7 nach Platz 9 drehte der Käfer das Rad zurück, die Krake hielt den Spalt offen und die Eule blickte hindurch. Wer die untere Zeile zusammenfügt, sieht die unsichtbaren Fäden der Zeit.',
      match: (slots) => slots[6]?.def.id === 'uhr_käfer' && slots[7]?.def.id === 'teleport_krake' && slots[8]?.def.id === 'nebel_eule'
    },
    {
      id: 'cap_5',
      roman: 'V',
      title: 'Kapitel V · Die schräge Glut',
      text: 'Von oben links durch das Herz bis ganz nach unten rechts brannte eine einzige Feuerlinie durch drei Welten. Aus Funken wurde Blüte, aus Blüte wurde die Klinge des Goblins.',
      match: (slots) => slots[0]?.def.id === 'funken_fuchs' && slots[4]?.def.id === 'lava_lotus' && slots[8]?.def.id === 'goblin'
    },
    {
      id: 'cap_6',
      roman: 'VI',
      title: 'Kapitel VI · Das Echo der Münzen',
      text: 'Senkrecht von oben bis ganz nach unten fiel ein einziger Goldtaler – am Kobold vorbei, durch den Schlag der Nachtflügel bis zur Schatzkröte. Selbst Metall hat im Multiversum eine eigene Melodie.',
      match: (slots) => slots[1]?.def.id === 'kobold' && slots[4]?.def.id === 'fledermaus' && slots[7]?.def.id === 'münz_kröte'
    },
    {
      id: 'cap_7',
      roman: 'VII',
      title: 'Kapitel VII · Die sechs Welten in Ordnung',
      text: 'Arena, Pflanzen, Zeit, Drachen, Sagen und zuletzt der Schatz: Wer alle sechs Welten von Platz 1 bis Platz 6 in ihrer Schöpfungs-Reihenfolge liest, hält das gesamte Multiversum in den Händen. Du bist auserwählt.',
      match: (slots) => (
        slots[0]?.def.world === 'Fightzone' &&
        slots[1]?.def.world === 'Pflanzen-Welt' &&
        slots[2]?.def.world === 'Teleport & Zeit' &&
        slots[3]?.def.world === 'Drachen-Reich' &&
        slots[4]?.def.world === 'Mythologie' &&
        slots[5]?.def.world === 'Schatzkammer'
      )
    }
  ];

  function evaluateBookSeals(slots) {
    const matched = [];
    for (const ch of CHAPTERS) {
      try {
        if (ch.match(slots)) matched.push(ch);
      } catch (e) {}
    }
    return matched;
  }

  return { TITLE, CHAPTERS, evaluateBookSeals };
})();
