document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".burger");
  const luk = document.querySelector(".luk");
  const menu = document.querySelector(".menu");
  const links = document.querySelectorAll(".menu a");

  function aabenMenu() {
    menu.classList.add("aaben");
    burger.setAttribute("aria-expanded", true);
    document.body.style.overflow = "hidden"; // siden kan ikke scrolle bag menuen
  }

  function lukMenu() {
    menu.classList.remove("aaben");
    burger.setAttribute("aria-expanded", false);
    document.body.style.overflow = "";
  }

  burger.addEventListener("click", aabenMenu);
  luk.addEventListener("click", lukMenu);

  links.forEach(function (link) {
    link.addEventListener("click", lukMenu);
  });
});
