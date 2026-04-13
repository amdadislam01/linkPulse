"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Link2, 
  Settings, 
  Plus,
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";

const nav_items = [
  { icon: LayoutDashboard, label: "Home", href: "/dashboard" },
  { icon: Link2, label: "Links", href: "/dashboard/links" },
  { icon: Plus, label: "Create", href: "/dashboard", isCenter: true },
  { icon: TrendingUp, label: "Stats", href: "/dashboard/analytics" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-[100] px-4 pb-6 pt-2 h-24 bg-[#0d001a]/80 backdrop-blur-2xl border-t border-white/5">
      <div className="max-w-md mx-auto flex items-center justify-between relative h-full">
        {nav_items.map((item) => {
          const isActive = pathname === item.href;
          
          if (item.isCenter) {
            return (
              <Link 
                key={item.label}
                href={item.href}
                className="w-14 h-14 -mt-10 rounded-2xl bg-mauve-magic text-white flex items-center justify-center shadow-2xl shadow-purple-500/40 border-4 border-[#0d001a] relative z-20 group active:scale-95 transition-transform"
              >
                <item.icon size={28} strokeWidth={3} />
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center gap-1.5 px-3 relative z-10 transition-colors ${
                isActive ? "text-mauve-magic" : "text-white/40"
              }`}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
              {isActive && (
                <motion.div 
                  layoutId="mobile-nav-indicator"
                  className="absolute -top-2 w-1 h-1 rounded-full bg-mauve-magic"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
