const homeScreen = document.getElementById('home-screen');
const gameScreen = document.getElementById('game-screen');
const board = document.getElementById('board');
const statusText = document.getElementById('status');
const gameModeText = document.getElementById('game-mode');
const cells = document.querySelectorAll('[data-cell]');
let currentPlayer = 'X';
let gameMode = '';
let gameActive = true;

function startGame(mode) {
  gameMode = mode;
  homeScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  gameModeText.textContent = mode === 'pvp' ? 'Player vs Player' : 'Player vs Computer';
  resetBoard();
}

function resetBoard() {
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('winner');
    cell.addEventListener('click', handleClick, { once: true });
  });
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = "Player X's Turn";
}

function handleClick(e) {
  const cell = e.target;
  if (!gameActive) return;

  cell.textContent = currentPlayer;
  if (checkWinner(currentPlayer)) {
    statusText.textContent = `${currentPlayer} Wins! 🎉`;
    gameActive = false;
    highlightWinningCells(currentPlayer);
    return;
  }

  if ([...cells].every(c => c.textContent !== '')) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s Turn`;

  if (gameMode === 'computer' && currentPlayer === 'O' && gameActive) {
    setTimeout(computerMove, 500);
  }
}

function computerMove() {
  const emptyCells = [...cells].filter(c => c.textContent === '');
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  randomCell.textContent = 'O';
  if (checkWinner('O')) {
    statusText.textContent = `Computer Wins! 💻`;
    gameActive = false;
    highlightWinningCells('O');
    return;
  }
  if ([...cells].every(c => c.textContent !== '')) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }
  currentPlayer = 'X';
  statusText.textContent = "Player X's Turn";
  randomCell.removeEventListener('click', handleClick);
}

function checkWinner(player) {
  const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  return winCombos.some(combo => combo.every(i => cells[i].textContent === player));
}

function highlightWinningCells(player) {
  const winCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  winCombos.forEach(combo => {
    if (combo.every(i => cells[i].textContent === player)) {
      combo.forEach(i => cells[i].classList.add('winner'));
    }
  });
}

function restartGame() {
  homeScreen.classList.remove('hidden');
  gameScreen.classList.add('hidden');
}
