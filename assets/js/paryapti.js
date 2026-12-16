const parStage = document.querySelector(".stage");
const parNext = document.getElementById("parNext");
const parPrev = document.getElementById("parPrev");
const history = [];

function setParState(state, screen) {
    const nextScreen = screen || "points";
    parStage.setAttribute("data-state", state);
    parStage.setAttribute("data-screen", nextScreen);
    resetSlidersExcept(state, nextScreen);
    syncArrows();
}

/* leaving a slider always rewinds it, so it reopens on its first point */
function resetSlidersExcept(state, screen) {
    if (state !== "slides" || screen !== "points") {
        parSwiper.slideTo(0, 0);
    }
    if (state !== "slides" || screen !== "ch") {
        chSwiper.slideTo(0, 0);
    }
    if (state !== "slides" || screen !== "pjt") {
        setPj(0);
    }
}

function goTo(state, screen) {
    const previousState = parStage.getAttribute("data-state");
    history.push([previousState, parStage.getAttribute("data-screen")]);
    if (state === "slides" && previousState !== "slides") {
        parStage.classList.add("from-zoom");
        setTimeout(function () {
            parStage.classList.remove("from-zoom");
        }, 2600);
    }
    setParState(state, screen);
}

function goBack() {
    clearTimeout(pjTimer);
    const previous = history.pop();
    if (previous) {
        setParState(previous[0], previous[1]);
    }
}

const parSwiper = new Swiper(".p-swiper", {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,
});

const chSwiper = new Swiper(".p-swiper-ch", {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,
});

let pjIndex = 0;
let pjTimer = null;
const PJ_LAST = 2;
const PJ_AUTO_MS = 3600;

function setPj(index) {
    pjIndex = Math.max(0, Math.min(PJ_LAST, index));
    document.querySelectorAll(".p-pj-panel").forEach(function (panel, i) {
        panel.style.transform = "translateX(" + (i - pjIndex) * 100 + "%)";
    });
    syncArrows();
    document.dispatchEvent(new CustomEvent("par-pj-change"));
}

function activeSwiper() {
    return parStage.getAttribute("data-screen") === "ch" ? chSwiper : parSwiper;
}

function syncArrows() {
    if (parStage.getAttribute("data-screen") === "pjt") {
        parPrev.classList.toggle("is-disabled", pjIndex === 0);
        parNext.classList.toggle("is-disabled", pjIndex === PJ_LAST);
        return;
    }
    const swiper = activeSwiper();
    parPrev.classList.toggle("is-disabled", swiper.isBeginning);
    parNext.classList.toggle("is-disabled", swiper.isEnd);
}

parSwiper.on("slideChange", syncArrows);
chSwiper.on("slideChange", syncArrows);
setPj(0);

parNext.addEventListener("click", function () {
    if (parStage.getAttribute("data-screen") === "pjt") {
        setPj(pjIndex + 1);
    } else {
        activeSwiper().slideNext();
    }
});

parPrev.addEventListener("click", function () {
    if (parStage.getAttribute("data-screen") === "pjt") {
        setPj(pjIndex - 1);
    } else {
        activeSwiper().slidePrev();
    }
});

document.getElementById("parBack").addEventListener("click", goBack);

document.querySelectorAll(".p-fl-closed").forEach(function (part) {
    part.addEventListener("click", function () {
        if (parStage.getAttribute("data-state") === "intro") {
            goTo("menu");
        }
    });
});

document.querySelectorAll(".p-fl-closed-stem, .p-fl-child, .p-fl-closed-f1, .p-fl-closed-f2").forEach(function (part) {
    part.addEventListener("click", function () {
        const state = parStage.getAttribute("data-state");
        if (state === "types") {
            goTo("table");
        }
    });
});

const MENU_TARGETS = {
    "p-pill-1": function () { chSwiper.slideTo(0, 0); goTo("slides", "ch"); },
    "p-pill-2": function () {
        setPj(0);
        goTo("slides", "pj");
        clearTimeout(pjTimer);
        pjTimer = setTimeout(function () {
            if (parStage.getAttribute("data-screen") === "pj") {
                setParState("slides", "pjt");
            }
        }, PJ_AUTO_MS);
    },
    "p-pill-3": function () { goTo("types"); },
    "p-pill-4": function () { goTo("slides", "pa"); },
};

document.querySelectorAll(".p-pill").forEach(function (pill) {
    pill.addEventListener("click", function (event) {
        event.preventDefault();
        Object.keys(MENU_TARGETS).forEach(function (cls) {
            if (pill.classList.contains(cls)) {
                MENU_TARGETS[cls]();
            }
        });
    });
});


document.querySelectorAll(".p-pa-pill").forEach(function (pill) {
    pill.addEventListener("click", function (event) {
        event.preventDefault();
        goTo("slides", pill.getAttribute("data-screen"));
    });
});

document.querySelectorAll(".p-type").forEach(function (item) {
    item.addEventListener("click", function (event) {
        event.preventDefault();
        parSwiper.slideTo(Number(item.getAttribute("data-slide")), 0);
        goTo("slides", "points");
    });
});

// open a state straight away: paryapti.html#menu, #types, #slides-ch, #table (no animation)
const startHash = window.location.hash.replace("#", "");
if (startHash) {
    const hashParts = startHash.split("-");
    parStage.classList.add("no-transition");
    setParState(hashParts[0], hashParts[1] || "points");
    void parStage.offsetWidth;
    setTimeout(function () {
        parStage.classList.remove("no-transition");
    }, 80);
}


// the Paryapta / Aparyapta videos play only while their screen is open
const paVideos = [
    { screen: "pa1", video: document.querySelector(".p-photo-1 video") },
    { screen: "pa2", video: document.querySelector(".p-photo-2 video") },
];

function syncPaVideos() {
    const onSlides = parStage.getAttribute("data-state") === "slides";
    const screen = parStage.getAttribute("data-screen");
    paVideos.forEach(function (item) {
        if (onSlides && screen === item.screen) {
            item.video.preload = "auto";
            const playing = item.video.play();
            if (playing && playing.catch) {
                playing.catch(function () {});
            }
        } else {
            item.video.pause();
        }
    });
}

new MutationObserver(syncPaVideos).observe(parStage, { attributes: true, attributeFilter: ["data-state", "data-screen"] });
syncPaVideos();


// Characteristics screen: the picture and the text follow the active slide; only that picture plays
const chMedia = document.querySelectorAll(".p-ch-media");
const chCaptions = document.querySelectorAll(".p-caption-ch");

function syncChMedia() {
    const onCh = parStage.getAttribute("data-state") === "slides" && parStage.getAttribute("data-screen") === "ch";
    chCaptions.forEach(function (caption, index) {
        caption.classList.toggle("is-active", index === chSwiper.activeIndex);
    });
    chMedia.forEach(function (media, index) {
        const active = onCh && index === chSwiper.activeIndex;
        if (media.tagName === "IMG") {
            // GIF: loaded when its slide opens, dropped afterwards so it restarts from the first frame
            if (active) {
                if (media.getAttribute("src") !== media.getAttribute("data-src")) {
                    media.setAttribute("src", media.getAttribute("data-src"));
                }
            } else {
                media.removeAttribute("src");
            }
        } else if (active) {
            media.preload = "auto";
            const playing = media.play();
            if (playing && playing.catch) {
                playing.catch(function () {});
            }
        } else {
            media.pause();
        }
    });
}

chSwiper.on("slideChange", syncChMedia);
new MutationObserver(syncChMedia).observe(parStage, { attributes: true, attributeFilter: ["data-state", "data-screen"] });
syncChMedia();


// Types of Paryapti screen: the picture and the text follow the active slide; only that video plays
const ptMedia = document.querySelectorAll(".p-pt-media");
const ptCaptions = document.querySelectorAll(".p-caption-pt");

function syncPtMedia() {
    const onPoints = parStage.getAttribute("data-state") === "slides" && parStage.getAttribute("data-screen") === "points";
    ptCaptions.forEach(function (caption, index) {
        caption.classList.toggle("is-active", index === parSwiper.activeIndex);
    });
    ptMedia.forEach(function (media, index) {
        if (onPoints && index === parSwiper.activeIndex) {
            media.preload = "auto";
            const playing = media.play();
            if (playing && playing.catch) {
                playing.catch(function () {});
            }
        } else {
            media.pause();
        }
    });
}

parSwiper.on("slideChange", syncPtMedia);
new MutationObserver(syncPtMedia).observe(parStage, { attributes: true, attributeFilter: ["data-state", "data-screen"] });
syncPtMedia();


// next-topic pills: Characteristics -> Paryapti and Jeev -> 6 Types of Paryapti -> Paryapta and Aparyapta -> Types of Jeev.
// Like the Next pills on Praan they follow the original navigation: the page is put back on the menu
// (without animating) and then moves forward exactly as the menu pill would, so Back returns to the menu.
const nextPj = document.getElementById("nextPj");
const nextTypes = document.getElementById("nextTypes");
const nextPa = document.getElementById("nextPa");
const nextApa = document.getElementById("nextApa");
const nextJeevTypes = document.getElementById("nextJeevTypes");

function viaMenu(then) {
    parStage.classList.add("no-transition");
    history.length = 0;
    history.push(["intro", "points"]);
    setParState("menu", "points");
    void parStage.offsetWidth;
    parStage.classList.remove("no-transition");
    void parStage.offsetWidth;
    then();
}

function syncNextPills() {
    const state = parStage.getAttribute("data-state");
    const screen = parStage.getAttribute("data-screen");
    const onSlides = state === "slides";
    nextPj.classList.toggle("is-visible", onSlides && screen === "ch" && chSwiper.isEnd);
    nextTypes.classList.toggle("is-visible", onSlides && screen === "pjt" && pjIndex === PJ_LAST);
    nextPa.classList.toggle("is-visible", onSlides && screen === "points" && parSwiper.isEnd);
    nextApa.classList.toggle("is-visible", onSlides && screen === "pa1");
    nextJeevTypes.classList.toggle("is-visible", onSlides && screen === "pa2");
}

nextPj.addEventListener("click", function (event) {
    event.preventDefault();
    viaMenu(MENU_TARGETS["p-pill-2"]);
});

nextTypes.addEventListener("click", function (event) {
    event.preventDefault();
    viaMenu(MENU_TARGETS["p-pill-3"]);
});

nextPa.addEventListener("click", function (event) {
    event.preventDefault();
    viaMenu(MENU_TARGETS["p-pill-4"]);
});

parSwiper.on("slideChange", syncNextPills);
chSwiper.on("slideChange", syncNextPills);
document.addEventListener("par-pj-change", syncNextPills);
new MutationObserver(syncNextPills).observe(parStage, { attributes: true, attributeFilter: ["data-state", "data-screen"] });
syncNextPills();

nextApa.addEventListener("click", function (event) {
    event.preventDefault();
    goTo("slides", "pa2");
});
