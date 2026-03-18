import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA18wHtI0hPo6CircPAjsXGAJtaq7W1bSM",
  authDomain: "louder-cb0c0.firebaseapp.com",
  projectId: "louder-cb0c0",
  storageBucket: "louder-cb0c0.firebasestorage.app",
  messagingSenderId: "534129940593",
  appId: "1:534129940593:web:c54551ac2b4c30ed93a3d0",
  measurementId: "G-C491YPC039"
};

// Initialize Firebase (using singleton pattern for Next.js)
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore and export it so our app can use it
const db = getFirestore(app);

export { db };