const baseCards = ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F"];
const totalPairs = baseCards.length / 2;

let deck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let attempts = 0;
let matchedPairs = 0;