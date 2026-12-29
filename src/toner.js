(() => {
  const topBadge = document.createElement("span");
  topBadge.className = "topBadge";
  topBadge.textContent = "ТОП";
  q("#related .linePhoto").append(topBadge);
  const images = [
    "goods/photo-324.jpg",
    "goods/photo-323.jpg",
    "toner/client322.jpg",
    ...[358, 359, 360].map((n) => "toner/web" + n + ".jpg"),
  ];
  const names = [
    "Флакон тоника",
    "Второй ракурс",
    "Флакон со снятым колпачком",
    "Тоник на бордовом фоне",
    "Тоник в руке",
    "Распыление тоника",
  ];
  const stage = q("#stage"),
    img = q("#stage img"),
    rail = q("#related");
  let current = 0,
    start;
  function choose(i) {
    current = (i + images.length) % images.length;
    img.src = "assets/" + images[current];
    img.alt = names[current];
    all("#thumbs button").forEach((b, j) =>
      b.setAttribute("aria-pressed", j === current),
    );
  }
  images.forEach((file, i) => {
    const b = document.createElement("button");
    b.innerHTML = '<img alt="' + names[i] + '" src="assets/' + file + '">';
    b.onclick = () => choose(i);
    q("#thumbs").append(b);
  });
  choose(0);
  all("#stage button").forEach(
    (b, i) => (b.onclick = () => choose(current + (i ? 1 : -1))),
  );
  stage.ontouchstart = (e) => (start = e.touches[0].clientX);
  stage.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 45) choose(current - Math.sign(dx));
  };
  q("#read").onclick = () => {
    const d = q("#description");
    d.open = true;
    d.scrollIntoView({ block: "nearest" });
    d.querySelector("summary").focus({ preventScroll: true });
  };
  const buttons = all(".railNav button");
  buttons.forEach(
    (b, i) =>
      (b.onclick = () =>
        rail.scrollTo({
          left: i < 2 ? 0 : rail.scrollWidth,
          behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
            ? "instant"
            : "smooth",
        })),
  );
  rail.onscroll = () =>
    buttons
      .slice(1, 3)
      .forEach((b, i) =>
        b.setAttribute(
          "aria-current",
          i ===
            Number(rail.scrollLeft > (rail.scrollWidth - rail.clientWidth) / 2),
        ),
      );
  rail.onscroll();
})();
