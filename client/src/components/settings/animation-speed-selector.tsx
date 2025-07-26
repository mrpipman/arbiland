import { motion } from "framer-motion";
import { useAnimationSpeed } from "@/hooks/use-animation-speed";
import { getAnimationConfig, AnimationSpeed } from "@/lib/animation-config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Play, Pause, Eye, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function AnimationSpeedSelector() {
  const { speed, updateSpeed, systemPrefersReduced, canChangeSpeed } = useAnimationSpeed();
  const config = getAnimationConfig(speed);

  const speedOptions: Array<{
    value: AnimationSpeed;
    label: string;
    icon: React.ReactNode;
    description: string;
    disabled?: boolean;
  }> = [
    {
      value: 'fast',
      label: 'Fast',
      icon: <Zap className="w-4 h-4" />,
      description: '30% faster animations',
    },
    {
      value: 'medium',
      label: 'Medium',
      icon: <Play className="w-4 h-4" />,
      description: 'Standard animation speed',
    },
    {
      value: 'slow',
      label: 'Slow',
      icon: <Pause className="w-4 h-4" />,
      description: '50% slower animations',
    },
    {
      value: 'reduced',
      label: 'None',
      icon: <Eye className="w-4 h-4" />,
      description: 'No animations (accessibility)',
      disabled: !systemPrefersReduced && speed !== 'reduced'
    },
  ];

  const handleSpeedChange = (newSpeed: AnimationSpeed) => {
    updateSpeed(newSpeed);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <motion.div
            animate={{ rotate: speed === 'fast' ? 360 : 0 }}
            transition={config.spring.normal}
          >
            <Zap className="w-5 h-5" />
          </motion.div>
          Animation Speed
        </CardTitle>
        <CardDescription>
          Adjust animation speed for comfort or accessibility needs
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {systemPrefersReduced && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Your system settings indicate you prefer reduced motion. 
              Animation speed is automatically set to "None" for better accessibility.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-2 gap-3">
          {speedOptions.map((option) => (
            <motion.div
              key={option.value}
              whileHover={canChangeSpeed && !option.disabled ? { scale: 1.02 } : {}}
              whileTap={canChangeSpeed && !option.disabled ? { scale: 0.98 } : {}}
              transition={config.spring.normal}
            >
              <Button
                variant={speed === option.value ? "default" : "outline"}
                onClick={() => handleSpeedChange(option.value)}
                disabled={!canChangeSpeed || option.disabled}
                className="w-full h-auto p-4 flex flex-col items-center gap-2"
              >
                <div className="flex items-center gap-2">
                  {option.icon}
                  <span className="font-medium">{option.label}</span>
                  {speed === option.value && (
                    <Badge variant="secondary" className="text-xs">
                      Active
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground text-center">
                  {option.description}
                </span>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Animation Preview */}
        <div className="mt-6 p-4 rounded-lg bg-muted/50">
          <h4 className="text-sm font-medium mb-3">Animation Preview</h4>
          <div className="flex items-center gap-4">
            <motion.div
              className="w-8 h-8 bg-primary rounded-lg"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: config.duration.deliberate,
                repeat: Infinity,
                ease: config.easing.easeInOut,
              }}
            />
            <motion.div
              className="w-6 h-6 bg-secondary rounded-full"
              animate={{
                x: [0, 40, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: config.duration.slow,
                repeat: Infinity,
                ease: config.easing.anticipate,
              }}
            />
            <motion.div
              className="w-4 h-4 bg-accent rounded-sm"
              animate={{
                opacity: [1, 0.3, 1],
              }}
              transition={{
                duration: config.duration.normal,
                repeat: Infinity,
                ease: config.easing.easeInOut,
              }}
            />
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            Current speed: <span className="font-medium">{speed}</span>
            {speed !== 'reduced' && (
              <span> • Duration: {config.duration.normal.toFixed(1)}s</span>
            )}
          </div>
        </div>

        {/* Accessibility Info */}
        <div className="text-xs text-muted-foreground space-y-1">
          <p>
            <strong>Fast:</strong> Quick animations for power users
          </p>
          <p>
            <strong>Medium:</strong> Balanced speed for most users
          </p>
          <p>
            <strong>Slow:</strong> Gentle animations, easier to follow
          </p>
          <p>
            <strong>None:</strong> Respects prefers-reduced-motion, ideal for motion sensitivity
          </p>
        </div>
      </CardContent>
    </Card>
  );
}