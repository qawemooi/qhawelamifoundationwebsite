const hero = document.querySelector(".hero");

const images = [
    "Images/backclassspeakls.jpg",
    "Images/inbetweenls.jpg",
    "Images/qawelsspeak.jpg",
    "Images/remospeakls.jpg"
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