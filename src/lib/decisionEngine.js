// Side A / Side B — Decision Engine
// Deterministic core with AI-refinement hooks

export const QUESTION_BANK = [
  {
    question_id: "Q001",
    theme: "intent",
    order_weight: 1,
    modes: ["quick", "full"],
    side_a: {
      label: "I want to release something this weekend",
      sublabel: "Speed is everything right now",
      icon: "⚡",
      profile_updates: { primary_intent: "release_fast", urgency_level: "this_week", speed_vs_depth: "speed" },
      confidence_boost: 15,
    },
    side_b: {
      label: "I want proper foundations for 6 months",
      sublabel: "I'd rather get it right the first time",
      icon: "🏗️",
      profile_updates: { primary_intent: "build_foundations", urgency_level: "no_rush", speed_vs_depth: "depth" },
      confidence_boost: 15,
    },
    context_hint: "This shapes everything — your software, workflow, and what to learn first.",
    why_this_matters: "Your urgency level determines whether we optimize for speed or for quality foundations.",
  },
  {
    question_id: "Q002",
    theme: "budget",
    order_weight: 2,
    modes: ["quick", "full"],
    side_a: {
      label: "I squeeze every euro",
      sublabel: "Free or nearly free only — let's see what's possible",
      icon: "💶",
      profile_updates: { budget_range: "zero", quality_expectation: "rough_demo" },
      confidence_boost: 18,
    },
    side_b: {
      label: "I can invest if it actually improves the sound",
      sublabel: "Smart spending, not unlimited — but I'll pay for real quality",
      icon: "💎",
      profile_updates: { budget_range: "mid_50_150" },
      confidence_boost: 12,
    },
    context_hint: "No judgment — the 0€ route is real and complete.",
    why_this_matters: "Budget shapes everything from software to gear. We never recommend more than necessary.",
  },
  {
    question_id: "Q003",
    theme: "style",
    order_weight: 3,
    modes: ["quick", "full"],
    side_a: {
      label: "My voice first",
      sublabel: "Lyrics, flow, delivery — the voice IS the music",
      icon: "🎤",
      profile_updates: { voice_goal: "rap", raw_vs_processed_preference: "raw", primary_intent: "release_fast" },
      confidence_boost: 20,
    },
    side_b: {
      label: "My sound world first",
      sublabel: "Atmosphere, tone, production — the voice sits inside it",
      icon: "🌊",
      profile_updates: { voice_goal: "singing", raw_vs_processed_preference: "processed" },
      confidence_boost: 20,
    },
    context_hint: "This doesn't lock you in — it just sets the starting point.",
    why_this_matters: "Voice-first vs sound-world-first changes your software choice, workflow, and early learning focus.",
  },
  {
    question_id: "Q004",
    theme: "tech",
    order_weight: 4,
    modes: ["quick", "full"],
    side_a: {
      label: "Keep it dead simple",
      sublabel: "I don't want to spend hours learning software",
      icon: "🟢",
      profile_updates: { tech_tolerance: "keep_simple", editing_confidence: "none" },
      confidence_boost: 16,
    },
    side_b: {
      label: "I can learn a real tool",
      sublabel: "I'm willing to invest time if it gives me more power",
      icon: "🔧",
      profile_updates: { tech_tolerance: "can_learn", editing_confidence: "basic" },
      confidence_boost: 16,
    },
    context_hint: "Simple doesn't mean worse — it means a different tool set.",
    why_this_matters: "This decides your software recommendation entirely.",
  },
  {
    question_id: "Q005",
    theme: "environment",
    order_weight: 5,
    modes: ["full"],
    side_a: {
      label: "I mostly record at night",
      sublabel: "Thin walls, sleeping people, silence is non-negotiable",
      icon: "🌙",
      profile_updates: { noise_constraints: "silent_needed", room_constraints: "bedroom" },
      confidence_boost: 14,
    },
    side_b: {
      label: "I can make some noise",
      sublabel: "I have reasonable freedom with sound",
      icon: "🔊",
      profile_updates: { noise_constraints: "some_noise_ok" },
      confidence_boost: 10,
    },
    context_hint: "Noise constraints change your mic recommendation significantly.",
    why_this_matters: "A condenser mic in a bedroom at night is a bad idea. We'll route you correctly.",
  },
  {
    question_id: "Q006",
    theme: "style",
    order_weight: 6,
    modes: ["full"],
    side_a: {
      label: "Raw voice — no effects, just me",
      sublabel: "The texture and imperfection is part of it",
      icon: "🎙️",
      profile_updates: { raw_vs_processed_preference: "raw", quality_expectation: "rough_demo" },
      confidence_boost: 12,
    },
    side_b: {
      label: "Processed voice — I want it polished",
      sublabel: "Tuned, layered, treated — I want that produced sound",
      icon: "✨",
      profile_updates: { raw_vs_processed_preference: "processed", quality_expectation: "decent_home" },
      confidence_boost: 12,
    },
    context_hint: "Both are valid — this changes your plugin and workflow priorities.",
    why_this_matters: "Raw voice needs minimal tools. Processed voice needs a plugin chain and more patience.",
  },
  {
    question_id: "Q007",
    theme: "device",
    order_weight: 7,
    modes: ["full"],
    side_a: {
      label: "Phone only — that's my studio",
      sublabel: "I record, edit, and share all on mobile",
      icon: "📱",
      profile_updates: { device_preference: "mobile", mobile_vs_desktop: "mobile" },
      confidence_boost: 18,
    },
    side_b: {
      label: "Computer — I've got a laptop or desktop",
      sublabel: "I want to work properly with a full setup",
      icon: "💻",
      profile_updates: { device_preference: "desktop", mobile_vs_desktop: "desktop" },
      confidence_boost: 18,
    },
    context_hint: "Mobile-first is completely viable — we'll give you the real mobile path.",
    why_this_matters: "Device choice determines your entire software stack and gear path.",
  },
  {
    question_id: "Q008",
    theme: "learning",
    order_weight: 8,
    modes: ["full"],
    side_a: {
      label: "Guide me clearly",
      sublabel: "Step by step, I'll follow a proven path",
      icon: "🧭",
      profile_updates: { learning_style: "guided", speed_vs_depth: "depth" },
      confidence_boost: 10,
    },
    side_b: {
      label: "Point me in the right direction",
      sublabel: "I'll figure out the details myself",
      icon: "🗺️",
      profile_updates: { learning_style: "self_directed", speed_vs_depth: "speed" },
      confidence_boost: 10,
    },
    context_hint: "This shapes your learning recommendation and how detailed we go.",
    why_this_matters: "Your learning style determines how much hand-holding we build into your plan.",
  },
  {
    question_id: "Q009",
    theme: "ai",
    order_weight: 9,
    modes: ["full"],
    side_a: {
      label: "AI tools? Not right now thanks",
      sublabel: "I want to understand the fundamentals first",
      icon: "🙅",
      profile_updates: { ai_interest_level: "no_thanks" },
      confidence_boost: 8,
    },
    side_b: {
      label: "I'm curious about AI for my voice",
      sublabel: "If it genuinely helps, I want to know",
      icon: "🤖",
      profile_updates: { ai_interest_level: "curious" },
      confidence_boost: 8,
    },
    context_hint: "We'll be honest about when AI actually helps vs when it complicates things.",
    why_this_matters: "AI tools can be genuinely useful or genuinely distracting at this stage — we'll tell you the truth.",
  },
  {
    question_id: "Q010",
    theme: "intent",
    order_weight: 10,
    modes: ["full"],
    side_a: {
      label: "I want speed — ship it",
      sublabel: "Good enough and done beats perfect and never released",
      icon: "🚀",
      profile_updates: { speed_vs_depth: "speed", urgency_level: "this_week" },
      confidence_boost: 10,
    },
    side_b: {
      label: "I want control — do it right",
      sublabel: "I want to understand every step and be deliberate",
      icon: "🎛️",
      profile_updates: { speed_vs_depth: "depth", urgency_level: "this_month" },
      confidence_boost: 10,
    },
    context_hint: "Speed vs control is the fundamental trade-off in every creative tool.",
    why_this_matters: "This determines whether we recommend simple fast-track tools or more powerful DAWs.",
  },
];

// Profile dimension weights for certainty scoring
const DIMENSION_WEIGHTS = {
  primary_intent: 20,
  budget_range: 20,
  voice_goal: 15,
  tech_tolerance: 15,
  device_preference: 12,
  noise_constraints: 8,
  raw_vs_processed_preference: 5,
  learning_style: 5,
};

export function calculateCertaintyScore(profile) {
  let score = 0;
  let maxScore = 0;
  for (const [dim, weight] of Object.entries(DIMENSION_WEIGHTS)) {
    maxScore += weight;
    if (profile[dim] && profile[dim] !== null && profile[dim] !== undefined) {
      score += weight;
    }
  }
  return Math.round((score / maxScore) * 100);
}

export function applyChoice(currentProfile, question, side) {
  const chosen = side === "A" ? question.side_a : question.side_b;
  const updates = chosen.profile_updates || {};
  return { ...currentProfile, ...updates };
}

export function getNextQuestion(profile, answeredIds, mode = "full") {
  const available = QUESTION_BANK.filter(
    (q) =>
      !answeredIds.includes(q.question_id) &&
      q.modes.includes(mode) &&
      q.is_active !== false &&
      matchesConditions(q.conditions, profile)
  );
  return available.sort((a, b) => a.order_weight - b.order_weight)[0] || null;
}

function matchesConditions(conditions, profile) {
  if (!conditions || Object.keys(conditions).length === 0) return true;
  return Object.entries(conditions).every(([key, value]) => profile[key] === value);
}

export function isRouteComplete(profile, answeredIds, mode = "full") {
  const certainty = calculateCertaintyScore(profile);
  if (mode === "quick") return certainty >= 70 || answeredIds.length >= 4;
  return certainty >= 85 || answeredIds.length >= QUESTION_BANK.filter((q) => q.modes.includes(mode)).length;
}

// ============================================================
// DETERMINISTIC RECOMMENDATION ENGINE
// ============================================================

const SOFTWARE_MATRIX = {
  mobile_keep_simple: {
    primary: "GarageBand (iOS)",
    reason: "Free, powerful, designed for mobile, beginner-friendly",
    alternatives: ["Groovepad", "BandLab"],
    avoid: "Pro Tools",
    avoid_reason: "Way too complex for your stage — you'll waste months learning it",
  },
  mobile_can_learn: {
    primary: "FL Studio Mobile",
    reason: "Real DAW on mobile, transferable skills to desktop later",
    alternatives: ["BandLab", "GarageBand (iOS)"],
    avoid: "Ableton",
    avoid_reason: "No mobile version — save it for when you move to desktop",
  },
  desktop_keep_simple_rap: {
    primary: "BandLab (browser/desktop)",
    reason: "Free, collaborative, simple, designed for your exact use case",
    alternatives: ["GarageBand (macOS)", "Audacity"],
    avoid: "Logic Pro",
    avoid_reason: "Great tool but costs money and takes weeks to learn — do that later",
  },
  desktop_can_learn_rap: {
    primary: "FL Studio",
    reason: "Industry standard for rap and beatmaking, intuitive pattern-based workflow",
    alternatives: ["Ableton Live Intro", "Studio One Prime"],
    avoid: "Pro Tools",
    avoid_reason: "Designed for recording engineers, not beatmakers — wrong tool for you",
  },
  desktop_keep_simple_singing: {
    primary: "GarageBand (macOS)",
    reason: "Free for Mac users, designed exactly for singer-songwriter workflow",
    alternatives: ["BandLab", "Audacity"],
    avoid: "Reaper",
    avoid_reason: "Powerful but has a steep learning curve that'll slow you down at this stage",
  },
  desktop_can_learn_singing: {
    primary: "Ableton Live Intro",
    reason: "Best for voice + sound design, huge community, scalable path",
    alternatives: ["Logic Pro", "Studio One Artist"],
    avoid: "Pro Tools",
    avoid_reason: "Designed for studio engineers, not for voice + production creators",
  },
};

const WORKFLOW_MATRIX = {
  mobile_speed_raw: {
    type: "mobile_voice_first",
    label: "Mobile Voice-First",
    description: "Record direct on your phone, minimal processing, export and share the same day.",
    steps: [
      "Open GarageBand or BandLab on your phone",
      "Select a vocal track — no instrument needed",
      "Record your first take in one shot",
      "Light EQ and compression only",
      "Export and share",
    ],
  },
  desktop_speed_raw: {
    type: "desktop_fast_demo",
    label: "Desktop Fast Demo",
    description: "Quick 2-track setup — voice + beat — ready in an afternoon.",
    steps: [
      "Drop an instrumental you already have",
      "Add one vocal track",
      "Record 3 takes, keep the best",
      "Basic EQ, no over-processing",
      "Bounce to MP3 and share",
    ],
  },
  desktop_depth_processed: {
    type: "serious_home_workflow",
    label: "Serious Home Studio",
    description: "Multi-track, processed vocals, structured session workflow.",
    steps: [
      "Set up your project template once",
      "Record dry vocal with proper gain staging",
      "Apply EQ > Compression > De-esser chain",
      "Add reverb and delay on returns",
      "Mix relative to instrumental, render stems",
    ],
  },
  night_silent: {
    type: "late_night_workflow",
    label: "Late Night Quiet Mode",
    description: "Silent recording adapted for noise-constrained environments.",
    steps: [
      "Use a dynamic mic (SM58 or similar) close to mouth",
      "Heavy noise gate before your chain",
      "Record at low levels — fix in mix",
      "Headphone-only monitoring",
      "Process later when you have more time",
    ],
  },
};

const GEAR_MATRIX = {
  zero_budget: [
    {
      name: "Your Phone's Built-in Mic",
      priority: "essential",
      budget_band: "zero",
      why_this: "You already have it. Closer than you think to 'good enough' for demos.",
      requires_purchase: false,
      purchase_urgency: "never",
    },
    {
      name: "Free Earbud Headphones",
      priority: "essential",
      budget_band: "zero",
      why_this: "Good enough for reference listening at this stage.",
      requires_purchase: false,
      purchase_urgency: "never",
    },
  ],
  low_budget_mobile: [
    {
      name: "Rode VideoMicro",
      priority: "recommended",
      budget_band: "low_0_50",
      why_this: "Plugs into phone, huge upgrade over built-in mic, under €60",
      requires_purchase: true,
      purchase_urgency: "soon",
      affiliate_url: "#",
      is_affiliate: true,
    },
  ],
  mid_budget_desktop: [
    {
      name: "Audio-Technica AT2020",
      priority: "essential",
      budget_band: "mid_50_150",
      why_this: "Industry-standard beginner condenser. Clear, warm, doesn't color your voice.",
      requires_purchase: true,
      purchase_urgency: "now",
      affiliate_url: "#",
      is_affiliate: true,
    },
    {
      name: "Focusrite Scarlett Solo",
      priority: "essential",
      budget_band: "mid_50_150",
      why_this: "Best-in-class beginner interface. Plug-and-play, excellent preamp.",
      requires_purchase: true,
      purchase_urgency: "now",
      affiliate_url: "#",
      is_affiliate: true,
    },
  ],
  night_silent_gear: [
    {
      name: "Shure SM7B or SM58",
      priority: "recommended",
      budget_band: "upper_150_300",
      why_this: "Dynamic mic — rejects room noise, perfect for bedroom/night recording.",
      requires_purchase: true,
      purchase_urgency: "soon",
      affiliate_url: "#",
      is_affiliate: true,
    },
    {
      name: "Reflection Filter",
      priority: "optional",
      budget_band: "low_0_50",
      why_this: "Reduces room reflections, makes any space more controllable.",
      requires_purchase: true,
      purchase_urgency: "later",
      affiliate_url: "#",
      is_affiliate: true,
    },
  ],
};

export function generateRecommendation(profile, sessionId) {
  const deviceKey = profile.device_preference === "mobile" ? "mobile" : "desktop";
  const techKey = profile.tech_tolerance === "keep_simple" ? "keep_simple" : "can_learn";
  const voiceKey = ["rap", "spoken_word"].includes(profile.voice_goal) ? "rap" : "singing";
  const speedKey = profile.speed_vs_depth === "speed" ? "speed" : "depth";
  const rawKey = profile.raw_vs_processed_preference === "raw" ? "raw" : "processed";
  const nightMode = profile.noise_constraints === "silent_needed";

  const swKey = `${deviceKey}_${techKey}_${voiceKey}`;
  const wfKey = nightMode
    ? "night_silent"
    : `${deviceKey}_${speedKey}_${rawKey}`;

  const software = SOFTWARE_MATRIX[swKey] || SOFTWARE_MATRIX["desktop_keep_simple_rap"];
  const workflow = WORKFLOW_MATRIX[wfKey] || WORKFLOW_MATRIX["desktop_speed_raw"];

  let gear = [];
  if (profile.budget_range === "zero") {
    gear = GEAR_MATRIX.zero_budget;
  } else if (deviceKey === "mobile") {
    gear = [...GEAR_MATRIX.zero_budget, ...GEAR_MATRIX.low_budget_mobile];
  } else if (nightMode) {
    gear = [...GEAR_MATRIX.zero_budget, ...GEAR_MATRIX.night_silent_gear];
  } else {
    gear = [...GEAR_MATRIX.zero_budget, ...GEAR_MATRIX.mid_budget_desktop];
  }

  const aiVerdict = {
    useful: profile.ai_interest_level !== "no_thanks" && profile.tech_tolerance !== "keep_simple",
    reason:
      profile.ai_interest_level === "no_thanks"
        ? "You chose to focus on fundamentals first — the right call. AI tools add complexity at this stage."
        : profile.tech_tolerance === "keep_simple"
        ? "AI tools can help later, but they add setup complexity at the beginning. Come back to this in 2 months."
        : "AI pitch correction and vocal enhancement tools can genuinely speed up your workflow at your stage.",
    suggested_tools:
      profile.ai_interest_level !== "no_thanks" && profile.tech_tolerance !== "keep_simple"
        ? ["Melodyne (pitch correction)", "Spleeter (stem separation)", "iZotope RX Elements (noise cleanup)"]
        : [],
  };

  const doNotBuyYet = [];
  if (profile.budget_range !== "open") {
    doNotBuyYet.push({ name: "Expensive Condenser Mic (>€200)", reason: "Your room needs treatment first or it'll sound worse than a cheaper option." });
    doNotBuyYet.push({ name: "Full DAW License (>€300)", reason: "Start free. You don't know your workflow preferences yet." });
  }
  if (profile.tech_tolerance === "keep_simple") {
    doNotBuyYet.push({ name: "Complex Plugin Bundles", reason: "You'll never use them at this stage. They're a distraction." });
  }

  const learningRec = {
    first_thing:
      profile.tech_tolerance === "keep_simple"
        ? `Open ${software.primary} and record a 30-second voice note. Don't edit it. Just press record.`
        : `Watch one 20-minute tutorial on ${software.primary} before touching anything else.`,
    capsule_ids: ["beginner-setup-basics", "common-mistakes", "recording-basics"],
    one_day_plan: `Install ${software.primary}, record one complete take, export it. Done. Day one = done.`,
    two_week_plan: `Record every day. Try 3 different mic positions. Learn gain staging. Do 5 full sessions.`,
    two_month_plan: `Have 10 recordings. Know your signal chain. Start learning mixing basics. Consider your first purchase.`,
  };

  const whyThis = `Based on your route: ${deviceKey} device, ${profile.budget_range === "zero" ? "zero budget" : "modest budget"}, ${techKey.replace("_", " ")} tech preference — we optimized for what will actually get you recording in the next 24 hours without wasting money or time on the wrong tools.`;

  const upgradeSteps = [
    { step: 1, label: "Get Recording Quality Up", description: "Better mic + interface or mobile attachment", budget: "€50–€120", products: ["AT2020", "Scarlett Solo"] },
    { step: 2, label: "Fix Your Room", description: "Acoustic treatment basics — panels or moving blankets", budget: "€0–€60", products: ["DIY panels"] },
    { step: 3, label: "Monitoring", description: "Proper headphones for mixing", budget: "€60–€100", products: ["Sony MDR-7506", "Audio-Technica ATH-M50x"] },
    { step: 4, label: "Processing", description: "Plugin bundle or upgrade to paid DAW", budget: "€100–€200", products: ["iZotope Elements", "FL Studio full"] },
  ];

  const confidence = calculateCertaintyScore(profile);

  return {
    route_session_id: sessionId,
    user_id: profile.user_id,
    profile_snapshot: profile,
    confidence_score: confidence,
    profile_summary: buildProfileSummary(profile),
    what_you_can_do_now:
      profile.budget_range === "zero"
        ? "Record your first take on your phone right now. No purchases needed."
        : `Start with free tools while your gear arrives. ${software.primary} is free and ready today.`,
    software_recommendation: software,
    workflow_recommendation: workflow,
    gear_recommendations: gear,
    do_not_buy_yet: doNotBuyYet,
    learning_recommendation: learningRec,
    ai_tools_verdict: aiVerdict,
    upgrade_path: upgradeSteps,
    alternative_routes: [
      {
        label: "The 0€ Route",
        description: "Do everything with what you own right now.",
        budget_band: "zero",
        key_difference: "Lower quality ceiling but zero cost and maximum speed.",
      },
      {
        label: "The Optimal Route",
        description: "Best tools for your profile — no excess, no waste.",
        budget_band: "mid_50_150",
        key_difference: "Higher quality output, slightly more setup time.",
      },
    ],
    why_this_recommendation: whyThis,
    vibe_overlay_applied: profile.genre_overlay_preferences?.[0] || null,
    budget_variant: profile.budget_range === "zero" ? "zero" : profile.budget_range?.includes("50") ? "low" : "mid",
  };
}

function buildProfileSummary(profile) {
  const parts = [];
  if (profile.voice_goal) parts.push(profile.voice_goal.replace("_", " ") + " creator");
  if (profile.device_preference) parts.push(`working on ${profile.device_preference}`);
  if (profile.budget_range === "zero") parts.push("zero budget");
  else if (profile.budget_range) parts.push(`${profile.budget_range.replace(/_/g, " ")} budget`);
  if (profile.noise_constraints === "silent_needed") parts.push("night recording");
  if (profile.tech_tolerance) parts.push(`${profile.tech_tolerance.replace(/_/g, " ")} tech approach`);
  return parts.length > 0 ? `A ${parts.join(", ")}.` : "Creative voice builder.";
}

export function generateUpgradePlan(profile) {
  const ladder = [
    {
      step: 1,
      label: "Start recording today",
      description: "Use phone or computer built-in mic with free software",
      budget_eur: 0,
      priority: "essential",
      category: "software",
      why: "No cost, immediate start, you discover what you actually need",
      skip_reason: null,
    },
    {
      step: 2,
      label: "Upgrade your mic input",
      description: profile.device_preference === "mobile"
        ? "Rode VideoMicro or similar phone-compatible mic (€40–€60)"
        : "Focusrite Scarlett Solo + AT2020 bundle (€130–€150)",
      budget_eur: profile.device_preference === "mobile" ? 50 : 150,
      priority: "high",
      category: "gear",
      why: "Biggest quality jump per euro at this stage",
      skip_reason: "Skip if demo quality is genuinely enough for your goal",
    },
    {
      step: 3,
      label: "Fix your recording space",
      description: "Basic acoustic treatment — reflection filter or moving blankets",
      budget_eur: 30,
      priority: "medium",
      category: "room",
      why: "Room treatment improves mic quality more than upgrading the mic itself",
      skip_reason: "Skip if you're using a dynamic mic in a quiet room",
    },
    {
      step: 4,
      label: "Upgrade your monitoring",
      description: "Sony MDR-7506 or ATH-M50x headphones for honest mixing",
      budget_eur: 80,
      priority: "medium",
      category: "gear",
      why: "You can't mix what you can't hear accurately",
      skip_reason: "Skip if you're only recording demos and not mixing",
    },
    {
      step: 5,
      label: "Invest in processing",
      description: "Plugin bundle or paid DAW upgrade when you know your workflow",
      budget_eur: 150,
      priority: "low",
      category: "software",
      why: "Only useful once you know your signal chain — waste of money before that",
      skip_reason: "Definitely skip until steps 1-4 are solid",
    },
  ];

  return {
    user_id: profile.user_id,
    profile_snapshot: profile,
    ladder,
    wasteful_now: [
      { item_name: "Expensive condenser mic (>€200)", reason: "Your untreated room will make it sound worse than a €80 dynamic mic" },
      { item_name: "Full DAW license (>€200)", reason: "You haven't found your workflow yet. Free tools work until you know what you need." },
      { item_name: "Pop filter alone", reason: "Buy mic + interface first. Pop filter is the last thing you need." },
    ],
    essential_first: "Good mic input (phone attachment or budget interface + mic). Everything else is optional.",
    total_essential_eur: profile.device_preference === "mobile" ? 50 : 150,
    total_optional_eur: 260,
    simulation_50: "Phone mic attachment. Huge quality jump, zero workflow change.",
    simulation_100: "Budget interface + dynamic mic OR full mobile rig. Real recording setup.",
    simulation_250: "Full interface + condenser mic + monitoring headphones + basic acoustic treatment.",
    is_saved: false,
  };
}