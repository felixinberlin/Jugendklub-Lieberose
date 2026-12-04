/**
 * ✨ card-animations.js – Modulares 5-Schichten-System für lebendige Sammelkarten (SVG + CSS + Anime.js)
 *
 * Aufbau einer Karte:
 *   1. Base Artwork    -> 289 Vektor-SVGs (game-icons) oder 11 Helden-PNGs
 *   2. Creature Motion -> breathe · float · wings · rotate · morph
 *   3. Element FX      -> feuer · sturm · natur · zeit · kosmos · gold
 *   4. Rarity Aura     -> glow (Selten) · halo (Episch) · aura (Mythisch) · dimensional (Secret) · celestial (Divine)
 *   5. Finish Overlay  -> normal · holo · gold · shadow
 */

const KartenAnim = (() => {
  const CREATURE_MOTIONS = {
    breathe: { id: 'breathe', icon: '🫀', label: 'Atmen & Stand' },
    float:   { id: 'float',   icon: '🪄', label: 'Schweben' },
    wings:   { id: 'wings',   icon: '🪽', label: 'Flügelschlag' },
    rotate:  { id: 'rotate',  icon: '🌀', label: 'Kreisen & Drehen' },
    morph:   { id: 'morph',   icon: '🌿', label: 'Wachsen & Morphen' }
  };

  const ELEMENT_FX = {
    feuer:  { id: 'feuer',  icon: '🔥', label: 'Feuer-Funken' },
    sturm:  { id: 'sturm',  icon: '⚡', label: 'Blitz-Entladung' },
    natur:  { id: 'natur',  icon: '🌿', label: 'Blätter & Sporen' },
    zeit:   { id: 'zeit',   icon: '⏳', label: 'Zeit-Ringe' },
    kosmos: { id: 'kosmos', icon: '🌌', label: 'Sternen-Funkeln' },
    gold:   { id: 'gold',   icon: '🪙', label: 'Gold-Glitzern' }
  };

  const RARITY_FX = {
    rare:   { id: 'rare',   effect: 'glow',        icon: '🔵', label: 'Sanftes Leuchten' },
    epic:   { id: 'epic',   effect: 'halo',        icon: '🟣', label: 'Arkane Runen-Halo' },
    mythic: { id: 'mythic', effect: 'aura',        icon: '🔴', label: 'Pulsierende Energie-Aura' },
    secret: { id: 'secret', effect: 'dimensional', icon: '⚪', label: 'Dimensions-Riss' },
    divine: { id: 'divine', effect: 'celestial',   icon: '🟡', label: 'Göttlicher Sonnenkranz' }
  };

  const FINISH_FX = {
    normal: { id: 'normal', icon: '🃏', label: 'Standard' },
    holo:   { id: 'holo',   icon: '🌈', label: 'Regenbogen-Holo' },
    gold:   { id: 'gold',   icon: '✨', label: 'Flüssiges Gold' },
    shadow: { id: 'shadow', icon: '🔮', label: 'Schatten-Nebel' }
  };

  // Drei sanfte organische SVG-Blobs für Anime.js Morphing (Schicht 2: morph)
  const MORPH_SHAPES = [
    'M100,26 C138,26 172,56 172,100 C172,144 138,174 100,174 C62,174 28,144 28,100 C28,56 62,26 100,26 Z',
    'M100,18 C148,34 180,58 168,102 C156,148 142,180 100,170 C58,180 34,142 26,100 C18,58 54,32 100,18 Z',
    'M100,28 C134,18 176,66 174,104 C172,142 132,178 96,174 C56,170 22,138 24,96 C26,54 66,38 100,28 Z'
  ];

  function classifyCreatureMotion(def) {
    if (def.creatureAnim && CREATURE_MOTIONS[def.creatureAnim]) return def.creatureAnim;
    const key = `${def.id} ${def.name} ${def.icon || ''} ${(def.tags || []).join(' ')}`.toLowerCase();

    if (/drache|wyvern|fledermaus|bat|phönix|phoenix|pegasus|greif|griffin|eule|owl|falke|falcon|valküre|valkyrie|harpy|flügel|wing|engel|angel|ikarus|vogel/.test(key)) {
      return 'wings';
    }
    if (/portal|vortex|spiral|galaxie|galaxy|uhr|clock|sanduhr|hourglass|stoppuhr|kompass|compass|rad|wheel|orbit|planet|würfel|dice|kugel|orb|münze|coin|schild|shield|schlüssel|key/.test(key)) {
      return 'rotate';
    }
    if (/pflanze|plant|baum|tree|blume|flower|ranke|vine|lotus|pilz|fungi|mushroom|spore|kaktus|cactus|gurke|farn|fern|trank|potion|flask|kessel|cauldron|krake|kraken|geist|ghost|flamme|flame|schleim/.test(key)) {
      return 'morph';
    }
    if (/zeus|hades|poseidon|odin|thor|ra |athena|apollo|hermes|krone|crown|buch|book|kristall|crystal|stern|star|mond|moon|sonne|sun|zauber|magic|ufo|rakete|rocket/.test(key)) {
      return 'float';
    }
    return 'breathe';
  }

  function resolveLayers(def, finish = 'normal') {
    const creatureId = classifyCreatureMotion(def);
    return {
      base: {
        type: def.image ? 'png' : 'svg',
        src: def.image || def.icon || def.emoji
      },
      creature: CREATURE_MOTIONS[creatureId] || CREATURE_MOTIONS.breathe,
      element: ELEMENT_FX[def.element] || ELEMENT_FX.natur,
      rarity: RARITY_FX[def.rarity] || RARITY_FX.rare,
      finish: FINISH_FX[finish] || FINISH_FX.normal
    };
  }

  function renderRaritySvg(rarityId) {
    if (rarityId === 'rare') {
      return '<svg class="lc-layer-svg lc-rar-svg" viewBox="0 0 200 200" aria-hidden="true"><circle class="lc-rar-ring" cx="100" cy="100" r="82" fill="none" stroke="rgba(96,165,250,0.4)" stroke-width="2" stroke-dasharray="10 8"/></svg>';
    }
    if (rarityId === 'epic') {
      return '<svg class="lc-layer-svg lc-rar-svg" viewBox="0 0 200 200" aria-hidden="true"><circle class="lc-rar-ring" cx="100" cy="100" r="84" fill="none" stroke="rgba(192,132,252,0.55)" stroke-width="2.5" stroke-dasharray="18 8 4 8"/><circle class="lc-rar-ring-rev" cx="100" cy="100" r="70" fill="none" stroke="rgba(216,180,254,0.35)" stroke-width="1.5" stroke-dasharray="6 10"/></svg>';
    }
    if (rarityId === 'mythic') {
      return '<svg class="lc-layer-svg lc-rar-svg" viewBox="0 0 200 200" aria-hidden="true"><circle class="lc-rar-pulse" cx="100" cy="100" r="86" fill="none" stroke="rgba(255,96,106,0.6)" stroke-width="3"/><circle class="lc-rar-ring" cx="100" cy="100" r="74" fill="none" stroke="rgba(251,146,60,0.55)" stroke-width="2" stroke-dasharray="14 6"/></svg>';
    }
    if (rarityId === 'secret') {
      return '<svg class="lc-layer-svg lc-rar-svg" viewBox="0 0 200 200" aria-hidden="true"><polygon class="lc-rar-ring" points="100,12 182,56 182,144 100,188 18,144 18,56" fill="none" stroke="rgba(226,232,240,0.55)" stroke-width="2.5" stroke-dasharray="16 6"/><circle class="lc-rar-ring-rev" cx="100" cy="100" r="66" fill="none" stroke="rgba(56,189,248,0.5)" stroke-width="2" stroke-dasharray="4 8"/></svg>';
    }
    // divine
    const rays = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const x1 = (100 + Math.cos(a) * 56).toFixed(1);
      const y1 = (100 + Math.sin(a) * 56).toFixed(1);
      const x2 = (100 + Math.cos(a) * 94).toFixed(1);
      const y2 = (100 + Math.sin(a) * 94).toFixed(1);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(253,224,71,0.5)" stroke-width="2.5" stroke-linecap="round"/>`;
    }).join('');
    return `<svg class="lc-layer-svg lc-rar-svg" viewBox="0 0 200 200" aria-hidden="true"><g class="lc-rar-ring">${rays}</g><circle class="lc-rar-pulse" cx="100" cy="100" r="76" fill="none" stroke="rgba(254,240,138,0.75)" stroke-width="2.5"/></svg>`;
  }

  function renderElementSvg(elemId) {
    if (elemId === 'feuer') {
      return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        '<circle class="lc-p lc-p1" cx="42" cy="168" r="5" fill="#fb923c"/>' +
        '<circle class="lc-p lc-p2" cx="98" cy="176" r="4" fill="#fde047"/>' +
        '<circle class="lc-p lc-p3" cx="156" cy="164" r="5.5" fill="#ef4444"/>' +
        '<circle class="lc-p lc-p4" cx="68" cy="154" r="3.5" fill="#fef08a"/>' +
        '</svg>';
    }
    if (elemId === 'sturm') {
      return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        '<polyline class="lc-bolt lc-p1" points="28,36 48,66 36,72 56,104" fill="none" stroke="#fde047" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polyline class="lc-bolt lc-p2" points="168,32 148,62 162,68 142,98" fill="none" stroke="#93c5fd" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>';
    }
    if (elemId === 'natur') {
      return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        '<path class="lc-p lc-p1" d="M36,44 Q48,32 54,48 Q40,56 36,44 Z" fill="#86efac"/>' +
        '<path class="lc-p lc-p2" d="M158,58 Q170,46 174,62 Q162,70 158,58 Z" fill="#4ade80"/>' +
        '<circle class="lc-p lc-p3" cx="52" cy="158" r="4" fill="#bef264"/>' +
        '<circle class="lc-p lc-p4" cx="148" cy="152" r="3.5" fill="#86efac"/>' +
        '</svg>';
    }
    if (elemId === 'zeit') {
      return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        '<circle class="lc-time-arc lc-p1" cx="100" cy="100" r="90" fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="2" stroke-dasharray="28 32"/>' +
        '<circle class="lc-p lc-p2" cx="100" cy="16" r="4" fill="#bae6fd"/>' +
        '<circle class="lc-p lc-p3" cx="100" cy="184" r="4" fill="#38bdf8"/>' +
        '</svg>';
    }
    if (elemId === 'kosmos') {
      return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
        '<path class="lc-star lc-p1" d="M38,34 L41,42 L49,45 L41,48 L38,56 L35,48 L27,45 L35,42 Z" fill="#e9d5ff"/>' +
        '<path class="lc-star lc-p2" d="M160,42 L163,49 L170,52 L163,55 L160,62 L157,55 L150,52 L157,49 Z" fill="#bae6fd"/>' +
        '<path class="lc-star lc-p3" d="M150,152 L152,158 L158,160 L152,162 L150,168 L148,162 L142,160 L148,158 Z" fill="#f5d0fe"/>' +
        '<circle class="lc-p lc-p4" cx="44" cy="156" r="3" fill="#c084fc"/>' +
        '</svg>';
    }
    // gold
    return '<svg class="lc-layer-svg lc-elem-svg" viewBox="0 0 200 200" aria-hidden="true">' +
      '<polygon class="lc-star lc-p1" points="38,44 43,54 53,59 43,64 38,74 33,64 23,59 33,54" fill="#fef08a"/>' +
      '<polygon class="lc-star lc-p2" points="162,134 166,142 174,146 166,150 162,158 158,150 150,146 158,142" fill="#fde047"/>' +
      '<circle class="lc-p lc-p3" cx="46" cy="156" r="4" fill="#facc15"/>' +
      '<circle class="lc-p lc-p4" cx="158" cy="46" r="3.5" fill="#fef08a"/>' +
      '</svg>';
  }

  function renderMorphBackdrop(creatureId) {
    if (creatureId !== 'morph') return '';
    return `<svg class="lc-layer-svg lc-morph-svg" viewBox="0 0 200 200" aria-hidden="true"><path class="lc-morph-path" d="${MORPH_SHAPES[0]}" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/></svg>`;
  }

  function renderBaseLayer(def) {
    if (def.image) {
      return `<img class="lc-base-img" src="${def.image}" alt="${def.name}">`;
    }
    if (def.icon && typeof KARTEN_ICONS !== 'undefined' && KARTEN_ICONS[def.icon]) {
      return `<svg class="tcg-svg lc-base-svg" viewBox="0 0 512 512" aria-hidden="true">${KARTEN_ICONS[def.icon]}</svg>`;
    }
    return `<span class="tcg-emoji lc-base-emoji">${def.emoji}</span>`;
  }

  function renderLivingStageHtml(def, finish = 'normal', opts = {}) {
    const layers = resolveLayers(def, finish);
    const delayMs = ((def.num || 1) * 137) % 2400;
    const heroAttr = opts.hero ? 'data-living-hero="1"' : '';
    const classes = [
      'tcg-art',
      'living-stage',
      `lc-creature-${layers.creature.id}`,
      `lc-elem-${layers.element.id}`,
      `lc-rar-${layers.rarity.id}`,
      `lc-fin-${layers.finish.id}`,
      opts.ghost ? 'lc-is-ghost' : ''
    ].filter(Boolean).join(' ');

    return `
      <div class="${classes}" ${heroAttr} data-creature="${layers.creature.id}" data-element="${layers.element.id}" data-rarity="${layers.rarity.id}" style="--anim-delay:-${delayMs}ms;background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">
        ${opts.ghost ? '' : renderRaritySvg(layers.rarity.id)}
        ${renderMorphBackdrop(layers.creature.id)}
        <div class="lc-creature-wrap">${renderBaseLayer(def)}</div>
        ${opts.ghost ? '' : renderElementSvg(layers.element.id)}
        ${opts.ghost ? '' : `<div class="lc-finish-layer lc-fin-${layers.finish.id}"></div>`}
      </div>
    `;
  }

  function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function unmountHeroAnimations(containerEl) {
    if (!containerEl || typeof anime !== 'function') return;
    const targets = containerEl.querySelectorAll('.lc-creature-wrap, .lc-morph-path, .lc-p, .lc-star, .lc-bolt, .lc-rar-ring, .lc-rar-ring-rev');
    if (targets.length) anime.remove(targets);
  }

  function mountHeroAnimations(containerEl) {
    if (!containerEl || typeof anime !== 'function' || prefersReducedMotion()) return;
    unmountHeroAnimations(containerEl);

    const stages = containerEl.querySelectorAll('.living-stage[data-living-hero="1"]');
    stages.forEach((stage, idx) => {
      const creature = stage.dataset.creature;
      const elem = stage.dataset.element;
      const wrap = stage.querySelector('.lc-creature-wrap');
      const offset = (idx % 5) * 180;

      // Schicht 2: Kreatur-Choreografie via Anime.js
      if (wrap) {
        if (creature === 'wings') {
          anime({ targets: wrap, translateY: [-4, 3], scaleX: [1, 1.07, 0.96, 1], scaleY: [1, 0.95, 1.05, 1], duration: 1300, delay: offset, direction: 'alternate', loop: true, easing: 'easeInOutSine' });
        } else if (creature === 'float') {
          anime({ targets: wrap, translateY: [-5, 4], rotate: [-2.5, 2.5], duration: 2400, delay: offset, direction: 'alternate', loop: true, easing: 'easeInOutSine' });
        } else if (creature === 'rotate') {
          anime({ targets: wrap, rotate: 360, scale: [0.96, 1.04], duration: 7200, loop: true, easing: 'linear' });
        } else if (creature === 'morph') {
          anime({ targets: wrap, scaleX: [0.97, 1.05], scaleY: [1.04, 0.96], translateY: [1, -3], duration: 1900, delay: offset, direction: 'alternate', loop: true, easing: 'easeInOutQuad' });
        } else {
          anime({ targets: wrap, scaleY: [0.97, 1.05], scaleX: [1.02, 0.98], duration: 1600, delay: offset, direction: 'alternate', loop: true, easing: 'easeInOutSine' });
        }
      }

      // Echte SVG-Pfad-Morph-Animation für Pflanzen/Tränke/Kraken/Geister
      const morphPath = stage.querySelector('.lc-morph-path');
      if (morphPath) {
        anime({
          targets: morphPath,
          d: [{ value: MORPH_SHAPES[1] }, { value: MORPH_SHAPES[2] }, { value: MORPH_SHAPES[0] }],
          duration: 4200,
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutQuad'
        });
      }

      // Schicht 3: Element-Partikel mit Anime.js
      const particles = stage.querySelectorAll('.lc-p');
      if (particles.length) {
        if (elem === 'feuer' || elem === 'gold') {
          anime({
            targets: particles,
            translateY: [0, -78],
            translateX: () => anime.random(-12, 12),
            opacity: [0, 1, 0],
            scale: [0.6, 1.25, 0.4],
            duration: 1700,
            delay: anime.stagger(260, { start: offset }),
            loop: true,
            easing: 'easeOutQuad'
          });
        } else if (elem === 'natur') {
          anime({
            targets: particles,
            translateY: [-10, 48],
            translateX: [-12, 16],
            rotate: [0, 90],
            opacity: [0.2, 0.95, 0.2],
            duration: 2800,
            delay: anime.stagger(320),
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
          });
        } else {
          anime({
            targets: particles,
            scale: [0.7, 1.3],
            opacity: [0.3, 1],
            duration: 1500,
            delay: anime.stagger(250),
            direction: 'alternate',
            loop: true,
            easing: 'easeInOutSine'
          });
        }
      }

      const bolts = stage.querySelectorAll('.lc-bolt');
      if (bolts.length) {
        anime({
          targets: bolts,
          opacity: [0.1, 1, 0.15, 0.95, 0.1],
          scale: [0.95, 1.06, 0.98],
          duration: 1400,
          delay: anime.stagger(350),
          loop: true,
          easing: 'steps(4)'
        });
      }

      const stars = stage.querySelectorAll('.lc-star');
      if (stars.length) {
        anime({
          targets: stars,
          scale: [0.5, 1.35],
          rotate: [0, 45],
          opacity: [0.3, 1],
          duration: 1600,
          delay: anime.stagger(280),
          direction: 'alternate',
          loop: true,
          easing: 'easeInOutSine'
        });
      }
    });
  }

  function triggerComboPulse(slotEls) {
    if (!slotEls || !slotEls.length || typeof anime !== 'function' || prefersReducedMotion()) return;
    anime({
      targets: slotEls,
      scale: [1, 1.09, 1],
      duration: 560,
      delay: anime.stagger(70),
      easing: 'easeOutElastic(1, .6)'
    });
  }

  return {
    CREATURE_MOTIONS,
    ELEMENT_FX,
    RARITY_FX,
    FINISH_FX,
    classifyCreatureMotion,
    resolveLayers,
    renderLivingStageHtml,
    mountHeroAnimations,
    unmountHeroAnimations,
    triggerComboPulse
  };
})();
