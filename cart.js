/**
 * cart.js - Cart functionality for Crochet&Mi
 */

const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

let cartItems = [];

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
});

async function loadCartItems() {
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
    }
}

// Load cart logo from Supabase storage
async function loadCartLogo() {
    try {
        const { data } = _supabase.storage
            .from('product-images')
            .getPublicUrl('logo.png');
        
        if (data?.publicUrl) {
            const logoImg = document.getElementById('cartLogo');
            if (logoImg) {
                logoImg.src = data.publicUrl;
                console.log('✅ Cart logo loaded from Supabase:', data.publicUrl);
            }
        }
    } catch (error) {
        console.error('❌ Could not load cart logo from Supabase:', error);
        // No fallback - only Supabase loading
    }
}

// Load logo when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadCartLogo();
});

function displayCartItems() {
    const container = document.getElementById('cartItemsContainer');
    const summaryDiv = document.getElementById('cartSummary');
    
    if (!cartItems || cartItems.length === 0) {
        container.innerHTML = `
            <div class="card text">
                <h3>Empty Cart 🛒</h3>
                <div class="dotted-divider"></div>
                <p class="handwritten">Your cart is empty! Let's add some cute creations 🍰</p>
                <a href="gallery.html" class="button primary" style="width: 100%; margin-top: 15px;">Browse Gallery 🎀</a>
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

        // Check if product has enough stock
        const { data: product } = await _supabase
            .from('products')
            .select('quantity')
            .eq('id', item.product_id)
            .single();

        if (product && newQuantity > product.quantity) {
            alert(`Only ${product.quantity} items available in stock! 📦`);
            return;
        }

        // Update cart quantity
        const { error } = await _supabase
            .from('cart')
            .update({ quantity: newQuantity })
            .eq('id', cartItemId);

        if (error) throw error;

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
        const { error } = await _supabase
            .from('cart')
            .delete()
            .eq('id', cartItemId);

        if (error) throw error;

        // Remove from local array and refresh
        cartItems = cartItems.filter(item => item.id !== cartItemId);
        displayCartItems();

    } catch (error) {
        console.error('Error removing from cart:', error);
        alert('Error removing item. Please try again! ❌');
    }
}
