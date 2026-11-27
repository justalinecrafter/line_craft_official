// Firebase の初期化（全ページ共通）
// ※ この apiKey は公開前提の識別子です。データの保護は Firestore のセキュリティルールで行います。

import { initializeApp } from
    "https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

const firebaseConfig = {
    apiKey: "AIzaSyBBFGow2_dY1K_TzaJMlrMTtEpgzaDtqi0",
    authDomain: "linecraftposts.firebaseapp.com",
    projectId: "linecraftposts",
    storageBucket: "linecraftposts.firebasestorage.app",
    messagingSenderId: "976055610808",
    appId: "1:976055610808:web:cd19e2b33b5e8d1b2eb34d",
    measurementId: "G-L3MMMK5NB3"
};

export const app = initializeApp(firebaseConfig);
