import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBbhym0Dlv57lMT_YJylqb79RgamedpbHw",
  authDomain: "hacathone-ea2a0.firebaseapp.com",
  projectId: "hacathone-ea2a0",
  storageBucket: "hacathone-ea2a0.firebasestorage.app",
  messagingSenderId: "1082560158221",
  appId: "1:1082560158221:web:0bc26bf2bfe071355f9344",
  measurementId: "G-GEBPH6YWWQ"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);


// ================= SIGNUP =================

window.signupUser = async function () {

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (!name || !email || !password) {
        alert("Please fill all fields.");
        return;
    }

    try {

        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Account created successfully! 🎉");

        window.location.href = "dashboard.html";

    } catch (error) {

        alert(error.message);

    }
};


// ================= LOGIN =================

window.loginUser = async function () {

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;


    if (!email || !password) {

        alert("Please enter email and password.");

        return;
    }


    try {

        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Login successful! ✅");

        window.location.href = "dashboard.html";

    } catch (error) {

        alert("Login failed: " + error.message);

    }
};


// ================= LOGOUT =================

window.logoutUser = async function () {

    try {

        await signOut(auth);

        alert("Logged out successfully.");

        window.location.href = "index.html";

    } catch (error) {

        alert(error.message);

    }

};


// ================= CHECK LOGIN =================

onAuthStateChanged(auth, (user) => {

    if (user) {

        console.log(
            "Logged in:",
            user.email
        );

    } else {

        console.log("No user logged in");

    }

});