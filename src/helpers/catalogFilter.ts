document.addEventListener("astro:page-load", () => {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.btn-cat');
  const cars = document.querySelectorAll<HTMLDivElement>('.auto');
  let activeFilter: string | null = null;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter ?? '';

      if (activeFilter === filter) {
        activeFilter = null;
        buttons.forEach(b => b.classList.remove('ring-2', 'ring-gray-500', 'bg-gray-300'));
        cars.forEach(car => car.classList.remove('hidden'));
        return;
      }

      activeFilter = filter;

      buttons.forEach(b => b.classList.remove('ring-2', 'ring-gray-500', 'bg-gray-300'));
      btn.classList.add('ring-2', 'ring-gray-500', 'bg-gray-300');

      cars.forEach(car => {
        const category = car.dataset.category ?? '';
        if (category === filter) car.classList.remove('hidden');
        else car.classList.add('hidden');
      });
    });
  });
});