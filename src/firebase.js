import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAxRHTJ2w6v3prrkfnMPrRmxs_D0GxkkJM",
  authDomain: "proyecto-final-react-120c0.firebaseapp.com",
  projectId: "proyecto-final-react-120c0",
  storageBucket: "proyecto-final-react-120c0.firebasestorage.app",
  messagingSenderId: "318694149344",
  appId: "1:318694149344:web:b2087943e12d79d4e11485"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);