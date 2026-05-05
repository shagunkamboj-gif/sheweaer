/* ===== SheWear - Main JavaScript ===== */

document.addEventListener('DOMContentLoaded', () => {
    // ===== DOM Elements =====
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    const darkModeToggle = document.getElementById('darkModeToggle');
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCart = document.getElementById('closeCart');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartFooter = document.getElementById('cartFooter');
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    let cart = [];

    // ===== Navbar Scroll Effect =====
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        // Update active nav link based on scroll position
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) current = section.getAttribute('id');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    });

    // ===== Mobile Menu Toggle =====
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ===== Dark Mode Toggle =====
    const savedTheme = localStorage.getItem('shewear-theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

    darkModeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('shewear-theme', next);
    });

    // ===== Cart Functionality =====
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeCartPanel() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartPanel);
    cartOverlay.addEventListener('click', closeCartPanel);

    function showToast(message) {
        toastMessage.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }

    function updateCart() {
        cartCount.textContent = cart.length;
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Your bag is empty</p>';
            cartFooter.style.display = 'none';
            return;
        }
        cartFooter.style.display = 'block';
        let total = 0;
        cartItems.innerHTML = cart.map((item, i) => {
            total += item.price;
            return `<div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price.toLocaleString()}</p>
                </div>
                <button class="remove-item" data-index="${i}"><i class="fas fa-trash-alt"></i></button>
            </div>`;
        }).join('');
        cartTotal.textContent = `₹${total.toLocaleString()}`;

        // Attach remove handlers
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                cart.splice(index, 1);
                updateCart();
                showToast('Item removed from bag');
            });
        });
    }

    // Add to Cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const { name, price, img } = btn.dataset;
            cart.push({ name, price: parseInt(price), img });
            updateCart();
            showToast(`${name} added to bag!`);
            // Button animation
            btn.textContent = '✓ Added!';
            btn.style.background = 'var(--primary)';
            btn.style.color = '#fff';
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Bag';
                btn.style.background = '';
                btn.style.color = '';
            }, 1500);
        });
    });

    // ===== Wishlist Toggle =====
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
            showToast(btn.classList.contains('active') ? 'Added to wishlist ♥' : 'Removed from wishlist');
        });
    });

    // ===== Contact Form =====
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formSuccess.classList.add('show');
        contactForm.reset();
        setTimeout(() => formSuccess.classList.remove('show'), 5000);
    });

    // ===== Newsletter Form =====
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed successfully! ✨');
        e.target.reset();
    });

    // ===== Scroll Animations (Intersection Observer) =====
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // ===== Counter Animation for About Stats =====
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    const target = parseInt(counter.dataset.count);
                    let current = 0;
                    const increment = target / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) { current = target; clearInterval(timer); }
                        counter.textContent = Math.floor(current);
                    }, 25);
                });
                statObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.about-stats');
    if (statsSection) statObserver.observe(statsSection);

    // ===== AI Chatbot Widget =====
    const chatbotWidget = document.getElementById('chatbotWidget');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotIframe = document.getElementById('chatbotIframe');
    let chatbotLoaded = false;

    function toggleChatbot() {
        chatbotWidget.classList.toggle('active');
        // Lazy-load iframe on first open
        if (!chatbotLoaded && chatbotWidget.classList.contains('active')) {
            chatbotIframe.src = chatbotIframe.dataset.src;
            chatbotLoaded = true;
        }
    }

    if (chatbotToggle) chatbotToggle.addEventListener('click', toggleChatbot);
    if (chatbotClose) chatbotClose.addEventListener('click', toggleChatbot);
});
