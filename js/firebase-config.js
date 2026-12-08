// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBbtO0bx6C3qSPB_7GXyHvydpddC3G6d2Q",
  authDomain: "web-765.firebaseapp.com",
  projectId: "web-765",
  storageBucket: "web-765.firebasestorage.app",
  messagingSenderId: "776203488540",
  appId: "1:776203488540:web:3887c933c558c569ffbed9",
  measurementId: "G-38EX487JT5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);