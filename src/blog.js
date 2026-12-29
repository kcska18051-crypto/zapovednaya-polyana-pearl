(() => {
  const host = document.getElementById("blog");
  if (!host.shadowRoot) {
    const template = host.querySelector("template");
    host.attachShadow({ mode: "open" }).append(template.content);
  }
  const root = host.shadowRoot;
  const rail = root.querySelector(".rail");
  const arrows = root.querySelector(".arrows");
  const dots = arrows.querySelector(".dots");
  const msg = root.querySelector(".msg");

  const reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let timer;
  function notice(video) {
    clearTimeout(timer);
    msg.textContent = video
      ? "Видео пока нет. Это пример обложки."
      : "В макете показан только анонс статьи.";
    timer = setTimeout(() => (msg.textContent = ""), 2700);
  }
  function jump() {
    return (rail.children[1].offsetLeft - rail.children[0].offsetLeft) * 1;
  }
  function update() {
    arrows.style.setProperty(
      "--mid",
      rail.querySelector("figure").offsetHeight / 2 + "px",
    );
    const max = rail.scrollWidth - rail.clientWidth;
    arrows.hidden = max <= 1;
    if (max <= 1 || rail.children.length < 2 || !jump()) return;
    const count = Math.ceil(max / jump()) + 1;
    if (dots.children.length !== count)
      dots.innerHTML = "<i></i>".repeat(count);
    const page =
      rail.scrollLeft >= max - 2
        ? count - 1
        : Math.round(rail.scrollLeft / jump());
    Array.from(dots.children).forEach((dot, i) =>
      dot.classList.toggle("on", i === page),
    );
  }
  rail.addEventListener("scroll", update);
  new ResizeObserver(update).observe(rail);
  root.querySelectorAll(".arrows button").forEach((button, i) => {
    button.onclick = () => {
      arrows.style.setProperty(
        "--mid",
        rail.querySelector("figure").offsetHeight / 2 + "px",
      );
      const max = rail.scrollWidth - rail.clientWidth;
      const x = rail.scrollLeft;
      const next = i
        ? x >= max - 2
          ? 0
          : x + jump()
        : x <= 2
          ? max
          : (Math.ceil((x - 2) / jump()) - 1) * jump();
      rail.scrollTo({
        left: next,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    };
  });
  root.querySelectorAll(".read").forEach((button) => {
    button.onclick = () => notice(!!button.querySelector(".play"));
  });
  const urls = [
    "https://www.zapovednaya-polyana.ru/blog/zapovednaya-polyana-liposome/botoks-v-banochke-sushchestvuet/",
    "https://www.zapovednaya-polyana.ru/blog/zapovednaya-polyana-liposome/pochemu-gialuronka-ne-rabotaet-posle-50-dermatolog-nazyvaet-realnuyu-prichinu/",
    "https://www.zapovednaya-polyana.ru/blog/zapovednaya-polyana-liposome/ph-kozhi-i-proniknovenie-aktivov-kak-rabotaet-pravilnyy-tonik/",
  ];
  const descriptions = [
    "Что означает «ботокс-эффект» на упаковке и при чём здесь пептиды.",
    "Покажем наглядно, как распределить средство по коже век.",
    "Почему после увлажняющей сыворотки может оставаться чувство сухости.",
    "Разберём порядок ухода от очищения до нанесения крема.",
    "Как связаны кислотность кожи и выбор тоника после умывания.",
    "Покажем, на каком этапе утреннего и вечернего ухода нужен тоник.",
  ];
  [...rail.children].forEach((b, i) => {
    const video = i % 2 === 1;
    b.querySelector("figure").insertAdjacentHTML(
      "afterend",
      "<small>" + (video ? "Видео" : "Статья") + "</small>",
    );
    b.insertAdjacentHTML("beforeend", "<p>" + descriptions[i] + "</p>");
    if (video) {
      b.setAttribute("aria-haspopup","dialog");
      b.onclick = () => {
        openPanel('<div class="videoCover"><img alt=""><span>Место для видео</span><h2></h2></div>');
        const cover = document.querySelector("#panel .videoCover");
        cover.querySelector("img").src = b.querySelector("img").src;
        cover.querySelector("h2").textContent = b.querySelector(".cardtitle").textContent.trim();
        document.querySelector("dialog").scrollTop = 0;
      };
    }
    else b.onclick = () => window.open(urls[i / 2], "_blank", "noopener");
  });
  arrows.querySelectorAll("button").forEach((b, i) => {
    b.setAttribute("aria-label", b.textContent);
    b.innerHTML =
      '<svg style="width:22px;height:22px;rotate:' +
      i * 180 +
      'deg" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.3" d="M21 12H3M11 4l-8 8 8 8"/></svg>';
  });
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
    },
    { threshold: 0.04 },
  );
  observer.observe(root.querySelector(".spread"));
  observer.observe(rail);
})();
