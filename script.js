// Global Variables
let scene, camera, renderer, laptop, smartphone, particles = [];
let cart = JSON.parse(localStorage.getItem('techzone-cart')) || [];
let products = [];
let filteredProducts = [];

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const cartBtn = document.getElementById('cart-btn');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartClose = document.getElementById('cart-close');
const checkoutBtn = document.getElementById('checkout-btn');
const productModal = document.getElementById('product-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalBody = document.getElementById('modal-body');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.getElementById('checkout-close');
const backToTopBtn = document.getElementById('back-to-top');
const toastContainer = document.getElementById('toast-container');
const contactForm = document.getElementById('contact-form');
const searchInput = document.getElementById('search-input');
const categoryFilter = document.getElementById('category-filter');
const brandFilter = document.getElementById('brand-filter');
const priceFilter = document.getElementById('price-filter');
const sortFilter = document.getElementById('sort-filter');
const productsGrid = document.getElementById('products-grid');

// Sample Products Data
products = [
    {
        id: 1,
        name: "MacBook Pro 16\"",
        category: "laptops",
        brand: "apple",
        price: 2499,
        description: "Powerful laptop with M2 chip, 16GB RAM, 512GB SSD",
        specs: {
            "Processor": "Apple M2 Pro",
            "RAM": "16GB",
            "Storage": "512GB SSD",
            "Display": "16.2\" Liquid Retina XDR",
            "Battery": "Up to 22 hours"
        },
        image: "💻"
    },
    {
        id: 2,
        name: "Dell XPS 13",
        category: "laptops",
        brand: "dell",
        price: 1299,
        description: "Ultra-portable laptop with stunning display and performance",
        specs: {
            "Processor": "Intel Core i7-1250U",
            "RAM": "16GB",
            "Storage": "512GB SSD",
            "Display": "13.4\" FHD+ InfinityEdge",
            "Battery": "Up to 12 hours"
        },
        image: "💻"
    },
    {
        id: 3,
        name: "ASUS ROG Strix G15",
        category: "laptops",
        brand: "asus",
        price: 1799,
        description: "Gaming laptop with RTX 4070 and high refresh rate display",
        specs: {
            "Processor": "AMD Ryzen 9 7945HX",
            "RAM": "32GB",
            "Storage": "1TB SSD",
            "Display": "15.6\" QHD 240Hz",
            "GPU": "NVIDIA RTX 4070"
        },
        image: "💻"
    },
    {
        id: 4,
        name: "iPhone 15 Pro",
        category: "smartphones",
        brand: "apple",
        price: 999,
        description: "Latest iPhone with A17 Pro chip and titanium design",
        specs: {
            "Processor": "A17 Pro",
            "Storage": "128GB",
            "Display": "6.1\" Super Retina XDR",
            "Camera": "48MP Main",
            "Battery": "Up to 23 hours"
        },
        image: "📱"
    },
    {
        id: 5,
        name: "Samsung Galaxy S24 Ultra",
        category: "smartphones",
        brand: "samsung",
        price: 1199,
        description: "Premium Android smartphone with S Pen and advanced camera",
        specs: {
            "Processor": "Snapdragon 8 Gen 3",
            "RAM": "12GB",
            "Storage": "256GB",
            "Display": "6.8\" Dynamic AMOLED 2X",
            "Camera": "200MP Main"
        },
        image: "📱"
    },
    {
        id: 6,
        name: "HP Spectre x360",
        category: "laptops",
        brand: "hp",
        price: 1499,
        description: "2-in-1 laptop with premium build and all-day battery",
        specs: {
            "Processor": "Intel Core i7-1355U",
            "RAM": "16GB",
            "Storage": "512GB SSD",
            "Display": "13.5\" OLED 3K",
            "Battery": "Up to 18 hours"
        },
        image: "💻"
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initProducts();
    setupEventListeners();
    updateCartDisplay();
    animateCounters();
});

// Loading Screen
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        document.body.style.overflow = 'auto';
    }, 2000);
});

// Three.js 3D Scene Setup
function initThreeJS() {
    const canvas = document.getElementById('hero-canvas');
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xff0000, 0.3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xff0000, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff4444, 0.5, 100);
    pointLight.position.set(-10, -10, 10);
    scene.add(pointLight);

    // Create 3D Objects
    createLaptop();
    createSmartphone();
    createParticles();

    camera.position.z = 5;

    animate();
}

function createLaptop() {
    const geometry = new THREE.BoxGeometry(2, 0.1, 1.5);
    const material = new THREE.MeshPhongMaterial({
        color: 0x333333,
        shininess: 100,
        specular: 0xff0000
    });
    laptop = new THREE.Mesh(geometry, material);
    laptop.position.set(-2, 0, 0);
    laptop.castShadow = true;
    laptop.receiveShadow = true;
    scene.add(laptop);

    // Screen
    const screenGeometry = new THREE.BoxGeometry(1.8, 1.2, 0.05);
    const screenMaterial = new THREE.MeshPhongMaterial({
        color: 0x000000,
        emissive: 0x001100
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(-2, 0.65, 0);
    scene.add(screen);
}

function createSmartphone() {
    const geometry = new THREE.BoxGeometry(0.3, 1.5, 0.1);
    const material = new THREE.MeshPhongMaterial({
        color: 0x000000,
        shininess: 100,
        specular: 0xff0000
    });
    smartphone = new THREE.Mesh(geometry, material);
    smartphone.position.set(2, 0, 0);
    smartphone.castShadow = true;
    smartphone.receiveShadow = true;
    scene.add(smartphone);

    // Screen
    const screenGeometry = new THREE.BoxGeometry(0.25, 1.3, 0.01);
    const screenMaterial = new THREE.MeshPhongMaterial({
        color: 0x000000,
        emissive: 0x001100
    });
    const screen = new THREE.Mesh(screenGeometry, screenMaterial);
    screen.position.set(2, 0, 0.06);
    scene.add(screen);
}

function createParticles() {
    for (let i = 0; i < 100; i++) {
        const geometry = new THREE.SphereGeometry(0.02, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0xff0000,
            transparent: true,
            opacity: Math.random() * 0.5 + 0.2
        });
        const particle = new THREE.Mesh(geometry, material);

        particle.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
        );

        particle.userData = {
            speed: Math.random() * 0.02 + 0.01,
            direction: new THREE.Vector3(
                Math.random() - 0.5,
                Math.random() - 0.5,
                Math.random() - 0.5
            ).normalize()
        };

        particles.push(particle);
        scene.add(particle);
    }
}

function animate() {
    requestAnimationFrame(animate);

    // Rotate objects
    if (laptop) {
        laptop.rotation.y += 0.005;
    }
    if (smartphone) {
        smartphone.rotation.x += 0.003;
        smartphone.rotation.z += 0.002;
    }

    // Animate particles
    particles.forEach(particle => {
        particle.position.add(
            particle.userData.direction.clone().multiplyScalar(particle.userData.speed)
        );

        if (particle.position.length() > 15) {
            particle.position.set(
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20,
                (Math.random() - 0.5) * 20
            );
        }
    });

    // Mouse interaction
    const mouse = new THREE.Vector2();
    document.addEventListener('mousemove', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        camera.position.x = mouse.x * 0.5;
        camera.position.y = mouse.y * 0.5;
        camera.lookAt(scene.position);
    });

    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Initialize Products
function initProducts() {
    filteredProducts = [...products];
    renderProducts();
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = '';

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">$${product.price.toLocaleString()}</div>
            <p class="product-description">${product.description}</p>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;

        productCard.addEventListener('click', (e) => {
            if (!e.target.classList.contains('add-to-cart-btn')) {
                openProductModal(product);
            }
        });

        productsGrid.appendChild(productCard);
    });
}

// Filter Products
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;
    const brandValue = brandFilter.value;
    const priceValue = priceFilter.value;
    const sortValue = sortFilter.value;

    filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
        const matchesBrand = brandValue === 'all' || product.brand === brandValue;

        let matchesPrice = true;
        if (priceValue !== 'all') {
            const [min, max] = priceValue.split('-').map(v => v === '+' ? Infinity : parseInt(v));
            matchesPrice = product.price >= min && (max === Infinity || product.price <= max);
        }

        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });

    // Sort products
    if (sortValue === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts();
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartDisplay();
    showToast('Product added to cart!', 'success');
}

// Update Cart Display
function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    renderCartItems();
    updateCartTotal();
}

// Render Cart Items
function renderCartItems() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <span class="remove-item" onclick="removeFromCart(${item.id})">×</span>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

// Update Quantity
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCart();
        updateCartDisplay();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showToast('Product removed from cart', 'success');
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('techzone-cart', JSON.stringify(cart));
}

// Open Product Modal
function openProductModal(product) {
    modalBody.innerHTML = `
        <div class="product-details">
            <div class="product-details-image">${product.image}</div>
            <div class="product-details-info">
                <h2>${product.name}</h2>
                <div class="product-details-price">$${product.price.toLocaleString()}</div>
                <p class="product-details-description">${product.description}</p>
                <div class="product-details-specs">
                    <h3 class="specs-title">Specifications</h3>
                    <ul class="specs-list">
                        ${Object.entries(product.specs).map(([key, value]) =>
        `<li><span>${key}</span><span>${value}</span></li>`
    ).join('')}
                    </ul>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
            </div>
        </div>
    `;

    productModal.classList.add('active');
}

// Close Modal
function closeModal() {
    productModal.classList.remove('active');
    checkoutModal.classList.remove('active');
}

// Open Checkout Modal
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }

    const summaryItems = document.getElementById('summary-items');
    const summaryTotal = document.getElementById('summary-total');

    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.name} × ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    summaryTotal.textContent = `$${total.toFixed(2)}`;

    checkoutModal.classList.add('active');
    cartSidebar.classList.remove('active');
}

// Place Order
function placeOrder() {
    const name = document.getElementById('checkout-name').value;
    const email = document.getElementById('checkout-email').value;
    const phone = document.getElementById('checkout-phone').value;
    const address = document.getElementById('checkout-address').value;

    if (!name || !email || !phone || !address) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Simulate order placement
    showToast('Order placed successfully!', 'success');
    cart = [];
    saveCart();
    updateCartDisplay();
    closeModal();

    // Print order summary
    printOrderSummary(name, email, phone, address);
}

// Print Order Summary
function printOrderSummary(name, email, phone, address) {
    const printWindow = window.open('', '_blank');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    printWindow.document.write(`
        <html>
        <head>
            <title>TechZone Order Summary</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #ff0000; }
                .order-details { margin: 20px 0; }
                table { width: 100%; border-collapse: collapse; }
                th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                .total { font-weight: bold; font-size: 18px; }
            </style>
        </head>
        <body>
            <h1>TechZone Order Summary</h1>
            <div class="order-details">
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Address:</strong> ${address}</p>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>$${item.price.toFixed(2)}</td>
                            <td>$${(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <p class="total">Grand Total: $${total.toFixed(2)}</p>
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.print();
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Animate Counters
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                counter.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId.substring(1));
            updateActiveNavLink(targetId);
        });
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            scrollToSection(targetId.substring(1));
            toggleMobileMenu();
            updateActiveNavLink(targetId);
        });
    });

    // Mobile Menu
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Cart
    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.toggle('active');
    });

    cartClose.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });

    checkoutBtn.addEventListener('click', openCheckoutModal);

    // Modals
    modalOverlay.addEventListener('click', closeModal);
    modalClose.addEventListener('click', closeModal);
    checkoutClose.addEventListener('click', closeModal);

    // Back to Top
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Scroll Events
    window.addEventListener('scroll', () => {
        // Sticky navbar
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }

        // Update active nav link
        updateActiveNavLink();
    });

    // Filters
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    brandFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    sortFilter.addEventListener('change', filterProducts);

    // Forms
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully!', 'success');
        contactForm.reset();
    });

    document.getElementById('place-order-btn').addEventListener('click', placeOrder);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            cartSidebar.classList.remove('active');
        }
    });
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    mobileMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');

    const spans = mobileMenuToggle.querySelectorAll('span');
    if (mobileMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
}

// Scroll to Section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offsetTop = section.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Update Active Navigation Link
function updateActiveNavLink(targetHref = null) {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;

    if (targetHref) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetHref) {
                link.classList.add('active');
            }
        });
        mobileNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetHref) {
                link.classList.add('active');
            }
        });
        return;
    }

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
            mobileNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
window.addEventListener('scroll', debounce(() => {
    // Throttled scroll events
}, 16));

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    showToast('An error occurred. Please try again.', 'error');
});

// Export functions for potential use
window.TechZone = {
    addToCart,
    removeFromCart,
    openProductModal,
    filterProducts
};