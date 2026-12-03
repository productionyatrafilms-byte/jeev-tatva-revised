const stage = document.querySelector(".stage");
const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");
const ZOOM_OUT_MS = 2200;
let advanceTimer = null;

function setState(state) {
    stage.setAttribute("data-state", state);
}

startBtn.addEventListener("click", function () {
    setState("landing");
    clearTimeout(advanceTimer);
    advanceTimer = setTimeout(function () {
        setState("home");
    }, ZOOM_OUT_MS);
});

backBtn.addEventListener("click", function () {
    clearTimeout(advanceTimer);
    setState("start");
});

const BUBBLE_PAGES = {
    ".bubble-characteristics": "characteristics.html",
    ".bubble-praan": "praan.html",
    ".bubble-paryapti": "paryapti.html",
    ".bubble-types": "types.html",
};

Object.keys(BUBBLE_PAGES).forEach(function (selector) {
    document.querySelector(selector).addEventListener("click", function () {
        if (stage.getAttribute("data-state") === "home") {
            playSoundThenNavigate(topicAudio, BUBBLE_PAGES[selector], 700);
        }
    });
});

if (window.location.hash === "#home") {
    stage.classList.add("no-transition");
    setState("home");
    void stage.offsetWidth;
    stage.classList.remove("no-transition");
}
