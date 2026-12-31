const faqData = [
  {
    category: "delivery",
    q: "How fast will my cookies arrive?",
    a: "Orders placed before 12:00 PM in Istanbul qualify for same-day courier delivery. For all other cities, we dispatch via next-day express shipping so your cookies arrive fresh and soft."
  },
  {
    category: "delivery",
    q: "How are the cookies packaged for shipping?",
    a: "Each cookie is individually sealed to lock in moisture, then nestled inside kraft paper dividers inside our signature matte cream gift box."
  },
  {
    category: "delivery",
    q: "Can I order a custom box as a gift?",
    a: "Yes! Head over to our Build a Box page to pick 4, 6, or 8 flavors. We never include prices on the packing slip for gift orders."
  },
  {
    category: "care",
    q: "How should I reheat my cookies at home?",
    a: "For that fresh-out-of-the-oven gooey center, warm your cookie in a preheated oven at 160°C for 3–4 minutes, or microwave it for 12–15 seconds."
  },
  {
    category: "care",
    q: "How long do MELT cookies stay fresh?",
    a: "They are best enjoyed within 4 days at room temperature in an airtight container. You can also freeze them for up to 1 month—just thaw and reheat before serving!"
  },
  {
    category: "ingredients",
    q: "What allergens do your cookies contain?",
    a: "All of our cookies contain wheat (gluten), dairy (European butter), and eggs. Our Pistachio and Walnut flavors contain tree nuts, and all cookies are baked in a kitchen that handles nuts and soy."
  },
  {
    category: "ingredients",
    q: "Do you use any preservatives or artificial flavors?",
    a: "Never. Every batch is made from scratch with real browned butter, organic eggs, pure vanilla bean paste, and couverture chocolate."
  }
];

const faqListEl = document.getElementById("faq-list");
const filterBtns = document.querySelectorAll(".filter-btn");

function renderFAQs(category = "all") {
  faqListEl.innerHTML = "";
  const items = category === "all" ? faqData : faqData.filter(item => item.category === category);

  items.forEach(item => {
    const el = document.createElement("div");
    el.className = "faq-item";
    el.innerHTML = `
      <button class="faq-question" type="button">
        <span>${item.q}</span>
        <span class="faq-toggle-icon">+</span>
      </button>
      <div class="faq-answer">
        <p>${item.a}</p>
      </div>
    `;

    const questionBtn = el.querySelector(".faq-question");
    const answerEl = el.querySelector(".faq-answer");

    questionBtn.addEventListener("click", () => {
      const isOpen = el.classList.contains("open");

      // Close other open items
      document.querySelectorAll(".faq-item.open").forEach(openItem => {
        openItem.classList.remove("open");
        openItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isOpen) {
        el.classList.add("open");
        answerEl.style.maxHeight = answerEl.scrollHeight + "px";
      }
    });

    faqListEl.appendChild(el);
  });
}

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderFAQs(btn.dataset.category);
  });
});

// Initial load
renderFAQs("all");