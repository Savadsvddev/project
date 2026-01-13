// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEM5p6uJs51TBqK3OLN1n13SF3efnXjPc",
  authDomain: "newproject-one.firebaseapp.com",
  projectId: "newproject-one",
  storageBucket: "newproject-one.firebasestorage.app",
  messagingSenderId: "126383915306",
  appId: "1:126383915306:web:f67e63a9e5c2dac6d65e53",
  measurementId: "G-ZFG843JGK8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const firestore = getFirestore(app);
