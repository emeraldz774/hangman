const WORDS = ['JAVASCRIPT', 'PROGRAMMING', 'DEVELOPER', 'HANGMAN', 'COMPUTER', 'ALGORITHM','FUNCTION', 'VARIABLE', 'OBJECT', 'ARRAY', 'STRING', 'BOOLEAN', 'NUMBER', 'CONSTANT'];

const MAX_GUESSES = 10;

class Hangman {
    constructor() {
        this.canvas = document.getElementById('hangman-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.wordDisplay = document.getElementById('word-display');
        this.guessedLettersElement = document.getElementById('guessed-letters');
        this.messageElement = document.getElementById('message');
        this.remainingGuessesElement = document.getElementById('remaining-guesses');
        this.newGameButton = document.getElementById('new-game');

        this.resetGame();
        this.newGameButton.addEventListener('click', () => this.resetGame());
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    resetGame() {
        this.word = WORDS[Math.floor(Math.random() * WORDS.length)];
        this.guessedLetters = new Set();
        this.wrongGuesses = 0;
        this.gameOver = false;
        this.updateDisplay();
        this.drawHangman();
        this.messageElement.textContent = '';
    }

    updateDisplay() {
        const displayWord = this.word
            .split('')
            .map(letter => this.guessedLetters.has(letter) ? letter : '_')
            .join(' ');
        this.wordDisplay.textContent = displayWord;
        this.guessedLettersElement.textContent = `Guessed: ${[...this.guessedLetters].join(', ')}`;
        this.remainingGuessesElement.textContent = `Guesses left: ${MAX_GUESSES - this.wrongGuesses}`;
        this.checkWinLose();
    }

    drawHangman() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 3;

        // Gallows
        if (this.wrongGuesses > 0) {
            this.ctx.beginPath();
            this.ctx.moveTo(20, 180);
            this.ctx.lineTo(180, 180);
            this.ctx.stroke();
        }
        if (this.wrongGuesses > 1) {
            this.ctx.beginPath();
            this.ctx.moveTo(50, 180);
            this.ctx.lineTo(50, 20);
            this.ctx.stroke();
        }
        if (this.wrongGuesses > 2) {
            this.ctx.beginPath();
            this.ctx.moveTo(50, 20);
            this.ctx.lineTo(120, 20);
            this.ctx.stroke();
        }
        if (this.wrongGuesses > 3) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 20);
            this.ctx.lineTo(120, 40);
            this.ctx.stroke();
        }
        // Head
        if (this.wrongGuesses > 4) {
            this.ctx.beginPath();
            this.ctx.arc(120, 60, 20, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        // Body
        if (this.wrongGuesses > 5) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 80);
            this.ctx.lineTo(120, 120);
            this.ctx.stroke();
        }
        // Left Arm
        if (this.wrongGuesses > 6) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 90);
            this.ctx.lineTo(100, 110);
            this.ctx.stroke();
        }
        // Right Arm
        if (this.wrongGuesses > 7) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 90);
            this.ctx.lineTo(140, 110);
            this.ctx.stroke();
        }
        // Left Leg
        if (this.wrongGuesses > 8) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 120);
            this.ctx.lineTo(100, 150);
            this.ctx.stroke();
        }
        // Right Leg
        if (this.wrongGuesses > 9) {
            this.ctx.beginPath();
            this.ctx.moveTo(120, 120);
            this.ctx.lineTo(140, 150);
            this.ctx.stroke();
        }
    }

    handleKeyPress(e) {
        if (this.gameOver) return;
        const letter = e.key.toUpperCase();
        if (/^[A-Z]$/.test(letter) && !this.guessedLetters.has(letter)) {
            this.guessedLetters.add(letter);
            if (!this.word.includes(letter)) {
                this.wrongGuesses++;
                this.drawHangman();
            }
            this.updateDisplay();
        }
    }

    checkWinLose() {
        const currentWord = this.word
            .split('')
            .map(letter => this.guessedLetters.has(letter) ? letter : '_')
            .join('');
        if (currentWord === this.word) {
            this.messageElement.textContent = 'You Win!';
            this.gameOver = true;
        } else if (this.wrongGuesses >= MAX_GUESSES) {
            this.messageElement.textContent = `You Lose! The word was: ${this.word}`;
            this.gameOver = true;
        }
    }
}

new Hangman();