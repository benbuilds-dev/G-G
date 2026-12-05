const PRODUCTS = [
  { id: 1, name: "Android Smartphone", category: "Smartphones", price: 2200, salePrice: 1850, hue: 215, featured: true, description: "Example Android phone listing. Ask the business for available brands, models and storage options.", image: "images/Android Smartphone.jpeg" },
  { id: 2, name: "iPhone", category: "Smartphones", price: 4200, hue: 225, featured: true, description: "Example iPhone listing. Confirm the exact model, condition, storage and availability before ordering.", image: "images/iPhone.jpeg" },
  { id: 3, name: "Budget Smartphone", category: "Smartphones", price: 1250, hue: 200, featured: true, description: "An example entry-level smartphone listing. Contact the shop for current options and specifications.", image: "images/Budget Smartphone.jpeg" },
  { id: 4, name: "Premium Smartphone", category: "Smartphones", price: 5600, hue: 235, featured: false, description: "Example premium phone listing. Ask about available models, memory sizes and warranty terms.", image: "images/Premium smartphone.jpeg" },
  { id: 5, name: "Wireless Earbuds", category: "Audio", price: 280, salePrice: 180, hue: 190, featured: true, description: "Example wireless audio accessory. Confirm compatible models and available brands.", image: "images/Wireless Earbuds.jpeg" },
  { id: 6, name: "Bluetooth Headphones", category: "Audio", price: 420, hue: 205, featured: false, description: "Example over-ear headphones listing. Contact the business for current stock and specifications.", image: "images/Bluetooth Headphones.jpeg" },
  { id: 7, name: "Portable Bluetooth Speaker", category: "Audio", price: 350, hue: 180, featured: false, description: "Example portable speaker listing. Confirm size, battery life and available models.", image: "images/Bluetooth Speaker.jpeg" },
  { id: 8, name: "Fast USB Charger", category: "Chargers & Cables", price: 120, hue: 45, featured: true, description: "Example charging accessory. Check connector type and device compatibility before purchase.", image: "images/USB Charger.jpeg" },
  { id: 9, name: "USB-C Cable", category: "Chargers & Cables", price: 45, hue: 35, featured: false, description: "Example USB-C cable listing. Ask about cable length and supported charging speed.", image: "images/USB-C Cable.jpeg" },
  { id: 10, name: "Power Bank", category: "Power & Protection", price: 300, hue: 25, featured: false, description: "Example portable power bank. Confirm capacity, ports and availability with the shop.", image: "images/Power Bank.jpeg" },
  { id: 11, name: "Phone Case", category: "Power & Protection", price: 80, hue: 330, featured: false, description: "Example protective phone case. Ask for a case that fits your exact phone model.", image: "images/Phone Case.jpeg" },
  { id: 12, name: "Screen Protector", category: "Power & Protection", price: 50, hue: 260, featured: false, description: "Example screen protection accessory. Confirm compatibility with your phone model.", image: "images/Screen Protector.jpeg" },
  { id: 13, name: "Phone Holder", category: "Accessories", price: 95, hue: 120, featured: false, description: "Example phone holder for everyday use. Contact the shop for available styles.", image: "images/Phone Holder.jpeg" },
  { id: 14, name: "Memory Card", category: "Accessories", price: 110, hue: 90, featured: false, description: "Example storage accessory. Confirm capacity and device compatibility before purchase.", image: "images/Memory Card.jpeg" },
  { id: 15, name: "Smartwatch", category: "Wearables", price: 650, hue: 300, featured: false, description: "Example wearable device listing. Ask the business about available models and phone compatibility.", image: "images/Smartwatch.jpeg" }
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "GH₵" + Number(n).toLocaleString("en-GH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getProductPrice(p) {
  return p.salePrice || p.price;
}

function currentPrice(product) {
  return product.salePrice && product.salePrice < product.price ? product.salePrice : product.price;
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false">
      <div class="placeholder" style="--h:${p.hue}" aria-hidden="true" hidden>${p.name.charAt(0)}</div>`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productPriceMarkup(p) {
  if (p.salePrice && p.salePrice < p.price) {
    return `<span class="price"><del>${formatPrice(p.price)}</del> <strong class="sale-price">${formatPrice(p.salePrice)}</strong></span>`;
  }
  return `<span class="price">
    ${p.salePrice
      ? `<strong>${formatPrice(p.salePrice)}</strong>
           <del>${formatPrice(p.price)}</del>`
      : formatPrice(p.price)}
</span>`;
}

function productCard(p) {
  return `
    <article class="card">
      <a class="card-media" href="product.html?id=${p.id}" aria-label="View ${p.name}">${productMedia(p)}</a>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          ${productPriceMarkup(p)}
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
