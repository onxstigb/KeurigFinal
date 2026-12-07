import {
    getCartProducts,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartCount
} from "../model/cart.js";

function formatPrice(price) {
    return Number(price).toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    });
}

function getSalePrice(product) {
    return Number(product.discountPrice);
}

export default function cart() {
    const products = getCartProducts();

    const totalItems = getCartCount();

    if (products.length === 0) {
        return `
            <main class="cart-page">
                <div class="cart-empty">
                    <h1>Your Shopping Cart</h1>
                    <p>Your cart is currently empty.</p>
                    <a href="#home" class="cart-continue">
                        CONTINUE SHOPPING
                    </a>
                </div>
            </main>
        `;
    }

    const subtotal = products.reduce(
        (total, product) =>
            total + Number(product.price) * product.quantity,
        0
    );

    const saleTotal = products.reduce(
        (total, product) =>
            total + getSalePrice(product) * product.quantity,
        0
    );

    const savings = subtotal - saleTotal;

    return `
        <main class="cart-page">

            <div class="cart-return-banner">
                Free & Easy Returns on All Coffee Makers
            </div>

            <div class="cart-shipping-message">
               <i class="fa-solid fa-circle-check"></i>
                FREE SHIPPING ON ALL ORDERS
            </div>

            <section class="cart-container">

                <div class="cart-items-section">

                    <div class="cart-heading">
                        <h1>My Cart (${totalItems} Items)</h1>

                        <button
                            type="button"
                            id="remove-all"
                            class="remove-all"
                        >
                            Remove All
                        </button>
                    </div>

                    <div class="cart-items">

                        ${products.map(product => `
                            <article class="cart-item">

                                <div class="cart-item-image">
                                    <img
                                        src="/${product.imgURL}"
                                        alt="${product.name}"
                                    >
                                </div>

                                <div class="cart-item-details">

                                    <h2>${product.name}</h2>

                                    <p class="cart-item-original">
                                        ${formatPrice(product.price)}
                                    </p>

                                    <p class="cart-item-sale">
                                        ${formatPrice(getSalePrice(product))}
                                    </p>

                                    <div class="cart-item-actions">

                                        <button
                                            type="button"
                                            class="save-for-later"
                                            disabled
                                        >
                                            Save For Later
                                        </button>

                                        <button
                                            type="button"
                                            class="remove-item"
                                            data-id="${product.id}"
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>

                                <div class="cart-item-quantity">

                                    <div class="quantity-control">

                                        <button
                                            type="button"
                                            class="quantity-minus"
                                            data-id="${product.id}"
                                        >
                                            −
                                        </button>

                                        <span>${product.quantity}</span>

                                        <button
                                            type="button"
                                            class="quantity-plus"
                                            data-id="${product.id}"
                                        >
                                            +
                                        </button>

                                    </div>

                                    <p>
                                        ${formatPrice(
                                            getSalePrice(product) *
                                            product.quantity
                                        )}
                                    </p>

                                </div>

                            </article>
                        `).join("")}

                    </div>

                </div>

                <aside class="cart-summary">

                    <h2>Order Summary</h2>

                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>${formatPrice(subtotal)}</span>
                    </div>

                    <div class="summary-row">
                        <span>Savings & Discounts</span>
                        <span class="summary-savings">
                            -${formatPrice(savings)}
                        </span>
                    </div>

                    <div class="summary-row">
                        <span>Limited Time Sale Price</span>
                        <span>${formatPrice(saleTotal)}</span>
                    </div>

                    <div class="summary-row">
                        <span>Shipping</span>
                        <span>FREE</span>
                    </div>

                    <div class="summary-total">
                        <strong>Order Total</strong>
                        <strong>${formatPrice(saleTotal)}</strong>
                    </div>

                    <button
                        type="button"
                        class="checkout-button"
                        disabled
                    >
                        CHECKOUT
                    </button>

                    <p class="cart-checkout-note">
                        Checkout is a visual demonstration.
                    </p>

                </aside>

            </section>

        </main>
    `;
}

export function init() {
    const app = document.querySelector("#app");

    function refreshCart() {
        app.innerHTML = cart();
        init();
    }

    // Remove all items
    const removeAllButton = document.querySelector(".remove-all");

    if (removeAllButton) {
        removeAllButton.addEventListener("click", () => {
            clearCart();
            refreshCart();
        });
    }

    // Remove individual items
    document.querySelectorAll(".remove-item").forEach((button) => {
        button.addEventListener("click", () => {
            const productId = button.dataset.id;

            removeFromCart(productId);
            refreshCart();
        });
    });

    // Decrease quantity
    document.querySelectorAll(".quantity-minus").forEach((button) => {
        button.addEventListener("click", () => {
            const productId = button.dataset.id;
            const item = getCartProducts().find(
                (product) => String(product.id) === String(productId)
            );

            if (item) {
                updateQuantity(productId, item.quantity - 1);
                refreshCart();
            }
        });
    });

    // Increase quantity
    document.querySelectorAll(".quantity-plus").forEach((button) => {
        button.addEventListener("click", () => {
            const productId = button.dataset.id;
            const item = getCartProducts().find(
                (product) => String(product.id) === String(productId)
            );

            if (item) {
                updateQuantity(productId, item.quantity + 1);
                refreshCart();
            }
        });
    });
}
