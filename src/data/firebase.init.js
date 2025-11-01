// Do not use on the repo
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtGBJoQ2kuDTR5Xi32j56nHcytt4XjGKs",
  authDomain: "simple-pingpong-auth.firebaseapp.com",
  projectId: "simple-pingpong-auth",
  storageBucket: "simple-pingpong-auth.firebasestorage.app",
  messagingSenderId: "710356039258",
  appId: "1:710356039258:web:fea791504c109263360a63"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);