// Visual Effects, Projectiles, Particles & Cinematic Screen Shake System

import * as THREE from 'three';

export class VFXSystem {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.projectiles = [];
    this.particles = [];
    this.shakeIntensity = 0;
    this.shakeDuration = 0;
    this.originalCameraPos = new THREE.Vector3(0, 2.2, 5.8);

    // Particle pool geometries and materials
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkMat = new THREE.PointsMaterial({
      color: 0xfacc15,
      size: 0.12,
      transparent: true,
      blending: THREE.AdditiveBlending
    });
  }

  // --- Screen Shake & Slow Motion ---

  triggerScreenShake(intensity = 0.25, duration = 0.3) {
    this.shakeIntensity = intensity;
    this.shakeDuration = duration;
  }

  // --- Hit Impacts & Sparks ---

  createHitSparks(position, color = 0xfacc15) {
    const particleCount = 20;
    const posArray = new Float32Array(particleCount * 3);
    const velArray = [];

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] = position.x;
      posArray[i * 3 + 1] = position.y;
      posArray[i * 3 + 2] = position.z;

      velArray.push(new THREE.Vector3(
        (Math.random() - 0.5) * 5.5,
        (Math.random() - 0.2) * 5.0,
        (Math.random() - 0.5) * 3.0
      ));
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const mat = new THREE.PointsMaterial({
      color,
      size: 0.18,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending
    });

    const points = new THREE.Points(geo, mat);
    this.scene.add(points);

    this.particles.push({
      mesh: points,
      velocities: velArray,
      life: 0.35,
      maxLife: 0.35
    });

    this.triggerScreenShake(0.12, 0.15);
  }

  createBlockSparks(position) {
    this.createHitSparks(position, 0x38bdf8);
  }

  // --- Office Stationery & Paper Debris Particles ---
  createOfficeDebris(position) {
    const debrisColors = [0xfde047, 0xf472b6, 0x38bdf8, 0x4ade80, 0xffffff, 0x78350f];
    const debrisGroup = new THREE.Group();
    const debrisMeshes = [];

    const count = 10;
    for (let i = 0; i < count; i++) {
      const color = debrisColors[Math.floor(Math.random() * debrisColors.length)];
      const isSheet = Math.random() < 0.6;
      const geo = isSheet ? new THREE.PlaneGeometry(0.12, 0.12) : new THREE.CircleGeometry(0.06, 6);
      const mat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        position.x + (Math.random() - 0.5) * 0.2,
        position.y + (Math.random() - 0.5) * 0.2,
        position.z + (Math.random() - 0.5) * 0.2
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      debrisGroup.add(mesh);

      debrisMeshes.push({
        mesh,
        vel: new THREE.Vector3(
          (Math.random() - 0.5) * 3.5,
          Math.random() * 3.0 + 1.2,
          (Math.random() - 0.5) * 2.0
        ),
        rotVel: new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        )
      });
    }

    this.scene.add(debrisGroup);

    this.particles.push({
      isGroupDebris: true,
      group: debrisGroup,
      items: debrisMeshes,
      life: 0.85,
      maxLife: 0.85
    });
  }

  // --- 2D Arcade Impact Text Popups ---
  createImpactPopup(position, text, color = '#f59e0b') {
    const popupsLayer = document.getElementById('impact-popups-layer');
    if (!popupsLayer) return;

    // Project 3D hit position to 2D screen coordinates
    const screenPos = position.clone().project(this.camera);
    const x = (screenPos.x * 0.5 + 0.5) * window.innerWidth + (Math.random() - 0.5) * 40;
    const y = (-(screenPos.y * 0.5) + 0.5) * window.innerHeight + (Math.random() - 0.5) * 30 - 30;

    const popup = document.createElement('div');
    popup.className = 'arcade-impact-popup';
    popup.innerText = text;
    popup.style.left = `${Math.max(20, Math.min(window.innerWidth - 120, x))}px`;
    popup.style.top = `${Math.max(40, Math.min(window.innerHeight - 80, y))}px`;
    popup.style.borderColor = color;
    popup.style.textShadow = `0 0 12px ${color}`;
    popupsLayer.appendChild(popup);

    setTimeout(() => {
      popup.remove();
    }, 750);
  }

  createDustCloud(position) {
    const particleCount = 12;
    const posArray = new Float32Array(particleCount * 3);
    const velArray = [];

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] = position.x + (Math.random() - 0.5) * 0.4;
      posArray[i * 3 + 1] = 0.05;
      posArray[i * 3 + 2] = position.z + (Math.random() - 0.5) * 0.4;

      velArray.push(new THREE.Vector3(
        (Math.random() - 0.5) * 2.0,
        Math.random() * 1.5,
        (Math.random() - 0.5) * 1.5
      ));
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x94a3b8,
      size: 0.22,
      transparent: true,
      opacity: 0.6
    });

    const points = new THREE.Points(geo, mat);
    this.scene.add(points);

    this.particles.push({
      mesh: points,
      velocities: velArray,
      life: 0.45,
      maxLife: 0.45
    });
  }

  // --- Projectiles & Special Moves ---

  spawnProjectile(type, position, direction, owner) {
    let mesh = null;

    if (type === 'excel_tracker') {
      // Holographic glowing Excel Spreadsheet
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#107c41';
      ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px Arial';
      ctx.fillText('#REF! ERROR', 30, 50);
      ctx.fillText('STATUS: PENDING', 20, 95);
      const tex = new THREE.CanvasTexture(canvas);
      mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.55),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
    } else if (type === 'resignation_letter') {
      // Paper Resignation Letter
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 36px Arial';
      ctx.fillText('I QUIT!', 65, 80);
      ctx.font = '18px Arial';
      ctx.fillStyle = '#1e293b';
      ctx.fillText('Notice Period: 0 Days', 35, 140);
      ctx.fillText('Appraisal was 3%', 35, 180);
      const tex = new THREE.CanvasTexture(canvas);
      mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.7, 0.7),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
    } else if (type === 'budget_laser') {
      // Golden Laser Beam
      const geo = new THREE.CylinderGeometry(0.12, 0.12, 2.2, 8);
      geo.rotateZ(Math.PI / 2);
      mesh = new THREE.Mesh(
        geo,
        new THREE.MeshBasicMaterial({ color: 0xfacc15, wireframe: false })
      );
    } else if (type === 'training_popup') {
      // HR POSH Mandatory Training Hologram
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#db2777';
      ctx.fillRect(0, 0, 256, 160);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Arial';
      ctx.fillText('MANDATORY POSH', 25, 45);
      ctx.fillText('TRAINING (100h)', 35, 85);
      ctx.fillText('UNSKIPPABLE ⚠️', 40, 125);
      const tex = new THREE.CanvasTexture(canvas);
      mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.6),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
    } else if (type === 'git_conflict') {
      // Colliding Git Marker
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 128;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 256, 128);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 26px monospace';
      ctx.fillText('<<<<<<< HEAD', 20, 45);
      ctx.fillStyle = '#22c55e';
      ctx.fillText('>>>>>>> main', 20, 95);
      const tex = new THREE.CanvasTexture(canvas);
      mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1.0, 0.55),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
    } else if (type === 'whistle_shockwave') {
      // Expanding Sonic Ring
      mesh = new THREE.Mesh(
        new THREE.TorusGeometry(0.4, 0.06, 8, 24),
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, wireframe: true })
      );
    }

    if (!mesh) return;

    mesh.position.copy(position);
    this.scene.add(mesh);

    this.projectiles.push({
      mesh,
      type,
      direction,
      owner,
      speed: type === 'budget_laser' ? 12 : 7.5,
      life: 2.2,
      damage: owner.data.specialMove.damage,
      radius: 0.55
    });
  }

  // --- Ultimate Move Cinematic Spawners ---

  spawnUltimateVFX(type, position, direction, owner) {
    this.triggerScreenShake(0.65, 1.2);

    // Giant Falling Meteorite Excel Sheet / Server Rack / Termination Letter
    const giantMeshGroup = new THREE.Group();
    giantMeshGroup.position.set(position.x + direction * 2.2, 7.5, 0);

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    if (type === 'excel_ultimate') {
      ctx.fillStyle = '#065f46';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 44px Arial';
      ctx.fillText('TRACKER OF DESTRUCTION', 20, 100);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px Arial';
      ctx.fillText('AI RATING: MAXIMUM', 40, 240);
      ctx.fillText('CRITICAL ESCALATION', 40, 360);
    } else if (type === 'appraisal_ultimate') {
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 48px Arial';
      ctx.fillText('APPRAISAL REVOLUTION', 20, 140);
      ctx.fillText('100% HIKE DEMAND', 40, 280);
      ctx.fillText('NO WEEKEND WORK!', 40, 400);
    } else if (type === 'results_ultimate') {
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 44px Arial';
      ctx.fillText('300% QUARTERLY EXPANSION', 20, 160);
      ctx.fillText('SHAREHOLDER VALUATION', 30, 290);
    } else if (type === 'termination_ultimate') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#dc2626';
      ctx.font = 'bold 46px Arial';
      ctx.fillText('TERMINATION LETTER', 40, 140);
      ctx.font = '32px Arial';
      ctx.fillText('IMMEDIATE RELIEF', 70, 260);
      ctx.fillText('ACCESS CARDS CANCELLED', 30, 380);
    } else if (type === 'release_ultimate') {
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 42px monospace';
      ctx.fillText('FATAL 500 ERROR', 60, 160);
      ctx.fillText('SERVER RACK CRASH', 40, 280);
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 48px Arial';
      ctx.fillText('ENTRY DENIED!', 90, 200);
      ctx.fillText('LATE MARK PENALTY', 40, 320);
    }

    const tex = new THREE.CanvasTexture(canvas);
    const plane = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 4.2, 0.4),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3 })
    );
    giantMeshGroup.add(plane);
    this.scene.add(giantMeshGroup);

    // Animate falling down onto the arena
    const dropAnim = () => {
      let y = giantMeshGroup.position.y;
      const interval = setInterval(() => {
        y -= 0.45;
        giantMeshGroup.position.y = y;
        giantMeshGroup.rotation.z += 0.05;

        if (y <= 1.2) {
          clearInterval(interval);
          this.createHitSparks(giantMeshGroup.position, 0xef4444);
          this.createDustCloud(giantMeshGroup.position);
          this.triggerScreenShake(0.7, 0.8);

          setTimeout(() => {
            this.scene.remove(giantMeshGroup);
          }, 1200);
        }
      }, 16);
    };
    dropAnim();
  }

  // --- Main Update Loop ---

  update(delta, fighters) {
    // 1. Screen Shake Decay
    if (this.shakeDuration > 0) {
      this.shakeDuration -= delta;
      const sx = (Math.random() - 0.5) * this.shakeIntensity;
      const sy = (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.set(
        this.originalCameraPos.x + sx,
        this.originalCameraPos.y + sy,
        this.originalCameraPos.z
      );
    } else {
      this.camera.position.lerp(this.originalCameraPos, 0.1);
    }

    // 2. Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= delta;

      if (p.isGroupDebris) {
        // Group of office sticky notes & paper sheets
        for (let j = 0; j < p.items.length; j++) {
          const item = p.items[j];
          item.mesh.position.addScaledVector(item.vel, delta);
          item.mesh.rotation.x += item.rotVel.x * delta;
          item.mesh.rotation.y += item.rotVel.y * delta;
          item.mesh.rotation.z += item.rotVel.z * delta;
          item.vel.y -= 7.5 * delta; // Gentle gravity
          item.vel.x *= 0.96; // Air resistance
          item.mesh.material.opacity = p.life / p.maxLife;
        }

        if (p.life <= 0) {
          this.scene.remove(p.group);
          p.items.forEach(it => {
            it.mesh.geometry.dispose();
            it.mesh.material.dispose();
          });
          this.particles.splice(i, 1);
        }
      } else {
        const posAttr = p.mesh.geometry.attributes.position;
        const positions = posAttr.array;

        for (let j = 0; j < p.velocities.length; j++) {
          const vel = p.velocities[j];
          positions[j * 3] += vel.x * delta;
          positions[j * 3 + 1] += vel.y * delta;
          positions[j * 3 + 2] += vel.z * delta;
          vel.y -= 9.8 * delta; // Gravity on sparks
        }

        posAttr.needsUpdate = true;
        p.mesh.material.opacity = p.life / p.maxLife;

        if (p.life <= 0) {
          this.scene.remove(p.mesh);
          p.mesh.geometry.dispose();
          p.mesh.material.dispose();
          this.particles.splice(i, 1);
        }
      }
    }

    // 3. Update Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.life -= delta;
      proj.mesh.position.x += proj.direction * proj.speed * delta;
      proj.mesh.rotation.z += proj.direction * 8 * delta;

      // Check collision with opponent
      fighters.forEach(fighter => {
        if (fighter !== proj.owner && !fighter.isDead) {
          const dist = proj.mesh.position.distanceTo(
            fighter.position.clone().add(new THREE.Vector3(0, 1.0, 0))
          );

          if (dist < proj.radius + 0.45) {
            fighter.takeDamage(proj.damage, proj.direction * 3.5, proj.owner);
            this.createHitSparks(proj.mesh.position, 0xf97316);
            this.scene.remove(proj.mesh);
            this.projectiles.splice(i, 1);
          }
        }
      });

      // Expire out of bounds or life
      if (proj.life <= 0 || Math.abs(proj.mesh.position.x) > 7.5) {
        this.scene.remove(proj.mesh);
        this.projectiles.splice(i, 1);
      }
    }
  }
}
