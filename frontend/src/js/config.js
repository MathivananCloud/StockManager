// API Configuration
// Automatically detects environment and sets appropriate API base URL

const getApiBaseUrl = () => {
    // Check if running on localhost (development)
    const isLocalhost = window.location.hostname === 'localhost' || 
                       window.location.hostname === '127.0.0.1' ||
                       window.location.hostname === '';
    
    if (isLocalhost) {
        // Local development: point to backend on port 8080
        return 'http://localhost:8080/api';
    } else {
        // Production/Server: use same origin as frontend
        return window.location.origin + '/api';
    }
};

export const API_BASE_URL = getApiBaseUrl();
