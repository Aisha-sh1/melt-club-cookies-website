// === PRODUCT DATABASE ===
const products = [
  // 1. CATEGORY: SINGLES
  { id: "s1", category: "single", name: "Caramel Cookie", desc: "Salted caramel chunks with a soft, gooey center.", price: 4.5, image: "images/caramel-ck.webp", tag: "New" },
  { id: "s2", category: "single", name: "Milk Chocolate Cookie", desc: "Our classic bestseller loaded with milk chocolate chunks.", price: 4.0, image: "images/milk-ck.webp", tag: "Bestseller" },
  { id: "s3", category: "single", name: "Dark Chocolate Cookie", desc: "Rich 70% dark chocolate and deep cocoa indulgence.", price: 4.2, image: "images/dark-ck.webp", tag: "Rich Cocoa" },
  { id: "s4", category: "single", name: "Pistachio Cookie", desc: "Generously packed with roasted pistachios and buttery dough.", price: 5.0, image: "images/pistachio-ck.webp", tag: "Special" },
  { id: "s5", category: "single", name: "White Chocolate Cookie", desc: "Creamy white chocolate chunks for a smooth, balanced sweetness.", price: 4.2, image: "images/white-ck.webp", tag: "" },
  { id: "s6", category: "single", name: "Walnut Cookie", desc: "Toasted walnuts blended with brown sugar and warm vanilla.", price: 4.5, image: "images/walnut-ck.webp", tag: "" },
  { id: "s7", category: "single", name: "Classic Plain Cookie", desc: "Pure buttery dough with crisp golden edges and vanilla aroma.", price: 3.5, image: "images/classic-ck.webp", tag: "" },

  // 2. CATEGORY: BY WEIGHT (price = 1 kg price)
  { id: "w1", category: "weight", name: "Caramel (By Weight)", desc: "Freshly packed salted caramel cookies in your chosen weight.", price: 36, image: "images/caramel-ck-by-weight.webp", tag: "Pick Weight" },
  { id: "w2", category: "weight", name: "Milk Chocolate (By Weight)", desc: "Crowd-pleasing classic chocolate chip cookies by weight.", price: 32, image: "images/milk-ck-by-weight.webp", tag: "Bestseller" },
  { id: "w3", category: "weight", name: "Dark Chocolate (By Weight)", desc: "Intense dark chocolate bites, perfect with coffee.", price: 34, image: "images/dark-ck-by-weight.webp", tag: "" },
  { id: "w4", category: "weight", name: "Pistachio (By Weight)", desc: "Gourmet roasted pistachio cookies packed fresh.", price: 42, image: "images/pistachio-ck-by-weight.webp", tag: "Gourmet" },
  { id: "w5", category: "weight", name: "White Chocolate (By Weight)", desc: "Soft-baked cookies filled with creamy white chocolate.", price: 34, image: "images/white-ck-by-weight.webp", tag: "" },
  { id: "w6", category: "weight", name: "Walnut (By Weight)", desc: "Crunchy toasted walnut cookies that stay fresh longer.", price: 36, image: "images/walnut-ck-by-weight.webp", tag: "" },
  { id: "w7", category: "weight", name: "Classic Plain (By Weight)", desc: "Light and buttery plain cookies for tea or coffee time.", price: 28, image: "images/classic-ck-by-weight.webp", tag: "" },

  // 3. CATEGORY: CURATED BOXES
  { id: "b1", category: "box", name: "Tasting Box (4 pcs)", desc: "A starter box featuring Classic, Milk Chocolate, Caramel & Pistachio.", price: 15.5, image: "images/tasting-4-pcs.webp", tag: "Best Value" },
  { id: "b2", category: "box", name: "MELT Party Box (8 pcs)", desc: "All 7 signature flavors plus 1 extra bestseller cookie.", price: 29.0, image: "images/tasting-8-pcs.webp", tag: "Popular" },
  { id: "b3", category: "box", name: "Dark Lovers Box (6 pcs)", desc: "2 Dark Chocolate, 2 Milk Chocolate & 2 Walnut cookies.", price: 23.0, image: "images/tasting-6-pcs.webp", tag: "Curated" }
];

const categoryLabels = {
  single: "Single",
  weight: "By Weight",
  box: "Curated Box"
};

let cart = JSON.parse(localStorage.getItem("melt-cart")) || [];

function saveCart() {
  localStorage.setItem("melt-cart", JSON.stringify(cart));
}

const productsGrid = document.getElementById("products-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

// Render products to the grid
function renderProducts(filter = "all") {
  productsGrid.innerHTML = "";
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

  filtered.forEach(product => {
    const isWeight = product.category === "weight";
    const defaultPrice = isWeight ? product.price * 0.25 : product.price;

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.selectedWeight = isWeight ? "250g" : "";
    card.dataset.currentPrice = defaultPrice;

    card.innerHTML = `
      ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <span class="product-category-label">${categoryLabels[product.category]}</span>
      <h3>${product.name}</h3>
      <p class="product-desc">${product.desc}</p>
      ${isWeight ? `
        <div class="weight-selector">
          <button class="weight-btn active" data-mult="0.25" data-label="250g">250g</button>
          <button class="weight-btn" data-mult="0.5" data-label="500g">500g</button>
          <button class="weight-btn" data-mult="1" data-label="1 kg">1 kg</button>
        </div>
      ` : ""}
      <div class="product-footer">
        <span class="product-price">${formatPrice(defaultPrice)}</span>
        <button class="add-to-cart-btn">Add to Cart</button>
      </div>
    `;

    // Weight selector logic
    if (isWeight) {
      const weightBtns = card.querySelectorAll(".weight-btn");
      const priceEl = card.querySelector(".product-price");

      weightBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          weightBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const mult = parseFloat(btn.dataset.mult);
          const newPrice = product.price * mult;
          priceEl.textContent = formatPrice(newPrice);
          card.dataset.selectedWeight = btn.dataset.label;
          card.dataset.currentPrice = newPrice;
        });
      });
    }

    // Add to cart event
    card.querySelector(".add-to-cart-btn").addEventListener("click", () => {
      const label = card.dataset.selectedWeight;
      const price = parseFloat(card.dataset.currentPrice);
      const displayName = label ? `${product.name} - ${label}` : product.name;
      addToCart(`${product.id}-${label}`, displayName, price);
    });

    productsGrid.appendChild(card);
  });
}

// Filter tabs
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category);
  });
});

// === CART LOGIC ===
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("open-cart-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(key, name, price) {
  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ key, name, price, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function changeQty(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.key !== key);
  }
  updateCartUI();
}

function updateCartUI() {
  saveCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart-msg">Your cart is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = "";
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span>${formatPrice(item.price)} × ${item.qty}</span>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn minus">-</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn plus">+</button>
      </div>
    `;
    row.querySelector(".minus").addEventListener("click", () => changeQty(item.key, -1));
    row.querySelector(".plus").addEventListener("click", () => changeQty(item.key, 1));
    cartItemsEl.appendChild(row);
  });
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your order! Your cookies are being prepared 🍪");
  cart = [];
  updateCartUI();
  closeCart();
});

// Show all products & load saved cart on initial load
renderProducts("all");
updateCartUI();