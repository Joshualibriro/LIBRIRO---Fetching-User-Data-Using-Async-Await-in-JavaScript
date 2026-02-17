/**
 * User Data Fetcher Application
 * This script fetches user data from JSONPlaceholder API using async/await
 * and displays Name, Email, and City information on the web page
 * 
 * Author: Student Submission
 * Date: February 2026
 */

// Get DOM elements
const fetchBtn = document.getElementById('fetchBtn');
const userContainer = document.getElementById('userContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');

// API endpoint for fetching users
const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetches user data from JSONPlaceholder API using async/await
 * Displays the fetched data (Name, Email, City) on the web page
 * Handles errors using try...catch block
 */
async function fetchUserData() {
    // Reset the container and error message
    userContainer.innerHTML = '';
    errorMessage.classList.add('hidden');
    
    // Show loading spinner
    loadingSpinner.classList.remove('hidden');
    
    try {
        // Fetch data from the API
        // async operation that waits for the response
        const response = await fetch(API_URL);
        
        // Check if the response status is OK (200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse the response JSON asynchronously
        const users = await response.json();
        
        // Check if users data is available
        if (!users || users.length === 0) {
            throw new Error('No user data received from API');
        }
        
        // Hide loading spinner after successful fetch
        loadingSpinner.classList.add('hidden');
        
        // Display each user's information
        displayUsers(users);
        
    } catch (error) {
        // Hide loading spinner on error
        loadingSpinner.classList.add('hidden');
        
        // Display error message to the user
        displayError(error.message);
        
        // Log error to console for debugging purposes
        console.error('Error fetching user data:', error);
    }
}

/**
 * Displays the fetched user data on the web page
 * Shows Name, Email, and City information in formatted cards
 * 
 * @param {Array} users - Array of user objects from the API
 */
function displayUsers(users) {
    // Iterate through each user and create a card for them
    users.forEach(user => {
        // Create a card div for each user
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        
        // Extract required information (Name, Email, City)
        const name = user.name || 'N/A';
        const email = user.email || 'N/A';
        const city = user.address?.city || 'N/A'; // Use optional chaining for nested property
        
        // Create HTML content for the user card
        userCard.innerHTML = `
            <div class="user-card-header">
                <h2>${escapeHtml(name)}</h2>
            </div>
            <div class="user-card-body">
                <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
                <p><strong>City:</strong> ${escapeHtml(city)}</p>
            </div>
        `;
        
        // Append the user card to the container
        userContainer.appendChild(userCard);
    });
}

/**
 * Displays an error message on the web page
 * Informs the user if the data fetch operation fails
 * 
 * @param {string} message - Error message to display
 */
function displayError(message) {
    errorMessage.classList.remove('hidden');
    errorMessage.innerHTML = `
        <strong>Error:</strong> Failed to fetch user data. ${message}. Please try again later.
    `;
}

/**
 * Escapes HTML special characters to prevent XSS attacks
 * Converts special characters to their HTML entity equivalents
 * 
 * @param {string} text - Text to escape
 * @returns {string} - Escaped HTML text
 */
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}

// Add event listener to fetch button
fetchBtn.addEventListener('click', fetchUserData);

// Optional: Automatically fetch data when the page loads
// Uncomment the line below if you want to auto-load data on page load
// window.addEventListener('load', fetchUserData);
