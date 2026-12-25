document.addEventListener("DOMContentLoaded", () => {
  const yearElements = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });

  const searchInput = document.querySelector("#product-search");
  const categoryFilter = document.querySelector("#category-filter");
  const productCards = [...document.querySelectorAll(".product-card")];
  const productCount = document.querySelector("#product-count");
  const noProducts = document.querySelector("#no-products");

  function filterProducts() {
    if (!searchInput || !categoryFilter || productCards.length === 0) return;

    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    productCards.forEach((card) => {
      const cardText = `${card.dataset.name || ""} ${card.textContent}`.toLowerCase();
      const matchesSearch = cardText.includes(searchTerm);
      const matchesCategory =
        selectedCategory === "all" || card.dataset.category === selectedCategory;
      const isVisible = matchesSearch && matchesCategory;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (productCount) {
      productCount.textContent = `${visibleCount} ${visibleCount === 1 ? "product" : "products"} shown`;
    }

    if (noProducts) {
      noProducts.hidden = visibleCount !== 0;
    }
  }

  searchInput?.addEventListener("input", filterProducts);
  categoryFilter?.addEventListener("change", filterProducts);
  filterProducts();

  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (formStatus) {
      formStatus.textContent =
        "Thanks for your message. This demo form does not send submissions yet; connect it to a form handler to receive messages.";
    }

    contactForm.reset();
  });
});
