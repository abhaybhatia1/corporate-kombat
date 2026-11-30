// Complete Premium Fighting Game UI, Menus, HUD, Dialogue Bubbles & Tournament System

import { CHARACTERS } from '../characters/CharacterData.js';
import { ARENA_LIST } from '../arenas/ArenaFactory.js';
import { voiceSystem } from '../audio/VoiceSystem.js';
import { soundFX } from '../audio/SoundFX.js';

export class UIManager {
  constructor(gameApp) {
    this.game = gameApp;
    this.container = document.getElementById('ui-root');
    this.currentScreen = 'main_menu';
    this.activeSubtitles = [];

    // Selected state
    this.selectedP1 = 'manager';
    this.selectedP2 = 'employee';
    this.selectedArena = 'it_office';
    this.selectedDifficulty = 'normal';
    this.gameMode = 'quick_fight'; // 'quick_fight', 'feud', 'tournament', 'twoplayer', 'ai_battle'

    // Tournament state
    this.tournamentRound = 1;
    this.tournamentFighters = ['manager', 'employee', 'ceo', 'hr', 'teamlead', 'guard'];

    // Satirical Corporate Incident Ticker News
    this.corporateMemes = [
      "Manager raises P0 ticket: 'Excel sheet missing cell borders, EOD release blocked!'",
      "Sensex IT crashes 520 pts after Employee sends resignation letter with 'Reply All'",
      "Cafeteria Crisis: Samosa chutney exhausted at 4:05 PM, developer velocity drops 80%",
      "Daily standup extended to 4th hour: 11 engineers reported sleeping on mute",
      "CEO announces 300% growth target; cafeteria now charges ₹5 for sugar in chai",
      "HR initiates mandatory 4-hour wellness webinar to combat meeting fatigue",
      "Security Guard intercepts Director at Gate 3 for missing visitor pass RFID tag",
      "Team Lead merges hotfix directly to main branch at 6:45 PM on Friday without PR review"
    ];
    this.memeIndex = 0;
    this.lastMemeTime = 0;
    this.isAlertActive = false;
    this.alertTimer = null;

    // Bind subtitle callback to show comic speech bubbles and ticker alerts
    voiceSystem.onSubtitle((speaker, text, charKey) => {
      this.showSpeechBubble(speaker, text, charKey);
    });
  }

  showScreen(screenName) {
    this.currentScreen = screenName;
    this.render();
  }

  render() {
    if (!this.container) return;

    switch (this.currentScreen) {
      case 'main_menu':
        this.renderMainMenu();
        break;
      case 'char_select':
        this.renderCharacterSelect();
        break;
      case 'arena_select':
        this.renderArenaSelect();
        break;
      case 'hud':
        this.renderHUD();
        break;
      case 'victory':
        this.renderVictoryScreen();
        break;
      case 'tournament':
        this.renderTournamentScreen();
        break;
      case 'settings':
        this.renderSettings();
        break;
    }
  }

  // --- 1. Main Menu ---
  renderMainMenu() {
    this.container.innerHTML = `
      <div class="menu-overlay">
        <div class="logo-box">
          <div class="subtitle-badge">⚡ THE ULTIMATE INDIAN IT COMBAT DANGAL ⚡</div>
          <h1 class="game-title">CORPORATE KOMBAT</h1>
          <h2 class="game-tagline">OFFICE MEIN DANGAL</h2>
          <p class="flavor-text">"Jab Appraisal 2% ho aur Deadline kal subah 9 baje!"</p>
        </div>

        <div class="menu-buttons">
          <button class="kombat-btn btn-primary" id="btn-quick-fight">
            <span class="btn-icon">🥊</span> QUICK FIGHT
          </button>
          <button class="kombat-btn btn-accent" id="btn-feud">
            <span class="btn-icon">🔥</span> STORY FEUD
          </button>
          <button class="kombat-btn btn-gold" id="btn-tournament">
            <span class="btn-icon">🏆</span> TOURNAMENT
          </button>
          <button class="kombat-btn btn-green" id="btn-two-player">
            <span class="btn-icon">👥</span> 2 PLAYER (LOCAL)
          </button>
          <button class="kombat-btn btn-purple" id="btn-ai-battle">
            <span class="btn-icon">🤖</span> AI SPECTATOR
          </button>
          <button class="kombat-btn btn-ghost" id="btn-settings">
            <span class="btn-icon">⚙️</span> SETTINGS
          </button>
        </div>

        <div class="menu-footer">
          <span class="footer-keys">🎮 Keyboard: A/S/D/W & Arrows · Touch: Virtual Pad</span>
          <button class="mute-quick-btn" id="btn-quick-mute">🔊 SOUND: ON</button>
        </div>
      </div>
    `;

    document.getElementById('btn-quick-fight').onclick = () => {
      soundFX.ensureContext();
      soundFX.playLightPunch();
      this.gameMode = 'quick_fight';
      this.showScreen('char_select');
    };

    document.getElementById('btn-feud').onclick = () => {
      soundFX.ensureContext();
      soundFX.playHeavyPunch();
      this.gameMode = 'feud';
      this.selectedP1 = 'employee';
      this.selectedP2 = 'manager';
      this.selectedArena = 'manager_cabin';
      this.game.startMatch(this.selectedP1, this.selectedP2, this.selectedArena, false, true);
    };

    document.getElementById('btn-tournament').onclick = () => {
      soundFX.ensureContext();
      soundFX.playGong();
      this.gameMode = 'tournament';
      this.tournamentRound = 1;
      this.showScreen('tournament');
    };

    document.getElementById('btn-two-player').onclick = () => {
      soundFX.ensureContext();
      soundFX.playLightPunch();
      this.gameMode = 'twoplayer';
      this.showScreen('char_select');
    };

    document.getElementById('btn-ai-battle').onclick = () => {
      soundFX.ensureContext();
      soundFX.playSpecialWhoosh();
      this.gameMode = 'ai_battle';
      this.showScreen('char_select');
    };

    document.getElementById('btn-settings').onclick = () => {
      this.showScreen('settings');
    };

    document.getElementById('btn-quick-mute').onclick = (e) => {
      const muted = soundFX.toggleMute();
      voiceSystem.toggleMute();
      e.target.innerText = muted ? '🔇 SOUND: OFF' : '🔊 SOUND: ON';
    };
  }

  // --- 2. Character Select ---
  renderCharacterSelect() {
    const chars = Object.values(CHARACTERS);

    this.container.innerHTML = `
      <div class="screen-overlay char-select-overlay">
        <div class="select-header">
          <button class="back-btn" id="btn-back-menu">◀ BACK</button>
          <h2 class="select-title">SELECT YOUR CORPORATE WARRIOR</h2>
          <div class="mode-badge">${this.gameMode.toUpperCase()} MODE</div>
        </div>

        <div class="char-grid">
          ${chars.map(c => `
            <div class="char-card ${this.selectedP1 === c.id ? 'active-p1' : ''} ${this.selectedP2 === c.id ? 'active-p2' : ''}" 
                 data-id="${c.id}" style="--theme: ${c.themeColor}">
              <div class="char-card-header">
                <span class="char-dept">${c.department}</span>
                <span class="p-indicator">${this.selectedP1 === c.id ? 'P1' : this.selectedP2 === c.id ? 'P2' : ''}</span>
              </div>
              <h3 class="char-name">${c.name}</h3>
              <h4 class="char-title-sub">"${c.title}"</h4>
              <p class="char-quote">"${c.tagline}"</p>
              
              <div class="char-stats-mini">
                <div class="stat-bar"><label>HP</label><div class="bar-fill" style="width: ${c.stats.health / 12}%"></div></div>
                <div class="stat-bar"><label>ATK</label><div class="bar-fill" style="width: ${c.stats.attackPower * 70}%"></div></div>
                <div class="stat-bar"><label>SPD</label><div class="bar-fill" style="width: ${c.stats.speed * 75}%"></div></div>
              </div>

              <div class="special-badge">
                <span>💥 ${c.specialMove.name}</span>
              </div>
              <button class="card-voice-btn" data-voice="${c.id}">🔊 PLAY VOICE</button>
            </div>
          `).join('')}
        </div>

        <div class="selection-footer">
          <div class="selection-summary">
            <div class="p1-summary">
              <span class="p-label">PLAYER 1:</span>
              <strong>${CHARACTERS[this.selectedP1].name}</strong> (${CHARACTERS[this.selectedP1].title})
            </div>
            <div class="vs-text">VS</div>
            <div class="p2-summary">
              <span class="p-label">${this.gameMode === 'twoplayer' ? 'PLAYER 2' : 'OPPONENT (AI)'}:</span>
              <strong>${CHARACTERS[this.selectedP2].name}</strong> (${CHARACTERS[this.selectedP2].title})
            </div>
          </div>

          <div class="stage-cluster">
            <span class="stage-title">ARENA:</span>
            <div class="stage-pills">
              ${ARENA_LIST.map(a => {
                const shortNames = {
                  it_office: "🏢 IT OFFICE",
                  manager_cabin: "💼 CABIN",
                  cafeteria: "☕ CAFETERIA",
                  boardroom: "📋 BOARDROOM"
                };
                return `
                  <button class="stage-pill ${this.selectedArena === a.id ? 'active' : ''}" data-arena="${a.id}">
                    ${shortNames[a.id] || a.name}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="difficulty-cluster">
            <span class="diff-title">AI LEVEL:</span>
            <div class="diff-buttons">
              <button class="diff-btn ${this.selectedDifficulty === 'easy' ? 'active' : ''}" data-diff="easy">☕ INTERN</button>
              <button class="diff-btn ${this.selectedDifficulty === 'normal' ? 'active' : ''}" data-diff="normal">💻 SR DEV</button>
              <button class="diff-btn ${this.selectedDifficulty === 'hard' ? 'active' : ''}" data-diff="hard">👔 DIRECTOR</button>
            </div>
          </div>

          <div class="select-actions-row">
            <button class="kombat-btn btn-primary" id="btn-fight-now">
              ⚔️ FIGHT NOW!
            </button>
            <button class="kombat-btn btn-ghost" id="btn-confirm-chars">
              ARENA DETAILS ▶
            </button>
          </div>
        </div>
      </div>
    `;

    // Handle voice preview button clicks
    document.querySelectorAll('.card-voice-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-voice');
        soundFX.ensureContext();
        voiceSystem.speak(id, CHARACTERS[id].signatureQuote, 2);
      };
    });

    // Handle stage pill clicks
    document.querySelectorAll('.stage-pill').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        this.selectedArena = btn.getAttribute('data-arena');
        soundFX.playLightPunch();
        this.renderCharacterSelect();
      };
    });

    // Handle difficulty button clicks
    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        this.selectedDifficulty = btn.getAttribute('data-diff');
        soundFX.playLightPunch();
        this.renderCharacterSelect();
      };
    });

    // Handle card clicks
    document.querySelectorAll('.char-card').forEach(card => {
      card.onclick = () => {
        const id = card.getAttribute('data-id');
        soundFX.playLightPunch();
        voiceSystem.speak(id, CHARACTERS[id].signatureQuote, 2);

        if (this.gameMode === 'twoplayer') {
          // Toggle selection between P1 and P2
          if (this.selectedP1 === id && this.selectedP2 !== id) {
            this.selectedP2 = id;
          } else {
            this.selectedP1 = id;
          }
        } else {
          this.selectedP1 = id;
          // Randomize or pick different opponent
          if (this.selectedP2 === id) {
            const keys = Object.keys(CHARACTERS).filter(k => k !== id);
            this.selectedP2 = keys[Math.floor(Math.random() * keys.length)];
          }
        }
        this.renderCharacterSelect();
      };
    });

    document.getElementById('btn-back-menu').onclick = () => this.showScreen('main_menu');
    document.getElementById('btn-confirm-chars').onclick = () => this.showScreen('arena_select');
    document.getElementById('btn-fight-now').onclick = () => {
      soundFX.playGong();
      const isP2AI = this.gameMode !== 'twoplayer';
      const isP1AI = this.gameMode === 'ai_battle';
      this.game.startMatch(this.selectedP1, this.selectedP2, this.selectedArena, isP1AI, isP2AI, this.selectedDifficulty);
    };
  }

  // --- 3. Arena Select ---
  renderArenaSelect() {
    this.container.innerHTML = `
      <div class="screen-overlay arena-select-overlay">
        <div class="select-header">
          <button class="back-btn" id="btn-back-chars">◀ CHARACTERS</button>
          <h2 class="select-title">CHOOSE FIGHTING ARENA</h2>
        </div>

        <div class="arena-grid">
          ${ARENA_LIST.map(a => `
            <div class="arena-card ${this.selectedArena === a.id ? 'active-arena' : ''}" data-id="${a.id}">
              <div class="arena-banner">${a.subtitle}</div>
              <h3 class="arena-name">${a.name}</h3>
              <p class="arena-desc">${a.description}</p>
            </div>
          `).join('')}
        </div>

        <div class="selection-footer">
          <button class="kombat-btn btn-primary btn-giant" id="btn-start-fight">
            ⚡ START DANGAL! ⚡
          </button>
        </div>
      </div>
    `;

    document.querySelectorAll('.arena-card').forEach(card => {
      card.onclick = () => {
        this.selectedArena = card.getAttribute('data-id');
        soundFX.playKick();
        this.renderArenaSelect();
      };
    });

    document.getElementById('btn-back-chars').onclick = () => this.showScreen('char_select');
    document.getElementById('btn-start-fight').onclick = () => {
      soundFX.playGong();
      const isP2AI = this.gameMode !== 'twoplayer';
      const isP1AI = this.gameMode === 'ai_battle';
      this.game.startMatch(this.selectedP1, this.selectedP2, this.selectedArena, isP1AI, isP2AI, this.selectedDifficulty);
    };
  }

  // --- 4. In-Game Fight HUD ---
  renderHUD() {
    const p1 = CHARACTERS[this.selectedP1];
    const p2 = CHARACTERS[this.selectedP2];
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.innerWidth <= 900;

    this.container.innerHTML = `
      <div class="hud-overlay">
        <!-- Low Health Danger Vignette -->
        <div class="danger-vignette" id="danger-vignette"></div>

        <!-- 2D Arcade Impact Text Popups -->
        <div class="impact-popups-layer" id="impact-popups-layer"></div>

        <!-- Top Health Bars & Timer -->
        <div class="hud-top">
          <!-- Player 1 Bar -->
          <div class="player-bar-container p1-side">
            <div class="fighter-info">
              <span class="fighter-name">${p1.name.toUpperCase()}</span>
              <span class="fighter-title">${p1.title}</span>
            </div>
            <div class="health-bar-frame">
              <div class="health-bar-red" id="p1-health-red"></div>
              <div class="health-bar-fill" id="p1-health-fill"></div>
            </div>
            <div class="round-orbs p1-orbs">
              <span class="round-orb" id="p1-orb-1"></span>
              <span class="round-orb" id="p1-orb-2"></span>
            </div>
            <div class="meter-bar-frame">
              <div class="meter-bar-fill" id="p1-meter-fill"></div>
              <span class="meter-label" id="p1-meter-label">SPECIAL 25%</span>
            </div>
          </div>

          <!-- Center Timer with Embedded Pause Button -->
          <div class="timer-box">
            <button class="timer-pause-btn" id="btn-timer-pause" title="Chai Break / Pause (Esc / P)">⏸️ PAUSE</button>
            <span class="timer-digits" id="match-timer">99</span>
            <span class="round-indicator" id="round-indicator-text">ROUND 1</span>
          </div>

          <!-- Player 2 Bar -->
          <div class="player-bar-container p2-side">
            <div class="fighter-info">
              <span class="fighter-name">${p2.name.toUpperCase()}</span>
              <span class="fighter-title">${p2.title}</span>
            </div>
            <div class="health-bar-frame">
              <div class="health-bar-red" id="p2-health-red"></div>
              <div class="health-bar-fill" id="p2-health-fill"></div>
            </div>
            <div class="round-orbs p2-orbs">
              <span class="round-orb" id="p2-orb-1"></span>
              <span class="round-orb" id="p2-orb-2"></span>
            </div>
            <div class="meter-bar-frame">
              <div class="meter-bar-fill" id="p2-meter-fill"></div>
              <span class="meter-label" id="p2-meter-label">SPECIAL 25%</span>
            </div>
          </div>
        </div>

        <!-- Combo Announcements -->
        <div class="combo-container" id="combo-display"></div>

        <!-- Dynamic Speech Bubbles -->
        <div class="speech-bubbles-layer" id="speech-bubbles"></div>

        <!-- Satirical Live Slack / Jira War Room Ticker -->
        <div class="slack-war-room-ticker" id="slack-ticker">
          <div class="ticker-badge">🔴 LIVE SEV-1 WAR ROOM</div>
          <div class="ticker-content" id="ticker-content">
            <span class="ticker-channel">#urgent-escalations:</span>
            <span class="ticker-headline" id="ticker-headline">${this.corporateMemes[0]}</span>
          </div>
        </div>

        <!-- On-Screen Virtual Touch Controller for Mobiles (Hidden by default on desktop) -->
        <div class="mobile-controls-layer ${isTouchDevice ? '' : 'hidden'}" id="mobile-controls">
          <!-- Left Virtual D-Pad -->
          <div class="virtual-dpad">
            <button class="v-btn v-btn-up" id="v-btn-jump" data-action="jump" title="Jump">▲<br><span>JUMP</span></button>
            <div class="v-dpad-middle">
              <button class="v-btn v-btn-left" id="v-btn-left" data-action="left" title="Move Left">◀</button>
              <button class="v-btn v-btn-center" id="v-btn-sprint" data-action="sprint" title="Sprint">⚡</button>
              <button class="v-btn v-btn-right" id="v-btn-right" data-action="right" title="Move Right">▶</button>
            </div>
            <button class="v-btn v-btn-down" id="v-btn-crouch" data-action="crouch" title="Crouch">▼<br><span>CROUCH</span></button>
          </div>

          <!-- Right Virtual Action Cluster (A, S, D, W, Block) -->
          <div class="virtual-actions">
            <!-- Top Aux Row: Block & W: Super -->
            <div class="v-actions-top">
              <button class="v-btn v-action-block" id="v-btn-block" data-action="block" title="Block Attack">🛡️<br><span>BLOCK</span></button>
              <button class="v-btn v-action-super" id="v-btn-super" data-action="super" title="Super Move">⚡ W<br><span>SUPER</span></button>
            </div>
            <!-- Main Combat Buttons: D: Grab, S: Kick, A: Punch -->
            <div class="v-actions-main">
              <button class="v-btn v-action-grab" id="v-btn-grab" data-action="grab" title="Grab & Slam">🤼 D<br><span>GRAB</span></button>
              <button class="v-btn v-action-kick" id="v-btn-kick" data-action="kick" title="Kick">🦵 S<br><span>KICK</span></button>
              <button class="v-btn v-action-punch" id="v-btn-punch" data-action="punch" title="Punch">🥊 A<br><span>PUNCH</span></button>
            </div>
          </div>
        </div>

        <!-- Utility Controls (Moves, Touch, Guide, Audio) -->
        <div class="hud-bottom-controls">
          <button class="hud-btn" id="btn-hud-moves" title="View Combos & Move List">📜 MOVES</button>
          <button class="hud-btn" id="btn-toggle-touch" title="Toggle On-Screen Touch Pad">📱 TOUCH</button>
          <button class="hud-btn" id="btn-toggle-guide" title="Controls Guide">⌨️ GUIDE</button>
          <button class="hud-btn" id="btn-hud-sound" title="Mute/Unmute Audio">🔊 AUDIO</button>
        </div>

        <!-- Pause Modal -->
        <div class="pause-modal hidden" id="pause-modal">
          <div class="pause-content">
            <div class="pause-badge">GAME PAUSED</div>
            <h2 class="pause-title">CHAI BREAK! ☕</h2>
            <p class="pause-sub">Even during fierce office dangal, a quick chai break is mandatory.</p>
            <div class="pause-actions">
              <button class="kombat-btn btn-primary" id="btn-pause-resume">⚔️ RESUME DANGAL</button>
              <button class="kombat-btn btn-gold" id="btn-pause-restart">🔄 RESTART MATCH</button>
              <button class="kombat-btn btn-blue" id="btn-pause-moves">📜 VIEW MOVES & COMBOS</button>
              <button class="kombat-btn btn-green" id="btn-pause-sound">🔊 TOGGLE AUDIO</button>
              <button class="kombat-btn btn-ghost" id="btn-pause-exit">🚪 QUIT TO MAIN MENU</button>
            </div>
          </div>
        </div>

        <!-- Move List Modal -->
        <div class="moves-modal hidden" id="moves-modal">
          <div class="moves-content">
            <div class="modal-header">
              <h3>📜 COMBOS & CORPORATE SPECIAL MOVES</h3>
              <button class="modal-close-btn" id="btn-close-moves">✕</button>
            </div>
            <div class="moves-body">
              <div class="universal-combos-box">
                <h4>🔥 CORE FIGHTING COMBOS</h4>
                <div class="combos-grid">
                  <div class="combo-card">
                    <span class="combo-keys">🥊 A + A + S</span>
                    <strong>Standard Combo</strong>
                    <small>Double punch followed by heavy kick.</small>
                  </div>
                  <div class="combo-card">
                    <span class="combo-keys">🦵 S + S + A</span>
                    <strong>Overtime Beatdown</strong>
                    <small>Heavy kicks ending with a fierce punch!</small>
                  </div>
                  <div class="combo-card">
                    <span class="combo-keys">⬇️ Down + A</span>
                    <strong>Standup Uppercut</strong>
                    <small>Crouching uppercut knocks opponents back.</small>
                  </div>
                  <div class="combo-card">
                    <span class="combo-keys">🤼 D (Near Opponent)</span>
                    <strong>Body Slam Throw</strong>
                    <small>Unblockable throw! Punishes blocking opponents.</small>
                  </div>
                  <div class="combo-card">
                    <span class="combo-keys">⚡ W (30% Meter)</span>
                    <strong>Special Projectile Attack</strong>
                    <small>Hurls company stationery / laser / notices!</small>
                  </div>
                  <div class="combo-card">
                    <span class="combo-keys">⚡ W (100% Super)</span>
                    <strong>ULTIMATE CORPORATE FINISHER!</strong>
                    <small>Devastating cinematic move that crushes opponents!</small>
                  </div>
                </div>
              </div>

              <div class="character-moves-grid">
                <div class="char-move-box">
                  <h4 style="color: ${p1.themeColor}">${p1.name.toUpperCase()} (${p1.title})</h4>
                  <div class="special-highlight">
                    <strong>💥 Special:</strong> ${p1.specialMove.name} (${p1.specialMove.damage} DMG)
                    <p>${p1.specialMove.description}</p>
                  </div>
                  <div class="ultimate-highlight">
                    <strong>⚡ Ultimate:</strong> ${p1.ultimateMove.name} (${p1.ultimateMove.damage} DMG)
                    <p>${p1.ultimateMove.description}</p>
                  </div>
                  <div class="move-table">
                    ${p1.moves.map(m => `
                      <div class="move-row">
                        <span>${m.name}</span>
                        <code>${m.input}</code>
                        <span class="dmg">${m.damage} DMG</span>
                      </div>
                    `).join('')}
                  </div>
                </div>

                <div class="char-move-box">
                  <h4 style="color: ${p2.themeColor}">${p2.name.toUpperCase()} (${p2.title})</h4>
                  <div class="special-highlight">
                    <strong>💥 Special:</strong> ${p2.specialMove.name} (${p2.specialMove.damage} DMG)
                    <p>${p2.specialMove.description}</p>
                  </div>
                  <div class="ultimate-highlight">
                    <strong>⚡ Ultimate:</strong> ${p2.ultimateMove.name} (${p2.ultimateMove.damage} DMG)
                    <p>${p2.ultimateMove.description}</p>
                  </div>
                  <div class="move-table">
                    ${p2.moves.map(m => `
                      <div class="move-row">
                        <span>${m.name}</span>
                        <code>${m.input}</code>
                        <span class="dmg">${m.damage} DMG</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>
            </div>
            <button class="kombat-btn btn-ghost" id="btn-close-moves-bottom">CLOSE MOVE LIST</button>
          </div>
        </div>

        <!-- Controls Popup -->
        <div class="controls-modal hidden" id="controls-modal">
          <div class="controls-content">
            <h3>GAME & MOBILE CONTROLS</h3>
            <div class="controls-grid">
              <div class="p1-keys">
                <h4>PLAYER 1 (KEYBOARD)</h4>
                <p><strong>A / J:</strong> Punch (Light Jab) | <strong>Q / L:</strong> Heavy Punch</p>
                <p><strong>S / K:</strong> Kick | <strong>Down + A:</strong> Uppercut</p>
                <p><strong>D / U:</strong> Grab & Throw (Unblockable)</p>
                <p><strong>W / I:</strong> Super Move (Special Attack at 30% / Ultimate at 100%)</p>
                <p><strong>Arrows (◀ / ▶):</strong> Movement (Shift: Sprint)</p>
                <p><strong>▲ / Space:</strong> Jump Hop | <strong>▼:</strong> Crouch</p>
                <p><strong>E / O:</strong> Block (Blocks 80% Damage)</p>
                <p><strong>Esc / P:</strong> Pause Game</p>
              </div>
              <div class="p2-keys">
                <h4>📱 MOBILE ON-SCREEN CONTROLS</h4>
                <p><strong>Left Thumb D-Pad:</strong> ◀ Left, ▶ Right, ▲ Jump, ▼ Crouch, ⚡ Sprint</p>
                <p><strong>Right Thumb Actions:</strong></p>
                <p>🥊 <strong>A:</strong> Punch Combo | 🦵 <strong>S:</strong> Kick Combo</p>
                <p>🤼 <strong>D:</strong> Grab & Slam Throw</p>
                <p>⚡ <strong>W:</strong> Super Move (Fires Ultimate when 100% full!)</p>
                <p>🛡️ <strong>BLOCK:</strong> Shield Guard</p>
              </div>
            </div>
            <button class="kombat-btn btn-ghost" id="btn-close-guide">CLOSE</button>
          </div>
        </div>
      </div>
    `;

    // Hook up touch listeners
    this.setupTouchListeners();

    const toggleTouch = document.getElementById('btn-toggle-touch');
    if (toggleTouch) {
      toggleTouch.onclick = (e) => {
        const controls = document.getElementById('mobile-controls');
        if (controls) {
          controls.classList.toggle('hidden');
          const isHidden = controls.classList.contains('hidden');
          e.target.innerText = isHidden ? '📱 TOUCH PAD: OFF' : '📱 TOUCH PAD: ON';
        }
      };
    }

    // HUD Utility Buttons
    const timerPauseBtn = document.getElementById('btn-timer-pause');
    if (timerPauseBtn) {
      timerPauseBtn.onclick = () => {
        if (this.game && this.game.togglePause) this.game.togglePause();
      };
    }

    const hudMovesBtn = document.getElementById('btn-hud-moves');
    if (hudMovesBtn) {
      hudMovesBtn.onclick = () => {
        document.getElementById('moves-modal')?.classList.remove('hidden');
      };
    }

    const closeMovesBtn = document.getElementById('btn-close-moves');
    if (closeMovesBtn) {
      closeMovesBtn.onclick = () => {
        document.getElementById('moves-modal')?.classList.add('hidden');
      };
    }

    const closeMovesBottomBtn = document.getElementById('btn-close-moves-bottom');
    if (closeMovesBottomBtn) {
      closeMovesBottomBtn.onclick = () => {
        document.getElementById('moves-modal')?.classList.add('hidden');
      };
    }

    const toggleGuideBtn = document.getElementById('btn-toggle-guide');
    if (toggleGuideBtn) {
      toggleGuideBtn.onclick = () => {
        document.getElementById('controls-modal')?.classList.toggle('hidden');
      };
    }

    const closeGuideBtn = document.getElementById('btn-close-guide');
    if (closeGuideBtn) {
      closeGuideBtn.onclick = () => {
        document.getElementById('controls-modal')?.classList.add('hidden');
      };
    }

    const hudSoundBtn = document.getElementById('btn-hud-sound');
    if (hudSoundBtn) {
      hudSoundBtn.onclick = (e) => {
        const muted = soundFX.toggleMute();
        voiceSystem.toggleMute();
        e.target.innerText = muted ? '🔇 AUDIO OFF' : '🔊 AUDIO ON';
      };
    }

    // Pause Modal Buttons
    const pauseResumeBtn = document.getElementById('btn-pause-resume');
    if (pauseResumeBtn) {
      pauseResumeBtn.onclick = () => {
        if (this.game && this.game.resumeMatch) this.game.resumeMatch();
      };
    }

    const pauseRestartBtn = document.getElementById('btn-pause-restart');
    if (pauseRestartBtn) {
      pauseRestartBtn.onclick = () => {
        if (this.game && this.game.restartMatch) this.game.restartMatch();
      };
    }

    const pauseMovesBtn = document.getElementById('btn-pause-moves');
    if (pauseMovesBtn) {
      pauseMovesBtn.onclick = () => {
        document.getElementById('moves-modal')?.classList.remove('hidden');
      };
    }

    const pauseSoundBtn = document.getElementById('btn-pause-sound');
    if (pauseSoundBtn) {
      pauseSoundBtn.onclick = (e) => {
        const muted = soundFX.toggleMute();
        voiceSystem.toggleMute();
        e.target.innerText = muted ? '🔇 AUDIO: OFF' : '🔊 AUDIO: ON';
      };
    }

    const pauseExitBtn = document.getElementById('btn-pause-exit');
    if (pauseExitBtn) {
      pauseExitBtn.onclick = () => {
        if (this.game && this.game.quitToMenu) this.game.quitToMenu();
      };
    }
  }

  setupTouchListeners() {
    const vButtons = document.querySelectorAll('.v-btn');
    vButtons.forEach(btn => {
      const action = btn.getAttribute('data-action');
      let touchActive = false;
      let usedTouch = false;

      const startAction = (e) => {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        if (touchActive) return;
        touchActive = true;
        soundFX.ensureContext();
        btn.classList.add('v-pressed');
        if (this.game && this.game.handleTouchAction) {
          this.game.handleTouchAction(action, true);
        }
      };

      const endAction = (e) => {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        if (!touchActive) return;
        touchActive = false;
        btn.classList.remove('v-pressed');
        if (this.game && this.game.handleTouchAction) {
          this.game.handleTouchAction(action, false);
        }
      };

      // Native Touch Events
      btn.addEventListener('touchstart', (e) => {
        usedTouch = true;
        startAction(e);
      }, { passive: false });
      btn.addEventListener('touchend', endAction, { passive: false });
      btn.addEventListener('touchcancel', endAction, { passive: false });

      // Pointer / Mouse events (fallback when native touch didn't fire)
      btn.addEventListener('pointerdown', (e) => {
        if (!usedTouch) startAction(e);
      });
      btn.addEventListener('pointerup', (e) => {
        if (!usedTouch) endAction(e);
        usedTouch = false;
      });
      btn.addEventListener('pointercancel', () => {
        if (touchActive) {
          touchActive = false;
          btn.classList.remove('v-pressed');
          if (this.game && this.game.handleTouchAction) {
            this.game.handleTouchAction(action, false);
          }
        }
        usedTouch = false;
      });
      btn.addEventListener('pointerleave', (e) => {
        if (!usedTouch) endAction(e);
      });
    });
  }

  updateHUD(f1, f2, roundTime, p1Wins = 0, p2Wins = 0, roundNum = 1) {
    // Health bars
    const p1Fill = document.getElementById('p1-health-fill');
    const p2Fill = document.getElementById('p2-health-fill');
    const timerElem = document.getElementById('match-timer');
    const roundIndicator = document.getElementById('round-indicator-text');

    if (roundIndicator) {
      roundIndicator.innerText = `ROUND ${roundNum}`;
    }

    // Round win orbs
    const p1Orb1 = document.getElementById('p1-orb-1');
    const p1Orb2 = document.getElementById('p1-orb-2');
    const p2Orb1 = document.getElementById('p2-orb-1');
    const p2Orb2 = document.getElementById('p2-orb-2');

    if (p1Orb1) p1Orb1.classList.toggle('active', p1Wins >= 1);
    if (p1Orb2) p1Orb2.classList.toggle('active', p1Wins >= 2);
    if (p2Orb1) p2Orb1.classList.toggle('active', p2Wins >= 1);
    if (p2Orb2) p2Orb2.classList.toggle('active', p2Wins >= 2);

    if (p1Fill) {
      const p1Pct = Math.max(0, (f1.health / f1.maxHealth) * 100);
      p1Fill.style.width = `${p1Pct}%`;
      const p1Red = document.getElementById('p1-health-red');
      if (p1Red) setTimeout(() => p1Red.style.width = `${p1Pct}%`, 280);
    }

    if (p2Fill) {
      const p2Pct = Math.max(0, (f2.health / f2.maxHealth) * 100);
      p2Fill.style.width = `${p2Pct}%`;
      const p2Red = document.getElementById('p2-health-red');
      if (p2Red) setTimeout(() => p2Red.style.width = `${p2Pct}%`, 280);
    }

    // Super Meters
    const p1Meter = document.getElementById('p1-meter-fill');
    const p2Meter = document.getElementById('p2-meter-fill');
    if (p1Meter) {
      p1Meter.style.width = `${f1.meter}%`;
      const lbl = document.getElementById('p1-meter-label');
      if (lbl) lbl.innerText = f1.meter >= 100 ? '⚡ ULTIMATE READY!' : `SPECIAL ${Math.floor(f1.meter)}%`;
      if (f1.meter >= 100) p1Meter.classList.add('meter-pulse');
      else p1Meter.classList.remove('meter-pulse');
    }
    if (p2Meter) {
      p2Meter.style.width = `${f2.meter}%`;
      const lbl = document.getElementById('p2-meter-label');
      if (lbl) lbl.innerText = f2.meter >= 100 ? '⚡ ULTIMATE READY!' : `SPECIAL ${Math.floor(f2.meter)}%`;
      if (f2.meter >= 100) p2Meter.classList.add('meter-pulse');
      else p2Meter.classList.remove('meter-pulse');
    }

    // Timer
    if (timerElem) {
      timerElem.innerText = Math.ceil(roundTime);
      if (roundTime <= 10) timerElem.style.color = '#ef4444';
      else timerElem.style.color = '#facc15';
    }

    // Rotating Satirical Slack War Room Incident News
    const now = performance.now();
    if (!this.isAlertActive && now - this.lastMemeTime > 5500) {
      this.lastMemeTime = now;
      this.memeIndex = (this.memeIndex + 1) % this.corporateMemes.length;
      const hl = document.getElementById('ticker-headline');
      if (hl) hl.innerText = this.corporateMemes[this.memeIndex];
    }

    // Low Health Danger Vignette
    const dangerElem = document.getElementById('danger-vignette');
    if (dangerElem) {
      if (f1.health > 0 && f1.health < f1.maxHealth * 0.28) {
        dangerElem.classList.add('active');
      } else {
        dangerElem.classList.remove('active');
      }
    }

    // Combo Displays with glowing animations
    const comboElem = document.getElementById('combo-display');
    if (comboElem) {
      if (f1.comboCount >= 2) {
        const text = f1.comboCount === 2 ? "☕ 2 HITS: CHAI BREAK!" :
                     f1.comboCount === 3 ? "💻 3 HITS: STANDUP STRIKE!" :
                     f1.comboCount === 4 ? "⏰ 4 HITS: OVERTIME BEATDOWN!" : "🚀 5+ HITS: APPRAISAL REVOLUTION!";
        comboElem.innerHTML = `<div class="combo-text combo-p1 combo-pop">${f1.comboCount} HITS!<br><small>${text}</small></div>`;
      } else if (f2.comboCount >= 2) {
        const text = f2.comboCount === 2 ? "☕ 2 HITS: CHAI BREAK!" :
                     f2.comboCount === 3 ? "💻 3 HITS: STANDUP STRIKE!" :
                     f2.comboCount === 4 ? "⏰ 4 HITS: OVERTIME BEATDOWN!" : "🚀 5+ HITS: APPRAISAL REVOLUTION!";
        comboElem.innerHTML = `<div class="combo-text combo-p2 combo-pop">${f2.comboCount} HITS!<br><small>${text}</small></div>`;
      } else {
        comboElem.innerHTML = '';
      }
    }
  }

  triggerTickerAlert(speaker, text) {
    const ticker = document.getElementById('slack-ticker');
    const hl = document.getElementById('ticker-headline');
    const ch = document.querySelector('.ticker-channel');
    if (!ticker || !hl) return;

    this.isAlertActive = true;
    ticker.classList.add('ticker-alert');
    if (ch) ch.innerText = `#escalations [${speaker}]:`;
    hl.innerText = text;

    if (this.alertTimer) clearTimeout(this.alertTimer);
    this.alertTimer = setTimeout(() => {
      this.isAlertActive = false;
      ticker.classList.remove('ticker-alert');
      if (ch) ch.innerText = `#urgent-escalations:`;
      if (hl) hl.innerText = this.corporateMemes[this.memeIndex];
    }, 3800);
  }

  showSpeechBubble(speaker, text, charKey) {
    // Intentionally disabled during combat: no floating speech bubbles or dialogue popups while fighting
    // Dialogues appear exclusively at the end when the player wins.
    return;
  }

  // --- 5. Satirical Corporate Appraisal Memo & Debrief ---
  renderVictoryScreen(winner, loser, reason = "KNOCKOUT") {
    const winData = winner ? CHARACTERS[winner.characterId] : null;
    const charKey = winner ? winner.characterId : 'employee';

    const APPRAISAL_REPORTS = {
      manager: {
        verdict: "⭐⭐⭐⭐⭐ PROMOTED TO VP OF TRACKERS",
        hrNote: "Candidate demonstrated lethal micromanagement and prompt Excel escalation. Recommended for 200% stock grant and 6 additional daily standups.",
        loserNote: "Opponent placed on immediate 90-day PIP for failing to provide status update before getting knocked out."
      },
      employee: {
        verdict: "⭐⭐⭐⭐⭐ PROMOTED TO HEAD OF APPRAISAL REVOLUTION",
        hrNote: "Candidate successfully delivered an aggressive resignation punchline within sprint hours. All overtime demands permanently cancelled.",
        loserNote: "Management was stunned into silence. Overtime requests for the next 2 quarters are hereby withdrawn."
      },
      ceo: {
        verdict: "⭐⭐⭐⭐⭐ BOARD APPROVES 300% VALUATION GROWTH",
        hrNote: "Company vision executed with laser-like stakeholder alignment. Free cafeteria snacks revoked to fund executive celebration dinner.",
        loserNote: "Opponent's department budget slashed by 40% to optimize Q4 EBITDA margins."
      },
      hr: {
        verdict: "⭐⭐⭐⭐⭐ CERTIFIED SUPREME COMPLIANCE ENFORCER",
        hrNote: "All policies enforced via physical terminations. Candidate assigned 8 new mandatory POSH & GDPR modules to the entire company.",
        loserNote: "Opponent mandated to attend 16 hours of soft skills & conflict resolution training before entering the office again."
      },
      teamlead: {
        verdict: "⭐⭐⭐⭐⭐ PRODUCTION DEPLOYMENT CHAMPION",
        hrNote: "Critical bug neutralized in prod without rollback. PR merged straight to master; code review bypassed with zero merge conflicts.",
        loserNote: "Opponent assigned to resolve 45 SonarQube code quality warnings over the weekend."
      },
      guard: {
        verdict: "⭐⭐⭐⭐⭐ HEAD OF PERIMETER DEFENSE",
        hrNote: "Zero unauthorized visitors allowed. Opponent failed RFID badge validation and was physically evicted from campus.",
        loserNote: "Opponent's permanent turnstile access card revoked. Must queue at Visitor Desk with Aadhaar card."
      }
    };

    const report = APPRAISAL_REPORTS[charKey] || {
      verdict: "⭐⭐⭐⭐⭐ EXCEEDS ALL DEADLINES",
      hrNote: "Candidate demonstrated excellent stakeholder alignment and delivered physical impact before EOD.",
      loserNote: "Opponent placed on 90-day PIP with 1.2% annual hike."
    };

    this.container.innerHTML = `
      <div class="screen-overlay victory-overlay">
        <div class="victory-memo-sheet">
          <div class="memo-header">
            <div class="company-logo-text">
              <span class="corp-name">🏢 DANGAL INFOTECH GLOBAL SOLUTIONS LTD</span>
              <span class="memo-confidential">CONFIDENTIAL · POST-MORTEM & APPRAISAL CIRCULAR</span>
            </div>
            <div class="memo-ref">REF: DIGS/2026/Q4-DANGAL-092</div>
          </div>

          <div class="memo-divider"></div>

          <div class="ko-banner-memo">${reason === 'KNOCKOUT' ? '💥 COMPLETE KNOCKOUT!' : '⏱️ EOD TIMEOUT DECREE!'}</div>

          <div class="memo-fighter-row">
            <div class="appraisal-rating-box">
              <span class="rating-stamp winner-stamp">${report.verdict}</span>
              <h2 class="winner-title">${winData ? winData.name.toUpperCase() : 'NO CONTEST'}</h2>
              <h3 class="winner-subtitle">"${winData ? winData.title : 'MUTUAL TERMINATION'}"</h3>
              <span class="winner-dept">${winData ? winData.department : ''}</span>
            </div>

            <div class="appraisal-verdict-card">
              <div class="verdict-label">📋 HR APPRAISAL & PERFORMANCE NOTES:</div>
              <p class="verdict-text">${report.hrNote}</p>
            </div>
          </div>

          <div class="victory-quote-card">
            <span class="quote-label">📢 OFFICIAL EXIT INTERVIEW PUNCHLINE:</span>
            <p class="victory-quote-text">"${winData ? winData.signatureQuote : 'Meeting adjourned.'}"</p>
          </div>

          <div class="memo-loser-note">
            <span class="pip-stamp">⚠️ NOTICE FOR OPPONENT:</span> ${report.loserNote}
          </div>

          <div class="victory-actions">
            <button class="kombat-btn btn-primary" id="btn-rematch">
              ⚔️ REMATCH IN SAME CABIN
            </button>
            <button class="kombat-btn btn-gold" id="btn-char-select-return">
              👔 CHANGE WARRIORS
            </button>
            <button class="kombat-btn btn-ghost" id="btn-menu-exit">
              🚪 EXIT TO RECEPTION
            </button>
          </div>
        </div>
      </div>
    `;

    // Speak signature victory dialogue at the end when the player wins
    if (winData) {
      setTimeout(() => {
        voiceSystem.speak(winData.id, winData.signatureQuote, 3);
      }, 500);
    }

    document.getElementById('btn-rematch').onclick = () => {
      soundFX.playGong();
      const isP2AI = this.gameMode !== 'twoplayer';
      const isP1AI = this.gameMode === 'ai_battle';
      this.game.startMatch(this.selectedP1, this.selectedP2, this.selectedArena, isP1AI, isP2AI, this.selectedDifficulty);
    };

    document.getElementById('btn-char-select-return').onclick = () => {
      this.showScreen('char_select');
    };

    document.getElementById('btn-menu-exit').onclick = () => {
      this.showScreen('main_menu');
    };
  }

  // --- 6. Corporate Tournament Bracket ---
  renderTournamentScreen() {
    this.container.innerHTML = `
      <div class="screen-overlay tournament-overlay">
        <div class="select-header">
          <button class="back-btn" id="btn-tourn-back">◀ MENU</button>
          <h2 class="select-title">🏆 CORPORATE CHAMPIONSHIP TOURNAMENT</h2>
        </div>

        <div class="bracket-view">
          <div class="bracket-round">
            <h4>QUARTER-FINALS</h4>
            <div class="match-box highlight">
              <span>The Manager</span> vs <span>The Employee</span>
            </div>
            <div class="match-box">
              <span>The CEO</span> vs <span>The HR Queen</span>
            </div>
            <div class="match-box">
              <span>Team Lead</span> vs <span>Security Guard</span>
            </div>
          </div>

          <div class="bracket-round">
            <h4>SEMI-FINALS</h4>
            <div class="match-box pending">
              <span>TBD</span> vs <span>TBD</span>
            </div>
          </div>

          <div class="bracket-round">
            <h4>GRAND FINALE</h4>
            <div class="match-box trophy-match">
              <span>👑 CORPORATE CHAMPION</span>
            </div>
          </div>
        </div>

        <div class="selection-footer">
          <button class="kombat-btn btn-primary btn-giant" id="btn-start-tourn-match">
            FIGHT ROUND ${this.tournamentRound}!
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-tourn-back').onclick = () => this.showScreen('main_menu');
    document.getElementById('btn-start-tourn-match').onclick = () => {
      this.selectedP1 = 'employee';
      this.selectedP2 = 'manager';
      this.selectedArena = 'boardroom';
      this.game.startMatch(this.selectedP1, this.selectedP2, this.selectedArena, false, true);
    };
  }

  // --- 7. Settings Modal ---
  renderSettings() {
    this.container.innerHTML = `
      <div class="screen-overlay settings-overlay">
        <div class="select-header">
          <button class="back-btn" id="btn-settings-back">◀ BACK</button>
          <h2 class="select-title">GAME & AUDIO SETTINGS</h2>
        </div>

        <div class="settings-card">
          <div class="setting-row">
            <label>Master Volume</label>
            <input type="range" id="vol-master" min="0" max="1" step="0.05" value="0.85">
          </div>
          <div class="setting-row">
            <label>Voice Acting & Dialogues</label>
            <input type="range" id="vol-voice" min="0" max="1" step="0.05" value="1.0">
          </div>
          <div class="setting-row">
            <label>Sound Effects (Punches/Kicks/Gongs)</label>
            <input type="range" id="vol-sfx" min="0" max="1" step="0.05" value="0.9">
          </div>
          <div class="setting-row">
            <label>Background Dhol Music</label>
            <input type="range" id="vol-music" min="0" max="1" step="0.05" value="0.35">
          </div>
          <div class="setting-row">
            <label>Test Voice System</label>
            <button class="kombat-btn btn-accent" id="btn-test-voice">TEST CHARACTER VOICES</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-settings-back').onclick = () => this.showScreen('main_menu');
    document.getElementById('vol-master').oninput = (e) => soundFX.setVolume('master', parseFloat(e.target.value));
    document.getElementById('vol-voice').oninput = (e) => voiceSystem.setVolume(parseFloat(e.target.value));
    document.getElementById('vol-sfx').oninput = (e) => soundFX.setVolume('sfx', parseFloat(e.target.value));
    document.getElementById('vol-music').oninput = (e) => soundFX.setVolume('music', parseFloat(e.target.value));
    document.getElementById('btn-test-voice').onclick = () => {
      soundFX.ensureContext();
      voiceSystem.speak('manager', "Tracker bana, warna escalation kar dunga!", 3);
    };
  }
}
