const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");

let score = 0;
let currentHole;

function randomHole() {
    holes.forEach(hole => hole.classList.remove("mole"));
    let index = Math.floor(Math.random() * 9);
    currentHole = holes[index];
    currentHole.classList.add("mole");
}

holes.forEach(hole => {
    hole.addEventListener("click", () => {
        if (hole === currentHole) {
            score++;
            scoreDisplay.textContent = score;
            hole.classList.remove("mole");
        }
    });
});

setInterval(randomHole, 800);