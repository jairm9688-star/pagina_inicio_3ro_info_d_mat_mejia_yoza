document.addEventListener('DOMContentLoaded', () => {
    console.log("Navegación de activa y funcionando correctamente.");

    // ==========================================
    // LÓGICA DE LA PANTALLA DE CARGA (1 SEGUNDO)
    // ==========================================
    const preloader = document.getElementById('preloader');
    
    if (preloader) {
        // setTimeout retrasa una acción. 1000 = 1 segundo.
        setTimeout(() => {
            preloader.classList.add('fade-out'); // Añade la clase que lo desvanece
        }, 1000); 
    }

    // ==========================================
    // LÓGICA DEL CARRUSEL DE PERFUMES
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            if (index >= slides.length) currentSlide = 0;
            if (index < 0) currentSlide = slides.length - 1;
            slides[currentSlide].classList.add('active');
        }

        nextBtn.addEventListener('click', () => {
            currentSlide++;
            showSlide(currentSlide);
        });

        prevBtn.addEventListener('click', () => {
            currentSlide--;
            showSlide(currentSlide);
        });
    }
    // ==========================================
    // LÓGICA DE VIDEOS INTERACTIVOS (ESTILO PORSCHE)
    // ==========================================
    const videoCards = document.querySelectorAll('.video-card');

    videoCards.forEach(card => {
        const video = card.querySelector('video');

        // Cuando el ratón entra (o se toca en el celular)
        card.addEventListener('mouseenter', () => {
            
            // 1. Pausar TODOS los demás videos y quitarles el estado "activo"
            videoCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.classList.remove('active-card');
                    otherCard.querySelector('video').pause();
                }
            });

            // 2. Reproducir el video actual y moverlo
            card.classList.add('active-card');
            video.play();
        });
        
        // Opcional: Pausar si sacas el ratón por completo de la zona
        card.addEventListener('mouseleave', () => {
            video.pause();
            card.classList.remove('active-card');
        });
    });
});