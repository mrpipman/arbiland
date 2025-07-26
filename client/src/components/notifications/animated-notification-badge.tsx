import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";
import { animationConfig } from "@/lib/animation-config";

interface AnimatedNotificationBadgeProps {
  count: number;
  onClick?: () => void;
  className?: string;
}

const bellVariants = {
  idle: { rotate: 0 },
  ring: {
    rotate: [0, -15, 15, -10, 10, -5, 5, 0],
    transition: {
      duration: animationConfig.duration.deliberate,
      ease: animationConfig.easing.easeInOut
    }
  }
};

const badgeVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      ...animationConfig.spring.normal
    }
  },
  pulse: {
    scale: [1, 1.2, 1],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: animationConfig.easing.easeInOut
    }
  }
};

const glowVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: [0.3, 0.7, 0.3],
    scale: [0.8, 1.2, 0.8],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: animationConfig.easing.easeInOut
    }
  }
};

export default function AnimatedNotificationBadge({ 
  count, 
  onClick, 
  className = "" 
}: AnimatedNotificationBadgeProps) {
  const hasNotifications = count > 0;

  return (
    <motion.button
      onClick={onClick}
      className={`relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${className}`}
      aria-label={`Notifications (${count} unread)`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", ...animationConfig.spring.snappy }}
    >
      {/* Glow effect behind badge */}
      <AnimatePresence>
        {hasNotifications && (
          <motion.div
            className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full opacity-30 blur-sm"
            variants={glowVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          />
        )}
      </AnimatePresence>

      {/* Bell icon with ring animation */}
      <motion.div
        variants={bellVariants}
        animate={hasNotifications ? "ring" : "idle"}
        transition={{ repeat: hasNotifications ? Infinity : 0, repeatDelay: 3 }}
      >
        <Bell className="w-5 h-5" />
      </motion.div>
      
      {/* Notification count badge */}
      <AnimatePresence>
        {hasNotifications && (
          <motion.div
            className="absolute -top-1 -right-1"
            variants={badgeVariants}
            initial="hidden"
            animate={count > 0 ? ["visible", "pulse"] : "hidden"}
            exit="hidden"
          >
            <Badge 
              variant="destructive" 
              className="h-5 w-5 p-0 flex items-center justify-center text-xs font-medium min-w-[20px] shadow-lg"
            >
              <motion.span
                key={count} // Key change triggers re-animation
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  duration: animationConfig.duration.normal, 
                  ease: animationConfig.easing.easeOut 
                }}
              >
                {count > 99 ? '99+' : count}
              </motion.span>
            </Badge>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ripple effect on click */}
      <motion.div
        className="absolute inset-0 rounded-lg bg-white dark:bg-gray-700"
        initial={{ scale: 0, opacity: 0.5 }}
        whileTap={{
          scale: 2,
          opacity: 0,
          transition: { duration: 0.4, ease: "easeOut" }
        }}
      />
    </motion.button>
  );
}