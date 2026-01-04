import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, push, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyAE0fEKz5sWHsTnuy40zPEu_jIxbeO4TxI",
  authDomain: "mhur-random.firebaseapp.com",
  databaseURL: "https://mhur-random-default-rtdb.firebaseio.com",
  projectId: "mhur-random",
  storageBucket: "mhur-random.firebasestorage.app",
  messagingSenderId: "536383026202",
  appId: "1:536383026202:web:e6b67da1bf56bdfb0d8da3",
  measurementId: "G-1TX4J69NVW"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const historyRef = ref(db, "ur_history");
const charactor = [
  "緑谷出久","爆轟勝己","麗日お茶子","轟焦凍","緑谷出久OFA","飯田天哉","蛙吹梅雨","上鳴電気",
  "切島鋭児郎","八百万百","オールマイト","死柄木弔","トガヒミコ","荼毘",
  "Mr.コンプレス","Mt.レディ","セメントス","拳藤一佳","塩崎茨","相澤消太",
  "エンデヴァー","トゥワイス","オール・フォー・ワン","通形ミリオ",
  "オーバーホール","ホークス","プレゼント・マイク","波動ねじれ",
  "黒霧","心操人使","物真寧人","天喰環","アーマード・オールマイト","青年期AFO"
];

const waza = ["α", "β", "γ"];
document.body.style.fontSize = "20px";

const userName = prompt("名前を入力してください");
if (!userName) {
  alert("名前を入力してください");
  location.reload();
}
const title = document.createElement("h2");
title.textContent = "ヒロアカURランダム抽選ツール";
document.body.appendChild(title);

const result = document.createElement("div");
result.style.marginBottom = "20px";
document.body.appendChild(result);

const btn = document.createElement("button");
btn.textContent = "抽選する";
btn.style.fontSize = "20px";
btn.style.padding = "10px 20px";
document.body.appendChild(btn);

const historyTitle = document.createElement("h3");
historyTitle.textContent = "抽選履歴（最大15件）";
document.body.appendChild(historyTitle);

const historyArea = document.createElement("div");
document.body.appendChild(historyArea);
function randomIndex(length) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % length;
}
function draw() {
  const chara = charactor[randomIndex(charactor.length)];
  const skill = waza[randomIndex(waza.length)];

  push(historyRef, {
    name: userName,
    chara,
    skill,
    time: Date.now()
  });
}

btn.addEventListener("click", draw);
onValue(historyRef, (snapshot) => {
  const data = snapshot.val();
  if (!data) return;

  const list = Object.values(data)
    .sort((a, b) => b.time - a.time)
    .slice(0, 15);

  const latest = list[0];

  result.innerHTML = `
    <div style="font-size:32px;font-weight:bold;color:red">
      使用キャラ：${latest.chara}<br>
      技縛り：${latest.skill}
    </div>
  `;

  historyArea.innerHTML = "";
  list.forEach(e => {
    const div = document.createElement("div");
    div.textContent = `${e.name}：${e.chara} / ${e.skill}`;
    historyArea.appendChild(div);
  });
});
