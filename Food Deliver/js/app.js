// JBlinas Food Delivery App - Pure Vanilla JavaScript
// NO REACT - NO FRAMEWORKS - NO DEPENDENCIES
// Color palette: #1AC073, #2EBF91, #F0FAF7, #F3BA00, #F2F2F2
// Text: Black and white shades only (#000000, #333333, #666666, #999999, #FFFFFF)
// 
// This replaces ALL React TSX components with vanilla implementations:
// - App.tsx → index.html
// - Header.tsx → integrated in index.html
// - Hero.tsx → integrated in index.html  
// - FoodGrid.tsx → functions in this file
// - PopularItemsCarousel.tsx → functions in this file
// - ServiceSection.tsx → integrated in index.html
// - Footer.tsx → integrated in index.html
// - ImageWithFallback.tsx → js/ImageWithFallback.js

// Sample data for food items
const homeKitchenItems = [
    {
        id: 1,
        name: "Butter Chicken Curry",
        rating: 4.8,
        price: 250,
        image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop",
        category: "North Indian"
    },
    {
        id: 2,
        name: "Vegetable Biryani",
        rating: 4.6,
        price: 180,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d321?w=400&h=300&fit=crop",
        category: "Rice"
    },
    {
        id: 3,
        name: "Paneer Tikka Masala",
        rating: 4.7,
        price: 220,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop",
        category: "Vegetarian"
    },
    {
        id: 4,
        name: "Fish Curry",
        rating: 4.5,
        price: 280,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
        category: "Seafood"
    },
    {
        id: 5,
        name: "Dal Makhani",
        rating: 4.9,
        price: 150,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
        category: "Lentils"
    },
    {
        id: 6,
        name: "Chicken Tikka",
        rating: 4.8,
        price: 200,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop",
        category: "Grilled"
    },
    {
        id: 7,
        name: "Mutton Rogan Josh",
        rating: 4.6,
        price: 320,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop",
        category: "Mutton"
    },
    {
        id: 8,
        name: "Masala Dosa",
        rating: 4.7,
        price: 120,
        image: "https://images.unsplash.com/photo-1694520529703-238b6b416c98?w=400&h=300&fit=crop",
        category: "South Indian"
    }
];

const popularItems = [
    {
        id: 1,
        name: "Hyderabadi Biryani",
        rating: 4.9,
        price: 350,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d321?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Chole Bhature",
        rating: 4.8,
        price: 160,
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Rajma Chawal",
        rating: 4.7,
        price: 140,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Palak Paneer",
        rating: 4.6,
        price: 190,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Tandoori Chicken",
        rating: 4.8,
        price: 280,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "South Indian Thali",
        rating: 4.9,
        price: 220,
        image: "https://images.unsplash.com/photo-1694520529703-238b6b416c98?w=400&h=300&fit=crop"
    }
];

// Application state
let cart = [];
let currentSlide = 0;
const slidesToShow = 3;
let maxSlides = Math.max(0, popularItems.length - slidesToShow);

// Color palette constants
const COLORS = {
    PRIMARY_GREEN: '#1AC073',
    SECONDARY_GREEN: '#2EBF91',
    LIGHT_GREEN: '#F0FAF7',
    ACCENT_YELLOW: '#F3BA00',
    LIGHT_GRAY: '#F2F2F2',
    TEXT_PRIMARY: '#000000',
    TEXT_SECONDARY: '#333333',
    TEXT_MUTED: '#666666',
    TEXT_LIGHT: '#999999',
    TEXT_WHITE: '#FFFFFF'
};

// Utility functions
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    let starsHTML = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            starsHTML += '<span class="star">★</span>';
        } else {
            starsHTML += '<span class="star empty">★</span>';
        }
    }
    
    return starsHTML;
}

function generateFoodCard(item, source = 'grid') {
    return `
        <div class="food-card">
            <div class="food-card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy" data-fallback="true" style="width: 100%; height: 100%; object-fit: cover;">
                <button class="heart-btn" onclick="toggleFavorite(${item.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
            </div>
            <div class="food-card-content">
                <h3>${item.name}</h3>
                <div class="rating">
                    <div class="stars">
                        ${generateStars(item.rating)}
                    </div>
                    <span class="rating-text">${item.rating}</span>
                </div>
                <div class="food-card-footer">
                    <span class="price">₹${item.price}</span>
                    <button class="add-btn" onclick="addToCart(${item.id}, '${source}')">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

// Food grid functions
function populateHomeKitchen() {
    const grid = document.getElementById('homeKitchenGrid');
    if (grid) {
        grid.innerHTML = homeKitchenItems.map(item => generateFoodCard(item, 'home')).join('');
        
        // Upgrade images with fallback functionality after DOM insertion
        setTimeout(() => {
            if (typeof upgradeImagesInContainer === 'function') {
                upgradeImagesInContainer(grid);
            }
        }, 100);
    }
}

// Carousel functions
function populateCarousel() {
    const slides = document.getElementById('carouselSlides');
    const indicators = document.getElementById('carouselIndicators');
    
    if (slides) {
        slides.innerHTML = popularItems.map(item => `
            <div class="carousel-slide">
                ${generateFoodCard(item, 'popular')}
            </div>
        `).join('');
        
        // Upgrade images with fallback functionality after DOM insertion
        setTimeout(() => {
            if (typeof upgradeImagesInContainer === 'function') {
                upgradeImagesInContainer(slides);
            }
        }, 100);
    }

    // Generate indicators
    if (indicators && popularItems.length > slidesToShow) {
        const numIndicators = Math.max(1, maxSlides + 1);
        indicators.innerHTML = Array.from({length: numIndicators}, (_, i) => 
            `<button class="indicator ${i === 0 ? 'active' : ''}" onclick="goToSlide(${i})"></button>`
        ).join('');
    }
}

function moveCarousel(direction) {
    if (popularItems.length <= slidesToShow) return;
    
    currentSlide += direction;
    
    if (currentSlide > maxSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = maxSlides;
    }
    
    updateCarousel();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateCarousel();
}

function updateCarousel() {
    const slides = document.getElementById('carouselSlides');
    if (!slides) return;
    
    const slideWidth = 324; // 300px + 24px margin
    slides.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    
    // Update indicators
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

function startCarouselAutoplay() {
    setInterval(() => {
        if (popularItems.length > slidesToShow) {
            moveCarousel(1);
        }
    }, 5000); // Change slide every 5 seconds
}

// Header functions
function openSearch() {
    showNotification('Search functionality - Enter your location to find nearby restaurants', COLORS.PRIMARY_GREEN);
}

function openCart() {
    if (cart.length === 0) {
        showNotification('Your cart is empty! Add some delicious items.', COLORS.ACCENT_YELLOW);
        return;
    }
    
    let cartSummary = 'Cart Items:\n\n';
    let total = 0;
    
    cart.forEach(item => {
        cartSummary += `${item.name} x${item.quantity} - ₹${item.price * item.quantity}\n`;
        total += item.price * item.quantity;
    });
    
    cartSummary += `\nTotal: ₹${total}`;
    alert(cartSummary);
}

function openUser() {
    showNotification('User profile - Sign in to access your account and order history', COLORS.PRIMARY_GREEN);
}

// Hero section functions
function searchLocation() {
    const locationInput = document.getElementById('locationInput');
    const location = locationInput ? locationInput.value.trim() : '';
    
    if (location) {
        showNotification(`Searching for authentic home food in: ${location}`, COLORS.PRIMARY_GREEN);
        // Simulate search process
        setTimeout(() => {
            showNotification(`Found 12 home chefs in ${location}! Browse our menu below.`, COLORS.SECONDARY_GREEN);
        }, 1500);
    } else {
        showNotification('Please enter your location to find nearby home chefs', COLORS.ACCENT_YELLOW);
    }
}

// Service section functions
function playVideo() {
    const videoContainer = document.querySelector('.video-placeholder');
    if (videoContainer) {
        videoContainer.innerHTML = `
            <div style="width: 100%; height: 100%; background: linear-gradient(135deg, ${COLORS.PRIMARY_GREEN}, ${COLORS.SECONDARY_GREEN}); display: flex; align-items: center; justify-content: center; color: ${COLORS.TEXT_WHITE};">
                <div style="text-align: center;">
                    <div class="spinner" style="width: 40px; height: 40px; border: 4px solid ${COLORS.TEXT_WHITE}; border-top: 4px solid transparent; border-radius: 50%; margin: 0 auto 16px;"></div>
                    <p>Loading video about our home chefs...</p>
                </div>
            </div>
        `;
        
        // Simulate video loading
        setTimeout(() => {
            if (videoContainer) {
                videoContainer.innerHTML = `
                    <div style="width: 100%; height: 100%; background: linear-gradient(135deg, ${COLORS.PRIMARY_GREEN}, ${COLORS.SECONDARY_GREEN}); display: flex; align-items: center; justify-content: center; color: ${COLORS.TEXT_WHITE};">
                        <div style="text-align: center; padding: 20px;">
                            <h3 style="color: ${COLORS.TEXT_WHITE}; margin-bottom: 16px;">Meet Our Home Chefs</h3>
                            <p style="color: ${COLORS.TEXT_WHITE}; margin-bottom: 20px;">Experience authentic Indian cuisine prepared by certified home chefs in your area</p>
                            <button onclick="location.reload()" style="padding: 12px 24px; background: ${COLORS.ACCENT_YELLOW}; color: ${COLORS.TEXT_WHITE}; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">Watch Again</button>
                        </div>
                    </div>
                `;
            }
        }, 2000);
    }
}

function viewAllItems() {
    showNotification('Opening complete menu with 100+ authentic home-cooked dishes', COLORS.PRIMARY_GREEN);
}

// Footer functions
function subscribeForm(event) {
    event.preventDefault();
    const emailInput = document.getElementById('emailInput');
    const email = emailInput ? emailInput.value.trim() : '';
    
    if (email && email.includes('@')) {
        showNotification(`Thank you for subscribing! Welcome to JBlinas family - ${email}`, COLORS.PRIMARY_GREEN);
        if (emailInput) emailInput.value = '';
        return false;
    } else {
        showNotification('Please enter a valid email address', COLORS.ACCENT_YELLOW);
        return false;
    }
}

function subscribe() {
    return subscribeForm(event);
}

// Cart functions
function addToCart(itemId, source = 'grid') {
    let item;
    
    // Find item in appropriate source
    if (source === 'home') {
        item = homeKitchenItems.find(item => item.id === itemId);
    } else {
        item = popularItems.find(item => item.id === itemId) || 
               homeKitchenItems.find(item => item.id === itemId);
    }
    
    if (!item) return;
    
    // Check if item already in cart
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1
        });
    }
    
    updateCartBadge();
    
    // Show feedback with themed colors
    showNotification(`${item.name} added to cart! 🍽️`, COLORS.PRIMARY_GREEN);
}

function toggleFavorite(itemId) {
    showNotification('Added to favorites! ❤️', COLORS.ACCENT_YELLOW);
}

function updateCartBadge() {
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
        
        // Add animation effect
        cartBadge.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartBadge.style.transform = 'scale(1)';
        }, 200);
    }
}

// Enhanced notification system with color theming
function showNotification(message, backgroundColor = COLORS.PRIMARY_GREEN) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${backgroundColor};
        color: ${COLORS.TEXT_WHITE};
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        z-index: 9999;
        max-width: 350px;
        font-family: 'Open Sans', sans-serif;
        font-weight: 500;
        animation: slideIn 0.3s ease;
        border-left: 4px solid ${backgroundColor === COLORS.ACCENT_YELLOW ? COLORS.PRIMARY_GREEN : COLORS.ACCENT_YELLOW};
    `;
    notification.textContent = message;
    
    // Add CSS animation if not exists
    if (!document.getElementById('notificationStyle')) {
        const style = document.createElement('style');
        style.id = 'notificationStyle';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Navigation functions
function setActiveNavItem(clickedElement) {
    // Remove active class from all nav items
    document.querySelectorAll('.nav a').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to clicked item
    clickedElement.classList.add('active');
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Update active nav item
                setActiveNavItem(this);
            }
        });
    });
}

// Header scroll effect with color theming
function initHeaderScrollEffect() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (header) {
            if (window.scrollY > 0) {
                header.style.boxShadow = `0 4px 32px rgba(26, 192, 115, 0.1)`;
                header.style.backgroundColor = COLORS.LIGHT_GREEN;
            } else {
                header.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
                header.style.backgroundColor = '#FFFFFF';
            }
        }
    });
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src; // Trigger loading
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Responsive menu toggle (for mobile)
function initMobileMenu() {
    // Add mobile menu functionality if screen is small
    if (window.innerWidth <= 768) {
        // Could add hamburger menu here
        console.log('Mobile view detected');
    }
}

// Form validation with color feedback
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = COLORS.ACCENT_YELLOW;
            input.style.backgroundColor = `${COLORS.ACCENT_YELLOW}20`;
        } else {
            input.style.borderColor = COLORS.PRIMARY_GREEN;
            input.style.backgroundColor = COLORS.LIGHT_GREEN;
        }
    });
    
    return isValid;
}

// Theme manager for dynamic color updates
function updateThemeColors() {
    const root = document.documentElement;
    root.style.setProperty('--primary-green', COLORS.PRIMARY_GREEN);
    root.style.setProperty('--secondary-green', COLORS.SECONDARY_GREEN);
    root.style.setProperty('--light-green', COLORS.LIGHT_GREEN);
    root.style.setProperty('--accent-yellow', COLORS.ACCENT_YELLOW);
    root.style.setProperty('--light-gray', COLORS.LIGHT_GRAY);
}

// Initialize application
function initApp() {
    console.log('🍽️ JBlinas Food Delivery App - Initializing with PNG color theme...');
    console.log('📱 Pure Vanilla JavaScript - No React, No Frameworks, No Dependencies!');
    
    // Apply theme colors
    updateThemeColors();
    
    // Populate content
    populateHomeKitchen();
    populateCarousel();
    
    // Start carousel autoplay
    startCarouselAutoplay();
    
    // Initialize features
    initSmoothScrolling();
    initHeaderScrollEffect();
    initLazyLoading();
    initMobileMenu();
    
    // Add keyboard navigation for carousel
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            moveCarousel(-1);
        } else if (e.key === 'ArrowRight') {
            moveCarousel(1);
        }
    });
    
    // Add click handlers to navigation
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            setActiveNavItem(this);
        });
    });
    
    // Initialize image fallback system
    if (typeof initImageWithFallback === 'function') {
        initImageWithFallback();
        console.log('🖼️ Image fallback system initialized');
    }
    
    // Welcome message
    setTimeout(() => {
        showNotification('Welcome to JBlinas! 🏠 Authentic home-cooked food delivered fresh', COLORS.PRIMARY_GREEN);
    }, 1000);
    
    console.log('✅ JBlinas Food Delivery App - Ready with PNG color theme!');
    console.log('🎯 All React TSX components successfully replaced with vanilla implementations');
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Handle window resize
window.addEventListener('resize', function() {
    // Recalculate carousel dimensions
    maxSlides = Math.max(0, popularItems.length - slidesToShow);
    if (currentSlide > maxSlides) {
        currentSlide = maxSlides;
        updateCarousel();
    }
    
    // Reinitialize mobile menu if needed
    initMobileMenu();
});

// Performance monitoring
window.addEventListener('load', function() {
    console.log('🎯 JBlinas app fully loaded and optimized!');
});

// Export functions for global access
window.searchLocation = searchLocation;
window.addToCart = addToCart;
window.toggleFavorite = toggleFavorite;
window.moveCarousel = moveCarousel;
window.goToSlide = goToSlide;
window.playVideo = playVideo;
window.viewAllItems = viewAllItems;
window.subscribe = subscribe;
window.subscribeForm = subscribeForm;
window.openSearch = openSearch;
window.openCart = openCart;
window.openUser = openUser;