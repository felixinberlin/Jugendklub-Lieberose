/**
 * 🏆 highscores.js – Gemeinsamer Spielername & Online-Rangliste für den Kartensammler
 *
 * - TEILT SICH DIESELBE IDENTITÄT mit „The Fightzone“:
 *   • Spitzname + Namenszeit in `lieberose_trophies_v2_reset` (`playerName`, `nameChangedAt`)
 *   • Spieler-ID & Secret in `lieberose_player_id_v2` / `lieberose_player_secret_v2`
 * - 100% DATENSCHUTZ: Nur Zufalls-Spitznamen aus den gleichen kuratierten Wortlisten wie `api/highscores.js`.
 * - FUNKTIONIERT OFFLINE & ONLINE: Lokaler Speicher + Sync mit `/api/highscores?game=cards`.
 */

const KartenHighscores = (() => {
  const TROPHY_STORAGE_KEY = 'lieberose_trophies_v2_reset';
  const PLAYER_ID_KEY = 'lieberose_player_id_v2';
  const PLAYER_SECRET_KEY = 'lieberose_player_secret_v2';
  const FIGHTZONE_SCORES_KEY = 'lieberose_public_highscores_v1';
  const CARDS_SCORES_KEY = 'lieberose_cards_highscores_v1';
  const CARDS_PENDING_KEY = 'lieberose_cards_pending_sync_v1';

  // Exakt dieselben Wortlisten & Emojis wie api/highscores.js und js/trophies.js
  const NICKNAME_COOL_PREFIXES = [
    'Feuer', 'Blitz', 'Eis', 'Donner', 'Schatten', 'Sturm', 'Nebel', 'Mond', 'Stern', 'Nacht',
    'Flammen', 'Kristall', 'Drachen', 'Geister', 'Sonnen', 'Wolken', 'Frost', 'Funken', 'Rauch', 'Lava',
    'Meteor', 'Komet', 'Titan', 'Phantom', 'Cyber', 'Pixel', 'Laser', 'Turbo', 'Neon', 'Plasma',
    'Atom', 'Stahl', 'Eisen', 'Silber', 'Gold', 'Rubin', 'Smaragd', 'Magma', 'Vulkan', 'Orkan',
    'Runen', 'Zauber', 'Wüsten', 'Dschungel', 'Tiefsee', 'Nordlicht', 'Polar', 'Wirbel', 'Raben', 'Himmels',
    'Mega', 'Ninja', 'Cosmic', 'Ultra', 'Super', 'Raketen', 'Sternen', 'Galaxy', 'Samurai', 'Hyper',
    'Sonic', 'Kometen', 'Mystik', 'Astral', 'Radioaktiv', 'Solar', 'Alpha', 'Omega', 'Vortex', 'Chrono',
    'Dynamo', 'Atomic', 'Cybernetik', 'Quanten', 'Blizzard', 'Tornado', 'Taifun', 'Diamant', 'Obsidian', 'Bronze',
    'Platin', 'Panzer', 'Kaiser', 'Königs', 'Helden', 'Mutanten', 'Wilder', 'Schneller', 'Furchtloser', 'Unbesiegbarer',
    'Schlauer', 'Starker', 'Flotter', 'Lockerer', 'Kühner', 'Geheimer', 'Dunkler', 'Heller', 'Leuchtender', 'Flammender',
    'Glühender', 'Eisiger', 'Frostiger', 'Stürmischer', 'Magischer', 'Epischer', 'Legendärer', 'Mythischer', 'Kosmischer', 'Galaktischer',
    'Unendlicher', 'Taktischer', 'Lautloser', 'Geschickter', 'Spritziger', 'Mächtiger', 'Todesmutiger', 'Elektrischer', 'Magnetischer', 'Gravitations',
    'Techno', 'Viper', 'Phoenix'
  ];

  const NICKNAME_COOL_ENDINGS = [
    'Drache', 'Wolf', 'Fuchs', 'Falke', 'Tiger', 'Panther', 'Löwe', 'Adler', 'Rabe', 'Phönix',
    'Kobold', 'Goblin', 'Ninja', 'Samurai', 'Ronin', 'Ritter', 'Krieger', 'Jäger', 'Wächter', 'Held',
    'Magier', 'Zauberer', 'Hexer', 'Schurke', 'Geist', 'Dämon', 'Titan', 'Gnom', 'Troll', 'Golem',
    'Roboter', 'Cyborg', 'Pilot', 'Kapitän', 'Pirat', 'Gladiator', 'Bogenschütze', 'Schwertmeister', 'Drachenreiter', 'Blitzläufer',
    'Skorpion', 'Hydra', 'Krake', 'Greif', 'Chimäre', 'Vampir', 'Werwolf', 'Schattenjäger', 'Feuervogel', 'Eisriese',
    'Katze', 'Mais', 'Maus', 'Musiala', 'Yamal', 'GOAT', 'Panda', 'Champion', 'Legende', 'Kicker',
    'Gamer', 'Bär', 'Viper', 'Meteor', 'Gepard', 'Jaguar', 'Kobra', 'Python', 'Krokodil', 'Hai',
    'Wal', 'Delfin', 'Spinne', 'Wespe', 'Hornisse', 'Bison', 'Nashorn', 'Mammut', 'Dino', 'T-Rex',
    'Raptor', 'Drachenlord', 'Scharfschütze', 'Pionier', 'Kommandant', 'Meister', 'Hexenmeister', 'Druide', 'Schamane', 'Paladin',
    'Berserker', 'Waldläufer', 'Spion', 'Agent', 'Hüter', 'Beschützer', 'Verteidiger', 'Stürmer', 'Torwart', 'Dribbler',
    'Stratege', 'Phantom', 'Schattenkrieger', 'Lichtbringer', 'Sternenjäger', 'Weltenbummler', 'Abenteurer', 'Entdecker', 'Rebell', 'Rächer',
    'Komet', 'Asteroid', 'Kometenreiter', 'Blizzard', 'Taifun', 'Vulkanier', 'Zyklop', 'Gargoyle', 'Pegasus', 'Zentaur',
    'Kraken', 'Leviathan', 'Koloss', 'Behemoth', 'Fledermaus', 'Zeus'
  ];

  const NICKNAME_ADJECTIVES = [
    'Mutiger', 'Wilder', 'Flinker', 'Schlauer', 'Starker', 'Flotter', 'Lockerer', 'Kühner',
    'Geheimer', 'Dunkler', 'Heller', 'Leuchtender', 'Flammender', 'Glühender', 'Eisiger',
    'Frostiger', 'Stürmischer', 'Magischer', 'Epischer', 'Legendärer', 'Mythischer', 'Kosmischer',
    'Galaktischer', 'Frecher', 'Verrückter', 'Knuspriger', 'Zackiger', 'Goldener', 'Silberner',
    'Riesiger', 'Lautloser', 'Kuscheliger', 'Sanfter', 'Rasender', 'Schwebender', 'Glänzender',
    'Zauberhafter', 'Todesmutiger', 'Geschickter', 'Spritziger', 'Mächtiger', 'Wackeliger',
    'Kichernder', 'Bunter', 'Schläfriger', 'Kühler', 'Feuriger', 'Giftiger', 'Kompakter',
    'Glücklicher', 'Tapferer', 'Flinke', 'Wilde', 'Schlaue', 'Starke', 'Mutige', 'Freche'
  ];

  const NICKNAME_VERBS = [
    'Kickt', 'Fliegt', 'Wirbelt', 'Dribbelt', 'Rennt', 'Hüpft', 'Lacht', 'Kichert',
    'Zischt', 'Klettert', 'Schleicht', 'Stampft', 'Brüllt', 'Gleitet', 'Spurtet', 'Zaubert',
    'Leuchtet', 'Schießt', 'Knallt', 'Flattert', 'Schnarcht', 'Taucht', 'Jagt', 'Springt',
    'Kuschelt', 'Träumt', 'Zockt', 'Knabbert', 'Funkelt', 'Brennt', 'Stürmt', 'Hämmert',
    'Kämpft', 'Siegt', 'Jubelt', 'Saust', 'Donnert', 'Blitzt', 'Dampft', 'Rollt'
  ];

  const NICKNAME_FUNNY_PREFIXES = [
    'Keks', 'Wackel', 'Pups', 'Quatsch', 'Matsch', 'Krümel', 'Schnarch', 'Knuddel', 'Glitzer', 'Zappel',
    'Gummi', 'Waffel', 'Gurken', 'Kartoffel', 'Käse', 'Pudding', 'Nudel', 'Popcorn', 'Zucker', 'Marmeladen',
    'Kicher', 'Schlabber', 'Schlürf', 'Knabber', 'Wusel', 'Flummi', 'Wobbel', 'Knall', 'Peng', 'Plüsch',
    'Tofu', 'Brezel', 'Brokkoli', 'Banane', 'Pizza', 'Spaghetti', 'Senf', 'Ketchup', 'Mayo', 'Schoko',
    'Lolli', 'Socken', 'Pantoffel', 'Seifenblasen', 'Kuschel', 'Hoppel', 'Hampel', 'Zimt', 'Zuckerwatte', 'Kaugummi'
  ];

  const NICKNAME_FUNNY_ENDINGS = [
    'Gurke', 'Kartoffel', 'Tomate', 'Melone', 'Erdbeere', 'Bohne', 'Zwiebel', 'Karotte', 'Ananas',
    'Keks', 'Muffin', 'Donut', 'Waffel', 'Brezel', 'Nudel', 'Pizza', 'Pudding', 'Marshmallow', 'Gummibär',
    'Hamster', 'Pinguin', 'Ente', 'Lama', 'Alpaka', 'Faultier', 'Maulwurf', 'Schnabeltier', 'Quokka', 'Otter',
    'Socke', 'Pantoffel', 'Mütze', 'Unterhose', 'Zahnbürste', 'Klobürste', 'Löffel', 'Toaster', 'Staubsauger', 'Badewanne',
    'Wichtel', 'Kobold', 'Krake', 'Monster', 'Pupskanone', 'Quatschkopf', 'Schläfer', 'Tanzbär', 'Flitzpiepe', 'Schnarchnase', 'Banane'
  ];

  const NICKNAME_EMOJIS = [
    '⚡', '🚀', '🔥', '❄️', '🥷', '👑', '⭐', '🎮', '💎', '🏆',
    '🦁', '🐺', '🐉', '⚽', '🌽', '🐱', '🐭', '👺', '🧌', '🦅',
    '🛡️', '🌪️', '🦊', '🎯', '✨', '🐾', '💥', '🛸', '🦖', '⚔️',
    '🍕', '🍪', '🍿', '🍩', '🍌', '🥔', '🥒', '🧦', '🦆', '🐧',
    '🦥', '🦙', '🦦', '🦄', '🤖', '👾', '🌈', '🧨', '🎉', '💨'
  ];

  const PREFIX_SET = new Set([
    ...NICKNAME_COOL_PREFIXES,
    ...NICKNAME_FUNNY_PREFIXES,
    ...NICKNAME_ADJECTIVES,
    ...NICKNAME_VERBS
  ]);
  const ENDING_SET = new Set([...NICKNAME_COOL_ENDINGS, ...NICKNAME_FUNNY_ENDINGS]);
  const EMOJI_SET = new Set(NICKNAME_EMOJIS);

  let onlineConnected = false;
  let sendTimer = null;
  let updateCallbacks = [];

  function store() {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  }

  function getApiBaseUrl() {
    if (typeof location === 'undefined') return '';
    if (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      return 'https://jugendklub.vercel.app';
    }
    return '';
  }

  function isValidNickname(name) {
    if (typeof name !== 'string') return false;
    const space = name.indexOf(' ');
    const dash = name.indexOf('-', space + 1);
    if (space < 1 || dash < 0) return false;
    return EMOJI_SET.has(name.slice(0, space)) &&
      PREFIX_SET.has(name.slice(space + 1, dash)) &&
      ENDING_SET.has(name.slice(dash + 1));
  }

  function generateRandomNickname() {
    const roll = Math.random();
    let prefix, ending;
    if (roll < 0.28) {
      prefix = NICKNAME_ADJECTIVES[Math.floor(Math.random() * NICKNAME_ADJECTIVES.length)];
      ending = NICKNAME_COOL_ENDINGS[Math.floor(Math.random() * NICKNAME_COOL_ENDINGS.length)];
    } else if (roll < 0.48) {
      prefix = NICKNAME_VERBS[Math.floor(Math.random() * NICKNAME_VERBS.length)];
      ending = NICKNAME_COOL_ENDINGS[Math.floor(Math.random() * NICKNAME_COOL_ENDINGS.length)];
    } else if (roll < 0.70) {
      prefix = NICKNAME_COOL_PREFIXES[Math.floor(Math.random() * NICKNAME_COOL_PREFIXES.length)];
      ending = NICKNAME_COOL_ENDINGS[Math.floor(Math.random() * NICKNAME_COOL_ENDINGS.length)];
    } else if (roll < 0.85) {
      prefix = NICKNAME_FUNNY_PREFIXES[Math.floor(Math.random() * NICKNAME_FUNNY_PREFIXES.length)];
      ending = NICKNAME_FUNNY_ENDINGS[Math.floor(Math.random() * NICKNAME_FUNNY_ENDINGS.length)];
    } else {
      prefix = NICKNAME_ADJECTIVES[Math.floor(Math.random() * NICKNAME_ADJECTIVES.length)];
      ending = NICKNAME_FUNNY_ENDINGS[Math.floor(Math.random() * NICKNAME_FUNNY_ENDINGS.length)];
    }
    if (prefix.toLowerCase() === ending.toLowerCase()) {
      ending = NICKNAME_COOL_ENDINGS[(Math.floor(Math.random() * NICKNAME_COOL_ENDINGS.length) + 1) % NICKNAME_COOL_ENDINGS.length];
    }
    const emoji = NICKNAME_EMOJIS[Math.floor(Math.random() * NICKNAME_EMOJIS.length)];
    return `${emoji} ${prefix}-${ending}`;
  }

  function getNicknameSuggestions(count = 5, exclude = '') {
    const seen = new Set();
    if (exclude) seen.add(exclude);
    const out = [];
    let guard = 0;
    while (out.length < count && guard < 80) {
      guard++;
      const n = generateRandomNickname();
      if (!seen.has(n)) {
        seen.add(n);
        out.push(n);
      }
    }
    while (out.length < count) out.push(generateRandomNickname());
    return out;
  }

  async function fetchOrGenerate5Suggestions(exclude = '') {
    if (typeof fetch === 'function') {
      try {
        const res = await fetch(`${getApiBaseUrl()}/api/highscores?action=suggestions`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.ok && Array.isArray(data.suggestions) && data.suggestions.length >= 5) {
            onlineConnected = true;
            return data.suggestions.slice(0, 5).filter(isValidNickname);
          }
        }
      } catch (e) {}
    }
    return getNicknameSuggestions(5, exclude);
  }

  function getOrCreatePlayerId() {
    const s = store();
    if (!s) return 'p_local_mem';
    let id = s.getItem(PLAYER_ID_KEY);
    if (!id) {
      id = 'p_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now().toString(36);
      s.setItem(PLAYER_ID_KEY, id);
    }
    return id;
  }

  function getOrCreatePlayerSecret() {
    const s = store();
    if (!s) return 's_local_mem_secret';
    let secret = s.getItem(PLAYER_SECRET_KEY);
    if (!secret) {
      try {
        const arr = new Uint8Array(16);
        crypto.getRandomValues(arr);
        secret = 's_' + Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
      } catch (e) {
        secret = 's_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
      }
      s.setItem(PLAYER_SECRET_KEY, secret);
    }
    return secret;
  }

  function readTrophyBlob() {
    const s = store();
    if (!s) return {};
    try {
      const parsed = JSON.parse(s.getItem(TROPHY_STORAGE_KEY) || '{}');
      return (parsed && typeof parsed === 'object') ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writePlayerNameToSharedBlob(nick) {
    const s = store();
    if (!s || !isValidNickname(nick)) return;
    const blob = readTrophyBlob();
    blob.playerName = nick;
    blob.nameChangedAt = Date.now();
    try {
      s.setItem(TROPHY_STORAGE_KEY, JSON.stringify(blob));
    } catch (e) {}
  }

  function getPlayerName() {
    const blob = readTrophyBlob();
    return isValidNickname(blob.playerName) ? blob.playerName : '';
  }

  function loadScoreList(key) {
    const s = store();
    if (!s) return [];
    try {
      const list = JSON.parse(s.getItem(key) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function saveScoreList(key, list) {
    const s = store();
    if (!s) return;
    try {
      s.setItem(key, JSON.stringify(list));
    } catch (e) {}
  }

  function loadCardScores() {
    return loadScoreList(CARDS_SCORES_KEY);
  }

  function loadFightzoneScores() {
    return loadScoreList(FIGHTZONE_SCORES_KEY);
  }

  function renameEntryInList(key, oldName, newName) {
    if (!oldName || !newName || oldName.toLowerCase() === newName.toLowerCase()) return;
    const list = loadScoreList(key);
    const oldLow = oldName.trim().toLowerCase();
    const newLow = newName.trim().toLowerCase();
    const oldIdx = list.findIndex(e => (e.name || '').trim().toLowerCase() === oldLow);
    if (oldIdx < 0) return;
    const moved = { ...list[oldIdx], name: newName };
    const filtered = list.filter((e, i) => i !== oldIdx && (e.name || '').trim().toLowerCase() !== newLow);
    filtered.push(moved);
    saveScoreList(key, filtered);
  }

  function removeEntryFromList(key, name) {
    if (!name) return;
    const low = name.trim().toLowerCase();
    saveScoreList(key, loadScoreList(key).filter(e => (e.name || '').trim().toLowerCase() !== low));
  }

  function notifyListeners() {
    for (const cb of updateCallbacks) {
      try { cb(); } catch (e) {}
    }
  }

  function onUpdate(cb) {
    if (typeof cb === 'function') updateCallbacks.push(cb);
  }

  async function reserveNicknameOnline(name) {
    const clean = (name || '').trim();
    if (!isValidNickname(clean)) return { ok: false, error: 'INVALID_NAME', message: 'Nur Zufalls-Spitznamen aus den Vorschlags-Knöpfen erlaubt!' };
    if (typeof fetch !== 'function') return { ok: true, offline: true, name: clean };

    const playerId = getOrCreatePlayerId();
    const playerSecret = getOrCreatePlayerSecret();
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/highscores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reserve_name', name: clean, playerId, playerSecret })
      });
      if (res.ok) {
        onlineConnected = true;
        return { ok: true, name: clean };
      }
      if (res.status === 409) {
        const err = await res.json().catch(() => ({}));
        return {
          ok: false,
          conflict: true,
          message: err.message || `Der Spitzname „${clean}“ ist bereits auf einem anderen Gerät vergeben!`
        };
      }
    } catch (e) {}
    return { ok: true, offline: true, name: clean };
  }

  function ensurePlayerIdentity(skipOnlineReserve = false) {
    let current = getPlayerName();
    const hadValid = Boolean(current);
    if (!current) {
      current = generateRandomNickname();
      writePlayerNameToSharedBlob(current);
    }
    if (!skipOnlineReserve && typeof fetch === 'function') {
      reserveNicknameOnline(current).then(res => {
        if (res && res.conflict && !hadValid) {
          const fresh = generateRandomNickname();
          writePlayerNameToSharedBlob(fresh);
          reserveNicknameOnline(fresh);
          notifyListeners();
        }
      });
    }
    return current;
  }

  function buildPayloadFromStats(stats) {
    return {
      score: Math.max(Number(stats?.bestScore) || 0, Number(stats?.currentScore) || 0),
      uniqueCards: Math.max(Number(stats?.bestUnique) || 0, Number(stats?.uniqueCards) || 0),
      shinyCount: Number(stats?.shinySpecies) || 0,
      combos: Number(stats?.combos) || 0,
      emoji: String(stats?.bestEmoji || '🃏').slice(0, 8)
    };
  }

  function upsertLocalCardScore(name, payload) {
    const list = loadCardScores();
    const low = name.trim().toLowerCase();
    const now = Date.now();
    const idx = list.findIndex(e => (e.name || '').trim().toLowerCase() === low);
    if (idx >= 0) {
      const prev = list[idx];
      list[idx] = {
        name,
        score: Math.max(Number(prev.score) || 0, payload.score),
        uniqueCards: Math.max(Number(prev.uniqueCards) || 0, payload.uniqueCards),
        shinyCount: Math.max(Number(prev.shinyCount) || 0, payload.shinyCount),
        combos: Math.max(Number(prev.combos) || 0, payload.combos),
        emoji: payload.emoji || prev.emoji || '🃏',
        date: now
      };
    } else {
      list.push({ name, ...payload, date: now });
    }
    saveScoreList(CARDS_SCORES_KEY, list);
    return list;
  }

  async function sendCardScoreNow(entry) {
    if (!entry || !isValidNickname(entry.name)) return false;
    if (entry.score <= 0 && entry.uniqueCards <= 0) return false;
    if (typeof fetch !== 'function') return false;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;

    const playerId = getOrCreatePlayerId();
    const playerSecret = getOrCreatePlayerSecret();
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/highscores`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit',
          game: 'cards',
          name: entry.name,
          score: entry.score,
          uniqueCards: entry.uniqueCards,
          shinyCount: entry.shinyCount,
          combos: entry.combos,
          emoji: entry.emoji,
          playerId,
          playerSecret
        })
      });
      if (res.ok) {
        onlineConnected = true;
        const s = store();
        if (s) s.removeItem(CARDS_PENDING_KEY);
        const data = await res.json().catch(() => null);
        if (data && data.ok && Array.isArray(data.scores)) {
          saveScoreList(CARDS_SCORES_KEY, data.scores);
          notifyListeners();
        }
        return true;
      }
      if (res.status === 409) {
        const s = store();
        if (s) s.removeItem(CARDS_PENDING_KEY);
      }
    } catch (e) {}
    return false;
  }

  function recordCardScore(stats, immediate = false) {
    const name = ensurePlayerIdentity(true);
    const payload = buildPayloadFromStats(stats);
    if (payload.score <= 0 && payload.uniqueCards <= 0) {
      return loadCardScores();
    }
    const list = upsertLocalCardScore(name, payload);
    const pending = { name, ...payload, date: Date.now() };
    const s = store();
    if (s) {
      try { s.setItem(CARDS_PENDING_KEY, JSON.stringify(pending)); } catch (e) {}
    }
    if (immediate) {
      sendCardScoreNow(pending);
    } else if (typeof setTimeout === 'function' && typeof fetch === 'function') {
      if (sendTimer) clearTimeout(sendTimer);
      sendTimer = setTimeout(() => {
        sendTimer = null;
        sendCardScoreNow(pending);
      }, 700);
    }
    return list;
  }

  async function changePlayerName(newNick, stats = null) {
    const clean = (newNick || '').trim();
    if (!isValidNickname(clean)) {
      return { ok: false, message: 'Bitte wähle einen gültigen Zufalls-Spitznamen aus den Vorschlägen!' };
    }
    const oldName = getPlayerName();
    if (oldName && oldName.toLowerCase() === clean.toLowerCase()) {
      return { ok: true, name: clean, unchanged: true };
    }

    const res = await reserveNicknameOnline(clean);
    if (!res.ok && res.conflict) return res;

    writePlayerNameToSharedBlob(clean);
    if (oldName) {
      renameEntryInList(CARDS_SCORES_KEY, oldName, clean);
      renameEntryInList(FIGHTZONE_SCORES_KEY, oldName, clean);
    }
    if (stats) {
      recordCardScore(stats, true);
    }
    notifyListeners();
    return { ok: true, name: clean, oldName };
  }

  async function deletePlayerName() {
    const oldName = getPlayerName();
    const playerId = getOrCreatePlayerId();
    const playerSecret = getOrCreatePlayerSecret();
    if (oldName && typeof fetch === 'function') {
      try {
        await fetch(`${getApiBaseUrl()}/api/highscores`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'delete_name',
            game: 'cards',
            name: oldName,
            playerId,
            playerSecret
          })
        });
      } catch (e) {}
    }

    const s = store();
    if (s) s.removeItem(CARDS_PENDING_KEY);
    removeEntryFromList(CARDS_SCORES_KEY, oldName);
    removeEntryFromList(FIGHTZONE_SCORES_KEY, oldName);

    const fresh = generateRandomNickname();
    writePlayerNameToSharedBlob(fresh);
    notifyListeners();
    return { ok: true, oldName, newName: fresh };
  }

  function mergeWithOwnLocal(serverList, localList, meName) {
    const map = new Map();
    for (const item of (serverList || [])) {
      if (item && item.name && isValidNickname(item.name)) {
        map.set(item.name.toLowerCase(), item);
      }
    }
    const meLow = (meName || '').trim().toLowerCase();
    const mine = meLow ? localList.find(p => (p.name || '').trim().toLowerCase() === meLow) : null;
    if (mine) {
      const srv = map.get(meLow);
      map.set(meLow, srv ? {
        ...srv,
        score: Math.max(Number(srv.score) || 0, Number(mine.score) || 0),
        uniqueCards: Math.max(Number(srv.uniqueCards) || 0, Number(mine.uniqueCards) || 0),
        shinyCount: Math.max(Number(srv.shinyCount) || 0, Number(mine.shinyCount) || 0),
        combos: Math.max(Number(srv.combos) || 0, Number(mine.combos) || 0)
      } : mine);
    }
    return [...map.values()];
  }

  async function syncOnline() {
    if (typeof fetch !== 'function') {
      return { ok: false, cardScores: loadCardScores(), fightzoneScores: loadFightzoneScores() };
    }
    const meName = getPlayerName();
    const s = store();
    if (s) {
      try {
        const pending = JSON.parse(s.getItem(CARDS_PENDING_KEY) || 'null');
        if (pending && isValidNickname(pending.name)) {
          await sendCardScoreNow(pending);
        }
      } catch (e) {}
    }

    try {
      const [cRes, fRes] = await Promise.all([
        fetch(`${getApiBaseUrl()}/api/highscores?game=cards`),
        fetch(`${getApiBaseUrl()}/api/highscores`)
      ]);
      if (cRes.ok) {
        const cData = await cRes.json();
        if (cData && cData.ok && Array.isArray(cData.scores)) {
          onlineConnected = true;
          const merged = mergeWithOwnLocal(cData.scores, loadCardScores(), meName);
          saveScoreList(CARDS_SCORES_KEY, merged);
        }
      }
      if (fRes.ok) {
        const fData = await fRes.json();
        if (fData && fData.ok && Array.isArray(fData.scores)) {
          onlineConnected = true;
          const mergedF = mergeWithOwnLocal(fData.scores, loadFightzoneScores(), meName);
          saveScoreList(FIGHTZONE_SCORES_KEY, mergedF);
        }
      }
      notifyListeners();
    } catch (e) {}

    return {
      ok: onlineConnected,
      cardScores: loadCardScores(),
      fightzoneScores: loadFightzoneScores()
    };
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('storage', (e) => {
      if (e.key === TROPHY_STORAGE_KEY || e.key === CARDS_SCORES_KEY || e.key === FIGHTZONE_SCORES_KEY) {
        notifyListeners();
      }
    });
    window.addEventListener('online', () => {
      syncOnline();
    });
  }

  return {
    isValidNickname,
    generateRandomNickname,
    getNicknameSuggestions,
    fetchOrGenerate5Suggestions,
    getPlayerName,
    ensurePlayerIdentity,
    changePlayerName,
    deletePlayerName,
    recordCardScore,
    loadCardScores,
    loadFightzoneScores,
    syncOnline,
    onUpdate,
    isOnline: () => onlineConnected
  };
})();
