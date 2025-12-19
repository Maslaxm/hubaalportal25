# Hubaal Academy Student Portal

Web portal for Hubaal Academy where students can search for their academic information. Includes an admin panel for managing student data with real-time database updates.

## Features

- 🔍 **Student Search**: Students can search for their results using HEMIS ID
- 👨‍💼 **Admin Panel**: Add, edit, and delete student records
- ⚡ **Real-time Updates**: Changes appear instantly for all users
- 🗄️ **Firebase Firestore**: Cloud database for reliable data storage

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable **Firestore Database**:
   - Go to Firestore Database
   - Click "Create database"
   - Start in **test mode** (for development) or **production mode** (with security rules)
4. Get your Firebase configuration:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click the web icon (`</>`) to add a web app
   - Copy the `firebaseConfig` object

### 3. Configure Firebase

Update Firebase configuration in these files:
- `index.html` (line ~120 in the script section)
- `admin.html` (line ~200 in the script section)

Replace the placeholder values:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Set Up Firestore Security Rules

In Firebase Console, go to Firestore Database > Rules and add:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{document=**} {
      allow read: if true;  // Anyone can read
      allow write: if false; // Only admin can write (you'll need to add authentication later)
    }
  }
}
```

**Note**: For production, you should add authentication. For now, you can temporarily allow writes for testing:
```javascript
allow write: if true;
```

### 5. Start the Server

```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### 6. Access the Application

- **Student Portal**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Migrating Existing Data

If you have existing student data in `index.html`, you can migrate it to Firebase:

1. Download your Firebase service account key:
   - Firebase Console > Project Settings > Service Accounts
   - Click "Generate new private key"
   - Save as `serviceAccountKey.json` in the project root

2. Update `migrate-data.js` with your student data

3. Run the migration:
```bash
node migrate-data.js
```

## Project Structure

```
HUBAAL WEB APP/
├── index.html          # Main student portal page
├── admin.html          # Admin panel for managing students
├── server.js           # Express server
├── package.json        # Dependencies
├── migrate-data.js     # Data migration script
└── README.md          # This file
```

## How It Works

1. **Student Portal** (`index.html`):
   - Uses Firebase Firestore to fetch student data
   - Real-time listener updates the cache when data changes
   - Students search by HEMIS ID

2. **Admin Panel** (`admin.html`):
   - Full CRUD operations (Create, Read, Update, Delete)
   - Real-time updates - changes appear immediately
   - Search functionality to find students quickly

3. **Backend** (`server.js`):
   - Express server serving static files
   - Routes for main portal and admin panel

## Security Notes

⚠️ **Important**: The current setup allows public read/write access for development. For production:

1. Add Firebase Authentication
2. Implement proper security rules
3. Add admin authentication to the admin panel
4. Use environment variables for sensitive data

## Troubleshooting

### Firebase connection errors
- Check that your Firebase config is correct
- Ensure Firestore is enabled in Firebase Console
- Check browser console for specific error messages

### Data not appearing
- Verify Firestore security rules allow read access
- Check that data exists in Firestore Console
- Clear browser cache and reload

### Admin panel not working
- Ensure Firestore security rules allow write access
- Check browser console for errors
- Verify Firebase config is correct in admin.html

## Support

For issues or questions:
- Email: Hubaalinstitute@gmail.com
- Tel: +252 61 9444202

## License

ISC

