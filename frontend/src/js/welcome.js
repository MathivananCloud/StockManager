import '../css/common.css';
import { API_BASE_URL } from './config';

// Configuration
// API configuration is now imported from config.js

// State
let stocks = [];
let editMode = false;

// DOM Elements
const welcomeMessage = document.getElementById('welcomeMessage');
const logoutBtn = document.getElementById('logoutBtn');
const addRowBtn = document.getElementById('addRowBtn');
const saveBtn = document.getElementById('saveBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const stockTableBody = document.getElementById('stockTableBody');
const alertContainer = document.getElementById('alertContainer');
const emptyState = document.getElementById('emptyState');

// Check authentication
const token = localStorage.getItem('token');
const username = localStorage.getItem('username');

if (!token || !username) {
    window.location.href = 'login.html';
}

// Display welcome message
welcomeMessage.textContent = `Welcome ${username}!`;

// Alert Functions
function showAlert(message, type = 'error') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.appendChild(alert);
    
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Validation Functions
function validateStockName(name) {
    return name && name.trim().length > 0;
}

function validateQuantity(quantity) {
    const num = parseInt(quantity);
    return !isNaN(num) && num > 0 && Number.isInteger(num);
}

function validateBuyPrice(price) {
    const num = parseFloat(price);
    return !isNaN(num) && num > 0;
}

function calculateTotalPrice(quantity, buyPrice) {
    const qty = parseInt(quantity);
    const price = parseFloat(buyPrice);
    
    if (isNaN(qty) || isNaN(price)) {
        return '';
    }
    
    return (qty * price).toFixed(2);
}

function validateRow(row) {
    const stockName = row.querySelector('.stock-name').value;
    const quantity = row.querySelector('.quantity').value;
    const buyPrice = row.querySelector('.buy-price').value;
    const totalPrice = row.querySelector('.total-price').value;
    
    const isStockNameValid = validateStockName(stockName);
    const isQuantityValid = validateQuantity(quantity);
    const isBuyPriceValid = validateBuyPrice(buyPrice);
    
    // Total is always valid if it's auto-calculated (just check it's not empty)
    const isTotalValid = totalPrice.trim() !== '';
    
    // Update field styles
    row.querySelector('.stock-name').classList.toggle('error', !isStockNameValid);
    row.querySelector('.quantity').classList.toggle('error', !isQuantityValid);
    row.querySelector('.buy-price').classList.toggle('error', !isBuyPriceValid);
    row.querySelector('.total-price').classList.toggle('error', !isTotalValid);
    
    return isStockNameValid && isQuantityValid && isBuyPriceValid && isTotalValid;
}

function validateAllRows() {
    const rows = stockTableBody.querySelectorAll('tr');
    
    if (rows.length === 0) {
        saveBtn.disabled = true;
        return false;
    }
    
    let allValid = true;
    rows.forEach(row => {
        if (!validateRow(row)) {
            allValid = false;
        }
    });
    
    saveBtn.disabled = !allValid;
    return allValid;
}

// Row Management
function createRow(stock = null) {
    const row = document.createElement('tr');
    row.style.borderBottom = '1px solid var(--border-color)';
    
    const stockId = stock ? stock.id : null;
    const stockName = stock ? stock.stockName : '';
    const quantity = stock ? stock.quantity : '';
    const buyPrice = stock ? stock.buyPrice : '';
    const totalPrice = stock ? stock.totalPrice : '';
    
    row.innerHTML = `
        <td style="padding: 0.75rem;">
            <input 
                type="text" 
                class="form-control stock-name" 
                placeholder="Stock name"
                value="${stockName}"
                data-stock-id="${stockId || ''}"
            />
        </td>
        <td style="padding: 0.75rem;">
            <input 
                type="number" 
                class="form-control quantity" 
                placeholder="Quantity"
                value="${quantity}"
                min="1"
                step="1"
            />
        </td>
        <td style="padding: 0.75rem;">
            <input 
                type="number" 
                class="form-control buy-price" 
                placeholder="Buy price"
                value="${buyPrice}"
                min="0.01"
                step="0.01"
            />
        </td>
        <td style="padding: 0.75rem;">
            <input 
                type="text" 
                class="form-control total-price" 
                placeholder="Total price"
                value="${totalPrice}"
                readonly
                style="background: var(--bg-gray);"
            />
        </td>
        <td style="padding: 0.75rem;">
            <button class="btn btn-danger delete-row-btn" style="padding: 0.5rem 0.75rem;">Delete</button>
        </td>
    `;
    
    // Add event listeners
    const quantityInput = row.querySelector('.quantity');
    const buyPriceInput = row.querySelector('.buy-price');
    const totalPriceInput = row.querySelector('.total-price');
    const deleteBtn = row.querySelector('.delete-row-btn');
    
    function updateTotalPrice() {
        const total = calculateTotalPrice(quantityInput.value, buyPriceInput.value);
        totalPriceInput.value = total;
        validateAllRows();
    }
    
    quantityInput.addEventListener('input', updateTotalPrice);
    buyPriceInput.addEventListener('input', updateTotalPrice);
    
    row.querySelectorAll('input:not([readonly])').forEach(input => {
        input.addEventListener('blur', () => validateAllRows());
        input.addEventListener('input', () => {
            input.classList.remove('error');
            validateAllRows();
        });
    });
    
    deleteBtn.addEventListener('click', () => {
        if (stockId) {
            deleteStock(stockId, row);
        } else {
            row.remove();
            validateAllRows();
            toggleEmptyState();
        }
    });
    
    return row;
}

function addRow() {
    const row = createRow();
    stockTableBody.appendChild(row);
    toggleEmptyState();
    // Focus on first input of new row
    const firstInput = row.querySelector('.stock-name');
    if (firstInput) {
        firstInput.focus();
    }
    // Initially disable save button for empty row
    saveBtn.disabled = true;
}

function toggleEmptyState() {
    const hasRows = stockTableBody.querySelectorAll('tr').length > 0;
    emptyState.style.display = hasRows ? 'none' : 'block';
}

// API Functions
async function fetchStocks() {
    try {
        const response = await fetch(`${API_BASE_URL}/stocks`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.status === 401) {
            logout();
            return;
        }
        
        if (response.ok) {
            stocks = await response.json();
            renderStocks();
        } else {
            showAlert('Failed to load stocks');
        }
    } catch (error) {
        console.error('Error fetching stocks:', error);
        showAlert('Unable to connect to server');
    }
}

function renderStocks() {
    stockTableBody.innerHTML = '';
    stocks.forEach(stock => {
        const row = createRow(stock);
        stockTableBody.appendChild(row);
    });
    toggleEmptyState();
    // Don't validate on initial load - no changes to save yet
    saveBtn.disabled = true;
}

async function saveStocks() {
    if (!validateAllRows()) {
        showAlert('Please fix validation errors before saving');
        return;
    }
    
    const rows = stockTableBody.querySelectorAll('tr');
    const stocksToSave = [];
    const stocksToUpdate = [];
    
    rows.forEach(row => {
        const stockId = row.querySelector('.stock-name').dataset.stockId;
        const stockData = {
            stockName: row.querySelector('.stock-name').value.trim(),
            quantity: parseInt(row.querySelector('.quantity').value),
            buyPrice: parseFloat(row.querySelector('.buy-price').value),
            totalPrice: parseFloat(row.querySelector('.total-price').value)
        };
        
        if (stockId) {
            stockData.id = parseInt(stockId);
            stocksToUpdate.push({ id: stockId, data: stockData });
        } else {
            stocksToSave.push(stockData);
        }
    });
    
    try {
        saveBtn.disabled = true;
        saveBtn.textContent = 'Saving...';
        
        // Update existing stocks
        for (const stock of stocksToUpdate) {
            const response = await fetch(`${API_BASE_URL}/stocks/${stock.id}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(stock.data)
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to update stock');
            }
        }
        
        // Save new stocks
        if (stocksToSave.length > 0) {
            const response = await fetch(`${API_BASE_URL}/stocks`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(stocksToSave)
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || 'Failed to save stocks');
            }
        }
        
        showAlert('Stocks saved successfully!', 'success');
        await fetchStocks();
        
    } catch (error) {
        console.error('Save error:', error);
        showAlert(error.message || 'Failed to save stocks');
    } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save';
    }
}

async function deleteStock(stockId, row) {
    if (!confirm('Are you sure you want to delete this stock?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/stocks/${stockId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            row.remove();
            showAlert('Stock deleted successfully', 'success');
            toggleEmptyState();
            validateAllRows();
        } else {
            const error = await response.json();
            showAlert(error.error || 'Failed to delete stock');
        }
    } catch (error) {
        console.error('Delete error:', error);
        showAlert('Failed to delete stock');
    }
}

function clearAll() {
    if (confirm('Are you sure you want to clear all rows? This will not delete saved stocks.')) {
        stockTableBody.innerHTML = '';
        toggleEmptyState();
        validateAllRows();
    }
}

async function logout() {
    try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('userId');
        window.location.href = 'login.html';
    }
}

// Event Listeners
addRowBtn.addEventListener('click', addRow);
saveBtn.addEventListener('click', saveStocks);
clearAllBtn.addEventListener('click', clearAll);
logoutBtn.addEventListener('click', logout);

// Initialize
fetchStocks();
