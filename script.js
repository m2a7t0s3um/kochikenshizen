// 地図初期化（高知県中心）
const map = L.map('map').setView([33.5597, 133.5311], 9);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap'
}).addTo(map);

// スポットデータ
const spots = [
  {
    name: "仁淀川",
    lat: 33.548,
    lng: 133.203,
    category: "river",
    description: "仁淀ブルーで有名な清流。",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Niyodo_River.jpg"
  },
  {
    name: "四万十川",
    lat: 32.992,
    lng: 132.933,
    category: "river",
    description: "日本最後の清流と呼ばれる川。",
    image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Shimanto_River.jpg"
  },
  {
    name: "安居渓谷",
    lat: 33.588,
    lng: 133.188,
    category: "forest",
    description: "透明度の高い渓谷と森林。",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Yasui_Valley.jpg"
  },
  {
    name: "龍河洞",
    lat: 33.576,
    lng: 133.688,
    category: "waterfall",
    description: "神秘的な鍾乳洞。",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Ryugado.jpg"
  }
];

let markers = [];

// スポット表示
function showSpots(category) {
  // マーカー削除
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  // リスト初期化
  const list = document.getElementById("spot-list");
  list.innerHTML = "";

  spots
    .filter(s => s.category === category)
    .forEach(s => {

      // マーカー
      const marker = L.marker([s.lat, s.lng]).addTo(map);
      marker.on("click", () => showDetail(s));
      markers.push(marker);

      // リスト
      const item = document.createElement("div");
      item.className = "spot-item";
      item.innerText = s.name;
      item.onclick = () => {
        map.setView([s.lat, s.lng], 13);
        showDetail(s);
      };
      list.appendChild(item);
    });
}

// 詳細表示
function showDetail(spot) {
  const detail = document.getElementById("detail");
  detail.innerHTML = `
    <h3>${spot.name}</h3>
    <img src="${spot.image}" alt="${spot.name}">
    <p>${spot.description}</p>
  `;
}

// カテゴリー切替
function filterCategory(category) {
  showSpots(category);
}

// 現在地表示
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    L.marker([lat, lng]).addTo(map).bindPopup("現在地");
  });
}

// 初期表示
filterCategory("river");
