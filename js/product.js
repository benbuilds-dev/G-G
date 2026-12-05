document.addEventListener("DOMContentLoaded", () => {
  const target = document.getElementById("product-detail");
  const params = new URLSearchParams(location.search);
  const id = Number(params.get("id"));
  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    target.innerHTML = `<p class="no-results">We couldn't find that product. <a href="shop.html">Return to the shop</a>.</p>`;
    return;
  }

  document.title = `${product.name} — G & G Businesses Solutions`;
  target.innerHTML = `
    <a class="back-link" href="shop.html">← Back to the collection</a>
    <article class="product-detail">
      <div class="product-detail-media">${productMedia(product)}</div>
      <div class="product-detail-info">
        <p class="card-cat">${product.category}</p>
        <h1>${product.name}</h1>
        <p class="lead">${product.description}</p>
        ${productPriceMarkup(product)}
        <button class="btn" data-add="${product.id}">Add to cart</button>
      </div>
    </article>`;
});
