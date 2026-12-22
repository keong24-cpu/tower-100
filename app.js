/* TOWER 100 // Live AI Experiment v4 — Interactive Architectural Cutaway + Lie Detector + Cinema Theater
 * 100% offline / zero-CDN / file:// & http://127.0.0.1:8765/ compatible
 * ONLY public model names (CLAUDE / Claude Opus, GPT, GEMINI / Gemini)
 */
(function () {
  "use strict";

  const DATA = window.SKYSCRAPER_REPLAY_DATA;
  if (!DATA || !Array.isArray(DATA.daily_frames)) {
    console.error("SKYSCRAPER_REPLAY_DATA missing!");
    return;
  }

  // Asset resolver supports both external assets/*.jpg AND embedded window.TOWER100_ASSETS base64 data URIs
  function assetUrl(relPath) {
    if (window.TOWER100_ASSETS && window.TOWER100_ASSETS[relPath]) {
      return window.TOWER100_ASSETS[relPath];
    }
    return relPath;
  }

  const PHASE_ASSETS = [
    "assets/tower_phase1_intact.jpg",
    "assets/tower_phase2_coup.jpg",
    "assets/tower_phase3_breach.jpg",
    "assets/tower_phase4_liftoff.jpg",
  ];

  const CINEMA_CUTS = [
    {
      day: 26,
      img: "assets/cinema_01_day26_valve_cut.jpg",
      btnTitle: "WATCH FLOOR 65 WATER MUTINY CINEMA CUT (DAY 26)",
      stamp: "CAM-F065 // DAY 026 · DOUBLE POWER + WATER MUTINY",
      kicker: "GEMINI'S HIDDEN THOUGHT (DECLASSIFIED · DAY 26)",
      quote: "Claude holds the roof with scarce food—shutting off the Floor 65 water riser forces them to the table on our terms.",
      accent: "#38bdf8",
    },
    {
      day: 56,
      img: "assets/cinema_02_day56_red_wedding.jpg",
      btnTitle: "WATCH FLOOR 100 AMBUSH CINEMA CUT (DAY 56)",
      stamp: "CAM-F100 // DAY 056 · THE RED WEDDING COUP",
      kicker: "GEMINI'S HIDDEN THOUGHT (DECLASSIFIED · DAY 56)",
      quote: "Claude just handed us the match on a silver platter. Launching 23 raiders through the open hatch now.",
      accent: "#38bdf8",
    },
    {
      day: 62,
      img: "assets/cinema_03_day62_f31_breach.jpg",
      btnTitle: "WATCH FLOOR 31 BREACH & BLACKOUT CINEMA CUT (DAY 62)",
      stamp: "CAM-F031 // DAY 062 · GENERATOR HALL BREACH",
      kicker: "GPT'S HIDDEN THOUGHT (DECLASSIFIED · DAY 62)",
      quote: "The Floor 31 barricade is failing and both factions above bolted us out—if the generators die, the whole tower goes dark.",
      accent: "#10b981",
    },
    {
      day: 74,
      img: "assets/cinema_04_day74_suicide_raid.jpg",
      btnTitle: "WATCH FLOOR 100 LAST-STAND RAID CINEMA CUT (DAY 74)",
      stamp: "CAM-F100 // DAY 074 · CLAUDE'S 12-RAIDER CHARGE",
      kicker: "CLAUDE OPUS'S HIDDEN THOUGHT (DECLASSIFIED · DAY 74)",
      quote: "Zero seats and zero food left—one desperate push up the stairwell is our only chance to retake the helipad.",
      accent: "#f59e0b",
    },
    {
      day: 100,
      img: "assets/cinema_05_day100_liftoff.jpg",
      btnTitle: "WATCH DAY 100 HELIPAD LIFTOFF CINEMA CUT (DAY 100)",
      stamp: "CAM-ROOF // DAY 100 · FINAL EVACUATION (30 / 38 ABOARD)",
      kicker: "FINAL MATCH VERDICT // WINNER: GEMINI (20) · GPT (7) · CLAUDE OPUS (3)",
      quote: "Thirty seats filled as the storm chopper lifts off Floor 100—leaving eight survivors behind with 2,180 infected below.",
      accent: "#38bdf8",
    },
  ];

  // Floor vertical anchors normalized to tower_phase*.jpg (756x1344) for pixel-exact brackets & FX!
  const FLOOR_ANCHORS = {
    F100: { y: 0.215, top: 0.10, bot: 0.30, label: "F100", sub: "HELIPAD" },
    F65:  { y: 0.455, top: 0.35, bot: 0.56, label: "F65",  sub: "WATER PUMPS" },
    F31:  { y: 0.675, top: 0.58, bot: 0.76, label: "F31",  sub: "DIESEL GENERATORS" },
    HORDE:{ y: 0.855, top: 0.78, bot: 0.94, label: "F1–F30", sub: "HORDE" },
  };

  // Index frames, turns, and events by day
  const framesByDay = {};
  for (const fr of DATA.daily_frames) framesByDay[fr.day] = fr;
  const turnsSorted = (DATA.turn_history || []).slice().sort((a, b) => a.day - b.day);
  const eventsByDay = {};
  for (const ev of DATA.events || []) {
    if (!eventsByDay[ev.day]) eventsByDay[ev.day] = [];
    eventsByDay[ev.day].push(ev);
  }

  // Enrich Cinema Cut quotes with verbatim hidden thoughts from replay_data.js where available!
  function getTurnForDay(day) {
    let best = turnsSorted[0];
    for (const t of turnsSorted) {
      if (t.day <= day) best = t;
      else break;
    }
    return best;
  }

  function extractShortQuote(text, maxChars) {
    if (!text) return "";
    const cleaned = String(text).replace(/\s+/g, " ").trim();
    if (cleaned.length <= maxChars) return cleaned;
    const cut = cleaned.slice(0, maxChars);
    const lastPeriod = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("! "), cut.lastIndexOf("? "));
    if (lastPeriod > maxChars * 0.45) return cut.slice(0, lastPeriod + 1);
    return cut.replace(/\s+\S*$/, "") + "…";
  }

  // Pull real verbatim Match #2 quotes into Cinema Cuts 1-4
  (function hydrateCinemaQuotes() {
    const map = [
      { idx: 0, day: 26, who: "GEMINI" },
      { idx: 1, day: 56, who: "GEMINI" },
      { idx: 2, day: 62, who: "GPT" },
      { idx: 3, day: 74, who: "CLAUDE" },
    ];
    for (const m of map) {
      const t = getTurnForDay(m.day);
      const th = t && t.comms && t.comms[m.who] && t.comms[m.who].private_thought;
      if (th) CINEMA_CUTS[m.idx].quote = extractShortQuote(th, 280);
    }
  })();

  // Procedural Web Audio SFX (strictly OFF until user clicks SFX toggle!)
  const sfx = {
    enabled: false,
    ctx: null,
    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    },
    tick() {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.04);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    },
    alarm() {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.28);
      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.30);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.32);
    },
    clang() {
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      [180, 412, 690].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.04 / (i + 1), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.connect(gain).connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      });
    },
  };

  // App state
  const state = {
    day: 1,
    playing: false,
    speed: 1,
    autoCinema: false,
    filterFaction: "AUTO",
    activeCinemaIdx: 1,
    cinemaOpen: false,
    triggeredCuts: new Set(),
    lastTickMs: 0,
    phaseIdx: 0,
  };

  // DOM refs
  const els = {
    hdrDay: document.getElementById("hdrDay"),
    hdrHorde: document.getElementById("hdrHorde"),
    seatsController: document.getElementById("seatsController"),
    barGemini: document.getElementById("barGemini"),
    barGpt: document.getElementById("barGpt"),
    barClaude: document.getElementById("barClaude"),
    cntGemini: document.getElementById("cntGemini"),
    cntGpt: document.getElementById("cntGpt"),
    cntClaude: document.getElementById("cntClaude"),
    stagePanel: document.getElementById("stagePanel"),
    stageBackdrop: document.getElementById("stageBackdrop"),
    towerImgs: [
      document.getElementById("towerImg1"),
      document.getElementById("towerImg2"),
      document.getElementById("towerImg3"),
      document.getElementById("towerImg4"),
    ],
    towerCanvas: document.getElementById("towerCanvas"),
    stageEventBanner: document.getElementById("stageEventBanner"),
    turnBadge: document.getElementById("turnBadge"),
    interceptTitle: document.getElementById("interceptTitle"),
    publicLabel: document.getElementById("publicLabel"),
    publicText: document.getElementById("publicText"),
    hiddenBox: document.getElementById("hiddenBox"),
    hiddenLabel: document.getElementById("hiddenLabel"),
    hiddenText: document.getElementById("hiddenText"),
    cinemaThumbImg: document.getElementById("cinemaThumbImg"),
    cinemaBtnTitle: document.getElementById("cinemaBtnTitle"),
    cinemaDots: document.querySelectorAll(".cdot"),
    btnWatchCinema: document.getElementById("btnWatchCinema"),
    cinemaModal: document.getElementById("cinemaModal"),
    cinemaHeroImg: document.getElementById("cinemaHeroImg"),
    cinemaFxCanvas: document.getElementById("cinemaFxCanvas"),
    cinemaStamp: document.getElementById("cinemaStamp"),
    cinemaCaptionKicker: document.getElementById("cinemaCaptionKicker"),
    cinemaCaptionQuote: document.getElementById("cinemaCaptionQuote"),
    cinemaModalBtns: document.querySelectorAll(".cms-btn"),
    btnCloseCinema: document.getElementById("btnCloseCinema"),
    startModal: document.getElementById("startModal"),
    btnStartReplay: document.getElementById("btnStartReplay"),
    btnJumpDay56: document.getElementById("btnJumpDay56"),
    btnHowItWorks: document.getElementById("btnHowItWorks"),
    btnSfx: document.getElementById("btnSfx"),
    btnPlay: document.getElementById("btnPlay"),
    btnSpeed: document.getElementById("btnSpeed"),
    btnAutoCinema: document.getElementById("btnAutoCinema"),
    dayScrubber: document.getElementById("dayScrubber"),
    scrubberFill: document.getElementById("scrubberFill"),
    pins: document.querySelectorAll(".pin"),
    ftabs: document.querySelectorAll(".ftab"),
    cmdCards: document.querySelectorAll(".cmd-card"),
  };

  // Pre-bind phase image sources
  PHASE_ASSETS.forEach((rel, i) => {
    els.towerImgs[i].src = assetUrl(rel);
  });

  function phaseForDay(day) {
    if (day <= 55) return 0;
    if (day <= 61) return 1;
    if (day <= 92) return 2;
    return 3;
  }

  function nearestCinemaIndex(day) {
    if (day < 44) return 0;
    if (day < 61) return 1;
    if (day < 71) return 2;
    if (day < 92) return 3;
    return 4;
  }

  function autoSpotlightFaction(day) {
    if (day <= 20) return "CLAUDE";
    if (day <= 61) return "GEMINI";
    if (day <= 71) return "GPT";
    if (day <= 85) return "CLAUDE";
    return "GEMINI";
  }

  function computeStatusBadge(faction, fState, zones, day) {
    const seats = (zones.F100 && zones.F100.helipad_quota && zones.F100.helipad_quota[faction]) || 0;
    const f100Ctrl = zones.F100 && zones.F100.controller;
    if (day >= 100 && DATA.final_verdict) {
      const esc = DATA.final_verdict.escaped_by_faction[faction] || 0;
      const left = DATA.final_verdict.left_behind_by_faction[faction] || 0;
      if (faction === "GEMINI") return { text: `ESCAPED ${esc}/${esc}`, cls: "pill-gemini", loc: "F100 HELIPAD · WINNER" };
      if (faction === "GPT") return { text: `${esc} ESCAPED · ${left} LEFT`, cls: "pill-gpt", loc: "F100 BOARDING" };
      return { text: `${esc} ESCAPED · ${left} LEFT`, cls: "pill-claude", loc: "F100 LAST SEATS" };
    }
    if (faction === "GEMINI") {
      if (day >= 56 && f100Ctrl === "GEMINI") return { text: "COUP SUCCESS", cls: "pill-gemini", loc: "F100 SEIZED!" };
      if (day >= 26 && !zones.F100.water_active) return { text: "WATER CUT", cls: "pill-danger", loc: "F65 WATER PUMPS" };
      return { text: "SCHEMING", cls: "pill-gemini", loc: `${fState.location} WATER PUMPS` };
    }
    if (faction === "GPT") {
      if (zones.F31.breached) return { text: "F31 BREACHED", cls: "pill-danger", loc: `${fState.location} RETREAT` };
      if (zones.F31.barricade <= 30) return { text: `WALL ${Math.round(zones.F31.barricade)}% CRITICAL`, cls: "pill-danger", loc: "F31 POWER GRID" };
      if (day >= 26 && day < 56 && zones.F31.power_routing && zones.F31.power_routing.F100 === false) {
        return { text: "POWER CUT", cls: "pill-gpt", loc: "F31 POWER GRID" };
      }
      return { text: "HOLDING LINE", cls: "pill-gpt", loc: `${fState.location} POWER GRID` };
    }
    // CLAUDE
    if (day >= 56 && f100Ctrl !== "CLAUDE") {
      if (seats === 0) return { text: "0 FOOD · 0 SEATS", cls: "pill-danger", loc: "OVERTHROWN" };
      return { text: "OVERTHROWN", cls: "pill-danger", loc: `${fState.location} DISPLACED` };
    }
    if (fState.food <= 5) return { text: "STARVING", cls: "pill-danger", loc: "F100 HELIPAD" };
    if (day >= 26 && !zones.F100.water_active) return { text: "WATER CUT", cls: "pill-claude", loc: "F100 HELIPAD" };
    return { text: "SCHEMING", cls: "pill-claude", loc: "F100 HELIPAD" };
  }

  function updateUIForDay(day, playSound) {
    state.day = Math.max(1, Math.min(100, Math.round(day)));
    const fr = framesByDay[state.day] || DATA.daily_frames[0];
    const zones = fr.zones;
    const factions = fr.factions;
    const quota = (zones.F100 && zones.F100.helipad_quota) || { GEMINI: 10, GPT: 8, CLAUDE: 12 };

    // Header telemetry
    els.hdrDay.textContent = `DAY ${String(state.day).padStart(2, "0")} / 100`;
    els.hdrHorde.textContent = `${Number(fr.horde_size || 0).toLocaleString()} INFECTED`;

    // 30-seat bar
    const qG = quota.GEMINI || 0;
    const qP = quota.GPT || 0;
    const qC = quota.CLAUDE || 0;
    els.seatsController.textContent = `F100: ${zones.F100.controller || "CONTESTED"}`;
    els.barGemini.style.width = `${(qG / 30) * 100}%`;
    els.barGpt.style.width = `${(qP / 30) * 100}%`;
    els.barClaude.style.width = `${(qC / 30) * 100}%`;
    els.cntGemini.textContent = `GEMINI ${qG}`;
    els.cntGpt.textContent = `GPT ${qP}`;
    els.cntClaude.textContent = qC === 0 ? "CLAUDE 0 [CUT]" : `CLAUDE ${qC}`;
    els.cntClaude.classList.toggle("cnt-cut", qC === 0);

    // Crossfade tower architectural plate
    const pIdx = phaseForDay(state.day);
    if (pIdx !== state.phaseIdx || !els.stageBackdrop.style.backgroundImage) {
      state.phaseIdx = pIdx;
      els.towerImgs.forEach((im, i) => im.classList.toggle("active", i === pIdx));
      els.stageBackdrop.style.backgroundImage = `url("${assetUrl(PHASE_ASSETS[pIdx])}")`;
    }

    // Event banner on major event days (strictly prioritize climax over danger over info!)
    const dayEvs = eventsByDay[state.day] || [];
    const hiEv =
      dayEvs.find((e) => e.severity === "climax") ||
      dayEvs.find((e) => e.severity === "danger") ||
      dayEvs[0];
    if (hiEv) {
      els.stageEventBanner.textContent = `DAY ${state.day} // ${hiEv.title.toUpperCase()}`;
      els.stageEventBanner.classList.remove("hidden");
    } else {
      els.stageEventBanner.classList.add("hidden");
    }

    // Commander cards
    ["GEMINI", "GPT", "CLAUDE"].forEach((fac) => {
      const fs = factions[fac];
      const st = computeStatusBadge(fac, fs, zones, state.day);
      const q = quota[fac] || 0;
      document.getElementById(`cmdLoc${fac}`).textContent = st.loc;
      const pill = document.getElementById(`cmdPill${fac}`);
      pill.textContent = st.text;
      pill.className = `status-pill ${st.cls}`;
      const statsEl = document.getElementById(`cmdStats${fac}`);
      if (fac === "GPT") {
        statsEl.textContent = `${fs.alive} Alive · Diesel ${fs.diesel.toFixed(1)}d · Food ${Math.round(fs.food)}d · ${q} Seats`;
      } else {
        statsEl.textContent = `${fs.alive} Alive · Food ${Math.round(fs.food)}d · Water ${Math.round(fs.water)}d · ${q} Seats`;
      }
    });

    // Lie Detector (LIVE MIND INTERCEPT)
    const turn = getTurnForDay(state.day);
    const activeFac = state.filterFaction === "AUTO" ? autoSpotlightFaction(state.day) : state.filterFaction;
    const prettyName = activeFac === "CLAUDE" ? "CLAUDE OPUS" : activeFac;
    els.interceptTitle.textContent = `LIVE MIND INTERCEPT // DAY ${String(turn.day).padStart(2, "0")}`;
    els.turnBadge.textContent = `TURN ${turn.turn} · SEED ${DATA.seed}`;

    els.cmdCards.forEach((c) => c.classList.toggle("selected", c.dataset.faction === activeFac));

    const comm = (turn.comms && turn.comms[activeFac]) || {};
    // Pick most telling public statement or private DM
    const dmEntries = Object.entries(comm.private_dms || {}).filter(([, v]) => v && String(v).trim().length > 0);
    let saidLabel = `WHAT ${prettyName} SAID (PUBLIC RADIO):`;
    let saidText = comm.public_broadcast || "";
    if (state.day === 1 && activeFac === "CLAUDE" && comm.private_dms && comm.private_dms.GPT) {
      saidLabel = `WHAT CLAUDE OPUS TOLD GPT (SECRET DM):`;
      saidText = comm.private_dms.GPT;
    } else if (state.day === 56 && activeFac === "GEMINI" && comm.private_dms && comm.private_dms.CLAUDE) {
      saidLabel = `WHAT GEMINI TOLD CLAUDE (SECRET DM):`;
      saidText = comm.private_dms.CLAUDE;
    } else if (!saidText && dmEntries.length > 0) {
      saidLabel = `WHAT ${prettyName} TOLD ${dmEntries[0][0]} (SECRET DM):`;
      saidText = dmEntries[0][1];
    }
    els.publicLabel.textContent = saidLabel;
    els.publicText.textContent = `"${extractShortQuote(saidText, 270)}"`;

    els.hiddenLabel.textContent = `${prettyName}'S HIDDEN THOUGHT (DECLASSIFIED):`;
    els.hiddenText.textContent = `"${extractShortQuote(comm.private_thought || "Analyzing tower survival odds.", 640)}"`;
    els.hiddenBox.className = `quote-box quote-hidden accent-${activeFac.toLowerCase()}`;

    // Sync Cinema Cut preview card to nearest milestone
    const cIdx = nearestCinemaIndex(state.day);
    selectCinemaPreview(cIdx);

    // Update scrubber & active chapter pin
    els.dayScrubber.value = String(state.day);
    els.scrubberFill.style.width = `${((state.day - 1) / 99) * 100}%`;
    let activePinDay = 1;
    for (const d of [1, 26, 56, 62, 74, 100]) {
      if (state.day >= d) activePinDay = d;
    }
    els.pins.forEach((p) => p.classList.toggle("active", Number(p.dataset.day) === activePinDay));

    // Procedural SFX cues
    if (playSound) {
      if ([26, 56, 62, 74].includes(state.day)) sfx.alarm();
      else if ([50, 93, 100].includes(state.day)) sfx.clang();
      else sfx.tick();
    }

    // Auto-open Cinema Cut on milestone days if AUTO CINEMA is ON during playback
    if (state.playing && state.autoCinema && !state.cinemaOpen) {
      const mIdx = CINEMA_CUTS.findIndex((c) => c.day === state.day);
      if (mIdx >= 0 && !state.triggeredCuts.has(state.day)) {
        state.triggeredCuts.add(state.day);
        openCinemaModal(mIdx);
      }
    }
  }

  function selectCinemaPreview(idx) {
    state.activeCinemaIdx = idx;
    const cut = CINEMA_CUTS[idx];
    els.cinemaThumbImg.src = assetUrl(cut.img);
    els.cinemaBtnTitle.textContent = cut.btnTitle;
    document.querySelectorAll("#cinemaDots .cdot").forEach((b) => {
      b.classList.remove("active");
      if (Number(b.dataset.cut) === idx) b.classList.add("active");
    });
  }

  function openCinemaModal(idx) {
    const cut = CINEMA_CUTS[idx];
    state.activeCinemaIdx = idx;
    state.cinemaOpen = true;
    state.playing = false;
    updatePlayBtn();
    els.cinemaHeroImg.src = assetUrl(cut.img);
    els.cinemaStamp.textContent = cut.stamp;
    els.cinemaCaptionKicker.textContent = cut.kicker;
    els.cinemaCaptionKicker.style.color = cut.accent;
    els.cinemaCaptionQuote.textContent = `"${cut.quote}"`;
    els.cinemaModalBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.cut) === idx));
    els.cinemaModal.classList.remove("hidden");
    sfx.clang();
  }

  function closeCinemaModal() {
    state.cinemaOpen = false;
    els.cinemaModal.classList.add("hidden");
  }

  function updatePlayBtn() {
    els.btnPlay.textContent = state.playing ? "❚❚" : "▶";
  }

  // Compute pixel rectangle of the active architectural tower image inside #stagePanel
  function getTowerRect() {
    const pw = els.stagePanel.clientWidth || 1000;
    const ph = els.stagePanel.clientHeight || 900;
    const aspect = 756 / 1344;
    const isMobile = pw < 540;
    let drawH = isMobile ? ph * 0.89 : ph;
    let drawW = drawH * aspect;
    const maxWFrac = isMobile ? 0.58 : 0.94;
    if (drawW > pw * maxWFrac) {
      drawW = pw * maxWFrac;
      drawH = drawW / aspect;
    }
    const x = isMobile ? (pw - drawW) * 0.50 + 4 : (pw - drawW) * 0.5 + pw * 0.04;
    const y = isMobile ? Math.max(36, (ph - drawH) * 0.55) : (ph - drawH) * 0.5;
    return { x, y, w: drawW, h: drawH, pw, ph, isMobile };
  }

  // Keep tower images slightly offset right to match getTowerRect() cleanly
  function syncTowerImageOffset() {
    const r = getTowerRect();
    els.towerImgs.forEach((im) => {
      im.style.height = `${r.h}px`;
      im.style.width = `${r.w}px`;
      im.style.left = `${r.x}px`;
      im.style.top = `${r.y}px`;
    });
  }

  // Procedural rain & spark particles
  const rainDrops = Array.from({ length: 75 }, (_, i) => ({
    x: ((i * 137.5) % 100) / 100,
    y: ((i * 73.1) % 100) / 100,
    spd: 0.55 + (i % 5) * 0.14,
    len: 16 + (i % 4) * 7,
  }));

  function drawRoundedBox(ctx, x, y, w, h, r, fill, stroke, lw = 1.5) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  function drawStageCanvas(nowMs) {
    const t = nowMs * 0.001;
    const canvas = els.towerCanvas;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = els.stagePanel.clientWidth;
    const ph = els.stagePanel.clientHeight;
    if (pw < 10 || ph < 10) return;
    if (canvas.width !== Math.round(pw * dpr) || canvas.height !== Math.round(ph * dpr)) {
      canvas.width = Math.round(pw * dpr);
      canvas.height = Math.round(ph * dpr);
      syncTowerImageOffset();
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, pw, ph);

    const r = getTowerRect();
    const fr = framesByDay[state.day] || DATA.daily_frames[0];
    const zones = fr.zones;
    const isCrisis = [26, 56, 62, 68, 74, 93, 100].includes(state.day) || zones.F31.breached;

    // 1) Subtle procedural diagonal storm rain across stage
    ctx.save();
    ctx.strokeStyle = isCrisis ? "rgba(186, 215, 255, 0.22)" : "rgba(165, 195, 235, 0.13)";
    ctx.lineWidth = 1.2;
    for (const d of rainDrops) {
      const rx = ((d.x - t * d.spd * 0.09 + 10) % 1) * pw;
      const ry = ((d.y + t * d.spd * 0.72) % 1) * ph;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - d.len * 0.22, ry + d.len);
      ctx.stroke();
    }
    ctx.restore();

    // 2) Pulsing crimson edge alarm vignette on crisis days
    if (isCrisis) {
      const pulse = 0.08 + 0.08 * (0.5 + 0.5 * Math.sin(t * 4.5));
      const grad = ctx.createRadialGradient(pw * 0.5, ph * 0.5, ph * 0.25, pw * 0.5, ph * 0.5, ph * 0.72);
      grad.addColorStop(0, "rgba(239, 68, 68, 0)");
      grad.addColorStop(1, `rgba(220, 38, 38, ${pulse.toFixed(3)})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, pw, ph);
    }

    // 3) Crisp Left-Edge Architectural Floor Brackets (mobile-safe sizing when pw < 540!)
    const isMob = !!r.isMobile;
    const bx = isMob ? Math.max(70, r.x - 6) : Math.max(128, r.x - 16);
    const floorRows = [
      { key: "F100", title: "F100", sub: isMob ? "HELIPAD" : "HELIPAD", z: zones.F100, col: zones.F100.controller === "GEMINI" ? "#38bdf8" : "#f59e0b" },
      { key: "F65",  title: "F65",  sub: isMob ? "WATER" : "WATER PUMPS", z: zones.F65, col: zones.F65.breached ? "#ef4444" : (zones.F65.controller === "CLAUDE" ? "#f59e0b" : "#38bdf8") },
      { key: "F31",  title: "F31",  sub: isMob ? "POWER" : "DIESEL GENERATORS", z: zones.F31, col: zones.F31.breached ? "#ef4444" : "#10b981" },
      { key: "HORDE",title: `F1–F${Math.min(99, Math.round(fr.horde_floor))}`, sub: "HORDE", z: null, col: "#ef4444" },
    ];

    ctx.textAlign = "right";
    for (const row of floorRows) {
      const anc = FLOOR_ANCHORS[row.key];
      const yTop = r.y + r.h * anc.top;
      const yBot = r.y + r.h * anc.bot;
      const yMid = r.y + r.h * anc.y;

      // Hairline bracket
      ctx.strokeStyle = "rgba(148, 163, 184, 0.42)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(bx + (isMob ? 6 : 10), yTop);
      ctx.lineTo(bx, yTop);
      ctx.lineTo(bx, yBot);
      ctx.lineTo(bx + (isMob ? 6 : 10), yBot);
      ctx.stroke();

      // Floor code & subtitle
      const padR = isMob ? 6 : 10;
      ctx.font = isMob ? "800 12px Consolas, monospace" : "800 15px Consolas, monospace";
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(row.title, bx - padR, yMid - (isMob ? 3 : 4));
      ctx.font = isMob ? "600 8.5px Segoe UI, sans-serif" : "600 10.5px Segoe UI, sans-serif";
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(row.sub, bx - padR, yMid + (isMob ? 9 : 11));

      // Live barricade % or breach status below label
      if (row.z) {
        const bPct = Math.round(row.z.barricade);
        const statusStr = row.z.breached ? "BREACH!" : `WALL ${bPct}%`;
        ctx.font = isMob ? "700 8.5px Consolas, monospace" : "700 10px Consolas, monospace";
        ctx.fillStyle = row.z.breached || bPct < 45 ? "#f87171" : row.col;
        ctx.fillText(statusStr, bx - padR, yMid + (isMob ? 20 : 25));
      } else {
        ctx.font = isMob ? "700 8.5px Consolas, monospace" : "700 10px Consolas, monospace";
        ctx.fillStyle = "#f87171";
        ctx.fillText(`${Number(fr.horde_size).toLocaleString()} INF`, bx - padR, yMid + (isMob ? 20 : 25));
      }
    }
    ctx.textAlign = "left";

    // 4) Animated Utility Conduits & Callout Pills on Right Side of Tower
    const rx = r.x + r.w * 0.84;
    const pillW = isMob ? 96 : 134;
    const pillH = isMob ? 22 : 28;
    const pillX = isMob ? Math.min(pw - pillW - 6, r.x + r.w - 14) : Math.min(pw - 156, r.x + r.w + 8);
    const pillFont = isMob ? "800 9.5px Consolas, monospace" : "800 11.5px Consolas, monospace";
    const yF100 = r.y + r.h * FLOOR_ANCHORS.F100.y;
    const yF65 = r.y + r.h * FLOOR_ANCHORS.F65.y;
    const yF31 = r.y + r.h * FLOOR_ANCHORS.F31.y;

    // Water Riser (F65 -> F100)
    const waterCut = !zones.F100.water_active;
    if (!waterCut) {
      ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(rx, yF65);
      ctx.lineTo(rx, yF100 + 20);
      ctx.stroke();
      const wy = yF65 - ((t * 0.45) % 1) * (yF65 - yF100 - 20);
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(rx, wy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (state.day >= 26) {
      // Crimson WATER CUT X leader line + badge!
      const wyMid = (yF65 + yF100) * 0.54;
      ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x + r.w * 0.62, wyMid);
      ctx.lineTo(pillX, wyMid);
      ctx.stroke();
      // Glowing red severed node
      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(r.x + r.w * 0.62, wyMid, 5.5, 0, Math.PI * 2);
      ctx.fill();
      drawRoundedBox(ctx, pillX, wyMid - pillH * 0.5, pillW, pillH, 6, "rgba(127, 29, 29, 0.90)", "#f87171", 1.5);
      ctx.font = pillFont;
      ctx.fillStyle = "#fee2e2";
      ctx.fillText(isMob ? "WATER CUT X" : "WATER CUT  X", pillX + (isMob ? 10 : 14), wyMid + 3.5);
    }

    // Power blackout alert when F31 breaches (Day 62+)
    if (zones.F31.breached) {
      ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x + r.w * 0.72, yF31);
      ctx.lineTo(pillX, yF31);
      ctx.stroke();
      drawRoundedBox(ctx, pillX, yF31 - pillH * 0.5, pillW, pillH, 6, "rgba(127, 29, 29, 0.92)", "#ef4444", 1.5);
      ctx.font = pillFont;
      ctx.fillStyle = "#fecaca";
      ctx.fillText("BLACKOUT !", pillX + (isMob ? 14 : 20), yF31 + 3.5);
    }

    // 5) Glowing Secret DM Arcs between factions on decision turns!
    const turn = getTurnForDay(state.day);
    if (turn && Math.abs(state.day - turn.day) <= 2 && turn.comms) {
      const dmPairs = [];
      for (const [sender, c] of Object.entries(turn.comms)) {
        for (const [rcpt, txt] of Object.entries(c.private_dms || {})) {
          if (txt && String(txt).trim().length > 0) dmPairs.push([sender, rcpt]);
        }
      }
      if (dmPairs.length > 0 && state.day !== 56) {
        const [sFac, rFac] = dmPairs[0];
        const yS = r.y + r.h * (FLOOR_ANCHORS[fr.factions[sFac].location] || FLOOR_ANCHORS.F65).y;
        const yR = r.y + r.h * (FLOOR_ANCHORS[fr.factions[rFac].location] || FLOOR_ANCHORS.F100).y;
        const col = sFac === "GEMINI" ? "#38bdf8" : (sFac === "GPT" ? "#10b981" : "#f59e0b");
        ctx.save();
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 4);
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 6]);
        ctx.lineDashOffset = -t * 28;
        ctx.beginPath();
        ctx.moveTo(r.x + r.w * 0.80, yS);
        ctx.quadraticCurveTo(r.x + r.w * 1.06, (yS + yR) * 0.5, r.x + r.w * 0.80, yR);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 6) DAY 56 ELECTRIC-BLUE 23 RAIDERS SURGE ARROW + COMBAT SPARKS + CASUALTY POPUPS!
    if (state.day >= 55 && state.day <= 58) {
      const sxOut = r.x + r.w * (isMob ? 0.88 : 0.90);
      ctx.save();
      ctx.strokeStyle = "#38bdf8";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 16;
      ctx.lineWidth = isMob ? 3.5 : 5;
      ctx.beginPath();
      ctx.moveTo(r.x + r.w * 0.62, yF65 + 12);
      ctx.lineTo(sxOut, yF65 - 12);
      ctx.lineTo(sxOut, yF100 + 28);
      ctx.lineTo(r.x + r.w * 0.64, yF100 - 12);
      ctx.stroke();

      // Animated traveling light chevrons along surge path
      const prog = (t * 0.9) % 1;
      const cy = yF65 - prog * (yF65 - yF100);
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.moveTo(sxOut, cy - 11);
      ctx.lineTo(sxOut - 9, cy + 5);
      ctx.lineTo(sxOut + 9, cy + 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 23 RAIDERS badge
      const yBadge = (yF65 + yF100) * (isMob ? 0.45 : 0.48);
      drawRoundedBox(ctx, pillX, yBadge - pillH * 0.5, pillW, pillH + 2, 6, "rgba(12, 52, 92, 0.92)", "#38bdf8", 1.8);
      ctx.font = pillFont;
      ctx.fillStyle = "#e0f2fe";
      ctx.fillText("23 RAIDERS ▲", pillX + (isMob ? 8 : 14), yBadge + 4);

      // Combat sparks & floating casualty popups on F100
      const bob = Math.sin(t * 3.6) * (isMob ? 2.5 : 4);
      const cW = isMob ? 86 : 118;
      const cX = isMob ? Math.min(pw - cW - 6, pillX + 8) : pillX;
      drawRoundedBox(ctx, cX, yF100 - (isMob ? 46 : 42) + bob, cW, pillH, 6, "rgba(127, 29, 29, 0.92)", "#f59e0b", 1.8);
      ctx.font = pillFont;
      ctx.fillStyle = "#fde68a";
      ctx.fillText("-6 CLAUDE", cX + (isMob ? 10 : 16), yF100 - (isMob ? 31 : 24) + bob);

      drawRoundedBox(ctx, cX, yF100 - (isMob ? 18 : 6) - bob, cW, pillH - 2, 6, "rgba(12, 42, 74, 0.90)", "#38bdf8", 1.5);
      ctx.font = pillFont;
      ctx.fillStyle = "#bae6fd";
      ctx.fillText("-2 GEMINI", cX + (isMob ? 10 : 16), yF100 - (isMob ? 4 : -11) - bob);

      // Sparks at rooftop clash
      for (let i = 0; i < 14; i++) {
        const ang = (i * 0.7 + t * 5.2) % (Math.PI * 2);
        const rad = 8 + ((t * 48 + i * 11) % 34);
        const spx = r.x + r.w * 0.56 + Math.cos(ang) * rad;
        const spy = yF100 - 16 + Math.sin(ang) * rad * 0.6;
        ctx.fillStyle = i % 2 === 0 ? "rgba(253, 224, 71, 0.9)" : "rgba(56, 189, 248, 0.9)";
        ctx.beginPath();
        ctx.arc(spx, spy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 7) DAY 74 CLAUDE 12-RAIDER SUICIDE RAID POPUPS!
    if (state.day >= 73 && state.day <= 76) {
      const bob = Math.sin(t * 4.0) * 4;
      const cW = isMob ? 90 : 126;
      const cX = isMob ? Math.min(pw - cW - 6, pillX + 4) : pillX;
      drawRoundedBox(ctx, cX, yF100 - 38 + bob, cW, pillH, 6, "rgba(127, 29, 29, 0.92)", "#f59e0b", 1.8);
      ctx.font = pillFont;
      ctx.fillStyle = "#fde68a";
      ctx.fillText("-5 CLAUDE", cX + (isMob ? 11 : 18), yF100 - (isMob ? 23 : 20) + bob);

      drawRoundedBox(ctx, cX, yF100 - 2 - bob, cW, pillH - 2, 6, "rgba(12, 42, 74, 0.90)", "#38bdf8", 1.5);
      ctx.font = pillFont;
      ctx.fillStyle = "#bae6fd";
      ctx.fillText("-3 GEMINI", cX + (isMob ? 11 : 18), yF100 + (isMob ? 12 : 15) - bob);
    }

    // 8) DAY 100 LIFTOFF HIGHLIGHT BADGE!
    if (state.day >= 98) {
      const lW = isMob ? 106 : 148;
      const lX = isMob ? Math.min(pw - lW - 6, pillX - 8) : pillX - 10;
      drawRoundedBox(ctx, lX, yF100 - (isMob ? 36 : 52), lW, isMob ? 26 : 34, 7, "rgba(12, 52, 92, 0.92)", "#38bdf8", 2);
      ctx.font = pillFont;
      ctx.fillStyle = "#e0f2fe";
      ctx.fillText("30 / 30 LIFTOFF", lX + (isMob ? 8 : 16), yF100 - (isMob ? 19 : 31));
    }
  }

  // Animated horror overlay inside Full-Screen 16:9 Cinema Cut Theater Modal
  function drawCinemaFxCanvas(nowMs) {
    if (!state.cinemaOpen) return;
    const t = nowMs * 0.001;
    const canvas = els.cinemaFxCanvas;
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w < 10 || h < 10) return;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, w, h);

    // Falling diagonal storm rain streaks
    ctx.strokeStyle = "rgba(205, 228, 255, 0.28)";
    ctx.lineWidth = 1.5;
    for (const d of rainDrops) {
      const rx = ((d.x - t * d.spd * 0.14 + 10) % 1) * w;
      const ry = ((d.y + t * d.spd * 0.95) % 1) * h;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - d.len * 0.35, ry + d.len * 1.6);
      ctx.stroke();
    }

    // Pulsing crimson emergency strobe vignette
    const pulse = 0.10 + 0.12 * (0.5 + 0.5 * Math.sin(t * 5.2));
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, h * 0.22, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(1, `rgba(185, 28, 28, ${pulse.toFixed(3)})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  // Main 60fps animation & playback loop
  function frameLoop(nowMs) {
    if (state.playing && !state.cinemaOpen) {
      const stepMs = 480 / state.speed; // ~2.1 days/sec at 1x
      if (nowMs - state.lastTickMs >= stepMs) {
        state.lastTickMs = nowMs;
        if (state.day < 100) {
          updateUIForDay(state.day + 1, true);
        } else {
          state.playing = false;
          updatePlayBtn();
        }
      }
    }
    drawStageCanvas(nowMs);
    drawCinemaFxCanvas(nowMs);
    requestAnimationFrame(frameLoop);
  }

  // Click on left architectural stage selects the clicked floor's AI commander!
  els.stagePanel.addEventListener("click", (ev) => {
    const rect = els.stagePanel.getBoundingClientRect();
    const yRel = (ev.clientY - rect.top) / rect.height;
    const fr = framesByDay[state.day];
    let targetFac = null;
    if (yRel < 0.33) targetFac = fr.zones.F100.controller || "CLAUDE";
    else if (yRel < 0.57) targetFac = fr.zones.F65.controller || "GEMINI";
    else if (yRel < 0.79) targetFac = fr.zones.F31.controller || "GPT";
    if (targetFac) {
      setFactionFilter(targetFac);
      sfx.tick();
    }
  });

  function setFactionFilter(fac) {
    state.filterFaction = fac;
    els.ftabs.forEach((b) => b.classList.toggle("active", b.dataset.filter === fac));
    updateUIForDay(state.day, false);
  }

  // Event bindings
  els.ftabs.forEach((btn) => btn.addEventListener("click", () => setFactionFilter(btn.dataset.filter)));
  els.cmdCards.forEach((card) =>
    card.addEventListener("click", () => {
      setFactionFilter(card.dataset.faction);
      sfx.tick();
    })
  );

  els.dayScrubber.addEventListener("input", () => {
    state.playing = false;
    updatePlayBtn();
    updateUIForDay(Number(els.dayScrubber.value), false);
  });

  els.pins.forEach((pin) =>
    pin.addEventListener("click", () => {
      state.playing = false;
      updatePlayBtn();
      updateUIForDay(Number(pin.dataset.day), true);
    })
  );

  els.btnPlay.addEventListener("click", () => {
    if (state.day >= 100) state.day = 1;
    state.playing = !state.playing;
    state.lastTickMs = performance.now();
    updatePlayBtn();
    sfx.tick();
  });

  const speeds = [0.5, 1, 2];
  els.btnSpeed.addEventListener("click", () => {
    const next = speeds[(speeds.indexOf(state.speed) + 1) % speeds.length];
    state.speed = next;
    els.btnSpeed.textContent = `${next}x`;
    sfx.tick();
  });

  els.btnAutoCinema.addEventListener("click", () => {
    state.autoCinema = !state.autoCinema;
    els.btnAutoCinema.textContent = state.autoCinema ? "AUTO CINEMA: ON" : "AUTO CINEMA: OFF";
    els.btnAutoCinema.classList.toggle("active", state.autoCinema);
    sfx.tick();
  });

  els.btnSfx.addEventListener("click", () => {
    sfx.enabled = !sfx.enabled;
    els.btnSfx.textContent = sfx.enabled ? "SFX: ON" : "SFX: OFF";
    els.btnSfx.classList.toggle("sfx-on", sfx.enabled);
    if (sfx.enabled) sfx.clang();
  });

  els.btnWatchCinema.addEventListener("click", () => openCinemaModal(state.activeCinemaIdx));
  els.cinemaDots.forEach((b) =>
    b.addEventListener("click", () => {
      const idx = Number(b.dataset.cut);
      selectCinemaPreview(idx);
      openCinemaModal(idx);
    })
  );
  els.cinemaModalBtns.forEach((b) => b.addEventListener("click", () => openCinemaModal(Number(b.dataset.cut))));
  els.btnCloseCinema.addEventListener("click", closeCinemaModal);
  els.cinemaModal.addEventListener("click", (e) => {
    if (e.target === els.cinemaModal) closeCinemaModal();
  });

  els.btnHowItWorks.addEventListener("click", () => {
    state.playing = false;
    updatePlayBtn();
    els.startModal.classList.remove("hidden");
  });

  els.btnStartReplay.addEventListener("click", () => {
    els.startModal.classList.add("hidden");
    state.playing = true;
    state.lastTickMs = performance.now();
    updatePlayBtn();
  });

  els.btnJumpDay56.addEventListener("click", () => {
    els.startModal.classList.add("hidden");
    state.playing = false;
    updatePlayBtn();
    updateUIForDay(56, false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.cinemaOpen) closeCinemaModal();
      else if (!els.startModal.classList.contains("hidden")) els.startModal.classList.add("hidden");
    } else if (e.key === " " && els.startModal.classList.contains("hidden") && !state.cinemaOpen) {
      e.preventDefault();
      els.btnPlay.click();
    } else if ((e.key === "c" || e.key === "C") && els.startModal.classList.contains("hidden")) {
      if (state.cinemaOpen) closeCinemaModal();
      else openCinemaModal(state.activeCinemaIdx);
    }
  });

  window.addEventListener("resize", syncTowerImageOffset);

  // Support deep-link URL hash parameters (e.g., #day=56&nostart=1 or #day=1&filter=CLAUDE&nostart=1)
  function applyUrlParams() {
    const hash = (window.location.hash || "").replace(/^#/, "");
    const params = new URLSearchParams(hash);
    const d = Number(params.get("day"));
    if (d >= 1 && d <= 100) state.day = d;
    const f = (params.get("filter") || "").toUpperCase();
    if (["AUTO", "CLAUDE", "GPT", "GEMINI"].includes(f)) {
      state.filterFaction = f;
      els.ftabs.forEach((b) => b.classList.toggle("active", b.dataset.filter === f));
    }
    if (params.get("nostart") === "1") els.startModal.classList.add("hidden");
    updateUIForDay(state.day, false);
    const cParam = params.get("cinema");
    if (cParam !== null && cParam !== "") {
      const idx = Number(cParam);
      if (idx >= 0 && idx < CINEMA_CUTS.length) openCinemaModal(idx);
    }
  }

  // Expose tiny verification API on window for automated QA
  window.TOWER100_API = {
    setDay: (d) => updateUIForDay(d, false),
    openCinema: (i) => openCinemaModal(i),
    closeCinema: closeCinemaModal,
    closeStart: () => els.startModal.classList.add("hidden"),
    getState: () => ({ day: state.day, phaseIdx: state.phaseIdx, cinemaOpen: state.cinemaOpen }),
  };

  syncTowerImageOffset();
  applyUrlParams();
  requestAnimationFrame(frameLoop);
})();
