const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();

  formStatus.textContent = `Thanks, ${name}! We received your message and will reply soon 🍪`;
  contactForm.reset();
});