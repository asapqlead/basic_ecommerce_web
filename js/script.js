document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS after DOM loaded
  if (window.AOS && typeof window.AOS.init === "function") {
    window.AOS.init();
  }
  const nav = document.querySelector(".nav_bar");
  if (!nav) return;
  if (window.scrollY > 50) nav.classList.add("active");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      if (!nav.classList.contains("active")) {
        nav.classList.add("active");
      }
    } else {
      if (nav.classList.contains("active")) {
        nav.classList.remove("active");
      }
    }
  });

  // Navigate to catalog when clicking the Shop now button
  const shopNowButton = document.getElementById("shop-now");
  if (shopNowButton) {
    shopNowButton.addEventListener("click", () => {
      window.location.href = "catalog.html";
    });
  }
});

const iconSearch = document.querySelector(".search-icon");
if (iconSearch) {
  iconSearch.addEventListener("click", () => {
    const input = document.getElementById("searchInput");
    const btn = document.getElementById("btn");
    if (input.hasAttribute("hidden")) {
      input.removeAttribute("hidden");
      btn.removeAttribute("hidden");
      input.focus();
    } else {
      input.setAttribute("hidden", "");
      btn.setAttribute("hidden", "");
    }
  });
}
