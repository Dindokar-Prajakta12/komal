// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const questions = [
//   {
//     q: "Where did we first meet?",
//     options: ["The Coffee Shop", "College Library", "Friend's Wedding", "The Park"],
//     correct: 1
//   },
//   {
//     q: "What is my favorite thing about you?",
//     options: ["Your Smile", "Your Kindness", "How you cook", "Everything!"],
//     correct: 3
//   }
// ];

// export default function Quiz() {
//   const [current, setCurrent] = useState(0);
//   const [showFeedback, setShowFeedback] = useState(false);

//   return (
//     <div className="flex flex-col items-center py-10">
//       <h2 className="mb-8 text-3xl font-bold text-pink-600">The Love Quiz</h2>
      
//       <AnimatePresence mode="wait">
//         <motion.div 
//           key={current}
//           initial={{ opacity: 0, x: 20 }}
//           animate={{ opacity: 1, x: 0 }}
//           exit={{ opacity: 0, x: -20 }}
//           className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl"
//         >
//           <p className="mb-6 text-xl font-semibold text-gray-800">{questions[current].q}</p>
//           <div className="space-y-3">
//             {questions[current].options.map((opt, i) => (
//               <button 
//                 key={i}
//                 onClick={() => current < questions.length - 1 ? setCurrent(c => c + 1) : setShowFeedback(true)}
//                 className="w-full rounded-xl border-2 border-pink-50 py-3 text-pink-600 transition-all hover:bg-pink-600 hover:text-white"
//               >
//                 {opt}
//               </button>
//             ))}
//           </div>
//         </motion.div>
//       </AnimatePresence>

//       {showFeedback && (
//         <p className="mt-6 text-pink-500 font-bold animate-bounce text-xl">
//           You know me so well! ❤️
//         </p>
//       )}
//     </div>
//   );
// }



import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const questions = [
  {
    q: "How many years have we completed together?",
    options: ["6 Years", "7 Years", "8 Years"],
    correct: 1
  },
  {
    q: "What is my favorite thing about you?",
    options: ["Your Smile", "Your Kindness", "Your Cooking Skills", "Everything!"],
    correct: 3
  },
  {
    q: "What was the best moment for us?",
    options: ["Our Wedding Day", "When our family became 3 from 2", "Both A and B"],
    correct: 2
  }
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [acceptedValentine, setAcceptedValentine] = useState(false);

  const moveNoButton = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;
    setNoBtnPos({ x: randomX, y: randomY });
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setIsFinished(true);
    }
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 py-10">
      <h2 className="mb-10 font-serif text-3xl font-bold text-pink-600 md:text-4xl">The Love Quiz</h2>

      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl shadow-pink-100 md:p-10"
          >
            <span className="mb-2 block text-sm font-bold tracking-widest text-pink-300 uppercase">
              Question {current + 1} of {questions.length}
            </span>
            <p className="mb-8 text-xl font-bold text-gray-800 leading-tight">
              {questions[current].q}
            </p>
            <div className="space-y-4">
              {questions[current].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={handleNext}
                  className="w-full rounded-2xl border-2 border-pink-50 bg-pink-50/30 py-4 text-pink-600 transition-all active:scale-95 hover:bg-pink-600 hover:text-white"
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        ) : !acceptedValentine ? (
          <motion.div
            key="valentine"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h3 className="mb-8 text-4xl font-bold text-pink-600">Will you be my Valentine? 🌹</h3>
            <div className="relative flex h-40 items-center justify-center gap-6">
              <button
                onClick={() => setAcceptedValentine(true)}
                className="z-10 rounded-full bg-green-500 px-10 py-4 text-xl font-bold text-white shadow-lg transition-transform active:scale-90"
              >
                Yes!
              </button>
              
              <motion.button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                animate={{ x: noBtnPos.x, y: noBtnPos.y }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-full bg-gray-400 px-10 py-4 text-xl font-bold text-white shadow-lg"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Animated Hearts Background */}
              {[...Array(12)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: [0, 1, 0], y: -200, x: (i - 6) * 30 }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  className="absolute text-3xl"
                >
                  ❤️
                </motion.span>
              ))}
              
              <span className="text-8xl">🧸</span>
              <h3 className="mt-6 text-4xl font-bold text-pink-600">Yay! Thank You!</h3>
              <p className="mt-4 text-2xl font-medium text-pink-400">I Love You khupppppp saarr khupp saarr 😁! ❤️❤️❤️</p>
              
              <button 
                onClick={() => {setIsFinished(false); setCurrent(0); setAcceptedValentine(false)}}
                className="mt-8 text-sm text-pink-300 underline"
              >
                Play Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}