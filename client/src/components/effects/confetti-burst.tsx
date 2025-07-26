import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { getAnimationConfig } from "@/lib/animation-config";

interface ConfettiBurstProps {
  trigger: boolean;
  onComplete?: () => void;
  intensity?: 'light' | 'medium' | 'heavy';
  colors?: string[];
}

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
  shape: 'circle' | 'square' | 'triangle';
}

const defaultColors = [
  '#FFD700', // Gold
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#96CEB4', // Green
  '#FFEAA7', // Yellow
  '#DDA0DD', // Plum
  '#98D8C8'  // Mint
];

export default function ConfettiBurst({ 
  trigger, 
  onComplete, 
  intensity = 'medium',
  colors = defaultColors 
}: ConfettiBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isActive, setIsActive] = useState(false);
  const config = getAnimationConfig();

  const particleCount = {
    light: 15,
    medium: 30,
    heavy: 50
  };

  const generateParticles = (): Particle[] => {
    const count = particleCount[intensity];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100 - 50, // -50 to 50
      y: Math.random() * 100 - 50,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 0.8, // 0.5 to 1.3
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)] as 'circle' | 'square' | 'triangle'
    }));
  };

  useEffect(() => {
    if (trigger && !isActive) {
      setIsActive(true);
      setParticles(generateParticles());
      
      const timer = setTimeout(() => {
        setIsActive(false);
        setParticles([]);
        onComplete?.();
      }, config.duration.deliberate * 1000 + 1000); // Animation duration + extra time
      
      return () => clearTimeout(timer);
    }
  }, [trigger, isActive, intensity, config.duration.deliberate, onComplete]);

  const particleVariants = {
    initial: {
      opacity: 0,
      scale: 0,
      rotate: 0,
      x: 0,
      y: 0
    },
    animate: (particle: Particle) => ({
      opacity: [0, 1, 1, 0],
      scale: [0, particle.scale, particle.scale * 0.8, 0],
      rotate: [0, particle.rotation, particle.rotation + 180],
      x: [0, particle.x, particle.x * 1.5],
      y: [0, particle.y, particle.y * 1.5 + 50], // Gravity effect
      transition: {
        duration: config.duration.deliberate,
        ease: "easeOut",
        times: [0, 0.2, 0.8, 1]
      }
    })
  };

  const renderParticleShape = (particle: Particle) => {
    const baseClasses = "absolute transform-gpu";
    const size = "w-3 h-3";
    
    switch (particle.shape) {
      case 'circle':
        return (
          <div 
            className={`${baseClasses} ${size} rounded-full`}
            style={{ backgroundColor: particle.color }}
          />
        );
      case 'square':
        return (
          <div 
            className={`${baseClasses} ${size} rounded-sm`}
            style={{ backgroundColor: particle.color }}
          />
        );
      case 'triangle':
        return (
          <div 
            className={`${baseClasses} ${size}`}
            style={{
              width: 0,
              height: 0,
              borderStyle: 'solid',
              borderWidth: '0 6px 12px 6px',
              borderColor: `transparent transparent ${particle.color} transparent`
            }}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <AnimatePresence>
        {isActive && particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute"
            variants={particleVariants}
            initial="initial"
            animate="animate"
            exit="initial"
            custom={particle}
          >
            {renderParticleShape(particle)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// Hook for triggering confetti with profit celebration
export function useConfettiCelebration() {
  const [shouldTrigger, setShouldTrigger] = useState(false);

  const celebrate = (profitAmount?: number) => {
    // Determine intensity based on profit amount
    let intensity: 'light' | 'medium' | 'heavy' = 'medium';
    
    if (profitAmount) {
      if (profitAmount >= 100) intensity = 'heavy';
      else if (profitAmount >= 50) intensity = 'medium';
      else intensity = 'light';
    }

    setShouldTrigger(true);
    
    // Reset trigger after a short delay
    setTimeout(() => setShouldTrigger(false), 100);
  };

  return {
    shouldTrigger,
    celebrate,
    reset: () => setShouldTrigger(false)
  };
}