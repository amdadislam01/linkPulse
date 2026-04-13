"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, LogOut, LayoutDashboard, Settings, ChevronDown, ShieldCheck } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { siteContent } from "@/lib/siteContent";

export default function Navbar() {
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/5 bg-[#0d001a]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-velvet to-mauve-magic flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform duration-500">
              <Activity className="text-white w-6 h-6" />
            </div>
            <span className="text-xl sm:text-2xl font-black text-white tracking-tighter group-hover:text-mauve-magic transition-colors lowercase">
              {siteContent.navbar.brand.main}
              <span className="text-mauve-magic capitalize">{siteContent.navbar.brand.accent}</span>
            </span>
          </Link>

          {session ? (
            <div className="flex items-center gap-4 sm:gap-6 relative" ref={dropdownRef}>
              <div className="hidden md:flex items-center gap-6 mr-2">
                <Link
                  href="/dashboard"
                  className="text-white/60 hover:text-white transition-all flex items-center gap-2 px-1 text-sm font-bold tracking-tight"
                >
                  <LayoutDashboard size={18} className="text-mauve-magic" />
                  {siteContent.navbar.links.dashboard}
                </Link>
              </div>

              <div className="h-4 w-px bg-white/10 hidden md:block" />

              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 sm:gap-3 bg-white/5 py-1.5 pl-1.5 pr-2 sm:pr-3 rounded-2xl border border-white/5 hover:border-white/20 transition-all cursor-pointer group outline-none"
              >
                <div className="w-8 h-8 rounded-xl bg-mauve-magic/20 flex items-center justify-center text-mauve-magic font-black text-xs">
                  {session.user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <span className="text-sm font-bold text-white/80 hidden sm:inline">{session.user?.name?.split(' ')[0]}</span>
                <ChevronDown
                  size={14}
                  className={`text-white/20 group-hover:text-white/50 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 top-[calc(100%+10px)] w-56 glass-card !p-2 shadow-2xl z-50 border-white/10"
                  >
                    <div className="px-4 py-3 border-b border-white/5 mb-2">
                      <p className="text-xs font-black text-white/20 uppercase tracking-widest mb-1">Signed in as</p>
                      <p className="text-sm font-bold text-white truncate">{session.user?.email}</p>
                    </div>

                    <div className="space-y-1">
                        {((session.user as { role?: string }).role === "admin") && (
                          <Link
                            href="/admin/dashboard"
                            onClick={() => setIsDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-3 rounded-xl text-mauve-magic hover:text-white hover:bg-mauve-magic/10 transition-all text-sm font-black group border border-mauve-magic/20"
                          >
                            <ShieldCheck size={18} className="group-hover:scale-110 transition-transform" />
                            Admin Panel
                          </Link>
                        )}

                      <Link
                        href="/dashboard"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm font-bold group"
                      >
                        <LayoutDashboard size={18} className="text-mauve-magic group-hover:scale-110 transition-transform" />
                        Dashboard
                      </Link>

                      <Link
                        href="/dashboard/settings"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all text-sm font-bold group"
                      >
                        <Settings size={18} className="text-mauve-magic group-hover:scale-110 transition-transform" />
                        Account Settings
                      </Link>

                      <button
                        onClick={() => {
                          setIsDropdownOpen(false);
                          signOut();
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all text-sm font-bold group"
                      >
                        <LogOut size={18} className="group-hover:scale-110 transition-transform" />
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex items-center gap-4 sm:gap-6">
              <Link href="/login" className="text-white/60 hover:text-white font-bold text-sm transition-colors">
                {siteContent.navbar.links.login}
              </Link>
              <Link href="/signup" className="btn-primary h-11 px-4 sm:px-6 text-sm">
                {siteContent.navbar.links.signup}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}


