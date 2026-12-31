const flavorGuides = [
  {
    id: "caramel",
    name: "Caramel Cookie",
    subtitle: "Rich browned butter dough folded with chewy salted caramel chunks and flaky sea salt.",
    image: "images/caramel-ck.webp",
    bakeTemp: "180°C",
    bakeTime: "11 mins",
    chillTime: "24 hrs",
    ingredients: [
      "Browned Butter", "Dark Brown Sugar", "Soft Caramel Cubes",
      "Free-Range Eggs", "Sea Salt Flakes", "Vanilla Extract"
    ],
    steps: [
      "Slowly brown unsalted butter until it turns golden and smells nutty, then let it cool slightly.",
      "Whisk with dark brown sugar and vanilla until glossy and thick.",
      "Fold in flour and generous chunks of soft caramel cubes, then chill the dough for 24 hours.",
      "Bake until edges are crisp and golden, finishing with a pinch of flaky sea salt straight out of the oven."
    ]
  },
  {
    id: "milk",
    name: "Milk Chocolate Cookie",
    subtitle: "Our signature bestseller packed with hand-chopped milk chocolate pools.",
    image: "images/milk-ck.webp",
    bakeTemp: "180°C",
    bakeTime: "10 mins",
    chillTime: "24 hrs",
    ingredients: [
      "European Butter", "Milk Chocolate Chunks", "Brown & White Sugar",
      "Bread & Pastry Flour", "Vanilla Bean Paste", "Sea Salt"
    ],
    steps: [
      "Cream butter with a balanced blend of brown and white sugar for crisp edges and a chewy middle.",
      "Incorporate eggs and pure vanilla bean paste until airy and smooth.",
      "Fold in oversized hand-chopped milk chocolate chunks so every bite creates melted pockets.",
      "Scoop tall dough balls, chill overnight, and bake just until the centers look soft and gooey."
    ]
  },
  {
    id: "dark",
    name: "Dark Chocolate Cookie",
    subtitle: "Double-cocoa indulgence crafted with 70% dark chocolate couverture.",
    image: "images/dark-ck.webp",
    bakeTemp: "175°C",
    bakeTime: "10 mins",
    chillTime: "18 hrs",
    ingredients: [
      "70% Dark Chocolate", "Dutch-Process Cocoa", "Brown Sugar",
      "Espresso Pinch", "Unsalted Butter", "Flaky Sea Salt"
    ],
    steps: [
      "Sift rich Dutch-process cocoa powder with flour and a tiny pinch of espresso to deepen the chocolate notes.",
      "Whip melted butter with dark brown sugar until satin-smooth.",
      "Fold in chopped 70% dark chocolate chunks for glossy, bittersweet pools inside the dough.",
      "Bake gently at 175°C so the center stays brownie-like and ultra fudgy."
    ]
  },
  {
    id: "pistachio",
    name: "Pistachio Cookie",
    subtitle: "A gourmet blend of roasted green pistachios, pistachio cream, and white chocolate.",
    image: "images/pistachio-ck.webp",
    bakeTemp: "175°C",
    bakeTime: "11 mins",
    chillTime: "24 hrs",
    ingredients: [
      "Roasted Pistachios", "Pistachio Cream", "White Chocolate Chips",
      "Browned Butter", "Vanilla Extract", "Sea Salt"
    ],
    steps: [
      "Lightly toast shelled green pistachios to bring out their natural aroma and crunch.",
      "Blend creamy pistachio butter right into the chilled dough base.",
      "Fold in crushed pistachios and a handful of white chocolate chips for smooth sweetness.",
      "Top with extra pistachio pieces before baking so the crust turns vibrant and crisp."
    ]
  },
  {
    id: "white",
    name: "White Chocolate Cookie",
    subtitle: "Silky, buttery dough loaded with caramelized white chocolate chunks.",
    image: "images/white-ck.webp",
    bakeTemp: "175°C",
    bakeTime: "10 mins",
    chillTime: "20 hrs",
    ingredients: [
      "White Chocolate Chunks", "Sweet Cream Butter", "Golden Sugar",
      "Vanilla Bean", "Pastry Flour", "Pinch of Salt"
    ],
    steps: [
      "Whisk soft butter with golden sugar and generous vanilla bean paste.",
      "Mix in flour gently to avoid overworking the dough and keep it tender.",
      "Fold in thick white chocolate chunks that lightly caramelize along the edges while baking.",
      "Let cool on the tray for 5 minutes so the creamy centers set perfectly."
    ]
  },
  {
    id: "walnut",
    name: "Walnut Cookie",
    subtitle: "Warm, nutty crunch with toasted walnut halves and a hint of brown sugar.",
    image: "images/walnut-ck.webp",
    bakeTemp: "180°C",
    bakeTime: "12 mins",
    chillTime: "24 hrs",
    ingredients: [
      "Toasted Walnuts", "Brown Sugar", "Unsalted Butter",
      "Warm Vanilla", "Hint of Cinnamon", "Dark Sugar Crust"
    ],
    steps: [
      "Oven-toast whole walnut halves until fragrant, then roughly chop them.",
      "Beat butter and dark brown sugar together with a whisper of cinnamon.",
      "Fold toasted walnuts into the dough so every cookie has a hearty crunch.",
      "Bake to a deep golden finish for a classic, comforting aroma."
    ]
  },
  {
    id: "classic",
    name: "Classic Plain Cookie",
    subtitle: "Simple perfection—pure butter, golden sugar, and real vanilla bean.",
    image: "images/classic-ck.webp",
    bakeTemp: "180°C",
    bakeTime: "9 mins",
    chillTime: "24 hrs",
    ingredients: [
      "Cultured Butter", "Organic Eggs", "Vanilla Bean Paste",
      "Cane Sugar", "Unbleached Flour", "Fine Sea Salt"
    ],
    steps: [
      "Start with high-quality cultured butter and let it soften naturally at room temperature.",
      "Cream with cane sugar and real vanilla bean paste until pale and fluffy.",
      "Chill the dough for a full 24 hours so the flavors meld deeply.",
      "Bake until delicately crisp around the rim while keeping the inside pillowy soft."
    ]
  }
];

const tabsContainer = document.getElementById("flavor-tabs");
const showcase = document.getElementById("recipe-showcase");

function renderRecipe(flavor) {
  // Trigger fresh fade animation
  showcase.style.animation = "none";
  void showcase.offsetWidth;
  showcase.style.animation = "fadeIn 0.4s ease";

  showcase.innerHTML = `
    <div class="recipe-visual">
      <img src="${flavor.image}" alt="${flavor.name}">
      <div class="bake-specs">
        <div class="spec-item">
          <span>Bake Temp</span>
          <strong>${flavor.bakeTemp}</strong>
        </div>
        <div class="spec-item">
          <span>Bake Time</span>
          <strong>${flavor.bakeTime}</strong>
        </div>
        <div class="spec-item">
          <span>Dough Chill</span>
          <strong>${flavor.chillTime}</strong>
        </div>
      </div>
    </div>

    <div class="recipe-details">
      <h3>${flavor.name}</h3>
      <p class="recipe-subtitle">${flavor.subtitle}</p>

      <div class="recipe-block">
        <h4>Key Ingredients</h4>
        <ul class="ingredients-list">
          ${flavor.ingredients.map(ing => `<li>${ing}</li>`).join("")}
        </ul>
      </div>

      <div class="recipe-block">
        <h4>How We Bake It</h4>
        <ol class="steps-list">
          ${flavor.steps.map((step, idx) => `
            <li>
              <span class="step-num">${idx + 1}</span>
              <span>${step}</span>
            </li>
          `).join("")}
        </ol>
      </div>

      <div class="recipe-footer">
        <a href="products.html" class="order-flavor-btn">Try This Flavor →</a>
      </div>
    </div>
  `;
}

// Create tabs
flavorGuides.forEach((flavor, index) => {
  const btn = document.createElement("button");
  btn.className = `flavor-tab ${index === 0 ? "active" : ""}`;
  btn.textContent = flavor.name.replace(" Cookie", "");

  btn.addEventListener("click", () => {
    document.querySelectorAll(".flavor-tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderRecipe(flavor);
  });

  tabsContainer.appendChild(btn);
});

// Show first recipe by default
renderRecipe(flavorGuides[0]);