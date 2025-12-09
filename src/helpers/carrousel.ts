// Todo el código está encapsulado en la función initCarousel y se exporta.
export function initCarousel(): void {
    // Define la interfaz para la configuración de las clases de Tailwind
    interface TailwindClasses {
        dotActive: string;
        dotInactive: string;
    }

    // Configuración de las clases de Tailwind
    const TAILWIND_CLASSES: TailwindClasses = {
        dotActive: 'bg-gray-900',
        dotInactive: 'bg-gray-400 hover:bg-gray-600',
    };

    // Variables del DOM
    const slidesContainer = document.getElementById('slides-container') as HTMLElement | null;
    const prevButton = document.getElementById('prev-btn') as HTMLButtonElement | null;
    const nextButton = document.getElementById('next-btn') as HTMLButtonElement | null;
    const dotsContainer = document.getElementById('dots-container') as HTMLElement | null;

    if (slidesContainer && prevButton && nextButton && dotsContainer) {
        const slides = slidesContainer.querySelectorAll('.flex-shrink-0');
        const totalSlides = slides.length;
        let currentIndex = 0;
        
        // El valor CLAVE: 3 tarjetas visibles a la vez (por tu clase lg:w-1/3)
        const cardsPerView = 3; 

        const updateCarousel = (): void => {
            const cardWidthPercentage = 100 / cardsPerView;
            const offset = -currentIndex * cardWidthPercentage;
            slidesContainer.style.transform = `translateX(${offset}%)`;

            // Actualizar Dots
            const dots = dotsContainer.querySelectorAll('button');
            dots.forEach((dot, index) => {
                dot.classList.remove(TAILWIND_CLASSES.dotActive, TAILWIND_CLASSES.dotInactive);
                if (index === currentIndex) {
                    dot.classList.add(TAILWIND_CLASSES.dotActive);
                } else {
                    dot.classList.add(TAILWIND_CLASSES.dotInactive);
                }
            });

            // Actualizar Botones
            const maxIndex = totalSlides - cardsPerView;
            prevButton.disabled = currentIndex === 0;
            prevButton.style.opacity = currentIndex === 0 ? '0.5' : '1'; 
            nextButton.disabled = currentIndex >= maxIndex;
            nextButton.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
        };

        const createDots = (): void => {
            // Un dot por cada posible movimiento de un grupo de 3 tarjetas
            const numberOfDots = totalSlides - cardsPerView + 1; 

            for (let i = 0; i < numberOfDots; i++) {
                const dot = document.createElement('button');
                dot.classList.add('h-2', 'w-2', 'rounded-full', 'transition', 'duration-300');
                dot.setAttribute('aria-label', `Ir a slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateCarousel();
                });
                dotsContainer.appendChild(dot);
            }
        };

        // Inicializar los listeners
        createDots();

        nextButton.addEventListener('click', () => {
            const maxIndex = totalSlides - cardsPerView;
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateCarousel();
            }
        });

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateCarousel();
            }
        });

        // Llamada inicial
        updateCarousel();
        
    } else {
        console.error("Faltan elementos HTML necesarios para inicializar el carrusel.");
    }
}