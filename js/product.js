/**
 * 1. CONFIGURATION & DATA
 */
const WHATSAPP_NUMBER = "2347068204587";

const products = [
    {
        id: 1,
        name: "iPhone 15 Pro Max Pouch",
        category: "phones",
        price: "5,000",
        image: "assets/proimg/product1.png",
        badge: "Hot"
    },
    {
        id: 2,
        name: "Techno spark pouch",
        category: "phones",
        price: "2,000",
        image: "assets/proimg/product2.png",
        badge: "New"
    },
    {
        id: 3,
        name: "oraimo wireless speaker",
        category: "accessories",
        price: "120,000",
        image: "assets/proimg/product3.png",
        badge: "Wholesale"
    },
    {
        id: 4,
        name: "oraimo gaming mouse",
        category: "accessories",
        price: "50,000",
        image: "assets/proimg/product4.png",
        badge: "Refurbished"
    },
    {
        id: 5,
        name: "oraimo charger",
        category: "accessories",
        price: "15,000",
        image: "assets/proimg/product5.png",
        badge: "Refurbished"
    },
    {
        id: 6,
        name: "super gaming mouse",
        category: "accessories",
        price: "78,000",
        image: "assets/proimg/product6.png",
        badge: "Refurbished"
    },
    {
        id: 8,
        name: "aurora headphone",
        category: "accessories",
        price: "87,000",
        image: "assets/proimg/product7.png",
        badge: "Hot"
    }
];

let selectedItems = [];

/**
 * 2. DISPLAY PRODUCTS FUNCTION
 */
function displayProducts(filter = 'all') {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        grid.innerHTML += `
            <div class="product-card">
                <span class="card-badge">${product.badge}</span>
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <div class="product-rating">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <h3>${product.name}</h3>
                    <p class="price">₦${product.price}</p>
                    <div class="product-actions">
                        <button class="btn-cart">Add to Cart</button>
                        <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Interested in ${encodeURIComponent(product.name)}" 
                           class="btn-wa" target="_blank">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    // Reveal animation trigger
    setTimeout(() => {
        const cards = document.querySelectorAll('.product-card');
        cards.forEach(card => card.classList.add('reveal'));
    }, 50);
}

/**
 * 3. UPDATE CART UI
 */
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const floatingBtn = document.getElementById('floating-order');
    const cartTotalBtn = document.getElementById('cart-total-btn');

    if (cartCount) cartCount.innerText = selectedItems.length;
    if (cartTotalBtn) cartTotalBtn.innerText = selectedItems.length;

    if (selectedItems.length > 0 && floatingBtn) {
        floatingBtn.style.display = 'flex';
    } else if (floatingBtn) {
        floatingBtn.style.display = 'none';
    }
}

/**
 * 4. WHATSAPP ORDER FUNCTION (Merged & Corrected)
 */
window.sendOrderToWhatsApp = function () {
    if (selectedItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "🛍️ *NEW ORDER ENQUIRY - COMPUTER VILLAGE IBADAN*\n";
    message += "------------------------------------------\n\n";

    selectedItems.forEach((item, index) => {
        message += `*${index + 1}.* ${item.name}\n`;
        message += `   Price: ₦${item.price}\n`;
        message += `   Tag: [${item.badge.toUpperCase()}]\n\n`;
    });

    message += "------------------------------------------\n";
    message += `📍 *Location:* Ibadan Store\n`;
    message += `👤 *Customer Name:* \n\n`;
    message += "Please confirm availability for pickup/delivery.";

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
};

/**
 * 5. INITIALIZATION AND EVENT LISTENERS
 */
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();

    // Filter Button Listeners
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            displayProducts(category);
        });
    });

    // Event Delegation for "Add to Cart"
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-cart')) {
                const productCard = e.target.closest('.product-card');

                const productName = productCard.querySelector('h3').innerText;
                const productPrice = productCard.querySelector('.price').innerText.replace('₦', '');
                const productBadge = productCard.querySelector('.card-badge').innerText;

                selectedItems.push({
                    name: productName,
                    price: productPrice,
                    badge: productBadge
                });

                // UI Feedback
                const btn = e.target;
                const originalText = btn.innerText;
                btn.innerText = "Added! ✓";
                btn.classList.add('btn-added'); // Use a class for styling if preferred

                updateCartUI();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.classList.remove('btn-added');
                }, 1000);
            }
        });
    }
});