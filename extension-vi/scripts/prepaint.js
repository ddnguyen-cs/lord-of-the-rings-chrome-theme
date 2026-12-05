(function () {
  var SCENES = [
    { id: "rivendell", file: "rivendell.jpg", palette: "rivendell" },
    { id: "rivendell_sanctuary", file: "rivendell_sanctuary.jpg", palette: "rivendell" },
    { id: "gondor", file: "gondor.jpg", palette: "gondor" },
    { id: "minas_tirith_night", file: "minas_tirith_night.jpg", palette: "gondor" },
    { id: "minas_tirith_dawn", file: "minas_tirith_dawn.jpg", palette: "shire" },
    { id: "isengard", file: "isengard.jpg", palette: "isengard" },
    { id: "orthanc", file: "orthanc.jpg", palette: "isengard" },
    { id: "mordor", file: "mordor.jpg", palette: "mordor" },
    { id: "final_battle", file: "final_battle.jpg", palette: "mordor" },
    { id: "pelennor_charge", file: "pelennor_charge.jpg", palette: "shire" },
    { id: "helms_deep", file: "helms_deep.jpg", palette: "isengard" },
    { id: "weathertop", file: "weathertop.jpg", palette: "gondor" },
    { id: "shire", file: "shire.jpg", palette: "shire" },
    { id: "lothlorien", file: "lothlorien.jpg", palette: "shire" },
    { id: "argonath", file: "argonath.jpg", palette: "gondor" },
    { id: "rohan", file: "rohan.jpg", palette: "shire" },
    { id: "moria", file: "moria.jpg", palette: "mordor" },
    { id: "grey_havens", file: "grey_havens.jpg", palette: "gondor" },
  ];

  var BOOT_KEY = "me_boot_v1";
  var boot = null;
  try {
    var raw = localStorage.getItem(BOOT_KEY);
    if (raw) boot = JSON.parse(raw);
  } catch (e) {
    boot = null;
  }

  var mode = boot && boot.mode === "random" ? "random" : "fixed";
  var chosen = SCENES[0];

  if (boot) {
    if (mode === "random") {
      var lastId = boot.lastRandom || boot.sceneId || "";
      var pool = SCENES.filter(function (s) {
        return s.id !== lastId;
      });
      var list = pool.length ? pool : SCENES;
      chosen = list[Math.floor(Math.random() * list.length)];
      boot.lastRandom = chosen.id;
      boot.sceneId = chosen.id;
      try {
        localStorage.setItem(BOOT_KEY, JSON.stringify(boot));
      } catch (e) {}
    } else if (boot.sceneId) {
      for (var i = 0; i < SCENES.length; i++) {
        if (SCENES[i].id === boot.sceneId) {
          chosen = SCENES[i];
          break;
        }
      }
    }
  }

  var root = document.documentElement;
  root.setAttribute("data-realm", chosen.palette);
  root.style.setProperty("--wallpaper-url", 'url("../assets/wallpapers/' + chosen.file + '")');

  // Start decoding the exact chosen wallpaper in parallel while body HTML parses
  var preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = "assets/wallpapers/" + chosen.file;
  document.head.appendChild(preload);

  window.__ME_BOOT__ = {
    fromCache: Boolean(boot),
    mode: mode,
    sceneId: chosen.id,
  };
})();
