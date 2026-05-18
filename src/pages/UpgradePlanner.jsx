import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TrendingUp, AlertCircle, CheckCircle, Info } from "lucide-react";
import AppLayout from "../components/AppLayout";
import { base44 } from "@/api/base44Client";
import { generateUpgradePlan } from "../lib/decisionEngine";

const BUDGET_BRACKETS = ["50", "100", "250", "500"];

export default function UpgradePlanner() {
  const [plan, setPlan] = useState(null);
  const [activeBudget, setActiveBudget] = useState("100");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Try to load latest route session profile
    base44.entities.RouteSession.list("-created_date", 1)
      .then((sessions) => {
        if (sessions?.[0]?.profile_snapshot) {
          const generated = generateUpgradePlan(sessions[0].profile_snapshot);
          setPlan(generated);
        } else {
          // Default plan for no profile
          setPlan(generateUpgradePlan({ device_preference: "desktop", budget_range: "mid_50_150" }));
        }
      })
      .catch(() => {
        setPlan(generateUpgradePlan({ device_preference: "desktop", budget_range: "mid_50_150" }));
      })
      .finally(() => setIsLoading(false));
  }, []);

  const getSimulation = (budget) => {
    const simMap = {
      "50": plan?.simulation_50,
      "100": plan?.simulation_100,
      "250": plan?.simulation_250,
      "500": "Full interface + condenser mic + monitoring + acoustic treatment + plugin bundle.",
    };
    return simMap[budget];
  };

  const PRIORITY_CONFIG = {
    essential: { color: "text-side-a", bg: "bg-side-a/10", icon: CheckCircle },
    high: { color: "text-side-b", bg: "bg-side-b/10", icon: TrendingUp },
    medium: { color: "text-muted-foreground", bg: "bg-muted", icon: Info },
    low: { color: "text-muted-foreground/60", bg: "bg-muted/60", icon: Info },
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-syne font-800 text-3xl text-foreground mb-2">Upgrade Planner</h1>
          <p className="text-muted-foreground font-inter text-sm">
            What should you do if you get €50, €100, or €250?
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-surface-raised rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : (
          <>
            {/* Budget selector */}
            <div className="bg-surface-raised rounded-2xl border border-border p-4 mb-6">
              <p className="text-xs text-muted-foreground font-syne uppercase tracking-wider mb-3">
                If I had this budget to spend
              </p>
              <div className="flex gap-2">
                {BUDGET_BRACKETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => setActiveBudget(b)}
                    className={`flex-1 py-3 rounded-xl text-sm font-syne font-700 transition-all ${
                      activeBudget === b
                        ? "bg-side-a text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    €{b}
                  </button>
                ))}
              </div>
              {getSimulation(activeBudget) && (
                <motion.div
                  key={activeBudget}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 bg-side-a/5 border border-side-a/20 rounded-xl p-3"
                >
                  <p className="text-sm text-foreground font-inter leading-relaxed">
                    {getSimulation(activeBudget)}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Essential first */}
            {plan?.essential_first && (
              <div className="bg-side-a/5 border border-side-a/20 rounded-2xl p-5 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-side-a" />
                  <p className="text-xs text-side-a font-syne font-700 uppercase tracking-wider">
                    Essential first
                  </p>
                </div>
                <p className="font-inter text-sm text-foreground leading-relaxed">
                  {plan.essential_first}
                </p>
                <p className="text-xs text-muted-foreground font-inter mt-2">
                  ~€{plan.total_essential_eur} for the essentials
                </p>
              </div>
            )}

            {/* Upgrade ladder */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground font-syne uppercase tracking-wider mb-3">
                Upgrade ladder
              </p>
              <div className="space-y-3">
                {plan?.ladder?.map((step, i) => {
                  const config = PRIORITY_CONFIG[step.priority] || PRIORITY_CONFIG.medium;
                  const Icon = config.icon;
                  return (
                    <motion.div
                      key={step.step}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-surface-raised rounded-2xl border border-border p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                          <span className={`text-xs font-syne font-700 ${config.color}`}>{step.step}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-syne font-700 text-foreground text-sm">{step.label}</p>
                            <span className={`text-xs font-inter ${config.color}`}>
                              €{step.budget_eur}
                            </span>
                          </div>
                          <p className="text-xs text-muted-foreground font-inter leading-snug mb-1">
                            {step.description}
                          </p>
                          <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-syne font-700 uppercase tracking-wider ${config.bg} ${config.color}`}>
                            {step.priority}
                          </div>
                          {step.skip_reason && (
                            <p className="text-xs text-muted-foreground/60 font-inter mt-1">
                              ↳ {step.skip_reason}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Wasteful now */}
            {plan?.wasteful_now?.length > 0 && (
              <div className="bg-surface-raised rounded-2xl border border-border p-5 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className="w-4 h-4 text-destructive/70" />
                  <p className="text-xs text-destructive/70 font-syne font-700 uppercase tracking-wider">
                    Wasteful right now
                  </p>
                </div>
                <div className="space-y-3">
                  {plan.wasteful_now.map((w, i) => (
                    <div key={i} className="border-b border-border/50 last:border-0 pb-3 last:pb-0">
                      <p className="font-syne font-700 text-foreground text-sm mb-1">{w.item_name}</p>
                      <p className="text-xs text-muted-foreground font-inter">{w.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="flex gap-3">
              <Link to="/route" className="flex-1">
                <button className="w-full bg-surface-raised border border-border rounded-xl py-3.5 text-sm font-syne font-700 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all">
                  Update my profile →
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}