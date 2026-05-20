(() => {
  "use strict";

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const scoreValue = document.getElementById("scoreValue");
  const loopValue = document.getElementById("loopValue");
  const bestValue = document.getElementById("bestValue");
  const soundButton = document.getElementById("soundButton");
  const cosmeticButton = document.getElementById("cosmeticButton");
  const ruleDock = document.getElementById("ruleDock");
  const missionDock = document.getElementById("missionDock");
  const leagueDock = document.getElementById("leagueDock");
  const toast = document.getElementById("toast");
  const shareCanvas = document.getElementById("shareCanvas");
  const panel = document.getElementById("panel");
  const panelTitle = document.getElementById("panelTitle");
  const panelCopy = document.getElementById("panelCopy");
  const dailyLabel = document.getElementById("dailyLabel");
  const resultGrid = document.getElementById("resultGrid");
  const resultScore = document.getElementById("resultScore");
  const resultLoop = document.getElementById("resultLoop");
  const resultGems = document.getElementById("resultGems");
  const resultRule = document.getElementById("resultRule");
  const resultBadges = document.getElementById("resultBadges");
  const challengeCode = document.getElementById("challengeCode");
  const primaryButton = document.getElementById("primaryButton");
  const shareButton = document.getElementById("shareButton");
  const cardButton = document.getElementById("cardButton");

  const TAU = Math.PI * 2;
  const BASE_PLAYER_ANGLE = 0.055;
  const dailySeed = getDailySeed();
  const bestKey = `loop-rush:daily-best:${dailySeed}`;
  const soundKey = "loop-rush:sfx-enabled";
  const ghostKey = `loop-rush:ghost:${dailySeed}`;
  const unlockKey = "loop-rush:unlocks";
  const selectedCosmeticKey = "loop-rush:selected-cosmetic";
  const leagueKey = "loop-rush:league";
  const streakKey = "loop-rush:streak";
  const seasonKey = "loop-rush:season";
  const difficultyKey = "loop-rush:difficulty";

  const ruleBook = [
    { id: "pulse", label: "Pulse Gates", color: "#f6c453" },
    { id: "thin", label: "Missing Steps", color: "#ff6b57" },
    { id: "heavy", label: "Heavy Air", color: "#a7d96c" },
    { id: "echo", label: "Echo Run", color: "#8e7dff" },
    { id: "reverse", label: "Snap Turn", color: "#35d0ba" },
    { id: "low", label: "Low Ceiling", color: "#ff8a5c" },
    { id: "rush", label: "Rush Wave", color: "#4cc9ff" },
    { id: "tiny", label: "Tiny Core", color: "#c1ff72" },
    { id: "flicker", label: "Flicker Track", color: "#f4f1df" },
    { id: "fever", label: "Gem Fever", color: "#ffd166" },
    { id: "drift", label: "Drift Spikes", color: "#ff5f9e" },
    { id: "moon", label: "Moon Jump", color: "#b8b5ff" },
  ];

  const colors = {
    bg: "#151713",
    bgDeep: "#0e100d",
    bgWarm: "#22251b",
    track: "#f4f1df",
    trackDim: "rgba(244, 241, 223, 0.16)",
    ink: "#f4f1df",
    mint: "#35d0ba",
    coral: "#ff6b57",
    amber: "#f6c453",
    violet: "#8e7dff",
    sky: "#4cc9ff",
    grass: "#a7d96c",
    shadow: "rgba(0, 0, 0, 0.28)",
  };

  const themes = [
    {
      id: "arcade",
      label: "Retro Arcade",
      bg: "#151713",
      deep: "#0e100d",
      center: "#24281f",
      grid: "rgba(53, 208, 186, 0.07)",
      track: "#f4f1df",
      accent: "#35d0ba",
    },
    {
      id: "city",
      label: "Neon City",
      bg: "#10151a",
      deep: "#07090d",
      center: "#16242a",
      grid: "rgba(76, 201, 255, 0.08)",
      track: "#e7f8ff",
      accent: "#4cc9ff",
    },
    {
      id: "crystal",
      label: "Crystal Ring",
      bg: "#17161f",
      deep: "#0b0a12",
      center: "#222038",
      grid: "rgba(184, 181, 255, 0.09)",
      track: "#f1efff",
      accent: "#b8b5ff",
    },
    {
      id: "signal",
      label: "Glitch Signal",
      bg: "#191617",
      deep: "#0e0b0c",
      center: "#261c1c",
      grid: "rgba(255, 107, 87, 0.08)",
      track: "#fff4dd",
      accent: "#ff6b57",
    },
    {
      id: "orbit",
      label: "Orbit Station",
      bg: "#121916",
      deep: "#070d0b",
      center: "#1c2a25",
      grid: "rgba(167, 217, 108, 0.08)",
      track: "#f4f1df",
      accent: "#a7d96c",
    },
  ];

  const cosmetics = [
    { id: "core", label: "Core", unlockAt: 0, shape: "diamond", color: "#35d0ba", trail: "#f6c453" },
    { id: "comet", label: "Comet", unlockAt: 650, shape: "comet", color: "#4cc9ff", trail: "#ff6b57" },
    { id: "crystal", label: "Crystal", unlockAt: 1400, shape: "hex", color: "#b8b5ff", trail: "#35d0ba" },
    { id: "ember", label: "Ember", unlockAt: 2300, shape: "kite", color: "#ff8a5c", trail: "#ffd166" },
    { id: "void", label: "Void", unlockAt: 3600, shape: "ring", color: "#f4f1df", trail: "#8e7dff" },
  ];

  const missionTemplates = [
    { id: "score", label: "Score {target}", metric: "score", targets: [500, 900, 1300, 1700] },
    { id: "gems", label: "Collect {target} gems", metric: "gems", targets: [3, 5, 7, 9] },
    { id: "loops", label: "Reach loop {target}", metric: "loop", targets: [1, 2, 3, 4] },
    { id: "near", label: "Make {target} near misses", metric: "nearMisses", targets: [1, 2, 3, 4] },
    { id: "risk", label: "Grab {target} gold gems", metric: "riskGems", targets: [1, 2, 3, 4] },
    { id: "perfect", label: "Perfect {target} loops", metric: "perfectLoops", targets: [1, 2, 3, 4] },
  ];

  const leagues = [
    { id: "bronze", label: "Bronze", promoteAt: 700 },
    { id: "silver", label: "Silver", promoteAt: 1300 },
    { id: "gold", label: "Gold", promoteAt: 2100 },
    { id: "diamond", label: "Diamond", promoteAt: 3400 },
  ];

  const badgeBook = [
    { id: "near", label: "Near Miss Master", test: () => state.nearMisses >= 3 },
    { id: "gold", label: "Gold Hunter", test: () => state.riskGems >= 2 },
    { id: "perfect", label: "Perfect Loop", test: () => state.perfectLoops >= 1 },
    { id: "boss", label: "Boss Breaker", test: () => state.bossLoopsCleared >= 1 },
    { id: "noturn", label: "No Turn Run", test: () => state.turns === 0 && state.loop >= 1 },
    { id: "streak", label: "Streak Keeper", test: () => state.streak.count >= 3 },
  ];

  const powerUpBook = [
    { type: "shield", label: "Shield", color: "#4cc9ff" },
    { type: "magnet", label: "Magnet", color: "#f6c453" },
    { type: "slow", label: "Slow Ring", color: "#8e7dff" },
    { type: "split", label: "Split x2", color: "#ff5f9e" },
  ];

  const seasonItems = [
    { id: "season-spark", label: "Spark Trail", unlockAt: 700 },
    { id: "season-orbit", label: "Orbit Core", unlockAt: 1500 },
    { id: "season-prism", label: "Prism Burst", unlockAt: 2600 },
    { id: "season-crown", label: "League Crown", unlockAt: 3800 },
  ];

  const audio = {
    context: null,
    enabled: localStorage.getItem(soundKey) !== "off",
    music: null,
  };

  const view = {
    width: 1,
    height: 1,
    dpr: 1,
    cx: 0,
    cy: 0,
    radius: 180,
    trackWidth: 30,
  };

  const state = {
    mode: "ready",
    time: 0,
    runTime: 0,
    angle: 0,
    distance: 0,
    direction: 1,
    jump: 0,
    jumpVelocity: 0,
    holding: false,
    loop: 0,
    score: 0,
    best: Number(localStorage.getItem(bestKey) || 0),
    gems: 0,
    riskGems: 0,
    nearMisses: 0,
    turns: 0,
    bossLoopsCleared: 0,
    combo: 0,
    perfectLoops: 0,
    missionRun: createMissionRun(),
    unlocked: loadUnlocks(),
    selectedCosmetic: loadSelectedCosmetic(),
    ghostReplay: loadGhostReplay(),
    deathReplay: [],
    recording: [],
    deathBuffer: [],
    recordTimer: 0,
    deathCamTime: 0,
    slowMo: 0,
    shield: false,
    magnetTimer: 0,
    slowRingTimer: 0,
    splitBonusTimer: 0,
    tutorialStep: 0,
    tutorialTimer: 0,
    toastText: "",
    toastTimer: 0,
    unlockedToast: "",
    currentTheme: themes[0],
    league: loadLeague(),
    streak: updateStreak(),
    season: loadSeason(),
    difficulty: loadDifficulty(),
    badges: [],
    challengeCode: "",
    rules: getRules(0),
    obstacles: [],
    particles: [],
    ripples: [],
    trail: [],
    lastTapAt: 0,
    grace: 0,
    flashText: "",
    flashTimer: 0,
    shake: 0,
    deathReason: "",
    deathRule: "",
    newBest: false,
    lastRules: [],
  };

  function safeJson(value, fallback) {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadLeague() {
    const saved = safeJson(localStorage.getItem(leagueKey), null);
    if (saved && leagues.some((league) => league.id === saved.id)) {
      return saved;
    }
    return { id: "bronze", points: 0, rank: 100 };
  }

  function currentLeague() {
    return leagues.find((league) => league.id === state.league.id) || leagues[0];
  }

  function updateLeague() {
    const score = state.best;
    let tier = leagues[0];
    leagues.forEach((league) => {
      if (score >= league.promoteAt) {
        tier = league;
      }
    });

    const nextTier = leagues[leagues.indexOf(tier) + 1] || tier;
    const range = Math.max(1, nextTier.promoteAt - tier.promoteAt);
    const progress = clamp((score - tier.promoteAt) / range, 0, 1);
    state.league = {
      id: tier.id,
      points: score,
      rank: Math.max(1, Math.round(100 - progress * 89 - state.streak.count * 1.5)),
    };
    localStorage.setItem(leagueKey, JSON.stringify(state.league));
  }

  function updateStreak() {
    const saved = safeJson(localStorage.getItem(streakKey), { last: "", count: 0 });
    const today = `${dailySeed.slice(0, 4)}-${dailySeed.slice(4, 6)}-${dailySeed.slice(6, 8)}`;
    if (saved.last === today) {
      return saved;
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
    const next = {
      last: today,
      count: saved.last === y ? saved.count + 1 : 1,
    };
    localStorage.setItem(streakKey, JSON.stringify(next));
    return next;
  }

  function loadSeason() {
    const week = getSeasonWeek();
    const saved = safeJson(localStorage.getItem(seasonKey), null);
    if (saved && saved.week === week && Array.isArray(saved.unlocked)) {
      return saved;
    }
    const fresh = { week, unlocked: [] };
    localStorage.setItem(seasonKey, JSON.stringify(fresh));
    return fresh;
  }

  function getSeasonWeek() {
    const start = new Date(`${dailySeed.slice(0, 4)}-${dailySeed.slice(4, 6)}-${dailySeed.slice(6, 8)}T00:00:00`);
    const yearStart = new Date(start.getFullYear(), 0, 1);
    const day = Math.floor((start - yearStart) / 86400000) + 1;
    return `${start.getFullYear()}-W${Math.ceil(day / 7)}`;
  }

  function updateSeason() {
    let changed = false;
    seasonItems.forEach((item) => {
      if (!state.season.unlocked.includes(item.id) && state.best >= item.unlockAt) {
        state.season.unlocked.push(item.id);
        showToast(`${item.label} collected`);
        changed = true;
      }
    });
    if (changed) {
      localStorage.setItem(seasonKey, JSON.stringify(state.season));
    }
  }

  function loadDifficulty() {
    return safeJson(localStorage.getItem(difficultyKey), {
      attempts: 0,
      earlyDeaths: 0,
      longRuns: 0,
      scale: 1,
    });
  }

  function saveDifficulty() {
    localStorage.setItem(difficultyKey, JSON.stringify(state.difficulty));
  }

  function updateDifficultyAfterRun() {
    state.difficulty.attempts += 1;
    if (state.runTime < 7 || state.score < 450) {
      state.difficulty.earlyDeaths += 1;
    }
    if (state.loop >= 3 || state.score > 1500) {
      state.difficulty.longRuns += 1;
    }
    const pressure = state.difficulty.longRuns - state.difficulty.earlyDeaths;
    state.difficulty.scale = clamp(1 + pressure * 0.035, 0.82, 1.18);
    saveDifficulty();
  }

  function challengeLabel() {
    return `LR-${dailySeed.slice(4)}-${hashString(`${dailySeed}:challenge`).toString(36).slice(0, 4).toUpperCase()}`;
  }

  function isPowerUp(type) {
    return powerUpBook.some((item) => item.type === type);
  }

  function loadUnlocks() {
    const saved = safeJson(localStorage.getItem(unlockKey), ["core"]);
    const unlocked = new Set(Array.isArray(saved) ? saved : ["core"]);
    unlocked.add("core");
    return unlocked;
  }

  function saveUnlocks() {
    localStorage.setItem(unlockKey, JSON.stringify([...state.unlocked]));
  }

  function loadSelectedCosmetic() {
    const saved = localStorage.getItem(selectedCosmeticKey) || "core";
    return cosmetics.some((item) => item.id === saved) ? saved : "core";
  }

  function currentCosmetic() {
    if (!state.unlocked.has(state.selectedCosmetic)) {
      state.selectedCosmetic = "core";
    }
    return cosmetics.find((item) => item.id === state.selectedCosmetic) || cosmetics[0];
  }

  function cycleCosmetic() {
    const available = cosmetics.filter((item) => state.unlocked.has(item.id));
    const currentIndex = Math.max(0, available.findIndex((item) => item.id === state.selectedCosmetic));
    const next = available[(currentIndex + 1) % available.length] || cosmetics[0];
    state.selectedCosmetic = next.id;
    localStorage.setItem(selectedCosmeticKey, next.id);
    showToast(`${next.label} equipped`);
    syncCosmeticButton();
  }

  function syncCosmeticButton() {
    cosmeticButton.textContent = currentCosmetic().label;
  }

  function createMissionRun() {
    const random = mulberry32(hashString(`${dailySeed}:missions`));
    const pool = [...missionTemplates];
    const missions = [];

    while (missions.length < 3 && pool.length) {
      const index = Math.floor(random() * pool.length);
      const template = pool.splice(index, 1)[0];
      const target = template.targets[Math.floor(random() * template.targets.length)];
      missions.push({
        id: `${template.id}-${target}`,
        label: template.label.replace("{target}", target),
        metric: template.metric,
        target,
        done: false,
      });
    }

    return missions;
  }

  function missionValue(metric) {
    if (metric === "score") return state.score;
    if (metric === "gems") return state.gems;
    if (metric === "loop") return state.loop;
    if (metric === "nearMisses") return state.nearMisses;
    if (metric === "riskGems") return state.riskGems;
    if (metric === "perfectLoops") return state.perfectLoops;
    return 0;
  }

  function syncMissions() {
    missionDock.innerHTML = "";

    const title = document.createElement("p");
    title.className = "mission-title";
    title.textContent = "Daily Missions";
    missionDock.append(title);

    state.missionRun.forEach((mission) => {
      const value = Math.min(missionValue(mission.metric), mission.target);
      const row = document.createElement("div");
      row.className = `mission-item${mission.done ? " is-done" : ""}`;

      const label = document.createElement("span");
      label.textContent = mission.label;
      const progress = document.createElement("strong");
      progress.textContent = `${value}/${mission.target}`;

      row.append(label, progress);
      missionDock.append(row);
    });
  }

  function syncLeagueDock() {
    leagueDock.innerHTML = "";
    const title = document.createElement("p");
    title.className = "mission-title";
    title.textContent = "Daily League";
    leagueDock.append(title);

    const rows = [
      ["League", currentLeague().label],
      ["Rank", `#${state.league.rank}`],
      ["Streak", `${state.streak.count} day`],
      ["Season", `${state.season.unlocked.length}/${seasonItems.length}`],
    ];

    rows.forEach(([labelText, valueText]) => {
      const row = document.createElement("div");
      row.className = "league-row";
      const label = document.createElement("span");
      label.textContent = labelText;
      const value = document.createElement("strong");
      value.textContent = valueText;
      row.append(label, value);
      leagueDock.append(row);
    });
  }

  function evaluateBadges() {
    state.badges = badgeBook.filter((badge) => badge.test()).map((badge) => badge.label);
    if (state.badges.length === 0 && state.score > 0) {
      state.badges = ["Loop Runner"];
    }
  }

  function syncBadges() {
    resultBadges.innerHTML = "";
    state.badges.forEach((badge) => {
      const chip = document.createElement("span");
      chip.textContent = badge;
      resultBadges.append(chip);
    });
    resultBadges.hidden = state.mode !== "over" || state.badges.length === 0;
  }

  function updateMissions() {
    let changed = false;
    state.missionRun.forEach((mission) => {
      if (!mission.done && missionValue(mission.metric) >= mission.target) {
        mission.done = true;
        state.combo += 2;
        showToast(`Mission done: ${mission.label}`);
        playSound("perfect");
        changed = true;
      }
    });
    if (changed) {
      syncMissions();
    }
  }

  function loadGhostReplay() {
    const replay = safeJson(localStorage.getItem(ghostKey), null);
    if (!replay || !Array.isArray(replay.samples)) {
      return null;
    }
    return replay;
  }

  function saveGhostReplay() {
    if (!state.recording.length) {
      return;
    }

    const replay = {
      score: state.score,
      loop: state.loop,
      samples: state.recording.slice(0, 520),
    };
    localStorage.setItem(ghostKey, JSON.stringify(replay));
    state.ghostReplay = replay;
  }

  function sampleGhost(time) {
    if (!state.ghostReplay || !state.ghostReplay.samples.length) {
      return null;
    }

    const samples = state.ghostReplay.samples;
    for (let i = 1; i < samples.length; i += 1) {
      if (samples[i].t >= time) {
        const prev = samples[i - 1];
        const next = samples[i];
        const span = Math.max(0.001, next.t - prev.t);
        const mix = clamp((time - prev.t) / span, 0, 1);
        return {
          a: prev.a + Math.atan2(Math.sin(next.a - prev.a), Math.cos(next.a - prev.a)) * mix,
          j: prev.j + (next.j - prev.j) * mix,
        };
      }
    }

    return samples[samples.length - 1];
  }

  function recordGhost(dt) {
    state.recordTimer += dt;
    if (state.recordTimer < 0.085) {
      return;
    }
    state.recordTimer = 0;
    state.recording.push({
      t: Number(state.runTime.toFixed(2)),
      a: Number(state.angle.toFixed(4)),
      j: Number(state.jump.toFixed(3)),
    });
    if (state.recording.length > 540) {
      state.recording.shift();
    }
  }

  function recordDeathBuffer() {
    state.deathBuffer.push({
      t: Number(state.runTime.toFixed(2)),
      a: Number(state.angle.toFixed(4)),
      j: Number(state.jump.toFixed(3)),
      color: activeAccent(),
    });
    while (state.deathBuffer.length > 0 && state.runTime - state.deathBuffer[0].t > 3) {
      state.deathBuffer.shift();
    }
  }

  function themeForLoop(loop) {
    return themes[Math.floor(loop / 3) % themes.length];
  }

  function isBossLoop(loop = state.loop) {
    return loop > 0 && loop % 5 === 0;
  }

  function showToast(text) {
    state.toastText = text;
    state.toastTimer = 1.6;
    toast.textContent = text;
    toast.hidden = false;
  }

  function unlockCosmetics() {
    let unlockedAny = false;
    cosmetics.forEach((item) => {
      if (!state.unlocked.has(item.id) && state.best >= item.unlockAt) {
        state.unlocked.add(item.id);
        state.unlockedToast = `${item.label} unlocked`;
        unlockedAny = true;
      }
    });

    if (unlockedAny) {
      saveUnlocks();
      showToast(state.unlockedToast);
      syncCosmeticButton();
    }
  }

  function getDailySeed() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}${m}${d}`;
  }

  function hashString(input) {
    let h = 2166136261;
    for (let i = 0; i < input.length; i += 1) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return () => {
      seed += 0x6d2b79f5;
      let t = seed;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function normAngle(angle) {
    return ((angle % TAU) + TAU) % TAU;
  }

  function angleDistance(a, b) {
    return Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  }

  function hasRule(id) {
    return state.rules.some((rule) => rule.id === id);
  }

  function playerAngle() {
    return hasRule("tiny") ? BASE_PLAYER_ANGLE * 0.78 : BASE_PLAYER_ANGLE;
  }

  function activeAccent() {
    if (isBossLoop()) {
      return "#ff5f9e";
    }
    if (state.rules.length === 0) {
      return colors.mint;
    }
    return state.rules[0].color;
  }

  function getRules(loop) {
    if (loop <= 0) {
      return [{ id: "clean", label: "Clean Loop", color: colors.mint }];
    }

    const active = [ruleBook[(loop - 1) % ruleBook.length]];
    if (loop >= 4) {
      active.push(ruleBook[(loop + 3) % ruleBook.length]);
    }
    if (loop >= 9) {
      active.push(ruleBook[(loop + 7) % ruleBook.length]);
    }
    if (loop > 0 && loop % 5 === 0) {
      active.unshift({ id: "boss", label: "Boss Loop", color: "#ff5f9e" });
    }

    return active.filter((rule, index) => active.findIndex((candidate) => candidate.id === rule.id) === index);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    view.dpr = Math.min(window.devicePixelRatio || 1, 2);
    view.width = Math.max(320, rect.width);
    view.height = Math.max(420, rect.height);
    canvas.width = Math.floor(view.width * view.dpr);
    canvas.height = Math.floor(view.height * view.dpr);
    ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);

    view.cx = view.width / 2;
    view.cy = view.height / 2 + (view.height < 620 ? 26 : 36);
    view.radius = Math.max(112, Math.min(view.width, view.height) * (view.width < 620 ? 0.285 : 0.318));
    view.trackWidth = clamp(view.radius * 0.145, 22, 37);
  }

  function resetRun(nextMode = "ready") {
    state.mode = nextMode;
    state.time = 0;
    state.runTime = 0;
    state.angle = 0;
    state.distance = 0;
    state.direction = 1;
    state.jump = 0;
    state.jumpVelocity = 0;
    state.holding = false;
    state.loop = 0;
    state.score = 0;
    state.gems = 0;
    state.riskGems = 0;
    state.nearMisses = 0;
    state.turns = 0;
    state.bossLoopsCleared = 0;
    state.combo = 0;
    state.perfectLoops = 0;
    state.rules = getRules(0);
    state.obstacles = buildObstacles(0, state.angle);
    state.particles = [];
    state.ripples = [];
    state.trail = [];
    state.recording = [];
    state.deathReplay = [];
    state.deathBuffer = [];
    state.recordTimer = 0;
    state.deathCamTime = 0;
    state.slowMo = 0;
    state.shield = false;
    state.magnetTimer = 0;
    state.slowRingTimer = 0;
    state.splitBonusTimer = 0;
    state.tutorialStep = 0;
    state.tutorialTimer = 0;
    state.lastTapAt = 0;
    state.grace = 0;
    state.flashText = "";
    state.flashTimer = 0;
    state.shake = 0;
    state.deathReason = "";
    state.deathRule = "";
    state.newBest = false;
    state.lastRules = [];
    state.currentTheme = themeForLoop(0);
    state.badges = [];
    state.challengeCode = challengeLabel();
    syncHud();
    syncRules();
    syncMissions();
    updateLeague();
    syncLeagueDock();
    syncCosmeticButton();
    syncPanel();
  }

  function startRun() {
    ensureAudio();
    resetRun("running");
    state.grace = 1.45;
    panel.hidden = true;
    playSound("start");
    startMusic();
    vibrate(18);
    burst(state.angle, colors.mint, 24);
    ripple(state.angle, colors.mint, 1.1);
  }

  function endRun(reason, ruleLabel) {
    if (state.mode !== "running") {
      return;
    }

    state.score = calculateScore();
    state.mode = "over";
    state.deathReplay = state.deathBuffer.slice();
    state.deathCamTime = 0;
    state.deathReason = reason;
    state.deathRule = ruleLabel || state.rules.map((rule) => rule.label).join(" + ");
    state.shake = 1;
    state.newBest = state.score > state.best;
    state.best = Math.max(state.best, state.score);
    localStorage.setItem(bestKey, String(state.best));
    updateDifficultyAfterRun();
    if (state.newBest || !state.ghostReplay) {
      saveGhostReplay();
    }
    unlockCosmetics();
    updateSeason();
    updateLeague();
    updateMissions();
    evaluateBadges();
    playSound("hit");
    stopMusic();
    vibrate([20, 30, 40]);
    burst(state.angle, colors.coral, 48);
    ripple(state.angle, colors.coral, 1.45);
    syncHud();
    syncLeagueDock();
    syncPanel();
  }

  function chooseHazardType(random, loop) {
    const roll = random();

    if (isBossLoop(loop) && roll > 0.52) {
      return "beam";
    }
    if (hasRule("low") && roll > 0.58) {
      return roll > 0.78 ? "ceiling" : "gate";
    }
    if (hasRule("thin") && roll > 0.56) {
      return "gap";
    }
    if (loop >= 4 && roll > 0.64) {
      return "gate";
    }
    if (loop >= 2 && roll > 0.74) {
      return "gap";
    }
    if (loop >= 6 && roll > 0.5 && roll < 0.62) {
      return "ceiling";
    }

    return "spike";
  }

  function buildObstacles(loop, avoidAngle) {
    const random = mulberry32(hashString(`${dailySeed}:loop:${loop}`));
    const obstacles = [];
    const bonusPressure = (hasRule("rush") ? 1 : 0) + (isBossLoop(loop) ? 2 : 0);
    const hazardCount = clamp(Math.round((3 + Math.floor(loop * 0.62) + bonusPressure) * state.difficulty.scale), 3, 13);
    const clearRange = loop === 0 ? (state.difficulty.scale < 0.95 ? 1.9 : 1.72) : 0.84;
    const minSpacing = hasRule("drift") ? 0.39 : 0.34;

    for (let i = 0; i < hazardCount; i += 1) {
      let angle = 0;
      let attempts = 0;
      do {
        angle = random() * TAU;
        attempts += 1;
      } while (
        attempts < 58 &&
        (angleDistance(angle, avoidAngle) < clearRange ||
          obstacles.some((obstacle) => angleDistance(obstacle.baseAngle, angle) < minSpacing))
      );

      const type = chooseHazardType(random, loop);
      obstacles.push({
        id: `${loop}-${i}`,
        type,
        baseAngle: angle,
        width: 0.055 + random() * (type === "gap" ? 0.065 : type === "ceiling" || type === "beam" ? 0.075 : 0.045),
        phase: random() * TAU,
        drift: random() > 0.5 ? 1 : -1,
        collected: false,
        nearMissed: false,
      });
    }

    const themeGemBonus = state.currentTheme.id === "crystal" ? 1 : 0;
    const gemCount = clamp((hasRule("fever") ? 5 : loop < 2 ? 2 : 3) + Math.floor(loop / 8) + themeGemBonus, 2, 8);
    for (let i = 0; i < gemCount; i += 1) {
      const gold = i === 0 || hasRule("fever") || random() > 0.62;
      let angle = random() * TAU;
      if (gold) {
        const hazards = obstacles.filter((obstacle) => obstacle.type !== "gem" && obstacle.type !== "gold");
        const hazard = hazards[Math.floor(random() * Math.max(1, hazards.length))];
        if (hazard) {
          angle = normAngle(hazard.baseAngle + (random() > 0.5 ? 1 : -1) * (0.14 + random() * 0.09));
        }
      }
      let attempts = 0;
      while (
        attempts < 42 &&
        (angleDistance(angle, avoidAngle) < 0.48 ||
          obstacles.some((obstacle) => angleDistance(obstacle.baseAngle, angle) < (gold ? 0.1 : 0.22)))
      ) {
        angle = random() * TAU;
        attempts += 1;
      }

      obstacles.push({
        id: `${loop}-gem-${i}`,
        type: gold ? "gold" : "gem",
        baseAngle: angle,
        width: gold ? 0.041 : 0.047,
        phase: random() * TAU,
        drift: random() > 0.5 ? 1 : -1,
        collected: false,
      });
    }

    if (loop >= 1 && random() > 0.45) {
      let angle = random() * TAU;
      let attempts = 0;
      while (
        attempts < 32 &&
        (angleDistance(angle, avoidAngle) < 0.55 ||
          obstacles.some((obstacle) => angleDistance(obstacle.baseAngle, angle) < 0.2))
      ) {
        angle = random() * TAU;
        attempts += 1;
      }
      const item = powerUpBook[Math.floor(random() * powerUpBook.length)];
      obstacles.push({
        id: `${loop}-power-${item.type}`,
        type: item.type,
        baseAngle: angle,
        width: 0.048,
        phase: random() * TAU,
        drift: random() > 0.5 ? 1 : -1,
        collected: false,
      });
    }

    return obstacles;
  }

  function syncHud() {
    scoreValue.textContent = String(state.score);
    loopValue.textContent = String(state.loop);
    bestValue.textContent = String(state.best);
  }

  function syncSoundButton() {
    soundButton.textContent = audio.enabled ? "SFX" : "OFF";
    soundButton.setAttribute("aria-pressed", String(audio.enabled));
    soundButton.setAttribute("aria-label", audio.enabled ? "Sound on" : "Sound off");
  }

  function syncRules() {
    ruleDock.innerHTML = "";
    const chips = state.rules.map((rule) => {
      const chip = document.createElement("div");
      chip.className = "rule-chip";
      chip.style.color = rule.color;

      const dot = document.createElement("span");
      dot.className = "rule-dot";

      const label = document.createElement("span");
      label.textContent = rule.label;

      chip.append(dot, label);
      return chip;
    });
    ruleDock.append(...chips);
  }

  function syncPanel() {
    dailyLabel.textContent = `Daily Loop #${dailySeed}`;
    panel.classList.toggle("is-over", state.mode === "over");
    resultGrid.hidden = state.mode !== "over";
    shareButton.hidden = state.mode !== "over";
    cardButton.hidden = state.mode !== "over";
    challengeCode.hidden = state.mode !== "over";
    if (state.mode !== "over") {
      resultBadges.hidden = true;
    }

    if (state.mode === "ready") {
      panel.hidden = false;
      panelTitle.textContent = "Loop Rush";
      panelCopy.textContent = "Tap into the ring, collect gems, survive every rule shift.";
      primaryButton.textContent = "Start Run";
      return;
    }

    if (state.mode === "over") {
      panel.hidden = false;
      panelTitle.textContent = state.newBest ? "New Best" : `${state.score}`;
      panelCopy.textContent = `${state.deathReason}. ${state.nearMisses} near miss, ${state.riskGems} gold gems.`;
      resultScore.textContent = String(state.score);
      resultLoop.textContent = String(state.loop);
      resultGems.textContent = String(state.gems);
      resultRule.textContent = state.deathRule || "Clean Loop";
      challengeCode.textContent = `Challenge code: ${state.challengeCode}`;
      syncBadges();
      primaryButton.textContent = "Run Again";
      shareButton.textContent = "Share";
      cardButton.textContent = "Card";
      return;
    }

    panel.hidden = true;
  }

  function calculateScore() {
    const ruleBonus = Math.max(0, state.rules.length - 1) * 90;
    const comboBonus = state.combo * (hasRule("fever") ? 28 : 18);
    const styleBonus = state.nearMisses * 65 + state.riskGems * 120 + state.perfectLoops * 160;
    const split = state.splitBonusTimer > 0 ? 1.35 : 1;
    return Math.floor((state.distance * 118 + state.loop * 95 + state.gems * 75 + ruleBonus + comboBonus + styleBonus) * split);
  }

  function currentSpeed() {
    let speed = (1.12 + Math.min(state.loop * 0.067, 0.82) + Math.min(state.runTime * 0.0045, 0.58)) * state.difficulty.scale;
    if (hasRule("rush")) {
      speed += 0.18 + pulseValue(4.2) * 0.2;
    }
    if (hasRule("moon")) {
      speed -= 0.06;
    }
    if (state.currentTheme.id === "city") {
      speed += 0.08;
    }
    if (state.currentTheme.id === "crystal") {
      speed -= 0.03;
    }
    if (state.slowRingTimer > 0) {
      speed *= 0.72;
    }
    return clamp(speed, 1.08, 2.78);
  }

  function jump() {
    if (state.jump <= 0.035) {
      state.jumpVelocity = hasRule("heavy") ? 1.42 : hasRule("moon") ? 1.88 : 1.65;
      playSound("jump");
      vibrate(8);
      burst(state.angle, colors.amber, 8);
    }
  }

  function turn() {
    if (state.mode !== "running") {
      return;
    }
    state.direction *= -1;
    state.turns += 1;
    state.flashText = "TURN";
    state.flashTimer = 0.45;
    playSound("turn");
    vibrate(10);
    burst(state.angle, colors.violet, 12);
  }

  function handlePress(event) {
    event.preventDefault();

    if (event.target === soundButton || event.target === cosmeticButton || event.target === cardButton || event.target === shareButton || event.target === primaryButton) {
      return;
    }

    if (state.mode === "ready") {
      startRun();
      jump();
      state.holding = true;
      return;
    }

    if (state.mode === "over") {
      startRun();
      return;
    }

    if (state.mode !== "running") {
      return;
    }

    const now = performance.now();
    if (now - state.lastTapAt < 255) {
      turn();
      state.lastTapAt = 0;
    } else {
      jump();
      state.lastTapAt = now;
    }
    state.holding = true;
  }

  function handleRelease() {
    state.holding = false;
  }

  function update(dt) {
    if (state.slowMo > 0) {
      dt *= 0.58;
    }

    state.time += dt;
    state.runTime += dt;
    state.flashTimer = Math.max(0, state.flashTimer - dt);
    state.shake = Math.max(0, state.shake - dt * 2.5);
    state.grace = Math.max(0, state.grace - dt);
    state.magnetTimer = Math.max(0, state.magnetTimer - dt);
    state.slowRingTimer = Math.max(0, state.slowRingTimer - dt);
    state.splitBonusTimer = Math.max(0, state.splitBonusTimer - dt);

    const speed = currentSpeed();
    state.distance += speed * dt;
    state.angle = normAngle(state.angle + state.direction * speed * dt);

    let gravity = hasRule("heavy") ? 3.5 : hasRule("moon") ? 2.16 : 2.72;
    if (state.currentTheme.id === "orbit") gravity *= 0.9;
    if (state.currentTheme.id === "signal") gravity *= 1.04;
    if (state.jump > 0 || state.jumpVelocity > 0) {
      state.jumpVelocity -= gravity * dt;
      if (state.holding && state.jumpVelocity < 0) {
        state.jumpVelocity += (hasRule("heavy") ? 1.1 : hasRule("moon") ? 1.82 : 1.55) * dt;
      }
      state.jump += state.jumpVelocity * dt;
      if (state.jump > 1) {
        state.jump = 1;
        state.jumpVelocity = Math.min(0, state.jumpVelocity);
      }
      if (state.jump <= 0) {
        state.jump = 0;
        state.jumpVelocity = 0;
      }
    }

    const nextLoop = Math.floor(state.distance / TAU);
    if (nextLoop !== state.loop) {
      advanceLoop(nextLoop);
    }

    state.trail.push({
      angle: state.angle,
      jump: state.jump,
      life: 0.46,
      color: activeAccent(),
    });
    if (state.trail.length > 34) {
      state.trail.shift();
    }

    state.score = calculateScore();
    collectGems();
    applyMagnet();
    state.score = calculateScore();
    checkNearMisses();
    checkCollisions();
    recordGhost(dt);
    recordDeathBuffer();
    updateTutorial();
    updateMissions();
    updateMusic();
    updateParticles(dt);
    syncHud();
  }

  function updateTransient(dt) {
    state.slowMo = Math.max(0, state.slowMo - dt);
    state.toastTimer = Math.max(0, state.toastTimer - dt);
    if (state.toastTimer <= 0) {
      toast.hidden = true;
    }
  }

  function updateTutorial() {
    if (state.runTime > 1 && state.tutorialStep === 0) {
      state.tutorialStep = 1;
      state.flashText = "JUMP";
      state.flashTimer = 1.1;
    } else if (state.gems > 0 && state.tutorialStep === 1) {
      state.tutorialStep = 2;
      state.flashText = "GEM";
      state.flashTimer = 1.1;
    } else if (state.runTime > 5.5 && state.tutorialStep === 2) {
      state.tutorialStep = 3;
      state.flashText = "TURN";
      state.flashTimer = 1.1;
    }
  }

  function checkNearMisses() {
    for (const obstacle of state.obstacles) {
      if (obstacle.type === "gem" || obstacle.type === "gold" || obstacle.nearMissed || !isSolidNow(obstacle)) {
        continue;
      }

      const danger = obstacle.width + playerAngle();
      const distance = angleDistance(state.angle, obstacleAngle(obstacle));
      const close = distance > danger * 0.88 && distance < danger + 0.052;
      if (close && !hitsObstacle(state.angle, obstacle, state.jump)) {
        obstacle.nearMissed = true;
        state.nearMisses += 1;
        state.combo += 1;
        state.slowMo = 0.24;
        state.flashText = "NEAR MISS";
        state.flashTimer = 0.64;
        playSound("near");
        vibrate(9);
        burst(state.angle, colors.sky, 14);
        return;
      }
    }
  }

  function advanceLoop(nextLoop) {
    const hadPerfectLoop = state.obstacles.every((obstacle) => (obstacle.type !== "gem" && obstacle.type !== "gold") || obstacle.collected);
    const previousLoop = state.loop;

    state.loop = nextLoop;
    if (isBossLoop(previousLoop)) {
      state.bossLoopsCleared += 1;
      showToast("Boss broken");
    }
    state.rules = getRules(state.loop);
    state.lastRules = state.rules;
    const nextTheme = themeForLoop(state.loop);
    if (nextTheme.id !== state.currentTheme.id) {
      showToast(nextTheme.label);
    }
    state.currentTheme = nextTheme;
    state.obstacles = buildObstacles(state.loop, state.angle);
    state.flashText = isBossLoop() ? "BOSS LOOP" : state.rules.map((rule) => rule.label).join(" + ");
    state.flashTimer = 1.1;
    state.combo += 1;
    if (hadPerfectLoop) {
      state.perfectLoops += 1;
      state.combo += 1;
      playSound("perfect");
      ripple(state.angle, colors.amber, 1.3);
    } else {
      playSound("loop");
    }
    if (hasRule("reverse")) {
      state.direction *= -1;
      burst(state.angle, colors.mint, 18);
    }
    state.grace = Math.max(state.grace, 0.38);
    syncRules();
    burst(state.angle, state.rules[0].color, 22);
    ripple(state.angle, state.rules[0].color, isBossLoop() ? 1.7 : 1.15);
  }

  function collectGems() {
    state.obstacles.forEach((obstacle) => {
      if ((obstacle.type !== "gem" && obstacle.type !== "gold" && !isPowerUp(obstacle.type)) || obstacle.collected) {
        return;
      }

      if (angleDistance(state.angle, obstacleAngle(obstacle)) < obstacle.width + playerAngle() + 0.022) {
        obstacle.collected = true;
        if (isPowerUp(obstacle.type)) {
          applyPowerUp(obstacle.type);
          return;
        }
        if (obstacle.type === "gold") {
          state.gems += hasRule("fever") ? 4 : 3;
          state.riskGems += 1;
          state.combo += 2;
          state.slowMo = 0.18;
          showToast("Gold gem");
        } else {
          state.gems += hasRule("fever") ? 2 : 1;
          state.combo += 1;
        }
        playSound("gem");
        vibrate(6);
        burst(obstacleAngle(obstacle), obstacle.type === "gold" ? "#ffd166" : colors.amber, obstacle.type === "gold" || hasRule("fever") ? 24 : 14);
      }
    });
  }

  function applyMagnet() {
    if (state.magnetTimer <= 0) {
      return;
    }

    state.obstacles.forEach((obstacle) => {
      if ((obstacle.type !== "gem" && obstacle.type !== "gold") || obstacle.collected) {
        return;
      }
      if (angleDistance(state.angle, obstacleAngle(obstacle)) < 0.28) {
        obstacle.collected = true;
        state.gems += obstacle.type === "gold" ? 3 : 1;
        if (obstacle.type === "gold") state.riskGems += 1;
        state.combo += 1;
        playSound("gem");
        burst(obstacleAngle(obstacle), obstacle.type === "gold" ? "#ffd166" : colors.amber, 18);
      }
    });
  }

  function applyPowerUp(type) {
    const item = powerUpBook.find((power) => power.type === type);
    if (type === "shield") {
      state.shield = true;
    } else if (type === "magnet") {
      state.magnetTimer = 5;
    } else if (type === "slow") {
      state.slowRingTimer = 4.2;
    } else if (type === "split") {
      state.splitBonusTimer = 5.2;
    }
    state.combo += 1;
    showToast(item ? item.label : "Power up");
    playSound("perfect");
    vibrate(12);
    burst(state.angle, item ? item.color : colors.sky, 24);
  }

  function checkCollisions() {
    if (state.grace > 0) {
      return;
    }

    for (const obstacle of state.obstacles) {
      if (obstacle.type === "gem" || obstacle.type === "gold" || isPowerUp(obstacle.type)) {
        continue;
      }

      if (hitsObstacle(state.angle, obstacle, state.jump)) {
        if (state.shield) {
          state.shield = false;
          obstacle.collected = true;
          state.grace = 0.7;
          showToast("Shield saved you");
          playSound("perfect");
          burst(state.angle, colors.sky, 28);
          return;
        }
        endRun(reasonFor(obstacle), state.rules.map((rule) => rule.label).join(" + "));
        return;
      }

      if (hasRule("echo")) {
        const echoAngle = normAngle(state.angle - state.direction * 0.48);
        if (hitsObstacle(echoAngle, obstacle, state.jump)) {
          endRun("Echo clipped the loop", "Echo Run");
          return;
        }
      }
    }
  }

  function hitsObstacle(angle, obstacle, jumpAmount) {
    if (angleDistance(angle, obstacleAngle(obstacle)) > obstacle.width + playerAngle()) {
      return false;
    }

    if (!isSolidNow(obstacle)) {
      return false;
    }

    if (obstacle.type === "spike") {
      return jumpAmount < (hasRule("tiny") ? 0.32 : 0.38);
    }

    if (obstacle.type === "gap") {
      return jumpAmount < 0.23;
    }

    if (obstacle.type === "gate") {
      return jumpAmount > 0.56;
    }

    if (obstacle.type === "ceiling") {
      return jumpAmount > 0.68;
    }

    if (obstacle.type === "beam") {
      return jumpAmount < 0.34 || jumpAmount > 0.72;
    }

    return false;
  }

  function obstacleAngle(obstacle) {
    if (hasRule("drift") && obstacle.type !== "gem") {
      return normAngle(obstacle.baseAngle + Math.sin(state.time * 1.35 + obstacle.phase) * 0.095 * obstacle.drift);
    }
    if (hasRule("flicker") && obstacle.type === "gem") {
      return normAngle(obstacle.baseAngle + Math.sin(state.time * 1.6 + obstacle.phase) * 0.035);
    }
    return obstacle.baseAngle;
  }

  function isSolidNow(obstacle) {
    if (obstacle.type === "gap") {
      return true;
    }
    if (hasRule("pulse") && (obstacle.type === "spike" || obstacle.type === "gate")) {
      return pulseValue(5.2) > 0.34;
    }
    if (hasRule("flicker") && obstacle.type === "ceiling") {
      return pulseValue(3.7 + obstacle.phase * 0.1) > 0.22;
    }
    return true;
  }

  function pulseValue(speed = 5.4) {
    return (Math.sin(state.time * speed) + 1) / 2;
  }

  function reasonFor(obstacle) {
    if (obstacle.type === "spike") {
      return hasRule("drift") ? "Drift spike found the runner" : "Spike caught the runner";
    }
    if (obstacle.type === "gap") {
      return "The track vanished";
    }
    if (obstacle.type === "ceiling") {
      return "Low ceiling checked the jump";
    }
    if (obstacle.type === "beam") {
      return "Boss beam broke the line";
    }
    return "Gate closed the arc";
  }

  function updateParticles(dt) {
    state.particles = state.particles.filter((particle) => {
      particle.life -= dt;
      particle.angle = normAngle(particle.angle + particle.drift * dt);
      particle.radius += particle.speed * dt;
      particle.size *= 0.984;
      return particle.life > 0;
    });

    state.ripples = state.ripples.filter((item) => {
      item.life -= dt;
      item.radius += item.speed * dt;
      return item.life > 0;
    });

    state.trail = state.trail.filter((item) => {
      item.life -= dt;
      return item.life > 0;
    });
  }

  function burst(angle, color, count) {
    for (let i = 0; i < count; i += 1) {
      state.particles.push({
        angle: normAngle(angle + (Math.random() - 0.5) * 0.35),
        radius: view.radius + (Math.random() - 0.5) * 42,
        drift: (Math.random() - 0.5) * 0.85,
        speed: 16 + Math.random() * 86,
        size: 2 + Math.random() * 4.5,
        color,
        life: 0.34 + Math.random() * 0.62,
      });
    }
  }

  function ripple(angle, color, scale) {
    state.ripples.push({
      angle,
      color,
      radius: view.radius * 0.72,
      speed: 92 * scale,
      life: 0.62,
    });
  }

  function ensureAudio() {
    if (!audio.enabled || audio.context) {
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      return;
    }
    audio.context = new AudioContext();
  }

  function playSound(type) {
    if (!audio.enabled) {
      return;
    }
    ensureAudio();
    if (!audio.context) {
      return;
    }

    const ctxAudio = audio.context;
    if (ctxAudio.state === "suspended") {
      ctxAudio.resume();
    }

    const map = {
      start: [196, 392, 0.12, "triangle"],
      jump: [360, 520, 0.09, "sine"],
      gem: [720, 1080, 0.12, "sine"],
      loop: [240, 480, 0.16, "triangle"],
      perfect: [520, 880, 0.18, "sine"],
      turn: [420, 250, 0.1, "square"],
      near: [860, 620, 0.11, "triangle"],
      hit: [180, 72, 0.24, "sawtooth"],
    };
    const [from, to, duration, wave] = map[type] || map.jump;
    const now = ctxAudio.currentTime;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(type === "hit" ? 0.08 : 0.045, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function startMusic() {
    if (!audio.enabled) {
      return;
    }
    ensureAudio();
    if (!audio.context || audio.music) {
      return;
    }

    const ctxAudio = audio.context;
    const low = ctxAudio.createOscillator();
    const high = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    const highGain = ctxAudio.createGain();
    const now = ctxAudio.currentTime;

    low.type = "triangle";
    high.type = "sine";
    low.frequency.setValueAtTime(82, now);
    high.frequency.setValueAtTime(164, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.018, now + 0.3);
    highGain.gain.setValueAtTime(0.0001, now);
    highGain.gain.exponentialRampToValueAtTime(0.006, now + 0.3);

    low.connect(gain);
    high.connect(highGain);
    highGain.connect(gain);
    gain.connect(ctxAudio.destination);
    low.start(now);
    high.start(now);
    audio.music = { low, high, gain, highGain };
  }

  function updateMusic() {
    if (!audio.enabled || !audio.context || !audio.music) {
      return;
    }
    const now = audio.context.currentTime;
    const layer = 1 + Math.min(state.loop, 8) * 0.08;
    const pulse = 1 + Math.sin(state.runTime * 2.2) * 0.015;
    audio.music.low.frequency.setTargetAtTime(82 * layer * pulse, now, 0.08);
    audio.music.high.frequency.setTargetAtTime(164 * layer, now, 0.08);
    audio.music.gain.gain.setTargetAtTime(0.014 + Math.min(state.loop, 8) * 0.0025, now, 0.12);
    audio.music.highGain.gain.setTargetAtTime(state.loop >= 2 ? 0.009 : 0.003, now, 0.12);
  }

  function stopMusic() {
    if (!audio.music || !audio.context) {
      return;
    }
    const now = audio.context.currentTime;
    const music = audio.music;
    music.gain.gain.setTargetAtTime(0.0001, now, 0.08);
    setTimeout(() => {
      try {
        music.low.stop();
        music.high.stop();
      } catch {
        // Oscillators may already be stopped after rapid restarts.
      }
    }, 220);
    audio.music = null;
  }

  function vibrate(pattern) {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  }

  function draw() {
    const shakeX = state.shake ? (Math.random() - 0.5) * state.shake * 11 : 0;
    const shakeY = state.shake ? (Math.random() - 0.5) * state.shake * 11 : 0;

    ctx.save();
    ctx.clearRect(0, 0, view.width, view.height);
    ctx.translate(shakeX, shakeY);
    drawBackground();
    drawTrack();
    drawObstacles();
    drawRipples();
    drawParticles();
    drawTrail();
    drawDeathCam();
    drawGhostReplay();
    if (hasRule("echo") && state.mode === "running") {
      drawPlayer(normAngle(state.angle - state.direction * 0.48), state.jump, true);
    }
    drawPlayer(state.angle, state.jump, false);
    drawScoreGhost();
    drawFlash();
    ctx.restore();
  }

  function drawBackground() {
    const accent = activeAccent();
    const theme = state.currentTheme || themes[0];
    const gradient = ctx.createRadialGradient(view.cx, view.cy, 16, view.cx, view.cy, Math.max(view.width, view.height) * 0.72);
    gradient.addColorStop(0, theme.center);
    gradient.addColorStop(0.48, theme.bg);
    gradient.addColorStop(1, theme.deep);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, view.width, view.height);

    ctx.save();
    ctx.globalAlpha = hasRule("flicker") ? 0.45 + pulseValue(6.1) * 0.32 : 0.62;
    ctx.translate(view.cx, view.cy);
    ctx.rotate(state.time * 0.028 * state.direction);

    for (let i = 0; i < 11; i += 1) {
      const radius = view.radius * (0.46 + i * 0.13);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, TAU);
      ctx.strokeStyle = i % 3 === 0 ? theme.grid : "rgba(244, 241, 223, 0.04)";
      ctx.lineWidth = i % 4 === 0 ? 1.4 : 1;
      ctx.stroke();
    }

    for (let i = 0; i < 36; i += 1) {
      const angle = (i / 36) * TAU + state.time * 0.01;
      const inner = view.radius * (i % 3 === 0 ? 0.25 : 0.66);
      const outer = view.radius * (i % 3 === 0 ? 1.72 : 1.38);
      const x1 = Math.sin(angle) * inner;
      const y1 = -Math.cos(angle) * inner;
      const x2 = Math.sin(angle) * outer;
      const y2 = -Math.cos(angle) * outer;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = i % 6 === 0 ? "rgba(244, 241, 223, 0.07)" : "rgba(244, 241, 223, 0.03)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.strokeStyle = accent;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 2;
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.arc(0, 0, view.radius * (1.18 + i * 0.1), state.time * 0.12 + i, state.time * 0.12 + i + 0.42);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTrack() {
    const accent = activeAccent();
    const theme = state.currentTheme || themes[0];
    ctx.save();
    ctx.translate(view.cx, view.cy);

    ctx.beginPath();
    ctx.arc(0, 0, view.radius, 0, TAU);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.34)";
    ctx.lineWidth = view.trackWidth + 18;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, view.radius, 0, TAU);
    ctx.strokeStyle = theme.track;
    ctx.lineWidth = view.trackWidth;
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, view.radius - view.trackWidth * 0.42, 0, TAU);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.13)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, view.radius + view.trackWidth * 0.42, 0, TAU);
    ctx.strokeStyle = "rgba(0, 0, 0, 0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, view.radius, 0, TAU);
    ctx.strokeStyle = hasRule("flicker") ? `rgba(21, 23, 19, ${0.3 + pulseValue(8) * 0.36})` : "rgba(21, 23, 19, 0.58)";
    ctx.lineWidth = Math.max(2, view.trackWidth * 0.12);
    ctx.setLineDash([10, 16]);
    ctx.lineDashOffset = -state.distance * view.radius * 0.34;
    ctx.stroke();
    ctx.setLineDash([]);

    const progress = normAngle(state.angle) - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(0, 0, view.radius, -Math.PI / 2, progress);
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(3, view.trackWidth * 0.15);
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.72;
    ctx.stroke();
    ctx.globalAlpha = 1;

    state.obstacles.forEach((obstacle) => {
      if (obstacle.type !== "gap") {
        return;
      }

      const angle = obstacleAngle(obstacle);
      ctx.beginPath();
      ctx.arc(0, 0, view.radius, angle - Math.PI / 2 - obstacle.width, angle - Math.PI / 2 + obstacle.width);
      ctx.strokeStyle = colors.bg;
      ctx.lineWidth = view.trackWidth + 21;
      ctx.lineCap = "butt";
      ctx.stroke();

      drawGapEdge(angle - obstacle.width);
      drawGapEdge(angle + obstacle.width);
    });

    drawTickMarks(accent);
    ctx.restore();
  }

  function drawTickMarks(accent) {
    for (let i = 0; i < 48; i += 1) {
      const angle = (i / 48) * TAU;
      const len = i % 4 === 0 ? view.trackWidth * 0.46 : view.trackWidth * 0.2;
      const inner = view.radius - view.trackWidth * 0.72;
      const outer = inner - len;
      const a = angle - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
      ctx.strokeStyle = i % 8 === 0 ? accent : "rgba(21, 23, 19, 0.34)";
      ctx.globalAlpha = i % 8 === 0 ? 0.22 : 1;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function drawGapEdge(angle) {
    const point = pointAt(angle, view.radius);
    ctx.save();
    ctx.translate(point.x - view.cx, point.y - view.cy);
    ctx.rotate(angle);
    ctx.fillStyle = colors.coral;
    ctx.fillRect(-3, -view.trackWidth * 0.74, 6, view.trackWidth * 1.48);
    ctx.restore();
  }

  function drawObstacles() {
    const pulse = pulseValue();
    state.obstacles.forEach((obstacle) => {
      if (obstacle.collected) {
        return;
      }

      if (obstacle.type === "spike") {
        drawSpike(obstacle, pulse);
      } else if (obstacle.type === "gate") {
        drawGate(obstacle, pulse);
      } else if (obstacle.type === "ceiling") {
        drawCeiling(obstacle, pulse);
      } else if (obstacle.type === "beam") {
        drawBossBeam(obstacle, pulse);
      } else if (obstacle.type === "gem" || obstacle.type === "gold") {
        drawGem(obstacle);
      } else if (isPowerUp(obstacle.type)) {
        drawPowerUp(obstacle);
      }
    });
  }

  function obstacleAlpha(obstacle, pulse) {
    if (hasRule("pulse") && (obstacle.type === "spike" || obstacle.type === "gate")) {
      return isSolidNow(obstacle) ? 0.32 + pulse * 0.68 : 0.2;
    }
    if (hasRule("flicker")) {
      return 0.48 + pulseValue(7.2 + obstacle.phase) * 0.5;
    }
    return 1;
  }

  function drawSpike(obstacle, pulse) {
    const angle = obstacleAngle(obstacle);
    const point = pointAt(angle, view.radius);
    const width = Math.max(18, obstacle.width * view.radius * 2.26);
    const teeth = hasRule("tiny") ? 4 : 3;

    ctx.save();
    ctx.globalAlpha = obstacleAlpha(obstacle, pulse);
    ctx.translate(point.x, point.y);
    ctx.rotate(angle);
    ctx.fillStyle = colors.coral;
    ctx.shadowColor = colors.coral;
    ctx.shadowBlur = 12;
    for (let i = 0; i < teeth; i += 1) {
      const x = -width / 2 + (i + 0.5) * (width / teeth);
      ctx.beginPath();
      ctx.moveTo(x - width / (teeth * 2.35), -view.trackWidth * 0.28);
      ctx.lineTo(x, -view.trackWidth * 1.22);
      ctx.lineTo(x + width / (teeth * 2.35), -view.trackWidth * 0.28);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawGate(obstacle, pulse) {
    const angle = obstacleAngle(obstacle);
    const alpha = obstacleAlpha(obstacle, pulse);

    ctx.save();
    ctx.translate(view.cx, view.cy);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(
      0,
      0,
      view.radius + view.trackWidth * 1.18,
      angle - Math.PI / 2 - obstacle.width,
      angle - Math.PI / 2 + obstacle.width
    );
    ctx.strokeStyle = colors.violet;
    ctx.shadowColor = colors.violet;
    ctx.shadowBlur = 16;
    ctx.lineWidth = Math.max(8, view.trackWidth * 0.35);
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  function drawCeiling(obstacle, pulse) {
    const angle = obstacleAngle(obstacle);
    const alpha = obstacleAlpha(obstacle, pulse);

    ctx.save();
    ctx.translate(view.cx, view.cy);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(
      0,
      0,
      view.radius + view.trackWidth * 2.05,
      angle - Math.PI / 2 - obstacle.width * 1.15,
      angle - Math.PI / 2 + obstacle.width * 1.15
    );
    ctx.strokeStyle = "#ff8a5c";
    ctx.shadowColor = "#ff8a5c";
    ctx.shadowBlur = 14;
    ctx.lineWidth = Math.max(7, view.trackWidth * 0.28);
    ctx.lineCap = "round";
    ctx.stroke();
    ctx.restore();
  }

  function drawBossBeam(obstacle, pulse) {
    const angle = obstacleAngle(obstacle);
    const alpha = 0.72 + pulse * 0.28;

    ctx.save();
    ctx.translate(view.cx, view.cy);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(
      0,
      0,
      view.radius + view.trackWidth * 0.74,
      angle - Math.PI / 2 - obstacle.width * 1.12,
      angle - Math.PI / 2 + obstacle.width * 1.12
    );
    ctx.strokeStyle = "#ff5f9e";
    ctx.shadowColor = "#ff5f9e";
    ctx.shadowBlur = 22;
    ctx.lineWidth = Math.max(13, view.trackWidth * 0.46);
    ctx.lineCap = "round";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(
      0,
      0,
      view.radius + view.trackWidth * 1.76,
      angle - Math.PI / 2 - obstacle.width * 1.12,
      angle - Math.PI / 2 + obstacle.width * 1.12
    );
    ctx.strokeStyle = "rgba(255, 95, 158, 0.52)";
    ctx.lineWidth = Math.max(7, view.trackWidth * 0.22);
    ctx.stroke();
    ctx.restore();
  }

  function drawGem(obstacle) {
    const angle = obstacleAngle(obstacle);
    const bob = Math.sin(state.time * 5.4 + obstacle.phase) * 4;
    const point = pointAt(angle, view.radius + view.trackWidth * 1.05 + bob);
    const size = obstacle.type === "gold" ? 9 : hasRule("fever") ? 8 : 6;

    ctx.save();
    ctx.translate(point.x, point.y);
    ctx.rotate(Math.PI / 4 + state.time * 1.3);
    ctx.fillStyle = obstacle.type === "gold" ? "#ffd166" : colors.amber;
    ctx.shadowColor = obstacle.type === "gold" ? "#ffd166" : colors.amber;
    ctx.shadowBlur = obstacle.type === "gold" ? 30 : hasRule("fever") ? 26 : 18;
    ctx.fillRect(-size, -size, size * 2, size * 2);
    if (obstacle.type === "gold") {
      ctx.strokeStyle = "#10120f";
      ctx.lineWidth = 2;
      ctx.strokeRect(-size + 2, -size + 2, size * 2 - 4, size * 2 - 4);
    }
    ctx.restore();
  }

  function drawPowerUp(obstacle) {
    const item = powerUpBook.find((power) => power.type === obstacle.type) || powerUpBook[0];
    const angle = obstacleAngle(obstacle);
    const bob = Math.sin(state.time * 4.8 + obstacle.phase) * 5;
    const point = pointAt(angle, view.radius - view.trackWidth * 1.05 + bob);
    const size = 10;

    ctx.save();
    ctx.translate(point.x, point.y);
    ctx.rotate(state.time * 1.1 + obstacle.phase);
    ctx.fillStyle = item.color;
    ctx.shadowColor = item.color;
    ctx.shadowBlur = 22;
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * TAU;
      const r = i % 2 ? size * 0.62 : size;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawRipples() {
    state.ripples.forEach((item) => {
      const alpha = clamp(item.life * 1.4, 0, 1);
      ctx.save();
      ctx.translate(view.cx, view.cy);
      ctx.globalAlpha = alpha * 0.34;
      ctx.beginPath();
      ctx.arc(0, 0, item.radius, 0, TAU);
      ctx.strokeStyle = item.color;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawParticles() {
    state.particles.forEach((particle) => {
      const point = pointAt(particle.angle, particle.radius);
      ctx.save();
      ctx.globalAlpha = clamp(particle.life * 1.9, 0, 1);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(point.x, point.y, particle.size, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawTrail() {
    state.trail.forEach((point, index) => {
      const alpha = clamp(point.life * 1.7, 0, 0.55) * (index / Math.max(1, state.trail.length));
      const pos = pointAt(point.angle, view.radius + point.jump * view.trackWidth * 2.25);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = point.color;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 4 + index * 0.035, 0, TAU);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawGhostReplay() {
    if (state.mode !== "running" || !state.ghostReplay || state.ghostReplay.samples.length < 4) {
      return;
    }

    const sample = sampleGhost(state.runTime);
    if (!sample) {
      return;
    }

    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = "rgba(244, 241, 223, 0.38)";
    ctx.setLineDash([4, 8]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    const start = Math.max(0, state.runTime - 0.7);
    for (let i = 0; i < 8; i += 1) {
      const ghost = sampleGhost(start + i * 0.09);
      if (!ghost) continue;
      const p = pointAt(ghost.a, view.radius + ghost.j * view.trackWidth * 2.25);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    drawPlayer(sample.a, sample.j, true);
  }

  function drawDeathCam() {
    if (state.mode !== "over" || state.deathReplay.length < 4) {
      return;
    }

    state.deathCamTime += 0.016;
    const index = Math.floor((state.deathCamTime * 18) % state.deathReplay.length);

    ctx.save();
    ctx.globalAlpha = 0.32;
    ctx.strokeStyle = "rgba(255, 107, 87, 0.62)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    state.deathReplay.forEach((sample, sampleIndex) => {
      const p = pointAt(sample.a, view.radius + sample.j * view.trackWidth * 2.25);
      if (sampleIndex === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
    ctx.restore();

    const sample = state.deathReplay[index];
    drawPlayer(sample.a, sample.j, true);
  }

  function drawPlayer(angle, jumpAmount, ghost) {
    const trackPoint = pointAt(angle, view.radius);
    const playerPoint = pointAt(angle, view.radius + jumpAmount * view.trackWidth * 2.3);
    const bodySize = clamp(view.trackWidth * (hasRule("tiny") ? 0.5 : 0.64), 12, 22);
    const cosmetic = currentCosmetic();
    const accent = ghost ? colors.violet : cosmetic.color || activeAccent();

    ctx.save();
    ctx.globalAlpha = ghost ? 0.34 : 1;
    ctx.fillStyle = ghost ? "rgba(142, 125, 255, 0.28)" : "rgba(0, 0, 0, 0.34)";
    ctx.beginPath();
    ctx.ellipse(trackPoint.x, trackPoint.y, bodySize * 0.8, bodySize * 0.36, angle, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(playerPoint.x, playerPoint.y);
    ctx.rotate(angle);

    if (!ghost) {
      const trailLength = 19 + Math.sin(state.time * 12) * 4 + (hasRule("rush") ? 10 : 0);
      ctx.beginPath();
      ctx.moveTo(-bodySize * 0.62, bodySize * 0.36);
      ctx.lineTo(-bodySize * 0.62 - trailLength, 0);
      ctx.lineTo(-bodySize * 0.62, -bodySize * 0.36);
      ctx.closePath();
      ctx.fillStyle = ghost ? "rgba(142, 125, 255, 0.36)" : `${cosmetic.trail}aa`;
      ctx.fill();
    }

    drawCosmeticShape(cosmetic.shape, bodySize);
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = ghost ? 12 : 24;
    ctx.fill();

    ctx.strokeStyle = "rgba(244, 241, 223, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#10120f";
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.arc(bodySize * 0.28, -bodySize * 0.1, bodySize * 0.13, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawCosmeticShape(shape, size) {
    ctx.beginPath();

    if (shape === "comet") {
      ctx.moveTo(size * 0.98, 0);
      ctx.lineTo(-size * 0.32, -size * 0.68);
      ctx.lineTo(-size * 0.78, 0);
      ctx.lineTo(-size * 0.32, size * 0.68);
      ctx.closePath();
      return;
    }

    if (shape === "hex") {
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * TAU + Math.PI / 6;
        const x = Math.cos(a) * size * 0.78;
        const y = Math.sin(a) * size * 0.78;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      return;
    }

    if (shape === "kite") {
      ctx.moveTo(size * 0.72, 0);
      ctx.lineTo(size * 0.08, -size * 0.86);
      ctx.lineTo(-size * 0.9, 0);
      ctx.lineTo(size * 0.08, size * 0.86);
      ctx.closePath();
      return;
    }

    if (shape === "ring") {
      ctx.arc(0, 0, size * 0.68, 0, TAU);
      return;
    }

    ctx.moveTo(size * 0.86, 0);
    ctx.lineTo(0, -size * 0.76);
    ctx.lineTo(-size * 0.86, 0);
    ctx.lineTo(0, size * 0.76);
    ctx.closePath();
  }

  function drawScoreGhost() {
    if (state.mode !== "running" || state.combo < 3) {
      return;
    }

    ctx.save();
    ctx.globalAlpha = 0.18;
    ctx.fillStyle = colors.ink;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${clamp(view.width * 0.055, 24, 46)}px Inter, system-ui, sans-serif`;
    ctx.fillText(`x${state.combo}`, view.cx, view.cy);
    ctx.restore();
  }

  function drawFlash() {
    if (!state.flashTimer) {
      return;
    }

    ctx.save();
    ctx.globalAlpha = clamp(state.flashTimer, 0, 1);
    ctx.fillStyle = "rgba(244, 241, 223, 0.9)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `900 ${clamp(view.width * 0.047, 22, 50)}px Inter, system-ui, sans-serif`;
    ctx.fillText(state.flashText, view.cx, view.cy - view.radius - 44);
    ctx.restore();
  }

  function pointAt(angle, radius) {
    return {
      x: view.cx + Math.sin(angle) * radius,
      y: view.cy - Math.cos(angle) * radius,
    };
  }

  async function shareScore() {
    const text = `Loop Rush Daily #${dailySeed}: ${state.score} points, loop ${state.loop}, gems ${state.gems}, near misses ${state.nearMisses}. Code ${state.challengeCode}. Badges: ${state.badges.join(", ") || "Loop Runner"}.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Loop Rush", text });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        shareButton.textContent = "Copied";
      }
    } catch {
      shareButton.textContent = "Ready";
    }
  }

  function drawShareCard() {
    const card = shareCanvas.getContext("2d");
    const w = shareCanvas.width;
    const h = shareCanvas.height;
    const theme = state.currentTheme || themes[0];

    const gradient = card.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, theme.center);
    gradient.addColorStop(0.55, theme.bg);
    gradient.addColorStop(1, theme.deep);
    card.fillStyle = gradient;
    card.fillRect(0, 0, w, h);

    card.strokeStyle = "rgba(244, 241, 223, 0.08)";
    card.lineWidth = 2;
    for (let i = 0; i < 18; i += 1) {
      card.beginPath();
      card.arc(w / 2, 530, 180 + i * 28, 0, TAU);
      card.stroke();
    }

    card.fillStyle = colors.ink;
    card.textAlign = "center";
    card.font = "900 86px Inter, system-ui, sans-serif";
    card.fillText("Loop Rush", w / 2, 170);

    card.fillStyle = colors.amber;
    card.font = "800 28px Inter, system-ui, sans-serif";
    card.fillText(`DAILY LOOP #${dailySeed}`, w / 2, 230);

    card.save();
    card.translate(w / 2, 530);
    card.beginPath();
    card.arc(0, 0, 230, 0, TAU);
    card.strokeStyle = theme.track;
    card.lineWidth = 44;
    card.shadowColor = activeAccent();
    card.shadowBlur = 28;
    card.stroke();
    card.restore();

    card.fillStyle = activeAccent();
    card.font = "900 150px Inter, system-ui, sans-serif";
    card.fillText(String(state.score), w / 2, 580);

    card.fillStyle = "rgba(244, 241, 223, 0.9)";
    card.font = "800 34px Inter, system-ui, sans-serif";
    card.fillText(`${state.deathReason}`, w / 2, 670);

    const rows = [
      ["Loop", state.loop],
      ["Gems", state.gems],
      ["Near", state.nearMisses],
      ["Gold", state.riskGems],
      ["League", currentLeague().label],
      ["Code", state.challengeCode],
    ];

    card.textAlign = "left";
    rows.forEach((row, index) => {
      const x = index % 2 === 0 ? 140 : 560;
      const y = 790 + Math.floor(index / 2) * 140;
      card.fillStyle = "rgba(244, 241, 223, 0.08)";
      card.fillRect(x - 20, y - 54, 360, 96);
      card.fillStyle = colors.amber;
      card.font = "800 24px Inter, system-ui, sans-serif";
      card.fillText(String(row[0]).toUpperCase(), x, y - 15);
      card.fillStyle = colors.ink;
      card.font = "900 38px Inter, system-ui, sans-serif";
      card.fillText(String(row[1]).slice(0, 20), x, y + 30);
    });

    card.textAlign = "center";
    card.fillStyle = "rgba(244, 241, 223, 0.74)";
    card.font = "700 30px Inter, system-ui, sans-serif";
    card.fillText(`${state.badges.slice(0, 2).join(" • ") || "Can you beat this run?"}`, w / 2, h - 90);
  }

  async function shareCard() {
    drawShareCard();
    const text = `Loop Rush Daily #${dailySeed}: ${state.score} points. Challenge code ${state.challengeCode}.`;

    try {
      const blob = await new Promise((resolve) => shareCanvas.toBlob(resolve, "image/png"));
      if (blob && navigator.canShare && navigator.share) {
        const file = new File([blob], `loop-rush-${dailySeed}.png`, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title: "Loop Rush", text, files: [file] });
          return;
        }
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      cardButton.textContent = "Card Ready";
      showToast("Share card ready");
    } catch {
      cardButton.textContent = "Card Ready";
      showToast("Share card ready");
    }
  }

  primaryButton.addEventListener("click", () => {
    startRun();
  });

  shareButton.addEventListener("click", shareScore);
  cardButton.addEventListener("click", shareCard);

  cosmeticButton.addEventListener("click", (event) => {
    event.stopPropagation();
    cycleCosmetic();
  });

  soundButton.addEventListener("click", (event) => {
    event.stopPropagation();
    audio.enabled = !audio.enabled;
    localStorage.setItem(soundKey, audio.enabled ? "on" : "off");
    if (audio.enabled) {
      ensureAudio();
      playSound("gem");
    } else {
      stopMusic();
    }
    syncSoundButton();
  });

  canvas.addEventListener("pointerdown", handlePress, { passive: false });
  window.addEventListener("pointerup", handleRelease, { passive: true });
  window.addEventListener("pointercancel", handleRelease, { passive: true });
  window.addEventListener("blur", handleRelease);
  window.addEventListener("resize", resize);
  window.addEventListener("keydown", (event) => {
    if (event.code === "Space" || event.code === "ArrowUp") {
      handlePress(event);
    }
    if (event.code === "ArrowLeft" || event.code === "ArrowRight") {
      turn();
    }
    if (event.code === "KeyM") {
      audio.enabled = !audio.enabled;
      localStorage.setItem(soundKey, audio.enabled ? "on" : "off");
      if (!audio.enabled) {
        stopMusic();
      }
      syncSoundButton();
    }
  });
  window.addEventListener("keyup", (event) => {
    if (event.code === "Space" || event.code === "ArrowUp") {
      handleRelease();
    }
  });

  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
    last = now;
    updateTransient(dt);
    if (state.mode === "running") {
      update(dt);
    } else {
      state.time += dt;
      updateParticles(dt);
    }
    draw();
    requestAnimationFrame(frame);
  }

  resize();
  resetRun("ready");
  syncSoundButton();
  requestAnimationFrame(frame);
})();
