// Core Real-Time 3D Combat Engine & Hit Detection

import * as THREE from 'three';
import { soundFX } from '../audio/SoundFX.js';
import { voiceSystem } from '../audio/VoiceSystem.js';
import { ANNOUNCER_LINES } from '../audio/DialogueLines.js';
import confetti from 'canvas-confetti';

export class CombatEngine {
  constructor(fighter1, fighter2, vfxSystem, onRoundEnd) {
    this.f1 = fighter1;
    this.f2 = fighter2;
    this.vfx = vfxSystem;
    this.onRoundEnd = onRoundEnd;

    this.roundTime = 99;
    this.isRoundOver = false;
    this.slowMotionTimer = 0;
    this.hitstopTimer = 0;
    this.timeScale = 1.0;
    this.crowdTimer = 0;
  }

  resetRound() {
    this.roundTime = 99;
    this.isRoundOver = false;
    this.slowMotionTimer = 0;
    this.hitstopTimer = 0;
    this.timeScale = 1.0;
    this.crowdTimer = 0;
    this.f1.resetForRound(-2.2, 1);
    this.f2.resetForRound(2.2, -1);
  }

  update(realDelta) {
    // Hitstop / Micro Impact Freeze for juicy, bone-crunching combat feel
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= realDelta;
      return; // Freeze simulation for 40-70ms during heavy impacts
    }

    // Slow-motion knockout effect
    if (this.slowMotionTimer > 0) {
      this.slowMotionTimer -= realDelta;
      this.timeScale = 0.25;
      if (this.slowMotionTimer <= 0) {
        this.timeScale = 1.0;
      }
    } else {
      this.timeScale = 1.0;
    }

    const delta = realDelta * this.timeScale;

    // Update fighters
    this.f1.update(delta, this.f2);
    this.f2.update(delta, this.f1);

    // Update VFX & Projectiles
    this.vfx.update(delta, [this.f1, this.f2]);

    // Check melee hit detection
    if (!this.isRoundOver) {
      this.checkMeleeHits(this.f1, this.f2);
      this.checkMeleeHits(this.f2, this.f1);

      // Decrement round timer
      this.roundTime -= delta;
      if (this.roundTime <= 0) {
        this.roundTime = 0;
        this.handleTimeout();
      }

      // Check KO conditions
      if (this.f1.isDead || this.f2.isDead) {
        this.handleKnockout();
      }

      // Dynamic periodic crowd reactions
      this.crowdTimer += delta;
      if (this.crowdTimer >= 9.0) {
        this.crowdTimer = 0;
        if (Math.random() < 0.6) {
          voiceSystem.speakCrowd();
        }
      }
    }
  }

  // Check if attacker's active attack connects with defender
  checkMeleeHits(attacker, defender) {
    if (!attacker.hitbox.active || attacker.hasHitThisAttack || defender.isDead) return;

    // Attack hit active window (generous window so attacks always register)
    const animRatio = attacker.stateTimer / attacker.stateDuration;
    if (animRatio < 0.15 || animRatio > 0.85) return;

    // Melee attack range check based on attack type
    let reach = 1.95;
    if (attacker.state === 'kick') reach = 2.35;
    else if (attacker.state === 'heavy_punch') reach = 2.15;
    else if (attacker.state === 'flying_kick') reach = 2.55;
    else if (attacker.state === 'uppercut') reach = 2.05;
    else if (attacker.state === 'light_punch') reach = 1.9;

    const distance = Math.abs(attacker.position.x - defender.position.x);
    const heightDiff = Math.abs(attacker.position.y - defender.position.y);

    // Must be facing toward opponent or within close proximity
    const isFacingOpponent = (defender.position.x - attacker.position.x) * attacker.facing >= -0.4;

    if (distance <= reach && heightDiff < 1.4 && isFacingOpponent) {
      attacker.hasHitThisAttack = true;

      // Calculate hit position for sparks
      const hitPos = attacker.position.clone().lerp(defender.position, 0.5);
      hitPos.y += 1.1;

      const knockbackDir = attacker.facing;
      defender.takeDamage(attacker.hitbox.damage, knockbackDir, attacker);

      const isHeavy = ['heavy_punch', 'kick', 'uppercut', 'flying_kick', 'grab', 'throw'].includes(attacker.state);

      // Hitstop & screen impact
      this.hitstopTimer = isHeavy ? 0.065 : 0.038;
      this.vfx.triggerScreenShake(isHeavy ? 0.22 : 0.12, isHeavy ? 0.22 : 0.14);

      if (defender.isBlocking) {
        this.vfx.createBlockSparks(hitPos);
        this.vfx.createImpactPopup(hitPos, "🛡️ BLOCKED!", "#38bdf8");
        soundFX.playBlock();
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          try { navigator.vibrate(18); } catch (e) {}
        }
      } else {
        this.vfx.createHitSparks(hitPos, 0xf59e0b);
        this.vfx.createOfficeDebris(hitPos);

        // Office Humor Impact Text
        const heavyTexts = ["📉 APPRAISAL -3%!", "📑 #REF! ERROR", "⚠️ PIP WARNING!", "☕ CHAI DROP!", "🔥 ESCALATED!", "🚫 EOD MISSED!"];
        const lightTexts = ["💥 JAB!", "⏰ STANDUP!", "👊 PUSH!", "₹ CTC CUT!", "💻 CODE REVIEW!"];
        const pool = isHeavy ? heavyTexts : lightTexts;
        const chosenText = pool[Math.floor(Math.random() * pool.length)];
        this.vfx.createImpactPopup(hitPos, chosenText, isHeavy ? '#ef4444' : '#f59e0b');

        // Mobile Tactile Haptics
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
          try {
            if (isHeavy) navigator.vibrate([30, 20, 45]);
            else navigator.vibrate(22);
          } catch (e) {}
        }
      }
    }
  }

  handleKnockout() {
    if (this.isRoundOver) return;
    this.isRoundOver = true;

    // Trigger Slow-motion knockout!
    this.slowMotionTimer = 1.8;
    this.vfx.triggerScreenShake(0.5, 1.0);
    soundFX.playUltimateExplosion();

    // Heavy victory haptics
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try { navigator.vibrate([100, 50, 150, 50, 250]); } catch (e) {}
    }

    const winner = this.f1.isDead ? this.f2 : this.f1;
    const loser = this.f1.isDead ? this.f1 : this.f2;

    setTimeout(() => {
      winner.setVictory();
      soundFX.playCrowdCheer();

      // Confetti celebration!
      try {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      if (this.onRoundEnd) {
        this.onRoundEnd(winner, loser, "KNOCKOUT");
      }
    }, 900);
  }

  handleTimeout() {
    if (this.isRoundOver) return;
    this.isRoundOver = true;

    let winner = null;
    let loser = null;

    if (this.f1.health > this.f2.health) {
      winner = this.f1;
      loser = this.f2;
    } else if (this.f2.health > this.f1.health) {
      winner = this.f2;
      loser = this.f1;
    }

    if (winner) {
      winner.setVictory();
      loser.die();
      if (this.onRoundEnd) {
        this.onRoundEnd(winner, loser, "TIME UP");
      }
    } else {
      // Draw
      if (this.onRoundEnd) {
        this.onRoundEnd(null, null, "DRAW");
      }
    }
  }
}
