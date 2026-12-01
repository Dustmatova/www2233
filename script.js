const products = [
    {
        id: 1,
        title: "Беспроводные наушники",
        desc: "Кейс в комплекте, микрофон",
        price: "2500 Р",
        icon: "🎧"
    },
    {
        id: 2,
        title: "Смартфон Pro",
        desc: "Экран 6.7 дюймов, 256 ГБ памяти",
        price: "65000 Р",
        icon: "📱"
    },
    {
        id: 3,
        title: "Умный Телевизор 4K",
        desc: "Диагональ 55, Smart TV, HDR",
        price: "42000 Р",
        icon: "📺"
    },
    {
        id: 4,
        title: "Игровой Ноутбук",
        desc: "Intel Core i7, RTX 4060, 16GB RAM",
        price: "95000 Р",
        icon: "💻"
    }
];

let favoriteIds = [];

const catalogContainer = document.getElementById('catalog-container');
const favFilterCheckbox = document.getElementById('fav-filter');
const emptyMessage = document.getElementById('empty-message');

function renderCatalog() {
    catalogContainer.innerHTML = "";
    
    const isFilterActive = favFilterCheckbox.checked;
    
    const visibleProducts = products.filter(product => {
        if (isFilterActive) {
            return favoriteIds.includes(product.id);
        }
        return true;
    });

    if (visibleProducts.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    visibleProducts.forEach(product => {
        const isFav = favoriteIds.includes(product.id);
        
        const card = document.createElement('div');
        card.className = `product-card ${isFav ? 'is-favorite' : ''}`;
        
        card.innerHTML = `
            <div class="product-img">${product.icon}</div>
            <div class="product-title">${product.title}</div>
            <div class="product-desc">${product.desc}</div>
            <div class="product-price">${product.price}</div>
            <div class="buttons-group">
                <div class="btn-row">
                    <button class="btn-buy">Купить</button>
                    <button class="btn-more">Подробнее</button>
                </div>
                <button class="btn-fav" onclick="toggleFavorite(${product.id})">
                    ${isFav ? 'В избранном' : 'В избранное'}
                </button>
            </div>
        `;
        
        catalogContainer.appendChild(card);
    });
}

window.toggleFavorite = function(productId) {
    if (favoriteIds.includes(productId)) {
        favoriteIds = favoriteIds.filter(id => id !== productId);
    } else {
        favoriteIds.push(productId);
    }
    renderCatalog();
};

favFilterCheckbox.addEventListener('change', () => {
    renderCatalog();
});

renderCatalog();
