
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJtJsDZZwuVs3Ksj_A_en4Vx1r8adV5EA",
  authDomain: "product-management-proje-b8d3a.firebaseapp.com",
  projectId: "product-management-proje-b8d3a",
  storageBucket: "product-management-proje-b8d3a.firebasestorage.app",
  messagingSenderId: "924630557886",
  appId: "1:924630557886:web:d2a41f1238d484bbd6aaef",
  measurementId: "G-F195Q7P09Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);

export default app;
