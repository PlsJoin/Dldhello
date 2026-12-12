// 制作物を追加するときは、制作物の中に同じ形で項目を増やす。
const 制作物 = [
  {
    title: "Inc Edit",
    category: "ブラウザツール",
    description: "ロゴや画像を作るための編集ツール。フォントの追加、画像の埋め込み、文字のアウトライン化に対応。"
  }
];

const worksList = document.querySelector("#works-list");

worksList.innerHTML = 制作物.map((work) => `
  <article class="work">
    <p class="category">${work.category}</p>
    <h3>${work.title}</h3>
    <p class="description">${work.description}</p>
  </article>
`).join("");
