(() => {
  const section = new URLSearchParams(location.search).get("section");
  if (!["products", "sets"].includes(section)) return;
  const sets = section === "sets";
  document.body.classList.add("fullCollection");
  const title = sets ? "Все наборы" : "Все средства";
  document.title = title + " — Заповедная поляна";
  document.querySelector(".catalogTitle h1").textContent = title;
  document.querySelector(".crumbs span").textContent = title;
  document.querySelector(sets ? "#bundles" : "#goods").classList.add("fullGrid");
  document.querySelector("#sectionsList a").href = "catalog.html?section=sets";
  if (sets) document.querySelector("#sectionsList a").setAttribute("aria-current","page");
  const menu = document.querySelector(".catalogSide");
  const list = document.querySelector("#sectionsList");
  const mobile = matchMedia("(max-width:980px)");
  function toggle(open){
    list.hidden=!open;
    menu.classList.toggle("expanded",open);
    document.querySelectorAll(".sectionsToggle").forEach(b=>b.setAttribute("aria-expanded",open));
  }
  toggle(!mobile.matches);
  mobile.onchange=()=>toggle(!mobile.matches);
  document.querySelectorAll(".sectionsToggle").forEach(b=>b.onclick=()=>toggle(list.hidden));
  document.querySelector("[data-hits]").onclick=()=>location.assign("catalog.html#goods");
  document.querySelector("[data-new-products]").onclick=()=>location.assign("catalog.html#new");
  document.querySelectorAll("[data-line]").forEach((b,i)=>b.onclick=()=>{
    if(i<3) location.assign(["liposome.html","catalog.html#s0","catalog.html#s2"][i]);
    else openPanel("<h2>"+b.textContent+"</h2><p>Информация о линейке готовится к публикации.</p>");
  });
})();
