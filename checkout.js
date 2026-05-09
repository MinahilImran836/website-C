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

// Load checkout logo from Supabase storage
async function loadCheckoutLogo() {
    try {
        const { data } = _supabase.storage
            .from('product-images')
            .getPublicUrl('logo.png');
        
        if (data?.publicUrl) {
            const logoImg = document.getElementById('checkoutLogo');
            if (logoImg) {
                logoImg.src = data.publicUrl;
                console.log('✅ Checkout logo loaded from Supabase:', data.publicUrl);
            }
        }
    } catch (error) {
        console.error('❌ Could not load checkout logo from Supabase:', error);
        // No fallback - only Supabase loading
    }
}

// Load cart and logo when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutLogo();
    loadCartSummary();
});

async function loadCartSummary() {
    try {
        const { data: { user } } = await _supabase.auth.getUser();
        
        if (!user) {
            document.getElementById('checkoutSummary').innerHTML = `
                <p class="handwritten">Please login to view your cart! 🌸</p>
                <a href="login.html" class="button primary" style="width: 100%; margin-top: 10px;">Login ✨</a>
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
                    images
                )
            `)
            .eq('user_id', user.id);

        if (error) throw error;

        if (!cartData || cartData.length === 0) {
            document.getElementById('checkoutSummary').innerHTML = `
                <p class="handwritten">Your cart is empty! 🛒</p>
                <a href="index.html" class="button primary" style="width: 100%; margin-top: 10px;">Browse Gallery 🎀</a>
            `;
            return;
        }

        let total = 0;
        const itemsHTML = cartData.map(item => {
            const product = item.products;
            const itemTotal = item.quantity * product.price;
            total += itemTotal;
            
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px dashed var(--pink);">
                    <div>
                        <p style="font-weight: bold; margin: 0;">${product.name}</p>
                        <p style="font-size: 0.8em; margin: 0;">Qty: ${item.quantity} × Rs. ${product.price}</p>
                    </div>
                    <p style="font-weight: bold; color: var(--rose); margin: 0;">Rs. ${itemTotal}</p>
                </div>
            `;
        }).join('');

        document.getElementById('checkoutSummary').innerHTML = `
            ${itemsHTML}
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 0; margin-top: 10px; border-top: 2px solid var(--rose);">
                <p style="font-weight: bold; font-size: 1.2em;">Total:</p>
                <p style="font-weight: bold; font-size: 1.2em; color: var(--rose);">Rs. ${total}</p>
            </div>
        `;

    } catch (error) {
        console.error('Error loading cart summary:', error);
        document.getElementById('checkoutSummary').innerHTML = `
            <p class="handwritten">Error loading cart! ❌</p>
        `;
    }
}

document.getElementById('checkoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const { data: { user } } = await _supabase.auth.getUser();
    if (!user) {
        customAlert("Please login to place an order! 🌸");
        return;
    }

    const shippingData = {
        name: document.getElementById('shipName').value,
        phone: document.getElementById('shipPhone').value,
        address: document.getElementById('shipAddress').value
    };

    // Validate form
    if (!shippingData.name || !shippingData.phone || !shippingData.address) {
        customAlert("Please fill in all shipping details! 📝");
        return;
    }

    // Additional validation checks
    if (shippingData.name.trim().length < 3) {
        customAlert("Please enter your full name (at least 3 characters)! 📝");
        return;
    }

    if (shippingData.phone.trim().length < 10) {
        customAlert("Please enter a valid phone number (at least 10 digits)! 📱");
        return;
    }

    // Validate Pakistani phone format (03xx-xxxxxxx)
    const phoneRegex = /^03\d{2}-?\d{7,8}$/;
    if (!phoneRegex.test(shippingData.phone.trim())) {
        customAlert("Please enter a valid Pakistani phone number (format: 03xx-xxxxxxx)! 📱");
        return;
    }

    if (shippingData.address.trim().length < 10) {
        customAlert("Please enter a complete address (at least 10 characters)! 🏠");
        return;
    }

    try {
        // Get cart items for order
        const { data: cartItems, error: cartError } = await _supabase
            .from('cart')
            .select(`
                *,
                products (
                    id,
                    name,
                    price
                )
            `)
            .eq('user_id', user.id);

        if (cartError) throw cartError;
        if (!cartItems || cartItems.length === 0) {
            customAlert("Your cart is empty! 🛒");
            return;
        }

        // Calculate total
        const total = cartItems.reduce((sum, item) => sum + (item.quantity * item.products.price), 0);

        // 1. Create the Master Order
        const { data: order, error: orderErr } = await _supabase
            .from('orders')
            .insert([{
                user_id: user.id,
                total_price: total,
                shipping_address: shippingData.address,
                phone_number: shippingData.phone,
                status: 'Pending'
            }])
            .select().single();

        if (orderErr) throw orderErr;

        // 2. Insert into order_items
        const orderItems = cartItems.map(item => ({
            order_id: order.id,
            product_id: item.product_id,
            quantity: item.quantity,
            unit_price: item.products.price
        }));

        const { error: itemsError } = await _supabase.from('order_items').insert(orderItems);
        if (itemsError) throw itemsError;

        // SECURE: Deduct stock when order is placed (not when adding to cart)
        for (const item of cartItems) {
            const { data: product } = await _supabase
                .from('products')
                .select('quantity')
                .eq('id', item.product_id)
                .single();
            
            if (product) {
                const newStock = product.quantity - item.quantity;
                if (newStock >= 0) {
                    const { error: stockError } = await _supabase
                        .from('products')
                        .update({ quantity: newStock })
                        .eq('id', item.product_id);
                    
                    if (stockError) {
                        console.error('Stock deduction failed for product', item.product_id, stockError);
                    } else {
                        console.log(`✅ Stock deducted: ${item.product_id}, new quantity: ${newStock}`);
                    }
                } else {
                    console.error(`❌ Insufficient stock for product ${item.product_id}`);
                }
            }
        }

        // 3. Clear cart
        const { error: clearError } = await _supabase.from('cart').delete().eq('user_id', user.id);
        if (clearError) console.warn('Could not clear cart:', clearError);

        // 4. Redirect to confirmation
        window.location.href = `confirm.html?orderId=${order.id}`;

    } catch (error) {
        console.error('Checkout error:', error);
        customAlert("Error placing order: " + error.message + " ❌");
    }
});