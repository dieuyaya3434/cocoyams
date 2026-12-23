// Filter product cards and remember the selected category
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");
const storageKey = "northStarBakeryProductFilter";

function applyFilter(category) {
  const activeButton = [...filterButtons].find(
    (button) => button.dataset.filter === category
  );

  // Fall back to "all" if the saved category isn't available
  const selectedButton =
    activeButton ||
    [...filterButtons].find((button) => button.dataset.filter === "all");

  if (!selectedButton) return;

  const selectedCategory = selectedButton.dataset.filter;

  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button === selectedButton));
  });

  productCards.forEach((card) => {
    card.hidden =
      selectedCategory !== "all" &&
      card.dataset.category !== selectedCategory;
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;

    try {
      localStorage.setItem(storageKey, category);
    } catch {
      // Filtering still works if browser storage is unavailable.
    }

    applyFilter(category);
  });
});

let savedCategory = "all";

try {
  savedCategory = localStorage.getItem(storageKey) || "all";
} catch {
  // Use "all" if browser storage is unavailable.
}

applyFilter(savedCategory);

