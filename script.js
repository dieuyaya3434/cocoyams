document.addEventListener("DOMContentLoaded", () => {
  // Product category filters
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
        const showCard =
          selectedFilter === "all" ||
          card.dataset.category === selectedFilter;

        card.hidden = !showCard;
      });
    });
  });

  // Save contact form submissions in this browser
  const contactForm = document.querySelector("#contact-form");
  const formStatus = document.querySelector("#form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const formData = new FormData(contactForm);
      const request = Object.fromEntries(formData.entries());
      request.savedAt = new Date().toISOString();

      try {
        const savedRequests = JSON.parse(
          localStorage.getItem("northStarRequests") || "[]"
        );

        savedRequests.push(request);
        localStorage.setItem(
          "northStarRequests",
          JSON.stringify(savedRequests)
        );

        if (formStatus) {
          formStatus.textContent =
            "Your request has been saved in this browser.";
        }

        contactForm.reset();
      } catch {
        if (formStatus) {
          formStatus.textContent =
            "The request could not be saved in this browser.";
        }
      }
    });
  }
});
