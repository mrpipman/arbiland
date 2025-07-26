import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAudioFeedback } from "@/hooks/use-audio-feedback";
import { getAnimationConfig } from "@/lib/animation-config";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Volume2, VolumeX, Play } from "lucide-react";

export default function AudioFeedbackSettings() {
  const { playSound, toggleAudio, isEnabled } = useAudioFeedback();
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [volume, setVolume] = useState([0.5]);
  const config = getAnimationConfig();

  useEffect(() => {
    // Load settings from localStorage
    const savedEnabled = localStorage.getItem('audio-enabled');
    const savedVolume = localStorage.getItem('audio-volume');
    
    if (savedEnabled !== null) {
      setAudioEnabled(JSON.parse(savedEnabled));
    }
    if (savedVolume !== null) {
      setVolume([parseFloat(savedVolume)]);
    }
  }, []);

  const handleToggleAudio = () => {
    const newEnabled = !audioEnabled;
    setAudioEnabled(newEnabled);
    localStorage.setItem('audio-enabled', JSON.stringify(newEnabled));
    toggleAudio();
    
    if (newEnabled) {
      playSound('success', volume[0]);
    }
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    localStorage.setItem('audio-volume', newVolume[0].toString());
  };

  const testSounds = [
    { type: 'click' as const, label: 'Click', description: 'Button interactions' },
    { type: 'success' as const, label: 'Success', description: 'Completed actions' },
    { type: 'celebration' as const, label: 'Celebration', description: 'Profit milestones' },
    { type: 'notification' as const, label: 'Notification', description: 'New SureBets' },
    { type: 'whoosh' as const, label: 'Whoosh', description: 'Page transitions' }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <motion.div
            animate={{ scale: audioEnabled ? [1, 1.1, 1] : 1 }}
            transition={config.spring.normal}
          >
            {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </motion.div>
          Audio Feedback
        </CardTitle>
        <CardDescription>
          Enable sound effects synchronized with animations and interactions
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Enable/Disable Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-medium">Enable Audio Feedback</h4>
            <p className="text-sm text-muted-foreground">
              Play sounds for clicks, successes, and notifications
            </p>
          </div>
          <Switch
            checked={audioEnabled}
            onCheckedChange={handleToggleAudio}
          />
        </div>

        {audioEnabled && (
          <>
            {/* Volume Control */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">Volume</h4>
                <span className="text-sm text-muted-foreground">
                  {Math.round(volume[0] * 100)}%
                </span>
              </div>
              <Slider
                value={volume}
                onValueChange={handleVolumeChange}
                max={1}
                min={0}
                step={0.1}
                className="w-full"
              />
            </div>

            {/* Sound Test Buttons */}
            <div className="space-y-3">
              <h4 className="font-medium">Test Sounds</h4>
              <div className="grid grid-cols-2 gap-2">
                {testSounds.map((sound) => (
                  <motion.div
                    key={sound.type}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={config.spring.normal}
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => playSound(sound.type, volume[0])}
                      className="w-full flex items-center gap-2 h-auto p-3"
                    >
                      <Play className="w-3 h-3" />
                      <div className="text-left">
                        <div className="font-medium text-xs">{sound.label}</div>
                        <div className="text-xs text-muted-foreground">
                          {sound.description}
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Audio Information */}
            <div className="text-xs text-muted-foreground space-y-1 p-3 bg-muted/50 rounded-lg">
              <p><strong>Note:</strong> Audio feedback respects your animation speed settings:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li><strong>Reduced Motion:</strong> All audio is disabled</li>
                <li><strong>Fast/Medium/Slow:</strong> Audio timing matches animation speed</li>
                <li><strong>System Integration:</strong> Works with browser's autoplay policies</li>
              </ul>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}