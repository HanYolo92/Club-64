import { initDB, dbGet } from "./db.js";
import { router } from "./router.js";

// Register service worker (relative path for GitHub Pages subpaths)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(console.warn);
  });
}

// Initialize app
(async () => {
  await initDB();
  // Set club title from settings
  const clubName = (await dbGet("settings", "clubName"))?.value || "ClubSuite";
  const titleEl = document.getElementById("club-title");
  if (titleEl) titleEl.textContent = clubName;
  router();
})();
