(() => {
  const filterGroup = document.querySelector(".chip-group[data-filter-group]");
  const announcement = document.querySelector("[data-filter-status]");

  if (!filterGroup || !announcement) return;

  const buttons = Array.from(filterGroup.querySelectorAll("button[data-filter]"));
  const cards = Array.from(document.querySelectorAll(".service-list [data-kategori]"));

  if (!buttons.length || !cards.length) return;

  function applyFilter(selectedCategory) {
    let visibleCount = 0;

    cards.forEach((card) => {
      const categories = card.dataset.kategori.trim().split(/\s+/);
      const matches = selectedCategory === "all" || categories.includes(selectedCategory);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selectedCategory));
    });
    announcement.textContent = `Menampilkan ${visibleCount} layanan`;
  }

  function keepFocusRingVisible(event) {
    const button = event.target.closest("button[data-filter]");
    if (!button || !filterGroup.contains(button) || !button.matches(":focus-visible")) return;

    const styles = window.getComputedStyle(button);
    const ringSpace = parseFloat(styles.outlineWidth) + parseFloat(styles.outlineOffset);
    const groupRect = filterGroup.getBoundingClientRect();
    const clipLeft = groupRect.left + filterGroup.clientLeft;
    const clipRight = clipLeft + filterGroup.clientWidth;
    const buttonRect = button.getBoundingClientRect();

    if (buttonRect.left - ringSpace < clipLeft) {
      filterGroup.scrollLeft -= clipLeft - (buttonRect.left - ringSpace);
    } else if (buttonRect.right + ringSpace > clipRight) {
      filterGroup.scrollLeft += buttonRect.right + ringSpace - clipRight;
    }
  }

  filterGroup.hidden = false;
  filterGroup.addEventListener("focusin", keepFocusRingVisible);
  filterGroup.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button || !filterGroup.contains(button)) return;

    const selectedCategory = button.dataset.filter;
    if (button.getAttribute("aria-pressed") === "true") return;
    applyFilter(selectedCategory);
  });
})();
