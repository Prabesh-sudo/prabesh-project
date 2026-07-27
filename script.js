// =========================
// Router
// =========================

const pages = document.querySelectorAll(".page");
const routes = document.querySelectorAll(".nav-route");

function showPage(id) {
  pages.forEach((page) => page.classList.remove("active"));

  const activePage = document.getElementById(id);

  if (activePage) {
    activePage.classList.add("active");
  }
}

routes.forEach((route) => {
  route.addEventListener("click", (e) => {
    e.preventDefault();

    const id = route.getAttribute("href").substring(1);

    history.pushState({}, "", "#" + id);

    showPage(id);
  });
});

window.addEventListener("load", () => {
  const page = location.hash.substring(1) || "home";

  showPage(page);

  loadProducts();

  updateCart();
});

window.addEventListener("popstate", () => {
  const page = location.hash.substring(1) || "home";

  showPage(page);
});

// =========================
// Fake Store API
// =========================

const API = "https://fakestoreapi.com/products";

let allProducts = [];

const grid = document.getElementById("product-grid");
const loading = document.getElementById("loading");
const error = document.getElementById("error-message");
const productCount = document.getElementById("product-count");

const search = document.getElementById("search");
const category = document.getElementById("categoryFilter");

async function loadProducts() {
  if (!grid || !loading) return;

  loading.style.display = "block";

  try {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    allProducts = await response.json();

    displayProducts(allProducts);
  } catch (err) {
    loading.style.display = "none";

    if (error) {
      error.classList.remove("d-none");
      error.textContent = "Unable to load products.";
    }

    console.error(err);
  }
}

function displayProducts(products) {
  loading.style.display = "none";

  if (productCount) {
    productCount.textContent = `${products.length} Products`;
  }

  if (products.length === 0) {
    grid.innerHTML =
      '<div class="alert alert-warning">No products found.</div>';

    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `
<div class="product-card">

<img src="${product.image}" alt="${product.title}">

<h5>${product.title}</h5>

<p>£${product.price}</p>

<button
class="btn btn-warning w-100 add-cart"
data-id="${product.id}">

Add To Cart

</button>

</div>
`,
    )
    .join("");
}

// =========================
// Search
// =========================

if (search && category) {
  search.addEventListener("input", filterProducts);

  category.addEventListener("change", filterProducts);
}

function filterProducts() {
  const searchValue = search.value.toLowerCase();

  const categoryValue = category.value;

  const filtered = allProducts.filter((product) => {
    const titleMatch = product.title.toLowerCase().includes(searchValue);

    const categoryMatch =
      categoryValue === "all" || product.category === categoryValue;

    return titleMatch && categoryMatch;
  });

  displayProducts(filtered);
}

// =========================
// Cart
// =========================

document.addEventListener("click", (e) => {
  if (!e.target.classList.contains("add-cart")) return;

  addToCart(e.target.dataset.id);
});

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(id);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCart();
}

function updateCart() {
  const badge = document.getElementById("cart-count");

  if (!badge) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  badge.textContent = cart.length;
}

// =========================
// Contact Form
// =========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    clearErrors();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const success = document.getElementById("successMessage");

    if (name.value.trim() === "") {
      showError("nameError", "Name is required");
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.value.trim())) {
      showError("emailError", "Invalid email");
      valid = false;
    }

    if (subject.value.trim().length < 3) {
      showError("subjectError", "Minimum 3 characters");
      valid = false;
    }

    if (message.value.trim().length < 10) {
      showError("messageError", "Minimum 10 characters");
      valid = false;
    }

    if (valid) {
      success.classList.remove("d-none");

      contactForm.reset();

      setTimeout(() => {
        success.classList.add("d-none");
      }, 3000);
    }
  });
}

function showError(id, text) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = text;
  }
}

function clearErrors() {
  document.querySelectorAll(".text-danger").forEach((e) => {
    e.textContent = "";
  });
}

// =========================
// Newsletter
// =========================

const newsletter = document.getElementById("newsletterForm");

if (newsletter) {
  newsletter.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("newsletterEmail");
    const message = document.getElementById("newsletterMessage");

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (regex.test(email.value.trim())) {
      message.style.color = "lime";

      message.textContent = "Successfully subscribed.";

      newsletter.reset();
    } else {
      message.style.color = "red";

      message.textContent = "Please enter a valid email.";
    }
  });
}

// =========================
// Back To Top
// =========================

const topButton = document.getElementById("backToTop");

if (topButton) {
  window.addEventListener("scroll", () => {
    topButton.style.display = window.scrollY > 300 ? "block" : "none";
  });

  topButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
