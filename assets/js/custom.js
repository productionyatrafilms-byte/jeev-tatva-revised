
// language change js
let currentLang = sessionStorage.getItem("lang");
if (!currentLang) {
    val("English");
} else {
    val(currentLang);
}

function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    let English = document.getElementById("en");
    let Hindi = document.getElementById("hi");
    let Gujrati = document.getElementById("gu");

    if (selectedLang === "English") {

        document.getElementById("body");
        $(".english").show();
        $(".hindi, .gujrati").hide();

        English.checked = true;
        Hindi.checked = false;
        Gujrati.checked = false;
    }

    if (selectedLang === "Hindi") {
        document.getElementById("body");
        $(".hindi").show();
        $(".english, .gujrati").hide();
        English.checked = false;
        Hindi.checked = true;
        Gujrati.checked = false;
    }

    if (selectedLang === "Gujrati") {
        document.getElementById("body");
        $(".gujrati").show();
        $(".english, .hindi").hide();
        English.checked = false;
        Hindi.checked = false;
        Gujrati.checked = true;
    }
}

// ---------------------------------------------------------------------------
// Sounds (same set and wiring as the Who Should Be Your Friend project)
//   pop.mp3     home / back buttons and other buttons
//   topic.mp3   topics (side tabs, bubbles, rocks, pills)
//   swiper.mp3  navigation arrows
//   Eng / Hin / Guj .mpeg  language toggle        pranam.mp3  Pranam page (pranam.js)
// ---------------------------------------------------------------------------

function playSound(audio) {
    try {
        audio.currentTime = 0;
        var attempt = audio.play();
        if (attempt !== undefined) {
            attempt.catch(function () { });
        }
    } catch (error) { }
}

// Leaving the page on the click would cut the sound off, so navigation waits a moment.
function playSoundThenNavigate(audio, href, delayMs) {
    playSound(audio);
    setTimeout(function () {
        window.location.href = href;
    }, delayMs || 150);
}

var popAudio = new Audio("./assets/audio/pop.mp3");
var topicAudio = new Audio("./assets/audio/topic.mp3");
var swiperAudio = new Audio("./assets/audio/swiper.mp3");
var transitionAudio = new Audio("./assets/audio/transition.mp3");
var langAudio = {
    English: new Audio("./assets/audio/Eng.mpeg"),
    Hindi: new Audio("./assets/audio/Hin.mpeg"),
    Gujrati: new Audio("./assets/audio/Guj.mpeg")
};

document.querySelectorAll('#language input[type="radio"]').forEach(function (input) {
    input.addEventListener("click", function () {
        playSound(langAudio[input.value]);
    });
});

var SOUND_HOME_BACK = ".home-btn, .t-home, .home-pill, .pranam-back, #backBtn, #praanBack, #parBack, #tBack, #tTblBack";
var SOUND_TOPIC = ".side-tab, .shortcut, .t-rock, .p-type, .p-pill, .pill, .menu-pill, .next-pill, .p-pa-pill";
var SOUND_NAV = ".arrow-prev, .arrow-next, #charsPrev, #charsNext, #parPrev, #parNext, #tPrev, #tNext";
var SOUND_BUTTON = ".t-tbl-btn, .t-arrow-btn, #chevronBtn";
var SOUND_START = "#startBtn";

document.addEventListener("click", function (event) {
    var target = event.target;
    if (!target.closest) { return; }

    var audio = null;
    var delay = 150;
    var element = target.closest(SOUND_HOME_BACK);
    if (element) {
        audio = popAudio;
    } else if ((element = target.closest(SOUND_TOPIC))) {
        audio = topicAudio;
        delay = 700;
    } else if ((element = target.closest(SOUND_NAV))) {
        if (element.classList.contains("is-disabled")) { return; }
        audio = swiperAudio;
    } else if ((element = target.closest(SOUND_START))) {
        audio = transitionAudio;
    } else if ((element = target.closest(SOUND_BUTTON))) {
        audio = popAudio;
    }
    if (!audio) { return; }

    var href = element.tagName === "A" ? element.getAttribute("href") : null;
    var leaves = href && href.charAt(0) !== "#" && !element.classList.contains("is-active") &&
        !(event.ctrlKey || event.metaKey || event.shiftKey);
    if (leaves) {
        event.preventDefault();
        playSoundThenNavigate(audio, href, delay);
    } else {
        playSound(audio);
        if (href && element.classList.contains("is-active") && href.charAt(0) !== "#") {
            event.preventDefault();
        }
    }
}, true);
