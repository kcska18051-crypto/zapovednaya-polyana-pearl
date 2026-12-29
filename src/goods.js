(() => {
  // Демонстрационные цены и порядок карточек из Edit.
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
  const grid = area.querySelector("#grid");
  const tabs = [...area.querySelectorAll("[role=tab]")];

  function artwork({ pack, photo, photoFirst, id }) {
    const main =
      '<span class="beauty"><img src="assets/' + pack + '" alt=""></span>';
    const other =
      '<img class="' +
      (photo ? "shot" : "zoomed") +
      '" src="assets/' +
      (photo || pack) +
      '" alt="">';
    return (
      '<span class="imageBox sku' +
      id +
      '"><span class="view front">' +
      (photoFirst ? other : main) +
      '</span><span class="view back">' +
      (photoFirst ? main : other) +
      '</span><span class="pages" aria-hidden="true"><i></i><i></i></span></span>'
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
        ' ₽</strong><div class="shopTitle">Найти на маркетплейсах</div>' +
        links(brand + " " + title) +
        "</div></div>",
    );
    const dialog = document.querySelector("dialog");
    dialog.scrollTop = 0;
    bindPic(dialog.querySelector(".imageBox"), true);
    dialog.querySelector("button").focus({ preventScroll: true });
  }
  function render(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index);
      tab.tabIndex = i === index ? 0 : -1;
    });
    grid.setAttribute("aria-labelledby", tabs[index].id);
    grid.replaceChildren(
      ...products.slice(index * 4, index * 4 + 4).map((product, i) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "tile";
        button.style.setProperty("--delay", i * 70 + "ms");
        button.setAttribute("aria-haspopup", "dialog");
        button.innerHTML =
          artwork(product) +
          '<span class="brand">' +
          product.brand +
          '</span><span class="productName">' +
          product.title +
          '</span><span class="gFoot"><strong>' +
          product.price +
          ' ₽</strong><span class="readMore">Подробнее</span></span>';
        bindPic(button.querySelector(".imageBox"));
        button.onclick = () => preview(product);
        return button;
      }),
    );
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
  area.querySelector(".all").onclick = () => {
    openPanel('<h2>Все средства</h2><div class="catalogue"></div>');
    const list = document.querySelector("dialog .catalogue");
    for (const product of products) {
      const button = document.createElement("button");
      button.textContent =
        product.brand + " · " + product.title + " — " + product.price + " ₽";
      button.onclick = () => preview(product);
      list.append(button);
    }
  };
  render(0);
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        area.classList.add("seen");
        observer.disconnect();
      }
    },
    { threshold: 0.06 },
  );
  observer.observe(grid);
  window.productSearch = products.map(product => ({
    label: product.brand + " · " + product.title,
    open: () => preview(product)
  }));
})();
