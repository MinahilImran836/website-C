const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

async function loadMyOrders() {
    const { data: { user } } = await _supabase.auth.getUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const { data: orders, error } = await _supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

    const container = document.getElementById('orderListContainer');
    
    if (error || !orders.length) {
        container.innerHTML = `<div class="card text"><p class="handwritten">No orders yet! 🌸</p></div>`;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="card text">
            <div class="sticker" style="background: ${getStatusColor(order.status)}">${order.status}</div>
            <h3>Order #${order.id.toString().padStart(4, '0')}</h3>
            <p style="font-size: 0.8em; color: #888;">${new Date(order.created_at).toLocaleDateString()}</p>
            <div class="dotted-divider"></div>
            <p><strong>Total:</strong> Rs. ${order.total_price}</p>
            
            ${order.tracking_id ? `
                <div style="margin-top: 10px; padding: 10px; background: white; border-radius: 10px; border: 1px dashed var(--rose);">
                    <p style="font-size: 0.9em;"><strong>Tracking:</strong> ${order.tracking_id}</p>
                </div>
            ` : `<p class="handwritten" style="margin-top:10px; color: var(--rose);">I'm working on this! ✨</p>`}
        </div>
    `).join('');
}

function getStatusColor(status) {
    if (status === 'Pending') return 'var(--pink)';
    if (status === 'Dispatched') return 'var(--green)';
    if (status === 'Delivered') return '#A8E6CF';
    return '#ccc';
}

loadMyOrders();