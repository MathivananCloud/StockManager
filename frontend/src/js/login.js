import '../css/common.css';
import { API_BASE_URL } from './config';

// Configuration
// API configuration is now imported from config.js

// DOM Elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');
const errorAlert = document.getElementById('errorAlert');
const loginBtn = document.getElementById('loginBtn');

// Validation Functions
function validateUsername(username) {
    const errors = [];
    
    if (!username || username.trim() === '') {
        errors.push('Username is required');
        return errors;
    }
    
    // Count letters in username (at least 4 alphabet characters)
    const letterCount = (username.match(/[a-zA-Z]/g) || []).length;
    
    if (letterCount < 4) {
        errors.push('Username must contain at least 4 alphabet characters');
    }
    
    return errors;
}

function validatePassword(password) {
    const errors = [];
    
    if (!password || password.trim() === '') {
        errors.push('Password is required');
        return errors;
    }
    
    // At least 6 alphanumeric characters
    if (password.length < 6) {
        errors.push('Password must be at least 6 characters long');
        return errors;
    }
    
    // Must include at least one letter
    const hasLetter = /[a-zA-Z]/.test(password);
    if (!hasLetter) {
        errors.push('Password must include at least one letter');
    }
    
    // Must include at least one digit
    const hasDigit = /[0-9]/.test(password);
    if (!hasDigit) {
        errors.push('Password must include at least one digit');
    }
    
    return errors;
}

function showFieldError(errorElement, inputElement, messages) {
    if (messages.length > 0) {
        errorElement.textContent = messages[0];
        inputElement.classList.add('error');
        return false;
    } else {
        errorElement.textContent = '';
        inputElement.classList.remove('error');
        return true;
    }
}

function showAlert(message, isError = true) {
    errorAlert.textContent = message;
    errorAlert.className = isError ? 'alert alert-error' : 'alert alert-success';
    errorAlert.style.display = 'block';
    
    setTimeout(() => {
        errorAlert.style.display = 'none';
    }, 5000);
}

function hideAlert() {
    errorAlert.style.display = 'none';
}

// Real-time validation
usernameInput.addEventListener('blur', () => {
    const errors = validateUsername(usernameInput.value);
    showFieldError(usernameError, usernameInput, errors);
});

passwordInput.addEventListener('blur', () => {
    const errors = validatePassword(passwordInput.value);
    showFieldError(passwordError, passwordInput, errors);
});

// Clear error on input
usernameInput.addEventListener('input', () => {
    if (usernameError.textContent) {
        usernameError.textContent = '';
        usernameInput.classList.remove('error');
    }
    hideAlert();
});

passwordInput.addEventListener('input', () => {
    if (passwordError.textContent) {
        passwordError.textContent = '';
        passwordInput.classList.remove('error');
    }
    hideAlert();
});

// Form Submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Validate all fields
    const usernameErrors = validateUsername(usernameInput.value);
    const passwordErrors = validatePassword(passwordInput.value);
    
    const isUsernameValid = showFieldError(usernameError, usernameInput, usernameErrors);
    const isPasswordValid = showFieldError(passwordError, passwordInput, passwordErrors);
    
    if (!isUsernameValid || !isPasswordValid) {
        return;
    }
    
    // Prepare login data
    const loginData = {
        username: usernameInput.value.trim(),
        password: passwordInput.value
    };
    
    try {
        loginBtn.disabled = true;
        loginBtn.textContent = 'Logging in...';
        
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store token and user info
            localStorage.setItem('token', data.token);
            localStorage.setItem('username', data.username);
            localStorage.setItem('userId', data.userId);
            
            // Redirect to welcome page
            window.location.href = 'welcome.html';
        } else {
            showAlert(data.error || 'Invalid username or password');
        }
    } catch (error) {
        console.error('Login error:', error);
        showAlert('Unable to connect to server. Please try again.');
    } finally {
        loginBtn.disabled = false;
        loginBtn.textContent = 'Login';
    }
});

// Check if already logged in
if (localStorage.getItem('token')) {
    window.location.href = 'welcome.html';
}
