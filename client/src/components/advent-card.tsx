import { Link } from "wouter";
import { motion } from "framer-motion";
import { Lock, Star, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdventCardProps {
  day: number;
  isLocked: boolean;
  isToday: boolean;
}

export function AdventCard({ day, isLocked, isToday }: AdventCardProps) {
  return (
    <motion.div
      whileHover={!isLocked ? { scale: 1.05, y: -5 } : {}}
      whileTap={!isLocked ? { scale: 0.95 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: day * 0.05 }}
    >
      {isLocked ? (
        <div className="aspect-square bg-muted/50 rounded-2xl flex flex-col items-center justify-center border-2 border-muted relative overflow-hidden group cursor-not-allowed">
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
              "aspect-square rounded-2xl flex flex-col items-center justify-center border-2 relative overflow-hidden cursor-pointer transition-colors shadow-sm hover:shadow-md",
              isToday
                ? "bg-primary border-primary text-primary-foreground shadow-lg ring-4 ring-primary/20"
                : "bg-card border-border hover:border-accent/50 text-foreground"
            )}
          >
            {/* Decorative elements */}
            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Star className={cn("w-3 h-3 fill-current", isToday ? "text-accent" : "text-accent")} />
            </div>
            
            {/* Content */}
            <span className={cn("text-4xl font-serif font-bold", isToday ? "text-white" : "text-primary")}>
              {day}
            </span>
            
            {isToday && (
              <span className="text-[10px] uppercase tracking-widest font-medium mt-2 text-white/80">
                Aujourd'hui
              </span>
            )}
          </div>
        </Link>
      )}
    </motion.div>
  );
}
