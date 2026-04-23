document.addEventListener("DOMContentLoaded", () => {
  const hero = document.getElementById("hero-slder");
  const images = JSON.parse(hero.getAttribute("data-imges"));
  const mobileMenu = document.getElementById("mobile-menu");
  const openBtn = document.getElementById("open-menu");
  const closeBtn = document.getElementById("close-menu");
  let currentIndex = 0;
  function changeBackground() {
    hero.style.backgroundImage = `url('${images[currentIndex]}')`;
    currentIndex = (currentIndex + 1) % images.length;
  }
  setInterval(changeBackground, 3000);
  changeBackground();
  openBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active");
  });
  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
  const links = document.querySelectorAll(".mobile-links a");
  links.forEach((links) => {
    links.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });
});
