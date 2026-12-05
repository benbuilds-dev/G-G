const CART_KEY = "gg-businesses-solutions-cart";

const Cart = {
  items() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch { return {}; }
  },
  save(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    renderCart();
  },
  add(id) {
    const items = this.items();
    items[id] = (items[id] || 0) + 1;
    this.save(items);
  },
  setQty(id, qty) {
    const items = this.items();
    if (qty <= 0) delete items[id];
    else items[id] = qty;
    this.save(items);
  },
  count() {
    return Object.values(this.items()).reduce((a, b) => a + b, 0);
  }
};

function cartEntries() {
  return Object.entries(Cart.items())
    .map(([id, qty]) => ({ product: PRODUCTS.find(p => p.id === Number(id)), qty }))
    .filter(entry => entry.product);
}

function cartSubtotal() {
  return cartEntries().reduce((sum, entry) => sum + currentPrice(entry.product) * entry.qty, 0);
}

function renderCart() {
  document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = Cart.count());

  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  if (!list || !totalEl) return;

  const entries = cartEntries();
  const total = entries.reduce(
    (sum, e) => sum + getProductPrice(e.product) * e.qty, 0
  )

  const shippingLimit = 75;
  const remaining = Math.max(0, shippingLimit - total);

  const shippingMessage = document.getElementById("shipping-message");
  const shippingFill = document.getElementById("shipping-fill");

  if (shippingMessage && shippingFill) {
    if (total >= shippingLimit) {
      shippingMessage.textContent = "You've unlocked free shipping!";
    } else {
      shippingMessage.textContent =
        `You're ${formatPrice(remaining)} away from free shipping!`;
    }

    shippingFill.style.width =
      Math.min(100, (total / shippingLimit) * 100) + "%";
  };

  if (!entries.length) {
    list.innerHTML = `<li class="cart-empty">Your cart is empty.</li>`;
  } else {
    list.innerHTML = entries.map(({ product: p, qty }) => `
      <li class="cart-item">
        <div class="cart-thumb">${productMedia(p)}</div>
        <div class="cart-info"><strong>${p.name}</strong><span>${formatPrice(getProductPrice(p))}</span></div>
        <div class="qty">
          <button aria-label="Decrease ${p.name}" data-qty="${p.id}" data-delta="-1">−</button>
          <span>${qty}</span>
          <button aria-label="Increase ${p.name}" data-qty="${p.id}" data-delta="1">+</button>
        </div>
      </li>`).join("");
  }

  totalEl.textContent = formatPrice(total);


}

function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 1800);
}

function openCart(open) {
  const cart = document.getElementById("cart");
  if (!cart) return;
  document.body.classList.toggle("cart-open", open);
  cart.setAttribute("aria-hidden", String(!open));
}

document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = PRODUCTS.find(product => product.id === Number(add.dataset.add));
    if (p) {
      Cart.add(p.id);
      toast(`${p.name} added to cart`);
    }
    return;
  }

  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const id = Number(qtyBtn.dataset.qty);
    const current = Cart.items()[id] || 0;
    Cart.setQty(id, current + Number(qtyBtn.dataset.delta));
    return;
  }

  if (e.target.closest("[data-cart-open]")) openCart(true);
  if (e.target.closest("[data-cart-close]")) openCart(false);

  if (e.target.closest("[data-checkout]")) {
    if (Cart.count() === 0) return toast("Your cart is empty");

    const lines = cartEntries().map(({ product, qty }) => `${qty} x ${product.name} — ${formatPrice(currentPrice(product))}`).join("\n");
    const message = `Hello G & G Businesses Solutions, I would like to enquire about these items:\n${lines}\nEstimated demo total: ${formatPrice(cartSubtotal())}\nPlease confirm actual availability and prices.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    toast("Your WhatsApp enquiry is ready. Confirm stock and prices with the shop.");
  }

  const menuButton = e.target.closest(".nav-toggle");
  if (menuButton) {
    const links = document.querySelector(".nav-links");
    const isOpen = links.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") openCart(false);
});

window.addEventListener("storage", e => {
  if (e.key === CART_KEY) renderCart();
});

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
