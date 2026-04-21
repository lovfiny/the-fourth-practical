// Массив для хранения корзины
let cart = [];

// Функция для обновления отображения корзины
const updateCart = () => {
    const cartList = document.getElementById('cartList');
    const cartTotalElem = document.getElementById('cartTotal');
    
    // Очищаем список корзины
    cartList.innerHTML = '';
    
    // Если корзина пуста
    if (cart.length === 0) {
        cartList.innerHTML = '<li>Корзина пуста</li>';
        cartTotalElem.textContent = 'Итого: 0 руб.';
        return;
    }
    
    // Перебираем товары и добавляем их в список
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
    
    // Обновляем итоговую сумму
    cartTotalElem.textContent = `Итого: ${total} руб.`;
    
    // Навешиваем обработчики на кнопки удаления (стрелочная функция внутри)
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = Number(btn.dataset.index);
            cart.splice(idx, 1);
            updateCart();
        });
    });
};

// Функция добавления товара в корзину
const addToCart = (product) => {
    cart.push(product);
    updateCart();
    alert(`Товар "${product.name}" добавлен в корзину`);
};

// Функция очистки корзины
const clearCart = () => {
    if (cart.length === 0) {
        alert('Корзина уже пуста');
        return;
    }
    cart = [];
    updateCart();
    alert('Корзина очищена');
};

// Функция оплаты
const checkout = () => {
    if (cart.length === 0) {
        alert('Корзина пуста. Добавьте товары для оплаты.');
    } else {
        alert('Покупка прошла успешно!');
        cart = [];
        updateCart();
    }
};

// Функция фильтрации товаров
const filterProducts = () => {
    const filterName = document.getElementById('filterName').value.toLowerCase();
    const filterCategory = document.getElementById('filterCategory').value;
    const products = document.querySelectorAll('.product-card');
    
    products.forEach(product => {
        const name = product.dataset.name.toLowerCase();
        const category = product.dataset.category;
        let nameMatch = name.includes(filterName);
        let categoryMatch = (filterCategory === 'all') || (category === filterCategory);
        
        if (nameMatch && categoryMatch) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
};

// Сброс фильтра
const resetFilter = () => {
    document.getElementById('filterName').value = '';
    document.getElementById('filterCategory').value = 'all';
    filterProducts();
};

// Инициализация страницы после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    // Находим все кнопки "Добавить в корзину"
    const addButtons = document.querySelectorAll('.add-to-cart');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = btn.closest('.product-card');
            const name = card.dataset.name;
            const price = Number(card.dataset.price);
            addToCart({ name, price });
        });
    });
    
    // Кнопка оплаты
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.addEventListener('click', checkout);
    
    // Кнопка очистки корзины
    const clearCartBtn = document.getElementById('clearCartBtn');
    clearCartBtn.addEventListener('click', clearCart);
    
    // Фильтры
    const filterNameInput = document.getElementById('filterName');
    const filterCategorySelect = document.getElementById('filterCategory');
    const resetFilterBtn = document.getElementById('resetFilter');
    
    filterNameInput.addEventListener('input', filterProducts);
    filterCategorySelect.addEventListener('change', filterProducts);
    resetFilterBtn.addEventListener('click', resetFilter);
    
    // Начальное обновление корзины
    updateCart();
});