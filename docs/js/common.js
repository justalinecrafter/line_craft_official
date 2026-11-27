// サイドメニューの開閉（全ページ共通）

const menuButton = document.getElementById("menuButton");
const sideMenu = document.getElementById("sideMenu");
const closeButton = document.getElementById("closeButton");

function setMenuOpen(open) {
    sideMenu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));

    // 閉じている間は画面外のメニューに Tab キーでフォーカスが移らないようにする
    sideMenu.inert = !open;
}

setMenuOpen(false);

// 三本線 → 開く
menuButton.addEventListener("click", () => setMenuOpen(true));

// × → 閉じる
closeButton.addEventListener("click", () => setMenuOpen(false));

// メニュー項目 → 閉じる
sideMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});

// Esc キー → 閉じる
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sideMenu.classList.contains("open")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});
