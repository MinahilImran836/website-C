const supabaseUrl = 'https://irycyypuizmprrmhodlh.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyeWN5eXB1aXptcHJybWhvZGxoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNTkyMzUsImV4cCI6MjA5MzYzNTIzNX0.u3qCrYJm_LO4qTOTTVOjyoJQGEToTz5Vb5uq4xp6LJk';
const _supabase = supabase.createClient(supabaseUrl, supabaseKey);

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
            feedback.textContent = "Success! Entering the journal... 🍰";
            
            setTimeout(() => {
                if (data.user.email.toLowerCase() === adminEmail.toLowerCase()) {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'index.html';
                }
            }, 1000);
        }
    } else {
        const { error } = await _supabase.auth.signUp({ email, password });
        if (error) {
            feedback.textContent = "❌ " + error.message;
        } else {
            feedback.textContent = "Check your email for a link! 💌";
        }
    }
});