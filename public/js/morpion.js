/**
 * GAMEZONE — morpion.js
 * Morpion 10×10 (Gomoku) — Joueur vs Joueur + Joueur vs IA (Minimax)
 */

const Morpion = (() => {
  // ===================== ÉTAT DU JEU =====================
  const GRID_SIZE  = 10;
  const WIN_LENGTH = 5;

  let board      = [];      // '' | 'X' | 'O'
  let currentPlayer = 'X'; // 'X' ou 'O'
  let gameOver   = false;
  let mode       = 'pvp';   // 'pvp' | 'ia'
  let scoreX     = 0;
  let scoreO     = 0;
  let history    = [];      // historique local des parties

  // ===================== INITIALISATION =====================
  function init() {
    buildBoard();
    attachControls();
    updateTurnDisplay();
    loadHistory();
  }

  /** Crée la grille DOM */
  function buildBoard() {
    const boardEl = document.getElementById('morpion-board');
    if (!boardEl) return;
    boardEl.innerHTML = '';
    board = Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(''));

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = document.createElement('div');
        cell.className = 'morpion-cell';
        cell.dataset.row = r;
        cell.dataset.col = c;
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', `Ligne ${r + 1}, Colonne ${c + 1}`);
        cell.addEventListener('click', () => onCellClick(r, c));
        boardEl.appendChild(cell);
      }
    }
    gameOver      = false;
    currentPlayer = 'X';
    document.getElementById('morpion-overlay').classList.add('hidden');
    updateTurnDisplay();
  }

  function attachControls() {
    // Mode pvp / ia
    document.getElementById('mode-pvp')?.addEventListener('click', () => {
      mode = 'pvp';
      document.getElementById('mode-pvp').classList.add('active');
      document.getElementById('mode-ia').classList.remove('active');
      document.getElementById('ia-difficulty-group').style.display = 'none';
      buildBoard();
    });
    document.getElementById('mode-ia')?.addEventListener('click', () => {
      mode = 'ia';
      document.getElementById('mode-ia').classList.add('active');
      document.getElementById('mode-pvp').classList.remove('active');
      document.getElementById('ia-difficulty-group').style.display = 'flex';
      buildBoard();
    });

    // Reset
    document.getElementById('morpion-reset')?.addEventListener('click', buildBoard);

    // Replay
    document.getElementById('overlay-replay')?.addEventListener('click', buildBoard);
  }

  // ===================== CLICK CELLULE =====================
  function onCellClick(r, c) {
    if (gameOver || board[r][c] !== '') return;
    // En mode IA, empêcher le clic pendant le tour de l'IA
    if (mode === 'ia' && currentPlayer === 'O') return;

    placeSymbol(r, c, currentPlayer);
    const winner = checkWinner(r, c, currentPlayer);

    if (winner) {
      endGame(currentPlayer, winner);
    } else if (isBoardFull()) {
      endGame(null);
    } else {
      currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      updateTurnDisplay();
      if (mode === 'ia' && currentPlayer === 'O') {
        setTimeout(iaPlay, 300);
      }
    }
  }

  function placeSymbol(r, c, symbol) {
    board[r][c] = symbol;
    const cellEl = getCellEl(r, c);
    cellEl.textContent = symbol === 'X' ? '✕' : '○';
    cellEl.classList.add(symbol.toLowerCase());
  }

  // ===================== IA (HEURISTIQUE + MINIMAX LÉGER) =====================
  function iaPlay() {
    if (gameOver) return;
    const depth = parseInt(document.getElementById('ia-difficulty')?.value || 2);
    let move;

    if (depth <= 1) {
      move = greedyMove('O') || greedyMove('X') || randomMove();
    } else {
      move = getBestMove(depth);
    }

    if (!move) return;
    const [r, c] = move;
    placeSymbol(r, c, 'O');
    const winner = checkWinner(r, c, 'O');

    if (winner) {
      endGame('O', winner);
    } else if (isBoardFull()) {
      endGame(null);
    } else {
      currentPlayer = 'X';
      updateTurnDisplay();
    }
  }

  /** Meilleur coup offensif/défensif selon heuristique */
  function greedyMove(symbol) {
    let bestScore = -1;
    let bestMove  = null;

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (board[r][c] !== '') continue;
        const score = evalPosition(r, c, symbol);
        if (score > bestScore) {
          bestScore = score;
          bestMove  = [r, c];
        }
      }
    }
    return bestScore > 0 ? bestMove : null;
  }

  /** Évalue l'intérêt d'une position pour un symbole */
  function evalPosition(r, c, symbol) {
    const dirs = [[1,0],[0,1],[1,1],[1,-1]];
    let maxLen = 0;
    dirs.forEach(([dr, dc]) => {
      let count = 1;
      // Une direction
      let nr = r + dr, nc = c + dc;
      while (inBounds(nr, nc) && board[nr][nc] === symbol) { count++; nr += dr; nc += dc; }
      // Direction inverse
      nr = r - dr; nc = c - dc;
      while (inBounds(nr, nc) && board[nr][nc] === symbol) { count++; nr -= dr; nc -= dc; }
      if (count > maxLen) maxLen = count;
    });
    return maxLen;
  }

  function getBestMove(depth) {
    // Chercher d'abord un coup gagnant immédiat
    const winning = greedyMove('O');
    if (winning) {
      board[winning[0]][winning[1]] = 'O';
      const w = checkWinner(winning[0], winning[1], 'O');
      board[winning[0]][winning[1]] = '';
      if (w) return winning;
    }
    // Bloquer victoire adverse immédiate
    const blocking = greedyMove('X');
    if (blocking) {
      board[blocking[0]][blocking[1]] = 'X';
      const w = checkWinner(blocking[0], blocking[1], 'X');
      board[blocking[0]][blocking[1]] = '';
      if (w) return blocking;
    }
    // Sinon heuristique combinée
    return combinedMove();
  }

  function combinedMove() {
    let bestScore = -Infinity;
    let bestMove  = null;
    const candidates = getCandidateCells();

    candidates.forEach(([r, c]) => {
      const offScore  = evalPosition(r, c, 'O');
      const defScore  = evalPosition(r, c, 'X');
      const score = offScore * 2 + defScore * 1.5 + centerBonus(r, c);
      if (score > bestScore) {
        bestScore = score;
        bestMove  = [r, c];
      }
    });
    return bestMove || randomMove();
  }

  /** Bonus de proximité avec le centre */
  function centerBonus(r, c) {
    const center = (GRID_SIZE - 1) / 2;
    const dist = Math.abs(r - center) + Math.abs(c - center);
    return (GRID_SIZE - dist) * 0.1;
  }

  /** Cellules candidates (voisines de cellules déjà jouées) */
  function getCandidateCells() {
    const candidates = new Set();
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (board[r][c] === '') continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const nr = r + dr, nc = c + dc;
            if (inBounds(nr, nc) && board[nr][nc] === '') {
              candidates.add(`${nr},${nc}`);
            }
          }
        }
      }
    }
    if (!candidates.size) {
      const mid = Math.floor(GRID_SIZE / 2);
      candidates.add(`${mid},${mid}`);
    }
    return [...candidates].map(k => k.split(',').map(Number));
  }

  function randomMove() {
    const empty = [];
    for (let r = 0; r < GRID_SIZE; r++)
      for (let c = 0; c < GRID_SIZE; c++)
        if (board[r][c] === '') empty.push([r, c]);
    return empty.length ? empty[Math.floor(Math.random() * empty.length)] : null;
  }

  // ===================== DÉTECTION VICTOIRE =====================
  function checkWinner(r, c, symbol) {
    const dirs = [[1,0],[0,1],[1,1],[1,-1]];
    for (const [dr, dc] of dirs) {
      const cells = getCellsInDir(r, c, dr, dc, symbol);
      if (cells.length >= WIN_LENGTH) return cells.slice(0, WIN_LENGTH);
    }
    return null;
  }

  function getCellsInDir(r, c, dr, dc, symbol) {
    const cells = [[r, c]];
    // Avancer
    let nr = r + dr, nc = c + dc;
    while (inBounds(nr, nc) && board[nr][nc] === symbol) {
      cells.push([nr, nc]);
      nr += dr; nc += dc;
    }
    // Reculer
    nr = r - dr; nc = c - dc;
    while (inBounds(nr, nc) && board[nr][nc] === symbol) {
      cells.unshift([nr, nc]);
      nr -= dr; nc -= dc;
    }
    return cells;
  }

  function isBoardFull() {
    return board.every(row => row.every(cell => cell !== ''));
  }

  // ===================== FIN DE PARTIE =====================
  function endGame(winner, winCells = null) {
    gameOver = true;

    // Surbrillance des cellules gagnantes
    if (winCells) {
      winCells.forEach(([r, c]) => {
        getCellEl(r, c).classList.add('winning');
      });
    }

    // Scores
    let score = 0;
    let overlayTitle = 'Match nul !';
    let overlayMsg   = 'Personne ne gagne cette fois.';
    let icon         = '🤝';

    if (winner === 'X') {
      scoreX++;
      score = 100;
      overlayTitle = `Victoire de X !`;
      overlayMsg   = `${mode === 'pvp' ? 'Joueur X' : 'Vous avez'} gagné !`;
      icon = '🏆';
      document.getElementById('score-x').textContent = scoreX;
    } else if (winner === 'O') {
      scoreO++;
      overlayTitle = mode === 'pvp' ? 'Victoire de O !' : "L'IA gagne !";
      overlayMsg   = mode === 'ia' ? 'Meilleure chance la prochaine fois !' : 'Joueur O a gagné !';
      icon = mode === 'ia' ? '🤖' : '🏆';
      document.getElementById('score-o').textContent = scoreO;
    }

    // Afficher overlay
    document.getElementById('morpion-overlay').classList.remove('hidden');
    document.getElementById('overlay-icon').textContent  = icon;
    document.getElementById('overlay-title').textContent = overlayTitle;
    document.getElementById('overlay-msg').textContent   = overlayMsg;

    // Enregistrer le score
    const result = winner === 'X' ? 'Victoire' : winner === 'O' ? 'Défaite' : 'Nul';
    if (winner === 'X' || (!winner && mode === 'pvp')) {
      window.saveScore?.('morpion', score, result);
    }

    // Ajouter à l'historique
    addToHistory(result, score);
  }

  function addToHistory(result, score) {
    history.unshift({ result, score, mode });
    if (history.length > 10) history.pop();
    loadHistory();
  }

  function loadHistory() {
    const listEl = document.getElementById('morpion-history-list');
    if (!listEl) return;
    if (!history.length) {
      listEl.innerHTML = '<p class="empty-state">Aucune partie.</p>';
      return;
    }
    listEl.innerHTML = history.map(h => {
      const cls  = h.result === 'Victoire' ? 'history-win' : h.result === 'Nul' ? 'history-draw' : 'history-lose';
      const icon = h.result === 'Victoire' ? '✅' : h.result === 'Nul' ? '🤝' : '❌';
      return `<div class="history-item">
        <span class="${cls}">${icon} ${h.result}</span>
        <span>${h.score} pts</span>
      </div>`;
    }).join('');
  }

  // ===================== UI HELPERS =====================
  function updateTurnDisplay() {
    const el = document.getElementById('current-turn');
    if (!el) return;
    if (mode === 'ia' && currentPlayer === 'O') {
      el.textContent = '🤖 IA';
    } else {
      el.textContent = currentPlayer === 'X' ? '❌' : '⭕';
    }
    el.style.animation = 'none';
    requestAnimationFrame(() => { el.style.animation = ''; });
  }

  function getCellEl(r, c) {
    return document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
  }

  function inBounds(r, c) {
    return r >= 0 && r < GRID_SIZE && c >= 0 && c < GRID_SIZE;
  }

  // Exposer init
  return { init };
})();

// Appelé par le router lors de la navigation vers morpion
window.morpionInit = () => Morpion.init();
