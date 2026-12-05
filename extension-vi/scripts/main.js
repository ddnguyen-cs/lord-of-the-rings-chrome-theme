import { getStore, setStore } from "./storage.js";
import { initRealms, shuffleNextScene } from "./realms.js";
import { initWeather } from "./weather.js";
import { initBookmarks } from "./bookmarks.js";
import { LORE_QUOTES } from "./quotes.js";

const NOTES_KEY = "chronicle_notes_v1";
const ENGINE_KEY = "search_engine_v1";

const SHIRE_MONTHS = [
  "Hậu Yule",
  "Solmath",
  "Rethe",
  "Astron",
  "Thrimidge",
  "Tiền Lithe",
  "Hậu Lithe",
  "Wedmath",
  "Halimath",
  "Đông Mờ",
  "Blotmath",
  "Tiền Yule",
];

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60000;
  return Math.floor(diff / 86400000);
}

function initClock() {
  const clockEl = document.getElementById("clockReadout");
  const gregEl = document.getElementById("gregorianDate");
  const shireEl = document.getElementById("shireDate");
  let lastMinuteKey = "";

  function tick() {
    const now = new Date();
    const minuteKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}-${now.getMinutes()}`;
    if (minuteKey !== lastMinuteKey) {
      lastMinuteKey = minuteKey;
      clockEl.textContent = now.toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      gregEl.textContent = now.toLocaleDateString("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const shireMonth = SHIRE_MONTHS[now.getMonth()];
      shireEl.textContent = `Ngày ${now.getDate()} ${shireMonth} · Niên Lịch Xứ Shire`;
    }
    const msToNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds() + 50;
    setTimeout(tick, Math.max(1000, msToNextMinute));
  }

  tick();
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
  const quoteCharacter = document.getElementById("loreQuoteCharacter");
  const quoteAuthor = document.getElementById("loreQuoteAuthor");
  const quoteDay = document.getElementById("loreQuoteDay");
  const nextQuoteBtn = document.getElementById("nextQuoteBtn");
  const notesArea = document.getElementById("chronicleNotes");

  const dayOfYear = getDayOfYear(new Date());
  let idx = (dayOfYear - 1) % LORE_QUOTES.length;
  const renderQuote = () => {
    const q = LORE_QUOTES[idx];
    quoteText.textContent = `“${q.quote}”`;
    if (quoteCharacter) quoteCharacter.textContent = `— ${q.character}`;
    quoteAuthor.textContent = q.author;
    if (quoteDay) quoteDay.textContent = `Ngày ${idx + 1}/${LORE_QUOTES.length}`;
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

  // Generate stars once and paint statically (no rAF loop) so GPU stays idle at 0%
  const starSeeds = Array.from({ length: 72 }, () => ({
    nx: Math.random(),
    ny: Math.random() * 0.65,
    r: 0.7 + Math.random() * 1.3,
    alpha: 0.3 + Math.random() * 0.55,
  }));

  function renderStatic() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);
    for (const s of starSeeds) {
      ctx.fillStyle = `rgba(255, 244, 210, ${s.alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.nx * width, s.ny * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderStatic, 120);
  });
  renderStatic();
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
