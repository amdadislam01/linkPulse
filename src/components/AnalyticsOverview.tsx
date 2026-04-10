"use client";

import { motion } from "framer-motion";
import { Link2, MousePointer2, TrendingUp, Zap } from "lucide-react";

interface AnalyticsProps {
  stats: {
    totalLinks: number;
    totalClicks: number;
    mostClicked: string | null;
  };
}

export default function AnalyticsOverview({ stats }: AnalyticsProps) {
  const items = [
    {
      label: "Total Links",
      value: stats.totalLinks,
      icon: Link2,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      glow: "group-hover:shadow-blue-500/20",
    },
    {
      label: "Total Clicks",
      value: stats.totalClicks,
      icon: MousePointer2,
      color: "text-mauve-magic",
      bg: "bg-mauve-magic/10",
      glow: "group-hover:shadow-purple-500/20",
    },
    {
      label: "Avg. Clicks",
      value: stats.totalLinks > 0 ? (stats.totalClicks / stats.totalLinks).toFixed(1) : 0,
      icon: TrendingUp,
      color: "text-green-400",
      bg: "bg-green-400/10",
      glow: "group-hover:shadow-green-500/20",
    },
    {
      label: "Top Link",
      value: stats.mostClicked || "N/A",
      icon: Zap,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      glow: "group-hover:shadow-yellow-500/20",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className={`group glass-card relative overflow-hidden p-6 hover:border-white/20 ${item.glow}`}
        >
          {/* subtle corner glow on hover */}
          <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${item.bg}`} />
          
          <div className="relative flex flex-col gap-4">

            <div className={`w-12 h-12 ${item.bg} rounded-2xl flex items-center justify-center border border-white/5 transition-transform duration-500 group-hover:rotate-12`}>
              <item.icon className={item.color} size={24} />
            </div>
            
            <div>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mb-1">
                {item.label}
              </p>
              <h4 className="text-2xl font-black text-white tracking-tight">
                {typeof item.value === "number" ? (
                   <motion.span
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                   >
                     {item.value.toLocaleString()}
                   </motion.span>
                ) : (
                  item.value
                )}
              </h4>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

