import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Volume2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface VoiceCommandsProps {
  onCommand?: (command: string, action: string) => void;
}

export function VoiceCommands({ onCommand }: VoiceCommandsProps) {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const { toast } = useToast();

  // Voice command patterns
  const commands = {
    navigation: {
      'dashboard': () => window.location.href = '/',
      'scanner': () => window.location.href = '/scanner',
      'bookmakers': () => window.location.href = '/admin/bookmakers',
      'analytics': () => window.location.href = '/analytics',
      'strategic dashboard': () => window.location.href = '/strategic-dashboard',
      'opportunities': () => window.location.href = '/opportunities',
      'predictions': () => window.location.href = '/predictions'
    },
    actions: {
      'refresh': () => window.location.reload(),
      'search arbitrage': () => {
        const searchInput = document.querySelector('input[type="search"]') as HTMLInputElement;
        if (searchInput) searchInput.focus();
      },
      'show notifications': () => {
        const notificationButton = document.querySelector('[data-notification-trigger]') as HTMLButtonElement;
        if (notificationButton) notificationButton.click();
      },
      'toggle sidebar': () => {
        // Trigger sidebar toggle if available
        const sidebarToggle = document.querySelector('[data-sidebar-toggle]') as HTMLButtonElement;
        if (sidebarToggle) sidebarToggle.click();
      }
    },
    queries: {
      'what is my balance': () => {
        speak('Your current balance information is displayed in the top right corner');
      },
      'show live opportunities': () => {
        window.location.href = '/opportunities';
        speak('Navigating to live opportunities');
      },
      'show performance': () => {
        window.location.href = '/analytics';
        speak('Opening analytics dashboard');
      }
    }
  };

  useEffect(() => {
    // Check if Speech Recognition is supported
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognitionAPI) {
      setIsSupported(true);
      const recognitionInstance = new SpeechRecognitionAPI();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';
      
      recognitionInstance.onstart = () => {
        setIsListening(true);
        toast({
          title: "Voice Command Active",
          description: "Listening for your command...",
          duration: 2000
        });
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      recognitionInstance.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript.toLowerCase().trim();
        console.log('Voice command received:', transcript);
        
        // Process the command
        processVoiceCommand(transcript);
        
        if (onCommand) {
          onCommand(transcript, 'voice');
        }
      };
      
      recognitionInstance.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        
        toast({
          title: "Voice Command Error",
          description: "Could not process voice command. Please try again.",
          variant: "destructive",
          duration: 3000
        });
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

  const processVoiceCommand = (transcript: string) => {
    let commandExecuted = false;
    
    // Check navigation commands
    Object.entries(commands.navigation).forEach(([command, action]) => {
      if (transcript.includes(command)) {
        action();
        speak(`Navigating to ${command}`);
        commandExecuted = true;
      }
    });
    
    // Check action commands
    if (!commandExecuted) {
      Object.entries(commands.actions).forEach(([command, action]) => {
        if (transcript.includes(command)) {
          action();
          speak(`Executing ${command}`);
          commandExecuted = true;
        }
      });
    }
    
    // Check query commands
    if (!commandExecuted) {
      Object.entries(commands.queries).forEach(([command, action]) => {
        if (transcript.includes(command)) {
          action();
          commandExecuted = true;
        }
      });
    }
    
    if (!commandExecuted) {
      speak("I didn't understand that command. Try saying 'dashboard', 'scanner', 'analytics', or 'opportunities'");
      toast({
        title: "Unknown Command",
        description: `"${transcript}" - Try: dashboard, scanner, analytics, opportunities`,
        variant: "destructive",
        duration: 4000
      });
    } else {
      toast({
        title: "Command Executed",
        description: `Voice command: "${transcript}"`,
        duration: 2000
      });
    }
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 0.7;
      speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (recognition && !isListening) {
      recognition.start();
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition.stop();
    }
  };

  if (!isSupported) {
    return null; // Don't render if not supported
  }

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant={isListening ? "default" : "ghost"}
        size="sm"
        onClick={isListening ? stopListening : startListening}
        className={`relative ${isListening ? 'bg-[#00d4aa] text-black animate-pulse' : 'text-white hover:text-[#00d4aa]'}`}
        title={isListening ? "Stop listening" : "Start voice command"}
      >
        {isListening ? (
          <MicOff className="w-4 h-4" />
        ) : (
          <Mic className="w-4 h-4" />
        )}
        {isListening && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
        )}
      </Button>
      
      {/* Voice feedback indicator */}
      {isListening && (
        <div className="flex items-center space-x-1 text-[#00d4aa] text-xs">
          <Volume2 className="w-3 h-3" />
          <span>Listening...</span>
        </div>
      )}
    </div>
  );
}

// Add TypeScript declarations for Speech Recognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}