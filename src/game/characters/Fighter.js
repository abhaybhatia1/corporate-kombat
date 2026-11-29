// Fighter Entity, Skeletal Keyframe Animation Controller & Combat State Machine

import * as THREE from 'three';
import { CharacterModelFactory } from './CharacterModelFactory.js';
import { CHARACTERS } from './CharacterData.js';
import { soundFX } from '../audio/SoundFX.js';
import { voiceSystem } from '../audio/VoiceSystem.js';

export class Fighter {
  constructor(characterId, playerNum, isAI = false) {
    this.characterId = characterId;
    this.data = CHARACTERS[characterId];
    this.playerNum = playerNum; // 1 or 2
    this.isAI = isAI;

    // Health & Super Meter
    this.maxHealth = this.data.stats.health;
    this.health = this.maxHealth;
    this.meter = 25; // Starts with a little energy for immediate fun
    this.maxMeter = 100;
    this.isDead = false;

    // Movement & Physics
    this.position = new THREE.Vector3(playerNum === 1 ? -2.8 : 2.8, 0, 0);
    this.velocity = new THREE.Vector3(0, 0, 0);
    this.facing = playerNum === 1 ? 1 : -1; // 1 = facing right (+X), -1 = facing left (-X)
    this.isGrounded = true;
    this.speedMultiplier = this.data.stats.speed;

    // Combat State Machine
    // 'idle', 'walk', 'run', 'jump', 'crouch', 'block', 'light_punch', 'heavy_punch',
    // 'kick', 'uppercut', 'flying_kick', 'grab', 'throw', 'special', 'ultimate', 'hit', 'knockdown', 'victory'
    this.state = 'idle';
    this.stateTimer = 0;
    this.stateDuration = 0;
    this.isBlocking = false;
    this.isCrouching = false;
    this.hasHitThisAttack = false;
    this.comboCount = 0;
    this.lastHitTime = 0;
    this.animTime = Math.random() * 10; // For breathing offset

    // Grabbed victim reference
    this.grabbedOpponent = null;

    // 3D Visual Mesh
    this.mesh = CharacterModelFactory.createCharacterMesh(characterId);
    this.bones = this.mesh.userData.bones;
    this.mesh.position.copy(this.position);
    this.updateFacing();

    // Hitbox offsets in local space
    this.hitbox = {
      active: false,
      center: new THREE.Vector3(),
      radius: 0.45,
      damage: 0,
      knockback: 0,
      attackType: ''
    };
  }

  updateFacing() {
    this.mesh.rotation.y = this.facing === 1 ? Math.PI / 2 : -Math.PI / 2;
  }

  // --- Input Handlers ---

  walk(direction) {
    if (!this.canMove()) return;
    this.state = 'walk';
    this.velocity.x = direction * 2.8 * this.speedMultiplier;
  }

  run(direction) {
    if (!this.canMove()) return;
    this.state = 'run';
    this.velocity.x = direction * 5.2 * this.speedMultiplier;
  }

  stopWalking() {
    if (this.state === 'walk' || this.state === 'run') {
      this.state = 'idle';
      this.velocity.x = 0;
    }
  }

  jump() {
    if (!this.canMove() || !this.isGrounded) return;
    this.isGrounded = false;
    this.velocity.y = 4.2; // Quick, realistic low hop (no floating in air)
    this.state = 'jump';
    soundFX.playWhoosh();
  }

  crouch(isDown) {
    if (!this.isGrounded || this.isAttacking()) return;
    this.isCrouching = isDown;
    if (isDown) {
      this.state = 'crouch';
      this.velocity.x = 0;
    } else if (this.state === 'crouch') {
      this.state = 'idle';
    }
  }

  block(isBlocking) {
    if (!this.isGrounded || this.isAttacking()) return;
    this.isBlocking = isBlocking;
    if (isBlocking) {
      this.state = 'block';
      this.velocity.x = 0;
    } else if (this.state === 'block') {
      this.state = 'idle';
    }
  }

  lightPunch() {
    if (!this.canAttack()) return;
    this.startAttack('light_punch', 0.28, 28, 1.2);
    soundFX.playLightPunch();
    voiceSystem.speakRandom(this.characterId, 'lightPunch', 1);
  }

  heavyPunch() {
    if (!this.canAttack()) return;
    if (this.isCrouching) {
      // Uppercut
      this.startAttack('uppercut', 0.45, 75, 4.0);
      soundFX.playHeavyPunch();
      voiceSystem.speakRandom(this.characterId, 'heavyPunch', 1);
    } else {
      this.startAttack('heavy_punch', 0.42, 65, 3.2);
      soundFX.playHeavyPunch();
      voiceSystem.speakRandom(this.characterId, 'heavyPunch', 1);
    }
  }

  kick() {
    if (!this.canAttack()) return;
    if (!this.isGrounded) {
      // Flying Kick
      this.startAttack('flying_kick', 0.45, 68, 4.5);
      soundFX.playKick();
      voiceSystem.speakRandom(this.characterId, 'kick', 1);
    } else {
      this.startAttack('kick', 0.38, 48, 2.5);
      soundFX.playKick();
      voiceSystem.speakRandom(this.characterId, 'kick', 1);
    }
  }

  grab(opponent) {
    if (!this.canAttack() || !this.isGrounded) return;
    // Check distance to opponent
    const dist = Math.abs(this.position.x - opponent.position.x);
    if (dist < 1.95 && !opponent.isBlocking && !opponent.isDead) {
      // Successful grab
      this.startAttack('grab', 0.85, 95, 5.0);
      this.grabbedOpponent = opponent;
      opponent.beGrabbed(this);
      soundFX.playGrab();
      voiceSystem.speakRandom(this.characterId, 'grab', 2);
    } else {
      // Missed grab
      this.startAttack('grab', 0.4, 0, 0);
      soundFX.playWhoosh();
    }
  }

  beGrabbed(attacker) {
    this.state = 'hit';
    this.stateTimer = 0;
    this.stateDuration = 0.9;
    this.velocity.set(0, 0, 0);
  }

  specialAttack(onSpawnProjectile) {
    if (!this.canAttack() || this.meter < this.data.specialMove.cost) return false;
    this.meter -= this.data.specialMove.cost;
    this.startAttack('special', 0.65, this.data.specialMove.damage, 3.8);
    soundFX.playSpecialWhoosh();
    voiceSystem.speakRandom(this.characterId, 'special', 2);

    if (onSpawnProjectile) {
      setTimeout(() => {
        const spawnPos = this.position.clone().add(new THREE.Vector3(this.facing * 0.8, 1.2, 0));
        onSpawnProjectile(this.data.specialMove.projectileType, spawnPos, this.facing, this);
      }, 180);
    }
    return true;
  }

  ultimateAttack(onSpawnUltimateVFX) {
    if (!this.canAttack() || this.meter < this.data.ultimateMove.cost) return false;
    this.meter = 0; // Consume all super
    this.startAttack('ultimate', 1.8, this.data.ultimateMove.damage, 7.5);
    soundFX.playUltimateExplosion();
    voiceSystem.speak(this.characterId, this.data.ultimateMove.name + "! " + this.data.signatureQuote, 3);

    if (onSpawnUltimateVFX) {
      setTimeout(() => {
        onSpawnUltimateVFX(this.data.ultimateMove.projectileType, this.position, this.facing, this);
      }, 350);
    }
    return true;
  }

  // --- State Checks ---

  canMove() {
    return !this.isDead && (this.state === 'idle' || this.state === 'walk' || this.state === 'run');
  }

  canAttack() {
    return !this.isDead && (this.state === 'idle' || this.state === 'walk' || this.state === 'run' || (this.state === 'jump' && this.state !== 'flying_kick') || this.state === 'crouch');
  }

  isAttacking() {
    return ['light_punch', 'heavy_punch', 'kick', 'uppercut', 'flying_kick', 'grab', 'throw', 'special', 'ultimate'].includes(this.state);
  }

  startAttack(type, duration, damage, knockback) {
    this.state = type;
    this.stateTimer = 0;
    this.stateDuration = duration;
    this.hasHitThisAttack = false;
    this.hitbox.active = true;
    this.hitbox.damage = damage * this.data.stats.attackPower;
    this.hitbox.knockback = knockback;
    this.hitbox.attackType = type;
    if (this.isGrounded && type !== 'flying_kick') {
      this.velocity.x = 0; // Stop horizontal sliding on ground attacks
    }
  }

  // --- Damage & Hit Reaction ---

  takeDamage(amount, knockbackDir, attacker) {
    if (this.isDead) return;

    let finalDamage = amount / this.data.stats.defense;

    // Check blocking
    if (this.isBlocking && !['grab', 'throw'].includes(attacker.state)) {
      finalDamage *= 0.2; // 80% block damage reduction
      this.meter = Math.min(this.maxMeter, this.meter + 10); // Chip meter gain on block
      soundFX.playBlock();
      voiceSystem.speakRandom(this.characterId, 'block', 1);
      this.velocity.x = knockbackDir * 1.5;
      return;
    }

    this.health = Math.max(0, this.health - finalDamage);
    // Attacker meter gain
    if (attacker) {
      attacker.meter = Math.min(attacker.maxMeter, attacker.meter + 15);
      attacker.comboCount++;
      attacker.lastHitTime = Date.now();
    }

    // Health damage voices
    if (this.health <= 0) {
      this.die();
    } else if (this.health < this.maxHealth * 0.3) {
      voiceSystem.speakRandom(this.characterId, 'lowHealth', 1);
      this.triggerHitReaction(knockbackDir, finalDamage);
    } else {
      voiceSystem.speakRandom(this.characterId, 'hurt', 1);
      this.triggerHitReaction(knockbackDir, finalDamage);
    }
  }

  triggerHitReaction(knockbackDir, damage) {
    this.state = 'hit';
    this.stateTimer = 0;
    this.stateDuration = 0.35;
    this.isBlocking = false;
    this.velocity.x = knockbackDir * (damage > 60 ? 4.5 : 2.5);
    this.velocity.y = 0; // Purely horizontal knockback - never catapult into air!
  }

  die() {
    this.isDead = true;
    this.state = 'knockdown';
    this.stateTimer = 0;
    this.stateDuration = 999;
    this.velocity.set(0, 0, 0);
    voiceSystem.speak(this.characterId, this.data.defeat || "Rollback karo!", 3);
  }

  setVictory() {
    this.state = 'victory';
    this.stateTimer = 0;
    this.stateDuration = 999;
    this.velocity.set(0, 0, 0);
    voiceSystem.speak(this.characterId, this.data.signatureQuote, 3);
  }

  resetForRound(xPos, facing) {
    this.health = this.maxHealth;
    this.isDead = false;
    this.state = 'idle';
    this.stateTimer = 0;
    this.stateDuration = 0;
    this.isBlocking = false;
    this.comboCount = 0;
    this.velocity.set(0, 0, 0);
    this.position.set(xPos, 0, 0);
    this.facing = facing;
    this.updateFacing();
    if (this.mesh) {
      this.mesh.position.copy(this.position);
    }
  }

  // --- Main Update Loop ---

  update(delta, opponent) {
    this.animTime += delta;

    // Auto face opponent when not attacking or falling
    if (opponent && !this.isAttacking() && this.state !== 'hit' && this.state !== 'knockdown' && !this.isDead) {
      const newFacing = opponent.position.x >= this.position.x ? 1 : -1;
      if (newFacing !== this.facing) {
        this.facing = newFacing;
        this.updateFacing();
      }
    }

    // Physics Integration - Strong realistic gravity & anti-flying ground clamping
    if (this.position.y > 0 || this.velocity.y > 0) {
      this.velocity.y -= 26.0 * delta; // Heavy corporate gravity (no floatiness)
      this.isGrounded = false;
    }

    this.position.x += this.velocity.x * delta;
    this.position.y += this.velocity.y * delta;

    // Hard ceiling clamp - fighters can never launch into the air
    if (this.position.y > 0.8) {
      this.position.y = 0.8;
      if (this.velocity.y > 0) this.velocity.y = 0;
    }

    // Ground floor clamp
    if (this.position.y <= 0) {
      this.position.y = 0;
      this.velocity.y = 0;
      this.isGrounded = true;
      if (this.state === 'jump' || this.state === 'flying_kick') {
        this.state = this.isCrouching ? 'crouch' : 'idle';
      }
    }

    // Arena boundary clamp (width -4.8 to +4.8) so fighters never get pushed outside camera view
    this.position.x = Math.max(-4.8, Math.min(4.8, this.position.x));
    this.mesh.position.copy(this.position);

    // Friction / drag
    if (this.isGrounded && this.state !== 'walk' && this.state !== 'run') {
      this.velocity.x *= 0.82;
      if (Math.abs(this.velocity.x) < 0.05) this.velocity.x = 0;
    }

    // State Timer Progress
    if (this.stateDuration > 0 && this.state !== 'knockdown' && this.state !== 'victory') {
      this.stateTimer += delta;

      // Handle grab throw timing
      if (this.state === 'grab' && this.stateTimer >= 0.45 && this.grabbedOpponent) {
        this.state = 'throw';
        soundFX.playThrowSlam();
        this.grabbedOpponent.takeDamage(this.hitbox.damage, this.facing * 5, this);
        this.grabbedOpponent = null;
        voiceSystem.speakRandom(this.characterId, 'throw', 2);
      }

      if (this.stateTimer >= this.stateDuration) {
        this.hitbox.active = false;
        this.state = this.isCrouching ? 'crouch' : 'idle';
        this.stateTimer = 0;
        this.stateDuration = 0;
      }
    }

    // Passive meter gain over time
    if (!this.isDead && this.meter < this.maxMeter) {
      this.meter = Math.min(this.maxMeter, this.meter + delta * 2.5);
    }

    // Combo expiry after 2.2s
    if (this.comboCount > 0 && Date.now() - this.lastHitTime > 2200) {
      this.comboCount = 0;
    }

    // Update skeletal bone procedural animation
    this.animateSkeletalRig(delta);
  }

  // --- Procedural Skeletal Animation Engine ---

  animateSkeletalRig(delta) {
    if (!this.bones) return;
    const b = this.bones;
    const t = this.animTime;

    // Reset base rotations
    b.spine.rotation.set(0, 0, 0);
    b.chest.rotation.set(0, 0, 0);
    b.head.rotation.set(0, 0, 0);
    b.leftShoulder.rotation.set(0, 0, 0);
    b.leftForearm.rotation.set(0, 0, 0);
    b.rightShoulder.rotation.set(0, 0, 0);
    b.rightForearm.rotation.set(0, 0, 0);
    b.leftHipJoint.rotation.set(0, 0, 0);
    b.leftKnee.rotation.set(0, 0, 0);
    b.rightHipJoint.rotation.set(0, 0, 0);
    b.rightKnee.rotation.set(0, 0, 0);
    b.pelvis.position.y = 1.05;

    switch (this.state) {
      case 'idle': {
        // Breathing bob & ready guard pose
        const breath = Math.sin(t * 3) * 0.04;
        b.pelvis.position.y = 1.05 + breath;
        b.chest.rotation.z = Math.sin(t * 3) * 0.03;
        // Ready fists
        b.leftShoulder.rotation.x = 0.6 + breath;
        b.leftForearm.rotation.x = -1.2;
        b.rightShoulder.rotation.x = 0.5 - breath;
        b.rightForearm.rotation.x = -1.1;
        break;
      }

      case 'walk': {
        const cycle = t * 7;
        b.leftHipJoint.rotation.x = Math.sin(cycle) * 0.55;
        b.leftKnee.rotation.x = Math.max(0, -Math.sin(cycle) * 0.5);
        b.rightHipJoint.rotation.x = -Math.sin(cycle) * 0.55;
        b.rightKnee.rotation.x = Math.max(0, Math.sin(cycle) * 0.5);

        b.leftShoulder.rotation.x = -Math.sin(cycle) * 0.45;
        b.rightShoulder.rotation.x = Math.sin(cycle) * 0.45;
        b.pelvis.position.y = 1.05 + Math.abs(Math.sin(cycle)) * 0.04;
        break;
      }

      case 'run': {
        const cycle = t * 13;
        b.spine.rotation.x = 0.25; // Lean forward
        b.leftHipJoint.rotation.x = Math.sin(cycle) * 0.9;
        b.leftKnee.rotation.x = Math.max(0, -Math.sin(cycle) * 0.8);
        b.rightHipJoint.rotation.x = -Math.sin(cycle) * 0.9;
        b.rightKnee.rotation.x = Math.max(0, Math.sin(cycle) * 0.8);

        b.leftShoulder.rotation.x = -Math.sin(cycle) * 0.9;
        b.leftForearm.rotation.x = -1.2;
        b.rightShoulder.rotation.x = Math.sin(cycle) * 0.9;
        b.rightForearm.rotation.x = -1.2;
        b.pelvis.position.y = 1.05 + Math.abs(Math.sin(cycle)) * 0.08;
        break;
      }

      case 'jump': {
        b.pelvis.position.y = 1.05;
        b.leftHipJoint.rotation.x = 0.5;
        b.leftKnee.rotation.x = 0.7;
        b.rightHipJoint.rotation.x = 0.4;
        b.rightKnee.rotation.x = 0.6;
        b.leftShoulder.rotation.x = -1.2; // Arms up
        b.rightShoulder.rotation.x = -1.2;
        break;
      }

      case 'crouch': {
        b.pelvis.position.y = 0.72;
        b.leftHipJoint.rotation.x = -0.7;
        b.leftKnee.rotation.x = 1.3;
        b.rightHipJoint.rotation.x = -0.7;
        b.rightKnee.rotation.x = 1.3;
        b.spine.rotation.x = 0.3;
        b.leftShoulder.rotation.x = 0.8;
        b.rightShoulder.rotation.x = 0.8;
        break;
      }

      case 'block': {
        b.pelvis.position.y = 0.98;
        b.spine.rotation.y = -0.3;
        // Cross arms in front of face
        b.leftShoulder.rotation.set(1.1, -0.4, 0.4);
        b.leftForearm.rotation.x = -1.6;
        b.rightShoulder.rotation.set(1.1, 0.4, -0.4);
        b.rightForearm.rotation.x = -1.6;
        break;
      }

      case 'light_punch': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const extend = Math.sin(progress * Math.PI);
        b.spine.rotation.y = extend * 0.35;
        b.leftShoulder.rotation.x = 1.5 * extend;
        b.leftForearm.rotation.x = 0.1 * extend;
        b.rightShoulder.rotation.x = 0.4;
        b.rightForearm.rotation.x = -1.4;
        break;
      }

      case 'heavy_punch': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const extend = Math.sin(progress * Math.PI);
        b.spine.rotation.y = -extend * 0.6;
        b.spine.rotation.x = extend * 0.2;
        b.rightShoulder.rotation.x = 1.7 * extend;
        b.rightForearm.rotation.x = 0.05 * extend;
        b.leftShoulder.rotation.x = 0.3;
        b.leftForearm.rotation.x = -1.2;
        break;
      }

      case 'kick': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const extend = Math.sin(progress * Math.PI);
        b.spine.rotation.x = -extend * 0.3; // Lean back
        b.rightHipJoint.rotation.x = extend * 1.6;
        b.rightKnee.rotation.x = extend * 0.3;
        b.leftShoulder.rotation.z = -extend * 0.6;
        b.rightShoulder.rotation.z = extend * 0.6;
        break;
      }

      case 'uppercut': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const extend = Math.sin(progress * Math.PI);
        b.pelvis.position.y = 0.95 + extend * 0.25;
        b.spine.rotation.x = -extend * 0.3;
        b.rightShoulder.rotation.x = 2.4 * extend;
        b.rightForearm.rotation.x = -0.6;
        break;
      }

      case 'flying_kick': {
        b.spine.rotation.x = -0.5;
        b.rightHipJoint.rotation.x = 1.9;
        b.rightKnee.rotation.x = 0.1;
        b.leftHipJoint.rotation.x = -0.5;
        b.leftKnee.rotation.x = 1.0;
        b.leftShoulder.rotation.x = -1.0;
        b.rightShoulder.rotation.x = -1.0;
        break;
      }

      case 'grab': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const lunge = Math.sin(progress * Math.PI);
        b.spine.rotation.x = 0.4 * lunge;
        b.leftShoulder.rotation.set(1.3, -0.3, 0);
        b.rightShoulder.rotation.set(1.3, 0.3, 0);
        break;
      }

      case 'throw': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        b.spine.rotation.x = -0.3 + progress * 0.7; // Slam down
        b.leftShoulder.rotation.x = 2.2 - progress * 2.8;
        b.rightShoulder.rotation.x = 2.2 - progress * 2.8;
        break;
      }

      case 'special':
      case 'ultimate': {
        const progress = Math.min(1, this.stateTimer / this.stateDuration);
        const wave = Math.sin(progress * Math.PI * 2);
        b.chest.rotation.z = wave * 0.15;
        b.leftShoulder.rotation.set(1.4, 0.4, 0.5);
        b.rightShoulder.rotation.set(1.4, -0.4, -0.5);
        b.head.rotation.x = -0.3; // Looking epic
        break;
      }

      case 'hit': {
        b.spine.rotation.x = -0.45; // Stagger back
        b.head.rotation.x = -0.6;
        b.leftShoulder.rotation.set(-0.5, 0, -0.5);
        b.rightShoulder.rotation.set(-0.5, 0, 0.5);
        break;
      }

      case 'knockdown': {
        // Fall flat on back
        b.pelvis.position.y = 0.2;
        this.mesh.rotation.x = -Math.PI / 2;
        b.leftShoulder.rotation.z = -0.8;
        b.rightShoulder.rotation.z = 0.8;
        b.leftHipJoint.rotation.z = -0.4;
        b.rightHipJoint.rotation.z = 0.4;
        break;
      }

      case 'victory': {
        const cheer = Math.sin(t * 6) * 0.1;
        b.leftShoulder.rotation.set(2.4 + cheer, 0, -0.4);
        b.rightShoulder.rotation.set(2.4 + cheer, 0, 0.4);
        b.head.rotation.x = -0.2;
        b.pelvis.position.y = 1.05 + Math.abs(cheer) * 0.5;
        break;
      }
    }
  }
}
