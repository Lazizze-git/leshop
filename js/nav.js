/**
 * Menu mobile : ouverture/fermeture du panneau plein écran.
 * Le panneau est opaque et ne masque jamais la barre : la
 * fermeture rend simplement le focus au bouton d'ouverture.
 */
export function initNav() {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!(burger instanceof HTMLElement) || !(links instanceof HTMLElement)) return;

  const setState = (isOpen) => {
    links.classList.toggle("is-open", isOpen);
    document.documentElement.classList.toggle("menu-open", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  };

  const isOpen = () => burger.getAttribute("aria-expanded") === "true";

  burger.addEventListener("click", () => setState(!isOpen()));

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setState(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setState(false);
    burger.focus();
  });

  // Passage en desktop menu ouvert (rotation de tablette, redimensionnement) :
  // le panneau disparaît mais `menu-open` resterait posé sur <html>, ce qui
  // bloquerait le défilement de la page entière. On referme donc l'état.
  const desktop = window.matchMedia("(min-width: 48rem)");
  const closeOnDesktop = (event) => {
    if (event.matches && isOpen()) setState(false);
  };
  if (typeof desktop.addEventListener === "function") {
    desktop.addEventListener("change", closeOnDesktop);
  }
}
