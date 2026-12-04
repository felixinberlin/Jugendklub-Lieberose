/**
 * ⚙️ einstellungen-menue.js – Die Knöpfe im Einstellungs-Menü
 *
 * Baut für jede Einstellung eine Reihe großer Knöpfe. Antippen = sofort gespeichert.
 * Die Werte selbst stehen in einstellungen.js, die Arenen in config.js.
 */

// Reihenfolge im Menü (leicht → schwer, wenig → viel)
const SETTING_ROWS = [
  { key: 'gross', title: '📏 Größe der Arena', order: [false, true] },
  { key: 'gegner', title: '🤖 Gegner', order: [1, 3, 5] },
  { key: 'staerke', title: '💪 Bot-Stärke', order: ['leicht', 'normal', 'schwer'] },
  { key: 'gadgets', title: '🎁 Gadgets', order: ['aus', 'wenige', 'viele'] },
  { key: 'ton', title: '🔊 Ton', order: [true, false] }
];

function settingButton(icon, label, pressed, onClick) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'set-btn';
  btn.setAttribute('aria-pressed', String(pressed));
  btn.innerHTML = `<span class="set-icon">${icon}</span><span class="set-label">${label}</span>`;
  btn.addEventListener('click', () => {
    initAudio();
    onClick();
    playSound('point');
  });
  return btn;
}

function settingRow(title, buttons, wide = false) {
  const row = document.createElement('div');
  row.className = 'set-row';
  row.innerHTML = `<h4>${title}</h4>`;
  const group = document.createElement('div');
  group.className = wide ? 'set-group set-arenas' : 'set-group';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', title.replace(/^\S+\s/, ''));
  for (const b of buttons) group.append(b);
  row.append(group);
  return row;
}

// Baut alle Reihen neu, damit immer der gerade gewählte Knopf leuchtet
function refreshSettingsMenu() {
  const box = document.getElementById('settingsGame');
  if (!box) return;
  box.replaceChildren();
  box.append(settingRow('🗺️ Arena', GAME_CONFIG.arenas.map(a =>
    settingButton(a.icon, a.name, settings.arena === a.id, () => chooseArena(a.id))), true));
  for (const row of SETTING_ROWS) {
    const buttons = row.order.map((value) => {
      const c = SETTING_CHOICES[row.key].find(x => x.value === value);
      return settingButton(c.icon, c.label, settings[row.key] === value, () => changeSetting(row.key, value));
    });
    box.append(settingRow(row.title, buttons));
  }
}

function changeSetting(key, value) {
  if (key === 'ton') { setSound(value); return; } // audio.js
  settings[key] = value;
  saveSettings();
  if (key === 'gross') applyArena(); // 🧪 im Arena-Knopf anzeigen
  refreshSettingsMenu();
}

refreshSettingsMenu();
