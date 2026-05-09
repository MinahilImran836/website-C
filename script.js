/**
 * script.js - Unified SPA Logic for Crochet&Mi
 * Handles Tabs, Gallery, Cart, and Orders
 */

const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

// --- CUSTOM CONFIRMATION BOX ---
function customConfirm(message, onConfirm, onCancel) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        font-family: 'Comfortaa', cursive;
    `;
    
    // Create confirmation box
    const confirmBox = document.createElement('div');
    confirmBox.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        max-width: 400px;
        width: 90%;
        text-align: center;
        border: 3px solid var(--pink);
    `;
    
    confirmBox.innerHTML = `
        <h3 style="margin-bottom: 15px; color: var(--text);">Confirm Action 🌸</h3>
        <p style="margin-bottom: 25px; color: #666; line-height: 1.5;">${message}</p>
        <div style="display: flex; gap: 15px; justify-content: center;">
            <button id="confirmYes" class="button primary" style="flex: 1; height: 45px !important; min-height: 45px !important; padding: 8px 16px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important;">
                Yes ✨
            </button>
            <button id="confirmNo" class="button primary" style="flex: 1; height: 45px !important; min-height: 45px !important; padding: 8px 16px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important; background-color: #B8AEDE !important; border: 2px solid #B8AEDE !important;">
                No 🚫
            </button>
        </div>
    `;
    
    modal.appendChild(confirmBox);
    document.body.appendChild(modal);
    
    // Add event listeners
    document.getElementById('confirmYes').onclick = () => {
        document.body.removeChild(modal);
        if (onConfirm) onConfirm();
    };
    
    document.getElementById('confirmNo').onclick = () => {
        document.body.removeChild(modal);
        if (onCancel) onCancel();
    };
    
    // Close on backdrop click
    modal.onclick = (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            if (onCancel) onCancel();
        }
    };
}

// --- CUSTOM ALERT BOX ---
function customAlert(message, onClose) {
    // Create modal overlay
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        font-family: 'Comfortaa', cursive;
    `;
    
    // Create alert box
    const alertBox = document.createElement('div');
    alertBox.style.cssText = `
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        max-width: 400px;
        width: 90%;
        text-align: center;
        border: 3px solid var(--pink);
        display: flex;
        flex-direction: column;
        align-items: center;
    `;
    
    alertBox.innerHTML = `
        <h3 style="margin-bottom: 15px; color: var(--text);">Notice 🌸</h3>
        <p style="margin-bottom: 25px; color: #666; line-height: 1.5;">${message}</p>
        <button id="alertOk" class="button primary" style="flex: 1; height: 45px !important; min-height: 45px !important; padding: 8px 16px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important;">
            OK ✨
        </button>
    `;
    
    modal.appendChild(alertBox);
    document.body.appendChild(modal);
    
    // Add event listener
    document.getElementById('alertOk').onclick = () => {
        document.body.removeChild(modal);
        if (onClose) onClose();
    };
    
    // Close on backdrop click
    modal.onclick = (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            if (onClose) onClose();
        }
    };
}

let currentSlide = 0;
let selectedQuantity = 1;

// --- 1. CORE SPA TAB SWITCHING ---
async function switchTab(tabId) {
  // Check authentication for protected tabs (optimized with cache)
  if (tabId === 'cart-section' || tabId === 'orders-section') {
    // Use cached auth state first, fallback to DB check
    if (!authCache.user) {
      const { data: { user } } = await _supabase.auth.getUser();
      authCache.user = user;
      if (!user) {
        window.location.href = 'login.html';
        return;
      }
    } else if (!authCache.session) {
      const { data: { session } } = await _supabase.auth.getSession();
      authCache.session = session;
      if (!session) {
        window.location.href = 'login.html';
        return;
      }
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
    customAlert("Please login to add items to cart! 🌸", () => {
      window.location.href = 'login.html';
    });
    return;
  }

  try {
    const { data: product } = await _supabase.from('products').select('*').eq('id', productId).single();
    if (product.quantity < selectedQuantity) {
        customAlert(`Only ${product.quantity} left!`);
        return;
    }

    const { data: existing } = await _supabase.from('cart').select('*').eq('user_id', user.id).eq('product_id', productId).single();

    if (existing) {
      await _supabase.from('cart').update({ quantity: existing.quantity + selectedQuantity }).eq('id', existing.id);
    } else {
      await _supabase.from('cart').insert([{ user_id: user.id, product_id: productId, quantity: selectedQuantity }]);
    }

    customAlert("Added to cart! 🛒", () => {
      closeModal();
      switchTab('cart-section');
    });
  } catch (err) {
    console.error(err);
    customAlert("Error adding to cart.");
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
            customAlert('Product not found! ❌');
            return;
        }

        // Check if adding items (increase quantity)
        if (change > 0) {
            const availableStock = product.quantity;
            const requestedIncrease = change;
            
            if (requestedIncrease > availableStock) {
                customAlert(`Only ${availableStock} items available in stock! 📦`);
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
        customAlert('Error updating quantity. Please try again! ❌');
    }
}

async function removeFromCart(cartItemId) {
    customConfirm('Remove this item from your cart? 🎀', async () => {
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
            customAlert('Error removing item. Please try again! ❌');
        }
    });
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
    .select(`
      *,
      order_items (
        *,
        products (
          id,
          name,
          price,
          images
        )
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('❌ Error loading orders:', error);
    container.innerHTML = `<div class="card text"><h3>Error Loading Orders</h3><p class="handwritten">Please try again later!</p></div>`;
    return;
  }

  if (!orders || orders.length === 0) {
    container.innerHTML = `<div class="card text"><h3>No Orders Yet 🎀</h3><p class="handwritten">Your crochet journey begins here!</p><a href="index.html#gallery" class="button primary">Browse Shop</a></div>`;
    return;
  }

  // Process orders with items (already joined in single query)
  const ordersWithItems = orders.map(order => ({
    ...order,
    items: order.order_items || []
  }));

  container.innerHTML = ordersWithItems.map(order => {
    const canMarkReceived = order.status === 'Delivered';
    
    const itemsHTML = order.items && order.items.length > 0 
      ? order.items.map(item => {
          const product = item.products;
          const productImage = product?.images?.[0] || 'images/placeholder.jpg';
          
          return `
            <div class="card inventory-item" style="margin-bottom: 10px;">
              <img src="${productImage}" class="admin-thumb" alt="${product.name || 'Product'}" style="width: 60px; height: 60px;">
              <div class="item-info">
                <p class="item-name">${product.name || 'Unknown Product'}</p>
                <p class="price">Rs. ${item.unit_price} × ${item.quantity}</p>
                <p style="color: var(--rose); font-weight: bold;">Total: Rs. ${item.unit_price * item.quantity}</p>
              </div>
            </div>
          `;
        }).join('')
      : '<p class="handwritten">No items found for this order</p>';
    
    return `
      <div class="card" style="padding: 20px; margin-bottom: 15px; position: relative;">
        <p style="margin-bottom: 8px;"><strong>Order ID:</strong> #${String(order.id).padStart(5, '0')}</p>
        
        <p style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
            <strong>Status:</strong> 
            <span class="item-tag" style="position: static !important; transform: none !important; margin: 0 !important; display: inline-block !important; font-size: 1em; padding: 8px 12px; margin-left: 8px;">
                ${order.status}
            </span>
        </p>
        
        <p style="margin-bottom: 8px;"><strong>Total:</strong> Rs. ${order.total_price}</p>
        
        <div style="margin-bottom: 15px;">
          <h4 style="margin-bottom: 10px; color: var(--rose);">Order Items 🛍️</h4>
          ${itemsHTML}
        </div>
        
        <p class="handwritten" style="font-size: 0.9rem; margin-top: 10px; color: #666;">
            To: ${order.shipping_address}
        </p>

        ${canMarkReceived ? `
            <button onclick="markAsReceived(${order.id})" class="button primary" style="width: 100%; margin-top: 15px;">
                Mark as Received ✅
            </button>
        ` : ''}
      </div>
    `;
  }).join('');
}

async function markAsReceived(orderId) {
    customConfirm('Have you received your order? This will mark it as completed! ✅', async () => {
        try {
            const { error } = await _supabase
                .from('orders')
                .update({ status: 'Completed' })
                .eq('id', orderId);

            if (error) throw error;

            customAlert('Thank you! Your order has been marked as received and completed! 🎉');
            loadOrders();
        } catch (error) {
            console.error('Error marking order as received:', error);
            customAlert('Error updating order status! ❌');
        }
    });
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
    console.log('🔍 Checking auth state...');
    
    // Check localStorage for session indicator
    const sessionIndicator = localStorage.getItem('supabase.auth.token');
    console.log('📱 LocalStorage session found:', !!sessionIndicator);
    
    // Check if there's an existing session
    const { data: { session }, error } = await _supabase.auth.getSession();
    
    if (error) {
      console.error('❌ Error checking auth state:', error);
      return;
    }
    
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (session) {
      console.log('✅ User session restored:', session.user.email);
      console.log('📅 Session expires at:', session.expires_at ? new Date(session.expires_at * 1000) : 'No expiry');
      
      // Check if session is about to expire (within 5 minutes)
      if (session.expires_at) {
        const now = Math.floor(Date.now() / 1000);
        const timeUntilExpiry = session.expires_at - now;
        const minutesUntilExpiry = Math.floor(timeUntilExpiry / 60);
        
        console.log(`⏰ Session expires in ${minutesUntilExpiry} minutes`);
        
        if (minutesUntilExpiry < 5) {
          console.log('⚠️ Session expiring soon, attempting refresh...');
          // Try to refresh session
          const { error: refreshError } = await _supabase.auth.refreshSession();
          if (refreshError) {
            console.error('❌ Failed to refresh session:', refreshError);
          } else {
            console.log('✅ Session refreshed successfully');
          }
        }
      }
      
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
    console.error('❌ Auth state check failed:', error);
  }
}

// Logout function to clear session
async function logout() {
  try {
    const { error } = await _supabase.auth.signOut();
    if (error) {
      console.error('Logout error:', error);
      customAlert('Error logging out!');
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
    console.log('🔄 Auth state changed:', event, session?.user?.email);
    
    // Update localStorage for session persistence
    if (event === 'SIGNED_IN' && session) {
      localStorage.setItem('supabase.auth.token', session.access_token);
      localStorage.setItem('supabase.auth.user', JSON.stringify(session.user));
      console.log('💾 Session saved to localStorage');
    }
    
    if (event === 'SIGNED_OUT') {
      localStorage.removeItem('supabase.auth.token');
      localStorage.removeItem('supabase.auth.user');
      console.log('🗑️ Session removed from localStorage');
    }
    
    // Refresh UI components when auth state changes
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
      // Reload current tab content to reflect auth changes
      const currentTab = document.querySelector('.nav-tab.active')?.id?.replace('-tab', '-section');
      if (currentTab) {
        setTimeout(() => {
          if (currentTab === 'cart-section') loadCart();
          if (currentTab === 'orders-section') loadOrders();
          if (currentTab === 'gallery-section') loadGallery();
        }, 100);
      }
    }
    console.log('🔄 Auth state changed:', event, session?.user?.email);
    
    if (event === 'SIGNED_OUT') {
      console.log('❌ User was signed out unexpectedly');
      console.log('🔍 Possible reasons:');
      console.log('  - Session expired');
      console.log('  - Network connectivity issue');
      console.log('  - Manual logout');
      console.log('  - Security policy violation');
      return;
    }
    
    if (session && event === 'SIGNED_IN') {
      console.log('✅ User signed in:', session.user.email);
      console.log('📅 New session expires at:', session.expires_at ? new Date(session.expires_at * 1000) : 'No expiry');
      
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
  
  // Performance optimization: Cache auth state to reduce database calls
let authCache = {
  session: null,
  user: null,
  lastCheck: 0
};

// Periodic auth state check for cross-device sync (optimized)
  setInterval(async () => {
    const now = Date.now();
    // Only check every 10 seconds instead of 3
    if (now - authCache.lastCheck < 10000) return;
    authCache.lastCheck = now;
    
    const { data: { session } } = await _supabase.auth.getSession();
    const { data: { user } } = await _supabase.auth.getUser();
    const localToken = localStorage.getItem('supabase.auth.token');
    
    // Update cache
    authCache.session = session;
    authCache.user = user;
    
    console.log('🔄 Auth sync check:', { session: !!session, user: !!user, localToken: !!localToken });
    
    // If localStorage has token but no session, try to restore
    if (localToken && !session) {
      console.log('🔄 Restoring session from localStorage...');
      checkAuthState();
      // Reload current tab content
      const currentTab = document.querySelector('.nav-tab.active')?.id?.replace('-tab', '-section');
      if (currentTab) {
        setTimeout(() => {
          if (currentTab === 'cart-section') loadCart();
          if (currentTab === 'orders-section') loadOrders();
          if (currentTab === 'gallery-section') loadGallery();
        }, 200);
      }
    }
    
    // If session exists but user doesn't match, refresh auth state
    if (session && !user) {
      console.log('🔄 Syncing auth state across devices...');
      checkAuthState();
      // Reload current tab content
      const currentTab = document.querySelector('.nav-tab.active')?.id?.replace('-tab', '-section');
      if (currentTab) {
        if (currentTab === 'cart-section') loadCart();
        if (currentTab === 'orders-section') loadOrders();
      }
    }
  }, 10000); // Check every 10 seconds (reduced from 3)
  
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