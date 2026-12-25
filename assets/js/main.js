/* =========================================
   Chapter navigation & progress
   ========================================= */

(function () {
  const chapters = document.querySelectorAll(".chapter");
  const progressFill = document.querySelector(".scroll-progress__fill");
  const currentChapterEl = document.querySelector(
    ".chapter-indicator__current"
  );

  if (!chapters.length || !progressFill || !currentChapterEl) {
    return;
  }

  // Detect which chapter is currently in view and update the indicator.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(chapters).indexOf(entry.target) + 1;
          currentChapterEl.textContent = String(index).padStart(2, "0");
        }
      });
    },
    { threshold: 0.35 }
  );

  chapters.forEach((chapter) => observer.observe(chapter));

  // Update the scroll progress bar as the user scrolls.
  function updateProgress() {
    const winHeight = window.innerHeight;
    const docHeight =
      document.documentElement.scrollHeight - winHeight;
    const scrolled = window.scrollY;
    const progress = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    progressFill.style.width = `${Math.min(Math.max(progress, 0), 100)}%`;
  }

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
})();
