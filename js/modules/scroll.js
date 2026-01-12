/**
 * Scroll Module
 * Handles scroll indicator and scroll-related features
 */

export function initScroll() {
  const nav = document.querySelector(".nav");
  const scrollIndicator = document.querySelector(".hero-scroll-indicator");

  if (scrollIndicator) {
    scrollIndicator.addEventListener("click", function () {
      const aboutSection = document.querySelector("#about");
      if (aboutSection) {
        const navHeight = nav.offsetHeight;
        const targetPosition = aboutSection.offsetTop - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });

    // Hide scroll indicator after scrolling
    window.addEventListener("scroll", function () {
      if (window.pageYOffset > 200) {
        scrollIndicator.style.opacity = "0";
        scrollIndicator.style.pointerEvents = "none";
      } else {
        scrollIndicator.style.opacity = "1";
        scrollIndicator.style.pointerEvents = "auto";
      }
    });
  }
}
