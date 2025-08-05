import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  return (
     <div className="min-h-screen text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
       {/* 背景效果 */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(121,56,236,0.1),transparent_70%)] rune-bg animate-pulse"></div>
       
       {/* 动态光效 */}
       <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl animate-pulse"></div>
       <div className="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
       
       {/* 烛光效果 */}
       <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-yellow-500/5 rounded-full filter blur-2xl animate-candle"></div>
       <div className="absolute bottom-1/4 right-1/3 w-24 h-24 bg-red-500/5 rounded-full filter blur-2xl animate-candle" style={{animationDelay: '2s'}}></div>
      
       <div className="content-container relative z-10 max-w-4xl w-full mx-auto text-center">
        {/* 标题区域 */}
        <div className="mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#FFD700] leading-tight font-serif animate-breathe" style={{textShadow: '0 0 10px rgba(255,215,0,0.7), 0 0 20px rgba(255,215,0,0.3)'}}>
             幻神·神格测试
           </h1>
           <p className="text-xl text-[#B0B0B0] max-w-2xl mx-auto">
             探索你的内心神格，揭示隐藏的力量与倾向
          </p>
        </div>
        
        {/* 主视觉 */}
        <div className="relative w-full max-w-2xl mx-auto mb-16">
          <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/20">
            <img 
              src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=fantasy+god+mythical+character+mystical+background+divine+aura+purple+and+blue+color+scheme&sign=964bd11813658dccf21c0a5027681a30" 
              alt="幻神·神格测试" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>
          </div>
          
          {/* 装饰元素 */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-600/20 rounded-full filter blur-2xl"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/20 rounded-full filter blur-2xl"></div>
        </div>
        
        {/* 开始测试按钮 */}
         <motion.div
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.98 }}
           transition={{ type: 'spring', stiffness: 300, damping: 30 }}
         >
           <Link 
             to="/quiz"
             className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full text-white font-bold text-lg shadow-xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 animate-breathe relative overflow-hidden group"
           >
             <span className="relative z-10 flex items-center justify-center">
               开始神格测试
               <i className="fa-solid fa-arrow-right ml-2"></i>
             </span>
             {/* 符文光晕效果 */}
             <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.2),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
           </Link>
         </motion.div>
        
        {/* 特点介绍 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-3xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <i className="fa-solid fa-question-circle text-purple-400 text-xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">40道专业题目</h3>
            <p className="text-gray-400 text-sm">精心设计的测试题，全面评估你的神格倾向</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <i className="fa-solid fa-balance-scale text-purple-400 text-xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">精准神格判定</h3>
            <p className="text-gray-400 text-sm">科学的评分系统，揭示你的真实神格属性</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mb-4 mx-auto">
              <i className="fa-solid fa-lightbulb text-purple-400 text-xl"></i>
            </div>
            <h3 className="text-xl font-bold mb-2 text-white">深度解析报告</h3>
            <p className="text-gray-400 text-sm">详细的结果分析，助你了解自己的内在力量</p>
          </div>
        </div>
      </div>
      
      {/* 页脚 */}
      <div className="absolute bottom-4 left-0 right-0 text-center text-gray-500 text-sm">
        <p>幻神·神格测试 &copy; {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}