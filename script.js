"use strict";

// Filter product cards by category
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });

    productCards.forEach((card) => {
      card.hidden =
        selectedCategory !== "all" &&
        card.dataset.category !== selectedCategory;
    });
  });
});

// Save contact or pre-order requests in this browser
const contactForm = document.querySelector("#order-form, #contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const request = Object.fromEntries(new FormData(contactForm).entries());
    request.savedAt = new Date().toISOString();

    try {
      const stored = JSON.parse(
        localStorage.getItem("northStarBakeryRequests") || "[]"
      );
      const requests = Array.isArray(stored) ? stored : [];

      requests.push(request);
      localStorage.setItem(
        "northStarBakeryRequests",
        JSON.stringify(requests)
      );

      contactForm.reset();
      formStatus.textContent =
        "Your request was saved in this browser. This demo does not send it to the bakery.";
    } catch {
      formStatus.textContent =
        "The request could not be saved in this browser.";
    }
  });
}
