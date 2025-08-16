const API_BASE = "https://dummyjson.com";
let page = 1;
const limit = 12;
let totalPages = 1;
let searchQuery = "";

const productsContainer = document.getElementById("products");
const pageInfo = document.getElementById("pageInfo");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const searchInput = document.getElementById("searchInput");

async function fetchProducts() {
  let url;
  const skip = (page - 1) * limit;
  if (searchQuery.trim() !== "") {
    url = `${API_BASE}/products/search?q=${encodeURIComponent(searchQuery)}&limit=${limit}&skip=${skip}`;
  } else {
    url = `${API_BASE}/products?limit=${limit}&skip=${skip}`;
  }
  const res = await fetch(url);
  const data = await res.json();
  renderProducts(data.products);
  totalPages = Math.ceil(data.total / limit);
  pageInfo.textContent = `صفحة ${page} من ${totalPages}`;
  prevBtn.disabled = page <= 1;
  nextBtn.disabled = page >= totalPages;
}

function renderProducts(products) {
  productsContainer.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product";
    card.innerHTML = `
      <img src="${p.thumbnail}" alt="${p.title}">
      <div class="product-details">
        <div class="title">${p.title}</div>
        <div class="price">$${p.price}</div>
      </div>
    `;
    productsContainer.appendChild(card);
  });
}

prevBtn.addEventListener("click", () => {
  if (page > 1) {
    page--;
    fetchProducts();
  }
});

nextBtn.addEventListener("click", () => {
  if (page < totalPages) {
    page++;
    fetchProducts();
  }
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  page = 1;
  fetchProducts();
});

fetchProducts();
