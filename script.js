// =========================
// Router
// =========================

const pages = document.querySelectorAll(".page");
const routes = document.querySelectorAll(".nav-route");

routes.forEach((route) => {
  route.addEventListener("click", (e) => {
    e.preventDefault();

    const id = route.getAttribute("href").substring(1);

    history.pushState({}, "", "#" + id);

    showPage(id);
  });
});

function showPage(id) {
  pages.forEach((page) => page.classList.remove("active"));

  document.getElementById(id).classList.add("active");
}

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
  loading.style.display = "block";

  try {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("Unable to load");
    }

    allProducts = await response.json();

    displayProducts(allProducts);
  } catch (err) {
    loading.style.display = "none";

    error.classList.remove("d-none");

    error.textContent = "Unable to load products.";
  }
}

// =========================
// Render Products (.map())
// =========================

function displayProducts(products) {
  loading.style.display = "none";

  productCount.textContent = `${products.length} Products`;

  if (products.length === 0) {
    grid.innerHTML = `
        <div class="alert alert-warning">
            No products found.
        </div>`;

    return;
  }

  grid.innerHTML = products
    .map(
      (product) => `

    <div class="product-card">

        <img src="${product.image}">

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
// Search (.filter())
// =========================

search.addEventListener("input", filterProducts);

category.addEventListener("change", filterProducts);

function filterProducts() {
  const searchValue = search.value.toLowerCase();

  const categoryValue = category.value;

  const filtered = allProducts.filter((product) => {
    const matchTitle = product.title.toLowerCase().includes(searchValue);

    const matchCategory =
      categoryValue === "all" || product.category === categoryValue;

    return matchTitle && matchCategory;
  });

  displayProducts(filtered);
}

// =========================
// Cart
// =========================

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-cart")) {
    const id = e.target.dataset.id;

    addToCart(id);
  }
});

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(id);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCart();
}

function updateCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  document.getElementById("cart-count").textContent = cart.length;
}
// =============================
// Contact Form Validation
// =============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");

    const success = document.getElementById("successMessage");

    clearErrors();

    let valid = true;

    if (name.value.trim() === "") {
      showError("nameError", "Name is required.");
      name.classList.add("is-invalid");
      valid = false;
    } else {
      name.classList.remove("is-invalid");
      name.classList.add("is-valid");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
      showError("emailError", "Enter a valid email address.");

      email.classList.add("is-invalid");
      valid = false;
    } else {
      email.classList.remove("is-invalid");
      email.classList.add("is-valid");
    }

    if (subject.value.trim().length < 3) {
      showError("subjectError", "Subject must contain at least 3 characters.");

      subject.classList.add("is-invalid");
      valid = false;
    } else {
      subject.classList.remove("is-invalid");
      subject.classList.add("is-valid");
    }

    if (message.value.trim().length < 10) {
      showError("messageError", "Message must contain at least 10 characters.");

      message.classList.add("is-invalid");
      valid = false;
    } else {
      message.classList.remove("is-invalid");
      message.classList.add("is-valid");
    }

    if (valid) {
      success.classList.remove("d-none");

      contactForm.reset();

      document
        .querySelectorAll(".is-valid")
        .forEach((input) => input.classList.remove("is-valid"));

      setTimeout(() => {
        success.classList.add("d-none");
      }, 3000);
    }
  });
}

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".text-danger").forEach((error) => {
    error.textContent = "";
  });
}
// ============================
// Active Navigation
// ============================

const navItems = document.querySelectorAll(".nav-route");

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navItems.forEach((item) => item.classList.remove("active"));

    link.classList.add("active");
  });
});

// ============================
// Back To Top
// ============================

const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topButton.style.display = "block";
  } else {
    topButton.style.display = "none";
  }
});

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});

// ============================
// Newsletter Validation
// ============================

const newsletter = document.getElementById("newsletterForm");

newsletter.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("newsletterEmail");

  const message = document.getElementById("newsletterMessage");

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(email.value)) {
    message.style.color = "lime";

    message.textContent = "Successfully subscribed!";

    newsletter.reset();
  } else {
    message.style.color = "yellow";

    message.textContent = "Please enter a valid email.";
  }
});

// ============================
// Reveal Animation
// ============================

const reveals = document.querySelectorAll(".product-card");

window.addEventListener("scroll", () => {
  reveals.forEach((card) => {
    const top = card.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      card.classList.add("active");
    }
  });
});
