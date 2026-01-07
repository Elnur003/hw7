const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');
const favoriteFilterBtn = document.querySelector('.favorite-filter');
const row = document.querySelector('.row');
const loader = document.querySelector('.loader');
const empty = document.querySelector('.empty');

const FAVORITES_KEY = 'favoriteIds';
let allProducts = [];

const getFavorites = () => {
  return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
};

const setFavorites = (ids) => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
};

const renderProducts = (products) => {
  row.innerHTML = '';

  if (products.length === 0) {
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  const favoriteIds = getFavorites();

  products.forEach((product) => {
    const isFavorite = favoriteIds.includes(product.id);

    const div = document.createElement('div');
    div.className = 'col-4';
    div.innerHTML = `
      <div class="card ${isFavorite ? 'favorite' : ''}">
        <button class="favorite-btn" data-id="${product.id}">
          ${isFavorite ? '❤️' : '🤍'}
        </button>

        <img src="${product.image}" alt="${product.title}">
        <h4>${product.title}</h4>
        <p>${product.description}</p>
        <b>${product.price}</b>
        <a href="./pages/detail/detail.html?id=${product.id}">Подробнее</a>
      </div>
    `;
    row.appendChild(div);
  });
};

const loadProducts = async () => {
  try {
    loader.style.display = 'block';
    empty.style.display = 'none';

    const res = await fetch('http://localhost:8000/products');
    allProducts = await res.json();

    renderProducts(allProducts);
  } catch (err) {
    console.error(err);
  } finally {
    loader.style.display = 'none';
  }
};

loadProducts();

searchBtn.addEventListener('click', () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allProducts.filter(product =>
    product.title.toLowerCase().includes(value)
  );

  renderProducts(filtered);
});

searchInput.addEventListener('input', () => {
  if (searchInput.value === '') {
    renderProducts(allProducts);
  }
});

row.addEventListener('click', (e) => {
  if (!e.target.classList.contains('favorite-btn')) return;

  const id = Number(e.target.dataset.id);
  let favoriteIds = getFavorites();

  if (favoriteIds.includes(id)) {
    favoriteIds = favoriteIds.filter(favId => favId !== id);
  } else {
    favoriteIds.push(id);
  }

  setFavorites(favoriteIds);
  renderProducts(allProducts);
});

favoriteFilterBtn.addEventListener('click', () => {
  const favoriteIds = getFavorites();

  const favorites = allProducts.filter(product =>
    favoriteIds.includes(product.id)
  );

  renderProducts(favorites);
});
