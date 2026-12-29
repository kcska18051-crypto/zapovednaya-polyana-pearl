const q = (s) => document.querySelector(s),
  arrow = '<svg viewBox="0 0 24 24"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>';
let i = 0;
const data = [
  [
    "Антивозрастной<br>уход за лицом",
    "Дневной и ночной кремы для лица<br>и крем-гель для век",
  ],
  [
    "Крем-гель<br>для век",
    "Блефаро крем-гель Every Skin<br>для кожи вокруг глаз",
    22.5,
    47,
  ],
  ["Пептидный<br>дневной крем", "Дневной уход за лицом<br>с пептидами", 47, 34],
  [
    "Ночной крем<br>для лица",
    "Омолаживающий крем Every Skin<br>для вечернего ухода за кожей",
    72,
    34,
  ],
];
const names = ["Вся серия", "Крем-гель для век", "Дневной крем", "Ночной крем"];
data
  .slice(1)
  .forEach(([h, p, x, y], j) =>
    q(".photo").insertAdjacentHTML(
      "beforeend",
      '<button aria-label="' +
        names[j + 1] +
        '" class=pick style="--x:' +
        x +
        "%;--y:" +
        (y - 4) +
        '%" onclick="product(i==' +
        (j + 1) +
        "?0:" +
        (j + 1) +
        ')"><svg viewBox="0 0 24 24"><path d="M2 12h20M12 2v20"/></svg></button>',
    ),
  );
document
  .querySelectorAll(".controls button:not(.pause)")
  .forEach((b) => (b.innerHTML = arrow));
let slide = 0,
  timer,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = false;

const all = (sel) => [...document.querySelectorAll(sel)];
let lastScroll = -500;
addEventListener(
  "scroll",
  () => {
    lastScroll = performance.now();
    clearTimeout(wait);
  },
  { passive: true },
);
const library = [
  [
    "Liposome",
    "Тоник, сыворотки и кремы для лица и кожи вокруг глаз",
    "#703747",
    0,
  ],
  ["Every Skin", "Дневной и ночной кремы, крем-гель для век", "#344a2c", 1],
  ["PDRN", "Гоммаж-скатка и лосьон для лица", "#89564c", 2],
];
const packFiles = {
  2: "lines/liposome-toner.png",
  9: "lines/liposome-serum.png",
  11: "lines/liposome-jar.png",
  4: "lines/every-night.png",
  5: "lines/every-day.png",
  6: "lines/every-eye.png",
  pr0: "pearl/pr0.webp",
  pr2: "pearl/pr2.webp",
};
const config = [
  [
    [2, 47, 82, 11],
    [9, 28, 54, 8],
    [11, 67, 30, 6],
  ],
  [
    [5, 51, 80, 11],
    [4, 30, 75, 8],
    [6, 68, 53, 5],
  ],
  [
    ["pr0", 42, 80, 12],
    ["pr2", 61, 74, 6],
  ],
];
const frame = (j) =>
  '<div class="studio theme' +
  j +
  '"><div class="composition"><div class="aura"></div><div class="orbit"></div><b class="bead large"></b><b class="bead small"></b><b class="bead tiny"></b>' +
  config[j]
    .map(
      ([key, x, h, y], k) =>
        '<div class="pack item' +
        k +
        '" style="--x:' +
        x +
        "%;--h:" +
        h +
        "%;--y:" +
        y +
        '%"><span class="vial ' +
        (typeof key === "string" ? key : "") +
        '"><img alt="" src="' +
        ("assets/" + packFiles[key]) +
        '"></span></div>',
    )
    .join("") +
  "</div></div>";
const cta = (i) =>
  '<button class="seriesLink" data-read="' +
  i +
  '" aria-label="Смотреть серию ' +
  library[i][0] +
  '">Смотреть серию ↗</button>';
const lines = q(".lines");
lines.innerHTML =
  '<div class="title"><h2>Наши линейки</h2><button class="all">Все средства</button></div><div class="showcase"><div class="stage">' +
  library.map((l, i) => '<div class="layer">' + frame(i) + "</div>").join("") +
  '</div><div class="choices">' +
  library
    .map(
      ([title, sub, tone], i) =>
        '<div class="choice" style="--tone:' +
        tone +
        '"><button class="linePick" aria-controls="detail' +
        i +
        '"><span class="mini"><img alt="" src="' +
        [
          "assets/pearl/toner.webp",
          "assets/pearl/2A2A8055.jpg",
          "assets/pearl/pr0.webp",
        ][i] +
        '"></span><span class="choiceText"><strong>' +
        title +
        "</strong><span>" +
        sub +
        '</span></span><span class="mark" aria-hidden="true"></span></button><div class="expand" id="detail' +
        i +
        '"><div><div class="inside"><div class="mobilePhoto">' +
        frame(i) +
        "</div>" +
        cta(i) +
        "</div></div></div></div>",
    )
    .join("") +
  "</div></div>";
const mobile = matchMedia("(max-width:760px)"),
  choices = all(".choice"),
  linePicks = all(".linePick"),
  layers = all(".layer");
let selected = 0,
  wait;
function choose(i) {
  selected = i;
  choices.forEach((row, j) => {
    const on = i === j;
    row.classList.toggle("active", on);
    layers[j].classList.toggle("active", on);
    linePicks[j].setAttribute("aria-expanded", on);
    row.querySelector(".expand").inert = !on;
  });
  lines.dataset.series = i;
  q(".stage").setAttribute("aria-label", library[i][0]);
  q(".stage").setAttribute("role", "img");
}
linePicks.forEach((b, i) => {
  b.onclick = () => {
    clearTimeout(wait);
    choose(i);
  };
  b.onkeydown = (e) => {
    let k = ["ArrowDown", "ArrowUp"].indexOf(e.key);
    if (k < 0) return;
    e.preventDefault();
    let next = (i + (k ? -1 : 1) + 3) % 3;
    linePicks[next].focus({ preventScroll: true });
    choose(next);
  };
  choices[i].onpointerenter = (e) => {
    if (e.pointerType === "mouse" && !mobile.matches) {
      clearTimeout(wait);
      wait = setTimeout(() => {
        if (performance.now() - lastScroll > 170) choose(i);
      }, 190);
    }
  };
  choices[i].onpointerleave = () => clearTimeout(wait);
});
all(".seriesLink").forEach(
  (b) => (b.onclick = () => window.openLine(+b.dataset.read)),
);
choose(0);

const products = [
  ["Тоник", "Сыворотка", "Крем для шеи"],
  ["Крем-гель для век", "Дневной крем", "Ночной крем"],
  ["Гоммаж-скатка", "Лосьон для лица"],
];
function openLine(n) {
  const ids = n < 0 ? [0, 1, 2] : [n];
  openPanel(
    "<h2>" +
      (n < 0 ? "Все средства" : library[n][0]) +
      "</h2>" +
      ids
        .map(
          (j) =>
            '<div class="catalogue">' +
            products[j]
              .map(
                (t) =>
                  '<button onclick="shops(this.textContent)">' +
                  library[j][0] +
                  " · " +
                  t +
                  "</button>",
              )
              .join("") +
            "</div>",
        )
        .join(""),
  );
}
q(".all").onclick = () => openLine(-1);
function range(j) {
  choose(j);
  lines.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}

function schedule() {
  clearTimeout(timer);
  if (!paused && !document.hidden && visible && !q("dialog").open && !i)
    timer = setTimeout(() => go(1), 4000);
}
function toggle() {
  if (i) {
    i = 0;
    show(0);
    paused = false;
  } else paused = !paused;
  statusButton();
  schedule();
}
function statusButton() {
  q("main").toggleAttribute("data-paused", !!i || paused);
  let b = q(".pause");
  b.setAttribute("aria-label", paused || i ? "Продолжить" : "Пауза");
  b.innerHTML =
    '<svg viewBox="0 0 24 24">' +
    (paused || i
      ? '<path d="M7 4L20 12 7 20Z"/>'
      : '<path d="M8 5v14M16 5v14"/>') +
    "</svg>";
}
const slides = [
  [...data[0], "Выбрать уход", "catalog()", "Every Skin"],
  [
    "Тоник<br>Liposome",
    "Лёгкое распыление для ухода<br>за лицом после умывания",
    "О тонике",
    "details()",
    "Liposome тоник",
  ],
  [
    "Утро<br>Татьяны",
    "В блоге — о привычках, с которых<br>начинается уход за кожей",
    "Читать в блоге",
    "story()",
    "",
  ],
];
function details() {
  openPanel(
    "<h2>Тоник Liposome</h2>Тоник для лица во флаконе с распылителем. Найти на маркетплейсах" +
      links("Liposome тоник"),
  );
}
function story() {
  openPanel(
    "<h2>Утро Татьяны</h2><p>Сначала открываю окно на кухне и ставлю чайник. Пока вода закипает, умываюсь и наношу дневной крем.</p><p>С годами я оставила на полке только то, чем пользуюсь каждый день. Так даже в спешке у меня есть пара минут для себя.</p>Демонстрационный фрагмент для блога",
  );
}
function show(n, k = 0) {
  slide = n;
  i = k;
  let box = q(".photo");
  box.classList.toggle("active", !!k);
  if (k) box.dataset.n = k;
  document.querySelectorAll(".scene").forEach((s, j) => {
    s.classList.toggle("current", n === j);
    s.inert = n !== j;
  });
  document
    .querySelectorAll(".pick")
    .forEach((b, j) => b.setAttribute("aria-pressed", j + 1 === k));
  let [h, p, c, action, term] = k
    ? [
        ...data[k].slice(0, 2),
        "Все три средства",
        "product(0)",
        "Every Skin " + names[k],
      ]
    : slides[n];
  q("article").innerHTML =
    "<div class=copy><h1>" +
    h +
    "</h1><p>" +
    p +
    '</p><div class=actions><button class=cta onclick="' +
    action +
    '">' +
    c +
    "</button>" +
    (term ? "<div class=shops>" + links(term) + "</div>" : "") +
    "</div></div>";
  q("output").innerHTML = "0" + (n + 1) + "　<span>/　03</span>";
  statusButton();
  schedule();
}
function product(k) {
  show(0, k);
}
function go(d) {
  show((slide + 3 + d) % 3);
}
document.addEventListener("visibilitychange", schedule);
new IntersectionObserver(
  ([e]) => {
    visible = e.intersectionRatio >= 0.4;
    q("main").classList.toggle("onscreen", visible);
    schedule();
  },
  { threshold: 0.4 },
).observe(q("main"));
function links(s = "") {
  let term = encodeURIComponent("Заповедная поляна " + s);
  return [
    "https://www.wildberries.ru/catalog/0/search.aspx?search=",
    "https://www.ozon.ru/search/?text=",
  ]
    .map(
      (u, j) =>
        '<a target="_blank" rel="noopener" href="' +
        u +
        term +
        '">' +
        ["Wildberries", "Ozon"][j] +
        arrow +
        "</a>",
    )
    .join("");
}
function openPanel(s) {
  clearTimeout(timer);
  q("#panel").innerHTML = s;
  if (!q("dialog").open) q("dialog").showModal();
}
function shops(s = "") {
  openPanel(
    "<h2>" + (s || "Где купить") + "</h2>Поиск на маркетплейсах" + links(s),
  );
}
function about() {
  q("dialog").close();
  const target = q("#brandStory");
  target.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
      ? "instant"
      : "smooth",
  });
}
const brandEntry = new IntersectionObserver(
  ([entry]) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("arrived");
      brandEntry.disconnect();
    }
  },
  { threshold: 0.08 },
);
brandEntry.observe(q("#brandStory"));
function readStory() {
  openPanel(
    '<div class="brandMore"><h2>Заповедная поляна</h2><p>Утром — крем с пептидами, вечером — питательный крем. А для тонкой кожи вокруг глаз в коллекции Every Skin есть отдельный крем-гель.</p><p>В Liposome можно выбрать тоник, сыворотку и кремы для лица. В PDRN — гоммаж для очищения кожи и лосьон.</p><button onclick="catalog()">Смотреть линейки →</button></div>',
  );
}
function menu() {
  openPanel(
    '<h2>Заповедная поляна</h2><button onclick="catalog()">Каталог</button><button onclick="about()">О бренде</button><button onclick="shops()">Где купить</button>',
  );
}
function catalog(search = false) {
  if (!search) {
    q("dialog").close();
    q("#lines").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    return;
  }
  openPanel(
    "<h2>Поиск по трём линейкам</h2>" +
      (search
        ? '<input type=search placeholder="Найти средство" oninput="list(this.value)" autofocus>'
        : "") +
      "<div id=items></div>",
  );
  list("");
}
function list(v) {
  q("#items").innerHTML =
    library
      .map(([s], j) =>
        s.toLowerCase().includes(v.toLowerCase())
          ? '<button onclick="range(' +
            j +
            ");q('dialog').close()\">" +
            s +
            "</button>"
          : "",
      )
      .join("") || "Средств не найдено";
}
matchMedia("(prefers-reduced-motion: reduce)").addEventListener(
  "change",
  (e) => {
    if (e.matches) {
      paused = true;
      statusButton();
      schedule();
    }
  },
);
q("dialog").onclose = schedule;
show(0);
let x, y;
q("main").ontouchstart = (e) => {
  x = e.touches[0].clientX;
  y = e.touches[0].clientY;
  clearTimeout(timer);
};
q("main").ontouchcancel = schedule;
q("main").ontouchend = (e) => {
  let d = x - e.changedTouches[0].clientX;
  if (
    Math.abs(d) > 50 &&
    Math.abs(d) > Math.abs(y - e.changedTouches[0].clientY)
  )
    go(Math.sign(d));
  else schedule();
};
window.onkeydown = (e) => {
  if (
    visible &&
    !q("dialog").open &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  )
    go(e.key == "ArrowLeft" ? -1 : 1);
};
