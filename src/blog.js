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
  const small = matchMedia("(max-width:850px)");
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
    return (
      (rail.children[1].offsetLeft - rail.children[0].offsetLeft) *
      (small.matches ? 1 : 4)
    );
  }
  function update() {
    const max = rail.scrollWidth - rail.clientWidth;
    arrows.hidden = max <= 1;
    if (max <= 1 || rail.children.length < 2 || !jump()) return;
    const count = Math.ceil(max / jump()) + 1;
    if (dots.children.length !== count)
      dots.innerHTML = "<i></i>".repeat(count);
    const page = Math.round((rail.scrollLeft / max) * (count - 1));
    Array.from(dots.children).forEach((dot, i) =>
      dot.classList.toggle("on", i === page),
    );
  }
  rail.addEventListener("scroll", update);
  new ResizeObserver(update).observe(rail);
  root.querySelectorAll(".arrows button").forEach((button, i) => {
    button.onclick = () => {
      const max = rail.scrollWidth - rail.clientWidth;
      const x = rail.scrollLeft;
      const next = i
        ? x >= max - 2
          ? 0
          : x + jump()
        : x <= 2
          ? max
          : x - jump();
      rail.scrollTo({
        left: next,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    };
  });
  root.querySelectorAll(".read,.rail button").forEach((button) => {
    button.onclick = () => notice(!!button.querySelector(".play"));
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
