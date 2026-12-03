const pointsSwiper = new Swiper(".points-swiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    speed: 600,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    resistance: true,
    resistanceRatio: 0.85,
    navigation: {
        nextEl: ".arrow-next",
        prevEl: ".arrow-prev",
    },
});
