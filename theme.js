document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("melt-theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
  }

  // Navbar'ın sağ tarafındaki butonun yanına otomatik güneş/ay butonu ekler
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "theme-toggle-btn";
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-label", "Toggle dark mode");
  toggleBtn.title = "Switch Theme";

  const updateIcon = () => {
    const isDark = document.body.classList.contains("dark-mode");
    toggleBtn.textContent = isDark ? "☀️" : "🌙";
  };

  updateIcon();

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("melt-theme", isDark ? "dark" : "light");
    updateIcon();
  });

  // Sağdaki aksiyon butonundan hemen önce ekle
  const rightAction = navbar.querySelector(".shop-cta-btn, .cart-btn, #open-cart-btn, .cta-btn, .order-btn, .nav-btn");
  if (rightAction) {
    const wrapper = document.createElement("div");
    wrapper.style.display = "flex";
    wrapper.style.alignItems = "center";
    wrapper.style.gap = "10px";
    rightAction.parentNode.insertBefore(wrapper, rightAction);
    wrapper.appendChild(toggleBtn);
    wrapper.appendChild(rightAction);
  } else {
    navbar.appendChild(toggleBtn);
  }
});