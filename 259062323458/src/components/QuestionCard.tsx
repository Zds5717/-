import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Question } from '@/data/quizQuestions';

interface QuestionCardProps {
  question: Question;
  onAnswer: (score: number) => void;
  isCurrent: boolean;
}


export default function QuestionCard({ question, onAnswer, isCurrent }: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // 当问题变化时重置状态
  useEffect(() => {
    setSelectedOption(null);
    setIsAnswered(false);
  }, [question.id]);

  const handleOptionSelect = (score: number, index: number) => {
    setSelectedOption(index);
    
    // 添加短暂延迟以显示选中效果
    setTimeout(() => {
      setIsAnswered(true);
      onAnswer(score);
    }, 500);
  };

  return (
    <motion.div
      className={`relative w-full max-w-2xl mx-auto rounded-2xl p-6 transition-all duration-500 ease-in-out ${
        isCurrent ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute top-0'
      }`}
      initial={false}
      animate={{
        opacity: isCurrent ? 1 : 0,
        scale: isCurrent ? 1 : 0.95,
        x: isCurrent ? 0 : isCurrent ? 0 : 50
      }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 300, damping: 30 }}
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full filter blur-3xl opacity-20 -mr-10 -mt-10"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full filter blur-3xl opacity-20 -ml-10 -mb-10"></div>
      
      <div className="relative z-10">
         <h3 className="text-sm font-medium text-gray-400 mb-3">问题 {question.id}/40</h3>
          <h2 className="text-2xl md:text-2xl font-bold text-[#E0E0E0] mb-8 min-h-[100px] font-serif animate-question-pulse">
           {question.text}
         </h2>
        
         <div className="space-y-4 mt-8">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              onClick={() => handleOptionSelect(option.score, index)}
              disabled={isAnswered}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 mb-3 ${
                  selectedOption === index 
                    ? 'bg-[rgba(60,60,60,0.8)] text-[#FFFFFF] border border-[#FFD700] shadow-lg shadow-[0_0_15px_rgba(255,215,0,0.7)]' 
                    : 'bg-[rgba(0,0,0,0.5)] border border-[#555] text-[#B0B0B0] hover:bg-[rgba(40,40,40,0.7)] hover:text-[#FFD700] hover:shadow-[0_0_12px_rgba(255,215,0,0.5)]'
                } ${isAnswered && selectedOption !== index ? 'opacity-50' : ''}`}
              whileHover={!isAnswered && { scale: 1.02 }}
              whileTap={!isAnswered && { scale: 0.98 }}
            >
              <div className="flex items-start">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                  selectedOption === index 
                    ? 'bg-white text-purple-600 font-bold' 
                    : 'bg-white/10 text-gray-300'
                }`}>
                  {option.optionLabel}
                </span>
                <span>{option.text}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}