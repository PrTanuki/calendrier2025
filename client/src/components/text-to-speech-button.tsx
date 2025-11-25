import { useState, useRef } from "react";
import { Volume2, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TextToSpeechButtonProps {
  text: string;
  disabled?: boolean;
}

export function TextToSpeechButton({ text, disabled = false }: TextToSpeechButtonProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const handleTogglePlay = () => {
    if (!("speechSynthesis" in window)) {
      alert("Votre navigateur ne supporte pas la lecture audio.");
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "fr-FR";
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      utterance.volume = 1;

      // Try to use a natural voice if available
      const voices = window.speechSynthesis.getVoices();
      const frenchVoice = voices.find(voice => 
        voice.lang.includes('fr') && (voice.name.includes('Natural') || voice.name.includes('Google'))
      ) || voices.find(voice => voice.lang.includes('fr'));
      
      if (frenchVoice) {
        utterance.voice = frenchVoice;
      }

      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleTogglePlay}
      disabled={disabled}
      className="gap-1.5 text-muted-foreground hover:text-[hsl(var(--color-advent-card))] h-8 px-2 text-xs"
      title={isPlaying ? "Arrêter la lecture" : "Écouter le verset"}
    >
      {isPlaying ? (
        <Pause className="w-3.5 h-3.5" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      <span className="hidden sm:inline">{isPlaying ? "Arrêter" : "Écouter"}</span>
    </Button>
  );
}
