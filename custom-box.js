const availableFlavors = [
  { id: "caramel", name: "Caramel", price: 4.5, image: "images/caramel-ck.webp" },
  { id: "milk", name: "Milk Chocolate", price: 4.0, image: "images/milk-ck.webp" },
  { id: "dark", name: "Dark Chocolate", price: 4.2, image: "images/dark-ck.webp" },
  { id: "pistachio", name: "Pistachio", price: 5.0, image: "images/pistachio-ck.webp" },
  { id: "white", name: "White Chocolate", price: 4.2, image: "images/white-ck.webp" },
  { id: "walnut", name: "Walnut", price: 4.5, image: "images/walnut-ck.webp" },
  { id: "classic", name: "Classic Plain", price: 3.5, image: "images/classic-ck.webp" }
];

let boxSize = 4;
let selectedCookies = [];

const boxSlotsEl = document.getElementById("box-slots");
const flavorsGridEl = document.getElementById("flavors-grid");
const statusTextEl = document.getElementById("box-status-text");
const progressFillEl = document.getElementById("progress-fill");
const boxTotalEl = document.getElementById("box-total");
const completeBtn = document.getElementById("complete-box-btn");
const feedbackEl = document.getElementById("box-feedback");

function formatPrice(val) {
  return `$${val.toFixed(2)}`;
}

// Render flavor picker cards
function renderFlavors() {
  flavorsGridEl.innerHTML = "";
  availableFlavors.forEach(flavor => {
    const card = document.createElement("div");
    card.className = "flavor-card";
    card.innerHTML = `
      <img src="${flavor.image}" alt="${flavor.name}">
      <h4>${flavor.name}</h4>
      <span>${formatPrice(flavor.price)}</span>
      <div class="add-pill">+ Add</div>
    `;
    card.addEventListener("click", () => addCookieToBox(flavor));
    flavorsGridEl.appendChild(card);
  });
}

// Render live box slots
function renderBox() {
  boxSlotsEl.innerHTML = "";
  const count = selectedCookies.length;
  const remaining = boxSize - count;

  // Update progress & status
  statusTextEl.textContent = `${count} of ${boxSize} cookies selected`;
  progressFillEl.style.width = `${(count / boxSize) * 100}%`;

  // Update total price
  const total = selectedCookies.reduce((sum, item) => sum + item.price, 0);
  boxTotalEl.textContent = formatPrice(total);

  // Update button state
  if (remaining === 0) {
    completeBtn.disabled = false;
    completeBtn.textContent = `Order My ${boxSize}-Piece Box (${formatPrice(total)})`;
  } else {
    completeBtn.disabled = true;
    completeBtn.textContent = `Select ${remaining} more to order`;
  }

  // Draw slots
  for (let i = 0; i < boxSize; i++) {
    const slot = document.createElement("div");
    const cookie = selectedCookies[i];

    if (cookie) {
      slot.className = "box-slot filled";
      slot.title = "Click to remove";
      slot.innerHTML = `
        <span class="remove-hint">✕</span>
        <img src="${cookie.image}" alt="${cookie.name}">
        <span class="slot-name">${cookie.name}</span>
      `;
      slot.addEventListener("click", () => removeCookieFromBox(i));
    } else {
      slot.className = "box-slot";
      slot.innerHTML = `<span class="slot-empty-text">Slot ${i + 1}</span>`;
    }

    boxSlotsEl.appendChild(slot);
  }
}

function addCookieToBox(flavor) {
  feedbackEl.textContent = "";
  if (selectedCookies.length >= boxSize) {
    feedbackEl.textContent = `Your box of ${boxSize} is already full! Remove one to swap.`;
    return;
  }
  selectedCookies.push(flavor);
  renderBox();
}

function removeCookieFromBox(index) {
  feedbackEl.textContent = "";
  selectedCookies.splice(index, 1);
  renderBox();
}

// Size selector buttons
document.querySelectorAll(".size-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    boxSize = parseInt(btn.dataset.size, 10);
    if (selectedCookies.length > boxSize) {
      selectedCookies = selectedCookies.slice(0, boxSize);
    }
    feedbackEl.textContent = "";
    renderBox();
  });
});

// Clear button
document.getElementById("clear-box-btn").addEventListener("click", () => {
  selectedCookies = [];
  feedbackEl.textContent = "";
  renderBox();
});

// Complete order button (saves directly to shared cart in localStorage)
completeBtn.addEventListener("click", () => {
  const total = selectedCookies.reduce((sum, item) => sum + item.price, 0);
  const summary = selectedCookies.map(c => c.name).join(", ");

  // Mevcut sepeti al (yoksa boş dizi oluştur)
  const cart = JSON.parse(localStorage.getItem("melt-cart")) || [];

  const boxKey = `custom-${boxSize}-${selectedCookies.map(c => c.id).sort().join("-")}`;
  const boxName = `Custom Box (${boxSize} pcs): ${summary}`;

  const existing = cart.find(item => item.key === boxKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ key: boxKey, name: boxName, price: total, qty: 1 });
  }

  // Sepeti kaydet
  localStorage.setItem("melt-cart", JSON.stringify(cart));

  feedbackEl.innerHTML = `Added to cart! <a href="products.html" style="color: var(--accent-color); text-decoration: underline;">Go to Shop & Cart →</a>`;
  selectedCookies = [];
  renderBox();
});

// Init
renderFlavors();
renderBox();