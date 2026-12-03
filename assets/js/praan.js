const praanStage = document.querySelector(".stage");
const slideCaptions = document.querySelectorAll(".caption-slide");
const charsCaptions = document.querySelectorAll(".caption-chars");
const charsNext = document.getElementById("charsNext");
const charsPrev = document.getElementById("charsPrev");
const BHAAV_FIRST_SLIDE = 10;
const TOPIC_RANGE = { dravya: [0, BHAAV_FIRST_SLIDE - 1], bhaav: [BHAAV_FIRST_SLIDE, 13] };
const slideNextBtn = document.querySelector(".arrow-next");
const slidePrevBtn = document.querySelector(".arrow-prev");
let slideTopic = "dravya";
const INTRO_MS = 2400;
const TABLE_DELAY_MS = 1800;
let tableTimer = null;

const stateHistory = [];

const TITLE_BY_STATE = { slides: "slides", chars: "chars", jeev: "jeev", table: "jeev" };

function setPraanState(state) {
    praanStage.setAttribute("data-state", state);
    if (TITLE_BY_STATE[state]) {
        praanStage.setAttribute("data-title", TITLE_BY_STATE[state]);
    }
}

function goTo(state) {
    stateHistory.push(praanStage.getAttribute("data-state"));
    setPraanState(state);
}

function goBack() {
    clearTimeout(tableTimer);
    const previous = stateHistory.pop();
    if (previous) {
        setPraanState(previous);
    }
}

function syncSlideText(swiper) {
    slideCaptions.forEach(function (caption, index) {
        caption.classList.toggle("is-active", index === swiper.activeIndex);
    });
    praanStage.classList.toggle("is-bhaav", slideTopic === "bhaav");
    limitToTopic(swiper);
}

// Dravya and Bhaav Praan are two separate sliders: sliding never crosses from one into the other
function limitToTopic(swiper) {
    const range = TOPIC_RANGE[slideTopic];
    swiper.allowSlideNext = swiper.activeIndex < range[1];
    swiper.allowSlidePrev = swiper.activeIndex > range[0];
    slideNextBtn.classList.toggle("is-topic-end", swiper.activeIndex >= range[1]);
    slidePrevBtn.classList.toggle("is-topic-start", swiper.activeIndex <= range[0]);
}

function syncCharsText(swiper) {
    charsCaptions.forEach(function (caption, index) {
        caption.classList.toggle("is-active", index === swiper.activeIndex);
    });
    charsNext.classList.toggle("is-disabled", swiper.isEnd);
}

const photoSwiper = new Swiper(".photo-swiper", {
    slidesPerView: 1,
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 700,
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    resistance: true,
    resistanceRatio: 0.85,
    navigation: {
        nextEl: ".arrow-next",
        prevEl: ".arrow-prev",
    },
    on: {
        init: syncSlideText,
        slideChange: syncSlideText,
    },
});

const charsSwiper = new Swiper(".chars-swiper", {
    slidesPerView: 1,
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 700,
    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,
    on: {
        init: syncCharsText,
        slideChange: syncCharsText,
    },
});

charsNext.addEventListener("click", function () {
    charsSwiper.slideNext();
});

charsPrev.addEventListener("click", function () {
    if (charsSwiper.isBeginning) {
        goBack();
    } else {
        charsSwiper.slidePrev();
    }
});

function openSlides(slideIndex) {
    slideTopic = slideIndex >= BHAAV_FIRST_SLIDE ? "bhaav" : "dravya";
    photoSwiper.allowSlideNext = true;
    photoSwiper.allowSlidePrev = true;
    photoSwiper.slideTo(slideIndex, 0);
    syncSlideText(photoSwiper);
    goTo("slides");
}

setTimeout(function () {
    if (praanStage.getAttribute("data-state") === "intro") {
        setPraanState("types");
    }
}, INTRO_MS);

document.getElementById("chevronBtn").addEventListener("click", function () {
    goTo("menu");
});

document.querySelectorAll(".pill").forEach(function (pill) {
    pill.addEventListener("click", function (event) {
        event.preventDefault();
        openSlides(Number(pill.getAttribute("data-target-slide")));
    });
});

document.getElementById("praanBack").addEventListener("click", goBack);

document.getElementById("menuChars").addEventListener("click", function (event) {
    event.preventDefault();
    charsSwiper.slideTo(0, 0);
    goTo("chars");
});

document.getElementById("menuJeev").addEventListener("click", function (event) {
    event.preventDefault();
    goTo("jeev");
    clearTimeout(tableTimer);
    tableTimer = setTimeout(function () {
        if (praanStage.getAttribute("data-state") === "jeev") {
            setPraanState("table");
        }
    }, TABLE_DELAY_MS);
});


// only the video on screen plays; the others stay paused so 14 videos never run at once
const slideVideos = document.querySelectorAll(".photo-video");

function syncVideos(finished) {
    const onSlides = praanStage.getAttribute("data-state") === "slides";
    slideVideos.forEach(function (video, index) {
        if (onSlides && index === photoSwiper.activeIndex) {
            video.preload = "auto";
            const playing = video.play();
            if (playing && playing.catch) {
                playing.catch(function () {});
            }
        } else if (finished === true || !onSlides) {
            video.pause();
        }
    });
}

photoSwiper.on("slideChange", function () {
    syncVideos(false);
});
// the video that is fading out keeps playing until the crossfade is over
photoSwiper.on("transitionEnd", function () {
    syncVideos(true);
});
new MutationObserver(function () {
    syncVideos(true);
}).observe(praanStage, { attributes: true, attributeFilter: ["data-state"] });
syncVideos(true);


// Characteristics videos: same rule, only the one on screen plays
const charsVideos = document.querySelectorAll(".chars-video");

function syncCharsVideos(finished) {
    const onChars = praanStage.getAttribute("data-state") === "chars";
    charsVideos.forEach(function (video, index) {
        if (onChars && index === charsSwiper.activeIndex) {
            video.preload = "auto";
            const playing = video.play();
            if (playing && playing.catch) {
                playing.catch(function () {});
            }
        } else if (finished === true || !onChars) {
            video.pause();
        }
    });
}

charsSwiper.on("slideChange", function () {
    syncCharsVideos(false);
});
charsSwiper.on("transitionEnd", function () {
    syncCharsVideos(true);
});
new MutationObserver(function () {
    syncCharsVideos(true);
}).observe(praanStage, { attributes: true, attributeFilter: ["data-state"] });
syncCharsVideos(true);
