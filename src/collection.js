(() => {
  const L = "Liposome",
    E = "Every Skin",
    files = {
      0: "assets/goods/0.png",
      1: "assets/goods/1.png",
      2: "assets/lines/liposome-toner.png",
      3: "assets/goods/3.png",
      4: "assets/lines/every-night.png",
      5: "assets/lines/every-day.png",
      6: "assets/lines/every-eye.png",
      7: "assets/goods/7.png",
      8: "assets/sets/8.png",
      9: "assets/lines/liposome-serum.png",
      10: "assets/sets/10.png",
      11: "assets/lines/liposome-jar.png",
      12: "assets/sets/12.png",
      13: "assets/sets/13.png",
      backL: "assets/Liposome-desktop.webp",
      backE: "assets/EverySkin-desktop.webp",
      backP: "assets/PDRN-desktop.webp",
    };
  // Prices from the brand storefront, per set.
  const prices = ["3 511 ₽","1 442 ₽","1 102 ₽","1 085 ₽","838 ₽","892 ₽"];
  const groups = [
    [
      L,
      "Комплексный лифтинг",
      "9 средств",
      [
        [8, 60, -23, 21],
        [2, 66, -7, 22],
        [7, 56, 10, 21],
        [0, 56, 27, 20],
        [1, 39, -33, 16],
        [10, 40, -20, 13],
        [3, 40, -6, 12],
        [9, 37, 33, 15],
        [11, 22, 14, 9],
      ],
    ],
    [
      E,
      "Уход с эффектом ботокса",
      "3 средства",
      [
        [5, 73, -13, 17],
        [13, 53, 19, 17],
        [12, 55, 2, 10],
      ],
    ],
    [
      E,
      "Дневной и ночной крем",
      "2 средства",
      [
        [4, 76, 10, 17],
        [5, 79, -9, 11],
      ],
    ],
    [
      L,
      "Лифтинг-эффект",
      "2 средства",
      [
        [7, 71, -11, 19],
        [0, 75, 7, 11],
      ],
    ],
    [E, "Дуэт крем-гелей для век", "2 средства", [[6,68,-12,18],[6,68,12,12]]],
    [L, "Дуэт блефаро-кремов для век", "2 средства", [[1,67,-13,12],[1,67,12,19]]],
  ];
  // Chromium blocks external CSS image masks when previewing from file://.
  if (location.protocol === "file:")
    document.documentElement.classList.add("local-sets");
  function displaySet(i, group) {
    const bg = files[["backL", "backE", "backE", "backP", "backE", "backL"][i]];
    return (
      '<div class="displaySet s' +
      i +
      '" style="background-image:url(' +
      bg +
      ')"><div class="contact"></div>' +
      group
        .map(
          ([id, h, x, y]) =>
            '<span class="flask ' +
            (id === 11 ? "jar" : "") +
            '" style="--shape:url(' +
            new URL(files[id], document.baseURI).href +
            ");height:" +
            h +
            "%;left:" +
            (50 + x) +
            "%;bottom:" +
            y +
            '%"><span class="cast"></span><img src="' +
            files[id] +
            '" alt=""></span>',
        )
        .join("") +
      "</div>"
    );
  }
  const sets = document.getElementById("bundles"),
    rail = sets.querySelector("#setRail"),
    dots = sets.querySelector(".setDots"),
    navBtns = sets.querySelectorAll(".paging button");
  navBtns.forEach(button => {
    button.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"/></svg>';
  });
  const lists = [
    [
      "Пенка-мусс",
      "Тоник",
      "Дневной крем",
      "Ночной крем",
      "Крем-гель для глаз",
      "Сыворотка для глаз",
      "Маска для век",
      "Сыворотка-филлер",
      "Экспресс-маска",
    ],
    [
      "Дневной крем",
      "Сыворотка для лица",
      "Крем-маска для зоны вокруг губ и носогубного треугольника",
    ],
    ["Дневной крем с пептидами", "Питательный ночной крем"],
    ["Укрепляющий дневной крем", "Моделирующий ночной крем"],
    ["Крем-гель для век Every Skin — 2 флакона"],
    ["Блефаро-крем-гель для век Liposome — 2 флакона"],
  ];
  const listOf = (j) =>
    "<ul>" + lists[j].map((t) => "<li>" + t + "</li>").join("") + "</ul>";
  rail.innerHTML = groups
    .map(
      ([line, title, count, pack], j) =>
        '<div class="kit"><div class="setPic"><button class="setOpen" aria-haspopup="dialog" aria-label="Быстрый просмотр — ' +
        title +
        '">' +
        displaySet(j, pack) +
        '<span class="setQuick">'+'<svg width="18" height="16" viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 10Q12 -6 23 10Q12 26 1 10Z"/><circle cx="12" cy="10" r="3.5"/></svg>Быстрый просмотр</span></button></div><div class="kitCaption"><div class="setLine">' +
        line +
        '</div><button class="kitName">' +
        title +
        '</button><div class="setFoot"><span>' +
        count +
        '</span><strong class="priceSet">' + prices[j] + '</strong><button class="moreSet" aria-haspopup="dialog" aria-label="Подробнее — ' +
        title +
        '">Подробнее</button></div></div></div>',
    )
    .join("");
  const kits = sets.querySelectorAll(".kit");
  function detail(j) {
    const [brand, title, count, pack] = groups[j];
    openPanel(
      '<div class="bundleDetail"><div class="setPic">' +
        displaySet(j, pack) +
        '</div><div class="setText"><div class="setLine">' +
        brand +
        " · " +
        count +
        "</div><h2>" +
        title +
        "</h2>" +
        '<strong class="priceSet">' + prices[j] + '</strong>' +
        listOf(j) +
        '<div class="shopTitle">Найти набор на маркетплейсах</div><div class="marketRow">' +
        links("набор " + brand + " " + title) +
        "</div></div></div>",
    );
  }
  // «Подробнее» пока открывает состав, позже здесь будет ссылка на страницу набора.
  kits.forEach((k, j) => {
    k.querySelectorAll("button").forEach((b) => (b.onclick = () => detail(j)));
  });
  sets.querySelector(".allSets").onclick=()=>{
    if (!document.body.classList.contains("catalogPage")) return location.assign("catalog.html#bundles");
    openPanel('<h2>Все наборы</h2><div class="catalogue"></div>');
    groups.forEach(([line,title,count],i)=>{
      const item=document.createElement('button');
      item.textContent=line+' · '+title+' · '+count+' — '+prices[i];
      item.onclick=()=>detail(i);
      document.querySelector('dialog .catalogue').append(item);
    })
  };
  const stride = () => kits[1].offsetLeft - kits[0].offsetLeft;
  const limit = () =>
    Math.ceil((rail.scrollWidth - rail.clientWidth - 1) / stride());
  const current = () =>
    Math.max(0, Math.min(limit(), rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2 ? limit() : Math.round(rail.scrollLeft / stride())));
  function move(n) {
    rail.scrollTo({
      left: Math.min(limit(), Math.max(0, n)) * stride(),
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  function progress() {
    let at = current(),
      max = limit();
    sets.classList.toggle("fits",max===0);
    if (dots.childElementCount !== max + 1) {
      dots.replaceChildren();
      for (let j = 0; j <= max; j++) {
        let b = document.createElement("button");
        b.setAttribute("aria-label", "Позиция " + (j + 1));
        b.onclick = () => move(j);
        dots.append(b);
      }
    }
    [...dots.children].forEach((b, j) =>
      b.setAttribute("aria-current", j === at),
    );
    navBtns[0].disabled = at === 0;
    navBtns[1].disabled = at === max;
  }
  navBtns.forEach((b, j) => {
    b.onclick = () => move(current() + (j ? 1 : -1));
  });
  sets.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      move(current() + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  rail.onscroll = progress;
  new ResizeObserver(() => {
    rail.parentElement.style.setProperty("--center", kits[0].querySelector(".setPic").offsetHeight / 2 + "px");
    progress();
  }).observe(rail);
  progress();
  const appear = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      sets.classList.add("shown");
      appear.disconnect();
    }
  });
  appear.observe(rail);
})();
