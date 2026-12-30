(() => {
  // Цены сверены с каталогом бренда. Порядок карточек из Edit.
  const products = [
    ["Liposome", "Моделирующий ночной крем", 685, "goods/0.png"],
    [
      "Liposome",
      "Блефаро-крем для кожи вокруг глаз",
      619,
      "goods/1.png",
      "goods/shoot41.jpeg",
      true,
    ],
    [
      "Liposome",
      "Увлажняющий тоник для лица",
      572,
      "lines/liposome-toner.png",
      "pearl/toner.webp",
    ],
    ["Liposome", "Блефаро-сыворотка для глаз", 587, "goods/3.png"],
    [
      "Every Skin",
      "Питательный ночной крем",
      617,
      "lines/every-night.png",
      "goods/h19.jpeg",
      true,
    ],
    [
      "Every Skin",
      "Дневной крем с пептидами",
      617,
      "lines/every-day.png",
      "goods/h21.jpeg",
    ],
    [
      "Every Skin",
      "Блефаро-крем-гель для век",
      661,
      "lines/every-eye.png",
      "goods/h20.jpeg",
    ],
    [
      "Liposome",
      "Укрепляющий дневной крем",
      618,
      "goods/7.png",
      "goods/shoot42.jpeg",
      true,
    ],
  ].map(([brand, title, price, pack, photo, photoFirst], id) => ({
    brand,
    title,
    price,
    pack,
    photo,
    photoFirst,
    id,
  }));
  const area = document.querySelector("#goods");
  const grid = area?.querySelector("#grid");
  const tabs = area ? [...area.querySelectorAll("[role=tab]")] : [];

  function artwork({ id, image, angles }) {
    if (image && !angles?.length) return `<span class="imageBox fixedView"><span class="view front"><img class="shot" src="${image}" alt=""></span></span>`;
    const pair = angles || [
      [308, 310],
      [183, 185],
      [324, 323],
      [290, 291],
      ["h2", "h19"],
      ["h6", "h21"],
      ["h0", "h20"],
      [296, 298],
    ][id];
    const url = (n) => "assets/goods/photo-" + n + ".jpg";
    return (
      '<span class="imageBox"><span class="view front"><img class="shot" src="' +
      url(pair[0]) +
      '"></span><span class="view back"><img class="shot" src="' +
      url(pair[1]) +
      '"></span></span>'
    );
  }
  function bindPic(box, modal = false) {
    let start;
    function swap(on) {
      box.classList.toggle("flip", on);
      if (modal) box.setAttribute("aria-pressed", String(on));
    }
    function flip() {
      swap(!box.classList.contains("flip"));
    }
    if (modal) {
      box.setAttribute("role", "button");
      box.setAttribute("aria-label", "Сменить ракурс");
      box.setAttribute("aria-pressed", "false");
      box.tabIndex = 0;
      box.onkeydown = (e) => {
        if (["Enter", " ", "ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          flip();
        }
      };
    } else {
      box.onpointerenter = (e) => {
        if (e.pointerType === "mouse") swap(true);
      };
      box.onpointerleave = (e) => {
        if (e.pointerType === "mouse") swap(false);
      };
    }
    box.ontouchstart = (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    };
    box.ontouchcancel = () => {
      start = null;
    };
    box.ontouchend = (e) => {
      if (!start) return;
      const t = e.changedTouches[0],
        dx = t.clientX - start.clientX,
        dy = t.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        flip();
      } else if (e.cancelable && Math.hypot(dx, dy) < 9) {
        // Browsers may suppress a native click immediately after a swipe.
        e.preventDefault();
        if (modal || e.target.closest(".pages")) flip();
        else box.closest(".tile").click();
      }
    };
    box.onclick = (e) => {
      if (modal || e.target.closest(".pages")) {
        e.stopPropagation();
        flip();
      }
    };
  }
  function preview(product) {
    const { brand, title, price } = product;
    openPanel(
      '<div class="detail">' +
        artwork(product) +
        '<div class="info"><span>' +
        brand +
        "</span><h2>" +
        title +
        "</h2><strong>" +
        price +
        ' ₽</strong><div class="shopTitle">Найти на маркетплейсах</div><div class="marketRow">' +
        links(brand + " " + title) +
        "</div></div></div>",
    );
    const dialog = document.querySelector("dialog");
    dialog.scrollTop = 0;
    if (!dialog.querySelector(".fixedView")) bindPic(dialog.querySelector(".imageBox"), true);
    dialog.querySelector("button").focus({ preventScroll: true });
  }
  let offset = 0,
    group = 0;
  const eye =
    '<svg width="18" height="16" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 10Q12 -6 23 10Q12 26 1 10Z"/><circle cx="12" cy="10" r="3.5"/></svg>';
  window.productQuickView = {preview, eye};
  window.productSearch = products.map((product) => ({
    label: product.brand + " · " + product.title,
    open: () => preview(product),
  }));
  if (!area || (document.body.classList.contains("fullCollection") && !area.classList.contains("fullGrid"))) return;
  const full = area.classList.contains("fullGrid");
  const dots = Array.from({ length: 4 }, (_, i) => {
    let dot = document.createElement("button");
    dot.setAttribute("aria-label", "Позиция " + (i + 1) + " из 4");
    dot.onclick = () => draw(i - offset);
    area.querySelector(".goodsDots").append(dot);
    return dot;
  });
  function fitCards(){
    if (full) return;
    const photo = grid.querySelector(".stage");
    grid.parentElement.style.setProperty("--photo-center", grid.offsetTop + photo.offsetHeight / 2 + "px");
    const step=grid.children[1].offsetLeft-grid.children[0].offsetLeft;
    Array.from(grid.children).slice(0,4).forEach((card,i)=>{
      card.inert=i*step+card.offsetWidth>grid.clientWidth+1;
    })
  }
  new ResizeObserver(fitCards).observe(grid);
  function markTab(){
    const tab=tabs[group];
    if (!tab) return;
    tab.parentElement.style.setProperty('--tab-left',tab.offsetLeft+'px');
    tab.parentElement.style.setProperty('--tab-width',tab.offsetWidth+'px');
  }
  const tabSize=new ResizeObserver(markTab);
  tabs.forEach(tab=>tabSize.observe(tab));
  function draw(dir = 0) {
    markTab();
    offset = (offset + dir + 4) % 4;
    tabs.forEach((t, i) => t.setAttribute("aria-selected", i === group));
    const outgoing = Array.from(grid.children).slice(0, 4);
    const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (tabs.length) grid.setAttribute("aria-labelledby", tabs[group].id);
    area.querySelector(".goodsDots").style.setProperty("--position", offset);
    grid.replaceChildren();
    dots.forEach((d, i) => d.setAttribute("aria-current", i === offset));
    for (let i = 0; i < (full ? products.length : 4); i++) {
      let p = products[full ? i : group * 4 + ((i + offset) % 4)],
        a = document.createElement("article");
      a.className = "tile";
      a.innerHTML =
        '<div class="stage">' +
        artwork(p) +
        "<button class=quick>" +
        eye +
        "Быстрый просмотр</button></div><span class=brand>" +
        p.brand +
        "</span><span class=productName>" +
        p.title +
        "</span><strong>" +
        p.price +
        " ₽</strong><button class=more>Подробнее</button>";
      if (p.brand === "Every Skin")
        a.querySelector(".brand").style.color = "#285746";
      const pic = a.querySelector(".imageBox");
      bindPic(pic);
      pic.ontouchend = null;
      pic.ontouchstart = null;
      pic.onclick = a.querySelector(".quick").onclick = () => preview(p);
      a.lastChild.onclick = () => {
        if (p.id === 2) return location.assign("toner.html");
        preview(p);
        document.querySelector("dialog .imageBox").classList.add("flip");
      };
      grid.append(a);
    }

    fitCards();
    if (!animate || !outgoing.length) return;
    const timing = { duration: 560, easing: "cubic-bezier(.22,.72,.2,1)" };
    if (!dir) {
      Array.from(grid.children).forEach((card, i) =>
        card.animate(
          [
            { opacity: 0, transform: "translateY(5px)" },
            { opacity: 1, transform: "none" },
          ],
          { ...timing, duration: 390, fill:"backwards" },
        ),
      );
      return;
    }
    const width = grid.children[1].offsetLeft - grid.children[0].offsetLeft;
    const shift = dir * width;
    const slide = (el, from, to) =>
      el.animate(
        [
          { transform: "translateX(" + from + "px)" },
          { transform: "translateX(" + to + "px)" },
        ],
        timing,
      );
    Array.from(grid.children).forEach((card) => slide(card, shift, 0));
    outgoing.forEach((card, i) => {
      if (
        i - dir >= 0 &&
        i - dir < 4 &&
        (grid.children[2].offsetWidth || i - dir < 2)
      )
        return;
      if (!grid.children[i].offsetWidth) return;
      card.inert = true;
      Object.assign(card.style, {
        position: "absolute",
        left: i * width + "px",
        top: 0,
        width: grid.children[0].offsetWidth + "px",
        height: "100%",
      });
      grid.append(card);
      slide(card, 0, -shift).onfinish = () => card.remove();
    });
  }
  function render(i) {
    if(group===i)return;
    group = i;
    offset = 0;
    draw();
  }
  tabs.forEach((tab, index) => {
    tab.onclick = () => render(index);
    tab.onkeydown = (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const next = e.key === "Home" ? 0 : e.key === "End" ? 1 : 1 - index;
      render(next);
      tabs[next].focus();
    };
  });
  area.querySelectorAll(".goodsRail button").forEach((b, i) => {
    b.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" style="rotate:' +
      i * 180 +
      'deg"><path d="M21 12H3M11 4l-8 8 8 8"/></svg>';
    b.onclick = () => draw(i ? 1 : -1);
  });
  let start;
  grid.ontouchstart = (e) => (start = e.touches[0]);
  grid.ontouchend = (e) => {
    if (full || !start) return;
    let t = e.changedTouches[0],
      x = t.clientX - start.clientX;
    if (Math.abs(x) > Math.max(32, Math.abs(t.clientY - start.clientY)))
      draw(x < 0 ? 1 : -1);
  };
  area.querySelector(".all").onclick = () => {
    location.assign(tabs.length ? "catalog.html" + (group ? "#new" : "#goods") : "catalog.html?section=products");
  };
  const newProducts = document.querySelector("[data-new-products]");
  if (newProducts) area.addEventListener("collectionchange", e => {
    area.querySelector("#topHits").textContent = e.detail ? "Новинки" : "Бестселлеры";
    render(e.detail ? 1 : 0);
  });
  draw();
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        if (!full && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          Array.from(grid.children).forEach((card, i) => {
            card.animate(
              [{ opacity: 0, translate: "0 8px" }, { opacity: 1, translate: "0 0" }],
              { duration: 720, delay: i * 55, easing: "ease-out", fill: "backwards" },
            );
          });
        }
        observer.disconnect();
      }
    },
    { threshold: 0.06 },
  );
  observer.observe(grid);
})();
