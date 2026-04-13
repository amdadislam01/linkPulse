"use client";

import { motion } from "framer-motion";
import { TrendingUp, BarChart, Activity, Zap, MousePointer2, PieChart } from "lucide-react";
import { siteContent } from "@/lib/siteContent";

export default function AnalyticsPage() {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-3 py-1 rounded-full bg-mauve-magic/10 border border-mauve-magic/20 flex items-center gap-2">
              <TrendingUp size={14} className="text-mauve-magic" />
              <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Real-time Insights</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter lowercase mb-2">
            {siteContent.dashboard.analytics.title}
          </h1>
          <p className="text-white/40 font-bold tracking-tight">
            {siteContent.dashboard.analytics.subtitle}
          </p>
        </div>
      </header>

      <div className="py-24 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative mb-10"
        >
          <div className="w-32 h-32 rounded-[2rem] bg-mauve-magic/10 border border-mauve-magic/20 flex items-center justify-center text-mauve-magic relative z-10">
            <BarChart size={48} strokeWidth={2.5} />
          </div>
          <div className="absolute inset-0 bg-mauve-magic/20 blur-[60px] rounded-full animate-pulse" />
        </motion.div>

        <h2 className="text-3xl font-black text-white mb-4">{siteContent.dashboard.analytics.comingTitle}</h2>
        <p className="text-white/30 max-w-sm font-bold leading-relaxed mb-10">
          {siteContent.dashboard.analytics.comingText}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-3xl">
          {siteContent.dashboard.analytics.gridFeatures.map((feature, i) => {
            const Icon = [Activity, Zap, MousePointer2, PieChart][i];
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card flex flex-col items-center gap-3 !p-6"
              >
                <Icon className="text-white/20" size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{feature.label}</span>
              </motion.div>
            );
          })}
        </div>

        <button className="mt-16 btn-primary px-8 h-14 uppercase font-black tracking-widest">
          {siteContent.dashboard.analytics.ctaButton}
        </button>
      </div>
    </div>
  );
}
