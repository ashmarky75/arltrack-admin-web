import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAJi5hBBCA9fpXXC754YwKROfvi9H-y7IA",
  authDomain: "carrentalarl.firebaseapp.com",
  projectId: "carrentalarl",
  storageBucket: "carrentalarl.firebasestorage.app",
  messagingSenderId: "351005733347",
  appId: "1:351005733347:web:6e20630ad1242bcd7470d6",
  measurementId: "G-6RQJDDK8K2"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);