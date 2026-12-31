<img width="2688" height="1512" alt="Gemini_Generated_Image_7461e32edbc964dc" src="https://github.com/user-attachments/assets/73fe79c8-8589-48a5-925b-01c77e2144e3" />
# 🍪 MELT Club — Boutique Cookie Website

A dynamic, fully responsive, and interactive multi-page web application for a craft cookie bakery. Built entirely from scratch using semantic HTML5, modern CSS3 (CSS Variables, Flexbox, CSS Grid), and Vanilla JavaScript.

> **Live Demo:** [👉 Visit MELT Club Live](https://Aisha-sh1.github.io/melt-club-cookies-website/)

---

## ✨ Features

- **Dynamic Homepage & Storytelling:** Smooth scroll-triggered experience showcasing the bakery's craft, bakes, and signature cookie stack.
- **Interactive Shop (`products.html`):** Category filtering (Singles, By Weight, Curated Boxes) and dynamic weight selectors (`250g`, `500g`, `1 kg`) with live price updates.
- **Build Your Own Box (`custom-box.html`):** Interactive box builder allowing customers to choose a box size (4, 6, or 8 pcs), pick custom flavors, remove/swap items, track progress, and send the custom box directly to the cart.
- **Persistent Shopping Cart:** Powered by `localStorage` so selected products and custom boxes remain saved across pages and browser refreshes.
- **Site-Wide Light & Dark Mode:** Seamless cream/espresso theme toggle synced across every page via `localStorage`.
- **How It's Made (`recipes.html`):** Interactive flavor selector displaying bake temperature, baking time, dough chill duration, key ingredients, and step-by-step baking instructions.
- **Favorites & Customer Reviews (`favorites.html`):** Highlights bestselling cookies and customer feedback.
- **FAQ & Delivery Info (`faq.html`):** Filterable accordion answers for delivery, storage/reheating, and allergen details.
- **About & Contact (`about.html`):** Brand story, bakery location/hours, and an interactive contact form.

---

## 🛠️ Tech Stack

- **HTML5** — Semantic multi-page structure
- **CSS3** — CSS Custom Properties (`:root` theming), Flexbox, Grid, responsive media queries, keyframe animations
- **Vanilla JavaScript (ES6+)** — DOM manipulation, dynamic rendering, event delegation, and `localStorage` state management

---

## 📂 Project Structure

```text
melt-club-cookies-website/
├── index.html          # Scroll-animated landing page
├── products.html       # Product catalog & cart drawer
├── custom-box.html     # Interactive custom box builder
├── recipes.html        # How It's Made flavor guide
├── favorites.html      # Bestsellers & reviews
├── faq.html            # Filterable FAQ accordion
├── about.html          # Brand story, location & contact form
├── theme.css / theme.js# Shared Light/Dark mode system
├── *.css / *.js        # Page-specific styles and logic
└── images/             # Cookie & box visual assets
