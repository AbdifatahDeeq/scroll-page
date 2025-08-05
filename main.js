document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
const toggleButton = document.querySelector(".toggle-button");
const navbar = document.querySelector(".navbar");

toggleButton.addEventListener("click", () => {
  navbar.classList.toggle("active");
});
