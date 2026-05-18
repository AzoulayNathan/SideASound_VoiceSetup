import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, ChevronRight } from "lucide-react";
import AppLayout from "../components/AppLayout";

const SEED_CAPSULES = [
  {
    id: "beginner-setup-basics",
    type: "capsule",
    title: "Your first recording setup: what actually matters",
    short_description: "The 3 things that change your sound — and the 10 things that don't.",
    difficulty_level: "absolute_beginner",
    budget_band: "any",
    reading_time_minutes: 4,
    tags: ["setup", "beginner", "gear"],
    long_description: "Most beginners think they need a lot of gear. They don't. Here's what actually changes how you sound: 1. Mic position (free). 2. Room treatment (can be free). 3. Gain staging (free). Everything else is marginal until these three are solid.",
  },
  {
    id: "common-mistakes",
    type: "beginner_mistakes",
    title: "5 mistakes every voice creator makes in the first month",
    short_description: "And how to avoid wasting money and time on the wrong things.",
    difficulty_level: "absolute_beginner",
    budget_band: "any",
    reading_time_minutes: 5,
    tags: ["mistakes", "beginner", "money"],
    long_description: "1. Recording in a room with hard walls and no treatment. 2. Buying a condenser mic before treating the room. 3. Not understanding gain staging (recording too hot or too quiet). 4. Over-processing vocals before the fundamentals are right. 5. Comparing to professional recordings without accounting for years of learning.",
  },
  {
    id: "recording-basics",
    type: "capsule",
    title: "Recording basics: the voice chain explained simply",
    short_description: "Voice → Mic → Interface → Software → Headphones. Here's what each part does.",
    difficulty_level: "absolute_beginner",
    budget_band: "any",
    reading_time_minutes: 6,
    tags: ["recording", "signal chain", "beginner"],
    long_description: "The signal chain is simple: your voice creates sound waves, the mic captures them and converts them to electrical signal, the interface converts that to digital data your computer understands, the software records and plays it back, and your headphones let you hear it without bleed.",
  },
  {
    id: "mobile-recording",
    type: "workflow_guide",
    title: "Mobile recording: how to get great results on your phone",
    short_description: "The mobile path is real. Here's the full workflow, no computer needed.",
    difficulty_level: "beginner",
    budget_band: "low_0_50",
    reading_time_minutes: 5,
    tags: ["mobile", "workflow", "phone"],
    long_description: "Phones are genuinely capable recording devices in 2026. With the right technique, you can produce demo-quality vocals. Position matters more than the mic. Background noise is your biggest enemy. GarageBand iOS or BandLab are both free and excellent starting points.",
  },
  {
    id: "when-ai-helps",
    type: "capsule",
    title: "When AI tools actually help (and when they don't)",
    short_description: "Honest take on AI pitch correction, noise removal, and vocal tools.",
    difficulty_level: "beginner",
    budget_band: "any",
    reading_time_minutes: 4,
    tags: ["AI", "tools", "honest"],
    long_description: "AI helps when: you have a note that's 5% off and the emotion is great, you have background noise you can't avoid, you want to experiment with harmonies quickly. AI doesn't help when: the performance is fundamentally weak, you don't understand what you're fixing, you're using it to avoid learning.",
  },
  {
    id: "glossary-daw",
    type: "glossary_term",
    title: "What is a DAW?",
    short_description: "Digital Audio Workstation — the software where you record and arrange.",
    difficulty_level: "absolute_beginner",
    budget_band: "any",
    reading_time_minutes: 2,
    tags: ["glossary", "DAW", "software"],
    long_description: "A DAW (Digital Audio Workstation) is the software you use to record, edit, arrange, and mix audio. Examples: GarageBand (free for Mac/iOS), BandLab (free, browser-based), FL Studio, Ableton Live, Logic Pro. You don't need the most powerful one — you need the one that matches your workflow.",
  },
  {
    id: "gain-staging",
    type: "capsule",
    title: "Gain staging: the one thing that changes your recordings overnight",
    short_description: "Record at -18dBFS. That's it. Here's why it matters.",
    difficulty_level: "beginner",
    budget_band: "zero",
    reading_time_minutes: 3,
    tags: ["recording", "gain", "technique"],
    long_description: "Gain staging means setting your recording level so your signal is healthy — not too quiet (noisy), not too loud (distorting). Aim for your loudest peaks hitting around -18dBFS in your DAW. This gives you headroom to process later and prevents distortion.",
  },
];

const TYPE_LABELS = {
  capsule: "Capsule",
  beginner_mistakes: "Common Mistakes",
  workflow_guide: "Workflow",
  glossary_term: "Glossary",
  gear_guide: "Gear Guide",
  software_guide: "Software Guide",
  learning_plan: "Learning Plan",
};

const TYPE_COLORS = {
  capsule: "text-side-a bg-side-a/10",
  beginner_mistakes: "text-destructive/70 bg-destructive/10",
  workflow_guide: "text-side-b bg-side-b/10",
  glossary_term: "text-muted-foreground bg-muted",
  gear_guide: "text-side-a bg-side-a/10",
  software_guide: "text-side-b bg-side-b/10",
};

export default function Learn() {
  const [capsules, setCapsules] = useState(SEED_CAPSULES);
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = ["all", "capsule", "beginner_mistakes", "workflow_guide", "glossary_term"];

  const filtered = capsules.filter(
    (c) => activeFilter === "all" || c.type === activeFilter
  );

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {selected ? (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <button
              onClick={() => setSelected(null)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm mb-6"
            >
              ← Back
            </button>
            <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-syne font-700 uppercase tracking-wider mb-4 ${TYPE_COLORS[selected.type] || "text-muted-foreground bg-muted"}`}>
              {TYPE_LABELS[selected.type] || selected.type}
            </div>
            <h1 className="font-syne font-800 text-2xl text-foreground mb-3 leading-tight">
              {selected.title}
            </h1>
            <p className="text-muted-foreground font-inter text-sm mb-6">
              {selected.short_description}
            </p>
            <div className="bg-surface-raised rounded-2xl border border-border p-5">
              <p className="font-inter text-sm text-foreground leading-relaxed whitespace-pre-line">
                {selected.long_description}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap mt-4">
              {selected.tags?.map((tag) => (
                <span key={tag} className="text-xs text-muted-foreground/60 font-inter bg-muted rounded-full px-3 py-1">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        ) : (
          <>
            <div className="mb-8">
              <h1 className="font-syne font-800 text-3xl text-foreground mb-2">Learn</h1>
              <p className="text-muted-foreground font-inter text-sm">
                Short, honest capsules for voice creators starting out.
              </p>
            </div>

            {/* Filters */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-syne font-700 transition-all capitalize ${
                    activeFilter === f
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface-raised border border-border text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f === "all" ? "All" : TYPE_LABELS[f] || f}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {filtered.map((capsule, i) => (
                <motion.button
                  key={capsule.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelected(capsule)}
                  className="w-full text-left bg-surface-raised rounded-2xl border border-border p-4 hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-syne font-700 uppercase tracking-wider px-2 py-0.5 rounded-full ${TYPE_COLORS[capsule.type] || "text-muted-foreground bg-muted"}`}>
                          {TYPE_LABELS[capsule.type] || capsule.type}
                        </span>
                        <div className="flex items-center gap-1 text-muted-foreground/50">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs font-inter">{capsule.reading_time_minutes}m</span>
                        </div>
                      </div>
                      <p className="font-syne font-700 text-foreground text-sm mb-1 leading-snug">
                        {capsule.title}
                      </p>
                      <p className="text-xs text-muted-foreground font-inter leading-snug">
                        {capsule.short_description}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-muted-foreground transition-colors flex-shrink-0 mt-1" />
                  </div>
                </motion.button>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}