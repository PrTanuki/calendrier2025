import { Link } from "wouter";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { CardColor } from "@/lib/advent-data";

interface AdventCardProps {
  day: number;
  isLocked: boolean;
  isToday: boolean;
  color: CardColor;
  colSpan?: number;
  customText?: string;
}

const colorMap = {
  red: "bg-secondary text-white",
  pink: "bg-[#F6A8C8] text-white",
  green: "bg-primary text-white",
  orange: "bg-accent text-white",
  white: "bg-white text-primary",
};

export function AdventCard({ day, isLocked, isToday, color, colSpan = 1, customText }: AdventCardProps) {
  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      className={cn(
        colSpan === 2 ? "col-span-2" : "col-span-1"
      )}
    >
      {isLocked ? (
        <div className={cn(
          "h-full w-full rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden group cursor-not-allowed transition-all aspect-square min-h-[120px]",
          "bg-muted opacity-80"
        )}>
          <div className="absolute inset-0 bg-black/5" />
          <span className="text-3xl font-sans font-bold text-muted-foreground/50 relative z-10">
            {day}
          </span>
          <Lock className="w-5 h-5 text-muted-foreground/40 mt-2 relative z-10" />
        </div>
      ) : (
        <Link href={`/day/${day}`} className="block h-full">
          <div
            className={cn(
              "h-full w-full rounded-[2rem] flex flex-col relative overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all",
              "min-h-[120px] items-center justify-center",
              colorMap[color]
            )}
          >
            {/* Custom Text (e.g. "C'est Noël!") */}
            {customText ? (
              <span className="font-sans text-2xl md:text-3xl font-medium tracking-tight text-center leading-tight z-20 drop-shadow-md px-2">
                {customText}
              </span>
            ) : (
              <span className="font-sans font-bold text-5xl md:text-6xl z-20">
                {day}
              </span>
            )}
            
            {/* Today Indicator */}
            {isToday && (
              <div className="absolute inset-0 ring-4 ring-yellow-400/50 rounded-[2rem] z-30 pointer-events-none animate-pulse" />
            )}
          </div>
        </Link>
      )}
    </motion.div>
  );
}
