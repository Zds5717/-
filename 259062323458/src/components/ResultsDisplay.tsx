import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { ResultType } from '@/data/resultTypes';

interface ResultsDisplayProps {
  score: number;
  result: ResultType;
  onRestart: () => void;
}

 export default function ResultsDisplay({ score, result, onRestart }: ResultsDisplayProps) {
   // 设置背景根据阵营结果
   useEffect(() => {
     const body = document.body;
     // 移除所有阵营类
     body.classList.remove("elysium", "niflheim", "duat");
     
     // 根据不同阵营添加对应的类
      switch(result.domain) {
        case "Luminara（光辉神域）":
        case "Asgard（阿斯加德神域）":
          body.classList.add("elysium");
          break;
        case "Abyssos（深渊神域）":
        case "Niflheim（北欧灰域神）":
          body.classList.add("niflheim");
          break;
        case "Valhalla（英灵神域）":
          body.classList.add("duat");
          break;
        default:
          // 默认背景不改变
          break;
      }
      
      // 添加阵营特定的前景元素
      const existingOverlay = document.querySelector('.faction-overlay');
      if (existingOverlay) existingOverlay.remove();
      
      const overlay = document.createElement('div');
      overlay.className = 'faction-overlay fixed inset-0 pointer-events-none';
      
      switch(result.domain) {
        case "Luminara（光辉神域）":
        case "Asgard（阿斯加德神域）":
          overlay.style.backgroundImage = "radial-gradient(circle at 20% 30%, rgba(120, 180, 255, 0.1) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(180, 200, 255, 0.1) 0%, transparent 40%)";
          break;
        case "Abyssos（深渊神域）":
        case "Niflheim（北欧灰域神）":
          overlay.style.backgroundImage = "radial-gradient(circle at 30% 40%, rgba(100, 150, 255, 0.05) 0%, transparent 30%), radial-gradient(circle at 70% 60%, rgba(150, 200, 255, 0.05) 0%, transparent 30%)";
          overlay.style.animation = "snowfall 20s linear infinite";
          break;
        case "Valhalla（英灵神域）":
          overlay.style.backgroundImage = "radial-gradient(circle at 40% 50%, rgba(255, 200, 100, 0.1) 0%, transparent 30%), radial-gradient(circle at 60% 50%, rgba(255, 150, 50, 0.1) 0%, transparent 30%)";
          break;
      }
      
      document.body.appendChild(overlay);
   }, [result]);
  // 根据结果类型选择不同的背景渐变
  const getBackgroundGradient = () => {
    switch (result.title) {
      case "极度服从者（M极）":
        return "from-blue-900 via-indigo-900 to-purple-900";
      case "偏向服从（M）":
        return "from-blue-800 via-blue-700 to-indigo-800";
      case "双向切换（SM）":
        return "from-purple-800 via-indigo-700 to-blue-800";
      case "偏向支配（S）":
        return "from-pink-800 via-purple-700 to-indigo-800";
      case "极端支配者（S极）":
        return "from-pink-900 via-purple-900 to-red-900";
      default:
        return "from-purple-800 via-indigo-700 to-blue-800";
    }
  };

  return (
    <motion.div
      className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* 背景渐变 */}
       <div className={`absolute inset-0 ${getBackgroundGradient()} opacity-90 rune-bg`}></div>
       
       {/* 动态背景效果 */}
       <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-white/5 rounded-full filter blur-3xl animate-pulse"></div>
       <div className="absolute bottom-0 left-1/4 w-40 h-40 bg-white/5 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
       <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-white/5 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
       
       {/* 烛光效果 */}
       <div className="absolute top-1/4 left-1/5 w-24 h-24 bg-yellow-500/10 rounded-full filter blur-2xl animate-candle"></div>
       <div className="absolute bottom-1/3 right-1/5 w-20 h-20 bg-red-500/10 rounded-full filter blur-2xl animate-candle" style={{animationDelay: '1.5s'}}></div>
      
      <div className="relative z-10 p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">神格测试结果</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>
        
        {/* 分数显示 */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 mb-8 text-center">
          <p className="text-gray-300 mb-2">你的得分</p>
           <div className="text-5xl font-bold text-white mb-2">{score}</div>
         </div>
        
        {/* 结果内容 */}
        <div className="space-y-6 text-white">
          <div>
           <h3 className="text-gray-400 text-sm mb-1">人格判定</h3>
           <p className="text-2xl font-bold font-serif text-[#E0E0E0] text-shadow-[0_0_8px_rgba(92,92,255,0.7)]">{result.title}</p>
          </div>
          
          <div>
           <h3 className="text-gray-400 text-sm mb-1">幻神定位</h3>
           <p className="text-xl font-serif text-[#E0E0E0]">{result.subtitle}</p>
          </div>
          
          <div>
           <h3 className="text-gray-400 text-sm mb-1">解析</h3>
           <p className="text-[#B0B0B0] leading-relaxed">{result.description}</p>
          </div>
          
           <div>
             <h3 className="text-gray-400 text-sm mb-1">推荐神域</h3>
             <div className="flex items-center">
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-3">
                 <i className="fa-solid fa-crown text-[#FFD700]"></i>
              </div>
               <p className="text-xl font-medium font-serif text-[#E0E0E0]">{result.domain}</p>
            </div>
          </div>
        </div>
        
         {/* 按钮区域 */}
         <div className="mt-10 space-y-4">
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
             {/* 保存结果按钮 */}
             <motion.button
               onClick={() => alert('分享海报生成功能即将上线')}
               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full text-white font-medium shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300 flex-1 sm:flex-none sm:w-auto justify-center"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.98 }}
             >
               <i className="fa-solid fa-download mr-2"></i>保存结果
             </motion.button>
             
             {/* 重新测试按钮 */}
             <motion.button
               onClick={onRestart}
               className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-medium shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all duration-300 flex-1 sm:flex-none sm:w-auto justify-center"
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.98 }}
             >
               <i className="fa-solid fa-redo mr-2"></i>重新测试
             </motion.button>
           </div>
           
           {/* 加入社群 */}
           <div className="mt-8 text-center">
             <h3 className="text-gray-400 text-sm mb-4">加入神域阵营</h3>
             <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 inline-block">
               <div className="w-48 h-48 bg-gray-800 rounded-lg flex items-center justify-center mb-2">
                 <i className="fa-solid fa-qrcode text-6xl text-gray-600"></i>
               </div>
               <p className="text-sm text-gray-300">扫码加入{result.domain}阵营</p>
             </div>
           </div>
         </div>
      </div>
    </motion.div>
  );
}