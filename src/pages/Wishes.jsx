
// import { motion } from 'framer-motion';

// const wishes = [
//   "To my wonderful husband: Thank you for being my forever. Happy Anniversary!",
//   "Every day with you is a gift. Here is to a lifetime of more love and laughter.",
//   "You are the heart of our home and the love of my life. I love you more each year."
// ];

// export default function Wishes() {
//   return (
//     <div className="min-h-screen bg-[#FFF5F7] py-10 px-4">
//       <div className="mx-auto max-w-2xl space-y-10">
        
//         {/* Main Featured Letter from the Image */}
//         <motion.div 
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="rounded-3xl bg-white p-8 text-center shadow-2xl shadow-pink-100 md:p-12"
//         >
//           <h1 className="mb-4 text-3xl font-bold text-[#D63384] md:text-5xl">
//             Happy Anniversary ❤️
//           </h1>
          
//           <div className="mb-6 flex justify-center text-4xl">
//             💑
//           </div>

//           <div className="space-y-6 font-medium text-gray-700 md:text-xl">
//             <p className="text-lg font-semibold text-gray-800">Dear My Husband,</p>
            
//             <p className="leading-relaxed">
//               Every day with you is a beautiful blessing. Thank you for your love, care, and endless support. You make my life complete.
//             </p>
            
//             <p className="italic text-gray-600">
//               I still choose you.<br />
//               Today. Tomorrow. Always.
//             </p>

//             <div className="pt-4">
//               <p className="font-bold text-gray-800">Forever Yours,</p>
//               <p className="text-2xl font-bold text-gray-900">Komal 💕</p>
//             </div>
//           </div>
//         </motion.div>

//         <hr className="border-pink-200" />

//         {/* Other Wishes Grid */}
//         <div className="grid gap-6 md:grid-cols-2">
//           {wishes.map((wish, index) => (
//             <motion.div 
//               key={index}
//               whileHover={{ scale: 1.05 }}
//               className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-lg shadow-pink-50"
//             >
//               <span className="mb-3 text-2xl text-pink-400">✨</span>
//               <p className="text-gray-600 leading-relaxed">{wish}</p>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }


import { motion } from 'framer-motion';

const wishes = [
  "To my wonderful husband: Thank you for being my forever. Happy Anniversary!",
  "Every day with you is a gift. Here is to a lifetime of more love and laughter.",
  "You are the heart of our home and the love of my life. I love you more each year."
];

// --- New Celebration Component ---
const FloatingCelebration = () => {
  const items = ['❤️', '💖', '🎈', '🎂', '✨', '🎈', '💕'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            y: '110vh', 
            x: `${Math.random() * 100}vw`, 
            opacity: 0,
            scale: Math.random() * 0.5 + 0.5 
          }}
          animate={{ 
            y: '-10vh', 
            opacity: [0, 1, 1, 0],
            x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 40}px)` 
          }}
          transition={{ 
            duration: Math.random() * 8 + 7, 
            repeat: Infinity, 
            delay: Math.random() * 15,
            ease: "linear"
          }}
          className="absolute text-2xl md:text-3xl"
        >
          {items[i % items.length]}
        </motion.div>
      ))}
    </div>
  );
};

export default function Wishes() {
  return (
    <div className="relative min-h-screen bg-[#FFF5F7] py-10 px-4 pb-32 overflow-x-hidden">
      {/* Background Celebration Layer */}
      <FloatingCelebration />

      <div className="relative z-10 mx-auto max-w-2xl space-y-10">
        
        {/* Main Featured Letter */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          // Added whileTap for mobile responsiveness
          whileTap={{ scale: 0.98 }}
          className="rounded-3xl bg-white p-8 text-center shadow-2xl shadow-pink-100 md:p-12 border-2 border-white"
        >
          <h1 className="mb-4 text-3xl font-bold text-[#D63384] md:text-5xl drop-shadow-sm">
            Happy Anniversary ❤️
          </h1>
          
          <div className="mb-6 flex justify-center text-5xl animate-bounce">
            💑
          </div>

          <div className="space-y-6 font-medium text-gray-700 md:text-xl">
            <p className="text-lg font-semibold text-gray-800">Dear My Husband,</p>
            
            <p className="leading-relaxed">
              Every day with you is a beautiful blessing. Thank you for your love, care, and endless support. You make my life complete.
            </p>
            
            <p className="italic text-gray-600">
              I still choose you.<br />
              Today. Tomorrow. Always.
            </p>

            <div className="pt-4 border-t border-pink-50">
              <p className="font-bold text-gray-800">Forever Yours,</p>
              <p className="text-2xl font-bold text-[#D63384]">Komal 💕</p>
            </div>
          </div>
        </motion.div>

        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-pink-200"></div>
          <span className="text-pink-300">✨ ✨ ✨</span>
          <div className="h-[1px] flex-1 bg-pink-200"></div>
        </div>

        {/* Other Wishes Grid */}
        <div className="grid gap-6 sm:grid-cols-2">
          {wishes.map((wish, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              // Works on Desktop (Hover) and Mobile (Tap)
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center justify-center rounded-2xl bg-white p-6 text-center shadow-lg shadow-pink-50 border border-pink-50"
            >
              <span className="mb-3 text-2xl text-pink-400">💖</span>
              <p className="text-gray-600 leading-relaxed font-medium">{wish}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}