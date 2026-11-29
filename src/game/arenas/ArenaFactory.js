// Detailed 3D Fighting Arenas with Corporate IT Office Themes

import * as THREE from 'three';

export const ARENA_LIST = [
  {
    id: "it_office",
    name: "Indian IT Office",
    subtitle: "The Bay – Cubicle Kalesh Arena",
    description: "Rows of dual-monitor workstations, whiteboards, coffee cooler, and cheering techies."
  },
  {
    id: "manager_cabin",
    name: "Manager's Cabin",
    subtitle: "The Glass Cage – Tracker Headquarters",
    description: "Mahogany executive desk, glass walls, and a giant glowing Excel spreadsheet on the wall."
  },
  {
    id: "cafeteria",
    name: "Corporate Cafeteria",
    subtitle: "Chai & Samosa Hub",
    description: "Food counters, wooden benches, coffee dispenser, and employees filming with phones."
  },
  {
    id: "boardroom",
    name: "The Boardroom",
    subtitle: "The High Table – 300% Growth Arena",
    description: "Polished boardroom table, skyline night view, and exploding quarterly projection displays."
  }
];

export class ArenaFactory {
  static createArena(arenaId) {
    const group = new THREE.Group();
    group.name = `arena_${arenaId}`;

    switch (arenaId) {
      case 'it_office':
        this.buildITOffice(group);
        break;
      case 'manager_cabin':
        this.buildManagerCabin(group);
        break;
      case 'cafeteria':
        this.buildCafeteria(group);
        break;
      case 'boardroom':
        this.buildBoardroom(group);
        break;
      default:
        this.buildITOffice(group);
    }

    return group;
  }

  // --- 1. Indian IT Office ("The Bay") ---
  static buildITOffice(scene) {
    // Floor: Commercial carpet tiles
    const floorGeo = new THREE.PlaneGeometry(24, 16);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Floor fighting boundary line (yellow hazard/tape)
    const lineGeo = new THREE.PlaneGeometry(12, 0.08);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.01, 0);
    scene.add(line);

    // Back Wall
    const wallGeo = new THREE.PlaneGeometry(24, 8);
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 });
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 4, -4);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Glass Conference Room partition on back wall
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.45,
      roughness: 0.1,
      transmission: 0.8
    });
    const glassWall = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), glassMat);
    glassWall.position.set(0, 3.5, -3.9);
    scene.add(glassWall);

    // Conference Room Banner ("Chai Pe Charcha War Room")
    const bannerCanvas = document.createElement('canvas');
    bannerCanvas.width = 512;
    bannerCanvas.height = 128;
    const bCtx = bannerCanvas.getContext('2d');
    bCtx.fillStyle = '#0284c7';
    bCtx.fillRect(0, 0, 512, 128);
    bCtx.fillStyle = '#ffffff';
    bCtx.font = 'bold 36px Arial';
    bCtx.textAlign = 'center';
    bCtx.fillText('CHAI PE CHARCHA ROOM', 256, 75);
    const bannerTex = new THREE.CanvasTexture(bannerCanvas);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.2), new THREE.MeshBasicMaterial({ map: bannerTex }));
    banner.position.set(0, 6.2, -3.88);
    scene.add(banner);

    // Whiteboard with Sprint burndown chart
    const wbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const whiteboard = new THREE.Mesh(new THREE.BoxGeometry(4.5, 2.5, 0.08), wbMat);
    whiteboard.position.set(-6, 3.8, -3.9);
    scene.add(whiteboard);

    // Sprint burndown chart texture
    const wbCanvas = document.createElement('canvas');
    wbCanvas.width = 512;
    wbCanvas.height = 256;
    const wCtx = wbCanvas.getContext('2d');
    wCtx.fillStyle = '#f8fafc';
    wCtx.fillRect(0, 0, 512, 256);
    wCtx.fillStyle = '#0f172a';
    wCtx.font = 'bold 24px Arial';
    wCtx.fillText('SPRINT 42 BURNDOWN: CRITICAL DELAY', 20, 40);
    // Draw chart axes
    wCtx.strokeStyle = '#64748b';
    wCtx.lineWidth = 4;
    wCtx.strokeRect(30, 60, 450, 170);
    // Draw red ascending delay curve!
    wCtx.strokeStyle = '#ef4444';
    wCtx.beginPath();
    wCtx.moveTo(40, 200);
    wCtx.lineTo(200, 160);
    wCtx.lineTo(350, 90);
    wCtx.lineTo(470, 70);
    wCtx.stroke();
    wCtx.fillStyle = '#ef4444';
    wCtx.font = 'bold 20px Arial';
    wCtx.fillText('BUGS RISING! 🔥', 310, 120);
    const wbTexture = new THREE.CanvasTexture(wbCanvas);
    const wbOverlay = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.4), new THREE.MeshBasicMaterial({ map: wbTexture }));
    wbOverlay.position.set(-6, 3.8, -3.85);
    scene.add(wbOverlay);

    // Workstations & Dual Monitors in the background
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 });
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x0284c7 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a });

    [-4.5, -1.8, 1.8, 4.5].forEach((xPos) => {
      // Desk
      const desk = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.9, 1.0), deskMat);
      desk.position.set(xPos, 0.45, -2.6);
      scene.add(desk);

      // Dual Monitors
      [-0.45, 0.45].forEach((mOffset) => {
        const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 8), frameMat);
        stand.position.set(xPos + mOffset, 1.02, -2.5);
        scene.add(stand);

        const monitor = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.45, 0.04), frameMat);
        monitor.position.set(xPos + mOffset, 1.3, -2.5);
        scene.add(monitor);

        const display = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.41), screenMat);
        display.position.set(xPos + mOffset, 1.3, -2.47);
        scene.add(display);
      });

      // Ergonomic Office Chair
      const chairMat = new THREE.MeshStandardMaterial({ color: 0x1e293b });
      const chairSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 12), chairMat);
      chairSeat.position.set(xPos, 0.5, -1.8);
      scene.add(chairSeat);

      const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.06), chairMat);
      chairBack.position.set(xPos, 0.85, -2.05);
      scene.add(chairBack);
    });

    // Water Cooler (Gossip Hub)
    const coolerMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0 });
    const waterCooler = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1.2, 0.6), coolerMat);
    waterCooler.position.set(6.5, 0.6, -3.2);
    scene.add(waterCooler);
    const bottleGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.55, 12);
    const bottleMat = new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 });
    const bottle = new THREE.Mesh(bottleGeo, bottleMat);
    bottle.position.set(6.5, 1.45, -3.2);
    scene.add(bottle);

    // Cheering Office Background Colleagues (Procedural Crowd)
    this.createBackgroundCrowd(scene, [
      { x: -5.5, z: -2.0, color: 0xef4444 },
      { x: -3.2, z: -2.1, color: 0x3b82f6 },
      { x: 3.2, z: -2.1, color: 0x10b981 },
      { x: 5.5, z: -2.0, color: 0x8b5cf6 }
    ]);
  }

  // --- 2. Manager's Cabin ("The Glass Cage") ---
  static buildManagerCabin(scene) {
    // Elegant wooden parquet flooring
    const floorGeo = new THREE.PlaneGeometry(24, 16);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.4 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Back Wall
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 8), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }));
    backWall.position.set(0, 4, -4);
    scene.add(backWall);

    // Giant Wall Screen: Excel Spreadsheet with Red Conditional Formatting!
    const excelCanvas = document.createElement('canvas');
    excelCanvas.width = 1024;
    excelCanvas.height = 512;
    const eCtx = excelCanvas.getContext('2d');
    eCtx.fillStyle = '#0f766e';
    eCtx.fillRect(0, 0, 1024, 60);
    eCtx.fillStyle = '#ffffff';
    eCtx.font = 'bold 30px Arial';
    eCtx.fillText('EXCEL_MASTER_DELIVERY_TRACKER_FINAL_v42.xlsx', 30, 42);

    eCtx.fillStyle = '#ffffff';
    eCtx.fillRect(0, 60, 1024, 452);

    // Draw spreadsheet grid
    eCtx.strokeStyle = '#cbd5e1';
    eCtx.lineWidth = 2;
    for (let r = 0; r < 9; r++) {
      eCtx.beginPath();
      eCtx.moveTo(0, 60 + r * 50);
      eCtx.lineTo(1024, 60 + r * 50);
      eCtx.stroke();
    }
    const cols = [120, 360, 560, 780, 1024];
    cols.forEach(x => {
      eCtx.beginPath();
      eCtx.moveTo(x, 60);
      eCtx.lineTo(x, 512);
      eCtx.stroke();
    });

    // Content rows
    const rows = [
      ["TASK ID", "DESCRIPTION", "OWNER", "STATUS"],
      ["TASK-101", "Fix Production Outage", "Employee", "DELAYED (PIP!)"],
      ["TASK-102", "Weekend Support Shift", "Employee", "MANDATORY"],
      ["TASK-103", "AI Model Migration", "Team Lead", "IN PROGRESS"],
      ["TASK-104", "HR Engagement Rangoli", "HR Queen", "PENDING"],
      ["TASK-105", "Quarterly Appraisal", "CEO", "DENIED (0%)"],
      ["TASK-106", "Gate Attendance Punch", "Security", "FAILED"]
    ];

    rows.forEach((r, idx) => {
      const y = 96 + idx * 50;
      if (idx === 0) {
        eCtx.fillStyle = '#047857';
        eCtx.font = 'bold 22px Arial';
      } else {
        eCtx.fillStyle = r[3].includes('DELAYED') || r[3].includes('DENIED') ? '#dc2626' : '#1e293b';
        eCtx.font = '20px Arial';
      }
      eCtx.fillText(r[0], 20, y);
      eCtx.fillText(r[1], 140, y);
      eCtx.fillText(r[2], 380, y);
      eCtx.fillText(r[3], 580, y);
    });

    const excelTex = new THREE.CanvasTexture(excelCanvas);
    const excelScreen = new THREE.Mesh(new THREE.PlaneGeometry(9, 4.5), new THREE.MeshBasicMaterial({ map: excelTex }));
    excelScreen.position.set(0, 4.3, -3.9);
    scene.add(excelScreen);

    // Large Mahogany Executive Desk
    const deskMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.3 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.0, 1.6), deskMat);
    desk.position.set(0, 0.5, -2.4);
    scene.add(desk);

    // Laptop on Desk
    const laptopMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 });
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.04, 0.6), laptopMat);
    laptopBase.position.set(0, 1.02, -2.3);
    scene.add(laptopBase);
    const laptopLid = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.5, 0.03), laptopMat);
    laptopLid.position.set(0, 1.25, -2.58);
    laptopLid.rotation.x = -0.3;
    scene.add(laptopLid);

    // Executive High-Back Leather Swivel Chair
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.4 });
    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.15), chairMat);
    chairBack.position.set(0, 1.2, -3.2);
    scene.add(chairBack);

    // Potted indoor palm plants
    [-5.5, 5.5].forEach(x => {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.3, 0.7, 12), new THREE.MeshStandardMaterial({ color: 0xffffff }));
      pot.position.set(x, 0.35, -3.2);
      scene.add(pot);
      const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6), new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.6 }));
      plant.position.set(x, 1.0, -3.2);
      scene.add(plant);
    });
  }

  // --- 3. Corporate Cafeteria ("Chai & Samosa Hub") ---
  static buildCafeteria(scene) {
    // Checkerboard cafeteria floor
    const floorGeo = new THREE.PlaneGeometry(24, 16);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Back Wall: Vibrant Food Counter
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(24, 8), new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.8 }));
    backWall.position.set(0, 4, -4);
    scene.add(backWall);

    // Food Counter Canopy
    const canopyCanvas = document.createElement('canvas');
    canopyCanvas.width = 1024;
    canopyCanvas.height = 128;
    const cCtx = canopyCanvas.getContext('2d');
    cCtx.fillStyle = '#b91c1c';
    cCtx.fillRect(0, 0, 1024, 128);
    cCtx.fillStyle = '#fef08a';
    cCtx.font = 'bold 38px Arial';
    cCtx.textAlign = 'center';
    cCtx.fillText('☕ CHAI TAPRI & SAMOSA JUNCTION (UNLIMITED OVERTIME FUEL) 🥟', 512, 75);
    const canopyTex = new THREE.CanvasTexture(canopyCanvas);
    const canopy = new THREE.Mesh(new THREE.PlaneGeometry(14, 1.5), new THREE.MeshBasicMaterial({ map: canopyTex }));
    canopy.position.set(0, 5.5, -3.8);
    scene.add(canopy);

    // Food Counter Desk
    const counterMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.5 });
    const counter = new THREE.Mesh(new THREE.BoxGeometry(12, 1.1, 1.2), counterMat);
    counter.position.set(0, 0.55, -3.0);
    scene.add(counter);

    // Coffee / Tea Dispenser machine
    const coffeeMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.8 });
    const dispenser = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.0, 0.8), coffeeMat);
    dispenser.position.set(-3.5, 1.6, -2.9);
    scene.add(dispenser);

    // Cafeteria Picnic Tables & Benches in background
    [-4.5, 4.5].forEach(x => {
      const table = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.8, 1.2), new THREE.MeshStandardMaterial({ color: 0xa16207 }));
      table.position.set(x, 0.4, -1.8);
      scene.add(table);
    });

    // Excited crowd cheering with chai cups!
    this.createBackgroundCrowd(scene, [
      { x: -5.0, z: -1.6, color: 0x0284c7 },
      { x: -2.0, z: -2.2, color: 0xef4444 },
      { x: 2.0, z: -2.2, color: 0x10b981 },
      { x: 5.0, z: -1.6, color: 0xf59e0b }
    ]);
  }

  // --- 4. The Boardroom ("The High Table") ---
  static buildBoardroom(scene) {
    // Deep polished obsidian marble floor with subtle reflections
    const floorGeo = new THREE.PlaneGeometry(24, 16);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.2, metalness: 0.4 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Back Panoramic Window with Bengaluru/Gurugram IT Skyline at Night
    const skylineCanvas = document.createElement('canvas');
    skylineCanvas.width = 1024;
    skylineCanvas.height = 512;
    const sCtx = skylineCanvas.getContext('2d');
    sCtx.fillStyle = '#050b14';
    sCtx.fillRect(0, 0, 1024, 512);

    // Draw glowing skyscraper silhouettes with lights
    for (let b = 0; b < 24; b++) {
      const bw = 35 + Math.random() * 50;
      const bh = 150 + Math.random() * 320;
      const bx = b * 45;
      sCtx.fillStyle = '#0d1f38';
      sCtx.fillRect(bx, 512 - bh, bw, bh);

      // Windows
      sCtx.fillStyle = Math.random() < 0.5 ? '#facc15' : '#38bdf8';
      for (let wy = 512 - bh + 20; wy < 500; wy += 25) {
        for (let wx = bx + 8; wx < bx + bw - 8; wx += 16) {
          if (Math.random() > 0.4) {
            sCtx.fillRect(wx, wy, 8, 12);
          }
        }
      }
    }
    const skyTex = new THREE.CanvasTexture(skylineCanvas);
    const windowMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 8), new THREE.MeshBasicMaterial({ map: skyTex }));
    windowMesh.position.set(0, 4, -4);
    scene.add(windowMesh);

    // Giant 4K Presentation Screen: 300% Growth Projection!
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 400;
    const pCtx = screenCanvas.getContext('2d');
    pCtx.fillStyle = '#0f172a';
    pCtx.fillRect(0, 0, 1024, 400);

    pCtx.fillStyle = '#facc15';
    pCtx.font = 'bold 32px Arial';
    pCtx.fillText('VISION 2030: TARGETING 300% AGGRESSIVE REVENUE GROWTH 🚀', 30, 60);

    // Bar chart
    const bars = [
      { year: '2023', val: 90, color: '#38bdf8' },
      { year: '2024', val: 140, color: '#38bdf8' },
      { year: '2025', val: 210, color: '#4ade80' },
      { year: '2026', val: 320, color: '#facc15' }
    ];

    bars.forEach((bar, idx) => {
      const bx = 160 + idx * 180;
      const by = 350 - bar.val;
      pCtx.fillStyle = bar.color;
      pCtx.fillRect(bx, by, 90, bar.val);
      pCtx.fillStyle = '#ffffff';
      pCtx.font = 'bold 22px Arial';
      pCtx.fillText(bar.year, bx + 18, 380);
      pCtx.fillText(`$${bar.val}M`, bx + 15, by - 12);
    });

    const presTex = new THREE.CanvasTexture(screenCanvas);
    const presScreen = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.2), new THREE.MeshBasicMaterial({ map: presTex }));
    presScreen.position.set(0, 4.5, -3.85);
    scene.add(presScreen);

    // Grand Walnut & Smoked Glass Boardroom Conference Table
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.2, metalness: 0.5 });
    const boardTable = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.15, 32), tableMat);
    boardTable.scale.set(2.4, 1, 0.8);
    boardTable.position.set(0, 0.8, -2.4);
    scene.add(boardTable);

    // Luxury Swivel CEO Chairs
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x3f1c08, roughness: 0.3 });
    [-2.2, 0, 2.2].forEach(x => {
      const chair = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.4, 0.15), chairMat);
      chair.position.set(x, 1.4, -3.2);
      scene.add(chair);
    });
  }

  // Helper: Background Office Colleagues cheering and recording on phones
  static createBackgroundCrowd(scene, crowdCoords) {
    crowdCoords.forEach(c => {
      const colGroup = new THREE.Group();
      colGroup.position.set(c.x, 0, c.z);

      // Body
      const bodyMat = new THREE.MeshStandardMaterial({ color: c.color });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.8, 8), bodyMat);
      body.position.y = 0.9;
      colGroup.add(body);

      // Head
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), new THREE.MeshStandardMaterial({ color: 0xe8b894 }));
      head.position.y = 1.45;
      colGroup.add(head);

      // Arm holding up phone to record!
      const armMat = new THREE.MeshStandardMaterial({ color: c.color });
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.35, 6), armMat);
      arm.position.set(0.18, 1.2, 0.12);
      arm.rotation.x = -1.2;
      colGroup.add(arm);

      // Smartphone
      const phone = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.02), new THREE.MeshBasicMaterial({ color: 0x0284c7 }));
      phone.position.set(0.18, 1.38, 0.28);
      colGroup.add(phone);

      scene.add(colGroup);
    });
  }
}
