# Quick Setup Guide

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Firebase Setup

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Firestore**
   - In Firebase Console, click "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" (for now)
   - Select a location

3. **Get Firebase Config**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click web icon `</>`
   - Register app (name it "Hubaal Portal")
   - Copy the `firebaseConfig` object

4. **Update Config Files**
   - Open `index.html` - find the script section around line 120
   - Open `admin.html` - find the script section around line 200
   - Replace `YOUR_API_KEY`, `YOUR_AUTH_DOMAIN`, etc. with your actual values

## Step 3: Set Firestore Rules

In Firebase Console > Firestore Database > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{document=**} {
      allow read: if true;
      allow write: if true;  // Change this later for security
    }
  }
}
```

Click "Publish"

## Step 4: Start Server

```bash
npm start
```

Visit:
- Student Portal: http://localhost:3000
- Admin Panel: http://localhost:3000/admin

## Step 5: Add Your First Student

1. Go to Admin Panel
2. Fill in the form
3. Click "Add Student"
4. Go back to Student Portal and search for the student!

## Troubleshooting

**"Firebase: Error (auth/configuration-not-found)"**
- Make sure you've updated the Firebase config in both `index.html` and `admin.html`

**"Permission denied"**
- Check Firestore security rules allow read/write

**Data not showing**
- Check browser console (F12) for errors
- Verify data exists in Firestore Console

## Next Steps

- Add authentication for admin panel
- Migrate existing student data using `migrate-data.js`
- Update security rules for production

