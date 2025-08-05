import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import QuestionCard from '@/components/QuestionCard';
import ProgressBar from '@/components/ProgressBar';
import ResultsDisplay from '@/components/ResultsDisplay';
import { quizQuestions } from '@/data/quizQuestions';
import { getResultType } from '@/data/resultTypes';

 export default function QuizPage() {
   const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
   const [score, setScore] = useState(0);
   const [quizCompleted, setQuizCompleted] = useState(false);
   const [result, setResult] = useState<any>(null);
   const [showWelcome, setShowWelcome] = useState(true);
   const [touchStart, setTouchStart] = useState(0);
   const [touchEnd, setTouchEnd] = useState(0);
   
   // 最小滑动距离
   const minSwipeDistance = 50;
   
   // 处理触摸开始
   const handleTouchStart = (e: React.TouchEvent) => {
     setTouchStart(e.targetTouches[0].clientX);
   };
   
   // 处理触摸移动
   const handleTouchMove = (e: React.TouchEvent) => {
     setTouchEnd(e.targetTouches[0].clientX);
   };
   
   // 处理触摸结束 - 滑动切换题目
   const handleTouchEnd = () => {
     if (!showWelcome && !quizCompleted) {
       // 向右滑动 - 上一题
       if (touchEnd - touchStart > minSwipeDistance && currentQuestionIndex > 0) {
         setCurrentQuestionIndex(prevIndex => prevIndex - 1);
       }
       
       // 向左滑动 - 下一题
       if (touchStart - touchEnd > minSwipeDistance && currentQuestionIndex < quizQuestions.length - 1) {
         setCurrentQuestionIndex(prevIndex => prevIndex + 1);
       }
     }
   };
  
  // 计算当前问题
  const currentQuestion = quizQuestions[currentQuestionIndex];
  
  // 处理答案提交
  const handleAnswer = (questionScore: number) => {
    // 添加分数
    setScore(prevScore => prevScore + questionScore);
    
    // 检查是否是最后一题
    if (currentQuestionIndex === quizQuestions.length - 1) {
      // 完成测验，计算结果
      setTimeout(() => {
        const finalResult = getResultType(score + questionScore);
        setResult(finalResult);
        setQuizCompleted(true);
      }, 1000);
    } else {
      // 进入下一题
      setTimeout(() => {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      }, 800);
    }
  };
  
  // 重新开始测验
   const restartQuiz = () => {
     setCurrentQuestionIndex(0);
     setScore(0);
     setQuizCompleted(false);
     setResult(null);
     setShowWelcome(true);
     // 重置背景为默认
     document.body.classList.remove("elysium", "niflheim", "duat");
   };
  
  // 开始测验
  const startQuiz = () => {
    setShowWelcome(false);
  };
  
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 py-12 relative overflow-hidden">
       {/* 背景装饰 */}
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_rgba(121,56,236,0.1),transparent_70%)] rune-bg animate-pulse"></div>
       
       {/* 动态光效 */}
       <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-600/10 rounded-full filter blur-3xl animate-pulse"></div>
       <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
       
       {/* 烛光效果 */}
       <div className="absolute top-1/4 left-1/5 w-24 h-24 bg-yellow-500/5 rounded-full filter blur-2xl animate-candle"></div>
      <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full filter blur-3xl"></div>
      
      <div className="relative z-10 w-full max-w-4xl mx-auto">
        {/* 标题 */}
         <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#FFD700] mb-2 font-serif animate-breathe" style={{textShadow: '0 0 8px rgba(255,215,0,0.7), 0 0 15px rgba(255,215,0,0.3)'}}>幻神·神格测试</h1>
            <p className="text-[#B0B0B0] max-w-lg mx-auto">探索你的内心神格，揭示你真正的力量与倾向</p>
        </div>
        
        {/* 欢迎界面 */}
        {showWelcome && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 max-w-2xl mx-auto"
          >
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-crown text-4xl text-white"></i>
              </div>
              
              <h2 className="text-2xl font-bold text-white">欢迎进行神格测试</h2>
              
              <p className="text-gray-300 leading-relaxed">
                本测试包含40道题目，将揭示你的神格倾向。每个问题有5个选项，请选择最符合你真实想法的答案。
                完成所有问题后，我们将根据你的选择分析你的神格属性。
              </p>
              
              <div className="pt-4">
                <motion.button
                  onClick={startQuiz}
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  开始测试
                  <i className="fa-solid fa-arrow-right ml-2"></i>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* 测验界面 */}
        {!showWelcome && !quizCompleted && (
          <div className="space-y-8">
            {/* 进度条 */}
            <ProgressBar 
              currentQuestion={currentQuestionIndex + 1} 
              totalQuestions={quizQuestions.length} 
            />
            
            {/* 问题卡片 */}
             <div 
               className="relative h-[500px]"
               onTouchStart={handleTouchStart}
               onTouchMove={handleTouchMove}
               onTouchEnd={handleTouchEnd}
             >
               <QuestionCard
                 question={currentQuestion}
                 onAnswer={handleAnswer}
                 isCurrent={true}
               />
               
               {/* 滑动提示 */}
               <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-2 text-gray-400 text-sm">
                 <i className="fa-solid fa-hand-point-left mr-1"></i>
                 滑动切换题目
                 <i className="fa-solid fa-hand-point-right ml-1"></i>
               </div>
             </div>
          </div>
        )}
        
        {/* 结果界面 */}
        {quizCompleted && result && (
          <ResultsDisplay 
            score={score} 
            result={result} 
            onRestart={restartQuiz} 
          />
        )}
      </div>
      
      {/* 页脚 */}
      {!showWelcome && (
        <div className="absolute bottom-4 left-0 right-0 text-center text-gray-500 text-sm">
          {!quizCompleted && (
            <p>幻神·神格测试 &copy; {new Date().getFullYear()}</p>
          )}
        </div>
      )}
    </div>
  );
}