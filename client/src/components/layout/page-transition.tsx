import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { getAnimationConfig } from "@/lib/animation-config";

interface PageTransitionProps {
  children: React.ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    x: 20,
    scale: 0.98
  },
  in: {
    opacity: 1,
    x: 0,
    scale: 1
  },
  out: {
    opacity: 0,
    x: -20,
    scale: 0.98
  }
};

export default function PageTransition({ children }: PageTransitionProps) {
  const [location] = useLocation();
  const config = getAnimationConfig();
  
  const pageTransition = {
    type: "tween",
    ease: config.easing.easeInOut,
    duration: config.duration.normal
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="w-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}