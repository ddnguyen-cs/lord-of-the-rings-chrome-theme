<div align="center">

# ✦ Middle-earth Chronicles ✦
### Lord of the Rings (LOTR) 4K Chrome Theme & New Tab Extension Suite

> *“Pedo Mellon a Minno — Speak, friend, and enter.”*  
> Transform Google Chrome into an illuminated sanctuary of **Rivendell**, **Gondor**, and **Mordor** — engineered from the ground up for **32-inch 4K (`3840×2160`) displays**, seamless window-resize alignment, custom fantasy bookmark icons, and live **Weather, Temperature, UV Index & Air Quality (AQI)** telemetry.

[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-d4af37?style=for-the-badge&logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![4K Ready](https://img.shields.io/badge/Display-4K%2032%22%20Optimized-142620?style=for-the-badge)](docs/screenshots/rivendell-4k-newtab.png)
[![Weather UV AQI](https://img.shields.io/badge/Palant%C3%ADr-Temp%20%C2%B7%20UV%20%C2%B7%20AQI-2b4a3e?style=for-the-badge)](https://open-meteo.com/)
[![Zero API Keys](https://img.shields.io/badge/Setup-Zero%20API%20Keys-58c98b?style=for-the-badge)](#palant%C3%ADr-sky--air-watch-weather-uv--aqi)
[![License: MIT](https://img.shields.io/badge/License-MIT-c9d8ec?style=for-the-badge)](LICENSE)

<br />

<img src="docs/screenshots/rivendell-4k-newtab.png" alt="Lord of the Rings 4K Chrome Theme and Middle-earth New Tab Page featuring Rivendell landscape, Weather, UV Index, US AQI, and Fantasy Bookmark Bar" width="100%" />

</div>

---

## 🌿 Why This Suite Exists: One Theme, Two Forged Artifacts

Most Lord of the Rings Chrome themes stop at a single static background image — leaving your **address bar, bookmark bar, and tab strip misaligned** on wide 4K monitors, with zero live information on your New Tab page.

Under Google Chrome’s extension architecture, a single `manifest.json` cannot declare both `"theme"` (which skins Chrome’s native window frame, tabs, toolbar, and bookmark bar) and `"chrome_url_overrides"` (which powers a live New Tab dashboard with weather APIs and custom bookmark icons). Instead of compromising, **Middle-earth Chronicles** pairs two lightweight, zero-tracking **Manifest V3** packages forged to work as one:

| Artifact | Directory | What It Transforms |
| :--- | :--- | :--- |
| **Native Chrome Theme (EN / VI)** | [`theme/`](theme/) · [`theme-vi/`](theme-vi/) | Window frame, active & inactive tabs, omnibox, native bookmark bar colors/tints, and seamless horizontally-tileable Elvish filigree textures (`theme_frame`, `theme_tab_background`, `theme_toolbar`). |
| **Middle-earth New Tab Extension (EN)** | [`extension/`](extension/) | Custom 4K LOTR New Tab dashboard with **5 color palettes &amp; 18 Middle-earth scenes**, **Hide/Show UI Zen Mode**, **Palantír Sky &amp; Air Watch** (Today + Next 7 Days, UV, AQI), **Fantasy Bookmark Bar**, Shire Reckoning clock, search bar, and Traveler’s Chronicle. |
| **Biên Niên Sử Trung Địa (Việt Hóa)** | [`extension-vi/`](extension-vi/) | Full literary Vietnamese edition (*Chúa Tể Những Chiếc Nhẫn* style) with **365 unique daily Tolkien quotes** (`Ngày N/365` + Character &amp; Source), localized Shire calendar, and preserved technical units (`°C/°F`, `UV`, `US AQI`, `PM2.5`, `km/h`). |

---

## 🏰 18 Middle-earth Wallpapers, 5 Palettes &amp; Zen Wallpaper Mode

Switch realms instantly (`Rivendell`, `Minas Tirith`, `Isengard`, `Mordor`), pick any of **18 handcrafted Middle-earth scenes** (`2560×1440` – `2752×1536` fast-loading 2K+ artworks) from the top bar scene selector, or toggle **`Random`** mode to embark to a new realm every time you open a New Tab (with automatic non-repeating shuffle and 5 adaptive UI color palettes: *Rivendell*, *Gondor*, *Isengard*, *Mordor*, *Shire*).

* **Hide / Show UI (Zen Wallpaper Mode)**: Click **`Hide UI`** in the top bar (or press **`H`**) to smoothly fade away all panels and dark overlays so you can admire the raw wallpaper unobstructed. Hover the subtle top-right pill to cycle **`Next Scene`** or click **`Show UI`** (or press **`H`** / **`Esc`**) to restore the dashboard.

<table>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/rivendell.jpg" alt="Rivendell Lord of the Rings 4K Chrome Theme Wallpaper" />
      <br />
      <strong>🌿 1. Rivendell</strong><br />
      <sub>Emerald forest valley, golden lanterns &amp; antique gold trim.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/gondor.jpg" alt="Gondor Minas Tirith Lord of the Rings 4K Chrome Theme Wallpaper" />
      <br />
      <strong>🏰 2. Gondor</strong><br />
      <sub>Moonlit Minas Tirith terraces, beacon light &amp; midnight silver.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/mordor.jpg" alt="Mordor Mount Doom Lord of the Rings 4K Chrome Theme Wallpaper" />
      <br />
      <strong>🔥 3. Mordor</strong><br />
      <sub>Jagged obsidian peaks of Orodruin &amp; molten amber horizon.</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/shire.jpg" alt="The Shire Hobbiton Twilight LOTR Chrome Wallpaper" />
      <br />
      <strong>🏡 4. The Shire</strong><br />
      <sub>Twilight Hobbiton hills, glowing round doors &amp; millpond bridge.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/lothlorien.jpg" alt="Lothlorien Caras Galadhon Mallorn Forest LOTR Wallpaper" />
      <br />
      <strong>✨ 5. Lothlórien</strong><br />
      <sub>Silver-barked mallorns, golden leaves &amp; starlit walkways.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/argonath.jpg" alt="The Argonath Pillars of the Kings LOTR Wallpaper" />
      <br />
      <strong>🗿 6. The Argonath</strong><br />
      <sub>Colossal stone kings guarding the misty river Anduin.</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/rohan.jpg" alt="Edoras Meduseld Rohan LOTR Wallpaper" />
      <br />
      <strong>🐎 7. Edoras (Rohan)</strong><br />
      <sub>Golden hall of Meduseld atop windswept Riddermark hills.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/moria.jpg" alt="Mines of Moria Khazad-dum LOTR Wallpaper" />
      <br />
      <strong>⛏️ 8. Mines of Moria</strong><br />
      <sub>Colossal dwarven pillars, mithril shimmer &amp; deep forge glow.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/orthanc.jpg" alt="Orthanc Spire Isengard LOTR Wallpaper" />
      <br />
      <strong>🖤 9. Orthanc Spire</strong><br />
      <sub>Obsidian spire rising from misty ringed stone beneath storm clouds.</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/grey_havens.jpg" alt="The Grey Havens Mithlond LOTR Wallpaper" />
      <br />
      <strong>⛵ 10. Grey Havens (Mithlond)</strong><br />
      <sub>Moonlit white-marble elven harbor &amp; swan-prowed ship on silver waters.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/isengard.jpg" alt="Isengard Ring and Forges LOTR Wallpaper" />
      <br />
      <strong>⚙️ 11. Isengard (Ring &amp; Forges)</strong><br />
      <sub>Aerial Ring of Isengard misted over glowing subterranean war-forges.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/rivendell_sanctuary.jpg" alt="Rivendell Elven Bridges Sanctuary LOTR Wallpaper" />
      <br />
      <strong>🌉 12. Rivendell (Elven Bridges)</strong><br />
      <sub>Golden-lit elven pavilions spanning cascading waterfalls.</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/minas_tirith_night.jpg" alt="Minas Tirith Beacon Night LOTR Wallpaper" />
      <br />
      <strong>🌙 13. Minas Tirith (Beacon Night)</strong><br />
      <sub>Starlit White City beneath the distant flaming beacon.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/minas_tirith_dawn.jpg" alt="Minas Tirith Dawn LOTR Wallpaper" />
      <br />
      <strong>🌅 14. Minas Tirith (Dawn)</strong><br />
      <sub>Golden sunrise breaking across Pelennor toward the White City.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/final_battle.jpg" alt="Final Battle Black Gate Morannon LOTR Wallpaper" />
      <br />
      <strong>⚔️ 15. Final Battle (Black Gate)</strong><br />
      <sub>Armies of the West before the iron spires of Morannon.</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/pelennor_charge.jpg" alt="Charge of the Rohirrim Pelennor Fields LOTR Wallpaper" />
      <br />
      <strong>🛡️ 16. Charge of the Rohirrim</strong><br />
      <sub>Dawn riders overlooking Pelennor Fields &amp; Minas Tirith.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/helms_deep.jpg" alt="Helms Deep Hornburg Night Storm LOTR Wallpaper" />
      <br />
      <strong>🌩️ 17. Helm’s Deep (Hornburg)</strong><br />
      <sub>Torch-lit Deeping Wall standing fast against the midnight storm.</sub>
    </td>
    <td width="33.3%" align="center">
      <img src="extension/assets/wallpapers/weathertop.jpg" alt="Weathertop Amon Sul Watchtower LOTR Wallpaper" />
      <br />
      <strong>🔥 18. Weathertop (Amon Sûl)</strong><br />
      <sub>Ancient watchtower ruins &amp; lone campfire under starry skies.</sub>
    </td>
  </tr>
</table>

---

## 📐 Forged for 32-Inch 4K Displays & Seamless Resize Alignment

A 32-inch `3840×2160` monitor exposes every flaw in ordinary themes: tiny unreadable text at 100% scaling, blurry raster icons at 150% DPI scaling, and jarring horizontal seams between the **tab strip**, **toolbar**, and **bookmark bar** whenever you resize or snap a browser window.

### 1. Seamless Native Chrome Bar Alignment (`theme/`)
* **Zero Horizontal Seams**: Every texture in [`theme/images/`](theme/images/) (`theme_frame.png`, `theme_frame_inactive.png`, `theme_tab_background.png`, `theme_toolbar.png`) is mathematically generated with exact periodic horizontal symmetry (`512px` repeat period, verified `<= 1` channel delta at the wrap boundary).
* **Unified Tab-to-Bookmark Transition**: `theme_toolbar.png` (`512×140`) spans the active tab, omnibox, and native bookmark bar with a crisp `1px` burnished-gold hairline and continuous gradient so the bookmark bar and the bar above it stay aligned from a narrow split window up to full `3840px` 4K.

### 2. Pixel-Locked New Tab Rail & Overflow Guard (`extension/`)
* **Shared `.aligned-rail` Architecture**: The top control bar (`#aboveBar`), the fantasy bookmark bar (`#bookmarkBar`), and the dashboard grid (`.dashboard-grid`) are anchored to the exact same horizontal rail (`width: min(calc(100vw - var(--rail-margin) * 2), 2160px)`), preventing left/right edge drift at any window size.
* **4K Ergonomic Fluid Scaling**: Root typography uses `clamp(14px, 0.36vw + 10.5px, 21px)` paired with crisp inline vector SVG ornaments, keeping telemetry legible on a 32-inch 4K monitor while remaining compact on split-screen windows.
* **Single-Row Bookmark Overflow (`ResizeObserver`)**: On narrow windows, bookmarks that exceed the track automatically fold into a themed `More (N)` popover menu instead of wrapping into ragged rows or clipping against adjacent controls.

<p align="center">
  <img src="docs/screenshots/responsive-narrow-alignment.png" alt="Aligned Bookmark Bar and Above Bar at narrow 680x800 viewport with More overflow button" width="460" />
  <br />
  <sub><em>Verified at 680×800: #aboveBar and #bookmarkBar share identical left/right edges while overflowing bookmarks tuck cleanly into More (4).</em></sub>
</p>

---

## 🔮 Palantír Sky & Air Watch (Today + Next 7 Days, UV & AQI)

Stay aware of the skies outside your window without leaving Middle-earth. Powered by the free, privacy-friendly **[Open-Meteo](https://open-meteo.com/) Forecast & Air Quality APIs** (**no API key required**), the Palantír caches telemetry for 15 minutes so opening a new tab is instantaneous:

* **Today & Next 7 Days Toggle**: Switch instantly between **Today** (live temperature, *Feels Like*, *Humidity*, *Wind Speed*, *High / Low*, **UV Index**, and **US AQI**) and **Next 7 Days** (7-day outlook with daily High/Low, weather condition icons, max UV, and precipitation probability).
* **UV Index Gauge**: Real-time UV readout with color-coded severity badge (`Low` → `Extreme`), progress bar, and thematic light guidance (*Gentle Light of Aman*, *Bright Glare of Anor*).
* **Air Quality Index (US AQI)**: Live US AQI score alongside **PM2.5** and **PM10** (`µg/m³`) concentrations and air clarity lore (*Pure Shire Breeze*, *Haze of Isengard*, *Ash of Orodruin*).
* **Flexible Location & Units**: Toggle °C / °F anytime, use browser **Geolocation**, search any city worldwide via Open-Meteo Geocoding, or pick quick presets.

<p align="center">
  <img src="docs/screenshots/next-7-days-argonath.png" alt="Palantir Sky and Air Watch Next 7 Days weather forecast over The Argonath in Random mode" width="85%" />
  <br />
  <sub><em>Next 7 Days forecast view over The Argonath in Random Wallpaper mode.</em></sub>
</p>

---

## 📜 Elven Bookmark Bar & Traveler’s Chronicle

* **Synced Chrome Bookmarks with Fantasy Icons**: Grants optional access to your real Chrome Bookmarks Bar via `chrome.bookmarks.getTree()`, pairing each link and folder with custom LOTR SVG iconography — **Elven Blades** (dev/code), **Scrolls** (mail/notes/calendar), **Palantír** (video/streams), **Compasses** (maps/wikis/weather), **Lanterns** (cloud/AI/design), **Rings** (general portals), and **Starred Archive Folders** with aligned popover menus. *(Includes curated fallback bookmarks if your bar is empty or when previewing standalone.)*
* **Shire Reckoning Calendar & Clock**: Crisp 24-hour tabular clock paired with the current Gregorian date and traditional Hobbit calendar months (*Afteryule*, *Solmath*, *Rethe*, *Astron*, *Thrimidge*, *Forelithe*, *Afterlithe*, *Wedmath*, *Halimath*, *Winterfilth*, *Blotmath*, *Foreyule*).
* **Palantír Web Search**: Direct URL detection (`example.com` or `https://...`) plus instant switching between **Google**, **DuckDuckGo**, and **Bing**.
* **Traveler’s Chronicle**: **18 randomized Tolkien quotes** (randomized on each New Tab load and on every **Next Lore** click without back-to-back repeats), alongside a persistent **Errands & Field Notes** scratchpad saved locally.

---

## 🛠️ How to Enter Middle-earth (Installation)

Because both packages are distributed cleanly as unpacked Manifest V3 extensions, installation takes less than a minute — no build tools or Node dependencies required.

1. **Download or clone this repository**:
   ```bash
   git clone https://github.com/ddnguyen-cs/lord-of-the-rings-chrome-theme.git
   ```
   *(Or click **Code → Download ZIP** and extract it to a permanent folder on your computer.)*
2. Open Google Chrome and navigate to **`chrome://extensions`**.
3. Toggle **Developer mode** ON in the top-right corner.
4. **Install the Native Chrome Theme**:
   * Click **Load unpacked** and select **`theme/`** (or **`theme-vi/`** for Vietnamese).
5. **Install the Middle-earth New Tab Extension**:
   * Click **Load unpacked** again and select **`extension/`** (or **`extension-vi/`** for the full Vietnamese edition with 365 daily quotes).
6. Press **`Ctrl + T`** (Windows/Linux) or **`Cmd + T`** (macOS) to open a New Tab and step into Rivendell.
   * *Tip*: Click the **city pill** in the top bar to switch to your city or enable Geolocation.

---

## 🎨 Reforging & Customization Guide

Want to tweak colors, regenerate theme textures, or adjust the 4K scale for your setup?

* **Theme Colors & Design Tokens**: Edit [`extension/styles/tokens.css`](extension/styles/tokens.css) to customize CSS variables for `[data-realm="rivendell"]`, `[data-realm="gondor"]`, `[data-realm="mordor"]`, or add your own realm (e.g., *Lothlórien* or *The Shire*).
* **Native Chrome Palette**: Edit [`theme/manifest.json`](theme/manifest.json) to adjust RGB arrays under `"colors"` or HSL values under `"tints"`.
* **Regenerate Seamless Theme PNGs & Icons**: Run the pure-Python (stdlib-only, zero external packages) generator script:
  ```bash
  python3 scripts/generate_theme_assets.py
  ```

---

## 🔐 Privacy, Permissions & FAQ

This project collects **zero analytics**, contains **zero ads**, and makes **zero external requests** other than fetching weather/air-quality/geocoding data from Open-Meteo when you view or search weather.

| Permission / Host | Purpose |
| :--- | :--- |
| `bookmarks` | Reads your Chrome Bookmarks Bar locally so your real links and folders appear in the aligned Fantasy Bookmark Bar. |
| `storage` | Persists your chosen Realm (`Rivendell`/`Gondor`/`Mordor`), temperature unit (`°C`/`°F`), weather cache (15 min), city coordinates, search engine, and Traveler’s Chronicle notes locally via `chrome.storage.local`. |
| `favicon` | Reserved for Chrome MV3 extension compatibility. |
| `api.open-meteo.com`, `air-quality-api.open-meteo.com`, `geocoding-api.open-meteo.com` | Fetches live temperature, UV index, US AQI, PM2.5/PM10, and city search results without requiring any API key. |

**Can I use only the Chrome Theme or only the New Tab Extension?**  
Yes! Both folders are independent. Load `theme/` alone if you only want the dark emerald & gold Chrome frame/tabs/bookmark bar, or load `extension/` alone if you want the 4K LOTR New Tab dashboard over another browser theme.

---

## 📂 Scroll of the Repository

```text
lord-of-the-rings-chrome-theme/
├── theme/                              # Native Chrome Theme (Manifest V3)
│   ├── manifest.json                   # Frame, tab, toolbar & bookmark bar colors/tints
│   └── images/                         # Seamless 512px horizontal textures + fallback NTP art
├── extension/                          # 4K LOTR New Tab Extension (Manifest V3)
│   ├── manifest.json                   # New Tab override, permissions & Open-Meteo hosts
│   ├── newtab.html                     # Main New Tab structure
│   ├── styles/
│   │   ├── tokens.css                  # 4K fluid typography, alignment rails & 5 Realm palettes
│   │   └── main.css                    # Crown bar, weather gauges, Zen mode & breakpoints
│   ├── scripts/
│   │   ├── main.js                     # Clock, Shire calendar, search, 18 lore quotes, Zen mode
│   │   ├── weather.js                  # Open-Meteo Temp, Next 7 Days, UV, US AQI & city picker
│   │   ├── bookmarks.js                # Chrome bookmarks sync, LOTR SVG icons & overflow guard
│   │   ├── realms.js                   # 18-scene picker, Random mode & 5 palette switcher
│   │   └── storage.js                  # chrome.storage.local + localStorage fallback
│   └── assets/
│       ├── icons/                      # 16px, 48px, 128px golden Ring & Star emblems
│       └── wallpapers/                 # 18 Middle-earth 2K+ (1440p/2752×1536) fast-loading artworks
├── theme-vi/                           # Vietnamese Native Chrome Theme (Manifest V3)
├── extension-vi/                       # Vietnamese New Tab Extension (365 daily quotes + full UI)
├── scripts/
│   └── generate_theme_assets.py        # Pure Python generator for seamless PNGs & icons
├── docs/screenshots/                   # Desktop & narrow-resize verification screenshots
├── LICENSE                             # MIT License
└── README.md
```

---

## 🤝 Fellowship & License

* Inspired by the timeless world of J.R.R. Tolkien’s *The Lord of the Rings* (fan-made, non-commercial open-source customization).
* Weather, UV Index, and Air Quality data provided by [Open-Meteo](https://open-meteo.com/).
* Released under the [MIT License](LICENSE) — star the repository if it brings a touch of Rivendell to your desk!
