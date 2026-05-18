import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, Info } from "lucide-react";

export default function RecommendationBlock({ title, icon, children, defaultOpen = false, accent = "a" }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-border rounded-2xl bg-surface-raised overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 hover:bg-card/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <span className="font-syne font-700 text-foreground text-base">{title}</span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className={`border-t border-border p-5 ${accent === "a" ? "border-t-side-a/20" : "border-t-side-b/20"}`}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function GearCard({ item }) {
  const priorityColors = {
    essential: "text-side-a bg-side-a/10",
    recommended: "text-side-b bg-side-b/10",
    optional: "text-muted-foreground bg-muted",
    skip_for_now: "text-destructive/60 bg-destructive/5",
  };

  return (
    <div className="flex items-start justify-between gap-4 py-3 border-b border-border/50 last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className={`text-xs font-syne font-700 uppercase tracking-wider px-2 py-0.5 rounded-full ${priorityColors[item.priority]}`}>
            {item.priority?.replace("_", " ")}
          </span>
          {item.is_affiliate && (
            <span className="text-xs text-muted-foreground/50 font-inter">affiliate</span>
          )}
        </div>
        <p className="font-syne font-700 text-foreground text-sm mb-1">{item.name}</p>
        <p className="text-xs text-muted-foreground font-inter">{item.why_this}</p>
      </div>
      {item.affiliate_url && item.affiliate_url !== "#" && (
        <a
          href={item.affiliate_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 text-side-b hover:text-side-a transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      )}
    </div>
  );
}

export function ActionStep({ step, label, description, timeframe }) {
  return (
    <div className="flex items-start gap-4 py-3 border-b border-border/50 last:border-0">
      <div className="w-8 h-8 rounded-full bg-side-a/15 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-syne font-700 text-side-a">{step}</span>
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <p className="font-syne font-700 text-foreground text-sm">{label}</p>
          {timeframe && (
            <span className="text-xs text-muted-foreground/60 font-inter">{timeframe}</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground font-inter leading-relaxed">{description}</p>
      </div>
    </div>
  );
}