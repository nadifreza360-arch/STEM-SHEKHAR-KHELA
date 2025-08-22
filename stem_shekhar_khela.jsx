import React, { useEffect, useMemo, useRef, useState } from "react";

// =============================================
// Ignite Bangladesh Labs — STEM SHIKHAR KHELA
// Bilingual (বাংলা/English), Neurodiversity‑friendly, Visual + Audio, Step Wizard
// Single-file React prototype (Tailwind assumed)
// =============================================

// -------------------- i18n strings --------------------
const STR = {
  bn: {
    brandLine1: "ইগনাইট বাংলাদেশ ল্যাবস",
    brandLine2: "IGNITE BANGLADESH LABs By Nadif Reza • STEM SHIKHAR KHELA",
    brandLine3: "শিশুদের হাতে-কলমে STEM • অটিজম-বান্ধব",
    teacherMode: "শিক্ষক মোড",
    lowDistraction: "লো-ডিস্ট্রাকশন",
    highContrast: "হাই কনট্রাস্ট",
    langToggle: "English",
    pictureMode: "পিকচার মোড",
    searchPh: "অনুসন্ধান করুন… (যেমন: রসায়ন, রকেট)",
    heroTitle: "বাংলায় STEM—ভিজ্যুয়াল + অডিও + স্টেপ উইজার্ড",
    heroSub: "অটিজম-বান্ধব ভিজ্যুয়াল স্কেডিউল, বড় বাটন, আর বোতল রকেট সিমুলেশনসহ।",
    featAudio: "🔊 অডিও নির্দেশনা",
    featVisual: "🧩 ভিজ্যুয়াল সাপোর্ট",
    featSim: "🕹️ সিমুলেশন",
    featWizard: "✅ স্টেপ উইজার্ড",
    featPrint: "📄 প্রিন্ট",
    featTeacher: "👩‍🏫 শিক্ষক টুলস",
    listenIntro: "🔊 পরিচিতি শুনুন",
    back: "← ফিরে যান",
    age: "বয়স",
    time: "সময়",
    minutes: "মিনিট",
    difficulty: "কঠিনতা",
    materialsBD: "উপকরণ (বাংলাদেশে সহজলভ্য)",
    safety: "নিরাপত্তা",
    stepsWizard: "ধাপে ধাপে প্রক্রিয়া (স্টেপ উইজার্ড)",
    interactiveSim: "ইন্টার‍্যাক্টিভ সিমুলেশন",
    visualSupports: "ভিজ্যুয়াল সাপোর্ট (অটিজম/নিউরোডাইভার্স)",
    showAllSteps: "সব ধাপ দেখাও",
    lockSteps: "ধাপ লক (টিক না দিলে ফ্রি নেভিগেশন)",
    prev: "← আগের",
    next: "পরের →",
    printThis: "🖨️ এই পৃষ্ঠা প্রিন্ট করুন",
    classTips: "ক্লাসরুম টিপস (অটিজম-বান্ধব)",
    tip1: "ভিজ্যুয়াল স্কেডিউল দেখান; একবারে একটি ধাপ।",
    tip2: "বড় বাটন/কম টেক্সট ব্যবহার করুন।",
    tip3: "লো-ডিস্ট্রাকশন ও হাই-কনট্রাস্ট প্রয়োজনে চালু করুন।",
    tip4: "মডেলিং করুন; হাতে ধরে দেখান, তারপর ছাত্র চেষ্টা করবে।",
    ttsTest: "🔊 TTS test",
    runTests: "Run tests",
    simNote: "* সরলীকৃত সিমুলেশন — শ্রেণিকক্ষের ধারণার জন্য।",
    sliderAngle: "কোণ (°)",
    sliderWater: "পানি (%)",
    sliderPSI: "চাপ (PSI)",
    launch: "লঞ্চ",
    range: "রেঞ্জ",
    height: "সর্বোচ্চ উচ্চতা",
    v0: "v₀",
    visualBadges: ["ভিজ্যুয়াল স্কেডিউল","বড় বাটন","এক ধাপ এক সময়","শুনে শেখা","লো-ডিস্ট্রাকশন","হাই কনট্রাস্ট"],
    cats: { all: "সব", physics: "পদার্থবিজ্ঞান", chemistry: "রসায়ন", robotics: "রোবটিক্স", biology: "জীববিজ্ঞান", math: "গণিত", fun: "মজার STEM" },
    diff: { easy: "সহজ", medium: "মাঝারি", hard: "কঠিন" },
    introTTS: "স্বাগতম! গল্পের মতো ধাপে ধাপে শিখি—প্রকল্প খুলে Next চাপুন।",
    exportJSON: "Export JSON",
    objectivesTitle: "উদ্দেশ্যসমূহ",
    scheduleTitle: "সময়সূচি",
    checklistTitle: "চেকলিস্ট",
    devChecks: "ডেভ চেক",
    // Cover
    coverTitle: "স্টেম শেখার খেলা",
    coverSubtitle: "ভিজ্যুয়াল + অডিও + গেমের মতো স্টেপ",
    coverEnter: "চলো শুরু করি",
  },
  en: {
    brandLine1: "Ignite Bangladesh Labs",
    brandLine2: "IGNITE BANGLADESH LABs By Nadif Reza • STEM SHIKHAR KHELA",
    brandLine3: "Hands-on STEM for kids • Autism-friendly",
    teacherMode: "Teacher Mode",
    lowDistraction: "Low‑distraction",
    highContrast: "High‑contrast",
    langToggle: "বাংলা",
    pictureMode: "Picture mode",
    searchPh: "Search… (e.g., chemistry, rocket)",
    heroTitle: "STEM in Bangla & English — Visual + Audio + Step Wizard",
    heroSub: "Autism-friendly visual schedule, big buttons, plus a bottle‑rocket simulator.",
    featAudio: "🔊 Audio guidance",
    featVisual: "🧩 Visual supports",
    featSim: "🕹️ Simulation",
    featWizard: "✅ Step wizard",
    featPrint: "📄 Print",
    featTeacher: "👩‍🏫 Teacher tools",
    listenIntro: "🔊 Play Intro",
    back: "← Back",
    age: "Age",
    time: "Time",
    minutes: "min",
    difficulty: "Difficulty",
    materialsBD: "Materials (easy in Bangladesh)",
    safety: "Safety",
    stepsWizard: "Step‑by‑step (Wizard)",
    interactiveSim: "Interactive Simulation",
    visualSupports: "Visual Supports (Autism/ND)",
    showAllSteps: "Show all steps",
    lockSteps: "Lock steps (uncheck to free navigate)",
    prev: "← Previous",
    next: "Next →",
    printThis: "🖨️ Print this page",
    classTips: "Classroom tips (Autism‑friendly)",
    tip1: "Show a visual schedule; one step at a time.",
    tip2: "Use big buttons/less text.",
    tip3: "Use low‑distraction & high‑contrast if needed.",
    tip4: "Model first; then let students try.",
    ttsTest: "🔊 TTS test",
    runTests: "Run tests",
    simNote: "* Simplified simulation — for classroom intuition.",
    sliderAngle: "Angle (°)",
    sliderWater: "Water (%)",
    sliderPSI: "Pressure (PSI)",
    launch: "Launch",
    range: "Range",
    height: "Max height",
    v0: "v₀",
    visualBadges: ["Visual schedule","Big buttons","One step at a time","Learn by listening","Low‑distraction","High‑contrast"],
    cats: { all: "All", physics: "Physics", chemistry: "Chemistry", robotics: "Robotics", biology: "Biology", math: "Math", fun: "Fun STEM" },
    diff: { easy: "Easy", medium: "Medium", hard: "Hard" },
    introTTS: "Welcome! Learn step by step—open any project and press Next.",
    exportJSON: "Export JSON",
    objectivesTitle: "Objectives",
    scheduleTitle: "Schedule",
    checklistTitle: "Checklist",
    devChecks: "Dev checks",
    // Cover
    coverTitle: "STEM SHIKHAR KHELA",
    coverSubtitle: "Visual + Audio + Game-like steps",
    coverEnter: "Enter",
  }
};

// -------------------- TTS (language‑aware) --------------------
function useTTS(lang) {
  const [voices, setVoices] = useState([]);
  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    if (typeof window !== "undefined") { window.speechSynthesis.onvoiceschanged = load; }
  }, []);

  const speak = (text, opts = {}) => {
    if (!("speechSynthesis" in window)) return;
    const utter = new SpeechSynthesisUtterance(text);
    const pick = (want) => voices.find(v => v.lang?.toLowerCase().startsWith(want))
                  || voices.find(v => v.lang?.toLowerCase().includes(want))
                  || voices[0];
    const target = lang === 'bn' ? (pick('bn') || pick('hi') ) : (pick('en') );
    if (target) utter.voice = target;
    utter.lang = target?.lang || (lang==='bn'?'bn-BD':'en-US');
    utter.rate = opts.rate ?? (lang==='bn'?0.95:1.0);
    utter.pitch = opts.pitch ?? 1;
    utter.volume = opts.volume ?? 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };
  return { speak };
}

// -------------------- Small helpers --------------------
function useLocalState(key, initial) { // single declaration only
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(()=>{ try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}

const STEP_ICONS = {
  safety: "🦺", tools: "🧰", water: "💧", valve: "🔩", mount: "🧲", angle: "📐", pump: "🪜", launch: "🚀", observe: "👀", log: "📝", clean: "🧹",
  mix: "🥣", pour: "🫗", foam: "🫧", wait: "⏳", cut: "✂️", motor: "⚙️", wire: "🔌", code: "💻", drive: "🚗", mold: "🧫", label: "🏷️", light: "💡", plant: "🌿", drop: "💧", battery: "🔋", magnet: "🧲", lens:"🔎", paper:"📄"
};

// -------------------- Infographic SVGs --------------------
const BottleRocketSVG = () => (
  <svg viewBox="0 0 220 160" className="w-full h-auto">
    <defs>
      <linearGradient id="gradWater" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3b82f6"/>
        <stop offset="100%" stopColor="#1e40af"/>
      </linearGradient>
      <linearGradient id="gradBody" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#94a3b8"/>
        <stop offset="100%" stopColor="#e2e8f0"/>
      </linearGradient>
    </defs>
    <rect x="0" y="130" width="220" height="30" fill="#065f46" opacity="0.25"/>
    <rect x="90" y="115" width="40" height="10" rx="3" fill="#64748b"/>
    <rect x="100" y="90" width="20" height="30" rx="4" fill="#475569"/>
    <g transform="translate(110, 80)">
      <rect x="-18" y="-50" width="36" height="70" rx="8" fill="url(#gradBody)" stroke="#0f172a" strokeWidth="1"/>
      <rect x="-18" y="-10" width="36" height="30" rx="0" fill="url(#gradWater)" opacity="0.9"/>
      <polygon points="-12,-60 12,-60 0,-75" fill="#94a3b8" stroke="#0f172a" strokeWidth="1"/>
      <rect x="-6" y="-75" width="12" height="10" rx="2" fill="#334155"/>
    </g>
    <g fontSize="10" fill="#0f172a" fontFamily="ui-sans-serif, system-ui">
      <text x="140" y="120">পানি / Water</text>
      <line x1="140" y1="115" x2="122" y2="100" stroke="#0f172a"/>
      <text x="30" y="85">বটল বডি / Bottle</text>
      <line x1="65" y1="82" x2="92" y2="70" stroke="#0f172a"/>
      <text x="150" y="55">নোজ কন / Nose cone</text>
      <line x1="150" y1="58" x2="122" y2="10" stroke="#0f172a"/>
    </g>
  </svg>
);

const VolcanoSVG = () => (
  <svg viewBox="0 0 220 120" className="w-full h-auto">
    <defs>
      <linearGradient id="lava" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f97316"/>
        <stop offset="100%" stopColor="#b91c1c"/>
      </linearGradient>
    </defs>
    <rect x="0" y="90" width="220" height="30" fill="#14532d" opacity="0.3"/>
    <polygon points="30,90 110,20 190,90" fill="#78716c"/>
    <path d="M105 20 L115 20 L120 30 L100 30 Z" fill="#a8a29e"/>
    <path d="M110 30 C105 15, 125 15, 120 30 C140 20, 150 40, 130 45 C120 55, 100 55, 95 45 C75 40, 90 20, 110 30" fill="url(#lava)" opacity="0.8"/>
  </svg>
);

// -------------------- Data: Projects (bilingual) --------------------
// Helper to make bilingual fields quickly
const L = (bn, en) => ({ bn, en });

const PROJECTS = [
  // Existing ones
  {
    id: "bottle-rocket",
    cat: "physics",
    ages: "8–14",
    time: 45,
    difficulty: "medium",
    cover: "bottle",
    title: L("বোতল রকেট","Bottle Rocket"),
    teaser: L("কোণ/পানি/চাপ বদলে রেঞ্জ কীভাবে বদলায়—দেখুন।","See how angle/water/pressure change the range."),
    materials: L([
      "১. ১.৫–২ লিটার সোডা বোতল (প্লাস্টিক)","২. সাইকেলের পাম্প + সুই ভালভ/কর্ক","৩. পানি","৪. টেপ (মাস্কিং/ডাক্ট)","৫. নিরাপত্তা চশমা","৬. খোলা মাঠ/স্কুলের ছাদ (ফাঁকা)"
    ],[
      "1. 1.5–2 L plastic soda bottle","2. Bike pump + needle valve/cork","3. Water","4. Tape (masking/duct)","5. Safety glasses","6. Open field/roof"
    ]),
    safety: L([
      "সবাই ৫–১০ মিটার দূরে থাকবে।","চশমা বাধ্যতামূলক।","বিদ্যুতের তার/রাস্তা থেকে দূরে।"
    ],[
      "Keep 5–10 m distance.","Wear safety glasses.","Stay away from wires/roads."
    ]),
    steps: [
      { title: L("নিরাপত্তা ব্রিফিং","Safety briefing"), detail: L("সবাই চশমা পড়ুন, এলাকা খালি আছে কিনা দেখুন।","Wear glasses; clear the area."), icon: STEP_ICONS.safety },
      { title: L("বোতল প্রস্তুতি","Prepare bottle"), detail: L("স্টিকার খুলে ধুয়ে নিন; ফাটল নেই।","Remove label, clean; no cracks."), icon: STEP_ICONS.clean },
      { title: L("পানি ভরুন","Fill water"), detail: L("৪০–৬০% পানি দিন।","Fill to 40–60% water."), icon: STEP_ICONS.water },
      { title: L("কর্ক/ভালভ লাগান","Fit cork/valve"), detail: L("কর্কে পাম্প সুই ঢুকিয়ে সিল করুন।","Insert pump needle into cork; seal."), icon: STEP_ICONS.valve },
      { title: L("স্ট্যান্ডে বসানো","Mount on stand"), detail: L("বোতল উল্টো করে স্ট্যান্ডে বসান।","Invert bottle; mount on stand."), icon: STEP_ICONS.mount },
      { title: L("কোণ সেট","Set angle"), detail: L("৪৫°–৬০° কোণ ঠিক করুন।","Set 45°–60° angle."), icon: STEP_ICONS.angle },
      { title: L("পাম্প সংযোগ","Connect pump"), detail: L("পাম্প জুড়ুন; সবাই দূরে।","Attach pump; others step back."), icon: STEP_ICONS.pump },
      { title: L("চাপ দিন","Pressurize"), detail: L("৪০–৬০ PSI পর্যন্ত।","Pump to 40–60 PSI."), icon: STEP_ICONS.pump },
      { title: L("লঞ্চ","Launch"), detail: L("৩…২…১… ছেড়ে দিন!","3…2…1… release!"), icon: STEP_ICONS.launch },
      { title: L("পর্যবেক্ষণ","Observe"), detail: L("রেঞ্জ/উচ্চতা নোট করুন।","Note range/height."), icon: STEP_ICONS.observe },
      { title: L("ডাটা লিখুন","Log data"), detail: L("কোণ/PSI/পানি% লিখে রাখুন।","Record angle/PSI/water%."), icon: STEP_ICONS.log },
    ],
    infographic: () => <BottleRocketSVG/>,
    hasSimulation: true,
  },
  {
    id: "volcano",
    cat: "chemistry",
    ages: "6–12",
    time: 30,
    difficulty: "easy",
    cover: "volcano",
    title: L("বেকিং সোডা–ভিনেগার আগ্নেয়গিরি","Vinegar–Baking Soda Volcano"),
    teaser: L("অ্যাসিড–বেস বিক্রিয়ায় ফেনা; নিরাপদ ডেমো।","Acid–base reaction foam; safe demo."),
    materials: L(["বেকিং সোডা","সাদা ভিনেগার","ডিশ সোপ","লাল/কমলা ফুড কালার","মাটি/কাদামাটি","ছোট প্লাস্টিক কাপ"],["Baking soda","White vinegar","Dish soap","Red/orange food color","Clay/mud","Small plastic cup"]),
    safety: L(["চোখে/মুখে না লাগে; খাওয়া যাবে না।"],["Avoid eyes/mouth; do not ingest."]),
    steps: [
      { title: L("মডেল বানাও","Build model"), detail: L("কাদামাটি পাহাড়; মধ্যে কাপ।","Clay hill; cup in the center."), icon: STEP_ICONS.mount },
      { title: L("সোডা যোগ","Add soda"), detail: L("কাপে ২ চামচ।","2 spoons into cup."), icon: STEP_ICONS.mix },
      { title: L("রং+সোপ","Color + soap"), detail: L("ফুড কালার + সোপ।","Add food color + soap."), icon: STEP_ICONS.mix },
      { title: L("ভিনেগার ঢাল","Pour vinegar"), detail: L("ধীরে ঢেলে ফেনা দেখো।","Pour slowly; watch foam."), icon: STEP_ICONS.pour },
      { title: L("পর্যবেক্ষণ","Observe"), detail: L("গ্যাসে ফেনা উপরে উঠে।","CO₂ makes foam rise."), icon: STEP_ICONS.observe },
    ],
    infographic: () => <VolcanoSVG/>,
    hasSimulation: false,
  },

  // NEW: Chemistry — Household titration (indicator via red cabbage)
  {
    id: "titration",
    cat: "chemistry",
    ages: "12–16",
    time: 40,
    difficulty: "medium",
    cover: "chem",
    title: L("টাইট্রেশন (ভিনেগার বনাম বেকিং সোডা)","Titration (Vinegar vs Baking Soda)"),
    teaser: L("রেড ক্যাবেজ ইন্ডিকেটর দিয়ে এন্ডপয়েন্ট ধরো।","Catch the endpoint with red‑cabbage indicator."),
    materials: L([
      "ভিনেগার","বেকিং সোডা দ্রবণ (১ চা চামচ/২০০ml)","রেড ক্যাবেজ জুস (ইন্ডিকেটর)","ড্রপার/চামচ","স্বচ্ছ কাপ","কাগজ ও কলম"
    ],[
      "Vinegar","Baking soda solution (1 tsp/200ml)","Red cabbage juice (indicator)","Dropper/spoon","Clear cups","Paper & pen"
    ]),
    safety: L(["খাওয়া যাবে না; চোখে লাগাবেন না।"],["Do not ingest; avoid contact with eyes."]),
    steps: [
      { title: L("ইন্ডিকেটর প্রস্তুত","Prepare indicator"), detail: L("রেড ক্যাবেজ জুস কাপেঃ বেগুনি হবে।","Put cabbage juice in cup; it’s purple."), icon: STEP_ICONS.mix },
      { title: L("অ্যাসিড সেট","Set acid"), detail: L("অন্য কাপে ভিনেগার।","Vinegar in another cup."), icon: STEP_ICONS.pour },
      { title: L("বেস সেট","Set base"), detail: L("তৃতীয় কাপে সোডা দ্রবণ।","Baking‑soda solution in third cup."), icon: STEP_ICONS.mix },
      { title: L("ড্রপওয়াইজ যোগ","Add dropwise"), detail: L("ভিনেগারে সোডা দ্রবণ ড্রপ করে রং স্থায়ী বদল দেখো।","Add base to acid dropwise until color stays changed."), icon: STEP_ICONS.drop },
      { title: L("এন্ডপয়েন্ট নোট","Note endpoint"), detail: L("বেগুনি→সবুজ/নীল হলে থামো; ড্রপ সংখ্যা লেখো।","Stop at purple→green/blue; log drops."), icon: STEP_ICONS.log },
      { title: L("বিশ্লেষণ","Analyze"), detail: L("আরও ভিনেগার/সোডায় এন্ডপয়েন্ট বদলায়?","Does endpoint shift with more/less vinegar/base?"), icon: STEP_ICONS.observe },
    ],
  },

  // NEW: Physics — Simple pendulum
  {
    id: "pendulum",
    cat: "physics",
    ages: "10–16",
    time: 35,
    difficulty: "easy",
    cover: "physics",
    title: L("সরল দোলক (পেন্ডুলাম)","Simple Pendulum"),
    teaser: L("দৈর্ঘ্য বদলালে সময়কাল কীভাবে বদলায়।","How period changes with length."),
    materials: L(["সূতা","ছোট ওজন","স্কেল","স্টপওয়াচ"],["String","Small mass","Ruler","Stopwatch"]),
    safety: L(["ভাঙা ভার ব্যবহার করবেন না।"],["Avoid sharp/heavy weights."]),
    steps: [
      { title: L("দৈর্ঘ্য সেট","Set length"), detail: L("৫০ সেমি দিয়ে শুরু।","Start with 50 cm."), icon: STEP_ICONS.angle },
      { title: L("ছাড়ো","Release"), detail: L("ছোট কোণে ছাড়ো (≤10°)।","Release at small angle (≤10°)."), icon: STEP_ICONS.launch },
      { title: L("সময় মাপ","Time it"), detail: L("১০টি দোলন = T×10; সময় নাও।","Time 10 swings to get T×10."), icon: STEP_ICONS.log },
      { title: L("দৈর্ঘ্য বদল","Change length"), detail: L("৩০, ৭০ সেমি নিয়ে পুনরাবৃত্তি।","Try 30, 70 cm and repeat."), icon: STEP_ICONS.observe },
      { title: L("গ্রাফ আঁকো","Plot graph"), detail: L("T² বনাম L প্লট করো।","Plot T² vs L."), icon: STEP_ICONS.log },
    ],
  },

  // NEW: Physics — Ohm's Law LED demo
  {
    id: "ohms-law",
    cat: "physics",
    ages: "12–16",
    time: 30,
    difficulty: "easy",
    cover: "physics",
    title: L("ওহ্মের নিয়ম (LED ডেমো)","Ohm's Law (LED Demo)"),
    teaser: L("রেজিস্টর বদলালে উজ্জ্বলতা কীভাবে বদলায়।","Brightness vs resistance."),
    materials: L(["৯V ব্যাটারি","LED","বিভিন্ন রেজিস্টর","ব্রেডবোর্ড/তার"],["9V battery","LED","Varied resistors","Breadboard/wires"]),
    safety: L(["পোলারিটি উল্টো করবেন না; শর্ট নয়।"],["Mind polarity; avoid shorts."]),
    steps: [
      { title: L("সার্কিট বানাও","Build circuit"), detail: L("ব্যাটারি→রেজিস্টর→LED→ব্যাটারি।","Battery→resistor→LED→battery."), icon: STEP_ICONS.light },
      { title: L("পরীক্ষা","Test"), detail: L("উজ্জ্বলতা দেখো।","Observe brightness."), icon: STEP_ICONS.observe },
      { title: L("রেজিস্টর বদল","Swap resistor"), detail: L("মোট Ω বাড়লে আলো কমে।","Higher Ω → dimmer."), icon: STEP_ICONS.wire },
      { title: L("লগ","Log"), detail: L("Ω ও উজ্জ্বলতা/ভোল্টেজ লিখো।","Record Ω and brightness/voltage."), icon: STEP_ICONS.log },
    ],
  },

  // NEW: Physics — Lens focal length (optics)
  {
    id: "lens-focus",
    cat: "physics",
    ages: "12–16",
    time: 30,
    difficulty: "medium",
    cover: "optics",
    title: L("লেন্সের ফোকাল দৈর্ঘ্য","Lens Focal Length"),
    teaser: L("স্যূরচিহ্ন/দূর আলো দিয়ে f মাপ।","Measure f with distant light."),
    materials: L(["উত্তল লেন্স","স্কেল","সাদা কাগজ","সূর্য/দূর আলো"],["Convex lens","Ruler","White paper","Sun/distant light"]),
    safety: L(["সূর্যের আলোতে চোখ লাগাবেন না।"],["Do not look at the sun."]),
    steps: [
      { title: L("কাগজ ধরো","Hold paper"), detail: L("কাগজে উজ্জ্বল বিন্দু ফোকাস।","Focus bright spot on paper."), icon: STEP_ICONS.lens },
      { title: L("লেন্স সরাও","Move lens"), detail: L("স্পট সবচেয়ে ছোট হলে দূরত্ব মাপো।","When spot is smallest, measure distance."), icon: STEP_ICONS.observe },
      { title: L("f = দূরত্ব","Take f"), detail: L("এটাই ফোকাল দৈর্ঘ্য।","That distance is focal length."), icon: STEP_ICONS.log },
    ],
  },

  // NEW: Physics — Electromagnet
  {
    id: "electromagnet",
    cat: "physics",
    ages: "10–16",
    time: 25,
    difficulty: "easy",
    cover: "electro",
    title: L("ইলেক্ট্রোম্যাগনেট","Electromagnet"),
    teaser: L("কয়েল ও ব্যাটারিতে লোহা আকর্ষণ।","Coil + battery makes iron attract."),
    materials: L(["লোহার পেরেক","ইন্সুলেটেড তার","ব্যাটারি","পেপার ক্লিপ"],["Iron nail","Insulated wire","Battery","Paper clips"]),
    safety: L(["গরম হলে ব্যাটারি খুলে নিন।"],["Disconnect if warm."]),
    steps: [
      { title: L("কয়েল প্যাঁচাও","Wrap coil"), detail: L("পেরেকে ৩০–৫০ টার্ন।","30–50 turns on nail."), icon: STEP_ICONS.magnet },
      { title: L("সংযোগ","Connect"), detail: L("তার ব্যাটারিতে জোড়ো।","Connect to battery."), icon: STEP_ICONS.wire },
      { title: L("পরীক্ষা","Test"), detail: L("পেপার ক্লিপ তুলো।","Pick up paper clips."), icon: STEP_ICONS.observe },
    ],
  },

  // NEW: Biology — Leaf transpiration bag
  {
    id: "transpiration",
    cat: "biology",
    ages: "8–14",
    time: 20,
    difficulty: "easy",
    cover: "bio",
    title: L("পাতার ট্রান্সপিরেশন","Leaf Transpiration"),
    teaser: L("প্লাস্টিক ব্যাগে পানি জমবে।","Water collects in a bag."),
    materials: L(["সবুজ পাতা সহ ডাল","স্বচ্ছ প্লাস্টিক ব্যাগ","রাবার ব্যান্ড"],["Leafy twig","Clear plastic bag","Rubber band"]),
    safety: L(["গাছ ক্ষতি করবেন না।"],["Do not harm plants."]),
    steps: [
      { title: L("ব্যাগ পরাও","Bag the leaves"), detail: L("ডালের পাতায় ব্যাগ লাগাও।","Tie bag over leaves."), icon: STEP_ICONS.plant },
      { title: L("সিল করো","Seal"), detail: L("রাবার ব্যান্ডে বন্ধ করো।","Seal with rubber band."), icon: STEP_ICONS.mount },
      { title: L("অপেক্ষা","Wait"), detail: L("১–২ ঘণ্টা রোদে রাখো।","Keep in sun 1–2 h."), icon: STEP_ICONS.wait },
      { title: L("জল দেখো","See water"), detail: L("ফোঁটা জমবে—ট্রান্সপিরেশন।","Drops form—transpiration."), icon: STEP_ICONS.drop },
    ],
  },

  // NEW: Biology — Yeast balloon
  {
    id: "yeast-balloon",
    cat: "biology",
    ages: "8–14",
    time: 30,
    difficulty: "easy",
    cover: "bio",
    title: L("ইস্ট বেলুন","Yeast Balloon"),
    teaser: L("গাঁজনের CO₂ বেলুন ফুলায়।","CO₂ from fermentation inflates a balloon."),
    materials: L(["শুকনা ইস্ট","চিনি","গরম পানি","প্লাস্টিক বোতল","বেলুন"],["Dry yeast","Sugar","Warm water","Plastic bottle","Balloon"]),
    safety: L(["খাবেন না; চোখে লাগাবেন না।"],["Do not ingest; avoid eyes."]),
    steps: [
      { title: L("দ্রবণ","Make solution"), detail: L("পানি+চিনি+ইস্ট বোতলে।","Water+sugar+yeast in bottle."), icon: STEP_ICONS.mix },
      { title: L("বেলুন","Fit balloon"), detail: L("মুখে বেলুন লাগাও।","Fit balloon on neck."), icon: STEP_ICONS.mount },
      { title: L("অপেক্ষা","Wait"), detail: L("উষ্ণ স্থানে রাখো; ফেনা/বেলুন ফুলবে।","Keep warm; balloon inflates."), icon: STEP_ICONS.wait },
      { title: L("নোট","Note"), detail: L("উষ্ণতা বাড়লে গতি বাড়ে।","Warmer → faster."), icon: STEP_ICONS.log },
    ],
  },

  // NEW: Biology — Osmosis egg experiment
  {
    id: "osmosis-egg",
    cat: "biology",
    ages: "10–16",
    time: 1440,
    difficulty: "medium",
    cover: "bio",
    title: L("অসমোসিস: ডিমের খোসা গলিয়ে","Osmosis: Naked Egg"),
    teaser: L("ভিনেগারে খোসা গলে, ডিম বড়/ছোট হয়।","Vinegar dissolves shell; egg swells/shrinks."),
    materials: L(["ডিম","ভিনেগার","সিরাপ/লবণ পানি","কাপ"],["Egg","Vinegar","Syrup/salt water","Cups"]),
    safety: L(["ডিম ভাঙলে পরিষ্কার করুন; খাবেন না।"],["Clean spills; do not eat."]),
    steps: [
      { title: L("খোসা গলাও","Dissolve shell"), detail: L("ডিম ভিনেগারে ২৪ঘণ্টা।","Soak egg in vinegar 24h."), icon: STEP_ICONS.pour },
      { title: L("ধুয়ে নাও","Rinse"), detail: L("খোসা ছাড়ানো জেলির মতো।","Rinse; membrane remains."), icon: STEP_ICONS.clean },
      { title: L("অসমোসিস টেস্ট","Osmosis test"), detail: L("সিরাপ/লবণ পানিতে রেখে আকার বদল দেখো।","Move to syrup/salt water; see size change."), icon: STEP_ICONS.observe },
    ],
  },

  // NEW: Math — Möbius strip
  {
    id: "mobius",
    cat: "math",
    ages: "8–14",
    time: 20,
    difficulty: "easy",
    cover: "math",
    title: L("মোবিয়াস স্ট্রিপ","Möbius Strip"),
    teaser: L("একপিঠা কাগজের বিস্ময়।","A one‑sided paper strip."),
    materials: L(["কাগজের ফিতা","গ্লু/টেপ","কাঁচি","কলম"],["Paper strip","Glue/tape","Scissors","Pen"]),
    safety: L(["কাঁচি সাবধানে।"],["Careful with scissors."]),
    steps: [
      { title: L("ফিতা বানাও","Make strip"), detail: L("কাগজ কেটে ফিতা।","Cut a paper strip."), icon: STEP_ICONS.cut },
      { title: L("অর্ধেক মোচড়","Half‑twist"), detail: L("একবার ১৮০° মোচড় দিয়ে জোড়ো।","Give a 180° twist and join."), icon: STEP_ICONS.angle },
      { title: L("রেখা আঁকো","Draw line"), detail: L("মাঝ বরাবর রেখা—এক পিঠে ঘুরে আসবে।","Draw a line; it comes back."), icon: STEP_ICONS.log },
      { title: L("কেটে দেখো","Cut along"), detail: L("মাঝ বরাবর কাটলে কী হয় দেখো।","Cut along the line; observe."), icon: STEP_ICONS.cut },
    ],
  },

  // NEW: Math — Pythagorean dissection
  {
    id: "pythagoras-pieces",
    cat: "math",
    ages: "10–16",
    time: 30,
    difficulty: "medium",
    cover: "math",
    title: L("পিথাগোরাস: কাগজ কেটে প্রমাণ","Pythagoras: Cut‑and‑prove"),
    teaser: L("স্কোয়ার কেটে পুনর্বিন্যাস।","Cut squares and rearrange."),
    materials: L(["গ্রাফ কাগজ","কাঁচি","গ্লু"],["Graph paper","Scissors","Glue"]),
    safety: L(["কাঁচি সাবধানে।"],["Careful with scissors."]),
    steps: [
      { title: L("ত্রিভুজ আঁকো","Draw triangle"), detail: L("সমকোণী ত্রিভুজ আঁকো।","Draw a right triangle."), icon: STEP_ICONS.angle },
      { title: L("স্কোয়ার আঁকো","Squares"), detail: L("তিন বাহুতে তিন স্কোয়ার।","Squares on all three sides."), icon: STEP_ICONS.log },
      { title: L("কেটে লাগাও","Cut & glue"), detail: L("ছোট দুই স্কোয়ার মিলিয়ে বড় স্কোয়ারে।","Fit small squares into big."), icon: STEP_ICONS.cut },
    ],
  },

  // NEW: Math — Sieve of Eratosthenes
  {
    id: "sieve",
    cat: "math",
    ages: "9–14",
    time: 25,
    difficulty: "easy",
    cover: "math",
    title: L("ইরাটোসথেনিসের চালুনি","Sieve of Eratosthenes"),
    teaser: L("প্রাইম সংখ্যা খোঁজার খেলা।","A game for finding primes."),
    materials: L(["১০০ পর্যন্ত টেবিল","কলম/হাইলাইটার"],["Grid to 100","Pen/highlighter"]),
    safety: L(["N/A"],["N/A"]),
    steps: [
      { title: L("১ বাদ","Cross 1"), detail: L("১ প্রাইম নয়।","1 is not prime."), icon: STEP_ICONS.log },
      { title: L("২ এর গুণিতক","Multiples of 2"), detail: L("সব কেটে দাও।","Cross all."), icon: STEP_ICONS.log },
      { title: L("৩ এর গুণিতক","Multiples of 3"), detail: L("সব কেটে দাও।","Cross all."), icon: STEP_ICONS.log },
      { title: L("পরের প্রাইম","Next primes"), detail: L("৫,৭… দিয়ে চালাও।","Continue with 5,7…"), icon: STEP_ICONS.observe },
    ],
  },

  // NEW: Fun — Popsicle catapult
  {
    id: "catapult",
    cat: "fun",
    ages: "7–12",
    time: 25,
    difficulty: "easy",
    cover: "fun",
    title: L("পপসিকল ক্যাটাপাল্ট","Popsicle‑stick Catapult"),
    teaser: L("ইলাস্টিক এনার্জি → প্রোজেক্টাইল।","Elastic energy → projectile."),
    materials: L(["পপসিকল স্টিক","রাবার ব্যান্ড","বোতলের ঢাকনা","গ্লু"],["Popsicle sticks","Rubber bands","Bottle cap","Glue"]),
    safety: L(["চোখের দিকে ছুঁড়বেন না।"],["Do not aim at faces."]),
    steps: [
      { title: L("স্ট্যাক","Stack"), detail: L("৬–৮ টি স্টিক রাবারে বেঁধে বেস।","Bundle 6–8 sticks as base."), icon: STEP_ICONS.mount },
      { title: L("লিভার","Lever"), detail: L("দুই স্টিক ক্রস করে বেঁধে লিভার।","Cross 2 sticks for lever."), icon: STEP_ICONS.mount },
      { title: L("ক্যাপ","Cap"), detail: L("ঢাকনা গ্লু করে কাপ।","Glue cap as cup."), icon: STEP_ICONS.mix },
      { title: L("লঞ্চ","Launch"), detail: L("চাপ দিয়ে ছাড়ো; দূরত্ব নোট করো।","Press and release; note range."), icon: STEP_ICONS.launch },
    ],
  },

  // NEW: Robotics — Mini RC car (re-added)
  {
    id: "mini-rc",
    cat: "robotics",
    ages: "10–16",
    time: 120,
    difficulty: "medium",
    cover: "rc",
    title: L("মিনি আরসি কার","Mini RC Car"),
    teaser: L("সোজা সার্কিটে নিজের হাতে আরসি কার।","Build a simple RC car."),
    materials: L(["আরডুইনো/ESP32","মাইক্রো গিয়ার মোটর ×2","L298N/DRV8833","৯V/18650","চাকা ×2","চ্যাসিস"],["Arduino/ESP32","Micro gear motor ×2","L298N/DRV8833","9V/18650","Wheels ×2","Chassis"]),
    safety: L(["শর্ট সার্কিট নয়; ব্যাটারি উল্টো লাগাবেন না।"],["Avoid shorts; mind polarity."]),
    steps: [
      { title: L("চ্যাসিস কাট","Cut chassis"), detail: L("কার্ডবোর্ড/অ্যাক্রিলিকে বেস।","Base from cardboard/acrylic."), icon: STEP_ICONS.cut },
      { title: L("মোটর বসাও","Mount motors"), detail: L("দুই মোটর স্ক্রু/টেপে ফিক্স।","Fix two motors."), icon: STEP_ICONS.motor },
      { title: L("ওয়্যারিং","Wiring"), detail: L("মোটর→ড্রাইভার→কন্ট্রোলার।","Motor→driver→controller."), icon: STEP_ICONS.wire },
      { title: L("কোড আপলোড","Upload code"), detail: L("আরডুইনো/ESP32 তে স্কেচ।","Upload sketch to board."), icon: STEP_ICONS.code },
      { title: L("ড্রাইভ টেস্ট","Drive test"), detail: L("ফরোয়ার্ড/টার্ন চেক।","Check forward/turn."), icon: STEP_ICONS.drive },
    ],
  },
];

// -------------------- Rocket Simulation --------------------
function RocketSim({ lowMotion=false, highContrast=false, lang='bn', t }) {
  const canvasRef = useRef(null);
  const [angle, setAngle] = useState(60);
  const [water, setWater] = useState(50);
  const [pressure, setPressure] = useState(50);
  const [launching, setLaunching] = useState(false);
  const [result, setResult] = useState(null);
  const k = 4.2; // tuning constant for viz

  const draw = (path=[]) => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext("2d"); const W = canvas.width, H = canvas.height;
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle = highContrast?"#000":"#e2e8f0"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = highContrast?"#fff":"#94a3b8"; ctx.fillRect(0, H-24, W, 24);
    if (path.length>1){
      ctx.beginPath(); for (let i=0;i<path.length;i++){ const [x,y]=path[i]; if(i===0)ctx.moveTo(x,y); else ctx.lineTo(x,y);} ctx.lineWidth=3; ctx.strokeStyle=highContrast?"#0ff":"#1d4ed8"; ctx.stroke();
    }
    ctx.fillStyle = highContrast?"#fff":"#475569"; ctx.fillRect(36, H-36, 24, 12);
    const last = path[path.length-1] || [48, H-36];
    ctx.save(); ctx.translate(last[0], last[1]); ctx.rotate(-Math.PI/2);
    ctx.fillStyle = highContrast?"#fff":"#cbd5e1"; ctx.fillRect(-6,-18,12,36);
    ctx.fillStyle = highContrast?"#ff0":"#3b82f6"; ctx.fillRect(-6,6,12,10); ctx.restore();
  };

  const simulate = async () => {
    setLaunching(true);
    const canvas = canvasRef.current; if (!canvas) return; const H = canvas.height; const g = 9.8;
    const v0 = k * Math.sqrt(Math.max(1, pressure) * Math.max(0.1, water/100));
    const theta = angle * Math.PI/180; const vx = v0 * Math.cos(theta); const vy = v0 * Math.sin(theta);
    const scale = 4; let t = 0; const dt = 0.06; let x = 48, y = H-36; const startY = y; const path = [[x,y]];
    while (y <= startY && x < 630) {
      const xx = vx * t; const yy = vy * t - 0.5 * g * t * t; x = 48 + xx * scale; y = startY - yy * scale; path.push([x,y]);
      draw(path); if (!lowMotion) await new Promise(r => setTimeout(r, 16)); t += dt; if (t > 8) break;
    }
    const range = (v0*v0*Math.sin(2*theta))/g; const height = (v0*v0*Math.sin(theta)**2)/(2*g);
    setResult({ range: Math.max(0, range).toFixed(1), height: Math.max(0,height).toFixed(1), v0: v0.toFixed(1)});
    setLaunching(false);
  };

  useEffect(() => { draw([]); }, [highContrast]);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div className="lg:col-span-3 p-3 rounded-2xl bg-white/70 backdrop-blur border border-slate-200">
        <canvas ref={canvasRef} width={640} height={300} className="w-full rounded-xl shadow-sm"/>
        <div className="mt-2 text-xs text-slate-600">{t('simNote')}</div>
      </div>
      <div className="lg:col-span-2 p-4 rounded-2xl bg-white/70 border border-slate-200 flex flex-col gap-4">
        <div>
          <label className="text-sm font-semibold">{t('sliderAngle')}: {angle}</label>
          <input type="range" min={15} max={80} value={angle} onChange={e=>setAngle(+e.target.value)} className="w-full"/>
        </div>
        <div>
          <label className="text-sm font-semibold">{t('sliderWater')}: {water}</label>
          <input type="range" min={10} max={90} value={water} onChange={e=>setWater(+e.target.value)} className="w-full"/>
        </div>
        <div>
          <label className="text-sm font-semibold">{t('sliderPSI')}: {pressure}</label>
          <input type="range" min={20} max={80} value={pressure} onChange={e=>setPressure(+e.target.value)} className="w-full"/>
        </div>
        <button onClick={simulate} disabled={launching} className="px-4 py-2 rounded-xl bg-indigo-600 text-white disabled:opacity-50">{launching?"…":""}{t('launch')}</button>
        {result && (
          <div className="text-sm grid grid-cols-3 gap-2">
            <div className="p-2 rounded-xl bg-slate-100">{t('range')} ≈ <span className="font-semibold">{result.range} m</span></div>
            <div className="p-2 rounded-xl bg-slate-100">{t('height')} ≈ <span className="font-semibold">{result.height} m</span></div>
            <div className="p-2 rounded-xl bg-slate-100">{t('v0')} ≈ <span className="font-semibold">{result.v0} m/s</span></div>
          </div>
        )}
      </div>
    </div>
  );
}

// -------------------- Teacher Panel --------------------
function SectionCard({ title, children }){
  return (
    <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
      <div className="font-semibold mb-2">{title}</div>
      {children}
    </div>
  );
}

function TeacherPanel({ onPrint, onExport, t, lang }) {
  const [plan, setPlan] = useLocalState("ibl_plan_v1", {
    title: lang==='bn'? "সপ্তাহ ১: বোতল রকেট" : "Week 1: Bottle Rocket",
    objectives: lang==='bn' ? ["চাপ, থ্রাস্ট, প্রোজেক্টাইল বোঝা","পরিমাপ ও নিরাপত্তা"] : ["Understand pressure, thrust, projectile","Measurement & safety"],
    schedule: lang==='bn' ? [
      { day: "দিন ১", items: ["ধারণা (১০মি)", "ইনফোগ্রাফিক (১০মি)", "সিমুলেশন (১৫মি)", "ডিব্রিফ (৫মি)"] },
      { day: "দিন ২", items: ["উপকরণ (১০মি)", "নিরাপত্তা (১০মি)", "দলভাগ (৫মি)", "প্রস্তুতি (১৫মি)"] },
    ] : [
      { day: "Day 1", items: ["Concept (10m)", "Infographic (10m)", "Simulation (15m)", "Debrief (5m)"] },
      { day: "Day 2", items: ["Materials (10m)", "Safety (10m)", "Teams (5m)", "Prep (15m)"] },
    ],
    checklist: lang==='bn' ? ["চশমা","মাঠ বুকিং","পানি","পাম্প","টেপ","ফার্স্ট-এইড"] : ["Glasses","Field booking","Water","Pump","Tape","First-aid"]
  });

  const addObjective = () => setPlan(p => ({...p, objectives:[...p.objectives, ""]}));
  const addDay = () => setPlan(p => ({...p, schedule:[...p.schedule, {day:(lang==='bn'?`দিন ${p.schedule.length+1}`:`Day ${p.schedule.length+1}`), items:[""]}]}));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <input className="w-full px-3 py-2 rounded-xl border" value={plan.title} onChange={e=>setPlan({...plan, title:e.target.value})}/>
        <button onClick={onPrint} className="px-3 py-2 rounded-xl bg-slate-800 text-white">{t('printThis')}</button>
        <button onClick={()=>onExport(plan)} className="px-3 py-2 rounded-xl bg-slate-200">{t('exportJSON')}</button>
      </div>

      <SectionCard title={t('objectivesTitle')}>
        {plan.objectives.map((o,i)=> (
          <input key={i} className="w-full mb-2 px-3 py-2 rounded-xl border" value={o} onChange={e=>{
            const nx=[...plan.objectives]; nx[i]=e.target.value; setPlan({...plan, objectives:nx});
          }}/>
        ))}
        <button onClick={addObjective} className="px-3 py-2 rounded-xl bg-slate-100">+ {lang==='bn'? 'যোগ করুন':'Add'}</button>
      </SectionCard>

      <SectionCard title={t('scheduleTitle')}>
        {plan.schedule.map((d,di)=> (
          <div key={di} className="mb-3">
            <input className="font-semibold mb-1 px-3 py-2 rounded-xl border" value={d.day} onChange={e=>{
              const nx=[...plan.schedule]; nx[di] = {...d, day:e.target.value}; setPlan({...plan, schedule:nx});
            }}/>
            {d.items.map((it,ii)=> (
              <input key={ii} className="w-full mb-1 px-3 py-2 rounded-xl border" value={it} onChange={e=>{
                const nx=[...plan.schedule]; nx[di] = {...d, items: d.items.map((v,j)=> j===ii? e.target.value: v)}; setPlan({...plan, schedule:nx});
              }}/>
            ))}
            <button onClick={()=>{
              const nx=[...plan.schedule]; nx[di]={...d, items:[...d.items, ""]}; setPlan({...plan, schedule:nx});
            }} className="px-3 py-2 rounded-xl bg-slate-100">+ {lang==='bn'? 'আইটেম':'Item'}</button>
          </div>
        ))}
        <button onClick={addDay} className="px-3 py-2 rounded-xl bg-slate-100">+ {lang==='bn'? 'দিন যোগ':'Add day'}</button>
      </SectionCard>

      <SectionCard title={t('checklistTitle')}>
        <div className="grid grid-cols-2 gap-2">
          {plan.checklist.map((c,i)=> (
            <label key={i} className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 border">
              <input type="checkbox"/>
              <input className="w-full bg-transparent" value={c} onChange={e=>{
                const nx=[...plan.checklist]; nx[i]=e.target.value; setPlan({...plan, checklist:nx});
              }}/>
            </label>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

// -------------------- Step Wizard (Neurodiversity-friendly) --------------------
function StepWizard({ steps, tts, bigButtons=false, autoSpeak=true, lang='bn', pictureMode=false, t }){
  const [i, setI] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [locked, setLocked] = useState(true);
  const current = steps[i];

  useEffect(()=>{ if (autoSpeak && current) tts.speak(`${i+1}. ${current.title[lang]}. ${current.detail[lang]}`); }, [i, autoSpeak, lang]);

  const next = () => setI(v => Math.min(v+1, steps.length-1));
  const prev = () => setI(v => Math.max(v-1, 0));

  return (
    <div className="space-y-3">
      {/* Visual schedule bar */}
      <div className="flex flex-wrap gap-2">
        {steps.map((s,idx)=> (
          <div key={idx} className={`px-2 py-1 rounded-full text-xs border ${idx===i? 'bg-indigo-600 text-white border-indigo-600':'bg-white/70'} whitespace-nowrap`}>{idx+1}. {s.title[lang]}</div>
        ))}
      </div>

      {/* Current step card */}
      <div className="p-4 rounded-2xl border bg-white/70">
        <div className="flex items-center gap-2 font-bold" style={{fontSize: pictureMode? '1.5rem':'1.125rem'}}>
          <span className="text-3xl" aria-hidden>{current?.icon || '🧩'}</span>
          <span>{i+1}. {current?.title[lang]}</span>
        </div>
        {!pictureMode && <p className="mt-2 text-sm">{current?.detail[lang]}</p>}
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={()=>tts.speak(`${current?.title[lang]}. ${current?.detail[lang]}`)} className="px-3 py-2 rounded-xl bg-indigo-600 text-white">🔊</button>
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/70 border text-sm"><input type="checkbox" checked={locked} onChange={e=>setLocked(e.target.checked)}/> {t('lockSteps')}</label>
          <label className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/70 border text-sm"><input type="checkbox" checked={showAll} onChange={e=>setShowAll(e.target.checked)}/> {t('showAllSteps')}</label>
        </div>
        <div className={`mt-3 flex ${bigButtons?'gap-3':'gap-2'} flex-wrap`}>
          <button onClick={prev} className={`px-4 py-3 rounded-2xl border bg-white/70 ${bigButtons?'text-base':'text-sm'}`} disabled={locked && i===0}>{t('prev')}</button>
          <button onClick={next} className={`px-4 py-3 rounded-2xl bg-emerald-600 text-white ${bigButtons?'text-base':'text-sm'}`} disabled={locked && i===steps.length-1}>{t('next')}</button>
        </div>
      </div>

      {/* Show all steps checklist */}
      {showAll && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {steps.map((s,idx)=> (
            <div key={idx} className="p-3 rounded-2xl border bg-white/70">
              <div className="font-semibold flex items-center gap-2"><span className="text-xl">{s.icon || '🧩'}</span> {idx+1}. {s.title[lang]}</div>
              {!pictureMode && <div className="text-sm mt-1">{s.detail[lang]}</div>}
              <button onClick={()=>tts.speak(`${s.title[lang]}. ${s.detail[lang]}`)} className="mt-2 px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs">🔊</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// -------------------- Project Detail --------------------
function ProjectDetail({ project, onBack, tts, lowMotion, highContrast, lang, t, pictureMode }){
  if (!project) return null;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button onClick={onBack} className="px-3 py-2 rounded-xl bg-slate-200">{t('back')}</button>
        <div className="text-xl font-bold">{project.title[lang]}</div>
        <span className="ml-2 text-xs px-2 py-1 rounded-full bg-indigo-50 text-indigo-700">{tCat(project.cat, lang)}</span>
        <span className="ml-1 text-xs px-2 py-1 rounded-full bg-emerald-50 text-emerald-700">{t('age')}: {project.ages}</span>
        {project.time && <span className="ml-1 text-xs px-2 py-1 rounded-full bg-amber-50 text-amber-700">{t('time')}: {project.time} {t('minutes')}</span>}
        {project.difficulty && <span className="ml-1 text-xs px-2 py-1 rounded-full bg-rose-50 text-rose-700">{t('difficulty')}: {STR[lang].diff[project.difficulty]}</span>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-4 rounded-2xl bg-white/70 border border-slate-200">
          {project.infographic?.()}
        </div>
        <div className="p-4 rounded-2xl bg-white/70 border border-slate-200">
          <div className="font-semibold mb-2">{t('materialsBD')}</div>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {project.materials[lang].map((m,i)=> <li key={i}>{m}</li>)}
          </ul>
          <div className="mt-3 font-semibold">{t('safety')}</div>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {project.safety[lang].map((s,i)=> <li key={i}>{s}</li>)}
          </ul>
        </div>
      </div>

      {/* Step-by-step wizard */}
      <SectionCard title={t('stepsWizard')}>
        <StepWizard steps={project.steps} tts={tts} bigButtons autoSpeak lang={lang} pictureMode={pictureMode} t={t}/>
      </SectionCard>

      {/* Simulation for rocket */}
      {project.id === "bottle-rocket" && (
        <SectionCard title={t('interactiveSim')}>
          <RocketSim lowMotion={lowMotion} highContrast={highContrast} lang={lang} t={t}/>
        </SectionCard>
      )}

      {/* Visual supports */}
      <SectionCard title={t('visualSupports')}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-sm">
          {STR[lang].visualBadges.map((txt,i)=> (
            <div key={i} className="p-3 rounded-2xl border bg-white/70 text-center">
              <div className="text-3xl">{"🗓️🖱️1️⃣🔊🧘‍♀️🌓".split("")[i]}</div>
              <div className="mt-1 font-medium">{txt}</div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}

// -------------------- Category helpers --------------------
function tCat(catKey, lang){ return STR[lang].cats[catKey] || catKey; }

// -------------------- Project Grid --------------------
function ProjectGrid({ items, onOpen, lang }){
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {items.map(p => (
        <button key={p.id} onClick={()=>onOpen(p)} className="text-left p-4 rounded-2xl bg-white/70 border border-slate-200 hover:shadow-md transition">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-2xl text-white">
              {p.cover === "bottle" ? "🚀" : p.cover === "volcano" ? "🌋" : p.cover === "rc" ? "🚗" : p.cover === "bio" ? "🧫" : p.cover === "physics" ? "⚙️" : p.cover === "chem" ? "⚗️" : p.cover === "math" ? "📐" : p.cover === "optics" ? "🔎" : p.cover === "electro" ? "🧲" : p.cover === "fun" ? "🎯" : "🎓"}
            </div>
            <div>
              <div className="font-semibold">{p.title[lang]}</div>
              <div className="text-xs text-slate-600">{tCat(p.cat, lang)} • {STR[lang].diff[p.difficulty]}</div>
            </div>
          </div>
          <div className="mt-3 text-sm text-slate-700 line-clamp-2">{p.teaser?.[lang]}</div>
        </button>
      ))}
    </div>
  );
}

// -------------------- Dev Self-Tests (basic) --------------------
function DevSelfTest({ t, lang }){
  const [results, setResults] = useState([]);
  const { speak } = useTTS(lang);

  const run = async () => {
    const out = [];
    try{ out.push({name:'TTS available', pass: 'speechSynthesis' in window}); }catch{ out.push({name:'TTS available', pass:false}); }
    try{
      const steps=[{title:L('ধাপ ১','Step 1'), detail:L('টেস্ট','Test')}, {title:L('ধাপ ২','Step 2'), detail:L('টেস্ট','Test')}];
      out.push({name:'StepWizard bilingual data', pass: steps[0].title.bn && steps[0].title.en});
    }catch{ out.push({name:'StepWizard bilingual data', pass:false}); }
    try{
      const k=4.2, pressure=50, water=50, v0 = k*Math.sqrt(pressure*(water/100));
      out.push({name:'RocketSim math', pass: Number.isFinite(v0) && v0>0});
    }catch{ out.push({name:'RocketSim math', pass:false}); }
    setResults(out);
  };

  return (
    <SectionCard title={t('devChecks')}>
      <div className="flex gap-2 mb-2">
        <button onClick={run} className="px-3 py-2 rounded-xl bg-slate-800 text-white">{t('runTests')}</button>
        <button onClick={()=>speak(lang==='bn'?'টিটিএস টেস্ট':'TTS test')} className="px-3 py-2 rounded-xl bg-indigo-600 text-white">{t('ttsTest')}</button>
      </div>
      <ul className="list-disc pl-5 text-sm">
        {results.map((r,idx)=> <li key={idx}>{r.name}: <span className={r.pass? 'text-emerald-700':'text-rose-700'}>{r.pass? 'PASS':'FAIL'}</span></li>)}
      </ul>
    </SectionCard>
  );
}

// -------------------- COVER PAGE --------------------
function Cover({ lang, setLang, onEnter }){
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-600 via-cyan-600 to-emerald-500 text-white">
      {/* floating STEM icons */}
      <div className="absolute inset-0 opacity-25 select-none pointer-events-none">
        <div className="grid grid-cols-6 gap-6 p-6 text-5xl">
          {"🔬⚗️📐🧪🧲🔭💡🤖🧬📊🛰️🔋🔎🧯🧮⚙️".split("").map((ch,i)=> (
            <div key={i} className="animate-pulse" style={{animationDelay:`${i*80}ms`}}>{ch}</div>
          ))}
        </div>
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-sm font-medium">IGNITE BANGLADESH LABs • By Nadif Reza</div>
        <h1 className="mt-6 text-4xl md:text-6xl font-black tracking-tight drop-shadow">{STR[lang].coverTitle}</h1>
        <p className="mt-3 text-base md:text-lg opacity-90">{STR[lang].coverSubtitle}</p>
        <div className="mt-6 flex items-center gap-3">
          <button onClick={onEnter} className="px-6 py-3 rounded-2xl bg-white text-slate-900 font-bold shadow-md hover:shadow-lg active:scale-[.99]">{STR[lang].coverEnter} →</button>
          <button onClick={()=>setLang(lang==='bn'?'en':'bn')} className="px-4 py-3 rounded-2xl bg-white/20 border border-white/40">{STR[lang].langToggle}</button>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          {[STR[lang].featAudio, STR[lang].featVisual, STR[lang].featSim, STR[lang].featWizard].map((x,i)=> (
            <div key={i} className="px-3 py-2 rounded-xl bg-white/15 border border-white/30">{x}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

// -------------------- Main App --------------------
export default function App(){
  const [lang, setLang] = useLocalState('ibl_lang','bn');
  const [cover, setCover] = useLocalState('ibl_cover_shown', true);
  const { speak } = useTTS(lang);
  const t = (key) => STR[lang][key];

  const [query, setQuery] = useState("");
  const [cat, setCat] = useState('all');
  const [teacher, setTeacher] = useState(false);
  const [lowMotion, setLowMotion] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [pictureMode, setPictureMode] = useState(false);
  const [open, setOpen] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter(p => (cat === 'all' || p.cat === cat) && (!q || p.title.bn.toLowerCase().includes(q) || p.title.en.toLowerCase().includes(q)));
  }, [query, cat]);

  const onPrint = () => window.print();
  const onExport = (obj) => {
    const blob = new Blob([JSON.stringify(obj, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "lesson-plan.json"; a.click(); URL.revokeObjectURL(url);
  };

  // If cover page is showing, render only cover
  if (cover) {
    return <Cover lang={lang} setLang={setLang} onEnter={()=>setCover(false)} />;
  }

  return (
    <div className={`min-h-screen ${highContrast?"bg-black text-white":"bg-gradient-to-b from-cyan-50 via-white to-indigo-50 text-slate-900"}`}>
      <header className="sticky top-0 z-10 backdrop-blur bg-white/50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white">🔬</div>
            <div>
              <div className="font-extrabold tracking-tight">{t('brandLine1')}</div>
              <div className="text-xs opacity-75">{t('brandLine2')}</div>
              <div className="text-xs opacity-75">{t('brandLine3')}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button onClick={()=>setLang(lang==='bn'?'en':'bn')} className="px-2 py-1 rounded-xl bg-white/70 border">{t('langToggle')}</button>
            <label className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white/70 border"><input type="checkbox" checked={teacher} onChange={e=>setTeacher(e.target.checked)}/> <span>{t('teacherMode')}</span></label>
            <label className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white/70 border"><input type="checkbox" checked={lowMotion} onChange={e=>setLowMotion(e.target.checked)}/> <span>{t('lowDistraction')}</span></label>
            <label className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white/70 border"><input type="checkbox" checked={highContrast} onChange={e=>setHighContrast(e.target.checked)}/> <span>{t('highContrast')}</span></label>
            <label className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white/70 border"><input type="checkbox" checked={pictureMode} onChange={e=>setPictureMode(e.target.checked)}/> <span>{t('pictureMode')}</span></label>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('searchPh')} className="flex-1 px-4 py-2 rounded-2xl border bg-white/70" />
          <select value={cat} onChange={e=>setCat(e.target.value)} className="px-3 py-2 rounded-2xl border bg-white/70">
            {['all','physics','chemistry','robotics','biology','math','fun'].map(c => <option key={c} value={c}>{tCat(c, lang)}</option>)}
          </select>
          <button onClick={()=>speak(STR[lang].introTTS)} className="px-4 py-2 rounded-2xl bg-indigo-600 text-white">{t('listenIntro')}</button>
        </div>

        {!open ? (
          <>
            <div className={`mb-6 p-5 rounded-3xl border ${highContrast?"bg-black border-white/30":"bg-white/70 border-slate-200"}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-extrabold leading-tight">{t('heroTitle')}</h1>
                  <p className="mt-2 text-sm lg:text-base opacity-80">{t('heroSub')}</p>
                </div>
                <div className="p-3 rounded-2xl bg-gradient-to-br from-cyan-100 to-indigo-100 border border-slate-200">
                  <div className="grid grid-cols-3 gap-3 text-center text-sm">
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featAudio')}</div>
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featVisual')}</div>
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featSim')}</div>
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featWizard')}</div>
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featPrint')}</div>
                    <div className="p-3 rounded-2xl bg-white/80 border">{t('featTeacher')}</div>
                  </div>
                </div>
              </div>
            </div>
            <ProjectGrid items={filtered} onOpen={setOpen} lang={lang}/>
            <div className="mt-6"><DevSelfTest t={t} lang={lang}/></div>
          </>
        ) : (
          <ProjectDetail project={open} onBack={()=>setOpen(null)} tts={{speak}} lowMotion={lowMotion} highContrast={highContrast} lang={lang} t={t} pictureMode={pictureMode}/>
        )}

        {teacher && (
          <div className="mt-8">
            <h2 className="text-xl font-bold mb-3">👩‍🏫 {t('featTeacher')}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2">
                <TeacherPanel onPrint={onPrint} onExport={onExport} t={t} lang={lang}/>
              </div>
              <div className="space-y-4">
                <SectionCard title={t('classTips')}>
                  <ul className="list-disc pl-5 text-sm space-y-1">
                    <li>{t('tip1')}</li>
                    <li>{t('tip2')}</li>
                    <li>{t('tip3')}</li>
                    <li>{t('tip4')}</li>
                  </ul>
                </SectionCard>
                <SectionCard title={t('featPrint')}>
                  <button onClick={onPrint} className="px-3 py-2 rounded-xl bg-indigo-600 text-white w-full">{t('printThis')}</button>
                  <div className="text-xs opacity-70 mt-2">PWA/Print‑friendly layout.</div>
                </SectionCard>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className={`${highContrast?"bg-black border-t border-white/20":"bg-white/60 border-t border-slate-200"}`}>
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Ignite Bangladesh Labs • IGNITE BANGLADESH LABs By Nadif Reza • STEM SHIKHAR KHELA</div>
          <div className="opacity-80">{lang==='bn'?"নিরাপত্তা নিশ্চিত করুন • অভিভাবক/শিক্ষকের তত্ত্বাবধানে করুন":"Ensure safety • Adult supervision required"}</div>
        </div>
      </footer>

      <style>{`
        @media print {
          header, .no-print { display:none !important; }
          main { padding: 0 !important; }
          footer { display:none !important; }
          body { background: white !important; }
        }
      `}</style>
    </div>
  );
}
