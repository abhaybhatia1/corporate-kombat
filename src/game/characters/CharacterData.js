// Character Definitions & Move Specifications

export const CHARACTERS = {
  manager: {
    id: "manager",
    name: "The Manager",
    title: "The Tracker King",
    tagline: "EOD Tak Chahiye Mujhe! No Excuses!",
    department: "Delivery Management",
    avatarColor: "#0284c7",
    themeColor: "#38bdf8",
    stats: {
      health: 1000,
      attackPower: 1.05,
      defense: 1.0,
      speed: 0.95
    },
    specialMove: {
      name: "Tracker Throw",
      description: "Hurls a glowing holographic Excel spreadsheet with #REF! errors that explodes on contact.",
      damage: 140,
      cost: 30,
      projectileType: "excel_tracker"
    },
    ultimateMove: {
      name: "TRACKER OF DESTRUCTION",
      description: "Summons a gargantuan 3D Excel Spreadsheet from the sky, crushing the opponent with red conditional formatting!",
      damage: 360,
      cost: 100,
      projectileType: "excel_ultimate"
    },
    moves: [
      { name: "Quick Status Jab", input: "Light Punch", damage: 30 },
      { name: "Deadline Punch", input: "Heavy Punch", damage: 65 },
      { name: "PIP Kick", input: "Kick", damage: 45 },
      { name: "Screen Share Slam", input: "Grab", damage: 95 },
      { name: "Standup Uppercut", input: "Crouch + Heavy", damage: 75 }
    ],
    signatureQuote: "AI! AI! AI! Dekho AI ka jalwa! Tracker bano!"
  },

  employee: {
    id: "employee",
    name: "The Employee",
    title: "The Salary Warrior",
    tagline: "Do Saal Se Increment Pending Hai!",
    department: "Software Engineering",
    avatarColor: "#10b981",
    themeColor: "#34d399",
    stats: {
      health: 950,
      attackPower: 1.0,
      defense: 0.95,
      speed: 1.15
    },
    specialMove: {
      name: "Resignation Attack",
      description: "Throws a flurry of official paper resignation letters marked 'I QUIT' that slice through defenses.",
      damage: 135,
      cost: 30,
      projectileType: "resignation_letter"
    },
    ultimateMove: {
      name: "APPRAISAL REVOLUTION",
      description: "Unleashes hot coffee steam, triple salary slip barrage, and a stampede of notice period letters!",
      damage: 370,
      cost: 100,
      projectileType: "appraisal_ultimate"
    },
    moves: [
      { name: "Chai Jab", input: "Light Punch", damage: 28 },
      { name: "Salary Slip Punch", input: "Heavy Punch", damage: 60 },
      { name: "Weekend Kick", input: "Kick", damage: 50 },
      { name: "Notice Period Toss", input: "Grab", damage: 90 },
      { name: "Sick Leave Evade", input: "Block/Dodge", damage: 0 }
    ],
    signatureQuote: "Salary badha do meri!"
  },

  ceo: {
    id: "ceo",
    name: "The CEO",
    title: "The Corporate Emperor",
    tagline: "We Are Like A Family... Now Optimize!",
    department: "Executive Suite",
    avatarColor: "#eab308",
    themeColor: "#facc15",
    stats: {
      health: 1100,
      attackPower: 1.2,
      defense: 1.1,
      speed: 0.85
    },
    specialMove: {
      name: "Budget Cut",
      description: "Fires an intense golden laser beam from luxury wristwatch that drains opponent energy and chips health.",
      damage: 155,
      cost: 35,
      projectileType: "budget_laser"
    },
    ultimateMove: {
      name: "QUARTERLY RESULTS",
      description: "Screen darkens as exploding 3D financial charts and a giant green Q4 growth bull trample the arena!",
      damage: 390,
      cost: 100,
      projectileType: "results_ultimate"
    },
    moves: [
      { name: "Vision Strike", input: "Light Punch", damage: 35 },
      { name: "Town Hall Slam", input: "Heavy Punch", damage: 75 },
      { name: "Layoff Wave", input: "Kick", damage: 55 },
      { name: "M&A Power Toss", input: "Grab", damage: 105 },
      { name: "Synergy Uppercut", input: "Crouch + Heavy", damage: 85 }
    ],
    signatureQuote: "Tracker kyun nahi banaya ab tak? Tracker banao!"
  },

  hr: {
    id: "hr",
    name: "The HR",
    title: "The Policy Queen",
    tagline: "As Per Company Policy, Let's Take This Offline.",
    department: "Human Resources",
    avatarColor: "#ec4899",
    themeColor: "#f472b6",
    stats: {
      health: 980,
      attackPower: 0.95,
      defense: 1.05,
      speed: 1.1
    },
    specialMove: {
      name: "Mandatory Training",
      description: "Hurls an unskippable POSH Compliance video hologram that temporarily stuns and deals psychic damage.",
      damage: 130,
      cost: 30,
      projectileType: "training_popup"
    },
    ultimateMove: {
      name: "TERMINATION LETTER",
      description: "Descends an enormous wax-sealed official Termination Letter with stamp 'IMMEDIATE RELIEF' creating shockwaves!",
      damage: 365,
      cost: 100,
      projectileType: "termination_ultimate"
    },
    moves: [
      { name: "Handbook Slap", input: "Light Punch", damage: 28 },
      { name: "Performance Review", input: "Heavy Punch", damage: 62 },
      { name: "Notice Period Kick", input: "Kick", damage: 48 },
      { name: "Exit Interview Slam", input: "Grab", damage: 92 },
      { name: "Compliance Firewall", input: "Block", damage: 0 }
    ],
    signatureQuote: "Congratulations! Aapko ek aur mandatory training assign hui hai!"
  },

  teamlead: {
    id: "teamlead",
    name: "The Team Lead",
    title: "The Deadline Machine",
    tagline: "Bas Ek Baar Production Deploy Ho Jaaye!",
    department: "Fullstack Architecture",
    avatarColor: "#f97316",
    themeColor: "#fb923c",
    stats: {
      health: 1000,
      attackPower: 1.1,
      defense: 0.9,
      speed: 1.2
    },
    specialMove: {
      name: "Merge Conflict Attack",
      description: "Shoots colliding Git symbols '<<<<<<< HEAD' that trigger a violent compile-time explosion.",
      damage: 145,
      cost: 30,
      projectileType: "git_conflict"
    },
    ultimateMove: {
      name: "FRIDAY PRODUCTION RELEASE",
      description: "Fatal 500 Server Error siren wails as an entire smoking rack of production servers crashes down!",
      damage: 380,
      cost: 100,
      projectileType: "release_ultimate"
    },
    moves: [
      { name: "Git Commit Jab", input: "Light Punch", damage: 32 },
      { name: "Code Review Punch", input: "Heavy Punch", damage: 68 },
      { name: "Bug Fix Kick", input: "Kick", damage: 52 },
      { name: "Hotfix Toss", input: "Grab", damage: 96 },
      { name: "Stack Overflow Uppercut", input: "Crouch + Heavy", damage: 78 }
    ],
    signatureQuote: "PR merge karo, phir baat karte hain!"
  },

  guard: {
    id: "guard",
    name: "The Security Guard",
    title: "The Gatekeeper",
    tagline: "Late Entry Allowed Nahi Hai! ID Card Kahan Hai?!",
    department: "Campus Security & Biometrics",
    avatarColor: "#64748b",
    themeColor: "#94a3b8",
    stats: {
      health: 1150,
      attackPower: 1.15,
      defense: 1.2,
      speed: 0.8
    },
    specialMove: {
      name: "Attendance Whistle",
      description: "Blows a piercing sonic security whistle that creates concentric shockwaves and staggers opponents.",
      damage: 135,
      cost: 30,
      projectileType: "whistle_shockwave"
    },
    ultimateMove: {
      name: "ENTRY DENIED",
      description: "Slams down a massive red-and-white boom barrier security gate and stamps the opponent with giant red 'LATE MARK'!",
      damage: 385,
      cost: 100,
      projectileType: "gate_ultimate"
    },
    moves: [
      { name: "Biometric Tap", input: "Light Punch", damage: 32 },
      { name: "Gate Slam", input: "Heavy Punch", damage: 72 },
      { name: "Late Entry Kick", input: "Kick", damage: 54 },
      { name: "No Visitor Pass Toss", input: "Grab", damage: 102 },
      { name: "Turnstile Shield", input: "Block", damage: 0 }
    ],
    signatureQuote: "Kal se office aane ki zaroorat nahi hai!"
  }
};
