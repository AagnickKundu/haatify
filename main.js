const products = [
    { id: 1, name: "Farm Fresh Organic Apples", category: "Fruits", price: 200, unit: "250g", image: "img/p1.png", badge: "Bestseller" },
    { id: 2, name: "Sweet Lime", category: "Fruits", price: 80, unit: "250g", image: "img/images.jpeg", badge: "Fresh" },
    { id: 3, name: "Farm Fresh Carrots", category: "Vegetables", price: 95, unit: "250g", image: "img/p3.png", badge: "Local" },
    { id: 4, name: "Organic Strawberries", category: "Fruits", price: 140, unit: "250g", image: "img/p4.png", badge: "Popular" },
    { id: 5, name: "Fresh Red Cherries", category: "Fruits", price: 150, unit: "250g", image: "img/p5.png", badge: "Fresh" },
    { id: 6, name: "Baby Potatoes", category: "Vegetables", price: 60, unit: "250g", image: "img/p6.png", badge: "Daily" },
    { id: 7, name: "Roasted Cashews", category: "Fresh Nuts", price: 320, unit: "200g", image: "img/cate4.png", badge: "Premium" },
    { id: 8, name: "Fresh Green Chillies", category: "Spices", price: 45, unit: "100g", image: "img/cate5.png", badge: "Hot" },
    { id: 9, name: "Classic Orange Drink", category: "Drinks", price: 90, unit: "500ml", image: "img/cate3.png", badge: "Chilled" },
    { id: 10, name: "Garden Vegetable Mix", category: "Vegetables", price: 180, unit: "500g", image: "img/cate2.png", badge: "Healthy" }
];

const inr = value => `₹${value.toFixed(2)}`;
let cart = [];
try { cart = JSON.parse(localStorage.getItem("haatify-cart") || "[]"); } catch { cart = []; }
if (!Array.isArray(cart)) cart = [];
let activeCategory = "All";

const container = document.getElementById("products-container");
const searchInput = document.getElementById("product-search");

function renderProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(p =>
        (activeCategory === "All" || p.category === activeCategory) &&
        p.name.toLowerCase().includes(query)
    );
    container.innerHTML = filtered.map(p => `
        <article class="product-card">
            <div class="product-image"><span class="discount">${p.badge}</span><button class="heart-btn" type="button" aria-label="Save ${p.name}"><i class='bx bx-heart'></i></button><img src="${p.image}" alt="${p.name}"></div>
            <div class="product-info"><span class="product-category">${p.category} · ${p.unit}</span><h3>${p.name}</h3><div class="product-bottom"><div class="price">${inr(p.price)} <small>/ ${p.unit}</small></div><div class="quantity-control" aria-label="Quantity"><button type="button" data-action="minus" data-id="${p.id}" aria-label="Decrease quantity">−</button><span id="qty-${p.id}">1</span><button type="button" data-action="plus" data-id="${p.id}" aria-label="Increase quantity">+</button></div></div><button class="add-cart" type="button" data-id="${p.id}"><i class='bx bx-shopping-bag'></i> Add to cart</button></div>
        </article>
    `).join("") || `<div class="no-results"><i class='bx bx-search-alt'></i><h3>No products found</h3><p>Try another search or category.</p></div>`;
}

function saveCart() {
    localStorage.setItem("haatify-cart", JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.getElementById("cart-subtotal").textContent = inr(subtotal);
    document.getElementById("checkout-total").textContent = inr(subtotal);
    document.getElementById("cart-items").innerHTML = cart.length ? cart.map(item => `
        <div class="cart-item"><img src="${item.image}" alt="${item.name}"><div class="cart-item-info"><strong>${item.name}</strong><span>${item.unit}</span><div class="cart-qty"><button type="button" data-cart-action="minus" data-id="${item.id}">−</button><span>${item.quantity}</span><button type="button" data-cart-action="plus" data-id="${item.id}">+</button></div></div><div class="cart-item-side"><strong>${inr(item.price * item.quantity)}</strong><button type="button" data-cart-action="remove" data-id="${item.id}" aria-label="Remove ${item.name}"><i class='bx bx-trash'></i></button></div></div>
    `).join("") : `<div class="empty-cart"><i class='bx bx-shopping-bag'></i><h3>Your basket is empty</h3><p>Add some fresh favourites to get started.</p><button class="btn" type="button" id="empty-shop">Start shopping</button></div>`;
    document.getElementById("checkout-open").disabled = cart.length === 0;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const quantity = Number(document.getElementById(`qty-${id}`)?.textContent || 1);
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += quantity;
    else cart.push({ ...product, quantity });
    saveCart();
    showToast(`${product.name} added to your cart`);
    openCart();
}

function openCart() {
    document.getElementById("cart-drawer").classList.add("open");
    document.getElementById("cart-drawer").setAttribute("aria-hidden", "false");
    document.getElementById("overlay").classList.add("active");
}
function closeCart() {
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("cart-drawer").setAttribute("aria-hidden", "true");
    document.getElementById("overlay").classList.remove("active");
}
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

container.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-action]");
    if (quantityButton) {
        const id = Number(quantityButton.dataset.id);
        const qty = document.getElementById(`qty-${id}`);
        const value = Number(qty.textContent);
        qty.textContent = quantityButton.dataset.action === "plus" ? value + 1 : Math.max(1, value - 1);
    }
    const addButton = event.target.closest(".add-cart");
    if (addButton) addToCart(Number(addButton.dataset.id));
    const heart = event.target.closest(".heart-btn");
    if (heart) {
        heart.classList.toggle("saved");
        heart.querySelector("i").className = heart.classList.contains("saved") ? "bx bxs-heart" : "bx bx-heart";
        showToast(heart.classList.contains("saved") ? "Saved to favourites" : "Removed from favourites");
    }
});

document.getElementById("cart-items").addEventListener("click", event => {
    const button = event.target.closest("[data-cart-action]");
    if (button) {
        const id = Number(button.dataset.id);
        const item = cart.find(p => p.id === id);
        if (!item) return;
        if (button.dataset.cartAction === "plus") item.quantity++;
        if (button.dataset.cartAction === "minus") item.quantity = Math.max(1, item.quantity - 1);
        if (button.dataset.cartAction === "remove") cart = cart.filter(p => p.id !== id);
        saveCart();
    }
    if (event.target.closest("#empty-shop")) { closeCart(); document.getElementById("products").scrollIntoView(); }
});

document.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll("#filter-pills button").forEach(pill => pill.classList.toggle("active", pill.dataset.filter === activeCategory));
    renderProducts();
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}));
document.querySelectorAll("#filter-pills button").forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.filter;
    document.querySelectorAll("#filter-pills button").forEach(pill => pill.classList.toggle("active", pill === button));
    renderProducts();
}));
searchInput.addEventListener("input", renderProducts);

document.getElementById("cart-open").addEventListener("click", openCart);
document.getElementById("cart-close").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);

const checkoutModal = document.getElementById("checkout-modal");
document.getElementById("checkout-open").addEventListener("click", () => {
    if (!cart.length) return;
    closeCart();
    checkoutModal.showModal();
});
document.getElementById("checkout-close").addEventListener("click", () => checkoutModal.close());
checkoutModal.addEventListener("cancel", event => event.preventDefault());
checkoutModal.addEventListener("click", event => {
    if (event.target === checkoutModal) checkoutModal.close();
});
document.getElementById("checkout-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const clean = value => String(value).replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
    const name = clean(data.get("name"));
    const city = clean(data.get("city"));
    const address = clean(data.get("address"));
    const phone = String(data.get("phone")).trim();
    const pin = String(data.get("pin")).trim();
    if (!/^[A-Za-z][A-Za-z .'-]{1,59}$/.test(name) || !/^[A-Za-z][A-Za-z .'-]{1,39}$/.test(city)) {
        showToast("Please enter a valid name and city");
        return;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone) || !/[1-9][0-9]{5}/.test(pin) || address.length < 10) {
        showToast("Please check your phone, PIN code and address");
        return;
    }
    const order = {
        id: `HFT-${Date.now().toString().slice(-8)}`,
        date: new Date().toISOString(),
        status: "Confirmed",
        customer: name,
        address: `${address}, ${city} - ${pin}`,
        phone,
        payment: data.get("payment"),
        items: cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity, price: item.price })),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem("haatify-orders") || "[]"); } catch { orders = []; }
    if (!Array.isArray(orders)) orders = [];
    orders.unshift(order);
    localStorage.setItem("haatify-orders", JSON.stringify(orders));
    checkoutModal.close();
    cart = [];
    saveCart();
    form.reset();
    showToast("Order placed successfully!");
});

const themeToggle = document.getElementById("theme-toggle");
function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("haatify-theme", theme);
    themeToggle.innerHTML = theme === "dark" ? "<i class='bx bx-sun'></i>" : "<i class='bx bx-moon'></i>";
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#111714" : "#ffffff";
}
setTheme(localStorage.getItem("haatify-theme") || "light");
themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

const menuIcon = document.getElementById("menu-icon");
menuIcon.addEventListener("click", () => document.querySelector(".navbar").classList.toggle("open"));
document.querySelectorAll(".navbar a").forEach(link => link.addEventListener("click", () => document.querySelector(".navbar").classList.remove("open")));

const infoModal = document.getElementById("info-modal");
const infoContent = {
    "FAQs": "<h3>Frequently asked questions</h3><p><strong>How fast is delivery?</strong><br>Most local orders arrive within 2–6 hours.</p><p><strong>Can I change an order?</strong><br>Contact us before the order is confirmed for dispatch.</p>",
    "Shipping & Delivery": "<h3>Shipping & delivery</h3><p>Delivery is available across selected neighbourhoods. Delivery charges and estimated arrival time appear during checkout. Fresh produce is packed in protective, recyclable packaging.</p>",
    "Returns Policy": "<h3>Returns and replacements</h3><p>If an item arrives damaged or is not fresh, contact us within 24 hours with an order number and photo. Eligible items are replaced or refunded promptly.</p>",
    "Privacy Policy": "<h3>Your privacy matters</h3><p>We use the details submitted through this website only to process orders and improve service. We do not sell personal information. Contact us to update or remove your details.</p>"
};
document.querySelectorAll("[data-info]").forEach(button => button.addEventListener("click", () => {
    document.getElementById("info-title").textContent = button.dataset.info;
    document.getElementById("info-content").innerHTML = infoContent[button.dataset.info];
    infoModal.showModal();
}));
document.getElementById("info-close").addEventListener("click", () => infoModal.close());

document.getElementById("newsletter-form").addEventListener("submit", event => {
    event.preventDefault();
    const input = event.currentTarget.querySelector("input");
    if (!input.checkValidity()) {
        input.reportValidity();
        return;
    }
    event.currentTarget.reset();
    showToast("You’re subscribed to Haatify offers!");
});
document.getElementById("contact-form").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const data = new FormData(event.currentTarget);
    const clean = value => String(value).replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
    const name = clean(data.get("name"));
    const email = clean(data.get("email"));
    const message = clean(data.get("message"));
    if (name.length < 2 || message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Please enter valid contact details");
        return;
    }
    const subject = encodeURIComponent("New Haatify website message");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:haatifyofficial@gmail.com?subject=${subject}&body=${body}`;
    event.currentTarget.reset();
});

const ordersModal = document.getElementById("orders-modal");
function openOrders() {
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem("haatify-orders") || "[]"); } catch { orders = []; }
    if (!Array.isArray(orders)) orders = [];
    const content = document.getElementById("orders-content");
    content.innerHTML = orders.length ? orders.map(order => `
        <article class="order-card">
            <div class="order-card-head"><div><strong>${order.id}</strong><span>${new Date(order.date).toLocaleDateString("en-IN", { dateStyle:"medium" })}</span></div><span class="order-status">${order.status}</span></div>
            <div class="order-items">${order.items.map(item => `<p>${item.quantity} × ${item.name}</p>`).join("")}</div>
            <div class="order-total"><span>Paid by ${order.payment}</span><strong>${inr(order.total)}</strong></div>
        </article>
    `).join("") : `<div class="empty-orders"><i class='bx bx-package'></i><h3>No orders yet</h3><p>Your confirmed orders will appear here.</p></div>`;
    ordersModal.showModal();
}
document.getElementById("my-orders-open").addEventListener("click", openOrders);
document.getElementById("orders-close").addEventListener("click", () => ordersModal.close());
ordersModal.addEventListener("click", event => { if (event.target === ordersModal) ordersModal.close(); });

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
updateCart();

new Swiper(".home-swiper", {
    loop: true,
    speed: 700,
    autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: "." + "swiper-pagination", clickable: true }
});
