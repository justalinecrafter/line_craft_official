// 最新情報ページ：Firestore の投稿を表示する

import { app } from "./firebase.js";

import {
    getFirestore,
    collection,
    getDocs,
    query,
    orderBy,
    doc,
    increment,
    updateDoc,
    writeBatch
} from
    "https://www.gstatic.com/firebasejs/12.17.0/firebase-firestore.js";


const db = getFirestore(app);
const postList = document.getElementById("postList");

const REACTIONS = [
    { field: "love", label: "神評価" },
    { field: "like", label: "高評価" },
    { field: "dislike", label: "低評価" },
    { field: "hate", label: "酷評価" }
];

// URL として扱う文字（日本語や全角記号の手前で URL を切る）
const URL_PATTERN = /https?:\/\/[A-Za-z0-9\-._~:/?#[\]@!$&'()*+,;=%]+/g;
// URL の末尾についた句読点はリンクに含めない
const TRAILING_PUNCTUATION = /[.,!?;:)\]']+$/;


// 本文を安全に組み立てる（HTML としては解釈せず、URL だけリンクにする）
function buildBody(text) {
    const p = document.createElement("p");
    let last = 0;

    for (const match of text.matchAll(URL_PATTERN)) {
        const url = match[0].replace(TRAILING_PUNCTUATION, "");
        const start = match.index;

        p.append(text.slice(last, start));

        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = url;
        p.append(a);

        last = start + url.length;
    }

    p.append(text.slice(last));
    return p;
}


function buildPost(post) {
    const data = post.data();
    const postRef = doc(db, "posts", post.id);

    const article = document.createElement("article");
    article.className = "news-post";

    // --- 日時と評価ボタン ---
    const header = document.createElement("div");
    header.className = "post-header";

    const time = document.createElement("time");
    if (data.createdAt) {
        const date = data.createdAt.toDate();
        time.dateTime = date.toISOString();
        time.textContent = date.toLocaleString("ja-JP");
    } else {
        time.textContent = "日時不明";
    }

    const buttons = document.createElement("div");
    buttons.className = "reaction-buttons";

    for (const { field, label } of REACTIONS) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `reaction-button ${field}-button`;

        const count = document.createElement("span");
        let value = data[field] ?? 0;
        count.textContent = value;

        button.append(`${label} `, count);

        button.addEventListener("click", () => {
            // 画面上ですぐに +1 してから Firestore にも保存
            count.textContent = ++value;

            updateDoc(postRef, { [field]: increment(1) }).catch((error) => {
                console.error("評価の保存に失敗しました:", error);
            });
        });

        buttons.append(button);
    }

    header.append(time, buttons);

    // --- 読み込み数 ---
    const stats = document.createElement("div");
    stats.className = "post-stats";

    const impressions = document.createElement("span");
    impressions.className = "impression-count";
    impressions.textContent = `読み込み数 ${data.impressions ?? 0}`;
    stats.append(impressions);

    article.append(header, buildBody(String(data.text ?? "")), stats);
    return article;
}


async function loadPosts() {
    let snapshot;

    try {
        snapshot = await getDocs(
            query(collection(db, "posts"), orderBy("createdAt", "desc"))
        );
    } catch (error) {
        console.error("投稿の読み込みに失敗しました:", error);
        postList.textContent = "投稿を読み込めませんでした。時間をおいて再読み込みしてください。";
        return;
    }

    const fragment = document.createDocumentFragment();
    const batch = writeBatch(db);

    snapshot.forEach((post) => {
        fragment.append(buildPost(post));

        // 表示された投稿の読み込み数を +1（まとめて 1 回で送信）
        batch.update(doc(db, "posts", post.id), { impressions: increment(1) });
    });

    postList.append(fragment);

    if (!snapshot.empty) {
        batch.commit().catch((error) => {
            console.error("読み込み数の保存に失敗しました:", error);
        });
    }
}

loadPosts();
