/**
 * Toko Berkah Lokal — Aplikasi Web Penjualan UMKM (Vanilla JS ES6+)
 */

// ============================================================================
// 1. KONFIGURASI NOMOR WHATSAPP ADMIN (Ubah sesuai nomor toko Anda, format 628...)
// ============================================================================
const WHATSAPP_NUMBER = '6281234567890';
const STORE_NAME = 'Toko Berkah Lokal';

// ============================================================================
// 2. KONFIGURASI KODE PROMO (Tambahkan atau ubah kode diskon di sini)
// ============================================================================
const PROMO_CODES = {
  UMKM10: {
    code: 'UMKM10',
    discountPercent: 10,
    label: 'Diskon 10% Semua Produk',
  },
  BERKAH15: {
    code: 'BERKAH15',
    discountPercent: 15,
    label: 'Diskon Spesial 15%',
  },
};

// ============================================================================
// 3. DATA PRODUK UMKM (Minimal 8 produk — mudah ditambah atau diedit)
// ============================================================================
const PRODUCTS = [
  {
    id: 'PRD-001',
    name: 'Keripik Tempe Sagu Renyah',
    category: 'Makanan',
    originalPrice: 22000,
    discountPrice: 17500,
    stock: 25,
    rating: 4.9,
    isBestSeller: true,
    createdAt: 10,
    variants: ['Original 150g', 'Daun Jeruk 150g', 'Balado Pedas 150g'],
    description:
      'Keripik tempe sagu khas pengrajin lokal yang digoreng menggunakan minyak kelapa berkualitas sehingga sangat renyah, gurih, dan tidak berminyak.',
    image: 'images/keripik-tempe.jpg',
  },
  {
    id: 'PRD-002',
    name: 'Kopi Arabika Gayo Pilihan',
    category: 'Minuman',
    originalPrice: 65000,
    discountPrice: 54000,
    stock: 18,
    rating: 4.9,
    isBestSeller: true,
    createdAt: 9,
    variants: ['Biji Sangrai 200g', 'Bubuk Halus 200g', 'Bubuk Kasar 200g'],
    description:
      'Biji kopi Arabika Gayo grade specialty yang disangrai fresh setiap minggu. Menghasilkan aroma floral dengan rasa cokelat dan karamel yang seimbang.',
    image: 'images/kopi-gayo.jpg',
  },
  {
    id: 'PRD-003',
    name: 'Tas Anyaman Pandan Etnik',
    category: 'Kerajinan',
    originalPrice: 120000,
    discountPrice: 95000,
    stock: 8,
    rating: 4.8,
    isBestSeller: true,
    createdAt: 8,
    variants: ['Natural Cream', 'Cokelat Tua', 'Hitam Kombinasi'],
    description:
      'Tas tangan buatan pengrajin wanita desa menggunakan daun pandan laut pilihan yang dianyam rapat, dilengkapi furing katun dan resleting kuat.',
    image: 'images/tas-pandan.jpg',
  },
  {
    id: 'PRD-004',
    name: 'Wedang Uwuh Rempah Komplit',
    category: 'Minuman',
    originalPrice: 28000,
    discountPrice: 28000,
    stock: 30,
    rating: 4.8,
    isBestSeller: false,
    createdAt: 7,
    variants: ['Isi 5 Sachet', 'Isi 10 Sachet'],
    description:
      'Minuman herbal tradisional kaya rempah (jahe kering, kayu secang, cengkeh, kayu manis, dan gula batu) untuk menghangatkan tubuh dan menjaga imun.',
    image: 'images/wedang-uwuh.jpg',
  },
  {
    id: 'PRD-005',
    name: 'Sambal Bawang Bu Tini',
    category: 'Makanan',
    originalPrice: 30000,
    discountPrice: 24000,
    stock: 15,
    rating: 4.9,
    isBestSeller: true,
    createdAt: 6,
    variants: ['Level Sedang 180g', 'Level Ekstra Pedas 180g'],
    description:
      'Sambal rumahan dari cabai rawit merah segar dan bawang pilihan tanpa bahan pengawet. Cocok sebagai teman nasi hangat, ayam goreng, atau bakso.',
    image: 'images/sambal-bawang.jpg',
  },
  {
    id: 'PRD-006',
    name: 'Batik Tulis Syal Sutera Alam',
    category: 'Kerajinan',
    originalPrice: 175000,
    discountPrice: 149000,
    stock: 5,
    rating: 5.0,
    isBestSeller: false,
    createdAt: 5,
    variants: ['Motif Parang Biru', 'Motif Sekar Jagad'],
    description:
      'Syal batik tulis halus dengan pewarnaan alam ramah lingkungan. Lembut di kulit dan elegan untuk acara formal maupun kasual.',
    image: 'images/syal-batik.jpg',
  },
  {
    id: 'PRD-007',
    name: 'Madu Hutan Multiflora Asli',
    category: 'Minuman',
    originalPrice: 85000,
    discountPrice: 75000,
    stock: 12,
    rating: 4.8,
    isBestSeller: false,
    createdAt: 4,
    variants: ['Botol 250ml', 'Botol 500ml'],
    description:
      'Madu murni hasil panen petani hutan lokal tanpa campuran gula atau pemanis buatan. Kaya enzim alami untuk kebugaran harian.',
    image: 'images/madu-hutan.jpg',
  },
  {
    id: 'PRD-008',
    name: 'Lampu Meja Rotan Minimalis',
    category: 'Kerajinan',
    originalPrice: 140000,
    discountPrice: 140000,
    stock: 0, // Contoh produk dengan stok habis
    rating: 4.7,
    isBestSeller: false,
    createdAt: 3,
    variants: ['Natural Rotan', 'White Wash'],
    description:
      'Kap lampu meja dari rotan alami yang memberikan pencahayaan hangat dan estetik untuk ruang tamu maupun kamar tidur.',
    image: 'images/lampu-rotan.jpg',
  },
  {
    id: 'PRD-009',
    name: 'Rendang Daging Kemasan Vakum',
    category: 'Makanan',
    originalPrice: 72000,
    discountPrice: 64000,
    stock: 10,
    rating: 4.9,
    isBestSeller: true,
    createdAt: 2,
    variants: ['250g (3-4 Potong)', '500g (7-8 Potong)'],
    description:
      'Rendang daging sapi empuk dimasak perlahan dengan santan murni dan 15 rempah Nusantara. Dikemas vakum higienis, tahan lama hingga 1 bulan.',
    image: 'images/rendang-vakum.jpg',
  },
  {
    id: 'PRD-010',
    name: 'Sirup Jahe Merah Gula Aren',
    category: 'Minuman',
    originalPrice: 38000,
    discountPrice: 32000,
    stock: 20,
    rating: 4.7,
    isBestSeller: false,
    createdAt: 1,
    variants: ['Botol Kaca 350ml'],
    description:
      'Sirup jahe merah segar dipadukan dengan gula aren organik. Praktis diseduh air hangat maupun dingin dengan es batu.',
    image: 'images/sirup-jahe.jpg',
  },
];

// ============================================================================
// Storage Keys & State Aplikasi
// ============================================================================
const STORAGE_KEYS = {
  THEME: 'tbl_theme',
  CART: 'tbl_cart',
  PROMO: 'tbl_promo',
  HISTORY: 'tbl_order_history',
  ORDER_SEQ: 'tbl_order_seq',
};

const state = {
  category: 'Semua',
  sortBy: 'newest',
  searchQuery: '',
  cart: [],
  activePromo: null,
  orders: [],
  modalProduct: null,
  modalSelectedVariant: '',
  modalQty: 1,
};

// ============================================================================
// Formatters & Utilities
// ============================================================================
const formatRupiah = (amount) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

const escapeHTML = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const getEffectivePrice = (product) =>
  product.discountPrice < product.originalPrice ? product.discountPrice : product.originalPrice;

const hasDiscount = (product) => product.discountPrice < product.originalPrice;

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const saveJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage penuh
  }
};

// ============================================================================
// DOM Elements
// ============================================================================
const els = {
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeIcon: document.getElementById('themeIcon'),
  copyPromoBtn: document.getElementById('copyPromoBtn'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  navMenu: document.getElementById('navMenu'),
  searchInput: document.getElementById('searchInput'),
  mobileSearchInput: document.getElementById('mobileSearchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),

  categoryFilters: document.getElementById('categoryFilters'),
  sortSelect: document.getElementById('sortSelect'),
  productCountText: document.getElementById('productCountText'),
  productGrid: document.getElementById('productGrid'),
  emptyProductState: document.getElementById('emptyProductState'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),

  // Product Modal
  productModalBackdrop: document.getElementById('productModalBackdrop'),
  closeProductModalBtn: document.getElementById('closeProductModalBtn'),
  modalProductImg: document.getElementById('modalProductImg'),
  modalProductCategory: document.getElementById('modalProductCategory'),
  modalProductRating: document.getElementById('modalProductRating'),
  modalProductStock: document.getElementById('modalProductStock'),
  modalProductTitle: document.getElementById('modalProductTitle'),
  modalProductPrices: document.getElementById('modalProductPrices'),
  modalProductDesc: document.getElementById('modalProductDesc'),
  modalVariantOptions: document.getElementById('modalVariantOptions'),
  modalQtyMinus: document.getElementById('modalQtyMinus'),
  modalQtyInput: document.getElementById('modalQtyInput'),
  modalQtyPlus: document.getElementById('modalQtyPlus'),
  modalAddToCartBtn: document.getElementById('modalAddToCartBtn'),

  // Cart Drawer
  cartOpenBtn: document.getElementById('cartOpenBtn'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartBackdrop: document.getElementById('cartBackdrop'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartBadge: document.getElementById('cartBadge'),
  cartHeaderCount: document.getElementById('cartHeaderCount'),
  clearCartBtn: document.getElementById('clearCartBtn'),
  cartItemsContainer: document.getElementById('cartItemsContainer'),
  cartFooter: document.getElementById('cartFooter'),
  promoCodeInput: document.getElementById('promoCodeInput'),
  applyPromoBtn: document.getElementById('applyPromoBtn'),
  promoAppliedMsg: document.getElementById('promoAppliedMsg'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscount: document.getElementById('cartDiscount'),
  cartTotal: document.getElementById('cartTotal'),
  openCheckoutBtn: document.getElementById('openCheckoutBtn'),

  // Checkout Modal
  checkoutModalBackdrop: document.getElementById('checkoutModalBackdrop'),
  closeCheckoutModalBtn: document.getElementById('closeCheckoutModalBtn'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutTotalDisplay: document.getElementById('checkoutTotalDisplay'),

  // History Modal
  historyOpenBtn: document.getElementById('historyOpenBtn'),
  historyBadge: document.getElementById('historyBadge'),
  historyModalBackdrop: document.getElementById('historyModalBackdrop'),
  closeHistoryModalBtn: document.getElementById('closeHistoryModalBtn'),
  historyListContainer: document.getElementById('historyListContainer'),

  // FAQ & Floating WA & Toast
  faqList: document.getElementById('faqList'),
  floatingWaBtn: document.getElementById('floatingWaBtn'),
  toastContainer: document.getElementById('toastContainer'),
};

// ============================================================================
// Toast Notification
// ============================================================================
const showToast = (message, type = 'success') => {
  const iconMap = {
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    danger: 'fa-circle-xmark',
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${iconMap[type] || iconMap.success}"></i>
    <span>${escapeHTML(message)}</span>
  `;

  els.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 2800);
};

// ============================================================================
// Theme (Dark Mode / Light Mode)
// ============================================================================
const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  els.themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
};

const initTheme = () => {
  const saved = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  applyTheme(saved);
};

// ============================================================================
// Catalog Filtering, Sorting & Rendering
// ============================================================================
const getFilteredProducts = () => {
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);

    if (!matchesSearch) return false;

    if (state.category === 'Semua') return true;
    if (state.category === 'Terlaris') return p.isBestSeller;
    if (state.category === 'Promo') return hasDiscount(p);
    return p.category === state.category;
  });

  return filtered.sort((a, b) => {
    if (state.sortBy === 'price-asc') return getEffectivePrice(a) - getEffectivePrice(b);
    if (state.sortBy === 'price-desc') return getEffectivePrice(b) - getEffectivePrice(a);
    return b.createdAt - a.createdAt;
  });
};

const renderProducts = () => {
  const list = getFilteredProducts();
  els.productCountText.textContent = `Menampilkan ${list.length} dari ${PRODUCTS.length} produk`;

  if (list.length === 0) {
    els.productGrid.innerHTML = '';
    els.emptyProductState.classList.remove('hidden');
    return;
  }

  els.emptyProductState.classList.add('hidden');

  els.productGrid.innerHTML = list
    .map((product) => {
      const price = getEffectivePrice(product);
      const isOut = product.stock <= 0;
      const discountPct = hasDiscount(product)
        ? Math.round(((product.originalPrice - product.discountPrice) / product.originalPrice) * 100)
        : 0;

      return `
        <article class="product-card" data-id="${product.id}">
          <div class="product-card__media" data-action="detail" data-id="${product.id}">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
            <div class="product-card__badges">
              ${discountPct > 0 ? `<span class="tag-badge tag-badge--promo">-${discountPct}%</span>` : '<span></span>'}
              ${product.isBestSeller ? '<span class="tag-badge tag-badge--best">Terlaris</span>' : ''}
            </div>
          </div>

          <div class="product-card__body">
            <span class="product-card__cat">${escapeHTML(product.category)}</span>
            <h3 class="product-card__title" data-action="detail" data-id="${product.id}">
              ${escapeHTML(product.name)}
            </h3>

            <div class="product-card__rating-stock">
              <span class="rating-inline"><i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}</span>
              <span class="stock-status ${isOut ? 'out' : 'available'}">
                ${isOut ? 'Stok Habis' : `Stok: ${product.stock}`}
              </span>
            </div>

            <div class="product-card__prices">
              ${hasDiscount(product) ? `<span class="price-old">${formatRupiah(product.originalPrice)}</span>` : ''}
              <span class="price-now">${formatRupiah(price)}</span>
            </div>

            <div class="product-card__actions">
              <button
                type="button"
                class="btn btn-primary"
                data-action="quick-add"
                data-id="${product.id}"
                ${isOut ? 'disabled' : ''}
              >
                <i class="fa-solid ${isOut ? 'fa-ban' : 'fa-cart-plus'}"></i>
                ${isOut ? 'Stok Habis' : 'Beli / Tambah'}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
};

// ============================================================================
// Modal Detail Produk
// ============================================================================
const openProductModal = (productId) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.modalProduct = product;
  state.modalSelectedVariant = product.variants[0] || 'Standar';
  state.modalQty = product.stock > 0 ? 1 : 0;

  const isOut = product.stock <= 0;
  const price = getEffectivePrice(product);

  els.modalProductImg.src = product.image;
  els.modalProductImg.alt = product.name;
  els.modalProductCategory.textContent = product.category;
  els.modalProductRating.innerHTML = `<i class="fa-solid fa-star"></i> ${product.rating.toFixed(1)}`;
  els.modalProductStock.textContent = isOut ? 'Stok Habis' : `Tersedia (${product.stock})`;
  els.modalProductStock.className = `stock-pill ${isOut ? 'out' : 'available'}`;
  els.modalProductTitle.textContent = product.name;
  els.modalProductDesc.textContent = product.description;

  els.modalProductPrices.innerHTML = `
    <span class="price-now">${formatRupiah(price)}</span>
    ${hasDiscount(product) ? `<span class="price-old">${formatRupiah(product.originalPrice)}</span>` : ''}
  `;

  els.modalVariantOptions.innerHTML = product.variants
    .map(
      (variant, idx) => `
      <button type="button" class="variant-chip ${idx === 0 ? 'active' : ''}" data-variant="${escapeHTML(variant)}">
        ${escapeHTML(variant)}
      </button>
    `
    )
    .join('');

  els.modalQtyInput.value = state.modalQty;
  els.modalQtyMinus.disabled = isOut || state.modalQty <= 1;
  els.modalQtyPlus.disabled = isOut || state.modalQty >= product.stock;
  els.modalAddToCartBtn.disabled = isOut;
  els.modalAddToCartBtn.innerHTML = isOut
    ? '<i class="fa-solid fa-ban"></i> Stok Habis'
    : '<i class="fa-solid fa-cart-plus"></i> Tambah ke Keranjang';

  els.productModalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

const closeProductModal = () => {
  els.productModalBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
  state.modalProduct = null;
};

const updateModalQtyUI = () => {
  if (!state.modalProduct) return;
  const max = state.modalProduct.stock;
  els.modalQtyInput.value = state.modalQty;
  els.modalQtyMinus.disabled = state.modalQty <= 1;
  els.modalQtyPlus.disabled = state.modalQty >= max;
};

// ============================================================================
// Keranjang Belanja (Cart Drawer & Calculations)
// ============================================================================
const calculateCartTotals = () => {
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountPercent = state.activePromo ? state.activePromo.discountPercent : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount);
  return { subtotal, discountAmount, total };
};

const addToCart = (productId, variant, qty = 1) => {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stock <= 0) {
    showToast('Maaf, stok produk sedang habis.', 'danger');
    return;
  }

  const chosenVariant = variant || product.variants[0] || 'Standar';
  const existing = state.cart.find((item) => item.id === product.id && item.variant === chosenVariant);
  const currentQtyInCart = existing ? existing.qty : 0;

  if (currentQtyInCart + qty > product.stock) {
    showToast(`Maksimal stok tersedia untuk produk ini adalah ${product.stock}.`, 'warning');
    return;
  }

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      variant: chosenVariant,
      price: getEffectivePrice(product),
      image: product.image,
      qty,
      maxStock: product.stock,
    });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
  showToast(`${product.name} ditambahkan ke keranjang!`, 'success');
};

const updateCartItemQty = (index, delta) => {
  const item = state.cart[index];
  if (!item) return;

  const product = PRODUCTS.find((p) => p.id === item.id);
  const maxStock = product ? product.stock : item.maxStock;
  const nextQty = item.qty + delta;

  if (nextQty <= 0) {
    removeCartItem(index);
    return;
  }

  if (nextQty > maxStock) {
    showToast(`Stok tersisa hanya ${maxStock} item.`, 'warning');
    return;
  }

  item.qty = nextQty;
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
};

const removeCartItem = (index) => {
  const removed = state.cart.splice(index, 1)[0];
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
  if (removed) {
    showToast(`${removed.name} dihapus dari keranjang.`, 'warning');
  }
};

const clearCart = () => {
  if (state.cart.length === 0) return;
  state.cart = [];
  state.activePromo = null;
  saveJSON(STORAGE_KEYS.CART, state.cart);
  saveJSON(STORAGE_KEYS.PROMO, null);
  els.promoCodeInput.value = '';
  renderCart();
  showToast('Keranjang belanja dikosongkan.', 'warning');
};

const renderCart = () => {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  els.cartBadge.textContent = totalQty;
  els.cartHeaderCount.textContent = `${totalQty} barang`;

  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-basket-shopping"></i>
        <h4>Keranjang masih kosong</h4>
        <p>Yuk pilih produk UMKM favoritmu terlebih dahulu.</p>
      </div>
    `;
    els.cartFooter.classList.add('hidden');
    els.clearCartBtn.classList.add('hidden');
    return;
  }

  els.cartFooter.classList.remove('hidden');
  els.clearCartBtn.classList.remove('hidden');

  els.cartItemsContainer.innerHTML = state.cart
    .map(
      (item, index) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${escapeHTML(item.name)}" class="cart-item__img" />
        <div class="cart-item__info">
          <div class="cart-item__top">
            <span class="cart-item__title">${escapeHTML(item.name)}</span>
            <button type="button" class="cart-item__remove" data-cart-remove="${index}" aria-label="Hapus barang">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
          <span class="cart-item__variant">Varian: ${escapeHTML(item.variant)}</span>
          <div class="cart-item__bottom">
            <span class="cart-item__price">${formatRupiah(item.price * item.qty)}</span>
            <div class="cart-item__qty">
              <button type="button" data-cart-minus="${index}" aria-label="Kurangi jumlah">
                <i class="fa-solid fa-minus"></i>
              </button>
              <span>${item.qty}</span>
              <button type="button" data-cart-plus="${index}" aria-label="Tambah jumlah">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  if (state.activePromo) {
    els.promoCodeInput.value = state.activePromo.code;
    els.promoAppliedMsg.textContent = `Kode ${state.activePromo.code} aktif (${state.activePromo.label})`;
    els.promoAppliedMsg.classList.remove('hidden');
  } else {
    els.promoAppliedMsg.classList.add('hidden');
  }

  const { subtotal, discountAmount, total } = calculateCartTotals();
  els.cartSubtotal.textContent = formatRupiah(subtotal);
  els.cartDiscount.textContent = `- ${formatRupiah(discountAmount)}`;
  els.cartTotal.textContent = formatRupiah(total);
};

const openCartDrawer = () => {
  els.cartBackdrop.classList.remove('hidden');
  els.cartDrawer.classList.add('open');
  document.body.style.overflow = 'hidden';
};

const closeCartDrawer = () => {
  els.cartBackdrop.classList.add('hidden');
  els.cartDrawer.classList.remove('open');
  document.body.style.overflow = '';
};

const applyPromoCode = () => {
  const code = els.promoCodeInput.value.trim().toUpperCase();
  if (!code) {
    state.activePromo = null;
    saveJSON(STORAGE_KEYS.PROMO, null);
    renderCart();
    showToast('Masukkan kode promo terlebih dahulu.', 'warning');
    return;
  }

  const promo = PROMO_CODES[code];
  if (!promo) {
    showToast(`Kode promo "${code}" tidak ditemukan.`, 'danger');
    return;
  }

  state.activePromo = promo;
  saveJSON(STORAGE_KEYS.PROMO, promo);
  renderCart();
  showToast(`Kode promo ${promo.code} berhasil diterapkan!`, 'success');
};

// ============================================================================
// Checkout & Integrasi WhatsApp
// ============================================================================
const generateOrderNumber = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const dateKey = `${y}${m}${d}`;

  const seqData = loadJSON(STORAGE_KEYS.ORDER_SEQ, { date: dateKey, count: 0 });
  const nextCount = seqData.date === dateKey ? seqData.count + 1 : 1;
  saveJSON(STORAGE_KEYS.ORDER_SEQ, { date: dateKey, count: nextCount });

  return `ORD-${dateKey}-${String(nextCount).padStart(2, '0')}`;
};

const openCheckoutModal = () => {
  if (state.cart.length === 0) {
    showToast('Keranjang belanja masih kosong.', 'warning');
    return;
  }

  const { total } = calculateCartTotals();
  els.checkoutTotalDisplay.textContent = formatRupiah(total);
  closeCartDrawer();
  els.checkoutModalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

const closeCheckoutModal = () => {
  els.checkoutModalBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
};

const handleCheckoutSubmit = (event) => {
  event.preventDefault();

  if (state.cart.length === 0) {
    showToast('Keranjang masih kosong.', 'warning');
    return;
  }

  const buyerName = document.getElementById('buyerName').value.trim();
  const buyerPhone = document.getElementById('buyerPhone').value.trim();
  const buyerAddress = document.getElementById('buyerAddress').value.trim();
  const shippingMethod = document.getElementById('shippingMethod').value;
  const paymentMethod = document.getElementById('paymentMethod').value;
  const orderNote = document.getElementById('orderNote').value.trim();

  if (!buyerName || !buyerPhone || !buyerAddress || !shippingMethod || !paymentMethod) {
    showToast('Mohon lengkapi semua kolom wajib (*) sebelum mengirim pesanan.', 'danger');
    return;
  }

  const cleanedPhone = buyerPhone.replace(/[^0-9+]/g, '');
  if (cleanedPhone.length < 9) {
    showToast('Nomor WhatsApp tidak valid. Masukkan minimal 9 digit angka.', 'danger');
    return;
  }

  const { subtotal, discountAmount, total } = calculateCartTotals();
  const orderId = generateOrderNumber();
  const timestamp = new Date().toLocaleString('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  // 1. Simpan ke Riwayat Pesanan (localStorage)
  const orderRecord = {
    orderId,
    date: timestamp,
    buyerName,
    buyerPhone: cleanedPhone,
    buyerAddress,
    shippingMethod,
    paymentMethod,
    note: orderNote,
    promoCode: state.activePromo ? state.activePromo.code : null,
    subtotal,
    discountAmount,
    total,
    items: state.cart.map((item) => ({
      name: item.name,
      variant: item.variant,
      qty: item.qty,
      price: item.price,
    })),
  };

  state.orders.unshift(orderRecord);
  saveJSON(STORAGE_KEYS.HISTORY, state.orders);
  renderOrderHistory();

  // 2. Susun Pesan WhatsApp yang Rapi
  const itemLines = orderRecord.items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.variant}) x${item.qty} = ${formatRupiah(item.price * item.qty)}`
    )
    .join('\n');

  const waLines = [
    `Halo *${STORE_NAME}*, saya ingin memesan produk berikut:`,
    '',
    `*No. Pesanan:* ${orderId}`,
    `*Tanggal:* ${timestamp}`,
    '',
    '*Daftar Pesanan:*',
    itemLines,
    '',
    `Subtotal: ${formatRupiah(subtotal)}`,
    ...(discountAmount > 0
      ? [`Diskon (${orderRecord.promoCode}): -${formatRupiah(discountAmount)}`]
      : []),
    `*Total Bayar: ${formatRupiah(total)}*`,
    '',
    '*Data Pembeli:*',
    `Nama: ${buyerName}`,
    `No. WA: ${cleanedPhone}`,
    `Alamat: ${buyerAddress}`,
    `Pengiriman: ${shippingMethod}`,
    `Pembayaran: ${paymentMethod}`,
    ...(orderNote ? [`Catatan: ${orderNote}`] : []),
    '',
    'Terima kasih! Mohon konfirmasinya ya.',
  ];

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waLines.join('\n'))}`;

  // 3. Kosongkan keranjang & tutup modal
  state.cart = [];
  state.activePromo = null;
  saveJSON(STORAGE_KEYS.CART, state.cart);
  saveJSON(STORAGE_KEYS.PROMO, null);
  els.promoCodeInput.value = '';
  els.checkoutForm.reset();
  renderCart();
  closeCheckoutModal();

  showToast(`Pesanan ${orderId} berhasil dibuat! Mengarahkan ke WhatsApp...`, 'success');
  window.open(waUrl, '_blank', 'noopener,noreferrer');
};

// ============================================================================
// Riwayat Pesanan Modal
// ============================================================================
const renderOrderHistory = () => {
  const count = state.orders.length;
  els.historyBadge.textContent = count;
  els.historyBadge.classList.toggle('hidden', count === 0);

  if (count === 0) {
    els.historyListContainer.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-receipt"></i>
        <h3>Belum ada riwayat pesanan</h3>
        <p>Pesanan yang Anda kirim melalui perangkat ini akan tersimpan otomatis di sini.</p>
      </div>
    `;
    return;
  }

  els.historyListContainer.innerHTML = state.orders
    .map(
      (order) => `
      <article class="history-card">
        <div class="history-card__top">
          <span class="history-order-id">${escapeHTML(order.orderId)}</span>
          <span class="history-date">${escapeHTML(order.date)}</span>
        </div>

        <ul class="history-items">
          ${order.items
            .map(
              (item) => `
            <li>• ${escapeHTML(item.name)} (${escapeHTML(item.variant)}) × ${item.qty} — ${formatRupiah(item.price * item.qty)}</li>
          `
            )
            .join('')}
        </ul>

        <div class="history-card__footer">
          <span>${escapeHTML(order.shippingMethod)} • ${escapeHTML(order.paymentMethod)}</span>
          <span class="history-total">Total: ${formatRupiah(order.total)}</span>
        </div>
      </article>
    `
    )
    .join('');
};

const openHistoryModal = () => {
  renderOrderHistory();
  els.historyModalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
};

const closeHistoryModal = () => {
  els.historyModalBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
};

// ============================================================================
// Event Listeners & Initialization
// ============================================================================
const syncSearch = (value) => {
  state.searchQuery = value;
  els.searchInput.value = value;
  els.mobileSearchInput.value = value;
  els.clearSearchBtn.classList.toggle('hidden', !value.trim());
  renderProducts();
};

const bindEvents = () => {
  // Theme Toggle
  els.themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Copy Promo Chip
  els.copyPromoBtn.addEventListener('click', async () => {
    const code = 'UMKM10';
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Kode promo ${code} disalin ke clipboard!`, 'success');
    } catch {
      showToast(`Gunakan kode promo: ${code} saat checkout!`, 'success');
    }
  });

  // Mobile Menu Toggle
  els.mobileMenuBtn.addEventListener('click', () => {
    const isOpen = els.navMenu.classList.toggle('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  els.navMenu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      els.navMenu.classList.remove('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Live Search
  els.searchInput.addEventListener('input', (e) => syncSearch(e.target.value));
  els.mobileSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));
  els.clearSearchBtn.addEventListener('click', () => syncSearch(''));

  // Category Filters
  els.categoryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    els.categoryFilters.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    state.category = btn.dataset.category;
    renderProducts();
  });

  // Sort Dropdown
  els.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Reset Filter
  els.resetFilterBtn.addEventListener('click', () => {
    state.category = 'Semua';
    state.sortBy = 'newest';
    els.sortSelect.value = 'newest';
    els.categoryFilters.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.category === 'Semua');
    });
    syncSearch('');
  });

  // Product Grid Delegation (Open Detail or Quick Add)
  els.productGrid.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === 'detail') openProductModal(id);
    if (action === 'quick-add') addToCart(id, null, 1);
  });

  // Product Detail Modal Controls
  els.closeProductModalBtn.addEventListener('click', closeProductModal);
  els.productModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.productModalBackdrop) closeProductModal();
  });

  els.modalVariantOptions.addEventListener('click', (e) => {
    const chip = e.target.closest('.variant-chip');
    if (!chip) return;
    els.modalVariantOptions.querySelectorAll('.variant-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.modalSelectedVariant = chip.dataset.variant;
  });

  els.modalQtyMinus.addEventListener('click', () => {
    if (state.modalQty > 1) {
      state.modalQty -= 1;
      updateModalQtyUI();
    }
  });

  els.modalQtyPlus.addEventListener('click', () => {
    if (state.modalProduct && state.modalQty < state.modalProduct.stock) {
      state.modalQty += 1;
      updateModalQtyUI();
    }
  });

  els.modalAddToCartBtn.addEventListener('click', () => {
    if (!state.modalProduct) return;
    addToCart(state.modalProduct.id, state.modalSelectedVariant, state.modalQty);
    closeProductModal();
  });

  // Cart Drawer Controls
  els.cartOpenBtn.addEventListener('click', openCartDrawer);
  els.closeCartBtn.addEventListener('click', closeCartDrawer);
  els.cartBackdrop.addEventListener('click', closeCartDrawer);
  els.clearCartBtn.addEventListener('click', clearCart);
  els.applyPromoBtn.addEventListener('click', applyPromoCode);
  els.promoCodeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyPromoCode();
    }
  });

  els.cartItemsContainer.addEventListener('click', (e) => {
    const minusBtn = e.target.closest('[data-cart-minus]');
    const plusBtn = e.target.closest('[data-cart-plus]');
    const removeBtn = e.target.closest('[data-cart-remove]');

    if (minusBtn) updateCartItemQty(Number(minusBtn.dataset.cartMinus), -1);
    if (plusBtn) updateCartItemQty(Number(plusBtn.dataset.cartPlus), 1);
    if (removeBtn) removeCartItem(Number(removeBtn.dataset.cartRemove));
  });

  // Checkout Modal
  els.openCheckoutBtn.addEventListener('click', openCheckoutModal);
  els.closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
  els.checkoutModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.checkoutModalBackdrop) closeCheckoutModal();
  });
  els.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

  // Order History Modal
  els.historyOpenBtn.addEventListener('click', openHistoryModal);
  els.closeHistoryModalBtn.addEventListener('click', closeHistoryModal);
  els.historyModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.historyModalBackdrop) closeHistoryModal();
  });

  // FAQ Accordion
  els.faqList.addEventListener('click', (e) => {
    const qBtn = e.target.closest('.faq-question');
    if (!qBtn) return;
    const item = qBtn.closest('.faq-item');
    const isActive = item.classList.contains('active');

    els.faqList.querySelectorAll('.faq-item').forEach((el) => {
      el.classList.remove('active');
      el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });

    if (!isActive) {
      item.classList.add('active');
      qBtn.setAttribute('aria-expanded', 'true');
    }
  });

  // Close overlays with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeProductModal();
    closeCartDrawer();
    closeCheckoutModal();
    closeHistoryModal();
  });
};

const initApp = () => {
  initTheme();
  state.cart = loadJSON(STORAGE_KEYS.CART, []);
  state.activePromo = loadJSON(STORAGE_KEYS.PROMO, null);
  state.orders = loadJSON(STORAGE_KEYS.HISTORY, []);

  // Sinkronkan tombol floating WhatsApp dengan konfigurasi WHATSAPP_NUMBER
  if (els.floatingWaBtn) {
    const greeting = encodeURIComponent(`Halo ${STORE_NAME}, saya ingin bertanya tentang produk.`);
    els.floatingWaBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${greeting}`;
  }

  renderProducts();
  renderCart();
  renderOrderHistory();
  bindEvents();
};

document.addEventListener('DOMContentLoaded', initApp);

