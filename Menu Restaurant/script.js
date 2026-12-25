// Menu hamburger responsive
const hamburgerBtn = document.getElementById("hamburger-btn");
const mainNav = document.getElementById("main-nav");
const navLinks = mainNav.querySelectorAll("a");

hamburgerBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("active");
  hamburgerBtn.classList.toggle("open", isOpen);
  hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
});

// Ferme le menu mobile quand on clique sur un lien
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("active");
    hamburgerBtn.classList.remove("open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  });
});

// Validation du formulaire de réservation
const reservationForm = document.getElementById("reservation-form");
const guestNameInput = document.getElementById("guest-name");
const guestDateInput = document.getElementById("guest-date");
const guestCountInput = document.getElementById("guest-count");
const feedbackEl = document.getElementById("form-feedback");

// Empêche de sélectionner une date passée
const today = new Date().toISOString().split("T")[0];
guestDateInput.min = today;

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = guestNameInput.value.trim();
  const date = guestDateInput.value;
  const count = parseInt(guestCountInput.value, 10);

  if (name.length < 2) {
    feedbackEl.textContent = "Veuillez saisir votre nom complet (au moins 2 caractères).";
    feedbackEl.className = "form-feedback error";
    guestNameInput.focus();
    return;
  }

  if (!date || date < today) {
    feedbackEl.textContent = "Veuillez choisir une date valide (aujourd'hui ou plus tard).";
    feedbackEl.className = "form-feedback error";
    guestDateInput.focus();
    return;
  }

  if (Number.isNaN(count) || count < 1 || count > 15) {
    feedbackEl.textContent = "Le nombre de personnes doit être compris entre 1 et 15.";
    feedbackEl.className = "form-feedback error";
    guestCountInput.focus();
    return;
  }

  feedbackEl.textContent = `Merci ${name} ! Votre table pour ${count} personne(s) le ${date} est bien enregistrée.`;
  feedbackEl.className = "form-feedback success";
  reservationForm.reset();
});