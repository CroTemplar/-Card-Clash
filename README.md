# -Card-Clash
No diff game

**Course:** CC104 — Data Structures and Algorithms  
**Repository:** `CC104-BSITDA-2-1-Group 2-CardClash`

---

## Group Members & Contributions
* **Arjohn Prado** — [Role / Assigned Tasks, e.g., Core game logic, difficulty system, and hint algorithms]
* **John Rhub Estrada** — [Role / Assigned Tasks, e.g., HTML structure, UI layout, and responsive CSS styling]
* **Mel Andrei Mangisel** — [Role / Assigned Tasks, e.g., Testing, debugging, documentation, and video presentation]

---

## Project Overview
**Card Clash** is a browser-based memory card matching game built with vanilla HTML, CSS, and JavaScript. Players flip two cards per turn to uncover matching pairs across three selectable difficulty levels while tracking tries, matches, and remaining hints.

---

## Gameplay Instructions
1. **Select a Difficulty:** Use the **Difficulty** dropdown menu at the top of the board to choose between:
   * **Easy (4 Pairs):** 8 cards total
   * **Medium (6 Pairs):** 12 cards total
   * **Expert (8 Pairs):** 16 cards total
2. **Flip Cards:** Click any face-down card to reveal its letter value, then click a second card to test for a match.
3. **Match Pairs:**
   * If both cards match, they stay face-up and turn green, incrementing **MATCHES**.
   * If they do not match, both cards flip back face-down after 900 ms, incrementing **TRIES**.
4. **Use Hints (2 per round):**
   * **Peek (`👁️ Peek`):** Briefly reveals all unmatched cards for 800 ms so you can memorize their positions.
   * **Show Pair (`✨ Show Pair`):** Highlights one unmatched matching pair on the board in gold for 1,000 ms.
5. **Win or Restart:** Match all pairs to trigger the victory banner showing your total attempts, or click **Restart game** at any time to reshuffle and start over.

---

## Data Structures Used
* **Objects / Hash Maps (`difficultyDecks`):** Maps each difficulty key (`easy`, `medium`, `expert`) to its corresponding deck array in $O(1)$ lookup time.
* **Arrays (`deck`, `cardsState`):**
  * `deck` stores the shuffled sequence of card values for the current round.
  * `cardsState` stores card state objects (`{ index, value, isMatched, element }`) so hints and match checks can filter and inspect board state cleanly.
* **`Map` (`seen` in `usePairHint`):** Tracks previously scanned card values (`value -> cardObj`) while searching for an unmatched pair in a single pass.
* **State Pointers & Flags (`firstCard`, `secondCard`, `lockBoard`):** Tracks the two currently flipped cards and prevents extra clicks during flip-back or peek animations.

---

## Algorithms Used
* **Fisher–Yates Shuffle (`shuffleDeck`):** Iterates backward from `array.length - 1` down to `1`, swapping each element with a random index `0 <= randomIndex <= i`. Produces an unbiased uniform permutation in $O(n)$ time and $O(1)$ auxiliary space.
* **Linear Pair Search with Hash Lookup (`usePairHint`):** Filters `cardsState` for unmatched cards and iterates through them once, checking `seen.has(card.value)` in $O(1)$ average time to locate the first available matching pair in $O(n)$ overall time.
* **State Comparison & Turn Resolution (`handleCardSelection`, `checkForMatch`):** Compares `firstCard.value === secondCard.value` in $O(1)$ time and updates card states and DOM classes accordingly.

---

## Key Functions (`game.js`)
* `shuffleDeck(array)` — Randomizes a copy of the active difficulty's `baseCards` array using the Fisher–Yates algorithm.
* `setDifficulty(difficulty)` — Updates `currentDifficulty`, `baseCards`, and `totalPairs` from `difficultyDecks`, then resets the board via `initGame()`.
* `initGame()` — Resets game counters (`attempts`, `matchedPairs`, `hintsRemaining`), clears `#game-board`, shuffles a new deck, builds card `<button>` elements, and populates `cardsState`.
* `handleCardSelection(selectedCard)` — Validates board lock and card status, reveals the selected card, and triggers `checkForMatch()` once two cards are chosen.
* `checkForMatch()` — Marks matching cards as `.matched` and checks for victory, or flips non-matching cards back after 900 ms.
* `usePeekHint()` — Decrements `hintsRemaining`, locks the board, reveals all unmatched cards for 800 ms, and restores hidden cards afterward.
* `usePairHint()` — Decrements `hintsRemaining` and highlights one unmatched pair with `.hint-highlight` for 1,000 ms.
* `checkVictory()` — Checks if `matchedPairs === totalPairs` and displays `#victory-message` with the final attempt count.

---

## How to Launch Locally
1. Clone this repository:
   ```bash
   git clone [https://github.com/CroTemplar/-Card-Clash.git](https://github.com/CroTemplar/-Card-Clash.git)