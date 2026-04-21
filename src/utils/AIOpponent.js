export class AIOpponent {
  constructor(strategy = 'greedy') {
    this.strategy = strategy;
    this.memory = new Map();
    this.knownPairs = new Map();
    this.matchedPairs = new Set();
    this.difficulty = 1;
  }

  reset() {
    this.memory.clear();
    this.knownPairs.clear();
    this.matchedPairs.clear();
    this.difficulty = 1;
  }

  observeCard(position, value) {
    this.memory.set(position, value);

    if (!this.knownPairs.has(value)) {
      this.knownPairs.set(value, []);
    }
    this.knownPairs.get(value).push(position);
  }

  recordMatch(value, positions) {
    this.matchedPairs.add(value);
    this.difficulty += 0.1;
  }

  getUnmatchedKnownCards() {
    const unmatched = [];
    for (const [value, positions] of this.knownPairs) {
      if (!this.matchedPairs.has(value)) {
        unmatched.push({ value, positions: positions.filter(p => this.memory.has(p)) });
      }
    }
    return unmatched;
  }

  getGreedyMove(availablePositions) {
    const unmatched = this.getUnmatchedKnownCards();

    for (const { value, positions } of unmatched) {
      const available = positions.filter(p => availablePositions.includes(p));
      if (available.length === 2) {
        return [available[0], available[1]];
      }
    }

    // Random move
    if (availablePositions.length >= 2) {
      return [availablePositions[0], availablePositions[1]];
    }
    return null;
  }

  getProbabilisticMove(availablePositions) {
    const unmatched = this.getUnmatchedKnownCards();

    // 70% chance to use known pair if available
    if (Math.random() < 0.7 && unmatched.length > 0) {
      const { positions } = unmatched[Math.floor(Math.random() * unmatched.length)];
      const available = positions.filter(p => availablePositions.includes(p));
      if (available.length === 2) {
        return [available[0], available[1]];
      }
    }

    // Otherwise random
    if (availablePositions.length >= 2) {
      const shuffled = [...availablePositions].sort(() => Math.random() - 0.5);
      return [shuffled[0], shuffled[1]];
    }
    return null;
  }

  getMove(availablePositions) {
    if (this.strategy === 'greedy') {
      return this.getGreedyMove(availablePositions);
    } else {
      return this.getProbabilisticMove(availablePositions);
    }
  }

  getStrategyName() {
    return this.strategy === 'greedy' ? 'AI (Easy)' : 'AI (Hard)';
  }
}
