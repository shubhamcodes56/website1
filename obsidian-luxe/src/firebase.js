import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDVwpTDypKPpvW5QRY_ERtwHmTdAY5Yqto",
  authDomain: "otpdemo-291bd.firebaseapp.com",
  projectId: "otpdemo-291bd",
  storageBucket: "otpdemo-291bd.firebasestorage.app",
  messagingSenderId: "304309461319",
  appId: "1:304309461319:web:4a3806a9ef98a93e0f6c62",
  measurementId: "G-DRVJV376X9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
