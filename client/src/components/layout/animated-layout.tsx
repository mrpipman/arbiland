import { motion } from "framer-motion";
import { getAnimationConfig } from "@/lib/animation-config";

interface AnimatedLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const getLayoutVariants = () => {
  const config = getAnimationConfig();
  return {
    hidden: {
      opacity: 0,
      y: 10
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: config.duration.normal,
        ease: config.easing.easeOut,
        staggerChildren: config.stagger.children
      }
    }
  };
};

export const getChildVariants = () => {
  const config = getAnimationConfig();
  return {
    hidden: {
      opacity: 0,
      y: 5
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: config.duration.fast,
        ease: config.easing.easeOut
      }
    }
  };
};

export default function AnimatedLayout({ children, className = "" }: AnimatedLayoutProps) {
  const layoutVariants = getLayoutVariants();
  
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={layoutVariants}
    >
      {children}
    </motion.div>
  );
}

// Legacy export
export const childVariants = getChildVariants();