import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './GameBoard.jsx';
import GameInfo from './GameInfo.jsx';
import { GameUtils } from '../utils/GameUtils.js';
import { AIOpponent } from '../utils/AIOpponent.js';
import { SoundManager } from '../utils/SoundManager.js';

function GameScreen({ mode, onGameOver, onBackToMenu }) {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState(new Set());
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [gameRunning, setGameRunning] = useState(true);
  const [timer, setTimer] = useState(0);
  const [ai, setAi] = useState(null);
  const [players, setPlayers] = useState(['You', 'AI']);
  const [isProcessing, setIsProcessing] = useState(false);

  const soundManager = new SoundManager();
  const CARD_COUNT = 16;
  const AI_MOVE_DELAY = 1500;

  // Initialize game
  useEffect(() => {
    const cardPairs = GameUtils.generateCardPairs(CARD_COUNT);
    setCards(cardPairs);

    if (mode === 'ai-greedy' || mode === 'ai-probabilistic') {
      const strategy = mode === 'ai-greedy' ? 'greedy' : 'probabilistic';
      const aiOpponent = new AIOpponent(strategy);
      setAi(aiOpponent);
      setPlayers(['You', aiOpponent.getStrategyName()]);
    } else {
      setPlayers(['Player 1', 'Player 2']);
      setAi(null);
    }
  }, [mode]);

  // Timer
  useEffect(() => {
    if (!gameRunning) return;
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [gameRunning]);

  // Check if game is over
  useEffect(() => {
    if (matched.size === CARD_COUNT && gameRunning) {
      setGameRunning(false);
      soundManager.playWinSound();
      setTimeout(() => {
        const stats = GameUtils.calculateStats(moves, timer, CARD_COUNT / 2, CARD_COUNT / 2);
        const winner = player1Score > player2Score ? players[0] : (player2Score > player1Score ? players[1] : 'Tie');
        onGameOver({ winner, stats, player1Score, player2Score, players });
      }, 1000);
    }
  }, [matched, gameRunning, moves, timer, player1Score, player2Score, players, onGameOver, soundManager]);

  const handleCardFlip = useCallback((index) => {
    if (isProcessing || flipped.has(index) || matched.has(index) || !gameRunning || currentPlayer !== 0) {
      return;
    }

    const newFlipped = new Set(flipped);
    newFlipped.add(index);
    setFlipped(newFlipped);
    soundManager.playFlipSound();

    if (ai) {
      ai.observeCard(index, cards[index]);
    }

    if (newFlipped.size === 2) {
      checkMatch(newFlipped);
    }
  }, [flipped, matched, gameRunning, currentPlayer, cards, ai, isProcessing, soundManager]);

  const checkMatch = (flippedCards) => {
    setIsProcessing(true);
    const [first, second] = Array.from(flippedCards);

    setTimeout(() => {
      if (cards[first] === cards[second]) {
        // Match found
        soundManager.playMatchSound();
        setMatched(prev => new Set([...prev, first, second]));
        setPlayer1Score(prev => prev + 1);

        if (ai) {
          ai.recordMatch(cards[first], [first, second]);
        }

        setFlipped(new Set());
        setIsProcessing(false);
      } else {
        // No match
        soundManager.playMismatchSound();
        setFlipped(new Set());
        setMoves(prev => prev + 1);

        if (ai && currentPlayer === 0) {
          // Switch to AI turn
          setCurrentPlayer(1);
          setIsProcessing(false);
          setTimeout(() => {
            makeAIMove(flippedCards);
          }, AI_MOVE_DELAY);
        } else {
          setCurrentPlayer(1 - currentPlayer);
          setIsProcessing(false);
        }
      }
    }, 600);
  };

  const makeAIMove = (previousFlipped) => {
    if (!ai || !gameRunning) return;

    setIsProcessing(true);
    soundManager.playTurnSound();

    const move = ai.getMove(Array.from(new Set(cards.keys())).filter(i => !matched.has(i)));

    if (move && move.length === 2) {
      const [first, second] = move;
      const newFlipped = new Set([first, second]);
      setFlipped(newFlipped);

      ai.observeCard(first, cards[first]);
      ai.observeCard(second, cards[second]);

      setTimeout(() => {
        if (cards[first] === cards[second]) {
          soundManager.playMatchSound();
          setMatched(prev => new Set([...prev, first, second]));
          setPlayer2Score(prev => prev + 1);
          ai.recordMatch(cards[first], [first, second]);
          setFlipped(new Set());
          setCurrentPlayer(1); // AI keeps turn
          setIsProcessing(false);
        } else {
          soundManager.playMismatchSound();
          setFlipped(new Set());
          setMoves(prev => prev + 1);
          setCurrentPlayer(0); // Back to player
          setIsProcessing(false);
        }
      }, 600);
    }
  };

  return (
    <div className="game-screen">
      <GameInfo 
        player1Name={players[0]}
        player1Score={player1Score}
        player2Name={players[1]}
        player2Score={player2Score}
        timer={timer}
        moves={moves}
        currentPlayer={currentPlayer}
      />
      <GameBoard 
        cards={cards}
        flipped={flipped}
        matched={matched}
        onCardFlip={handleCardFlip}
      />
      <button className="btn btn-secondary" onClick={onBackToMenu}>
        ← Back to Menu
      </button>
    </div>
  );
}

export default GameScreen;
