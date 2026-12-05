G & G Businesses Solutions

Project files
- index.html: landing page
- shop.html: product catalogue with category filters, search and sorting
- product.html: individual product page (product.html?id=3)
- css/styles.css: all shared styles
- js/products.js: product catalogue and reusable product helpers
- js/cart.js: shared cart and drawer behaviour
- js/home.js: landing page rendering
- js/shop.js: shop filtering/search/sorting
- js/product.js: individual product page logic
- images/: add your product photos here and set each product's image property in js/products.js

HOW TO RUN
1. Open this folder in Visual Studio Code.
2. Install/use Live Server (recommended).
3. Right-click index.html and choose Open with Live Server.
4. Use the Shop link to browse, filter, search and sort products.

NOTES
- The checkout button is a demonstration only; it does not process real payments.
- Product images are optional. Coloured placeholders appear until image paths are added.
- The fifth extra challenge product (Desk Organizer, Office category) has been added.
- Free shipping progress is shown in the cart for orders below $75.
- Sale prices are supported by adding salePrice to a product object in js/products.js.
- Individual product pages use URLSearchParams to read the product id.
