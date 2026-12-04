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
      text: 'Die Götter schufen das Universum nicht – der Wütende Mais war vor ihnen da, ganz allein in der stillen Mitte. Wer das erste Korn versteht, beginnt alles zu lesen.',
      match: (slots) => slots[4]?.def.id === 'mais' && slots.every((s, idx) => idx === 4 || !s)
    },
    {
      id: 'cap_2',
      roman: 'II',
      title: 'Kapitel II · Der Große Knall und die erste Jagd',
      text: 'Als das Ur-Korn im Zorn zerplatzte, schleuderte der Große Popcorn-Knall Licht und Leben in eine stumme Finsternis. Auf der obersten Zeile rasten Katze, Krieger-Maus und Turbo-Gurke hinter dem ersten Funken her und rissen den Weg zwischen den Welten auf.',
      match: (slots) => slots[0]?.def.id === 'katze' && slots[1]?.def.id === 'maus' && slots[2]?.def.id === 'gurke'
    },
    {
      id: 'cap_3',
      roman: 'III',
      title: 'Kapitel III · Die verschwundenen Saat-Architekten',
      text: 'Lange vor unserer Zeit erbauten die Saat-Architekten rund um Alt-Lieberose gläserne Gärten, Sonnenuhren und sprechende Wurzelnetze. Als du Ranke, Pilz und Kaktus quer durch die Mitte verbandest, klang noch einmal ihr altes unterirdisches Lied durch den Tisch.',
      match: (slots) => slots[3]?.def.id === 'ranke' && slots[4]?.def.id === 'pilz' && slots[5]?.def.id === 'kaktus'
    },
    {
      id: 'cap_4',
      roman: 'IV',
      title: 'Kapitel IV · Die Nacht der Sechs Risse',
      text: 'In einer einzigen zerbrochenen Sekunde zersplitterte das ganze Reich in sechs getrennte Länder, damit nicht alles gemeinsam erstarren musste. Unten zwischen Uhr-Käfer, Teleport-Krake und Nebel-Eule schimmert bis heute genau jener Augenblick nach, in dem die Erbauer verschwanden.',
      match: (slots) => slots[6]?.def.id === 'uhr_käfer' && slots[7]?.def.id === 'teleport_krake' && slots[8]?.def.id === 'nebel_eule'
    },
    {
      id: 'cap_5',
      roman: 'V',
      title: 'Kapitel V · Der Drachen-Schwur gegen die Kälte',
      text: 'Aus den heißesten Funken des Großen Knalls schlüpften die ersten Drachen und schlossen einen ewigen Pakt mit Füchsen, Vulkanblüten und Goblins. Schräg über die Glutlinie brennen ihre Herzen gemeinsam jedes bleierne Siegel nieder.',
      match: (slots) => slots[0]?.def.id === 'funken_fuchs' && slots[4]?.def.id === 'lava_lotus' && slots[8]?.def.id === 'goblin'
    },
    {
      id: 'cap_6',
      roman: 'VI',
      title: 'Kapitel VI · Gespeichertes Sonnenlicht',
      text: 'Goldmünzen, Kisten und regenbogenfarbener Holo-Glanz wurden nicht bloß aus Gier geschaffen: Die Saat-Architekten gossen echtes Sonnenlicht in Metall und Papier, damit keine Schattenkälte jemals alle Farben auffressen konnte.',
      match: (slots) => slots[1]?.def.id === 'kobold' && slots[4]?.def.id === 'fledermaus' && slots[7]?.def.id === 'münz_kröte'
    },
    {
      id: 'cap_7',
      roman: 'VII',
      title: 'Kapitel VII · Als die Götter staunten',
      text: 'Zeus, Poseidon, Odin, Thor und Ra erwachten erst lange nach der großen Explosion aus verirrten Sternenfunken und hielten sich für die Schöpfer aller Dinge. Doch wo immer sechs Welten in ihrer rechten Ordnung zusammenklingen, entdecken selbst die Götter die gelbe Maisglut älter als ihr eigener Himmel.',
      match: (slots) => (
        slots[0]?.def.world === 'Fightzone' &&
        slots[1]?.def.world === 'Pflanzen-Welt' &&
        slots[2]?.def.world === 'Teleport & Zeit' &&
        slots[3]?.def.world === 'Drachen-Reich' &&
        slots[4]?.def.world === 'Mythologie' &&
        slots[5]?.def.world === 'Schatzkammer'
      )
    },
    {
      id: 'cap_8',
      roman: 'VIII',
      title: 'Kapitel VIII · Malakor, der Graue Versiegler',
      text: 'Durch zerbrochene Spiegel und steinerne Wächter zeigt die schräge Spur endlich seinen Namen: Malakor hasste Lachen, Tempo, Tauschen und leuchtende Farben. Er schmiedete graues Blei, um das lebendige All in stummes Papier zu sperren – bis das erste Korn ihm im Donner widersprach.',
      match: (slots) => slots[2]?.def.id === 'zeit_2' && slots[4]?.def.id === 'myth_27' && slots[6]?.def.id === 'schatz_17'
    },
    {
      id: 'cap_9',
      roman: 'IX',
      title: 'Kapitel IX · Warum das Universum existiert',
      text: 'Vor ihrem Verschwinden falteten die Saat-Architekten alle sechs zersprengten Länder in dreihundert lebendige Karten ein – eine Arche aus Geschichten mitten durch die Zeit. Dieses Universum existiert, damit neue Hände am Tisch die Päckchen öffnen, die Karten nebeneinander lesen und lachen: Solange gespielt wird, hat Malakors graue Stille für immer verloren. Ihr seid die Erben.',
      match: (slots) => slots[2]?.def.id === 'drache_2' && slots[5]?.def.id === 'schatz_12' && slots[8]?.def.id === 'klub_burg'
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
