import { motion } from 'framer-motion';
import { Trophy, Timer } from 'lucide-react';
import type { Player } from '../App';

interface IntermissionScreenProps {
    leaderboard: Player[];
    currentId: string;
    countdown: number;
}

export function IntermissionScreen({ leaderboard, currentId, countdown }: IntermissionScreenProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 min-h-screen bg-[#07050a]/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 z-40 overflow-hidden"
        >
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>
            </div>

            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', damping: 25 }}
                className="w-full max-w-2xl bg-[#12101b] border border-[#2a2444] rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center relative z-10"
            >
                <div className="absolute -top-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-2 rounded-full font-bold text-xl shadow-lg border border-white/10 flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    Round Over!
                </div>

                <h2 className="text-3xl font-extrabold text-white mt-4 mb-2 tracking-tight">Current Standings</h2>
                <p className="text-gray-400 mb-8 flex items-center gap-2">
                    <Timer className="w-4 h-4" /> Next round starts in <span className="text-white font-bold">{countdown}s</span>
                </p>

                <div className="w-full space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                    {leaderboard.length === 0 && (
                        <div className="text-center text-gray-500 py-8">No scores yet.</div>
                    )}
                    {leaderboard.map((player, idx) => {
                        const isMe = player.id === currentId;
                        return (
                            <motion.div
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                key={player.id}
                                className={`flex items-center justify-between p-4 rounded-xl border ${isMe
                                    ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                                    : 'bg-[#0d0b14] border-[#2a2444]'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <span className={`text-2xl font-black w-8 text-center ${idx === 0 ? 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]' :
                                        idx === 1 ? 'text-gray-300' :
                                            idx === 2 ? 'text-amber-600' : 'text-gray-600'
                                        }`}>
                                        #{idx + 1}
                                    </span>
                                    <span className={`text-xl font-bold ${isMe ? 'text-white' : 'text-gray-300'}`}>
                                        {player.name}
                                        {isMe && <span className="ml-3 text-xs uppercase tracking-wider bg-blue-600 text-white px-2 py-1 rounded-md">You</span>}
                                    </span>
                                </div>
                                <span className={`text-2xl font-black ${isMe ? 'text-blue-400' : 'text-purple-400'}`}>
                                    {player.score}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </motion.div>
    );
}
