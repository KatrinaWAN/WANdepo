import React, { useState, useEffect } from "react";
import GameBoard from "../components/GameBoard";
import GameHeader from "../components/GameHeader";
import GameStats from "../components/GameStats";
import DifficultySelector from "../components/DifficultySelector";
import LevelSelectMenu from "../components/LevelSelectMenu";
import LevelCompleteModal from "../components/LevelCompleteModal";
import GameCompleteScreen from "../components/GameCompleteScreen";
import ProfileBar from "../components/ProfileBar";
import StatsScreen from "../components/StatsScreen";
import GameModeSelector from "../components/GameModeSelector";
import LevelUpModal from "../components/LevelUpModal";
import AchievementToast from "../components/AchievementToast";
import ComboDisplay from "../components/ComboDisplay";
import CustomizeScreen from "../components/CustomizeScreen";
import SettingsScreen from "../components/SettingsScreen";
import WeeklyChallengeCard from "../components/WeeklyChallengeCard";
import ResumeSessionCard from "../components/ResumeSessionCard";
import OfflineIndicator from "../components/OfflineIndicator";
import { toast } from "sonner";
import { LEVEL_CONFIGS, ICON_PACKS, GAME_MODES } from "../config/levels";
import { getThemeForLevel } from "../config/themes";
import { 
  saveLevelScore, 
  unlockNextLevel, 
  getLevelScore,
  isLevelUnlocked,
  addXP,
  updateDailyStreak,
  getXPData,
  updateStats,
  checkAchievements,
} from "../utils/progressManager";
import {
  saveSession,
  loadSession,
  clearSession,
  checkAdaptiveDifficulty,
  trackPerformance,
  getSettings,
  updateWeeklyChallengeScore,
  getWeeklyChallenge,
} from "../utils/adaptiveSystem";

export const GamePage = () => {
  const [screen, setScreen] = useState('menu');
  const [difficulty, setDifficulty] = useState(null);
  const [gameMode, setGameMode] = useState('classic');
  const [currentLevel, setCurrentLevel] = useState(1);
  const [theme, setTheme] = useState(null);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [wrongMoves, setWrongMoves] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [levelComplete, setLevelComplete] = useState(false);
  const [gameLost, setGameLost] = useState(false);
  const [xpGained, setXpGained] = useState(null);
  const [levelUpData, setLevelUpData] = useState(null);
  const [achievements, setAchievements] = useState([]);
  const [neuroBotMessage, setNeuroBotMessage] = useState(null);
  const [activeIconPack, setActiveIconPack] = useState('emoji');
  const [showFocusPreview, setShowFocusPreview] = useState(false);
  const [savedSession, setSavedSession] = useState(null);
  const [isWeeklyChallenge, setIsWeeklyChallenge] = useState(false);
  const [adaptiveMessage, setAdaptiveMessage] = useState(null);

  // Update daily streak on mount
  useEffect(() => {
    updateDailyStreak();
    
    // Check for saved session
    const session = loadSession();
    if (session) {
      setSavedSession(session);
    }
  }, []);

  // Apply theme
  useEffect(() => {
    if (difficulty && currentLevel) {
      const levelTheme = getThemeForLevel(difficulty, currentLevel);
      setTheme(levelTheme);
      
      document.documentElement.style.setProperty('--primary', levelTheme.primary);
      document.documentElement.style.setProperty('--primary-light', levelTheme.primaryLight);
      document.documentElement.style.setProperty('--accent', levelTheme.accent);
      document.documentElement.style.setProperty('--gradient-primary', levelTheme.gradient);
    }
  }, [difficulty, currentLevel]);

  // Initialize game level with adaptive difficulty
  const initializeLevel = (diff, level, mode = 'classic', isChallenge = false) => {
    const levelConfig = LEVEL_CONFIGS[diff][level - 1];
    const totalCards = levelConfig.rows * levelConfig.cols;
    const pairsNeeded = totalCards / 2;
    
    // Get icon pack
    const iconPack = ICON_PACKS[activeIconPack];
    const selectedIcons = iconPack.icons.slice(0, pairsNeeded);
    const cardPairs = [...selectedIcons, ...selectedIcons];
    
    // Shuffle cards
    let shuffled = cardPairs
      .map((icon, index) => ({ id: index, icon, flipped: false }))
      .sort(() => Math.random() - 0.5);
    
    // Apply mode effects
    if (mode === 'mirror') {
      const rows = levelConfig.rows;
      const cols = levelConfig.cols;
      const mirrored = [];
      for (let r = 0; r < rows; r++) {
        const row = shuffled.slice(r * cols, (r + 1) * cols);
        mirrored.push(...row.reverse());
      }
      shuffled = mirrored;
    }
    
    // Calculate time limit with adaptive difficulty
    let timeLimit = levelConfig.timeLimit;
    if (mode === 'speed') {
      timeLimit = Math.floor(timeLimit * GAME_MODES.speed.timeMultiplier);
    }
    
    // Check adaptive difficulty
    const settings = getSettings();
    if (settings.adaptiveDifficulty) {
      const adaptive = checkAdaptiveDifficulty();
      if (adaptive.shouldAdjust) {
        timeLimit = Math.floor(timeLimit * adaptive.timeModifier);
        setAdaptiveMessage(adaptive.message);
        setTimeout(() => {
          toast.info(adaptive.message, { duration: 3000 });
        }, 500);
      }
    }
    
    setCards(shuffled);
    setFlippedCards([]);
    setMatchedCards([]);
    setMoves(0);
    setWrongMoves(0);
    setCombo(0);
    setMaxCombo(0);
    setTimeLeft(timeLimit);
    setGameStarted(true);
    setLevelComplete(false);
    setGameLost(false);
    setDifficulty(diff);
    setCurrentLevel(level);
    setGameMode(mode);
    setScreen('game');
    setXpGained(null);
    setAchievements([]);
    setIsWeeklyChallenge(isChallenge);
    
    // Save session
    saveSession({
      difficulty: diff,
      currentLevel: level,
      gameMode: mode,
    });
    
    // Focus mode preview
    if (mode === 'focus') {
      setShowFocusPreview(true);
      setTimeout(() => {
        setShowFocusPreview(false);
      }, GAME_MODES.focus.previewTime);
    }
    
    toast.success(`Level ${level} started! Find all ${pairsNeeded} pairs!`);
  };

  const selectDifficulty = (diff) => {
    setDifficulty(diff);
    setScreen('modeSelect');
  };

  const selectGameMode = (mode) => {
    setGameMode(mode);
    setScreen('levelSelect');
  };

  const startLevel = (level) => {
    if (!isLevelUnlocked(difficulty, level)) {
      toast.error("This level is locked! Complete previous levels first.");
      return;
    }
    initializeLevel(difficulty, level, gameMode);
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
      const totalPairs = cards.length / 2;
      const accuracy = (totalPairs / moves) * 100;
      
      // Track performance for adaptive difficulty
      trackPerformance(accuracy, timeUsed, currentLevel);
      
      // Update weekly challenge if applicable
      if (isWeeklyChallenge) {
        updateWeeklyChallengeScore(moves, timeUsed);
      }
      
      // Save score
      const result = saveLevelScore(difficulty, currentLevel, moves, timeUsed, isPerfect, maxCombo);
      
      // Update stats
      updateStats(moves, timeUsed, isPerfect, totalPairs);
      
      // Calculate XP
      const timeBonus = Math.max(0, timeLeft * 2);
      const xpResult = addXP(levelConfig.xp, maxCombo, isPerfect, timeBonus);
      setXpGained(xpResult);
      
      // Check for level up
      if (xpResult.leveledUp) {
        setLevelUpData({
          newLevel: xpResult.newLevel,
          totalXP: xpResult.totalXP,
        });
      }
      
      // Unlock next level
      unlockNextLevel(difficulty, currentLevel);
      
      // Clear session
      clearSession();
      
      // Check achievements
      const newAchievements = checkAchievements({
        isPerfect,
        timeUsed,
        moves,
        combo: maxCombo,
        timeLeft,
        totalTime: levelConfig.timeLimit,
      });
      
      if (newAchievements.length > 0) {
        setAchievements(newAchievements);
      }
      
      // NeuroBot message
      const messages = [
        isPerfect && "Excellent! Perfect memory recall!",
        timeLeft > levelConfig.timeLimit * 0.7 && "Lightning fast! Your reaction time is improving!",
        maxCombo >= 3 && "Great pattern recognition! You're finding strategies.",
        moves === totalPairs && "Optimal performance! Every move counted!",
        "Keep training your brain daily for best results!",
      ].filter(Boolean);
      
      setNeuroBotMessage(messages[Math.floor(Math.random() * messages.length)]);
    }
  }, [matchedCards, cards, moves, wrongMoves, timeLeft, difficulty, currentLevel, levelComplete, gameStarted, maxCombo, isWeeklyChallenge]);

  // Handle card click
  const handleCardClick = (cardId) => {
    if (!gameStarted || levelComplete || gameLost) return;
    if (showFocusPreview) return; // Can't click during focus preview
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
          const newCombo = combo + 1;
          setCombo(newCombo);
          if (newCombo > maxCombo) setMaxCombo(newCombo);
          toast.success(newCombo > 1 ? `${newCombo}x Combo! ✨` : "Match found! ✨", { duration: 1000 });
        }, 500);
      } else {
        // No match
        setWrongMoves(wrongMoves + 1);
        setCombo(0);
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  // Navigation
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
  };

  const handleNextLevel = () => {
    const nextLevel = currentLevel + 1;
    if (nextLevel <= 10) {
      initializeLevel(difficulty, nextLevel, gameMode);
    } else {
      setScreen('gameComplete');
    }
  };

  const handleRetryLevel = () => {
    initializeLevel(difficulty, currentLevel, gameMode);
  };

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
          levelInfo={`Level ${currentLevel} - ${GAME_MODES[gameMode].name}`}
        />
      )}
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {screen === 'menu' && (
          <div className="w-full max-w-4xl space-y-6">
            <ProfileBar onClick={() => setScreen('stats')} />
            
            {savedSession && (
              <ResumeSessionCard
                session={savedSession}
                onResume={() => {
                  setDifficulty(savedSession.difficulty);
                  setCurrentLevel(savedSession.currentLevel);
                  setGameMode(savedSession.gameMode);
                  initializeLevel(savedSession.difficulty, savedSession.currentLevel, savedSession.gameMode);
                  setSavedSession(null);
                }}
                onDismiss={() => {
                  clearSession();
                  setSavedSession(null);
                }}
              />
            )}
            
            <WeeklyChallengeCard
              onStart={() => {
                const challenge = getWeeklyChallenge();
                setIsWeeklyChallenge(true);
                initializeLevel(challenge.difficulty, challenge.level, 'classic', true);
              }}
            />
            
            <DifficultySelector onSelect={selectDifficulty} />
            
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => setScreen('stats')}
                className="glass-card rounded-2xl p-4 hover:scale-105 transition-all ripple-effect"
              >
                <div className="text-3xl mb-2">📊</div>
                <div className="font-semibold text-foreground text-sm">Brain Stats</div>
              </button>
              <button
                onClick={() => setScreen('customize')}
                className="glass-card rounded-2xl p-4 hover:scale-105 transition-all ripple-effect"
              >
                <div className="text-3xl mb-2">🎨</div>
                <div className="font-semibold text-foreground text-sm">Customize</div>
              </button>
              <button
                onClick={() => setScreen('settings')}
                className="glass-card rounded-2xl p-4 hover:scale-105 transition-all ripple-effect"
              >
                <div className="text-3xl mb-2">⚙️</div>
                <div className="font-semibold text-foreground text-sm">Settings</div>
              </button>
            </div>
          </div>
        )}

        {screen === 'stats' && <StatsScreen onClose={goToMenu} />}
        
        {screen === 'settings' && <SettingsScreen onClose={goToMenu} />}
        
        {screen === 'customize' && (
          <CustomizeScreen 
            onClose={goToMenu}
            activeIconPack={activeIconPack}
            onSelectIconPack={setActiveIconPack}
          />
        )}

        {screen === 'modeSelect' && (
          <GameModeSelector
            onSelectMode={selectGameMode}
            onBack={goToMenu}
          />
        )}

        {screen === 'levelSelect' && difficulty && theme && (
          <LevelSelectMenu
            difficulty={difficulty}
            onSelectLevel={startLevel}
            onBack={() => setScreen('modeSelect')}
            theme={theme}
          />
        )}

        {screen === 'game' && levelConfig && (
          <div className="w-full max-w-6xl space-y-6">
            {combo > 1 && <ComboDisplay combo={combo} />}
            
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
              flippedCards={showFocusPreview ? cards.map(c => c.id) : flippedCards}
              matchedCards={matchedCards}
              onCardClick={handleCardClick}
              difficulty={difficulty}
              mode={gameMode}
            />
            
            {showFocusPreview && (
              <div className="text-center text-xl font-semibold text-accent animate-pulse">
                Memorize the cards! ⏱️
              </div>
            )}
          </div>
        )}

        {screen === 'gameComplete' && (
          <GameCompleteScreen
            difficulty={difficulty}
            onMenu={goToMenu}
            onPlayAgain={() => {
              setCurrentLevel(1);
              setScreen('levelSelect');
            }}
          />
        )}
      </main>

      {levelComplete && levelConfig && (
        <>
          <LevelCompleteModal
            level={currentLevel}
            moves={moves}
            timeUsed={levelConfig.timeLimit - timeLeft}
            difficulty={difficulty}
            achievements={achievements}
            isNewBest={bestScore && bestScore.moves > moves}
            onNextLevel={handleNextLevel}
            onRetry={handleRetryLevel}
            onMenu={goToLevelSelect}
            hasNextLevel={currentLevel < 10}
            xpGained={xpGained}
            neuroBotMessage={neuroBotMessage}
          />
          
          {levelUpData && (
            <LevelUpModal
              newLevel={levelUpData.newLevel}
              totalXP={levelUpData.totalXP}
              onClose={() => setLevelUpData(null)}
            />
          )}
        </>
      )}
      
      {achievements.map((achievement, index) => (
        <AchievementToast
          key={index}
          achievement={achievement}
          delay={index * 1000}
        />
      ))}
      
      <OfflineIndicator />
    </div>
  );
};

export default GamePage;
