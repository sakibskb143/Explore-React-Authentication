// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9In5ScXKvl5N3reIHjZscCsSuAU-9x0I",
  authDomain: "explore-email-password-a-48726.firebaseapp.com",
  projectId: "explore-email-password-a-48726",
  storageBucket: "explore-email-password-a-48726.firebasestorage.app",
  messagingSenderId: "446089460539",
  appId: "1:446089460539:web:59dd919c974778e5d5551e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);


