import { useEffect, useState } from 'react';
import { socket } from './socket';
import { FeudBoard } from './components/FeudBoard';
import type { Answer } from './components/FeudBoard';
import { Leaderboard } from './components/Leaderboard';
import { GameInput } from './components/GameInput';
import { RegistrationScreen } from './components/RegistrationScreen';
import { IntermissionScreen } from './components/IntermissionScreen';
import { LobbyScreen } from './components/LobbyScreen';
import { Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface GameState {
  phase: 'LOBBY' | 'ROUND_ACTIVE' | 'ROUND_OVER';
  question: string;
  answers: Answer[];
  leaderboard: Player[];
  playerCount: number;
}

function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'wrong' | 'close', points?: number, message?: string } | null>(null);
  const [roundCountdown, setRoundCountdown] = useState<number>(0);
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    socket.on('game_state', (state: GameState) => {
      setGameState(state);
    });

    socket.on('round_countdown', (count: number) => {
      setRoundCountdown(count);
    });

    socket.on('guess_correct', (data) => {
      if (data.player.id === socket.id) {
        setFeedback({ type: 'success', points: data.points });
        setTimeout(() => setFeedback(null), 2000);
      }
    });

    socket.on('guess_so_close', (data) => {
      setFeedback({ type: 'close', message: data.message });
      setTimeout(() => setFeedback(null), 1500);
    });

    socket.on('guess_wrong', () => {
      setFeedback({ type: 'wrong' });
      setTimeout(() => setFeedback(null), 1000);
    });

    return () => {
      socket.off('game_state');
      socket.off('round_countdown');
      socket.off('guess_correct');
      socket.off('guess_so_close');
      socket.off('guess_wrong');
    };
  }, []);

  const handleNameSubmit = (name: string) => {
    socket.emit('set_name', name);
    setPlayerName(name);
    setHasJoined(true);
  };

  const handleGuess = (guess: string) => {
    socket.emit('submit_guess', guess);
  };

  if (!gameState) {
    return (
      <div className="flex items-center justify-center h-screen text-2xl animate-pulse text-blue-500 font-bold bg-[#07050a]">
        Connecting to Game Server...
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col relative bg-[#07050a] text-white overflow-hidden">
      {/* Step 1: Registration (before everything) */}
      <AnimatePresence>
        {!hasJoined && (
          <RegistrationScreen onSubmitName={handleNameSubmit} />
        )}
      </AnimatePresence>

      {/* Step 2: Lobby (after registration, before quiz starts) */}
      <AnimatePresence>
        {hasJoined && gameState.phase === 'LOBBY' && (
          <LobbyScreen playerName={playerName} playerCount={gameState.playerCount} />
        )}
      </AnimatePresence>

      {/* Step 3: Intermission between rounds */}
      <AnimatePresence>
        {gameState.phase === 'ROUND_OVER' && hasJoined && (
          <IntermissionScreen
            leaderboard={gameState.leaderboard}
            currentId={socket.id || ''}
            countdown={roundCountdown}
          />
        )}
      </AnimatePresence>

      {/* Game UI (blurred when lobby/registration/intermission is showing) */}
      <div className={`flex flex-col p-3 md:p-4 lg:p-6 max-w-7xl mx-auto gap-3 lg:gap-4 transition-all w-full h-screen overflow-hidden ${!hasJoined || gameState.phase !== 'ROUND_ACTIVE' ? 'blur-md pointer-events-none' : ''}`}>
        <header className="flex flex-col md:flex-row justify-between items-center clean-panel p-3 lg:px-6 shrink-0">
          <h1 className="title-font text-3xl md:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            <div className="bg-[#1a1625] p-2 rounded-lg border border-[#2a2444] shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <Layers className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
            </div>
            Promo<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Feud</span>
          </h1>
          <div className="flex items-center gap-4 mt-4 md:mt-0 w-full md:w-auto">
            {playerName && (
              <div className="text-lg md:text-xl font-medium flex items-center gap-2 bg-[#1a1625] px-4 py-2 rounded-lg border border-[#2a2444]">
                <span className="text-gray-400">Playing as:</span>
                <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">{playerName}</span>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-4 relative min-h-0">
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ scale: 0, opacity: 0, y: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  y: -50,
                  x: feedback.type === 'wrong' ? [-10, 10, -10, 10, 0] : 0
                }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-5xl md:text-6xl font-black pointer-events-none drop-shadow-xl text-center flex flex-col items-center
                  ${feedback.type === 'success' ? 'text-green-400' :
                    feedback.type === 'close' ? 'text-yellow-400' : 'text-red-500'}`}
                style={{
                  textShadow: feedback.type === 'success' ? '0 0 30px rgba(74,222,128,0.5)' :
                    feedback.type === 'close' ? '0 0 30px rgba(250,204,21,0.5)' :
                      '0 0 30px rgba(239,68,68,0.5)'
                }}
              >
                {feedback.type === 'success' && `+${feedback.points} POINTS!`}
                {feedback.type === 'close' && feedback.message}
                {feedback.type === 'wrong' && 'X'}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="lg:col-span-2 flex flex-col gap-3 lg:gap-4 min-h-0">
            <FeudBoard question={gameState.question} answers={gameState.answers} />
            <GameInput onSubmit={handleGuess} />
          </div>

          <div className="lg:col-span-1 min-h-0">
            <Leaderboard data={gameState.leaderboard} currentId={socket.id || ''} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

