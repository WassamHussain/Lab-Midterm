async function getProducts() {
  const response = await fetch('/products.json');
  if (!response.ok) {
    throw new Error('Could not load products.json');
  }
  return response.json();
}

function productCard(product) {
  return `
    <div class="col-12 col-sm-6 col-lg-3">
      <article class="product-card h-100">
        <a href="/product?id=${product.id}"><img src="${product.image}" alt="${product.name}" class="product-img"></a>
        <h3 class="product-name"><a href="/product?id=${product.id}">${product.name}</a></h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <p class="product-rating"><span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${product.rating} (${product.reviews})</p>
        <button type="button" class="btn btn-outline-light w-100 add-btn" data-id="${product.id}">Add to Cart</button>
      </article>
    </div>`;
}

async function loadHome() {
  const grid = document.getElementById('product-grid');
  try {
    const products = await getProducts();
    grid.innerHTML = products.map(productCard).join('');

    grid.addEventListener('click', (event) => {
      const button = event.target.closest('.add-btn');
      if (!button) return;
      const product = products.find(p => p.id === Number(button.dataset.id));
      addToCart(product);
      button.textContent = 'Added ✓';
      setTimeout(() => { button.textContent = 'Add to Cart'; }, 1000);
    });
  } catch (error) {
    grid.innerHTML = '<p class="text-center">Sorry, the products could not be loaded.</p>';
  }
}

async function loadProduct() {
  const box = document.getElementById('product-detail');
  const id = Number(new URLSearchParams(window.location.search).get('id'));
  try {
    const products = await getProducts();
    const product = products.find(p => p.id === id);
    if (!product) {
      box.innerHTML = '<p>Product not found. <a href="/">Back to coffee</a></p>';
      return;
    }

    document.title = `${product.name} | Dead Bean Coffee Co`;
    box.innerHTML = `
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="/">Coffee</a></li>
          <li class="breadcrumb-item active" aria-current="page">${product.name}</li>
        </ol>
      </nav>
      <div class="row g-4 g-lg-5">
        <div class="col-12 col-md-6">
          <img src="${product.image}" alt="${product.name}" class="detail-img">
        </div>
        <div class="col-12 col-md-6">
          <h1 class="detail-name">${product.name}</h1>
          <p class="detail-price">$${product.price.toFixed(2)}</p>
          <p class="product-rating"><span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> ${product.rating} (${product.reviews})</p>
          <p class="detail-desc">${product.description}</p>
          <div class="d-flex flex-wrap gap-3 align-items-end">
            <div>
              <label for="qty" class="form-label">Quantity</label>
              <input type="number" id="qty" class="form-control qty-input" value="1" min="1" max="10">
            </div>
            <button type="button" id="add-btn" class="btn btn-dw btn-lg flex-grow-1 flex-sm-grow-0">Add to Cart</button>
          </div>
        </div>
      </div>`;

    document.getElementById('add-btn').addEventListener('click', () => {
      const qtyInput = document.getElementById('qty');
      const qty = Math.min(10, Math.max(1, Number(qtyInput.value) || 1));
      qtyInput.value = qty;
      addToCart(product, qty);
      const button = document.getElementById('add-btn');
      button.textContent = 'Added ✓';
      setTimeout(() => { button.textContent = 'Add to Cart'; }, 1000);
    });
  } catch (error) {
    box.innerHTML = '<p>Sorry, the product could not be loaded.</p>';
  }
}

if (document.getElementById('product-grid')) loadHome();
if (document.getElementById('product-detail')) loadProduct();
