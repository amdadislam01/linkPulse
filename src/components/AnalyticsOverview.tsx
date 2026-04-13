"use client";

import { motion } from "framer-motion";
import { Link2, MousePointer2, TrendingUp, Zap, BarChart } from "lucide-react";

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
      border: "border-blue-500/20",
      glow: "shadow-blue-500/10",
    },
    {
      label: "Total Clicks",
      value: stats.totalClicks,
      icon: MousePointer2,
      color: "text-mauve-magic",
      bg: "bg-mauve-magic/10",
      border: "border-purple-500/20",
      glow: "shadow-purple-500/10",
    },
    {
      label: "Avg. Clicks",
      value: stats.totalLinks > 0 ? (stats.totalClicks / stats.totalLinks).toFixed(1) : 0,
      icon: BarChart,
      color: "text-green-400",
      bg: "bg-green-400/10",
      border: "border-green-500/20",
      glow: "shadow-green-500/10",
    },
    {
      label: "Top Pulse",
      value: stats.mostClicked || "N/A",
      icon: TrendingUp,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      border: "border-yellow-500/20",
      glow: "shadow-yellow-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`group glass-card relative overflow-hidden p-8 hover:border-white/20 transition-all duration-500 border ${item.border} ${item.glow}`}
        >
          {/* subtle corner glow on hover */}
          <div className={`absolute -right-6 -top-6 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 ${item.bg}`} />
          
          <div className="relative flex flex-col gap-6">
            <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center border ${item.border} transition-all duration-500 group-hover:scale-110 group-hover:-rotate-12 group-hover:shadow-lg`}>
              <item.icon className={item.color} size={28} />
            </div>
            
            <div className="space-y-1">
              <p className="text-white/20 text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                {item.label}
              </p>
              <h4 className="text-3xl font-black text-white tracking-tighter">
                {typeof item.value === "number" ? (
                   <motion.span
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                   >
                     {item.value.toLocaleString()}
                   </motion.span>
                ) : (
                  <span className="text-lg truncate block max-w-full text-mauve-magic">{item.value}</span>
                )}
              </h4>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

