let cart = [];

function addToCart(id, name, price) {
    // Check if item already exists in the cart
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }

    updateCartCount();
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cart-count").textContent = cartCount;
}

function viewCart() {
    const cartModal = document.getElementById("cart-modal");
    const cartItemsDiv = document.getElementById("cart-items");
    const totalPriceDiv = document.getElementById("total-price");

    // Clear current cart items
    cartItemsDiv.innerHTML = '';

    let total = 0;
    cart.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.textContent = `${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
        cartItemsDiv.appendChild(itemElement);
        total += item.price * item.quantity;
    });

    totalPriceDiv.textContent = total.toFixed(2);
    cartModal.style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}
