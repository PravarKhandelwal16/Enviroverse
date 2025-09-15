document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    
    const showLoginBtn = document.getElementById('show-login-btn');
    const showSignupBtn = document.getElementById('show-signup-btn');
    
    const switchToSignupLink = document.getElementById('switch-to-signup');
    const switchToLoginLink = document.getElementById('switch-to-login');

    // Function to show the login form
    const showLogin = () => {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        showLoginBtn.classList.add('active');
        showSignupBtn.classList.remove('active');
    };

    // Function to show the signup form
    const showSignup = () => {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        showLoginBtn.classList.remove('active');
        showSignupBtn.classList.add('active');
    };

    // Event listeners for top toggle buttons
    showLoginBtn.addEventListener('click', showLogin);
    showSignupBtn.addEventListener('click', showSignup);
    
    // Event listeners for bottom text links
    switchToSignupLink.addEventListener('click', (e) => {
        e.preventDefault();
        showSignup();
    });

    switchToLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showLogin();
    });

    // Check URL fragment on page load
    if (window.location.hash === '#signup') {
        showSignup();
    } else {
        showLogin(); // Default to login
    }
    
    // --- FORM SUBMISSION HANDLING (Front-end only) ---
    // This demonstrates how to capture form data.
    // In a real application, you would send this to a server.

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the page from reloading
        const email = document.getElementById('login-email').value;
        console.log('Login attempt with email:', email);
        alert('Login functionality is for demonstration. Check the console for submitted data!');
        // Here you would typically make an API call to your backend
        // to verify credentials and log the user in.
    });
    
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the page from reloading
        const username = document.getElementById('signup-username').value;
        const email = document.getElementById('signup-email').value;
        console.log(`Signup attempt for username: ${username} with email: ${email}`);
        alert('Signup functionality is for demonstration. Check the console for submitted data!');
        // Here you would typically make an API call to your backend
        // to create a new user account in your database.
    });
});