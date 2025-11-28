import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase config kamu (yang sudah kamu dapat)
const firebaseConfig = {
  apiKey: "AIzaSyAQc0alqDbSlw7mQiFjUOLBptg39TViNfU",
  authDomain: "crudappvera.firebaseapp.com",
  projectId: "crudappvera",
  storageBucket: "crudappvera.firebasestorage.app",
  messagingSenderId: "380262875996",
  appId: "1:380262875996:web:2583540e2e40df1d99b799"
};

const app = initializeApp(firebaseConfig);

// Export Firebase services
export const FIREBASE_AUTH = getAuth(app);
export const FIREBASE_DB = getFirestore(app);