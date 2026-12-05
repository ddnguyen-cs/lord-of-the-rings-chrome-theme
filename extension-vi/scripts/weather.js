import { getStore, setStore } from "./storage.js";

const CACHE_KEY = "weather_cache_v2";
const LOCATION_KEY = "weather_location_v1";
const UNIT_KEY = "weather_unit_v1";
const VIEW_KEY = "weather_view_v1";
const WEATHER_BOOT_KEY = "me_weather_boot_v1";
const CACHE_TTL_MS = 15 * 60 * 1000;

function readWeatherBoot() {
  try {
    const raw = localStorage.getItem(WEATHER_BOOT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeWeatherBoot(payload) {
  try {
    localStorage.setItem(WEATHER_BOOT_KEY, JSON.stringify(payload));
  } catch {
    // Bỏ qua lỗi hạn mức lưu trữ
  }
}

const DEFAULT_LOCATION = {
  name: "TP. Hồ Chí Minh",
  lat: 10.8231,
  lon: 106.6297,
};

const WMO_MAP = {
  0: { label: "Trời Quang Đãng", lore: "Bầu Trời Quang Đãng Trên Thung Lũng Rivendell", icon: "sun" },
  1: { label: "Ít Mây", lore: "Ánh Tinh Quang Dịu Hiền của Varda", icon: "sun" },
  2: { label: "Mây Thưa", lore: "Làn Mây Trôi Lững Lờ Trên Đỉnh Gondor", icon: "partly" },
  3: { label: "U Ám", lore: "Bức Màn Xám của Dãy Núi Sương Mù", icon: "cloud" },
  45: { label: "Sương Mù", lore: "Sương Khói Bàng Bạc Vùng Barrow-downs", icon: "fog" },
  48: { label: "Sương Giá", lore: "Băng Sương Trên Đèo Caradhras", icon: "fog" },
  51: { label: "Mưa Phùn Nhẹ", lore: "Hạt Sương Mỏng Rừng Lothlórien", icon: "rain" },
  53: { label: "Mưa Phùn", lore: "Làn Mưa Bạc Xứ Lindon", icon: "rain" },
  55: { label: "Mưa Phùn Dày", lore: "Mưa Mù Bao Phủ Thị Trấn Bree", icon: "rain" },
  61: { label: "Mưa Nhẹ", lore: "Cơn Mưa Rào Nhẹ Trên Xứ Shire", icon: "rain" },
  63: { label: "Mưa Vừa", lore: "Cơn Mưa Ngang Qua Thảo Nguyên Riddermark", icon: "rain" },
  65: { label: "Mưa Lớn", lore: "Mưa Xối Xả Tại Hẻm Núi Helm", icon: "rain" },
  71: { label: "Tuyết Nhẹ", lore: "Tuyết Rơi Trên Đèo Hồng Sơn", icon: "snow" },
  73: { label: "Tuyết Vừa", lore: "Mùa Đông Băng Giá Xứ Forochel", icon: "snow" },
  75: { label: "Tuyết Dày", lore: "Bão Tuyết Trên Đỉnh Caradhras", icon: "snow" },
  80: { label: "Mưa Rào", lore: "Cơn Giông Thoáng Qua Cảng Pelargir", icon: "rain" },
  81: { label: "Mưa Rào Vừa", lore: "Gió Biển Dâng Từ Vịnh Belfalas", icon: "rain" },
  82: { label: "Mưa Rào Dữ Dội", lore: "Cuồng Phong Trên Dòng Sông Anduin", icon: "storm" },
  95: { label: "Dông Sét", lore: "Sấm Rền Vang Dãy Núi Sương Mù", icon: "storm" },
  96: { label: "Dông Kèm Mưa Đá", lore: "Cơn Thịnh Nộ của Núi Lửa Orodruin", icon: "storm" },
  99: { label: "Bão Lớn", lore: "Bóng Tối & Thiên Lôi Vùng Mordor", icon: "storm" },
};

function getWeatherIconSvg(kind, isDay = true) {
  if (kind === "sun" && !isDay) {
    return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
      <path d="M40 14a18 18 0 1 0 10 31.8A15 15 0 0 1 40 14Z" fill="currentColor" fill-opacity="0.16"/>
      <circle cx="44" cy="20" r="1.8" fill="currentColor"/>
      <circle cx="50" cy="28" r="1.4" fill="currentColor"/>
    </svg>`;
  }
  switch (kind) {
    case "sun":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <circle cx="32" cy="32" r="11" fill="currentColor" fill-opacity="0.18"/>
        <path d="M32 8v7M32 49v7M8 32h7M49 32h7M15 15l5 5M44 44l5 5M15 49l5-5M44 20l5-5"/>
      </svg>`;
    case "partly":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <circle cx="24" cy="24" r="8" fill="currentColor" fill-opacity="0.16"/>
        <path d="M24 10v4M10 24h4M14 14l3 3M34 14l-3 3"/>
        <path d="M22 46h24a8 8 0 0 0 1.4-15.8A11 11 0 0 0 26 27a9 9 0 0 0-4 19Z" fill="currentColor" fill-opacity="0.14"/>
      </svg>`;
    case "fog":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <path d="M16 32h28a7 7 0 0 0 1.2-13.8A10 10 0 0 0 26 16a8 8 0 0 0-10 16Z" fill="currentColor" fill-opacity="0.12"/>
        <path d="M12 40h40M16 47h32M20 54h24"/>
      </svg>`;
    case "rain":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <path d="M18 38h28a8 8 0 0 0 1.3-15.9A11 11 0 0 0 25.5 19 9 9 0 0 0 18 38Z" fill="currentColor" fill-opacity="0.14"/>
        <path d="M22 45l-3 8M32 45l-3 8M42 45l-3 8"/>
      </svg>`;
    case "storm":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 36h28a8 8 0 0 0 1.3-15.9A11 11 0 0 0 25.5 17 9 9 0 0 0 18 36Z" fill="currentColor" fill-opacity="0.16"/>
        <path d="M33 38l-5 9h7l-4 10" stroke="#f2d57a"/>
      </svg>`;
    case "snow":
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <path d="M18 36h28a8 8 0 0 0 1.3-15.9A11 11 0 0 0 25.5 17 9 9 0 0 0 18 36Z" fill="currentColor" fill-opacity="0.14"/>
        <circle cx="23" cy="46" r="1.8" fill="currentColor"/>
        <circle cx="33" cy="51" r="1.8" fill="currentColor"/>
        <circle cx="43" cy="46" r="1.8" fill="currentColor"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
        <path d="M18 42h28a9 9 0 0 0 1.5-17.8A12 12 0 0 0 24.5 21 10 10 0 0 0 18 42Z" fill="currentColor" fill-opacity="0.15"/>
      </svg>`;
  }
}

function classifyUv(uv) {
  if (uv < 3) return { tier: "Thấp", lore: "Ánh Sáng Êm Dịu Xứ Aman", color: "var(--status-good)", pct: Math.max(8, (uv / 12) * 100) };
  if (uv < 6) return { tier: "Trung Bình", lore: "Nắng Ấm Xứ Shire", color: "var(--status-moderate)", pct: (uv / 12) * 100 };
  if (uv < 8) return { tier: "Cao", lore: "Ánh Dương Rực Rỡ của Anor", color: "var(--status-high)", pct: (uv / 12) * 100 };
  if (uv < 11) return { tier: "Rất Cao", lore: "Nắng Gắt Giữa Trưa Trên Đất Rohan", color: "var(--status-very-high)", pct: (uv / 12) * 100 };
  return { tier: "Cực Đoan", lore: "Con Mắt Rực Lửa của Thái Dương", color: "var(--status-extreme)", pct: 100 };
}

function classifyAqi(aqi) {
  if (aqi <= 50) return { tier: "Tốt", lore: "Làn Gió Trong Lành Xứ Shire", color: "var(--status-good)", pct: Math.max(8, (aqi / 300) * 100) };
  if (aqi <= 100) return { tier: "Trung Bình", lore: "Làn Sương Nhẹ Thung Lũng", color: "var(--status-moderate)", pct: (aqi / 300) * 100 };
  if (aqi <= 150) return { tier: "Nhạy Cảm", lore: "Làn Khói Mờ Xứ Isengard", color: "var(--status-high)", pct: (aqi / 300) * 100 };
  if (aqi <= 200) return { tier: "Xấu", lore: "Màn Khói Rừng Fangorn", color: "var(--status-very-high)", pct: (aqi / 300) * 100 };
  return { tier: "Nguy Hại", lore: "Tro Tàn Núi Lửa Orodruin", color: "var(--status-extreme)", pct: Math.min(100, (aqi / 300) * 100) };
}

function formatTemp(celsius, unit) {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return "--°";
  const val = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(val)}°${unit}`;
}

function formatShortTemp(celsius, unit) {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return "--°";
  const val = unit === "F" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(val)}°`;
}

async function fetchOpenMeteo(lat, lon) {
  const forecastUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,uv_index` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=8`;

  const airUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}` +
    `&current=us_aqi,pm2_5,pm10&timezone=auto`;

  const [forecastRes, airRes] = await Promise.all([fetch(forecastUrl), fetch(airUrl)]);
  if (!forecastRes.ok) {
    throw new Error(`Forecast HTTP ${forecastRes.status}`);
  }
  const forecast = await forecastRes.json();
  const air = airRes.ok ? await airRes.json() : null;

  return {
    fetchedAt: Date.now(),
    lat,
    lon,
    current: forecast.current || {},
    daily: forecast.daily || {},
    air: air?.current || {},
  };
}

function renderWeekForecast(daily, unit) {
  const grid = document.getElementById("weatherWeekView");
  if (!grid) return;
  grid.textContent = "";

  const times = daily.time || [];
  const startIdx = times.length > 7 ? 1 : 0;
  const endIdx = Math.min(times.length, startIdx + 7);

  for (let i = startIdx; i < endIdx; i++) {
    const dateObj = new Date(`${times[i]}T12:00:00`);
    const dayName = dateObj.toLocaleDateString("vi-VN", { weekday: "short" });
    const dateText = dateObj.toLocaleDateString("vi-VN", { day: "numeric", month: "numeric" });
    const code = Number(daily.weather_code?.[i] ?? 0);
    const wmo = WMO_MAP[code] || { label: "Thay Đổi", icon: "partly" };
    const hi = daily.temperature_2m_max?.[i];
    const lo = daily.temperature_2m_min?.[i];
    const uvMax = Number(daily.uv_index_max?.[i] ?? 0);
    const uvInfo = classifyUv(uvMax);
    const rainProb = daily.precipitation_probability_max?.[i];

    const card = document.createElement("div");
    card.className = "week-day-card";

    const head = document.createElement("div");
    head.className = "week-day-head";
    const daySpan = document.createElement("span");
    daySpan.className = "week-day-name";
    daySpan.textContent = dayName;
    const dateSpan = document.createElement("span");
    dateSpan.className = "week-day-date";
    dateSpan.textContent = dateText;
    head.append(daySpan, dateSpan);

    const iconWrap = document.createElement("div");
    iconWrap.className = "week-day-icon";
    iconWrap.innerHTML = getWeatherIconSvg(wmo.icon, true);

    const cond = document.createElement("div");
    cond.className = "week-day-cond";
    cond.textContent = wmo.label;

    const temps = document.createElement("div");
    temps.className = "week-day-temps";
    const hiEl = document.createElement("span");
    hiEl.className = "week-temp-hi";
    hiEl.textContent = formatShortTemp(hi, unit);
    const loEl = document.createElement("span");
    loEl.className = "week-temp-lo";
    loEl.textContent = formatShortTemp(lo, unit);
    temps.append(hiEl, loEl);

    const meta = document.createElement("div");
    meta.className = "week-day-meta";
    const uvPill = document.createElement("span");
    uvPill.className = "week-meta-pill";
    uvPill.style.color = uvInfo.color;
    uvPill.textContent = `UV ${uvMax.toFixed(0)}`;
    const rainPill = document.createElement("span");
    rainPill.className = "week-meta-pill";
    rainPill.textContent = rainProb !== undefined && rainProb !== null ? `${Math.round(rainProb)}%` : "--%";
    meta.append(uvPill, rainPill);

    card.append(head, iconWrap, cond, temps, meta);
    grid.appendChild(card);
  }
}

function applyWeatherView(view) {
  const safeView = view === "week" ? "week" : "today";
  const todayEl = document.getElementById("weatherTodayView");
  const weekEl = document.getElementById("weatherWeekView");
  if (todayEl && weekEl) {
    todayEl.hidden = safeView !== "today";
    weekEl.hidden = safeView !== "week";
  }
  document.querySelectorAll("[data-weather-view]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.getAttribute("data-weather-view") === safeView));
  });
  return safeView;
}

function renderWeather(data, location, unit) {
  const c = data.current || {};
  const d = data.daily || {};
  const a = data.air || {};

  const code = Number(c.weather_code ?? 0);
  const wmo = WMO_MAP[code] || { label: "Bầu Trời Biến Chuyển", lore: "Ngọn Gió Khắp Trung Địa", icon: "partly" };
  const isDay = c.is_day !== 0;

  document.getElementById("cityLabel").textContent = location.name;
  document.getElementById("tempValue").textContent = formatTemp(c.temperature_2m, unit);
  document.getElementById("weatherLore").textContent = wmo.lore;
  document.getElementById("weatherRealCond").textContent = wmo.label;
  document.getElementById("weatherVisual").innerHTML = getWeatherIconSvg(wmo.icon, isDay);

  document.getElementById("feelsLikeVal").textContent = formatTemp(c.apparent_temperature, unit);
  document.getElementById("humidityVal").textContent =
    c.relative_humidity_2m !== undefined ? `${Math.round(c.relative_humidity_2m)}%` : "--%";
  document.getElementById("windVal").textContent =
    c.wind_speed_10m !== undefined ? `${Math.round(c.wind_speed_10m)} km/h` : "-- km/h";

  const hi = d.temperature_2m_max?.[0];
  const lo = d.temperature_2m_min?.[0];
  document.getElementById("highLowVal").textContent = `${formatTemp(hi, unit)} / ${formatTemp(lo, unit)}`;

  // Chỉ số UV
  const uvVal = Number(c.uv_index ?? d.uv_index_max?.[0] ?? 0);
  const uvInfo = classifyUv(uvVal);
  document.getElementById("uvValue").textContent = uvVal.toFixed(1);
  const uvBadge = document.getElementById("uvBadge");
  uvBadge.textContent = uvInfo.tier;
  uvBadge.style.color = uvInfo.color;
  document.getElementById("uvLore").textContent = uvInfo.lore;
  const uvMeter = document.getElementById("uvMeter");
  uvMeter.style.width = `${uvInfo.pct}%`;
  uvMeter.style.backgroundColor = uvInfo.color;

  // US AQI
  const aqiVal = Number(a.us_aqi ?? 0);
  const aqiInfo = classifyAqi(aqiVal);
  document.getElementById("aqiValue").textContent = a.us_aqi !== undefined ? String(Math.round(aqiVal)) : "--";
  const aqiBadge = document.getElementById("aqiBadge");
  aqiBadge.textContent = a.us_aqi !== undefined ? aqiInfo.tier : "N/A";
  aqiBadge.style.color = aqiInfo.color;
  const pm25 = a.pm2_5 !== undefined ? `${a.pm2_5.toFixed(1)}` : "--";
  const pm10 = a.pm10 !== undefined ? `${a.pm10.toFixed(1)}` : "--";
  document.getElementById("aqiDetails").textContent = `${aqiInfo.lore} · PM2.5 ${pm25} · PM10 ${pm10} µg/m³`;
  const aqiMeter = document.getElementById("aqiMeter");
  aqiMeter.style.width = `${aqiInfo.pct}%`;
  aqiMeter.style.backgroundColor = aqiInfo.color;

  renderWeekForecast(d, unit);

  const updatedTime = new Date(data.fetchedAt || Date.now()).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  document.getElementById("weatherUpdated").textContent = `${location.name} · Đồng bộ ${updatedTime}`;
}

export async function initWeather() {
  const bootMirror = readWeatherBoot();
  let location = bootMirror?.location || DEFAULT_LOCATION;
  let unit = bootMirror?.unit || "C";
  let view = applyWeatherView(bootMirror?.view || "today");
  let latestData = bootMirror?.data || null;

  const unitLabelEl = document.getElementById("unitLabel");
  const unitToggleBtn = document.getElementById("unitToggleBtn");
  const refreshBtn = document.getElementById("refreshWeatherBtn");
  const cityModal = document.getElementById("cityModal");
  const cityPickerBtn = document.getElementById("cityPickerBtn");
  const closeCityModalBtn = document.getElementById("closeCityModalBtn");
  const citySearchInput = document.getElementById("citySearchInput");
  const citySearchBtn = document.getElementById("citySearchBtn");
  const cityResultsEl = document.getElementById("cityResults");
  const useGeoBtn = document.getElementById("useGeolocationBtn");

  unitLabelEl.textContent = `°${unit}`;
  if (latestData) {
    renderWeather(latestData, location, unit);
  }

  location = await getStore(LOCATION_KEY, location);
  unit = await getStore(UNIT_KEY, unit);
  view = applyWeatherView(await getStore(VIEW_KEY, view));
  unitLabelEl.textContent = `°${unit}`;

  document.querySelectorAll("[data-weather-view]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      view = applyWeatherView(btn.getAttribute("data-weather-view"));
      writeWeatherBoot({ location, unit, view, data: latestData });
      await setStore(VIEW_KEY, view);
    });
  });

  async function loadWeather(forceRefresh = false) {
    const updatedEl = document.getElementById("weatherUpdated");
    try {
      const cached = await getStore(CACHE_KEY, latestData);
      const isFresh =
        !forceRefresh &&
        cached &&
        Math.abs(cached.lat - location.lat) < 0.01 &&
        Math.abs(cached.lon - location.lon) < 0.01 &&
        Date.now() - cached.fetchedAt < CACHE_TTL_MS;

      if (isFresh) {
        latestData = cached;
        writeWeatherBoot({ location, unit, view, data: latestData });
        renderWeather(latestData, location, unit);
        return;
      }

      if (!latestData) updatedEl.textContent = "Đang kết nối thiên tượng Open-Meteo...";
      latestData = await fetchOpenMeteo(location.lat, location.lon);
      writeWeatherBoot({ location, unit, view, data: latestData });
      await setStore(CACHE_KEY, latestData);
      renderWeather(latestData, location, unit);
    } catch (err) {
      if (latestData) {
        renderWeather(latestData, location, unit);
      } else {
        updatedEl.textContent = "Ngoại tuyến — chưa thể kết nối bầu trời Palantír";
      }
    }
  }

  unitToggleBtn.addEventListener("click", async () => {
    unit = unit === "C" ? "F" : "C";
    unitLabelEl.textContent = `°${unit}`;
    writeWeatherBoot({ location, unit, view, data: latestData });
    await setStore(UNIT_KEY, unit);
    if (latestData) renderWeather(latestData, location, unit);
  });

  refreshBtn.addEventListener("click", () => loadWeather(true));

  function openModal() {
    cityModal.hidden = false;
    citySearchInput.focus();
  }

  function closeModal() {
    cityModal.hidden = true;
  }

  cityPickerBtn.addEventListener("click", openModal);
  closeCityModalBtn.addEventListener("click", closeModal);
  cityModal.addEventListener("click", (e) => {
    if (e.target === cityModal) closeModal();
  });

  document.querySelectorAll("#presetCities [data-city]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      location = {
        name: btn.getAttribute("data-city"),
        lat: Number(btn.getAttribute("data-lat")),
        lon: Number(btn.getAttribute("data-lon")),
      };
      await setStore(LOCATION_KEY, location);
      closeModal();
      await loadWeather(true);
    });
  });

  async function runCitySearch() {
    const q = citySearchInput.value.trim();
    if (!q) return;
    cityResultsEl.textContent = "Đang dò tìm địa danh...";
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=vi&format=json`
      );
      const json = await res.json();
      cityResultsEl.textContent = "";
      const results = json.results || [];
      if (!results.length) {
        cityResultsEl.textContent = "Không tìm thấy địa danh phù hợp.";
        return;
      }
      results.forEach((place) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "city-result-btn";
        const label = document.createElement("span");
        label.textContent = `${place.name}${place.admin1 ? `, ${place.admin1}` : ""}`;
        const country = document.createElement("span");
        country.textContent = place.country_code || "";
        btn.append(label, country);
        btn.addEventListener("click", async () => {
          location = {
            name: place.name,
            lat: place.latitude,
            lon: place.longitude,
          };
          await setStore(LOCATION_KEY, location);
          closeModal();
          await loadWeather(true);
        });
        cityResultsEl.appendChild(btn);
      });
    } catch {
      cityResultsEl.textContent = "Tìm kiếm thất bại. Vui lòng kiểm tra mạng.";
    }
  }

  citySearchBtn.addEventListener("click", runCitySearch);
  citySearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCitySearch();
    }
  });

  useGeoBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
      cityResultsEl.textContent = "Trình duyệt không hỗ trợ định vị.";
      return;
    }
    cityResultsEl.textContent = "Đang xác định tọa độ hiện tại...";
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        location = {
          name: "Vị Trí Hiện Tại",
          lat: Number(pos.coords.latitude.toFixed(4)),
          lon: Number(pos.coords.longitude.toFixed(4)),
        };
        await setStore(LOCATION_KEY, location);
        closeModal();
        await loadWeather(true);
      },
      () => {
        cityResultsEl.textContent = "Chưa được cấp quyền vị trí. Vui lòng chọn thành phố bên dưới.";
      },
      { timeout: 8000 }
    );
  });

  await loadWeather(false);
}
