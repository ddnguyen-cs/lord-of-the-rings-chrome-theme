import { getStore, setStore } from "./storage.js";
import { initRealms, shuffleNextScene } from "./realms.js";
import { initWeather } from "./weather.js";
import { initBookmarks } from "./bookmarks.js";

const NOTES_KEY = "chronicle_notes_v1";
const ENGINE_KEY = "search_engine_v1";

const SHIRE_MONTHS = [
  "Afteryule",
  "Solmath",
  "Rethe",
  "Astron",
  "Thrimidge",
  "Forelithe",
  "Afterlithe",
  "Wedmath",
  "Halimath",
  "Winterfilth",
  "Blotmath",
  "Foreyule",
];

const LORE_QUOTES = [
  { text: "“All we have to decide is what to do with the time that is given us.”", author: "— Gandalf the Grey" },
  { text: "“Even the smallest person can change the course of the future.”", author: "— Galadriel of Lothlórien" },
  { text: "“Not all those who wander are lost.”", author: "— Bilbo Baggins" },
  { text: "“There is some good in this world, and it’s worth fighting for.”", author: "— Samwise Gamgee" },
  { text: "“Faithless is he that says farewell when the road darkens.”", author: "— Gimli, son of Glóin" },
  { text: "“The wide world is all about you: you can fence yourselves in, but you cannot for ever fence it out.”", author: "— Gildor Inglorion" },
  { text: "“Courage is found in unlikely places.”", author: "— Gildor Inglorion" },
  { text: "“It is a dangerous business, Frodo, going out your door. You step onto the road, and if you don’t keep your feet, there’s no knowing where you might be swept off to.”", author: "— Bilbo Baggins" },
  { text: "“I will not say: do not weep; for not all tears are an evil.”", author: "— Gandalf the White" },
  { text: "“Deeds will not be less valiant because they are unpraised.”", author: "— Aragorn, son of Arathorn" },
  { text: "“I do not love the bright sword for its sharpness, nor the arrow for its swiftness, nor the warrior for his glory. I love only that which they defend.”", author: "— Faramir of Gondor" },
  { text: "“Oft hope is born when all is forlorn.”", author: "— Legolas Greenleaf" },
  { text: "“The world is indeed full of peril, and in it there are many dark places; but still there is much that is fair.”", author: "— Haldir of Lothlórien" },
  { text: "“Little by little, one travels far.”", author: "— J.R.R. Tolkien" },
  { text: "“In sorrow we must go, but not in despair. Behold! We are not bound for ever to the circles of the world, and beyond them is more than memory.”", author: "— Aragorn" },
  { text: "“The burned hand teaches best. After that advice about fire goes to the heart.”", author: "— Gandalf" },
  { text: "“Home is behind, the world ahead, and there are many paths to tread through shadows to the edge of night.”", author: "— Pippin’s Walking Song" },
  { text: "“True courage is about knowing not when to take a life, but when to spare one.”", author: "— Gandalf the Grey" },
];

function initClock() {
  const clockEl = document.getElementById("clockReadout");
  const gregEl = document.getElementById("gregorianDate");
  const shireEl = document.getElementById("shireDate");

  function tick() {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    gregEl.textContent = now.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const shireMonth = SHIRE_MONTHS[now.getMonth()];
    shireEl.textContent = `${now.getDate()} ${shireMonth} · Shire Reckoning`;
  }

  tick();
  setInterval(tick, 1000);
}

async function initSearch() {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const engineSelect = document.getElementById("searchEngine");

  const savedEngine = await getStore(ENGINE_KEY, "google");
  engineSelect.value = savedEngine;

  engineSelect.addEventListener("change", async () => {
    await setStore(ENGINE_KEY, engineSelect.value);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;

    if (/^(https?:\/\/)/i.test(q)) {
      window.location.href = q;
      return;
    }
    if (/^[a-z0-9-]+(\.[a-z]{2,})(\/.*)?$/i.test(q) && !q.includes(" ")) {
      window.location.href = `https://${q}`;
      return;
    }

    const encoded = encodeURIComponent(q);
    const engine = engineSelect.value;
    if (engine === "duckduckgo") {
      window.location.href = `https://duckduckgo.com/?q=${encoded}`;
    } else if (engine === "bing") {
      window.location.href = `https://www.bing.com/search?q=${encoded}`;
    } else {
      window.location.href = `https://www.google.com/search?q=${encoded}`;
    }
  });
}

async function initChronicle() {
  const quoteText = document.getElementById("loreQuoteText");
  const quoteAuthor = document.getElementById("loreQuoteAuthor");
  const nextQuoteBtn = document.getElementById("nextQuoteBtn");
  const notesArea = document.getElementById("chronicleNotes");

  let idx = Math.floor(Math.random() * LORE_QUOTES.length);
  const renderQuote = () => {
    const q = LORE_QUOTES[idx];
    quoteText.textContent = q.text;
    quoteAuthor.textContent = q.author;
  };
  renderQuote();

  nextQuoteBtn.addEventListener("click", () => {
    if (LORE_QUOTES.length <= 1) return;
    let nextIdx = idx;
    while (nextIdx === idx) {
      nextIdx = Math.floor(Math.random() * LORE_QUOTES.length);
    }
    idx = nextIdx;
    renderQuote();
  });

  notesArea.value = await getStore(NOTES_KEY, "");
  let saveTimer = 0;
  notesArea.addEventListener("input", () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      setStore(NOTES_KEY, notesArea.value);
    }, 250);
  });
}

function initStarfield() {
  const canvas = document.getElementById("starfield");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let stars = [];
  let width = 0;
  let height = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(90, Math.max(28, Math.floor((width * height) / 48000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.65,
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.4 + Math.random() * 0.9,
    }));
  }

  let frame = 0;
  function draw(ts) {
    const t = ts * 0.001;
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
      ctx.fillStyle = `rgba(255, 244, 210, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    frame = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  frame = requestAnimationFrame(draw);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!document.hidden && !frame) {
      frame = requestAnimationFrame(draw);
    }
  });
}

function initZenMode() {
  const hideBtn = document.getElementById("hideUiBtn");
  const showBtn = document.getElementById("showUiBtn");
  const zenControls = document.getElementById("zenControls");
  const zenNextBtn = document.getElementById("zenNextSceneBtn");

  function setZen(enabled) {
    document.documentElement.setAttribute("data-zen", String(enabled));
    if (zenControls) zenControls.hidden = !enabled;
  }

  hideBtn?.addEventListener("click", () => setZen(true));
  showBtn?.addEventListener("click", () => setZen(false));
  zenNextBtn?.addEventListener("click", async () => {
    await shuffleNextScene();
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "h" || e.key === "H") {
      const current = document.documentElement.getAttribute("data-zen") === "true";
      setZen(!current);
    } else if (e.key === "Escape" && document.documentElement.getAttribute("data-zen") === "true") {
      setZen(false);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initClock();
  initSearch();
  initRealms();
  initBookmarks();
  initWeather();
  initChronicle();
  initZenMode();

  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(initStarfield, { timeout: 250 });
  } else {
    setTimeout(initStarfield, 120);
  }
});
