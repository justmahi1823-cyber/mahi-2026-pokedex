
// OPEN THE POKEDEX
function openPokedex() {
    const intro = document.getElementById("intro");
    const main = document.getElementById("main");

    intro.style.display = "none";
    main.classList.remove("hidden");

    const music = document.getElementById("bgMusic");
    music.volume = 0.35;

    music.play().catch(error => {
        console.log("Music could not start:", error);
    });

    window.scrollTo(0, 0);
}
// MINI GAME: CATCH THE STARS
let score = 0;

function catchStar() {
    score++;

    document.getElementById("score").innerText =
        "Score: " + score + " ⭐";

    let progress = Math.min(score / 10 * 100, 100);

    document.getElementById("progress-fill").style.width =
        progress + "%";

    document.getElementById("progress-text").innerText =
        Math.min(score, 10) + " / 10 stars collected";

    if (score >= 10) {
        document.getElementById("achievement-status").innerText =
            "UNLOCKED 🏆";
    }

    if (score === 5) {
        alert("WOW! You're halfway there! 🌟");
    }

    if (score === 10) {
        alert("SECRET ACHIEVEMENT UNLOCKED: STAR COLLECTOR! 🏆");
    }
}
