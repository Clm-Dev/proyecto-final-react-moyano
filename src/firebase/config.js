import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA0IlAg1n8adWAfZd_pNNRbvtd2uRkqhjQ",
  authDomain: "mundo-gamer-a5c0c.firebaseapp.com",
  projectId: "mundo-gamer-a5c0c",
  storageBucket: "mundo-gamer-a5c0c.firebasestorage.app",
  messagingSenderId: "4128697953",
  appId: "1:4128697953:web:687dae93f4724d646bc420"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


