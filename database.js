const DB_KEYS = {
  ACCOUNTS: 'kings_social_accounts_v1',
  SERVICES: 'kings_social_services_v1',
  ORDERS: 'kings_social_orders_v1',
  USER: 'kings_social_user_v1',
  CHECKOUT_ITEM: 'kings_social_checkout_item_v1',
  CART: 'kings_social_cart_v1'
};

const defaultAccounts = [
  {
    id: 'ACC-101',
    platform: 'WhatsApp',
    title: 'USA (+1) Aged WhatsApp Business Number (2021)',
    oldPrice: 24000,
    price: 18500,
    specs: 'Clean SMS • 2FA Ready • Instant Transfer'
  },
  {
    id: 'ACC-102',
    platform: 'Facebook',
    title: 'Aged 2018 Facebook Profile + Marketplace Ready',
    oldPrice: 40000,
    price: 32000,
    specs: '2.4K Friends • Warmed ID • Ads Eligible'
  },
  {
    id: 'ACC-103',
    platform: 'TikTok',
    title: '48.5K Followers UK TikTok Account (Monetizable)',
    oldPrice: 175000,
    price: 145000,
    specs: 'Organic Reach • OG Email Included'
  },
  {
    id: 'ACC-104',
    platform: 'Twitter',
    title: '2016 Aged Twitter / X Account (14.2K Followers)',
    oldPrice: 105000,
    price: 85000,
    specs: 'Clean History • Full Email & 2FA Backup'
  },
  {
    id: 'ACC-105',
    platform: 'Instagram',
    title: '31K Followers Lifestyle Instagram Page (2020)',
    oldPrice: 120000,
    price: 98000,
    specs: 'Active Insights • Original Gmail Included'
  }
];

const defaultServices = [
  {
    id: 'SRV-201',
    platform: 'WhatsApp',
    title: 'WhatsApp Business Setup & Broadcast Funnel',
    price: 15000,
    delivery: '24 Hours',
    description: 'Catalog setup, auto-replies, label system, and customer onboarding flow.'
  },
  {
    id: 'SRV-202',
    platform: 'TikTok',
    title: 'TikTok Viral Hook & Page Optimization Pack',
    price: 25000,
    delivery: '48 Hours',
    description: 'Bio optimization, niche content calendar, and 5 ready-to-post video scripts.'
  },
  {
    id: 'SRV-203',
    platform: 'Facebook',
    title: 'Facebook Page & Ad Account Health Audit',
    price: 20000,
    delivery: '24 Hours',
    description: 'Account quality review, policy check, and clean campaign structure setup.'
  },
  {
    id: 'SRV-204',
    platform: 'Twitter',
    title: 'X (Twitter) Profile Revamp & Growth Blueprint',
    price: 18000,
    delivery: '24 Hours',
    description: 'Header/bio branding, pinned thread setup, and 30-day posting routine.'
  }
];

function initDatabase() {
  if (!localStorage.getItem(DB_KEYS.ACCOUNTS)) {
    localStorage.setItem(DB_KEYS.ACCOUNTS, JSON.stringify(defaultAccounts));
  }
  if (!localStorage.getItem(DB_KEYS.SERVICES)) {
    localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(defaultServices));
  }
  if (!localStorage.getItem(DB_KEYS.ORDERS)) {
    localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.CART)) {
    localStorage.setItem(DB_KEYS.CART, JSON.stringify([]));
  }
}

function getAccounts() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.ACCOUNTS));
}

function saveAccounts(list) {
  localStorage.setItem(DB_KEYS.ACCOUNTS, JSON.stringify(list));
}

function getServices() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.SERVICES));
}

function saveServices(list) {
  localStorage.setItem(DB_KEYS.SERVICES, JSON.stringify(list));
}

function getOrders() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.ORDERS));
}

function addOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(DB_KEYS.ORDERS, JSON.stringify(orders));
}

function getCart() {
  initDatabase();
  return JSON.parse(localStorage.getItem(DB_KEYS.CART));
}

function saveCart(cart) {
  localStorage.setItem(DB_KEYS.CART, JSON.stringify(cart));
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      type: item.type || 'Item',
      platform: item.platform || 'General',
      title: item.title,
      price: Number(item.price),
      qty: 1
    });
  }
  saveCart(cart);
}

function updateCartQty(id, delta) {
  const cart = getCart()
    .map((item) => {
      if (item.id === id) {
        return { ...item, qty: item.qty + delta };
      }
      return item;
    })
    .filter((item) => item.qty > 0);
  saveCart(cart);
}

function removeFromCart(id) {
  const cart = getCart().filter((item) => item.id !== id);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + Number(item.qty), 0);
}

function setCheckoutItem(item) {
  localStorage.setItem(DB_KEYS.CHECKOUT_ITEM, JSON.stringify(item));
}

function getCheckoutItem() {
  const raw = localStorage.getItem(DB_KEYS.CHECKOUT_ITEM);
  return raw ? JSON.parse(raw) : null;
}

function clearCheckoutItem() {
  localStorage.removeItem(DB_KEYS.CHECKOUT_ITEM);
}

function setCurrentUser(user) {
  localStorage.setItem(DB_KEYS.USER, JSON.stringify(user));
}

function getCurrentUser() {
  const raw = localStorage.getItem(DB_KEYS.USER);
  return raw ? JSON.parse(raw) : { name: 'Guest Buyer', email: 'buyer@example.com', role: 'Buyer' };
}

initDatabase();