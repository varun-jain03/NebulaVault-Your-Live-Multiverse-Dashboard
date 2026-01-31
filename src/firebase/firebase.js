import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAoYEQtD5F0qN7-1OVqCWfogL31ecVIwLA",
  authDomain: "nebula-vault-e21dd.firebaseapp.com",
  databaseURL: "https://nebula-vault-e21dd-default-rtdb.firebaseio.com",
  projectId: "nebula-vault-e21dd",
  storageBucket: "nebula-vault-e21dd.firebasestorage.app",
  messagingSenderId: "834420106790",
  appId: "1:834420106790:web:702cf7b9b077379168e8e7"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
