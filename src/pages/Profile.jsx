import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Settings, Globe, Volume2, Cpu, Bell, LogOut, Mic } from "lucide-react";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
import { base44 } from "@/api/base44Client";

const VOICE_GOALS = [
  { value: "rap", label: "Rapper" },
  { value: "singing", label: "Singer" },
  { value: "topline", label: "Topline creator" },
  { value: "spoken_word", label: "Spoken word" },
  { value: "demo", label: "Demo creator" },
  { value: "explore", label: "Exploring" },
];

const BUDGET_RANGES = [
  { value: "zero", label: "€0 — Free only" },
  { value: "low_0_50", label: "€0–50" },
  { value: "mid_50_150", label: "€50–150" },
  { value: "upper_150_300", label: "€150–300" },
  { value: "open", label: "Open budget" },
];

const DEVICE_OPTIONS = [
  { value: "mobile", label: "Phone only" },
  { value: "desktop", label: "Computer" },
  { value: "both", label: "Both" },
];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
    base44.entities.UserProfile.filter({})
      .then((results) => {
        if (results?.[0]) setProfile(results[0]);
      })
      .catch(() => {});
  }, []);

  const handleUpdate = async (field, value) => {
    const newProfile = { ...profile, [field]: value };
    setProfile(newProfile);

    setIsSaving(true);
    try {
      if (profile?.id) {
        await base44.entities.UserProfile.update(profile.id, { [field]: value });
      } else {
        const created = await base44.entities.UserProfile.create({ ...newProfile });
        setProfile(created);
      }
      setSavedMessage("Saved");
      setTimeout(() => setSavedMessage(""), 1500);
    } catch {
      // Silently fail for guest mode
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    base44.auth.logout("/");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          {user ? (
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-ab flex items-center justify-center">
                <span className="font-syne font-800 text-background text-xl">
                  {user.full_name?.[0]?.toUpperCase() || "?"}
                </span>
              </div>
              <div>
                <p className="font-syne font-800 text-xl text-foreground">{user.full_name}</p>
                <p className="text-muted-foreground font-inter text-sm">{user.email}</p>
              </div>
            </div>
          ) : (
            <div className="bg-surface-raised border border-border rounded-2xl p-5 mb-6">
              <div className="flex items-center gap-3 mb-3">
                <User className="w-5 h-5 text-muted-foreground" />
                <p className="font-syne font-700 text-foreground">Guest mode</p>
              </div>
              <p className="text-muted-foreground font-inter text-sm mb-4">
                Your routes are saved locally. Create an account to sync across devices.
              </p>
              <button
                onClick={() => base44.auth.redirectToLogin()}
                className="text-sm font-syne font-700 text-side-a hover:underline"
              >
                Sign in or create account →
              </button>
            </div>
          )}
          <h1 className="font-syne font-800 text-3xl text-foreground">Profile</h1>
          {savedMessage && (
            <p className="text-xs text-side-b font-inter mt-1 animate-fade-in">{savedMessage}</p>
          )}
        </div>

        <div className="space-y-4">
          {/* Voice Goal */}
          <ProfileSection title="Voice Goal" icon={<Mic className="w-4 h-4" />}>
            <div className="grid grid-cols-2 gap-2">
              {VOICE_GOALS.map((g) => (
                <button
                  key={g.value}
                  onClick={() => handleUpdate("voice_goal", g.value)}
                  className={`py-2.5 px-4 rounded-xl text-xs font-syne font-700 transition-all ${
                    profile?.voice_goal === g.value
                      ? "bg-side-a/15 border border-side-a/40 text-side-a"
                      : "bg-muted border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </ProfileSection>

          {/* Budget */}
          <ProfileSection title="Budget Range" icon={<span className="text-sm">💶</span>}>
            <div className="space-y-2">
              {BUDGET_RANGES.map((b) => (
                <button
                  key={b.value}
                  onClick={() => handleUpdate("budget_range", b.value)}
                  className={`w-full text-left py-2.5 px-4 rounded-xl text-xs font-inter transition-all ${
                    profile?.budget_range === b.value
                      ? "bg-side-a/15 border border-side-a/40 text-side-a"
                      : "bg-muted border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </ProfileSection>

          {/* Device */}
          <ProfileSection title="Device Preference" icon={<Cpu className="w-4 h-4" />}>
            <div className="flex gap-2">
              {DEVICE_OPTIONS.map((d) => (
                <button
                  key={d.value}
                  onClick={() => handleUpdate("device_preference", d.value)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-syne font-700 transition-all ${
                    profile?.device_preference === d.value
                      ? "bg-side-b/15 border border-side-b/40 text-side-b"
                      : "bg-muted border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </ProfileSection>

          {/* Noise constraints */}
          <ProfileSection title="Recording Environment" icon={<Volume2 className="w-4 h-4" />}>
            <div className="space-y-2">
              {[
                { value: "silent_needed", label: "Silent needed — bedroom, thin walls" },
                { value: "some_noise_ok", label: "Some noise ok — reasonable freedom" },
                { value: "free", label: "Free — dedicated space" },
              ].map((n) => (
                <button
                  key={n.value}
                  onClick={() => handleUpdate("noise_constraints", n.value)}
                  className={`w-full text-left py-2.5 px-4 rounded-xl text-xs font-inter transition-all ${
                    profile?.noise_constraints === n.value
                      ? "bg-side-a/15 border border-side-a/40 text-side-a"
                      : "bg-muted border border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </ProfileSection>

          {/* Language */}
          <ProfileSection title="Language" icon={<Globe className="w-4 h-4" />}>
            <div className="flex gap-2">
              {["en", "fr", "es"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleUpdate("language", lang)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-syne font-700 uppercase transition-all ${
                    (profile?.language || "en") === lang
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </ProfileSection>

          {/* Route History */}
          {user && (
            <div className="bg-surface-raised rounded-2xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="font-syne font-700 text-foreground text-sm">Route History</p>
                <Link to="/collection" className="text-xs text-side-b font-inter hover:underline">
                  View all →
                </Link>
              </div>
              <p className="text-xs text-muted-foreground font-inter">
                {profile?.route_completion_count || 0} route{profile?.route_completion_count !== 1 ? "s" : ""} completed
              </p>
            </div>
          )}

          {/* Sign out */}
          {user && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-destructive/40 transition-all text-sm font-syne font-700"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function ProfileSection({ title, icon, children }) {
  return (
    <div className="bg-surface-raised rounded-2xl border border-border p-5">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-muted-foreground">{icon}</span>
        <p className="font-syne font-700 text-foreground text-sm">{title}</p>
      </div>
      {children}
    </div>
  );
}