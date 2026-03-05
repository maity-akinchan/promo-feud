import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { GameEngine, GuessResult } from './gameEngine';

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

const gameEngine = new GameEngine();

interface Player {
    id: string;
    name: string;
    score: number;
}

const players: Record<string, Player> = {};

// Hook into engine state changes
gameEngine.onPhaseChange = (phase) => {
    emitGameState();
};

gameEngine.onRoundOverCountdown = (count) => {
    io.emit('round_countdown', count);
};

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    players[socket.id] = {
        id: socket.id,
        name: '',
        score: 0
    };

    emitGameState();

    socket.on('set_name', (name: string) => {
        if (players[socket.id]) {
            players[socket.id].name = name;
            emitGameState();
        }
    });

    socket.on('submit_guess', (guess: string) => {
        const result: GuessResult = gameEngine.checkGuess(guess);

        if (result.type === 'CORRECT') {
            if (players[socket.id]) {
                players[socket.id].score += (result.points || 0);
            }
            io.emit('guess_correct', { player: players[socket.id], points: result.points });
            emitGameState();
        } else if (result.type === 'SO_CLOSE') {
            socket.emit('guess_so_close', { message: result.message });
        } else {
            socket.emit('guess_wrong');
        }
    });

    socket.on('request_hint', () => {
        if (gameEngine.revealHint()) {
            emitGameState();
        }
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        delete players[socket.id];
        emitGameState();
    });
});

function emitGameState() {
    const leaderboard = Object.values(players)
        .filter(p => p.name !== '') // Only show registered players
        .sort((a, b) => b.score - a.score)
        .slice(0, 10);

    io.emit('game_state', {
        ...gameEngine.getGameState(),
        leaderboard
    });
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
