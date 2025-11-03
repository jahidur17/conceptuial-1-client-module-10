
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCkn08nA10NF8UDctT4rK2Eh5jy5cXzZic",
  authDomain: "d-models-hub-client-31ed2.firebaseapp.com",
  projectId: "d-models-hub-client-31ed2",
  storageBucket: "d-models-hub-client-31ed2.firebasestorage.app",
  messagingSenderId: "65289642475",
  appId: "1:65289642475:web:aafff6a28113949a3f79ae"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
