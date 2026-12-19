document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".filter-button");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((filterButton) => {
        filterButton.setAttribute(
          "aria-pressed",
          String(filterButton === button)
        );
      });

      productCards.forEach((card) => {
        const matchesFilter =
          selectedFilter === "all" ||
          card.dataset.category === selectedFilter;

        card.hidden = !matchesFilter;
      });
    });
  });
});
