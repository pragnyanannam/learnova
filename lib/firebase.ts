import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

if (!apiKey) {
  throw new Error("Firebase API key is missing.");
}

const firebaseConfig = {
  apiKey:"AIzaSyAlcHkTvl69vut63BWOBtrtf7Z1aJb2VKQ",

  authDomain: "learnova-337be.firebaseapp.com",
  projectId: "learnova-337be",
  storageBucket: "learnova-337be.firebasestorage.app",
  messagingSenderId: "9624853002",
  appId: "1:9624853002:web:23ee16241a791348bd1df3",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);