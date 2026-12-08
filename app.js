/* ==========================================================================
   Teleshop — Vanilla JS Application & Telegram Bot Order Dispatch
   ========================================================================== */

/**
 * TELEGRAM BOT CONFIGURATION
 * --------------------------------------------------------------------------
 * Option A (Recommended for Vercel Deployment):
 *   1. Keep USE_VERCEL_API = true.
 *   2. In Vercel Dashboard -> Project Settings -> Environment Variables, add:
 *        TELEGRAM_BOT_TOKEN = your_bot_token_from_BotFather
 *        TELEGRAM_CHAT_ID   = your_chat_id_from_userinfobot
 *   3. Deploy! api/order.js securely sends orders without exposing your token.
 *
 * Option B (Direct Frontend / Local Testing / GitHub Pages):
 *   1. Set USE_VERCEL_API = false (or leave true if testing locally: when
 *      /api/order is unavailable, Teleshop automatically falls back to direct
 *      Telegram API if BOT_TOKEN and CHAT_ID below are filled in).
 *   2. Replace "YOUR_BOT_TOKEN" and "YOUR_CHAT_ID" with your real values.
 */
const TELEGRAM_CONFIG = {
  USE_VERCEL_API: true,
  VERCEL_API_URL: "/api/order",
  BOT_TOKEN: "YOUR_BOT_TOKEN",
  CHAT_ID: "YOUR_CHAT_ID"
};

/* ==========================================================================
   Multi-Language Dictionary (UZ / EN / RU)
   ========================================================================== */
const I18N = {
  uz: {
    navCatalog: "Katalog",
    navBrands: "Brendlar",
    navOrders: "Buyurtmalar",
    navRegister: "Registratsiya",
    langLabel: "Til",
    registerBtn: "Registratsiya",
    cartBtn: "Savat",
    heroPill: "Rasmiy kafolat · Tezkor Telegram buyurtma",
    heroTitle: "Eng yangi flagman smartfonlar — bir joyda",
    heroSubtitle: "Apple, Samsung, Xiaomi, Google Pixel, OnePlus, Nothing va boshqa 98+ original model. Miqdorni tanlang va bir klikda Telegram orqali buyurtma bering.",
    heroExploreBtn: "Katalogni ko'rish",
    heroRegisterBtn: "Ro'yxatdan o'tish",
    statModels: "Original modellar",
    statBrands: "Top brendlar",
    statTelegram: "Telegram Bot",
    catalogTitle: "Smartfonlar katalogi",
    catalogSubtitle: "Har bir model uchun asl surat, xususiyatlar va tezkor buyurtma imkoniyati.",
    searchPlaceholder: "Model, brend yoki chip bo'yicha qidirish (masalan: iPhone 16, S25, Leica)...",
    filterAllTags: "Barcha toifalar",
    tagNew: "Yangi",
    tagBestseller: "Ommabop",
    tagFlagship: "Flagman",
    tagFoldable: "Buklama",
    tagGaming: "O'yin uchun",
    tagValue: "Hamyonbop",
    sortFeatured: "Saralash: Tavsiya etilgan",
    sortPriceAsc: "Narx: Arzondan qimmatga",
    sortPriceDesc: "Narx: Qimmatdan arzonga",
    sortNameAsc: "Nomi: A → Z",
    allBrands: "Barchasi",
    modelsCount: "{n} ta model",
    addToCart: "Savatga qo'shish",
    quickOrder: "Tezkor buyurtma",
    emptyTitle: "Hech qanday smartfon topilmadi",
    emptyDesc: "Qidiruv so'zini yoki brend filtrini o'zgartirib ko'ring.",
    resetFilters: "Filtrlarni tozalash",
    footerTagline: "Zamonaviy smartfonlar do'koni — HTML5, CSS3, Vanilla JS + Telegram Bot.",
    footerRights: "Barcha huquqlar himoyalangan.",
    drawerTitle: "Buyurtma va Savat",
    tabCart: "Savat",
    tabHistory: "Buyurtmalar tarixi",
    cartEmpty: "Savatingiz hozircha bo'sh. Katalogdan smartfon qo'shing.",
    subtotalLabel: "Jami mahsulotlar:",
    deliveryLabel: "Yetkazib berish:",
    deliveryFree: "Bepul",
    totalLabel: "Umumiy summa:",
    customerDetailsTitle: "Mijoz ma'lumotlari",
    fieldName: "Ism va familiya *",
    fieldPhone: "Telefon raqam *",
    fieldEmail: "Email *",
    fieldAddress: "Manzil / Shahar *",
    fieldPayment: "To'lov turi",
    fieldNote: "Izoh (ixtiyoriy)",
    fieldPassword: "Parol (kamida 6 belgi) *",
    placeholderName: "Masalan: Azizbek Karimov",
    placeholderPhone: "+998 90 123 45 67",
    placeholderAddress: "Toshkent, Chilonzor tumani...",
    placeholderNote: "Rang istagi yoki qo'shimcha ma'lumot...",
    payCash: "Naqd pul (yetkazib berilganda)",
    payCard: "Karta orqali (Click / Payme / Uzcard)",
    payPickup: "Do'kondan olib ketish",
    sendOrderBtn: "Telegramga buyurtma yuborish",
    sendingOrderBtn: "Yuborilmoqda...",
    clearCartBtn: "Savatni tozalash",
    removeBtn: "O'chirish",
    authModalTitle: "Registratsiya",
    accountModalTitle: "Shaxsiy kabinet",
    authSubtitle: "Tezkor buyurtma va shaxsiy profil uchun ro'yxatdan o'ting.",
    saveAccountBtn: "Ro'yxatdan o'tish",
    updateAccountBtn: "Saqlash",
    profileSavedHint: "Sizning ma'lumotlaringiz buyurtma berishda avtomatik to'ldiriladi.",
    editProfileBtn: "Tahrirlash",
    logoutBtn: "Chiqish",
    specChip: "Protsessor",
    specDisplay: "Ekran",
    specCamera: "Kamera",
    specBattery: "Batareya",
    signedInBadge: "Ro'yxatdan o'tgan",
    noHistory: "Hozircha yuborilgan buyurtmalar yo'q.",
    toastAdded: "{name} ({qty} dona) savatga qo'shildi.",
    toastCartCleared: "Savat tozalandi.",
    toastCartEmptyErr: "Buyurtma yuborishdan oldin kamida bitta smartfon tanlang.",
    toastValidationErr: "Iltimos, barcha majburiy maydonlarni to'g'ri to'ldiring.",
    toastAuthSaved: "Xush kelibsiz, {name}! Akkaunt saqlandi.",
    toastLoggedOut: "Akkauntdan chiqdingiz.",
    toastOrderSuccess: "Buyurtma #{id} Telegram botga muvaffaqiyatli yuborildi!",
    toastOrderNoConfig: "Telegram Bot hali sozlanmagan. app.js dagi BOT_TOKEN va CHAT_ID ni yoki Vercel env o'zgaruvchilarini kiriting.",
    toastOrderError: "Telegramga yuborishda xatolik: {err}",
    toastThemeDark: "Tungi rejim yoqildi.",
    toastThemeLight: "Kunduzgi rejim yoqildi."
  },
  en: {
    navCatalog: "Catalog",
    navBrands: "Brands",
    navOrders: "Orders",
    navRegister: "Sign Up",
    langLabel: "Language",
    registerBtn: "Sign Up",
    cartBtn: "Cart",
    heroPill: "Official Warranty · Instant Telegram Checkout",
    heroTitle: "Next-gen flagship smartphones — all in one store",
    heroSubtitle: "Explore 98+ original models from Apple, Samsung, Xiaomi, Google Pixel, OnePlus, Nothing and more. Pick quantities and dispatch orders straight to Telegram.",
    heroExploreBtn: "Explore Catalog",
    heroRegisterBtn: "Create Account",
    statModels: "Original Models",
    statBrands: "Top Brands",
    statTelegram: "Telegram Bot",
    catalogTitle: "Smartphone Catalog",
    catalogSubtitle: "Original visuals, localized highlights, specs, and instant Telegram ordering for every model.",
    searchPlaceholder: "Search by model, brand, or chipset (e.g. iPhone 16, S25, Leica)...",
    filterAllTags: "All Categories",
    tagNew: "New",
    tagBestseller: "Bestseller",
    tagFlagship: "Flagship",
    tagFoldable: "Foldable",
    tagGaming: "Gaming",
    tagValue: "Best Value",
    sortFeatured: "Sort: Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortNameAsc: "Name: A → Z",
    allBrands: "All Brands",
    modelsCount: "{n} models",
    addToCart: "Add to Cart",
    quickOrder: "Quick Order",
    emptyTitle: "No smartphones matched your search",
    emptyDesc: "Try clearing the search query or switching the brand filter.",
    resetFilters: "Reset Filters",
    footerTagline: "Modern smartphone storefront — HTML5, CSS3, Vanilla JS + Telegram Bot.",
    footerRights: "All rights reserved.",
    drawerTitle: "Order & Cart",
    tabCart: "Cart",
    tabHistory: "Order History",
    cartEmpty: "Your cart is currently empty. Add a phone from the catalog.",
    subtotalLabel: "Subtotal:",
    deliveryLabel: "Delivery:",
    deliveryFree: "Free",
    totalLabel: "Total:",
    customerDetailsTitle: "Customer Details",
    fieldName: "Full Name *",
    fieldPhone: "Phone Number *",
    fieldEmail: "Email *",
    fieldAddress: "Delivery Address / City *",
    fieldPayment: "Payment Method",
    fieldNote: "Order Note (optional)",
    fieldPassword: "Password (min 6 chars) *",
    placeholderName: "e.g. Alex Morgan",
    placeholderPhone: "+998 90 123 45 67",
    placeholderAddress: "Street, district, city...",
    placeholderNote: "Preferred color or delivery instructions...",
    payCash: "Cash on delivery",
    payCard: "Card transfer (Click / Payme / Visa)",
    payPickup: "In-store pickup",
    sendOrderBtn: "Send Order to Telegram",
    sendingOrderBtn: "Sending...",
    clearCartBtn: "Clear Cart",
    removeBtn: "Remove",
    authModalTitle: "Registration",
    accountModalTitle: "My Account",
    authSubtitle: "Sign up to save your contact details for faster Telegram checkout.",
    saveAccountBtn: "Register",
    updateAccountBtn: "Save Changes",
    profileSavedHint: "Your details are automatically pre-filled whenever you place an order.",
    editProfileBtn: "Edit Profile",
    logoutBtn: "Sign Out",
    specChip: "Chipset",
    specDisplay: "Display",
    specCamera: "Camera",
    specBattery: "Battery",
    signedInBadge: "Signed In",
    noHistory: "No submitted orders yet.",
    toastAdded: "Added {name} (x{qty}) to cart.",
    toastCartCleared: "Cart cleared.",
    toastCartEmptyErr: "Please add at least one phone before submitting an order.",
    toastValidationErr: "Please fill in all required fields accurately.",
    toastAuthSaved: "Welcome, {name}! Account saved.",
    toastLoggedOut: "Signed out successfully.",
    toastOrderSuccess: "Order #{id} sent to Telegram successfully!",
    toastOrderNoConfig: "Telegram Bot is not configured yet. Add BOT_TOKEN & CHAT_ID in app.js or Vercel Environment Variables.",
    toastOrderError: "Failed to send order to Telegram: {err}",
    toastThemeDark: "Dark mode enabled.",
    toastThemeLight: "Light mode enabled."
  },
  ru: {
    navCatalog: "Каталог",
    navBrands: "Бренды",
    navOrders: "Заказы",
    navRegister: "Регистрация",
    langLabel: "Язык",
    registerBtn: "Регистрация",
    cartBtn: "Корзина",
    heroPill: "Официальная гарантия · Быстрый заказ в Telegram",
    heroTitle: "Новейшие флагманские смартфоны — в одном месте",
    heroSubtitle: "Более 98 оригинальных моделей Apple, Samsung, Xiaomi, Google Pixel, OnePlus, Nothing и других брендов. Выберите количество и оформите заказ в Telegram в один клик.",
    heroExploreBtn: "Смотреть каталог",
    heroRegisterBtn: "Создать аккаунт",
    statModels: "Оригинальных моделей",
    statBrands: "Топ-брендов",
    statTelegram: "Telegram Бот",
    catalogTitle: "Каталог смартфонов",
    catalogSubtitle: "Уникальные изображения, характеристики, описания и мгновенное оформление заказа.",
    searchPlaceholder: "Поиск по модели, бренду или процессору (например: iPhone 16, S25, Leica)...",
    filterAllTags: "Все категории",
    tagNew: "Новинка",
    tagBestseller: "Хит продаж",
    tagFlagship: "Флагман",
    tagFoldable: "Складной",
    tagGaming: "Игровой",
    tagValue: "Выгодно",
    sortFeatured: "Сортировка: По умолчанию",
    sortPriceAsc: "Цена: по возрастанию",
    sortPriceDesc: "Цена: по убыванию",
    sortNameAsc: "Название: А → Я",
    allBrands: "Все бренды",
    modelsCount: "{n} моделей",
    addToCart: "В корзину",
    quickOrder: "Быстрый заказ",
    emptyTitle: "Смартфоны не найдены",
    emptyDesc: "Попробуйте изменить поисковый запрос или выбрать другой бренд.",
    resetFilters: "Сбросить фильтры",
    footerTagline: "Современный магазин смартфонов — HTML5, CSS3, Vanilla JS + Telegram Бот.",
    footerRights: "Все права защищены.",
    drawerTitle: "Корзина и Заказ",
    tabCart: "Корзина",
    tabHistory: "История заказов",
    cartEmpty: "Корзина пока пуста. Добавьте смартфон из каталога.",
    subtotalLabel: "Товары:",
    deliveryLabel: "Доставка:",
    deliveryFree: "Бесплатно",
    totalLabel: "Итого:",
    customerDetailsTitle: "Данные покупателя",
    fieldName: "Имя и фамилия *",
    fieldPhone: "Номер телефона *",
    fieldEmail: "Email *",
    fieldAddress: "Адрес / Город доставки *",
    fieldPayment: "Способ оплаты",
    fieldNote: "Комментарий (необязательно)",
    fieldPassword: "Пароль (минимум 6 символов) *",
    placeholderName: "Например: Тимур Алимов",
    placeholderPhone: "+998 90 123 45 67",
    placeholderAddress: "Ташкент, Чиланзарский район...",
    placeholderNote: "Желаемый цвет или время доставки...",
    payCash: "Наличными при получении",
    payCard: "Картой (Click / Payme / Visa)",
    payPickup: "Самовывоз из магазина",
    sendOrderBtn: "Отправить заказ в Telegram",
    sendingOrderBtn: "Отправка...",
    clearCartBtn: "Очистить корзину",
    removeBtn: "Удалить",
    authModalTitle: "Регистрация",
    accountModalTitle: "Личный кабинет",
    authSubtitle: "Зарегистрируйтесь для быстрого оформления заказов и автозаполнения формы.",
    saveAccountBtn: "Зарегистрироваться",
    updateAccountBtn: "Сохранить",
    profileSavedHint: "Ваши данные автоматически подставляются при оформлении заказа.",
    editProfileBtn: "Редактировать",
    logoutBtn: "Выйти",
    specChip: "Процессор",
    specDisplay: "Экран",
    specCamera: "Камера",
    specBattery: "Батарея",
    signedInBadge: "Авторизован",
    noHistory: "Отправленных заказов пока нет.",
    toastAdded: "{name} ({qty} шт.) добавлен в корзину.",
    toastCartCleared: "Корзина очищена.",
    toastCartEmptyErr: "Добавьте хотя бы один смартфон перед отправкой заказа.",
    toastValidationErr: "Пожалуйста, корректно заполните все обязательные поля.",
    toastAuthSaved: "Добро пожаловать, {name}! Аккаунт сохранён.",
    toastLoggedOut: "Вы вышли из аккаунта.",
    toastOrderSuccess: "Заказ #{id} успешно отправлен в Telegram!",
    toastOrderNoConfig: "Telegram-бот ещё не настроен. Укажите BOT_TOKEN и CHAT_ID в app.js или в переменных Vercel.",
    toastOrderError: "Ошибка отправки в Telegram: {err}",
    toastThemeDark: "Тёмная тема включена.",
    toastThemeLight: "Светлая тема включена."
  }
};

/* ==========================================================================
   Application State
   ========================================================================== */
const STORAGE_KEYS = {
  THEME: "teleshop_theme",
  LANG: "teleshop_lang",
  CART: "teleshop_cart",
  USER: "teleshop_user",
  ORDERS: "teleshop_orders"
};

const state = {
  lang: loadStorage(STORAGE_KEYS.LANG, "uz"),
  theme: loadStorage(STORAGE_KEYS.THEME, "dark"),
  brand: "all",
  badge: "all",
  sort: "featured",
  search: "",
  cart: loadJsonStorage(STORAGE_KEYS.CART, []),
  user: loadJsonStorage(STORAGE_KEYS.USER, null),
  orders: loadJsonStorage(STORAGE_KEYS.ORDERS, []),
  cardQty: {},
  activeModalProduct: null,
  modalQty: 1,
  isEditingProfile: false
};

if (!I18N[state.lang]) state.lang = "uz";
if (state.theme !== "dark" && state.theme !== "light") state.theme = "dark";
if (!Array.isArray(state.cart)) state.cart = [];
if (!Array.isArray(state.orders)) state.orders = [];

const productMap = new Map((typeof PRODUCTS !== "undefined" ? PRODUCTS : []).map((p) => [p.id, p]));

/* ==========================================================================
   Helpers & Storage
   ========================================================================== */
function loadStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {}
}

function loadJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {}
}

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.en;
  let str = dict[key] || I18N.en[key] || key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPrice(amount) {
  return `$${Number(amount).toLocaleString("en-US")}`;
}

function createFallbackDataUri(brand, name) {
  const safeBrand = escapeHtml(brand || "Teleshop");
  const safeName = escapeHtml(name || "Smartphone");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" rx="28" fill="#1e293b"/><rect x="135" y="55" width="130" height="250" rx="22" fill="#0f172a" stroke="#3b82f6" stroke-width="4"/><text x="200" y="165" text-anchor="middle" fill="#60a5fa" font-family="sans-serif" font-size="18" font-weight="700">${safeBrand}</text><text x="200" y="195" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="14" font-weight="600">${safeName}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

window.handleTeleshopImgError = function (imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied === "1") return;
  imgEl.dataset.fallbackApplied = "1";
  imgEl.src = createFallbackDataUri(imgEl.dataset.brand, imgEl.dataset.name);
};

/* ==========================================================================
   DOM References
   ========================================================================== */
const els = {
  langSelect: document.getElementById("lang-select"),
  themeToggle: document.getElementById("theme-toggle"),
  authBtn: document.getElementById("auth-btn"),
  authBtnLabel: document.getElementById("auth-btn-label"),
  cartBtn: document.getElementById("cart-btn"),
  cartCount: document.getElementById("cart-count"),
  mobileMenuBtn: document.getElementById("mobile-menu-btn"),
  mobileNav: document.getElementById("mobile-nav"),
  searchInput: document.getElementById("search-input"),
  clearSearch: document.getElementById("clear-search"),
  badgeFilter: document.getElementById("badge-filter"),
  sortSelect: document.getElementById("sort-select"),
  brandsBar: document.getElementById("brands-bar"),
  productGrid: document.getElementById("product-grid"),
  resultsCount: document.getElementById("results-count"),
  emptyState: document.getElementById("empty-state"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  backdrop: document.getElementById("backdrop"),
  cartDrawer: document.getElementById("cart-drawer"),
  closeCartBtn: document.getElementById("close-cart-btn"),
  tabCartBtn: document.getElementById("tab-cart-btn"),
  tabHistoryBtn: document.getElementById("tab-history-btn"),
  drawerCartPanel: document.getElementById("drawer-cart-panel"),
  drawerHistoryPanel: document.getElementById("drawer-history-panel"),
  cartItemsContainer: document.getElementById("cart-items-container"),
  cartEmptyMsg: document.getElementById("cart-empty-msg"),
  cartSummary: document.getElementById("cart-summary"),
  cartSubtotal: document.getElementById("cart-subtotal"),
  cartTotal: document.getElementById("cart-total"),
  orderForm: document.getElementById("order-form"),
  orderName: document.getElementById("order-name"),
  orderPhone: document.getElementById("order-phone"),
  orderAddress: document.getElementById("order-address"),
  orderPayment: document.getElementById("order-payment"),
  orderNote: document.getElementById("order-note"),
  orderUserChip: document.getElementById("order-user-chip"),
  submitOrderBtn: document.getElementById("submit-order-btn"),
  submitOrderText: document.getElementById("submit-order-text"),
  clearCartBtn: document.getElementById("clear-cart-btn"),
  ordersHistoryList: document.getElementById("orders-history-list"),
  authModal: document.getElementById("auth-modal"),
  authModalTitle: document.getElementById("auth-modal-title"),
  closeAuthBtn: document.getElementById("close-auth-btn"),
  authProfileView: document.getElementById("auth-profile-view"),
  profileAvatar: document.getElementById("profile-avatar"),
  profileName: document.getElementById("profile-name"),
  profilePhone: document.getElementById("profile-phone"),
  profileEmail: document.getElementById("profile-email"),
  profileAddress: document.getElementById("profile-address"),
  editProfileBtn: document.getElementById("edit-profile-btn"),
  logoutBtn: document.getElementById("logout-btn"),
  authForm: document.getElementById("auth-form"),
  regName: document.getElementById("reg-name"),
  regPhone: document.getElementById("reg-phone"),
  regEmail: document.getElementById("reg-email"),
  regAddress: document.getElementById("reg-address"),
  regPassword: document.getElementById("reg-password"),
  productModal: document.getElementById("product-modal"),
  closeProductBtn: document.getElementById("close-product-btn"),
  pmBrand: document.getElementById("pm-brand"),
  pmImage: document.getElementById("pm-image"),
  pmTitle: document.getElementById("pm-title"),
  pmPrice: document.getElementById("pm-price"),
  pmStorage: document.getElementById("pm-storage"),
  pmRam: document.getElementById("pm-ram"),
  pmDesc: document.getElementById("pm-desc"),
  pmChip: document.getElementById("pm-chip"),
  pmDisplay: document.getElementById("pm-display"),
  pmCamera: document.getElementById("pm-camera"),
  pmBattery: document.getElementById("pm-battery"),
  pmQtyDec: document.getElementById("pm-qty-dec"),
  pmQtyVal: document.getElementById("pm-qty-val"),
  pmQtyInc: document.getElementById("pm-qty-inc"),
  pmAddBtn: document.getElementById("pm-add-btn"),
  pmBuyNowBtn: document.getElementById("pm-buy-now-btn"),
  toastContainer: document.getElementById("toast-container"),
  statModels: document.getElementById("stat-models"),
  footerYear: document.getElementById("footer-year")
};

/* ==========================================================================
   Toast Notifications
   ========================================================================== */
function showToast(message, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "opacity 0.2s, transform 0.2s";
    setTimeout(() => toast.remove(), 220);
  }, 4200);
}

/* ==========================================================================
   Theme & Language Switching
   ========================================================================== */
function applyTheme(theme, announce = false) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  saveStorage(STORAGE_KEYS.THEME, theme);
  if (announce) {
    showToast(t(theme === "dark" ? "toastThemeDark" : "toastThemeLight"), "info");
  }
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.setAttribute("lang", lang);
  saveStorage(STORAGE_KEYS.LANG, lang);
  els.langSelect.value = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key));
  });

  updateAuthUI();
  renderBrandPills();
  renderProducts();
  renderCart();
  renderOrdersHistory();

  if (state.activeModalProduct) {
    populateProductModal(state.activeModalProduct);
  }
}

/* ==========================================================================
   Brand Filters & Catalog Rendering
   ========================================================================== */
function getCategoriesWithCounts() {
  const counts = new Map();
  for (const p of PRODUCTS) {
    counts.set(p.category, (counts.get(p.category) || 0) + 1);
  }
  return Array.from(counts.entries());
}

function renderBrandPills() {
  const categories = getCategoriesWithCounts();
  const allActive = state.brand === "all" ? "active" : "";
  const parts = [
    `<button type="button" class="brand-pill ${allActive}" data-brand="all" role="tab" aria-selected="${state.brand === "all"}">
      <span>${escapeHtml(t("allBrands"))}</span>
      <span class="brand-pill-count">${PRODUCTS.length}</span>
    </button>`
  ];

  for (const [cat, count] of categories) {
    const isActive = state.brand === cat;
    parts.push(
      `<button type="button" class="brand-pill ${isActive ? "active" : ""}" data-brand="${escapeHtml(cat)}" role="tab" aria-selected="${isActive}">
        <span>${escapeHtml(cat)}</span>
        <span class="brand-pill-count">${count}</span>
      </button>`
    );
  }
  els.brandsBar.innerHTML = parts.join("");
}

function getBadgeLabel(badge) {
  const map = {
    new: "tagNew",
    bestseller: "tagBestseller",
    flagship: "tagFlagship",
    foldable: "tagFoldable",
    gaming: "tagGaming",
    value: "tagValue"
  };
  return t(map[badge] || "tagFlagship");
}

function getFilteredProducts() {
  const query = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    if (state.brand !== "all" && p.category !== state.brand) return false;
    if (state.badge !== "all" && p.badge !== state.badge) return false;
    if (!query) return true;
    const haystack = [
      p.name,
      p.brand,
      p.category,
      p.chipset,
      p.storage,
      p.desc.en,
      p.desc.uz,
      p.desc.ru
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  if (state.sort === "price-asc") {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  }
  return list;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  els.resultsCount.textContent = t("modelsCount", { n: filtered.length });
  els.clearSearch.hidden = state.search.length === 0;

  if (filtered.length === 0) {
    els.productGrid.innerHTML = "";
    els.emptyState.hidden = false;
    return;
  }

  els.emptyState.hidden = true;
  const html = filtered
    .map((p) => {
      const qty = state.cardQty[p.id] || 1;
      const desc = p.desc[state.lang] || p.desc.en;
      const badgeLabel = getBadgeLabel(p.badge);
      return `
        <article class="product-card" data-id="${escapeHtml(p.id)}">
          <div class="card-media" data-action="open-modal" data-id="${escapeHtml(p.id)}">
            <div class="card-badges">
              <span class="tag-badge tag-${escapeHtml(p.badge)}">${escapeHtml(badgeLabel)}</span>
              <span class="storage-pill">${escapeHtml(p.storage)}</span>
            </div>
            <img
              src="${escapeHtml(p.image)}"
              alt="${escapeHtml(p.name)}"
              loading="lazy"
              data-brand="${escapeHtml(p.brand)}"
              data-name="${escapeHtml(p.name)}"
              onerror="handleTeleshopImgError(this)"
            />
          </div>
          <div class="card-body">
            <div class="card-meta-top">
              <span>${escapeHtml(p.brand)}</span>
              <span>${escapeHtml(p.ram)} RAM</span>
            </div>
            <h3 class="card-title" data-action="open-modal" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
            <p class="card-desc">${escapeHtml(desc)}</p>
            <div class="card-specs-mini">
              <span class="spec-chip">${escapeHtml(p.chipset)}</span>
              <span class="spec-chip">${escapeHtml(p.display)}</span>
            </div>
            <div class="card-price-row">
              <strong class="card-price">${formatPrice(p.price)}</strong>
              <div class="qty-control" aria-label="Quantity">
                <button type="button" class="qty-btn" data-action="card-dec" data-id="${escapeHtml(p.id)}" aria-label="Decrease">&minus;</button>
                <span class="qty-val" id="card-qty-${escapeHtml(p.id)}">${qty}</span>
                <button type="button" class="qty-btn" data-action="card-inc" data-id="${escapeHtml(p.id)}" aria-label="Increase">+</button>
              </div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary" data-action="add-cart" data-id="${escapeHtml(p.id)}">${escapeHtml(t("addToCart"))}</button>
              <button type="button" class="btn btn-outline" data-action="quick-order" data-id="${escapeHtml(p.id)}" title="${escapeHtml(t("quickOrder"))}">&#9889;</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  els.productGrid.innerHTML = html;
}

/* ==========================================================================
   Cart & Order Management
   ========================================================================== */
function saveCart() {
  saveJsonStorage(STORAGE_KEYS.CART, state.cart);
}

function addToCart(productId, quantity = 1) {
  const product = productMap.get(productId);
  if (!product) return;
  const qty = Math.max(1, Number(quantity) || 1);
  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveCart();
  renderCart();
  showToast(t("toastAdded", { name: product.name, qty }), "success");
}

function updateCartItemQty(productId, delta) {
  const idx = state.cart.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  const nextQty = state.cart[idx].qty + delta;
  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    state.cart[idx].qty = nextQty;
  }
  saveCart();
  renderCart();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  saveCart();
  renderCart();
}

function clearCart(announce = true) {
  state.cart = [];
  saveCart();
  renderCart();
  if (announce) showToast(t("toastCartCleared"), "info");
}

function getCartTotals() {
  let count = 0;
  let total = 0;
  for (const item of state.cart) {
    const product = productMap.get(item.id);
    if (!product) continue;
    count += item.qty;
    total += product.price * item.qty;
  }
  return { count, total };
}

function renderCart() {
  const { count, total } = getCartTotals();
  els.cartCount.textContent = String(count);

  if (state.cart.length === 0) {
    els.cartItemsContainer.innerHTML = "";
    els.cartEmptyMsg.hidden = false;
    els.cartSummary.hidden = true;
    els.clearCartBtn.hidden = true;
  } else {
    els.cartEmptyMsg.hidden = true;
    els.cartSummary.hidden = false;
    els.clearCartBtn.hidden = false;

    els.cartItemsContainer.innerHTML = state.cart
      .map((item) => {
        const p = productMap.get(item.id);
        if (!p) return "";
        return `
          <div class="cart-item" data-id="${escapeHtml(p.id)}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-brand="${escapeHtml(p.brand)}" data-name="${escapeHtml(p.name)}" onerror="handleTeleshopImgError(this)" />
            <div class="cart-item-info">
              <h4>${escapeHtml(p.name)}</h4>
              <div class="cart-item-meta">${escapeHtml(p.storage)} · ${formatPrice(p.price)} &times; ${item.qty} = <strong>${formatPrice(p.price * item.qty)}</strong></div>
            </div>
            <div class="cart-item-right">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="Decrease">&minus;</button>
                <span class="qty-val">${item.qty}</span>
                <button type="button" class="qty-btn" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="Increase">+</button>
              </div>
              <button type="button" class="cart-remove-btn" data-action="cart-remove" data-id="${escapeHtml(p.id)}">${escapeHtml(t("removeBtn"))}</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  els.cartSubtotal.textContent = formatPrice(total);
  els.cartTotal.textContent = formatPrice(total);
}

function renderOrdersHistory() {
  if (!state.orders.length) {
    els.ordersHistoryList.innerHTML = `<div class="cart-empty"><p>${escapeHtml(t("noHistory"))}</p></div>`;
    return;
  }

  els.ordersHistoryList.innerHTML = state.orders
    .map((ord) => {
      const itemsHtml = ord.items
        .map((it) => `<li>${escapeHtml(it.name)} (${escapeHtml(it.storage)}) &times; ${it.qty} — ${formatPrice(it.price * it.qty)}</li>`)
        .join("");
      return `
        <div class="history-card">
          <div class="history-head">
            <strong>#${escapeHtml(ord.id)}</strong>
            <span class="free-badge">${escapeHtml(ord.status)}</span>
          </div>
          <div class="cart-item-meta">${escapeHtml(ord.date)} · <strong>${formatPrice(ord.total)}</strong></div>
          <ul class="history-items">${itemsHtml}</ul>
        </div>
      `;
    })
    .join("");
}

/* ==========================================================================
   Modal & Drawer Controls
   ========================================================================== */
function closeAllOverlays() {
  els.backdrop.hidden = true;
  els.cartDrawer.hidden = true;
  els.authModal.hidden = true;
  els.productModal.hidden = true;
  state.activeModalProduct = null;
  document.body.style.overflow = "";
}

function openCartDrawer(tab = "cart") {
  closeAllOverlays();
  prefillOrderFormFromUser();
  switchDrawerTab(tab);
  els.backdrop.hidden = false;
  els.cartDrawer.hidden = false;
  document.body.style.overflow = "hidden";
}

function switchDrawerTab(tab) {
  const isCart = tab === "cart";
  els.tabCartBtn.classList.toggle("active", isCart);
  els.tabHistoryBtn.classList.toggle("active", !isCart);
  els.drawerCartPanel.hidden = !isCart;
  els.drawerHistoryPanel.hidden = isCart;
}

function openAuthModal() {
  closeAllOverlays();
  state.isEditingProfile = false;
  renderAuthModalBody();
  els.backdrop.hidden = false;
  els.authModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function openProductModal(productId) {
  const product = productMap.get(productId);
  if (!product) return;
  closeAllOverlays();
  state.activeModalProduct = product;
  state.modalQty = state.cardQty[product.id] || 1;
  populateProductModal(product);
  els.backdrop.hidden = false;
  els.productModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function populateProductModal(p) {
  els.pmBrand.textContent = p.brand;
  els.pmImage.src = p.image;
  els.pmImage.alt = p.name;
  els.pmImage.dataset.brand = p.brand;
  els.pmImage.dataset.name = p.name;
  els.pmImage.dataset.fallbackApplied = "0";
  els.pmTitle.textContent = p.name;
  els.pmPrice.textContent = formatPrice(p.price);
  els.pmStorage.textContent = p.storage;
  els.pmRam.textContent = `${p.ram} RAM`;
  els.pmDesc.textContent = p.desc[state.lang] || p.desc.en;
  els.pmChip.textContent = p.chipset;
  els.pmDisplay.textContent = p.display;
  els.pmCamera.textContent = p.camera;
  els.pmBattery.textContent = p.battery;
  els.pmQtyVal.textContent = String(state.modalQty);
}

/* ==========================================================================
   User Registration & Account Persistence
   ========================================================================== */
function updateAuthUI() {
  if (state.user) {
    const shortName = state.user.name.split(" ")[0];
    els.authBtn.classList.add("is-signed-in");
    els.authBtnLabel.textContent = shortName;
    els.orderUserChip.textContent = `${t("signedInBadge")}: ${shortName}`;
    els.orderUserChip.hidden = false;
  } else {
    els.authBtn.classList.remove("is-signed-in");
    els.authBtnLabel.textContent = t("registerBtn");
    els.orderUserChip.hidden = true;
  }
}

function prefillOrderFormFromUser() {
  if (!state.user) return;
  if (!els.orderName.value.trim()) els.orderName.value = state.user.name || "";
  if (!els.orderPhone.value.trim()) els.orderPhone.value = state.user.phone || "";
  if (!els.orderAddress.value.trim()) els.orderAddress.value = state.user.address || "";
}

function renderAuthModalBody() {
  if (state.user && !state.isEditingProfile) {
    els.authModalTitle.textContent = t("accountModalTitle");
    els.authProfileView.hidden = false;
    els.authForm.hidden = true;
    els.profileAvatar.textContent = (state.user.name || "U").trim().charAt(0).toUpperCase();
    els.profileName.textContent = state.user.name;
    els.profilePhone.textContent = state.user.phone;
    els.profileEmail.textContent = state.user.email;
    els.profileAddress.textContent = state.user.address;
  } else {
    els.authModalTitle.textContent = state.user ? t("editProfileBtn") : t("authModalTitle");
    els.authProfileView.hidden = true;
    els.authForm.hidden = false;
    if (state.user) {
      els.regName.value = state.user.name || "";
      els.regPhone.value = state.user.phone || "";
      els.regEmail.value = state.user.email || "";
      els.regAddress.value = state.user.address || "";
      els.regPassword.value = state.user.password || "";
    }
    const submitBtn = els.authForm.querySelector('button[type="submit"]');
    submitBtn.textContent = state.user ? t("updateAccountBtn") : t("saveAccountBtn");
  }
}

function validatePhone(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const fields = [els.regName, els.regPhone, els.regEmail, els.regAddress, els.regPassword];
  fields.forEach((f) => f.classList.remove("is-invalid"));

  const name = els.regName.value.trim();
  const phone = els.regPhone.value.trim();
  const email = els.regEmail.value.trim();
  const address = els.regAddress.value.trim();
  const password = els.regPassword.value;

  let valid = true;
  if (name.length < 2) { els.regName.classList.add("is-invalid"); valid = false; }
  if (!validatePhone(phone)) { els.regPhone.classList.add("is-invalid"); valid = false; }
  if (!validateEmail(email)) { els.regEmail.classList.add("is-invalid"); valid = false; }
  if (address.length < 3) { els.regAddress.classList.add("is-invalid"); valid = false; }
  if (password.length < 6) { els.regPassword.classList.add("is-invalid"); valid = false; }

  if (!valid) {
    showToast(t("toastValidationErr"), "error");
    return;
  }

  state.user = { name, phone, email, address, password };
  saveJsonStorage(STORAGE_KEYS.USER, state.user);
  state.isEditingProfile = false;
  updateAuthUI();
  prefillOrderFormFromUser();
  renderAuthModalBody();
  showToast(t("toastAuthSaved", { name }), "success");
}

/* ==========================================================================
   Telegram Order Dispatch
   ========================================================================== */
function buildTelegramHtmlMessage(orderPayload) {
  const lines = [
    `<b>🛒 NEW TELESHOP ORDER #${escapeHtml(orderPayload.orderId)}</b>`,
    `<b>🌐 Language:</b> ${escapeHtml(orderPayload.lang.toUpperCase())}`,
    "",
    `<b>👤 Customer:</b> ${escapeHtml(orderPayload.customer.name)}`,
    `<b>📞 Phone:</b> ${escapeHtml(orderPayload.customer.phone)}`,
    `<b>📍 Address:</b> ${escapeHtml(orderPayload.customer.address)}`,
    `<b>💳 Payment:</b> ${escapeHtml(orderPayload.customer.paymentLabel)}`,
    orderPayload.customer.registeredEmail
      ? `<b>✅ Registered Account:</b> ${escapeHtml(orderPayload.customer.registeredEmail)}`
      : null,
    orderPayload.customer.note
      ? `<b>📝 Note:</b> ${escapeHtml(orderPayload.customer.note)}`
      : null,
    "",
    "<b>📱 Ordered Items:</b>"
  ].filter((line) => line !== null);

  orderPayload.items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. <b>${escapeHtml(item.name)}</b> (${escapeHtml(item.storage)}) — ${item.qty} × ${formatPrice(item.price)} = <b>${formatPrice(item.price * item.qty)}</b>`
    );
  });

  lines.push("");
  lines.push(`<b>💰 TOTAL: ${formatPrice(orderPayload.total)}</b>`);
  return lines.join("\n");
}

function hasDirectTelegramCredentials() {
  return (
    TELEGRAM_CONFIG.BOT_TOKEN &&
    TELEGRAM_CONFIG.BOT_TOKEN !== "YOUR_BOT_TOKEN" &&
    TELEGRAM_CONFIG.CHAT_ID &&
    TELEGRAM_CONFIG.CHAT_ID !== "YOUR_CHAT_ID"
  );
}

async function sendDirectToTelegram(orderPayload) {
  const url = `https://api.telegram.org/bot${encodeURIComponent(TELEGRAM_CONFIG.BOT_TOKEN)}/sendMessage`;
  const text = buildTelegramHtmlMessage(orderPayload);
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: TELEGRAM_CONFIG.CHAT_ID,
      text,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.description || `HTTP ${res.status}`);
  }
  return data;
}

async function dispatchOrder(orderPayload) {
  if (TELEGRAM_CONFIG.USE_VERCEL_API) {
    try {
      const res = await fetch(TELEGRAM_CONFIG.VERCEL_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });
      if (res.ok) {
        return await res.json();
      }
      // If serverless route is not present (e.g. static preview/local file) and direct keys exist, fall back cleanly.
      const errData = await res.json().catch(() => ({}));
      if ((res.status === 404 || res.status === 405 || res.status === 501) && hasDirectTelegramCredentials()) {
        return await sendDirectToTelegram(orderPayload);
      }
      if (errData && errData.code === "MISSING_CONFIG") {
        if (hasDirectTelegramCredentials()) {
          return await sendDirectToTelegram(orderPayload);
        }
        const cfgErr = new Error("MISSING_CONFIG");
        cfgErr.code = "MISSING_CONFIG";
        throw cfgErr;
      }
      throw new Error(errData.error || `HTTP ${res.status}`);
    } catch (err) {
      if (err.code === "MISSING_CONFIG") throw err;
      if (hasDirectTelegramCredentials() && err.name === "TypeError") {
        return await sendDirectToTelegram(orderPayload);
      }
      throw err;
    }
  }

  if (!hasDirectTelegramCredentials()) {
    const cfgErr = new Error("MISSING_CONFIG");
    cfgErr.code = "MISSING_CONFIG";
    throw cfgErr;
  }
  return await sendDirectToTelegram(orderPayload);
}

async function handleOrderSubmit(e) {
  e.preventDefault();
  if (state.cart.length === 0) {
    showToast(t("toastCartEmptyErr"), "error");
    return;
  }

  [els.orderName, els.orderPhone, els.orderAddress].forEach((f) => f.classList.remove("is-invalid"));

  const name = els.orderName.value.trim();
  const phone = els.orderPhone.value.trim();
  const address = els.orderAddress.value.trim();
  const payment = els.orderPayment.value;
  const paymentLabel = els.orderPayment.options[els.orderPayment.selectedIndex]?.textContent || payment;
  const note = els.orderNote.value.trim();

  let valid = true;
  if (name.length < 2) { els.orderName.classList.add("is-invalid"); valid = false; }
  if (!validatePhone(phone)) { els.orderPhone.classList.add("is-invalid"); valid = false; }
  if (address.length < 3) { els.orderAddress.classList.add("is-invalid"); valid = false; }

  if (!valid) {
    showToast(t("toastValidationErr"), "error");
    return;
  }

  const items = state.cart
    .map((ci) => {
      const p = productMap.get(ci.id);
      if (!p) return null;
      return { id: p.id, name: p.name, storage: p.storage, price: p.price, qty: ci.qty };
    })
    .filter(Boolean);

  const { total } = getCartTotals();
  const orderId = `TS-${Date.now().toString().slice(-6)}`;

  const orderPayload = {
    orderId,
    lang: state.lang,
    customer: {
      name,
      phone,
      address,
      payment,
      paymentLabel,
      note,
      registeredEmail: state.user ? state.user.email : null
    },
    items,
    total
  };

  els.submitOrderBtn.disabled = true;
  els.submitOrderText.textContent = t("sendingOrderBtn");

  try {
    await dispatchOrder(orderPayload);
    state.orders.unshift({
      id: orderId,
      date: new Date().toLocaleString(),
      items,
      total,
      status: "Telegram ✓"
    });
    saveJsonStorage(STORAGE_KEYS.ORDERS, state.orders.slice(0, 30));
    clearCart(false);
    els.orderNote.value = "";
    renderOrdersHistory();
    switchDrawerTab("history");
    showToast(t("toastOrderSuccess", { id: orderId }), "success");
  } catch (err) {
    if (err.code === "MISSING_CONFIG" || (!hasDirectTelegramCredentials() && !TELEGRAM_CONFIG.USE_VERCEL_API)) {
      showToast(t("toastOrderNoConfig"), "error");
    } else {
      showToast(t("toastOrderError", { err: err.message }), "error");
    }
  } finally {
    els.submitOrderBtn.disabled = false;
    els.submitOrderText.textContent = t("sendOrderBtn");
  }
}

/* ==========================================================================
   Event Listeners & Initialization
   ========================================================================== */
function bindEvents() {
  // Language & Theme
  els.langSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark", true);
  });

  // Mobile Menu
  els.mobileMenuBtn.addEventListener("click", () => {
    const isHidden = els.mobileNav.hidden;
    els.mobileNav.hidden = !isHidden;
    els.mobileMenuBtn.setAttribute("aria-expanded", String(isHidden));
  });

  els.mobileNav.addEventListener("click", (e) => {
    const target = e.target.closest("a, button");
    if (!target) return;
    els.mobileNav.hidden = true;
    els.mobileMenuBtn.setAttribute("aria-expanded", "false");
  });

  // Navbar / Hero / Footer Action Buttons
  els.cartBtn.addEventListener("click", () => openCartDrawer("cart"));
  document.getElementById("nav-orders-btn").addEventListener("click", () => openCartDrawer("history"));
  document.getElementById("mobile-orders-btn").addEventListener("click", () => openCartDrawer("history"));
  document.getElementById("footer-cart-btn").addEventListener("click", () => openCartDrawer("cart"));

  els.authBtn.addEventListener("click", openAuthModal);
  document.getElementById("nav-register-btn").addEventListener("click", openAuthModal);
  document.getElementById("mobile-register-btn").addEventListener("click", openAuthModal);
  document.getElementById("hero-register-btn").addEventListener("click", openAuthModal);
  document.getElementById("footer-auth-btn").addEventListener("click", openAuthModal);

  // Drawer & Modal Closing
  els.backdrop.addEventListener("click", closeAllOverlays);
  els.closeCartBtn.addEventListener("click", closeAllOverlays);
  els.closeAuthBtn.addEventListener("click", closeAllOverlays);
  els.closeProductBtn.addEventListener("click", closeAllOverlays);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // Drawer Tabs
  els.tabCartBtn.addEventListener("click", () => switchDrawerTab("cart"));
  els.tabHistoryBtn.addEventListener("click", () => switchDrawerTab("history"));

  // Search, Filter, Sort
  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  els.clearSearch.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    renderProducts();
    els.searchInput.focus();
  });

  els.badgeFilter.addEventListener("change", (e) => {
    state.badge = e.target.value;
    renderProducts();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.brand = "all";
    state.badge = "all";
    state.sort = "featured";
    state.search = "";
    els.searchInput.value = "";
    els.badgeFilter.value = "all";
    els.sortSelect.value = "featured";
    renderBrandPills();
    renderProducts();
  });

  // Brand Pills Delegation
  els.brandsBar.addEventListener("click", (e) => {
    const pill = e.target.closest(".brand-pill");
    if (!pill) return;
    state.brand = pill.dataset.brand || "all";
    renderBrandPills();
    renderProducts();
  });

  // Product Grid Delegation
  els.productGrid.addEventListener("click", (e) => {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const { action, id } = actionEl.dataset;
    if (!id) return;

    if (action === "open-modal") {
      openProductModal(id);
    } else if (action === "card-inc") {
      state.cardQty[id] = (state.cardQty[id] || 1) + 1;
      const qtySpan = document.getElementById(`card-qty-${id}`);
      if (qtySpan) qtySpan.textContent = String(state.cardQty[id]);
    } else if (action === "card-dec") {
      state.cardQty[id] = Math.max(1, (state.cardQty[id] || 1) - 1);
      const qtySpan = document.getElementById(`card-qty-${id}`);
      if (qtySpan) qtySpan.textContent = String(state.cardQty[id]);
    } else if (action === "add-cart") {
      addToCart(id, state.cardQty[id] || 1);
    } else if (action === "quick-order") {
      addToCart(id, state.cardQty[id] || 1);
      openCartDrawer("cart");
    }
  });

  // Cart Items Delegation
  els.cartItemsContainer.addEventListener("click", (e) => {
    const actionEl = e.target.closest("[data-action]");
    if (!actionEl) return;
    const { action, id } = actionEl.dataset;
    if (!id) return;

    if (action === "cart-inc") updateCartItemQty(id, 1);
    else if (action === "cart-dec") updateCartItemQty(id, -1);
    else if (action === "cart-remove") removeCartItem(id);
  });

  els.clearCartBtn.addEventListener("click", () => clearCart(true));
  els.orderForm.addEventListener("submit", handleOrderSubmit);

  // Auth Modal Actions
  els.authForm.addEventListener("submit", handleAuthSubmit);
  els.editProfileBtn.addEventListener("click", () => {
    state.isEditingProfile = true;
    renderAuthModalBody();
  });
  els.logoutBtn.addEventListener("click", () => {
    state.user = null;
    try { localStorage.removeItem(STORAGE_KEYS.USER); } catch (e) {}
    state.isEditingProfile = false;
    updateAuthUI();
    renderAuthModalBody();
    showToast(t("toastLoggedOut"), "info");
  });

  // Product Modal Actions
  els.pmQtyInc.addEventListener("click", () => {
    state.modalQty += 1;
    els.pmQtyVal.textContent = String(state.modalQty);
  });
  els.pmQtyDec.addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    els.pmQtyVal.textContent = String(state.modalQty);
  });
  els.pmAddBtn.addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    addToCart(state.activeModalProduct.id, state.modalQty);
    closeAllOverlays();
  });
  els.pmBuyNowBtn.addEventListener("click", () => {
    if (!state.activeModalProduct) return;
    addToCart(state.activeModalProduct.id, state.modalQty);
    openCartDrawer("cart");
  });
}

function init() {
  els.footerYear.textContent = String(new Date().getFullYear());
  if (els.statModels && typeof PRODUCTS !== "undefined") {
    els.statModels.textContent = `${PRODUCTS.length}+`;
  }
  applyTheme(state.theme, false);
  bindEvents();
  applyLanguage(state.lang);
}

document.addEventListener("DOMContentLoaded", init);
