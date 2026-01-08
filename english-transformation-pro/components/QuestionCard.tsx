
import React from 'react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  index: number;
  value: string;
  isCorrect?: boolean;
  isSubmitted: boolean;
  onChange: (val: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ 
  question, 
  index, 
  value, 
  isCorrect, 
  isSubmitted, 
  onChange 
}) => {
  return (
    <div className={`
      group bg-white rounded-3xl p-6 shadow-sm border-2 transition-all duration-300
      ${isSubmitted 
        ? (isCorrect ? 'border-emerald-100 bg-emerald-50/30' : 'border-rose-100 bg-rose-50/30') 
        : 'border-transparent hover:border-indigo-100 hover:shadow-md'
      }
    `}>
      <div className="flex items-start gap-4">
        <div className={`
          flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm
          ${isSubmitted 
            ? (isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white') 
            : 'bg-slate-100 text-slate-500'
          }
        `}>
          {question.id}
        </div>
        
        <div className="flex-1 space-y-4">
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Câu hỏi {index}</p>
            <p className="text-slate-800 font-medium leading-relaxed">{question.original}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-100">
              {question.keyword}
            </span>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 ml-3">
              <span className="text-slate-400 font-bold">→</span>
            </div>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              disabled={isSubmitted}
              placeholder="Nhập câu trả lời của bạn..."
              className={`
                w-full pl-8 pr-4 py-3 bg-slate-50 border-2 rounded-2xl text-slate-700 font-medium
                placeholder:text-slate-300 focus:outline-none transition-all
                ${isSubmitted 
                  ? (isCorrect ? 'border-emerald-200' : 'border-rose-200') 
                  : 'border-slate-100 focus:border-indigo-500 focus:bg-white focus:shadow-inner'
                }
              `}
            />
          </div>

          {isSubmitted && (
            <div className={`
              mt-2 flex items-center gap-2 text-sm font-semibold animate-in fade-in slide-in-from-top-2
              ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}
            `}>
              {isCorrect ? (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Chính xác!</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Sai rồi. Hãy kiểm tra lại cấu trúc.</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
