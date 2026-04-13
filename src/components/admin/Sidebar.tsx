"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  Link2, 
  CreditCard, 
  History,
  ShieldCheck,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/admin/dashboard" },
  { icon: Users, label: "Users", href: "/admin/users" },
  { icon: Link2, label: "Links", href: "/admin/links" },
  { icon: CreditCard, label: "Plans", href: "/admin/plans" },
  { icon: History, label: "Audit Logs", href: "/admin/logs" },
];

interface SidebarProps {
  className?: string;
  onItemClick?: () => void;
  isMobile?: boolean;
}

export default function Sidebar({ className = "", onItemClick, isMobile = false }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={`w-64 flex flex-col border-r border-white/5 bg-[#0d001a]/40 backdrop-blur-xl transition-all duration-300 ${className} ${isMobile ? 'w-full h-full' : ''}`}>
      <div className="p-6">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-indigo-velvet to-mauve-magic rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-500" />
            <div className="relative w-9 h-9 rounded-xl bg-[#0d001a] flex items-center justify-center border border-white/10">
              <ShieldCheck className="text-mauve-magic" size={20} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] leading-none mb-1">LinkPulse</span>
            <span className="text-xs font-black text-white uppercase tracking-widest">Admin Panel</span>
          </div>
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onItemClick}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden ${
                  isActive 
                    ? "text-white" 
                    : "text-white/40 hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-bg"
                    className="absolute inset-0 bg-gradient-to-r from-mauve-magic/10 to-transparent z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className={`relative z-10 p-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-mauve-magic text-white shadow-lg shadow-purple-500/20 scale-110" 
                    : "bg-white/5 text-white/40 group-hover:text-white group-hover:scale-110"
                }`}>
                  <item.icon size={18} />
                </div>
                <span className={`relative z-10 text-sm font-bold tracking-tight transition-all duration-300 ${
                  isActive ? "translate-x-1" : "group-hover:translate-x-1"
                }`}>{item.label}</span>
                
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="ml-auto w-1 h-4 rounded-full bg-mauve-magic shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-6">
        <div className="relative group cursor-pointer">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-mauve-magic to-indigo-velvet rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
          <div className="relative glass-card !p-4 border-white/5 bg-white/[0.02]">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">System Status</p>
              <Zap size={10} className="text-green-500" />
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-ping absolute inset-0" />
                <div className="w-2 h-2 rounded-full bg-green-500 relative" />
              </div>
              <span className="text-xs font-bold text-white/80">Operational</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
