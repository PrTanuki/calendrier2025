import { useRoute, Link } from "wouter";
import { adventData } from "@/lib/advent-data";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Flame, HandHeart, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import generatedImage from '@assets/generated_images/subtle_paper_texture_background_with_gold_speckles.png';
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function DayView() {
  const [, params] = useRoute("/day/:id");
  const dayId = params ? parseInt(params.id) : 1;
  const data = adventData.find((d) => d.day === dayId);

  useEffect(() => {
    // Small celebration effect on mount
    const duration = 1000;
    const end = Date.now() + duration;

    // Only minimal confetti, gentle
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#B22222', '#FFF9F3'],
      disableForReducedMotion: true
    });
  }, [dayId]);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
        <p>Jour non trouvé.</p>
        <Link href="/">
          <Button variant="link">Retour</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
       <div 
        className="absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url(${generatedImage})`,
          backgroundSize: 'cover'
        }}
      />

      <div className="relative z-10 max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header Navigation */}
        <header className="p-6 flex justify-between items-center">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted/50">
              <ArrowLeft className="w-6 h-6 text-primary" />
            </Button>
          </Link>
          <span className="font-serif font-bold text-primary/80 tracking-widest uppercase text-sm">
            {dayId} Décembre
          </span>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted/50 opacity-0 pointer-events-none">
             <Share2 className="w-5 h-5" />
          </Button>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-8 pb-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight text-center">
              {data.title}
            </h1>

            <div className="space-y-10">
              {/* Reading */}
              <motion.div 
                className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-border/50 shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-3 text-secondary">
                  <BookOpen className="w-5 h-5" />
                  <h3 className="font-serif font-semibold uppercase tracking-wider text-xs">Parole</h3>
                </div>
                <p className="text-lg font-medium text-foreground/90 font-serif italic">
                  "{data.reading}"
                </p>
              </motion.div>

              {/* Meditation */}
              <motion.div 
                className="pl-4 border-l-2 border-accent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                 <div className="flex items-center gap-3 mb-2 text-accent">
                  <Flame className="w-5 h-5" />
                  <h3 className="font-serif font-semibold uppercase tracking-wider text-xs">Méditation</h3>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {data.meditation}
                </p>
              </motion.div>

              {/* Gesture */}
              <motion.div 
                className="bg-secondary/5 p-6 rounded-2xl border border-secondary/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                 <div className="flex items-center gap-3 mb-3 text-primary">
                  <HandHeart className="w-5 h-5" />
                  <h3 className="font-serif font-semibold uppercase tracking-wider text-xs">Geste Concret</h3>
                </div>
                <p className="text-foreground font-medium">
                  {data.gesture}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </main>

        {/* Navigation Footer (Optional - Next/Prev) */}
        <footer className="p-6 flex justify-between items-center text-sm font-serif text-muted-foreground/50">
           {dayId > 1 ? (
             <Link href={`/day/${dayId - 1}`}>
               <span className="hover:text-primary cursor-pointer transition-colors">← Jour {dayId - 1}</span>
             </Link>
           ) : <span />}
           
           {dayId < 24 ? (
             <Link href={`/day/${dayId + 1}`}>
               <span className="hover:text-primary cursor-pointer transition-colors">Jour {dayId + 1} →</span>
             </Link>
           ) : <span />}
        </footer>
      </div>
    </div>
  );
}
