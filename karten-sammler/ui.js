/**
 * 🎨 ui.js – Split Tisch & Hefter, Pointer Drag & Drop (Hefter ⇄ Tisch), Schnell-Filter & Animationen
 */

(() => {
  let state = KartenEngine.loadState();
  let currentTab = 'workspace';
  let binderOnlyMode = false;
  let binderPage = 0;
  let lastRevealed = null;
  let rippingPackUid = null;
  let selectedCardForMove = null;
  let lbMode = 'score'; // 'score' | 'unique' | 'fightzone'
  let nickSuggestions = [];

  // Filter-Zustand für schnelles Finden im Hefter
  const filters = {
    status: 'all',   // all | owned | free | duplicates | shiny | table | preview | hidden
    rarity: 'all',   // all | rare | epic | mythic | secret | divine
    element: 'all',  // all | natur | feuer | sturm | zeit | kosmos | gold
    world: 'all',
    sort: 'num',     // num | rarity | value | name | newest
    query: '',
    pageSize: 36
  };

  const defMap = KartenEngine.cardDefMap();
  const packMap = KartenEngine.packDefMap();
  const el = id => document.getElementById(id);

  function escapeHtml(text) {
    return String(text || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function setToast(msg) {
    el('toastBar').textContent = msg;
  }

  function persistAndRender() {
    const colStats = KartenEngine.computeCollectionStats(state);
    KartenEngine.saveState(state);
    if (typeof KartenHighscores !== 'undefined') {
      KartenHighscores.recordCardScore(colStats);
    }
    renderAll();
  }

  function renderCardArt(def) {
    if (def.image) return `<img src="${def.image}" alt="${def.name}">`;
    if (def.icon && typeof KARTEN_ICONS !== 'undefined' && KARTEN_ICONS[def.icon]) {
      return `<svg class="tcg-svg" viewBox="0 0 512 512" aria-hidden="true">${KARTEN_ICONS[def.icon]}</svg>`;
    }
    return `<span class="tcg-emoji">${def.emoji}</span>`;
  }

  function countCopiesByDef() {
    const counts = Object.create(null);
    for (const c of state.inventory) counts[c.defId] = (counts[c.defId] || 0) + 1;
    return counts;
  }

  function renderCardHtml(instance, opts = {}) {
    const def = defMap[instance.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[instance.finish] || KARTEN_CONFIG.finishes.normal;
    const elem = KARTEN_CONFIG.elements[def.element];
    const value = KartenEngine.cardSellValue(instance, state);
    const inc = KartenEngine.cardIncomePerSec(instance);
    const showIdx = (state.showcase || []).indexOf(instance.uid);

    const cls = [
      'tcg-card',
      `rarity-${def.rarity}`,
      `finish-${instance.finish}`,
      opts.big ? 'reveal-big' : '',
      selectedCardForMove === instance.uid ? 'is-selected-move' : ''
    ].filter(Boolean).join(' ');

    let badge = '';
    if (opts.wasHidden) badge = '<span class="new-badge" style="background:#a855f7;color:#fff;">🔓 GEHEIM!</span>';
    else if (opts.isNew) badge = '<span class="new-badge">🎉 NEU!</span>';
    else if (!opts.big && showIdx !== -1) badge = `<span class="tisch-badge">🪑 #${showIdx + 1}</span>`;

    const copies = opts.copyCount > 1 ? `<span class="count-pill">×${opts.copyCount}</span>` : '';
    const grip = opts.draggable ? `<span class="drag-grip" data-drag-grip="1" title="Auf Tisch oder Hefter ziehen">✋</span>` : '';
    const artHtml = typeof KartenAnim !== 'undefined'
      ? KartenAnim.renderLivingStageHtml(def, instance.finish, { hero: Boolean(opts.big || opts.dragSource === 'tisch') })
      : `<div class="tcg-art" style="background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">${renderCardArt(def)}</div>`;

    return `
      <div class="${cls}" data-card-uid="${instance.uid}" ${opts.dragSource ? `data-drag-source="${opts.dragSource}"` : ''} ${opts.slotIdx !== undefined ? `data-drag-slot="${opts.slotIdx}"` : ''}>
        ${badge}${copies}${grip}
        <div class="tcg-top">
          <span>#${String(def.num).padStart(3, '0')} ${elem.icon}</span>
          <span class="rarity-tag ${def.rarity}">${rarity.label}</span>
        </div>
        ${artHtml}
        <div class="tcg-name" title="${def.name}">${def.name}</div>
        <div class="tcg-lore">${def.lore || ''}</div>
        <div class="tcg-meta">
          <span>${finish.icon} ${value}🪙</span>
          <span>+${inc.toFixed(1)}/s</span>
        </div>
      </div>
    `;
  }

  function renderPreviewGhostHtml(def) {
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const elem = KARTEN_CONFIG.elements[def.element];
    const artHtml = typeof KartenAnim !== 'undefined'
      ? KartenAnim.renderLivingStageHtml(def, 'normal', { ghost: true })
      : `<div class="tcg-art" style="background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">${renderCardArt(def)}</div>`;
    return `
      <div class="tcg-card rarity-${def.rarity} is-ghost" data-preview-def="${def.id}" title="Vorschau – noch nicht gezogen">
        <div class="tcg-top">
          <span>#${String(def.num).padStart(3, '0')} ${elem.icon}</span>
          <span class="rarity-tag ${def.rarity}">${rarity.label}</span>
        </div>
        ${artHtml}
        <div class="tcg-name">${def.name}</div>
        <div class="tcg-lore">${def.lore || ''}</div>
        <div class="tcg-meta">
          <span>👁️ Vorschau</span>
          <span>${def.world}</span>
        </div>
      </div>
    `;
  }

  function renderHud() {
    el('hudCoins').textContent = state.coins.toLocaleString('de-DE');
    el('hudJewels').textContent = state.jewels.toLocaleString('de-DE');
    const wholePig = Math.floor(state.piggyBank);
    const cap = KartenEngine.piggyCap(state);
    const rate = KartenEngine.showcaseRatePerSec(state);
    el('hudPiggy').textContent = `${wholePig}/${cap}`;
    el('hudRate').textContent = `(+${rate.toFixed(1)}/s)`;
    el('soundBtn').textContent = Kartensound.isEnabled() ? '🔊' : '🔇';
    const pCount = state.deskPacks.length;
    el('packBadgeTop').textContent = String(pCount);
    el('packBadgeNav').textContent = String(pCount);
    const bookBtn = el('secretBookBtn');
    if (bookBtn) {
      const hasBook = Array.isArray(state.unlockedBookChapters) && state.unlockedBookChapters.length > 0;
      bookBtn.hidden = !hasBook;
    }
    const colStats = KartenEngine.computeCollectionStats(state);
    const hudName = el('hudPlayerName');
    const hudPts = el('hudCollectorPts');
    if (hudName && typeof KartenHighscores !== 'undefined') {
      hudName.textContent = KartenHighscores.getPlayerName() || 'Sammler';
    }
    if (hudPts) {
      hudPts.textContent = colStats.bestScore.toLocaleString('de-DE');
    }
  }

  function renderWorkspace() {
    el('workspaceSplit').classList.toggle('binder-only', binderOnlyMode);
    el('toggleTischBtn').textContent = binderOnlyMode ? '🪑 Tisch zeigen' : '📐 Nur Hefter groß';

    const comboInfo = KartenEngine.evaluateCombos(state, false);
    const highlighted = new Set(comboInfo.highlightedSlots || []);
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    const slotDirs = ['1 ↖', '2 ⬆️', '3 ↗', '4 ⬅️', '5 🎯', '6 ➡️', '7 ↙', '8 ⬇️', '9 ↘'];

    if (typeof KartenAnim !== 'undefined') KartenAnim.unmountHeroAnimations(el('tischGrid'));
    el('tischGrid').innerHTML = (state.showcase || new Array(9).fill(null)).map((uid, idx) => {
      const card = uid ? byUid.get(uid) : null;
      const isCenter = idx === 4;
      const isCombo = highlighted.has(idx);
      const pickReady = selectedCardForMove ? 'is-pick-target' : '';
      if (card) {
        return `
          <div class="tisch-slot is-filled ${isCenter ? 'is-center' : ''} ${isCombo ? 'is-combo' : ''} ${pickReady}" data-tisch-slot="${idx}">
            <button type="button" class="slot-remove-btn" data-return-uid="${card.uid}" title="Zurück in den Hefter">↩</button>
            ${renderCardHtml(card, { draggable: true, dragSource: 'tisch', slotIdx: idx })}
          </div>
        `;
      }
      return `
        <div class="tisch-slot ${isCenter ? 'is-center' : ''} ${pickReady}" data-tisch-slot="${idx}">
          <button type="button" class="slot-empty-btn" data-pick-slot="${idx}">
            <span class="slot-num-pill">${slotDirs[idx]}</span>
            <span>${selectedCardForMove ? '📥 Hierher!' : '+ Karte'}</span>
          </button>
        </div>
      `;
    }).join('');
    if (typeof KartenAnim !== 'undefined') KartenAnim.mountHeroAnimations(el('tischGrid'));

    if (comboInfo.activeCombos.length) {
      el('tischComboBar').innerHTML = `🔮 Aktiv (×${comboInfo.totalIncomeMultiplier} Tempo): ` +
        comboInfo.activeCombos.map(c => `${c.icon} ${c.name}`).join(' · ');
    } else {
      el('tischComboBar').textContent = '💡 Ziehe Karten auf Plätze 1–9 (Reihe, Spalte, Diagonale, Kreuz, 4 Ecken) für Geheim-Kombos!';
    }

    const loreLinesEl = el('tischLoreLines');
    if (loreLinesEl) {
      const placedLines = (state.showcase || []).map((uid, idx) => {
        const card = uid ? byUid.get(uid) : null;
        if (!card) return null;
        const d = defMap[card.defId];
        return `<div class="tisch-lore-line"><strong>Platz ${idx + 1} · ${d.name}:</strong> ${d.lore}</div>`;
      }).filter(Boolean);
      loreLinesEl.innerHTML = placedLines.length
        ? placedLines.join('')
        : '<div class="muted">Lege Karten auf den Tisch, um ihre Zeilen der Reihe nach von 1 bis 9 zu lesen.</div>';
    }

    const solvedCount = (state.discoveredCombos || []).length;
    el('comboSummary').textContent = `🔮 Geheime Tisch-Kombos (${solvedCount} / ${KARTEN_CONFIG.combos.length} entdeckt)`;
    const activeIds = new Set(comboInfo.activeCombos.map(c => c.id));
    const solvedIds = new Set(state.discoveredCombos || []);
    el('comboRiddleList').innerHTML = KARTEN_CONFIG.combos.map(c => {
      const solved = solvedIds.has(c.id);
      const active = activeIds.has(c.id);
      return `
        <div class="combo-riddle-item ${solved ? 'is-solved' : ''} ${active ? 'is-active' : ''}">
          <div><strong>${c.icon} ${solved ? c.name : 'Geheime Tisch-Kombo'}</strong> · <small>${c.patternHint}</small> ${active ? '✨ AKTIV' : solved ? '✅' : '🔒'}</div>
          <div class="muted">${c.riddle}</div>
          <div style="font-size:11px;color:#fde047;margin-top:2px;">+${c.rewardCoins} 🪙, +${c.rewardJewels} 💎 · ${c.bonusText}</div>
        </div>
      `;
    }).join('');

    renderBinder();
  }

  function renderFilterChips() {
    const ownedDefs = Object.keys(state.binder).length;
    const dupes = KartenEngine.getSellableDuplicates(state).length;
    const shinyOwned = new Set(state.inventory.filter(c => c.finish !== 'normal').map(c => c.defId)).size;
    const onTable = (state.showcase || []).filter(Boolean).length;
    const freeUnique = Object.entries(state.binder).filter(([, uid]) => !(state.showcase || []).includes(uid)).length;

    const statusDefs = [
      ['all', `📚 Alle (${KARTEN_CONFIG.cards.length})`],
      ['owned', `✅ Meine (${ownedDefs})`],
      ['free', `✋ Frei (${freeUnique})`],
      ['duplicates', `🪙 Doppelte (${dupes})`],
      ['shiny', `🌈 Glitzer (${shinyOwned})`],
      ['table', `🪑 Am Tisch (${onTable})`],
      ['preview', '👁️ Vorschau'],
      ['hidden', '🔒 Geheim']
    ];
    el('statusChips').innerHTML = statusDefs.map(([id, lbl]) =>
      `<button type="button" class="f-chip ${filters.status === id ? 'active' : ''}" data-filter-status="${id}">${lbl}</button>`
    ).join('');

    const rarDefs = [
      ['all', 'Alle Stufen'], ['rare', 'Selten'], ['epic', 'Episch'], ['mythic', 'Mythisch'], ['secret', 'Secret'], ['divine', 'Divine']
    ];
    el('rarityChips').innerHTML = rarDefs.map(([id, lbl]) =>
      `<button type="button" class="f-chip ${filters.rarity === id ? 'active' : ''}" data-rarity="${id}" data-filter-rarity="${id}">${lbl}</button>`
    ).join('');

    const elemDefs = [
      ['all', 'Alle Elem.'], ['natur', '🌿'], ['feuer', '🔥'], ['sturm', '⚡'], ['zeit', '⏳'], ['kosmos', '🌌'], ['gold', '🪙']
    ];
    el('elementChips').innerHTML = elemDefs.map(([id, lbl]) =>
      `<button type="button" class="f-chip ${filters.element === id ? 'active' : ''}" data-filter-element="${id}">${lbl}</button>`
    ).join('');

    const anyFilter = filters.status !== 'all' || filters.rarity !== 'all' || filters.element !== 'all' || filters.world !== 'all' || filters.query !== '';
    el('resetFiltersBtn').hidden = !anyFilter;
  }

  function renderBinder() {
    renderFilterChips();
    const ownedDefs = Object.keys(state.binder).length;
    el('binderProgress').textContent = `${ownedDefs}/${KARTEN_CONFIG.cards.length} entdeckt · ${state.inventory.length} Karten gesamt`;

    const copyCounts = countCopiesByDef();
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    const q = filters.query.trim().toLowerCase();

    // Duplikate-Ansicht zeigt direkt jede einzelne doppelte CardInstance
    if (filters.status === 'duplicates') {
      let dupes = KartenEngine.getSellableDuplicates(state).filter(c => {
        const def = defMap[c.defId];
        if (filters.world !== 'all' && def.world !== filters.world) return false;
        if (filters.rarity !== 'all' && def.rarity !== filters.rarity) return false;
        if (filters.element !== 'all' && def.element !== filters.element) return false;
        if (q && !def.name.toLowerCase().includes(q) && !String(def.num).includes(q) && !def.world.toLowerCase().includes(q)) return false;
        return true;
      });
      const ps = filters.pageSize;
      const totalPages = Math.max(1, Math.ceil(dupes.length / ps));
      binderPage = Math.max(0, Math.min(totalPages - 1, binderPage));
      const slice = dupes.slice(binderPage * ps, (binderPage + 1) * ps);
      el('pageLabel').textContent = `${binderPage + 1}/${totalPages}`;
      el('firstPageBtn').disabled = binderPage <= 0;
      el('prevPageBtn').disabled = binderPage <= 0;
      el('nextPageBtn').disabled = binderPage >= totalPages - 1;
      el('lastPageBtn').disabled = binderPage >= totalPages - 1;
      el('binderGrid').innerHTML = slice.length
        ? slice.map(c => renderCardHtml(c, { draggable: true, dragSource: 'binder', copyCount: copyCounts[c.defId] })).join('')
        : '<div class="binder-secret-slot" style="grid-column:1/-1;cursor:default;">Keine freien Doppelten für diesen Filter.</div>';
      renderExtrasDrawer(copyCounts);
      return;
    }

    // Standard: 300-Karten-Sammelansicht
    let entries = KARTEN_CONFIG.cards.map(def => {
      const uid = state.binder[def.id];
      const onTableInst = state.inventory.find(c => c.defId === def.id && (state.showcase || []).includes(c.uid));
      const bestInst = uid ? byUid.get(uid) : onTableInst || state.inventory.find(c => c.defId === def.id) || null;
      return { def, instance: bestInst };
    });

    if (filters.world !== 'all') entries = entries.filter(e => e.def.world === filters.world);
    if (filters.rarity !== 'all') entries = entries.filter(e => e.def.rarity === filters.rarity);
    if (filters.element !== 'all') entries = entries.filter(e => e.def.element === filters.element);

    if (q) {
      entries = entries.filter(e => {
        if (e.def.hidden && !e.instance) return String(e.def.num).includes(q) || e.def.world.toLowerCase().includes(q);
        return e.def.name.toLowerCase().includes(q) || String(e.def.num).includes(q) || e.def.world.toLowerCase().includes(q);
      });
    }

    if (filters.status === 'owned') entries = entries.filter(e => e.instance);
    else if (filters.status === 'free') entries = entries.filter(e => e.instance && !(state.showcase || []).includes(e.instance.uid));
    else if (filters.status === 'table') entries = entries.filter(e => e.instance && (state.showcase || []).includes(e.instance.uid));
    else if (filters.status === 'shiny') entries = entries.filter(e => e.instance && state.inventory.some(c => c.defId === e.def.id && c.finish !== 'normal'));
    else if (filters.status === 'preview') entries = entries.filter(e => !e.def.hidden);
    else if (filters.status === 'hidden') entries = entries.filter(e => e.def.hidden);

    // Sortierung
    const rarRank = r => KartenEngine.RARITY_ORDER.indexOf(r);
    if (filters.sort === 'rarity') {
      entries.sort((a, b) => rarRank(b.def.rarity) - rarRank(a.def.rarity) || a.def.num - b.def.num);
    } else if (filters.sort === 'value') {
      entries.sort((a, b) => {
        const va = a.instance ? KartenEngine.cardSellValue(a.instance, state) : KARTEN_CONFIG.rarities[a.def.rarity].baseValue;
        const vb = b.instance ? KartenEngine.cardSellValue(b.instance, state) : KARTEN_CONFIG.rarities[b.def.rarity].baseValue;
        return vb - va || a.def.num - b.def.num;
      });
    } else if (filters.sort === 'name') {
      entries.sort((a, b) => a.def.name.localeCompare(b.def.name, 'de'));
    } else if (filters.sort === 'newest') {
      entries.sort((a, b) => (b.instance?.obtainedAt || 0) - (a.instance?.obtainedAt || 0) || a.def.num - b.def.num);
    }

    const ps = filters.pageSize;
    const totalPages = Math.max(1, Math.ceil(entries.length / ps));
    binderPage = Math.max(0, Math.min(totalPages - 1, binderPage));
    const slice = entries.slice(binderPage * ps, (binderPage + 1) * ps);

    el('pageLabel').textContent = `${binderPage + 1}/${totalPages}`;
    el('firstPageBtn').disabled = binderPage <= 0;
    el('prevPageBtn').disabled = binderPage <= 0;
    el('nextPageBtn').disabled = binderPage >= totalPages - 1;
    el('lastPageBtn').disabled = binderPage >= totalPages - 1;

    el('binderGrid').innerHTML = slice.length ? slice.map(({ def, instance }) => {
      if (instance) {
        return renderCardHtml(instance, { draggable: true, dragSource: 'binder', copyCount: copyCounts[def.id] });
      }
      if (!def.hidden) return renderPreviewGhostHtml(def);
      const r = KARTEN_CONFIG.rarities[def.rarity];
      return `
        <button type="button" class="binder-secret-slot" data-secret-hint="${def.id}">
          <strong>#${String(def.num).padStart(3, '0')} · GEHEIM</strong>
          <span class="lock-q">🔒</span>
          <span style="color:${r.color};font-weight:900;">${r.label}</span>
          <small>${def.world}</small>
        </button>
      `;
    }).join('') : '<div class="binder-secret-slot" style="grid-column:1/-1;cursor:default;">Keine Karten für diesen Filter.</div>';

    renderExtrasDrawer(copyCounts);
  }

  function renderExtrasDrawer(copyCounts) {
    const free = KartenEngine.getSellableDuplicates(state);
    el('extrasSummary').textContent = `🎒 Doppelte & Ersatzkarten im Inventar (${free.length} frei)`;
    const box = el('inventoryExtras');
    box.innerHTML = free.length
      ? free.slice(0, 60).map(c => renderCardHtml(c, { draggable: true, dragSource: 'binder', copyCount: copyCounts[c.defId] })).join('')
      : '<p class="muted">Alle deine Karten stecken sicher im Hefter oder auf dem 3×3-Tisch.</p>';
  }

  function renderPacksTab() {
    const boosts = [];
    if (state.powerUps.clover > 0) boosts.push(`🍀 Glücks-Klee ×${state.powerUps.clover}`);
    if (state.powerUps.holoPolish > 0) boosts.push(`🌈 Holo-Politur ×${state.powerUps.holoPolish}`);
    if (state.powerUps.magnet > 0) boosts.push(`🧲 Magnet St.${state.powerUps.magnet}`);
    el('activeBoosts').innerHTML = boosts.map(b => `<span class="boost-chip">${b}</span>`).join('');

    el('trayCount').textContent = String(state.deskPacks.length);
    const listEl = el('deskPackList');
    if (!state.deskPacks.length) {
      listEl.innerHTML = '<p class="muted">Gerade keine Packs da. Hol dir neue unter „👑 Gold-Boxen“!</p>';
    } else {
      listEl.innerHTML = state.deskPacks.map(p => {
        const def = packMap[p.packId];
        const statusLabel = p.status === 'stored' ? 'Antippen' : p.status === 'in_hand' ? 'In der Hand' : `Offen (${p.revealIndex}/${p.cards.length})`;
        return `
          <button type="button" class="desk-pack-btn theme-${def.theme} ${p.status !== 'stored' ? 'is-active' : ''}" data-pack-uid="${p.uid}">
            <span class="p-icon">${def.icon}</span>
            <span>${def.name}</span>
            <small>${statusLabel}</small>
          </button>
        `;
      }).join('');
    }
    el('rescueBox').hidden = !KartenEngine.canClaimRescuePack(state);

    const active = KartenEngine.activePack(state);
    const centerEl = el('deskCenter');
    if (typeof KartenAnim !== 'undefined') KartenAnim.unmountHeroAnimations(centerEl);

    if (active && rippingPackUid === active.uid) {
      const def = packMap[active.packId];
      const best = KartenEngine.packBestRarity(active);
      const sparks = Array.from({ length: 12 }, (_, i) => {
        const ang = (i / 12) * Math.PI * 2;
        const dist = 80 + (i % 3) * 35;
        return `<span class="spark-dot" style="--tx:${Math.round(Math.cos(ang) * dist)}px;--ty:${Math.round(Math.sin(ang) * dist)}px;"></span>`;
      }).join('');
      centerEl.innerHTML = `
        <div class="rip-burst">
          <div class="burst-rays rarity-${best}"></div>
          ${sparks}
          <div class="hand-pack theme-${def.theme} is-ripping">
            <span class="big-icon">${def.icon}</span>
            <strong>${def.name}</strong>
          </div>
        </div>
        <p><strong>✂️ Ritsch! Pack wird aufgerissen …</strong></p>
      `;
      return;
    }

    if (active && active.status === 'in_hand') {
      const def = packMap[active.packId];
      centerEl.innerHTML = `
        <p class="muted">Schritt 2 von 3: Pack in der Hand</p>
        <button id="ripPackBtn" type="button" class="hand-pack theme-${def.theme}">
          <span class="big-icon">${def.icon}</span>
          <strong>${def.name}</strong>
          <span>✂️ Tippen zum Aufreißen!</span>
        </button>
        <button id="putBackBtn" type="button" class="btn btn-small">⬅️ Zurücklegen</button>
      `;
      el('ripPackBtn').addEventListener('click', () => {
        const res = KartenEngine.openPackInHand(state, active.uid);
        if (res.ok) {
          Kartensound.play('rip');
          lastRevealed = null;
          rippingPackUid = active.uid;
          renderPacksTab();
          const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          setTimeout(() => {
            rippingPackUid = null;
            setToast(`${def.name} aufgerissen! Zieh jetzt Karte für Karte heraus! ✨`);
            persistAndRender();
          }, reduced ? 40 : 540);
        }
      });
      el('putBackBtn').addEventListener('click', () => {
        KartenEngine.putBackPack(state, active.uid);
        persistAndRender();
      });
      return;
    }

    if (active && active.status === 'revealing') {
      const def = packMap[active.packId];
      const remaining = active.cards.length - active.revealIndex;
      const done = remaining === 0;
      const best = KartenEngine.packBestRarity(active);
      const stackBacks = active.cards.map((_, i) =>
        `<span class="mini-back ${i < active.revealIndex ? 'opened' : ''}">🃏</span>`
      ).join('');

      const cardView = lastRevealed && lastRevealed.packUid === active.uid
        ? `<div class="reveal-stage">
             <div class="burst-rays rarity-${defMap[lastRevealed.card.defId].rarity}" style="opacity:${['mythic','secret','divine'].includes(defMap[lastRevealed.card.defId].rarity) ? 0.85 : 0.25};"></div>
             ${renderCardHtml(lastRevealed.card, { big: true, isNew: lastRevealed.isNewDef, wasHidden: lastRevealed.wasHidden })}
           </div>`
        : `<div class="reveal-stage">
             <div class="burst-rays rarity-${best}" style="opacity:0.4;"></div>
             <div class="hand-pack theme-${def.theme}" style="cursor:default;animation:none;">
               <span class="big-icon">🃏</span>
               <strong>${def.cardsPerPack} Karten bereit!</strong>
               <span>Ziehe eine nach der anderen</span>
             </div>
           </div>`;

      centerEl.innerHTML = `
        <p><strong>${def.icon} ${def.name}</strong> · Karte ${active.revealIndex} von ${active.cards.length}</p>
        <div class="card-stack-backs">${stackBacks}</div>
        ${cardView}
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          ${done
            ? `<button id="finishPackBtn" type="button" class="btn btn-green">✅ Karten einsammeln &amp; zum Tisch</button>`
            : `<button id="pullCardBtn" type="button" class="btn btn-gold">🃏 Karte ziehen (${remaining} übrig)</button>
               <button id="pullAllBtn" type="button" class="btn btn-small">⏩ Alle aufdecken</button>`
          }
        </div>
      `;

      const bigCard = centerEl.querySelector('.tcg-card.reveal-big');
      if (bigCard) attachTilt(bigCard);
      if (typeof KartenAnim !== 'undefined') KartenAnim.mountHeroAnimations(centerEl);

      if (!done) {
        el('pullCardBtn').addEventListener('click', () => {
          const res = KartenEngine.revealNextCard(state, active.uid);
          if (res.ok) {
            lastRevealed = { packUid: active.uid, card: res.card, isNewDef: res.isNewDef, wasHidden: res.wasHidden };
            const r = defMap[res.card.defId].rarity;
            if (r === 'divine' || r === 'secret') Kartensound.play('divine');
            else if (r === 'mythic' || res.card.finish !== 'normal') Kartensound.play('mythic');
            else Kartensound.play('flip');
            setToast(res.wasHidden
              ? `🔓 GEHEIMKARTE ENTHÜLLT: ${defMap[res.card.defId].name}!`
              : `Gezogen: ${defMap[res.card.defId].name} (${KARTEN_CONFIG.rarities[r].label})!`);
            persistAndRender();
          }
        });
        el('pullAllBtn').addEventListener('click', () => {
          const batch = KartenEngine.revealAllRemainingCards(state, active.uid);
          if (batch.ok) {
            const last = batch.revealed[batch.revealed.length - 1];
            lastRevealed = { packUid: active.uid, card: last.card, isNewDef: last.isNewDef, wasHidden: last.wasHidden };
            Kartensound.play('mythic');
            setToast(`${batch.revealed.length} Karten gleichzeitig aufgedeckt!`);
            persistAndRender();
          }
        });
      } else {
        el('finishPackBtn').addEventListener('click', () => {
          KartenEngine.finishPack(state, active.uid);
          lastRevealed = null;
          Kartensound.play('coin');
          setToast('Die neuen Karten sind im 📖 Hefter – ziehe sie jetzt auf deinen 3×3-Tisch!');
          persistAndRender();
          switchTab('workspace');
        });
      }
      return;
    }

    centerEl.innerHTML = `
      <div style="font-size:64px;">📦✨</div>
      <h3>${state.deskPacks.length ? 'Tippe rechts auf ein Pack zum Öffnen!' : 'Keine ungeöffneten Packs da'}</h3>
      <p class="muted">${state.deskPacks.length ? 'Pack antippen → in der Hand aufreißen → Karte für Karte ziehen.' : 'Kaufe dir neue Packs oder Gold-Boxen im Shop!'}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button id="goShopBtn" type="button" class="btn btn-gold">👑 Gold-Boxen kaufen</button>
        <button id="goWorkspaceBtn" type="button" class="btn btn-purple">🪑 Zurück zu Tisch &amp; Hefter</button>
      </div>
    `;
    el('goShopBtn').addEventListener('click', () => switchTab('shop'));
    el('goWorkspaceBtn').addEventListener('click', () => switchTab('workspace'));
  }

  function renderShop() {
    el('shopPackGrid').innerHTML = KARTEN_CONFIG.packs.map(p => {
      const canCoins = state.coins >= p.price;
      const canJewels = p.altPriceJewels && state.jewels >= p.altPriceJewels;
      return `
        <article class="shop-card theme-${p.theme}">
          <div class="shop-icon">${p.icon}</div>
          <h3>${p.name}</h3>
          <p class="muted">${p.luckLabel} · ${p.cardsPerPack} Karten</p>
          <p class="muted">${p.desc}</p>
          <button type="button" class="btn ${p.theme === 'gold' ? 'btn-gold' : p.theme === 'god' ? 'btn-purple' : ''}" data-buy-pack="${p.id}" data-currency="coins" ${canCoins ? '' : 'disabled'}>
            🪙 ${p.price.toLocaleString('de-DE')} Coins kaufen
          </button>
          ${p.altPriceJewels ? `
            <button type="button" class="btn btn-small btn-purple" data-buy-pack="${p.id}" data-currency="jewels" ${canJewels ? '' : 'disabled'}>
              💎 Mit ${p.altPriceJewels} Juwelen kaufen
            </button>
          ` : ''}
        </article>
      `;
    }).join('');

    el('powerUpGrid').innerHTML = KARTEN_CONFIG.powerUps.map(u => {
      const current = state.powerUps[u.id] || 0;
      const isUp = u.type === 'upgrade';
      const maxed = isUp ? current >= u.maxLevel : current >= u.maxCharges;
      const price = isUp ? u.price * (current + 1) : u.price;
      const status = isUp ? `Stufe ${current}/${u.maxLevel}` : `Vorrat: ${current}/${u.maxCharges}`;
      return `
        <article class="powerup-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${u.icon} ${u.name}</strong>
            <span class="muted">${status}</span>
          </div>
          <p class="muted">${u.desc}</p>
          <button type="button" class="btn btn-small btn-green" data-buy-powerup="${u.id}" ${maxed || state.coins < price ? 'disabled' : ''}>
            ${maxed ? '✅ Maximum' : `🪙 ${price} Coins`}
          </button>
        </article>
      `;
    }).join('');

    el('exchangeBtn').disabled = state.jewels < KARTEN_CONFIG.jewelExchange.jewels;

    const rows = KARTEN_CONFIG.packs.map(p => {
      const total = Object.values(p.rarityWeights).reduce((s, n) => s + n, 0);
      const pct = r => ((p.rarityWeights[r] / total) * 100).toFixed(1).replace('.', ',') + ' %';
      return `<tr><td>${p.icon} ${p.name}</td><td>${pct('rare')}</td><td>${pct('epic')}</td><td>${pct('mythic')}</td><td>${pct('secret')}</td><td>${pct('divine')}</td></tr>`;
    }).join('');
    el('oddsTableWrap').innerHTML = `<table><thead><tr><th>Pack</th><th>Selten</th><th>Episch</th><th>Mythisch</th><th>Secret</th><th>Divine</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function renderMarket() {
    el('marketOfferGrid').innerHTML = state.marketOffers.map(offer => {
      const matches = KartenEngine.matchingCardsForOffer(state, offer);
      const ready = offer.kind === 'trade_2rare_for_epic' ? matches.length >= 2 : matches.length >= 1;
      return `
        <article class="offer-card">
          <span class="npc-badge">${offer.npcName}</span>
          <h3>${offer.title}</h3>
          <p class="muted">${offer.desc}</p>
          <p class="muted">Passende freie Karten bei dir: <strong>${matches.length}</strong></p>
          <button type="button" class="btn btn-small ${ready ? 'btn-green' : ''}" data-accept-offer="${offer.id}" ${ready ? '' : 'disabled'}>
            ${offer.kind === 'trade_2rare_for_epic' ? '🤝 2 Seltene tauschen' : '🪙 Sofort verkaufen'}
          </button>
        </article>
      `;
    }).join('');

    const free = KartenEngine.getSellableDuplicates(state);
    const totalVal = free.reduce((s, c) => s + KartenEngine.cardSellValue(c, state), 0);
    el('sellDupesBtn').disabled = free.length === 0;
    el('sellDupesBtn').textContent = free.length
      ? `🪙 ${free.length} freie Doppelte für ${totalVal.toLocaleString('de-DE')} 🪙 verkaufen`
      : 'Keine freien Doppelten';

    el('sellableGrid').innerHTML = free.length
      ? free.slice(0, 60).map(c => renderCardHtml(c)).join('')
      : '<p class="muted">Keine freien Karten zum Verkaufen.</p>';
  }

  function attachTilt(cardEl) {
    const update = (clientX, clientY) => {
      const r = cardEl.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (clientY - r.top) / r.height));
      cardEl.style.setProperty('--rx', `${((0.5 - py) * 14).toFixed(1)}deg`);
      cardEl.style.setProperty('--ry', `${((px - 0.5) * 16).toFixed(1)}deg`);
    };
    cardEl.addEventListener('pointermove', e => update(e.clientX, e.clientY));
    cardEl.addEventListener('pointerleave', () => {
      cardEl.style.setProperty('--rx', '0deg');
      cardEl.style.setProperty('--ry', '0deg');
    });
  }

  // Schneller Karten-Picker beim Antippen eines freien Tisch-Platzes
  let pickerTargetSlot = null;
  function openSlotPicker(slotIdx) {
    pickerTargetSlot = slotIdx;
    el('pickerTitle').textContent = `🃏 Karte auf Tisch-Platz ${slotIdx + 1} legen`;
    el('pickerSearch').value = '';
    renderPickerGrid();
    el('pickerModal').hidden = false;
  }
  function renderPickerGrid() {
    const q = (el('pickerSearch').value || '').trim().toLowerCase();
    const list = state.inventory.filter(c => {
      const d = defMap[c.defId];
      if (!q) return true;
      return d.name.toLowerCase().includes(q) || String(d.num).includes(q) || d.world.toLowerCase().includes(q);
    });
    el('pickerGrid').innerHTML = list.length
      ? list.slice(0, 60).map(c => renderCardHtml(c)).join('')
      : '<p class="muted">Keine passenden Karten im Inventar! Öffne erst ein paar Packs.</p>';
  }
  el('pickerSearch').addEventListener('input', renderPickerGrid);
  el('pickerCloseBtn').addEventListener('click', () => { el('pickerModal').hidden = true; pickerTargetSlot = null; });
  el('pickerBackdrop').addEventListener('click', () => { el('pickerModal').hidden = true; pickerTargetSlot = null; });
  el('pickerGrid').addEventListener('click', (e) => {
    const cardEl = e.target.closest('[data-card-uid]');
    if (!cardEl || pickerTargetSlot === null) return;
    const res = KartenEngine.placeInShowcaseSlot(state, pickerTargetSlot, cardEl.dataset.cardUid);
    el('pickerModal').hidden = true;
    pickerTargetSlot = null;
    if (res.ok) handleActionResult(res);
  });

  function openCardModal(uid) {
    const card = state.inventory.find(c => c.uid === uid);
    if (!card) return;
    const def = defMap[card.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[card.finish];
    const elem = KARTEN_CONFIG.elements[def.element];
    const inBinder = state.binder[def.id] === card.uid;
    const showIdx = (state.showcase || []).indexOf(card.uid);
    const sellVal = KartenEngine.cardSellValue(card, state);
    const inc = KartenEngine.cardIncomePerSec(card);

    if (typeof KartenAnim !== 'undefined') KartenAnim.unmountHeroAnimations(el('modalCardPreview'));
    el('modalCardPreview').innerHTML = renderCardHtml(card, { big: true });
    const previewCard = el('modalCardPreview').querySelector('.tcg-card');
    if (previewCard) attachTilt(previewCard);
    if (typeof KartenAnim !== 'undefined') KartenAnim.mountHeroAnimations(el('modalCardPreview'));

    const layersInfo = typeof KartenAnim !== 'undefined' ? KartenAnim.resolveLayers(def, card.finish) : null;
    const layersRow = layersInfo
      ? `<div><strong>🎬 Animations-Schichten:</strong> ${layersInfo.creature.icon} ${layersInfo.creature.label} · ${layersInfo.element.icon} ${layersInfo.element.label} · ${layersInfo.rarity.icon} ${layersInfo.rarity.label} · ${layersInfo.finish.icon} ${layersInfo.finish.label}</div>`
      : '';

    el('modalTitle').textContent = `#${String(def.num).padStart(3, '0')} ${def.name}`;
    el('modalLore').textContent = def.lore;
    el('modalStats').innerHTML = `
      <div><strong>Seltenheit:</strong> <span style="color:${rarity.color}">${rarity.label}</span></div>
      <div><strong>Ausführung:</strong> ${finish.icon} ${finish.label}</div>
      <div><strong>Element &amp; Welt:</strong> ${elem.icon} ${elem.label} · ${def.world}</div>
      <div><strong>Ladenwert:</strong> ${sellVal} 🪙 · <strong>Tempo:</strong> +${inc.toFixed(2)} 🪙/s</div>
      ${layersRow}
    `;

    el('modalActions').innerHTML = `
      <div style="font-size:13px;font-weight:800;color:#fde047;">🪑 Auf 3×3-Tisch-Platz legen (oder tauschen):</div>
      <div class="slot-btn-row three">
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `
          <button type="button" class="btn btn-small ${showIdx === i ? 'btn-green' : 'btn-gold'}" data-place-table="${i}">
            ${showIdx === i ? `✅ P.${i + 1}` : `Platz ${i + 1}`}
          </button>
        `).join('')}
      </div>
      ${showIdx !== -1 ? '<button type="button" id="modalReturnBtn" class="btn btn-small btn-purple">↩ Zurück in den Hefter</button>' : ''}
      <button type="button" id="modalBinderBtn" class="btn btn-small">
        ${inBinder ? '📤 Aus dem Hefter-Hauptfach lösen' : '📖 Als Hefter-Hauptkarte merken'}
      </button>
      <button type="button" id="modalSellBtn" class="btn btn-small btn-danger">
        🪙 Im Laden für ${sellVal} Coins verkaufen
      </button>
    `;

    el('modalActions').querySelectorAll('[data-place-table]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.placeTable);
        const res = showIdx === idx
          ? KartenEngine.returnCardToBinder(state, uid)
          : KartenEngine.placeInShowcaseSlot(state, idx, uid);
        handleActionResult(res);
        if (res.unlockedBookChapter) closeCardModal();
        else openCardModal(uid);
      };
    });

    const retBtn = el('modalReturnBtn');
    if (retBtn) {
      retBtn.onclick = () => {
        const res = KartenEngine.returnCardToBinder(state, uid);
        handleActionResult(res);
        if (res.unlockedBookChapter) closeCardModal();
        else openCardModal(uid);
      };
    }

    el('modalBinderBtn').onclick = () => {
      const res = KartenEngine.toggleBinderCard(state, uid);
      setToast(res.msg);
      Kartensound.play('pickup');
      persistAndRender();
      openCardModal(uid);
    };

    el('modalSellBtn').onclick = () => {
      const res = KartenEngine.sellCardShop(state, uid, true);
      if (res.ok) {
        Kartensound.play('coin');
        setToast(res.msg);
        closeCardModal();
        persistAndRender();
      }
    };

    el('cardModal').hidden = false;
  }

  let activeBookChapterId = null;
  function openSecretBook(focusChapterId = null) {
    if (typeof GeheimBuch === 'undefined') return;
    const unlocked = state.unlockedBookChapters || [];
    if (!unlocked.length) return;
    activeBookChapterId = focusChapterId && unlocked.includes(focusChapterId)
      ? focusChapterId
      : unlocked[unlocked.length - 1];
    renderSecretBook();
    el('secretBookModal').hidden = false;
  }

  function renderSecretBook() {
    if (typeof GeheimBuch === 'undefined') return;
    const unlocked = new Set(state.unlockedBookChapters || []);
    el('secretBookTabs').innerHTML = GeheimBuch.CHAPTERS.map(ch => {
      const isOpen = unlocked.has(ch.id);
      return `<button type="button" class="codex-tab ${ch.id === activeBookChapterId ? 'active' : ''}" data-book-tab="${ch.id}" ${isOpen ? '' : 'disabled'}>${isOpen ? `Kapitel ${ch.roman}` : '✦ ? ✦'}</button>`;
    }).join('');

    const ch = GeheimBuch.CHAPTERS.find(c => c.id === activeBookChapterId);
    if (!ch || !unlocked.has(ch.id)) {
      el('secretBookPage').innerHTML = '<p>…</p>';
      return;
    }
    if (ch.minimalMaisChapter) {
      el('secretBookPage').innerHTML = `
        <img class="codex-mais-img" src="${ch.image}" alt="Mais">
        <p>${ch.text}</p>
      `;
      return;
    }
    el('secretBookPage').innerHTML = `
      <h3>${ch.title}</h3>
      <p>${ch.text}</p>
    `;
  }

  el('secretBookTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-tab]');
    if (!btn || btn.disabled) return;
    activeBookChapterId = btn.dataset.bookTab;
    renderSecretBook();
  });
  el('secretBookBtn').addEventListener('click', () => openSecretBook());
  el('secretBookCloseBtn').addEventListener('click', () => { el('secretBookModal').hidden = true; });
  el('secretBookBackdrop').addEventListener('click', () => { el('secretBookModal').hidden = true; });

  function handleActionResult(res) {
    if (!res || !res.ok) return;
    const foundCombo = res.comboResult?.newlyDiscovered?.length > 0;
    const foundBook = res.unlockedBookChapter;
    if (foundBook) Kartensound.play('book');
    else Kartensound.play(foundCombo ? 'combo' : 'coin');
    setToast(foundBook ? `📕 Ein Kapitel erwacht: ${foundBook.title} …` : res.msg);
    persistAndRender();
    if (foundCombo && typeof KartenAnim !== 'undefined') {
      KartenAnim.triggerComboPulse(document.querySelectorAll('.tisch-slot.is-combo'));
    }
    if (foundBook) openSecretBook(foundBook.id);
  }

  function closeCardModal() {
    if (typeof KartenAnim !== 'undefined') KartenAnim.unmountHeroAnimations(el('modalCardPreview'));
    el('cardModal').hidden = true;
  }

  function renderLeaderboardTab() {
    if (typeof KartenHighscores === 'undefined') return;
    const stats = KartenEngine.computeCollectionStats(state);
    const activeName = KartenHighscores.ensurePlayerIdentity(true);

    el('lbCurrentName').textContent = activeName;
    const cloudEl = el('lbCloudBadge');
    cloudEl.textContent = KartenHighscores.isOnline() ? '☁️ Live-Cloud verbunden' : '💾 Lokal (Offline bereit)';
    cloudEl.classList.toggle('is-online', KartenHighscores.isOnline());

    el('lbMyStats').innerHTML =
      `<span class="ks-stat-pill">🏅 Rekord: <b>${stats.bestScore.toLocaleString('de-DE')}</b> Pkt</span>` +
      `<span class="ks-stat-pill">📖 Hefter: <b>${stats.uniqueCards}/300</b></span>` +
      `<span class="ks-stat-pill">✨ Glitzer: <b>${stats.shinySpecies}</b></span>` +
      `<span class="ks-stat-pill">🔮 Kombos: <b>${stats.combos}/${KARTEN_CONFIG.combos.length}</b></span>`;

    if (!nickSuggestions.length) {
      nickSuggestions = KartenHighscores.getNicknameSuggestions(5, activeName);
    }
    el('nickChipsRow').innerHTML = nickSuggestions.map(nick => `
      <button type="button" class="f-chip ${nick === activeName ? 'active' : ''}" data-pick-nick="${escapeHtml(nick)}">${escapeHtml(nick)}</button>
    `).join('');

    document.querySelectorAll('[data-lb-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lbMode === lbMode);
    });

    const listEl = el('cardsLeaderboardList');
    const medals = ['🥇', '🥈', '🥉'];
    const meLow = activeName.trim().toLowerCase();

    if (lbMode === 'fightzone') {
      const fz = KartenHighscores.loadFightzoneScores()
        .filter(p => KartenHighscores.isValidNickname(p.name) && (Number(p.score) || 0) > 0)
        .sort((a, b) => (b.score - a.score) || (b.trophies - a.trophies))
        .slice(0, 20);
      const maxVal = Math.max(1, fz[0]?.score || 1);
      listEl.innerHTML = fz.length ? fz.map((p, idx) => {
        const isMe = p.name.trim().toLowerCase() === meLow;
        const pct = Math.round(((p.score || 0) / maxVal) * 100);
        return `
          <div class="ks-lb-row ${idx === 0 ? 'is-first' : ''} ${isMe ? 'is-me' : ''}">
            <span class="ks-lb-rank">${medals[idx] || `#${idx + 1}`}</span>
            <span class="ks-lb-emoji">🥊</span>
            <div class="ks-lb-info">
              <div class="ks-lb-name">${escapeHtml(p.name)}${isMe ? '<span class="ks-me-badge">DU ⭐</span>' : ''}</div>
              <div class="ks-lb-sub">🏆 ${p.trophies || 0} Pokale in der Fightzone</div>
              <div class="ks-lb-bar"><i style="width:${pct}%"></i></div>
            </div>
            <span class="ks-lb-val">🎯 ${p.score || 0}</span>
          </div>
        `;
      }).join('') : '<p class="muted">Noch keine Fightzone-Highscores geladen. Öffne dort eine Runde oder tippe auf „🔄 Aktualisieren“!</p>';
      return;
    }

    const byUnique = lbMode === 'unique';
    const sorted = KartenHighscores.loadCardScores()
      .filter(p => KartenHighscores.isValidNickname(p.name) && ((Number(p.score) || 0) > 0 || (Number(p.uniqueCards) || 0) > 0))
      .sort((a, b) => byUnique
        ? ((b.uniqueCards || 0) - (a.uniqueCards || 0)) || ((b.score || 0) - (a.score || 0))
        : ((b.score || 0) - (a.score || 0)) || ((b.uniqueCards || 0) - (a.uniqueCards || 0)))
      .slice(0, 20);

    const maxVal = Math.max(1, byUnique ? (sorted[0]?.uniqueCards || 1) : (sorted[0]?.score || 1));
    listEl.innerHTML = sorted.length ? sorted.map((p, idx) => {
      const isMe = p.name.trim().toLowerCase() === meLow;
      const val = byUnique ? (p.uniqueCards || 0) : (p.score || 0);
      const pct = Math.round((val / maxVal) * 100);
      const primary = byUnique ? `📖 ${p.uniqueCards || 0}/300` : `🏅 ${(p.score || 0).toLocaleString('de-DE')}`;
      const secondary = byUnique
        ? `🏅 ${(p.score || 0).toLocaleString('de-DE')} Sammler-Punkte · ✨ ${p.shinyCount || 0} Glitzer · 🔮 ${p.combos || 0} Kombos`
        : `📖 ${p.uniqueCards || 0}/300 Karten · ✨ ${p.shinyCount || 0} Glitzer · 🔮 ${p.combos || 0} Kombos`;
      return `
        <div class="ks-lb-row ${idx === 0 ? 'is-first' : ''} ${isMe ? 'is-me' : ''}">
          <span class="ks-lb-rank">${medals[idx] || `#${idx + 1}`}</span>
          <span class="ks-lb-emoji">${escapeHtml(p.emoji || '🃏')}</span>
          <div class="ks-lb-info">
            <div class="ks-lb-name">${escapeHtml(p.name)}${isMe ? '<span class="ks-me-badge">DU ⭐</span>' : ''}</div>
            <div class="ks-lb-sub">${secondary}</div>
            <div class="ks-lb-bar"><i style="width:${pct}%"></i></div>
          </div>
          <span class="ks-lb-val">${primary}</span>
        </div>
      `;
    }).join('') : '<p class="muted">Noch keine Sammler in der Rangliste – öffne dein erstes Karten-Pack! 📦</p>';
  }

  async function refreshNickChips() {
    if (typeof KartenHighscores === 'undefined') return;
    nickSuggestions = await KartenHighscores.fetchOrGenerate5Suggestions(KartenHighscores.getPlayerName());
    renderLeaderboardTab();
  }

  function switchTab(tabId) {
    currentTab = tabId;
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tabId}`));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
    renderAll();
    if (tabId === 'leaderboard' && typeof KartenHighscores !== 'undefined') {
      KartenHighscores.syncOnline();
      refreshNickChips();
    }
  }

  function renderAll() {
    renderHud();
    if (currentTab === 'workspace') renderWorkspace();
    if (currentTab === 'packs') renderPacksTab();
    if (currentTab === 'shop') renderShop();
    if (currentTab === 'market') renderMarket();
    if (currentTab === 'leaderboard') renderLeaderboardTab();
  }

  // ========== POINTER DRAG & DROP (Hefter ⇄ Tisch & Tisch ⇄ Tisch) ==========
  let dragCtx = null;
  let suppressNextClick = false;

  function beginDrag(cardEl, source, slotIdx, x, y) {
    const uid = cardEl.dataset.cardUid;
    const card = state.inventory.find(c => c.uid === uid);
    if (!card) return;
    if (binderOnlyMode && source === 'binder') {
      binderOnlyMode = false;
      renderWorkspace();
    }
    const ghost = document.createElement('div');
    ghost.className = 'drag-ghost';
    ghost.innerHTML = renderCardHtml(card);
    ghost.style.left = `${x}px`;
    ghost.style.top = `${y}px`;
    document.body.appendChild(ghost);
    if (source === 'tisch') document.body.classList.add('dragging-from-tisch');
    dragCtx = { uid, source, slotIdx, ghost, active: true, startX: x, startY: y };
  }

  function clearDropHighlights() {
    document.querySelectorAll('.is-drop-over').forEach(n => n.classList.remove('is-drop-over'));
  }

  document.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    const cardEl = e.target.closest('.tcg-card[data-drag-source]');
    if (!cardEl || e.target.closest('[data-return-uid]')) return;
    const source = cardEl.dataset.dragSource;
    const slotIdx = cardEl.dataset.dragSlot !== undefined ? Number(cardEl.dataset.dragSlot) : null;
    const isGrip = Boolean(e.target.closest('[data-drag-grip]'));
    const startX = e.clientX;
    const startY = e.clientY;
    const pointerId = e.pointerId;

    if (e.pointerType !== 'touch' || isGrip) {
      if (isGrip) e.preventDefault();
      dragCtx = { pending: true, cardEl, source, slotIdx, startX, startY, pointerId, immediate: isGrip };
      if (isGrip) beginDrag(cardEl, source, slotIdx, startX, startY);
      return;
    }

    // Touch auf Karte: 160 ms halten startet Drag, sonst normales Scrollen/Antippen
    const timer = setTimeout(() => {
      if (dragCtx && dragCtx.pending && dragCtx.pointerId === pointerId) {
        beginDrag(cardEl, source, slotIdx, dragCtx.lastX || startX, dragCtx.lastY || startY);
      }
    }, 160);
    dragCtx = { pending: true, cardEl, source, slotIdx, startX, startY, lastX: startX, lastY: startY, pointerId, timer };
  });

  document.addEventListener('pointermove', (e) => {
    if (!dragCtx) return;
    dragCtx.lastX = e.clientX;
    dragCtx.lastY = e.clientY;

    if (dragCtx.pending && !dragCtx.active) {
      const dist = Math.hypot(e.clientX - dragCtx.startX, e.clientY - dragCtx.startY);
      if (dragCtx.timer && dist > 10) {
        clearTimeout(dragCtx.timer);
        dragCtx = null;
        return;
      }
      if (!dragCtx.timer && dist > 6) {
        beginDrag(dragCtx.cardEl, dragCtx.source, dragCtx.slotIdx, e.clientX, e.clientY);
      }
      return;
    }

    if (dragCtx.active) {
      e.preventDefault();
      dragCtx.ghost.style.left = `${e.clientX}px`;
      dragCtx.ghost.style.top = `${e.clientY}px`;
      clearDropHighlights();
      const target = document.elementFromPoint(e.clientX, e.clientY);
      const tSlot = target?.closest('[data-tisch-slot]');
      if (tSlot) {
        tSlot.classList.add('is-drop-over');
      } else if (dragCtx.source === 'tisch') {
        const bZone = target?.closest('[data-binder-dropzone]');
        if (bZone) bZone.classList.add('is-drop-over');
      }
    }
  });

  function cancelOrFinishDrag(e, cancelled = false) {
    if (!dragCtx) return;
    if (dragCtx.timer) clearTimeout(dragCtx.timer);
    if (!dragCtx.active) {
      dragCtx = null;
      return;
    }

    const { uid, source, slotIdx, ghost } = dragCtx;
    ghost.remove();
    document.body.classList.remove('dragging-from-tisch');
    clearDropHighlights();
    dragCtx = null;
    suppressNextClick = true;
    setTimeout(() => { suppressNextClick = false; }, 60);

    if (cancelled) return;
    const dropEl = document.elementFromPoint(e.clientX, e.clientY);
    const tSlot = dropEl?.closest('[data-tisch-slot]');
    const bZone = dropEl?.closest('[data-binder-dropzone]');

    if (tSlot) {
      const targetIdx = Number(tSlot.dataset.tischSlot);
      const res = source === 'tisch' && slotIdx !== null
        ? KartenEngine.swapShowcaseSlots(state, slotIdx, targetIdx)
        : KartenEngine.placeInShowcaseSlot(state, targetIdx, uid);
      if (res.ok) {
        selectedCardForMove = null;
        handleActionResult(res);
      }
    } else if (source === 'tisch' && bZone) {
      const res = KartenEngine.returnCardToBinder(state, uid);
      if (res.ok) {
        handleActionResult(res);
      }
    }
  }

  document.addEventListener('pointerup', e => cancelOrFinishDrag(e, false));
  document.addEventListener('pointercancel', e => cancelOrFinishDrag(e, true));

  // ========== KLICK-EREIGNISSE ==========
  document.addEventListener('click', (e) => {
    if (suppressNextClick) return;
    Kartensound.unlock();

    const navBtn = e.target.closest('.nav-btn');
    if (navBtn) { switchTab(navBtn.dataset.tab); return; }

    const returnBtn = e.target.closest('[data-return-uid]');
    if (returnBtn) {
      const res = KartenEngine.returnCardToBinder(state, returnBtn.dataset.returnUid);
      if (res.ok) handleActionResult(res);
      return;
    }

    const pickSlotBtn = e.target.closest('[data-pick-slot]');
    if (pickSlotBtn) {
      const slotIdx = Number(pickSlotBtn.dataset.pickSlot);
      if (selectedCardForMove) {
        const res = KartenEngine.placeInShowcaseSlot(state, slotIdx, selectedCardForMove);
        selectedCardForMove = null;
        if (res.ok) handleActionResult(res);
      } else {
        openSlotPicker(slotIdx);
      }
      return;
    }

    const statusBtn = e.target.closest('[data-filter-status]');
    if (statusBtn) { filters.status = statusBtn.dataset.filterStatus; binderPage = 0; renderBinder(); return; }

    const rarBtn = e.target.closest('[data-filter-rarity]');
    if (rarBtn) { filters.rarity = rarBtn.dataset.filterRarity; binderPage = 0; renderBinder(); return; }

    const elemBtn = e.target.closest('[data-filter-element]');
    if (elemBtn) { filters.element = elemBtn.dataset.filterElement; binderPage = 0; renderBinder(); return; }

    const packBtn = e.target.closest('[data-pack-uid]');
    if (packBtn) {
      const res = KartenEngine.pickUpPack(state, packBtn.dataset.packUid);
      if (res.ok) {
        Kartensound.play('pickup');
        setToast('Pack in die Hand genommen! Tippe in der Mitte auf das Pack zum Aufreißen.');
        persistAndRender();
      } else {
        Kartensound.play('error');
        setToast(res.msg);
      }
      return;
    }

    const buyPackBtn = e.target.closest('[data-buy-pack]');
    if (buyPackBtn) {
      const res = KartenEngine.buyPack(state, buyPackBtn.dataset.buyPack, buyPackBtn.dataset.currency);
      setToast(res.msg);
      Kartensound.play(res.ok ? 'buy' : 'error');
      if (res.ok) { persistAndRender(); switchTab('packs'); }
      return;
    }

    const buyPowBtn = e.target.closest('[data-buy-powerup]');
    if (buyPowBtn) {
      const res = KartenEngine.buyPowerUp(state, buyPowBtn.dataset.buyPowerup);
      setToast(res.msg);
      Kartensound.play(res.ok ? 'buy' : 'error');
      persistAndRender();
      return;
    }

    const offerBtn = e.target.closest('[data-accept-offer]');
    if (offerBtn) {
      const res = KartenEngine.fulfillMarketOffer(state, offerBtn.dataset.acceptOffer);
      setToast(res.msg);
      Kartensound.play(res.ok ? 'trade' : 'error');
      persistAndRender();
      return;
    }

    const secretEl = e.target.closest('[data-secret-hint]');
    if (secretEl) {
      const def = defMap[secretEl.dataset.secretHint];
      if (def) {
        Kartensound.play('pickup');
        setToast(`🔒 Geheimkarte #${String(def.num).padStart(3, '0')}: ${def.hint || 'Versteckt in seltenen Boxen!'}`);
      }
      return;
    }

    const previewEl = e.target.closest('[data-preview-def]');
    if (previewEl) {
      const def = defMap[previewEl.dataset.previewDef];
      if (def) setToast(`👁️ Vorschau #${String(def.num).padStart(3, '0')} ${def.name}: ${def.lore}`);
      return;
    }

    const cardEl = e.target.closest('.tcg-card');
    if (cardEl && cardEl.dataset.cardUid && !cardEl.classList.contains('reveal-big') && !cardEl.closest('#pickerGrid')) {
      openCardModal(cardEl.dataset.cardUid);
    }
  });

  el('packsShortcutBtn').addEventListener('click', () => switchTab('packs'));
  el('toggleTischBtn').addEventListener('click', () => { binderOnlyMode = !binderOnlyMode; renderWorkspace(); });
  el('clearTischBtn').addEventListener('click', () => {
    const res = KartenEngine.clearAllShowcase(state);
    setToast(res.msg);
    Kartensound.play('pickup');
    persistAndRender();
  });

  el('piggyBtn').addEventListener('click', () => {
    const res = KartenEngine.collectPiggyBank(state);
    setToast(res.msg);
    Kartensound.play(res.ok ? 'coin' : 'error');
    persistAndRender();
  });
  el('rescueBtn').addEventListener('click', () => {
    const res = KartenEngine.claimRescuePack(state);
    setToast(res.msg);
    Kartensound.play(res.ok ? 'buy' : 'error');
    persistAndRender();
  });
  el('soundBtn').addEventListener('click', () => { Kartensound.toggle(); renderHud(); });
  el('helpBtn').addEventListener('click', () => { el('helpModal').hidden = false; });
  el('helpCloseBtn').addEventListener('click', () => { el('helpModal').hidden = true; });
  el('helpBackdrop').addEventListener('click', () => { el('helpModal').hidden = true; });
  el('resetBtn').addEventListener('click', () => {
    if (!window.confirm('Demo-Spielstand wirklich auf Anfang zurücksetzen?')) return;
    state = KartenEngine.createInitialState();
    lastRevealed = null;
    rippingPackUid = null;
    selectedCardForMove = null;
    setToast('Neuer Start! Öffne deine Start-Packs unter „📦 Packs“.');
    persistAndRender();
  });

  el('binderWorldFilter').addEventListener('change', e => { filters.world = e.target.value; binderPage = 0; renderBinder(); });
  el('binderSort').addEventListener('change', e => { filters.sort = e.target.value; binderPage = 0; renderBinder(); });
  el('binderPageSize').addEventListener('change', e => { filters.pageSize = Number(e.target.value) || 36; binderPage = 0; renderBinder(); });
  el('binderSearch').addEventListener('input', e => { filters.query = e.target.value; binderPage = 0; renderBinder(); });
  el('resetFiltersBtn').addEventListener('click', () => {
    filters.status = 'all'; filters.rarity = 'all'; filters.element = 'all'; filters.world = 'all'; filters.query = '';
    el('binderWorldFilter').value = 'all'; el('binderSearch').value = '';
    binderPage = 0;
    renderBinder();
  });

  el('firstPageBtn').addEventListener('click', () => { binderPage = 0; renderBinder(); });
  el('prevPageBtn').addEventListener('click', () => { binderPage--; renderBinder(); });
  el('nextPageBtn').addEventListener('click', () => { binderPage++; renderBinder(); });
  el('lastPageBtn').addEventListener('click', () => { binderPage = 999; renderBinder(); });

  el('exchangeBtn').addEventListener('click', () => {
    const res = KartenEngine.exchangeJewelsForCoins(state);
    setToast(res.msg);
    Kartensound.play(res.ok ? 'coin' : 'error');
    persistAndRender();
  });
  el('refreshMarketBtn').addEventListener('click', () => {
    const res = KartenEngine.refreshMarketOffers(state);
    setToast(res.msg);
    Kartensound.play('pickup');
    persistAndRender();
  });
  el('sellDupesBtn').addEventListener('click', () => {
    const res = KartenEngine.sellAllDuplicates(state);
    setToast(res.msg);
    Kartensound.play(res.ok ? 'coin' : 'error');
    persistAndRender();
  });

  el('modalCloseBtn').addEventListener('click', closeCardModal);
  el('modalBackdrop').addEventListener('click', closeCardModal);

  const profileTopBtn = el('playerProfileTopBtn');
  if (profileTopBtn) profileTopBtn.addEventListener('click', () => switchTab('leaderboard'));

  const refreshLbBtn = el('refreshLeaderboardBtn');
  if (refreshLbBtn && typeof KartenHighscores !== 'undefined') {
    refreshLbBtn.addEventListener('click', async () => {
      Kartensound.play('pickup');
      refreshLbBtn.disabled = true;
      KartenHighscores.recordCardScore(KartenEngine.computeCollectionStats(state), true);
      await KartenHighscores.syncOnline();
      refreshLbBtn.disabled = false;
      setToast('Rangliste aktualisiert! 🏆');
    });
  }

  const rollNickBtn = el('rollNickBtn');
  if (rollNickBtn) {
    rollNickBtn.addEventListener('click', () => {
      Kartensound.play('pickup');
      refreshNickChips();
    });
  }

  const deleteNickBtn = el('deleteNickBtn');
  if (deleteNickBtn && typeof KartenHighscores !== 'undefined') {
    deleteNickBtn.addEventListener('click', async () => {
      const oldName = KartenHighscores.getPlayerName();
      if (!oldName || !window.confirm(`Spitznamen „${oldName}“ wirklich freigeben und einen neuen würfeln?`)) return;
      Kartensound.play('pickup');
      const res = await KartenHighscores.deletePlayerName();
      setToast(`Neuer gemeinsamer Spielername: ${res.newName} 🎲`);
      refreshNickChips();
      renderAll();
    });
  }

  document.addEventListener('click', async (e) => {
    if (suppressNextClick) return;
    const lbTabBtn = e.target.closest('[data-lb-mode]');
    if (lbTabBtn) {
      Kartensound.play('pickup');
      lbMode = lbTabBtn.dataset.lbMode;
      renderLeaderboardTab();
      return;
    }
    const nickChip = e.target.closest('[data-pick-nick]');
    if (nickChip && typeof KartenHighscores !== 'undefined') {
      const chosen = nickChip.dataset.pickNick;
      Kartensound.play('coin');
      const res = await KartenHighscores.changePlayerName(chosen, KartenEngine.computeCollectionStats(state));
      if (!res.ok) {
        Kartensound.play('error');
        setToast(res.message || 'Name leider schon belegt – probiere einen anderen! 🎲');
        refreshNickChips();
      } else {
        setToast(`Dein gemeinsamer Name für beide Spiele ist jetzt: ${res.name} 🏆`);
        renderAll();
      }
    }
  });

  if (typeof KartenHighscores !== 'undefined') {
    KartenHighscores.ensurePlayerIdentity();
    KartenHighscores.onUpdate(() => renderAll());
    KartenHighscores.syncOnline();
  }

  setInterval(() => {
    const gained = KartenEngine.tickPassiveIncome(state, Date.now());
    if (gained > 0) {
      KartenEngine.saveState(state);
      renderHud();
    }
  }, 1000);

  KartenEngine.tickPassiveIncome(state, Date.now());
  persistAndRender();
})();
