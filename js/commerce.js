/* =========================================
   CART
========================================= */

function addToCart(id, quantity = 1, variant = "Standard") {
    const user = getCurrentUser();

    // Guests cannot modify a cart; authentication is required first.
    if (!user) {
        requestAuthentication("Please log in or create an account before adding products to your shopping bag.", currentPage);
        return;
    }

    const product = products.find(item => item.id === Number(id));

    if (!product || getStock(product) < 1) {
        showToast("This product is currently unavailable.");
        return;
    }

    if (!Array.isArray(user.cart)) {
        user.cart = [];
    }

    const existing = user.cart.find(item => item.id === product.id && (item.variant || "Standard") === variant);
    const currentQuantity = user.cart.filter(item => item.id === product.id).reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

    if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1 || currentQuantity + Number(quantity) > getStock(product)) {
        showToast("You have reached the available stock.");
        return;
    }

    if (existing) {
        existing.quantity += Number(quantity);
    } else {
        user.cart.push({ id: product.id, quantity: Number(quantity), variant: variant || "Standard" });
    }

    if (!saveDatabase()) return;

    updateCartCount();
    showToast("Product added to cart.");
}

function updateCartCount() {
    const user = getCurrentUser();

    const count = user
        ? (user.cart || []).reduce((total, item) => {
            return total + Math.max(0, Number(item.quantity) || 0);
        }, 0)
        : 0;

    const element = document.getElementById("cart-count");

    if (element) {
        element.textContent = count;
    }
}

function cartTotal(user) {
    if (!user || !Array.isArray(user.cart)) return 0;

    return user.cart.reduce((total, item) => {
        const product = products.find(product => product.id === Number(item.id));

        return total + (
            product
                ? product.price * Math.max(0, Number(item.quantity) || 0)
                : 0
        );
    }, 0);
}

function cartPage() {
    const user = getCurrentUser();

    if (!user) {
        authReturnPage = "checkout";
        return loginRequired();
    }

    if (!user.cart.length) {
        return emptyState(
            "Your cart is empty.",
            "Start exploring our collection.",
            "shop"
        );
    }

    const validItems = user.cart.filter(item =>
        products.some(product => product.id === Number(item.id))
    );

    const rows = validItems.map(item => {
        const product = products.find(p => p.id === Number(item.id));

        if (!product) return "";

        return `
            <div class="cart-row">
                <div class="cart-product">
                    ${productImageMarkup(product, "cart-thumb")}

                    <div>
                        <strong>${escapeHTML(product.name)}</strong>
                        <p>${peso(product.price)}</p>
                        <small>${escapeHTML(product.brand)} · ${escapeHTML(item.variant || "Standard")}</small>
                    </div>
                </div>

                <input
                    type="number"
                    min="1"
                    max="${getStock(product)}"
                    value="${item.quantity}"
                    ${getStock(product) < 1 ? "disabled" : ""}
                    onchange="changeQuantity(${product.id}, this.value, ${escapeHTML(JSON.stringify(item.variant || "Standard"))})"
                    aria-label="Quantity for ${escapeHTML(product.name)}"
                >

                <strong>${peso(product.price * item.quantity)}</strong>

                <button
                    class="secondary-btn danger-btn"
                    type="button"
                    onclick="removeFromCart(${product.id}, ${escapeHTML(JSON.stringify(item.variant || "Standard"))})"
                >
                    Remove
                </button>
            </div>
        `;
    }).join("");

    const total = cartTotal(user);

    return `
        <section class="section container">
            <div class="section-heading">
                <h2>Shopping Cart</h2>
                <p>Review your selected products.</p>
            </div>

            <div class="content-card">
                ${rows}

                <div class="summary-line summary-total">
                    <span>Total</span>
                    <span>${peso(total)}</span>
                </div>

                <button
                    class="primary-btn"
                    type="button"
                    onclick="navigate('checkout')"
                >
                    Proceed to Checkout
                </button>
            </div>
        </section>
    `;
}

function changeQuantity(id, value, variant = "Standard") {
    const user = getCurrentUser();

    if (!user) return;

    const item = user.cart.find(entry => Number(entry.id) === Number(id) && (entry.variant || "Standard") === variant);
    const product = products.find(entry => entry.id === Number(id));

    if (!item || !product) return;

    const quantity = Math.floor(Number(value));
    const stock = getStock(product);

    if (stock < 1) {
        item.quantity = 0;
    } else if (!Number.isFinite(quantity) || quantity < 1) {
        item.quantity = 1;
    } else {
        const otherVariantQuantity = user.cart.filter(entry => Number(entry.id) === Number(id) && entry !== item).reduce((sum, entry) => sum + (Number(entry.quantity) || 0), 0);
        item.quantity = Math.min(quantity, Math.max(0, stock - otherVariantQuantity));
        if (item.quantity < quantity) showToast("Quantity adjusted to the remaining available stock.");
    }

    if (item.quantity <= 0) {
        user.cart = user.cart.filter(entry => !(Number(entry.id) === Number(id) && (entry.variant || "Standard") === variant));
    }

    saveDatabase();
    renderPage();
}

function removeFromCart(id, variant = "Standard") {
    const user = getCurrentUser();

    if (!user) return;

    user.cart = user.cart.filter(item => !(Number(item.id) === Number(id) && (item.variant || "Standard") === variant));

    if (!saveDatabase()) return;

    renderPage();
    showToast("Product removed from cart.");
}

/* =========================================
   WISHLIST
========================================= */

function addToWishlist(id) {
    const user = getCurrentUser();

    if (!user) {
        requestAuthentication("Please log in or create an account to save products to your wishlist.", currentPage);
        return;
    }

    if (!Array.isArray(user.wishlist)) {
        user.wishlist = [];
    }

    if (!user.wishlist.includes(Number(id))) {
        user.wishlist.push(Number(id));

        if (saveDatabase()) {
            showToast("Added to your wishlist.");
        }
    } else {
        showToast("This product is already in your wishlist.");
    }
}

function wishlistPage() {
    const user = getCurrentUser();

    if (!user) return loginRequired();

    const wishlist = user.wishlist || [];

    const savedProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    if (!savedProducts.length) {
        return emptyState(
            "Your wishlist is empty.",
            "Save your favorite products here.",
            "shop"
        );
    }

    return `
        <section class="section container">
            <div class="section-heading">
                <h2>My Wishlist</h2>
                <p>Your saved beauty favorites.</p>
            </div>

            <div class="product-grid">
                ${savedProducts.map(product => `
                    <article class="product-card">
                        ${productImageMarkup(product)}

                        <div class="product-info">
                            <span class="product-brand">${escapeHTML(product.brand)}</span>
                            <h3>${escapeHTML(product.name)}</h3>
                            <p class="product-price">${peso(product.price)}</p>

                            ${stockLabel(product)}

                            <div class="product-actions">
                                <button
                                    class="add-btn"
                                    type="button"
                                    onclick="addToCart(${product.id})"
                                >
                                    Add to Cart
                                </button>

                                <button
                                    class="wish-btn"
                                    type="button"
                                    onclick="removeFromWishlist(${product.id})"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </article>
                `).join("")}
            </div>
        </section>
    `;
}

function removeFromWishlist(id) {
    const user = getCurrentUser();

    if (!user) return;

    user.wishlist = (user.wishlist || []).filter(
        item => Number(item) !== Number(id)
    );

    if (!saveDatabase()) return;

    renderPage();
    showToast("Removed from wishlist.");
}

/* =========================================
   CHECKOUT
========================================= */

function checkoutPage() {
    const user = getCurrentUser();

    if (!user) return loginRequired();

    if (!user.cart.length) {
        return emptyState(
            "Your cart is empty.",
            "Add products before checking out.",
            "shop"
        );
    }

    const subtotal = cartTotal(user);
    const shipping = subtotal >= 1500 ? 0 : 100;

    return `
        <section class="section container">
            <div class="section-heading">
                <h2>Checkout</h2>
                <p>Complete your order details.</p>
            </div>

            <div class="checkout-layout">

                <div class="content-card">
                    <h3>Delivery Information</h3>

                    <form id="checkout-form" onsubmit="placeOrder(event)">

                        <label for="checkout-full-name">Full Name</label>

                        <input
                            class="form-input"
                            id="checkout-full-name"
                            name="fullName"
                            type="text"
                            value="${escapeHTML(user.firstName + " " + user.lastName)}"
                            required
                        >

                        <label for="checkout-email">Email Address</label>

                        <input
                            class="form-input"
                            id="checkout-email"
                            type="email"
                            name="email"
                            value="${escapeHTML(user.email)}"
                            required
                        >

                        <label for="checkout-mobile">Mobile Number</label>

                        <input
                            class="form-input"
                            id="checkout-mobile"
                            name="mobile"
                            type="tel"
                            value="${escapeHTML(user.mobile)}"
                            pattern="09[0-9]{9}"
                            maxlength="11"
                            required
                        >

                        <label for="checkout-address">Complete Address</label>

                        <input
                            class="form-input"
                            id="checkout-address"
                            name="address"
                            value="${escapeHTML(user.address || "")}"
                            placeholder="House number, street, barangay, city"
                            required
                        >

                        <label for="checkout-delivery">Delivery Method</label>

                        <select
                            class="form-input"
                            id="checkout-delivery"
                            name="delivery"
                            onchange="updateCheckoutTotals()"
                            required
                        >
                            <option value="Standard Delivery">Standard Delivery · ₱100</option>
                            <option value="Express Delivery">Express Delivery · ₱180</option>
                            <option value="Store Pickup">Store Pickup · Free</option>
                        </select>

                        <label for="checkout-payment">Payment Method</label>

                        <select
                            class="form-input"
                            id="checkout-payment"
                            name="payment"
                            required
                        >
                            <option value="Cash on Delivery">Cash on Delivery</option>
                            <option value="E-Wallet">E-Wallet</option>
                        </select>

                        <button class="primary-btn" type="submit">
                            Place Order
                        </button>
                    </form>
                </div>

                <div class="content-card">
                    <h3>Order Summary</h3>
                    <div class="checkout-review-items">
                        ${user.cart.map(item => {
                            const product = products.find(entry => entry.id === Number(item.id));
                            if (!product) return "";
                            const quantity = Math.max(1, Number(item.quantity) || 1);
                            return `<div class="summary-line checkout-review-item"><span>${escapeHTML(product.name)}${item.variant && item.variant !== "Standard" ? ` · ${escapeHTML(item.variant)}` : ""} × ${quantity}</span><strong>${peso(product.price * quantity)}</strong></div>`;
                        }).join("")}
                    </div>
                    <div class="summary-line">
                        <span>Subtotal</span>
                        <span>${peso(subtotal)}</span>
                    </div>

                    <div class="summary-line">
                        <span>Shipping Fee</span>
                        <span id="checkout-shipping">
                            ${shipping === 0 ? "FREE" : peso(shipping)}
                        </span>
                    </div>

                    <div class="summary-line summary-total">
                        <span>Total</span>
                        <span id="checkout-total">${peso(subtotal + shipping)}</span>
                    </div>

                    <p style="font-size:11px;color:var(--muted);margin-top:15px;">
                        Standard delivery is free for orders worth ₱1,500 or more.
                        Express and pickup rates are shown above.
                    </p>
                </div>

            </div>
        </section>
    `;
}

function updateCheckoutTotals() {
    const user = getCurrentUser();

    if (!user) return;

    const subtotal = cartTotal(user);

    const method =
        document.getElementById("checkout-delivery")?.value ||
        "Standard Delivery";

    const shipping =
        method === "Store Pickup"
            ? 0
            : method === "Express Delivery"
                ? 180
                : subtotal >= 1500
                    ? 0
                    : 100;

    const shippingNode = document.getElementById("checkout-shipping");
    const totalNode = document.getElementById("checkout-total");

    if (shippingNode) {
        shippingNode.textContent = shipping === 0 ? "FREE" : peso(shipping);
    }

    if (totalNode) {
        totalNode.textContent = peso(subtotal + shipping);
    }
}

function placeOrder(event) {
    event.preventDefault();

    if (checkoutInProgress) return;

    const user = getCurrentUser();

    if (!user) {
        requestAuthentication("Please log in or create an account before placing an order.", "checkout");
        return;
    }

    const form = event.target;

    if (!form.reportValidity()) return;

    const submitButton = form.querySelector('button[type="submit"]');

    checkoutInProgress = true;

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Processing...";
    }

    try {
        if (!user.cart.length) {
            throw new Error("Your cart is empty.");
        }

        const requestedByProduct = user.cart.reduce((totals, entry) => {
            const key = Number(entry.id);
            totals[key] = (totals[key] || 0) + Number(entry.quantity || 0);
            return totals;
        }, {});
        const items = user.cart.map(entry => {
            const product = products.find(p => p.id === Number(entry.id));
            const quantity = Number(entry.quantity);

            if (
                !product ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                requestedByProduct[Number(entry.id)] > getStock(product)
            ) {
                throw new Error(
                    `${product?.name || "An item"} no longer has enough stock. Please review your cart.`
                );
            }

            return {
                id: product.id,
                title: product.name,
                brand: product.brand,
                unitPrice: product.price,
                quantity,
                variant: entry.variant || "Standard",
                image: product.image
            };
        });

        const subtotal = items.reduce((sum, item) => {
            return sum + item.unitPrice * item.quantity;
        }, 0);

        const delivery = form.elements.namedItem("delivery").value;

        const shipping =
            delivery === "Store Pickup"
                ? 0
                : delivery === "Express Delivery"
                    ? 180
                    : subtotal >= 1500
                        ? 0
                        : 100;

        const fullName = form.elements.namedItem("fullName").value.trim();
        const email = form.elements.namedItem("email").value.trim();
        const mobile = form.elements.namedItem("mobile").value.trim();
        const address = form.elements.namedItem("address").value.trim();
        const payment = form.elements.namedItem("payment").value;

        if (!/^09\d{9}$/.test(mobile)) {
            throw new Error("Please enter a valid 11-digit Philippine mobile number.");
        }

        if (!fullName || !email || !address) {
            throw new Error("Please complete all required delivery information.");
        }

        const order = {
            id: "BB-" + Date.now() + "-" +
                Math.random().toString(36).slice(2, 6).toUpperCase(),

            date: new Date().toLocaleString("en-PH"),
            items,
            subtotal,
            shipping,
            total: subtotal + shipping,
            status: payment === "Cash on Delivery" ? "Pending" : "Paid/Processing",

            customer: {
                fullName,
                email,
                mobile,
                address,
                delivery,
                payment
            }
        };

        // Save previous data so a failed local save can be rolled back.
        const previousInventory = { ...database.inventory };
        const previousCart = [...user.cart];
        const previousOrders = [...user.orders];

        Object.entries(requestedByProduct).forEach(([productId, quantity]) => {
            database.inventory[productId] = getStock(products.find(p => p.id === Number(productId))) - quantity;
        });

        user.orders.unshift(order);
        user.cart = [];

        if (!saveDatabase()) {
            database.inventory = previousInventory;
            user.cart = previousCart;
            user.orders = previousOrders;

            throw new Error("Your order could not be saved. Please try again.");
        }

        updateCartCount();

        showToast("Your order has been placed!");
        navigate("orders");

    } catch (error) {
        showToast(error.message || "Unable to place your order.");

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Place Order";
        }

    } finally {
        checkoutInProgress = false;
    }
}

/* =========================================
   ORDERS AND RECEIPTS
========================================= */

function ordersPage() {
    const user = getCurrentUser();

    if (!user) return loginRequired();

    if (!user.orders.length) {
        return emptyState(
            "No orders yet.",
            "Your placed orders will appear here.",
            "shop"
        );
    }

    return `
        <section class="section container">
            <div class="section-heading">
                <h2>My Orders</h2>
                <p>Keep track of your purchases.</p>
            </div>

            ${user.orders.map(order => `
                <div class="content-card">

                    <div class="order-row">
                        <div>
                            <strong>${escapeHTML(order.id)}</strong>

                            <p style="font-size:12px;color:var(--muted);">
                                ${escapeHTML(order.date)}
                            </p>
                        </div>

                        <span class="status-pill">
                            ${escapeHTML(order.status === "Processing" ? "Paid/Processing" : order.status)}
                        </span>
                    </div>

                    ${(order.items || []).map(item => {
                        const product = products.find(p => p.id === Number(item.id));
                        const name = item.title || product?.name || "Product";
                        const price = Number(item.unitPrice ?? product?.price ?? 0);
                        const quantity = Number(item.quantity) || 0;
                        const imagePath = item.image || product?.image || "";

                        return `
                            <div class="order-item-row">
                                <div class="order-item-product">
                                    ${imagePath ? `
                                        <img
                                            src="${escapeHTML(imagePath)}"
                                            alt="${escapeHTML(name)}"
                                            class="order-item-image"
                                            onerror="this.style.display='none'"
                                        >
                                    ` : ""}

                                    <span class="order-item-name">
                                        ${escapeHTML(name)}${item.variant && item.variant !== "Standard" ? ` · ${escapeHTML(item.variant)}` : ""} × ${quantity}
                                    </span>
                                </div>

                                <span class="order-item-price">
                                    ${peso(price)} each
                                </span>

                                <strong>
                                    ${peso(price * quantity)}
                                </strong>
                            </div>
                        `;
                    }).join("")}

                    <div class="summary-line">
                        <span>Subtotal</span>
                        <span>${peso(order.subtotal)}</span>
                    </div>

                    <div class="summary-line">
                        <span>Shipping</span>
                        <span>${peso(order.shipping)}</span>
                    </div>

                    <div class="summary-line summary-total">
                        <span>Order Total</span>
                        <span>${peso(order.total)}</span>
                    </div>

                    <button
                        class="secondary-btn"
                        type="button"
                        onclick="printReceipt(${escapeHTML(JSON.stringify(order.id))})"
                    >
                        Print Receipt
                    </button>
                </div>
            `).join("")}
        </section>
    `;
}

function printReceipt(orderId) {
    const user = getCurrentUser();

    if (!user) return;

    const order = user.orders.find(item => item.id === orderId);

    if (!order) {
        showToast("Order receipt could not be found.");
        return;
    }

    const customer = order.customer || {};

    const rows = (order.items || []).map(item => {
        const product = products.find(p => p.id === Number(item.id));

        const name = item.title || product?.name || "Product";
        const price = Number(item.unitPrice ?? product?.price ?? 0);
        const quantity = Number(item.quantity) || 0;

        return `
            <tr>
                <td>${escapeHTML(name)}</td>
                <td>${quantity}</td>
                <td>${peso(price)}</td>
                <td>${peso(price * quantity)}</td>
            </tr>
        `;
    }).join("");

    const popup = window.open("", "_blank", "width=760,height=800");

    if (!popup) {
        showToast("Please allow pop-ups to print your receipt.");
        return;
    }

    popup.document.open();

    popup.document.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">

            <title>Receipt ${escapeHTML(order.id)}</title>

            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    padding: 32px;
                    color: #333;
                    max-width: 800px;
                    margin: auto;
                }

                .brand {
                    color: #684454;
                    font-size: 28px;
                    font-weight: bold;
                    margin-bottom: 5px;
                }

                .subtitle {
                    color: #777;
                    margin-top: 0;
                }

                .receipt-info {
                    margin-top: 28px;
                    line-height: 1.8;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 24px;
                }

                th, td {
                    padding: 11px 8px;
                    border-bottom: 1px solid #ddd;
                    text-align: left;
                }

                th {
                    background: #f8eef2;
                    color: #684454;
                }

                .totals {
                    width: 280px;
                    margin-left: auto;
                    margin-top: 24px;
                }

                .total-line {
                    display: flex;
                    justify-content: space-between;
                    padding: 7px 0;
                }

                .grand-total {
                    border-top: 1px solid #ccc;
                    margin-top: 8px;
                    padding-top: 14px;
                    font-size: 18px;
                    font-weight: bold;
                    color: #684454;
                }

                .thank-you {
                    text-align: center;
                    margin-top: 40px;
                    color: #777;
                }

                @media print {
                    body {
                        padding: 0;
                    }

                    button {
                        display: none;
                    }
                }
            </style>
        </head>

        <body>
            <header>
                <div class="brand">Blush & Bloom</div>
                <p class="subtitle">Beauty E-Commerce Store</p>
                <h2>Order Receipt</h2>
            </header>

            <div class="receipt-info">
                <p>
                    <strong>Order ID:</strong> ${escapeHTML(order.id)}<br>
                    <strong>Date:</strong> ${escapeHTML(order.date)}<br>
                    <strong>Status:</strong> ${escapeHTML(order.status)}
                </p>

                <p>
                    <strong>Customer:</strong> ${escapeHTML(customer.fullName || "")}<br>
                    <strong>Email:</strong> ${escapeHTML(customer.email || "")}<br>
                    <strong>Mobile:</strong> ${escapeHTML(customer.mobile || "")}<br>
                    <strong>Address:</strong> ${escapeHTML(customer.address || "")}<br>
                    <strong>Delivery:</strong> ${escapeHTML(customer.delivery || "")}<br>
                    <strong>Payment:</strong> ${escapeHTML(customer.payment || "")}
                </p>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Qty</th>
                        <th>Unit Price</th>
                        <th>Line Total</th>
                    </tr>
                </thead>

                <tbody>
                    ${rows}
                </tbody>
            </table>

            <div class="totals">
                <div class="total-line">
                    <span>Subtotal</span>
                    <strong>${peso(order.subtotal)}</strong>
                </div>

                <div class="total-line">
                    <span>Shipping</span>
                    <strong>${peso(order.shipping)}</strong>
                </div>

                <div class="total-line grand-total">
                    <span>Total</span>
                    <strong>${peso(order.total)}</strong>
                </div>
            </div>

            <p class="thank-you">
                Thank you for shopping with Blush & Bloom!
            </p>

            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    popup.document.close();
}

