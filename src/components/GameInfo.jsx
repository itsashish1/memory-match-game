import React from 'react';
import { GameUtils } from '../utils/GameUtils.js';

function GameInfo({ player1Name, player1Score, player2Name, player2Score, timer, moves, currentPlayer }) {
  return (
    <div className="game-info">
      <div className="score-box">
        <span className="score-label">{player1Name}</span>
        <span className="score-value">{player1Score}</span>
      </div>
      <div className="game-center">
        <div className="timer-box">Time: <span>{GameUtils.formatTime(timer)}</span></div>
        <div className="moves-box">Moves: <span>{moves}</span></div>
      </div>
      <div className="score-box">
        <span className="score-label">{player2Name}</span>
        <span className="score-value">{player2Score}</span>
      </div>
    </div>
  );
}

export default GameInfo;
