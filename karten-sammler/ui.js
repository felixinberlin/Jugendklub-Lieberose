/**
 * 🎨 ui.js – Oberfläche für den Kartensammler (Tisch, Hefter, Shop, Marktplatz)
 * 100 % Deutsch, mobilfreundlich, ohne Build-Schritt.
 */

(() => {
  const PAGE_SIZE = 8;
  let state = KartenEngine.loadState();
  let currentTab = 'desk';
  let binderPage = 0;
  let modalCardUid = null;
  let lastRevealed = null;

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

  function renderCardHtml(instance, opts = {}) {
    const def = defMap[instance.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[instance.finish] || KARTEN_CONFIG.finishes.normal;
    const elem = KARTEN_CONFIG.elements[def.element];
    const value = KartenEngine.cardSellValue(instance);
    const inc = KartenEngine.cardIncomePerSec(instance);
    const inBinder = state.binder[def.id] === instance.uid;
    const inShow = state.showcase.includes(instance.uid);
    const cls = [
      'tcg-card',
      `rarity-${def.rarity}`,
      `finish-${instance.finish}`,
      opts.big ? 'reveal-big' : ''
    ].filter(Boolean).join(' ');

    const badge = opts.isNew
      ? '<span class="new-badge">🎉 NEU!</span>'
      : inShow
        ? '<span class="new-badge" style="background:#facc15;color:#422006;">⚡ VITRINE</span>'
        : inBinder
          ? '<span class="new-badge" style="background:#38bdf8;color:#082f49;">📖 HEFTER</span>'
          : '';

    const artContent = def.image
      ? `<img src="${def.image}" alt="${def.name}">`
      : `<span class="tcg-emoji">${def.emoji}</span>`;

    return `
      <div class="${cls}" data-card-uid="${instance.uid}">
        ${badge}
        <div class="tcg-top">
          <span>#${String(def.num).padStart(2, '0')} ${elem.icon}</span>
          <span class="rarity-tag ${def.rarity}">${rarity.label}</span>
        </div>
        <div class="tcg-art" style="background:linear-gradient(145deg, ${def.bg[0]}, ${def.bg[1]});">
          ${artContent}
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
    // Aktive Power-Ups
    const boosts = [];
    if (state.powerUps.clover > 0) boosts.push(`🍀 Glücks-Klee ×${state.powerUps.clover}`);
    if (state.powerUps.holoPolish > 0) boosts.push(`🌈 Holo-Politur ×${state.powerUps.holoPolish}`);
    if (state.powerUps.magnet > 0) boosts.push(`🧲 Magnet St.${state.powerUps.magnet}`);
    el('activeBoosts').innerHTML = boosts.map(b => `<span class="boost-chip">${b}</span>`).join('');

    // Rechte Ablage: Packs auf dem Tisch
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

    // Tisch-Mitte: Entweder aktives Pack oder Ehren-Vitrine
    const active = KartenEngine.activePack(state);
    const centerEl = el('deskCenter');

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
        Kartensound.play('open');
        const res = KartenEngine.openPackInHand(state, active.uid);
        if (res.ok) {
          lastRevealed = null;
          setToast(`${def.name} aufgerissen! Zieh jetzt Karte für Karte heraus! ✨`);
          persistAndRender();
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
      const cardView = lastRevealed && lastRevealed.packUid === active.uid
        ? renderCardHtml(lastRevealed.card, { big: true, isNew: lastRevealed.isNewDef })
        : `<div class="hand-pack theme-${def.theme}" style="cursor:default;">
             <span class="big-icon">🃏</span>
             <strong>${def.cardsPerPack} Karten warten!</strong>
             <span>Tippe unten auf „Karte ziehen“</span>
           </div>`;

      centerEl.innerHTML = `
        <p><strong>${def.icon} ${def.name}</strong> · Karte ${active.revealIndex} von ${active.cards.length}</p>
        ${cardView}
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
          ${done
            ? `<button id="finishPackBtn" type="button" class="btn btn-green">✅ Alle Karten einsammeln</button>`
            : `<button id="pullCardBtn" type="button" class="btn btn-gold">🃏 Nächste Karte ziehen (${remaining} übrig)</button>`
          }
        </div>
      `;

      if (!done) {
        el('pullCardBtn').addEventListener('click', () => {
          const res = KartenEngine.revealNextCard(state, active.uid);
          if (res.ok) {
            lastRevealed = { packUid: active.uid, card: res.card, isNewDef: res.isNewDef };
            const r = defMap[res.card.defId].rarity;
            if (r === 'divine' || r === 'secret') Kartensound.play('divine');
            else if (r === 'mythic' || res.card.finish !== 'normal') Kartensound.play('mythic');
            else Kartensound.play('flip');
            setToast(`Gezogen: ${defMap[res.card.defId].name} (${KARTEN_CONFIG.rarities[r].label})!`);
            persistAndRender();
          }
        });
      } else {
        el('finishPackBtn').addEventListener('click', () => {
          KartenEngine.finishPack(state, active.uid);
          lastRevealed = null;
          Kartensound.play('coin');
          setToast('Super! Schau in deinen 📖 Hefter oder stelle Top-Karten in die ⚡ Vitrine!');
          persistAndRender();
        });
      }
      return;
    }

    // Standard-Tischansicht: Ehren-Vitrine (Geld pro Sekunde) + Schnellstart
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    const slotsHtml = [];
    for (let i = 0; i < KARTEN_CONFIG.showcaseSlots; i++) {
      const uid = state.showcase[i];
      const card = uid ? byUid.get(uid) : null;
      if (card) {
        slotsHtml.push(renderCardHtml(card));
      } else {
        slotsHtml.push(`
          <div class="showcase-empty">
            <span>✨ Platz ${i + 1}</span>
            <small>Tippe im Hefter auf eine Karte → „In Vitrine stellen“</small>
          </div>
        `);
      }
    }

    centerEl.innerHTML = `
      <div class="showcase-box">
        <h3>⚡ Ehren-Vitrine (Geld pro Sekunde)</h3>
        <p class="muted">Deine 3 besten Karten auf dem Tisch verdienen automatisch Münzen! Tippe oben auf 🐷 zum Einsammeln.</p>
        <div class="showcase-slots">${slotsHtml.join('')}</div>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
        <button id="quickShopBtn" type="button" class="btn btn-gold">👑 Gold-Boxen kaufen</button>
        <button id="quickBinderBtn" type="button" class="btn btn-purple">📖 Hefter öffnen</button>
      </div>
    `;
    el('quickShopBtn').addEventListener('click', () => switchTab('shop'));
    el('quickBinderBtn').addEventListener('click', () => switchTab('binder'));
  }

  function renderBinder() {
    const ownedDefs = Object.keys(state.binder).length;
    el('binderProgress').textContent = `${ownedDefs} / ${KARTEN_CONFIG.cards.length} verschiedene Karten im Hefter · Gesamt: ${state.inventory.length} Karten`;

    const filter = el('binderFilter').value;
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));

    let entries = KARTEN_CONFIG.cards.map(def => {
      const uid = state.binder[def.id];
      return { def, instance: uid ? byUid.get(uid) : null };
    });

    if (filter === 'owned') {
      entries = entries.filter(e => e.instance);
    } else if (filter === 'shiny') {
      entries = entries.filter(e => e.instance && e.instance.finish !== 'normal');
    } else if (filter === 'duplicates') {
      const dupes = KartenEngine.getSellableDuplicates(state);
      el('pageLabel').textContent = `${dupes.length} Doppelte`;
      el('prevPageBtn').disabled = true;
      el('nextPageBtn').disabled = true;
      el('binderGrid').innerHTML = dupes.length
        ? dupes.map(c => renderCardHtml(c)).join('')
        : '<div class="binder-empty-slot" style="grid-column:1/-1;">Keine freien Doppelten gerade!</div>';
      renderExtrasDrawer(byUid);
      return;
    }

    const totalPages = Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
    binderPage = Math.max(0, Math.min(totalPages - 1, binderPage));
    const slice = entries.slice(binderPage * PAGE_SIZE, (binderPage + 1) * PAGE_SIZE);

    el('pageLabel').textContent = `Seite ${binderPage + 1}/${totalPages}`;
    el('prevPageBtn').disabled = binderPage <= 0;
    el('nextPageBtn').disabled = binderPage >= totalPages - 1;

    el('binderGrid').innerHTML = slice.map(({ def, instance }) => {
      if (instance) return renderCardHtml(instance);
      const r = KARTEN_CONFIG.rarities[def.rarity];
      return `
        <div class="binder-empty-slot">
          <strong>#${String(def.num).padStart(2, '0')}</strong>
          <span style="font-size:28px;opacity:0.35;">${def.emoji}</span>
          <span>${def.name}</span>
          <small style="color:${r.color};">${r.label}</small>
        </div>
      `;
    }).join('');

    renderExtrasDrawer(byUid);
  }

  function renderExtrasDrawer() {
    const free = KartenEngine.getSellableDuplicates(state);
    const box = el('inventoryExtras');
    box.innerHTML = free.length
      ? free.map(c => renderCardHtml(c)).join('')
      : '<p class="muted">Alle deine Karten stecken sicher im Hefter oder in der Ehren-Vitrine.</p>';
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

    // Ehrliche Chancen-Tabelle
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
    const totalVal = free.reduce((s, c) => s + KartenEngine.cardSellValue(c), 0);
    el('sellDupesBtn').disabled = free.length === 0;
    el('sellDupesBtn').textContent = free.length
      ? `🪙 ${free.length} freie Doppelte für ${totalVal.toLocaleString('de-DE')} 🪙 verkaufen`
      : 'Keine freien Doppelten';

    el('sellableGrid').innerHTML = free.length
      ? free.map(c => renderCardHtml(c)).join('')
      : '<p class="muted">Keine freien Karten zum Verkaufen. Ziehe erst neue Packs auf oder nimm Doppelte aus dem Hefter!</p>';
  }

  function openCardModal(uid) {
    const card = state.inventory.find(c => c.uid === uid);
    if (!card) return;
    modalCardUid = uid;
    const def = defMap[card.defId];
    const rarity = KARTEN_CONFIG.rarities[def.rarity];
    const finish = KARTEN_CONFIG.finishes[card.finish];
    const elem = KARTEN_CONFIG.elements[def.element];
    const inBinder = state.binder[def.id] === card.uid;
    const inShow = state.showcase.includes(card.uid);
    const sellVal = KartenEngine.cardSellValue(card);
    const inc = KartenEngine.cardIncomePerSec(card);

    el('modalCardPreview').innerHTML = renderCardHtml(card, { big: true });
    el('modalTitle').textContent = `${def.emoji} ${def.name}`;
    el('modalLore').textContent = def.lore;
    el('modalStats').innerHTML = `
      <div><strong>Seltenheit:</strong> <span style="color:${rarity.color}">${rarity.label}</span></div>
      <div><strong>Ausführung:</strong> ${finish.icon} ${finish.label}</div>
      <div><strong>Element & Welt:</strong> ${elem.icon} ${elem.label} · ${def.world}</div>
      <div><strong>Ladenwert:</strong> ${sellVal} 🪙</div>
      <div><strong>Vitrine-Tempo:</strong> +${inc.toFixed(2)} 🪙/Sekunde</div>
    `;

    el('modalActions').innerHTML = `
      <button type="button" id="modalBinderBtn" class="btn btn-small btn-purple">
        ${inBinder ? '📤 Aus dem Hefter nehmen' : '📖 In den Hefter stecken'}
      </button>
      <button type="button" id="modalShowBtn" class="btn btn-small btn-gold">
        ${inShow ? '📤 Aus der Vitrine nehmen' : '⚡ In Ehren-Vitrine stellen'}
      </button>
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
    el('modalShowBtn').onclick = () => {
      const res = KartenEngine.toggleShowcaseCard(state, uid);
      setToast(res.msg);
      Kartensound.play(res.ok ? 'coin' : 'error');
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

  function closeCardModal() {
    el('cardModal').hidden = true;
    modalCardUid = null;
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

  // Event-Delegation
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

    const cardEl = e.target.closest('.tcg-card');
    if (cardEl && !cardEl.classList.contains('reveal-big')) {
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

  el('resetBtn').addEventListener('click', () => {
    if (!window.confirm('Demo-Spielstand wirklich auf Anfang zurücksetzen?')) return;
    state = KartenEngine.createInitialState();
    lastRevealed = null;
    setToast('Neuer Start! Auf dem Tisch liegt wieder ein frisches Starter-Pack.');
    persistAndRender();
  });

  el('binderFilter').addEventListener('change', () => { binderPage = 0; renderBinder(); });
  el('prevPageBtn').addEventListener('click', () => { binderPage--; renderBinder(); });
  el('nextPageBtn').addEventListener('click', () => { binderPage++; renderBinder(); });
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

  // Passives Einkommen einmal pro Sekunde aktualisieren
  setInterval(() => {
    const gained = KartenEngine.tickPassiveIncome(state, Date.now());
    if (gained > 0) {
      KartenEngine.saveState(state);
      renderHud();
    }
  }, 1000);

  // Anfangs-Tick für gespeicherte Offline-Sekunden
  KartenEngine.tickPassiveIncome(state, Date.now());
  persistAndRender();
})();
