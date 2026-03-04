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
}

export interface GameState {
    question: string;
    answers: RevealedAnswer[];
}

export class GameEngine {
    private questions: Question[] = [];
    private currentQuestionIndex: number = 0;
    private revealedAnswers: Set<number> = new Set();

    constructor() {
        this.loadQuestions();
    }

    private loadQuestions() {
        const dataPath = path.join(__dirname, 'data', 'questions.json');
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        this.questions = JSON.parse(rawData);
    }

    public getGameState(): GameState {
        const q = this.questions[this.currentQuestionIndex];
        return {
            question: q.question,
            answers: q.answers.map((ans, idx) => ({
                text: this.revealedAnswers.has(idx) ? ans.text : '',
                points: ans.points,
                revealed: this.revealedAnswers.has(idx),
            }))
        };
    }

    public checkGuess(guess: string): number {
        const q = this.questions[this.currentQuestionIndex];
        let bestMatchIndex = -1;
        let bestMatchRating = 0;

        for (let i = 0; i < q.answers.length; i++) {
            if (this.revealedAnswers.has(i)) continue;

            const rating = stringSimilarity.compareTwoStrings(guess.toLowerCase(), q.answers[i].text.toLowerCase());
            if (rating > bestMatchRating) {
                bestMatchRating = rating;
                bestMatchIndex = i;
            }
        }

        if (bestMatchRating > 0.6 && bestMatchIndex !== -1) {
            this.revealedAnswers.add(bestMatchIndex);

            // Auto-advance if all answers revealed
            if (this.revealedAnswers.size === q.answers.length) {
                setTimeout(() => this.nextQuestion(), 5000);
            }

            return q.answers[bestMatchIndex].points;
        }

        return 0;
    }

    public nextQuestion() {
        this.currentQuestionIndex = (this.currentQuestionIndex + 1) % this.questions.length;
        this.revealedAnswers.clear();
    }
}
