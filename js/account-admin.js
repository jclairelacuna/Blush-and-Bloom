/* =========================================
   ACCOUNT
========================================= */

function accountPage() {
    const user = getCurrentUser();

    if (!user) return loginRequired();

    return `
        <section class="section container">
            <div class="section-heading">
                <h2>My Account</h2>
                <p>Manage your personal information.</p>
            </div>

            <div class="content-card">
                <h3>Personal Information</h3>

                <form onsubmit="saveProfile(event)">
                    <label for="account-first-name">First Name</label>

                    <input
                        class="form-input"
                        id="account-first-name"
                        name="firstName"
                        value="${escapeHTML(user.firstName)}"
                        required
                    >

                    <label for="account-last-name">Last Name</label>

                    <input
                        class="form-input"
                        id="account-last-name"
                        name="lastName"
                        value="${escapeHTML(user.lastName)}"
                        required
                    >

                    <label for="account-email">Email Address</label>

                    <input
                        class="form-input"
                        id="account-email"
                        type="email"
                        name="email"
                        value="${escapeHTML(user.email)}"
                        required
                    >

                    <label for="account-mobile">Mobile Number</label>

                    <input
                        class="form-input"
                        id="account-mobile"
                        name="mobile"
                        value="${escapeHTML(user.mobile)}"
                        pattern="09[0-9]{9}"
                        maxlength="11"
                        required
                    >

                    <button class="primary-btn" type="submit">
                        Save Changes
                    </button>
                </form>
            </div>

            <div class="content-card">
                <h3>Account Options</h3>

                <div class="account-actions">
                    <button
                        class="secondary-btn"
                        type="button"
                        onclick="navigate('orders')"
                    >
                        View My Orders
                    </button>

                    <button
                        class="secondary-btn danger-btn"
                        type="button"
                        onclick="logoutUser()"
                    >
                        Log Out
                    </button>
                </div>
            </div>
        </section>
    `;
}

function saveProfile(event) {
    event.preventDefault();

    const user = getCurrentUser();

    if (!user) return;

    const form = event.target;

    const firstName = form.elements.namedItem("firstName").value.trim();
    const lastName = form.elements.namedItem("lastName").value.trim();
    const email = form.elements.namedItem("email").value.trim().toLowerCase();
    const mobile = form.elements.namedItem("mobile").value.trim();

    if (firstName.length < 2 || lastName.length < 2) {
        showToast("Please enter your first and last name.");
        return;
    }

    if (!/^09\d{9}$/.test(mobile)) {
        showToast("Please enter a valid 11-digit Philippine mobile number.");
        return;
    }

    const duplicate = database.users.find(account =>
        account.email === email && account.id !== user.id
    );

    if (duplicate) {
        showToast("This email is already being used by another account.");
        return;
    }

    const previousUser = {
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        mobile: user.mobile
    };

    user.firstName = firstName;
    user.lastName = lastName;
    user.email = email;
    user.mobile = mobile;

    if (!saveDatabase()) {
        Object.assign(user, previousUser);
        return;
    }

    showToast("Your profile has been updated.");
    renderPage();
}

function logoutUser() {
    closeAuthPrompt();
    authReturnPage = "home";
    database.currentUser = null;

    if (!saveDatabase()) return;

    showToast("You have been logged out.");
    navigate("home");
}

/* =========================================
   STORE MANAGEMENT (FRONT-END DEMO)
========================================= */

function adminSetupPage() {
    const hasAdmin = database.users.some(user => user.role === "admin");
    if (hasAdmin) {
        return `<section class="section container"><div class="empty-state"><h2>Administrator Already Configured</h2><p>An administrator account already exists in this browser demo.</p><button class="primary-btn" onclick="navigate('login')">Go to Login</button></div></section>`;
    }
    return `
        <section class="section container admin-shell">
            <div class="section-heading"><p class="eyebrow">ONE-TIME CONFIGURATION</p><h2>Set Up Store Administrator</h2><p>Create the first administrator account for this local demonstration.</p></div>
            <div class="admin-panel admin-narrow">
                <div id="admin-setup-message" class="form-message" role="alert"></div>
                <form onsubmit="createFirstAdministrator(event)" class="admin-form-grid">
                    <label>Full name<input name="name" minlength="2" maxlength="80" required autocomplete="name"></label>
                    <label>Email address<input name="email" type="email" required autocomplete="email"></label>
                    <label>Username<input name="username" minlength="3" maxlength="30" required autocomplete="username"></label>
                    <label>Password<input name="password" type="password" minlength="10" required autocomplete="new-password"></label>
                    <label>Confirm password<input name="confirmPassword" type="password" minlength="10" required autocomplete="new-password"></label>
                    <p class="admin-note">Demo limitation: this administrator role is stored in browser storage and is not secure against developer-tools tampering. Never use real credentials.</p>
                    <button class="primary-btn" type="submit">Create Administrator</button>
                </form>
            </div>
        </section>`;
}

async function createFirstAdministrator(event) {
    event.preventDefault();
    if (database.users.some(user => user.role === "admin")) {
        showToast("An administrator account already exists.");
        navigate("login");
        return;
    }
    const form = event.currentTarget;
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton?.disabled) return;
    if (submitButton) { submitButton.disabled = true; submitButton.textContent = "CREATING..."; }
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const username = String(data.get("username") || "").trim();
    const password = String(data.get("password") || "");
    const confirm = String(data.get("confirmPassword") || "");
    const message = document.getElementById("admin-setup-message");
    const fail = text => { if (message) { message.textContent = text; message.className = "form-message error"; } if (submitButton) { submitButton.disabled = false; submitButton.textContent = "Create Administrator"; } };
    if (name.length < 2 || username.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please provide a valid name, username, and email address.");
    if (password.length < 10) return fail("Use a password with at least 10 characters.");
    if (password !== confirm) return fail("The passwords do not match.");
    if (database.users.some(user => user.email === email || user.username?.toLowerCase() === username.toLowerCase())) return fail("That email or username is already registered.");
    const [firstName, ...lastParts] = name.split(/\s+/);
    let adminPasswordHash;
    try { adminPasswordHash = await hashPassword(password); }
    catch (error) { return fail(error.message || "Unable to secure the administrator password."); }
    const user = { id: `admin-${Date.now()}`, firstName, lastName: lastParts.join(" ") || "Administrator", email, username, password: adminPasswordHash, role: "admin", mobile: "", address: "", cart: [], wishlist: [], orders: [], addresses: [] };
    database.users.push(user);
    database.currentUser = user.id;
    if (!saveDatabase()) { database.users = database.users.filter(item => item.id !== user.id); database.currentUser = null; if (submitButton) { submitButton.disabled = false; submitButton.textContent = "Create Administrator"; } return; }
    showToast("Administrator account created.");
    navigate("admin");
}

function adminPage() {
    if (!requireAdministrator()) return loginRequired();
    const allOrders = database.users.flatMap(user => (user.orders || []).map(order => ({ ...order, owner: `${user.firstName || ""} ${user.lastName || ""}`.trim(), ownerEmail: user.email })));
    const lowStock = products.filter(product => getStock(product) > 0 && getStock(product) <= 5).length;
    const outStock = products.filter(product => getStock(product) === 0).length;
    return `
      <section class="section container admin-shell">
        <div class="admin-heading"><div><p class="eyebrow">BLUSH &amp; BLOOM · STORE MANAGEMENT</p><h1>Administrator Dashboard</h1><p>Manage the catalogue, inventory, and customer orders.</p></div><button class="secondary-btn" onclick="logoutUser()">Sign Out</button></div>
        <div class="admin-stats">
          <article><span>Products</span><strong>${products.length}</strong></article>
          <article><span>Total Orders</span><strong>${allOrders.length}</strong></article>
          <article><span>Low Stock</span><strong>${lowStock}</strong></article>
          <article><span>Out of Stock</span><strong>${outStock}</strong></article>
        </div>
        <section class="admin-panel">
          <div class="admin-panel-heading"><div><h2>Product Management</h2><p>Add products or update existing catalogue information.</p></div></div>
          <form id="admin-product-form" class="admin-form-grid" onsubmit="saveAdminProduct(event)">
            <input type="hidden" name="id" value="">
            <label>Product name<input name="name" maxlength="100" required></label>
            <label>Brand<input name="brand" maxlength="60" required></label>
            <label>Category<select name="category" required><option value="Makeup">Makeup</option><option value="Skincare">Skincare</option></select></label>
            <label>Price (₱)<input name="price" type="number" min="0.01" step="0.01" required></label>
            <label>Stock quantity<input name="stock" type="number" min="0" step="1" required></label>
            <label>Image path<input name="image" placeholder="images/brand/product.jpg" required></label>
            <label class="admin-full">Description<textarea name="description" rows="2" maxlength="500" placeholder="Describe the product"></textarea></label>
            <label class="admin-full">Options / variants (comma-separated)<input name="variants" placeholder="e.g. Light, Medium, Tan"></label>
            <div class="admin-form-actions"><button class="primary-btn" type="submit">Save Product</button><button class="secondary-btn" type="button" onclick="resetAdminProductForm()">Clear Form</button></div>
          </form>
          <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>
          ${products.map(product => `<tr><td><div class="admin-product-cell"><img src="${escapeHTML(product.image)}" alt="" onerror="this.style.display='none'"><span><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(product.brand)} · BB-${String(product.id).padStart(4,"0")}</small></span></div></td><td>${escapeHTML(product.category)}</td><td>${peso(product.price)}</td><td>${getStock(product)}</td><td class="admin-actions"><button type="button" class="text-action" onclick="editAdminProduct(${product.id})">Edit</button><button type="button" class="text-action danger" onclick="deleteAdminProduct(${product.id})">Delete</button></td></tr>`).join("")}
          </tbody></table></div>
        </section>
        <section class="admin-panel">
          <div class="admin-panel-heading"><div><h2>Order Management</h2><p>Review customer orders and update fulfillment status.</p></div></div>
          ${allOrders.length ? `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>${allOrders.sort((a,b) => String(b.id).localeCompare(String(a.id))).map(order => `<tr><td><strong>${escapeHTML(order.id)}</strong></td><td>${escapeHTML(order.owner)}<small>${escapeHTML(order.ownerEmail)}</small></td><td>${escapeHTML(order.date)}</td><td>${peso(order.total)}</td><td><select aria-label="Status for ${escapeHTML(order.id)}" onchange="updateOrderStatus(${escapeHTML(JSON.stringify(order.id))}, ${escapeHTML(JSON.stringify(order.ownerEmail))}, this.value)">${["Pending","Paid/Processing","Shipped","Delivered","Cancelled"].map(status => `<option value="${status}" ${(["Processing","Paid"].includes(order.status) ? "Paid/Processing" : order.status) === status ? "selected" : ""}>${status}</option>`).join("")}</select></td></tr>`).join("")}</tbody></table></div>` : `<div class="admin-empty">No customer orders have been placed yet.</div>`}
        </section>
        <p class="admin-note">Local demonstration only: catalogue, users, inventory, and orders are stored in this browser. This dashboard is not a secure server-side admin system.</p>
      </section>`;
}

function saveAdminProduct(event) {
    event.preventDefault();
    if (!requireAdministrator()) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const id = Number(data.get("id"));
    const name = String(data.get("name") || "").trim();
    const brand = String(data.get("brand") || "").trim();
    const category = String(data.get("category") || "");
    const price = Number(data.get("price"));
    const stock = Number(data.get("stock"));
    const image = String(data.get("image") || "").trim();
    const description = String(data.get("description") || "").trim();
    const variants = String(data.get("variants") || "").split(",").map(value => value.trim()).filter(Boolean).slice(0, 30);
    if (!name || !brand || !["Makeup","Skincare"].includes(category) || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0 || !image || !(image.startsWith("images/") || /^https:\/\//i.test(image))) { showToast("Check the product fields. Use a local images/ path or HTTPS image URL, a positive price, and a whole-number stock value of zero or more."); return; }
    const existing = id ? products.find(product => product.id === id) : null;
    const product = { ...(existing || {}), id: existing ? existing.id : Math.max(0, ...products.map(item => Number(item.id) || 0)) + 1, name, brand, category, price: Math.round(price * 100) / 100, stock, image, description, variants: variants.length ? variants : ["Standard"], emoji: existing?.emoji || "✨" };
    if (existing) Object.assign(existing, product); else products.push(product);
    database.inventory[product.id] = stock;
    database.catalog = products.map(item => ({ ...item }));
    if (!saveDatabase()) return;
    showToast(existing ? "Product updated." : "Product added.");
    renderPage();
}

function editAdminProduct(id) {
    if (!requireAdministrator()) return;
    const product = products.find(item => item.id === Number(id));
    const form = document.getElementById("admin-product-form");
    if (!product || !form) return;
    form.elements.id.value = product.id;
    form.elements.name.value = product.name;
    form.elements.brand.value = product.brand;
    form.elements.category.value = product.category;
    form.elements.price.value = product.price;
    form.elements.stock.value = getStock(product);
    form.elements.image.value = product.image;
    form.elements.description.value = product.description || "";
    form.elements.variants.value = (product.variants || []).join(", ");
    form.scrollIntoView({ behavior: "smooth", block: "center" });
}

function resetAdminProductForm() {
    const form = document.getElementById("admin-product-form");
    if (form) form.reset();
}

function deleteAdminProduct(id) {
    if (!requireAdministrator()) return;
    const product = products.find(item => item.id === Number(id));
    if (!product) return;
    if (!window.confirm(`Delete ${product.name} from the catalogue? Existing order snapshots will be retained.`)) return;
    const index = products.findIndex(item => item.id === Number(id));
    products.splice(index, 1);
    delete database.inventory[id];
    database.catalog = products.map(item => ({ ...item }));
    database.users.forEach(user => { user.cart = (user.cart || []).filter(item => Number(item.id) !== Number(id)); user.wishlist = (user.wishlist || []).filter(item => Number(item) !== Number(id)); });
    if (saveDatabase()) { showToast("Product deleted."); renderPage(); }
}

function updateOrderStatus(orderId, customerEmail, status) {
    if (!requireAdministrator()) return;
    const allowed = ["Pending","Paid/Processing","Shipped","Delivered","Cancelled"];
    if (!allowed.includes(status)) return;
    const owner = database.users.find(user => user.email === customerEmail);
    const order = owner?.orders?.find(item => item.id === orderId);
    if (!order) { showToast("Order could not be found."); return; }
    if (order.status === "Cancelled" && status !== "Cancelled") { showToast("Cancelled orders cannot be reopened in this demo."); renderPage(); return; }
    if (status === "Cancelled" && order.status !== "Cancelled") {
        const ok = window.confirm(`Cancel order ${orderId}? Stock will be returned to inventory.`);
        if (!ok) { renderPage(); return; }
        (order.items || []).forEach(item => { if (products.some(product => product.id === Number(item.id))) database.inventory[item.id] = getStock(products.find(product => product.id === Number(item.id))) + Number(item.quantity || 0); });
    }
    order.status = status;
    if (saveDatabase()) { showToast("Order status updated."); renderPage(); }
}

/* =========================================
   START WEBSITE
========================================= */

currentPage = location.hash.replace("#", "") || "home";

renderPage();
