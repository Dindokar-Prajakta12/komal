// import { motion } from 'framer-motion';

// // 1. Import your local images from the assets folder
// import p1 from '../assets/p1.jpeg';
// import p2 from '../assets/p2.jpeg';
// import p3 from '../assets/p3.jpeg';
// import p4 from '../assets/p4.jpeg';
// import p5 from '../assets/p5.jpeg';
// import p6 from '../assets/p6.jpeg';
// import p7 from '../assets/p7.jpeg';
// import p8 from '../assets/p8.jpeg';
// import p9 from '../assets/p9.jpeg';
// import p10 from '../assets/p10.jpeg';
// import p11 from '../assets/p11.jpeg';
// import p12 from '../assets/p12.jpeg';
// import p13 from '../assets/p13.jpeg';

// // 2. Put the imported variables into the array
// const images = [p9, p10, p11, p12 ,p1, p2, p3, p4, p5, p6, p7, p8, p13];

// export default function Gallery() {
//   return (
//     <div className="min-h-screen bg-[#FFF5F7] px-4 py-10">
//       <h2 className="mb-10 text-center font-serif text-4xl font-bold text-pink-600">
//         Our Beautiful Memories
//       </h2>
      
//       {/* 3. Fully responsive grid: 1 col on small mobile, 2 on tablet, 3 on desktop */}
//       <div className="mx-auto max-w-5xl grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
//         {images.map((img, idx) => (
//           <motion.div 
//             key={idx}
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             whileHover={{ scale: 1.05, rotate: 1 }}
//             className="group relative overflow-hidden rounded-2xl border-4 border-white bg-white shadow-xl shadow-pink-100 transition-all"
//           >
//             <img 
//               src={img} 
//               alt={`Memory ${idx + 1}`} 
//               className="h-64 w-full object-cover grayscale-[20%] transition-all duration-500 group-hover:grayscale-0 md:h-72"
//               loading="lazy"
//             />
            
//             {/* Romantic Overlay Effect */}
//             <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// }


import { motion } from 'framer-motion';

// Imports (Keep your existing imports p1 through p13)
import p1 from '../assets/p1.jpeg';
import p2 from '../assets/p2.jpeg';
import p3 from '../assets/p3.jpeg';
import p4 from '../assets/p4.jpeg';
import p5 from '../assets/p5.jpeg';
import p6 from '../assets/p6.jpeg';
import p7 from '../assets/p7.jpeg';
import p8 from '../assets/p8.jpeg';
import p9 from '../assets/p9.jpeg';
import p10 from '../assets/p10.jpeg';
import p11 from '../assets/p11.jpeg';
import p12 from '../assets/p12.jpeg';
import p13 from '../assets/p13.jpeg';

const images = [p9, p10, p11, p12 ,p1, p2, p3, p4, p5, p6, p7, p8, p13];

const HeartBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {[...Array(10)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: '110vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
        animate={{ 
          y: '-10vh', 
          opacity: [0, 0.5, 0],
          x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 30}px)` 
        }}
        transition={{ 
          duration: Math.random() * 5 + 5, 
          repeat: Infinity, 
          delay: Math.random() * 5 
        }}
        className="absolute text-pink-200 text-xl"
      >
        ❤️
      </motion.div>
    ))}
  </div>
);

export default function Gallery() {
  return (
    // Added overflow-x-hidden and extra bottom padding for mobile nav clearance
    <div className="relative min-h-screen bg-[#FFF5F7] px-4 pt-10 pb-32 overflow-x-hidden">
      <HeartBackground />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10 mx-auto max-w-5xl"
      >
        <h2 className="mb-10 text-center font-serif text-3xl font-bold text-pink-600 md:text-5xl">
          Our Beautiful Memories ✨
        </h2>
        
        {/* Responsive Grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              
              // whileTap ensures the effect works on mobile touch
              whileHover={{ scale: 1.02, rotate: idx % 2 === 0 ? 1 : -1 }}
              whileTap={{ scale: 0.98 }} 
              
              className="group relative overflow-hidden rounded-2xl border-[6px] border-white bg-white shadow-xl shadow-pink-200/50"
            >
              <img 
                src={img} 
                alt={`Memory ${idx + 1}`} 
                className="aspect-[4/5] w-full object-cover transition-all duration-700 group-hover:scale-110"
                loading="lazy"
              />
              
              {/* Overlay that appears on Tap/Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-600/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100 flex items-end justify-center pb-6">
                <span className="text-white font-serif italic text-xl drop-shadow-md">
                  Always Together ♾️
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}