const products = [
    { id: 1, name: "Air Runner Pro", brand: "Nike", price: 129.99, emoji: "👟" },
    { id: 2, name: "Classic Leather", brand: "Adidas", price: 89.99, emoji: "👞" },
    { id: 3, name: "Trail Master", brand: "Puma", price: 149.99, emoji: "🥾" },
    { id: 4, name: "Urban Street", brand: "Reebok", price: 99.99, emoji: "👟" },
    { id: 5, name: "Sport Elite", brand: "Nike", price: 159.99, emoji: "👟" },
    { id: 6, name: "Formal Oxford", brand: "Clarks", price: 119.99, emoji: "👞" },
    { id: 7, name: "Hiking Pro", brand: "Timberland", price: 179.99, emoji: "🥾" },
    { id: 8, name: "Casual Comfort", brand: "Sketchers", price: 79.99, emoji: "👟" }
];

let cart = [];

// Render Products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <div class="product-image">${p.emoji}</div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p class="brand">${p.brand}</p>
                <p class="price">$${p.price}</p>
                <button class="add-to-cart" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Cart Functions
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector('.cart-count').textContent = count;
    
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    document.getElementById('cartTotal').textContent = total.toFixed(2);
    
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>$${item.price} x ${item.qty}</small>
                </div>
                <button onclick="removeFromCart(${item.id})" style="background:#ff6b35;color:white;border:none;padding:5px 10px;border-radius:5px;cursor:pointer;">Remove</button>
            </div>
        `).join('');
    }
}

function toggleCart() {
    document.getElementById('cartModal').classList.toggle('active');
}

function showNotification(msg) {
    const notif = document.createElement('div');
    notif.textContent = msg;
    notif.style.cssText = 'position:fixed;top:80px;right:20px;background:#ff6b35;color:white;padding:15px 25px;border-radius:5px;z-index:3000;box-shadow:0 5px 15px rgba(0,0,0,0.2);animation:slideIn 0.3s;';
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// Event Listeners
document.querySelector('.cart-icon').addEventListener('click', toggleCart);

// Initialize
renderProducts();
updateCart();
