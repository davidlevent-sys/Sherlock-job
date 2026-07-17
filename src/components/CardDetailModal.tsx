import React, { useState, useEffect } from "react";
import { X, Check, HelpCircle, AlertTriangle, ArrowRight, Star, RefreshCcw, Landmark, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CardItem, Question } from "../data/cardsData";
import { audioSynth } from "../utils/audio";
import CardBack from "./CardBack";

const CornerOrnament = ({ className }: { className?: string }) => (
  <svg
    className={`w-12 h-12 text-stone-800/40 pointer-events-none ${className}`}
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
  >
    {/* Ornate corner paths resembling classic woodcuts */}
    <path d="M 4 24 V 4 H 24" />
    <path d="M 8 20 V 8 H 20" />
    <path d="M 12 16 V 12 H 16" />
    <circle cx="6" cy="6" r="1.5" fill="currentColor" />
    <circle cx="10" cy="10" r="1" fill="currentColor" />
    <path d="M 4 4 L 14 14" />
    <path d="M 24 4 C 20 4, 18 6, 18 10 C 18 14, 14 18, 10 18 C 6 18, 4 20, 4 24" strokeDasharray="1,1" />
  </svg>
);

interface CardDetailModalProps {
  card: CardItem;
  isOpen: boolean;
  onClose: () => void;
  onSolve: (cardId: string, score: number) => void;
  savedScore: number;
}

export default function CardDetailModal({
  card,
  isOpen,
  onClose,
  onSolve,
  savedScore,
}: CardDetailModalProps) {
  // 3D Flip & Entry States
  const [isFlipped, setIsFlipped] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Quiz States
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  // Trigger Entrance Animations
  useEffect(() => {
    if (isOpen) {
      setIsFlipped(false);
      setIsExpanded(false);
      setCurrentQIdx(0);
      setSelectedOptIdx(null);
      setIsAnswered(false);
      setQuizScore(0);
      setQuizComplete(false);

      // 1. Play click/whoosh
      // 2. Flip card to front after 400ms
      const flipTimer = setTimeout(() => {
        setIsFlipped(true);
        audioSynth.playCardFlip();
      }, 350);

      // 3. Expand into dual panel folder after 900ms
      const expandTimer = setTimeout(() => {
        setIsExpanded(true);
      }, 850);

      return () => {
        clearTimeout(flipTimer);
        clearTimeout(expandTimer);
      };
    }
  }, [isOpen, card]);

  if (!isOpen) return null;

  const currentQuestion: Question = card.quiz[currentQIdx];

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(optIdx);
    setIsAnswered(true);

    const isCorrect = optIdx === currentQuestion.correctIndex;
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
      audioSynth.playSuccess();
    } else {
      audioSynth.playError();
    }
  };

  const handleNextQuestion = () => {
    audioSynth.playClick();
    if (currentQIdx < card.quiz.length - 1) {
      setCurrentQIdx((prev) => prev + 1);
      setSelectedOptIdx(null);
      setIsAnswered(false);
    } else {
      setQuizComplete(true);
      audioSynth.playStamp();
    }
  };

  const handleRestartQuiz = () => {
    audioSynth.playClick();
    setCurrentQIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setQuizScore(0);
    setQuizComplete(false);
  };

  const handleApplyStamp = () => {
    audioSynth.playStamp();
    onSolve(card.id, quizScore);
    onClose();
  };

  const getScoreMessageAndTitle = (score: number, total: number) => {
    if (score === total) {
      return {
        title: "DÉTECTIVE D'ÉLITE",
        desc: "Félicitations inspecteur ! Vos déductions sont parfaitement exactes. Les secrets de ce dossier n'ont plus aucun mystère pour vous.",
        color: "text-red-700 border-red-700 bg-red-500/10",
      };
    } else if (score >= total - 1) {
      return {
        title: "INSPECTEUR QUALIFIÉ",
        desc: "Très beau travail ! Vous avez assimilé la majeure partie des subtilités. Votre niveau de compréhension est excellent pour le terrain.",
        color: "text-amber-700 border-amber-700 bg-amber-500/10",
      };
    } else if (score >= 1) {
      return {
        title: "OFFICIER ADJOINT",
        desc: "Affaire validée de justesse. Vous avez saisi l'essentiel, mais n'hésitez pas à relire les documents pour vous perfectionner.",
        color: "text-yellow-700 border-yellow-700 bg-yellow-500/10",
      };
    } else {
      return {
        title: "RAPPORT INCORRECT",
        desc: "Aïe, vos conclusions d'enquête sont erronées. Reprenez l'étude des documents de la fiche pour pouvoir valider cette affaire.",
        color: "text-neutral-500 border-neutral-500 bg-neutral-500/10",
      };
    }
  };

  const stampDetails = getScoreMessageAndTitle(quizScore, card.quiz.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-neutral-950/90 backdrop-blur-sm"
      />

      {/* Close button top right */}
      <button
        onClick={onClose}
        id="btn-close-modal"
        className="fixed top-4 right-4 z-50 p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-[#eae1cc] hover:bg-neutral-800 transition-all cursor-pointer shadow-lg active:scale-95"
      >
        <X size={20} />
      </button>

      {/* Interactive 3D Canvas wrapper */}
      <div className={`w-full ${isExpanded ? "max-w-2xl" : "max-w-md"} min-h-[500px] flex items-center justify-center relative z-10 py-6 transition-all duration-500`}>
        <AnimatePresence mode="wait">
          {/* STAGE 1: CARD INTRO FLIP */}
          {!isExpanded ? (
            <motion.div
              key="intro-card"
              initial={{ rotateY: 0, scale: 0.6, y: 100, opacity: 0 }}
              animate={{
                rotateY: isFlipped ? 180 : 0,
                scale: 1,
                y: 0,
                opacity: 1,
              }}
              exit={{ scale: 1.05, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              style={{ transformStyle: "preserve-3d" }}
              className="w-[210px] h-[300px] md:w-[250px] md:h-[360px] relative cursor-default"
            >
              {/* Back of Card (visible when rotateY is 0) */}
              <div
                className="absolute inset-0 w-full h-full"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(0deg)",
                }}
              >
                <CardBack />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-neutral-950/85 text-amber-100 text-[10px] md:text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded border border-amber-500/20 shadow-md z-10 whitespace-nowrap animate-pulse">
                  Analyse de la Carte...
                </div>
              </div>

              {/* Front of Card (visible when rotateY is 180) */}
              <div
                className="absolute inset-0 bg-[#faf6ec] border-2 border-[#cfa850] rounded-md shadow-2xl p-4 flex flex-col justify-between items-center"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {/* Vintage inner border watermark */}
                <div className="absolute inset-1 border border-[#e2d5bd] rounded-sm pointer-events-none opacity-40" />

                <div className="text-center mt-4 w-full z-10">
                  <span className="text-[9px] bg-neutral-900 text-[#eae1cc] px-2 py-0.5 rounded font-mono uppercase tracking-widest inline-block">
                    {card.category}
                  </span>
                  <h3 className="text-base md:text-lg font-typewriter font-bold text-neutral-900 uppercase mt-4 leading-snug px-2">
                    {card.title}
                  </h3>
                  <div className="w-12 h-0.5 bg-red-700 mx-auto my-3" />
                </div>

                {/* Aesthetic central design */}
                <div className="relative w-14 h-14 flex items-center justify-center my-1 z-10">
                  <div className="absolute inset-0 rounded-full border border-dashed border-amber-900/20" />
                  <div className="absolute inset-2.5 rounded-full border border-amber-900/15 bg-amber-950/[0.02]" />
                  <div className="text-amber-800 opacity-50">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                    </svg>
                  </div>
                </div>

                <div className="text-center mb-4 px-2 z-10">
                  <p className="text-[10px] md:text-xs text-neutral-600 font-sans italic leading-relaxed">
                    Préparation du questionnaire et des pièces à conviction...
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            /* STAGE 2: SINGLE PANEL BEAUTIFIED VINTAGE POSTER */
            <motion.div
              key="expanded-dossier"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="w-full bg-[#faf5eb] border-4 border-double border-stone-800 rounded-lg shadow-2xl relative p-6 md:p-8 text-stone-900 min-h-[580px] flex flex-col justify-between overflow-hidden"
            >
              {/* Outer decorative margin line inside container */}
              <div className="absolute inset-1.5 md:inset-2.5 border border-stone-800/20 rounded pointer-events-none" />
              <div className="absolute inset-2 md:inset-3.5 border border-dashed border-stone-800/10 rounded pointer-events-none" />

              {/* Ornate corners in all 4 sides */}
              <CornerOrnament className="absolute top-4 left-4" />
              <CornerOrnament className="absolute top-4 right-4 rotate-90" />
              <CornerOrnament className="absolute bottom-4 left-4 -rotate-90" />
              <CornerOrnament className="absolute bottom-4 right-4 rotate-180" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                {/* Header section inspired by vintage poster layout */}
                <div className="flex flex-col items-center text-center mt-2 mb-6 shrink-0">
                  {/* Category/Badge Framed Tag */}
                  <div className="relative inline-flex items-center justify-center px-6 py-1 bg-amber-950 border-2 border-stone-800 rounded shadow">
                    <span className="text-[10px] font-serif-title font-bold text-amber-50 uppercase tracking-widest">
                      {card.subtitle}
                    </span>
                    <div className="absolute top-1/2 -left-8 w-6 h-[1px] bg-stone-500/50" />
                    <div className="absolute top-1/2 -right-8 w-6 h-[1px] bg-stone-500/50" />
                  </div>

                  {/* Poster Title */}
                  <h2 className="text-2xl md:text-3xl font-serif-title font-black text-stone-950 uppercase mt-4 tracking-tight leading-none px-4">
                    {card.title}
                  </h2>

                  {/* Decorative line separator with diamond */}
                  <div className="flex items-center justify-center gap-3 my-3.5 w-full max-w-xs">
                    <div className="h-[1px] bg-stone-400/60 flex-1" />
                    <div className="text-stone-600 text-[10px] tracking-widest">◆ ❖ ◆</div>
                    <div className="h-[1px] bg-stone-400/60 flex-1" />
                  </div>

                  {/* Styled Intro tagline description */}
                  <p className="text-xs md:text-sm text-stone-800/90 font-serif-title italic max-w-lg leading-relaxed px-4">
                    {card.description}
                  </p>
                </div>

                <AnimatePresence mode="wait">
                  {/* QUIZ ACTIVE VIEW */}
                  {!quizComplete ? (
                    <motion.div
                      key={`q-${currentQIdx}`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      <div>
                        {/* Elegant Progress/Timeline Indicators */}
                        <div className="flex items-center justify-center gap-2 mb-5">
                          {card.quiz.map((_, idx) => (
                            <div
                              key={idx}
                              className={`w-4 h-4 rounded-full border flex items-center justify-center text-[8px] font-mono font-bold transition-all duration-200 ${
                                idx < currentQIdx
                                  ? "bg-stone-800 border-stone-800 text-[#faf5eb]"
                                  : idx === currentQIdx
                                  ? "bg-amber-600 border-stone-800 text-[#faf5eb] animate-pulse"
                                  : "bg-transparent border-stone-400 text-stone-500"
                              }`}
                            >
                              {idx + 1}
                            </div>
                          ))}
                          <span className="text-[10px] font-mono text-stone-500 ml-1.5 font-bold uppercase">
                            QUESTION {currentQIdx + 1} / {card.quiz.length}
                          </span>
                        </div>

                        {/* Double-bordered Question Box */}
                        <div className="bg-[#fcfaf4] border border-stone-800 p-4 rounded relative shadow-sm mb-5">
                          <div className="absolute inset-1 border border-stone-300 rounded pointer-events-none" />
                          <div className="relative flex items-start gap-3">
                            <HelpCircle size={20} className="text-amber-800 shrink-0 mt-0.5" />
                            <h4 className="text-sm md:text-base font-serif-title font-extrabold text-stone-950 leading-relaxed">
                              {currentQuestion.text}
                            </h4>
                          </div>
                        </div>

                        {/* Multiple Choice Options */}
                        <div className="space-y-3">
                          {currentQuestion.options.map((option, optIdx) => {
                            let btnStyle = "bg-[#fdfbf7] border-stone-300 text-stone-900 hover:bg-[#f6efe0] hover:border-stone-500";
                            let numStyle = "border-stone-400 bg-stone-100 text-stone-600";
                            let badgeText = ["A", "B", "C", "D"][optIdx];

                            if (isAnswered) {
                              if (optIdx === currentQuestion.correctIndex) {
                                btnStyle = "bg-emerald-50 border-emerald-600 text-emerald-950";
                                numStyle = "bg-emerald-600 border-emerald-700 text-white";
                              } else if (selectedOptIdx === optIdx) {
                                btnStyle = "bg-red-50 border-red-600 text-red-950";
                                numStyle = "bg-red-600 border-red-700 text-white";
                              } else {
                                btnStyle = "bg-stone-100/40 border-stone-200 text-stone-400 opacity-50";
                                numStyle = "bg-stone-100 border-stone-200 text-stone-300";
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleSelectOption(optIdx)}
                                disabled={isAnswered}
                                className={`w-full text-left p-3.5 border rounded-lg transition-all duration-200 flex items-center gap-4 relative overflow-hidden shadow-sm ${btnStyle} ${
                                  !isAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                                }`}
                              >
                                <div className={`w-6 h-6 rounded border flex items-center justify-center font-serif-title font-bold text-xs shrink-0 ${numStyle}`}>
                                  {badgeText}
                                </div>
                                <span className="font-serif-title text-sm md:text-base font-medium leading-snug flex-1">
                                  {option}
                                </span>
                                {isAnswered && optIdx === currentQuestion.correctIndex && (
                                  <div className="absolute right-4 top-1/2 -translate-y-1/2 rotate-12 bg-emerald-100 text-emerald-800 text-[9px] font-mono font-bold border border-emerald-300 px-1.5 py-0.5 rounded uppercase tracking-wider">
                                    ✓ Validé
                                  </div>
                                )}
                                {isAnswered && selectedOptIdx === optIdx && optIdx !== currentQuestion.correctIndex && (
                                  <div className="absolute right-4 top-1/2 -translate-y-1/2 -rotate-12 bg-red-100 text-red-800 text-[9px] font-mono font-bold border border-red-300 px-1.5 py-0.5 rounded uppercase tracking-wider">
                                    ✗ Erreur
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Animated Inspector Feedback / Note card */}
                      <div className="mt-5 min-h-[110px] flex flex-col justify-end">
                        <AnimatePresence>
                          {isAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="border p-4 rounded relative shadow bg-[#FAF3E5] border-stone-800/30"
                            >
                              <div className="absolute -top-2.5 left-5 bg-amber-950 text-[#faf5eb] border border-stone-800 text-[8px] font-mono px-2 py-0.5 rounded uppercase tracking-wider shadow font-bold">
                                Note de l'Inspecteur
                              </div>

                              <div className="pt-1">
                                <div className="flex items-center gap-1.5 font-serif-title font-bold text-xs uppercase tracking-wide mb-1 text-stone-900">
                                  {selectedOptIdx === currentQuestion.correctIndex ? (
                                    <span className="text-emerald-800">✓ Déduction validée :</span>
                                  ) : (
                                    <span className="text-red-800">✗ Indice incorrect :</span>
                                  )}
                                </div>
                                <p className="font-hand text-xl md:text-2xl text-stone-800 leading-tight">
                                  {currentQuestion.explanation}
                                </p>
                              </div>

                              <div className="flex justify-end mt-2">
                                <button
                                  onClick={handleNextQuestion}
                                  className="flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-[#faf5eb] border border-stone-700 px-4 py-1.5 rounded font-serif-title font-bold text-xs uppercase tracking-widest shadow cursor-pointer active:scale-95 transition-all"
                                >
                                  <span>
                                    {currentQIdx < card.quiz.length - 1 ? "Suivant" : "Voir Rapport"}
                                  </span>
                                  <ArrowRight size={12} />
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  ) : (
                    /* QUIZ RESULTS STAMP VIEW */
                    <motion.div
                      key="results-screen"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex-1 flex flex-col justify-center items-center py-6"
                    >
                      {/* Giant Retro Official Stamp */}
                      <motion.div
                        initial={{ scale: 3, rotate: -60, opacity: 0 }}
                        animate={{ scale: 1, rotate: -8, opacity: 1 }}
                        transition={{ type: "spring", damping: 15, stiffness: 120, delay: 0.15 }}
                        className={`border-4 border-double rounded-lg px-6 py-4 text-center mb-6 max-w-sm uppercase tracking-widest ${stampDetails.color} transform shadow-lg relative bg-[#faf5eb]/50`}
                      >
                        <div className="absolute inset-1 border border-current opacity-35 rounded-sm pointer-events-none" />
                        <div className="flex justify-center gap-1.5 mb-1.5 text-current">
                          {Array.from({ length: card.quiz.length }).map((_, idx) => (
                            <Star
                              key={idx}
                              size={22}
                              className={idx < quizScore ? "fill-current" : "opacity-20"}
                            />
                          ))}
                        </div>
                        <span className="font-typewriter font-black text-xl md:text-2xl block leading-none pt-1">
                          {stampDetails.title}
                        </span>
                        <span className="text-[10px] font-mono block mt-2 border-t border-current/30 pt-1.5 font-bold">
                          STATUT : {quizScore === card.quiz.length ? "CONFORME" : "RÉVISION REQUISE"} • ★ {quizScore}/{card.quiz.length}
                        </span>
                      </motion.div>

                      <div className="text-center max-w-md px-4 mb-6">
                        <p className="text-stone-700 font-serif-title italic text-sm md:text-base leading-relaxed">
                          {stampDetails.desc}
                        </p>
                      </div>

                      {/* Interactive Buttons */}
                      <div className="flex flex-col gap-3 w-full max-w-xs z-10">
                        {quizScore > 0 ? (
                          <button
                            onClick={handleApplyStamp}
                            className="w-full bg-[#4a2c1a] hover:bg-[#3d2314] text-[#faf5eb] font-serif-title uppercase tracking-widest py-3 rounded-lg text-xs font-black border-2 border-stone-800 shadow-md cursor-pointer transition-all active:scale-[0.98]"
                          >
                            Sceau d'Approbation & Clôture
                          </button>
                        ) : (
                          <button
                            onClick={handleRestartQuiz}
                            className="w-full bg-red-950/95 hover:bg-red-900 text-red-50 font-serif-title uppercase tracking-widest py-3 rounded-lg text-xs font-black border-2 border-stone-800 flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-[0.98]"
                          >
                            <RefreshCcw size={14} />
                            Recommencer l'analyse
                          </button>
                        )}

                        {quizScore > 0 && quizScore < card.quiz.length && (
                          <button
                            onClick={handleRestartQuiz}
                            className="w-full bg-stone-200 hover:bg-stone-300 text-stone-700 hover:text-stone-900 font-serif-title uppercase tracking-widest py-2 rounded-lg text-[10px] font-bold border border-stone-400 flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                          >
                            <RefreshCcw size={12} />
                            Retenter le score parfait
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
