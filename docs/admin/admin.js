// 管理画面：ニュースの投稿

import { app } from "../js/firebase.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from
    "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from
    "https://www.gstatic.com/firebasejs/12.17.0/firebase-firestore.js";


const auth = getAuth(app);
const db = getFirestore(app);

const main = document.getElementById("adminMain");
const postText = document.getElementById("postText");
const postButton = document.getElementById("postButton");
const logoutButton = document.getElementById("logoutButton");
const message = document.getElementById("message");


// ログイン確認（未ログインならログイン画面へ）
onAuthStateChanged(auth, (user) => {
    if (user) {
        main.hidden = false;
    } else {
        location.replace("login.html");
    }
});


// 投稿
postButton.addEventListener("click", async () => {
    const text = postText.value.trim();

    if (text === "") {
        return;
    }

    // 二重投稿防止
    postButton.disabled = true;
    message.textContent = "投稿中…";

    try {
        await addDoc(collection(db, "posts"), {
            text,
            createdAt: serverTimestamp()
        });

        postText.value = "";
        message.textContent = "投稿しました！";
    } catch (error) {
        console.error(error);
        message.textContent = "投稿に失敗しました";
    } finally {
        postButton.disabled = false;
    }
});


// ログアウト
logoutButton.addEventListener("click", async () => {
    await signOut(auth);
    location.href = "login.html";
});
