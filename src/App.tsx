import { useEffect, useState } from 'react';
import { socket } from './socket';
import { FeudBoard } from './components/FeudBoard';
import { Leaderboard } from './components/Leaderboard';
import { GameInput } from './components/GameInput';
import { Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface GameState {
  question: string;
  answers: { text: string; points: number; revealed: boolean }[];
  leaderboard: { id: string; name: string; score: number }[];
}

function App() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'wrong', points?: number } | null>(null);

  useEffect(() => {
    socket.on('game_state', (state: GameState) => {
      setGameState(state);
    });

    socket.on('guess_correct', (data) => {
      if (data.player.id === socket.id) {
        setFeedback({ type: 'success', points: data.points });
        setTimeout(() => setFeedback(null), 2000);
      }
    });

    socket.on('guess_wrong', () => {
      setFeedback({ type: 'wrong' });
      setTimeout(() => setFeedback(null), 1000);
    });

    return () => {
      socket.off('game_state');
      socket.off('guess_correct');
      socket.off('guess_wrong');
    };
  }, []);

  const handleNameSave = (name: string) => {
    socket.emit('set_name', name);
    setPlayerName(name);
  };

  const handleGuess = (guess: string) => {
    socket.emit('submit_guess', guess);
  };

  if (!gameState) {
    return (
      <div className="flex items-center justify-center min-h-screen text-2xl animate-pulse text-slate-500 font-bold">
        Connecting to Game Server...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-6 lg:p-8 max-w-7xl mx-auto gap-6 lg:gap-8 transition-all">
      <header className="flex flex-col md:flex-row justify-between items-center clean-panel bg-white p-4 lg:px-8 mt-2">
        <h1 className="title-font text-3xl md:text-4xl font-bold tracking-tight text-slate-800 flex items-center gap-3">
          <div className="bg-yellow-400 p-2 rounded-lg">
            <Layers className="w-6 h-6 md:w-8 md:h-8 text-slate-900" />
          </div>
          Promo<span className="text-yellow-600">Feud</span>
        </h1>
        <div className="flex items-center gap-4 mt-4 md:mt-0 w-full md:w-auto">
          {!playerName ? (
            <div className="flex gap-2 relative z-10 w-full md:max-w-xs">
              <input
                type="text"
                placeholder="Enter your name to rank..."
                className="bg-slate-50 border-2 border-slate-200 rounded-lg px-4 py-2 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 w-full transition-colors font-medium text-lg"
                onKeyDown={e => {
                  if (e.key === 'Enter') handleNameSave(e.currentTarget.value)
                }}
              />
            </div>
          ) : (
            <div className="text-lg md:text-xl font-medium flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200">
              <span className="text-slate-500">Playing as:</span>
              <span className="font-bold text-slate-900">{playerName}</span>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 relative">
        <AnimatePresence>
          {feedback && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, y: -50 }}
              exit={{ scale: 0, opacity: 0 }}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 text-5xl md:text-6xl font-black pointer-events-none drop-shadow-xl ${feedback.type === 'success' ? 'text-green-500' : 'text-red-500'}`}
              style={{ textShadow: feedback.type === 'success' ? '0 4px 10px rgba(0,0,0,0.1)' : '0 4px 10px rgba(0,0,0,0.1)' }}
            >
              {feedback.type === 'success' ? `+${feedback.points} POINTS!` : 'X'}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
          <FeudBoard question={gameState.question} answers={gameState.answers} />
          <GameInput onSubmit={handleGuess} />
        </div>

        <div className="lg:col-span-1 h-[400px] lg:h-auto">
          <Leaderboard data={gameState.leaderboard} currentId={socket.id || ''} />
        </div>
      </main>
    </div>
  );
}

export default App;
