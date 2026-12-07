import products from "../data/products.json";

const CART_KEY = "keurig-cart";

export function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

export function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(productId) {
    const cart = getCart();

    const existingItem = cart.find(
        item => String(item.id) === String(productId)
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart(cart);
}

export function updateQuantity(productId, quantity) {
    let cart = getCart();

    if (quantity <= 0) {
        cart = cart.filter(
            item => String(item.id) !== String(productId)
        );
    } else {
        cart = cart.map(item =>
            String(item.id) === String(productId)
                ? { ...item, quantity }
                : item
        );
    }

    saveCart(cart);
}

export function removeFromCart(productId) {
    const cart = getCart().filter(
        item => String(item.id) !== String(productId)
    );

    saveCart(cart);
}

export function clearCart() {
    localStorage.removeItem(CART_KEY);
}

export function getCartCount() {
    return getCart().reduce(
        (total, item) => total + item.quantity,
        0
    );
}

export function getCartProducts() {
    const cart = getCart();

    return cart.map(item => {
        const product = products.CoffeeMakers.find(
            coffeeMaker => String(coffeeMaker.id) === String(item.id)
        );

        return product
            ? { ...product, quantity: item.quantity }
            : null;
    }).filter(Boolean);
}
