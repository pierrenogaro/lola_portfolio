/**
 * Main JavaScript file for Lola David's Portfolio
 * Imports and initializes all modules
 */

import { initNavigation } from "./modules/navigation.js";
import { initAnimations } from "./modules/animations.js";
import { initScroll } from "./modules/scroll.js";

(function () {
  "use strict";

  // Initialize all modules
  initNavigation();
  initAnimations();
  initScroll();

  // Performance: Lazy loading for images
  if ("loading" in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach((img) => {
      img.src = img.dataset.src || img.src;
    });
  }

  // Console message
  console.log(
    "%c👋 Bienvenue sur le portfolio de Lola David",
    "color: #E07A9A; font-size: 16px; font-weight: bold;"
  );
  console.log(
    "%cSite développé avec HTML5, CSS3 et JavaScript vanilla",
    "color: #1F1F2E; font-size: 12px;"
  );
})();
