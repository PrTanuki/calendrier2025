import { Link } from "wouter";
import { motion } from "framer-motion";
import { Lock, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdventCardProps {
  day: number;
  isLocked: boolean;
  isToday: boolean;
}

const colorClasses = ["advent-red", "advent-pink", "advent-orange", "advent-green"];

function getColorClass(day: number): string {
  return colorClasses[(day - 1) % colorClasses.length];
}

export function AdventCard({ day, isLocked, isToday }: AdventCardProps) {
  const colorClass = getColorClass(day);

  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.05, y: -5 } : {}}
      whileTap={!isLocked ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: day * 0.05 }}
    >
      {isLocked ? (
        <div className="aspect-square bg-muted/50 rounded-2xl flex flex-col items-center justify-center border-2 border-muted relative overflow-hidden group cursor-not-allowed shadow-sm">
          <div className="absolute inset-0 bg-muted/20 backdrop-blur-[1px]" />
          <span className="text-4xl font-serif text-muted-foreground/50 font-bold relative z-10 opacity-50">
            {day}
          </span>
          <Lock className="w-5 h-5 text-muted-foreground/40 mt-2 relative z-10" />
        </div>
      ) : (
        <Link href={`/day/${day}`}>
          <div
            className={cn(
              "aspect-square rounded-2xl flex flex-col items-center justify-center border-0 relative overflow-hidden cursor-pointer transition-all shadow-md hover:shadow-lg",
              colorClass
            )}
          >
            {/* Decorative star */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Star className="w-4 h-4 fill-white text-white" />
            </div>
            
            {/* Content */}
            <span className="text-5xl font-serif font-bold text-white drop-shadow-md">
              {day}
            </span>
          </div>
        </Link>
      )}
    </motion.div>
  );
}
