(() => {
  if (document.body.classList.contains("fullCollection")) return;
  const side = q(".catalogSide"),
    list = q("#sectionsList"),
    mobile = matchMedia("(max-width:980px)");
  function toggle(open) {
    side.classList.toggle("expanded", open);
    list.hidden = !open;
    all(".sectionsToggle").forEach((b) =>
      b.setAttribute("aria-expanded", open),
    );
  }
  toggle(!mobile.matches);
  mobile.addEventListener("change", () => toggle(!mobile.matches));
  all(".sectionsToggle").forEach(
    (b) => (b.onclick = () => toggle(list.hidden)),
  );
  side.addEventListener("click", (e) => {
    if (mobile.matches && list.contains(e.target)) toggle(false);
  });
  let showingNew = false;
  function openSelection(){
    if(!["#goods","#new"].includes(location.hash)) return;
    if(mobile.matches) toggle(false);
    const goods = q("#goods");
    showingNew = location.hash === "#new";
    goods.dispatchEvent(new CustomEvent("collectionchange", {detail:location.hash==="#new"}));
    goods.scrollIntoView({block:"start",behavior:"instant"});
    markSection();
  }
  for(const [selector,hash] of [["[data-hits]","#goods"],["[data-new-products]","#new"]]){
    q(selector).onclick=()=>{
      if(location.hash!==hash) history.pushState(null,"",hash);
      openSelection();
    };
  }
  addEventListener("hashchange",openSelection);
  const names = ["Liposome", "Every Skin", "PDRN", "Ретинол", "Lifting Lux"];
  const track = q(".storyStack");
  all("[data-line]").forEach(
    (b) =>
      (b.onclick = () => {
        const i = Number(b.dataset.line);
        if (i===0) location.assign("liposome.html"); else if (i < 3) range(i);
        else
          openPanel(
            "<h2>" +
              names[i] +
              "</h2><p>Информация о линейке готовится к публикации.</p>",
          );
      }),
  );

  const arrows = q("#goods .goodsRail").cloneNode(true);
  track.after(arrows);
  const photos = scenes.map(scene => scene.querySelector("img"));
  function centerArrows() {
    const photo = photos[current];
    if (photo) arrows.style.setProperty("--line-photo-center", photo.getBoundingClientRect().height / 2 + "px");
  }
  const dots = q("#lines .goodsDots");
  let current = 0;
  const photoSize = new ResizeObserver(centerArrows);
  photos.forEach(photo => photoSize.observe(photo));
  function select(i) {
    current = (i + scenes.length) % scenes.length;
    track.scrollTo({
      left: current * track.clientWidth,
      behavior: reducedStory.matches ? "instant" : "smooth",
    });
  }
  arrows.querySelectorAll("button").forEach((button, i) => {
    button.setAttribute(
      "aria-label",
      i ? "Следующая линейка" : "Предыдущая линейка",
    );
    button.onclick = () => select(current + (i ? 1 : -1));
  });
  scenes.forEach((scene, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", stories[i][0]);
    dot.onclick = () => select(i);
    dots.append(dot);
  });
  const sections = [q("#lines"), q("#goods"), q("#bundles")];
  const lineItems = stories.map(([name]) =>
    list.querySelector('[data-line="' + names.indexOf(name) + '"]')
  );
  const hits = list.querySelector("[data-hits]");
  const bundles = list.querySelector('a[href="#bundles"]');
  let active;
  function markSection() {
    const guide = innerHeight * 0.4;
    const section = sections.findIndex(el => {
      const rect = el.getBoundingClientRect();
      return rect.top <= guide && rect.bottom > guide;
    });
    const item = [lineItems[current], showingNew ? q("[data-new-products]") : hits, bundles][section];
    if (item === active) return;
    active?.removeAttribute("aria-current");
    active = item;
    active?.setAttribute("aria-current", "location");
  }
  addEventListener("scroll", markSection, { passive: true });
  addEventListener("resize", markSection);
  new ResizeObserver(markSection).observe(q(".catalogBody"));
  function sync() {
    const next = Math.max(0, Math.min(scenes.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
    if (next !== current) {
      current = next;
      centerArrows();
    }
    markSection();
    dots.style.setProperty("--position", current);
    [...dots.children].forEach((b, i) =>
      b.setAttribute("aria-current", i === current),
    );
  }
  track.addEventListener("scroll", sync);
  new ResizeObserver(sync).observe(track);
  sync();
  openSelection();
  if(/^#s[0-2]$/.test(location.hash))showStory(Number(location.hash.slice(2)));
})();
