import { useEffect, useState } from 'react';
import { socket } from '../socket';
import { Leaderboard } from '../components/Leaderboard';
import { Layers, Play, Lightbulb, SkipForward, Users, Radio } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Answer } from '../components/FeudBoard';
import type { Player } from '../App';

interface ProctorGameState {
    phase: 'LOBBY' | 'ROUND_ACTIVE' | 'ROUND_OVER';
    question: string;
    answers: Answer[];
    leaderboard: Player[];
    playerCount: number;
}

export function ProctorPanel() {
    const [gameState, setGameState] = useState<ProctorGameState | null>(null);

    useEffect(() => {
        socket.on('game_state', (state: ProctorGameState) => {
            setGameState(state);
        });

        return () => {
            socket.off('game_state');
        };
    }, []);

    const handleStartGame = () => {
        socket.emit('admin_start_game');
    };

    const handleHint = () => {
        socket.emit('admin_hint');
    };

    const handleSkip = () => {
        socket.emit('admin_skip_question');
    };

    if (!gameState) {
        return (
            <div className="flex items-center justify-center h-screen text-2xl animate-pulse text-blue-500 font-bold bg-[#07050a]">
                Connecting to Game Server...
            </div>
        );
    }

    const phaseLabel = gameState.phase === 'LOBBY' ? 'LOBBY' : gameState.phase === 'ROUND_ACTIVE' ? 'LIVE' : 'ROUND OVER';
    const phaseColor = gameState.phase === 'LOBBY' ? 'text-yellow-400' : gameState.phase === 'ROUND_ACTIVE' ? 'text-green-400' : 'text-orange-400';

    return (
        <div className="h-screen flex flex-col bg-[#07050a] text-white overflow-hidden">
            {/* Header */}
            <header className="flex items-center justify-between clean-panel p-3 lg:px-6 mx-3 mt-3 shrink-0">
                <h1 className="title-font text-2xl md:text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                    <div className="bg-[#1a1625] p-2 rounded-lg border border-[#2a2444]">
                        <Layers className="w-5 h-5 md:w-6 md:h-6 text-blue-400" />
                    </div>
                    Promo<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Feud</span>
                    <span className="text-sm font-medium text-gray-500 ml-2">PROCTOR</span>
                </h1>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-[#1a1625] px-3 py-1.5 rounded-lg border border-[#2a2444]">
                        <Users className="w-4 h-4 text-purple-400" />
                        <span className="text-gray-300 font-medium text-sm">{gameState.playerCount} players</span>
                    </div>
                    <div className="flex items-center gap-2 bg-[#1a1625] px-3 py-1.5 rounded-lg border border-[#2a2444]">
                        <Radio className={`w-4 h-4 ${phaseColor}`} />
                        <span className={`font-bold text-sm ${phaseColor}`}>{phaseLabel}</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 p-3 min-h-0">
                {/* Left: Controls + Question */}
                <div className="lg:col-span-2 flex flex-col gap-3 min-h-0">
                    {/* Admin Controls */}
                    <div className="clean-panel p-4 shrink-0">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Game Controls</h3>
                        <div className="flex gap-3 flex-wrap">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleStartGame}
                                disabled={gameState.phase !== 'LOBBY'}
                                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.3)] disabled:opacity-30 disabled:cursor-not-allowed border border-green-400/30 transition-opacity"
                            >
                                <Play className="w-4 h-4" />
                                Start Quiz
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleHint}
                                disabled={gameState.phase !== 'ROUND_ACTIVE'}
                                className="bg-gradient-to-r from-yellow-600 to-amber-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(234,179,8,0.3)] disabled:opacity-30 disabled:cursor-not-allowed border border-yellow-400/30 transition-opacity"
                            >
                                <Lightbulb className="w-4 h-4" />
                                Reveal Hint
                            </motion.button>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleSkip}
                                disabled={gameState.phase !== 'ROUND_ACTIVE'}
                                className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(234,88,12,0.3)] disabled:opacity-30 disabled:cursor-not-allowed border border-orange-400/30 transition-opacity"
                            >
                                <SkipForward className="w-4 h-4" />
                                Skip Question
                            </motion.button>
                        </div>
                    </div>

                    {/* Current Question View */}
                    <div className="clean-panel p-4 flex-1 min-h-0 overflow-y-auto">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Current Question</h3>
                        {gameState.phase === 'LOBBY' ? (
                            <div className="flex items-center justify-center h-32 text-gray-600 text-lg">
                                Game has not started yet. Press "Start Quiz" to begin.
                            </div>
                        ) : (
                            <>
                                <h2 className="text-xl lg:text-2xl font-black text-white mb-4">{gameState.question}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {gameState.answers.map((answer, idx) => (
                                        <div
                                            key={idx}
                                            className={`flex items-center justify-between px-4 py-3 rounded-lg border ${answer.revealed
                                                    ? 'bg-blue-600/20 border-blue-500/40 text-white'
                                                    : 'bg-[#0d0b14] border-[#2a2444] text-gray-500'
                                                }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className={`font-bold w-6 text-center text-sm ${answer.revealed ? 'text-blue-400' : 'text-gray-600'}`}>
                                                    {idx + 1}
                                                </span>
                                                <span className={`font-medium ${answer.revealed ? 'text-white' : 'text-gray-500'}`}>
                                                    {answer.revealed ? answer.text : (answer.hint || '• • • • •')}
                                                </span>
                                            </div>
                                            <span className={`font-bold text-sm ${answer.revealed ? 'text-blue-300' : 'text-gray-700'}`}>
                                                {answer.points} pts
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Right: Leaderboard */}
                <div className="lg:col-span-1 min-h-0">
                    <Leaderboard data={gameState.leaderboard} currentId="" />
                </div>
            </main>
        </div>
    );
}
