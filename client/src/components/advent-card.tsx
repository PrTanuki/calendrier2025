import { Link } from "wouter";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { CardColor, CardSize } from "@/lib/advent-data";

interface AdventCardProps {
  day: number;
  isLocked: boolean;
  isToday: boolean;
  color: CardColor;
  customText?: string;
  size?: CardSize;
}

const colorMap = {
  red: "bg-secondary text-white",
  pink: "bg-[#F6A8C8] text-white",
  green: "bg-primary text-white",
  orange: "bg-accent text-white",
  white: "bg-white text-primary",
};

const sizeMap = {
  small: "h-28",
  medium: "h-28",
  large: "h-40",
};

export function AdventCard({ day, isLocked, isToday, color, customText, size = 'small' }: AdventCardProps) {
  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.02 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      className="w-full h-full"
    >
      {isLocked ? (
        <div className={cn(
          "w-full rounded-3xl flex flex-col items-center justify-center relative overflow-hidden group cursor-not-allowed transition-all",
          sizeMap[size],
          "bg-muted opacity-80"
        )}>
          <div className="absolute inset-0 bg-black/5" />
          <span className="font-sans font-bold text-muted-foreground/50 relative z-10 text-3xl">
            {day}
          </span>
          <Lock className="w-5 h-5 text-muted-foreground/40 mt-2 relative z-10" />
        </div>
      ) : (
        <Link href={`/day/${day}`} className="block w-full h-full">
          <div
            className={cn(
              "w-full h-full rounded-3xl flex items-center justify-center relative overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all",
              sizeMap[size],
              colorMap[color]
            )}
          >
            {/* Custom Text (e.g. "C'est Noël!") */}
            {customText ? (
              <span className={cn("font-sans font-semibold tracking-tight text-center leading-tight z-20 drop-shadow-md px-3", size === 'medium' ? "text-2xl" : "text-3xl")}>
                {customText}
              </span>
            ) : (
              <span className={cn("font-sans font-bold z-20", size === 'large' ? "text-7xl" : "text-5xl")}>
                {day}
              </span>
            )}
            
            {/* Today Indicator */}
            {isToday && (
              <div className="absolute inset-0 ring-4 ring-yellow-400/50 rounded-3xl z-30 pointer-events-none animate-pulse" />
            )}
          </div>
        </Link>
      )}
    </motion.div>
  );
}
