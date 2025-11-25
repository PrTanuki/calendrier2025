import { useRoute, Link } from "wouter";
import { adventData } from "@/lib/advent-data";
import { Footer } from "@/components/footer";
import { ProgressBar } from "@/components/progress-bar";
import { ShareButton } from "@/components/share-button";
import { TextToSpeechButton } from "@/components/text-to-speech-button";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Flame, HandHeart, Home } from "lucide-react";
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

      <ProgressBar currentDay={dayId} />

      <div className="relative z-10 flex-1 max-w-md mx-auto w-full min-h-screen flex flex-col">
        <header className="p-6 flex justify-between items-center">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted/50">
              <ArrowLeft className="w-6 h-6 text-[hsl(var(--color-advent-card))]" />
            </Button>
          </Link>
          <span className="font-serif font-bold text-[hsl(var(--color-advent-card))] tracking-widest uppercase text-sm">
            {dayId} Décembre
          </span>
          <ShareButton title={data.title} day={dayId} />
        </header>

        <main className="flex-1 px-6 pb-12 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[hsl(var(--color-advent-card))] mb-10 leading-tight text-center">
              {data.title}
            </h1>

            <div className="space-y-8">
              {/* Reading */}
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[hsl(var(--color-advent-card))]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-[hsl(var(--color-advent-card))]" />
                    <h3 className="font-serif font-bold uppercase tracking-wider text-xs text-foreground/80">Lecture</h3>
                  </div>
                  <TextToSpeechButton text={`${data.reading}. ${data.verse}`} />
                </div>
                <p className="text-sm font-semibold text-foreground/70 mb-3">
                  {data.reading}
                </p>
                <p className="text-base font-semibold text-foreground leading-relaxed italic mb-4">
                  {data.verse}
                </p>
                <a 
                  href={data.bibleLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-xs text-[hsl(var(--color-advent-card))] hover:underline font-medium"
                >
                  Voir le chapitre complet dans la Bible →
                </a>
              </motion.div>

              {/* Key Understanding */}
              {data.keyUnderstanding && (
                <motion.div 
                  className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-accent"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="font-serif font-bold uppercase tracking-wider text-xs text-foreground/70 mb-3">Clé de compréhension</h3>
                  <p className="text-foreground leading-relaxed">
                    {data.keyUnderstanding}
                  </p>
                </motion.div>
              )}

              {/* Meditation */}
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[hsl(var(--color-advent-card))]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <Flame className="w-5 h-5 text-[hsl(var(--color-advent-card))]" />
                  <h3 className="font-serif font-bold uppercase tracking-wider text-xs text-foreground/80">Méditation</h3>
                </div>
                <p className="text-base text-foreground leading-relaxed">
                  {data.meditation}
                </p>
              </motion.div>

              {/* Concrete Gesture */}
              <motion.div 
                className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-[hsl(var(--color-advent-card))]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <HandHeart className="w-5 h-5 text-[hsl(var(--color-advent-card))]" />
                  <h3 className="font-serif font-bold uppercase tracking-wider text-xs text-foreground/80">Geste Concret</h3>
                </div>
                <p className="text-base font-medium text-foreground leading-relaxed">
                  {data.gesture}
                </p>
              </motion.div>

              {/* Go Further */}
              {data.goFurther && (
                <motion.div 
                  className="bg-white/70 p-6 rounded-2xl shadow-sm border border-accent/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h3 className="font-serif font-bold uppercase tracking-wider text-xs text-foreground/70 mb-3">Pour aller plus loin</h3>
                  <p className="text-foreground/80 text-sm leading-relaxed italic">
                    {data.goFurther}
                  </p>
                </motion.div>
              )}

              {/* Home Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <Link href="/">
                  <Button 
                    className="w-full bg-[hsl(var(--color-advent-card))] hover:bg-[hsl(var(--color-advent-card))] hover:opacity-90 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Home className="w-4 h-4" />
                    Retour à l'accueil
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </main>

        <footer className="p-6 flex justify-between items-center text-xs font-serif text-foreground/60 border-t border-border/30">
          {dayId > 1 ? (
            <Link href={`/day/${dayId - 1}`}>
              <span className="hover:text-[hsl(var(--color-advent-card))] cursor-pointer transition-colors font-semibold">← Jour {dayId - 1}</span>
            </Link>
          ) : <span />}
          
          {dayId < 24 ? (
            <Link href={`/day/${dayId + 1}`}>
              <span className="hover:text-[hsl(var(--color-advent-card))] cursor-pointer transition-colors font-semibold">Jour {dayId + 1} →</span>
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
