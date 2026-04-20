"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check, LogOut, Menu, X } from "lucide-react";
import { useProfile } from "@/context/ProfileContext";
import { useSession } from "@/context/SessionContext";
import SyncBadge from "@/components/ui/SyncBadge";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  BarChart3,
  Bot,
} from "lucide-react";

const MOBILE_NAV_ITEMS = [
  { label: "Dashboard", href: "/adi-wealth-vault-4821/dashboard", icon: LayoutDashboard },
  { label: "Transactions", href: "/adi-wealth-vault-4821/transactions", icon: ArrowLeftRight },
  { label: "Investments", href: "/adi-wealth-vault-4821/investments", icon: TrendingUp },
  { label: "Reports", href: "/adi-wealth-vault-4821/reports", icon: BarChart3 },
  { label: "AI Chat", href: "/adi-wealth-vault-4821/ai-chat", icon: Bot },
];

export default function TopNav() {
  const { currentProfile, profiles, switchProfile } = useProfile();
  const { lock } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSync = async () => {
    try {
      setIsSyncing(true);
      const res = await fetch("/api/sheets/sync", { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sync failed");
      router.refresh();
    } catch (err: any) {
      console.error(err);
      alert("Sync failed: " + err.message);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const getPageTitle = () => {
    if (pathname.includes("dashboard")) return "Dashboard";
    if (pathname.includes("transactions")) return "Transactions";
    if (pathname.includes("investments")) return "Investments";
    if (pathname.includes("reports")) return "Reports";
    if (pathname.includes("ai-chat")) return "AI Assistant";
    return "Dashboard";
  };

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-white/5">
        <div className="flex items-center justify-between px-4 lg:px-8 h-16">
          {/* Left: Mobile menu + Page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/5 text-text-secondary"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">{getPageTitle()}</h2>
            </div>
          </div>

          {/* Right: Sync + Profile */}
          <div className="flex items-center gap-3">
            <SyncBadge 
              lastSynced={new Date().toISOString()} 
              isLoading={isSyncing} 
              onSync={handleSync} 
            />

            {/* Profile Switcher */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-white/5 transition-all"
              >
                <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${currentProfile.avatarColor} flex items-center justify-center text-xs font-bold text-white`}>
                  {currentProfile.initials}
                </div>
                <span className="hidden sm:block text-sm font-medium text-text-primary">
                  {currentProfile.name}
                </span>
                <ChevronDown className={`w-4 h-4 text-text-muted transition-transform ${profileOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                    className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-bg-secondary/95 backdrop-blur-xl border border-white/8 shadow-2xl shadow-black/40 overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-white/5">
                      <p className="text-xs text-text-muted uppercase tracking-wider font-medium">Switch Profile</p>
                    </div>
                    <div className="py-1">
                      {profiles.map((profile) => (
                        <button
                          key={profile.id}
                          onClick={() => {
                            switchProfile(profile.slug);
                            setProfileOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors"
                        >
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${profile.avatarColor} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                            {profile.initials}
                          </div>
                          <div className="flex-1 text-left">
                            <p className="text-sm font-medium text-text-primary">{profile.name}</p>
                            <p className="text-[10px] text-text-muted capitalize">{profile.slug === "family" ? "Shared" : "Personal"}</p>
                          </div>
                          {currentProfile.id === profile.id && (
                            <Check className="w-4 h-4 text-accent-emerald" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-white/5 py-1">
                      <button
                        onClick={() => { lock(); setProfileOpen(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-accent-rose"
                      >
                        <LogOut className="w-4 h-4" />
                        <span className="text-sm">Lock Vault</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-b border-white/5 bg-bg-secondary/80 backdrop-blur-xl overflow-hidden"
          >
            <nav className="px-4 py-3 space-y-1">
              {MOBILE_NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                      isActive ? "bg-white/8 text-text-primary" : "text-text-secondary hover:bg-white/4"
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
