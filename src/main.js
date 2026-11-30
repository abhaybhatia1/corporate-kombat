// Main Entrypoint & Application Orchestrator for Corporate Kombat: Office Mein Dangal

import * as THREE from 'three';
import { Fighter } from './game/characters/Fighter.js';
import { ArenaFactory } from './game/arenas/ArenaFactory.js';
import { VFXSystem } from './game/vfx/VFXSystem.js';
import { CombatEngine } from './game/engine/CombatEngine.js';
import { FighterAI } from './game/ai/FighterAI.js';
import { UIManager } from './game/ui/UIManager.js';
import { soundFX } from './game/audio/SoundFX.js';
import { voiceSystem } from './game/audio/VoiceSystem.js';
import { CHARACTER_DIALOGUES, ANNOUNCER_LINES } from './game/audio/DialogueLines.js';

class CorporateKombatGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ui = new UIManager(this);

    // Three.js Core
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 2.2, 5.8);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lighting
    this.setupLighting();

    // Game state
    this.currentArenaGroup = null;
    this.f1 = null;
    this.f2 = null;
    this.f1AI = null;
    this.f2AI = null;
    this.vfx = new VFXSystem(this.scene, this.camera);
    this.combatEngine = null;
    this.clock = new THREE.Clock();
    this.isPlaying = false;
    this.isCountdown = false;
    this.isPaused = false;
    this.difficulty = 'normal';
    this.currentMatchParams = null;
    this.p1RoundWins = 0;
    this.p2RoundWins = 0;
    this.currentRound = 1;

    // Input Tracking
    this.keysPressed = {};
    this.touchState = { left: false, right: false, sprint: false, crouch: false, block: false };
    this.setupInputs();

    // Resize Handler
    window.addEventListener('resize', () => this.onWindowResize());
    this.onWindowResize(); // Force initial sizing to match window dimensions

    // Show initial UI
    this.ui.showScreen('main_menu');

    // Start Animation Loop
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  setupLighting() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    this.scene.add(ambientLight);

    // Directional sunlight / ceiling floodlight
    const dirLight = new THREE.DirectionalLight(0xfff7ed, 1.2);
    dirLight.position.set(4, 8, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 25;
    dirLight.shadow.camera.left = -8;
    dirLight.shadow.camera.right = 8;
    dirLight.shadow.camera.top = 8;
    dirLight.shadow.camera.bottom = -4;
    this.scene.add(dirLight);

    // Secondary fill light for dramatic contrast
    const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.4);
    fillLight.position.set(-5, 4, 3);
    this.scene.add(fillLight);
  }

  setupInputs() {
    window.addEventListener('keydown', (e) => {
      this.keysPressed[e.code] = true;
      soundFX.ensureContext();

      // In-game Pause Toggle (Escape or P)
      if (e.code === 'Escape' || e.code === 'KeyP') {
        if (this.isPlaying && this.ui.currentScreen === 'hud') {
          this.togglePause();
          return;
        }
      }

      // Quick Audio Toggle Shortcuts (M = Toggle Music, N = Toggle All Sound)
      if (e.code === 'KeyM' && !e.repeat) {
        soundFX.toggleMusic();
      }
      if (e.code === 'KeyN' && !e.repeat) {
        const muted = soundFX.toggleMute();
        voiceSystem.toggleMute();
      }

      if (!this.isPlaying || this.isPaused) return;

      // Skip countdown immediately if player presses any combat or movement key
      if (this.isCountdown) {
        const combatKeys = [
          'KeyA', 'KeyS', 'KeyD', 'KeyW', 'KeyQ', 'KeyE',
          'KeyJ', 'KeyK', 'KeyL', 'KeyU', 'KeyI', 'KeyO', 'KeyC',
          'Space', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'
        ];
        if (combatKeys.includes(e.code)) {
          this.isCountdown = false;
          this.hideIntroText();
        } else {
          return;
        }
      }

      // --- PLAYER 1 CONTROLS (A = Punch, S = Kick, D = Grab & Throw, W = Super Move) ---
      if (this.f1 && !this.f1.isAI) {
        // A / J: Punch
        if (e.code === 'KeyA' || e.code === 'KeyJ') {
          if (this.keysPressed['KeyW'] && this.f1.meter >= 100) {
            // W + A = ULTIMATE SUPER
            this.f1.ultimateAttack((type, pos, dir, owner) => this.vfx.spawnUltimateVFX(type, pos, dir, owner));
          } else if (this.keysPressed['ArrowDown'] || this.keysPressed['KeyC']) {
            // Down + Punch = Uppercut
            this.f1.crouch(true);
            this.f1.heavyPunch();
          } else {
            this.f1.lightPunch();
          }
        }

        // S / K: Kick
        if (e.code === 'KeyS' || e.code === 'KeyK') {
          if (this.keysPressed['KeyW'] && this.f1.meter >= 100) {
            this.f1.ultimateAttack((type, pos, dir, owner) => this.vfx.spawnUltimateVFX(type, pos, dir, owner));
          } else {
            this.f1.kick();
          }
        }

        // D / U: Grab & Throw
        if (e.code === 'KeyD' || e.code === 'KeyU') {
          this.f1.grab(this.f2);
        }

        // W / I: Super Move / Special Attack (or Ultimate when meter >= 100%)
        if (e.code === 'KeyW' || e.code === 'KeyI') {
          if (this.f1.meter >= 100) {
            this.f1.ultimateAttack((type, pos, dir, owner) => this.vfx.spawnUltimateVFX(type, pos, dir, owner));
          } else {
            this.f1.specialAttack((type, pos, dir, owner) => this.vfx.spawnProjectile(type, pos, dir, owner));
          }
        }

        // Q / L: Heavy Punch
        if (e.code === 'KeyQ' || e.code === 'KeyL') {
          this.f1.heavyPunch();
        }

        // E / O / ShiftRight: Block
        if (e.code === 'KeyE' || e.code === 'KeyO') {
          this.f1.block(true);
        }

        // ArrowUp / Space: Jump
        if (e.code === 'ArrowUp' || e.code === 'Space') {
          this.f1.jump();
        }

        // ArrowDown / KeyC: Crouch
        if (e.code === 'ArrowDown' || e.code === 'KeyC') {
          this.f1.crouch(true);
        }
      }

      // --- PLAYER 2 CONTROLS (Numpad) ---
      if (this.f2 && !this.f2.isAI) {
        if (e.code === 'Numpad1') this.f2.lightPunch();
        if (e.code === 'Numpad3') this.f2.heavyPunch();
        if (e.code === 'Numpad2') this.f2.kick();
        if (e.code === 'Numpad4') this.f2.grab(this.f1);
        if (e.code === 'Numpad5') {
          if (this.f2.meter >= 100) {
            this.f2.ultimateAttack((type, pos, dir, owner) => this.vfx.spawnUltimateVFX(type, pos, dir, owner));
          } else {
            this.f2.specialAttack((type, pos, dir, owner) => this.vfx.spawnProjectile(type, pos, dir, owner));
          }
        }
        if (e.code === 'Numpad6') this.f2.block(true);
        if (e.code === 'Numpad0') this.f2.jump();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysPressed[e.code] = false;

      // P1 key releases
      if (this.f1 && !this.f1.isAI) {
        if (e.code === 'KeyE' || e.code === 'KeyO') this.f1.block(false);
        if (e.code === 'ArrowDown' || e.code === 'KeyC') this.f1.crouch(false);
        if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') this.f1.stopWalking();
      }

      // P2 key releases
      if (this.f2 && !this.f2.isAI) {
        if (e.code === 'Numpad6') this.f2.block(false);
        if (e.code === 'Numpad4' || e.code === 'Numpad6') this.f2.stopWalking();
      }
    });
  }

  processContinuousMovement() {
    if (!this.isPlaying || this.isCountdown) return;

    // P1 Continuous Movement: Arrow Keys (Left / Right) + Shift for Sprint OR Touch D-Pad
    if (this.f1 && !this.f1.isAI && this.f1.canMove()) {
      const isRunning = this.keysPressed['ShiftLeft'] || this.keysPressed['ShiftRight'] || this.touchState.sprint;
      const isMovingLeft = this.keysPressed['ArrowLeft'] || this.touchState.left;
      const isMovingRight = this.keysPressed['ArrowRight'] || this.touchState.right;

      if (isMovingLeft && !isMovingRight) {
        if (isRunning) this.f1.run(-1);
        else this.f1.walk(-1);
      } else if (isMovingRight && !isMovingLeft) {
        if (isRunning) this.f1.run(1);
        else this.f1.walk(1);
      } else if (this.f1.state === 'walk' || this.f1.state === 'run') {
        this.f1.stopWalking();
      }
    }

    // P2 Continuous Movement (Numpad 7 / 9 or Alt keys)
    if (this.f2 && !this.f2.isAI && this.f2.canMove()) {
      if (this.keysPressed['Numpad7']) {
        this.f2.walk(-1);
      } else if (this.keysPressed['Numpad9']) {
        this.f2.walk(1);
      } else if (this.f2.state === 'walk' || this.f2.state === 'run') {
        this.f2.stopWalking();
      }
    }
  }

  // Mobile On-Screen Touch Action Handler
  handleTouchAction(action, isDown) {
    // If player taps any button during countdown, skip immediately so combat starts!
    if (this.isCountdown && isDown) {
      this.isCountdown = false;
      this.hideIntroText();
    }

    if (!this.isPlaying || !this.f1 || this.f1.isDead) return;

    switch (action) {
      case 'left':
        this.touchState.left = isDown;
        if (!isDown && !this.touchState.right && (this.f1.state === 'walk' || this.f1.state === 'run')) {
          this.f1.stopWalking();
        }
        break;

      case 'right':
        this.touchState.right = isDown;
        if (!isDown && !this.touchState.left && (this.f1.state === 'walk' || this.f1.state === 'run')) {
          this.f1.stopWalking();
        }
        break;

      case 'sprint':
        this.touchState.sprint = isDown;
        break;

      case 'jump':
        if (isDown) this.f1.jump();
        break;

      case 'crouch':
        this.touchState.crouch = isDown;
        this.f1.crouch(isDown);
        break;

      case 'punch':
        if (isDown) {
          if (this.f1.isCrouching) {
            this.f1.heavyPunch(); // Uppercut
          } else {
            this.f1.lightPunch();
          }
        }
        break;

      case 'kick':
        if (isDown) {
          this.f1.kick();
        }
        break;

      case 'grab':
        if (isDown) {
          this.f1.grab(this.f2);
        }
        break;

      case 'super':
        if (isDown) {
          if (this.f1.meter >= 100) {
            this.f1.ultimateAttack((type, pos, dir, owner) => this.vfx.spawnUltimateVFX(type, pos, dir, owner));
          } else {
            this.f1.specialAttack((type, pos, dir, owner) => this.vfx.spawnProjectile(type, pos, dir, owner));
          }
        }
        break;

      case 'block':
        this.touchState.block = isDown;
        this.f1.block(isDown);
        break;
    }
  }

  togglePause() {
    if (!this.isPlaying) return;
    this.isPaused = !this.isPaused;
    const modal = document.getElementById('pause-modal');
    if (modal) {
      if (this.isPaused) modal.classList.remove('hidden');
      else modal.classList.add('hidden');
    }
  }

  resumeMatch() {
    this.isPaused = false;
    const modal = document.getElementById('pause-modal');
    if (modal) modal.classList.add('hidden');
  }

  restartMatch() {
    if (!this.currentMatchParams) return;
    this.isPaused = false;
    const modal = document.getElementById('pause-modal');
    if (modal) modal.classList.add('hidden');
    const { p1Id, p2Id, arenaId, isP1AI, isP2AI, difficulty } = this.currentMatchParams;
    this.startMatch(p1Id, p2Id, arenaId, isP1AI, isP2AI, difficulty);
  }

  quitToMenu() {
    this.isPaused = false;
    this.isPlaying = false;
    const modal = document.getElementById('pause-modal');
    if (modal) modal.classList.add('hidden');

    if (this.f1) this.scene.remove(this.f1.mesh);
    if (this.f2) this.scene.remove(this.f2.mesh);
    if (this.currentArenaGroup) this.scene.remove(this.currentArenaGroup);
    this.f1 = null;
    this.f2 = null;
    this.currentArenaGroup = null;
    this.ui.showScreen('main_menu');
  }

  startMatch(p1Id, p2Id, arenaId, isP1AI = false, isP2AI = true, difficulty = 'normal') {
    soundFX.ensureContext();
    soundFX.startMusic();

    this.currentMatchParams = { p1Id, p2Id, arenaId, isP1AI, isP2AI, difficulty };
    this.difficulty = difficulty;
    this.isPaused = false;

    // 1. Clean existing fighters & arena
    if (this.f1) this.scene.remove(this.f1.mesh);
    if (this.f2) this.scene.remove(this.f2.mesh);
    if (this.currentArenaGroup) this.scene.remove(this.currentArenaGroup);

    // 2. Build Selected Arena
    this.currentArenaGroup = ArenaFactory.createArena(arenaId);
    this.scene.add(this.currentArenaGroup);

    // 3. Create Fighters
    this.f1 = new Fighter(p1Id, 1, isP1AI);
    this.f2 = new Fighter(p2Id, 2, isP2AI);
    this.scene.add(this.f1.mesh);
    this.scene.add(this.f2.mesh);

    // AI Controllers with difficulty
    this.f1AI = isP1AI ? new FighterAI(this.f1, this.f2, this.vfx, difficulty) : null;
    this.f2AI = isP2AI ? new FighterAI(this.f2, this.f1, this.vfx, difficulty) : null;

    this.p1RoundWins = 0;
    this.p2RoundWins = 0;
    this.currentRound = 1;

    // Reset Combat Engine with Best of 3 Rounds System
    this.combatEngine = new CombatEngine(this.f1, this.f2, this.vfx, (winner, loser, reason) => {
      if (winner === this.f1) this.p1RoundWins++;
      else if (winner === this.f2) this.p2RoundWins++;

      // Update HUD orbs immediately
      this.ui.updateHUD(this.f1, this.f2, this.combatEngine.roundTime, this.p1RoundWins, this.p2RoundWins, this.currentRound);

      if (this.p1RoundWins >= 2 || this.p2RoundWins >= 2) {
        setTimeout(() => {
          this.ui.showScreen('victory');
          this.ui.renderVictoryScreen(winner, loser, reason);
        }, 1200);
      } else {
        // Next Round Transition
        this.currentRound++;
        setTimeout(() => {
          this.combatEngine.resetRound();
          this.isCountdown = true;
          soundFX.playGong();
          const roundText = (this.p1RoundWins === 1 && this.p2RoundWins === 1) ? "FINAL ROUND... FIGHT! 🔥" : `ROUND ${this.currentRound}... FIGHT! 🥊`;
          this.showIntroText(roundText);
          setTimeout(() => {
            this.hideIntroText();
            this.isCountdown = false;
          }, 1800);
        }, 1900);
      }
    });

    // 4. Switch UI to HUD
    this.ui.showScreen('hud');
    this.isPlaying = true;
    this.isCountdown = true;

    // 5. Cinematic Introductions & Countdown
    this.playCinematicIntro(p1Id, p2Id);
  }

  playCinematicIntro(p1Id, p2Id) {
    soundFX.playTeamsRing();

    // Snappy 3, 2, 1 countdown (any key or touch skips immediately)
    setTimeout(() => {
      if (!this.isCountdown) return;
      soundFX.playCountdownBeep(false);
      this.showIntroText("3");
    }, 300);

    setTimeout(() => {
      if (!this.isCountdown) return;
      soundFX.playCountdownBeep(false);
      this.showIntroText("2");
    }, 850);

    setTimeout(() => {
      if (!this.isCountdown) return;
      soundFX.playCountdownBeep(false);
      this.showIntroText("1");
    }, 1400);

    setTimeout(() => {
      if (!this.isCountdown) return;
      soundFX.playCountdownBeep(true);
      soundFX.playGong();
      this.showIntroText("OFFICE MEIN DANGAL... FIGHT! 🥊");
      this.isCountdown = false;
    }, 1950);

    setTimeout(() => {
      this.hideIntroText();
    }, 3100);
  }

  showIntroText(txt) {
    let elem = document.getElementById('intro-countdown');
    if (!elem) {
      elem = document.createElement('div');
      elem.id = 'intro-countdown';
      elem.className = 'intro-countdown-banner';
      elem.onclick = () => {
        this.isCountdown = false;
        this.hideIntroText();
      };
      elem.title = "Tap to fight immediately!";
      document.getElementById('ui-root').appendChild(elem);
    }
    elem.innerHTML = `${txt}<br><span style="font-size: 14px; opacity: 0.75; letter-spacing: 1px;">(Tap to fight!)</span>`;
    elem.style.display = 'block';
  }

  hideIntroText() {
    const elem = document.getElementById('intro-countdown');
    if (elem) elem.style.display = 'none';
  }

  onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }

  animate() {
    requestAnimationFrame(this.animate);

    if (this.isPaused) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const delta = Math.min(this.clock.getDelta(), 0.05);

    if (this.isPlaying) {
      if (!this.isCountdown) {
        this.processContinuousMovement();

        // AI updates
        if (this.f1AI) this.f1AI.update(delta);
        if (this.f2AI) this.f2AI.update(delta);

        // Combat updates
        if (this.combatEngine) {
          this.combatEngine.update(delta);
          this.ui.updateHUD(this.f1, this.f2, this.combatEngine.roundTime, this.p1RoundWins, this.p2RoundWins, this.currentRound);
        }

        // Push separation collision: prevents fighters from overlapping
        if (this.f1 && this.f2) {
          const charDist = this.f2.position.x - this.f1.position.x;
          const minDist = 1.0;
          if (Math.abs(charDist) < minDist && Math.abs(this.f1.position.y - this.f2.position.y) < 1.0) {
            const overlap = (minDist - Math.abs(charDist)) * 0.5;
            const sign = charDist >= 0 ? 1 : -1;
            this.f1.position.x -= sign * overlap;
            this.f2.position.x += sign * overlap;
          }
        }
      } else {
        // During intro countdown, both fighters just play idle breathing animations & VFX
        if (this.f1) this.f1.update(delta, this.f2);
        if (this.f2) this.f2.update(delta, this.f1);
        if (this.vfx) this.vfx.update(delta, [this.f1, this.f2]);
      }

      // Dynamic cinematic camera: smooth framing between both fighters (responsive to portrait / landscape)
      if (this.f1 && this.f2) {
        const midX = (this.f1.position.x + this.f2.position.x) * 0.5;
        const dist = Math.abs(this.f1.position.x - this.f2.position.x);
        const aspect = window.innerWidth / window.innerHeight;
        // On portrait phones (aspect < 1.0), zoom out camera so fighters don't get cut off on left/right
        const minZ = aspect < 1.0 ? 8.2 : 5.8;
        const distMult = aspect < 1.0 ? 0.95 : 0.55;
        const targetCamZ = Math.max(minZ, (aspect < 1.0 ? 5.8 : 3.8) + dist * distMult);
        const targetCamY = aspect < 1.0 ? 1.7 : 1.4;

        this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, midX, 0.1);
        this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetCamY, 0.1);
        this.camera.position.z = THREE.MathUtils.lerp(this.camera.position.z, targetCamZ, 0.1);
        this.camera.lookAt(midX, aspect < 1.0 ? 1.2 : 1.4, 0);
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// Bootstrap
window.addEventListener('DOMContentLoaded', () => {
  window.gameApp = new CorporateKombatGame();
});
