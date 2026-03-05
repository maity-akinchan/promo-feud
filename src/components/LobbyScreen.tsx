import { motion } from 'framer-motion';
import { Users, Loader2, Layers } from 'lucide-react';

interface LobbyScreenProps {
    playerName: string;
    playerCount: number;
}

export function LobbyScreen({ playerName, playerCount }: LobbyScreenProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#07050a] flex flex-col items-center justify-center p-4 z-40 overflow-hidden"
        >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 20 }}
                className="text-center flex flex-col items-center"
            >
                <div className="bg-[#1a1625] p-4 rounded-full mb-6 border border-[#2a2444] shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                    <Layers className="w-12 h-12 text-blue-400" />
                </div>

                <h1 className="text-4xl font-extrabold text-white mb-2">
                    Promo<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Feud</span>
                </h1>

                <div className="mt-4 bg-[#12101b] border border-[#2a2444] rounded-xl px-6 py-3 mb-8">
                    <span className="text-gray-400">Playing as </span>
                    <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-300">{playerName}</span>
                </div>

                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                    className="mb-6"
                >
                    <Loader2 className="w-10 h-10 text-blue-500" />
                </motion.div>

                <p className="text-xl text-gray-300 font-medium mb-2">Waiting for host to start...</p>
                <p className="text-gray-500 text-sm">The game will begin once the proctor starts the match.</p>

                <div className="mt-8 flex items-center gap-2 bg-[#1a1625] px-4 py-2 rounded-lg border border-[#2a2444]">
                    <Users className="w-5 h-5 text-purple-400" />
                    <span className="text-gray-300 font-medium">{playerCount} player{playerCount !== 1 ? 's' : ''} connected</span>
                </div>
            </motion.div>
        </motion.div>
    );
}
