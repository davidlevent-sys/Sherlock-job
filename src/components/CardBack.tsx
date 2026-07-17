import React from "react";

export default function CardBack({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-full relative overflow-hidden rounded-md ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 160 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="select-none pointer-events-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]"
      >
        <defs>
          {/* Rich vintage parchment paper gradient */}
          <radialGradient id="parchment" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#f3ebd5" />
            <stop offset="60%" stopColor="#e8d5b2" />
            <stop offset="100%" stopColor="#d3bd95" />
          </radialGradient>

          {/* Deep dark chocolate brown oval gradient */}
          <radialGradient id="espressoOval" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stopColor="#3d2112" />
            <stop offset="70%" stopColor="#251208" />
            <stop offset="100%" stopColor="#140904" />
          </radialGradient>

          {/* Golden metallic line styling */}
          <linearGradient id="antiqueGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dfba6b" />
            <stop offset="40%" stopColor="#f2e2a7" />
            <stop offset="70%" stopColor="#c59b43" />
            <stop offset="100%" stopColor="#8c6a25" />
          </linearGradient>

          {/* Dark border color */}
          <solidColor id="darkInk" color="#2c1d12" />
        </defs>

        {/* 1. Parchment Base Card Background */}
        <rect width="160" height="220" rx="8" fill="url(#parchment)" />

        {/* 2. Ornate Outer Double-line Border with Corner Indents */}
        <rect x="6" y="6" width="148" height="208" rx="5" stroke="#2c1d12" strokeWidth="1" opacity="0.85" />
        <rect x="9" y="9" width="142" height="202" rx="3" stroke="#2c1d12" strokeWidth="0.5" opacity="0.6" />

        {/* 3. Outer Corner Elegant Scroll Flourishes */}
        {/* Top Left */}
        <path d="M 9 20 Q 20 20 20 9" stroke="#2c1d12" strokeWidth="0.8" fill="none" opacity="0.8" />
        <circle cx="20" cy="9" r="1" fill="#2c1d12" opacity="0.8" />
        <circle cx="9" cy="20" r="1" fill="#2c1d12" opacity="0.8" />
        
        {/* Top Right */}
        <path d="M 151 20 Q 140 20 140 9" stroke="#2c1d12" strokeWidth="0.8" fill="none" opacity="0.8" />
        <circle cx="140" cy="9" r="1" fill="#2c1d12" opacity="0.8" />
        <circle cx="151" cy="20" r="1" fill="#2c1d12" opacity="0.8" />

        {/* Bottom Left */}
        <path d="M 9 200 Q 20 200 20 211" stroke="#2c1d12" strokeWidth="0.8" fill="none" opacity="0.8" />
        <circle cx="20" cy="211" r="1" fill="#2c1d12" opacity="0.8" />
        <circle cx="9" cy="200" r="1" fill="#2c1d12" opacity="0.8" />

        {/* Bottom Right */}
        <path d="M 151 200 Q 140 200 140 211" stroke="#2c1d12" strokeWidth="0.8" fill="none" opacity="0.8" />
        <circle cx="140" cy="211" r="1" fill="#2c1d12" opacity="0.8" />
        <circle cx="151" cy="200" r="1" fill="#2c1d12" opacity="0.8" />

        {/* 4. Upper and Lower Symmetrical Botanical Dividers (Fleur-de-lis motif) */}
        {/* Upper Divider (Y ~ 42) */}
        <g transform="translate(80, 40)" opacity="0.85">
          <path d="M -25,0 C -15,-5 -5,-2 0,-8 C 5,-2 15,-5 25,0 C 12,3 8,0 0,2 C -8,0 -12,3 -25,0 Z" fill="#2c1d12" />
          <path d="M 0,-8 L 0,2" stroke="#2c1d12" strokeWidth="0.7" />
          <circle cx="0" cy="-10" r="1.2" fill="#2c1d12" />
          <circle cx="-15" cy="-2" r="0.8" fill="#2c1d12" />
          <circle cx="15" cy="-2" r="0.8" fill="#2c1d12" />
        </g>

        {/* Lower Divider (Y ~ 180) */}
        <g transform="translate(80, 180) scale(1, -1)" opacity="0.85">
          <path d="M -25,0 C -15,-5 -5,-2 0,-8 C 5,-2 15,-5 25,0 C 12,3 8,0 0,2 C -8,0 -12,3 -25,0 Z" fill="#2c1d12" />
          <path d="M 0,-8 L 0,2" stroke="#2c1d12" strokeWidth="0.7" />
          <circle cx="0" cy="-10" r="1.2" fill="#2c1d12" />
          <circle cx="-15" cy="-2" r="0.8" fill="#2c1d12" />
          <circle cx="15" cy="-2" r="0.8" fill="#2c1d12" />
        </g>

        {/* 5. Central Deep Chocolate Oval Frame with Gold Border */}
        {/* Double oval line frame */}
        <ellipse cx="80" cy="110" rx="55" ry="42" fill="none" stroke="#2c1d12" strokeWidth="1.5" opacity="0.7" />
        <ellipse cx="80" cy="110" rx="52" ry="39" fill="url(#espressoOval)" stroke="url(#antiqueGold)" strokeWidth="1.8" />
        <ellipse cx="80" cy="110" rx="49" ry="36" fill="none" stroke="url(#antiqueGold)" strokeWidth="0.6" opacity="0.5" strokeDasharray="2,1" />

        {/* Decorative corner curls outside central oval */}
        <g opacity="0.75" stroke="#2c1d12" strokeWidth="0.8" fill="none">
          <path d="M 23,110 C 23,100 28,95 33,95" />
          <path d="M 137,110 C 137,100 132,95 127,95" />
          <path d="M 23,110 C 23,120 28,125 33,125" />
          <path d="M 137,110 C 137,120 132,125 127,125" />
        </g>

        {/* 6. INSIDE OVAL: GOLD EMBLEMS (Compass, Key, Gear) */}
        
        {/* COMPASS (Upper portion of the oval, centered at cx=80, cy=96) */}
        <g transform="translate(80, 95)" stroke="url(#antiqueGold)" strokeLinecap="round" strokeLinejoin="round">
          {/* Compass outer dial */}
          <circle cx="0" cy="0" r="18" fill="none" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="16" fill="none" strokeWidth="0.4" strokeDasharray="1.5,1.5" />
          <circle cx="0" cy="0" r="14" fill="none" strokeWidth="0.5" opacity="0.4" />
          
          {/* Dial tick marks (North, South, East, West) */}
          <line x1="0" y1="-18" x2="0" y2="-15" strokeWidth="0.8" />
          <line x1="0" y1="18" x2="0" y2="15" strokeWidth="0.8" />
          <line x1="-18" y1="0" x2="-15" y2="0" strokeWidth="0.8" />
          <line x1="18" y1="0" x2="15" y2="0" strokeWidth="0.8" />

          {/* Compass Star Points */}
          {/* North Point */}
          <path d="M 0,0 L -3,-6 L 0,-14 L 3,-6 Z" fill="url(#antiqueGold)" strokeWidth="0.4" />
          <path d="M 0,0 L 0,-14 L 3,-6 Z" fill="#251208" opacity="0.3" /> {/* shadow */}

          {/* South Point */}
          <path d="M 0,0 L -3,6 L 0,14 L 3,6 Z" fill="url(#antiqueGold)" strokeWidth="0.4" />
          <path d="M 0,0 L 0,14 L -3,6 Z" fill="#251208" opacity="0.3" />

          {/* East Point */}
          <path d="M 0,0 L 6,-3 L 14,0 L 6,3 Z" fill="url(#antiqueGold)" strokeWidth="0.4" />
          <path d="M 0,0 L 14,0 L 6,-3 Z" fill="#251208" opacity="0.3" />

          {/* West Point */}
          <path d="M 0,0 L -6,-3 L -14,0 L -6,3 Z" fill="url(#antiqueGold)" strokeWidth="0.4" />
          <path d="M 0,0 L -14,0 L -6,3 Z" fill="#251208" opacity="0.3" />

          {/* Intermediary smaller points */}
          <path d="M 0,0 L -1.5,-4.5 L -8,-8 L -4.5,-1.5 Z" fill="url(#antiqueGold)" strokeWidth="0.3" />
          <path d="M 0,0 L 1.5,-4.5 L 8,-8 L 4.5,-1.5 Z" fill="url(#antiqueGold)" strokeWidth="0.3" />
          <path d="M 0,0 L -1.5,4.5 L -8,8 L -4.5,1.5 Z" fill="url(#antiqueGold)" strokeWidth="0.3" />
          <path d="M 0,0 L 1.5,4.5 L 8,8 L 4.5,1.5 Z" fill="url(#antiqueGold)" strokeWidth="0.3" />

          {/* Central Pivot point */}
          <circle cx="0" cy="0" r="2.5" fill="#f2e2a7" stroke="#8c6a25" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="0.8" fill="#3d2112" />
        </g>

        {/* GEAR (Lower left portion of the oval, centered at cx=64, cy=124) */}
        <g transform="translate(64, 123)" stroke="url(#antiqueGold)" fill="none" strokeLinecap="round">
          {/* Outer circle and inner hub */}
          <circle cx="0" cy="0" r="10" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="7.5" strokeWidth="0.4" opacity="0.6" />
          <circle cx="0" cy="0" r="3.5" strokeWidth="0.7" />
          
          {/* Gear center hub lines */}
          <line x1="-3.5" y1="0" x2="3.5" y2="0" strokeWidth="0.4" />
          <line x1="0" y1="-3.5" x2="0" y2="3.5" strokeWidth="0.4" />

          {/* Gear teeth */}
          <g strokeWidth="1.2">
            <line x1="0" y1="-10" x2="0" y2="-12" />
            <line x1="0" y1="10" x2="0" y2="12" />
            <line x1="-10" y1="0" x2="-12" y2="0" />
            <line x1="10" y1="0" x2="12" y2="0" />
            <line x1="-7" y1="-7" x2="-8.5" y2="-8.5" />
            <line x1="7" y1="7" x2="8.5" y2="8.5" />
            <line x1="7" y1="-7" x2="8.5" y2="-8.5" />
            <line x1="-7" y1="7" x2="-8.5" y2="8.5" />
          </g>
        </g>

        {/* CLASSIC ANTIQUE KEY (Lying diagonally from bottom-left to top-right/center) */}
        {/* Pivot handle at bottom left (~62, 126), shaft going to (~98, 98) */}
        <g opacity="0.95">
          {/* Ornate handle ring at bottom-left */}
          <g transform="translate(63, 124)" stroke="url(#antiqueGold)" fill="none" strokeWidth="1.3">
            <circle cx="0" cy="0" r="6" />
            {/* Inner filigree trifoil inside key ring */}
            <circle cx="-1.8" cy="1" r="2" strokeWidth="0.5" opacity="0.7" />
            <circle cx="1.8" cy="1" r="2" strokeWidth="0.5" opacity="0.7" />
            <circle cx="0" cy="-2.2" r="2" strokeWidth="0.5" opacity="0.7" />
            <circle cx="0" cy="0" r="1.2" fill="url(#antiqueGold)" />
          </g>

          {/* Key Shaft (diagonal) */}
          <line
            x1="68"
            y1="120"
            x2="96"
            y2="97"
            stroke="url(#antiqueGold)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Collar joints along key shaft */}
          <g transform="translate(72, 117) rotate(-39)" stroke="url(#antiqueGold)" fill="url(#antiqueGold)">
            <rect x="-1" y="-1.5" width="2" height="3" rx="0.5" strokeWidth="0.4" />
          </g>
          <g transform="translate(90, 102) rotate(-39)" stroke="url(#antiqueGold)" fill="url(#antiqueGold)">
            <rect x="-1" y="-1.8" width="2.2" height="3.6" rx="0.5" strokeWidth="0.4" />
          </g>

          {/* Key Bits (teeth) at top-right */}
          <g transform="translate(96, 97) rotate(-39)" stroke="url(#antiqueGold)" fill="url(#antiqueGold)" strokeWidth="0.8" strokeLinejoin="miter">
            {/* Main bit plate */}
            <path d="M 0,-1 L 6,-1 L 6,5 L 4,5 L 4,2 L 2,2 L 2,5 L 0,5 Z" />
            {/* Tiny classic hollow cuts in bit */}
            <rect x="1" y="0.5" width="1.2" height="1" fill="#251208" stroke="none" />
            <rect x="3.5" y="0.5" width="1.2" height="1" fill="#251208" stroke="none" />
          </g>
        </g>
        
        {/* Subtle magical star/dust sparkles inside oval */}
        <g fill="#f2e2a7" opacity="0.7">
          <circle cx="48" cy="115" r="0.6" />
          <circle cx="112" cy="105" r="0.6" />
          <circle cx="102" cy="122" r="0.5" />
          <circle cx="56" cy="100" r="0.4" />
          <circle cx="94" cy="114" r="0.5" />
        </g>
      </svg>
    </div>
  );
}
