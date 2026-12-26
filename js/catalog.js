/* =========================================
   HOME PAGE
========================================= */

function homePage() {
    const featuredIds = [13, 18, 23, 28, 38, 48, 58, 7];

    const featured = featuredIds
        .map(id => products.find(product => product.id === id))
        .filter(Boolean);

    return `
        <section class="hero hero-redesign">
            <div class="hero-copy">
                <span class="hero-label"><span class="hero-label-line"></span> YOUR BEAUTY, YOUR WAY</span>
                <h1>Feel Beautiful.<br><em>Bloom Naturally.</em></h1>
                <p>Discover feel-good beauty and skincare favorites, thoughtfully chosen to make your everyday routine a little more special.</p>
                <div class="hero-actions">
                    <button class="primary-btn" onclick="navigate('shop')">Shop the Collection</button>
                    <span class="hero-note">A little self-care goes a long way.</span>
                </div>
                <div class="hero-proof"><span>✦</span> Beauty essentials for your everyday glow</div>
            </div>
            <div class="hero-visual" aria-label="Featured beauty and skincare products">
                <div class="hero-visual-glow"></div>
                <div class="hero-image-main"><img src="images/blk/airy-matte-cushion-foundation.jpg" alt="BLK cushion foundation"></div>
                <div class="hero-image-small hero-image-left"><img src="images/human-nature/hyaluronic-acid-gel-day-moisturizer.jpg" alt="Hydrating skincare moisturizer"></div>
                <div class="hero-image-small hero-image-right"><img src="images/colourette/colourbalm.jpg" alt="Colourette colour balm"></div>
                <div class="hero-sticker"><span>YOUR</span><strong>Glow<br>Moment</strong><span>STARTS HERE</span></div>
                <span class="hero-sparkle sparkle-one">✳</span><span class="hero-sparkle sparkle-two">✧</span>
            </div>
        </section>

        <section class="trust-strip trust-strip-redesign" aria-label="Shopping benefits">
            <div><span class="trust-icon">✧</span><span><strong>Beauty Finds</strong><small>Favorites worth discovering</small></span></div>
            <div><span class="trust-icon">♡</span><span><strong>Easy Shopping</strong><small>A simple, lovely experience</small></span></div>
            <div><span class="trust-icon">☼</span><span><strong>Here for You</strong><small>Care with every order</small></span></div>
        </section>

        <section class="category-section container">
            <div class="section-heading home-section-heading">
                <span class="eyebrow">FIND YOUR FAVORITES</span>
                <h2>What are you in the mood for?</h2>
                <p>Explore the little things that make you feel like you.</p>
            </div>
            <div class="home-category-grid">
                <button class="home-category-card category-skincare" onclick="navigate('shop')">
                    <img src="images/cetaphil/gentle-skin-cleanser.jpg" alt="Skincare essentials">
                    <span class="category-card-shade"></span><span class="category-card-copy"><small>CARE FOR YOUR SKIN</small><strong>Skincare</strong><b>Explore essentials</b></span>
                </button>
                <button class="home-category-card category-makeup" onclick="navigate('shop')">
                    <img src="images/sunnies-face/fluffmatte-lipstick.jpg" alt="Makeup essentials">
                    <span class="category-card-shade"></span><span class="category-card-copy"><small>EXPRESS YOURSELF</small><strong>Makeup</strong><b>Find your favorites</b></span>
                </button>
                <button class="home-category-card category-everyday" onclick="navigate('shop')">
                    <img src="images/human-nature/sunflower-beauty-oil.jpg" alt="Everyday beauty essentials">
                    <span class="category-card-shade"></span><span class="category-card-copy"><small>YOUR DAILY RITUAL</small><strong>Everyday Beauty</strong><b>Shop the edit</b></span>
                </button>
            </div>
        </section>

        <section class="section container home-featured-section">
            <div class="section-heading home-section-heading featured-heading">
                <div><span class="eyebrow">A FEW GOOD THINGS</span><h2>Trending Favorites</h2><p>Beauty picks to add a little joy to your routine.</p></div>
                <button class="text-link-btn" onclick="navigate('shop')">View all products</button>
            </div>
            <div class="product-grid">
                ${featured.map(productCard).join("")}
            </div>
        </section>

        <section class="home-promo-wrap">
            <div class="home-promo">
                <div class="promo-decoration">✿</div>
                <div><span class="eyebrow">A MOMENT FOR YOU</span><h2>Your everyday beauty<br><em>starts with a little love.</em></h2><p>Find your next favorite and make room for a little self-care.</p><button class="primary-btn" onclick="navigate('shop')">Explore the Shop</button></div>
                <div class="promo-image"><img src="images/the-ordinary/niacinamide-serum.jpg" alt="Skincare serum"></div>
            </div>
        </section>
    `;
}

/* =========================================
   PRODUCT IMAGE AND PRODUCT CARD
========================================= */

function productImageMarkup(product, className = "product-image") {
    if (!product.image) {
        return `<div class="${className} image-placeholder">${escapeHTML(product.emoji)}</div>`;
    }

    return `
        <div class="${className}">
            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                loading="lazy"
                onerror="this.style.display='none';this.nextElementSibling.style.display='grid';"
            >
            <span class="image-fallback" style="display:none;">
                ${escapeHTML(product.emoji)}
            </span>
        </div>
    `;
}

function productCard(product) {
    const user = getCurrentUser();
    const wishlist = user?.wishlist || [];
    const isSaved = wishlist.includes(product.id);

    return `
        <article
            class="product-card catalog-product-card"
            role="link"
            tabindex="0"
            aria-label="View ${escapeHTML(product.name)} details"
            onclick="openProduct(${product.id})"
            onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProduct(${product.id});}"
        >
            <div class="catalog-image-wrap">
                ${productImageMarkup(product)}

                <button
                    class="catalog-wish ${isSaved ? 'is-saved' : ''}"
                    type="button"
                    aria-label="${isSaved ? 'Remove from' : 'Add to'} wishlist"
                    aria-pressed="${isSaved ? "true" : "false"}"
                    onclick="event.stopPropagation();toggleCatalogWishlist(${product.id})"
                >
                    ${isSaved ? "♥" : "♡"}
                </button>

                <span class="catalog-tag">BEAUTY PICK</span>
            </div>

            <div class="product-info catalog-product-info">
                <span class="product-brand">${escapeHTML(product.brand)}</span>
                <h3>${escapeHTML(product.name)}</h3>
                <p class="catalog-product-price">${peso(product.price)}</p>

                ${stockLabel(product)}

                <button
                    class="catalog-add-btn"
                    ${getStock(product) < 1 ? "disabled" : ""}
                    type="button"
                    onclick="event.stopPropagation();addToCart(${product.id})"
                >
                    Add to Bag
                </button>
            </div>
        </article>
    `;
}

/* =========================================
   SHOP PAGE
========================================= */

let shopFilters = {
    search: "",
    category: "All",
    brands: [],
    minPrice: "",
    maxPrice: "",
    sort: "default",
    pageSize: 12,
    page: 1
};

function shopPage() {
    const brandNames = [...new Set(products.map(product => product.brand))].sort();

    shopFilters = {
        search: "",
        category: "All",
        brands: [],
        minPrice: "",
        maxPrice: "",
        sort: "default",
        pageSize: 12,
        page: 1
    };

    return `
        <section class="catalog-page">
            <div class="catalog-heading">
                <div>
                    <p class="eyebrow">THE BEAUTY EDIT</p>
                    <h1>New Arrivals</h1>
                    <p>Find something lovely for your everyday routine.</p>
                </div>

                <div class="catalog-search-wrap">
                    <input
                        type="search"
                        id="product-search"
                        placeholder="Search products or brands..."
                        oninput="filterProducts()"
                        aria-label="Search products or brands"
                    >
                </div>
            </div>

            <div class="catalog-layout">
                <aside class="filter-sidebar">
                    <div class="filter-title">
                        <h2>Filter By</h2>
                        <button type="button" onclick="resetShopFilters()">Reset all</button>
                    </div>

                    <details class="filter-group" open>
                        <summary>Category</summary>

                        <label class="filter-option">
                            <input type="radio" name="category-filter" value="All" checked onchange="filterProducts()">
                            All products
                        </label>

                        <label class="filter-option">
                            <input type="radio" name="category-filter" value="Makeup" onchange="filterProducts()">
                            Makeup
                        </label>

                        <label class="filter-option">
                            <input type="radio" name="category-filter" value="Skincare" onchange="filterProducts()">
                            Skincare
                        </label>
                    </details>

                    <details class="filter-group" open>
                        <summary>Brand</summary>

                        <div class="brand-filter-list">
                            ${brandNames.map(brand => `
                                <label class="filter-option">
                                    <input
                                        type="checkbox"
                                        class="brand-filter"
                                        value="${escapeHTML(brand)}"
                                        onchange="filterProducts()"
                                    >
                                    <span>${escapeHTML(brand)}</span>
                                </label>
                            `).join("")}
                        </div>
                    </details>

                    <details class="filter-group" open>
                        <summary>Price Range</summary>

                        <div class="price-inputs">
                            <label>
                                ₱
                                <input type="number" id="price-min" min="0" placeholder="Min" oninput="filterProducts()">
                            </label>

                            <span>to</span>

                            <label>
                                ₱
                                <input type="number" id="price-max" min="0" placeholder="Max" oninput="filterProducts()">
                            </label>
                        </div>
                    </details>
                </aside>

                <div class="catalog-main">
                    <div class="catalog-toolbar">
                        <p class="catalog-count" id="result-count" aria-live="polite">
                            ${products.length} items
                        </p>

                        <div class="toolbar-controls">
                            <label>
                                Sort By
                                <select id="sort-filter" onchange="filterProducts()">
                                    <option value="default">Recommended</option>
                                    <option value="new">New Arrivals</option>
                                    <option value="low">Price: Low to High</option>
                                    <option value="high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </label>

                            <label>
                                View
                                <select id="page-size" onchange="changePageSize()">
                                    <option value="12">12 per page</option>
                                    <option value="24">24 per page</option>
                                    <option value="32">32 per page</option>
                                    <option value="62">All items</option>
                                </select>
                            </label>

                            <div class="pagination-top" id="pagination-top"></div>
                        </div>
                    </div>

                    <div class="quick-filters" aria-label="Quick category filters">
                        <button class="quick-filter active" type="button" onclick="setQuickFilter('All', this)">
                            All Products
                        </button>

                        <button class="quick-filter" type="button" onclick="setQuickFilter('Makeup', this)">
                            Makeup
                        </button>

                        <button class="quick-filter" type="button" onclick="setQuickFilter('Skincare', this)">
                            Skincare
                        </button>

                        <button class="quick-filter" type="button" onclick="setPriceQuickFilter(this)">
                            Under ₱500
                        </button>
                    </div>

                    <div class="product-grid catalog-product-grid" id="product-list">
                        ${products.slice(0, 12).map(productCard).join("")}
                    </div>

                    <div class="catalog-pagination" id="catalog-pagination"></div>
                </div>
            </div>
        </section>
    `;
}

function getFilteredProducts() {
    const search = (document.getElementById("product-search")?.value || "")
        .trim()
        .toLowerCase();

    const category = document.querySelector(
        'input[name="category-filter"]:checked'
    )?.value || "All";

    const selectedBrands = [
        ...document.querySelectorAll(".brand-filter:checked")
    ].map(input => input.value);

    const minRaw = document.getElementById("price-min")?.value;
    const maxRaw = document.getElementById("price-max")?.value;

    const minPrice = minRaw === "" || minRaw == null ? 0 : Number(minRaw);
    const maxPrice = maxRaw === "" || maxRaw == null ? Infinity : Number(maxRaw);

    const sort = document.getElementById("sort-filter")?.value || "default";

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesBrand =
            selectedBrands.length === 0 || selectedBrands.includes(product.brand);

        const matchesPrice =
            product.price >= minPrice && product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        filtered.sort((a, b) => b.id - a.id);
    }

    return filtered;
}

function filterProducts() {
    shopFilters.page = 1;
    renderFilteredProducts();
}

function renderFilteredProducts() {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    const filtered = getFilteredProducts();
    const pageSize = shopFilters.pageSize;
    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));

    shopFilters.page = Math.min(shopFilters.page, pageCount);

    const startIndex = (shopFilters.page - 1) * pageSize;
    const pageItems = filtered.slice(startIndex, startIndex + pageSize);

    productList.innerHTML = pageItems.length
        ? pageItems.map(productCard).join("")
        : `
            <div class="empty-state search-empty">
                <h2>No products found</h2>
                <p>Try changing your search or filters.</p>
            </div>
        `;

    const count = document.getElementById("result-count");

    if (count) {
        count.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;
    }

    const pager = `
        <button
            type="button"
            ${shopFilters.page === 1 ? "disabled" : ""}
            onclick="goToShopPage(${shopFilters.page - 1})"
            aria-label="Previous page"
        >‹</button>

        <span>${shopFilters.page} / ${pageCount}</span>

        <button
            type="button"
            ${shopFilters.page === pageCount ? "disabled" : ""}
            onclick="goToShopPage(${shopFilters.page + 1})"
            aria-label="Next page"
        >›</button>
    `;

    const topPager = document.getElementById("pagination-top");
    const bottomPager = document.getElementById("catalog-pagination");

    if (topPager) topPager.innerHTML = pager;
    if (bottomPager) bottomPager.innerHTML = pager;
}

function goToShopPage(page) {
    shopFilters.page = page;
    renderFilteredProducts();

    document.querySelector(".catalog-toolbar")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function changePageSize() {
    const select = document.getElementById("page-size");

    if (!select) return;

    shopFilters.pageSize = Number(select.value) || 12;
    shopFilters.page = 1;

    renderFilteredProducts();
}

function setQuickFilter(category, button) {
    document.querySelectorAll('input[name="category-filter"]').forEach(input => {
        input.checked = input.value === category;
    });

    document.querySelectorAll(".quick-filter").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    filterProducts();
}

function setPriceQuickFilter(button) {
    const min = document.getElementById("price-min");
    const max = document.getElementById("price-max");

    if (min) min.value = "";
    if (max) max.value = "500";

    document.querySelectorAll(".quick-filter").forEach(item => {
        item.classList.remove("active");
    });

    button.classList.add("active");

    filterProducts();
}

function resetShopFilters() {
    const search = document.getElementById("product-search");
    const category = document.querySelector('input[name="category-filter"][value="All"]');
    const min = document.getElementById("price-min");
    const max = document.getElementById("price-max");
    const sort = document.getElementById("sort-filter");
    const pageSize = document.getElementById("page-size");

    if (search) search.value = "";
    if (category) category.checked = true;

    document.querySelectorAll(".brand-filter").forEach(input => {
        input.checked = false;
    });

    if (min) min.value = "";
    if (max) max.value = "";
    if (sort) sort.value = "default";
    if (pageSize) pageSize.value = "12";

    shopFilters.pageSize = 12;
    shopFilters.page = 1;

    document.querySelectorAll(".quick-filter").forEach((item, index) => {
        item.classList.toggle("active", index === 0);
    });

    filterProducts();
}

/* =========================================
   PRODUCT DETAILS
========================================= */

function openProduct(id) {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    navigate(`product-${product.id}`);
}

function productDetailsPage(id) {
    const product = products.find(item => item.id === Number(id));

    if (!product) {
        return `
            <section class="product-detail-page">
                <p>Product not found.</p>
                <button class="secondary-btn" onclick="navigate('shop')">
                    Back to Shop
                </button>
            </section>
        `;
    }

    const user = getCurrentUser();
    const isSaved = !!(user?.wishlist || []).includes(product.id);
    const stock = getStock(product);

    const related = products
        .filter(item => item.id !== product.id && item.brand === product.brand)
        .slice(0, 4);

    const similar = products
        .filter(item => item.id !== product.id && item.category === product.category)
        .slice(0, 4);

    const recommendations = related.length ? related : similar;

    const description = product.description ||
        `${product.name} by ${product.brand} is a beauty essential selected for your everyday routine. Explore this ${product.category.toLowerCase()} favorite and add it to your collection.`;
    const variants = Array.isArray(product.variants) && product.variants.length ? product.variants : ["Standard"];

    const image = `
        <img
            src="${escapeHTML(product.image)}"
            alt="${escapeHTML(product.name)}"
            onerror="this.style.display='none';this.nextElementSibling.style.display='grid';"
        >
        <span class="detail-image-fallback" style="display:none;">
            ${escapeHTML(product.emoji)}
        </span>
    `;

    return `
        <section class="product-detail-page">

            <div class="detail-breadcrumb">
                <a href="#home" onclick="navigate('home');return false">Home</a>
                /
                <a href="#shop" onclick="navigate('shop');return false">Shop</a>
                /
                ${escapeHTML(product.brand)}
                /
                <strong>${escapeHTML(product.name)}</strong>
            </div>

            <div class="product-detail-layout">

                <div class="detail-gallery">
                    <div class="detail-main-image">
                        ${image}

                        <button
                            class="detail-image-heart ${isSaved ? "saved" : ""}"
                            type="button"
                            onclick="toggleDetailWishlist(${product.id})"
                            aria-label="${isSaved ? "Remove from" : "Add to"} wishlist"
                            aria-pressed="${isSaved ? "true" : "false"}"
                        >
                            ${isSaved ? "♥" : "♡"}
                        </button>
                    </div>

                </div>

                <div class="detail-product-info">
                    <p class="detail-brand">${escapeHTML(product.brand)}</p>

                    <h1>${escapeHTML(product.name)}</h1>

                    <div class="detail-rating">
                        <span>★★★★★</span>
                        <b>5.0</b>
                        <a href="#product-reviews">(3 Reviews)</a>
                        <i>|</i>
                        <small>${stock <= 0 ? "Out of Stock" : stock <= 5 ? "Low Stock" : "In Stock"}</small>
                    </div>

                    <p class="detail-sku">
                        Product Code: BB-${String(product.id).padStart(4, "0")}
                    </p>

                    <p class="detail-description-short">
                        ${escapeHTML(description)}
                    </p>
                </div>

                <aside class="detail-buy-panel">
                    <strong class="detail-price">${peso(product.price)}</strong>

                    <label for="detail-variant">Option / Variant</label>
                    <select id="detail-variant" class="detail-variant-select" ${stock <= 0 ? "disabled" : ""}>
                        ${variants.map(variant => `<option value="${escapeHTML(variant)}">${escapeHTML(variant)}</option>`).join("")}
                    </select>
                    <label for="detail-quantity">Quantity</label>

                    <div class="quantity-control">
                        <button type="button" onclick="changeDetailQuantity(-1)" aria-label="Decrease quantity">−</button>

                        <input
                            id="detail-quantity"
                            type="number"
                            min="1"
                            max="${stock}"
                            value="1"
                            ${stock <= 0 ? "disabled" : ""}
                        >

                        <button type="button" onclick="changeDetailQuantity(1)" aria-label="Increase quantity">＋</button>
                    </div>

                    <button
                        class="detail-add-button"
                        type="button"
                        onclick="addDetailToCart(${product.id})"
                        ${stock < 1 ? "disabled" : ""}
                    >
                        ADD TO BAG
                    </button>

                    <button
                        class="detail-buy-button"
                        type="button"
                        onclick="buyProductNow(${product.id})"
                        ${stock < 1 ? "disabled" : ""}
                    >
                        BUY NOW
                    </button>

                    <p class="detail-stock">
                        ${stock > 0 ? `✓ Available (${stock} in stock)` : "Currently unavailable"}
                    </p>

                    <p class="detail-delivery">♡ &nbsp; Beauty delivered with care</p>
                    <p class="detail-delivery">↻ &nbsp; Easy order tracking</p>
                </aside>

            </div>

            <section class="detail-related">
                <h3>RELATED TAGS</h3>

                <div class="related-tag-list">
                    <span>${escapeHTML(product.category)}</span>
                    <span>${escapeHTML(product.brand)}</span>
                    <span>Beauty essentials</span>
                </div>
            </section>

            <div class="detail-lower-grid">

                <aside class="detail-recommendations">
                    <h3>RECOMMENDED FOR YOU</h3>

                    <div class="detail-mini-products">
                        ${recommendations.slice(0, 3).map(item => `
                            <button type="button" onclick="openProduct(${item.id})">
                                ${productImageMarkup(item, "detail-mini-image")}
                                <b>${escapeHTML(item.name)}</b>
                                <strong>${peso(item.price)}</strong>
                            </button>
                        `).join("")}
                    </div>

                    <div class="detail-review-summary" id="product-reviews">
                        <h3>REVIEWS</h3>
                        <strong>5.0 ★★★★★</strong>
                        <p>Customer reviews help others discover their next favorite.</p>
                        <small>Reviews shown are sample storefront content.</small>
                    </div>
                </aside>

                <div class="detail-tabs">
                    <div class="detail-tab-heading">
                        <span>ABOUT THIS PRODUCT</span>
                    </div>

                    <h4>Description</h4>

                    <p>${escapeHTML(description)}</p>

                    <dl>
                        <dt>Brand</dt>
                        <dd>${escapeHTML(product.brand)}</dd>

                        <dt>Category</dt>
                        <dd>${escapeHTML(product.category)}</dd>

                        <dt>Availability</dt>
                        <dd>${stock > 0 ? `${stock} available` : "Out of stock"}</dd>

                        <dt>Product code</dt>
                        <dd>BB-${String(product.id).padStart(4, "0")}</dd>
                    </dl>

                    <div class="detail-promotion">
                        <h4>PROMOTION</h4>
                        <p>Discover more beauty favorites at Blush &amp; Bloom. Add this item to your bag and enjoy a convenient shopping experience.</p>
                    </div>

                </div>

            </div>

            <section class="detail-comparison">
                <h3>YOU MAY ALSO LIKE</h3>

                <div class="detail-similar-grid">
                    ${similar.map(item => `
                        <button type="button" onclick="openProduct(${item.id})">
                            ${productImageMarkup(item, "detail-similar-image")}
                            <b>${escapeHTML(item.brand)}</b>
                            <small>${escapeHTML(item.name)}</small>
                            <strong>${peso(item.price)}</strong>
                        </button>
                    `).join("")}
                </div>
            </section>

            <button class="detail-back" type="button" onclick="navigate('shop')">
                ← Continue Shopping
            </button>

        </section>
    `;
}

function changeDetailQuantity(amount) {
    const input = document.getElementById("detail-quantity");

    if (!input || input.disabled) return;

    const max = Number(input.max);
    const current = Number(input.value) || 1;

    input.value = Math.min(
        max > 0 ? max : 1,
        Math.max(1, current + amount)
    );
}

function addDetailToCart(id) {
    if (!getCurrentUser()) {
        showToast("Please register or log in before adding items to your cart.");
        navigate("login");
        return false;
    }

    const input = document.getElementById("detail-quantity");
    const product = products.find(item => item.id === Number(id));

    if (!product) return false;

    if (!getCurrentUser()) {
        showToast("Please register or log in to add items to your cart.");
        navigate("login");
        return false;
    }

    const quantity = Math.floor(Number(input?.value || 1));
    const stock = getStock(product);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > stock) {
        showToast("Please enter a valid quantity within the available stock.");
        return false;
    }

    const variant = document.getElementById("detail-variant")?.value || "Standard";
    const user = getCurrentUser();
    const existing = user.cart.find(item => item.id === product.id && (item.variant || "Standard") === variant);
    const currentQuantity = user.cart.filter(item => item.id === product.id).reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);

    if (currentQuantity + quantity > stock) {
        showToast("You have reached the available stock.");
        return false;
    }

    if (existing) {
        existing.quantity += quantity;
    } else {
        user.cart.push({
            id: product.id,
            quantity,
            variant
        });
    }

    if (!saveDatabase()) return false;

    updateCartCount();
    showToast(`${quantity} item(s) added to your cart.`);

    return true;
}

function buyProductNow(id) {
    const added = addDetailToCart(id);

    if (added) {
        navigate("cart");
    }
}

function toggleDetailWishlist(id) {
    toggleCatalogWishlist(id);

    if (currentPage === `product-${id}`) {
        renderPage();
    }
}

function toggleCatalogWishlist(id) {
    const user = getCurrentUser();

    // Guests cannot add or remove favorites until they have an account.
    if (!user) {
        requestAuthentication("Please log in or create an account to save products to your wishlist.", currentPage);
        return;
    }

    if (!Array.isArray(user.wishlist)) {
        user.wishlist = [];
    }

    if (user.wishlist.includes(Number(id))) {
        user.wishlist = user.wishlist.filter(item => item !== Number(id));

        if (saveDatabase()) {
            showToast("Removed from your wishlist.");
        }
    } else {
        user.wishlist.push(Number(id));

        if (saveDatabase()) {
            showToast("Added to your wishlist.");
        }
    }

    if (currentPage === "shop") {
        renderFilteredProducts();
    } else if (currentPage === "home" || currentPage.startsWith("product-")) {
        renderPage();
    }
}

