# Found-Project - Lost & Found Items Management App

## Overview
A professional React/Vite web application for managing lost and found items, built with authentication, real-time search, and AI-powered insights.

## Features Implemented

### Authentication
- Login & Signup pages with professional gradient background
- Email/password authentication with localStorage persistence
- User profile display in navbar with logout functionality
- Form validation and error handling

### Dashboard
- **Stats Cards** - Overview of lost items, found items, and recovery rate
- **Search Functionality** - Real-time search by item name or location
- **Filter Options** - Filter items by status (Lost, Found, Returned)
- **Add Item Modal** - Easy form to report lost items with details

### Item Management
- **Item Cards** - Display items with images, location, date, and status
- **Found Time Display** - Shows relative time when items were found (e.g., "3h ago", "2d ago")
- **Item Details Modal** - View complete item information
- **Mark as Found** - Mark lost items as found with photo verification

### Analytics & Insights
- **Insights Page** - Charts showing items by status and category
- **Location Hotspots** - Identifies most common lost item locations
- **Recovery Statistics** - Tracks recovery rate and trends

## Project Structure

\`\`\`
src/
├── components/
│   ├── AuthPage.jsx          # Login/Signup page with gradient background
│   ├── Login.jsx             # Login form component
│   ├── Signup.jsx            # Signup form component
│   ├── Dashboard.jsx         # Main dashboard with search and filters
│   ├── ItemCard.jsx          # Item card with found time display
│   ├── ItemDetails.jsx       # Detailed item view modal
│   ├── ItemList.jsx          # List of items
│   ├── AddItemModal.jsx      # Modal for reporting lost items
│   ├── MarkAsFoundModal.jsx  # Modal for marking items as found
│   ├── Insights.jsx          # Analytics and insights page
│   └── StatsCards.jsx        # Statistics overview cards
├── context/
│   ├── AuthContext.jsx       # Authentication state management
│   └── ItemContext.jsx       # Items state management
├── App.jsx                   # Main app component with routing
├── App.css                   # Global styles
├── main.jsx                  # React entry point
└── index.css                 # Tailwind CSS styles

\`\`\`

## Technology Stack
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **Context API** - State management
- **localStorage** - Data persistence (ready for Firebase integration)

## Getting Started

### Installation
\`\`\`bash
npm install
\`\`\`

### Development
\`\`\`bash
npm run dev
\`\`\`
App opens at `http://localhost:3000`

### Build
\`\`\`bash
npm run build
\`\`\`

## Environment Variables
No additional environment variables needed for development. Ready for Firebase integration when needed.

## Features Highlight
✅ Professional authentication with gradient UI
✅ Real-time search and filtering
✅ Found time display (relative timestamps)
✅ Beautiful gradient design with animations
✅ Responsive mobile-first layout
✅ Easy-to-edit component structure
✅ Ready for Firebase backend integration

## Future Enhancements
- Firebase Firestore database integration
- Google Vision AI for item verification
- Real-time notifications
- Map integration for location hotspots
- Email notifications for item matches
- Advanced analytics and reporting

---
Built for Hackathon | Ready for Production
