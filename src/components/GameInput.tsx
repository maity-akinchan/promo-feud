import React, { useState } from 'react';
import { Send, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

export function GameInput({ onSubmit, onHint }: { onSubmit: (guess: string) => void, onHint: () => void }) {
    const [guess, setGuess] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (guess.trim()) {
            onSubmit(guess.trim());
            setGuess('');
        }
    };

    return (
        <div className="clean-panel p-6 mt-auto">
            <form onSubmit={handleSubmit} className="flex gap-4">
                <button
                    type="button"
                    onClick={onHint}
                    className="bg-[#1e1a30] border border-[#2a2444] text-[#94a3b8] hover:text-yellow-400 hover:border-yellow-500/50 p-4 rounded-lg transition-colors flex items-center justify-center shrink-0 shadow-inner group"
                    title="Request Hint"
                >
                    <Lightbulb className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
                <input
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Type your guess here..."
                    className="flex-1 bg-[#0d0b14] border-2 border-[#1e1b4b] rounded-lg px-6 py-4 text-xl text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors shadow-inner font-medium placeholder-[#64748b]"
                />
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold text-xl hover:opacity-90 transition-opacity flex items-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.4)] disabled:opacity-50 disabled:cursor-not-allowed border border-blue-400/30"
                    disabled={!guess.trim()}
                >
                    <Send className="w-6 h-6" />
                    <span className="hidden sm:inline">Submit</span>
                </motion.button>
            </form>
        </div>
    );
}
