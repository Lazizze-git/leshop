import { initScrollReveal } from "./scroll-reveal.js";
import { initNav } from "./nav.js";
import { initBriefForm } from "./brief-form.js";

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  initNav();
  initBriefForm();
});
