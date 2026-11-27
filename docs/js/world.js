// ワールドMap ページ
// 半透明のヘッダーを地図の上に重ねているので、BlueMap の上部バーとメニューが
// ヘッダーの下に隠れないよう、ヘッダーの高さ分だけ下にずらす。
// （BlueMap 本体のファイルは書き換えないので、地図データを上書きコピーしても消えない）

const frame = document.getElementById("worldFrame");
const header = document.querySelector(".header");

const OFFSET_CSS = `
    .control-bar {
        top: var(--linecraft-header) !important;
    }
    .side-menu {
        top: var(--linecraft-header) !important;
        height: calc(100% - var(--linecraft-header)) !important;
    }
`;

function offsetBlueMapUI() {
    const doc = frame.contentDocument;
    if (!doc || !doc.head) {
        return;
    }

    if (!doc.getElementById("linecraft-offset")) {
        const style = doc.createElement("style");
        style.id = "linecraft-offset";
        style.textContent = OFFSET_CSS;
        doc.head.append(style);
    }

    doc.documentElement.style.setProperty(
        "--linecraft-header",
        `${header.offsetHeight}px`
    );
}

frame.addEventListener("load", offsetBlueMapUI);
window.addEventListener("resize", offsetBlueMapUI);

// すでに読み込み済みだった場合
if (frame.contentDocument?.readyState === "complete") {
    offsetBlueMapUI();
}
