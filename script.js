// Data Menu (biasanya dari database)
const menuData = [
    {
        id: 1,
        name: "Espresso",
        description: "Shot murni dengan rasa intens dan crema sempurna.",
        price: 18000,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Cappuccino",
        description: "Kombinasi sempurna espresso, susu, dan busa lembut.",
        price: 25000,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Latte",
        description: "Espresso dengan susu hangat dan lapisan busa tipis.",
        price: 28000,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Mocha",
        description: "Perpaduan espresso, coklat, dan susu yang memanjakan.",
        price: 30000,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Americano",
        description: "Espresso dengan tambahan air panas, rasa lebih ringan.",
        price: 20000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "V60 Pour Over",
        description: "Manual brewing dengan biji kopi pilihan single origin.",
        price: 35000,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
    }
];

// Inisialisasi keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const menuContainer = document.getElementById('menu-container');
const cartPanel = document.getElementById('cart-panel');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.getElementById('cart-count');
const menuBtn = document.getElementById('menu-btn');
const navbar = document.querySelector('.navbar');

// Render Menu Items
function renderMenu() {
    menuContainer.innerHTML = '';
    menuData.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item');
        menuItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-item-image">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="price">Rp ${item.price.toLocaleString('id-ID')}</div>
                <button class="add-to-cart" data-id="${item.id}">
                    <i class="fas fa-shopping-cart"></i> Tambah ke Keranjang
                </button>
            </div>
        `;
        menuContainer.appendChild(menuItem);
    });

    // Add event listeners to all add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(button.dataset.id);
            addToCart(id);
        });
    });
}

// Add to Cart Function
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const menuItem = menuData.find(item => item.id === id);
        cart.push({
            ...menuItem,
            quantity: 1
        });
    }
    updateCart();
    
    // Visual feedback
    const button = event.target.closest('.add-to-cart');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Ditambahkan!';
    button.style.background = 'var(--main-color)';
    button.style.color = 'var(--text-dark)';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = 'transparent';
        button.style.color = 'var(--main-color)';
    }, 1000);
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Update Cart Display and Save to LocalStorage
function updateCart() {
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items display
    renderCartItems();
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

// Render Cart Items in Panel
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang masih kosong.</p>';
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Rp ${item.price.toLocaleString('id-ID')} x ${item.quantity}</p>
            </div>
            <button class="cart-item-remove" data-id="${item.id}">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    // Add remove event listeners
    document.querySelectorAll('.cart-item-remove').forEach(button => {
        button.addEventListener('click', () => {
            const id = parseInt(button.dataset.id);
            removeFromCart(id);
        });
    });
}

// Toggle Cart Panel
cartBtn.addEventListener('click', () => {
    cartPanel.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartPanel.classList.remove('active');
});

// Close cart when clicking outside (optional)
document.addEventListener('click', (e) => {
    if (!cartPanel.contains(e.target) && !cartBtn.contains(e.target)) {
        cartPanel.classList.remove('active');
    }
});

// Toggle Mobile Menu
menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuBtn.classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuBtn.classList.remove('fa-times');
    });
});

// Checkout button (example)
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang belanja masih kosong!');
        return;
    }
    alert('Terima kasih! Fitur checkout masih dalam pengembangan. Total pesanan Anda: ' + cartTotalPrice.textContent);
    // Here you would normally redirect to checkout page
});

// Initialize the page
renderMenu();
updateCart();

// Smooth scroll for older browsers (CSS already handles smooth scroll)