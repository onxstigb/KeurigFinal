
import { auth } from "../lib/firebase.js";
import {
    onAuthStateChanged,
    signOut
} from "firebase/auth";
import {
    addToCart,
    getCartCount
} from "../model/cart.js";
import products from "../data/products.json";

export default function home() {
    let productHTML = "";

    products.CoffeeMakers.forEach((coffeeMaker) => {
        productHTML += `
            <div class="product-card">
                <div class="product-image-container">

                    ${coffeeMaker.saleBanner ? `
                        <div class="product-sale ${coffeeMaker.saleBannerColor}">
                            ${coffeeMaker.saleBanner}
                        </div>
                    ` : ""}

                    <img
                        src="./${coffeeMaker.imgURL}"
                        alt="${coffeeMaker.name}"
                        class="product-image"
                    >

                </div>

                <div class="product-colors">
                    <span class="color-option black"></span>
                    <span class="color-option silver"></span>
                </div>

                <div class="product-details">
                    <h3>${coffeeMaker.name}</h3>

                    <div class="product-price">
                        <div class="price-row">
                            <div>
                                <span class="discount-price">
                                    $${Number(coffeeMaker.discountPrice).toFixed(2)}
                                </span>

                                <span class="original-price">
                                    $${Number(coffeeMaker.price).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="product-rating">
                        <span class="stars">★★★★★</span>
                        <span>Customer reviews</span>
                    </div>

                    <div class="product-shipping">
                        <i class="fa-solid fa-truck"></i>
                        <span>Free shipping</span>
                    </div>

                    <label class="compare-option">
                        <input type="checkbox">
                        <span>Compare</span>
                    </label>

                    <button class="buy-button" data-id="${coffeeMaker.id}">
                        BUY NOW
                    </button>
                </div>
            </div>
        `;
    });

    return `
        <header class="site-header">

            <div class="top-header">

                <a href="#home" class="logo">
                    <img src="./images/logo.png" alt="Keurig logo">
                </a>

                <form class="search-form">

                    <i class="fa-solid fa-magnifying-glass search-icon"></i>

                    <input
                        type="text"
                        placeholder="Search"
                        aria-label="Search products"
                    >

                </form>

                <div class="header-shipping">
                    FREE SHIPPING $35+
                </div>

                <a href="#home" class="header-link">
                    <i class="fa-solid fa-circle-question header-icon"></i>
                    <span>Support</span>
                </a>

                <button type="button" class="header-link account-trigger">
                    <i class="fa-regular fa-user header-icon"></i>
                    <span>Account</span>
                </button>

                <a href="#cart" class="header-link">
                    <i class="fa-solid fa-cart-shopping header-icon"></i>
                    <span>Cart</span>
                    <span class="cart-count">${getCartCount()}</span>
                </a>

            </div>

            <nav class="category-navigation">

                <a href="#home">Coffee Makers</a>
                <a href="#home">K-Cup<sup>®</sup> Pods</a>
                <a href="#home">Ground Coffee</a>
                <a href="#home">Creamers</a>
                <a href="#home">Accessories</a>

                <a href="#home" class="deals-link">
                    <i class="fa-regular fa-clock"></i> Deals
                </a>

                <a href="#home">Recipes & More</a>

                <a href="#home">
                    <i class="fa-solid fa-tag"></i> OUTLET
                </a>

                <a href="#home">Sustainability</a>
                <a href="#home">Perks</a>

            </nav>

        </header>

        <section class="promotion-bar">

            <div class="promotion">
                <p>LIMITED TIME</p>
                <p>K-Supreme® Gen 2 only $29.99 in a Keurig® Starter Kit</p>
                <p>Ends 12/8. <a href="#home">See Details</a></p>
            </div>

            <div class="promotion">
                <p>$10.49 per box on 1st Auto-Delivery Order</p>
                <p>Use code: JOYBREW</p>
                <p>Ends 12/8. <a href="#home">See Details</a></p>
            </div>

            <div class="promotion">
                <p>Up to 50% off Coffee Makers + Accessories</p>
                <p>Use code: CYBERBREWZ</p>
                <p>Ends 12/8. <a href="#home">See Details</a></p>
            </div>

            <div class="promotion">
                <p>$12.99 per box of 20-24ct K-Cup® pods</p>
                <p>Use code: BREWK CUP</p>
                <p>Ends 12/8. <a href="#home">See Details</a></p>
            </div>

        </section>

        <main class="home-content">

            <section class="hero-banner">

                <img
                    src="./images/green-hero-coupon.jpg"
                    alt="Keurig coffee maker promotional savings"
                >

            </section>

            <section class="coffee-maker-section">

                <div class="filter-sort-bar">

                    <div class="filter-dropdowns">

                        <button type="button" class="filter-dropdown">
                            Categories
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                        <button type="button" class="filter-dropdown">
                            Features
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                        <button type="button" class="filter-dropdown">
                            Brew Type
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                        <button type="button" class="filter-dropdown">
                            Reservoir
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                        <button type="button" class="filter-dropdown">
                            Commercial
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                        <button type="button" class="filter-dropdown">
                            Color
                            <i class="fa-solid fa-chevron-down"></i>
                        </button>

                    </div>

                    <div class="sort-products">

                        <label for="sort-products">Sort by</label>

                        <select id="sort-products">
                            <option>Popularity (all time)</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Best Selling</option>
                            <option>Newest</option>
                        </select>

                    </div>

                </div>

                <div class="product-results">

                    <div class="product-results-header">
                        <p>${products.CoffeeMakers.length} Products</p>
                    </div>

                    <div class="product-grid">
                        ${productHTML}
                    </div>

                </div>

            </section>

        </main>

        <div class="account-overlay"></div>

        <aside class="account-panel">

            <div class="account-panel-header">

                <button type="button" class="account-close">
                    <i class="fa-solid fa-xmark"></i>
                    Close
                </button>

                <h2>Welcome</h2>

            </div>

            <div class="account-panel-content">

                <a href="#login" class="account-signin">
                    Sign In or Create Account
                </a>

                <div class="account-promotion">
                    <img
                        src="./images/coupon.jpg"
                        alt="Keurig promotional offer"
                    >
                </div>

            </div>

            <div class="account-panel-footer">

                <a href="#login" class="account-footer-button">
                    Register Coffee Maker
                </a>

                <a href="#home" class="account-footer-button">
                    Support
                </a>

            </div>

        </aside>

        <section class="coffee-information">

            <h2>Shop Coffee Makers</h2>

            <div class="coffee-category-links">
                <a href="https://www.keurig.com/specialty+coffee+makers/c/specialtycoffeemakers101">Specialty Coffee Makers</a>
                <a href="https://www.keurig.com/dual+coffee+makers/c/dualcoffeemakers101">Drip Coffee Makers</a>
                <a href="https://www.keurig.com/budget+coffee+makers/c/budgetcoffeemakers101">Budget-Friendly Coffee Makers</a>
                <a href="https://www.keurig.com/slim+coffee+makers/c/slim101">Space-Saving Coffee Makers</a>
            </div>

            <p>
                Find the right coffee maker for your daily routine. Whether you’re upgrading your current machine or buying your first brewer, Keurig® coffee makers are designed to make enjoying great coffee simple. With thoughtful features, reliable performance, and modern designs, today’s coffee makers help you brew with confidence every day.
            </p>

            <h3>Coffee Makers 101: Understanding Your Options</h3>

            <p>
                A coffee maker is more than just a kitchen appliance - it’s part of how you start your day, recharge in the afternoon, or wind down in the evening. Modern coffee makers are built for convenience, consistency, and flavor, making it easier than ever to enjoy coffee at home or at work.
            </p>

            <p>When choosing a coffee maker, consider:</p>

            <ul>
                <li>How much coffee you typically brew</li>
                <li>How much space you have on your countertop</li>
                <li>Features that make your routine easier, like quick brewing and easy cleanup</li>
            </ul>

            <p>
                If you already know the style you’re looking for, explore more specific options such as
                <a href="https://www.keurig.com/single+serve/c/singleServe101">single serve coffee makers</a>,
                <a href="https://www.keurig.com/iced+coffee+makers/c/icedcoffeemakers101">iced coffee makers</a>, or
                <a href="https://www.keurig.com/smart+coffee+makers/c/smart101">Smart Wi-Fi enabled coffee makers</a>.
            </p>

            <h3>Coffee Makers Designed for Everyday Convenience</h3>

            <p>
                Today’s coffee makers are designed to fit seamlessly into busy lifestyles. From compact footprints to intuitive controls, modern machines help you brew quickly without sacrificing taste. Many models are built with easy maintenance in mind, so
                <a href="https://www.keurig.com/cleaning&maintenance/c/cleaning101">keeping your coffee maker clean and running smoothly</a> is simple.
            </p>

            <h3>How to Choose the Best Coffee Maker for You</h3>

            <p>
                The best coffee maker is one that matches your habits and preferences. If you brew one cup at a time, prefer different cup sizes, or want added flexibility in how you enjoy your coffee, exploring different machine features can help you find the right fit.
            </p>

            <h3>Coffee Maker FAQs</h3>

            <div class="coffee-faq">

                <h4>What is the difference between coffee makers?</h4>

                <p>
                    Coffee makers vary in size, brewing style, and features. Some are designed for quick, individual cups, while others focus on flexibility and customization. Choosing the right one depends on how you like to brew and drink your coffee.
                </p>

                <h4>How do I maintain my coffee maker?</h4>

                <p>
                    Regular cleaning and descaling help keep your coffee maker brewing at its best. Many machines have removable parts that are easy to wash, and routine maintenance supports long-term performance.
                </p>

                <h4>How long do coffee makers last?</h4>

                <p>
                    With proper care and regular cleaning, a quality coffee maker can provide years of reliable brewing. Following recommended maintenance steps helps ensure consistent flavor and performance over time.
                </p>

            </div>

        </section>

        <footer class="site-footer">

            <div class="footer-top-bar">

                <div class="footer-store">
                    <a href="https://www.keurig.com/content/store-locator">
                        <i class="fa-solid fa-location-dot"></i> Find a Store
                    </a>

                    <span>•</span>
                    <span>Customer Support: 866-901-BREW(2739)</span>
                </div>

                <div class="footer-social">
                    <span>Follow Us</span>

                    <a href="https://www.x.com" aria-label="X">𝕏</a>

                    <a href="https://www.facebook.com/Keurig" aria-label="Facebook">
                        <i class="fa-brands fa-facebook-f"></i>
                    </a>

                    <a href="https://www.instagram.com/keurig" aria-label="Instagram">
                        <i class="fa-brands fa-instagram"></i>
                    </a>
                </div>

            </div>

            <div class="footer-columns">

                <div class="footer-column">
                    <h3>Shop</h3>
                    <a href="https://www.keurig.com/c/coffeemakers101">Coffee Makers</a>
                    <a href="https://www.keurig.com/beverages/c/beverages101">Beverages</a>
                    <a href="https://www.keurig.com/iced/c/iced101">Iced</a>

                    <h3>Orders</h3>
                    <a href="https://www.keurig.com/my-account/orders">Track Your Order</a>
                    <a href="https://support.keurig.com/?kmContentId=1012550&amp;page=shell&amp;shell=knowledge-article">Returns</a>
                    <a href="https://www.keurig.com/my-account/my-replenishment">Auto Delivery Orders</a>
                </div>

                <div class="footer-column">
                    <h3>Helpful Info</h3>
                    <a href="https://www.keurig.com/appliances/register-brewer">Register Your Appliance</a>
                    <a href="https://support.keurig.com/">Support</a>
                    <a href="https://www.keurigdrpepper.com/">Product Recall</a>
                    <a href="https://commercial.keurig.com/">Business Solution</a>
                    <a href="https://www.keurig.com/content/site-map">Site Map</a>
                    <a href="https://support.keurig.com/email-us">Contact Us</a>
                    <a href="https://www.keurig.com/california-privacy-rights">CA Notice at Collection</a>
                    <a href="https://www.keurig.com/#">Do Not Sell or Share My Personal Information</a>
                    <a href="https://www.keurig.com/perks/terms">Keurig Perks Terms and Conditions</a>
                </div>

                <div class="footer-column">
                    <h3>About Us</h3>
                    <a href="https://www.keurigdrpepper.com/en/our-company/overview">About Us</a>
                    <a href="https://keurigdrpepper.com/featured-news/">News</a>
                    <a href="https://careers.keurigdrpepper.com/">Careers</a>
                    <a href="https://www.keurigdrpepper.com/en/our-company/corporate-responsibility">Sustainability</a>
                    <a href="https://www.keurig.com/accepted-payment-methods">Accepted Payment</a>

                    <h3>Also of Interest</h3>
                    <a href="https://www.keurig.com/espresso/c/espresso101">Shop Espresso K-Cup Pods</a>
                    <a href="https://www.keurig.com/single+serve/c/singleServe101">Shop Single Serve Coffee Makers</a>
                    <a href="https://www.keurig.com/dual+coffee+makers/c/dualcoffeemakers101">Shop Dual Coffee Makers</a>
                </div>

                <div class="footer-column footer-newsletter">
                    <h3>Join Our Mailing List</h3>

                    <p>Stay up-to-date with the latest news and new arrivals direct to your inbox.</p>

                    <form class="footer-signup" onsubmit="return false;">
                        <input type="email" placeholder="Your email" aria-label="Your email">
                        <button type="submit">Sign Up</button>
                    </form>

                    <h3>Select Country</h3>

                    <select aria-label="Select Country">
                        <option>🇺🇸 United States</option>
                        <option>🇨🇦 Canada</option>
                    </select>
                </div>

            </div>

            <div class="footer-bottom">

                <p>© 2026 Keurig Green Mountain, Inc. - All Rights Reserved</p>

                <div class="footer-legal">
                    <a href="https://www.keurig.com/content/terms-and-conditions">Terms of Use</a>
                    <span>•</span>
                    <a href="https://www.keurig.com/content/privacy-policy">Privacy Policy</a>
                    <span>•</span>
                    <a href="#">Modern Slavery Act</a>
                </div>

                <p class="footer-trademark">
                    All trademarks are the property of their respective owners, used with permission.
                </p>

            </div>

        </footer>
    `;
}

export function init() {
    const accountButton = document.querySelector(".account-trigger");
    const accountPanel = document.querySelector(".account-panel");
    const accountOverlay = document.querySelector(".account-overlay");
    const closeButton = document.querySelector(".account-close");
    const accountContent = document.querySelector(".account-panel-content");

    if (
        accountButton &&
        accountPanel &&
        accountOverlay &&
        closeButton &&
        accountContent
    ) {
        function openAccountPanel() {
            accountPanel.classList.add("active");
            accountOverlay.classList.add("active");
        }

        function closeAccountPanel() {
            accountPanel.classList.remove("active");
            accountOverlay.classList.remove("active");
        }

        accountButton.addEventListener("click", openAccountPanel);
        closeButton.addEventListener("click", closeAccountPanel);
        accountOverlay.addEventListener("click", closeAccountPanel);

        onAuthStateChanged(auth, (user) => {
            if (user) {
                accountContent.innerHTML = `
                    <div class="account-welcome">

                        <h3>Welcome Back!</h3>

                        <p class="account-user-email">
                            ${user.email}
                        </p>

                        <p>
                            You are signed in to your Keurig account.
                        </p>

                        <button
                            type="button"
                            class="account-signout"
                            id="account-signout"
                        >
                            Sign Out
                        </button>

                    </div>
                `;

                const signOutButton = document.querySelector("#account-signout");

                signOutButton.addEventListener("click", async () => {
                    try {
                        await signOut(auth);
                        closeAccountPanel();
                    } catch (error) {
                        console.error("Sign out error:", error);
                    }
                });

            } else {
                accountContent.innerHTML = `
                    <a href="#login" class="account-signin">
                        Sign In or Create Account
                    </a>

                    <div class="account-promotion">
                        <img
                            src="./images/coupon.jpg"
                            alt="Keurig promotional offer"
                        >
                    </div>
                `;
            }
        });
    }

    function updateCartDisplay() {
        const cartCount = document.querySelector(".cart-count");

        if (cartCount) {
            cartCount.textContent = getCartCount();
        }
    }

    updateCartDisplay();

    const buyButtons = document.querySelectorAll(".buy-button");

    buyButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const productId = button.dataset.id;

            addToCart(productId);
            updateCartDisplay();

            button.textContent = "ADDED TO CART";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = "BUY NOW";
                button.disabled = false;
            }, 1200);
        });
    });
}
