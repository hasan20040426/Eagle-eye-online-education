import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyD-KN2ysuHVWhzR6OBOxZDTAWL33_RX9bs",
    authDomain: "eagleeyeonlineeducation.firebaseapp.com",
    projectId: "eagleeyeonlineeducation",
    storageBucket: "eagleeyeonlineeducation.firebasestorage.app",
    messagingSenderId: "798093128631",
    appId: "1:798093128631:web:1fa36cca519e72aa30ae32",
    measurementId: "G-F6750ZXQ88"
  

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

console.log("Firebase Connected Successfully");
export { db };