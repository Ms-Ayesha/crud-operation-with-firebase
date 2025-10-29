import { initializeApp } from "firebase/app";
import { getFirestore, collection } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2wO5AKwUuAKmLmxa2CyaX1qZJ5pEL0So",
  authDomain: "crudwithfirebase-5bb3d.firebaseapp.com",
  projectId: "crudwithfirebase-5bb3d",
  storageBucket: "crudwithfirebase-5bb3d.firebasestorage.app",
  messagingSenderId: "1039956049331",
  appId: "1:1039956049331:web:3dcef08475382b2428dfc6",
  measurementId: "G-NYE0P3YQ52"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const users = collection(db, "Users");
export { db, users };