import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [gameId, setGameId] = useState(null);
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Create new game
  const createNewGame = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.post(`${API_BASE_URL}/api/games`);
      const { gameId: newGameId, board: newBoard, currentPlayer: newCurrentPlayer } = response.data;
      
      setGameId(newGameId);
      setBoard(newBoard);
      setCurrentPlayer(newCurrentPlayer);
      setWinner(null);
      setIsDraw(false);
    } catch (err) {
      setError('Failed to create new game');
      console.error('Error creating game:', err);
    } finally {
      setLoading(false);
    }
  };

  // Make a move
  const makeMove = async (position) => {
    if (board[position] || winner || isDraw || loading) return;

    try {
      setLoading(true);
      setError(null);
      const response = await axios.post(`${API_BASE_URL}/api/games/${gameId}/move`, {
        position
      });
      
      const { board: newBoard, currentPlayer: newCurrentPlayer, winner: newWinner, isDraw: newIsDraw } = response.data;
      
      setBoard(newBoard);
      setCurrentPlayer(newCurrentPlayer);
      setWinner(newWinner);
      setIsDraw(newIsDraw);
    } catch (err) {
      setError('Failed to make move');
      console.error('Error making move:', err);
    } finally {
      setLoading(false);
    }
  };

  // Reset game
  const resetGame = async () => {
    if (!gameId) return;
    
    try {
      setLoading(true);
      setError(null);
      const response = await axios.post(`${API_BASE_URL}/api/games/${gameId}/reset`);
      
      const { board: newBoard, currentPlayer: newCurrentPlayer } = response.data;
      
      setBoard(newBoard);
      setCurrentPlayer(newCurrentPlayer);
      setWinner(null);
      setIsDraw(false);
    } catch (err) {
      setError('Failed to reset game');
      console.error('Error resetting game:', err);
    } finally {
      setLoading(false);
    }
  };

  // Create initial game on component mount
  useEffect(() => {
    createNewGame();
  }, []);

  const renderCell = (index) => {
    return (
      <button
        className={`cell ${board[index] ? `cell-${board[index].toLowerCase()}` : ''}`}
        onClick={() => makeMove(index)}
        disabled={loading || board[index] || winner || isDraw}
      >
        {board[index]}
      </button>
    );
  };

  const getStatusMessage = () => {
    if (loading) return 'Loading...';
    if (error) return `Error: ${error}`;
    if (winner) return `Player ${winner} wins!`;
    if (isDraw) return "It's a draw!";
    return `Current player: ${currentPlayer}`;
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tic Tac Toe</h1>
        <div className="game-status">
          <p>{getStatusMessage()}</p>
        </div>
        
        <div className="game-board">
          <div className="board-row">
            {renderCell(0)}
            {renderCell(1)}
            {renderCell(2)}
          </div>
          <div className="board-row">
            {renderCell(3)}
            {renderCell(4)}
            {renderCell(5)}
          </div>
          <div className="board-row">
            {renderCell(6)}
            {renderCell(7)}
            {renderCell(8)}
          </div>
        </div>
        
        <div className="game-controls">
          <button 
            className="control-button" 
            onClick={resetGame}
            disabled={loading || !gameId}
          >
            Reset Game
          </button>
          <button 
            className="control-button" 
            onClick={createNewGame}
            disabled={loading}
          >
            New Game
          </button>
        </div>
        
        {gameId && (
          <div className="game-info">
            <p>Game ID: {gameId}</p>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
