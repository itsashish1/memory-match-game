import React from 'react';

function ModeSelection({ onSelectMode }) {
  return (
    <div className="screen active">
      <h2>Select Game Mode</h2>
      <p className="mode-description">Choose how you want to play:</p>
      <div className="mode-buttons">
        <button 
          className="btn btn-primary btn-large" 
          onClick={() => onSelectMode('ai-greedy')}
        >
          🤖 Play vs AI (Easy)
        </button>
        <button 
          className="btn btn-primary btn-large" 
          onClick={() => onSelectMode('ai-probabilistic')}
        >
          🧠 Play vs AI (Hard)
        </button>
        <button 
          className="btn btn-primary btn-large" 
          onClick={() => onSelectMode('multiplayer')}
        >
          👥 Play with Friend
        </button>
      </div>
    </div>
  );
}

export default ModeSelection;
