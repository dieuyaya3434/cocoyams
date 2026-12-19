"use strict";

// Product category filters
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });

    productCards.forEach((card) => {
      const matches =
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory;

      card.hidden = !matches;
    });
  });
});

// Demo form storage in this browser
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const request = Object.fromEntries(formData.entries());
    request.savedAt = new Date().toISOString();

    try {
      const savedRequests = JSON.parse(
        localStorage.getItem("northStarBakeryRequests") || "[]"
      );

      savedRequests.push(request);
      localStorage.setItem(
        "northStarBakeryRequests",
        JSON.stringify(savedRequests)
      );

      contactForm.reset();
      formStatus.textContent =
        "Your request was saved in this browser. This demo does not send it to the bakery.";
    } catch (error) {
      formStatus.textContent =
        "The request could not be saved. Check your browser’s local storage settings.";
    }
  });
}
