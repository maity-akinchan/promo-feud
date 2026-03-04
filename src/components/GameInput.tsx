import React, { useState } from 'react';
import { Send } from 'lucide-react';

export function GameInput({ onSubmit }: { onSubmit: (guess: string) => void }) {
    const [guess, setGuess] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (guess.trim()) {
            onSubmit(guess.trim());
            setGuess('');
        }
    };

    return (
        <div className="clean-panel p-4 md:p-6 mt-auto bg-white">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <input
                    type="text"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Type your guess here..."
                    className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-lg px-4 md:px-6 py-3 md:py-4 text-lg md:text-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 transition-colors shadow-inner"
                />
                <button
                    type="submit"
                    className="bg-yellow-500 text-slate-900 border border-yellow-600 px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-lg md:text-xl hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!guess.trim()}
                >
                    <Send className="w-5 h-5 md:w-6 md:h-6" />
                    <span>Submit</span>
                </button>
            </form>
        </div>
    );
}
