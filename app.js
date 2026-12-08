// ============ 1. FIREBASE (detektiv-bd9c2) ============
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import {
  getDatabase,
  ref,
  set,
  get,
  update,
  onValue,
  off
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyA1lYC2DGNC-NynhJXRE70m2bfFp6WfiUU",
  authDomain: "detektiv-bd9c2.firebaseapp.com",
  databaseURL: "https://detektiv-bd9c2-default-rtdb.firebaseio.com",
  projectId: "detektiv-bd9c2",
  storageBucket: "detektiv-bd9c2.firebasestorage.app",
  messagingSenderId: "157990172133",
  appId: "1:157990172133:web:c93128021ce5f0c1b0eb0c",
  measurementId: "G-K3HW9W0CYQ"
};

const app = initializeApp(firebaseConfig);
if (typeof window !== "undefined") {
  getAnalytics(app);
}
const db = getDatabase(app);