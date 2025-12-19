// Migration script to import existing student data to Firebase
// Run this once to migrate your existing data: node migrate-data.js

const admin = require('firebase-admin');
require('dotenv').config();

// Initialize Firebase Admin
const serviceAccount = require('./serviceAccountKey.json'); // You need to download this from Firebase Console

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Your existing student data
const students = [
  { name: "Farhaan Gedi mohamuud", roll: "00208", class: "Health-science", GRADE: "A-", DATEISSUED: "FEB,25/2018", GPA: "31.9", DEPARTMENT: "Clinical Nursing", STATUS: "graduated", university: "hubaal academy" },
  { name: "Mohamed huseen ahmed", roll: "000328", class: "Education", GRADE: "A-", DATEISSUED: "FEB,16/2018", GPA: "30.4", DEPARTMENT: "General Education", STATUS: "graduated", university: "hubaal academy" },
  { name: "Abdimaalik Idow Abdi", roll: "000430", class: "health-science", GRADE: "A-", DATEISSUED: "OCTOBAR,8/2018", GPA: "31.9", DEPARTMENT: "Public-heal", STATUS: "graduated", university: "hubaal academy" },
  { name: "Adan Mohamed Hussein", roll: "000735", class: "Arts and Social science", GRADE: "A+", DATEISSUED: "january,20/2018", GPA: "27.9", DEPARTMENT: "International relation & Diplomacy", STATUS: "graduated", university: "hubaal academy" },
  { name: "Salmaan Adan Mohamed", roll: "0002696", class: "Economics and management science", GRADE: "A-", DATEISSUED: "JUNE,14/2023", GPA: "3.8", DEPARTMENT: "diploma in nursing", STATUS: "graduated", university: "hubaal academy" },
  // Add all your students here or import from index.html
];

async function migrateData() {
  console.log('Starting migration...');
  const batch = db.batch();
  let count = 0;

  for (const student of students) {
    const docRef = db.collection('students').doc();
    batch.set(docRef, student);
    count++;
    
    // Firestore batches are limited to 500 operations
    if (count % 500 === 0) {
      await batch.commit();
      console.log(`Migrated ${count} students...`);
    }
  }

  // Commit remaining documents
  if (count % 500 !== 0) {
    await batch.commit();
  }

  console.log(`Migration complete! Migrated ${count} students.`);
  process.exit(0);
}

migrateData().catch(error => {
  console.error('Migration error:', error);
  process.exit(1);
});

