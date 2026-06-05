// SPORTIFY JAVASCRIPT
// Images are now set directly in the HTML files as <img> tags.
// To change a product image, find the <img> tag in the HTML and update the src attribute.

/* ─── CART ─────────────────────────────────────────────────────────── */

function getCart() {
    return JSON.parse(localStorage.getItem("sportifyCart") || "[]");
}

function saveCart(cart) {
    localStorage.setItem("sportifyCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const count = getCart().reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("#cartCount").forEach(el => el.textContent = count);
}

function addToCart(name, price, img) {
    const cart = getCart();
    const found = cart.find(item => item.name === name);
    if (found) {
        found.qty += 1;
    } else {
        cart.push({ name, price, qty: 1, img: img || "" });
    }
    saveCart(cart);
    alert(name + " added to cart.");
}

function removeCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

/* ─── CART PAGE ─────────────────────────────────────────────────────── */

function renderCart() {
    const box = document.getElementById("cartItems");
    if (!box) return;

    const cart = getCart();
    if (cart.length === 0) {
        box.innerHTML = `
            <div class="summary-card p-4">
                <h4 class="fw-black">Your cart is empty</h4>
                <p class="text-muted">Start shopping to add products here.</p>
                <a href="men.html" class="btn btn-dark">Shop Now</a>
            </div>`;
    } else {
        box.innerHTML = cart.map((item, index) => `
            <div class="cart-row">
                <img src="${item.img}" alt="${item.name}">
                <div class="flex-grow-1">
                    <h5 class="fw-black">${item.name}</h5>
                    <p class="mb-1 text-muted">Quantity: ${item.qty}</p>
                    <strong>BTN ${(item.price * item.qty).toLocaleString()}</strong>
                </div>
                <button class="btn btn-outline-dark btn-sm" onclick="removeCart(${index})">Remove</button>
            </div>`).join("");
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const subtotalEl = document.getElementById("subtotal");
    const totalEl    = document.getElementById("total");
    if (subtotalEl) subtotalEl.textContent = "BTN " + subtotal.toLocaleString();
    if (totalEl)    totalEl.textContent    = "BTN " + subtotal.toLocaleString();
}

/* ─── SEARCH & SORT (men.html / women.html) ─────────────────────────── */
// Works by reading product cards already rendered in the HTML.

function initSearchSort() {
    const grid   = document.getElementById("productGrid");
    const search = document.getElementById("productSearch");
    const sort   = document.getElementById("sortProducts");
    if (!grid || (!search && !sort)) return;

    function filterSort() {
        const term = search ? search.value.toLowerCase() : "";
        const cards = Array.from(grid.querySelectorAll(".col-md-6, .col-lg-4"));

        cards.forEach(col => {
            const name     = col.querySelector("h5")  ? col.querySelector("h5").textContent.toLowerCase()  : "";
            const category = col.querySelector(".text-muted") ? col.querySelector(".text-muted").textContent.toLowerCase() : "";
            col.style.display = (!term || name.includes(term) || category.includes(term)) ? "" : "none";
        });

        if (sort && sort.value) {
            const visible = cards.filter(c => c.style.display !== "none");
            visible.sort((a, b) => {
                const pa = parseFloat(a.querySelector(".price")?.textContent.replace(/[^0-9]/g, "") || 0);
                const pb = parseFloat(b.querySelector(".price")?.textContent.replace(/[^0-9]/g, "") || 0);
                return sort.value === "low" ? pa - pb : pb - pa;
            });
            visible.forEach(col => grid.appendChild(col));
        }
    }

    if (search) search.addEventListener("input", filterSort);
    if (sort)   sort.addEventListener("change", filterSort);
}

/* ─── MISC ACTIONS ──────────────────────────────────────────────────── */

function notifyLaunch() {
    alert("You will be notified about the new launch.");
}

function loginUser(event) {
    event.preventDefault();
    alert("Login successful.");
}

function signupUser(event) {
    event.preventDefault();
    alert("Account created successfully.");
}

function placeOrder(event) {
    event.preventDefault();
    alert("Your order has been placed successfully.");
    localStorage.removeItem("sportifyCart");
    updateCartCount();
}

function trackOrder(event) {
    event.preventDefault();
    alert("Your order is being processed.");
}

/* ─── INIT ──────────────────────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    initSearchSort();
    renderCart();
});
