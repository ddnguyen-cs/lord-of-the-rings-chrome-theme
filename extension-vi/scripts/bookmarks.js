const FALLBACK_BOOKMARKS = [
  {
    id: "lotr-folder-1",
    title: "Tàng Thư Viện Gondor",
    children: [
      { id: "fb-1", title: "GitHub", url: "https://github.com" },
      { id: "fb-2", title: "MDN Web Docs", url: "https://developer.mozilla.org" },
      { id: "fb-3", title: "Stack Overflow", url: "https://stackoverflow.com" },
    ],
  },
  { id: "fb-4", title: "Gmail", url: "https://mail.google.com" },
  { id: "fb-5", title: "YouTube", url: "https://www.youtube.com" },
  { id: "fb-6", title: "Google Drive", url: "https://drive.google.com" },
  { id: "fb-7", title: "Wikipedia", url: "https://vi.wikipedia.org" },
  { id: "fb-8", title: "Lịch", url: "https://calendar.google.com" },
  { id: "fb-9", title: "Bản Đồ", url: "https://maps.google.com" },
  { id: "fb-10", title: "Open-Meteo", url: "https://open-meteo.com" },
];

const FANTASY_SVGS = {
  folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H10l2 2h7.5A1.5 1.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-12A2.5 2.5 0 0 1 4 17.5Z" fill="currentColor" fill-opacity="0.16"/>
    <path d="M12 10.5l1.1 2.2 2.4.3-1.7 1.7.4 2.3-2.2-1.1-2.2 1.1.4-2.3-1.7-1.7 2.4-.3Z" fill="currentColor"/>
  </svg>`,
  blade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M14.5 3.5 20.5 3.5 20.5 9.5 10 20 4 14Z" fill="currentColor" fill-opacity="0.14"/>
    <path d="M6.5 11.5 12.5 17.5M3.5 20.5l3-3"/>
  </svg>`,
  scroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 4h10a2 2 0 0 1 2 2v11a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2V7a3 3 0 0 1 3-3Z" fill="currentColor" fill-opacity="0.14"/>
    <path d="M9 9h7M9 13h7M9 17h4"/>
  </svg>`,
  palantir: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
    <circle cx="12" cy="10.5" r="6.5" fill="currentColor" fill-opacity="0.15"/>
    <path d="M9.5 8.5a3 3 0 0 1 3-2"/>
    <path d="M7 20h10M9 17l1.2-2M15 17l-1.2-2"/>
  </svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity="0.12"/>
    <path d="m14.8 9.2-1.8 4.6-4.6 1.8 1.8-4.6Z" fill="currentColor"/>
  </svg>`,
  ring: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="3.6" stroke-opacity="0.55" />
    <path d="M12 2.5 13 5l-1 1-1-1Z" fill="currentColor" />
  </svg>`,
  lantern: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 4h6M10 4v2h4V4M7.5 9.5 9 6h6l1.5 3.5v7L15 20H9l-1.5-3.5Z" fill="currentColor" fill-opacity="0.15"/>
    <circle cx="12" cy="13" r="1.5" fill="currentColor"/>
  </svg>`,
};

function pickFantasyIcon(node) {
  if (node.children) return FANTASY_SVGS.folder;
  const hay = `${node.title || ""} ${node.url || ""}`.toLowerCase();
  if (/github|gitlab|code|dev|stack|mdn|npm|rust|python|docs/.test(hay)) return FANTASY_SVGS.blade;
  if (/mail|gmail|outlook|slack|discord|chat|notion|calendar|lịch/.test(hay)) return FANTASY_SVGS.scroll;
  if (/youtube|twitch|video|netflix|music|spotify|stream/.test(hay)) return FANTASY_SVGS.palantir;
  if (/map|travel|weather|meteo|earth|wiki|search|news|bản đồ/.test(hay)) return FANTASY_SVGS.compass;
  if (/drive|cloud|aws|figma|design|ai|gemini/.test(hay)) return FANTASY_SVGS.lantern;
  return FANTASY_SVGS.ring;
}

async function getBookmarkBarNodes() {
  if (typeof chrome !== "undefined" && chrome.bookmarks && chrome.bookmarks.getTree) {
    try {
      const tree = await new Promise((resolve, reject) => {
        chrome.bookmarks.getTree((nodes) => {
          if (chrome.runtime && chrome.runtime.lastError) {
            reject(chrome.runtime.lastError);
          } else {
            resolve(nodes);
          }
        });
      });
      const rootChildren = tree?.[0]?.children || [];
      const bar =
        rootChildren.find((n) => n.folderType === "bookmarks-bar" || n.id === "1") ||
        rootChildren[0];
      if (bar?.children?.length) {
        return bar.children;
      }
    } catch {
      // Dùng bộ mẫu mặc định nếu không đọc được bookmark
    }
  }
  return FALLBACK_BOOKMARKS;
}

function createPopoverRow(node, closePopover) {
  if (node.children) {
    const folderHead = document.createElement("div");
    folderHead.className = "bm-popover-item";
    folderHead.style.opacity = "0.78";
    folderHead.style.cursor = "default";
    const iconWrap = document.createElement("span");
    iconWrap.className = "bm-icon-wrap";
    iconWrap.innerHTML = FANTASY_SVGS.folder;
    const text = document.createElement("span");
    text.textContent = node.title || "Thư Mục";
    folderHead.append(iconWrap, text);
    return folderHead;
  }

  const link = document.createElement("a");
  link.className = "bm-popover-item";
  link.href = node.url || "#";
  link.rel = "noopener noreferrer";
  const iconWrap = document.createElement("span");
  iconWrap.className = "bm-icon-wrap";
  iconWrap.innerHTML = pickFantasyIcon(node);
  const text = document.createElement("span");
  text.textContent = node.title || node.url || "Chưa Đặt Tên";
  link.append(iconWrap, text);
  link.addEventListener("click", closePopover);
  return link;
}

export async function initBookmarks() {
  const track = document.getElementById("bookmarkTrack");
  const overflowWrap = document.getElementById("bookmarkOverflowWrap");
  const overflowBtn = document.getElementById("bookmarkOverflowBtn");
  const overflowLabel = document.getElementById("bookmarkOverflowLabel");
  const popover = document.getElementById("bookmarkPopover");

  const nodes = await getBookmarkBarNodes();
  let activeTrigger = null;
  let overflowNodes = [];

  function closePopover() {
    popover.hidden = true;
    popover.textContent = "";
    if (activeTrigger) {
      activeTrigger.setAttribute("aria-expanded", "false");
      activeTrigger = null;
    }
  }

  function openPopover(triggerEl, items) {
    if (activeTrigger === triggerEl && !popover.hidden) {
      closePopover();
      return;
    }
    closePopover();
    activeTrigger = triggerEl;
    triggerEl.setAttribute("aria-expanded", "true");

    items.forEach((item) => {
      popover.appendChild(createPopoverRow(item, closePopover));
      if (item.children?.length) {
        item.children.slice(0, 8).forEach((child) => {
          if (!child.children) {
            const subRow = createPopoverRow(child, closePopover);
            subRow.style.paddingLeft = "24px";
            popover.appendChild(subRow);
          }
        });
      }
    });

    popover.hidden = false;
    const rect = triggerEl.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - popRect.width - 12));
    const top = Math.min(rect.bottom + 6, window.innerHeight - popRect.height - 12);
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }

  document.addEventListener("click", (e) => {
    if (!popover.hidden && !popover.contains(e.target) && !activeTrigger?.contains(e.target)) {
      closePopover();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePopover();
  });

  track.textContent = "";
  const itemPairs = nodes.map((node) => {
    const isFolder = Boolean(node.children);
    const el = document.createElement(isFolder ? "button" : "a");
    el.className = "bm-item";
    if (isFolder) {
      el.type = "button";
      el.setAttribute("aria-expanded", "false");
    } else {
      el.href = node.url || "#";
      el.rel = "noopener noreferrer";
    }

    const iconWrap = document.createElement("span");
    iconWrap.className = "bm-icon-wrap";
    iconWrap.innerHTML = pickFantasyIcon(node);

    const label = document.createElement("span");
    label.className = "bm-label";
    label.textContent = node.title || (isFolder ? "Tàng Thư" : node.url);

    el.append(iconWrap, label);

    if (isFolder) {
      const caret = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      caret.setAttribute("viewBox", "0 0 12 12");
      caret.setAttribute("class", "bm-caret");
      caret.setAttribute("aria-hidden", "true");
      caret.innerHTML = `<path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`;
      el.appendChild(caret);
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openPopover(el, node.children || []);
      });
    }

    track.appendChild(el);
    return { node, el };
  });

  overflowBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openPopover(overflowBtn, overflowNodes);
  });

  let itemWidths = [];
  let measuredFontSize = "";
  let lastCutIndex = -1;
  const gap = 6;
  const overflowReserve = 96;

  function measureWidths(fontSize) {
    overflowWrap.hidden = true;
    for (let i = 0; i < itemPairs.length; i++) {
      itemPairs[i].el.hidden = false;
    }
    itemWidths = itemPairs.map(({ el }) => el.getBoundingClientRect().width);
    measuredFontSize = fontSize;
    lastCutIndex = -1;
  }

  function relayout() {
    closePopover();
    if (itemPairs.length === 0) return;

    const currentFontSize = getComputedStyle(document.documentElement).fontSize;
    if (itemWidths.length === 0 || currentFontSize !== measuredFontSize) {
      measureWidths(currentFontSize);
    }

    const fullWidth = overflowWrap.hidden
      ? track.clientWidth
      : track.clientWidth + overflowWrap.offsetWidth + 10;
    if (fullWidth <= 0) return;

    let totalWidth = 0;
    for (let i = 0; i < itemWidths.length; i++) {
      totalWidth += (i === 0 ? 0 : gap) + itemWidths[i];
    }

    let cutIndex = itemWidths.length;
    if (totalWidth > fullWidth) {
      const available = Math.max(0, fullWidth - overflowReserve);
      let used = 0;
      cutIndex = 0;
      for (let i = 0; i < itemWidths.length; i++) {
        const nextUsed = i === 0 ? itemWidths[i] : used + gap + itemWidths[i];
        if (nextUsed > available) break;
        used = nextUsed;
        cutIndex = i + 1;
      }
    }

    if (cutIndex === lastCutIndex) return;
    lastCutIndex = cutIndex;

    for (let i = 0; i < itemPairs.length; i++) {
      itemPairs[i].el.hidden = i >= cutIndex;
    }

    if (cutIndex < itemPairs.length) {
      overflowNodes = itemPairs.slice(cutIndex).map((p) => p.node);
      overflowLabel.textContent = `Thêm (${overflowNodes.length})`;
      overflowWrap.hidden = false;
    } else {
      overflowNodes = [];
      overflowWrap.hidden = true;
    }
  }

  let rafId = 0;
  const scheduleRelayout = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(relayout);
  };

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(scheduleRelayout);
    ro.observe(document.getElementById("bookmarkBar"));
  }
  window.addEventListener("resize", scheduleRelayout);
  relayout();
}
