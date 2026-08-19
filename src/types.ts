export type QuestionType = 'multiple_choice' | 'true_false' | 'fill_in_blank';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  options?: string[]; // for multiple_choice and true_false
  correctAnswer: string;
  explanation: string;
}

export interface Player {
  name: string;
  studentId: string;
  score: number;
}

export interface GameState {
  player: Player | null;
  status: 'login' | 'menu' | 'playing' | 'result' | 'leaderboard';
  currentPart: number;
  currentQuestionIndex: number;
  score: number;
  answers: Record<string, string>;
}
