import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Bubble {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  opacity: number;
  blur: number;
}

const AnimatedBubbleBackground: React.FC = () => {
  // Generate random bubbles with varying properties
  const bubbles = useMemo(() => {
    const bubbleArray: Bubble[] = [];
    // Responsive bubble count based on screen size
    const bubbleCount = typeof window !== 'undefined' && window.innerWidth < 768 ? 10 : 15;

    for (let i = 0; i < bubbleCount; i++) {
      // Responsive bubble sizes
      const maxSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 60 : 80;
      const minSize = typeof window !== 'undefined' && window.innerWidth < 768 ? 15 : 20;
      
      bubbleArray.push({
        id: i,
        size: Math.random() * maxSize + minSize, // Responsive sizing
        x: Math.random() * 100, // 0-100% of screen width
        y: Math.random() * 100, // 0-100% of screen height
        duration: Math.random() * 20 + 15, // 15-35 seconds
        delay: Math.random() * 10, // 0-10 seconds delay
        opacity: Math.random() * 0.3 + 0.1, // 0.1-0.4 opacity
        blur: Math.random() * 2 + 1, // 1-3px blur
      });
    }

    return bubbleArray;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full bg-gradient-to-br from-blue-400/20 to-purple-500/20 backdrop-blur-sm"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.x}%`,
            top: `${bubble.y}%`,
            filter: `blur(${bubble.blur}px)`,
            opacity: bubble.opacity,
          }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 20, -10, 15, 0],
            scale: [1, 1.1, 0.9, 1.05, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Additional floating particles for extra depth */}
      {Array.from({ length: typeof window !== 'undefined' && window.innerWidth < 768 ? 5 : 8 }).map((_, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute rounded-full bg-gradient-to-r from-cyan-300/30 to-blue-400/30"
          style={{
            width: typeof window !== 'undefined' && window.innerWidth < 768 ? '6px' : '8px',
            height: typeof window !== 'undefined' && window.innerWidth < 768 ? '6px' : '8px',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, -25, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: Math.random() * 15 + 10,
            delay: Math.random() * 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBubbleBackground;