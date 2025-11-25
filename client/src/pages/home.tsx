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
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border/20">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center max-w-6xl">
          <h1 className="text-2xl md:text-3xl font-sans font-bold text-primary">
            Calendrier de l'Avent chrétien
          </h1>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/5">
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
                  <p className="text-sm text-muted-foreground">Ouvrir toutes les cases</p>
                </div>
                <Switch id="free-mode" checked={isFreeMode} onCheckedChange={setIsFreeMode} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Main Content - Grid */}
      <main className="flex-1 relative py-12 px-4">
        {/* Snow Dots Background Effect */}
        <div className="absolute inset-0 pointer-events-none" 
             style={{ 
               backgroundImage: 'radial-gradient(#FFF 2px, transparent 2.5px)', 
               backgroundSize: '30px 30px', 
               opacity: 0.3 
             }} 
        />

        <div className="relative z-10 container mx-auto max-w-6xl">
          <div className="grid grid-cols-4 gap-4">
            {/* Row 1: 1, 2, 3, 4 */}
            {[1, 2, 3, 4].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 2: 5, 6, 7, 8 */}
            {[5, 6, 7, 8].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 3: 9, 10, 11, 12 */}
            {[9, 10, 11, 12].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 4: 13, 14, 15, 16 */}
            {[13, 14, 15, 16].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 5: 17, 18, 19, 20 */}
            {[17, 18, 19, 20].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 6: 21, 22, 23 */}
            {[21, 22, 23].map(day => {
              const data = adventData.find(d => d.day === day);
              return (
                <AdventCard
                  key={day}
                  day={day}
                  isLocked={isLocked(day)}
                  isToday={isToday(day)}
                  color={data?.color || 'white'}
                  customText={data?.customText}
                  size={data?.size}
                />
              );
            })}

            {/* Row 7: 24 (large, full width) */}
            <div className="col-span-4">
              {(() => {
                const data = adventData.find(d => d.day === 24);
                return (
                  <AdventCard
                    day={24}
                    isLocked={isLocked(24)}
                    isToday={isToday(24)}
                    color={data?.color || 'white'}
                    customText={data?.customText}
                    size={data?.size}
                  />
                );
              })()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
