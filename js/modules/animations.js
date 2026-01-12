/**
 * Animations Module
 * Handles scroll animations and parallax effects
 */

export function initAnimations() {
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe timeline items
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item) => {
    observer.observe(item);
  });

  // Observe passion cards
  const passionCards = document.querySelectorAll(".passion-card");
  passionCards.forEach((card, index) => {
    // Add staggered delay
    card.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(card);
  });

  // Observe other sections for general fade-in
  const sections = document.querySelectorAll(".section");
  sections.forEach((section) => {
    const sectionTitle = section.querySelector(".section-title");
    if (sectionTitle) {
      observer.observe(sectionTitle);
    }
  });

  // Parallax effect disabled - photo stays fixed
  // const heroImage = document.querySelector(".hero-image");
  // const heroBlob = document.querySelector(".hero-blob");

  // if (heroImage && heroBlob && window.innerWidth > 768) {
  //   window.addEventListener("scroll", function () {
  //     const scrolled = window.pageYOffset;
  //     const rate = scrolled * 0.3;

  //     if (scrolled < window.innerHeight) {
  //       heroImage.style.transform = `translateY(${rate}px) scale(1)`;
  //       heroBlob.style.transform = `translateY(${rate * 0.5}px)`;
  //     }
  //   });
  // }

  // Card hover effects enhancement
  const cards = document.querySelectorAll(
    ".formation-card, .passion-card, .timeline-content"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });
}
