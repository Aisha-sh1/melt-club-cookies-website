// === FAVORITE COOKIES ===
const favorites = [
  {
    rank: "#1 Best Seller",
    name: "Milk Chocolate Cookie",
    desc: "Loaded with melted milk chocolate chunks and crisp golden edges.",
    price: "$4.00",
    image: "images/milk-ck.webp"
  },
  {
    rank: "#2 Fan Pick",
    name: "Caramel Cookie",
    desc: "Warm salted caramel oozing from a soft, chewy brown butter center.",
    price: "$4.50",
    image: "images/caramel-ck.webp"
  },
  {
    rank: "#3 Gourmet Hit",
    name: "Pistachio Cookie",
    desc: "Generously packed with roasted pistachios and creamy pistachio swirls.",
    price: "$5.00",
    image: "images/pistachio-ck.webp"
  },
  {
    rank: "#4 Box Favorite",
    name: "Tasting Box (4 pcs)",
    desc: "Classic, Milk Chocolate, Caramel & Pistachio together in one box.",
    price: "$15.50",
    image: "images/tasting-4-pcs.webp"
  }
];

// === CUSTOMER REVIEWS ===
const reviews = [
  {
    rating: 5,
    text: "The caramel cookie literally melted when I broke it in half. Best texture I've ever had from an online bakery!",
    name: "Maya L.",
    flavor: "Caramel Cookie"
  },
  {
    rating: 5,
    text: "Ordered the Tasting Box for a movie night and it was gone in ten minutes. The pistachio flavor is unreal.",
    name: "Daniel K.",
    flavor: "Tasting Box (4 pcs)"
  },
  {
    rating: 5,
    text: "Crispy outside, soft and gooey inside. Heating the Dark Chocolate cookie for 15 seconds is a total game changer.",
    name: "Selin A.",
    flavor: "Dark Chocolate Cookie"
  },
  {
    rating: 4,
    text: "Super fresh packaging and generous chunks of milk chocolate in every bite. Definitely ordering by weight next time!",
    name: "Aisha S.",
    flavor: "Milk Chocolate Cookie"
  }
];

// Render Favorites
const favoritesGrid = document.getElementById("favorites-grid");
favorites.forEach(item => {
  const card = document.createElement("article");
  card.className = "fav-card";
  card.innerHTML = `
    <span class="fav-rank">${item.rank}</span>
    <button class="fav-heart-btn" title="Favorite">♥</button>
    <div class="fav-img-wrap">
      <img src="${item.image}" alt="${item.name}">
    </div>
    <h3>${item.name}</h3>
    <p class="fav-desc">${item.desc}</p>
    <div class="fav-meta">
      <span class="fav-price">${item.price}</span>
      <a href="products.html" class="fav-link">View in Shop</a>
    </div>
  `;

  // Toggle heart animation
  const heartBtn = card.querySelector(".fav-heart-btn");
  heartBtn.addEventListener("click", () => {
    heartBtn.textContent = heartBtn.textContent === "♥" ? "♡" : "♥";
  });

  favoritesGrid.appendChild(card);
});

// Render Customer Reviews
const reviewsGrid = document.getElementById("reviews-grid");
reviews.forEach(review => {
  const card = document.createElement("article");
  card.className = "review-card";
  const stars = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  card.innerHTML = `
    <div>
      <div class="review-stars">${stars}</div>
      <p class="review-text">"${review.text}"</p>
    </div>
    <div class="reviewer-info">
      <span class="reviewer-name">${review.name}</span>
      <span class="reviewer-flavor">${review.flavor}</span>
    </div>
  `;
  reviewsGrid.appendChild(card);
});