const pages = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll(".nav-link");

function showPage(pageId) {
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");
}

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const pageId = link.getAttribute("href").substring(1);

    history.pushState(null, "", "#" + pageId);

    showPage(pageId);
  });
});

window.addEventListener("load", () => {
  const hash = location.hash.substring(1) || "home";

  showPage(hash);
});

window.addEventListener("popstate", () => {
  const hash = location.hash.substring(1) || "home";

  showPage(hash);
});
