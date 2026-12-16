const stage = document.querySelector(".stage");
const OVERLAY_DELAY = 600;
const videos = document.querySelectorAll(".visual-video");

const textSwiper = new Swiper(".text-swiper", {
    slidesPerView: 1,
    speed: 600,
    allowTouchMove: false,
    controller: {},
});

const visualSwiper = new Swiper(".visual-swiper", {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    resistance: true,
    resistanceRatio: 0.85,
    controller: {},
    navigation: {
        nextEl: ".arrow-next",
        prevEl: ".arrow-prev",
    },
    on: {
        slideChange: function () {
            playActiveVideo();
        },
    },
});

visualSwiper.controller.control = textSwiper;

/* only the active slide's video preloads and plays; the rest stay preload none */
function playActiveVideo() {
    videos.forEach(function (video, index) {
        if (index === visualSwiper.activeIndex) {
            video.preload = "auto";
            if (stage.classList.contains("is-ready")) {
                const attempt = video.play();
                if (attempt !== undefined) {
                    attempt.catch(function () { });
                }
            }
        } else {
            video.pause();
            video.currentTime = 0;
            video.preload = "none";
        }
    });
}

/* the sun is simply there; a moment later the overlay fades in over it */
function showOverlay() {
    if (stage.classList.contains("is-ready")) {
        return;
    }
    stage.classList.add("is-ready");
    playActiveVideo();
}

setTimeout(showOverlay, OVERLAY_DELAY);

videos[0].preload = "auto";
