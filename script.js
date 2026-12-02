// SHIN EXALTED — the words on the glass: the tagline typing itself out, and the logo now and
// then losing the signal for a moment. (The sky behind is CSS: style.css, .sky.)

(() => {
  "use strict";

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── the words on the glass ──
  const tagline = document.querySelector(".tagline__text");
  if (tagline && !still) {
    const full = tagline.textContent;
    tagline.textContent = "";
    let i = 0;
    const type = () => {
      tagline.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(type, 38 + Math.random() * 60);
    };
    setTimeout(type, 600);
  }

  // now and then the logo loses the signal for a moment
  const logo = document.querySelector(".logo");
  if (logo && !still) {
    const glitch = () => {
      logo.classList.add("is-glitching");
      setTimeout(() => logo.classList.remove("is-glitching"), 200);
      setTimeout(glitch, 12000 + Math.random() * 14000);
    };
    setTimeout(glitch, 6000);
  }
})();
