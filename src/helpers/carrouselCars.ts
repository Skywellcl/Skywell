export function initCarousel() {
  function start() {
    const carousel = document.getElementById("carousel") as HTMLDivElement | null;
    const prevBtn = document.getElementById("prevBtn") as HTMLButtonElement | null;
    const nextBtn = document.getElementById("nextBtn") as HTMLButtonElement | null;

    if (!carousel || !prevBtn || !nextBtn) return;

    const total = carousel.children.length;
    let index = 0;

    function updateSlide() {
      carousel!.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
      index = (index + 1) % total;
      updateSlide();
    });

    prevBtn.addEventListener("click", () => {
      index = (index - 1 + total) % total;
      updateSlide();
    });
  }

  // EJECUTAR CUANDO ASTRO CARGA LA PÁGINA
  document.addEventListener("astro:page-load", start);

  // Y TAMBIÉN EN LA PRIMER CARGA
  document.addEventListener("DOMContentLoaded", start);
}