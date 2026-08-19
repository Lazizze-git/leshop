/**
 * Formulaire de brief : validation côté client, marquage des champs
 * en défaut et affichage du fichier choisi.
 *
 * NOTE : l'envoi réel n'est pas branché (aucun backend fourni).
 * Brancher `submitBrief()` sur un service (Formspree, API maison…)
 * avant la mise en ligne.
 */
const REQUIRED_FIELDS = ["f-nom", "f-email", "f-description"];
const FILE_HINT_DEFAULT = "Importer un fichier";

export function initBriefForm() {
  const form = document.getElementById("brief-form");
  if (!(form instanceof HTMLFormElement)) return;

  const errorBox = document.getElementById("form-error");
  const successBox = document.getElementById("form-success");
  const fileInput = document.getElementById("f-fichier");
  const fileHint = document.getElementById("f-fichier-hint");

  if (fileInput instanceof HTMLInputElement && fileHint instanceof HTMLElement) {
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      fileHint.textContent = file ? file.name : FILE_HINT_DEFAULT;
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = validate(form);
    showError(errorBox, message);
    if (message !== null) return;

    submitBrief(form)
      .then(() => {
        form.reset();
        if (fileHint instanceof HTMLElement) fileHint.textContent = FILE_HINT_DEFAULT;
        clearInvalidMarks(form);
        if (successBox instanceof HTMLElement) successBox.hidden = false;
      })
      .catch(() => {
        showError(
          errorBox,
          "Une erreur est survenue lors de l'envoi. Réessayez ou écrivez-nous directement."
        );
      });
  });
}

function showError(box, message) {
  if (!(box instanceof HTMLElement)) return;
  box.hidden = message === null;
  box.textContent = message ?? "";
}

/** Retourne un message d'erreur, ou null si le formulaire est valide. */
function validate(form) {
  clearInvalidMarks(form);

  const emptyField = REQUIRED_FIELDS.map((id) => document.getElementById(id)).find(
    (input) =>
      (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) &&
      !input.value.trim()
  );

  if (emptyField) {
    markInvalid(emptyField);
    return "Merci de remplir tous les champs obligatoires (*).";
  }

  const email = document.getElementById("f-email");
  if (
    email instanceof HTMLInputElement &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
  ) {
    markInvalid(email);
    return "L'adresse e-mail ne semble pas valide.";
  }

  if (form.querySelectorAll('input[name="service"]:checked').length === 0) {
    return "Merci de choisir au moins un type de service.";
  }

  return null;
}

function markInvalid(input) {
  input.setAttribute("aria-invalid", "true");
  input.closest(".field")?.classList.add("field--invalid");
  input.focus();
}

function clearInvalidMarks(form) {
  form.querySelectorAll(".field--invalid").forEach((field) => {
    field.classList.remove("field--invalid");
    field.querySelectorAll("[aria-invalid]").forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });
}

/** À brancher sur un vrai service d'envoi avant la mise en ligne. */
function submitBrief(_form) {
  return Promise.resolve();
}
