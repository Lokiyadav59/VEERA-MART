// ===================================
// VEERA MART - VEERA YADAV
// Complete Shopping Website Script
// ===================================

const products = [
    { id: 1, name: "Wireless Headphones", price: 999, image: "images/headphones.jpg" },
    { id: 2, name: "Smart Watch", price: 1499, image: "images/watch.jpg" },
    { id: 3, name: "Stylish Shoes", price: 1999, image: "images/shoes.jpg" },
    { id: 4, name: "Travel Backpack", price: 799, image: "images/backpack.jpg" },
    { id: 5, name: "Smartphone", price: 12999, image: "images/smartphone.jpg" },
    { id: 6, name: "Digital Camera", price: 5999, image: "images/camera.jpg" },
    { id: 7, name: "Sunglasses", price: 499, image: "images/sunglasses.jpg" },
    { id: 8, name: "Bluetooth Speaker", price: 1299, image: "images/speaker.jpg" }
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("veeraOrders")) || [];

// ===================================
// DISPLAY PRODUCTS
// ===================================

function displayProducts(items = products) {
    const list = document.getElementById("productList");
    if (!list) return;

    list.innerHTML = items.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price.toLocaleString("en-IN")}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="showProductDetails(${p.id})">View Details</button>
        </div>
    `).join("");
}

// ===================================
// CART
// ===================================

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    alert(product.name + " added to cart!");
}

function updateCartCount() {
    const count = document.getElementById("cartCount");

    if (count) {
        count.textContent = cart.reduce(
            (sum, p) => sum + p.quantity, 0
        );
    }
}

function getTotal() {
    return cart.reduce(
        (sum, p) => sum + p.price * p.quantity, 0
    );
}

// ===================================
// POPUP
// ===================================

function showPopup(content) {
    closeCart();

    const popup = document.createElement("div");
    popup.id = "veeraPopup";

    popup.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.75);
        display:flex;
        align-items:center;
        justify-content:center;
        z-index:99999;
        padding:15px;
        overflow:auto;
    `;

    popup.innerHTML = `
        <div style="
            background:white;
            color:#222;
            padding:25px;
            border-radius:15px;
            width:100%;
            max-width:500px;
            max-height:90vh;
            overflow:auto;
            position:relative;
        ">
            <button onclick="closeCart()"
                style="position:absolute;right:12px;top:10px">
                ✖
            </button>
            ${content}
        </div>
    `;

    document.body.appendChild(popup);
}

function closeCart() {
    const popup = document.getElementById("veeraPopup");
    if (popup) popup.remove();
}

// ===================================
// SHOW CART
// ===================================

function showCart() {
    if (!cart.length) {
        alert("Your cart is empty!");
        return;
    }

    const rows = cart.map(p => `
        <div style="
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:10px;
            margin:12px 0;
        ">
            <span>${p.name} - ₹${p.price} × ${p.quantity}</span>

            <span>
                <button onclick="changeQuantity(${p.id},-1)">−</button>
                ${p.quantity}
                <button onclick="changeQuantity(${p.id},1)">+</button>
            </span>
        </div>
    `).join("");

    showPopup(`
        <h2>🛒 Your Shopping Cart</h2>
        ${rows}
        <h3>Total: ₹${getTotal().toLocaleString("en-IN")}</h3>
        <button onclick="showCheckout()">Proceed to Checkout</button>
        <button onclick="closeCart()">Continue Shopping</button>
    `);
}

function changeQuantity(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    updateCartCount();
    closeCart();

    if (cart.length) {
        showCart();
    } else {
        alert("Your cart is empty!");
    }
}

// ===================================
// CHECKOUT AND DEMO PAYMENT
// ===================================

function showCheckout() {
    if (!cart.length) return;

    showPopup(`
        <h2>📦 Checkout</h2>

        <form id="checkoutForm">

            <label>Customer Name</label>
            <input id="customerName" required
                placeholder="Enter your name"
                style="width:100%;padding:12px;margin:8px 0">

            <label>Mobile Number</label>
            <input id="customerMobile"
                type="tel"
                pattern="[0-9]{10}"
                maxlength="10"
                required
                placeholder="10 digit mobile number"
                style="width:100%;padding:12px;margin:8px 0">

            <label>Delivery Address</label>
            <textarea id="customerAddress"
                required
                placeholder="Enter full address"
                style="width:100%;padding:12px;margin:8px 0"></textarea>

            <h3>Choose Payment Method</h3>

            <label>
                <input type="radio" name="payment" value="UPI" required>
                UPI
            </label><br>

            <label>
                <input type="radio" name="payment" value="Google Pay">
                Google Pay
            </label><br>

            <label>
                <input type="radio" name="payment" value="PhonePe">
                PhonePe
            </label><br>

            <label>
                <input type="radio" name="payment" value="Debit/Credit Card">
                Debit / Credit Card
            </label><br>

            <label>
                <input type="radio" name="payment" value="Cash on Delivery">
                Cash on Delivery
            </label>

            <hr>

            <h3>Order Total: ₹${getTotal().toLocaleString("en-IN")}</h3>

            <p style="color:#b45309">
                Demo project only. No real payment will be charged.
            </p>

            <button type="submit"
                style="
                    width:100%;
                    padding:13px;
                    background:#10233f;
                    color:white;
                ">
                Pay Now / Place Order
            </button>

        </form>
    `);

    document.getElementById("checkoutForm")
        .addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const mobile = document.getElementById("customerMobile").value.trim();
        const address = document.getElementById("customerAddress").value.trim();
        const payment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!payment) {
            alert("Please select a payment method.");
            return;
        }

        const order = {
            id: "VM" + Date.now().toString().slice(-8),
            name: name,
            mobile: mobile,
            address: address,
            payment: payment.value,

            items: cart.map(p => ({
                name: p.name,
                price: p.price,
                quantity: p.quantity
            })),

            total: getTotal(),
            date: new Date().toLocaleString("en-IN"),
            status: "Order Placed"
        };

        orders.unshift(order);

        localStorage.setItem(
            "veeraOrders",
            JSON.stringify(orders)
        );

        cart = [];
        updateCartCount();

        showPopup(`
            <div style="text-align:center">
                <h1 style="color:green">✅ Order Successful!</h1>
                <h2>Thank you, ${escapeHTML(name)}!</h2>
                <p>Order ID: ${order.id}</p>
                <h2>Total: ₹${order.total.toLocaleString("en-IN")}</h2>
                <p>Payment: ${escapeHTML(order.payment)}</p>
                <p style="color:#b45309">
                    Demo confirmation. No money was collected.
                </p>

                <button onclick="showOrders()">View My Orders</button>
                <button onclick="closeCart()">Continue Shopping</button>
            </div>
        `);
    });
}

// ===================================
// MY ORDERS
// ===================================

function showOrders() {
    orders = JSON.parse(localStorage.getItem("veeraOrders")) || [];

    if (!orders.length) {
        showPopup(`
            <h2>📦 My Orders</h2>
            <p>No orders yet!</p>
            <p>Start shopping at VEERA MART.</p>
        `);
        return;
    }

    const orderHTML = orders.map(order => `
        <div style="
            border:1px solid #ccc;
            border-radius:10px;
            padding:15px;
            margin:15px 0;
        ">
            <h3>Order ID: ${escapeHTML(order.id)}</h3>
            <p><b>Date:</b> ${escapeHTML(order.date)}</p>
            <p><b>Customer:</b> ${escapeHTML(order.name)}</p>

            <p><b>Products:</b></p>

            ${order.items.map(item => `
                <p>
                    ${escapeHTML(item.name)} × ${item.quantity}
                    — ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
            `).join("")}

            <p><b>Total:</b> ₹${order.total.toLocaleString("en-IN")}</p>
            <p><b>Payment:</b> ${escapeHTML(order.payment)}</p>

            <p>
                <b>Status:</b>
                <span style="color:green">
                    ${escapeHTML(order.status)}
                </span>
            </p>
        </div>
    `).join("");

    showPopup(`
        <h2>📦 My Orders</h2>
        ${orderHTML}
        <button onclick="closeCart()">Close</button>
    `);
}

// ===================================
// PRODUCT DETAILS
// ===================================

function showProductDetails(id) {
    const p = products.find(item => item.id === id);
    if (!p) return;

    showPopup(`
        <h2>${escapeHTML(p.name)}</h2>

        <img src="${p.image}" alt="${p.name}"
            style="
                width:100%;
                max-height:200px;
                object-fit:contain;
            ">

        <h3>Price: ₹${p.price.toLocaleString("en-IN")}</h3>

        <button onclick="closeCart();addToCart(${p.id})">
            Add to Cart
        </button>
    `);
}

// ===================================
// SEARCH
// ===================================

function searchProducts() {
    const input = document.getElementById("searchInput");
    const term = input.value.toLowerCase().trim();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(term)
    );

    displayProducts(filtered);

    if (!filtered.length) {
        document.getElementById("productList").innerHTML =
            "<p>No products found.</p>";
    }
}

// ===================================
// LOGIN SYSTEM - DEMO
// User ID: veera
// Password: 12345
// ===================================

function showLogin() {

    if (sessionStorage.getItem("veeraLoggedIn") === "true") {
        showPopup(`
            <h2>👋 Welcome to VEERA MART!</h2>
            <p>You are logged in as <b>veera</b>.</p>
            <button onclick="logoutUser()">Logout</button>
        `);
        return;
    }

    showPopup(`
        <h2>🔐 VEERA MART Login</h2>

        <form id="loginForm">

            <label>User ID</label>
            <input id="loginUser"
                required
                placeholder="Enter User ID"
                style="width:100%;padding:12px;margin:10px 0">

            <label>Password</label>
            <input id="loginPassword"
                type="password"
                required
                placeholder="Enter Password"
                style="width:100%;padding:12px;margin:10px 0">

            <p id="loginError" style="color:red"></p>

            <button type="submit">Login</button>

        </form>

        <p style="color:#777;font-size:13px">
            Demo login for VEERA MART project.
        </p>
    `);

    document.getElementById("loginForm")
        .addEventListener("submit", function(e) {

        e.preventDefault();

        const user = document.getElementById("loginUser").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (user === "veera" && password === "12345") {

            sessionStorage.setItem("veeraLoggedIn", "true");

            showPopup(`
                <h2 style="color:green">✅ Login Successful!</h2>
                <h3>Welcome to VEERA MART!</h3>
                <p>Logged in as VEERA.</p>
                <button onclick="closeCart()">Continue Shopping</button>
            `);

        } else {

            document.getElementById("loginError").textContent =
                "❌ Incorrect User ID or Password!";

        }
    });
}

// ===================================
// LOGOUT
// ===================================

function logoutUser() {
    sessionStorage.removeItem("veeraLoggedIn");

    showPopup(`
        <h2>✅ Logged Out Successfully!</h2>
        <button onclick="closeCart()">Close</button>
    `);
}

// ===================================
// SAFE TEXT
// ===================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ===================================
// GLOBAL FUNCTIONS
// ===================================

window.addToCart = addToCart;
window.showCart = showCart;
window.showCheckout = showCheckout;
window.changeQuantity = changeQuantity;
window.closeCart = closeCart;
window.showProductDetails = showProductDetails;
window.searchProducts = searchProducts;
window.showOrders = showOrders;
window.showLogin = showLogin;
window.logoutUser = logoutUser;

// ===================================
// START WEBSITE
// ===================================

displayProducts();
updateCartCount();