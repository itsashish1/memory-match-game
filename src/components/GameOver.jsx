import React from 'react';

function GameOver({ data, onPlayAgain, onBackToMenu }) {
  const { winner, stats, player1Score, player2Score, players } = data;

  return (
    <div className="screen active game-over-screen">
      <h2>🎉 Game Over!</h2>
      
      <div className="final-scores">
        <div className="score-item">
          <span className="score-name">{players[0]}</span>
          <span className="score-value">{player1Score}</span>
        </div>
        <div className="score-item">
          <span className="score-name">{players[1]}</span>
          <span className="score-value">{player2Score}</span>
        </div>
      </div>

      {winner !== 'Tie' && (
        <h3 className="winner-text">🏆 {winner} Wins!</h3>
      )}
      {winner === 'Tie' && (
        <h3 className="winner-text">🤝 It's a Tie!</h3>
      )}

      <div className="game-stats">
        <p><strong>Moves:</strong> {stats.moves}</p>
        <p><strong>Time:</strong> {stats.time}</p>
        <p><strong>Pairs Matched:</strong> {stats.pairs}</p>
        <p><strong>Efficiency:</strong> {stats.efficiency}</p>
        <p><strong>Time Per Pair:</strong> {stats.timePerPair}</p>
      </div>

      <div className="button-group">
        <button className="btn btn-primary btn-large" onClick={onPlayAgain}>
          🔄 Play Again
        </button>
        <button className="btn btn-secondary btn-large" onClick={onBackToMenu}>
          🏠 Back to Menu
        </button>
      </div>
    </div>
  );
}

export default GameOver;
