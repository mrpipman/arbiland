import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { RealTimeNotification } from "@/hooks/use-socket";
import { TrendingUp, Calendar, Target } from "lucide-react";
import { getAnimationConfig, ToastQueue } from "@/lib/animation-config";
import { useAudioFeedback } from "@/hooks/use-audio-feedback";

interface AnimatedToastNotificationProps {
  notification: RealTimeNotification;
}

const getToastVariants = () => {
  const config = getAnimationConfig();
  return {
    hidden: {
      opacity: 0,
      scale: 0.3,
      y: -50,
      rotate: -10
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring",
        ...config.spring.normal,
        duration: config.duration.slow
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      x: 300,
      transition: {
        duration: config.duration.normal,
        ease: config.easing.easeIn
      }
    }
  };
};

const getContentVariants = () => {
  const config = getAnimationConfig();
  return {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: config.stagger.items,
        duration: config.duration.normal,
        ease: config.easing.easeOut
      }
    }
  };
};

const getIconVariants = () => {
  const config = getAnimationConfig();
  return {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        ...config.spring.snappy,
        delay: config.stagger.children
      }
    },
    pulse: {
      scale: [1, 1.2, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: config.easing.easeInOut
      }
    }
  };
};

const progressVariants = {
  hidden: { width: "100%" },
  visible: {
    width: "0%",
    transition: {
      duration: 8, // 8 seconds total duration
      ease: "linear"
    }
  }
};

const shimmerVariants = {
  animate: {
    x: ["-100%", "100%"],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: "linear"
    }
  }
};

export function createAnimatedSureBetToast(notification: RealTimeNotification) {
  const { toast } = useToast();
  const { playSound } = useAudioFeedback();
  const toastVariants = getToastVariants();
  const contentVariants = getContentVariants();
  const iconVariants = getIconVariants();
  
  const profitColor = parseFloat(notification.data.profitMargin) > 5 
    ? "text-green-600" 
    : parseFloat(notification.data.profitMargin) > 3 
    ? "text-emerald-600" 
    : "text-blue-600";

  // Use toast queue for "marea" effect
  const toastQueue = ToastQueue.getInstance();
  
  const showToast = () => {
    playSound('notification');
    toast({
    duration: 8000,
    className: "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950 overflow-hidden",
    description: (
      <motion.div
        variants={toastVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="relative"
      >
        {/* Background shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          variants={shimmerVariants}
          animate="animate"
        />
        
        <div className="relative">
          {/* Header with animated icon */}
          <motion.div 
            className="flex items-center gap-3 mb-3"
            variants={contentVariants}
          >
            <motion.div
              variants={iconVariants}
              animate={["visible", "pulse"]}
              className="flex-shrink-0"
            >
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
            </motion.div>
            
            <div className="flex-1">
              <h4 className="font-semibold text-green-900 dark:text-green-100">
                {notification.title}
              </h4>
              <p className="text-sm text-green-800 dark:text-green-200">
                New arbitrage opportunity detected!
              </p>
            </div>
          </motion.div>

          {/* Event details with staggered animation */}
          <motion.div 
            className="space-y-2 mb-4"
            variants={contentVariants}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {notification.data.eventName}
              </span>
              <motion.span 
                className={`font-bold text-lg ${profitColor}`}
                animate={{ 
                  scale: [1, 1.1, 1],
                  transition: { duration: 1, repeat: 2 }
                }}
              >
                +{notification.data.profitMargin}%
              </motion.span>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-gray-400">
              <motion.div 
                className="flex items-center gap-1"
                whileHover={{ scale: 1.05 }}
              >
                <Target className="w-3 h-3" />
                <span>{notification.data.sport}</span>
              </motion.div>
              
              {notification.data.league && (
                <motion.div 
                  className="flex items-center gap-1"
                  whileHover={{ scale: 1.05 }}
                >
                  <Calendar className="w-3 h-3" />
                  <span>{notification.data.league}</span>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Bookmaker legs with animation */}
          <motion.div 
            className="space-y-1 mb-4"
            variants={contentVariants}
          >
            {notification.data.legs?.slice(0, 2).map((leg: any, index: number) => (
              <motion.div
                key={index}
                className="flex justify-between items-center text-xs bg-white/50 dark:bg-gray-800/50 rounded px-2 py-1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ 
                  delay: animationConfig.stagger.items + index * animationConfig.stagger.children,
                  type: "spring",
                  ...animationConfig.spring.gentle
                }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.8)" }}
              >
                <span className="font-medium">{leg.bookmaker}</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">{leg.selection}</span>
                  <span className="font-bold text-green-600">{leg.odds}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Action hint */}
          <motion.div
            className="text-xs text-center text-gray-600 dark:text-gray-400 border-t border-green-200 dark:border-green-800 pt-2"
            variants={contentVariants}
            whileHover={{ scale: 1.02 }}
          >
            <motion.span
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💡 Click to view full details
            </motion.span>
          </motion.div>

          {/* Progress bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-200 dark:bg-green-800">
            <motion.div
              className="h-full bg-green-500"
              variants={progressVariants}
              initial="hidden"
              animate="visible"
            />
          </div>
        </div>
      </motion.div>
    ),
  });
  };
  
  // Add to queue for sequenced "marea" effect
  toastQueue.addToast(showToast);
}

export default function AnimatedToastNotification({ notification }: AnimatedToastNotificationProps) {
  createAnimatedSureBetToast(notification);
  return null;
}