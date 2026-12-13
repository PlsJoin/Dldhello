const 制作物 = [
  {
    title: "Inc Edit",
    category: "ブラウザツール",
    description: "ロゴや画像を作るための編集ツール。フォントの追加、画像の埋め込み、文字のアウトライン化に対応。"
  }
];

const list = document.getElementById("works-list");

if (list) {
  list.innerHTML = 制作物.map((work, i) => `
    <article class="work" style="--i:${i}">
      <div class="work-meta">
        <span>${work.category}</span>
        <span>0${i + 1}</span>
      </div>
      <h3 class="work-title">${work.title}</h3>
      <p class="work-desc">${work.description}</p>
    </article>
  `).join("");

  if (typeof window.__revealWorks === "function") {
    window.__revealWorks();
  } else {
    requestAnimationFrame(() => {
      if (typeof window.__revealWorks === "function") window.__revealWorks();
    });
  }
}
