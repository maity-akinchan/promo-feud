import fs from 'fs';
import path from 'path';
import stringSimilarity from 'string-similarity';

export interface Answer {
    text: string;
    points: number;
}

export interface Question {
    id: number;
    question: string;
    answers: Answer[];
}

export interface RevealedAnswer extends Answer {
    revealed: boolean;
    hint?: string;
}

export type GamePhase = 'LOBBY' | 'ROUND_ACTIVE' | 'ROUND_OVER';

export interface GameState {
    phase: GamePhase;
    question: string;
    answers: RevealedAnswer[];
    roundCountdown?: number;
}

export type GuessResultType = 'CORRECT' | 'SO_CLOSE' | 'WRONG';
export interface GuessResult {
    type: GuessResultType;
    points?: number;
    message?: string;
    revealedAnswersCount?: number;
    totalAnswers?: number;
}

export class GameEngine {
    private questions: Question[] = [];
    private currentQuestionIndex: number = 0;
    private revealedAnswers: Set<number> = new Set();
    private phase: GamePhase = 'LOBBY';
    // Track how many letters have been revealed as hints per answer index
    private hintLetters: Map<number, number> = new Map();

    public onRoundOverCountdown?: (count: number) => void;
    public onPhaseChange?: (phase: GamePhase) => void;

    constructor() {
        this.loadQuestions();
    }

    private loadQuestions() {
        const dataPath = path.join(__dirname, 'data', 'questions.json');
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        this.questions = JSON.parse(rawData);
    }

    private buildHintString(fullText: string, lettersToShow: number): string {
        // Show lettersToShow chars, replace rest with underscores (keep spaces)
        const chars = fullText.split('');
        return chars.map((ch, i) => {
            if (i < lettersToShow) return ch;
            if (ch === ' ') return ' ';
            return '_';
        }).join('');
    }

    public getGameState(): GameState {
        const q = this.questions[this.currentQuestionIndex];
        return {
            phase: this.phase,
            question: q.question,
            answers: q.answers.map((ans, idx) => {
                const isRevealed = this.revealedAnswers.has(idx);
                const hintCount = this.hintLetters.get(idx);
                let hint: string | undefined;
                if (!isRevealed && hintCount !== undefined && hintCount > 0) {
                    hint = this.buildHintString(ans.text, hintCount);
                }
                return {
                    text: isRevealed ? ans.text : '',
                    points: ans.points,
                    revealed: isRevealed,
                    hint
                };
            })
        };
    }

    public checkGuess(guess: string): GuessResult {
        if (this.phase !== 'ROUND_ACTIVE') return { type: 'WRONG' };

        const q = this.questions[this.currentQuestionIndex];
        let bestMatchIndex = -1;
        let bestMatchRating = 0;

        for (let i = 0; i < q.answers.length; i++) {
            if (this.revealedAnswers.has(i)) continue;

            const ansText = q.answers[i].text.toLowerCase();
            const guessText = guess.toLowerCase().trim();

            // Direct substring / startsWith check for short words
            if (ansText === guessText || ansText.startsWith(guessText) && guessText.length >= 3) {
                bestMatchRating = 1;
                bestMatchIndex = i;
                break;
            }

            const rating = stringSimilarity.compareTwoStrings(guessText, ansText);
            if (rating > bestMatchRating) {
                bestMatchRating = rating;
                bestMatchIndex = i;
            }
        }

        // Lower threshold for short answers (3-4 chars like "Dog", "Cat", "Fish")
        const matchedText = bestMatchIndex !== -1 ? q.answers[bestMatchIndex].text : '';
        const threshold = matchedText.length <= 4 ? 0.5 : 0.6;

        if (bestMatchRating >= threshold && bestMatchIndex !== -1) {
            this.revealedAnswers.add(bestMatchIndex);

            // Check for round over
            if (this.revealedAnswers.size === q.answers.length) {
                this.triggerRoundOver();
            }

            return {
                type: 'CORRECT',
                points: q.answers[bestMatchIndex].points,
                revealedAnswersCount: this.revealedAnswers.size,
                totalAnswers: q.answers.length
            };
        }
        // "So Close" fuzzy match
        else if (bestMatchRating > 0.4 && bestMatchIndex !== -1) {
            return { type: 'SO_CLOSE', message: "Soo close! Try again!" };
        }

        return { type: 'WRONG' };
    }

    public revealHint(): boolean {
        if (this.phase !== 'ROUND_ACTIVE') return false;
        const q = this.questions[this.currentQuestionIndex];

        // First, try to add more letters to an existing hint
        for (let i = 0; i < q.answers.length; i++) {
            if (this.revealedAnswers.has(i)) continue;
            const currentLetters = this.hintLetters.get(i) || 0;
            const maxHintLetters = Math.ceil(q.answers[i].text.replace(/ /g, '').length / 2); // Show up to half the word
            if (currentLetters < maxHintLetters) {
                this.hintLetters.set(i, currentLetters + 1);
                return true;
            }
        }
        return false;
    }

    public startGame(): boolean {
        if (this.phase !== 'LOBBY') return false;
        this.phase = 'ROUND_ACTIVE';
        if (this.onPhaseChange) this.onPhaseChange(this.phase);
        return true;
    }

    public skipQuestion() {
        if (this.phase === 'ROUND_ACTIVE') {
            this.triggerRoundOver();
        }
    }

    private triggerRoundOver() {
        this.phase = 'ROUND_OVER';
        if (this.onPhaseChange) this.onPhaseChange(this.phase);

        let countdown = 10;
        const interval = setInterval(() => {
            if (this.onRoundOverCountdown) this.onRoundOverCountdown(countdown);
            countdown--;

            if (countdown < 0) {
                clearInterval(interval);
                this.nextQuestion();
            }
        }, 1000);
    }

    public nextQuestion() {
        this.currentQuestionIndex = (this.currentQuestionIndex + 1) % this.questions.length;
        this.revealedAnswers.clear();
        this.hintLetters.clear();
        this.phase = 'ROUND_ACTIVE';
        if (this.onPhaseChange) this.onPhaseChange(this.phase);
    }
}
