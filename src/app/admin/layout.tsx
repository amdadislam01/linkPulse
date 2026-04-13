"use client";

import Sidebar from "@/components/admin/Sidebar";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0d001a] pt-6">
      {/* mobile admin head / toggle */}
      <div className="lg:hidden fixed top-20 left-0 w-full z-40 px-4 py-3 bg-[#0d001a]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-mauve-magic/20 flex items-center justify-center border border-mauve-magic/30">
            <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Admin</span>
          </div>
          <span className="text-xs font-bold text-white/60 tracking-tight">Management Pulse</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-xl bg-white/5 text-white/60 hover:text-white transition-all"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className="flex h-[calc(100vh-80px)] overflow-hidden">
        {/* desktop sidebar */}
        <Sidebar className="hidden lg:flex" />

        {/* mobile sidebar drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[45] lg:hidden"
                style={{ top: '80px' }}
              />
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed left-0 w-72 h-[calc(100vh-80px)] bg-[#0d001a] z-[50] lg:hidden border-r border-white/5"
                style={{ top: '80px' }}
              >
                <Sidebar onItemClick={() => setIsSidebarOpen(false)} isMobile />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <main className="flex-1 overflow-y-auto p-4 sm:p-8 mt-14 lg:mt-0">
          <div className="max-w-7xl mx-auto pb-20">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
