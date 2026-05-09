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
            <button id="confirmYes" class="button primary" style="flex: 1; height: 45px !important; min-height: 45px !important; padding: 8px 16px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important;">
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

// --- 1. SECURITY & INITIALIZATION ---
async function secureCheck() {
    const { data: { user } } = await _supabase.auth.getUser();
    const adminEmail = 'minahilimran836@gmail.com'; 

    if (!user || user.email.toLowerCase() !== adminEmail.toLowerCase()) {
        customAlert("Restricted Access! 🌸", () => {
            window.location.href = 'login.html';
        });
    } else {
        document.getElementById('adminBody').style.display = 'flex'; // Changed to flex for centering
        loadAdminLogo(); // Load logo from Supabase
        loadOrders(); 
    }
}

// Load admin logo from Supabase storage
async function loadAdminLogo() {
    try {
        const { data } = _supabase.storage
            .from('product-images')
            .getPublicUrl('logo.png');
        
        if (data?.publicUrl) {
            const logoImg = document.getElementById('adminLogo');
            if (logoImg) {
                logoImg.src = data.publicUrl;
                console.log('✅ Admin logo loaded from Supabase:', data.publicUrl);
            }
        }
    } catch (error) {
        console.error('❌ Could not load admin logo from Supabase:', error);
        // No fallback - only Supabase loading
    }
}

// --- 2. TAB NAVIGATION ---
function switchTab(tabId) {
    document.querySelectorAll('.admin-tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.nav-tab').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).style.display = 'block';
    if (event) event.currentTarget.classList.add('active');
    
    if(tabId === 'orders-section') loadOrders();
    if(tabId === 'manage-section') loadInventory();
}

// --- 3. UPLOAD LOGIC ---
async function createProduct(e) {
    e.preventDefault();
    const btn = document.getElementById('uploadBtn');
    const status = document.getElementById('uploadStatus');
    const files = document.getElementById('pFiles').files;
    
    // Validate file sizes (max 5MB per file)
    const maxSize = 5 * 1024 * 1024; // 5MB
    for (let file of files) {
        if (file.size > maxSize) {
            customAlert(`File "${file.name}" is too large! Maximum size is 5MB per file. 📏`);
            btn.disabled = false;
            return;
        }
    }
    
    btn.disabled = true; 
    status.textContent = `Uploading ${files.length} image${files.length > 1 ? 's' : ''}... ☁️`;

    const name = document.getElementById('pName').value;
    const price = document.getElementById('pPrice').value;
    const quantity = document.getElementById('pQuantity').value;
    const category = document.getElementById('pCategory').value;
    const featured = document.getElementById('pFeatured').checked;
    const desc = document.getElementById('pDesc').value;

    try {
        const imageUrls = [];
        
        // Upload all images in parallel for faster performance
        const uploadPromises = Array.from(files).map(async (file) => {
            const fileName = `${Date.now()}-${file.name}`;
            const { error: upErr } = await _supabase.storage
                .from('product-images')
                .upload(`products/${fileName}`, file);
            
            if (upErr) throw upErr;
            const { data } = _supabase.storage.from('product-images').getPublicUrl(`products/${fileName}`);
            return data.publicUrl;
        });
        
        // Wait for all uploads to complete
        const uploadedUrls = await Promise.all(uploadPromises);
        imageUrls.push(...uploadedUrls);

        const { error: dbErr } = await _supabase.from('products').insert([{
            name, 
            price: parseInt(price), 
            quantity: parseInt(quantity), 
            category: category || null, 
            is_featured: featured, 
            description: desc, 
            images: imageUrls
        }]);

        if (dbErr) throw dbErr;
        status.textContent = "Slay! Product added. 🍰";
        document.getElementById('productForm').reset();
    } catch (err) {
        status.textContent = "❌ " + err.message;
    } finally { 
        btn.disabled = false; 
    }
}

document.getElementById('productForm').addEventListener('submit', createProduct);

// --- Image Preview Functionality ---
document.getElementById('pFiles').addEventListener('change', function(e) {
    const files = e.target.files;
    const previewDiv = document.getElementById('imagePreview');
    const previewContainer = document.getElementById('previewContainer');
    
    if (files.length > 0) {
        previewDiv.style.display = 'block';
        previewContainer.innerHTML = '';
        
        Array.from(files).forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const previewItem = document.createElement('div');
                    previewItem.style.cssText = `
                        position: relative;
                        width: 80px;
                        height: 80px;
                        border-radius: 10px;
                        overflow: hidden;
                        border: 2px solid var(--pink);
                        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                    `;
                    
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.style.cssText = `
                        width: 100%;
                        height: 100%;
                        object-fit: cover;
                    `;
                    
                    const label = document.createElement('div');
                    label.textContent = `${index + 1}`;
                    label.style.cssText = `
                        position: absolute;
                        top: 2px;
                        left: 2px;
                        background: var(--rose);
                        color: white;
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 10px;
                        font-weight: bold;
                        font-family: 'Comfortaa', cursive;
                    `;
                    
                    const removeBtn = document.createElement('div');
                    removeBtn.innerHTML = '×';
                    removeBtn.style.cssText = `
                        position: absolute;
                        top: 2px;
                        right: 2px;
                        background: var(--rose);
                        color: white;
                        width: 18px;
                        height: 18px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 14px;
                        font-weight: bold;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        z-index: 10;
                    `;
                    removeBtn.title = 'Remove this image';
                    
                    // Add hover effect
                    removeBtn.addEventListener('mouseenter', () => {
                        removeBtn.style.background = '#ff4757';
                        removeBtn.style.transform = 'scale(1.1)';
                    });
                    removeBtn.addEventListener('mouseleave', () => {
                        removeBtn.style.background = 'var(--rose)';
                        removeBtn.style.transform = 'scale(1)';
                    });
                    
                    // Add click handler to remove image
                    removeBtn.addEventListener('click', () => {
                        removeImageFromPreview(index);
                    });
                    
                    previewItem.appendChild(img);
                    previewItem.appendChild(label);
                    previewItem.appendChild(removeBtn);
                    previewContainer.appendChild(previewItem);
                };
                reader.readAsDataURL(file);
            }
        });
    } else {
        previewDiv.style.display = 'none';
        previewContainer.innerHTML = '';
    }
});

// --- Remove Image from Preview Function ---
function removeImageFromPreview(indexToRemove) {
    const fileInput = document.getElementById('pFiles');
    const previewContainer = document.getElementById('previewContainer');
    
    // Create new FileList without the removed image
    const files = Array.from(fileInput.files);
    const newFiles = files.filter((file, index) => index !== indexToRemove);
    
    // Create a new DataTransfer object to set the updated file list
    const dataTransfer = new DataTransfer();
    newFiles.forEach(file => dataTransfer.items.add(file));
    
    // Update the file input with the new file list
    fileInput.files = dataTransfer.files;
    
    // Trigger the change event to regenerate the preview
    const event = new Event('change', { bubbles: true });
    fileInput.dispatchEvent(event);
}

// --- 4. MANAGE INVENTORY (UPDATE & DELETE) ---
async function loadInventory() {
    const list = document.getElementById('inventoryList');
    const { data: products, error } = await _supabase.from('products').select('*').order('id', {ascending: false});

    if (!products?.length) { list.innerHTML = "<p>Empty shop!</p>"; return; }

    list.innerHTML = products.map(p => `
        <div class="card inventory-item">
            <img src="${p.images[0]}" class="admin-thumb">
            <div class="item-info">
                <p class="item-name">${p.name}</p>
                <p class="price">Rs. ${p.price}</p>
                <p style="font-size: 0.8em; margin-top: 2px;">Category: ${p.category || 'Uncategorized'}</p>
                <p style="font-size: 0.8em; margin-top: 2px;">Stock: ${p.quantity || 0} items</p>
                <p style="font-size: 0.8em; margin-top: 2px;">${p.is_featured ? '⭐ Featured' : 'Regular Item'}</p>
            </div>
            <div style="display: flex; flex-direction: column; gap: 5px;">
                <button onclick="editProduct(${p.id})" class="delete-btn" style="background: var(--mint); color: var(--rose);">✏️</button>
                <button onclick="deleteProduct(${p.id}, ${JSON.stringify(p.images).replace(/"/g, '&quot;')})" class="delete-btn">🗑️</button>
            </div>
        </div>
    `).join('');
}


async function editProduct(id) {
    try {
        const { data: product } = await _supabase.from('products').select('*').eq('id', id).single();
        if (!product) throw new Error('Product not found');

        // Switch to add item tab
        switchTab('inventory-section');
        
        // Fill form with product data
        document.getElementById('pName').value = product.name;
        document.getElementById('pPrice').value = product.price;
        document.getElementById('pQuantity').value = product.quantity || 0;
        document.getElementById('pCategory').value = product.category || '';
        document.getElementById('pFeatured').checked = product.is_featured || false;
        document.getElementById('pDesc').value = product.description || '';
        
        // Change submit button to update mode
        const submitBtn = document.getElementById('uploadBtn');
        submitBtn.textContent = 'Update Product ✨';
        submitBtn.onclick = async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('pName').value;
            const price = document.getElementById('pPrice').value;
            const quantity = document.getElementById('pQuantity').value;
            const category = document.getElementById('pCategory').value;
            const featured = document.getElementById('pFeatured').checked;
            const desc = document.getElementById('pDesc').value;
            const files = document.getElementById('pFiles').files;
            
            const btn = document.getElementById('uploadBtn');
            const status = document.getElementById('uploadStatus');
            btn.disabled = true;
            status.textContent = "Updating... ☁️";
            
            try {
                let imageUrls = product.images;
                
                // Upload new images if any
                if (files.length > 0) {
                    const newImageUrls = [];
                    for (let file of files) {
                        const fileName = `${Date.now()}-${file.name}`;
                        const { error: upErr } = await _supabase.storage
                            .from('product-images')
                            .upload(`products/${fileName}`, file);
                        
                        if (upErr) throw upErr;
                        const { data } = _supabase.storage.from('product-images').getPublicUrl(`products/${fileName}`);
                        newImageUrls.push(data.publicUrl);
                    }
                    imageUrls = [...imageUrls, ...newImageUrls];
                }
                
                // Update product
                const { error: dbErr } = await _supabase.from('products').update({
                    name, 
                    price: parseInt(price), 
                    quantity: parseInt(quantity), 
                    category: category || null, 
                    is_featured: featured,
                    description: desc, 
                    images: imageUrls
                }).eq('id', id);
                
                if (dbErr) throw dbErr;
                
                status.textContent = "Product Updated! 🍰";
                document.getElementById('productForm').reset();
                
                // Reset button to original state
                submitBtn.textContent = 'Publish ✨';
                submitBtn.onclick = null;
                
                // Switch back to manage tab
                setTimeout(() => {
                    switchTab('manage-section');
                }, 1500);
                
            } catch (err) {
                status.textContent = "❌ " + err.message;
            } finally {
                btn.disabled = false;
            }
        };
        
    } catch (err) {
        customAlert("Error loading product: " + err.message);
    }
}

async function deleteProduct(id, urls) {
    customConfirm("Are you sure you want to delete this creation? 🎀", async () => {
        try {
            const paths = urls.map(u => {
                console.log('Processing URL:', u);
                
                // Supabase URLs are usually: https://[project-id].supabase.co/storage/v1/object/public/product-images/products/[filename]
                // We need to extract: products/[filename]
                
                // Try to match the standard Supabase public URL pattern
                const publicMatch = u.match(/\/product-images\/public\/(.+)/);
                if (publicMatch) {
                    const path = publicMatch[1];
                    console.log('Extracted path (public):', path);
                    return path;
                }
                
                // Alternative pattern: /product-images/[filename]
                const altMatch = u.match(/\/product-images\/(.+)/);
                if (altMatch) {
                    const path = altMatch[1];
                    console.log('Extracted path (alt):', path);
                    return path;
                }
                
                // Fallback: try to get filename from URL
                const urlParts = u.split('/');
                const filename = urlParts[urlParts.length - 1];
                const path = 'products/' + filename;
                console.log('Extracted path (fallback):', path);
                return path;
            });

            // Delete all images from storage
            const deletePromises = paths.map(path => 
                _supabase.storage.from('product-images').remove(path)
            );
            
            await Promise.all(deletePromises);
            
            // Delete product from database
            const { error } = await _supabase
                .from('products')
                .delete()
                .eq('id', id);

            if (error) throw error;

            customAlert('Product deleted successfully! 🎀');
            loadInventory();
        } catch (err) {
            console.error('Delete error:', err);
            customAlert("Error deleting: " + err.message);
        }
    });
}

// --- 5. ORDER MANAGEMENT ---
const STATUS_FLOW = {
    'Pending': 'Processing',
    'Processing': 'Shipped',
    'Shipped': 'Dispatched',
    'Dispatched': 'Delivered',
    'Delivered': 'Completed'
};

async function loadOrders() {
    const list = document.getElementById('ordersList');
    console.log('🔍 Loading orders...');
    
    const { data: orders, error } = await _supabase
        .from('orders')
        .select('*')
        .order('created_at', {ascending: false});

    console.log('📊 Orders query result:', { orders, error });

    if (error) {
        console.error('❌ Orders error:', error);
        list.innerHTML = `<p class="handwritten">Error loading orders! ❌</p>`;
        return;
    }

    if (!orders?.length) {
        console.log('📭 No orders found');
        list.innerHTML = `<p class="handwritten">No orders yet! 🛒</p>`;
        return;
    }
    
    console.log(`✅ Found ${orders.length} orders`);

    // Test: Show first order details for debugging
    if (orders.length > 0) {
        console.log('📋 First order:', orders[0]);
    }

    // Fetch order items with product details for each order
    const ordersWithItems = await Promise.all(
        orders.map(async (order) => {
            const { data: orderItems, error: itemsError } = await _supabase
                .from('order_items')
                .select(`
                    *,
                    products (
                        id,
                        name,
                        price,
                        images
                    )
                `)
                .eq('order_id', order.id);

            if (itemsError) {
                console.error('❌ Order items error:', itemsError);
                return { ...order, items: [] };
            }

            console.log(`📦 Order ${order.id} items:`, orderItems);
            return { ...order, items: orderItems || [] };
        })
    );

    list.innerHTML = ordersWithItems.map(o => {
        const nextStatus = STATUS_FLOW[o.status];
        const canAdvance = nextStatus && o.status !== 'Completed' && o.status !== 'Cancelled';
        const canCancel = o.status !== 'Completed' && o.status !== 'Cancelled' && o.status !== 'Delivered';
        const canDelete = o.status === 'Cancelled';

        const itemsHTML = o.items && o.items.length > 0 
            ? o.items.map(item => {
                const product = item.products;
                const productImage = product?.images?.[0] || 'images/placeholder.jpg';
                
                return `
                    <div class="card inventory-item" style="margin-bottom: 10px;">
                        <img src="${productImage}" class="admin-thumb" alt="${product.name || 'Product'}">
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
            <div class="card" style="padding: 15px; margin-bottom: 15px;">
                <p style="margin-bottom: 5px;"><strong>Order #${o.id}</strong></p>
                <p style="margin-bottom: 5px;">
                    <strong>Status:</strong> 
                    <span class="item-tag" style="font-size: 1em; padding: 8px 12px; position: static; display: inline-block; margin-left: 8px;">${o.status}</span>
                </p>
                <p style="margin-bottom: 5px;"><strong>Total:</strong> Rs. ${o.total_price}</p>
                <p style="font-size: 0.8em; margin-bottom: 15px; color: #666;">${o.shipping_address}</p>
                
                <div style="margin-bottom: 10px;">
                    <h4 style="margin-bottom: 10px; color: var(--rose);">Order Items 🛍️</h4>
                    ${itemsHTML}
                </div>
                
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    ${canAdvance ? `
                        <button onclick="advanceStatus(${o.id}, '${o.status}')" class="button primary" style="flex: 1; min-width: 120px;">
                            ${nextStatus} ➡️
                        </button>
                    ` : ''}
                    
                    ${canCancel ? `
                        <button onclick="cancelOrder(${o.id})" class="delete-btn" style="flex: 1; min-width: 120px; background: var(--rose);">
                            Cancel 🚫
                        </button>
                    ` : ''}
                    
                    ${canDelete ? `
                        <button onclick="deleteOrder(${o.id})" class="delete-btn" style="flex: 1; min-width: 120px; background: #666;">
                            Delete Forever 🗑️
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

async function advanceStatus(orderId, currentStatus) {
    customConfirm(`Advance order #${orderId} to ${STATUS_FLOW[currentStatus]}?`, async () => {
        try {
            const nextStatus = STATUS_FLOW[currentStatus];
            const { error } = await _supabase
                .from('orders')
                .update({ status: nextStatus })
                .eq('id', orderId);

            if (error) throw error;

            customAlert(`Order #${orderId} status updated to ${nextStatus}! ✅`);
            loadOrders();
        } catch (error) {
            console.error('Error updating status:', error);
            customAlert('Error updating order status! ❌');
        }
    });
}

async function cancelOrder(orderId) {
    customConfirm(`Are you sure you want to cancel order #${orderId}? This cannot be undone! 🚫`, async () => {
        try {
            const { error } = await _supabase
                .from('orders')
                .update({ status: 'Cancelled' })
                .eq('id', orderId);

            if (error) throw error;

            customAlert(`Order #${orderId} has been cancelled! 🚫`);
            loadOrders();
        } catch (error) {
            console.error('Error cancelling order:', error);
            customAlert('Error cancelling order! ❌');
        }
    });
}

async function deleteOrder(orderId) {
    customConfirm(`PERMANENTLY delete cancelled order #${orderId}? This cannot be undone! 🗑️`, async () => {

    try {
        console.log(`🗑️ Deleting order items for order #${orderId}...`);
        
        // First, delete all order_items that reference this order
        const { error: itemsError } = await _supabase
            .from('order_items')
            .delete()
            .eq('order_id', orderId);

        if (itemsError) {
            console.error('❌ Error deleting order items:', itemsError);
            throw itemsError;
        }

        console.log(`✅ Order items deleted for order #${orderId}`);
        
        // Then, delete the order itself
        const { error: orderError } = await _supabase
            .from('orders')
            .delete()
            .eq('id', orderId);

        if (orderError) {
            console.error('❌ Error deleting order:', orderError);
            throw orderError;
        }

        console.log(`✅ Order #${orderId} deleted successfully`);
        customAlert(`Cancelled order #${orderId} has been permanently deleted! 🗑️`);
        loadOrders();
    } catch (error) {
        console.error('Error deleting order:', error);
        customAlert('Error deleting order! ❌');
    }
    });
}

async function adminLogout() {
    try {
        await _supabase.auth.signOut();
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
        customAlert('Error logging out! ❌');
    }
}

secureCheck();