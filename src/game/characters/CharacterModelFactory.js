// Stylized High-Detail 3D Procedural Humanoid Character Rig & Mesh Factory using Three.js

import * as THREE from 'three';

export class CharacterModelFactory {
  static createCharacterMesh(characterId) {
    const group = new THREE.Group();
    group.name = `character_${characterId}`;

    // Common standard materials with stylized lighting
    const skinMat = new THREE.MeshStandardMaterial({
      color: characterId === 'ceo' ? 0xf0cfb5 : characterId === 'guard' ? 0xcc8e60 : 0xe8b894,
      roughness: 0.6,
      metalness: 0.05
    });

    const hairMat = new THREE.MeshStandardMaterial({
      color: characterId === 'ceo' ? 0x4a4a4a : characterId === 'teamlead' ? 0x221a15 : 0x1a1a1a,
      roughness: 0.8
    });

    // 1. Root / Pelvis (Center of gravity)
    const pelvis = new THREE.Group();
    pelvis.position.y = 1.05;
    group.add(pelvis);

    // Hips mesh
    const hipsGeo = new THREE.CylinderGeometry(0.24, 0.22, 0.18, 12);
    const pantsColor = this.getPantsColor(characterId);
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: 0.7 });
    const hipsMesh = new THREE.Mesh(hipsGeo, pantsMat);
    hipsMesh.castShadow = true;
    pelvis.add(hipsMesh);

    // 2. Spine & Torso
    const spine = new THREE.Group();
    spine.position.y = 0.1;
    pelvis.add(spine);

    const shirtColor = this.getShirtColor(characterId);
    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.65 });

    const torsoGeo = new THREE.CylinderGeometry(0.28, 0.24, 0.42, 12);
    const torsoMesh = new THREE.Mesh(torsoGeo, shirtMat);
    torsoMesh.position.y = 0.21;
    torsoMesh.castShadow = true;
    spine.add(torsoMesh);

    // Chest & Shoulders
    const chest = new THREE.Group();
    chest.position.y = 0.42;
    spine.add(chest);

    // 3. Neck & Head
    const neck = new THREE.Group();
    neck.position.y = 0.08;
    chest.add(neck);

    const neckGeo = new THREE.CylinderGeometry(0.09, 0.11, 0.12, 10);
    const neckMesh = new THREE.Mesh(neckGeo, skinMat);
    neckMesh.position.y = 0.06;
    neck.add(neckMesh);

    const head = new THREE.Group();
    head.position.y = 0.14;
    neck.add(head);

    const headGeo = new THREE.SphereGeometry(0.18, 16, 16);
    headGeo.scale(1, 1.15, 1.05);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.castShadow = true;
    head.add(headMesh);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    
    [-0.06, 0.06].forEach((xOffset) => {
      const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), eyeWhiteMat);
      eyeWhite.position.set(xOffset, 0.03, 0.155);
      head.add(eyeWhite);

      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), eyeMat);
      pupil.position.set(xOffset, 0.03, 0.18);
      head.add(pupil);

      // Eyebrows
      const browGeo = new THREE.BoxGeometry(0.06, 0.015, 0.02);
      const brow = new THREE.Mesh(browGeo, hairMat);
      brow.position.set(xOffset, 0.08, 0.165);
      if (characterId === 'manager') brow.rotation.z = xOffset > 0 ? -0.2 : 0.2; // Stressed
      head.add(brow);
    });

    // Nose
    const noseGeo = new THREE.ConeGeometry(0.035, 0.08, 6);
    const noseMesh = new THREE.Mesh(noseGeo, skinMat);
    noseMesh.rotation.x = Math.PI / 2;
    noseMesh.position.set(0, 0, 0.19);
    head.add(noseMesh);

    // 4. Hair & Distinct Accessories
    this.attachCharacterAccessories(characterId, head, chest, spine, shirtMat, pantsMat, skinMat, hairMat);

    // 5. Left Arm
    const leftShoulder = new THREE.Group();
    leftShoulder.position.set(-0.32, 0.0, 0);
    chest.add(leftShoulder);

    const upperArmGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.32, 10);
    upperArmGeo.translate(0, -0.16, 0);
    const leftUpperArmMesh = new THREE.Mesh(upperArmGeo, shirtMat);
    leftUpperArmMesh.castShadow = true;
    leftShoulder.add(leftUpperArmMesh);

    const leftForearm = new THREE.Group();
    leftForearm.position.y = -0.32;
    leftShoulder.add(leftForearm);

    const forearmGeo = new THREE.CylinderGeometry(0.065, 0.055, 0.3, 10);
    forearmGeo.translate(0, -0.15, 0);
    const leftForearmMesh = new THREE.Mesh(forearmGeo, skinMat);
    leftForearmMesh.castShadow = true;
    leftForearm.add(leftForearmMesh);

    const leftHand = new THREE.Group();
    leftHand.position.y = -0.3;
    leftForearm.add(leftHand);

    const fistGeo = new THREE.SphereGeometry(0.065, 8, 8);
    const leftFistMesh = new THREE.Mesh(fistGeo, skinMat);
    leftHand.add(leftFistMesh);

    // 6. Right Arm
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.32, 0.0, 0);
    chest.add(rightShoulder);

    const rightUpperArmMesh = new THREE.Mesh(upperArmGeo, shirtMat);
    rightUpperArmMesh.castShadow = true;
    rightShoulder.add(rightUpperArmMesh);

    const rightForearm = new THREE.Group();
    rightForearm.position.y = -0.32;
    rightShoulder.add(rightForearm);

    const rightForearmMesh = new THREE.Mesh(forearmGeo, skinMat);
    rightForearmMesh.castShadow = true;
    rightForearm.add(rightForearmMesh);

    const rightHand = new THREE.Group();
    rightHand.position.y = -0.3;
    rightForearm.add(rightHand);

    const rightFistMesh = new THREE.Mesh(fistGeo, skinMat);
    rightHand.add(rightFistMesh);

    // 7. Left Leg
    const leftHipJoint = new THREE.Group();
    leftHipJoint.position.set(-0.15, -0.08, 0);
    pelvis.add(leftHipJoint);

    const thighGeo = new THREE.CylinderGeometry(0.1, 0.08, 0.44, 10);
    thighGeo.translate(0, -0.22, 0);
    const leftThighMesh = new THREE.Mesh(thighGeo, pantsMat);
    leftThighMesh.castShadow = true;
    leftHipJoint.add(leftThighMesh);

    const leftKnee = new THREE.Group();
    leftKnee.position.y = -0.44;
    leftHipJoint.add(leftKnee);

    const calfGeo = new THREE.CylinderGeometry(0.08, 0.065, 0.42, 10);
    calfGeo.translate(0, -0.21, 0);
    const leftCalfMesh = new THREE.Mesh(calfGeo, pantsMat);
    leftCalfMesh.castShadow = true;
    leftKnee.add(leftCalfMesh);

    const leftFoot = new THREE.Group();
    leftFoot.position.y = -0.42;
    leftKnee.add(leftFoot);

    const shoeMat = new THREE.MeshStandardMaterial({ color: this.getShoeColor(characterId), roughness: 0.5 });
    const footGeo = new THREE.BoxGeometry(0.12, 0.09, 0.22);
    footGeo.translate(0, -0.045, 0.06);
    const leftFootMesh = new THREE.Mesh(footGeo, shoeMat);
    leftFootMesh.castShadow = true;
    leftFoot.add(leftFootMesh);

    // 8. Right Leg
    const rightHipJoint = new THREE.Group();
    rightHipJoint.position.set(0.15, -0.08, 0);
    pelvis.add(rightHipJoint);

    const rightThighMesh = new THREE.Mesh(thighGeo, pantsMat);
    rightThighMesh.castShadow = true;
    rightHipJoint.add(rightThighMesh);

    const rightKnee = new THREE.Group();
    rightKnee.position.y = -0.44;
    rightHipJoint.add(rightKnee);

    const rightCalfMesh = new THREE.Mesh(calfGeo, pantsMat);
    rightCalfMesh.castShadow = true;
    rightKnee.add(rightCalfMesh);

    const rightFoot = new THREE.Group();
    rightFoot.position.y = -0.42;
    rightKnee.add(rightFoot);

    const rightFootMesh = new THREE.Mesh(footGeo, shoeMat);
    rightFootMesh.castShadow = true;
    rightFoot.add(rightFootMesh);

    // Save bones dictionary on group for skeletal animations
    group.userData.bones = {
      pelvis,
      spine,
      chest,
      neck,
      head,
      leftShoulder,
      leftForearm,
      leftHand,
      rightShoulder,
      rightForearm,
      rightHand,
      leftHipJoint,
      leftKnee,
      leftFoot,
      rightHipJoint,
      rightKnee,
      rightFoot
    };

    return group;
  }

  static getShirtColor(id) {
    switch (id) {
      case 'manager': return 0x2563eb; // Corporate Royal Blue
      case 'employee': return 0x16a34a; // Casual Forest Green Flannel
      case 'ceo': return 0x1e293b; // Executive Navy Suit
      case 'hr': return 0xdb2777; // Vibrant HR Pink/Magenta Blazer
      case 'teamlead': return 0xea580c; // Vibrant Tech Lead Amber Orange
      case 'guard': return 0xca8a04; // Official Khaki Security Uniform
      default: return 0x475569;
    }
  }

  static getPantsColor(id) {
    switch (id) {
      case 'manager': return 0x1e293b; // Formal Dark Slacks
      case 'employee': return 0x1d4ed8; // Classic Blue Denim Jeans
      case 'ceo': return 0x0f172a; // Tailored Suit Trousers
      case 'hr': return 0x18181b; // Formal Black Pencil Trousers
      case 'teamlead': return 0x334155; // Slate Casual Chinos
      case 'guard': return 0x854d0e; // Khaki Security Pants
      default: return 0x1e293b;
    }
  }

  static getShoeColor(id) {
    switch (id) {
      case 'manager': return 0x0a0a0a; // Polished black leather
      case 'employee': return 0xffffff; // White sneakers
      case 'ceo': return 0x3b1e08; // Handcrafted brown leather
      case 'hr': return 0x111111; // Black corporate heels
      case 'teamlead': return 0xd97706; // Mustard street sneakers
      case 'guard': return 0x000000; // Heavy duty black boots
      default: return 0x222222;
    }
  }

  static attachCharacterAccessories(characterId, head, chest, spine, shirtMat, pantsMat, skinMat, hairMat) {
    // 1. Hair styling
    if (characterId === 'hr') {
      // Elegant female bun
      const hairBun = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), hairMat);
      hairBun.position.set(0, 0.12, -0.14);
      head.add(hairBun);

      const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), hairMat);
      hairTop.position.set(0, 0.05, 0);
      hairTop.scale.set(1.05, 1.05, 1.08);
      head.add(hairTop);
    } else if (characterId === 'guard') {
      // Security Officer Peak Cap
      const capMat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.6 });
      const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.12, 16), capMat);
      capCrown.position.set(0, 0.18, 0.02);
      capCrown.rotation.x = 0.1;
      head.add(capCrown);

      const visorMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.2 });
      const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.02, 16, 1, false, 0, Math.PI), visorMat);
      visor.position.set(0, 0.14, 0.12);
      visor.rotation.x = 0.35;
      head.add(visor);

      // Silver Police Badge
      const badgeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.8, roughness: 0.2 });
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.02), badgeMat);
      badge.position.set(0, 0.19, 0.22);
      head.add(badge);
    } else if (characterId === 'employee') {
      // Messy casual spike hair
      const messyHair = new THREE.Mesh(new THREE.DodecahedronGeometry(0.21, 1), hairMat);
      messyHair.position.set(0, 0.08, -0.02);
      messyHair.scale.set(1, 1.15, 1.1);
      head.add(messyHair);
    } else {
      // Standard professional / CEO combed back hair
      const hairGeo = new THREE.SphereGeometry(0.2, 14, 14);
      const hairMesh = new THREE.Mesh(hairGeo, hairMat);
      hairMesh.position.set(0, 0.07, -0.03);
      head.add(hairMesh);
    }

    // 2. Spectacles (Manager & HR)
    if (characterId === 'manager' || characterId === 'hr') {
      const frameMat = new THREE.MeshStandardMaterial({
        color: characterId === 'manager' ? 0x111111 : 0xd97706,
        roughness: 0.3,
        metalness: 0.6
      });
      [-0.06, 0.06].forEach((xOffset) => {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.008, 8, 16), frameMat);
        rim.position.set(xOffset, 0.03, 0.185);
        head.add(rim);
      });
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.008, 0.01), frameMat);
      bridge.position.set(0, 0.03, 0.185);
      head.add(bridge);
    }

    // 3. ID Card Lanyard around neck
    const lanyardMat = new THREE.MeshStandardMaterial({
      color: characterId === 'manager' ? 0x3b82f6 : characterId === 'guard' ? 0xef4444 : 0x10b981
    });
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.015, 8, 16), lanyardMat);
    strap.position.set(0, 0.02, 0.06);
    strap.rotation.x = Math.PI / 3;
    chest.add(strap);

    const badgeCard = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.11, 0.01), new THREE.MeshStandardMaterial({ color: 0xffffff }));
    badgeCard.position.set(0, -0.16, 0.22);
    chest.add(badgeCard);

    // 4. Character Specific Props
    if (characterId === 'manager') {
      // Laptop bag slung over shoulder
      const bagMat = new THREE.MeshStandardMaterial({ color: 0x3f2314, roughness: 0.6 });
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.32), bagMat);
      bag.position.set(-0.28, -0.12, 0.08);
      chest.add(bag);
    } else if (characterId === 'employee') {
      // Coffee Mug ("Chai Mug") attached to left hand or spine
      const mugMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.038, 0.09, 12), mugMat);
      mug.position.set(0, -0.06, 0.07);
      // Attach to left hand bone later or chest
      chest.add(mug);
      mug.position.set(-0.35, -0.22, 0.1);

      // Backpack
      const backpackMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.8 });
      const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.38, 0.15), backpackMat);
      backpack.position.set(0, 0.0, -0.2);
      chest.add(backpack);
    } else if (characterId === 'ceo') {
      // Gold wristwatch
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 });
      const watch = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 12), goldMat);
      watch.position.set(0.34, -0.15, 0);
      chest.add(watch);

      // Silk red tie
      const tieMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.4 });
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.02), tieMat);
      tie.position.set(0, -0.1, 0.22);
      chest.add(tie);
    } else if (characterId === 'hr') {
      // Clipboard with policy paper
      const boardMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.7 });
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.02), boardMat);
      board.position.set(-0.32, -0.08, 0.12);
      board.rotation.z = 0.2;
      chest.add(board);
      const paper = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.22, 0.01), new THREE.MeshBasicMaterial({ color: 0xfafafa }));
      paper.position.set(-0.32, -0.08, 0.135);
      paper.rotation.z = 0.2;
      chest.add(paper);
    } else if (characterId === 'teamlead') {
      // Over-ear DJ/developer headphones resting around neck
      const hpMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.5, roughness: 0.3 });
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.02, 8, 16, Math.PI), hpMat);
      band.position.set(0, 0.06, 0);
      band.rotation.x = Math.PI / 2;
      chest.add(band);
      [-0.14, 0.14].forEach((xOffset) => {
        const can = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), hpMat);
        can.position.set(xOffset, 0.06, 0);
        can.rotation.z = Math.PI / 2;
        chest.add(can);
      });
    } else if (characterId === 'guard') {
      // Security Whistle on chest
      const silverMat = new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: 0.9, roughness: 0.2 });
      const whistle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.05, 8), silverMat);
      whistle.position.set(0.08, -0.08, 0.22);
      whistle.rotation.z = 0.5;
      chest.add(whistle);
    }
  }
}
