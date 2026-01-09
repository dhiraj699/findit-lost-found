# FindIt - Lost & Found Management System

A professional, modern web application for managing lost and found items with advanced analytics and insights.

Built with ❤️ by **Dhiraj Kumar** at **CodeCrafters**

---

## 🎯 Features

- **Dashboard**: View and manage all lost and found items in one place
- **Item Management**: Add, update, and track lost items with detailed information
- **Analytics & Insights**: Visual analytics showing:
  - Total items tracked
  - Recovery rate percentage
  - Items by status (Lost/Found)
  - Items by category breakdown
  - Loss hotspots and patterns
- **Professional UI**: Modern, responsive design built with React and Tailwind CSS
- **Real-time Updates**: Instant synchronization across all components
- **Mobile Responsive**: Fully optimized for desktop, tablet, and mobile devices

---

## 🛠️ Tech Stack

- **Frontend**: React 19.2, Next.js 16
- **Styling**: Tailwind CSS 4, Shadcn UI Components
- **State Management**: React Hooks
- **Charts**: Recharts for analytics visualization
- **Icons**: Lucide React
- **Authentication**: Firebase
- **Database**: Firebase Firestore
- **Vision API**: Google Cloud Vision for image analysis

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v18 or higher)
- npm or yarn package manager

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/dhiraj699/findit-lost-found.git
cd findit-lost-found
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory and add your Firebase and Google Cloud API keys:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLOUD_VISION_API_KEY=your_vision_api_key
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

---

## 📱 Pages & Components

### Authentication
- **Login/Signup**: Secure user authentication with validation

### Main Application
- **Dashboard**: Manage and view all lost items
- **Insights**: Analytics and statistics about lost items
  - Summary cards (Total Items, Still Lost, Recovery Rate)
  - Items by Status pie chart
  - Items by Category bar chart
  - Loss prevention tips
  - Loss hotspot analysis

---

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Enable Firestore Database
3. Set up Authentication (Email/Password)
4. Create a Storage bucket for item images
5. Add your credentials to `.env.local`

### Google Cloud Vision API

1. Enable the Vision API in your Google Cloud Project
2. Create a service account and download the JSON key
3. Add the API key to `.env.local`

---

## 📊 Project Structure

```
findit-lost-found/
├── app/
│   ├── page.tsx           # Login/signup page
│   ├── dashboard/         # Dashboard page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── Dashboard.tsx      # Dashboard component
│   ├── Insights.tsx       # Analytics component
│   ├── AddItemModal.tsx   # Item creation modal
│   └── ui/                # Shadcn UI components
├── lib/
│   └── utils.ts           # Utility functions
├── public/                # Static assets
└── package.json           # Dependencies
```

---

## 🎨 Customization

### Colors & Theme

The app uses CSS custom properties (variables) for theming. Edit `/app/globals.css` to customize colors:

```css
:root {
  --primary: oklch(0.55 0.25 264);
  --accent: oklch(0.65 0.22 230);
  /* ... other color variables */
}
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms

The app can be deployed to any Node.js hosting platform:

- **Netlify**: `npm run build` → Deploy `dist` folder
- **AWS Amplify**: Connect GitHub repository
- **Railway**: Push to GitHub and auto-deploy

---

## 📝 Usage

1. **Login**: Create an account or sign in
2. **Add Items**: Click "Add Item" to report a lost item
3. **View Dashboard**: See all items and their status
4. **Check Insights**: View analytics and recovery rates
5. **Track Recovery**: Update item status when found

---

## 🐛 Troubleshooting

### Build Issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Next.js cache: `rm -rf .next && npm run build`

### Firebase Connection Issues
- Verify all environment variables are correctly set
- Check Firebase project security rules in console
- Ensure Firestore database is created

### Missing Dependencies
- Run `npm install` to install all required packages

---

## 📄 License

This project is created and maintained by **CodeCrafters**

---

## 👨‍💻 Author

**Dhiraj Kumar**  
CodeCrafters Team  
Contact : dk6998155@gmail.com

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

---

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Contact: dk6998155@gmail.com

---

**Made with ❤️ by CodeCrafters**
