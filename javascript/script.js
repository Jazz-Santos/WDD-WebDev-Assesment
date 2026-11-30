// Name: Drew Andrei Jazz Dayao Santos
// ID: 01-25-1942
document.addEventListener("DOMContentLoaded", function () {

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ---- Orders page: basic form check + success message ---- */
  var orderForm = document.getElementById("orderForm");
  var formSuccess = document.getElementById("formSuccess");

  if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var fullNameField = document.getElementById("fullName");
      var name = fullNameField && fullNameField.value.trim() ? fullNameField.value.trim() : "there";
      formSuccess.textContent = "Thank you for ordering " + name;
      formSuccess.classList.add("is-visible");
      orderForm.reset();
      formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
});
