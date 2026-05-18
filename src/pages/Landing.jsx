import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Mic, Zap, Shield } from "lucide-react";

const outcomes = [
  { label: "Rapper, zero budget", result: "BandLab + phone mic. Record today." },
  { label: "Singer, bedroom at night", result: "Dynamic mic + GarageBand. Silent workflow." },
  { label: "Demo creator, mobile", result: "FL Studio Mobile + interface. Ship this week." },
];

const routeExamples = [
  { a: "Release something this weekend", b: "Build proper foundations" },
  { a: "I squeeze every euro", b: "I'll invest if it matters" },
  { a: "My voice first", b: "My sound world first" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-ab flex items-center justify-center">
            <Mic className="w-4 h-4 text-background" />
          </div>
          <span className="font-syne font-700 text-lg tracking-tight">Side A / Side B</span>
        </div>
        <Link
          to="/route"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Start →
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Side A / Side B label */}
          <div className="inline-flex items-center gap-3 mb-8 bg-surface-raised rounded-full px-5 py-2 border border-border">
            <span className="text-xs font-syne font-700 tracking-widest text-side-a uppercase">Side A</span>
            <div className="w-px h-4 bg-border" />
            <span className="text-xs font-syne font-700 tracking-widest text-side-b uppercase">Side B</span>
          </div>

          <h1 className="font-syne text-5xl md:text-7xl font-800 leading-[1.05] mb-6 tracking-tight">
            Choose your route.<br />
            <span className="text-gradient-ab">We build your real</span><br />
            voice setup.
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-4 font-inter leading-relaxed">
            No jargon. No fake shortcuts. No useless purchases.
          </p>
          <p className="text-muted-foreground/60 text-base max-w-lg mx-auto mb-12 font-inter">
            Two cards. One choice. A few minutes. Your complete creative setup, explained honestly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/route">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 bg-primary text-primary-foreground font-syne font-700 text-base px-8 py-4 rounded-xl transition-all side-a-glow hover:bg-side-a"
              >
                <span>Choose my route</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
            <Link to="/route?mode=quick">
              <button className="flex items-center gap-2 text-muted-foreground text-sm px-6 py-4 rounded-xl border border-border hover:border-primary/40 hover:text-foreground transition-all">
                <Zap className="w-4 h-4" />
                Quick route (4 choices)
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <p className="text-center text-muted-foreground text-xs tracking-widest uppercase font-syne mb-8">
            How it works
          </p>
          <div className="space-y-3 max-w-2xl mx-auto">
            {routeExamples.map((ex, i) => (
              <div
                key={i}
                className="flex items-stretch rounded-xl border border-border overflow-hidden bg-surface-raised"
              >
                <div className="flex-1 px-5 py-4 border-r border-border">
                  <p className="text-xs text-side-a font-syne font-700 uppercase tracking-wider mb-1">Side A</p>
                  <p className="text-sm text-foreground font-inter">{ex.a}</p>
                </div>
                <div className="flex-1 px-5 py-4">
                  <p className="text-xs text-side-b font-syne font-700 uppercase tracking-wider mb-1">Side B</p>
                  <p className="text-sm text-foreground font-inter">{ex.b}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground/60 text-sm mt-6 font-inter">
            Each choice builds your profile. At the end: your real setup.
          </p>
        </motion.div>
      </section>

      {/* Outcome examples */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <p className="text-center text-muted-foreground text-xs tracking-widest uppercase font-syne mb-8">
            Example routes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {outcomes.map((o, i) => (
              <div key={i} className="bg-surface-raised rounded-xl border border-border p-5 tape-texture">
                <p className="text-muted-foreground text-xs font-inter mb-2">{o.label}</p>
                <p className="text-foreground font-syne font-700 text-sm leading-snug">{o.result}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Trust section */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="border border-border rounded-2xl bg-surface-raised p-8 tape-texture">
          <div className="flex items-start gap-3 mb-4">
            <Shield className="w-5 h-5 text-side-b mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-syne font-700 text-foreground mb-2">Honest by design</p>
              <p className="text-muted-foreground text-sm font-inter leading-relaxed">
                If 0€ is enough for your goal, we'll say so. If you don't need a new mic, we'll tell you.
                We never recommend a purchase just because it earns a commission.
                Affiliate links are always clearly labeled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground/50 text-xs font-inter">
            © 2026 Side A / Side B. For voice creators.
          </p>
          <div className="flex gap-6">
            <Link to="/learn" className="text-muted-foreground/50 text-xs hover:text-muted-foreground transition-colors">
              Learn
            </Link>
            <Link to="/collection" className="text-muted-foreground/50 text-xs hover:text-muted-foreground transition-colors">
              Collection
            </Link>
            <Link to="/profile" className="text-muted-foreground/50 text-xs hover:text-muted-foreground transition-colors">
              Profile
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}