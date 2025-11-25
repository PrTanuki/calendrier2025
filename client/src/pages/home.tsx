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

  // Grid layout mapping - inspired by reference image
  const gridLayout = [
    [1, 2, 3, { span: 2, start: 4 }],  // Row 1: 1, 2, 3 | 4 (wide)
    [10, 5, 6, 7, 8],                   // Row 2: 10, 5, 6, 7, 8
    [9],                                // Row 3: 9 (single)
    [{ span: 2, start: 11 }, 12, 13],  // Row 4: 11 (wide) | 12, 13
    [14, 15, 16, 17, 18, 19],          // Row 5: 14, 15, 16, 17, 18, 19
    [20, 21, 22],                       // Row 6: 20, 21, 22
    [{ span: 2, start: 23 }, 24]       // Row 7: 23 (normal) | 24 (large)
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-border/20">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center max-w-7xl">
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
          <div className="space-y-4">
            {/* Row 1: 1, 2, 3 | 4 (wide) */}
            <div className="grid grid-cols-12 gap-4">
              {[1, 2, 3].map(day => {
                const data = adventData.find(d => d.day === day);
                return (
                  <div key={day} className="col-span-3">
                    <AdventCard
                      day={day}
                      isLocked={isLocked(day)}
                      isToday={isToday(day)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  </div>
                );
              })}
              <div className="col-span-3">
                {(() => {
                  const data = adventData.find(d => d.day === 4);
                  return (
                    <AdventCard
                      day={4}
                      isLocked={isLocked(4)}
                      isToday={isToday(4)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  );
                })()}
              </div>
            </div>

            {/* Row 2: 10, 5, 6, 7, 8 */}
            <div className="grid grid-cols-12 gap-4">
              {[10, 5, 6, 7, 8].map(day => {
                const data = adventData.find(d => d.day === day);
                return (
                  <div key={day} className="col-span-2.4">
                    <AdventCard
                      day={day}
                      isLocked={isLocked(day)}
                      isToday={isToday(day)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  </div>
                );
              })}
            </div>

            {/* Row 3: 9 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-3">
                {(() => {
                  const data = adventData.find(d => d.day === 9);
                  return (
                    <AdventCard
                      day={9}
                      isLocked={isLocked(9)}
                      isToday={isToday(9)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  );
                })()}
              </div>
            </div>

            {/* Row 4: 11 (wide) | 12, 13 */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-6">
                {(() => {
                  const data = adventData.find(d => d.day === 11);
                  return (
                    <AdventCard
                      day={11}
                      isLocked={isLocked(11)}
                      isToday={isToday(11)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  );
                })()}
              </div>
              {[12, 13].map(day => {
                const data = adventData.find(d => d.day === day);
                return (
                  <div key={day} className="col-span-3">
                    <AdventCard
                      day={day}
                      isLocked={isLocked(day)}
                      isToday={isToday(day)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  </div>
                );
              })}
            </div>

            {/* Row 5: 14, 15, 16, 17, 18, 19 */}
            <div className="grid grid-cols-12 gap-4">
              {[14, 15, 16, 17, 18, 19].map(day => {
                const data = adventData.find(d => d.day === day);
                return (
                  <div key={day} className="col-span-2">
                    <AdventCard
                      day={day}
                      isLocked={isLocked(day)}
                      isToday={isToday(day)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  </div>
                );
              })}
            </div>

            {/* Row 6: 20, 21, 22 */}
            <div className="grid grid-cols-12 gap-4">
              {[20, 21, 22].map(day => {
                const data = adventData.find(d => d.day === day);
                return (
                  <div key={day} className="col-span-4">
                    <AdventCard
                      day={day}
                      isLocked={isLocked(day)}
                      isToday={isToday(day)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  </div>
                );
              })}
            </div>

            {/* Row 7: 23 | 24 (large) */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-3">
                {(() => {
                  const data = adventData.find(d => d.day === 23);
                  return (
                    <AdventCard
                      day={23}
                      isLocked={isLocked(23)}
                      isToday={isToday(23)}
                      color={data?.color || 'white'}
                      customText={data?.customText}
                      size={data?.size}
                    />
                  );
                })()}
              </div>
              <div className="col-span-9">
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
        </div>
      </main>
    </div>
  );
}
