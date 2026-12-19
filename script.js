
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let shown = 0;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) shown++;
    });

    if (filterStatus) {
      filterStatus.textContent = `Showing ${shown} product categories.`;
    }
  });
});

const orderForm = document.querySelector("#order-form");

if (orderForm) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const request = Object.fromEntries(new FormData(orderForm).entries());
    const saved = JSON.parse(localStorage.getItem("bakeryRequests") || "[]");

    saved.push({ ...request, savedAt: new Date().toISOString() });
    localStorage.setItem("bakeryRequests", JSON.stringify(saved));

    document.querySelector("#form-status").textContent =
      "Request saved in this browser. It has not been sent to the bakery.";
    orderForm.reset();
  });
}
