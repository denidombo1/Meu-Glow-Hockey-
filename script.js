document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
      toggle.textContent = isOpen ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }

  const cards = [...document.querySelectorAll(".article-card")];
  const chips = [...document.querySelectorAll(".filter-chip")];
  const search = document.getElementById("article-search");
  const empty = document.getElementById("empty-state");
  let category = "Todos";

  function updateArticles() {
    const term = (search?.value || "").trim().toLocaleLowerCase("pt");
    let visible = 0;
    cards.forEach(card => {
      const matchesCategory = category === "Todos" || card.dataset.category === category;
      const text = (card.dataset.search + " " + card.innerText).toLocaleLowerCase("pt");
      const matchesTerm = !term || text.includes(term);
      const show = matchesCategory && matchesTerm;
      card.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }
  chips.forEach(chip => chip.addEventListener("click", () => {
    category = chip.dataset.filter;
    chips.forEach(item => item.classList.toggle("active", item === chip));
    updateArticles();
  }));
  search?.addEventListener("input", updateArticles);
});
