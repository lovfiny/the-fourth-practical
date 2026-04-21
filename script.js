let cart = [];

const saveCartToLocalStorage = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
};

const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
};

const updateCart = () => {
    const cartList = document.getElementById('cartList');
    const cartTotalElem = document.getElementById('cartTotal');
    cartList.innerHTML = '';
    if (cart.length === 0) {
        cartList.innerHTML = '<li>Корзина пуста</li>';
        cartTotalElem.textContent = 'Итого: 0 руб.';
        saveCartToLocalStorage();
        return;
    }
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">${item.price} руб.</span>
            <button class="remove-item" data-index="${index}">Удалить</button>
        `;
        cartList.appendChild(li);
    });
    cartTotalElem.textContent = `Итого: ${total} руб.`;
    saveCartToLocalStorage();

    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.index);
            cart.splice(idx, 1);
            updateCart();
        });
    });
};

const addToCart = (product) => {
    cart.push(product);
    updateCart();
    alert(`Товар "${product.name}" добавлен в корзину`);
};

const clearCart = () => {
    if (cart.length === 0) {
        alert('Корзина уже пуста');
        return;
    }
    cart = [];
    updateCart();
    alert('Корзина очищена');
};

const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста. Добавьте товары для оплаты.');
    } else {
        alert('Покупка прошла успешно!');
        cart = [];
        updateCart();
    }
};

const filterProducts = () => {
    const filterName = document.getElementById('filterName').value.toLowerCase();
    const filterCategory = document.getElementById('filterCategory').value;
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category;
        const nameMatch = name.includes(filterName);
        const categoryMatch = (filterCategory === 'all') || (category === filterCategory);
        product.style.display = (nameMatch && categoryMatch) ? 'block' : 'none';
    });
};

const resetFilter = () => {
    document.getElementById('filterName').value = '';
    document.getElementById('filterCategory').value = 'all';
    filterProducts();
};

document.addEventListener('DOMContentLoaded', () => {
    loadCartFromLocalStorage();

    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.product-card');
            addToCart({ name: card.dataset.name, price: Number(card.dataset.price) });
        });
    });

    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);

    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

    const filterNameInput = document.getElementById('filterName');
    const filterCategorySelect = document.getElementById('filterCategory');
    const resetFilterBtn = document.getElementById('resetFilter');
    if (filterNameInput) filterNameInput.addEventListener('input', filterProducts);
    if (filterCategorySelect) filterCategorySelect.addEventListener('change', filterProducts);
    if (resetFilterBtn) resetFilterBtn.addEventListener('click', resetFilter);
});