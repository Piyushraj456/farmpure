import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, collection, getDocs, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // Add this import for Firebase Storage

const firebaseConfig = {
  apiKey: "AIzaSyBAZv76vuhNfn8pes5s1AzH-t29whpeYc4",
  authDomain: "farmpure-agriplace.firebaseapp.com",
  projectId: "farmpure-agriplace",
  storageBucket: "farmpure-agriplace.appspot.com", // Ensure this is correctly configured for Storage
  messagingSenderId: "306946354086",
  appId: "1:306946354086:web:bc35833beb62c8e1d5bd67",
  measurementId: "G-XMCXHMGTBR"
};

// Initialize Firebase with error handling
let app;
let auth;
let db;
let storage; // Declare a variable for storage
let analytics;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app); // Initialize Firebase Storage

  // Only initialize analytics if window is defined (client-side)
  if (typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }

  // Verify initialization
  console.log("Firebase initialization status:", {
    app: !!app,
    auth: !!auth,
    db: !!db,
    storage: !!storage, // Verify storage is initialized
    analytics: !!analytics
  });

  // Test auth state
  auth.onAuthStateChanged((user) => {
    console.log("Initial auth state:", user ? "User is signed in" : "No user");
  });

} catch (error) {
  console.error("Firebase initialization error:", error);
  throw error;
}

// Helper function to test Firestore connection
export const testFirestoreConnection = async () => {
  try {
    // Use the modular approach to get a document
    const docRef = collection(db, '_test_').doc('test');
    const testDocument = await getDocs(docRef);
    return testDocument.exists();
  } catch (error) {
    console.error("Failed to test Firestore connection:", error);
    return false;
  }
};

// Helper function to check if a collection exists
export const checkCollectionExists = async (collectionName) => {
  try {
    // Use modular Firestore API to query a collection
    const querySnapshot = await getDocs(collection(db, collectionName));
    console.log(`Collection '${collectionName}' exists:`, !querySnapshot.empty);
    return !querySnapshot.empty;
  } catch (error) {
    console.error(`Error checking collection '${collectionName}':`, error);
    return false;
  }
};

export { app, auth, db, storage, analytics }; // Export storage

// Add this line at the end of your file to verify the export
console.log("Firebase exports ready:", { auth: !!auth, db: !!db, storage: !!storage });
