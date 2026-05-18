import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, Package, BookOpen, Route, Zap, Archive, Tag, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import AppLayout from "../components/AppLayout";

const TYPE_CONFIG = {
  route: { icon: Route, label: "Routes", color: "text-side-a" },
  setup: { icon: Package, label: "Setups", color: "text-side-b" },
  product: { icon: Zap, label: "Products", color: "text-primary" },
  resource: { icon: BookOpen, label: "Resources", color: "text-side-b" },
  plan: { icon: Bookmark, label: "Plans", color: "text-side-a" },
  wishlist_item: { icon: Tag, label: "Wishlist", color: "text-muted-foreground" },
};

export default function Collection() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    base44.entities.Collection.list("-created_date", 50)
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = items.filter((item) => {
    const matchType = activeFilter === "all" || item.item_type === activeFilter;
    const matchSearch =
      !searchQuery ||
      item.item_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.item_summary?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchType && matchSearch && !item.is_archived;
  });

  const handleArchive = async (id) => {
    await base44.entities.Collection.update(id, { is_archived: true });
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-syne font-800 text-3xl text-foreground mb-2">Collection</h1>
          <p className="text-muted-foreground font-inter text-sm">
            Your saved setups, routes, and resources.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search collection..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-raised border border-border rounded-xl pl-10 pr-4 py-3 text-sm font-inter text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-side-a/40"
          />
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
          <button
            onClick={() => setActiveFilter("all")}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-syne font-700 transition-all ${
              activeFilter === "all"
                ? "bg-primary text-primary-foreground"
                : "bg-surface-raised border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {Object.entries(TYPE_CONFIG).map(([type, config]) => (
            <button
              key={type}
              onClick={() => setActiveFilter(type)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-syne font-700 transition-all ${
                activeFilter === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-surface-raised border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-surface-raised rounded-2xl border border-border animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-inter mb-4">
              {activeFilter === "all" ? "Your collection is empty." : `No ${activeFilter}s saved yet.`}
            </p>
            <Link to="/route">
              <button className="text-sm font-syne font-700 text-side-a hover:underline">
                Start a route →
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {filtered.map((item) => {
                const TypeConfig = TYPE_CONFIG[item.item_type] || TYPE_CONFIG.route;
                const Icon = TypeConfig.icon;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-surface-raised rounded-2xl border border-border p-4 hover:border-primary/30 transition-all group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                          <Icon className={`w-4 h-4 ${TypeConfig.color}`} />
                        </div>
                        <div className="min-w-0">
                          <p className="font-syne font-700 text-foreground text-sm mb-0.5 truncate">
                            {item.item_title || "Untitled"}
                          </p>
                          {item.item_summary && (
                            <p className="text-xs text-muted-foreground font-inter truncate">
                              {item.item_summary}
                            </p>
                          )}
                          <div className="flex items-center gap-2 mt-1.5">
                            <span className={`text-xs font-syne font-700 ${TypeConfig.color}`}>
                              {TypeConfig.label.slice(0, -1)}
                            </span>
                            {item.tags?.map((tag) => (
                              <span key={tag} className="text-xs text-muted-foreground/50 font-inter">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleArchive(item.id)}
                        className="flex-shrink-0 text-muted-foreground/30 hover:text-muted-foreground transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </AppLayout>
  );
}