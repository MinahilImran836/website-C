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
        // Sign up with email verification enabled
        const { data, error } = await _supabase.auth.signUp({ 
            email, 
            password,
            options: {
                emailRedirectTo: window.location.origin + '/login.html'
            }
        });
        
        if (error) {
            feedback.textContent = "❌ " + error.message;
        } else {
            // Clear form
            authForm.reset();
            
            // Show clear instructions for email verification
            feedback.innerHTML = `
                <div style="text-align: center; padding: 10px;">
                    <p style="margin-bottom: 10px;">✨ Account created successfully!</p>
                    <p style="margin-bottom: 5px;"><strong>Check your email inbox 💌</strong></p>
                    <p style="font-size: 0.9em; margin-bottom: 10px;">We sent a confirmation link to:</p>
                    <p style="font-weight: bold; color: var(--rose); margin-bottom: 15px;">${email}</p>
                    <p style="font-size: 0.8em; margin-bottom: 10px;">Click the link in the email to activate your account</p>
                    <p style="font-size: 0.8em; margin-bottom: 10px;">Then come back here to login! 🌸</p>
                    <button onclick="resendConfirmationEmail('${email}')" style="margin-top: 10px; padding: 5px 15px; background: var(--mint); border: 1px solid var(--rose); border-radius: 10px; cursor: pointer;">
                        Resend Email 📧
                    </button>
                </div>
            `;
            
            // Switch to login mode after 5 seconds
            setTimeout(() => {
                isLoginMode = true;
                authTitle.textContent = "Login";
                authBtn.textContent = "Login ✨";
                document.getElementById('toggleMsg').textContent = "Don't have an account?";
                toggleLink.textContent = "Sign Up";
                document.getElementById('email').value = email;
            }, 5000);
        }
    }
});

// Resend confirmation email function
async function resendConfirmationEmail(email) {
    try {
        const { error } = await _supabase.auth.resend({
            type: 'signup',
            email: email,
            options: {
                emailRedirectTo: window.location.origin + '/login.html'
            }
        });
        
        if (error) {
            feedback.innerHTML = `
                <p style="color: var(--rose);">❌ Error sending email: ${error.message}</p>
            `;
        } else {
            feedback.innerHTML = `
                <p style="color: var(--mint);">✅ Confirmation email resent to ${email}</p>
                <p style="font-size: 0.8em;">Check your inbox and spam folder! 📧</p>
            `;
        }
    } catch (error) {
        feedback.innerHTML = `
            <p style="color: var(--rose);">❌ Error: ${error.message}</p>
        `;
    }
}