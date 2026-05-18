import React from "react";
import { motion } from "framer-motion";

export default function ChoiceCard({ side, label, sublabel, icon, onSelect, isSelected, isOther }) {
  const isSideA = side === "A";

  const baseClasses = `
    relative w-full flex flex-col items-start text-left rounded-2xl border p-6 md:p-8
    cursor-pointer transition-all duration-300 group overflow-hidden
  `;

  const stateClasses = isSelected
    ? isSideA
      ? "border-side-a bg-side-a/10 side-a-glow scale-[1.01]"
      : "border-side-b bg-side-b/10 side-b-glow scale-[1.01]"
    : isOther
    ? "border-border/30 bg-surface-raised opacity-40"
    : "border-border bg-surface-raised hover:border-primary/40 hover:bg-card hover:scale-[1.01]";

  return (
    <motion.button
      layout
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(side)}
      className={`${baseClasses} ${stateClasses}`}
    >
      {/* Side label pill */}
      <div className={`
        inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-syne font-700 tracking-widest uppercase mb-5
        ${isSideA ? "bg-side-a/15 text-side-a" : "bg-side-b/15 text-side-b"}
      `}>
        <span>{icon}</span>
        <span>Side {side}</span>
      </div>

      {/* Main label */}
      <p className="font-syne font-700 text-xl md:text-2xl text-foreground leading-tight mb-3 group-hover:text-primary transition-colors">
        {label}
      </p>

      {/* Sublabel */}
      <p className="font-inter text-sm text-muted-foreground leading-relaxed">
        {sublabel}
      </p>

      {/* Selection indicator */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={`
            absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center
            ${isSideA ? "bg-side-a" : "bg-side-b"}
          `}
        >
          <svg className="w-3 h-3 text-background" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      )}

      {/* Tape texture overlay */}
      <div className="absolute inset-0 tape-texture pointer-events-none opacity-50" />
    </motion.button>
  );
}