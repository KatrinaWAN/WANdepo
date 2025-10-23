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
    if (gameStarted && !levelComplete && !gameLost && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && gameStarted && !levelComplete) {
      setGameLost(true);
      setGameStarted(false);
      toast.error("Time's up! Try again!");
    }
  }, [timeLeft, gameStarted, levelComplete, gameLost]);

  // Check for level complete
  useEffect(() => {
    if (matchedCards.length === cards.length && cards.length > 0 && !levelComplete && gameStarted) {
      setLevelComplete(true);
      setGameStarted(false);
      
      const levelConfig = LEVEL_CONFIGS[difficulty][currentLevel - 1];
      const timeUsed = levelConfig.timeLimit - timeLeft;
      const isPerfect = wrongMoves === 0;
      
      // Save score and check if new best
      const result = saveLevelScore(difficulty, currentLevel, moves, timeUsed, isPerfect);
      
      // Unlock next level
      unlockNextLevel(difficulty, currentLevel);
      
      // Calculate achievements
      const achievements = [];
      
      if (isPerfect) {
        achievements.push({
          icon: "🎯",
          title: "Perfect Memory!",
          subtitle: "No wrong moves!"
        });
      }
      
      if (timeLeft > levelConfig.timeLimit * 0.5) {
        achievements.push({
          icon: "⚡",
          title: "Sharp Focus!",
          subtitle: "Finished with time to spare!"
        });
      }
      
      if (result.isNewBest) {
        achievements.push({
          icon: "🏆",
          title: "New Record!",
          subtitle: "Beat your previous best!"
        });
      }
      
      // Show achievements
      if (achievements.length > 0) {
        setTimeout(() => {
          achievements.forEach((ach, index) => {
            setTimeout(() => {
              toast.success(ach.title, { duration: 2000 });
            }, index * 500);
          });
        }, 1000);
      }
    }
  }, [matchedCards, cards, moves, wrongMoves, timeLeft, difficulty, currentLevel, levelComplete, gameStarted]);

  // Handle card click
  const handleCardClick = (cardId) => {
    if (!gameStarted || levelComplete || gameLost) return;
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
        setWrongMoves(wrongMoves + 1);
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Navigation functions
  const goToMenu = () => {
    setScreen('menu');
    setDifficulty(null);
    setGameStarted(false);
    setLevelComplete(false);
    setGameLost(false);
  };

  const goToLevelSelect = () => {
    setScreen('levelSelect');
    setGameStarted(false);
    setLevelComplete(false);
    setGameLost(false);
  };

  const handleNextLevel = () => {
    const nextLevel = currentLevel + 1;
    if (nextLevel <= 10) {
      initializeLevel(difficulty, nextLevel);
    } else {
      // All levels complete
      setScreen('gameComplete');
    }
  };

  const handleRetryLevel = () => {
    initializeLevel(difficulty, currentLevel);
  };

  const handlePlayAgainComplete = () => {
    setCurrentLevel(1);
    goToLevelSelect();
  };

  // Get current level config
  const getCurrentLevelConfig = () => {
    if (!difficulty || !currentLevel) return null;
    return LEVEL_CONFIGS[difficulty][currentLevel - 1];
  };

  const levelConfig = getCurrentLevelConfig();
  const bestScore = levelConfig ? getLevelScore(difficulty, currentLevel) : null;

  return (
    <div className="min-h-screen w-full flex flex-col">
      {screen === 'game' && (
        <GameHeader 
          onReset={handleRetryLevel} 
          onMenu={goToLevelSelect} 
          showControls={true}
          levelInfo={`Level ${currentLevel}`}
        />
      )}
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {screen === 'menu' && (
          <DifficultySelector onSelect={selectDifficulty} />
        )}

        {screen === 'levelSelect' && difficulty && theme && (
          <LevelSelectMenu
            difficulty={difficulty}
            onSelectLevel={startLevel}
            onBack={goToMenu}
            theme={theme}
          />
        )}

        {screen === 'game' && levelConfig && (
          <div className="w-full max-w-6xl space-y-6">
            <GameStats 
              moves={moves}
              timeLeft={timeLeft}
              matchedPairs={matchedCards.length / 2}
              totalPairs={cards.length / 2}
              bestScore={bestScore}
              gameLost={gameLost}
              level={currentLevel}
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

        {screen === 'gameComplete' && (
          <GameCompleteScreen
            difficulty={difficulty}
            onMenu={goToMenu}
            onPlayAgain={handlePlayAgainComplete}
          />
        )}
      </main>

      {levelComplete && levelConfig && (
        <LevelCompleteModal
          level={currentLevel}
          moves={moves}
          timeUsed={levelConfig.timeLimit - timeLeft}
          difficulty={difficulty}
          achievements={[
            wrongMoves === 0 && { icon: "🎯", title: "Perfect Memory!", subtitle: "No wrong moves!" },
            timeLeft > levelConfig.timeLimit * 0.5 && { icon: "⚡", title: "Sharp Focus!", subtitle: "Finished with time to spare!" },
          ].filter(Boolean)}
          isNewBest={bestScore && bestScore.moves > moves}
          onNextLevel={handleNextLevel}
          onRetry={handleRetryLevel}
          onMenu={goToLevelSelect}
          hasNextLevel={currentLevel < 10}
        />
      )}
    </div>
  );
};

export default GamePage;
