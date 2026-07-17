import React, { useState, useEffect } from "react";
import { Landmark, ShieldCheck, MailOpen, FileText, ArrowRight, Award, Lock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Header from "./components/Header";
import Board from "./components/Board";
import { cardsData } from "./data/cardsData";
import { audioSynth } from "./utils/audio";

const STORAGE_KEY = "enquete_marche_cache_solved_v1";

export default function App() {
  // Solved state tracking: { [cardId: string]: score (0-3) }
  const [solvedCards, setSolvedCards] = useState<Record<string, number>>({});
  const [isDossierOpened, setIsDossierOpened] = useState(false);

  // Load saved progress and envelope state on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setSolvedCards(JSON.parse(saved));
        // If there's already progress, bypass the envelope stage automatically for convenience
        setIsDossierOpened(true);
      }
    } catch (e) {
      console.error("Failed to parse local storage", e);
    }
  }, []);

  // Save progress whenever it changes
  const handleSolveCard = (cardId: string, score: number) => {
    setSolvedCards((prev) => {
      const updated = { ...prev, [cardId]: score };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save to local storage", e);
      }
      return updated;
    });
  };

  // Reset entire game progress
  const handleReset = () => {
    setSolvedCards({});
    setIsDossierOpened(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
  };

  const handleOpenDossier = () => {
    audioSynth.playStamp();
    setIsDossierOpened(true);
  };

  const solvedCount = Object.keys(solvedCards).length;
  const totalCards = cardsData.length;
  const totalScore = Object.keys(solvedCards).reduce((acc: number, key: string) => acc + (solvedCards[key] || 0), 0);
  const maxScore = cardsData.reduce((acc, card) => acc + card.quiz.length, 0);

  return (
    <div className="min-h-screen bg-[#11120f] text-[#eae1cc] flex flex-col font-sans select-none antialiased relative">
      
      {/* Immersive Noir Canvas Ambient Light Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,28,28,0.03),transparent)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.03),transparent)] pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        {!isDossierOpened ? (
          /* ========================================================
              INTRO SCREEN: STAMPED MANILA ENVELOPE (CLASSIFIED)
             ======================================================== */
          <motion.div
            key="intro-envelope"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, y: -50 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col justify-center items-center p-4 z-10"
          >
            {/* Folder / Envelope Body */}
            <div className="w-full max-w-lg bg-[#ccab7c] border-[8px] border-[#a18151] rounded shadow-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between min-h-[440px] text-neutral-900">
              
              {/* String / Tie seal decoration style */}
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex flex-col items-center gap-10 opacity-30 pointer-events-none">
                <div className="w-8 h-8 rounded-full bg-[#825c34] border border-[#503519]" />
                <div className="w-8 h-8 rounded-full bg-[#825c34] border border-[#503519]" />
              </div>

              {/* Red Ink CLASSIFIED Stamps */}
              <div className="absolute top-6 right-6 border-4 border-dashed border-red-700/80 px-4 py-1 rotate-[15deg] text-red-700/90 font-typewriter font-black text-sm tracking-widest uppercase select-none">
                TRÈS CONFIDENTIEL
              </div>

              <div>
                <div className="flex items-center gap-2 text-stone-800">
                  <Landmark size={20} className="stroke-[2]" />
                  <span className="font-mono text-xs uppercase tracking-widest font-extrabold text-stone-800">
                    EQUIPE JEUNE DE BRIFFAUT
                  </span>
                </div>

                <div className="mt-8">
                  <span className="text-[10px] font-mono tracking-widest text-neutral-700 uppercase font-bold bg-[#bf9862] px-2 py-0.5 rounded">
                    ENQUÊTE DE SÉCURITÉ #2026-MC
                  </span>
                  <h2 className="text-2xl md:text-3xl font-typewriter font-black tracking-tight text-neutral-900 uppercase leading-none mt-3">
                    LE MARCHÉ CACHÉ
                  </h2>
                  <h3 className="text-lg md:text-xl font-typewriter font-bold text-neutral-800 mt-1 uppercase">
                    DE L'EMPLOI
                  </h3>
                  
                  <div className="h-0.5 bg-neutral-900/30 w-32 my-4" />
                  
                  <p className="text-xs md:text-sm font-sans text-neutral-800 leading-relaxed max-w-sm mt-3">
                    Détective, le marché classique de l'emploi ne montre que la partie émergée de l'iceberg. Presque 80% des postes vacants s'échangent dans l'ombre sans aucune offre d'emploi officielle. 
                  </p>
                  <p className="text-xs md:text-sm font-sans text-neutral-800 leading-relaxed max-w-sm mt-3">
                    Nous avons compilé <strong>9 indices fondamentaux</strong> pour vous infiltrer et déjouer les secrets de ce marché clos. Ouvrez ce dossier pour démarrer l'instruction.
                  </p>
                </div>
              </div>

              {/* Button & Footer */}
              <div className="mt-8 border-t border-neutral-900/10 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-1 text-neutral-700">
                  <ShieldCheck size={16} />
                  <span className="font-mono text-[9px] uppercase tracking-wider">Brevet d'Enquêteur agréé</span>
                </div>
                
                <button
                  onClick={handleOpenDossier}
                  id="btn-open-dossier"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-xs uppercase font-extrabold tracking-wider px-5 py-3 rounded cursor-pointer transition-all duration-200 active:scale-95 shadow-md"
                >
                  <MailOpen size={15} />
                  <span>Ouvrir l'Enveloppe</span>
                  <ArrowRight size={13} />
                </button>
              </div>

            </div>
          </motion.div>
        ) : (
          /* ========================================================
              ACTIVE INVESTIGATION CONSOLE & BLACKBOARD
             ======================================================== */
          <motion.div
            key="active-investigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex flex-col z-10"
          >
            {/* Header / Tracker Panel */}
            <Header
              solvedCount={solvedCount}
              totalCards={totalCards}
              totalScore={totalScore}
              maxScore={maxScore}
              onReset={handleReset}
            />

            {/* Blackboard Canvas */}
            <Board
              solvedCards={solvedCards}
              onSolveCard={handleSolveCard}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Bottom Footer */}
      <footer className="w-full text-center py-5 border-t border-neutral-900 text-[10px] text-neutral-600 font-mono tracking-wider mt-auto z-10 bg-[#11120f]/80 backdrop-blur-sm relative">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>
            © 2026 EQUIPE JEUNE DE BRIFFAUT • ENQUÊTE DU MARCHÉ CACHÉ
          </span>
          <span className="flex items-center gap-1 text-neutral-500">
            <Lock size={10} className="text-amber-500/50" />
            VÉRIFICATION DE CONNAISSANCES GAMIFIÉE SÉCURISÉE
          </span>
        </div>
      </footer>

    </div>
  );
}
