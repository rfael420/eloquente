// Admin credentials
const ADMIN_CREDENTIALS = {
    username: 'Admin',
    password: 'admin123'
};

// Check if user is authenticated
function isAuthenticated() {
    const authData = sessionStorage.getItem('adminAuth');
    if (!authData) return false;
    
    try {
        const auth = JSON.parse(authData);
        // Check if session is still valid (24 hours)
        const now = new Date().getTime();
        if (now - auth.timestamp > 24 * 60 * 60 * 1000) {
            sessionStorage.removeItem('adminAuth');
            return false;
        }
        return auth.authenticated === true;
    } catch (e) {
        return false;
    }
}

// Set authentication
function setAuthenticated() {
    const authData = {
        authenticated: true,
        timestamp: new Date().getTime()
    };
    sessionStorage.setItem('adminAuth', JSON.stringify(authData));
}

// Logout
function logout() {
    sessionStorage.removeItem('adminAuth');
    // Determine correct path based on current location
    const currentPath = window.location.pathname;
    if (currentPath.includes('staff')) {
        window.location.href = '../auth/login.html';
    } else {
        window.location.href = 'auth/login.html';
    }
}

// Login form handler
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            
            // Hide error message
            errorMessage.style.display = 'none';
            
            // Validate credentials
            if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
                setAuthenticated();
                window.location.href = '../staff/dashboard.html';
            } else {
                errorMessage.textContent = 'Invalid username or password. Please try again.';
                errorMessage.style.display = 'block';
                
                // Clear password field
                document.getElementById('password').value = '';
            }
        });
    }
    
    // If already authenticated and on login page, redirect to dashboard
    if (isAuthenticated() && window.location.pathname.includes('login.html')) {
        window.location.href = '../staff/dashboard.html';
    }
});

// Export for use in other files
window.isAuthenticated = isAuthenticated;
window.logout = logout;

