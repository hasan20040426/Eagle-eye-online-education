import { db } from "./firebase.js";

import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";

const form = document.getElementById("registerForm");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const grade = document.getElementById("grade").value;
  const school = document.getElementById("school").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  try {

    await addDoc(collection(db, "students"), {

      name: name,
      grade: grade,
      school: school,
      email: email,
      phone: phone,
      createdAt: new Date()

    });

    alert("Registration Successful!");

    form.reset();

  } catch (error) {

    alert("Error: " + error.message);

  }

});