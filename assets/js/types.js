const tStage = document.querySelector(".stage");
const tNext = document.getElementById("tNext");
const tPrev = document.getElementById("tPrev");
const tHistory = [];
const ZOOM_MS = 1700;
let zoomTimer = null;

const SWIPER_OPTIONS = {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,
};

const tCaps = {
    sansari: new Swiper(".t-capsw-sansari", { slidesPerView: 1, speed: 600, allowTouchMove: false }),
    sukshma: new Swiper(".t-capsw-sukshma", { slidesPerView: 1, speed: 600, allowTouchMove: false }),
    panch: new Swiper(".t-capsw-panch", { slidesPerView: 1, speed: 600, allowTouchMove: false }),
};

const tSwipers = {
    sansari: new Swiper(".t-sw-sansari", SWIPER_OPTIONS),
    sukshma: new Swiper(".t-sw-sukshma", SWIPER_OPTIONS),
    panch: new Swiper(".t-sw-panch", SWIPER_OPTIONS),
};

function currentScreen() {
    return tStage.getAttribute("data-screen");
}

function syncCaptions() {
    Object.keys(tCaps).forEach(function (key) {
        tCaps[key].slideTo(tSwipers[key].activeIndex, 0);
    });
    return;
    ["sansari", "panch"].forEach(function (key) {
        const index = tSwipers[key].activeIndex;
        document.querySelectorAll(".t-cap-" + key).forEach(function (cap, i) {
            cap.classList.toggle("is-on", i === index);
        });
    });
}

function syncArrows() {
    const swiper = tSwipers[currentScreen()];
    syncNextPills();
    if (!swiper) {
        return;
    }
    tPrev.classList.toggle("is-disabled", swiper.isBeginning);
    tNext.classList.toggle("is-disabled", swiper.isEnd);
}

// next-topic pills on the last slide: Sansari -> Sukshma -> Sangni and Asangni -> Paryapta and Aparyapta
const tNextPills = {
    sansari: document.getElementById("tNextSukshma"),
    sukshma: document.getElementById("tNextPanch"),
    panch: document.getElementById("tNextPa"),
};
const tNextTargets = { sansari: "sukshma", sukshma: "panch", panch: "pa" };

function syncNextPills() {
    const screen = currentScreen();
    const inner = tStage.getAttribute("data-state") === "inner";
    Object.keys(tNextPills).forEach(function (key) {
        tNextPills[key].classList.toggle("is-visible", inner && screen === key && tSwipers[key].isEnd);
    });
}

Object.keys(tNextPills).forEach(function (key) {
    tNextPills[key].addEventListener("click", function (event) {
        event.preventDefault();
        // straight to the next topic (no zoom replay); Back still returns to the landing screen
        tHistory.length = 0;
        tHistory.push("none");
        setTypes("inner", tNextTargets[key]);
    });
});

Object.keys(tCaps).forEach(function (key) {
    tSwipers[key].controller.control = tCaps[key];
});

Object.keys(tSwipers).forEach(function (key) {
    tSwipers[key].on("slideChange", function () {
        syncCaptions();
        syncArrows();
    });
    tSwipers[key].on("update", syncArrows);
    tSwipers[key].on("resize", syncArrows);
});

window.addEventListener("load", function () {
    syncCaptions();
    syncArrows();
});

function rewind() {
    Object.keys(tSwipers).forEach(function (key) {
        tSwipers[key].slideTo(0, 0);
    });
    syncCaptions();
}

function setTypes(state, screen) {
    const leaving = currentScreen();
    tStage.setAttribute("data-state", state);
    tStage.setAttribute("data-screen", screen);
    if (leaving !== screen) {
        if (leaving !== "none") {
        setTimeout(rewind, state === "landing" ? 2300 : 600);
    }
    }
    syncArrows();
}

function goTo(screen) {
    const wasLanding = tStage.getAttribute("data-state") === "landing";
    tHistory.push(tStage.getAttribute("data-state") === "landing" ? "none" : currentScreen());
    if (wasLanding) {
        tStage.classList.add("from-zoom");
        clearTimeout(zoomTimer);
        zoomTimer = setTimeout(function () {
            tStage.classList.remove("from-zoom");
        }, ZOOM_MS);
    }
    setTypes("inner", screen);
}

function goBack() {
    const previous = tHistory.pop();
    if (previous === undefined) {
        return;
    }
    tStage.classList.remove("from-zoom");
    if (previous === "none") {
        setTypes("landing", "none");
    } else {
        setTypes("inner", previous);
    }
}

tNext.addEventListener("click", function () {
    const swiper = tSwipers[currentScreen()];
    if (swiper) {
        swiper.slideNext();
    }
});

tPrev.addEventListener("click", function () {
    const swiper = tSwipers[currentScreen()];
    if (swiper) {
        swiper.slidePrev();
    }
});

document.getElementById("tBack").addEventListener("click", goBack);
document.getElementById("tTblBack").addEventListener("click", function (event) {
    event.preventDefault();
    goBack();
});

document.querySelectorAll(".t-rock").forEach(function (rock) {
    rock.addEventListener("click", function (event) {
        event.preventDefault();
        if (tStage.getAttribute("data-state") === "landing") {
            goTo(rock.getAttribute("data-screen"));
        }
    });
});

document.getElementById("tSummary").addEventListener("click", function (event) {
    event.preventDefault();
    goTo("table");
});

const startHash = window.location.hash.replace("#", "");
if (startHash) {
    tStage.classList.add("no-transition");
    const parts = startHash.split("-");
    if (parts[0] === "table" || tSwipers[parts[0]] || parts[0] === "pa") {
        setTypes("inner", parts[0]);
        tHistory.push("none");
        if (parts[1] && tSwipers[parts[0]]) {
            tSwipers[parts[0]].slideTo(Number(parts[1]), 0);
            syncCaptions();
            syncArrows();
        }
    }
    void tStage.offsetWidth;
    setTimeout(function () {
        tStage.classList.remove("no-transition");
    }, 50);
}

syncCaptions();
syncArrows();

// only the video on screen plays
const typeVideos = {
    sansari: document.querySelectorAll(".t-sw-sansari .t-video"),
    sukshma: document.querySelectorAll(".t-sw-sukshma .t-video"),
    panch: document.querySelectorAll(".t-sw-panch .t-video"),
};

function startVideo(video) {
    const delay = tStage.classList.contains("from-zoom") ? 1800 : 0;
    clearTimeout(video.startTimer);
    video.startTimer = setTimeout(function () {
        video.preload = "auto";
        const playing = video.play();
        if (playing && playing.catch) {
            playing.catch(function () {});
        }
    }, delay);
}

function syncTypeVideos(finished) {
    const inner = tStage.getAttribute("data-state") === "inner";
    const screen = currentScreen();
    Object.keys(typeVideos).forEach(function (key) {
        typeVideos[key].forEach(function (video, index) {
            if (inner && screen === key && index === tSwipers[key].activeIndex) {
                startVideo(video);
            } else if (finished === true || !inner || screen !== key) {
                clearTimeout(video.startTimer);
                video.pause();
            }
        });
    });
}

Object.keys(tSwipers).forEach(function (key) {
    tSwipers[key].on("slideChange", function () {
        syncTypeVideos(false);
    });
    tSwipers[key].on("transitionEnd", function () {
        syncTypeVideos(true);
    });
});

new MutationObserver(function () {
    syncTypeVideos(true);
}).observe(tStage, { attributes: true, attributeFilter: ["data-state", "data-screen"] });
syncTypeVideos(true);
