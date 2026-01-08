
import React from 'react';

interface ScoreDisplayProps {
  score: number;
  correctCount: number;
  total: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score, correctCount, total }) => {
  const roundedScore = Math.round(score * 10) / 10;
  
  const getFeedback = () => {
    if (score >= 9) return { text: "Xuất sắc! Bạn là bậc thầy ngữ pháp.", color: "text-emerald-600", bg: "bg-emerald-50" };
    if (score >= 7) return { text: "Rất tốt! Bạn nắm khá vững kiến thức.", color: "text-indigo-600", bg: "bg-indigo-50" };
    if (score >= 5) return { text: "Cố gắng lên! Bạn cần luyện tập thêm.", color: "text-amber-600", bg: "bg-amber-50" };
    return { text: "Đừng nản lòng! Hãy học kỹ các cấu trúc và làm lại.", color: "text-rose-600", bg: "bg-rose-50" };
  };

  const feedback = getFeedback();

  return (
    <div className={`p-8 rounded-[2rem] ${feedback.bg} border-2 border-white shadow-xl animate-in zoom-in duration-500`}>
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
          <h2 className={`text-4xl font-black ${feedback.color} mb-2`}>
            {roundedScore} / 10
          </h2>
          <p className="text-slate-600 font-medium">
            Bạn đã làm đúng <span className="font-bold">{correctCount}</span> trên tổng số <span className="font-bold">{total}</span> câu.
          </p>
          <p className={`mt-4 text-lg font-bold ${feedback.color}`}>
            {feedback.text}
          </p>
        </div>
        
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="58"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-white/50"
            />
            <circle
              cx="64"
              cy="64"
              r="58"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={364.4}
              strokeDashoffset={364.4 - (364.4 * score) / 10}
              strokeLinecap="round"
              className={`${feedback.color} transition-all duration-1000 ease-out`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className={`text-2xl font-black ${feedback.color}`}>{Math.round((correctCount/total)*100)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScoreDisplay;
