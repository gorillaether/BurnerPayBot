// Import the functions you need from the SDKs
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9QGT7HwNAlrnMrpyHBsy3FTdhhjVi9aM",
  authDomain: "digitalid-22214.firebaseapp.com",
  projectId: "digitalid-22214",
  storageBucket: "digitalid-22214.appspot.com",
  messagingSenderId: "161496619921",
  appId: "1:161496619921:web:72e48c44c28de4b8181830",
};

// Initialize Firebase for server-side rendering and client-side use
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export the necessary Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;