const q = (s) => document.querySelector(s);
let i = 0;
const data = [
  [
    "Уход за лицом<br><em>Every Skin</em>",
    "Дневной и ночной кремы для зрелой кожи<br>и крем-гель для век",
  ],
  [
    "Крем-гель<br>для век",
    "Блефаро крем-гель Every Skin<br>для кожи вокруг глаз",
    52.3,
    48,
  ],
  ["Пептидный<br>дневной крем", "Дневной уход за лицом<br>с пептидами", 65, 28],
  [
    "Ночной крем<br>для лица",
    "Омолаживающий крем Every Skin<br>для вечернего ухода за кожей",
    78.8,
    37,
  ],
];
const names = ["Вся серия", "Крем-гель для век", "Дневной крем", "Ночной крем"];
let slide = 0,
  timer,
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
  visible = false;

const all = (sel) => [...document.querySelectorAll(sel)];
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
const products = [
  ["Тоник", "Сыворотка", "Экспресс-маска", "Крем для шеи"],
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

const lines = q("#lines .storyStack");
const stories = [
  [
    "Every Skin",
    "Антивозрастной уход с эффектом ботокса",
    "Дневной и ночной кремы для зрелой кожи дополняют друг друга. Для нежной кожи вокруг глаз в серии есть отдельный крем-гель.",
  ],
  [
    "Liposome",
    "Лифтинг-уход с трипептидом меди",
    "Тоник и сыворотка для ежедневного ухода за лицом. В дополнение к ним — экспресс-маска.",
  ],
  [
    "PDRN",
    "Очищение и уход за кожей лица",
    "В серии два средства с PDRN. Гоммаж-скатка для мягкого отшелушивания и лосьон для ухода за кожей после очищения.",
  ],
];
const reducedStory = matchMedia("(prefers-reduced-motion:reduce)");
const scenes = stories.map(([name, title, copy], index) => {
  const el = document.createElement("section");
  el.id = "s" + index;
  el.setAttribute("aria-label", name);
  const photo = ["every", "liposome", "pdrn"][index];
  el.innerHTML = `<div class="storyText"><h2>${name}</h2><h3>${title}</h3><p>${copy}</p><button aria-label="Смотреть серию ${name}">Смотреть серию</button></div>
 <img src="assets/lines/${photo}-story.png?v=daylight" loading="lazy" alt="Средства серии ${name}">`;
  el.querySelector("button").onclick = () =>
    openLine(library.findIndex(([label]) => label === name));
  lines.append(el);
  return el;
});
function showStory(index) {
  const y =
    lines.getBoundingClientRect().top +
    scrollY +
    scenes.slice(0, index).reduce((sum, s) => sum + s.offsetHeight, 0);
  scrollTo({ top: y, behavior: reducedStory.matches ? "instant" : "smooth" });
}
function range(j) {
  showStory(stories.findIndex(([name]) => name === library[j][0]));
}
function updateStories() {
  const bounds = scenes.map((el) => el.getBoundingClientRect());
  scenes.forEach((s, i) => {
    const cover = bounds[i + 1]?.top ?? innerHeight;
    s.inert =
      cover < innerHeight * 0.48 && getComputedStyle(s).position === "sticky";
    const t = Math.max(0, Math.min(1, bounds[i].top / innerHeight));
    s.firstElementChild.style.transform = reducedStory.matches
      ? "none"
      : `translateY(${t * 70}px)`;
  });
}
function fitStories() {
  scenes.forEach(
    (s) =>
      (s.style.position = s.offsetHeight > innerHeight + 1 ? "relative" : ""),
  );
  updateStories();
}
addEventListener("scroll", updateStories, { passive: true });
addEventListener("resize", fitStories);
reducedStory.addEventListener("change", fitStories);
document.fonts.ready.then(fitStories);
fitStories();

function schedule() {
  clearTimeout(timer);
  if (
    !paused &&
    !document.hidden &&
    visible &&
    !q("dialog").open &&
    !i &&
    q("#findPanel").inert
  )
    timer = setTimeout(() => go(1), 4800);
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
  {
    style: "first",
    file: "every",
    mobile: "every-vertical",
    alt: "Every Skin — крем-гель для век, дневной и ночной кремы",
    copy: [...data[0], "Выбрать уход", "catalog()", "Every Skin"],
  },
  {
    style: "spray",
    file: "liposome",
    mobile: "liposome-hand",
    alt: "Тоник Liposome в руке",
    copy: [
      "Тоник для лица<br><em>Liposome</em>",
      "Тоник с трипептидом меди<br>для ухода после умывания",
      "О тонике",
      "details()",
      "Liposome тоник",
    ],
  },
  {
    style: "story",
    file: "morning",
    mobile: "morning-vertical",
    alt: "Татьяна на утреннем солнце",
    copy: [
      "Утро<br><em>Татьяны</em>",
      "О привычках, с которых начинается<br>мой утренний уход за кожей",
      "Читать в блоге",
      "story()",
      "",
    ],
  },
];
q("#frames").innerHTML = slides
  .map(
    (
      { style, file, mobile, alt },
      n,
    ) => `<div class="scene ${style}"><div class="photo"><picture>
<source media="(max-width:880px),(max-aspect-ratio:1/1)" srcset="assets/home/${mobile}.png">
<img src="assets/home/${file}.png" alt="${alt}" fetchpriority="${n ? "low" : "high"}" draggable="false">
</picture></div></div>`,
  )
  .join("");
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
  q("main").dataset.s = n;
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
    : slides[n].copy;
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
  q("output").innerHTML =
    String(n + 1).padStart(2, "0") +
    "　<span>/　" +
    String(slides.length).padStart(2, "0") +
    "</span>";
  statusButton();
  schedule();
}
function product(k) {
  show(0, k);
}
function go(d) {
  show((slide + slides.length + d) % slides.length);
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
    '<div class="brandMore"><h2>Заповедная поляна</h2><p>Утром — крем с пептидами, вечером — питательный крем. А для тонкой кожи вокруг глаз в коллекции Every Skin есть отдельный крем-гель.</p><p>В Liposome можно выбрать тоник, сыворотку и кремы для лица. В PDRN — гоммаж для очищения кожи и лосьон.</p><button onclick="catalog()">Смотреть линейки</button></div>',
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
new MutationObserver(schedule).observe(q("#findPanel"), {
  attributes: true,
  attributeFilter: ["inert"],
});
q("#end .stores").insertAdjacentHTML(
  "beforeend",
  links() +
    '<a target="_blank" rel="noopener" href="https://market.yandex.ru/search?text=' +
    encodeURIComponent("Заповедная поляна косметика") +
    '">Яндекс Маркет</a>',
);
all("#end [data-pending]").forEach(
  (el) =>
    (el.onclick = () =>
      openPanel(
        "<h2>" +
          el.dataset.pending +
          "</h2><p>Демонстрационная версия. Ссылка пока не добавлена.</p>",
      )),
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
    q("#findPanel").inert &&
    !q("dialog").open &&
    ["ArrowLeft", "ArrowRight"].includes(e.key)
  )
    go(e.key == "ArrowLeft" ? -1 : 1);
};
