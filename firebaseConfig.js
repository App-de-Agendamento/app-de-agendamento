import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDdhaHFNJ2z3Fu1ulsatze3oL1zQ-twMEM",
  authDomain: "prototipo-51f16.firebaseapp.com",
  projectId: "prototipo-51f16",
  storageBucket: "prototipo-51f16.firebasestorage.app",
  messagingSenderId: "980682378261",
  appId: "1:980682378261:web:d712dbee5cedc920a2d21c",
};

const app = initializeApp(firebaseConfig);

// Firestore
const db = getFirestore(app);

export { db };
export default app;