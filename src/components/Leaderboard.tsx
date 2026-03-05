import { Trophy } from 'lucide-react';

interface Player {
    id: string;
    name: string;
    score: number;
}

export function Leaderboard({ data, currentId }: { data: Player[], currentId: string }) {
    return (
        <div className="clean-panel flex flex-col h-full overflow-hidden">
            <div className="p-4 border-b border-[#2a2444] flex items-center gap-3 bg-[#1a1625]">
                <Trophy className="w-5 h-5 text-yellow-400" />
                <h3 className="title-font text-lg font-bold text-white uppercase tracking-wider">Live Rankings</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
                {data.map((player, idx) => {
                    const isMe = player.id === currentId;
                    return (
                        <div
                            key={player.id}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors border ${isMe
                                    ? 'bg-blue-600/10 border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.1)]'
                                    : 'bg-[#0d0b14] border-[#2a2444] hover:border-[#3c2a63]'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <span className={`font-bold w-6 text-center ${idx === 0 ? 'text-yellow-400' :
                                        idx === 1 ? 'text-gray-300' :
                                            idx === 2 ? 'text-amber-600' : 'text-gray-600'
                                    }`}>
                                    #{idx + 1}
                                </span>
                                <span className={`font-medium truncate max-w-[120px] ${isMe ? 'text-white font-bold' : 'text-gray-300'}`}>
                                    {player.name}
                                    {isMe && <span className="ml-2 text-[10px] font-bold text-blue-300 bg-blue-600/30 px-1.5 py-0.5 rounded uppercase">You</span>}
                                </span>
                            </div>
                            <span className={`font-bold ${isMe ? 'text-blue-400' : 'text-purple-400'}`}>{player.score}</span>
                        </div>
                    );
                })}
                {data.length === 0 && (
                    <div className="text-center text-gray-600 mt-8 p-4 border-2 border-dashed border-[#2a2444] rounded-lg text-sm">
                        Waiting for players...
                    </div>
                )}
            </div>
        </div>
    );
}
