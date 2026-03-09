// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your verified web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBVKdrdYsRyVjbqgCreAZbt_4fJO_2Zf_Y",
  authDomain: "dear-thoughts-app.firebaseapp.com",
  projectId: "dear-thoughts-app",
  storageBucket: "dear-thoughts-app.firebasestorage.app",
  messagingSenderId: "737699285871",
  appId: "1:737699285871:web:609a2d2a424701c171369a",
  measurementId: "G-F4ERY4Y0CN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances for use in your components
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);