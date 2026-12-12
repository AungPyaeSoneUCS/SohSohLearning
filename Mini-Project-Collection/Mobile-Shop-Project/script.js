const products = [
  { id: 1, name: "iPhone 15", brand: "Apple", price: 799, storage: "128GB", emoji: "📱" },
  { id: 2, name: "iPhone 15 Pro", brand: "Apple", price: 999, storage: "256GB", emoji: "📱" },
  { id: 3, name: "Galaxy S24", brand: "Samsung", price: 849, storage: "256GB", emoji: "📲" },
  { id: 4, name: "Galaxy A55", brand: "Samsung", price: 449, storage: "128GB", emoji: "📲" },
  { id: 5, name: "Redmi Note 13", brand: "Xiaomi", price: 299, storage: "128GB", emoji: "📳" },
  { id: 6, name: "Xiaomi 14", brand: "Xiaomi", price: 699, storage: "256GB", emoji: "📳" },
  { id: 7, name: "Pixel 8", brand: "Google", price: 699, storage: "128GB", emoji: "📱" },
  { id: 8, name: "Pixel 8a", brand: "Google", price: 499, storage: "128GB", emoji: "📱" }
];

const cart = [];

const productGrid = document.getElementById("productGrid");
const cartList = document.getElementById("cartList");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartEmpty = document.getElementById("cartEmpty");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortSelect = document.getElementById("sortSelect");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const clearCartBtn = document.getElementById("clearCartBtn");

function formatPrice(value) {
  return "$" + value.toLocaleString();
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const brand = brandFilter.value;
  const sort = sortSelect.value;

  let list = products.filter((product) => {
    const matchesQuery =
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);
    const matchesBrand = brand === "all" || product.brand === brand;
    return matchesQuery && matchesBrand;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  resultCount.textContent = list.length + " item" + (list.length === 1 ? "" : "s");
  emptyState.hidden = list.length !== 0;

  productGrid.innerHTML = list
    .map(
      (product) => `
      <article class="card">
        <div class="card-img" aria-hidden="true">${product.emoji}</div>
        <div class="card-body">
          <span class="brand-label">${product.brand}</span>
          <h3>${product.name}</h3>
          <p class="specs">Storage: ${product.storage}</p>
          <div class="card-footer">
            <span class="price">${formatPrice(product.price)}</span>
            <button class="btn btn-primary" data-id="${product.id}">Add to cart</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCart() {
  cartCount.textContent = String(cart.length);
  cartEmpty.hidden = cart.length !== 0;

  cartList.innerHTML = cart
    .map(
      (item, index) => `
      <li>
        <div>
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-meta">${item.brand} · ${formatPrice(item.price)}</div>
        </div>
        <button class="remove-btn" data-index="${index}" aria-label="Remove ${item.name}">Remove</button>
      </li>
    `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = formatPrice(total);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  cart.push(product);
  renderCart();
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

cartList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  cart.splice(Number(button.dataset.index), 1);
  renderCart();
});

clearCartBtn.addEventListener("click", () => {
  cart.length = 0;
  renderCart();
});

searchInput.addEventListener("input", renderProducts);
brandFilter.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

renderProducts();
renderCart();
