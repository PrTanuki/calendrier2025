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
  image?: string;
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

export function AdventCard({ day, isLocked, isToday, color, image, colSpan = 1, customText }: AdventCardProps) {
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
              "min-h-[120px]", // Minimum height
              colorMap[color],
              customText ? "items-center justify-center p-4" : "p-3"
            )}
          >
            {/* Number Position - Varies based on image presence */}
            {!customText && (
              <span className={cn(
                "font-sans font-bold text-2xl absolute z-20",
                image ? "top-3 right-4" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl"
              )}>
                {day}
              </span>
            )}

            {/* Image / Illustration */}
            {image && (
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <img 
                  src={image} 
                  alt={`Day ${day}`} 
                  className="w-full h-full object-contain drop-shadow-sm transform transition-transform group-hover:scale-110" 
                />
              </div>
            )}

            {/* Custom Text (e.g. "C'est Noël!") */}
            {customText && (
              <span className="font-sans text-3xl font-medium tracking-tight text-center leading-tight z-20 drop-shadow-md">
                {customText}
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
