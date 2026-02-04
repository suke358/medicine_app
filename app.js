// app.js
// データの取得と表示を行うメインロジック

async function fetchAndRender() {
  console.log("データ取得開始...");

  // 1. Supabaseからデータを取得
  const { data, error } = await supabase.from("medicines").select("*");

  if (error) {
    console.error("取得エラー:", error);
    document.getElementById("medicineList").innerHTML =
      `<p class="text-red-500 text-center">エラーが発生しました: ${error.message}</p>`;
    return;
  }

  console.log("取得データ:", data);
  const listElement = document.getElementById("medicineList");

  if (!data || data.length === 0) {
    listElement.innerHTML =
      '<p class="text-center text-slate-500">データが1件も見つかりません。</p>';
    return;
  }

  // 2. 画面にカードを表示
  render(data);

  // 3. 検索機能の紐付け
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = data.filter(
      (m) =>
        (m.name && m.name.toLowerCase().includes(term)) ||
        (m.symptoms && m.symptoms.toLowerCase().includes(term))
    );
    render(filtered);
  });
}

function render(items) {
  const listElement = document.getElementById("medicineList");
  listElement.innerHTML = "";

  items.forEach((item) => {
    const isLowStock = item.stock <= 0;
    const card = document.createElement("div");
    card.className = `p-4 rounded-xl shadow-sm bg-white border-2 ${
      isLowStock ? "border-red-200 bg-red-50" : "border-slate-100"
    }`;

    card.innerHTML = `
      <div class="flex justify-between items-start">
        <div>
          <h2 class="font-bold text-lg text-blue-900">${
            item.name || "名称不明"
          }</h2>
          <p class="text-sm text-slate-600">${
            item.symptoms || "（症状未登録）"
          }</p>
          <p class="text-xs mt-2 text-slate-400">所有者: ${
            item.owner || "共通"
          }</p>
        </div>
        <div class="text-right">
          <span class="inline-block px-3 py-1 rounded-full text-sm font-bold ${
            isLowStock ? "bg-red-500 text-white" : "bg-blue-100 text-blue-700"
          }">
            在庫: ${item.stock ?? 0}
          </span>
          <p class="text-[10px] text-slate-400 mt-1">${item.usage || ""}</p>
        </div>
      </div>
    `;
    listElement.appendChild(card);
  });
}

// 起動！
fetchAndRender();
