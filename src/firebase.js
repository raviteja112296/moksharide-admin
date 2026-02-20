// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// PASTE YOUR KEYS HERE (From Firebase Console)
const firebaseConfig = {
  apiKey: "AIzaSyCllOqw1ZRBDYi7KSlj0k6XAB-9saIzYY0",
  authDomain: "moksha-ride-87b7e.firebaseapp.com",
  projectId: "moksha-ride-87b7e",
  storageBucket: "moksha-ride-87b7e.firebasestorage.app",
  messagingSenderId: "786771240790",
  appId: "1:786771240790:web:135d27867ab649a5e758f7",
  measurementId: "G-0SCXR8KPSS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export the Database variable so we can use it elsewhere
export const db = getFirestore(app);
export const auth = getAuth(app);