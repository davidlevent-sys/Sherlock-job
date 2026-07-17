import React, { useState } from "react";
import { Star } from "lucide-react";
import { motion } from "motion/react";
import { CardItem } from "../data/cardsData";
import { audioSynth } from "../utils/audio";
import CardBack from "./CardBack";

interface DetectiveCardProps {
  key?: string;
  card: CardItem;
  isSolved: boolean;
  score: number;
  onClick: () => void;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

export default function DetectiveCard({
  card,
  isSolved,
  score,
  onClick,
  isHovered,
  onHoverStart,
  onHoverEnd,
}: DetectiveCardProps) {
  const [isFlipping, setIsFlipping] = useState(false);

  // Organic rotation offset for cards pinned on the board
  const rotationDegrees = (() => {
    switch (card.id) {
      case "metierscope": return -3;
      case "reseau": return 2;
      case "evenements": return -1.5;
      case "emploistore": return 3.5;
      case "bonneboite": return -2;
      case "immersion": return 2.5;
      case "candidaturespontanee": return -4;
      case "marchetravail": return 1.5;
      case "filtresats": return -2.5;
      default: return 0;
    }
  })();

  const handleClick = () => {
    setIsFlipping(true);
    audioSynth.playCardFlip();
    onClick(); // Trigger immediate wool line glowing effect and tension sound on the board
    
    setTimeout(() => {
      setIsFlipping(false);
    }, 500);
  };

  // Face-up state if either solved or currently clicked and flipping
  const showFront = isSolved || isFlipping;

  return (
    <motion.div
      className="absolute cursor-pointer select-none"
      style={{
        left: `${card.xPercent}%`,
        top: `${card.yPercent}%`,
        x: "-50%",
        y: "-50%",
        zIndex: isHovered ? 30 : 10,
        perspective: 1000,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05, y: "-53%" }}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      onClick={handleClick}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
    >
      {/* 3D Pushpin on top of the card to keep the evidence board look */}
      <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 z-40 pointer-events-none drop-shadow-[2px_4px_3.5px_rgba(0,0,0,0.6)] scale-110">
        <svg width="18" height="26" viewBox="0 0 18 26" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Needle Pin */}
          <rect x="8.5" y="14" width="1" height="12" fill="#94a3b8" />
          {/* Glass Head Shadow */}
          <circle cx="9" cy="9" r="6" fill={card.pinColor} opacity="0.85" />
          {/* Highlight (shimmer) */}
          <circle cx="7" cy="7" r="2.5" fill="#ffffff" opacity="0.6" />
          {/* Collar */}
          <ellipse cx="9" cy="13" rx="4.5" ry="1.5" fill={card.pinColor} />
        </svg>
      </div>

      {/* 3D Double-Sided Card Body */}
      <motion.div
        className="w-[98px] h-[138px] md:w-[118px] md:h-[168px] relative"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotate(${rotationDegrees}deg)`,
        }}
        animate={{ rotateY: showFront ? 180 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {/* SIDE A: CARD BACK (visible when rotateY is 0) */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          <CardBack className={isHovered ? "ring-2 ring-amber-400/40" : ""} />
        </div>

        {/* SIDE B: CARD FRONT (visible when rotateY is 180) */}
        <div
          className="absolute inset-0 w-full h-full bg-[#faf6ec] border-2 border-[#cfa850] rounded-md p-2 flex flex-col justify-between items-center shadow-2xl"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Antique inner framing lines */}
          <div className="absolute inset-1 border border-[#e2d5bd] rounded-sm pointer-events-none opacity-40" />

          {/* Card Category Header */}
          <div className="text-center w-full mt-1">
            <span className="text-[7px] md:text-[8.5px] font-mono tracking-wider text-amber-800 uppercase block leading-none">
              {card.badge}
            </span>
            <span className="text-[9px] md:text-[10px] font-typewriter font-extrabold text-neutral-800 uppercase block mt-1 tracking-tight truncate px-1">
              {card.title}
            </span>
          </div>

          {/* Central Seal (Aesthetic compass illustration on front) */}
          <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center my-0.5">
            <div className="absolute inset-0 rounded-full border border-dashed border-amber-900/20" />
            <div className="absolute inset-2 rounded-full border border-amber-900/15 bg-amber-950/[0.02]" />
            
            <div className="text-amber-800 opacity-60">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </div>

            {/* Retro "RÉSOLU" Ink Stamp Overlay if solved */}
            {isSolved && (
              <motion.div
                initial={{ scale: 2, opacity: 0, rotate: -45 }}
                animate={{ scale: 1, opacity: 0.9, rotate: -15 }}
                className="absolute inset-0 flex flex-col items-center justify-center bg-transparent pointer-events-none z-10"
              >
                <div className="border border-red-600 rounded px-1.5 py-0.5 bg-[#faf6ec]/90 text-red-600 font-typewriter font-bold text-[7px] md:text-[9.5px] tracking-wider flex flex-col items-center justify-center transform shadow-sm leading-none">
                  <span>RÉSOLU</span>
                  <div className="flex gap-0.5 mt-0.5">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={5}
                        className={idx < score ? "fill-red-600 text-red-600" : "text-neutral-400"}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Card Footer (Subtitle/Reference) */}
          <div className="w-full flex flex-col items-center border-t border-neutral-300 pt-1 mt-0.5">
            <span className="text-[7px] md:text-[8px] font-mono text-neutral-500 uppercase tracking-tighter truncate max-w-full px-1">
              {card.subtitle}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
