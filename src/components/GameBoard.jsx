import React from 'react';
import Card from './Card.jsx';

function GameBoard({ cards, flipped, matched, onCardFlip }) {
  return (
    <div className="game-board" id="gameBoard">
      {cards.map((card, index) => (
        <Card
          key={index}
          index={index}
          value={card}
          isFlipped={flipped.has(index)}
          isMatched={matched.has(index)}
          onClick={() => onCardFlip(index)}
        />
      ))}
    </div>
  );
}

export default GameBoard;
