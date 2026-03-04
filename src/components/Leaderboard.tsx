import { Trophy } from 'lucide-react';

interface Player {
    id: string;
    name: string;
    score: number;
}

export function Leaderboard({ data, currentId }: { data: Player[], currentId: string }) {
    return (
        <div className="clean-panel flex flex-col h-full lg:h-[600px] overflow-hidden bg-white">
            <div className="p-4 md:p-6 border-b border-slate-200 flex items-center gap-3 bg-slate-50">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <h3 className="title-font text-xl font-bold text-slate-800 uppercase tracking-wider">Live Rankings</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                {data.map((player, idx) => {
                    const isMe = player.id === currentId;
                    return (
                        <div
                            key={player.id}
                            className={`flex items - center justify - between p - 3 md: p - 4 rounded - lg transition - colors border ${isMe ? 'bg-yellow-50 border-yellow-200 shadow-sm' : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                                } `}
                        >
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className={`font - bold w - 6 text - center ${idx < 3 ? 'text-yellow-600 text-lg' : 'text-slate-400'} `}>
                                    #{idx + 1}
                                </span>
                                <span className={`font - medium truncate max - w - [120px] md: max - w - [200px] ${isMe ? 'text-slate-900 font-bold' : 'text-slate-700'} `}>
                                    {player.name}
                                    {isMe && <span className="ml-2 text-xs font-semibold text-yellow-600 bg-yellow-100 px-2 py-1 rounded-full">You</span>}
                                </span>
                            </div>
                            <span className={`font - bold text - lg ${isMe ? 'text-slate-900' : 'text-slate-600'} `}>{player.score}</span>
                        </div>
                    );
                })}
                {data.length === 0 && (
                    <div className="text-center text-slate-500 mt-10 p-6 border-2 border-dashed border-slate-200 rounded-lg">
                        Waiting for players to join...
                    </div>
                )}
            </div>
        </div>
    );
}
