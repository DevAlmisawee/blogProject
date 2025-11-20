// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDOoz15P-y19nAIpexd4eVLZz0Xun1HtOg",
  authDomain: "blog-cef1a.firebaseapp.com",
  projectId: "blog-cef1a",
  storageBucket: "blog-cef1a.firebasestorage.app",
  messagingSenderId: "963060767704",
  appId: "1:963060767704:web:ce606b3c715d60a31730ad",
  measurementId: "G-FD1Y6W3CBJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db =  getFirestore(app);
export const auth = getAuth(app)
