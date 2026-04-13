"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Link2, 
  Settings, 
  Zap,
  TrendingUp,
  CreditCard,
  ChevronRight
} from "lucide-react";
import { motion } from "framer-motion";
import { siteContent } from "@/lib/siteContent";

const dashboard_links = siteContent.dashboard.sidebar.links;
const sidebarIconMap = {
  Overview: LayoutDashboard,
  "My Links": Link2,
  Analytics: TrendingUp,
  Billing: CreditCard,
  Settings: Settings,
};

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 hidden lg:flex flex-col border-r border-white/5 bg-[#0d001a]/40 backdrop-blur-3xl sticky top-20 h-[calc(100vh-80px)] z-50">
      <div className="flex-1 p-6 space-y-8 overflow-y-auto custom-scrollbar">

        {/* Navigation links */}
        <nav className="space-y-1">
          <p className="px-4 text-[10px] font-black text-white/20 uppercase tracking-widest mb-4">{siteContent.dashboard.sidebar.menuLabel}</p>
          {dashboard_links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                  isActive 
                    ? "bg-mauve-magic/10 text-white shadow-lg shadow-purple-500/10" 
                    : "text-white/40 hover:text-white hover:bg-white/5"
                }`}
              >
                <div className={`p-2 rounded-xl transition-colors ${
                  isActive ? "bg-mauve-magic text-white" : "bg-white/5 text-white/40 group-hover:text-white"
                }`}>
                  {(() => {
                    const Icon = sidebarIconMap[link.label as keyof typeof sidebarIconMap] || LayoutDashboard;
                    return <Icon size={18} />;
                  })()}
                </div>
                <span className="text-sm font-bold tracking-tight">{link.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-nav-indicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-mauve-magic"
                  />
                )}
              </Link>
            );
          })}
        </nav>

      </div>
    </aside>
  );
}
