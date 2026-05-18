import React from "react";
import { motion } from "framer-motion";

export default function RouteProgressBar({ current, total, confidence }) {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-muted-foreground font-inter">
          {current} of {total} choices
        </span>
        {confidence > 0 && (
          <span className="text-xs font-syne font-700 text-side-b">
            {confidence}% profile built
          </span>
        )}
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full route-line rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}