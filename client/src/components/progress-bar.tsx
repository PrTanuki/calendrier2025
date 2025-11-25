import { useEffect, useState } from "react";

interface ProgressBarProps {
  currentDay?: number;
  totalDays?: number;
}

export function ProgressBar({ currentDay, totalDays = 24 }: ProgressBarProps) {
  const [visitedDays, setVisitedDays] = useState<number[]>([]);

  useEffect(() => {
    const visited = localStorage.getItem("visitedDays");
    if (visited) {
      setVisitedDays(JSON.parse(visited));
    }
  }, []);

  // Add current day to visited when on day view
  useEffect(() => {
    if (currentDay) {
      setVisitedDays((prev) => {
        if (!prev.includes(currentDay)) {
          const updated = [...prev, currentDay];
          localStorage.setItem("visitedDays", JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
    }
  }, [currentDay]);

  const progress = (visitedDays.length / totalDays) * 100;

  return (
    <div className="w-full px-4 py-3 bg-white/40 backdrop-blur-sm">
      <div className="max-w-2xl mx-auto space-y-2">
        <div className="flex justify-between items-center text-xs font-serif text-foreground/70">
          <span>Progression</span>
          <span className="font-semibold">{visitedDays.length}/{totalDays} jours</span>
        </div>
        <div className="w-full h-2 bg-muted/50 rounded-full overflow-hidden shadow-sm">
          <div
            className="h-full bg-[hsl(var(--color-advent-card))] rounded-full transition-all duration-500 ease-out shadow-md"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
