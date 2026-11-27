(() => {
  const root = document.documentElement;
  const directionLink = document.querySelector(".directions");
  let finished = false;

  function finish() {
    finished = true;
    clearTimeout(window.introWatchdog);
    root.dataset.intro = "complete";
  }

  if (root.dataset.intro !== "waiting") return;

  // A keyboard visitor can use the link immediately, including during the intro.
  directionLink.addEventListener("focus", finish, { once: true });
  directionLink.addEventListener("animationend", finish, { once: true });
  window.addEventListener("pageshow", event => { if (event.persisted) finish(); });

  async function enter() {
    if (!document.fonts) return finish();
    try {
      await Promise.all([
        document.fonts.load('1em "Delycost"', "Bahaa & Hadeer"),
        document.fonts.load('1em "Forum"', "INVITE YOU TO THEIR ENGAGEMENT CEREMONY SAT 12 / GET DIRECTIONS"),
      ]);
      await document.fonts.ready;
      // Keep the flower entrances coherent on cold caches.
      const images = Array.from(document.images, image => image.decode().catch(() => {}));
      await Promise.race([Promise.all(images), new Promise(resolve => setTimeout(resolve, 1000))]);
    } catch {
      return finish();
    }
    if (finished || root.dataset.intro !== "waiting" || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    clearTimeout(window.introWatchdog);
    requestAnimationFrame(() => { if (!finished) root.dataset.intro = "playing"; });
  }
  enter();
})();
