// import { useState, useRef } from 'react';
// import { motion } from 'framer-motion';
// import { Music, Pause, Play } from 'lucide-react';
// import favoriteSong from '../assets/song.mp3'; // <-- Put your song in assets and name it song.mp3

// export default function MusicPlayer() {
//   const [isPlaying, setIsPlaying] = useState(false);
//   const audioRef = useRef(null);

//   const togglePlay = () => {
//     if (isPlaying) {
//       audioRef.current.pause();
//     } else {
//       audioRef.current.play();
//     }
//     setIsPlaying(!isPlaying);
//   };

//   return (
//     <div className="fixed bottom-24 right-6 z-[60] md:bottom-10 md:right-10">
//       <audio ref={audioRef} src={favoriteSong} loop />
      
//       <motion.button
//         whileHover={{ scale: 1.1 }}
//         whileTap={{ scale: 0.9 }}
//         onClick={togglePlay}
//         className={`flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-colors ${
//           isPlaying ? 'bg-pink-500 text-white' : 'bg-white text-pink-500'
//         }`}
//       >
//         {isPlaying ? (
//           <motion.div
//             animate={{ rotate: 360 }}
//             transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
//           >
//             <Pause size={24} />
//           </motion.div>
//         ) : (
//           <Play size={24} className="ml-1" />
//         )}
//       </motion.button>

//       {/* Pulsing Ring Animation when playing */}
//       {isPlaying && (
//         <motion.div
//           initial={{ scale: 1, opacity: 0.5 }}
//           animate={{ scale: 1.5, opacity: 0 }}
//           transition={{ duration: 1.5, repeat: Infinity }}
//           className="absolute inset-0 rounded-full bg-pink-400"
//         />
//       )}
//     </div>
//   );
// }


import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pause, Play, Music } from 'lucide-react';
import favoriteSong from '../assets/song.mp3';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-24 right-6 z-[60] flex flex-col items-end gap-3 md:bottom-10 md:right-10">
      
      {/* Small Rounded Heading / Label */}
      <AnimatePresence>
        {!isPlaying && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="rounded-full bg-white/90 px-4 py-1 text-sm font-semibold text-pink-600 shadow-md backdrop-blur-sm border border-pink-100"
          >
            Play our song ✨
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <audio ref={audioRef} src={favoriteSong} loop />
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-500 ${
            isPlaying ? 'bg-pink-500 text-white' : 'bg-white text-pink-500 border-2 border-pink-50'
          }`}
        >
          {isPlaying ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <Pause size={24} />
            </motion.div>
          ) : (
            <Play size={24} className="ml-1" />
          )}
        </motion.button>

        {/* Pulsing Ring Animation */}
        {isPlaying && (
          <motion.div
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-pink-300"
          />
        )}
      </div>
    </div>
  );
}