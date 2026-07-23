import React, { useState } from "react";
import { HelpCircle, Star, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cardsData, connections, CardItem, mentoratCardData } from "../data/cardsData";
import DetectiveCard from "./DetectiveCard";
import CardDetailModal from "./CardDetailModal";
import { audioSynth } from "../utils/audio";

interface BoardProps {
  solvedCards: Record<string, number>;
  onSolveCard: (cardId: string, score: number) => void;
}

// Helper to render realistic colored glass pushpins with 3D drop-shadow highlights
const renderPushPin = (color: string) => (
  <div className="absolute top-[-8px] left-1/2 transform -translate-x-1/2 z-20 pointer-events-none drop-shadow-[1px_2.5px_2px_rgba(0,0,0,0.6)] scale-110">
    <svg width="12" height="18" viewBox="0 0 12 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Needle Shadow */}
      <rect x="5.5" y="9" width="1" height="9" fill="#64748b" />
      {/* Glass Head Shadow */}
      <circle cx="6" cy="5.5" r="4.5" fill={color} opacity="0.9" />
      {/* Highlight (shimmer) */}
      <circle cx="4.5" cy="4" r="1.5" fill="#ffffff" opacity="0.75" />
      {/* Collar */}
      <ellipse cx="6" cy="8.5" rx="3.5" ry="1" fill={color} />
    </svg>
  </div>
);

export default function Board({ solvedCards, onSolveCard }: BoardProps) {
  const [selectedCard, setSelectedCard] = useState<CardItem | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [activeGlowCardId, setActiveGlowCardId] = useState<string | null>(null);
  const [isBadgeClaimOpen, setIsBadgeClaimOpen] = useState(false);

  const handleCardClick = (card: CardItem) => {
    setActiveGlowCardId(card.id);
    audioSynth.playYarnGlow();
    
    // Smooth delay before launching the detail modal to show yarn glowing effect
    setTimeout(() => {
      setSelectedCard(card);
    }, 400);
  };

  const solvedCount = Object.keys(solvedCards).filter(id => id !== "mentorat").length;
  const isAllSolved = solvedCount === cardsData.length;
  const isMentoratSolved = "mentorat" in solvedCards;
  const totalScore = Object.keys(solvedCards).reduce((acc: number, key: string) => acc + (solvedCards[key] || 0), 0);
  const isPerfectScore = isAllSolved && isMentoratSolved && totalScore === (cardsData.length * 3 + 5);

  const handleClaimBadge = () => {
    audioSynth.playSuccess();
    setIsBadgeClaimOpen(true);
  };

  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:py-10 flex flex-col items-center">
      
      {/* Dynamic Celebration / Success Header */}
      {isAllSolved && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="w-full bg-gradient-to-r from-amber-950/40 via-yellow-950/30 to-amber-950/40 border border-amber-500/30 rounded-lg p-5 mb-8 text-center shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4"
        >
          {/* Subtle sparkles background */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.05),transparent)] pointer-events-none" />
          
          <div className="flex items-center gap-4 text-left">
            <span className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-500 shrink-0">
              <Award size={26} className="animate-bounce" />
            </span>
            <div>
              <h2 className="text-lg font-typewriter font-bold text-amber-400">
                ENQUÊTE RÉSOLUE AVEC SUCCÈS !
              </h2>
              <p className="text-xs text-neutral-300 mt-1">
                {isMentoratSolved
                  ? `Félicitations Inspecteur ! Vous avez résolu toutes les fiches, y compris la Carte Secrète du Mentorat (${totalScore} pts).`
                  : `Affaire bouclée ! Vous avez résolu l'intégralité des 9 dossiers (${totalScore} / 27 points). Découvrez la Carte Secrète !`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleCardClick(mentoratCardData)}
              id="btn-open-secret-card"
              className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-mono text-xs uppercase font-bold tracking-wider px-5 py-2.5 rounded shadow-lg transition-all duration-200 cursor-pointer active:scale-95 flex items-center gap-1.5 shrink-0"
            >
              <Sparkles size={14} />
              {isMentoratSolved ? "🔑 Carte Secrète (5/5)" : "🔑 Carte Secrète"}
            </button>
          </div>
        </motion.div>
      )}

      {/* =======================================================
          1. DESKTOP VIEW: CHALKBOARD EVIDENCE BOARD (md:block)
         ======================================================= */}
      <div className="hidden md:block w-full aspect-[16/9] bg-[#291b10] rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] p-[15px] relative select-none">
        
        {/* Wood frame inner bevel lines for elegant depth effect */}
        <div className="absolute inset-[4px] border-[5px] border-[#1b1109] rounded-lg pointer-events-none z-20 shadow-[inset_0_0_12px_rgba(0,0,0,0.9)]" />

        {/* The Blackboard itself */}
        <div className="w-full h-full bg-[#181a17] rounded-sm relative overflow-hidden shadow-[inset_0_6px_20px_rgba(0,0,0,0.95)] bg-[radial-gradient(ellipse_at_center,rgba(38,40,37,0.98)_0%,rgba(18,19,17,1.0)_100%)]">
          
          {/* Subtle dusty chalkboard texture overlay */}
          <div className="absolute inset-0 bg-[#161815] opacity-25 pointer-events-none mix-blend-overlay" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.035)_0%,transparent_45%),radial-gradient(circle_at_75%_80%,rgba(255,255,255,0.025)_0%,transparent_40%)] pointer-events-none" />
          
          {/* Subtle grid of chalk lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.007)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.007)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40 pointer-events-none" />

          {/* ========================================================
              SVG OVERLAY: SAGGY RED YARN CONNECTOR LINES
             ======================================================== */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none z-20">
            <defs>
              {/* Red Yarn Glow Filter */}
              <filter id="yarnGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              
              {/* Red Pulsing linear gradient */}
              <linearGradient id="glowingRed" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="50%" stopColor="#f43f5e" />
                <stop offset="100%" stopColor="#b91c1c" />
              </linearGradient>
            </defs>

          {/* Connected strings drawing loops */}
          {connections.map((conn, idx) => {
            const fromCard = cardsData.find((c) => c.id === conn.from);
            const toCard = cardsData.find((c) => c.id === conn.to);

            if (!fromCard || !toCard) return null;

            // Compute actual coordinates on the SVG (in percents)
            const x1 = fromCard.xPercent;
            const y1 = fromCard.yPercent;
            const x2 = toCard.xPercent;
            const y2 = toCard.yPercent;

            // Generate a curved quadratic curve that "sags" slightly downwards to look like heavy yarn
            // Midpoint with a small gravity offset (sagging downwards on the y-axis)
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2 + 3.8; // Gravity sag

            const pathD = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;

            // Glow ONLY when a connected card is actively clicked (glowing)
            const isConnectionActive = 
              activeGlowCardId === conn.from || 
              activeGlowCardId === conn.to;

            return (
              <g key={idx}>
                {/* Background string shadow */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="#000000"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  opacity="0.35"
                  style={{
                    transform: "translateY(0.4px)",
                  }}
                />

                {/* Foreground thread line */}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={isConnectionActive ? "url(#glowingRed)" : "#b91c1c"}
                  strokeWidth={isConnectionActive ? "1.6" : "0.55"}
                  strokeLinecap="round"
                  opacity={isConnectionActive ? 1.0 : 0.65}
                  filter={isConnectionActive ? "url(#yarnGlow)" : "none"}
                  animate={
                    isConnectionActive 
                      ? { strokeDashoffset: [0, -20] } 
                      : { strokeDashoffset: 0 }
                  }
                  transition={
                    isConnectionActive
                      ? { repeat: Infinity, duration: 1.5, ease: "linear" }
                      : {}
                  }
                />
              </g>
            );
          })}
        </svg>

        {/* ========================================================
            CARD INTERACTIVE LAYER
           ======================================================== */}
        <div className="absolute inset-0 z-10 w-full h-full">
          {cardsData.map((card) => {
            const isSolved = card.id in solvedCards;
            const score = solvedCards[card.id] || 0;

            return (
              <DetectiveCard
                key={card.id}
                card={card}
                isSolved={isSolved}
                score={score}
                onClick={() => handleCardClick(card)}
                isHovered={hoveredCardId === card.id}
                onHoverStart={() => setHoveredCardId(card.id)}
                onHoverEnd={() => setHoveredCardId(null)}
              />
            );
          })}
        </div>
      </div>
    </div>

      {/* =======================================================
          2. MOBILE VIEW: TACTICAL LIST GRID (block md:hidden)
         ======================================================= */}
      <div className="block md:hidden w-full">
        {/* Info Banner */}
        <div className="bg-[#1c211d]/50 border border-neutral-800 rounded p-4 mb-6 flex items-start gap-3 text-neutral-300">
          <HelpCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed font-sans">
            Appuyez sur n'importe quel dossier ci-dessous pour étudier les preuves et valider le questionnaire de sécurité. Résolvez les 9 indices pour obtenir votre badge.
          </p>
        </div>

        {/* Mobile card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {cardsData.map((card) => {
            const isSolved = card.id in solvedCards;
            const score = solvedCards[card.id] || 0;

            return (
              <div
                key={card.id}
                onClick={() => {
                  audioSynth.playClick();
                  handleCardClick(card);
                }}
                className={`border rounded-lg p-4 transition-all flex flex-col justify-between items-start cursor-pointer active:scale-[0.98] relative overflow-hidden h-[150px] ${
                  isSolved 
                    ? "bg-neutral-900/40 border-emerald-900/40 hover:border-emerald-800" 
                    : "bg-neutral-900/80 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                {/* Top header */}
                <div className="w-full flex justify-between items-start gap-2 mb-2">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                    {card.subtitle}
                  </span>
                  <span className="text-[10px] bg-neutral-800 border border-neutral-700 text-neutral-400 px-1.5 py-0.5 rounded uppercase tracking-tight">
                    {card.badge}
                  </span>
                </div>

                {/* Card Title */}
                <div className="mb-4">
                  <h3 className="text-sm font-typewriter font-bold text-[#eae1cc] uppercase">
                    {card.title}
                  </h3>
                  <p className="text-[11px] text-neutral-500 mt-0.5 truncate max-w-[250px]">
                    {card.category}
                  </p>
                </div>

                {/* Score / Status Footer */}
                <div className="w-full flex justify-between items-center border-t border-neutral-800/60 pt-2 mt-auto">
                  {isSolved ? (
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-mono font-bold text-emerald-500 flex items-center gap-1 bg-emerald-950/20 px-2 py-0.5 rounded">
                        <CheckCircle2 size={12} />
                        RÉSOLU
                      </span>
                      {/* Rating stars */}
                      <div className="flex gap-0.5 ml-1">
                        {Array.from({ length: 3 }).map((_, idx) => (
                          <Star
                            key={idx}
                            size={10}
                            className={idx < score ? "fill-amber-500 text-amber-500" : "text-neutral-700"}
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <span className="text-[10px] font-mono text-amber-500 bg-amber-950/10 px-2 py-0.5 rounded border border-amber-950/30">
                      À ANALYSER
                    </span>
                  )}
                  
                  <span className="text-[10px] text-neutral-500 font-mono">
                    Indice #{card.id === "metierscope" ? "1" : card.id === "reseau" ? "2" : "3"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =======================================================
          3. FULL DETAIL & QUIZ MODAL
         ======================================================= */}
      <AnimatePresence>
        {selectedCard && (
          <CardDetailModal
            card={selectedCard}
            isOpen={selectedCard !== null}
            onClose={() => {
              setSelectedCard(null);
              setActiveGlowCardId(null);
            }}
            savedScore={solvedCards[selectedCard.id] || 0}
            onSolve={onSolveCard}
          />
        )}
      </AnimatePresence>

      {/* =======================================================
          4. GLOBAL DIPLOMA / BADGE CLAIM MODAL
         ======================================================= */}
      <AnimatePresence>
        {isBadgeClaimOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBadgeClaimOpen(false)}
              className="fixed inset-0 bg-neutral-950/90 z-50 flex items-center justify-center p-4"
            />

            {/* Diploma Card */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              className="fixed inset-x-4 max-w-lg mx-auto top-[15%] md:top-[20%] bg-[#faf6ec] text-neutral-900 border-8 border-amber-800 rounded p-6 md:p-8 shadow-2xl z-50 flex flex-col justify-between select-none relative overflow-hidden"
            >
              {/* Retro decorative borders */}
              <div className="absolute inset-2 border-2 border-[#d2c2a4] rounded-sm pointer-events-none opacity-50" />
              <div className="absolute inset-4 border border-[#e2d5bd] rounded-sm pointer-events-none opacity-40" />

              <div className="text-center relative z-10">
                {/* Header Badge */}
                <div className="flex justify-center mb-4">
                  <span className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-600 flex items-center justify-center text-amber-700">
                    <Award size={36} className="animate-pulse" />
                  </span>
                </div>

                <span className="font-mono text-xs tracking-widest text-amber-800 font-bold block mb-1">
                  BREVET OFFICIEL DE VALIDATION
                </span>
                <h3 className="font-typewriter text-xl md:text-2xl font-black text-neutral-900 uppercase">
                  DIPLÔME D'ENQUÊTEUR
                </h3>
                <p className="font-mono text-[10px] text-neutral-500 uppercase mt-0.5">
                  Spécialité : Marché Caché de l'Emploi
                </p>

                <div className="w-24 h-0.5 bg-amber-700 mx-auto my-4" />

                <div className="font-hand text-lg text-neutral-800 leading-relaxed max-w-sm mx-auto mb-6">
                  "Nous certifions que l'Agent Candidat a exploré avec succès l'intégralité des 9 fiches de preuves, résolu les contrôles de sécurité avec brio, et accumulé un score de <strong className="text-amber-800">{totalScore} / 27 points</strong>."
                </div>

                <div className="bg-[#f0e8d5] border border-[#dcd0b8] rounded-lg py-3 px-4 mb-6 inline-flex flex-col items-center">
                  <span className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest leading-none">
                    Titre attribué
                  </span>
                  <span className="font-typewriter text-base font-extrabold text-[#78350f] mt-1.5 leading-none">
                    {isPerfectScore ? "🕵️‍♂️ SUPER DÉTECTIVE DOUBLE-ZÉRO" : "🕵️‍♀️ ENQUÊTEUR SÉCURITÉ JUNIOR"}
                  </span>
                </div>

                <p className="text-[10px] text-neutral-500 font-sans italic leading-tight max-w-xs mx-auto">
                  Ce diplôme atteste de vos compétences en recherche d'emploi alternative, réseaux professionnels et optimisation technique de CV.
                </p>
              </div>

              {/* Bottom Stamp Seal */}
              <div className="border-t border-[#dfd4bd] pt-4 mt-6 flex justify-between items-center relative z-10 shrink-0">
                <div className="text-[8px] font-mono text-neutral-400">
                  EQUIPE JEUNE DE BRIFFAUT • LABELLISÉ ENQUÊTE 2026
                </div>
                <button
                  onClick={() => {
                    audioSynth.playClick();
                    setIsBadgeClaimOpen(false);
                  }}
                  className="bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-[10px] uppercase font-bold tracking-widest px-4 py-2 rounded shadow transition-all active:scale-95 cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </main>
  );
}
