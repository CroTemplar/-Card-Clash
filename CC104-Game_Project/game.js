const difficultyDecks = {
  easy: ["A", "A", "B", "B", "C", "C", "D", "D"],
  medium: ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F"],
  expert: ["A", "A", "B", "B", "C", "C", "D", "D", "E", "E", "F", "F", "G", "G", "H", "H"]
};

let currentDifficulty = "easy";
let baseCards = difficultyDecks[currentDifficulty];
let totalPairs = baseCards.length / 2;

let deck = [];
let cardsState = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let attempts = 0;
let matchedPairs = 0;
let hintsRemaining = 2;

const gameBoard = document.getElementById("game-board");
const attemptsDisplay = document.getElementById("attempts-count");
const matchesDisplay = document.getElementById("matches-count");
const restartBtn = document.getElementById("restart-btn");
const victoryMessage = document.getElementById("victory-message");
const victoryDetails = document.getElementById("victory-details");

const difficultySelect = document.getElementById("difficulty-select");
const hintPeekBtn = document.getElementById("hint-peek-btn");
const hintPairBtn = document.getElementById("hint-pair-btn");
const hintsCountDisplay = document.getElementById("hints-count");

function shuffleDeck(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[randomIndex];
    array[randomIndex] = temp;
  }
  return array;
}

function updateStats() {
  attemptsDisplay.textContent = attempts;
  matchesDisplay.textContent = `${matchedPairs} / ${totalPairs}`;
}

function updateHintsUI() {
  hintsCountDisplay.textContent = hintsRemaining;
  const disabled = hintsRemaining <= 0;
  hintPeekBtn.disabled = disabled;
  hintPairBtn.disabled = disabled;
}

function setDifficulty(difficulty) {
  if (!difficultyDecks[difficulty]) return;
  currentDifficulty = difficulty;
  baseCards = difficultyDecks[currentDifficulty];
  totalPairs = baseCards.length / 2;
  initGame();
}

function initGame() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  attempts = 0;
  matchedPairs = 0;
  hintsRemaining = 2;
  cardsState = [];

  updateStats();
  updateHintsUI();
  victoryMessage.classList.add("hidden");
  gameBoard.innerHTML = "";

  deck = shuffleDeck([...baseCards]);

  for (let i = 0; i < deck.length; i++) {
    const cardButton = document.createElement("button");
    cardButton.type = "button";
    cardButton.classList.add("card");
    cardButton.textContent = deck[i];

    const cardObj = {
      index: i,
      value: deck[i],
      isMatched: false,
      element: cardButton
    };

    cardsState.push(cardObj);
    cardButton.addEventListener("click", () => handleCardSelection(cardObj));
    gameBoard.appendChild(cardButton);
  }
}

function handleCardSelection(selectedCard) {
  if (lockBoard) return;
  if (selectedCard.isMatched) return;
  if (selectedCard === firstCard) return;

  selectedCard.element.classList.add("revealed");

  if (!firstCard) {
    firstCard = selectedCard;
    return;
  }

  secondCard = selectedCard;
  attempts++;
  updateStats();
  lockBoard = true;

  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.value === secondCard.value;

  if (isMatch) {
    firstCard.isMatched = true;
    secondCard.isMatched = true;
    firstCard.element.classList.add("matched");
    secondCard.element.classList.add("matched");
    matchedPairs++;
    updateStats();

    resetTurn();
    checkVictory();
  } else {
    setTimeout(() => {
      firstCard.element.classList.remove("revealed");
      secondCard.element.classList.remove("revealed");
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function checkVictory() {
  if (matchedPairs === totalPairs) {
    victoryDetails.textContent = `You matched all ${totalPairs} pairs (${currentDifficulty}) in ${attempts} attempts!`;
    victoryMessage.classList.remove("hidden");
  }
}

function usePeekHint() {
  if (lockBoard || hintsRemaining <= 0) return;
  hintsRemaining--;
  updateHintsUI();
  lockBoard = true;

  const unmatched = cardsState.filter((c) => !c.isMatched);
  unmatched.forEach((c) => c.element.classList.add("revealed"));

  setTimeout(() => {
    unmatched.forEach((c) => {
      if (!c.isMatched && c !== firstCard && c !== secondCard) {
        c.element.classList.remove("revealed");
      }
    });
    lockBoard = false;
  }, 800);
}

function usePairHint() {
  if (lockBoard || hintsRemaining <= 0) return;
  const unmatched = cardsState.filter((c) => !c.isMatched);
  const seen = new Map();

  for (const card of unmatched) {
    if (seen.has(card.value)) {
      const pair = [seen.get(card.value), card];
      hintsRemaining--;
      updateHintsUI();
      pair.forEach((c) => c.element.classList.add("hint-highlight"));
      setTimeout(() => {
        pair.forEach((c) => c.element.classList.remove("hint-highlight"));
      }, 1000);
      return;
    }
    seen.set(card.value, card);
  }
}

difficultySelect.addEventListener("change", (e) => setDifficulty(e.target.value));
hintPeekBtn.addEventListener("click", usePeekHint);
hintPairBtn.addEventListener("click", usePairHint);
restartBtn.addEventListener("click", initGame);

initGame();