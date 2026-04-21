import React, { useState } from 'react';
import ModeSelection from './components/ModeSelection.jsx';
import GameScreen from './components/GameScreen.jsx';
import GameOver from './components/GameOver.jsx';

function App() {
  const [gameState, setGameState] = useState('mode-selection'); // 'mode-selection', 'playing', 'game-over'
  const [gameMode, setGameMode] = useState(null);
  const [gameData, setGameData] = useState(null);

  const handleModeSelect = (mode) => {
    setGameMode(mode);
    setGameState('playing');
  };

  const handleGameOver = (data) => {
    setGameData(data);
    setGameState('game-over');
  };

  const handlePlayAgain = () => {
    setGameState('playing');
  };

  const handleBackToMenu = () => {
    setGameState('mode-selection');
    setGameMode(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎮 Memory Match Game</h1>
        <p className="subtitle">Challenge the AI or Play with Friends!</p>
      </header>

      <div className="container">
        {gameState === 'mode-selection' && (
          <ModeSelection onSelectMode={handleModeSelect} />
        )}
        {gameState === 'playing' && gameMode && (
          <GameScreen 
            mode={gameMode} 
            onGameOver={handleGameOver}
            onBackToMenu={handleBackToMenu}
          />
        )}
        {gameState === 'game-over' && gameData && (
          <GameOver 
            data={gameData} 
            onPlayAgain={handlePlayAgain}
            onBackToMenu={handleBackToMenu}
          />
        )}
      </div>
    </div>
  );
}

export default App;
