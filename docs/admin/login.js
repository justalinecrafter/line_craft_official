// 管理画面へのログイン

import { app } from "../js/firebase.js";

import {
    getAuth,
    signInWithEmailAndPassword
} from
    "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";


const auth = getAuth(app);

const form = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const message = document.getElementById("message");


form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        location.href = "admin.html";
    } catch (error) {
        console.error(error);
        message.textContent = "ログインできませんでした";
        loginButton.disabled = false;
    }
});
