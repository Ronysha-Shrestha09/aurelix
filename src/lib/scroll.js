import Lenis from "lenis";

let lenis = null;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {};

  lenis = new Lenis({
    autoRaf: true,
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });

  window.addEventListener("click", handleAnchorClick);

  return () => {
    window.removeEventListener("click", handleAnchorClick);
    lenis?.destroy();
    lenis = null;
  };
}

// Route every in-page "#section" link through Lenis
function handleAnchorClick(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
  const link = e.target.closest?.('a[href^="#"]');
  if (!link) return;
  const hash = link.getAttribute("href");
  const el = hash.length > 1 ? document.querySelector(hash) : null;
  if (!el) return;
  e.preventDefault();
  // Wait a frame so a menu closing on this same click has unpaused scrolling
  requestAnimationFrame(() => scrollToSection(el));
  history.replaceState(null, "", hash);
}

// Scroll to "#section" (or an element). Falls back to native scrolling
// when Lenis is off (reduced motion).
export function scrollToSection(target) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;

  if (lenis) {
    // Lenis honours the section's CSS scroll-margin-top (navbar height, set in index.css)
    lenis.scrollTo(el);
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

// Freeze page scrolling while a modal or the mobile menu is open.
export function lockScroll(locked) {
  if (locked) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }
}
