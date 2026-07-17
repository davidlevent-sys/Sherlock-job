import React from "react";
import { RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import { audioSynth } from "../utils/audio";

interface HeaderProps {
  solvedCount: number;
  totalCards: number;
  totalScore: number;
  maxScore: number;
  onReset: () => void;
}

export default function Header({
  solvedCount,
  totalCards,
  totalScore,
  maxScore,
  onReset,
}: HeaderProps) {
  const handleResetClick = () => {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser votre progression d'enquête ?")) {
      audioSynth.playStamp();
      onReset();
    }
  };

  const percentSolved = Math.round((solvedCount / totalCards) * 100) || 0;

  return (
    <header className="w-full bg-[#1e211d] border-b border-neutral-800 px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4 relative z-20 shadow-lg">
      {/* Title */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-red-600 animate-pulse" />
          <span className="text-xs font-mono tracking-widest text-red-500 uppercase">Enquête en cours</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-typewriter font-bold text-[#eae1cc] tracking-wide mt-1">
          LE MARCHÉ CACHÉ DE L'EMPLOI
        </h1>
        <p className="text-xs text-neutral-400 font-mono mt-0.5">
          Résolvez les différents indices clés contenus dans ces 9 cartes pour y accéder et obtenir votre badge d'enquêteur
        </p>
      </div>

      {/* Stats Counter & Controls */}
      <div className="flex flex-wrap items-center justify-center md:justify-end gap-4 w-full md:w-auto">
        {/* Progress Bar & Stats */}
        <div className="bg-[#141613] border border-neutral-800 rounded px-4 py-2.5 flex items-center gap-4 shadow-inner">
          <div className="text-center">
            <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">Résolu</span>
            <span className="text-md font-typewriter font-bold text-amber-500">
              {solvedCount} / {totalCards}
            </span>
          </div>
          <div className="w-px h-8 bg-neutral-800" />
          <div className="text-center">
            <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">Score</span>
            <span className="text-md font-typewriter font-bold text-emerald-500">
              {totalScore} / {maxScore}
            </span>
          </div>

          <div className="w-px h-8 bg-neutral-800" />

          {/* Mini progress wheel/bar */}
          <div className="w-24 bg-neutral-800 rounded-full h-2 overflow-hidden relative">
            <motion.div
              className="bg-gradient-to-r from-red-600 to-amber-500 h-full"
              initial={{ width: 0 }}
              animate={{ width: `${percentSolved}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleResetClick}
            id="btn-reset"
            className="flex items-center justify-center bg-red-950/40 hover:bg-red-900/50 text-red-400 hover:text-red-300 border border-red-900/50 px-3 py-2 rounded text-sm transition-all duration-200 cursor-pointer active:scale-95 text-stone-300 font-medium font-sans"
            title="Réinitialiser l'enquête"
          >
            <RotateCcw size={16} className="mr-1" />
            <span className="hidden sm:inline">Réinitialiser</span>
          </button>
        </div>
      </div>
    </header>
  );
}
