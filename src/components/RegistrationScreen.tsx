import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

export function RegistrationScreen({ onSubmitName }: { onSubmitName: (name: string) => void }) {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) {
            onSubmitName(name.trim());
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 min-h-screen bg-[#07050a] flex flex-col items-center justify-center p-4 z-50 overflow-hidden relative"
        >
            {/* Background glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring', damping: 20 }}
                className="w-full max-w-md"
            >
                <div className="bg-[#12101b] border border-[#2a2444] rounded-2xl p-8 lg:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center relative overflow-hidden">
                    {/* Decorative top border */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500"></div>

                    <div className="bg-[#1a1625] p-4 rounded-full mb-6 border border-[#2a2444] shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                        <Layers className="w-12 h-12 text-blue-400" />
                    </div>

                    <h1 className="text-4xl font-extrabold text-white mb-2 text-center tracking-tight">
                        Promo<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Feud</span>
                    </h1>
                    <p className="text-gray-400 text-center mb-8 font-medium">Join the live game & secure your rank.</p>

                    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your nickname..."
                                className="w-full bg-[#0d0b14] border-2 border-[#2a2444] rounded-xl px-4 py-4 text-white text-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium placeholder-gray-600"
                                maxLength={20}
                                required
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={!name.trim()}
                            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-[0_0_20px_rgba(37,99,235,0.3)] disabled:opacity-50 disabled:cursor-not-allowed border border-blue-400/30 mt-2"
                        >
                            Enter Match
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </motion.div>
    );
}
