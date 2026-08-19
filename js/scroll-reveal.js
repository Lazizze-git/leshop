/**
 * Révèle les éléments `.reveal` à l'entrée dans le viewport
 * (fade-in + translateY, défini en CSS via `.is-visible`).
 * Les éléments voisins (même parent) apparaissent en cascade douce,
 * puis le délai est retiré pour ne pas ralentir les hovers.
 */
export function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (elements.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  applyStaggerDelays(elements);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        clearDelayAfterReveal(el);
        observer.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/** Décale de 80ms chaque élément `.reveal` partageant le même parent (max 320ms). */
function applyStaggerDelays(elements) {
  const countByParent = new Map();
  elements.forEach((el) => {
    const parent = el.parentElement;
    const index = countByParent.get(parent) ?? 0;
    if (index > 0) {
      el.style.transitionDelay = `${Math.min(index * 80, 320)}ms`;
    }
    countByParent.set(parent, index + 1);
  });
}

/** Retire le délai une fois l'apparition terminée (sinon il retarderait les hovers). */
function clearDelayAfterReveal(el) {
  if (!el.style.transitionDelay) return;
  el.addEventListener(
    "transitionend",
    () => {
      el.style.transitionDelay = "";
    },
    { once: true }
  );
}
