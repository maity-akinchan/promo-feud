import classNames from 'classnames';

interface Answer {
    text: string;
    points: number;
    revealed: boolean;
}

export function FeudBoard({ question, answers }: { question: string, answers: Answer[] }) {
    return (
        <div className="game-board p-6 md:p-10 flex flex-col items-center flex-1 w-full relative overflow-hidden">
            {/* Decorative background accent */}
            <div className="absolute top-0 left-0 w-full h-2 bg-yellow-500"></div>

            <h2 className="title-font text-2xl md:text-3xl lg:text-4xl font-bold mb-8 md:mb-12 text-center text-white drop-shadow-sm px-4">
                {question || "Waiting for question..."}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-4xl">
                {answers.map((ans, idx) => (
                    <div key={idx} className="relative w-full h-16 md:h-20 group perspective-1000">
                        <div className={classNames(
                            "w-full h-full border rounded-lg shadow-sm flex items-center justify-between px-6 transition-all duration-300",
                            ans.revealed
                                ? "bg-[var(--answer-revealed-bg)] border-[var(--accent-hover)] text-[var(--answer-revealed-text)]"
                                : "bg-[var(--answer-hidden)] border-[var(--board-border)]"
                        )}>
                            {ans.revealed ? (
                                <>
                                    <span className="text-xl md:text-2xl font-bold uppercase tracking-wider truncate mr-4 text-[var(--answer-revealed-text)]">
                                        {ans.text}
                                    </span>
                                    <span className="text-xl md:text-2xl font-bold text-[var(--answer-revealed-text)] opacity-90">
                                        {ans.points}
                                    </span>
                                </>
                            ) : (
                                <div className="w-full flex justify-center items-center">
                                    <div className="w-10 h-10 rounded-full border-2 border-slate-400 flex items-center justify-center text-slate-500 font-bold bg-slate-200 shadow-inner">
                                        {idx + 1}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
