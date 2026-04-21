# 🎮 Memory Match Game

A fun and interactive memory matching game with intelligent AI opponents built with **React**. Test your memory skills against different difficulty levels!

## Features

- 🤖 **AI Opponents**: Play against easy or hard AI
- 👥 **Multiplayer**: Challenge your friends
- 🎮 **Responsive Design**: Works on desktop, tablet, and mobile
- 🔊 **Sound Effects**: Web Audio API for game sounds
- 📊 **Game Statistics**: Track your performance
- ✨ **Smooth Animations**: Card flip animations and effects

## Game Modes

1. **Play vs AI (Easy)** - Greedy AI that tries to match known cards
2. **Play vs AI (Hard)** - Probabilistic AI with random moves
3. **Play with Friend** - Two-player local multiplayer

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project directory**
```bash
cd /home/its_me_ashishy/Desktop/Game
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```

The app will automatically open at `http://localhost:3000` in your browser.

## How to Play

1. Select a game mode from the menu
2. Click cards to reveal them
3. Try to find matching pairs
4. In AI mode, the AI takes turns after you
5. First to match all pairs wins!

## Project Structure

```
Game/
├── src/
│   ├── components/
│   │   ├── ModeSelection.jsx      # Game mode selector
│   │   ├── GameScreen.jsx         # Main game logic
│   │   ├── GameBoard.jsx          # Card board
│   │   ├── Card.jsx               # Individual card
│   │   ├── GameInfo.jsx           # Score & timer display
│   │   └── GameOver.jsx           # Game end screen
│   ├── utils/
│   │   ├── GameUtils.js           # Utility functions
│   │   ├── AIOpponent.js          # AI logic
│   │   └── SoundManager.js        # Sound effects
│   ├── styles.css                 # Main styles
│   ├── App.jsx                    # Main app component
│   └── index.js                   # React entry point
├── public/
│   └── index.html                 # HTML template
├── package.json
└── README.md
```

## Development

The app uses React Hooks for state management and modern ES6+ JavaScript.

### Key Technologies
- **React 18** - UI framework
- **React Scripts** - Build tooling
- **Web Audio API** - Sound effects
- **CSS3** - Animations and styling

### Build for Production

```bash
npm run build
```

This creates a production-ready build in the `build/` directory.

## Gameplay Features

### Scoring
- Each matched pair earns 1 point
- First player/AI to match all pairs wins

### Statistics
- **Time**: Total game duration
- **Moves**: Number of card flips
- **Efficiency**: Moves to cards ratio
- **Time Per Pair**: Average time per matched pair

## Browser Support

Works on all modern browsers:
- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)

## Troubleshooting

### Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm start
```

### Module not found error
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## License

This project is open source and available under the MIT License.

---

**Enjoy the game! 🎮**
- 🔊 Sound Toggle: Toggle sound effects on/off
- ⚙️ Settings: Access game settings (bottom right)
- 🏠 Menu: Return to game mode selection

## Technical Details

### AI Strategies

#### Greedy Strategy
- Maintains a memory of all revealed cards
- Always tries to match if both cards of a pair are known
- When only one card is known, tries to match with random cards
- Progressively improves as difficulty increases

#### Probabilistic Strategy
- Uses Bayesian-like probability calculations
- Combines known information with calculated probabilities
- Adapts strategy based on partial information
- Difficulty increases as the game progresses
- Makes more intelligent decisions about card positions

### State Management
- Efficient data structures (Sets, Maps) for O(1) lookups
- Game state saved to localStorage
- Complete AI memory serialization for game resumption

### Architecture
- **game.js**: Core game logic and state management
- **ai.js**: AI opponent logic with strategy implementations
- **sounds.js**: Web Audio API-based sound generation
- **utils.js**: Utility functions and helpers
- **styles.css**: Responsive styling with animations
- **index.html**: HTML structure

## Browser Compatibility
- Chrome/Edge: Full support including Web Audio
- Firefox: Full support
- Safari: Full support (with potential limitations on Web Audio)
- Mobile browsers: Fully responsive

## Game Statistics
The game tracks:
- **Moves**: Total number of card flips
- **Time**: Elapsed game time
- **Efficiency**: Percentage of successful matches
- **Time per Pair**: Average time to complete each pair

## Tips for Winning

### Against Greedy AI
- The AI gets better as more cards are revealed
- Try to win before the AI learns the board
- Use quick flips to stay ahead

### Against Probabilistic AI
- It makes intelligent decisions based on partial information
- The longer the game, the harder it gets
- Perfect strategy is required to beat at higher levels

### Multiplayer Tips
- Pay attention to where cards are placed
- Remember card positions from other players' turns
- Use pattern recognition to gain advantage

## Local Development

Simply open `index.html` in a modern web browser. No server or build process required!

```bash
# Option 1: Direct file open
open index.html

# Option 2: Using a local server (Python 3)
python -m http.server 8000

# Option 3: Using VS Code Live Server
# Install "Live Server" extension and right-click index.html > Open with Live Server
```

## Game Balance
- **12 Cards**: Perfect for beginners
- **16 Cards**: Good for casual play
- **20 Cards**: Challenge for experienced players

## Scoring System
- Each matched pair = 1 point for the player who made the match
- In AI mode, you compete against the AI
- In multiplayer mode, last match made wins

## Future Enhancements
- Leaderboard system
- Different card themes
- Timed challenges
- Power-ups
- Network multiplayer
- AI difficulty levels
- Custom card sets
- Daily challenges

## License
This game is free to use and modify for personal and educational purposes.

## Credits
Created with ❤️ as a demonstration of:
- Game development with vanilla JavaScript
- AI algorithm implementation
- Web Audio API usage
- LocalStorage for persistence
- Responsive design principles
- CSS animations and 3D effects

Enjoy the game! 🎮✨
