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

// Load login logo from Supabase storage
async function loadLoginLogo() {
    try {
        const { data } = _supabase.storage
            .from('product-images')
            .getPublicUrl('logo.png');
        
        if (data?.publicUrl) {
            const logoImg = document.getElementById('loginLogo');
            if (logoImg) {
                logoImg.src = data.publicUrl;
                console.log('✅ Login logo loaded from Supabase:', data.publicUrl);
            }
        }
    } catch (error) {
        console.error('❌ Could not load login logo from Supabase:', error);
        // No fallback - only Supabase loading
    }
}

// Load logo when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadLoginLogo();
});

const authForm = document.getElementById('authForm');
const toggleLink = document.getElementById('toggleLink');
const authTitle = document.getElementById('authTitle');
const authBtn = document.getElementById('authBtn');
const feedback = document.getElementById('feedback');

let isLoginMode = true;

toggleLink.addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    authTitle.textContent = isLoginMode ? "Login" : "Sign Up";
    authBtn.textContent = isLoginMode ? "Login ✨" : "Sign Up 🎀";
    document.getElementById('toggleMsg').textContent = isLoginMode ? "Don't have an account?" : "Already have an account?";
    toggleLink.textContent = isLoginMode ? "Sign Up" : "Login";
});

authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    feedback.textContent = "Processing... ☁️";

    if (isLoginMode) {
        // --- UPDATED LOGIN LOGIC ---
        const { data, error } = await _supabase.auth.signInWithPassword({ email, password });
        
        if (error) {
            feedback.textContent = "❌ " + error.message;
        } else {
            const adminEmail = 'minahilimran836@gmail.com';
            feedback.textContent = "Success! Entering the page... 🍰";
            
            // Session is automatically persisted by Supabase
            console.log('✅ Login successful, session saved:', data.user.email);
            
            setTimeout(() => {
                if (data.user.email.toLowerCase() === adminEmail.toLowerCase()) {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1000);
        }
    } else {
        // Sign up with auto-confirm (no email verification needed)
        const { data, error } = await _supabase.auth.signUp({ 
            email, 
            password,
            options: {
                emailRedirectTo: window.location.origin
            }
        });
        
        if (error) {
            feedback.textContent = "❌ " + error.message;
        } else {
            // Account created successfully - go to login page
            feedback.textContent = "Account created! Please login to continue. ✨";
            setTimeout(() => {
                // Switch to login mode
                isLoginMode = true;
                authTitle.textContent = "Login";
                authBtn.textContent = "Login ✨";
                document.getElementById('toggleMsg').textContent = "Don't have an account?";
                toggleLink.textContent = "Sign Up";
                // Pre-fill email for convenience
                document.getElementById('email').value = email;
            }, 2000);
        }
    }
});