import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-primary to-pink-soft p-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="w-32 h-32 bg-white rounded-[40px] shadow-2xl flex items-center justify-center mb-8"
      >
        <Heart className="text-pink-deep fill-pink-primary" size={60} />
      </motion.div>
      
      <motion.h1
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-4xl font-bold text-white tracking-widest"
      >
        BLOOM
      </motion.h1>
      
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-white/80 mt-2 font-medium tracking-wide"
      >
        Grow your fortune beautifully
      </motion.p>
      
      <div className="absolute bottom-12 flex space-x-2">
         {[0, 1, 2].map((i) => (
           <motion.div
             key={i}
             animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
             transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
             className="w-2 h-2 rounded-full bg-white"
           />
         ))}
      </div>
    </div>
  );
};

export default SplashScreen;
