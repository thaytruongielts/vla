
import React, { useState, useMemo } from 'react';
import { QUESTIONS } from './questions';
import { UserAnswer } from './types';
import QuestionCard from './components/QuestionCard';
import ScoreDisplay from './components/ScoreDisplay';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showScore, setShowScore] = useState(false);

  const handleAnswerChange = (id: number, text: string) => {
    setAnswers(prev => ({ ...prev, [id]: text }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    const newResults: Record<number, boolean> = {};

    QUESTIONS.forEach(q => {
      const userVal = (answers[q.id] || "").trim().toLowerCase().replace(/[.,!?;]$/, "");
      const targetVal = q.target.trim().toLowerCase().replace(/[.,!?;]$/, "");
      
      const isOk = userVal === targetVal;
      newResults[q.id] = isOk;
      if (isOk) correctCount++;
    });

    setResults(newResults);
    setIsSubmitted(true);
    setShowScore(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scoreValue = useMemo(() => {
    const correctCount = Object.values(results).filter(v => v).length;
    return (10 * correctCount) / QUESTIONS.length;
  }, [results]);

  const resetQuiz = () => {
    setAnswers({});
    setResults({});
    setIsSubmitted(false);
    setShowScore(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              E
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">Transformation Pro</h1>
          </div>
          {isSubmitted && (
            <button 
              onClick={resetQuiz}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              Làm lại
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-8">
        {showScore && (
          <ScoreDisplay 
            score={scoreValue} 
            correctCount={Object.values(results).filter(v => v).length} 
            total={QUESTIONS.length}
          />
        )}

        <div className="space-y-6 mt-6">
          {QUESTIONS.map((q, index) => (
            <QuestionCard 
              key={q.id}
              question={q}
              index={index + 1}
              value={answers[q.id] || ""}
              isCorrect={results[q.id]}
              isSubmitted={isSubmitted}
              onChange={(val) => handleAnswerChange(q.id, val)}
            />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          {!isSubmitted ? (
            <button
              onClick={calculateScore}
              className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Nộp bài & Chấm điểm
            </button>
          ) : (
            <button
              onClick={resetQuiz}
              className="px-8 py-4 bg-slate-800 text-white font-bold rounded-2xl shadow-lg shadow-slate-200 hover:bg-slate-900 transition-all active:scale-95"
            >
              Làm lại thử thách mới
            </button>
          )}
        </div>
      </main>

      <footer className="mt-20 py-10 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 English Transformation Pro - Phát triển bởi World-Class Engineer</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
