import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mic, SkipForward, Info } from "lucide-react";
import { Link } from "react-router-dom";
import ChoiceCard from "../components/route/ChoiceCard";
import RouteProgressBar from "../components/route/RouteProgressBar";
import {
  QUESTION_BANK,
  applyChoice,
  getNextQuestion,
  calculateCertaintyScore,
  isRouteComplete,
  generateRecommendation,
  generateUpgradePlan,
} from "../lib/decisionEngine";
import { base44 } from "@/api/base44Client";

export default function RouteBuilder() {
  const navigate = useNavigate();
  const urlParams = new URLSearchParams(window.location.search);
  const mode = urlParams.get("mode") === "quick" ? "quick" : "full";

  const [profile, setProfile] = useState({});
  const [answeredIds, setAnsweredIds] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [selectedSide, setSelectedSide] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}`);

  const totalQuestions = QUESTION_BANK.filter((q) => q.modes.includes(mode)).length;
  const confidence = calculateCertaintyScore(profile);

  useEffect(() => {
    const next = getNextQuestion(profile, answeredIds, mode);
    setCurrentQuestion(next);
    setSelectedSide(null);
    setShowHint(false);
  }, [answeredIds, profile, mode]);

  const handleSelect = (side) => {
    if (isTransitioning) return;
    setSelectedSide(side);
  };

  const handleConfirm = async () => {
    if (!selectedSide || !currentQuestion || isTransitioning) return;
    setIsTransitioning(true);

    const newProfile = applyChoice(profile, currentQuestion, selectedSide);
    const newAnsweredIds = [...answeredIds, currentQuestion.question_id];

    setProfile(newProfile);
    setAnsweredIds(newAnsweredIds);

    const complete = isRouteComplete(newProfile, newAnsweredIds, mode);

    setTimeout(async () => {
      setIsTransitioning(false);
      if (complete) {
        const recommendation = generateRecommendation(newProfile, sessionId);
        const upgradePlan = generateUpgradePlan(newProfile);

        // Save session to DB (non-blocking)
        try {
          const session = await base44.entities.RouteSession.create({
            session_name: `Route — ${new Date().toLocaleDateString()}`,
            mode,
            status: "completed",
            choices: newAnsweredIds.map((id) => ({
              question_id: id,
              chosen_side: id === currentQuestion.question_id ? selectedSide : "A",
            })),
            profile_snapshot: newProfile,
            confidence_score: calculateCertaintyScore(newProfile),
          });

          await base44.entities.Recommendation.create({
            ...recommendation,
            route_session_id: session.id,
          });

          navigate(`/result?session=${session.id}`);
        } catch {
          // Guest mode — navigate with profile in state
          navigate("/result", { state: { recommendation, upgradePlan, profile: newProfile } });
        }
      }
    }, 350);
  };

  const handleBack = () => {
    if (answeredIds.length === 0) {
      navigate("/");
      return;
    }
    const newAnsweredIds = answeredIds.slice(0, -1);
    setAnsweredIds(newAnsweredIds);
    // Recompute profile from scratch
    const newProfile = newAnsweredIds.reduce((acc, id) => {
      const q = QUESTION_BANK.find((q) => q.question_id === id);
      if (!q) return acc;
      const side = profile[`_choice_${id}`] || "A";
      return applyChoice(acc, q, side);
    }, {});
    setProfile(newProfile);
  };

  const handleSkip = () => {
    if (!currentQuestion) return;
    setAnsweredIds((prev) => [...prev, currentQuestion.question_id + "_skipped"]);
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-side-a border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-inter text-sm">Building your route...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              {answeredIds.length === 0 ? "Home" : "Back"}
            </button>

            <Link to="/" className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-ab flex items-center justify-center">
                <Mic className="w-3 h-3 text-background" />
              </div>
              <span className="font-syne font-700 text-sm">Side A / Side B</span>
            </Link>

            <button
              onClick={handleSkip}
              className="flex items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors text-xs"
            >
              Skip
              <SkipForward className="w-3 h-3" />
            </button>
          </div>

          <RouteProgressBar
            current={answeredIds.length}
            total={totalQuestions}
            confidence={confidence}
          />
        </div>
      </div>

      {/* Main choice area */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.question_id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {/* Theme label */}
            <p className="text-center text-xs text-muted-foreground/60 font-syne uppercase tracking-widest mb-8">
              {currentQuestion.theme}
            </p>

            {/* Cards */}
            <div className="flex flex-col gap-4 mb-8">
              <ChoiceCard
                side="A"
                label={currentQuestion.side_a.label}
                sublabel={currentQuestion.side_a.sublabel}
                icon={currentQuestion.side_a.icon}
                onSelect={handleSelect}
                isSelected={selectedSide === "A"}
                isOther={selectedSide === "B"}
              />

              {/* OR divider */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-border" />
                <span className="text-muted-foreground/40 text-xs font-syne font-700 tracking-widest">OR</span>
                <div className="flex-1 h-px bg-border" />
              </div>

              <ChoiceCard
                side="B"
                label={currentQuestion.side_b.label}
                sublabel={currentQuestion.side_b.sublabel}
                icon={currentQuestion.side_b.icon}
                onSelect={handleSelect}
                isSelected={selectedSide === "B"}
                isOther={selectedSide === "A"}
              />
            </div>

            {/* Context hint */}
            {currentQuestion.context_hint && (
              <div className="mb-6">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center gap-2 text-muted-foreground/50 hover:text-muted-foreground transition-colors text-xs mx-auto"
                >
                  <Info className="w-3 h-3" />
                  Why does this matter?
                </button>
                <AnimatePresence>
                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 bg-surface-raised rounded-xl border border-border p-4"
                    >
                      <p className="text-sm text-muted-foreground font-inter leading-relaxed">
                        {currentQuestion.why_this_matters}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Confirm button */}
            <AnimatePresence>
              {selectedSide && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <button
                    onClick={handleConfirm}
                    disabled={isTransitioning}
                    className="w-full bg-primary text-primary-foreground font-syne font-700 text-base py-4 rounded-xl hover:bg-side-a transition-all hover:scale-[1.01] disabled:opacity-50"
                  >
                    {isTransitioning ? "Loading..." : "Lock in Side " + selectedSide + " →"}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Hint text at bottom */}
            {currentQuestion.context_hint && !showHint && (
              <p className="text-center text-muted-foreground/40 text-xs font-inter mt-4">
                {currentQuestion.context_hint}
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}