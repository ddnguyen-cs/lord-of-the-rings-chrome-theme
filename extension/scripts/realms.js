import { getStore, setStore } from "./storage.js";

const VALID_REALMS = new Set(["rivendell", "gondor", "mordor"]);
const REALM_KEY = "realm_theme";

export function applyRealm(realm) {
  const safeRealm = VALID_REALMS.has(realm) ? realm : "rivendell";
  document.documentElement.setAttribute("data-realm", safeRealm);
  const buttons = document.querySelectorAll("[data-realm-choice]");
  buttons.forEach((btn) => {
    const isSelected = btn.getAttribute("data-realm-choice") === safeRealm;
    btn.setAttribute("aria-pressed", String(isSelected));
  });
  return safeRealm;
}

export async function initRealms() {
  const saved = await getStore(REALM_KEY, "rivendell");
  applyRealm(saved);

  const buttons = document.querySelectorAll("[data-realm-choice]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const next = btn.getAttribute("data-realm-choice");
      const applied = applyRealm(next);
      await setStore(REALM_KEY, applied);
    });
  });
}
