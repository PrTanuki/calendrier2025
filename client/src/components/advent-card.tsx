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
  customText?: string;
  largeCard?: boolean;
}

const colorMap = {
  red: "bg-secondary text-white",
  pink: "bg-[#F6A8C8] text-white",
  green: "bg-primary text-white",
  orange: "bg-accent text-white",
  white: "bg-white text-primary",
};

export function AdventCard({ day, isLocked, isToday, color, customText, largeCard = false }: AdventCardProps) {
  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      className="w-full"
    >
      {isLocked ? (
        <div className={cn(
          "w-full rounded-[2rem] flex flex-col items-center justify-center relative overflow-hidden group cursor-not-allowed transition-all",
          largeCard ? "aspect-video p-8" : "aspect-square p-6",
          "bg-muted opacity-80"
        )}>
          <div className="absolute inset-0 bg-black/5" />
          <span className={cn("font-sans font-bold text-muted-foreground/50 relative z-10", largeCard ? "text-6xl" : "text-4xl")}>
            {day}
          </span>
          <Lock className="w-6 h-6 text-muted-foreground/40 mt-4 relative z-10" />
        </div>
      ) : (
        <Link href={`/day/${day}`} className="block w-full">
          <div
            className={cn(
              "w-full rounded-[2rem] flex flex-col relative overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all",
              largeCard ? "aspect-video p-8" : "aspect-square p-6",
              "items-center justify-center",
              colorMap[color]
            )}
          >
            {/* Custom Text (e.g. "C'est Noël!") */}
            {customText ? (
              <span className={cn("font-sans font-medium tracking-tight text-center leading-tight z-20 drop-shadow-md px-2", largeCard ? "text-4xl" : "text-2xl")}>
                {customText}
              </span>
            ) : (
              <span className={cn("font-sans font-bold z-20", largeCard ? "text-7xl" : "text-5xl")}>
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
