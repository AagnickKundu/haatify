const catalogProducts = [
    {id:1,name:"Farm Fresh Organic Apples",category:"Fruits",price:200,unit:"250g",image:"img/p1.png",badge:"Bestseller"},
    {id:2,name:"Sweet Lime",category:"Fruits",price:80,unit:"250g",image:"img/images.jpeg",badge:"Fresh"},
    {id:3,name:"Farm Fresh Carrots",category:"Vegetables",price:95,unit:"250g",image:"img/p3.png",badge:"Local"},
    {id:4,name:"Organic Strawberries",category:"Fruits",price:140,unit:"250g",image:"img/p4.png",badge:"Popular"},
    {id:5,name:"Fresh Red Cherries",category:"Fruits",price:150,unit:"250g",image:"img/p5.png",badge:"Fresh"},
    {id:6,name:"Baby Potatoes",category:"Vegetables",price:60,unit:"250g",image:"img/p6.png",badge:"Daily"},
    {id:7,name:"Roasted Cashews",category:"Fresh Nuts",price:320,unit:"200g",image:"img/cate4.png",badge:"Premium"},
    {id:8,name:"Fresh Green Chillies",category:"Spices",price:45,unit:"100g",image:"img/cate5.png",badge:"Hot"},
    {id:9,name:"Classic Orange Drink",category:"Drinks",price:90,unit:"500ml",image:"img/cate3.png",badge:"Chilled"},
    {id:10,name:"Garden Vegetable Mix",category:"Vegetables",price:180,unit:"500g",image:"img/cate2.png",badge:"Healthy"},
    {id:11,name:"Farm Fresh Bananas",category:"Fruits",price:70,unit:"6 pcs",image:"img/p1.png",badge:"Value"},
    {id:12,name:"Fresh Spinach",category:"Vegetables",price:35,unit:"250g",image:"img/cate2.png",badge:"Fresh"},
    {id:13,name:"Cold Pressed Lemonade",category:"Drinks",price:120,unit:"750ml",image:"img/cate3.png",badge:"Natural"},
    {id:14,name:"Premium Almonds",category:"Fresh Nuts",price:280,unit:"200g",image:"img/cate4.png",badge:"Premium"},
    {id:15,name:"Turmeric Powder",category:"Spices",price:65,unit:"100g",image:"img/cate5.png",badge:"Pure"},
    {id:16,name:"Fresh Cow Milk",category:"Dairy",price:55,unit:"500ml",image:"img/cate1.png",badge:"Fresh"},
    {id:17,name:"Country Eggs",category:"Dairy",price:90,unit:"6 pcs",image:"img/cate1.png",badge:"Local"},
    {id:18,name:"Aged Basmati Rice",category:"Staples",price:220,unit:"1kg",image:"img/cate4.png",badge:"Premium"},
    {id:19,name:"Whole Wheat Flour",category:"Staples",price:70,unit:"1kg",image:"img/cate2.png",badge:"Staple"},
    {id:20,name:"Unrefined Jaggery",category:"Staples",price:85,unit:"500g",image:"img/cate5.png",badge:"Natural"},
    {id:21,name:"Pomegranate",category:"Fruits",price:130,unit:"2 pcs",image:"img/p4.png",badge:"Fresh"},
    {id:22,name:"Fresh Tomatoes",category:"Vegetables",price:50,unit:"500g",image:"img/p3.png",badge:"Local"},
    {id:23,name:"Cumin Seeds",category:"Spices",price:75,unit:"100g",image:"img/cate5.png",badge:"Pure"},
    {id:24,name:"Mixed Dry Fruits",category:"Fresh Nuts",price:350,unit:"250g",image:"img/cate4.png",badge:"Best value"}
];

const inr = value => `₹${value.toFixed(2)}`;
let cart = [];
try { cart = JSON.parse(localStorage.getItem("haatify-cart") || "[]"); } catch { cart = []; }
if (!Array.isArray(cart)) cart = [];
let category = "All";

const grid = document.getElementById("catalog-grid");
const search = document.getElementById("catalog-search");

function renderCatalog() {
    const query = search.value.trim().toLowerCase();
    const items = catalogProducts.filter(product =>
        (category === "All" || product.category === category) &&
        `${product.name} ${product.category}`.toLowerCase().includes(query)
    );
    grid.innerHTML = items.map(product => `
        <article class="product-card">
            <div class="product-image"><span class="discount">${product.badge}</span><img src="${product.image}" alt="${product.name}"></div>
            <div class="product-info"><span class="product-category">${product.category} · ${product.unit}</span><h3>${product.name}</h3>
                <div class="product-bottom"><div class="price">${inr(product.price)} <small>/ ${product.unit}</small></div><div class="quantity-control"><button type="button" data-action="minus" data-id="${product.id}">−</button><span id="qty-${product.id}">1</span><button type="button" data-action="plus" data-id="${product.id}">+</button></div></div>
                <button class="add-cart" type="button" data-add="${product.id}"><i class='bx bx-shopping-bag'></i> Add to cart</button>
            </div>
        </article>
    `).join("") || `<div class="no-results"><i class='bx bx-search-alt'></i><h3>No products found</h3><p>Try another search or category.</p></div>`;
}

function updateCart() {
    const count = cart.reduce((sum,item) => sum + item.quantity,0);
    document.querySelectorAll(".cart-count").forEach(el => el.textContent = count);
    const total = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
    document.getElementById("catalog-subtotal").textContent = inr(total);
    document.getElementById("catalog-cart-items").innerHTML = cart.length ? cart.map(item => `
        <div class="cart-item"><img src="${item.image}" alt="${item.name}"><div class="cart-item-info"><strong>${item.name}</strong><span>${item.unit}</span><div class="cart-qty"><button type="button" data-cart-action="minus" data-id="${item.id}">−</button><span>${item.quantity}</span><button type="button" data-cart-action="plus" data-id="${item.id}">+</button></div></div><div class="cart-item-side"><strong>${inr(item.price * item.quantity)}</strong><button type="button" data-cart-action="remove" data-id="${item.id}"><i class='bx bx-trash'></i></button></div></div>
    `).join("") : `<div class="empty-cart"><i class='bx bx-shopping-bag'></i><h3>Your basket is empty</h3><p>Add fresh favourites to get started.</p></div>`;
    localStorage.setItem("haatify-cart",JSON.stringify(cart));
}

function openCart() {
    document.getElementById("cart-drawer").classList.add("open");
    document.getElementById("overlay").classList.add("active");
}
function closeCart() {
    document.getElementById("cart-drawer").classList.remove("open");
    document.getElementById("overlay").classList.remove("active");
}
function toast(message) {
    const el=document.getElementById("toast");
    el.textContent=message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400);
}

grid.addEventListener("click", event => {
    const quantity = event.target.closest("[data-action]");
    if (quantity) {
        const span=document.getElementById(`qty-${quantity.dataset.id}`);
        const value=Number(span.textContent);
        span.textContent=quantity.dataset.action==="plus"?value+1:Math.max(1,value-1);
    }
    const add=event.target.closest("[data-add]");
    if(add){
        const product=catalogProducts.find(item=>item.id===Number(add.dataset.add));
        const quantity=Number(document.getElementById(`qty-${product.id}`).textContent);
        const existing=cart.find(item=>item.id===product.id);
        if(existing) existing.quantity+=quantity; else cart.push({...product,quantity});
        updateCart(); toast(`${product.name} added to your cart`); openCart();
    }
});

document.getElementById("catalog-cart-items").addEventListener("click",event=>{
    const button=event.target.closest("[data-cart-action]");
    if(!button) return;
    const id=Number(button.dataset.id);
    const item=cart.find(product=>product.id===id);
    if(button.dataset.cartAction==="remove") cart=cart.filter(product=>product.id!==id);
    else if(item) item.quantity=button.dataset.cartAction==="plus"?item.quantity+1:Math.max(1,item.quantity-1);
    updateCart();
});

document.querySelectorAll("#catalog-filters button").forEach(button=>button.addEventListener("click",()=>{
    category=button.dataset.filter;
    document.querySelectorAll("#catalog-filters button").forEach(item=>item.classList.toggle("active",item===button));
    renderCatalog();
}));
search.addEventListener("input",renderCatalog);
document.getElementById("catalog-cart-open").addEventListener("click",openCart);
document.getElementById("cart-close").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("menu-icon").addEventListener("click",()=>document.querySelector(".navbar").classList.toggle("open"));
const theme=document.getElementById("theme-toggle");
function setTheme(value){
    document.documentElement.dataset.theme=value;
    localStorage.setItem("haatify-theme",value);
    theme.innerHTML=value==="dark"? "<i class='bx bx-sun'></i>":"<i class='bx bx-moon'></i>";
}
setTheme(localStorage.getItem("haatify-theme")||"light");
theme.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
renderCatalog();
updateCart();
