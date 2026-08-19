import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, XCircle, ArrowRight, Zap } from 'lucide-react';
import { quizData } from '../data/quiz';
import { Question } from '../types';
import { playCorrectSound, playIncorrectSound } from '../utils/audio';

interface GameProps {
  onFinish: (score: number) => void;
}

export const Game: React.FC<GameProps> = ({ onFinish }) => {
  const [currentPart, setCurrentPart] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [fillBlankAnswer, setFillBlankAnswer] = useState('');
  
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [showPartIntro, setShowPartIntro] = useState(true);

  const partData = quizData[currentPart];
  const question: Question | undefined = partData?.questions[questionIndex];

  // Auto-hide part intro
  useEffect(() => {
    if (showPartIntro) {
      const timer = setTimeout(() => {
        setShowPartIntro(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showPartIntro, currentPart]);

  if (!partData || !question) return null;

  const handleAnswer = (answer: string) => {
    if (feedback !== null) return; // Prevent multiple answers
    
    setSelectedAnswer(answer);
    const isCorrect = answer.toLowerCase() === question.correctAnswer.toLowerCase();
    
    if (isCorrect) {
      setFeedback('correct');
      playCorrectSound();
      // Scoring based on part
      const points = currentPart === 1 ? 100 : currentPart === 2 ? 150 : 200;
      setScore(s => s + points);
    } else {
      setFeedback('incorrect');
      playIncorrectSound();
    }
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedAnswer('');
    setFillBlankAnswer('');
    
    if (questionIndex < partData.questions.length - 1) {
      setQuestionIndex(i => i + 1);
    } else {
      if (currentPart < 3) {
        setCurrentPart(p => p + 1);
        setQuestionIndex(0);
        setShowPartIntro(true);
      } else {
        onFinish(score);
      }
    }
  };

  if (showPartIntro) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, y: -50 }}
        className="max-w-2xl w-full mx-auto text-center text-white"
      >
        <Zap className="w-20 h-20 mx-auto text-orange-400 mb-6" />
        <h1 className="text-5xl font-black mb-4 drop-shadow-md">{partData.title}</h1>
        <p className="text-2xl opacity-90 drop-shadow-sm">{partData.description}</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl w-full mx-auto"
    >
      <div className="vibrant-card overflow-hidden">
        {/* Header */}
        <div className="bg-blue-900 text-white p-6 flex justify-between items-center">
          <div>
            <span className="bg-blue-800 text-blue-100 px-3 py-1 rounded-full text-sm font-bold mr-3">
              {partData.title}
            </span>
            <span className="font-medium opacity-80">
              Câu {questionIndex + 1}/{partData.questions.length}
            </span>
          </div>
          <div className="text-xl font-black text-orange-400">
            Điểm: {score}
          </div>
        </div>

        {/* Question Area */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 leading-tight">
            {question.text}
          </h2>

          {/* Multiple Choice & True/False */}
          {(question.type === 'multiple_choice' || question.type === 'true_false') && (
            <div className={`grid gap-4 ${question.type === 'true_false' ? 'grid-cols-2' : 'grid-cols-1 md:grid-cols-2'}`}>
              {question.options?.map((opt) => {
                const isSelected = selectedAnswer === opt;
                let btnClass = "border-2 border-gray-200 hover:border-orange-400 hover:bg-orange-50 text-gray-700 btn-vibrant";
                
                if (feedback) {
                  if (opt === question.correctAnswer) {
                    btnClass = "border-green-500 bg-green-50 text-green-700 shadow-md";
                  } else if (isSelected && opt !== question.correctAnswer) {
                    btnClass = "border-red-500 bg-red-50 text-red-700";
                  } else {
                    btnClass = "border-gray-100 text-gray-400 opacity-50";
                  }
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    disabled={feedback !== null}
                    className={`p-4 rounded-2xl text-lg font-semibold transition-all text-left ${btnClass} flex items-center justify-between group`}
                  >
                    <span>{opt}</span>
                    {feedback && opt === question.correctAnswer && <CheckCircle className="text-green-500 w-6 h-6" />}
                    {feedback && isSelected && opt !== question.correctAnswer && <XCircle className="text-red-500 w-6 h-6" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Fill in the Blank */}
          {question.type === 'fill_in_blank' && (
            <div className="space-y-4">
              <input
                type="text"
                value={fillBlankAnswer}
                onChange={(e) => setFillBlankAnswer(e.target.value)}
                disabled={feedback !== null}
                placeholder="Nhập câu trả lời của bạn..."
                className="w-full text-xl p-4 rounded-xl border-2 border-gray-300 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/20 outline-none transition-all font-bold text-blue-900"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && fillBlankAnswer.trim() && feedback === null) {
                    handleAnswer(fillBlankAnswer.trim());
                  }
                }}
              />
              {feedback === null && (
                <button
                  onClick={() => handleAnswer(fillBlankAnswer.trim())}
                  disabled={!fillBlankAnswer.trim()}
                  className="w-full bg-orange-500 disabled:bg-gray-300 hover:bg-orange-600 text-white font-bold py-4 rounded-xl btn-vibrant"
                >
                  Trả Lời
                </button>
              )}
            </div>
          )}

          {/* Feedback Overlay */}
          <AnimatePresence>
            {feedback && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                className={`rounded-2xl p-6 ${
                  feedback === 'correct' ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    {feedback === 'correct' ? (
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    ) : (
                      <XCircle className="w-8 h-8 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-xl font-black mb-1 ${feedback === 'correct' ? 'text-green-800' : 'text-red-800'}`}>
                      {feedback === 'correct' ? 'Tuyệt vời! Hoàn toàn chính xác.' : 'Rất tiếc! Chưa chính xác.'}
                    </h3>
                    <p className="text-gray-700 font-medium leading-relaxed">
                      {question.explanation}
                    </p>
                    {feedback === 'incorrect' && question.type === 'fill_in_blank' && (
                      <p className="mt-2 text-green-700 font-bold">
                        Đáp án đúng: {question.correctAnswer}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleNext}
                    className="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 btn-vibrant"
                  >
                    {currentPart === 3 && questionIndex === partData.questions.length - 1 ? 'Hoàn thành' : 'Tiếp tục'}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
