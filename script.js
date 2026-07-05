const hero = document.querySelector(".hero");

const images = [
    "images/backclassspeakls.jpg",
    "images/inbetweenls.jpg",
    "images/qawelsspeak.jpg",
    "images/remospeakls.jpg"
];

let currentImage = 0;

function changeBackground() {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    hero.style.backgroundImage =
        `url('${images[currentImage]}')`;

    hero.style.opacity = "1";
}

setInterval(changeBackground, 5000);