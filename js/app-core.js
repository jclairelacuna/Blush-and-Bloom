
/* =========================================
   BLUSH & BLOOM
   Beauty E-Commerce Website
========================================= */

const STORAGE_KEY = "bb";

const products = [
    { id: 1, brand: "Maybelline", name: "Fit Me Foundation", category: "Makeup", price: 499, emoji: "💄", stock: 20, image: "images/maybelline/fit-me-foundation.jpg" },
    { id: 2, brand: "Maybelline", name: "Lash Sensational Mascara", category: "Makeup", price: 399, emoji: "🖤", stock: 15, image: "images/maybelline/lash-sensational-mascara.jpg" },
    { id: 3, brand: "L'Oréal", name: "True Match Foundation", category: "Makeup", price: 699, emoji: "✨", stock: 12, image: "images/loreal/true-match-foundation.jpg" },
    { id: 4, brand: "L'Oréal", name: "Hydrating Lipstick", category: "Makeup", price: 450, emoji: "💋", stock: 18, image: "images/loreal/hydrating-lipstick.jpg" },
    { id: 5, brand: "Cetaphil", name: "Gentle Skin Cleanser", category: "Skincare", price: 550, emoji: "🧴", stock: 25, image: "images/cetaphil/gentle-skin-cleanser.jpg" },
    { id: 6, brand: "Cetaphil", name: "Daily Facial Moisturizer", category: "Skincare", price: 650, emoji: "🌸", stock: 10, image: "images/cetaphil/daily-facial-moisturizer.jpg" },
    { id: 7, brand: "The Ordinary", name: "Niacinamide Serum", category: "Skincare", price: 750, emoji: "💧", stock: 14, image: "images/the-ordinary/niacinamide-serum.jpg" },
    { id: 8, brand: "The Ordinary", name: "Hyaluronic Acid Serum", category: "Skincare", price: 799, emoji: "🫧", stock: 11, image: "images/the-ordinary/hyaluronic-acid-serum.jpg" },
    { id: 9, brand: "Nivea", name: "Soft Moisturizing Cream", category: "Skincare", price: 299, emoji: "🌷", stock: 30, image: "images/nivea/soft-moisturizing-cream.jpg" },
    { id: 10, brand: "Nivea", name: "Lip Care Balm", category: "Skincare", price: 150, emoji: "🌺", stock: 20, image: "images/nivea/lip-care-balm.jpg" },
    { id: 11, brand: "Colourette", name: "Colourtint", category: "Makeup", price: 399, emoji: "🌹", stock: 16, image: "images/colourette/colourtint.jpg" },
    { id: 12, brand: "Colourette", name: "Colourbalm", category: "Makeup", price: 350, emoji: "💗", stock: 13, image: "images/colourette/colourbalm.jpg" },
    { id: 13, brand: "BLK Cosmetics", name: "Airy Matte Cushion Foundation", category: "Makeup", price: 899, emoji: "💄", stock: 15, image: "images/blk/airy-matte-cushion-foundation.jpg" },
    { id: 14, brand: "BLK Cosmetics", name: "Daydream Airy Concealer", category: "Makeup", price: 499, emoji: "✨", stock: 15, image: "images/blk/daydream-airy-concealer.jpg" },
    { id: 15, brand: "BLK Cosmetics", name: "Soft Blur Powder Blush", category: "Makeup", price: 499, emoji: "🌸", stock: 15, image: "images/blk/soft-blur-powder-blush.jpg" },
    { id: 16, brand: "BLK Cosmetics", name: "Creamy All Over Paint", category: "Makeup", price: 399, emoji: "💗", stock: 15, image: "images/blk/creamy-all-over-paint.jpg" },
    { id: 17, brand: "BLK Cosmetics", name: "Gloss Gel Tint", category: "Makeup", price: 399, emoji: "💋", stock: 15, image: "images/blk/gloss-gel-tint.jpg" },
    { id: 18, brand: "Happy Skin", name: "Off Duty Perfecting Stick Foundation", category: "Makeup", price: 999, emoji: "💄", stock: 15, image: "images/happy-skin/off-duty-perfecting-stick-foundation.jpg" },
    { id: 19, brand: "Happy Skin", name: "Lip Mallow Stick", category: "Makeup", price: 699, emoji: "💋", stock: 15, image: "images/happy-skin/lip-mallow-stick.jpg" },
    { id: 20, brand: "Happy Skin", name: "Lip Jelly", category: "Makeup", price: 599, emoji: "🍓", stock: 15, image: "images/happy-skin/lip-jelly.jpg" },
    { id: 21, brand: "Happy Skin", name: "Jelly Blush", category: "Makeup", price: 599, emoji: "🌷", stock: 15, image: "images/happy-skin/jelly-blush.jpg" },
    { id: 22, brand: "Happy Skin", name: "Fresh Morning Dew Setting Spray", category: "Makeup", price: 699, emoji: "💦", stock: 15, image: "images/happy-skin/fresh-morning-dew-setting-spray.jpg" },
    { id: 23, brand: "GRWM Cosmetics", name: "Radiance Tint Multiuse Base", category: "Makeup", price: 599, emoji: "✨", stock: 15, image: "images/grwm/radiance-tint-multiuse-base.jpg" },
    { id: 24, brand: "GRWM Cosmetics", name: "Milk Tint Creamy Tint", category: "Makeup", price: 399, emoji: "🌸", stock: 15, image: "images/grwm/milk-tint-creamy-tint.jpg" },
    { id: 25, brand: "GRWM Cosmetics", name: "Powder Rush Loose Setting Powder", category: "Makeup", price: 499, emoji: "🫧", stock: 15, image: "images/grwm/powder-rush-loose-setting-powder.jpg" },
    { id: 26, brand: "GRWM Cosmetics", name: "Browlift", category: "Makeup", price: 399, emoji: "🤎", stock: 15, image: "images/grwm/browlift.jpg" },
    { id: 27, brand: "GRWM Cosmetics", name: "Liquid Concealer", category: "Makeup", price: 399, emoji: "🪄", stock: 15, image: "images/grwm/liquid-concealer.jpg" },
    { id: 28, brand: "Vice Cosmetics", name: "Dew It All Liquid Blush", category: "Makeup", price: 295, emoji: "🌺", stock: 15, image: "images/vice-cosmetics/dew-it-all-liquid-blush.jpg" },
    { id: 29, brand: "Vice Cosmetics", name: "Aura Glow Liquid Highlighter", category: "Makeup", price: 325, emoji: "✨", stock: 15, image: "images/vice-cosmetics/aura-glow-liquid-highlighter.jpg" },
    { id: 30, brand: "Vice Cosmetics", name: "Perfect K Lipstick", category: "Makeup", price: 275, emoji: "💄", stock: 15, image: "images/vice-cosmetics/perfect-k-lipstick.jpg" },
    { id: 31, brand: "Vice Cosmetics", name: "Two-Way Cake Powder", category: "Makeup", price: 299, emoji: "🪞", stock: 15, image: "images/vice-cosmetics/two-way-cake-powder.jpg" },
    { id: 32, brand: "Vice Cosmetics", name: "Waterproof Eyeliner", category: "Makeup", price: 199, emoji: "🖤", stock: 15, image: "images/vice-cosmetics/waterproof-eyeliner.jpg" },
    { id: 33, brand: "Detail Cosmetics", name: "Fresh Filter Foundation", category: "Makeup", price: 499, emoji: "🧴", stock: 15, image: "images/detail-cosmetics/fresh-filter-foundation.jpg" },
    { id: 34, brand: "Detail Cosmetics", name: "Glass Stain", category: "Makeup", price: 349, emoji: "💋", stock: 15, image: "images/detail-cosmetics/glass-stain.jpg" },
    { id: 35, brand: "Detail Cosmetics", name: "Clay Pen", category: "Makeup", price: 299, emoji: "🤎", stock: 15, image: "images/detail-cosmetics/clay-pen.jpg" },
    { id: 36, brand: "Detail Cosmetics", name: "Velvet Flush", category: "Makeup", price: 399, emoji: "🌷", stock: 15, image: "images/detail-cosmetics/velvet-flush.jpg" },
    { id: 37, brand: "Detail Cosmetics", name: "Satin Luxe Lipstick", category: "Makeup", price: 399, emoji: "💄", stock: 15, image: "images/detail-cosmetics/satin-luxe-lipstick.jpg" },
    { id: 38, brand: "Sunnies Face", name: "Fluffmatte Lipstick", category: "Makeup", price: 595, emoji: "💄", stock: 15, image: "images/sunnies-face/fluffmatte-lipstick.jpg" },
    { id: 39, brand: "Sunnies Face", name: "Lip Glaze", category: "Makeup", price: 595, emoji: "💋", stock: 15, image: "images/sunnies-face/lip-glaze.jpg" },
    { id: 40, brand: "Sunnies Face", name: "Blush On", category: "Makeup", price: 595, emoji: "🌸", stock: 15, image: "images/sunnies-face/blush-on.jpg" },
    { id: 41, brand: "Sunnies Face", name: "Lip Dip", category: "Makeup", price: 595, emoji: "🍒", stock: 15, image: "images/sunnies-face/lip-dip.jpg" },
    { id: 42, brand: "Sunnies Face", name: "Lifebrow Grooming Gel", category: "Makeup", price: 395, emoji: "🤎", stock: 15, image: "images/sunnies-face/lifebrow-grooming-gel.jpg" },
    { id: 43, brand: "Careline", name: "Oil Control Face Powder", category: "Makeup", price: 165, emoji: "🪞", stock: 15, image: "images/careline/oil-control-face-powder.jpg" },
    { id: 44, brand: "Careline", name: "Single Blush-on", category: "Makeup", price: 125, emoji: "🌷", stock: 15, image: "images/careline/single-blush-on.jpg" },
    { id: 45, brand: "Careline", name: "Skin Tint", category: "Makeup", price: 249, emoji: "✨", stock: 15, image: "images/careline/skin-tint.jpg" },
    { id: 46, brand: "Careline", name: "Lip and Cheek Tint", category: "Makeup", price: 120, emoji: "💗", stock: 15, image: "images/careline/lip-and-cheek-tint.jpg" },
    { id: 47, brand: "Careline", name: "Waterproof Mascara", category: "Makeup", price: 199, emoji: "🖤", stock: 15, image: "images/careline/waterproof-mascara.jpg" },
    { id: 48, brand: "Ever Bilena", name: "Matte Face Powder", category: "Makeup", price: 199, emoji: "🪞", stock: 15, image: "images/ever-bilena/matte-face-powder.jpg" },
    { id: 49, brand: "Ever Bilena", name: "All Day Liquid Foundation", category: "Makeup", price: 299, emoji: "🧴", stock: 15, image: "images/ever-bilena/all-day-liquid-foundation.jpg" },
    { id: 50, brand: "Ever Bilena", name: "Matte Lipstick", category: "Makeup", price: 175, emoji: "💄", stock: 15, image: "images/ever-bilena/matte-lipstick.jpg" },
    { id: 51, brand: "Ever Bilena", name: "Lip and Cheek Stain", category: "Makeup", price: 165, emoji: "🌹", stock: 15, image: "images/ever-bilena/lip-and-cheek-stain.jpg" },
    { id: 52, brand: "Ever Bilena", name: "Ultimate Brow Fix", category: "Makeup", price: 199, emoji: "🤎", stock: 15, image: "images/ever-bilena/ultimate-brow-fix.jpg" },
    { id: 53, brand: "Squad Cosmetics", name: "Lip and Cheek Tint", category: "Makeup", price: 99, emoji: "💗", stock: 15, image: "images/squad-cosmetics/lip-and-cheek-tint.jpg" },
    { id: 54, brand: "Squad Cosmetics", name: "Matte Lipstick", category: "Makeup", price: 99, emoji: "💄", stock: 15, image: "images/squad-cosmetics/matte-lipstick.jpg" },
    { id: 55, brand: "Squad Cosmetics", name: "Liquid Blush", category: "Makeup", price: 129, emoji: "🌸", stock: 15, image: "images/squad-cosmetics/liquid-blush.jpg" },
    { id: 56, brand: "Squad Cosmetics", name: "Face Powder", category: "Makeup", price: 129, emoji: "🪞", stock: 15, image: "images/squad-cosmetics/face-powder.jpg" },
    { id: 57, brand: "Squad Cosmetics", name: "Eyebrow Pencil", category: "Makeup", price: 79, emoji: "🤎", stock: 15, image: "images/squad-cosmetics/eyebrow-pencil.jpg" },
    { id: 58, brand: "Human Nature", name: "Hydrating Facial Wash", category: "Skincare", price: 199, emoji: "🫧", stock: 15, image: "images/human-nature/hydrating-facial-wash.jpg" },
    { id: 59, brand: "Human Nature", name: "Hyaluronic Acid Gel Day Moisturizer", category: "Skincare", price: 399, emoji: "💧", stock: 15, image: "images/human-nature/hyaluronic-acid-gel-day-moisturizer.jpg" },
    { id: 60, brand: "Human Nature", name: "Facial Toner", category: "Skincare", price: 199, emoji: "🌿", stock: 15, image: "images/human-nature/facial-toner.jpg" },
    { id: 61, brand: "Human Nature", name: "Sunflower Beauty Oil", category: "Skincare", price: 299, emoji: "🌻", stock: 15, image: "images/human-nature/sunflower-beauty-oil.jpg" },
    { id: 62, brand: "Human Nature", name: "Natural Lip Balm", category: "Skincare", price: 99, emoji: "🌼", stock: 15, image: "images/human-nature/natural-lip-balm.jpg" }
];

/* =========================================
   DATABASE AND INITIALIZATION
========================================= */

function loadDatabase() {
    const defaultDatabase = {
        users: [],
        currentUser: null,
        inventory: {},
        catalog: null,
        schemaVersion: 2
    };

    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (!saved) return defaultDatabase;

        const parsed = JSON.parse(saved);

        if (!parsed || typeof parsed !== "object") {
            return defaultDatabase;
        }

        return {
            ...defaultDatabase,
            ...parsed,
            users: Array.isArray(parsed.users) ? parsed.users : [],
            inventory: parsed.inventory && typeof parsed.inventory === "object"
                ? parsed.inventory
                : {},
            catalog: Array.isArray(parsed.catalog) ? parsed.catalog : null,
            schemaVersion: 2
        };
    } catch (error) {
        console.error("Unable to load saved data:", error);
        return defaultDatabase;
    }
}

let database = loadDatabase();
// Persist the catalogue so administrator changes survive browser reloads.
if (Array.isArray(database.catalog)) {
    products.splice(0, products.length, ...database.catalog);
} else {
    database.catalog = products.map(product => ({ ...product }));
}
let currentPage = "home";
let checkoutInProgress = false;
let toastTimer = null;
let authReturnPage = "home";

database.users.forEach(user => {
    if (!Array.isArray(user.cart)) user.cart = [];
    if (!Array.isArray(user.wishlist)) user.wishlist = [];
    if (!Array.isArray(user.orders)) user.orders = [];
    if (!Array.isArray(user.addresses)) user.addresses = [];
    if (!user.role) user.role = "customer";
});

products.forEach(product => {
    const savedStock = Number(database.inventory[product.id]);

    if (!Number.isFinite(savedStock) || savedStock < 0) {
        database.inventory[product.id] = product.stock;
    }
});

function saveDatabase() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(database));
        return true;
    } catch (error) {
        console.error("Unable to save data:", error);
        showToast("Unable to save changes. Your browser storage may be full or unavailable.");
        return false;
    }
}

function getCurrentUser() {
    return database.users.find(user => user.id === database.currentUser) || null;
}

function getStock(product) {
    if (!product) return 0;

    const stock = Number(database.inventory[product.id]);

    return Number.isFinite(stock)
        ? Math.max(0, Math.floor(stock))
        : product.stock;
}

function stockLabel(product) {
    const count = getStock(product);

    if (count <= 0) {
        return '<span class="stock-badge out">Out of Stock</span>';
    }

    if (count <= 5) {
        return `<span class="stock-badge low">Low Stock · ${count} left</span>`;
    }

    return `<span class="stock-badge in">In Stock · ${count} left</span>`;
}

/* =========================================
   GENERAL HELPERS
========================================= */

function peso(amount) {
    return "₱" + Number(amount || 0).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) {
        console.info(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

function showFormMessage(message, type = "error") {
    const box = document.getElementById("form-message");

    if (!box) return;

    box.textContent = message;
    box.className = "form-message " + type;
}

function loginRequired() {
    return `
        <section class="section container">
            <div class="empty-state">
                <h2>Sign In to Continue</h2>
                <p>Please log in or create an account to access this section.</p>
                <br>
                <button class="primary-btn" onclick="navigate('login')">Log In</button>
                <button class="secondary-btn" onclick="navigate('register')">Create Account</button>
            </div>
        </section>
    `;
}

function isProtectedPage(page) {
    return ["wishlist", "cart", "checkout", "orders", "account", "admin"].includes(page);
}

function isAdministrator(user = getCurrentUser()) {
    return !!user && user.role === "admin";
}

function requireAdministrator() {
    const user = getCurrentUser();
    if (!user) {
        requestAuthentication("Sign in with an administrator account to manage the store.", "admin");
        return false;
    }
    if (!isAdministrator(user)) {
        showToast("Administrator access is required.");
        navigate("home");
        return false;
    }
    return true;
}

function requestAuthentication(message, returnPage = currentPage) {
    if (getCurrentUser()) return true;

    authReturnPage = returnPage || "home";
    let modal = document.getElementById("auth-required-modal");

    if (!modal) {
        modal = document.createElement("div");
        modal.id = "auth-required-modal";
        modal.className = "auth-required-overlay";
        modal.setAttribute("role", "presentation");
        modal.innerHTML = `
            <section class="auth-required-dialog" role="dialog" aria-modal="true"
                aria-labelledby="auth-required-title" aria-describedby="auth-required-message">
                <button class="auth-required-close" type="button" aria-label="Close"
                    onclick="closeAuthPrompt()">×</button>
                <span class="auth-required-mark" aria-hidden="true">♡</span>
                <p class="auth-required-eyebrow">BLUSH &amp; BLOOM</p>
                <h2 id="auth-required-title">Your beauty account awaits</h2>
                <p id="auth-required-message"></p>
                <div class="auth-required-actions">
                    <button class="primary-btn" type="button" onclick="continueToAuthentication('login')">Log In</button>
                    <button class="secondary-btn" type="button" onclick="continueToAuthentication('register')">Register</button>
                </div>
                <button class="auth-required-continue" type="button" onclick="closeAuthPrompt()">Continue browsing</button>
            </section>`;
        document.body.appendChild(modal);

        modal.addEventListener("click", event => {
            if (event.target === modal) closeAuthPrompt();
        });
    }

    const messageElement = modal.querySelector("#auth-required-message");
    if (messageElement) messageElement.textContent = message;
    modal.hidden = false;
    document.body.classList.add("auth-prompt-open");
    const loginButton = modal.querySelector(".primary-btn");
    if (loginButton) loginButton.focus();
    return false;
}

function closeAuthPrompt() {
    const modal = document.getElementById("auth-required-modal");
    if (modal) modal.hidden = true;
    document.body.classList.remove("auth-prompt-open");
}

function continueToAuthentication(page) {
    closeAuthPrompt();
    navigate(page);
}

function emptyState(title, message, page) {
    return `
        <section class="section container">
            <div class="empty-state">
                <h2>${escapeHTML(title)}</h2>
                <p>${escapeHTML(message)}</p>
                <br>
                <button class="primary-btn" onclick="navigate('${escapeHTML(page)}')">
                    Continue Shopping
                </button>
            </div>
        </section>
    `;
}

/* =========================================
   NAVIGATION
========================================= */

function toggleMenu() {
    const menu = document.querySelector(".main-nav");
    const button = document.querySelector(".mobile-menu");

    if (!menu || !button) return;

    const isOpen = menu.classList.toggle("mobile-open");
    button.setAttribute("aria-expanded", String(isOpen));
}

function navigate(page) {
    if (isProtectedPage(page) && !getCurrentUser()) {
        authReturnPage = page;
        currentPage = page;
        requestAuthentication("Please log in or create an account to access your personal shopping features.", page);
        return;
    }

    currentPage = page;

    const menu = document.querySelector(".main-nav");
    const menuButton = document.querySelector(".mobile-menu");

    if (menu) menu.classList.remove("mobile-open");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
    }

    if (location.hash !== `#${page}`) {
        location.hash = page;
    } else {
        renderPage();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
}

window.addEventListener("hashchange", () => {
    currentPage = location.hash.replace("#", "") || "home";

    const menu = document.querySelector(".main-nav");
    const menuButton = document.querySelector(".mobile-menu");

    if (menu) menu.classList.remove("mobile-open");

    if (menuButton) {
        menuButton.setAttribute("aria-expanded", "false");
    }

    renderPage();
});

function renderPage() {
    const app = document.getElementById("app");

    if (!app) return;

    updateCartCount();

    if (isProtectedPage(currentPage) && !getCurrentUser()) {
        authReturnPage = currentPage;
        app.innerHTML = loginRequired();
        return;
    }

    if (currentPage.startsWith("product-")) {
        const productId = Number(currentPage.slice(8));
        app.innerHTML = productDetailsPage(productId);
        return;
    }

    switch (currentPage) {
        case "home":
            app.innerHTML = homePage();
            break;

        case "shop":
            app.innerHTML = shopPage();
            renderFilteredProducts();
            break;

        case "login":
            app.innerHTML = loginPage();
            break;

        case "register":
            app.innerHTML = registerPage();
            break;

        case "wishlist":
            app.innerHTML = wishlistPage();
            break;

        case "cart":
            app.innerHTML = cartPage();
            break;

        case "checkout":
            app.innerHTML = checkoutPage();
            break;

        case "orders":
            app.innerHTML = ordersPage();
            break;

        case "account":
            app.innerHTML = accountPage();
            break;

        case "admin-setup":
            app.innerHTML = adminSetupPage();
            break;

        case "admin":
            app.innerHTML = adminPage();
            break;

        default:
            currentPage = "home";
            app.innerHTML = homePage();
    }

    updateCartCount();
}

