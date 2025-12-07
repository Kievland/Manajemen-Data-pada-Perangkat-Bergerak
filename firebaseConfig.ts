// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCi3AVDwkO1uT_wMPDdCA34mpuaXqd_m3U",
  authDomain: "pbp-mobile.firebaseapp.com",
  projectId: "pbp-mobile",
  storageBucket: "pbp-mobile.firebasestorage.app",
  messagingSenderId: "702456811984",
  appId: "1:702456811984:web:35ce1c2408156b54daa9d5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);