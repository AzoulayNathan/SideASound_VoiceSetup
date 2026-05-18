import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Mic, Bookmark, BookOpen, TrendingUp, User } from "lucide-react";

const NAV_ITEMS = [
  { path: "/collection", icon: Bookmark, label: "Collection" },
  { path: "/learn", icon: BookOpen, label: "Learn" },
  { path: "/route", icon: null, label: null, isCenter: true },
  { path: "/upgrade", icon: TrendingUp, label: "Upgrade" },
  { path: "/profile", icon: User, label: "Profile" },
];

export default function AppLayout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border px-4 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-ab flex items-center justify-center">
              <Mic className="w-3.5 h-3.5 text-background" />
            </div>
            <span className="font-syne font-700 text-sm tracking-tight">Side A / Side B</span>
          </Link>
        </div>
      </div>

      {/* Page content */}
      <main>{children}</main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-background/95 backdrop-blur-sm border-t border-border">
        <div className="max-w-2xl mx-auto flex items-center justify-around px-2 py-2">
          {NAV_ITEMS.map((item) => {
            if (item.isCenter) {
              return (
                <Link key={item.path} to="/route">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-ab flex items-center justify-center shadow-lg -mt-5">
                      <Mic className="w-5 h-5 text-background" />
                    </div>
                    <span className="text-xs text-muted-foreground font-inter mt-1">Route</span>
                  </div>
                </Link>
              );
            }
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <div className="flex flex-col items-center py-2 px-3">
                  <Icon
                    className={`w-5 h-5 transition-colors ${
                      isActive ? "text-side-a" : "text-muted-foreground"
                    }`}
                  />
                  <span
                    className={`text-xs font-inter mt-1 transition-colors ${
                      isActive ? "text-side-a" : "text-muted-foreground"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}