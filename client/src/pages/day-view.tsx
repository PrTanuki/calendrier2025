import { useRoute, Link } from "wouter";
import { adventData } from "@/lib/advent-data";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Flame, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import generatedImage from '@assets/generated_images/subtle_paper_texture_background_with_gold_speckles.png';
import confetti from "canvas-confetti";
import { useEffect } from "react";

export default function DayView() {
  const [, params] = useRoute("/day/:id");
  const dayId = params ? parseInt(params.id) : 1;
  const data = adventData.find((d) => d.day === dayId);

  useEffect(() => {
    const duration = 1000;
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.6 },
      colors: ['#FF6B6B', '#FF69B4', '#FFA500', '#2D7A5C'],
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
    <div className="min-h-screen bg-background relative flex flex-col">
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url(${generatedImage})`,
          backgroundSize: 'cover'
        }}
      />

      <div className="relative z-10 flex-1 max-w-md mx-auto w-full min-h-screen flex flex-col">
        <header className="p-6 flex justify-between items-center">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted/50">
              <ArrowLeft className="w-6 h-6 text-primary" />
            </Button>
          </Link>
          <span className="font-serif font-bold text-primary/80 tracking-widest uppercase text-sm">
            {dayId} Décembre
          </span>
          <div className="w-10" />
        </header>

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
              <motion.div 
                className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-border/50 shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-3 text-primary font-bold">
                  <BookOpen className="w-5 h-5" />
                  <h3 className="font-serif uppercase tracking-wider text-xs">Lecture</h3>
                </div>
                <p className="text-lg font-medium text-foreground/90 font-serif">
                  {data.reading}
                </p>
              </motion.div>

              {data.keyUnderstanding && (
                <motion.div 
                  className="pl-4 border-l-2 border-accent/50"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="font-serif font-semibold uppercase tracking-wider text-xs text-muted-foreground mb-2">Clé de compréhension</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {data.keyUnderstanding}
                  </p>
                </motion.div>
              )}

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

              {data.goFurther && (
                <motion.div 
                  className="pl-4 border-l-2 border-muted"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h3 className="font-serif font-semibold uppercase tracking-wider text-xs text-muted-foreground mb-2">Pour aller plus loin</h3>
                  <p className="text-muted-foreground/80 text-sm leading-relaxed italic">
                    {data.goFurther}
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </main>

        <footer className="p-6 flex justify-between items-center text-sm font-serif text-muted-foreground/50 border-t border-border/30">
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

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
