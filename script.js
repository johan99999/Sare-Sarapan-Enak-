const whatsappNumber = "6285175432213";

const categories = [
  { id: "all", label: "Semua" },
  { id: "tradisional", label: "Tradisional" },
  { id: "gurih", label: "Gurih" },
  { id: "manis", label: "Manis" },
];

const products = [
  {
    id: "lemper-ayam",
    category: "tradisional",
    categoryLabel: "Tradisional",
    icon: "leaf",
    name: "Lemper Ayam Premium",
    desc: "Ketan pulen dengan isi ayam suwir gurih berbumbu rempah.",
    price: 3000,
  },
  {
    id: "nagasari",
    category: "tradisional",
    categoryLabel: "Tradisional",
    icon: "banana",
    name: "Nagasari Daun Pisang",
    desc: "Tepung beras lembut, santan wangi, dan pisang manis.",
    price: 2500,
  },
  {
    id: "risoles-mayo",
    category: "gurih",
    categoryLabel: "Gurih",
    icon: "chef-hat",
    name: "Risoles Mayo Melted",
    desc: "Kulit renyah dengan smoked beef, telur, dan mayo lumer.",
    price: 3000,
  },
  {
    id: "pastel-sayur",
    category: "gurih",
    categoryLabel: "Gurih",
    icon: "wheat",
    name: "Pastel Sayur Ayam",
    desc: "Pastel berlapis dengan kentang, wortel, bihun, dan ayam.",
    price: 3000,
  },
  {
    id: "kroket-kentang",
    category: "gurih",
    categoryLabel: "Gurih",
    icon: "cooking-pot",
    name: "Kroket Kentang Susu",
    desc: "Kentang kukus lembut berisi tumisan daging cincang.",
    price: 3000,
  },
  {
    id: "bolu-pisang",
    category: "manis",
    categoryLabel: "Manis",
    icon: "cake-slice",
    name: "Bolu Pisang Kepok",
    desc: "Bolu tradisional lembut dengan manis alami pisang kepok.",
    price: 3000,
  },
  {
    id: "brownies-kukus",
    category: "manis",
    categoryLabel: "Manis",
    icon: "dessert",
    name: "Brownies Kukus Cokelat",
    desc: "Brownies lembut dan legit dengan cokelat pekat.",
    price: 3000,
  },
  {
    id: "putu-ayu",
    category: "tradisional",
    categoryLabel: "Tradisional",
    icon: "flower-2",
    name: "Putu Ayu Pandan Suji",
    desc: "Kue pandan lembut dengan taburan kelapa kukus gurih.",
    price: 2500,
  },
];

const packages = [
  {
    id: "paket-keluarga",
    name: "Paket Hemat Keluarga",
    badge: "25 pcs",
    price: 55000,
    featured: false,
    items: ["Campuran kue manis dan gurih", "Cocok untuk 4-6 orang", "Bisa request dominan gurih"],
  },
  {
    id: "paket-kantor",
    name: "Paket Rapat Kantor",
    badge: "50 pcs",
    price: 145000,
    featured: true,
    items: ["Komposisi aman untuk meeting", "Kemasan rapi per box", "Prioritas pengiriman pagi"],
  },
  {
    id: "paket-syukuran",
    name: "Paket Syukuran Premium",
    badge: "100 pcs",
    price: 275000,
    featured: false,
    items: ["Pilihan menu lebih lengkap", "Bisa dibagi beberapa box", "Cocok untuk acara keluarga"],
  },
];

const state = {
  activeCategory: "all",
  cart: [],
};

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  bindEvents();
  renderCategories();
  renderProducts();
  renderPackages();
  renderCart();
  refreshIcons();
});

function cacheElements() {
  elements.nav = document.querySelector("[data-nav]");
  elements.menuToggle = document.querySelector("[data-menu-toggle]");
  elements.cartDrawer = document.querySelector("[data-cart-drawer]");
  elements.cartBackdrop = document.querySelector("[data-cart-backdrop]");
  elements.cartList = document.querySelector("[data-cart-list]");
  elements.cartTotal = document.querySelector("[data-cart-total]");
  elements.cartCount = document.querySelector("[data-cart-count]");
  elements.checkout = document.querySelector("[data-checkout]");
  elements.categoryFilters = document.querySelector("#categoryFilters");
  elements.productGrid = document.querySelector("#productGrid");
  elements.packageGrid = document.querySelector("#packageGrid");
}

function bindEvents() {
  elements.menuToggle.addEventListener("click", () => {
    elements.nav.classList.toggle("is-open");
  });

  document.querySelectorAll("[data-nav] a").forEach((link) => {
    link.addEventListener("click", () => elements.nav.classList.remove("is-open"));
  });

  document.querySelectorAll("[data-cart-toggle]").forEach((button) => {
    button.addEventListener("click", openCart);
  });

  document.querySelector("[data-cart-close]").addEventListener("click", closeCart);
  elements.cartBackdrop.addEventListener("click", closeCart);
  elements.checkout.addEventListener("click", checkoutWhatsApp);

  elements.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.activeCategory = button.dataset.category;
    renderCategories();
    renderProducts();
  });

  elements.productGrid.addEventListener("click", handleCatalogClick);
  elements.packageGrid.addEventListener("click", handleCatalogClick);
  elements.cartList.addEventListener("click", handleCartClick);

  document.querySelectorAll("[data-faq]").forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".faq-item").classList.toggle("is-open");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeCart();
      elements.nav.classList.remove("is-open");
    }
  });
}

function renderCategories() {
  elements.categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button
          class="filter-button"
          type="button"
          data-category="${category.id}"
          aria-pressed="${state.activeCategory === category.id}"
        >
          ${category.label}
        </button>
      `,
    )
    .join("");
}

function renderProducts() {
  const filteredProducts =
    state.activeCategory === "all"
      ? products
      : products.filter((product) => product.category === state.activeCategory);

  elements.productGrid.innerHTML = filteredProducts.map(renderProductCard).join("");
  refreshIcons();
}

function renderProductCard(product) {
  return `
    <article class="menu-card">
      <div class="menu-card__top">
        <span class="menu-card__icon">
          <i data-lucide="${product.icon}" aria-hidden="true"></i>
        </span>
        <span class="menu-tag">${product.categoryLabel}</span>
      </div>
      <div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
      </div>
      <div class="price-row">
        <strong>${formatRupiah(product.price)}</strong>
        <button class="add-button" type="button" data-add="${product.id}">
          <i data-lucide="plus" aria-hidden="true"></i>
          Tambah
        </button>
      </div>
    </article>
  `;
}

function renderPackages() {
  elements.packageGrid.innerHTML = packages
    .map(
      (pkg) => `
        <article class="package-card ${pkg.featured ? "package-card--featured" : ""}">
          <span class="package-card__badge">${pkg.badge}</span>
          <div>
            <h3>${pkg.name}</h3>
            <div class="package-card__price">${formatRupiah(pkg.price)}</div>
          </div>
          <ul>
            ${pkg.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <button class="btn btn--primary btn--full" type="button" data-add="${pkg.id}">
            <i data-lucide="package-plus" aria-hidden="true"></i>
            Masukkan Paket
          </button>
        </article>
      `,
    )
    .join("");
  refreshIcons();
}

function handleCatalogClick(event) {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  addToCart(button.dataset.add);
  openCart();
}

function handleCartClick(event) {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");

  if (increaseButton) {
    addToCart(increaseButton.dataset.increase);
  }

  if (decreaseButton) {
    decreaseFromCart(decreaseButton.dataset.decrease);
  }
}

function addToCart(id) {
  const item = state.cart.find((cartItem) => cartItem.id === id);

  if (item) {
    item.qty += 1;
  } else {
    const catalogItem = getCatalogItem(id);
    state.cart.push({ ...catalogItem, qty: 1 });
  }

  renderCart();
}

function decreaseFromCart(id) {
  const item = state.cart.find((cartItem) => cartItem.id === id);
  if (!item) return;

  item.qty -= 1;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.id !== id);
  }

  renderCart();
}

function getCatalogItem(id) {
  const item = [...products, ...packages].find((catalogItem) => catalogItem.id === id);
  if (!item) {
    throw new Error(`Catalog item "${id}" not found`);
  }
  return item;
}

function renderCart() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = state.cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  elements.cartCount.textContent = totalItems;
  elements.cartTotal.textContent = formatRupiah(totalPrice);
  elements.checkout.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    elements.cartList.innerHTML = `
      <div class="cart-empty">
        <p>Keranjang masih kosong. Pilih menu atau paket untuk mulai menyusun pesanan.</p>
      </div>
    `;
    refreshIcons();
    return;
  }

  elements.cartList.innerHTML = state.cart
    .map(
      (item) => `
        <article class="cart-item">
          <div>
            <h3>${item.name}</h3>
            <p>${formatRupiah(item.price)} x ${item.qty}</p>
          </div>
          <div class="qty-control" aria-label="Jumlah ${item.name}">
            <button type="button" data-decrease="${item.id}" aria-label="Kurangi ${item.name}">
              <i data-lucide="minus" aria-hidden="true"></i>
            </button>
            <strong>${item.qty}</strong>
            <button type="button" data-increase="${item.id}" aria-label="Tambah ${item.name}">
              <i data-lucide="plus" aria-hidden="true"></i>
            </button>
          </div>
        </article>
      `,
    )
    .join("");
  refreshIcons();
}

function openCart() {
  elements.cartDrawer.classList.add("is-open");
  elements.cartBackdrop.classList.add("is-open");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
}

function closeCart() {
  elements.cartDrawer.classList.remove("is-open");
  elements.cartBackdrop.classList.remove("is-open");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}

function checkoutWhatsApp() {
  if (state.cart.length === 0) return;

  const lines = [
    "Halo Sarapan Enak! Saya ingin memesan:",
    "",
    ...state.cart.map((item, index) => {
      const subtotal = formatRupiah(item.price * item.qty);
      return `${index + 1}. ${item.name} - ${item.qty} pcs (${subtotal})`;
    }),
    "",
    `Total sementara: ${formatRupiah(
      state.cart.reduce((sum, item) => sum + item.qty * item.price, 0),
    )}`,
    "",
    "Mohon konfirmasi stok, jadwal pengiriman, dan ongkos kirimnya. Terima kasih.",
  ];

  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank");
}

function formatRupiah(value) {
  return `Rp ${value.toLocaleString("id-ID")}`;
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}
