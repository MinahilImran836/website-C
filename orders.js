const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

// Load orders logo from Supabase storage
async function loadOrdersLogo() {
    try {
        const { data } = _supabase.storage
            .from('product-images')
            .getPublicUrl('logo.png');
        
        if (data?.publicUrl) {
            const logoImg = document.getElementById('ordersLogo');
            if (logoImg) {
                logoImg.src = data.publicUrl;
                console.log('✅ Orders logo loaded from Supabase:', data.publicUrl);
            }
        }
    } catch (error) {
        console.error('❌ Could not load orders logo from Supabase:', error);
        // No fallback - only Supabase loading
    }
}

// Load logo when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadOrdersLogo();
});

document.addEventListener('DOMContentLoaded', function() {
    const { data: { user } } = _supabase.auth.getUser();
    
    if (!user) {
        document.getElementById('orderListContainer').innerHTML = `
            <div class="card text">
                <h3>Please Login 🌸</h3>
                <div class="dotted-divider"></div>
                <p class="handwritten">You need to login to view your orders!</p>
                <a href="login.html" class="button primary" style="width: 100%; margin-top: 15px;">Login to Continue ✨</a>
            </div>
        `;
        return;
    }

    // Fetch user's orders
    _supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .then(({ data }) => {
            const orderList = document.getElementById('orderListContainer');
            
            if (!data || data.length === 0) {
                orderList.innerHTML = `
                    <div class="card text">
                        <h3>No Orders Yet 🛒</h3>
                        <div class="dotted-divider"></div>
                        <p class="handwritten">You haven't placed any orders yet. Let's add some cute creations to your cart! 🍰</p>
                        <a href="gallery.html" class="button primary" style="width: 100%; margin-top: 15px;">Browse Gallery 🎀</a>
                    </div>
                `;
                return;
            }

            orderList.innerHTML = data.map(order => `
                <div class="card">
                    <p><strong>Order #${order.id}</strong> - ${order.status}</p>
                    <p style="font-size:0.8em;">${order.shipping_address}</p>
                    <div style="display:flex; gap:5px; margin-top:10px;">
                        <input type="text" id="track-${order.id}" placeholder="Courier ID" class="cute-input" style="margin:0; flex:1;">
                        <button onclick="shipOrder(${order.id})" class="button primary">Ship</button>
                    </div>
                </div>
            `).join('');
        })
        .catch(error => {
            console.error('Error fetching orders:', error);
            document.getElementById('orderListContainer').innerHTML = `
                <div class="card text">
                    <h3>Error Loading Orders ❌</h3>
                    <div class="dotted-divider"></div>
                    <p class="handwritten">Please try again later!</p>
                </div>
            `;
        });
});

async function shipOrder(id) {
    const track = document.getElementById(`track-${id}`).value;
    await _supabase.from('orders').update({ status: 'Dispatched', tracking_id: track }).eq('id', id);
    loadOrders(); // Refresh the list
}
