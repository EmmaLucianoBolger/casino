// Get cart from localStorage or create empty one
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Add item to cart (only 1 of each allowed)
function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if (!existing) {
        cart.push({ name, price });
    } else {
        alert("You can only add one of each chip!");
    }

    saveCart();
    alert(name + " added to cart ");
}

// Display cart items
function displayCart() {
    let cartContainer = document.getElementById("cart-items");
    let totalContainer = document.getElementById("total");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <p>${item.name} - €${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalContainer.innerText = "Total: €" + totl;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    displayCart();
}

// Checkout
function checkout() {
    let total = cart.reduce((sum, item) => sum + item.price, 0);

    localStorage.setItem("finalTotal", total);

    // Clear cart
    localStorage.removeItem("cart");

    // Redirect
    window.location.href = "confirmation.html";
}

// Show final total on confirmation page
function showFinalTotal() {
    let total = localStorage.getItem("finalTotal");

    if (total) {
        document.getElementById("final-total").innerText =
            "Total Spent: €" + total;
    }
}

// Run functions depending on page
displayCart();
showFinalTotal();