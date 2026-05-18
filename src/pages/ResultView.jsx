import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Bookmark, Share2, RefreshCw, Mic, ChevronRight } from "lucide-react";
import RecommendationBlock, { GearCard, ActionStep } from "../components/result/RecommendationBlock";
import { base44 } from "@/api/base44Client";

export default function ResultView() {
  const location = useLocation();
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get("session");

  const [rec, setRec] = useState(location.state?.recommendation || null);
  const [upgradePlan, setUpgradePlan] = useState(location.state?.upgradePlan || null);
  const [profile, setProfile] = useState(location.state?.profile || null);
  const [isLoading, setIsLoading] = useState(!rec && !!sessionId);
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("setup");

  useEffect(() => {
    if (!rec && sessionId) {
      base44.entities.Recommendation.filter({ route_session_id: sessionId })
        .then((results) => {
          if (results?.[0]) {
            setRec(results[0]);
            setProfile(results[0].profile_snapshot);
          }
        })
        .finally(() => setIsLoading(false));
    }
  }, [sessionId]);

  const handleSave = async () => {
    try {
      await base44.entities.Collection.create({
        item_type: "route",
        item_id: sessionId || "guest",
        item_title: `My Route — ${new Date().toLocaleDateString()}`,
        item_summary: rec?.profile_summary || "",
        context_snapshot: profile,
      });
      setIsSaved(true);
    } catch {
      setIsSaved(true); // guest mode
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "My Voice Setup — Side A / Side B",
        text: rec?.profile_summary,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-side-a border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-inter text-sm">Loading your route...</p>
        </div>
      </div>
    );
  }

  if (!rec) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-inter mb-4">No route found.</p>
          <Link to="/route" className="text-side-a hover:underline font-inter text-sm">
            Start a new route →
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "setup", label: "Setup" },
    { id: "learn", label: "Learn" },
    { id: "upgrade", label: "Upgrade" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-ab flex items-center justify-center">
              <Mic className="w-3 h-3 text-background" />
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              className={`flex items-center gap-1.5 text-xs font-inter transition-colors ${isSaved ? "text-side-a" : "text-muted-foreground hover:text-foreground"}`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? "currentColor" : "none"} />
              {isSaved ? "Saved" : "Save"}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors text-xs font-inter"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Hero result card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-raised rounded-2xl border border-border p-6 mb-6 tape-texture"
        >
          {/* Confidence badge */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-side-b animate-pulse-warm" />
              <span className="text-xs text-side-b font-syne font-700 uppercase tracking-wider">
                Route complete
              </span>
            </div>
            <span className="text-xs text-muted-foreground font-inter">
              {rec.confidence_score}% confidence
            </span>
          </div>

          <h1 className="font-syne font-800 text-2xl md:text-3xl text-foreground leading-tight mb-3">
            {rec.profile_summary}
          </h1>

          <p className="text-muted-foreground font-inter text-sm leading-relaxed mb-5">
            {rec.why_this_recommendation}
          </p>

          {/* Immediate action */}
          <div className="bg-side-a/10 border border-side-a/20 rounded-xl p-4">
            <p className="text-xs text-side-a font-syne font-700 uppercase tracking-wider mb-1">Right now</p>
            <p className="text-foreground font-syne font-700 text-sm">{rec.what_you_can_do_now}</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 bg-muted rounded-xl p-1 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2.5 rounded-lg text-xs font-syne font-700 transition-all ${
                activeTab === tab.id
                  ? "bg-surface-raised text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === "setup" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            {/* Software */}
            <RecommendationBlock title="Software" icon="💻" defaultOpen={true} accent="a">
              <div className="mb-4">
                <p className="font-syne font-700 text-foreground text-base mb-1">
                  {rec.software_recommendation?.primary}
                </p>
                <p className="text-sm text-muted-foreground font-inter mb-3">
                  {rec.software_recommendation?.reason}
                </p>
                {rec.software_recommendation?.avoid && (
                  <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-3">
                    <p className="text-xs text-destructive/80 font-syne font-700 uppercase tracking-wider mb-1">
                      Skip for now
                    </p>
                    <p className="text-sm text-foreground font-syne font-700">
                      {rec.software_recommendation.avoid}
                    </p>
                    <p className="text-xs text-muted-foreground font-inter mt-1">
                      {rec.software_recommendation.avoid_reason}
                    </p>
                  </div>
                )}
              </div>
              {rec.software_recommendation?.alternatives?.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground font-syne uppercase tracking-wider mb-2">
                    Alternatives
                  </p>
                  {rec.software_recommendation.alternatives.map((alt, i) => (
                    <p key={i} className="text-sm text-muted-foreground font-inter py-1">
                      {alt}
                    </p>
                  ))}
                </div>
              )}
            </RecommendationBlock>

            {/* Workflow */}
            <RecommendationBlock title="Workflow" icon="🔄" accent="b">
              <p className="font-syne font-700 text-foreground mb-2">
                {rec.workflow_recommendation?.label}
              </p>
              <p className="text-sm text-muted-foreground font-inter mb-4">
                {rec.workflow_recommendation?.description}
              </p>
              {rec.workflow_recommendation?.steps?.map((step, i) => (
                <div key={i} className="flex items-start gap-3 py-2 border-b border-border/50 last:border-0">
                  <span className="text-xs text-side-b font-syne font-700 mt-0.5">{i + 1}</span>
                  <p className="text-sm text-foreground font-inter">{step}</p>
                </div>
              ))}
            </RecommendationBlock>

            {/* Gear */}
            <RecommendationBlock title="Gear" icon="🎙️" accent="a">
              {rec.gear_recommendations?.map((item, i) => (
                <GearCard key={i} item={item} />
              ))}
            </RecommendationBlock>

            {/* Do not buy */}
            {rec.do_not_buy_yet?.length > 0 && (
              <RecommendationBlock title="Don't buy this yet" icon="🚫" accent="b">
                {rec.do_not_buy_yet.map((item, i) => (
                  <div key={i} className="py-3 border-b border-border/50 last:border-0">
                    <p className="font-syne font-700 text-foreground text-sm mb-1">{item.name}</p>
                    <p className="text-xs text-muted-foreground font-inter">{item.reason}</p>
                  </div>
                ))}
              </RecommendationBlock>
            )}

            {/* AI verdict */}
            <RecommendationBlock title="AI Tools" icon="🤖" accent="b">
              <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-syne font-700 mb-3 ${rec.ai_tools_verdict?.useful ? "bg-side-b/15 text-side-b" : "bg-muted text-muted-foreground"}`}>
                {rec.ai_tools_verdict?.useful ? "✓ Can be useful for you" : "Not recommended yet"}
              </div>
              <p className="text-sm text-muted-foreground font-inter">
                {rec.ai_tools_verdict?.reason}
              </p>
            </RecommendationBlock>

            {/* Alternative routes */}
            {rec.alternative_routes?.length > 0 && (
              <RecommendationBlock title="Alternative routes" icon="🗺️" accent="b">
                {rec.alternative_routes.map((alt, i) => (
                  <div key={i} className="py-3 border-b border-border/50 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-syne font-700 text-foreground text-sm">{alt.label}</p>
                      <span className="text-xs text-muted-foreground font-inter">{alt.budget_band}</span>
                    </div>
                    <p className="text-xs text-muted-foreground font-inter">{alt.description}</p>
                    <p className="text-xs text-side-b font-inter mt-1">↳ {alt.key_difference}</p>
                  </div>
                ))}
              </RecommendationBlock>
            )}
          </motion.div>
        )}

        {activeTab === "learn" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <div className="bg-surface-raised rounded-2xl border border-border p-5">
              <p className="text-xs text-side-a font-syne font-700 uppercase tracking-wider mb-3">First thing to do</p>
              <p className="font-syne font-700 text-foreground leading-snug">
                {rec.learning_recommendation?.first_thing}
              </p>
            </div>

            <RecommendationBlock title="1-Day Plan" icon="📅" defaultOpen={true} accent="a">
              <p className="text-sm text-foreground font-inter leading-relaxed">
                {rec.learning_recommendation?.one_day_plan}
              </p>
            </RecommendationBlock>

            <RecommendationBlock title="2-Week Plan" icon="📆" accent="a">
              <p className="text-sm text-foreground font-inter leading-relaxed">
                {rec.learning_recommendation?.two_week_plan}
              </p>
            </RecommendationBlock>

            <RecommendationBlock title="2-Month Plan" icon="🗓️" accent="b">
              <p className="text-sm text-foreground font-inter leading-relaxed">
                {rec.learning_recommendation?.two_month_plan}
              </p>
            </RecommendationBlock>

            <div className="mt-4">
              <Link
                to="/learn"
                className="flex items-center justify-between bg-surface-raised rounded-xl border border-border p-4 hover:border-side-b/40 transition-all group"
              >
                <div>
                  <p className="font-syne font-700 text-foreground text-sm mb-0.5">Browse learning capsules</p>
                  <p className="text-xs text-muted-foreground font-inter">Short, honest explainers for your level</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-side-b transition-colors" />
              </Link>
            </div>
          </motion.div>
        )}

        {activeTab === "upgrade" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Upgrade simulations */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { budget: "€50", text: upgradePlan?.simulation_50 },
                { budget: "€100", text: upgradePlan?.simulation_100 },
                { budget: "€250", text: upgradePlan?.simulation_250 },
              ].map((sim) => (
                <div key={sim.budget} className="bg-surface-raised rounded-xl border border-border p-3">
                  <p className="text-xs text-side-a font-syne font-700 mb-1">{sim.budget}</p>
                  <p className="text-xs text-muted-foreground font-inter leading-snug">{sim.text}</p>
                </div>
              ))}
            </div>

            {/* Essential first */}
            <div className="bg-side-a/5 border border-side-a/20 rounded-xl p-4">
              <p className="text-xs text-side-a font-syne font-700 uppercase tracking-wider mb-1">Essential first</p>
              <p className="text-sm text-foreground font-inter">
                {upgradePlan?.essential_first}
              </p>
              <p className="text-xs text-muted-foreground font-inter mt-1">
                ~€{upgradePlan?.total_essential_eur} for essentials
              </p>
            </div>

            {/* Upgrade ladder */}
            {upgradePlan?.ladder?.map((step) => (
              <ActionStep
                key={step.step}
                step={step.step}
                label={step.label}
                description={`${step.description}${step.skip_reason ? ` — ${step.skip_reason}` : ""}`}
                timeframe={`€${step.budget_eur}`}
              />
            ))}

            {/* Wasteful now */}
            {upgradePlan?.wasteful_now?.length > 0 && (
              <RecommendationBlock title="Wasteful right now" icon="🚫" accent="b">
                {upgradePlan.wasteful_now.map((w, i) => (
                  <div key={i} className="py-3 border-b border-border/50 last:border-0">
                    <p className="font-syne font-700 text-foreground text-sm mb-1">{w.item_name}</p>
                    <p className="text-xs text-muted-foreground font-inter">{w.reason}</p>
                  </div>
                ))}
              </RecommendationBlock>
            )}
          </motion.div>
        )}

        {/* Refine CTA */}
        <div className="mt-8 flex gap-3">
          <Link to="/route" className="flex-1">
            <button className="w-full flex items-center justify-center gap-2 border border-border rounded-xl py-3.5 text-sm font-syne font-700 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all">
              <RefreshCw className="w-4 h-4" />
              New route
            </button>
          </Link>
          <Link to="/upgrade" className="flex-1">
            <button className="w-full flex items-center justify-center gap-2 bg-side-b/15 border border-side-b/30 rounded-xl py-3.5 text-sm font-syne font-700 text-side-b hover:bg-side-b/20 transition-all">
              Upgrade planner →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}