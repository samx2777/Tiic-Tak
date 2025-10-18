const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for games (in production, use a database)
const games = new Map();

// Game state class
class Game {
  constructor(id) {
    this.id = id;
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.winner = null;
    this.isDraw = false;
    this.createdAt = new Date();
  }

  makeMove(position) {
    if (this.board[position] !== null || this.winner || this.isDraw) {
      return { success: false, message: 'Invalid move' };
    }

    this.board[position] = this.currentPlayer;
    
    if (this.checkWinner()) {
      this.winner = this.currentPlayer;
      return { success: true, gameOver: true, winner: this.winner };
    }

    if (this.checkDraw()) {
      this.isDraw = true;
      return { success: true, gameOver: true, isDraw: true };
    }

    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    return { success: true, gameOver: false };
  }

  checkWinner() {
    const winPatterns = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (const pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
        return true;
      }
    }
    return false;
  }

  checkDraw() {
    return this.board.every(cell => cell !== null);
  }

  reset() {
    this.board = Array(9).fill(null);
    this.currentPlayer = 'X';
    this.winner = null;
    this.isDraw = false;
  }
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Tic Tac Toe Backend is running' });
});

// Create a new game
app.post('/api/games', (req, res) => {
  const gameId = uuidv4();
  const game = new Game(gameId);
  games.set(gameId, game);
  
  res.json({
    gameId,
    board: game.board,
    currentPlayer: game.currentPlayer,
    winner: game.winner,
    isDraw: game.isDraw
  });
});

// Get game state
app.get('/api/games/:gameId', (req, res) => {
  const { gameId } = req.params;
  const game = games.get(gameId);
  
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  
  res.json({
    gameId: game.id,
    board: game.board,
    currentPlayer: game.currentPlayer,
    winner: game.winner,
    isDraw: game.isDraw
  });
});

// Make a move
app.post('/api/games/:gameId/move', (req, res) => {
  const { gameId } = req.params;
  const { position } = req.body;
  
  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  
  if (typeof position !== 'number' || position < 0 || position > 8) {
    return res.status(400).json({ error: 'Invalid position' });
  }
  
  const result = game.makeMove(position);
  
  if (!result.success) {
    return res.status(400).json({ error: result.message });
  }
  
  res.json({
    gameId: game.id,
    board: game.board,
    currentPlayer: game.currentPlayer,
    winner: game.winner,
    isDraw: game.isDraw,
    gameOver: result.gameOver
  });
});

// Reset game
app.post('/api/games/:gameId/reset', (req, res) => {
  const { gameId } = req.params;
  const game = games.get(gameId);
  
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }
  
  game.reset();
  
  res.json({
    gameId: game.id,
    board: game.board,
    currentPlayer: game.currentPlayer,
    winner: game.winner,
    isDraw: game.isDraw
  });
});

// Get all games (for debugging)
app.get('/api/games', (req, res) => {
  const gameList = Array.from(games.values()).map(game => ({
    gameId: game.id,
    board: game.board,
    currentPlayer: game.currentPlayer,
    winner: game.winner,
    isDraw: game.isDraw,
    createdAt: game.createdAt
  }));
  
  res.json(gameList);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
