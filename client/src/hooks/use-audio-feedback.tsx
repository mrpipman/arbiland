import { useCallback, useRef, useEffect } from 'react';
import { getAnimationSpeed } from '@/lib/animation-config';

type SoundType = 'click' | 'success' | 'notification' | 'celebration' | 'error' | 'whoosh';

interface AudioContextState {
  context: AudioContext | null;
  enabled: boolean;
}

// Audio feedback hook with synthetic sound generation
export function useAudioFeedback() {
  const audioContextRef = useRef<AudioContextState>({ context: null, enabled: true });

  useEffect(() => {
    // Initialize Web Audio API context on user interaction
    const initAudio = () => {
      if (!audioContextRef.current.context) {
        try {
          audioContextRef.current.context = new (window.AudioContext || (window as any).webkitAudioContext)();
        } catch (e) {
          console.warn('Web Audio API not supported');
          audioContextRef.current.enabled = false;
        }
      }
    };

    // Auto-initialize on first user interaction
    const handleFirstInteraction = () => {
      initAudio();
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
      document.removeEventListener('click', handleFirstInteraction);
      document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  const createOscillator = useCallback((frequency: number, type: OscillatorType = 'sine') => {
    const context = audioContextRef.current.context;
    if (!context) return null;

    const oscillator = context.createOscillator();
    const gainNode = context.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(context.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    return { oscillator, gainNode };
  }, []);

  const playSound = useCallback((soundType: SoundType, volume: number = 0.1) => {
    const context = audioContextRef.current.context;
    const animationSpeed = getAnimationSpeed();
    
    // Respect reduced motion preference - no audio
    if (animationSpeed === 'reduced' || !audioContextRef.current.enabled || !context) {
      return;
    }

    const currentTime = context.currentTime;
    
    try {
      switch (soundType) {
        case 'click': {
          // Short, crisp click sound
          const click = createOscillator(800, 'square');
          if (!click) return;
          
          click.gainNode.gain.setValueAtTime(volume * 0.3, currentTime);
          click.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.1);
          
          click.oscillator.start(currentTime);
          click.oscillator.stop(currentTime + 0.1);
          break;
        }
        
        case 'success': {
          // Pleasant ascending tone
          const success = createOscillator(523.25, 'sine'); // C5
          if (!success) return;
          
          success.oscillator.frequency.setValueAtTime(523.25, currentTime);
          success.oscillator.frequency.exponentialRampToValueAtTime(783.99, currentTime + 0.2); // G5
          
          success.gainNode.gain.setValueAtTime(volume * 0.4, currentTime);
          success.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.3);
          
          success.oscillator.start(currentTime);
          success.oscillator.stop(currentTime + 0.3);
          break;
        }
        
        case 'celebration': {
          // Multi-tone celebration sound
          const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
          
          frequencies.forEach((freq, index) => {
            const celebrationTone = createOscillator(freq, 'triangle');
            if (!celebrationTone) return;
            
            const delay = index * 0.1;
            celebrationTone.gainNode.gain.setValueAtTime(0, currentTime + delay);
            celebrationTone.gainNode.gain.linearRampToValueAtTime(volume * 0.3, currentTime + delay + 0.05);
            celebrationTone.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + delay + 0.4);
            
            celebrationTone.oscillator.start(currentTime + delay);
            celebrationTone.oscillator.stop(currentTime + delay + 0.4);
          });
          break;
        }
        
        case 'notification': {
          // Gentle notification chime
          const notif = createOscillator(880, 'sine'); // A5
          if (!notif) return;
          
          notif.gainNode.gain.setValueAtTime(volume * 0.25, currentTime);
          notif.gainNode.gain.exponentialRampToValueAtTime(volume * 0.15, currentTime + 0.1);
          notif.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.6);
          
          notif.oscillator.start(currentTime);
          notif.oscillator.stop(currentTime + 0.6);
          break;
        }
        
        case 'error': {
          // Low, brief error tone
          const error = createOscillator(200, 'sawtooth');
          if (!error) return;
          
          error.gainNode.gain.setValueAtTime(volume * 0.2, currentTime);
          error.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.2);
          
          error.oscillator.start(currentTime);
          error.oscillator.stop(currentTime + 0.2);
          break;
        }
        
        case 'whoosh': {
          // Sweeping whoosh sound for transitions
          const whoosh = createOscillator(100, 'sawtooth');
          if (!whoosh) return;
          
          whoosh.oscillator.frequency.setValueAtTime(100, currentTime);
          whoosh.oscillator.frequency.exponentialRampToValueAtTime(400, currentTime + 0.3);
          
          whoosh.gainNode.gain.setValueAtTime(volume * 0.15, currentTime);
          whoosh.gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.3);
          
          whoosh.oscillator.start(currentTime);
          whoosh.oscillator.stop(currentTime + 0.3);
          break;
        }
      }
    } catch (error) {
      console.warn('Audio playback failed:', error);
    }
  }, [createOscillator]);

  const toggleAudio = useCallback(() => {
    audioContextRef.current.enabled = !audioContextRef.current.enabled;
    return audioContextRef.current.enabled;
  }, []);

  return {
    playSound,
    toggleAudio,
    isEnabled: audioContextRef.current.enabled
  };
}