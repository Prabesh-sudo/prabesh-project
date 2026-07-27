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
