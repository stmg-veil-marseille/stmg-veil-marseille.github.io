// Connexion Firebase commune (page élève et page professeur)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase, ref, set, get, update, onValue, off, serverTimestamp, remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBN8fX9sCGP3t_hOonBghAvHdh9qpmlU3c",
  authDomain: "quiz-stmg-veil-2597d.firebaseapp.com",
  databaseURL: "https://quiz-stmg-veil-2597d-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "quiz-stmg-veil-2597d",
  storageBucket: "quiz-stmg-veil-2597d.firebasestorage.app",
  messagingSenderId: "1031475607849",
  appId: "1:1031475607849:web:417dd1954b7f508a909f38"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const db = getDatabase(app);
export { ref, set, get, update, onValue, off, serverTimestamp, remove };

export async function login() {
  await auth.authStateReady();
  if (!auth.currentUser) await signInAnonymously(auth);
  return auth.currentUser;
}

// Décalage entre l'horloge locale et celle du serveur (pour des chronos justes)
let offset = 0;
onValue(ref(db, ".info/serverTimeOffset"), s => { offset = s.val() || 0; });
export const serverNow = () => Date.now() + offset;

export const COLORS = ["#e21b3c", "#1368ce", "#d89e00", "#26890c"];
export const SHAPES = [
  '<svg viewBox="0 0 40 40"><polygon points="20,5 36,34 4,34" fill="#fff"/></svg>',
  '<svg viewBox="0 0 40 40"><polygon points="20,3 37,20 20,37 3,20" fill="#fff"/></svg>',
  '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fff"/></svg>',
  '<svg viewBox="0 0 40 40"><rect x="6" y="6" width="28" height="28" fill="#fff"/></svg>'
];
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
