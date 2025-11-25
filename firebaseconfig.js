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
  apiKey: "AIzaSyBgf9clZRhonzKVS35I7qFqPekHEfHMjks",
  authDomain: "eventreminderapp-33f2c.firebaseapp.com",
  projectId: "eventreminderapp-33f2c",
  storageBucket: "eventreminderapp-33f2c.appspot.com",
  messagingSenderId: "781783608549",
  appId: "1:781783608549:web:ca26bb6f025a0f34f2780c",
  measurementId: "G-5P5Y8XB8ED"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
