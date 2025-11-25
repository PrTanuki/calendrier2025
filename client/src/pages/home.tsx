import { useState } from "react";
import { AdventCard } from "@/components/advent-card";
import { Settings } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { adventData } from "@/lib/advent-data";

// CSS Light String Component
const Lights = () => (
  <div className="absolute left-8 top-0 bottom-0 w-px bg-white/30 hidden md:block">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className="absolute w-4 h-6 rounded-full"
        style={{
          top: `${i * 5 + 2}%`,
          left: '-8px',
          backgroundColor: ['#EE5555', '#FFBB88', '#F6A8C8', '#FDFBF7'][i % 4],
          boxShadow: `0 0 10px ${['#EE5555', '#FFBB88', '#F6A8C8', '#FDFBF7'][i % 4]}`,
          transform: `rotate(${i % 2 === 0 ? 15 : -15}deg)`,
        }}
      />
    ))}
  </div>
);

export default function Home() {
  const [isFreeMode, setIsFreeMode] = useState(true);
  const [currentDate] = useState(new Date("2025-12-05"));

  const isLocked = (day: number) => {
    if (isFreeMode) return false;
    const simulatedDay = currentDate.getDate();
    const simulatedMonth = currentDate.getMonth();
    if (simulatedMonth !== 11) return true;
    return day > simulatedDay;
  };

  const isToday = (day: number) => {
    return currentDate.getMonth() === 11 && currentDate.getDate() === day;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row overflow-hidden">
      
      {/* Sidebar (Desktop) / Header (Mobile) */}
      <aside className="bg-primary w-full md:w-[300px] lg:w-[400px] relative flex-shrink-0 p-8 flex flex-col md:justify-center z-20 shadow-xl">
        <Lights />
        
        {/* Mobile Settings Trigger */}
        <div className="absolute top-4 right-4 md:hidden">
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10">
                <Settings className="w-6 h-6" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Paramètres</DialogTitle>
              </DialogHeader>
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label htmlFor="free-mode">Mode Libre</Label>
                  <p className="text-sm text-muted-foreground">Ouvrir tout</p>
                </div>
                <Switch id="free-mode" checked={isFreeMode} onCheckedChange={setIsFreeMode} />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative z-10 md:pl-12 text-center md:text-left mt-8 md:mt-0">
          <h1 className="text-white font-sans font-bold text-3xl md:text-6xl uppercase tracking-widest leading-tight md:vertical-rl md:-rotate-180 md:h-[600px] md:flex md:items-center drop-shadow-lg">
            Calendrier <br className="md:hidden"/> de l'Avent
          </h1>
          <p className="text-white/60 text-sm md:mt-4 md:absolute md:bottom-8 md:left-20 md:transform md:rotate-0 uppercase tracking-widest">
            Du 1er au 24 Décembre
          </p>
        </div>
        
        {/* Desktop Settings Trigger (Bottom Left) */}
        <div className="absolute bottom-8 left-8 hidden md:block">
           <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/50 hover:text-white hover:bg-white/10">
                <Settings className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Paramètres</DialogTitle>
              </DialogHeader>
              <div className="flex items-center justify-between py-4">
                 <div className="space-y-0.5">
                  <Label htmlFor="free-mode-desktop">Mode Libre</Label>
                </div>
                <Switch id="free-mode-desktop" checked={isFreeMode} onCheckedChange={setIsFreeMode} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </aside>

      {/* Main Content - Grid */}
      <main className="flex-1 overflow-y-auto h-screen relative">
        {/* Snow Dots Background Effect */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(#FFF 2px, transparent 2.5px)', 
               backgroundSize: '30px 30px', 
               opacity: 0.4 
             }} 
        />

        <div className="container mx-auto px-4 py-8 md:p-12 max-w-5xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {adventData.map((data) => (
              <AdventCard
                key={data.day}
                day={data.day}
                isLocked={isLocked(data.day)}
                isToday={isToday(data.day)}
                color={data.color}
                image={data.image}
                colSpan={data.colSpan}
                customText={data.customText}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
