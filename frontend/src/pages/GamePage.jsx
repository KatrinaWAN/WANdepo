import React, { useState, useEffect } from "react";
import GameBoard from "../components/GameBoard";
import GameHeader from "../components/GameHeader";
import GameStats from "../components/GameStats";
import DifficultySelector from "../components/DifficultySelector";
import LevelSelectMenu from "../components/LevelSelectMenu";
import LevelCompleteModal from "../components/LevelCompleteModal";
import GameCompleteScreen from "../components/GameCompleteScreen";
import { toast } from "sonner";
import { LEVEL_CONFIGS, CARD_ICONS } from "../config/levels";
import { getThemeForLevel } from "../config/themes";
import { 
  saveLevelScore, 
  unlockNextLevel, 
  getLevelScore,
  isLevelUnlocked 
} from "../utils/progressManager";

export const GamePage = () => {
  const [screen, setScreen] = useState('menu'); // 'menu', 'levelSelect', 'game', 'gameComplete'
  const [difficulty, setDifficulty] = useState(null);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [theme, setTheme] = useState(null);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [wrongMoves, setWrongMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [levelComplete, setLevelComplete] = useState(false);
  const [gameLost, setGameLost] = useState(false);

  // Apply theme
  useEffect(() => {
    if (difficulty && currentLevel) {
      const levelTheme = getThemeForLevel(difficulty, currentLevel);
      setTheme(levelTheme);
      
      // Apply theme to CSS variables
      document.documentElement.style.setProperty('--primary', levelTheme.primary);
      document.documentElement.style.setProperty('--primary-light', levelTheme.primaryLight);
      document.documentElement.style.setProperty('--accent', levelTheme.accent);
      document.documentElement.style.setProperty('--gradient-primary', levelTheme.gradient);
    }
  }, [difficulty, currentLevel]);

  // Initialize game level
  const initializeLevel = (diff, level) => {
    const levelConfig = LEVEL_CONFIGS[diff][level - 1];
    const totalCards = levelConfig.rows * levelConfig.cols;
    const pairsNeeded = totalCards / 2;
    
    // Create pairs of cards
    const selectedIcons = CARD_ICONS.slice(0, pairsNeeded);
    const cardPairs = [...selectedIcons, ...selectedIcons];
    
    // Shuffle cards
    const shuffled = cardPairs
      .map((icon, index) => ({ id: index, icon, flipped: false }))
      .sort(() => Math.random() - 0.5);
    
    setCards(shuffled);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setWrongMoves(0);
    setTimeLeft(levelConfig.timeLimit);
    setGameStarted(true);
    setLevelComplete(false);
    setGameLost(false);
    setDifficulty(diff);
    setCurrentLevel(level);
    setScreen('game');
    
    toast.success(`Level ${level} started! Find all ${pairsNeeded} pairs!`);
  };

  // Select difficulty and go to level select
  const selectDifficulty = (diff) => {
    setDifficulty(diff);
    setScreen('levelSelect');
  };

  // Start specific level
  const startLevel = (level) => {
    if (!isLevelUnlocked(difficulty, level)) {
      toast.error("This level is locked! Complete previous levels first.");
      return;
    }
    initializeLevel(difficulty, level);
  };

  // Timer
  useEffect(() => {
    if (gameStarted && !gameWon && !gameLost && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStarted && !gameWon) {
      setGameLost(true);
      toast.error("Time's up! Game Over!");
    }
  }, [timeLeft, gameStarted, gameWon, gameLost]);

  // Check for win condition
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0 && !gameWon) {
      setGameWon(true);
      setGameStarted(false);
      
      // Save best score
      const currentScore = { moves, timeUsed: DIFFICULTY_CONFIGS[difficulty].timeLimit - timeLeft };
      const saved = localStorage.getItem(`memorymaster-best-${difficulty}`);
      
      if (!saved || JSON.parse(saved).moves > moves) {
        localStorage.setItem(`memorymaster-best-${difficulty}`, JSON.stringify(currentScore));
        setBestScore(currentScore);
        toast.success("New Best Score! 🎉");
      } else {
        toast.success("You Won! 🎊");
      }
    }
  }, [matchedCards, cards, moves, timeLeft, difficulty, gameWon]);

  // Handle card click
  const handleCardClick = (cardId) => {
    if (!gameStarted || gameWon || gameLost) return;
    if (flippedCards.includes(cardId)) return;
    if (matchedCards.includes(cardId)) return;
    if (flippedCards.length === 2) return;

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard.icon === secondCard.icon) {
        // Match found
        setTimeout(() => {
          setMatchedCards([...matchedCards, firstId, secondId]);
          setFlippedCards([]);
          toast.success("Match found! ✨", { duration: 1000 });
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Reset game
  const resetGame = () => {
    if (difficulty) {
      initializeGame(difficulty);
    } else {
      setDifficulty(null);
      setGameStarted(false);
    }
  };

  const goToMenu = () => {
    setDifficulty(null);
    setGameStarted(false);
    setGameWon(false);
    setGameLost(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col">
      <GameHeader onReset={resetGame} onMenu={goToMenu} showControls={difficulty !== null} />
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {!difficulty ? (
          <DifficultySelector onSelect={initializeGame} />
        ) : (
          <div className="w-full max-w-6xl space-y-6">
            <GameStats 
              moves={moves}
              timeLeft={timeLeft}
              matchedPairs={matchedCards.length / 2}
              totalPairs={cards.length / 2}
              bestScore={bestScore}
              gameLost={gameLost}
            />
            
            <GameBoard
              cards={cards}
              flippedCards={flippedCards}
              matchedCards={matchedCards}
              onCardClick={handleCardClick}
              difficulty={difficulty}
            />
          </div>
        )}
      </main>

      {gameWon && (
        <WinModal
          moves={moves}
          timeUsed={DIFFICULTY_CONFIGS[difficulty].timeLimit - timeLeft}
          difficulty={DIFFICULTY_CONFIGS[difficulty].name}
          onPlayAgain={resetGame}
          onMenu={goToMenu}
          isNewBest={bestScore && bestScore.moves === moves}
        />
      )}
    </div>
  );
};

export default GamePage;
