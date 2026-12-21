function startJourney() {
    alert("Welcome to our little universe, Princess Dickson! ❤️");

    document.querySelector(".welcome").innerHTML = `
        <h1>Our Story ❤️</h1>
        <p>Every beautiful story has a beginning...</p>
        <p>And ours is my favourite.</p>
    `;
}

function showSurprise() {
    document.getElementById("surprise-text").innerHTML =
        "HAPPY VALENTINE'S DAY, Christabel! ❤️💕 YOU ARE MY MOST FAVOURITE PERSON IN THIS WORLD! 💗";

    // Create confetti
    for (let i = 0; i < 100; i++) {
        createConfetti();
    }
}

function createConfetti() {
    const confetti = document.createElement("div");

    confetti.classList.add("confetti");
    confetti.innerHTML = ["❤️", "💕", "💗", "✨", "💖"][
        Math.floor(Math.random() * 5)
    ];

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDuration =
        (Math.random() * 3 + 2) + "s";

    document.body.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 4 + 5) + "s";
    heart.style.fontSize = (Math.random() * 15 + 15) + "px";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 500);
// MUSIC PLAYER

function toggleMusic() {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-button");

    if (music.paused) {
        music.play();
        button.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        button.innerHTML = "🎵 Play Music";
    }
}
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function () {
        loader.style.display = "none";
    }, 1000);
});
window.addEventListener("scroll", function () {
    const topButton = document.getElementById("top-button");

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}