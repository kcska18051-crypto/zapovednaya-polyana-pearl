(() => {
  const inventory = [
    [
      "Маска для век и кожи вокруг глаз",
      600,
      "assets/liposome/260983.jpeg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/liposome./260983/",
      [],
    ],
    [
      "Экспресс-маска мгновенный лифтинг",
      612,
      "assets/liposome/260627.jpeg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260627/",
      [],
    ],
    [
      "Блефаро-крем для кожи вокруг глаз",
      619,
      "assets/liposome/260590.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260590/",
      [183, 185],
    ],
    [
      "Моделирующий ночной крем",
      685,
      "assets/liposome/260592.png",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260592/",
      [308, 310],
    ],
    [
      "Набор лифтинг эффект 2 продукта",
      1085,
      "assets/liposome/261217.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/261217/",
      [],
    ],
    [
      "Набор 2 продукта. Лифтинг-уход для век",
      1072,
      "assets/liposome/260038.jpg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260038/",
      [],
    ],
    [
      "Блефаро сыворотка для глаз",
      587,
      "assets/liposome/260015.jpeg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260015/",
      [290, 291],
    ],
    [
      "Дуэт. Блефаро маска для век",
      932,
      "assets/liposome/261216.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/261216/",
      [],
    ],
    [
      "Увлажняющий тоник для лица",
      572,
      "assets/liposome/260400.png",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260400/",
      [324, 323],
    ],
    [
      "Мицеллярная пенка-мусс",
      472,
      "assets/liposome/260781.jpeg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260781/",
      [],
    ],
    [
      "Укрепляющий дневной крем",
      618,
      "assets/liposome/260593.png",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260593/",
      [296, 298],
    ],
    [
      "Набор из 9 продуктов. Комплексный лифтинг",
      3511,
      "assets/liposome/243627.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/243627/",
      [],
    ],
    [
      "Набор 5 продуктов. Лифтинг формула",
      2175,
      "assets/liposome/258323.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/258323/",
      [],
    ],
    [
      "Восполняющая сыворотка-филлер",
      558,
      "assets/liposome/260591.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260591/",
      [],
    ],
    [
      "Набор косметики 5 штук",
      2143,
      "assets/liposome/241442.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/241442/",
      [],
    ],
    [
      "Набор 3 продукта. Блефаро-уход для век",
      1510,
      "assets/liposome/260012.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260012/",
      [],
    ],
    [
      "Набор 7 продуктов. Лифтинг-уход",
      2648,
      "assets/liposome/241351.jpg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/241351/",
      [],
    ],
    [
      "Антивозрастная капсула 3 штуки",
      1383,
      "assets/liposome/241443.jpg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/liposome./241443/",
      [],
    ],
    [
      "Набор лифтинг ухода 3 штуки",
      1546,
      "assets/liposome/241352.jpg",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/241352/",
      [],
    ],
    [
      "Дуэт. Блефаро-крем гель для век",
      892,
      "assets/liposome/258695.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/258695/",
      [],
    ],
    [
      "Дуэт. Сыворотка филлер для лица",
      872,
      "assets/liposome/9416.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/9416/",
      [],
    ],
    [
      "Набор лифтинг эффект 3 продукта",
      1501,
      "assets/liposome/241350.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/241350/",
      [],
    ],
    [
      "Дуэт. Маска для лица",
      1131,
      "assets/liposome/260010.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260010/",
      [],
    ],
    [
      "Дуэт. Сыворотка для век",
      890,
      "assets/liposome/260977.webp",
      "https://www.zapovednaya-polyana.ru/catalog/zapovednaya_polyana/260977/",
      [],
    ],
  ];
  const grid = q("#assortment"),
    sort = q(".sortRow select"),
    pages = q(".rangePagination"),
    more = q("#loadMore");
  const money = (n) => n.toLocaleString("ru-RU") + " ₽";
  let page = 1,
    expanded = false;
  function packFor(url) {
    const pack = {
      260983: "sets/10.png",
      260627: "lines/liposome-jar.png",
      260781: "sets/8.png",
      260591: "lines/liposome-serum.png",
    }[url.split("/").at(-2)];
    return pack;
  }
  function preview([title, price, img, url, angles]) {
    const pack = packFor(url);
    window.productQuickView.preview({
      brand: "Liposome",
      title,
      price: price.toLocaleString("ru-RU"),
      image: pack ? "assets/" + pack : img,
      angles,
    });
  }
  window.productSearch = inventory.map((item) => ({
    label: "Liposome · " + item[0],
    open: () => preview(item),
  }));
  function card(item) {
    const [name, price, img, url, pair] = item;
    const pic = (i) => "assets/goods/photo-" + i + ".jpg";
    const pack = packFor(url);
    const el = document.createElement("div");
    el.className = "lineCard";
    el.innerHTML = `<button class="linePhoto ${pack ? "single" : pair.length ? "client" : "official"}" aria-haspopup="dialog" aria-label="Быстрый просмотр — ${name}"><img loading="lazy" src="${pack ? "assets/" + pack : pair.length ? pic(pair[0]) : img}" alt="">${pair.length ? '<img loading="lazy" src="' + pic(pair[1]) + '" alt="">' : ""}<span class="quick">${window.productQuickView.eye}Быстрый просмотр</span></button><div class="lineName"><small>Liposome</small><h2>${name}</h2></div><strong>${money(price)}</strong><a class="lineDetail" href="${url.endsWith("/260400/") ? "toner.html" : url}" aria-label="Подробнее — ${name}">Подробнее</a>`;
    el.querySelector("button").onclick = () => preview(item);
    return el;
  }
  const related = q("#related");
  if (related) {
    for (const i of [3,2,6]) related.append(card(inventory[i]));
    return;
  }
  function draw() {
    const items = inventory.slice();
    if (sort.value === "az")
      items.sort((a, b) => a[0].localeCompare(b[0], "ru"));
    if (["low", "high"].includes(sort.value))
      items.sort((a, b) => (a[1] - b[1]) * (sort.value === "low" ? 1 : -1));
    grid.replaceChildren(
      ...items
        .slice((page - 1) * 20, expanded ? items.length : page * 20)
        .map(card),
    );
    more.hidden = expanded || page * 20 >= items.length;
    pages.replaceChildren();
    if (expanded) return;
    for (let n = 1; n <= Math.ceil(items.length / 20); n++) {
      const button = document.createElement("button");
      button.textContent = n;
      button.setAttribute("aria-label", "Страница " + n);
      if (n === page && !expanded) button.setAttribute("aria-current", "page");
      button.onclick = () => {
        page = n;
        expanded = false;
        draw();
        q("#selection").scrollIntoView();
      };
      pages.append(button);
    }
  }
  sort.onchange = () => {
    page = 1;
    expanded = false;
    draw();
  };
  more.onclick = () => {
    expanded = true;
    draw();
    grid.children[20].querySelector("button").focus({ preventScroll: true });
  };
  all(".modes button").forEach(
    (btn) =>
      (btn.onclick = () => {
        grid.dataset.mode = btn.dataset.mode;
        all(".modes button").forEach((b) =>
          b.setAttribute("aria-pressed", b === btn),
        );
      }),
  );
  draw();
})();
