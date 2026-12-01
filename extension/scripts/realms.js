import { getStore, setStore } from "./storage.js";

export const SCENES = [
  { id: "rivendell", name: "Rivendell", file: "rivendell.jpg", palette: "rivendell" },
  { id: "gondor", name: "Gondor", file: "gondor.jpg", palette: "gondor" },
  { id: "mordor", name: "Mordor", file: "mordor.jpg", palette: "mordor" },
  { id: "shire", name: "The Shire", file: "shire.jpg", palette: "rivendell" },
  { id: "lothlorien", name: "Lothlórien", file: "lothlorien.jpg", palette: "rivendell" },
  { id: "argonath", name: "The Argonath", file: "argonath.jpg", palette: "gondor" },
  { id: "rohan", name: "Edoras (Rohan)", file: "rohan.jpg", palette: "rivendell" },
  { id: "moria", name: "Mines of Moria", file: "moria.jpg", palette: "mordor" },
  { id: "orthanc", name: "Isengard (Orthanc)", file: "orthanc.jpg", palette: "gondor" },
  { id: "grey_havens", name: "Grey Havens", file: "grey_havens.jpg", palette: "gondor" },
];

const SCENE_MAP = new Map(SCENES.map((s) => [s.id, s]));
const MODE_KEY = "wallpaper_mode_v1";
const SCENE_KEY = "wallpaper_scene_v1";
const LAST_RANDOM_KEY = "wallpaper_last_random_v1";

function pickRandomScene(excludeId) {
  const pool = SCENES.filter((s) => s.id !== excludeId);
  const candidates = pool.length ? pool : SCENES;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function applyScene(sceneId, mode) {
  const scene = SCENE_MAP.get(sceneId) || SCENES[0];
  document.documentElement.setAttribute("data-realm", scene.palette);
  document.documentElement.style.setProperty(
    "--wallpaper-url",
    `url("../assets/wallpapers/${scene.file}")`
  );

  const buttons = document.querySelectorAll("[data-realm-choice]");
  buttons.forEach((btn) => {
    const choice = btn.getAttribute("data-realm-choice");
    const isPressed = mode === "random" ? choice === "random" : choice === scene.id;
    btn.setAttribute("aria-pressed", String(isPressed));
  });

  const sceneLabel = document.getElementById("scenePickerLabel");
  if (sceneLabel) {
    sceneLabel.textContent = mode === "random" ? `Random: ${scene.name}` : scene.name;
  }
  return scene;
}

export async function initRealms() {
  let mode = await getStore(MODE_KEY, "fixed");
  let activeSceneId = await getStore(SCENE_KEY, "rivendell");

  if (mode === "random") {
    const lastId = await getStore(LAST_RANDOM_KEY, "");
    const chosen = pickRandomScene(lastId);
    activeSceneId = chosen.id;
    await setStore(LAST_RANDOM_KEY, chosen.id);
  }

  let currentScene = applyScene(activeSceneId, mode);

  const sceneBtn = document.getElementById("scenePickerBtn");
  const scenePopover = document.getElementById("scenePopover");

  function closeScenePopover() {
    if (!scenePopover || !sceneBtn) return;
    scenePopover.hidden = true;
    scenePopover.textContent = "";
    sceneBtn.setAttribute("aria-expanded", "false");
  }

  function openScenePopover() {
    if (!scenePopover || !sceneBtn) return;
    if (!scenePopover.hidden) {
      closeScenePopover();
      return;
    }

    scenePopover.textContent = "";

    const shuffleItem = document.createElement("button");
    shuffleItem.type = "button";
    shuffleItem.className = "bm-popover-item";
    shuffleItem.textContent = `✦ Random on New Tab (${mode === "random" ? "Active" : "Enable"})`;
    shuffleItem.addEventListener("click", async () => {
      mode = "random";
      const chosen = pickRandomScene(currentScene.id);
      await setStore(MODE_KEY, "random");
      await setStore(LAST_RANDOM_KEY, chosen.id);
      currentScene = applyScene(chosen.id, mode);
      closeScenePopover();
    });
    scenePopover.appendChild(shuffleItem);

    SCENES.forEach((scene, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bm-popover-item";
      const isCurrent = scene.id === currentScene.id;
      btn.textContent = `${isCurrent ? "◆ " : ""}${idx + 1}. ${scene.name}`;
      btn.addEventListener("click", async () => {
        mode = "fixed";
        await setStore(MODE_KEY, "fixed");
        await setStore(SCENE_KEY, scene.id);
        currentScene = applyScene(scene.id, mode);
        closeScenePopover();
      });
      scenePopover.appendChild(btn);
    });

    scenePopover.hidden = false;
    sceneBtn.setAttribute("aria-expanded", "true");
    const rect = sceneBtn.getBoundingClientRect();
    const popRect = scenePopover.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - popRect.width - 12));
    const top = Math.min(rect.bottom + 6, window.innerHeight - popRect.height - 12);
    scenePopover.style.left = `${left}px`;
    scenePopover.style.top = `${top}px`;
  }

  if (sceneBtn && scenePopover) {
    sceneBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openScenePopover();
    });
    document.addEventListener("click", (e) => {
      if (!scenePopover.hidden && !scenePopover.contains(e.target) && !sceneBtn.contains(e.target)) {
        closeScenePopover();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeScenePopover();
    });
  }

  const buttons = document.querySelectorAll("[data-realm-choice]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const choice = btn.getAttribute("data-realm-choice");
      if (choice === "random") {
        mode = "random";
        const chosen = pickRandomScene(currentScene.id);
        await setStore(MODE_KEY, "random");
        await setStore(LAST_RANDOM_KEY, chosen.id);
        currentScene = applyScene(chosen.id, mode);
      } else {
        mode = "fixed";
        await setStore(MODE_KEY, "fixed");
        await setStore(SCENE_KEY, choice);
        currentScene = applyScene(choice, mode);
      }
      closeScenePopover();
    });
  });
}
