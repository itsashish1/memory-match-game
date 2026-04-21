export class GameUtils {
  static shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  static generateCardPairs(count) {
    const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🐦', '🐤', '🦆'];
    const selected = emojis.slice(0, count / 2);
    return GameUtils.shuffle([...selected, ...selected]);
  }

  static formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  static calculateStats(moves, timeInSeconds, pairsMatched, totalPairs) {
    const efficiency = totalPairs > 0 ? ((totalPairs * 2) / moves * 100).toFixed(1) : 0;
    const timePerPair = totalPairs > 0 ? (timeInSeconds / totalPairs).toFixed(1) : 0;

    return {
      moves,
      time: GameUtils.formatTime(timeInSeconds),
      pairs: pairsMatched,
      efficiency: efficiency + '%',
      timePerPair: timePerPair + 's'
    };
  }

  static isMobile() {
    return window.innerWidth <= 768;
  }

  static deepCopy(obj) {
    return JSON.parse(JSON.stringify(obj));
  }
}
