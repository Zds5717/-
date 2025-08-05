 import { motion } from 'framer-motion';
 
 interface ProgressBarProps {
   currentQuestion: number;
   totalQuestions: number;
 }
 
 export default function ProgressBar({ currentQuestion, totalQuestions }: ProgressBarProps) {
   const progressPercentage = (currentQuestion / totalQuestions) * 100;
   
   return (
     <div className="w-full max-w-2xl mx-auto mb-8 relative">
       <div className="flex justify-between text-sm mb-2">
         <span className="text-gray-400">问题 {currentQuestion}/{totalQuestions}</span>
         <span className="text-gray-400">{Math.round(progressPercentage)}% 完成</span>
       </div>
       <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden relative">
         <motion.div
           className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full relative overflow-hidden"
           initial={{ width: 0 }}
           animate={{ width: `${progressPercentage}%` }}
           transition={{ type: 'spring', stiffness: 100, damping: 15 }}
         >
           {/* 符文流光效果 */}
           <div className="absolute top-0 bottom-0 left-0 w-20 bg-white/30 blur-sm animate-[runeFlow_2s_infinite]"></div>
         </motion.div>
         
         {/* 进度条背景符文 */}
         <div className="absolute top-0 bottom-0 left-0 right-0 flex items-center justify-between px-2 pointer-events-none">
           {[...Array(10)].map((_, i) => (
             <div key={i} className="text-xs text-gray-600 opacity-30">
               {String.fromCharCode(0x1F6E0 + i)}
             </div>
           ))}
         </div>
       </div>
       
       {/* 添加自定义动画 */}
       <style jsx>{`
         @keyframes runeFlow {
           0% { transform: translateX(-100%); }
           100% { transform: translateX(600%); }
         }
       `}</style>
     </div>
   );
}