# Promo Feud

A real-time, multiplayer Family Feud-style game built with **React** and **WebSockets**, featuring live score tracking, instant answer validation, synchronized game states, and dynamic leaderboards.

## 🚀 Features

### Real-Time Gameplay

* Instant answer submission and validation
* Live game synchronization across all connected players
* Real-time host controls
* Team-based gameplay support

### Live Leaderboards

* Dynamic score updates without page refreshes
* Round-by-round rankings
* Final game standings
* Tie-breaker support

### Host Dashboard

* Start and manage games
* Reveal survey answers
* Award points
* Control rounds and timers
* Monitor player activity

### Player Experience

* Join games using room codes
* Submit answers in real time
* View revealed answers instantly
* Track team scores and rankings
* Responsive design for desktop and mobile devices

### WebSocket-Powered Communication

* Low-latency game updates
* Real-time leaderboard synchronization
* Instant notifications and state changes
* Automatic reconnection handling

---

## 🏗️ Architecture

```text
┌───────────────┐
│ React Client  │
└───────┬───────┘
        │ WebSocket
        ▼
┌───────────────┐
│ WS Server     │
│ Game Engine   │
└───────┬───────┘
        │
        ▼
┌───────────────┐
│ Database      │
│ Questions     │
│ Scores        │
│ Players       │
└───────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* CSS / Tailwind CSS
* React Context or Redux for state management

### Backend

* Node.js
* Express
* WebSocket (ws) / Socket.IO

### Database

* PostgreSQL / MongoDB
* Redis (optional for scaling and session management)

---

## 📦 Installation

### Clone the Repository

```bash
git clone https://github.com/your-org/family-feud-live.git

cd family-feud-live
```

### Install Dependencies

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### Configure Environment Variables

Create a `.env` file:

```env
PORT=3001
DATABASE_URL=your_database_url
CLIENT_URL=http://localhost:3000
```

### Start Development Servers

```bash
# Backend
npm run dev

# Frontend
npm start
```

---

## 🎮 Gameplay Flow

1. Host creates a game room.
2. Players join using a room code.
3. Host starts the round.
4. Players submit answers.
5. Matching survey answers are revealed.
6. Points are awarded automatically.
7. Leaderboards update in real time.
8. Game progresses through multiple rounds.
9. Final rankings are displayed.

---

## 📡 WebSocket Events

### Client → Server

```javascript
join_room
submit_answer
start_round
reveal_answer
end_round
request_leaderboard
```

### Server → Client

```javascript
player_joined
answer_revealed
score_updated
leaderboard_updated
round_started
round_ended
game_finished
```

---

## 🏆 Leaderboard System

The leaderboard updates instantly whenever:

* A correct answer is submitted
* Bonus points are awarded
* A round ends
* Tie-breakers are resolved

Ranking criteria:

1. Total score
2. Round wins
3. Fastest answer time
4. Tie-breaker results

---

## 🔒 Security Considerations

* Input validation on all submissions
* Room-based authorization
* Rate limiting for answer submissions
* WebSocket message validation
* Secure session handling
* Server-side score calculation

---

## 📱 Responsive Design

The application supports:

* Desktop browsers
* Tablets
* Mobile devices
* Large display screens for events and presentations

---

## 🚀 Future Enhancements

* Spectator mode
* Custom question packs
* Tournament brackets
* Team chat
* AI-generated survey questions
* Persistent player profiles
* Achievement system
* Multi-room scaling

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

---

## 📄 License

This project is licensed under the MIT License.

---

Built for interactive game nights, classrooms, team-building events, and live competitions.
