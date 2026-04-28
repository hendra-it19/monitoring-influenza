import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA3vxDmyQKWosL_0vva6lggCiTOtuq5d-w",
  authDomain: "gejala-influenza.firebaseapp.com",
  databaseURL: "https://gejala-influenza-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "gejala-influenza",
  storageBucket: "gejala-influenza.firebasestorage.app",
  messagingSenderId: "1038425623117",
  appId: "1:1038425623117:web:6c80f46adcab27c2c52a04"
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
