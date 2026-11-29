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
    this.timeScale = 1.0;
    this.crowdTimer = 0;
  }

  update(realDelta) {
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

      if (defender.isBlocking) {
        this.vfx.createBlockSparks(hitPos);
      } else {
        this.vfx.createHitSparks(hitPos, 0xf59e0b);
        this.vfx.triggerScreenShake(0.18, 0.2);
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
