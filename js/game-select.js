/**
 * 🕹️ game-select.js – Intro-Auswahl zwischen „The Fightzone“ und dem „Kartensammler“
 *
 * Zeigt beim Öffnen der Seite beide Spiele auf einen Blick.
 * Wer sich für Fightzone entscheidet, bleibt in diesem Tab direkt drin (sessionStorage),
 * kann aber jederzeit über den Knopf „🃏 Spiele“ oder die Einstellungen wechseln.
 */

const gameChooserScreen = document.getElementById('gameChooserScreen');
const CHOOSER_SESSION_KEY = 'lieberose_game_chosen';

function openGameChooser() {
  try { sessionStorage.removeItem(CHOOSER_SESSION_KEY); } catch (e) {}
  if (typeof settingsScreen !== 'undefined' && settingsScreen) settingsScreen.classList.remove('active');
  if (gameChooserScreen) gameChooserScreen.classList.add('active');
}

function enterFightzone() {
  try { sessionStorage.setItem(CHOOSER_SESSION_KEY, 'fightzone'); } catch (e) {}
  if (gameChooserScreen) gameChooserScreen.classList.remove('active');
}

(function initGameChooser() {
  if (!gameChooserScreen) return;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('auswahl') === '1') {
      sessionStorage.removeItem(CHOOSER_SESSION_KEY);
      params.delete('auswahl');
      const clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
      window.history.replaceState(null, '', clean);
    }
  } catch (e) {}

  let chosen = null;
  try { chosen = sessionStorage.getItem(CHOOSER_SESSION_KEY); } catch (e) {}
  if (chosen !== 'fightzone') {
    gameChooserScreen.classList.add('active');
  }

  const fightBtn = document.getElementById('chooseFightzoneBtn');
  if (fightBtn) {
    fightBtn.addEventListener('click', () => {
      initAudio();
      playSound('gem');
      enterFightzone();
    });
  }

  const topSwitchBtn = document.getElementById('switchGameTopBtn');
  if (topSwitchBtn) {
    topSwitchBtn.addEventListener('click', () => {
      initAudio();
      playSound('bounce');
      openGameChooser();
    });
  }

  const settingsSwitchBtn = document.getElementById('switchGameSettingsBtn');
  if (settingsSwitchBtn) {
    settingsSwitchBtn.addEventListener('click', () => {
      initAudio();
      playSound('bounce');
      openGameChooser();
    });
  }

  // Wenn ein automatischer Test welcomeNameScreen oder startScreen per Script umschaltet,
  // soll die Spiel-Auswahl nicht im Weg stehen.
  const dismissIfProgrammatic = () => {
    if (!gameChooserScreen.classList.contains('active')) return;
    if (typeof welcomeNameScreen !== 'undefined' && welcomeNameScreen && !welcomeNameScreen.classList.contains('active') && startScreen.classList.contains('active')) {
      enterFightzone();
    }
  };
  if (typeof welcomeNameScreen !== 'undefined' && welcomeNameScreen) {
    new MutationObserver(dismissIfProgrammatic).observe(welcomeNameScreen, { attributes: true, attributeFilter: ['class'] });
  }
  if (typeof startScreen !== 'undefined' && startScreen) {
    new MutationObserver(dismissIfProgrammatic).observe(startScreen, { attributes: true, attributeFilter: ['class'] });
  }
})();
