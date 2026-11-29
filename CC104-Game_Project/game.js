const baseCards = ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F"];
const totalPairs = baseCards.length / 2;

let deck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let attempts = 0;
let matchedPairs = 0;

const gameBoard = document.getElementById("game-board");
const attemptsDisplay = document.getElementById("attempts-count");
const matchesDisplay = document.getElementById("matches-count");
const restartBtn = document.getElementById("restart-btn");
const victoryMessage = document.getElementById("victory-message");
const victoryDetails = document.getElementById("victory-details");

function shuffleDeck (array) {
    for (let i = array.length - 1; i > 0; i--){
        const randomIndex = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[randomIndex];
        array[randomIndex] = temp;
    }
    return array;
}

function updateStats() {
    attemptsDisplay.textContent = attempts;
    matchesDisplay.textContent = '${matchedPairs} / ${totalPairs}';
}

function initGaame() {
    firstCaard = null;
    secondCard = null;
    lockBoard = false;
    attempts = 0;
    matchedPairs = 0;

    updateStats();
    victoryMessage.classList.add("hidden");
    gameBoard.innerHTML = "";

    deck = shuffleDeck(
