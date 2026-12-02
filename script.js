
let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;
let gameMode = "computer";

let scores = {
    X: 0,
    O: 0,
    draw: 0
};

const cells = document.querySelectorAll(".cell");

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// CELL CLICK EVENTS

cells.forEach(cell => {

    cell.addEventListener("click", function() {

        let index = Number(this.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        clearSuggestion();

        makeMove(index);

        if (!gameActive) {
            return;
        }

        if (gameMode === "computer" &&
            currentPlayer === "O") {

            setTimeout(computerMove, 400);

        }

    });

});


// MAKE A MOVE

function makeMove(index) {

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;

    cells[index].innerText = currentPlayer;

    cells[index].classList.add(
        currentPlayer.toLowerCase()
    );

    checkWinner();

    if (!gameActive) {
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    updateStatus();

}


// CHECK WINNER AND SCORE

function checkWinner() {

    let winningCombination = null;

    for (let combination of winningCombinations) {

        let [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            winningCombination = combination;
            break;

        }

    }

    if (winningCombination) {

        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        scores[currentPlayer] += 10;

        updateScore();

        let winnerName;

        if (gameMode === "computer") {

            winnerName = currentPlayer === "X"
                ? "You"
                : "Computer";

        } else {

            winnerName = "Player " + currentPlayer;

        }

        document.getElementById("status").innerText =
            winnerName + " Wins! +10 Points";

        document.getElementById("suggestion").innerText =
            winnerName + " won this round!";

        return;

    }

    // DRAW CONDITION

    if (!board.includes("")) {

        gameActive = false;

        scores.draw++;

        scores.X += 5;
        scores.O += 5;

        updateScore();

        document.getElementById("status").innerText =
            "Game Draw! Both get 5 points.";

        document.getElementById("suggestion").innerText =
            "Good game! Try another round.";

    }

}


// COMPUTER MOVE

function computerMove() {

    if (!gameActive || currentPlayer !== "O") {
        return;
    }

    let bestMove = findBestMove("O");

    if (bestMove !== -1) {
        makeMove(bestMove);
    }

}


// SMART MOVE ALGORITHM

function findBestMove(player) {

    // 1. Try to win

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = player;

            if (hasWinner(player)) {
                board[i] = "";
                return i;
            }

            board[i] = "";

        }

    }

    // 2. Block opponent

    let opponent = player === "X" ? "O" : "X";

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = opponent;

            if (hasWinner(opponent)) {
                board[i] = "";
                return i;
            }

            board[i] = "";

        }

    }

    // 3. Take center

    if (board[4] === "") {
        return 4;
    }

    // 4. Take corner

    let corners = [0, 2, 6, 8];

    let availableCorners = corners.filter(
        index => board[index] === ""
    );

    if (availableCorners.length > 0) {

        return availableCorners[
            Math.floor(Math.random() * availableCorners.length)
        ];

    }

    // 5. Take any available cell

    let available = board
        .map((value, index) => value === "" ? index : -1)
        .filter(index => index !== -1);

    if (available.length > 0) {

        return available[
            Math.floor(Math.random() * available.length)
        ];

    }

    return -1;

}


// CHECK WINNING CONDITION

function hasWinner(symbol) {

    return winningCombinations.some(combination => {

        return combination.every(
            index => board[index] === symbol
        );

    });

}


// SUGGESTION SYSTEM

function suggestMove() {

    if (!gameActive) {

        document.getElementById("suggestion").innerText =
            "Game is over. Restart to get another suggestion.";

        return;

    }

    if (gameMode === "computer" && currentPlayer === "O") {

        document.getElementById("suggestion").innerText =
            "Wait for the computer to finish its turn.";

        return;

    }

    clearSuggestion();

    let bestMove = findBestMove(currentPlayer);

    if (bestMove === -1) {
        return;
    }

    cells[bestMove].classList.add("suggested");

    let row = Math.floor(bestMove / 3) + 1;
    let column = (bestMove % 3) + 1;

    let message;

    if (gameMode === "computer") {
        message = "Suggested move for you: ";
    } else {
        message = "Suggested move for Player " + currentPlayer + ": ";
    }

    document.getElementById("suggestion").innerText =
        message + "Row " + row + ", Column " + column +
        ". The highlighted cell is your recommended move.";

}


// CLEAR SUGGESTION

function clearSuggestion() {

    cells.forEach(cell => {
        cell.classList.remove("suggested");
    });

    document.getElementById("suggestion").innerText =
        "Click Suggest Move to get a strategic hint.";

}


// UPDATE STATUS

function updateStatus() {

    let message;

    if (gameMode === "computer") {

        message = currentPlayer === "X"
            ? "Your Turn (X)"
            : "Computer's Turn (O)";

    } else {

        message = "Player " + currentPlayer + "'s Turn";

    }

    document.getElementById("status").innerText = message;

}


// UPDATE SCOREBOARD

function updateScore() {

    document.getElementById("playerX").innerText =
        scores.X;

    document.getElementById("playerO").innerText =
        scores.O;

    document.getElementById("drawScore").innerText =
        scores.draw;

}


// RESTART GAME

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(cell => {

        cell.innerText = "";

        cell.classList.remove(
            "x",
            "o",
            "winner",
            "suggested"
        );

    });

    updateStatus();

    document.getElementById("suggestion").innerText =
        "New game started. Good luck!";

}


// RESET SCORES

function resetScores() {

    scores = {
        X: 0,
        O: 0,
        draw: 0
    };

    updateScore();

    restartGame();

    document.getElementById("suggestion").innerText =
        "All scores have been reset.";

}


// CHANGE GAME MODE

function changeMode() {

    gameMode = document.getElementById("gameMode").value;

    if (gameMode === "computer") {

        document.getElementById("labelX").innerText =
            "Player X";

        document.getElementById("labelO").innerText =
            "Computer O";

    } else {

        document.getElementById("labelX").innerText =
            "Player X";

        document.getElementById("labelO").innerText =
            "Player O";

    }

    restartGame();

}


// INITIALIZE GAME

updateStatus();
updateScore();
