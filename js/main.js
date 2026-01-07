let data = null;
let currentProduct = null;

fetch("./source/matcha_products.json")
  .then((response) => response.json())
  .then((json) => {
    data = json;

    if (window.location.pathname.endsWith("detail_page.html")) {
      const productId = getProductIdFromURL();
      if (productId !== null) {
        loadProduct(parseInt(productId));
      }
    }
  });

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    "★".repeat(fullStars) + (hasHalfStar ? "⯨" : "") + "☆".repeat(emptyStars)
  );
}

// Navigate to product detail page (FOR CATALOG PAGE)
function goToProduct(index) {
  // Redirect to detail page with product ID in URL
  window.location.href = `detail_page.html?id=${index}`;
}

// Navigate back to catalog page (FOR DETAIL PAGE)
function backToCatalog() {
  // Redirect back to catalog page
  window.location.href = "catalog.html";
}
function goToCheckOut() {
  window.location.href = "check_out.html";
}

// Get product ID from URL (FOR DETAIL PAGE)
function getProductIdFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get("id");
}

// Split shop name and product name
function getName(s) {
  return s.split(" - ");
}

// Load product details (FOR DETAIL PAGE)
function loadProduct(index) {
  currentProduct = data[index];
  [shopname, productname] = getName(currentProduct.name);

  document.getElementById("productTitle").textContent = productname;
  document.getElementById("shop").textContent = shopname;
  document.getElementById("productStars").textContent = generateStars(
    currentProduct.rating
  );
  document.getElementById(
    "productRating"
  ).textContent = `(${currentProduct.numberOfReviews})`;
  document.getElementById(
    "productPrice"
  ).textContent = `$${currentProduct.price.toFixed(2)}`;
  document.getElementById("productDescription").textContent =
    currentProduct.description;

  document.getElementById("mainImg").src = currentProduct.images[0];
  document.getElementById("mainImg").alt = currentProduct.name;

  const thumbnailsContainer = document.getElementById("thumbnails");
  thumbnailsContainer.innerHTML = "";
  currentProduct.images.forEach((img, i) => {
    const thumb = document.createElement("div");
    thumb.className = i === 0 ? "thumbnail active" : "thumbnail";
    thumb.onclick = () => changeImage(thumb, img);
    thumb.innerHTML = `<img src="${img}" alt="View ${i + 1}">`;
    thumbnailsContainer.appendChild(thumb);
  });

  document.getElementById("quantity").value = 1;
  loadRecommendations(index);
}

// Initialize detail page (FOR DETAIL PAGE)
function initDetailPage() {
  const productId = getProductIdFromURL();
  if (productId !== null) {
    loadProduct(parseInt(productId));
  } else {
    // If no ID, redirect to catalog
    window.location.href = "catalog.html";
  }
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart() {
  const productId = getProductIdFromURL();
  const product = data[productId];

  // Check if product already exists in cart
  let existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.real,
      price: product.price,
      image: product.mainImage[0],
      quantity: 1,
    });
  }

  renderCart();
}

function renderCart() {
  let listCard = document.querySelector(".listCard");
  listCard.innerHTML = ""; // clear old items

  cart.forEach((item) => {
    listCard.innerHTML += `
      <div class="list">
        <div class="image">
          <img src="${item.image}" width="50" height="50" />
        </div>
        <div class="name">${item.name}</div>
        <div class="totalPrice">$${(item.price * item.quantity).toFixed(
          2
        )}</div>
        <div class="quantity">
          <span class="minus" onclick="changeQty('${item.id}', -1)">-</span>
          <span>${item.quantity}</span>
          <span class="add" onclick="changeQty('${item.id}', 1)">+</span>
        </div>
      </div>
    `;
  });

  localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(id, change) {
  let item = cart.find((i) => i.id === id);

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }

  renderCart();
}

function loadCheckOut() {
  // Target the cart items container, not the entire checkout div
  let cartItemsContainer = document.getElementById("cart_items_container");
  cartItemsContainer.innerHTML = ""; // clear previous cart items only

  const deliveryFee = 5;
  let subtotal = 0;

  cart.forEach((item) => {
    let itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    cartItemsContainer.innerHTML += `
      <div class="space-y-2">
        <div class="flex justify-between">
          <span class="text-sm">Item</span>
          <span class="text-sm font-medium">${item.name} × ${
      item.quantity
    }</span>
        </div>
        <div class="flex justify-between">
          <span class="text-sm">Subtotal</span>
          <span class="text-sm font-medium">${itemTotal.toFixed(2)}</span>
        </div>
      </div>
      <hr />
    `;
  });

  // Add final delivery + subtotal + total section
  cartItemsContainer.innerHTML += `
    <div class="space-y-2">
      <div class="flex justify-between">
        <span class="text-sm">Delivery</span>
        <span class="text-sm font-medium">${deliveryFee.toFixed(2)}</span>
      </div>
      <div class="flex justify-between text-lg font-bold">
        <span>Final Total</span>
        <span>${(subtotal + deliveryFee).toFixed(2)}</span>
      </div>
    </div>
  `;
}

// Load product recommendations
function loadRecommendations(currentIndex) {
  const grid = document.getElementById("recommendationsGrid");
  grid.innerHTML = "";

  let count = 0;
  data.forEach((product, i) => {
    if (i !== parseInt(currentIndex) && count < 4) {
      const card = document.createElement("div");
      card.className = "recommendation-card";
      card.onclick = () => {
        goToProduct(i);
      };

      card.innerHTML = `
                <div class="rec-image">
                    <img src="${product.mainImage[0]}" alt="${product.name}">
                </div>
                <div class="rec-title">${product.real}</div>
                <div class="rec-subtitle">${product.name}</div> 
                <div class="rec-price-container">
                    <div class="rec-price">$${product.price.toFixed(2)}</div>
                    <button class="rec-add-btn">add to cart</button>
                </div>
            `;

      const addBtn = card.querySelector(".rec-add-btn");
      addBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(i);
      });

      grid.appendChild(card);
      count++;
    }
  });
}

// Quick add to cart from recommendations
function quickAdd(index) {
  const product = data[index];
  console.log("Quick added:", product.name);
  showNotification();
}

// Increase quantity
function increaseQty() {
  const qtyInput = document.getElementById("quantity");
  let currentQty = parseInt(qtyInput.value);
  if (currentQty < 10) {
    qtyInput.value = currentQty + 1;
  }
}

// Decrease quantity
function decreaseQty() {
  const qtyInput = document.getElementById("quantity");
  let currentQty = parseInt(qtyInput.value);
  if (currentQty > 1) {
    qtyInput.value = currentQty - 1;
  }
}

// Change main product image
function changeImage(thumbnail, imgSrc) {
  document.getElementById("mainImg").src = imgSrc;

  const thumbnails = document.querySelectorAll(".thumbnail");
  thumbnails.forEach((t) => t.classList.remove("active"));
  thumbnail.classList.add("active");
}

// Add product to cart
// function addToCart() {
//   const quantity = document.getElementById("quantity").value;

//   const cartItem = {
//     productId: currentProduct.id,
//     name: currentProduct.name,
//     price: currentProduct.price,
//     quantity: parseInt(quantity),
//     timestamp: new Date().toISOString(),
//   };

//   console.log("Added to cart:", cartItem);
//   showNotification();
// }

// Show notification message
function showNotification() {
  const notification = document.getElementById("notification");
  notification.classList.add("show");

  setTimeout(() => {
    notification.classList.remove("show");
  }, 3000);
}

function showSearch() {
  const searchIcon = document.getElementById("search-icon");
  const searchDropdown = document.getElementById("search-dropdown");
  const searchInput = document.getElementById("search-input");
  const closeBtn = document.getElementById("close-search");

  // Toggle search bar
  searchIcon.addEventListener("click", () => {
    searchDropdown.classList.toggle("show");
    searchInput.focus();
  });

  closeBtn.addEventListener("click", () => {
    searchDropdown.classList.remove("show");
    searchInput.value = "";
  });

  // LIVE SEARCH on same catalog page
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const productBoxes = document.querySelectorAll(".product .box");

    productBoxes.forEach((box) => {
      const name = box
        .querySelector(".overlay-text p")
        .textContent.toLowerCase();
      if (name.includes(query)) {
        box.style.display = "block"; // show
      } else {
        box.style.display = "none"; // hide
      }
    });
  });
}
showSearch();

function showShopping() {
  let iconCard = document.querySelector(".cart-icon");
  let body = document.querySelector("body");
  let closeBtn = document.querySelector(".cardTab .close");

  if (iconCard) {
    iconCard.addEventListener("click", () => {
      body.classList.toggle("showCard");
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      body.classList.remove("showCard");
    });
  }
}

showShopping();
