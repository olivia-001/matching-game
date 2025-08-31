document.addEventListener('DOMContentLoaded', () => {
    // Game variables
    const cardsContainer = document.querySelector('.cards-container');
    const movesElement = document.getElementById('moves');
    const matchesElement = document.getElementById('matches');
    const timerElement = document.getElementById('timer');
    const restartBtn = document.getElementById('restart-btn');
    const resetBtn = document.getElementById('reset-btn');
    const winMessage = document.getElementById('win-message');
    const finalMoves = document.getElementById('final-moves');
    const finalTime = document.getElementById('final-time');
    const playAgainBtn = document.getElementById('play-again');

    let cards = [];
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let moves = 0;
    let matches = 0;
    let timer = 0;
    let timerInterval;
    const totalPairs = 8;

    // Initialize game
    initGame();

    // Initialize game function
    function initGame() {
        clearInterval(timerInterval);
        moves = 0;
        matches = 0;
        timer = 0;
        movesElement.textContent = moves;
        matchesElement.textContent = matches;
        timerElement.textContent = `${timer}s`;
        cardsContainer.innerHTML = '';
        winMessage.style.display = 'none';
        
        // Create cards array with pairs
        const cardValues = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉', '🍒', '🥝'];
        cards = [...cardValues, ...cardValues];
        
        // Shuffle cards
        shuffleCards();
        
        // Generate cards
        cards.forEach((value, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.value = value;
            card.dataset.index = index;
            
            const cardInner = document.createElement('div');
            cardInner.classList.add('card-inner');
            
            const cardFront = document.createElement('div');
            cardFront.classList.add('card-front');
            cardFront.textContent = '?';
            
            const cardBack = document.createElement('div');
            cardBack.classList.add('card-back');
            cardBack.textContent = value;
            
            cardInner.appendChild(cardFront);
            cardInner.appendChild(cardBack);
            card.appendChild(cardInner);
            
            card.addEventListener('click', flipCard);
            cardsContainer.appendChild(card);
        });
        
        // Start timer
        startTimer();
    }

    // Shuffle cards using Fisher-Yates algorithm
    function shuffleCards() {
        for (let i = cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cards[i], cards[j]] = [cards[j], cards[i]];
        }
    }

    // Flip card function
    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return;
        if (this.classList.contains('matched')) return;
        
        this.classList.add('flipped');
        
        if (!hasFlippedCard) {
            // First click
            hasFlippedCard = true;
            firstCard = this;
            return;
        }
        
        // Second click
        secondCard = this;
        moves++;
        movesElement.textContent = moves;
        
        checkForMatch();
    }

    // Check for match
    function checkForMatch() {
        let isMatch = firstCard.dataset.value === secondCard.dataset.value;
        
        if (isMatch) {
            disableCards();
            matches++;
            matchesElement.textContent = matches;
            
            if (matches === totalPairs) {
                endGame();
            }
        } else {
            unflipCards();
        }
    }

    // Disable matched cards
    function disableCards() {
        firstCard.classList.add('matched');
        secondCard.classList.add('matched');
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);
        
        resetBoard();
    }

    // Unflip cards if not matched
    function unflipCards() {
        lockBoard = true;
        
        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            
            resetBoard();
        }, 1000);
    }

    // Reset board after each turn
    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }

    // Start timer
    function startTimer() {
        clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            timer++;
            timerElement.textContent = `${timer}s`;
        }, 1000);
    }

    // End game
    function endGame() {
        clearInterval(timerInterval);
        finalMoves.textContent = moves;
        finalTime.textContent = `${timer} seconds`;
        setTimeout(() => {
            winMessage.style.display = 'flex';
        }, 1000);
    }

    // Event listeners for buttons
    restartBtn.addEventListener('click', () => {
        const allCards = document.querySelectorAll('.card');
        allCards.forEach(card => {
            card.classList.remove('flipped', 'matched');
            card.addEventListener('click', flipCard);
        });
        
        moves = 0;
        matches = 0;
        timer = 0;
        movesElement.textContent = moves;
        matchesElement.textContent = matches;
        timerElement.textContent = `${timer}s`;
        resetBoard();
        shuffleCards();
        startTimer();
    });

    resetBtn.addEventListener('click', initGame);
    playAgainBtn.addEventListener('click', initGame);
});