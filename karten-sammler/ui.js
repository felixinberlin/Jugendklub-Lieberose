/**
 * 🎨 ui.js – Oberfläche für 300 Karten, Aufreiß-Animation, Geheimkarten, Runen-Kombos & Anleitung
 */

(() => {
  const PAGE_SIZE = 12;
  let state = KartenEngine.loadState();
  let currentTab = 'desk';
  let binderPage = 0;
  let lastRevealed = null;
  let rippingPackUid = null;

  const defMap = KartenEngine.cardDefMap();
  const packMap = KartenEngine.packDefMap();

  const el = id => document.getElementById(id);

  function setToast(msg) {
    el('toastBar').textContent = msg;
  }

  function persistAndRender() {
    KartenEngine.saveState(state);
    renderAll();
  }

  function renderCardArt(def) {
    if (def.image) return `<img src="${def.image}" alt="${def.name}">`;
    if (def.icon && typeof KARTEN_ICONS !== 'undefined' && KARTEN_ICONS[def.icon]) {
      return `<svg class="tcg-svg" viewBox="0 0 512 512" aria-hidden="true">${KARTEN_ICONS[def.icon]}</svg>`;
    }
    return `<span class="tcg-emoji">${def.emoji}</span>`;
  }

  function renderCardHtml(instance, opts = {}) {
    const def = defMap[instance.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[instance.finish] || KARTEN_CONFIG.finishes.normal;
    const elem = KARTEN_CONFIG.elements[def.element];
    const value = KartenEngine.cardSellValue(instance, state);
    const inc = KartenEngine.cardIncomePerSec(instance);
    const inBinder = state.binder[def.id] === instance.uid;
    const showIdx = (state.showcase || []).indexOf(instance.uid);
    const runeIdx = (state.bookRuneSlots || []).indexOf(instance.uid);

    const cls = [
      'tcg-card',
      `rarity-${def.rarity}`,
      `finish-${instance.finish}`,
      opts.big ? 'reveal-big' : ''
    ].filter(Boolean).join(' ');

    let badge = '';
    if (opts.wasHidden) {
      badge = '<span class="new-badge" style="background:#a855f7;color:#fff;">🔓 GEHEIMKARTE!</span>';
    } else if (opts.isNew) {
      badge = '<span class="new-badge">🎉 NEU!</span>';
    } else if (showIdx !== -1) {
      badge = `<span class="new-badge" style="background:#facc15;color:#422006;">⚡ TISCH ${showIdx + 1}</span>`;
    } else if (runeIdx !== -1) {
      const dirs = ['⬆️', '⬅️', '➡️', '⬇️'];
      badge = `<span class="new-badge" style="background:#c084fc;color:#1e1b4b;">🔮 RUNE ${dirs[runeIdx]}</span>`;
    } else if (inBinder) {
      badge = '<span class="new-badge" style="background:#38bdf8;color:#082f49;">📖 HEFTER</span>';
    }

    return `
      <div class="${cls}" data-card-uid="${instance.uid}">
        ${badge}
        <div class="tcg-top">
          <span>#${String(def.num).padStart(3, '0')} ${elem.icon}</span>
          <span class="rarity-tag ${def.rarity}">${rarity.label}</span>
        </div>
        <div class="tcg-art" style="background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">
          ${renderCardArt(def)}
        </div>
        <div class="tcg-name">${def.name}</div>
        <div class="tcg-meta">
          <span>${finish.icon} ${finish.label}</span>
          <span>${value} 🪙</span>
        </div>
        <div class="tcg-meta">
          <span>${def.world}</span>
          <span>+${inc.toFixed(1)}/s</span>
        </div>
      </div>
    `;
  }

  function renderPreviewGhostHtml(def) {
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const elem = KARTEN_CONFIG.elements[def.element];
    return `
      <div class="tcg-card rarity-${def.rarity} is-ghost" data-preview-def="${def.id}" title="Vorschau – noch nicht gezogen">
        <span class="new-badge" style="background:#334155;color:#e2e8f0;">👁️ VORSCHAU</span>
        <div class="tcg-top">
          <span>#${String(def.num).padStart(3, '0')} ${elem.icon}</span>
          <span class="rarity-tag ${def.rarity}">${rarity.label}</span>
        </div>
        <div class="tcg-art" style="background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">
          ${renderCardArt(def)}
        </div>
        <div class="tcg-name">${def.name}</div>
        <div class="tcg-meta">
          <span>${def.world}</span>
          <span>Noch offen</span>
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
  }

  function renderDesk() {
    const comboInfo = KartenEngine.evaluateCombos(state, false);
    const boosts = [];
    if (state.powerUps.clover > 0) boosts.push(`🍀 Glücks-Klee ×${state.powerUps.clover}`);
    if (state.powerUps.holoPolish > 0) boosts.push(`🌈 Holo-Politur ×${state.powerUps.holoPolish}`);
    if (state.powerUps.magnet > 0) boosts.push(`🧲 Magnet St.${state.powerUps.magnet}`);
    if (comboInfo.activeCombos.length) {
      boosts.push(`🔮 ${comboInfo.activeCombos.length} Kombo(s) aktiv!`);
    }
    el('activeBoosts').innerHTML = boosts.map(b => `<span class="boost-chip">${b}</span>`).join('');

    el('trayCount').textContent = String(state.deskPacks.length);
    const listEl = el('deskPackList');
    if (!state.deskPacks.length) {
      listEl.innerHTML = '<p class="muted">Gerade keine Packs auf dem Tisch. Hol dir neue im Tab „👑 Gold-Boxen“!</p>';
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

    // Aufreiß-Animations-Zustand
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
        <button id="putBackBtn" type="button" class="btn btn-small">⬅️ Zurück auf den Tisch legen</button>
      `;
      el('ripPackBtn').addEventListener('click', () => {
        const res = KartenEngine.openPackInHand(state, active.uid);
        if (res.ok) {
          Kartensound.play('rip');
          lastRevealed = null;
          rippingPackUid = active.uid;
          renderDesk();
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
            ? `<button id="finishPackBtn" type="button" class="btn btn-green">✅ Alle Karten einsammeln</button>`
            : `<button id="pullCardBtn" type="button" class="btn btn-gold">🃏 Karte ziehen (${remaining} übrig)</button>
               <button id="pullAllBtn" type="button" class="btn btn-small">⏩ Alle aufdecken</button>`
          }
        </div>
      `;

      const bigCard = centerEl.querySelector('.tcg-card.reveal-big');
      if (bigCard) attachTilt(bigCard);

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
          setToast('Super! Schau in deinen 📖 Hefter oder probiere geheime Tisch-Kombos!');
          persistAndRender();
        });
      }
      return;
    }

    // Standard-Tischansicht: 3 Positions-Plätze + aktive Tisch-Kombos
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    const slotNames = ['1 · Links 🛡️', '2 · Mitte ❤️', '3 · Rechts ⚡'];
    const slotsHtml = [];
    for (let i = 0; i < KARTEN_CONFIG.showcaseSlots; i++) {
      const uid = (state.showcase || [])[i];
      const card = uid ? byUid.get(uid) : null;
      slotsHtml.push(`
        <div class="slot-wrap">
          <span class="slot-label">${slotNames[i]}</span>
          ${card ? renderCardHtml(card) : `
            <div class="showcase-empty">
              <span>✨ Frei</span>
              <small>Im Hefter auf eine Karte tippen → auf Tisch-Platz ${i + 1} legen</small>
            </div>
          `}
        </div>
      `);
    }

    const activeTableCombos = comboInfo.activeCombos.filter(c => c.where === 'table');
    const tableBanner = activeTableCombos.length
      ? `<div class="combo-banner">🔮 Aktive Tisch-Kombo: ${activeTableCombos.map(c => `${c.icon} ${c.name} (${c.bonusText})`).join(' · ')}</div>`
      : '';

    centerEl.innerHTML = `
      <div class="showcase-box">
        <h3>⚡ Ehren-Vitrine &amp; Geheime Tisch-Plätze</h3>
        <p class="muted">Deine 3 Tisch-Plätze verdienen Coins/Sekunde – bestimmte Kombinationen auf Links/Mitte/Rechts lösen <b>geheime Kombos</b> aus!</p>
        <div class="showcase-slots">${slotsHtml.join('')}</div>
        ${tableBanner}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button id="quickShopBtn" type="button" class="btn btn-gold">👑 Gold-Boxen kaufen</button>
        <button id="quickBinderBtn" type="button" class="btn btn-purple">📖 Hefter &amp; Rätsel</button>
      </div>
    `;
    el('quickShopBtn').addEventListener('click', () => switchTab('shop'));
    el('quickBinderBtn').addEventListener('click', () => switchTab('binder'));
  }

  function renderRuneAndCombos(byUid) {
    const comboInfo = KartenEngine.evaluateCombos(state, false);
    const solvedCount = (state.discoveredCombos || []).length;
    el('runeSummary').textContent = `🔮 Geheime Runen-Seite & Kombo-Rätsel (${solvedCount} / ${KARTEN_CONFIG.combos.length} entdeckt)`;

    const dirLabels = ['⬆️ Nord-Siegel', '⬅️ West-Siegel', '➡️ Ost-Siegel', '⬇️ Süd-Siegel'];
    el('bookRuneGrid').innerHTML = (state.bookRuneSlots || [null, null, null, null]).map((uid, idx) => {
      const card = uid ? byUid.get(uid) : null;
      return `
        <div class="rune-slot">
          <div class="rune-slot-head">${dirLabels[idx]}</div>
          ${card ? renderCardHtml(card) : '<div class="muted" style="text-align:center;margin:auto;">Tippe auf eine Karte → hierher legen</div>'}
        </div>
      `;
    }).join('');

    const activeIds = new Set(comboInfo.activeCombos.map(c => c.id));
    const solvedIds = new Set(state.discoveredCombos || []);
    el('comboRiddleList').innerHTML = KARTEN_CONFIG.combos.map(c => {
      const solved = solvedIds.has(c.id);
      const active = activeIds.has(c.id);
      return `
        <div class="combo-riddle-item ${solved ? 'is-solved' : ''} ${active ? 'is-active' : ''}">
          <div><strong>${c.icon} ${solved ? c.name : 'Geheimes Rätsel'}</strong> ${active ? '✨ AKTIV' : solved ? '✅ Entdeckt' : '🔒'}</div>
          <div class="muted">${c.riddle}</div>
          <div style="font-size:12px;color:#fde047;margin-top:2px;">Belohnung: +${c.rewardCoins} 🪙, +${c.rewardJewels} 💎 · Effekt: ${c.bonusText}</div>
        </div>
      `;
    }).join('');
  }

  function renderBinder() {
    const ownedDefs = Object.keys(state.binder).length;
    el('binderProgress').textContent = `${ownedDefs} / ${KARTEN_CONFIG.cards.length} verschiedene Karten im Hefter · Gesamt: ${state.inventory.length} Karten`;

    const worldFilter = el('binderWorldFilter').value;
    const filter = el('binderFilter').value;
    const query = (el('binderSearch').value || '').trim().toLowerCase();
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));

    renderRuneAndCombos(byUid);

    if (filter === 'duplicates') {
      const dupes = KartenEngine.getSellableDuplicates(state).filter(c => {
        const def = defMap[c.defId];
        if (worldFilter !== 'all' && def.world !== worldFilter) return false;
        if (query && !def.name.toLowerCase().includes(query) && !String(def.num).includes(query)) return false;
        return true;
      });
      el('pageLabel').textContent = `${dupes.length} Dop.`;
      el('firstPageBtn').disabled = true;
      el('prevPageBtn').disabled = true;
      el('nextPageBtn').disabled = true;
      el('lastPageBtn').disabled = true;
      el('binderGrid').innerHTML = dupes.length
        ? dupes.map(c => renderCardHtml(c)).join('')
        : '<div class="binder-secret-slot" style="grid-column:1/-1;cursor:default;">Keine freien Doppelten gefunden!</div>';
      renderExtrasDrawer();
      return;
    }

    let entries = KARTEN_CONFIG.cards.map(def => {
      const uid = state.binder[def.id];
      return { def, instance: uid ? byUid.get(uid) : null };
    });

    if (worldFilter !== 'all') entries = entries.filter(e => e.def.world === worldFilter);
    if (query) {
      entries = entries.filter(e => {
        if (e.def.hidden && !e.instance) return String(e.def.num).includes(query);
        return e.def.name.toLowerCase().includes(query) || String(e.def.num).includes(query);
      });
    }

    if (filter === 'owned') entries = entries.filter(e => e.instance);
    else if (filter === 'preview') entries = entries.filter(e => !e.def.hidden);
    else if (filter === 'hidden') entries = entries.filter(e => e.def.hidden);
    else if (filter === 'shiny') entries = entries.filter(e => e.instance && e.instance.finish !== 'normal');

    const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
    binderPage = Math.max(0, Math.min(totalPages - 1, binderPage));
    const slice = entries.slice(binderPage * PAGE_SIZE, (binderPage + 1) * PAGE_SIZE);

    el('pageLabel').textContent = `${binderPage + 1}/${totalPages}`;
    el('firstPageBtn').disabled = binderPage <= 0;
    el('prevPageBtn').disabled = binderPage <= 0;
    el('nextPageBtn').disabled = binderPage >= totalPages - 1;
    el('lastPageBtn').disabled = binderPage >= totalPages - 1;

    el('binderGrid').innerHTML = slice.length ? slice.map(({ def, instance }) => {
      if (instance) return renderCardHtml(instance);
      if (!def.hidden) return renderPreviewGhostHtml(def);
      const r = KARTEN_CONFIG.rarities[def.rarity];
      return `
        <button type="button" class="binder-secret-slot" data-secret-hint="${def.id}">
          <strong>#${String(def.num).padStart(3, '0')} · GEHEIM</strong>
          <span class="lock-q">🔒</span>
          <span style="color:${r.color};font-weight:900;">${r.label}</span>
          <small>${def.world}</small>
          <small>Antippen für Rätsel-Hinweis</small>
        </button>
      `;
    }).join('') : '<div class="binder-secret-slot" style="grid-column:1/-1;cursor:default;">Keine Karten für diesen Filter.</div>';

    renderExtrasDrawer();
  }

  function renderExtrasDrawer() {
    const free = KartenEngine.getSellableDuplicates(state);
    const box = el('inventoryExtras');
    box.innerHTML = free.length
      ? free.slice(0, 48).map(c => renderCardHtml(c)).join('')
      : '<p class="muted">Alle deine Karten stecken sicher im Hefter, auf dem Tisch oder im Runenkreis.</p>';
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
      return `<tr>
        <td>${p.icon} ${p.name}</td>
        <td>${pct('rare')}</td>
        <td>${pct('epic')}</td>
        <td>${pct('mythic')}</td>
        <td>${pct('secret')}</td>
        <td>${pct('divine')}</td>
      </tr>`;
    }).join('');
    el('oddsTableWrap').innerHTML = `
      <table>
        <thead><tr><th>Pack</th><th>Selten</th><th>Episch</th><th>Mythisch</th><th>Secret</th><th>Divine</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    `;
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
      : '<p class="muted">Keine freien Karten zum Verkaufen. Ziehe erst neue Packs auf oder nimm Doppelte aus dem Hefter!</p>';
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

  function openCardModal(uid) {
    const card = state.inventory.find(c => c.uid === uid);
    if (!card) return;
    const def = defMap[card.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[card.finish];
    const elem = KARTEN_CONFIG.elements[def.element];
    const inBinder = state.binder[def.id] === card.uid;
    const showIdx = (state.showcase || []).indexOf(card.uid);
    const runeIdx = (state.bookRuneSlots || []).indexOf(card.uid);
    const sellVal = KartenEngine.cardSellValue(card, state);
    const inc = KartenEngine.cardIncomePerSec(card);

    el('modalCardPreview').innerHTML = renderCardHtml(card, { big: true });
    const previewCard = el('modalCardPreview').querySelector('.tcg-card');
    if (previewCard) attachTilt(previewCard);

    el('modalTitle').textContent = `#${String(def.num).padStart(3, '0')} ${def.name}`;
    el('modalLore').textContent = def.lore;
    el('modalStats').innerHTML = `
      <div><strong>Seltenheit:</strong> <span style="color:${rarity.color}">${rarity.label}</span></div>
      <div><strong>Ausführung:</strong> ${finish.icon} ${finish.label}</div>
      <div><strong>Element &amp; Welt:</strong> ${elem.icon} ${elem.label} · ${def.world}</div>
      <div><strong>Ladenwert:</strong> ${sellVal} 🪙</div>
      <div><strong>Vitrine-Tempo:</strong> +${inc.toFixed(2)} 🪙/Sekunde</div>
    `;

    el('modalActions').innerHTML = `
      <button type="button" id="modalBinderBtn" class="btn btn-small btn-purple">
        ${inBinder ? '📤 Aus dem Hefter nehmen' : '📖 In den Hefter stecken'}
      </button>
      <div style="font-size:13px;font-weight:800;color:#fde047;">⚡ Auf Tisch-Platz legen (Kombos!):</div>
      <div class="slot-btn-row three">
        ${[0, 1, 2].map(i => `
          <button type="button" class="btn btn-small ${showIdx === i ? 'btn-green' : 'btn-gold'}" data-place-table="${i}">
            ${showIdx === i ? `✅ P.${i + 1}` : `Tisch ${i + 1}`}
          </button>
        `).join('')}
      </div>
      <div style="font-size:13px;font-weight:800;color:#d8b4fe;">🔮 Auf Buch-Runenplatz legen:</div>
      <div class="slot-btn-row">
        ${['⬆️ Nord', '⬅️ West', '➡️ Ost', '⬇️ Süd'].map((lbl, i) => `
          <button type="button" class="btn btn-small ${runeIdx === i ? 'btn-green' : ''}" data-place-rune="${i}">
            ${runeIdx === i ? `✅ ${lbl}` : lbl}
          </button>
        `).join('')}
      </div>
      <button type="button" id="modalSellBtn" class="btn btn-small btn-danger">
        🪙 Im Laden für ${sellVal} Coins verkaufen
      </button>
    `;

    el('modalBinderBtn').onclick = () => {
      const res = KartenEngine.toggleBinderCard(state, uid);
      setToast(res.msg);
      Kartensound.play('pickup');
      persistAndRender();
      openCardModal(uid);
    };

    el('modalActions').querySelectorAll('[data-place-table]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.placeTable);
        const res = showIdx === idx
          ? KartenEngine.clearShowcaseSlot(state, idx)
          : KartenEngine.placeInShowcaseSlot(state, idx, uid);
        setToast(res.msg);
        const found = res.comboResult && res.comboResult.newlyDiscovered.length > 0;
        Kartensound.play(found ? 'combo' : 'coin');
        persistAndRender();
        openCardModal(uid);
      };
    });

    el('modalActions').querySelectorAll('[data-place-rune]').forEach(btn => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.placeRune);
        const res = runeIdx === idx
          ? KartenEngine.clearBookRuneSlot(state, idx)
          : KartenEngine.placeInBookRuneSlot(state, idx, uid);
        setToast(res.msg);
        const found = res.comboResult && res.comboResult.newlyDiscovered.length > 0;
        Kartensound.play(found ? 'combo' : 'pickup');
        persistAndRender();
        openCardModal(uid);
      };
    });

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

  function closeCardModal() {
    el('cardModal').hidden = true;
  }

  function switchTab(tabId) {
    currentTab = tabId;
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.toggle('active', p.id === `tab-${tabId}`);
    });
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tab === tabId);
    });
    renderAll();
  }

  function renderAll() {
    renderHud();
    if (currentTab === 'desk') renderDesk();
    if (currentTab === 'binder') renderBinder();
    if (currentTab === 'shop') renderShop();
    if (currentTab === 'market') renderMarket();
  }

  document.addEventListener('click', (e) => {
    Kartensound.unlock();

    const navBtn = e.target.closest('.nav-btn');
    if (navBtn) {
      switchTab(navBtn.dataset.tab);
      return;
    }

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
      if (res.ok) {
        persistAndRender();
        switchTab('desk');
      }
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
    if (cardEl && cardEl.dataset.cardUid && !cardEl.classList.contains('reveal-big')) {
      openCardModal(cardEl.dataset.cardUid);
    }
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

  el('soundBtn').addEventListener('click', () => {
    Kartensound.toggle();
    renderHud();
  });

  el('helpBtn').addEventListener('click', () => { el('helpModal').hidden = false; });
  el('helpCloseBtn').addEventListener('click', () => { el('helpModal').hidden = true; });
  el('helpBackdrop').addEventListener('click', () => { el('helpModal').hidden = true; });

  el('resetBtn').addEventListener('click', () => {
    if (!window.confirm('Demo-Spielstand wirklich auf Anfang zurücksetzen?')) return;
    state = KartenEngine.createInitialState();
    lastRevealed = null;
    rippingPackUid = null;
    setToast('Neuer Start! Auf dem Tisch liegen wieder deine Start-Packs.');
    persistAndRender();
  });

  el('binderFilter').addEventListener('change', () => { binderPage = 0; renderBinder(); });
  el('binderWorldFilter').addEventListener('change', () => { binderPage = 0; renderBinder(); });
  el('binderSearch').addEventListener('input', () => { binderPage = 0; renderBinder(); });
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
