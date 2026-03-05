import { motion, AnimatePresence } from 'framer-motion';

export interface Answer {
    text: string;
    points: number;
    revealed: boolean;
    hint?: string;
}

interface FeudBoardProps {
    question: string;
    answers: Answer[];
}

export function FeudBoard({ question, answers }: FeudBoardProps) {
    return (
        <div className="game-board p-4 lg:p-6 flex flex-col items-center flex-1 min-h-0">
            <h2 className="title-font text-2xl lg:text-4xl text-center mb-4 lg:mb-6 font-black tracking-tight drop-shadow-md text-white">
                {question || 'Waiting for question...'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 w-full max-w-4xl">
                {answers.map((answer, index) => (
                    <div key={index} className="relative h-14 lg:h-18 rounded-lg overflow-hidden">
                        <AnimatePresence mode="wait">
                            {answer.revealed ? (
                                <motion.div
                                    key="revealed"
                                    initial={{ rotateX: 90, opacity: 0 }}
                                    animate={{ rotateX: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, ease: 'easeOut' }}
                                    className="absolute inset-0 flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-500 text-white border-2 border-blue-400 px-6 lg:px-8 rounded-lg"
                                    style={{ boxShadow: '0 0 20px rgba(37,99,235,0.4)' }}
                                >
                                    <span className="font-bold text-2xl lg:text-3xl uppercase tracking-wider">{answer.text}</span>
                                    <span className="font-black text-3xl lg:text-4xl text-blue-100">{answer.points}</span>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="hidden"
                                    initial={{ opacity: 1 }}
                                    exit={{ rotateX: -90, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="absolute inset-0 flex items-center justify-center bg-[#1e1a30] border-2 border-[#2a2444] rounded-lg shadow-sm"
                                >
                                    {answer.hint ? (
                                        <span className="text-yellow-400 font-black text-2xl lg:text-3xl animate-pulse tracking-widest">
                                            {answer.hint}
                                        </span>
                                    ) : (
                                        <span className="bg-[#0d0b14] w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center border-2 border-[#2a2444] shadow-inner text-[#3c2a63] font-black text-xl lg:text-2xl">
                                            {index + 1}
                                        </span>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    );
}
