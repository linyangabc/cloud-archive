
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Ripple {
  id: string;
  x: number;
  y: number;
  size: number;
}

interface RainRipplesProps {
  slowMode?: boolean;
}

const RainRipples: React.FC<RainRipplesProps> = ({ slowMode = false }) => {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const addRipple = useCallback(() => {
    const id = Math.random().toString(36).substring(7);
    const newRipple: Ripple = {
      id,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 150 + 50,
    };
    setRipples(prev => [...prev.slice(-12), newRipple]);
  }, []);

  useEffect(() => {
    const interval = setInterval(addRipple, slowMode ? 3500 : 1800);
    return () => clearInterval(interval);
  }, [addRipple, slowMode]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {ripples.map(ripple => (
          <motion.div
            key={ripple.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 0.1, 0], 
              scale: 1,
              transition: { duration: slowMode ? 8 : 4, ease: "easeOut" } 
            }}
            exit={{ opacity: 0 }}
            style={{
              position: 'absolute',
              left: `${ripple.x}%`,
              top: `${ripple.y}%`,
              width: ripple.size,
              height: ripple.size,
              borderRadius: '50%',
              border: '1px solid rgba(0, 0, 0, 0.05)',
              transform: 'translate(-50%, -50%)',
              boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.02)'
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default RainRipples;
