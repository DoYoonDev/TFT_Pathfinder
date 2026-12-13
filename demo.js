const samples = [
  {
    ids: [0, 1, 2, 4],
    keep: 3,
    gold: 3,
    description:
      "세트 → 브라이어 · Ionic Spark는 3명에서 4명으로 늘고, 3명 구간을 유지합니다.",
  },
  {
    ids: [0, 5, 6, 3],
    keep: 2,
    gold: 3,
    description:
      "엘리스·럭스 → 케인·이즈리얼 · HEARTSTEEL은 1명에서 3명으로 늘고, Ionic Spark의 3명 구간은 사라집니다.",
  },
];
const names = [
  "애니",
  "엘리스",
  "럭스",
  "세트",
  "브라이어",
  "케인",
  "이즈리얼",
];
const buttons = document.querySelectorAll("[data-option]");
const byId = (id) => document.getElementById(id);
for (const button of buttons)
  button.addEventListener("click", () => {
    const sample = samples[Number(button.dataset.option)];
    for (const b of buttons)
      b.setAttribute("aria-pressed", String(button === b));
    byId("goal").replaceChildren(
      ...sample.ids.map((i) => {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = "./portraits/" + i + ".png";
        img.alt = "";
        if (i > 3) figure.className = "new";
        figure.append(img, names[i]);
        return figure;
      }),
    );
    byId("keep").textContent = sample.keep + "명";
    byId("gold").textContent = sample.gold + "G";
    byId("swaps").textContent = 4 - sample.keep + "명";
    byId("detail").textContent = sample.description;
  });
