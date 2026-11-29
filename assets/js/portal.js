// Shared client-side filtering & copy helpers for the Backend Development Portal
(function () {
  function initFilterableCards() {
    const searchInput = document.querySelector("[data-card-search]");
    const filterButtons = document.querySelectorAll("[data-filter-btn]");
    const cards = document.querySelectorAll("[data-filter-card]");
    const countBadge = document.querySelector("[data-visible-count]");
    if (!cards.length) return;

    let activeCategory = "all";

    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const category = (card.getAttribute("data-category") || "").toLowerCase();
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === "all" || category.split(",").includes(activeCategory);
        const matchesQuery = !query || text.includes(query);
        const show = matchesCat && matchesQuery;
        card.classList.toggle("hidden", !show);
        if (show) visible += 1;
      });
      if (countBadge) {
        countBadge.textContent = `${visible} / ${cards.length} shown`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter-btn") || "all";
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }
    applyFilter();
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-copy-target");
        const target = document.getElementById(id);
        if (!target) return;
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
          const orig = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => (btn.textContent = orig), 1400);
        } catch {
          btn.textContent = "Copy manually";
        }
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFilterableCards();
    initCopyButtons();
  });
})();
