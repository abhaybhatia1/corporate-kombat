// Smart Corporate Combat AI Controller

export class FighterAI {
  constructor(fighter, opponent, vfxSystem, difficulty = 'normal') {
    this.fighter = fighter;
    this.opponent = opponent;
    this.vfx = vfxSystem;
    this.difficulty = difficulty;

    this.decisionTimer = 0;
    this.decisionInterval = difficulty === 'hard' ? 0.12 : difficulty === 'easy' ? 0.38 : 0.22;
    this.blockChance = difficulty === 'hard' ? 0.85 : difficulty === 'easy' ? 0.35 : 0.65;
    this.currentAction = 'approach';
    this.tauntTimer = 0;
  }

  update(delta) {
    if (this.fighter.isDead || this.opponent.isDead) return;

    this.decisionTimer += delta;
    this.tauntTimer += delta;

    if (this.decisionTimer >= this.decisionInterval) {
      this.decisionTimer = 0;
      this.makeDecision();
    }
  }

  makeDecision() {
    const dist = Math.abs(this.fighter.position.x - this.opponent.position.x);
    const toOpponentDir = this.opponent.position.x > this.fighter.position.x ? 1 : -1;

    // 1. Check if super meter is full -> Unleash ULTIMATE MOVE!
    if (this.fighter.meter >= 100 && dist < 3.2 && !this.opponent.isDead) {
      this.fighter.ultimateAttack((type, pos, dir, owner) => {
        this.vfx.spawnUltimateVFX(type, pos, dir, owner);
      });
      return;
    }

    // 2. Defensive reaction: If opponent is attacking and close, block or duck!
    if (this.opponent.isAttacking() && dist < 1.6) {
      const rand = Math.random();
      if (rand < this.blockChance) {
        // Block
        this.fighter.block(true);
        setTimeout(() => this.fighter.block(false), this.difficulty === 'hard' ? 320 : 450);
        return;
      } else if (rand < 0.88) {
        // Crouch evade
        this.fighter.crouch(true);
        setTimeout(() => this.fighter.crouch(false), 350);
        return;
      }
    }

    // 3. Close Range Combat (dist < 1.4)
    if (dist < 1.4) {
      const rand = Math.random();
      if (this.opponent.isBlocking && rand < 0.5) {
        // Grab through block!
        this.fighter.grab(this.opponent);
      } else if (rand < 0.35) {
        this.fighter.lightPunch();
      } else if (rand < 0.65) {
        this.fighter.heavyPunch();
      } else if (rand < 0.85) {
        this.fighter.kick();
      } else {
        // Back off slightly
        this.fighter.walk(-toOpponentDir);
      }
      return;
    }

    // 4. Mid-Range Combat (1.4 <= dist < 3.5)
    if (dist >= 1.4 && dist < 3.5) {
      const rand = Math.random();
      if (this.fighter.meter >= 30 && rand < 0.45) {
        // Unleash Special Projectile!
        this.fighter.specialAttack((type, pos, dir, owner) => {
          this.vfx.spawnProjectile(type, pos, dir, owner);
        });
      } else if (rand < 0.65) {
        // Close the gap with run
        this.fighter.run(toOpponentDir);
      } else if (rand < 0.8) {
        // Dash in with aggressive heavy strike
        this.fighter.run(toOpponentDir);
        setTimeout(() => this.fighter.heavyPunch(), 200);
      } else {
        this.fighter.walk(toOpponentDir);
      }
      return;
    }

    // 5. Far Range (dist >= 3.5)
    if (dist >= 3.5) {
      this.fighter.run(toOpponentDir);
    }
  }
}
