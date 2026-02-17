# User Data Fetcher Application

A JavaScript web application that fetches user data from the JSONPlaceholder API using `async/await` and displays user information (Name, Email, and City) on a web page.

## Project Overview

This project demonstrates:
- **Async/Await**: Modern asynchronous JavaScript for API requests
- **Fetch API**: Browser's native fetch method for HTTP requests
- **Error Handling**: Try/catch blocks for robust error management
- **DOM Manipulation**: Dynamic HTML generation and updates
- **Responsive Design**: Mobile-friendly UI with CSS Grid
- **Security**: HTML escaping to prevent XSS attacks

## Files Included

1. **index.html** - Main HTML structure and layout
2. **script.js** - JavaScript logic with async/await and API fetching
3. **style.css** - Complete styling with responsive design
4. **README.md** - Project documentation (this file)

## Features

- ✅ Fetches data from JSONPlaceholder API (`https://jsonplaceholder.typicode.com/users`)
- ✅ Displays Name, Email, and City for each user
- ✅ Uses async/await for clean asynchronous code
- ✅ Implements try...catch error handling
- ✅ Shows loading spinner while fetching data
- ✅ Displays error messages if fetch fails
- ✅ Responsive grid layout for different screen sizes
- ✅ Well-commented code for educational purposes
- ✅ HTML escaping for security

## How to Run

### Option 1: Local Development (Using Live Server)

1. **Install Live Server Extension** (if using VS Code):
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey

2. **Run the Application**:
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - The application will open in your default browser

### Option 2: Direct File Opening

1. Navigate to the project folder
2. Double-click on `index.html`
3. The application will open in your default browser

### Option 3: Using Python HTTP Server

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Then open `http://localhost:8000` in your browser.

## Usage Instructions

1. **Open the Application**: Load `index.html` in any modern web browser
2. **Click "Fetch Users" Button**: Click the button to fetch user data from the API
3. **View Results**: User cards will appear displaying Name, Email, and City
4. **Error Handling**: If the fetch fails, an error message will be displayed
5. **Click Email**: You can click on email addresses to open the default mail client

## Project Structure

```
project/
├── index.html      # HTML structure
├── script.js       # JavaScript logic
├── style.css       # Styling
└── README.md       # Documentation
```

## Code Highlights

### Async/Await Implementation
```javascript
async function fetchUserData() {
    const response = await fetch(API_URL);
    const users = await response.json();
    displayUsers(users);
}
```

### Error Handling
```javascript
try {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
} catch (error) {
    displayError(error.message);
    console.error('Error fetching user data:', error);
}
```

### DOM Manipulation
```javascript
function displayUsers(users) {
    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        userCard.innerHTML = `
            <div class="user-card-header">
                <h2>${escapeHtml(user.name)}</h2>
            </div>
            ...
        `;
        userContainer.appendChild(userCard);
    });
}
```

## API Information

- **Base URL**: `https://jsonplaceholder.typicode.com`
- **Endpoint Used**: `/users`
- **Method**: GET
- **Response Format**: JSON Array of user objects

### Sample User Object
```json
{
    "id": 1,
    "name": "Leanne Graham",
    "email": "Sincere@april.biz",
    "address": {
        "city": "Gwenborough"
    }
    ...
}
```

## Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)

All modern browsers with ES6 support and Fetch API are compatible.

## Responsive Design

- **Desktop**: Multi-column grid layout
- **Tablet**: 2-3 columns
- **Mobile**: Single column layout

## Security Features

- HTML escaping to prevent XSS attacks
- Safe email link generation
- CORS compliant with JSONPlaceholder API
- Error messages don't expose sensitive information

## Future Enhancements

- Add pagination for large datasets
- Implement search/filter functionality
- Add sorting options
- Store data in localStorage
- Add user profile details view
- Implement data export feature

## Troubleshooting

### Issue: "Failed to fetch" error
- **Solution**: Check your internet connection
- Ensure JSONPlaceholder API is accessible

### Issue: Loading spinner won't stop
- **Solution**: Check browser console (F12) for error messages
- Try refreshing the page

### Issue: Email links don't work
- **Solution**: Some browsers may require additional mail client setup
- You can manually copy the email address

## Assignment Requirements Met

✅ Written strictly in JavaScript (vanilla JS, no frameworks)
✅ Uses async/await for asynchronous operations
✅ Fetches from JSONPlaceholder API
✅ Displays Name, Email, and City
✅ Error handling with try...catch
✅ Well-commented code for readability
✅ Proper code formatting
✅ HTML and CSS supporting files included
✅ Ready for GitHub repository submission

## License

This project is provided for educational purposes.

## Author

Student Submission - February 2026

---

**Note**: This is a sample implementation for educational purposes. Feel free to modify and enhance it according to your needs.
