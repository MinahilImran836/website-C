const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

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
        alert("Please login to place an order! 🌸");
        return;
    }

    const shippingData = {
        name: document.getElementById('shipName').value,
        phone: document.getElementById('shipPhone').value,
        address: document.getElementById('shipAddress').value
    };

    // Validate form
    if (!shippingData.name || !shippingData.phone || !shippingData.address) {
        alert("Please fill in all shipping details! 📝");
        return;
    }

    // Additional validation checks
    if (shippingData.name.trim().length < 3) {
        alert("Please enter your full name (at least 3 characters)! 📝");
        return;
    }

    if (shippingData.phone.trim().length < 10) {
        alert("Please enter a valid phone number (at least 10 digits)! 📱");
        return;
    }

    // Validate Pakistani phone format (03xx-xxxxxxx)
    const phoneRegex = /^03\d{2}-?\d{7,8}$/;
    if (!phoneRegex.test(shippingData.phone.trim())) {
        alert("Please enter a valid Pakistani phone number (format: 03xx-xxxxxxx)! 📱");
        return;
    }

    if (shippingData.address.trim().length < 10) {
        alert("Please enter a complete address (at least 10 characters)! 🏠");
        return;
    }

    // Check for minimum address components
    const addressWords = shippingData.address.trim().split(/\s+/);
    if (addressWords.length < 5) {
        alert("Please enter a complete address with street, city, and area! 🏠");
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
            alert("Your cart is empty! 🛒");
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

        // 3. Clear cart
        const { error: clearError } = await _supabase.from('cart').delete().eq('user_id', user.id);
        if (clearError) console.warn('Could not clear cart:', clearError);

        // 4. Redirect to confirmation
        window.location.href = `confirm.html?orderId=${order.id}`;

    } catch (error) {
        console.error('Checkout error:', error);
        alert("Error placing order: " + error.message + " ❌");
    }
});