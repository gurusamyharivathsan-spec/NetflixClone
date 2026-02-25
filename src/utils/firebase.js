// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBP2R88vRIR27cvl213gk3gVzU2BcA-Z4A",
  authDomain: "netflixclone-7d3d6.firebaseapp.com",
  projectId: "netflixclone-7d3d6",
  storageBucket: "netflixclone-7d3d6.firebasestorage.app",
  messagingSenderId: "446278762684",
  appId: "1:446278762684:web:46600124e93660ecee90b9",
  measurementId: "G-EGPZK3B8PR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
