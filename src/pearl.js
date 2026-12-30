const q = (s) => document.querySelector(s);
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
const inCatalog = document.body.classList.contains("catalogPage");
const scenes = !lines ? [] : stories.map(([name, title, copy], index) => {
  const el = document.createElement("section");
  el.id = "s" + index;
  el.setAttribute("aria-label", name);
  const photo = ["every", "liposome", "pdrn"][index];
  el.innerHTML = `<div class="storyText"><h2>${name}</h2><h3>${title}</h3><p>${copy}</p><button aria-label="Смотреть серию ${name}">Смотреть серию</button></div>
 <img src="assets/lines/${photo}-story.${index===1?"svg":"png"}?v=daylight" loading="lazy" alt="Средства серии ${name}">`;
  el.querySelector("button").onclick = () =>
    name==="Liposome" ? location.assign("liposome.html") : openLine(library.findIndex(([label]) => label === name));
  if (!inCatalog) {
    // The clipped third image should be ready before the first swipe.
    const image = el.querySelector("img");
    image.fetchPriority = "low";
    image.loading = "eager";
  }
  lines.append(el);
  return el;
});
function showStory(index) {
  if (inCatalog) {
    lines.scrollTo({left:index*lines.clientWidth,behavior:reducedStory.matches?"instant":"smooth"});
    q("#lines").scrollIntoView({block:"center",behavior:reducedStory.matches?"instant":"smooth"});
    return;
  }
  selectHomeLine(index);
  q("#lines").scrollIntoView({block:"center",behavior:reducedStory.matches?"instant":"smooth"});
}
function range(j) {
  if (!lines || document.body.classList.contains("fullCollection")) return location.assign(j===0 ? "liposome.html" : "catalog.html#s"+[1,0,2][j]);
  showStory(stories.findIndex(([name]) => name === library[j][0]));
}
function setupHomeLines() {
  const dots = q("#lines .goodsDots");
  const small = matchMedia("(max-width: 760px)");
  let current = 0;
  let animation;
  const buttons = stories.map(([name], i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", name);
    dot.onclick = () => select(i);
    dots.append(dot);
    return dot;
  });
  function mark() {
    dots.style.setProperty("--position", current);
    buttons.forEach((b,i) => b.setAttribute("aria-current", i === current));
    scenes.forEach((card,i) => {
      card.inert = (i-current+3)%3 >= (small.matches ? 1 : 2);
    });
  }
  function select(index) {
    const next = (index + scenes.length) % scenes.length;
    if (next === current) return;
    if (animation) { const finish = animation.onfinish; animation.onfinish = null; animation.cancel(); finish(); }
    const forward = next === (current+1)%3;
    current = next;
    // One extra card keeps the trailing preview filled during the wrap.
    const extra = scenes[forward ? (next+2)%3 : next].cloneNode(true);
    extra.removeAttribute("id");
    extra.inert = true;
    extra.setAttribute("aria-hidden","true");
    if (forward) lines.append(extra);
    else lines.prepend(extra);
    const step = lines.children[1].offsetLeft - lines.children[0].offsetLeft;
    const frames = [{transform:"translateX(0)"},{transform:"translateX(-"+step+"px)"}];
    function settle() {
      extra.remove();
      if (forward) lines.append(lines.firstElementChild);
      else lines.prepend(lines.lastElementChild);
      animation = null;
      mark();
    }
    if (reducedStory.matches) return settle();
    animation = lines.animate(forward ? frames : frames.reverse(), {
      duration: 520, easing: "cubic-bezier(.22,.72,.2,1)"
    });
    animation.onfinish = settle;
  }
  q("#lines .goodsRail").querySelectorAll("button").forEach((button,i) => {
    button.onclick = () => select(current+(i ? 1 : -1));
  });
  let start;
  lines.addEventListener("touchstart", e => {start=e.touches[0]}, {passive:true});
  lines.addEventListener("touchend", e => {
    if (!start) return;
    const end=e.changedTouches[0], dx=end.clientX-start.clientX;
    if (Math.abs(dx)>Math.max(32, Math.abs(end.clientY-start.clientY))) select(current+(dx<0?1:-1));
    start=null;
  });
  small.addEventListener("change",mark);
  mark();
  return select;
}
const selectHomeLine = lines && !inCatalog ? setupHomeLines() : null;

function schedule() {
  clearTimeout(timer);
  if (
    !paused &&
    !document.hidden &&
    visible &&
    !q("dialog").open &&
    q("#findPanel").inert
  )
    timer = setTimeout(() => go(1), 5000);
}
const slides = [
  {
    style: "first",
    file: "every",
    mobile: "every-vertical",
    alt: "Every Skin — крем-гель для век, дневной и ночной кремы",
    copy: [
      "Уход за лицом<br><em>Every Skin</em>",
      "Дневной и ночной кремы для зрелой кожи<br>и крем-гель для век",
      "Выбрать уход",
      inCatalog ? "range(1)" : "catalog()",
      "Every Skin",
    ],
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
    file: "morning-approved",
    mobile: "morning-approved",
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
if (q("#frames")) q("#frames").innerHTML = slides
  .map(
    (
      { style, file, mobile, alt },
      n,
    ) => `<div class="scene ${style}"><div class="photo"><picture>
<source media="${inCatalog ? "not all" : "(max-width:880px),(max-aspect-ratio:1/1)"}" srcset="assets/home/${mobile}.${n===1?"svg":"png"}">
<img src="assets/home/${file}.${n===1?"svg":"png"}" alt="${alt}" fetchpriority="${n ? "low" : "high"}" draggable="false">
</picture></div></div>`,
  )
  .join("");
// Fade each picture once, even when it arrives after the headline.
for (const image of document.querySelectorAll("#frames .scene img")) {
  if (reducedStory.matches) break;
  image.classList.add("preparing");
  const reveal = () => image.classList.remove("preparing");
  const ready = () => image.closest(".current") && image.decode ? image.decode().then(reveal, reveal) : reveal();
  if (image.complete) ready();
  else {
    image.addEventListener("load", ready, { once: true });
    image.addEventListener("error", reveal, { once: true });
  }
}
function details() {
  location.assign("toner.html");
}
function story() {
  openPanel(
    "<h2>Утро Татьяны</h2><p>Сначала открываю окно на кухне и ставлю чайник. Пока вода закипает, умываюсь и наношу дневной крем.</p><p>С годами я оставила на полке только то, чем пользуюсь каждый день. Так даже в спешке у меня есть пара минут для себя.</p>Демонстрационный фрагмент для блога",
  );
}
const heroDots = !q("#frames") ? [] : slides.map(({alt}, i) => {
  const button = document.createElement("button");
  button.setAttribute("aria-label", alt);
  button.onclick = () => show(i);
  q(".heroDots").append(button);
  return button;
});
function show(n) {
  slide = n;
  q("main").dataset.s = n;
  heroDots.forEach((button, i) => button.setAttribute("aria-current", i === n));
  document.querySelectorAll(".scene").forEach((s, j) => {
    s.classList.toggle("current", n === j);
    s.inert = n !== j;
  });
  const [h, p, c, action, term] = slides[n].copy;
  if (inCatalog) {
    q("article").innerHTML = `<h2>${h}</h2><button class="cta" onclick="${action}">${c}</button>`;
  } else q("article").innerHTML =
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
  q("main").toggleAttribute("data-paused", paused);
  q("header").classList.toggle("lightInk", !inCatalog && n !== 0);
  schedule();
}
function go(d) {
  show((slide + slides.length + d) % slides.length);
}
document.addEventListener("visibilitychange", schedule);
if (q("#frames")) new IntersectionObserver(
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
  if (!target) return location.assign("index.html#brandStory");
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
if (q("#brandStory")) brandEntry.observe(q("#brandStory"));
function readStory() {
  openPanel(
    '<div class="brandMore"><h2>Заповедная поляна</h2><p>Утром — крем с пептидами, вечером — питательный крем. А для тонкой кожи вокруг глаз в коллекции Every Skin есть отдельный крем-гель.</p><p>В Liposome можно выбрать тоник, сыворотку и кремы для лица. В PDRN — гоммаж для очищения кожи и лосьон.</p><button onclick="catalog()">Смотреть линейки</button></div>',
  );
}
function menu() {
  openPanel(
    '<h2>Заповедная поляна</h2><button onclick="location.assign(&quot;catalog.html&quot;)">Каталог</button><button onclick="about()">О бренде</button><button onclick="shops()">Где купить</button>',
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
      q("main").toggleAttribute("data-paused", true);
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
if(q("#frames")) {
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

}
