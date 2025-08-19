# URL Shortener Web Application

A React-based URL shortening application that provides core URL shortening functionality and displays analytical insights, all managed within the client-side application.

## Features

### Core Functionality
- **URL Shortening**: Shorten up to 5 URLs concurrently
- **Custom Shortcodes**: Option to provide custom shortcodes (3-20 characters, alphanumeric)
- **Validity Period**: Configurable expiry time (defaults to 30 minutes)
- **Unique Shortcodes**: Ensures all generated short links are unique
- **Client-side Routing**: Handles redirects from shortened URLs

### Analytics & Statistics
- **Click Tracking**: Records timestamp, source, and location for each click
- **Real-time Statistics**: Overview cards showing total URLs, active/expired counts, and click metrics
- **Detailed Analytics**: Expandable sections for each URL with comprehensive click data
- **Session Persistence**: Data persists across browser sessions using localStorage

### User Experience
- **Material-UI Design**: Modern, responsive interface using Material Design principles
- **Error Handling**: Robust client-side validation with user-friendly error messages
- **URL Management**: Delete functionality for managing the 5-URL limit
- **Expiry Indicators**: Visual indicators for expired URLs

## Technical Requirements

- **Framework**: React 18 with React Router for navigation
- **Styling**: Material-UI (MUI) exclusively - no other CSS libraries
- **Logging**: Custom logging middleware (no console.log usage)
- **Data Storage**: Client-side localStorage for persistence
- **Browser Support**: Modern browsers with ES6+ support

## Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Start Development Server**:
   ```bash
   npm start
   ```

3. **Access Application**:
   - Open http://localhost:3000 in your browser
   - The app will run exclusively on localhost:3000 as required

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── UrlForm.js         # URL shortening form
│   ├── UrlList.js         # List of shortened URLs
│   ├── StatisticsPage.js  # Analytics dashboard
│   └── RedirectHandler.js # URL redirection logic
├── utils/
│   └── logger.js          # Custom logging middleware
├── App.js                 # Main application component
├── index.js               # Application entry point
└── App.css               # Application styles
```

## Usage

### Creating Short URLs
1. Navigate to the home page
2. Enter a valid URL (must start with http://, https://, or ftp://)
3. Optionally set a custom validity period (defaults to 30 minutes)
4. Optionally provide a custom shortcode
5. Click "Shorten URL"

### Viewing Statistics
1. Click "Statistics" in the header
2. View overview metrics in the cards
3. Expand individual URLs to see detailed click data

### Accessing Shortened URLs
- Use the format: `http://localhost:3000/{shortcode}`
- The app will automatically redirect to the original URL
- Click data is recorded for analytics

## Constraints & Limitations

- **Maximum URLs**: Limited to 5 concurrent URLs
- **Shortcode Format**: Custom shortcodes must be 3-20 alphanumeric characters
- **Validity**: Minimum 1 minute, defaults to 30 minutes if not specified
- **Location Detection**: Simplified timezone-based location (not IP-based geolocation)

## Logging

The application uses a custom logging middleware that:
- Replaces all console.log usage
- Persists logs in localStorage
- Tracks session information
- Provides structured logging with timestamps


SCREENSHOTS:
<img width="1128" height="491" alt="image" src="https://github.com/user-attachments/assets/71306ffc-a3ad-4a87-9091-b7466bf71171" />
<img width="1049" height="538" alt="image" src="https://github.com/user-attachments/assets/084be7ca-6e7f-45c1-9584-2b0634b83386" />
