const cards = document.querySelectorAll('.memory-card');

let clickCount = 0;
const clickCounterEl = document.querySelector('.click-counter');
let bestScore = localStorage.getItem('bestScore') ? parseInt(localStorage.getItem('bestScore')) : null;

function updateClickCounter() {
    clickCounterEl.textContent = `Кліків: ${clickCount} | Найкращий результат: ${bestScore !== null ? bestScore : '---'}`;
}

updateClickCounter();

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    clickCount++;
    updateClickCounter();

    this.classList.add('flip');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    hasFlippedCard = false;
    secondCard = this;

    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);

    matchedPairs++;

    if (matchedPairs === cards.length / 2) {
        showWinMessage();
    }
}

function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1500);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function showWinMessage() {
    const message = document.getElementById('win-message');
    if(message) message.style.display = 'block';

    if (bestScore === null || clickCount < bestScore) {
        bestScore = clickCount;
        localStorage.setItem('bestScore', bestScore);
    }
    updateClickCounter();
}

(function shuffle() {
    cards.forEach(card => {
        let randomPos = Math.floor(Math.random() * 12);
        card.style.order = randomPos;
    });
})();

cards.forEach(card => card.addEventListener('click', flipCard));

const playAgainBtn = document.getElementById('play-again');
if (playAgainBtn) {
    playAgainBtn.addEventListener('click', () => {
        window.location.reload();
    });
}
