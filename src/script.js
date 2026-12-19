import { products, testimonials, menuLinks } from './data.js';

function loadStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let cart = loadStorage("cart");
let wishlist = loadStorage("wishlist");

function formatPrice(price) {
    return "LE " + price.toLocaleString("en-US");
}
function stars(star) {
    return "★".repeat(star) + "☆".repeat(5 - star);
}
function initApp() {
    // create prouct 
    function createProductCard(product) {
        const card = document.createElement('div');
        card.className = "group bg-white rounded-3xl overflow-hidden border border-[#EFE7DA] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
        card.innerHTML = `
                <!-- Image -->
                <div class="relative overflow-hidden">
                    <!-- Badge -->
                    ${product.isNew ? `<span class="absolute left-4 top-4 bg-[#B8860B] text-white text-xs uppercase tracking-widest px-3 py-1 rounded-full z-20">New</span>` : ''}
                    <!-- Wishlist -->
                    <button aria-label="Add to wishlist"
                        class="wishlist-btn absolute right-4 top-4 w-10 h-10 rounded-full bg-white shadow flex items-center justify-center z-20 hover:bg-[#B8860B] hover:text-white duration-300">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                    <!-- Product Image -->
                    <a href="product.html?id=${product.id}" >
                    <img src="${product.image}" alt="${product.name}" loading="lazy" class="rounded-t-3xl w-full h-72 object-cover transition duration-700 group-hover:scale-110"/>
                        </a>
                </div>
                <!-- Content -->
                <div class="p-6">
                    <div class="flex items-center justify-between">
                        <div class="flex text-[#D4AF37] text-sm">
                    ${stars(product.rating)}
                        </div>
                        <span class="text-xs text-gray-400">
                             ( ${product.storeAmount} )
                        </span>
                    </div>
                      <a href="product.html?id=${product.id}"  class="hover:text-[#B8860B] font-semibold font-serif text-xl tracking-wide text-[#3A2C2C] mt-4">
                        ${product.name}
                    </a>
                    <p class="uppercase tracking-[2px] text-sm text-gray-400 mt-2">
                       ${product.brand}
                    </p>
                    <p class="text-[#C89B3C] text-3xl font-bold mt-5">
                     ${formatPrice(product.price)}
                    </p>
                    <button
                        class="add-btn transition-all font-medium mt-6 w-full py-3 rounded-full bg-[#C89B3C] text-white uppercase tracking-widest hover:bg-[#8E6A09] duration-300">
                        Add To Cart
                    </button>
                </div>
  `;

        const btn = card.querySelector('.add-btn');
        btn.addEventListener('click', () => {
            addToCart(product.id);
        });

        const wishlistBtn = card.querySelector('.wishlist-btn');
        const isInWishlist = wishlist.some(item => String(item.id) === String(product.id));
        if (isInWishlist) {
            const productHeart = wishlistBtn.querySelector('i');
            wishlistBtn.setAttribute('aria-label', 'Remove from wishlist');
            productHeart.classList.remove('fa-regular');
            productHeart.classList.add('fa-solid', 'text-red-500');
        }
        wishlistBtn.addEventListener('click', () => {
            addToWishlist(product.id, wishlistBtn);
        });
        return card
    }

    // shop container
    let currentSearch = "";
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentSearch = searchInput.value;
            updateShop();
        });
    }


    const shopContainer = document.getElementById('shopContainer');

    function renderShop(list) {
        if (!shopContainer) return;
        shopContainer.innerHTML = "";
        if (list.length === 0) {
            shopContainer.innerHTML = `<p class="col-span-full text-center text-gray-400 py-10">No pieces found. Try a different search.</p>`;
            return;
        }
        list.forEach(product => {
            shopContainer.appendChild(createProductCard(product));
        });
    }


    // filter btn 
    const filterButtonsContainer = document.getElementById('filterButtons');

    let currentSort = "default";

    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get('category');
    let currentCategory = urlCategory || "all";

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = sortSelect.value;
            updateShop();
        });
    }

    // Update Shop
    function updateShop() {
        let list = products;
        if (currentCategory !== "all") {
            list = products.filter((product) => product.category === currentCategory);

        }
        if (currentSearch !== "") {
            list = list.filter((product) => product.name.toLowerCase().includes(currentSearch.toLowerCase()));
        }

        list = [...list];
        if (currentSort === "low") {
            list.sort((a, b) => a.price - b.price);
        }
        if (currentSort === "high") {
            list.sort((a, b) => b.price - a.price);
        }
        renderShop(list);
    }


    if (filterButtonsContainer) {
        filterButtonsContainer.addEventListener("click", (e) => {
            const filterCategory = e.target.closest('[data-category]');
            if (!filterCategory) return;

            const filterBtn = document.querySelectorAll('.filter-btn');
            filterBtn.forEach(btn => {
                btn.classList.remove('active');
            });
            filterCategory.classList.add('active');
            const category = filterCategory.dataset.category;
            currentCategory = category;
            updateShop();
        });
    }

    updateShop();
    const filterBtn = document.querySelectorAll('.filter-btn');
    filterBtn.forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.querySelector('[data-category="' + currentCategory + '"]');
    if (activeBtn) { activeBtn.classList.add('active'); }


    // Best Seller
    const productContainer = document.getElementById('bestSellerContainer');
    if (productContainer) {
        const bestSellerProducts = products.slice(0, 4);
        bestSellerProducts.forEach(product => {
            productContainer.appendChild(createProductCard(product));
        });
    }

    //  Reviews
    const testimonialsContainer = document.getElementById('reviewsContainer');
    if (testimonialsContainer) {
        testimonials.forEach(testimonial => {
            const testimonialCard = ` 
        <div
                    class="bg-white p-8 rounded-2xl border border-[#D4AF37]/30 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition hover:shadow-xl">
                    <div class="text-[#D4AF37] mb-4 text-sm">
                             ${stars(testimonial.rating)}
                    </div>

                    <p class="text-gray-600 italic mb-6 leading-relaxed">
                         ${testimonial.description}
                    </p>


                    <div class="mt-6 pt-6 border-t border-gray-100 flex items-center gap-3">
                        <div
                            class="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center text-[#4A3728] font-bold border border-[#D4AF37]/20">
                            ${testimonial.firstLetter}
                        </div>
                        <div>
                            <h4 class="font-bold text-[#4A3728] text-sm">${testimonial.author}</h4>
                            <p class="text-[#D4AF37] text-[10px] uppercase tracking-widest"> ${testimonial.type}</p>
                        </div>
                    </div>
                </div>
        `;
            testimonialsContainer.innerHTML += testimonialCard;
        });
    }

    // NavBar
    const NavContainer = document.getElementById('navbar-container');
    const mobileMenu = document.getElementById('mobileMenu');

    menuLinks.forEach(NavbarLink => {
        NavContainer.innerHTML += `
        <li>
            <a href="${NavbarLink.url}"
                class="relative after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#B8860B] after:duration-300 hover:after:w-full">
                ${NavbarLink.name}
            </a>
        </li>
    `;

        if (mobileMenu) {
            mobileMenu.innerHTML += `
            <li>
                <a href="${NavbarLink.url}" class="block hover:text-[#B8860B] duration-300">
                    ${NavbarLink.name}
                </a>
            </li>
        `;
        }
    });


    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuBtn');

    function closeMobileMenu() {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        menuBtn.querySelector('i').className = 'fa-solid fa-bars';
    }

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('flex');
            mobileMenu.classList.toggle('hidden', !isOpen);
            menuBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });

        // يقفل لما تدوسي على أي لينك
        mobileMenu.addEventListener('click', (e) => {
            if (e.target.closest('a')) closeMobileMenu();
        });
    }

    // Add To Cart
    function addToCart(productId) {
        const selectedProduct = products.find(item => String(item.id) === String(productId));
        if (!selectedProduct) return;
        const existingItem = cart.find(item => String(item.id) === String(productId));
        if (existingItem) {
            existingItem.qty++;
        } else {
            cart.push({ id: productId, qty: 1 });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartUI();
    }


    // update To Cart
    function updateCartUI() {
        let total = 0;
        cart.forEach(item => {
            total += item.qty;
        });
        const cartCountElement = document.getElementById('cartCount');
        if (cart.length > 0) {

            cartCountElement.classList.remove('hidden');
            cartCountElement.innerText = total;
        } else {

            cartCountElement.classList.add('hidden');
        }
        renderCheckout();
        renderCart();
    }
    updateCartUI();


    // Render To Cart
    function renderCart() {

        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        cartItemsContainer.innerHTML = "";
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<li class="text-center text-gray-400 py-10"> Your Cart is Empty</li>`;
            cartTotal.innerText = formatPrice(0);
            return;
        }
        let total = 0;
        cart.forEach(item => {
            const product = products.find(p => String(p.id) === String(item.id));
            if (!product) return;
            total += product.price * item.qty;
            const cartItem = ` <li class="flex gap-4 items-center bg-white rounded-2xl p-3 border border-[#EFE7DA]">
                <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-20 h-20 object-cover rounded-xl">
                <div class="flex-1">
                    <h4 class="cart-title font-serif text-sm text-[#3A2C2C] leading-snug">${product.name}</h4>
                    <p class="cart-price text-[#C89B3C] font-bold mt-1">${formatPrice(product.price)}</p>
                    <p class="cart-qty text-xs text-gray-400 mt-1">Qty: ${item.qty}</p>
                </div>
                <button data-id="${item.id}" data-action="decrease" aria-label="Decrease quantity"
    class="w-8 h-8 rounded-full border border-[#EFE7DA] hover:bg-[#EFE7DA] duration-300">-</button>
<button data-id="${item.id}" data-action="increase" aria-label="Increase quantity"
    class="w-8 h-8 rounded-full border border-[#EFE7DA] hover:bg-[#EFE7DA] duration-300">+</button>
<button data-id="${item.id}" aria-label="Remove item"
    class="delete-item w-8 h-8 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 duration-300">
    <i class="fa-regular fa-trash-can"></i>
</button>
            </li>
 `;
            cartItemsContainer.innerHTML += cartItem;
        });
        cartTotal.innerText = formatPrice(total);
    }


    // Open & Close Cart
    const cartContainer = document.getElementById('cartContent');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartBtn = document.getElementById('cartBtn');
    const cartClose = document.getElementById('cartClose');

    function openCart() {
        cartContainer.classList.remove('translate-x-full', 'rtl:-translate-x-full');
        cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
        document.body.classList.add('overflow-hidden');
        cartContainer.removeAttribute('inert');
    }
    function closeCart() {
        cartContainer.classList.add('translate-x-full', 'rtl:-translate-x-full');
        cartOverlay.classList.add('opacity-0', 'pointer-events-none');
        document.body.classList.remove('overflow-hidden');
        cartContainer.setAttribute('inert', '')
    }
    cartBtn.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCart();
    });


    // delete item from cart
    const cartItems = document.getElementById('cartItems');
    cartItems.addEventListener("click", (e) => {
        const qtyBtn = e.target.closest('[data-action]');
        const deleteBtn = e.target.closest('.delete-item');

        if (deleteBtn) {
            deleteCartItem(deleteBtn.dataset.id);
        }
        if (qtyBtn) {
            changeQty(qtyBtn.dataset.id, qtyBtn.dataset.action);
        }

    });
    function deleteCartItem(itemId) {
        cart = cart.filter((item) => String(item.id) !== String(itemId));
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartUI();
    }

    // Icrease & Decrease Qty
    function changeQty(itemId, action) {
        const editedItem = cart.find((item) => String(item.id) === String(itemId));
        if (!editedItem) return;
        if (action === "increase") {
            editedItem.qty++;
        }

        if (action === "decrease") {
            if (editedItem.qty === 1) {
                deleteCartItem(itemId);
                return;
            }
            editedItem.qty--;
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartUI();
    }

    // Add To Wishlist
    function addToWishlist(productId, wishlistBtn) {

        const selectedProduct = products.find(item => String(item.id) === String(productId));
        const productExist = wishlist.some(item => String(item.id) === String(productId));
        const productHeart = wishlistBtn.querySelector("i");
        if (productExist) {
            wishlist = wishlist.filter((item) => String(item.id) !== String(productId));
            productHeart.classList.remove('fa-solid', 'text-red-500');
            productHeart.classList.add('fa-regular');

        } else if (selectedProduct) {
            wishlist.push({ id: productId });
            productHeart.classList.remove('fa-regular');
            productHeart.classList.add('fa-solid', 'text-red-500');
        }
        wishlistBtn.setAttribute('aria-label', productExist ? 'Add to wishlist' : 'Remove from wishlist');
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        updateWishlist();

    }

    // update Wishlist
    function updateWishlist() {
        const wishListCount = document.getElementById('wishListCount');

        if (wishlist.length > 0) {

            wishListCount.classList.remove('hidden');
            wishListCount.innerText = wishlist.length;
        } else {

            wishListCount.classList.add('hidden');
        }
    }
    updateWishlist();

    // End of index.html Page


    // Wishlist Page
    const wishlistContainer = document.getElementById('wishlistContainer');
    const emptyWishlist = document.getElementById('emptyWishlist');
    const wishlistHeader = document.getElementById('wishlistHeader');

    // Render Wishlist
    function renderWishlist() {
        if (!wishlistContainer) return;
        wishlistContainer.innerHTML = "";

        const isEmpty = wishlist.length === 0;
        emptyWishlist.classList.toggle('hidden', !isEmpty);
        emptyWishlist.classList.toggle('flex', isEmpty);
        wishlistHeader.classList.toggle('hidden', isEmpty);

        wishlist.forEach(item => {

            const product = products.find(product => String(product.id) === String(item.id));

            if (!product) return;

            const card = document.createElement('div');

            card.className = "bg-white rounded-3xl overflow-hidden border border-[#EFE7DA] shadow-sm";

            card.innerHTML = `<img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-72 object-cover">

    <div class="p-6">
        <h3 class="font-serif text-xl">${product.name}</h3>
        <p class="text-gray-400 mt-2">${product.brand}</p>
        <p class="text-[#C89B3C] text-2xl font-bold mt-4">
            ${formatPrice(product.price)}
        </p>
        <button
            class="add-btn transition-all font-medium mt-6 w-full py-3 rounded-full bg-[#C89B3C] text-white uppercase tracking-widest hover:bg-[#8E6A09] duration-300">
            Add To Cart
        </button>
        <button class="remove-wishlist-btn
    w-full py-3 mt-3 rounded-full
    border border-[#EFE7DA]
    text-gray-400
    text-sm uppercase tracking-widest
    hover:border-red-400 hover:text-red-500
    hover:bg-red-50
    transition-all duration-300">
            <i class="fa-regular fa-trash-can mr-2"></i>
            Remove
        </button>
    </div> 
`;
            wishlistContainer.appendChild(card);
            const addBtn = card.querySelector('.add-btn');

            addBtn.addEventListener('click', () => {
                addToCart(product.id);
            });


            const removeBtn = card.querySelector('.remove-wishlist-btn');

            removeBtn.addEventListener('click', () => {
                deleteFromWishList(product.id);
            });

        });
    }

    // Delete Wishlist
    function deleteFromWishList(itemId) {
        wishlist = wishlist.filter((item) => String(item.id) !== String(itemId));
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        updateWishlist();
        renderWishlist();
    }

    renderWishlist();

    // Product Details
    const productDetails = document.getElementById('productDetails');
    if (productDetails) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        const detailsProduct = products.find(item => String(item.id) === String(id));
        if (!detailsProduct) {
            productDetails.innerHTML = `<div class="text-center py-20">
            <h2 class="font-serif text-3xl text-[#4A2B2B]">Product not found</h2>
            <p class="text-gray-400 mt-4">This piece doesn't exist or may have been removed.</p>
            <a href="shop.html"
                class="inline-block mt-8 px-9 py-4 rounded-full bg-[#B8860B] text-white text-xs uppercase tracking-[2px] hover:bg-[#8E6A09] transition-all duration-300">
                Back to Shop
            </a>
        </div>`;
        } else {
            document.title = `${detailsProduct.name} | AURUM Atelier`;
            productDetails.innerHTML = `  
             <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <!-- Image -->
            <div class="relative">
                <img src="${detailsProduct.image}" alt="${detailsProduct.name}"
                    class="w-full rounded-3xl object-cover shadow-lg">
                <button id="detailsWishlistBtn" aria-label="Add to wishlist"
                    class="absolute left-4 top-4 w-12 h-12 rounded-full bg-white shadow flex items-center justify-center hover:bg-[#B8860B] hover:text-white duration-300">
                    <i class="fa-regular fa-heart"></i>
                </button>
            </div>
            <!-- Info -->
            <div>
                <!-- brand -->
                <p class="uppercase tracking-[4px] text-xs text-[#B8860B]">${detailsProduct.brand}</p>
                <!-- name -->
                <h1 class="font-serif text-4xl text-[#4A2B2B] mt-4">${detailsProduct.name}</h1>
                <!-- stars -->
                <div class="text-[#D4AF37] mt-4"> ${stars(detailsProduct.rating)}</div>
                <!-- price -->
                <p class="text-[#C89B3C] text-4xl font-bold mt-6">${formatPrice(detailsProduct.price)}</p>
                <button id="detailsAddBtn"
                    class="mt-10 w-full sm:w-auto px-12 py-4 rounded-full bg-[#C89B3C] text-white uppercase tracking-widest hover:bg-[#8E6A09] duration-300">
                    Add To Cart
                </button>


            </div>
        </div>`;
            const detailsAddBtn = document.getElementById('detailsAddBtn');
            detailsAddBtn.addEventListener('click', () => {
                addToCart(detailsProduct.id);
            });

            const detailsWishlistBtn = document.getElementById('detailsWishlistBtn');
            if (wishlist.some(item => String(item.id) === String(detailsProduct.id))) {
                const heart = detailsWishlistBtn.querySelector('i');
                heart.classList.remove('fa-regular');
                heart.classList.add('fa-solid', 'text-red-500');
                detailsWishlistBtn.setAttribute('aria-label', 'Remove from wishlist');
            }
            detailsWishlistBtn.addEventListener('click', () => {
                addToWishlist(detailsProduct.id, detailsWishlistBtn);
            });
        }

    }

    // checkout 
    function renderCheckout() {
        const checkoutItems = document.getElementById('checkoutItems');
        const checkoutTotal = document.getElementById('checkoutTotal');
        if (!checkoutItems) return;
        checkoutItems.innerHTML = "";
        if (cart.length === 0) {
            checkoutItems.innerHTML = `<li class="text-center text-gray-400 py-10"> Your Cart is Empty</li>`;
            checkoutTotal.innerText = formatPrice(0);
            return;
        }
        let total = 0;
        cart.forEach(item => {
            const product = products.find(p => String(p.id) === String(item.id));
            if (!product) return;
            total += product.price * item.qty;
            const checkCartItem = `<li class="flex gap-4 items-center bg-white rounded-2xl p-3 border border-[#EFE7DA]">
                <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-20 h-20 object-cover rounded-xl">
                <div class="flex-1">
                    <h4 class="cart-title font-serif text-sm text-[#3A2C2C] leading-snug">${product.name}</h4>
                    <p class="cart-price text-[#C89B3C] font-bold mt-1">${formatPrice(product.price)}</p>
                    <p class="cart-qty text-xs text-gray-400 mt-1">Qty: ${item.qty}</p>
                </div>
            </li>
 `;
            checkoutItems.innerHTML += checkCartItem;
        });
        checkoutTotal.innerText = formatPrice(total);
    }
    renderCheckout();
    const confirmBtn = document.querySelector('#checkoutForm button[type="submit"]');
    if (confirmBtn && cart.length === 0) {
        confirmBtn.disabled = true;
        confirmBtn.classList.add('opacity-50', 'cursor-not-allowed');
    }
    function showError(input, message) {
        const hint = input.nextElementSibling;
        hint.textContent = message;
        hint.classList.remove('hidden')
    }
    function clearError(input) {
        const hint = input.nextElementSibling;
        hint.textContent = "";
        hint.classList.add('hidden')
    }

    const checkoutForm = document.getElementById('checkoutForm');

    if (checkoutForm) {
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const address = document.getElementById('address');
        const city = document.getElementById('city');
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (cart.length === 0) return;
            let isValid = true;
            clearError(fullName);
            clearError(email);
            clearError(phone);
            clearError(address);
            clearError(city);
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^01[0125][0-9]{8}$/;
            if (fullName.value.trim() === "") {
                showError(fullName, "Name is required");
                isValid = false;
            }
            else if (fullName.value.trim().length < 3) {
                showError(fullName, "Please enter a valid Name");
                isValid = false;
            }
            if (email.value.trim() === "") {
                showError(email, "Email is required");
                isValid = false;
            }
            else if (!emailPattern.test(email.value.trim())) {
                showError(email, "Please enter a valid Email");
                isValid = false;
            }
            if (phone.value.trim() === "") {
                showError(phone, "Phone is required");
                isValid = false;
            }
            else if (!phonePattern.test(phone.value.trim())) {
                showError(phone, "Please enter a valid Phone Number");
                isValid = false;
            }
            if (address.value.trim() === "") {
                showError(address, "Address is required");
                isValid = false;
            }
            if (city.value.trim() === "") {
                showError(city, "City is required");
                isValid = false;
            }
            if (isValid) {
                cart.length = 0;
                updateCartUI();
                localStorage.setItem("cart", JSON.stringify(cart));

                const orderSuccess = document.getElementById('orderSuccess');
                orderSuccess.classList.remove('hidden');
                const checkoutContainer = document.getElementById('checkoutContainer');
                checkoutContainer.classList.add('hidden');

            }
        });
    }

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const contactName = document.getElementById('contactName');
        const contactEmail = document.getElementById('contactEmail');
        const contactMessage = document.getElementById('contactMessage');
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            clearError(contactName);
            clearError(contactEmail);
            clearError(contactMessage);

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (contactName.value.trim() === "") {
                showError(contactName, "Name is required");
                isValid = false;
            }
            else if (contactName.value.trim().length < 3) {
                showError(contactName, "Please enter a valid Name");
                isValid = false;
            }
            if (contactEmail.value.trim() === "") {
                showError(contactEmail, "Email is required");
                isValid = false;
            }
            else if (!emailPattern.test(contactEmail.value.trim())) {
                showError(contactEmail, "Please enter a valid Email");
                isValid = false;
            }
            if (contactMessage.value.trim() === "") {
                showError(contactMessage, "Message is required");
                isValid = false;
            }

            if (isValid) {
                const contactSuccess = document.getElementById('contactSuccess');
                contactForm.reset();
                contactSuccess.classList.remove('hidden');
                contactForm.classList.add('hidden');
            }
        });
    }

    // Newsletter
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        const newsletterEmail = document.getElementById('newsletterEmail');
        const newsletterMsg = document.getElementById('newsletterMsg');
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            newsletterMsg.classList.remove('hidden', 'text-green-600', 'text-red-500');
            if (!emailPattern.test(newsletterEmail.value.trim())) {
                newsletterMsg.textContent = "Please enter a valid email";
                newsletterMsg.classList.add('text-red-500');
                return;
            }
            newsletterMsg.textContent = "Thank you for subscribing!";
            newsletterMsg.classList.add('text-green-600');
            newsletterForm.reset();
        });
    }
}

initApp();