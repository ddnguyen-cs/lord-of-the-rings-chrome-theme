import { getStore, setStore } from "./storage.js";

export const SCENES = [
  { id: "rivendell", name: "Rivendell", file: "rivendell.jpg", palette: "rivendell" },
  { id: "rivendell_sanctuary", name: "Rivendell (Cầu Ngọc Tiên Tộc)", file: "rivendell_sanctuary.jpg", palette: "rivendell" },
  { id: "gondor", name: "Minas Tirith (Gondor)", file: "gondor.jpg", palette: "gondor" },
  { id: "minas_tirith_night", name: "Minas Tirith (Đêm Đăng Hỏa)", file: "minas_tirith_night.jpg", palette: "gondor" },
  { id: "minas_tirith_dawn", name: "Minas Tirith (Bình Minh)", file: "minas_tirith_dawn.jpg", palette: "shire" },
  { id: "isengard", name: "Isengard (Vòng Thành & Lò Rèn)", file: "isengard.jpg", palette: "isengard" },
  { id: "orthanc", name: "Ngọn Tháp Orthanc", file: "orthanc.jpg", palette: "isengard" },
  { id: "mordor", name: "Mordor (Núi Hủy Diệt)", file: "mordor.jpg", palette: "mordor" },
  { id: "final_battle", name: "Trận Chiến Cuối Cùng (Hắc Môn)", file: "final_battle.jpg", palette: "mordor" },
  { id: "pelennor_charge", name: "Kỵ Binh Rohan (Đồng Pelennor)", file: "pelennor_charge.jpg", palette: "shire" },
  { id: "helms_deep", name: "Hẻm Núi Helm (Hornburg)", file: "helms_deep.jpg", palette: "isengard" },
  { id: "weathertop", name: "Đỉnh Phong Sương (Amon Sûl)", file: "weathertop.jpg", palette: "gondor" },
  { id: "shire", name: "Xứ Shire", file: "shire.jpg", palette: "shire" },
  { id: "lothlorien", name: "Lothlórien", file: "lothlorien.jpg", palette: "shire" },
  { id: "argonath", name: "Tượng Đôi Argonath", file: "argonath.jpg", palette: "gondor" },
  { id: "rohan", name: "Edoras (Rohan)", file: "rohan.jpg", palette: "shire" },
  { id: "moria", name: "Hầm Mỏ Moria", file: "moria.jpg", palette: "mordor" },
  { id: "grey_havens", name: "Bến Cảng Xám", file: "grey_havens.jpg", palette: "gondor" },
];

const SCENE_MAP = new Map(SCENES.map((s) => [s.id, s]));
const MODE_KEY = "wallpaper_mode_v1";
const SCENE_KEY = "wallpaper_scene_v1";
const LAST_RANDOM_KEY = "wallpaper_last_random_v1";
const BOOT_KEY = "me_boot_v1";

let activeMode = "fixed";
let currentScene = SCENES[0];

function writeBootMirror(mode, sceneId, lastRandom = sceneId) {
  try {
    localStorage.setItem(
      BOOT_KEY,
      JSON.stringify({ mode, sceneId, lastRandom })
    );
  } catch {
    // Bỏ qua lỗi hạn mức lưu trữ
  }
}

function pickRandomScene(excludeId) {
  const pool = SCENES.filter((s) => s.id !== excludeId);
  const candidates = pool.length ? pool : SCENES;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function applyScene(sceneId, mode) {
  const scene = SCENE_MAP.get(sceneId) || SCENES[0];
  currentScene = scene;
  activeMode = mode;

  document.documentElement.setAttribute("data-realm", scene.palette);
  const nextUrl = `url("../assets/wallpapers/${scene.file}")`;
  if (document.documentElement.style.getPropertyValue("--wallpaper-url") !== nextUrl) {
    document.documentElement.style.setProperty("--wallpaper-url", nextUrl);
  }

  const buttons = document.querySelectorAll("[data-realm-choice]");
  buttons.forEach((btn) => {
    const choice = btn.getAttribute("data-realm-choice");
    const isPressed = mode === "random" ? choice === "random" : choice === scene.id;
    btn.setAttribute("aria-pressed", String(isPressed));
  });

  const sceneLabel = document.getElementById("scenePickerLabel");
  if (sceneLabel) {
    sceneLabel.textContent = mode === "random" ? `Ngẫu Nhiên: ${scene.name}` : scene.name;
  }

  const zenSceneName = document.getElementById("zenSceneName");
  if (zenSceneName) {
    zenSceneName.textContent = scene.name;
  }

  return scene;
}

export async function shuffleNextScene() {
  const chosen = pickRandomScene(currentScene.id);
  writeBootMirror(activeMode, chosen.id, chosen.id);
  await setStore(LAST_RANDOM_KEY, chosen.id);
  if (activeMode !== "random") {
    await setStore(SCENE_KEY, chosen.id);
  }
  return applyScene(chosen.id, activeMode);
}

export async function initRealms() {
  const boot = window.__ME_BOOT__;
  if (boot && boot.fromCache) {
    activeMode = boot.mode;
    applyScene(boot.sceneId, activeMode);
    if (activeMode === "random") {
      setStore(LAST_RANDOM_KEY, boot.sceneId);
    }
  } else {
    activeMode = await getStore(MODE_KEY, "fixed");
    let activeSceneId = await getStore(SCENE_KEY, "rivendell");

    if (activeMode === "random") {
      const lastId = await getStore(LAST_RANDOM_KEY, "");
      const chosen = pickRandomScene(lastId);
      activeSceneId = chosen.id;
      await setStore(LAST_RANDOM_KEY, chosen.id);
    }

    writeBootMirror(activeMode, activeSceneId, activeSceneId);
    applyScene(activeSceneId, activeMode);
  }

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
    shuffleItem.textContent = `✦ Ngẫu Nhiên Khi Mở Tab (${activeMode === "random" ? "Đang Bật" : "Kích Hoạt"})`;
    shuffleItem.addEventListener("click", async () => {
      activeMode = "random";
      const chosen = pickRandomScene(currentScene.id);
      writeBootMirror("random", chosen.id, chosen.id);
      await setStore(MODE_KEY, "random");
      await setStore(LAST_RANDOM_KEY, chosen.id);
      applyScene(chosen.id, activeMode);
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
        activeMode = "fixed";
        writeBootMirror("fixed", scene.id, scene.id);
        await setStore(MODE_KEY, "fixed");
        await setStore(SCENE_KEY, scene.id);
        applyScene(scene.id, activeMode);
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
        activeMode = "random";
        const chosen = pickRandomScene(currentScene.id);
        writeBootMirror("random", chosen.id, chosen.id);
        await setStore(MODE_KEY, "random");
        await setStore(LAST_RANDOM_KEY, chosen.id);
        applyScene(chosen.id, activeMode);
      } else {
        activeMode = "fixed";
        writeBootMirror("fixed", choice, choice);
        await setStore(MODE_KEY, "fixed");
        await setStore(SCENE_KEY, choice);
        applyScene(choice, activeMode);
      }
      closeScenePopover();
    });
  });
}
