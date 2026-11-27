(() => {
  const root = document.documentElement;
  const directionLink = document.querySelector(".directions");
  let finished = false;

  function finish() {
    finished = true;
    root.dataset.intro = "complete";
  }

  if (root.dataset.intro !== "waiting") return;

  // A keyboard visitor can use the link immediately, including during the intro.
  directionLink.addEventListener("focus", () => {
    if (root.dataset.intro === "playing") finish();
  });
  directionLink.addEventListener("animationend", finish, { once: true });
  window.addEventListener("pageshow", event => { if (event.persisted) finish(); });

  async function enter() {
    if (!document.fonts) return finish();
    try {
      await Promise.allSettled([
        document.fonts.load('1em "Delycost"', "Bahaa & Hadeer"),
        document.fonts.load('1em "Forum"', "YOU ARE INVITED TO THE ENGAGEMENT OF SAT 12 / 4:00 PM - The Garden 86, El Shorouk City GET DIRECTIONS"),
      ]);
      await document.fonts.ready;
      // Keep the flower entrances coherent on cold caches.
      const images = Array.from(document.images, image => image.decode().catch(() => {}));
      await Promise.race([Promise.all(images), new Promise(resolve => setTimeout(resolve, 1000))]);
    } catch {
      return finish();
    }
    if (finished || root.dataset.intro !== "waiting" || document.activeElement === directionLink || matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    requestAnimationFrame(() => {
      if (finished) return;
      root.classList.add("has-written-names");
      root.dataset.intro = "playing";
    });
  }
  enter();
})();
