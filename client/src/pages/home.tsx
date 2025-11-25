import { useState, useEffect } from "react";
import { AdventCard } from "@/components/advent-card";
import { Settings, Calendar as CalendarIcon, Info } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import generatedImage from '@assets/generated_images/subtle_paper_texture_background_with_gold_speckles.png';


export default function Home() {
  // State for Free Mode (persisted in localStorage ideally, simplified here)
  const [isFreeMode, setIsFreeMode] = useState(true);
  
  // Mock current date for prototype purposes (Simulate Dec 10th for example, or use real date)
  // For this prototype, let's default to Dec 5th so some are open, some locked if strict mode is on.
  const [currentDate] = useState(new Date("2025-12-05")); 

  const days = Array.from({ length: 24 }, (_, i) => i + 1);

  const isLocked = (day: number) => {
    if (isFreeMode) return false;
    // Check if day is in the future relative to currentDate
    // Note: Month is 0-indexed in JS Date (0 = Jan, 11 = Dec)
    // We are comparing day numbers directly for simplicity in this prototype
    const simulatedDay = currentDate.getDate(); 
    const simulatedMonth = currentDate.getMonth(); // 11 is Dec

    // If it's not December, lock everything (unless Free Mode)
    if (simulatedMonth !== 11) return true; 
    
    return day > simulatedDay;
  };

  const isToday = (day: number) => {
    return currentDate.getMonth() === 11 && currentDate.getDate() === day;
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Texture */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url(${generatedImage})`,
          backgroundSize: 'cover'
        }}
      />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <h1 className="text-2xl font-serif font-bold text-primary tracking-tight">
              En Attendant Noël
            </h1>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Settings className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Paramètres</DialogTitle>
                <DialogDescription>
                  Personnalisez votre expérience de l'Avent.
                </DialogDescription>
              </DialogHeader>
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label htmlFor="free-mode" className="text-base font-medium">Mode Libre</Label>
                  <p className="text-sm text-muted-foreground">
                    Ouvrir toutes les cases sans attendre la date.
                  </p>
                </div>
                <Switch
                  id="free-mode"
                  checked={isFreeMode}
                  onCheckedChange={setIsFreeMode}
                />
              </div>
            </DialogContent>
          </Dialog>
        </header>

        {/* Introduction */}
        <div className="text-center mb-12 space-y-2">
          <p className="text-muted-foreground italic font-serif text-lg">
            "Préparez le chemin du Seigneur"
          </p>
          <div className="w-16 h-1 bg-accent/30 mx-auto rounded-full" />
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 sm:gap-6">
          {days.map((day) => (
            <AdventCard
              key={day}
              day={day}
              isLocked={isLocked(day)}
              isToday={isToday(day)}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-muted-foreground/60 pb-8">
          <p>Un compagnon pour votre marche vers Noël.</p>
        </footer>
      </div>
    </div>
  );
}
