
export interface Question {
  id: number;
  original: string;
  keyword: string;
  target: string;
  hint?: string;
  explanation?: string;
}

export interface UserAnswer {
  questionId: number;
  text: string;
  isCorrect?: boolean;
}

export interface QuizState {
  questions: Question[];
  userAnswers: Record<number, string>;
  submitted: boolean;
  score: number | null;
}
