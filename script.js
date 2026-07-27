// ======================
// Router
// ======================

const pages = document.querySelectorAll(".page");
const routes = document.querySelectorAll(".nav-route");

function showPage(id) {
  pages.forEach((page) => page.classList.remove("active"));

  document.getElementById(id).classList.add("active");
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
});

window.addEventListener("popstate", () => {
  const page = location.hash.substring(1) || "home";

  showPage(page);
});

// ======================
// Fake Store API
// ======================

const API_URL = "https://fakestoreapi.com/products";

const productGrid = document.getElementById("product-grid");

const loading = document.getElementById("loading");

const errorMessage = document.getElementById("error-message");

const productCount = document.getElementById("product-count");

// Fetch Products

async function loadProducts() {
  loading.style.display = "block";

  errorMessage.classList.add("d-none");

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to fetch products.");
    }

    const products = await response.json();

    renderProducts(products);

    productCount.textContent = `${products.length} Products`;
  } catch (error) {
    loading.style.display = "none";

    errorMessage.classList.remove("d-none");

    errorMessage.textContent =
      "Failed to load products. Please try again later.";
  }
}

// Render Products using .map()

function renderProducts(products) {
  loading.style.display = "none";

  productGrid.innerHTML = products
    .map(
      (product) => `

        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.title}">

            <h5>

                ${product.title}

            </h5>

            <p>

                £${product.price}

            </p>

            <button class="btn btn-warning w-100">

                Add to Cart

            </button>

        </div>

    `,
    )
    .join("");
}
