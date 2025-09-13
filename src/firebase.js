// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEK0yyON-uQJr-rLlVOfBNJICJYiW-yg4",
  authDomain: "partydemo-87b03.firebaseapp.com",
  projectId: "partydemo-87b03",
  storageBucket: "partydemo-87b03.firebasestorage.app",
  messagingSenderId: "471669889411",
  appId: "1:471669889411:web:097be0b672c27745f23eb6",
  measurementId: "G-XPBM1LB9VV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);