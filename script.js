/**
 * script.js - Unified SPA Logic for Crochet&Mi
 * Handles Tabs, Gallery, Cart, and Orders
 */

const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

let currentSlide = 0;
let selectedQuantity = 1;

// --- 1. CORE SPA TAB SWITCHING ---
async function switchTab(tabId) {
  // Check authentication for protected tabs
  if (tabId === 'cart-section' || tabId === 'orders-section') {
    const { data: { user } } = await _supabase.auth.getUser();
    if (!user) {
      window.location.href = 'login.html';
      return;
    }
  }

  // Hide all sections
  document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');

  // Update Tab Buttons
  document.querySelectorAll('.nav-tab').forEach(btn => btn.classList.remove('active'));

  // Show target section
  const target = document.getElementById(tabId);
  if (target) target.style.display = 'block';

  // Find the button that was clicked or matches the tabId to make it active
  const activeBtn = Array.from(document.querySelectorAll('.nav-tab')).find(btn =>
    btn.getAttribute('onclick')?.includes(tabId)
  );
  if (activeBtn) activeBtn.classList.add('active');

  // Update Page Title
  const pageTitle = document.getElementById('pageTitle');
  if (pageTitle) {
    const titles = {
      'home-section': 'Welcome!',
      'gallery-section': 'Crochet Gallery',
      'cart-section': 'My Cart 🛒',
      'orders-section': 'My Orders 🧸'
    };
    pageTitle.textContent = titles[tabId] || 'Crochet&Mi';
  }

  // Load section-specific data
  if (tabId === 'gallery-section') fetchProducts();
  if (tabId === 'cart-section') loadCart();
  if (tabId === 'orders-section') loadOrders();
}

// --- 2. LOGO LOADER ---
async function loadSiteLogo() {
  try {
    const { data } = _supabase.storage.from('product-images').getPublicUrl('logo.png');
    if (data?.publicUrl) {
      const logo = document.getElementById('siteLogo');
      if (logo) logo.src = data.publicUrl;
    }
  } catch (error) {
    console.error('❌ Logo failed:', error);
  }
}

// --- 3. GALLERY & MODAL LOGIC ---
async function fetchProducts() {
  const { data: products, error } = await _supabase
    .from('products')
    .select('*')
    .order('id', { ascending: false });

  if (error) return console.error('Error fetching products:', error);

  const galleryGrid = document.getElementById('galleryGrid');
  if (!galleryGrid) return;

  galleryGrid.innerHTML = '';
  products.forEach(product => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    const thumbnail = product.images?.[0] || 'images/placeholder.jpg';

    item.innerHTML = `
      <div class="gallery-image">
        <span class="item-tag">${product.category || 'Handmade'}</span>
        <img src="${thumbnail}" alt="${product.name}" loading="lazy">
      </div>
      <h3>${product.name}</h3>
      <span class="price">Rs. ${product.price}</span>
    `;
    item.onclick = () => openProductModal(product);
    galleryGrid.appendChild(item);
  });
}

async function openProductModal(product) {
  const modal = document.getElementById('productModal');
  const slideContainer = document.getElementById('modalSlides');
  const orderBtnContainer = document.getElementById('orderButtonContainer');
  
  selectedQuantity = 1; 

  document.getElementById('modalProductTitle').textContent = product.name;
  document.getElementById('modalProductPrice').textContent = `Rs. ${product.price}`;
  document.getElementById('modalProductDescription').textContent = product.description;

  slideContainer.innerHTML = '';
  product.images.forEach((imgUrl, index) => {
    const slide = document.createElement('div');
    slide.className = 'slide' + (index === 0 ? ' active' : '');
    slide.innerHTML = `<img src="${imgUrl}" alt="product image">`;
    slideContainer.appendChild(slide);
  });

  const { data: { session } } = await _supabase.auth.getSession();
  
  if (!session) {
    orderBtnContainer.innerHTML = `<a href="login.html" class="button primary" style="width: 100%; margin-top: 20px;">Login to Add to Cart ✨</a>`;
  } else {
    orderBtnContainer.innerHTML = `
      <div class="quantity-control" style="display: flex; align-items: center; justify-content: center; gap: 15px; margin-top: 20px;">
        <button onclick="updateQty(-1)" class="nav-tab" style="padding: 5px 15px;">-</button>
        <span id="qtyDisplay" style="font-weight: bold; font-size: 1.2em;">1</span>
        <button onclick="updateQty(1)" class="nav-tab" style="padding: 5px 15px;">+</button>
      </div>
      <button id="addToCartBtn" class="button primary" style="width: 100%; margin-top: 15px;">Add to Cart 🎀</button>
    `;

    setTimeout(() => {
      const addBtn = document.getElementById('addToCartBtn');
      if (addBtn) addBtn.onclick = () => addToCart(product.id);
    }, 100);
  }

  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').style.display = 'none';
  document.body.style.overflow = 'auto';
}

// --- 4. CART & QUANTITY LOGIC ---
function updateQty(amt) {
  selectedQuantity = Math.max(1, selectedQuantity + amt);
  const display = document.getElementById('qtyDisplay');
  if (display) display.textContent = selectedQuantity;
}

async function addToCart(productId) {
  const btn = document.getElementById('addToCartBtn');
  if (btn) { btn.disabled = true; btn.textContent = "Adding... ☁️"; }

  const { data: { user } } = await _supabase.auth.getUser();
  if (!user) {
    alert("Please login to add items to cart! 🌸");
    window.location.href = 'login.html';
    return;
  }

  try {
    const { data: product } = await _supabase.from('products').select('*').eq('id', productId).single();
    if (product.quantity < selectedQuantity) {
        alert(`Only ${product.quantity} left!`);
        return;
    }

    const { data: existing } = await _supabase.from('cart').select('*').eq('user_id', user.id).eq('product_id', productId).single();

    if (existing) {
      await _supabase.from('cart').update({ quantity: existing.quantity + selectedQuantity }).eq('id', existing.id);
    } else {
      await _supabase.from('cart').insert([{ user_id: user.id, product_id: productId, quantity: selectedQuantity }]);
    }

    alert("Added to cart! 🛒");
    closeModal();
    switchTab('cart-section');
  } catch (err) {
    console.error(err);
    alert("Error adding to cart.");
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = "Add to Cart 🎀"; }
  }
}

// --- 5. CART LOGIC ---
let cartItems = [];

async function loadCart() {
    try {
        const { data: { user } } = await _supabase.auth.getUser();
        
        if (!user) {
            document.getElementById('cartItemsContainer').innerHTML = `
                <div class="card text">
                    <h3>Please Login 🌸</h3>
                    <div class="dotted-divider"></div>
                    <p class="handwritten">You need to login to view your cart!</p>
                    <a href="login.html" class="button primary" style="width: 100%; margin-top: 15px;">Login to Continue ✨</a>
                </div>
            `;
            document.getElementById('cartSummary').style.display = 'none';
            return;
        }

        const { data: cartData, error } = await _supabase
            .from('cart')
            .select(`
                *,
                products (
                    id,
                    name,
                    price,
                    images,
                    quantity
                )
            `)
            .eq('user_id', user.id);

        if (error) throw error;

        cartItems = cartData || [];
        displayCartItems();

    } catch (error) {
        console.error('Error loading cart:', error);
        document.getElementById('cartItemsContainer').innerHTML = `
            <div class="card text">
                <h3>Error Loading Cart ❌</h3>
                <div class="dotted-divider"></div>
                <p class="handwritten">Please try again later!</p>
            </div>
        `;
        document.getElementById('cartSummary').style.display = 'none';
    }
}

function displayCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const summaryDiv = document.getElementById('cartSummary');
    
    if (!cartItems || cartItems.length === 0) {
        container.innerHTML = `
            <div class="card text">
                <h3>Empty Cart 🛒</h3>
                <div class="dotted-divider"></div>
                <p class="handwritten">Your cart is empty! Let's add some cute creations 🍰</p>
                <button onclick="switchTab('gallery-section')" class="button primary" style="width: 100%; margin-top: 15px;">Browse Gallery 🎀</button>
            </div>
        `;
        summaryDiv.style.display = 'none';
        return;
    }

    let total = 0;
    const itemsHTML = cartItems.map(item => {
        const product = item.products;
        const itemTotal = item.quantity * product.price;
        total += itemTotal;
        
        return `
            <div class="card inventory-item">
                <img src="${product.images[0]}" class="admin-thumb" alt="${product.name}">
                <div class="item-info">
                    <p class="item-name">${product.name}</p>
                    <p class="price">Rs. ${product.price} each</p>
                    <div class="quantity-control" style="display: flex; align-items: center; gap: 10px; margin-top: 8px;">
                        <button onclick="updateCartQuantity(${item.id}, -1)" class="nav-tab" style="padding: 5px 10px;">-</button>
                        <span id="qty-${item.id}" style="font-weight: bold; min-width: 30px; text-align: center;">${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.id}, 1)" class="nav-tab" style="padding: 5px 10px;">+</button>
                        <button onclick="removeFromCart(${item.id})" class="delete-btn" style="margin-left: 10px;">🗑️</button>
                    </div>
                    <p style="margin-top: 5px; font-weight: bold; color: var(--rose);">Item Total: Rs. ${itemTotal}</p>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = itemsHTML;
    document.getElementById('totalPrice').textContent = `Rs. ${total}`;
    summaryDiv.style.display = 'block';
}

async function updateCartQuantity(cartItemId, change) {
    try {
        const item = cartItems.find(i => i.id === cartItemId);
        if (!item) return;

        const newQuantity = item.quantity + change;
        if (newQuantity < 1) {
            removeFromCart(cartItemId);
            return;
        }

        // Get current product stock
        const { data: product } = await _supabase
            .from('products')
            .select('quantity')
            .eq('id', item.product_id)
            .single();

        if (!product) {
            alert('Product not found! ❌');
            return;
        }

        // Check if adding items (increase quantity)
        if (change > 0) {
            const availableStock = product.quantity;
            const requestedIncrease = change;
            
            if (requestedIncrease > availableStock) {
                alert(`Only ${availableStock} items available in stock! 📦`);
                return;
            }
        }

        // Update cart quantity
        const { error: cartError } = await _supabase
            .from('cart')
            .update({ quantity: newQuantity })
            .eq('id', cartItemId);

        if (cartError) throw cartError;

        // Update product stock based on the change
        const stockChange = -change; // Negative because adding to cart reduces stock
        const { error: stockError } = await _supabase
            .from('products')
            .update({ quantity: product.quantity + stockChange })
            .eq('id', item.product_id);

        if (stockError) {
            console.warn('Stock update failed:', stockError);
            // Don't fail the cart operation if stock update fails
        }

        // Update local data and refresh display
        item.quantity = newQuantity;
        displayCartItems();

    } catch (error) {
        console.error('Error updating cart quantity:', error);
        alert('Error updating quantity. Please try again! ❌');
    }
}

async function removeFromCart(cartItemId) {
    if (!confirm('Remove this item from your cart? 🎀')) return;

    try {
        const item = cartItems.find(i => i.id === cartItemId);
        if (!item) return;

        // Get current product stock
        const { data: product } = await _supabase
            .from('products')
            .select('quantity')
            .eq('id', item.product_id)
            .single();

        // Delete from cart
        const { error: cartError } = await _supabase
            .from('cart')
            .delete()
            .eq('id', cartItemId);

        if (cartError) throw cartError;

        // Return stock to products table
        if (product) {
            const { error: stockError } = await _supabase
                .from('products')
                .update({ quantity: product.quantity + item.quantity })
                .eq('id', item.product_id);

            if (stockError) {
                console.warn('Stock return failed:', stockError);
                // Don't fail the cart operation if stock update fails
            }
        }

        // Remove from local array and refresh
        cartItems = cartItems.filter(cartItem => cartItem.id !== cartItemId);
        displayCartItems();

    } catch (error) {
        console.error('Error removing from cart:', error);
        alert('Error removing item. Please try again! ❌');
    }
}

// --- 6. ORDERS LOGIC ---
async function loadOrders() {
  const container = document.getElementById('orderListContainer');
  const { data: { user } } = await _supabase.auth.getUser();
  
  if (!user) {
    container.innerHTML = `<div class="card text"><h3>Please Login 🌸</h3><p class="handwritten">Login to view orders!</p><a href="login.html" class="button primary">Login</a></div>`;
    return;
  }

  const { data: orders, error } = await _supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error || !orders || orders.length === 0) {
    container.innerHTML = `<div class="card text"><h3>No Orders Yet 🛒</h3><p class="handwritten">Browse some treats!</p></div>`;
    return;
  }

  container.innerHTML = orders.map(order => {
    const canMarkReceived = order.status === 'Delivered';
    
    return `
    <div class="card" style="padding: 20px; margin-bottom: 15px; position: relative;">
        <p style="margin-bottom: 8px;"><strong>Order ID:</strong> #${String(order.id).padStart(5, '0')}</p>
        
        <p style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <strong>Status:</strong> 
            <span class="item-tag" style="position: static !important; transform: none !important; margin: 0 !important; display: inline-block !important; font-size: 1.1em; padding: 8px 12px;">
                ${order.status}
            </span>
        </p>
        
        <p style="margin-bottom: 8px;"><strong>Total:</strong> Rs. ${order.total_price}</p>
        
        <p class="handwritten" style="font-size: 0.9rem; margin-top: 10px; color: #666;">
            To: ${order.shipping_address}
        </p>

        ${canMarkReceived ? `
            <button onclick="markAsReceived(${order.id})" class="button primary" style="width: 100%; margin-top: 15px;">
                Mark as Received ✅
            </button>
        ` : ''}
    </div>
  `}).join('');
}

async function markAsReceived(orderId) {
    if (!confirm('Have you received your order? This will mark it as completed! ✅')) return;

    try {
        const { error } = await _supabase
            .from('orders')
            .update({ status: 'Completed' })
            .eq('id', orderId);

        if (error) throw error;

        alert('Thank you! Your order has been marked as received and completed! 🎉');
        loadOrders();
    } catch (error) {
        console.error('Error marking order as received:', error);
        alert('Error updating order status! ❌');
    }
}

// --- 6. SLIDESHOW ---
function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  if (slides.length <= 1) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + direction + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

// --- 7. FEATURED PRODUCT LOADING ---
let featuredProducts = [];
let currentFeaturedIndex = 0;
let slideInterval;

async function loadFeaturedProducts() {
    try {
        const { data: products, error } = await _supabase
            .from('products')
            .select('*')
            .eq('is_featured', true);

        if (error) throw error;
        featuredProducts = products || [];

        if (featuredProducts.length > 0) {
            updateFeaturedDisplay();
            
            // Only show slideshow controls if there are multiple products
            const prevArrow = document.querySelector('.prev-arrow');
            const nextArrow = document.querySelector('.next-arrow');
            const dotsContainer = document.getElementById('featuredDots');
            
            if (featuredProducts.length > 1) {
                // Multiple products - show controls and start slideshow
                if (prevArrow) prevArrow.style.display = 'block';
                if (nextArrow) nextArrow.style.display = 'block';
                if (dotsContainer) {
                    createDots();
                    dotsContainer.style.display = 'flex';
                }
                startAutoSlide();
            } else {
                // Single product - hide controls and don't start slideshow
                if (prevArrow) prevArrow.style.display = 'none';
                if (nextArrow) nextArrow.style.display = 'none';
                if (dotsContainer) dotsContainer.style.display = 'none';
            }
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function updateFeaturedDisplay() {
    if (featuredProducts.length === 0) return;

    const product = featuredProducts[currentFeaturedIndex];
    const slidesContainer = document.getElementById('featuredSlides');
    const titleEl = document.getElementById('featuredTitle');
    const descEl = document.getElementById('featuredDescription');

    // Logic: Always take the first image [0] from the array
    const displayImg = product.images?.[0] || 'images/placeholder.jpg';

    // Create slide with image
    const slideHTML = `
        <img src="${displayImg}" alt="${product.name}" class="featured-image-square" style="opacity: 0;">
    `;
    
    // Fade effect
    slidesContainer.innerHTML = slideHTML;
    const imgEl = slidesContainer.querySelector('img');
    
    setTimeout(() => {
        imgEl.style.opacity = 1;
        titleEl.innerHTML = `${product.name} <i class="fas fa-heart"></i>`;
        descEl.textContent = product.description;
        updateDots();
    }, 200);
}

function changeFeaturedSlide(direction) {
    // Only change slides if there are multiple products
    if (featuredProducts.length <= 1) return;
    
    currentFeaturedIndex = (currentFeaturedIndex + direction + featuredProducts.length) % featuredProducts.length;
    updateFeaturedDisplay();
    resetAutoSlide();
}

function createDots() {
    const container = document.getElementById('featuredDots');
    container.innerHTML = featuredProducts.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}"></span>`).join('');
}

function updateDots() {
    // Only update dots if there are multiple products
    if (featuredProducts.length <= 1) return;
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentFeaturedIndex);
    });
}

function startAutoSlide() {
    slideInterval = setInterval(() => changeFeaturedSlide(1), 5000); // Changes every 5 seconds
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// --- 8. AUTHENTICATION PERSISTENCE ---
async function checkAuthState() {
  try {
    // Check if there's an existing session
    const { data: { session }, error } = await _supabase.auth.getSession();
    
    if (error) {
      console.error('Error checking auth state:', error);
      return;
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (session) {
      console.log('✅ User session restored:', session.user.email);
      
      // Check if this is the admin user and redirect if needed
      const adminEmail = 'minahilimran836@gmail.com';
      if (session.user.email.toLowerCase() === adminEmail.toLowerCase()) {
        // Admin user should not be on the main site - redirect to admin panel
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
          console.log('👑 Admin user detected, redirecting to admin panel...');
          window.location.href = 'admin.html';
          return;
        }
      }
      
      // Show logout button for logged-in regular users
      if (logoutBtn) logoutBtn.style.display = 'block';
    } else {
      console.log('🔓 No active session found');
      // Hide logout button for logged-out users
      if (logoutBtn) logoutBtn.style.display = 'none';
    }
  } catch (error) {
    console.error('Auth state check failed:', error);
  }
}

// Logout function to clear session
async function logout() {
  try {
    const { error } = await _supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error);
      alert('Error logging out!');
    } else {
      console.log('✅ Logged out successfully');
      window.location.href = 'login.html';
    }
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

// --- 9. INITIALIZATION ---
document.addEventListener('DOMContentLoaded', function() {
  // Check authentication state first
  checkAuthState();
  
  // Listen for auth state changes
  _supabase.auth.onAuthStateChange((event, session) => {
    console.log('Auth state changed:', event, session?.user?.email);
    
    if (session && event === 'SIGNED_IN') {
      // Check if this is admin user and redirect appropriately
      const adminEmail = 'minahilimran836@gmail.com';
      if (session.user.email.toLowerCase() === adminEmail.toLowerCase()) {
        // Admin just signed in - redirect to admin panel
        if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
          console.log('👑 Admin signed in, redirecting to admin panel...');
          window.location.href = 'admin.html';
          return;
        }
      }
    }
    
    checkAuthState(); // Update logout button visibility
  });
  
  loadSiteLogo();
  loadFeaturedProducts();

  // Modal Close Controls
  const closeBtn = document.getElementById('closeModal');
  if (closeBtn) closeBtn.onclick = closeModal;

  window.onclick = (e) => {
    const modal = document.getElementById('productModal');
    if (e.target === modal) closeModal();
  };

  // Product Modal Slideshow navigation (only if elements exist)
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (prevBtn) prevBtn.onclick = () => changeSlide(-1);
  if (nextBtn) nextBtn.onclick = () => changeSlide(1);

  // Initialize with Home tab
  switchTab('home-section');
});