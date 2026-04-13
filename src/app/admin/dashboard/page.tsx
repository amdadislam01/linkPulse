"use client";

import { useEffect, useState } from "react";
import AnalyticsOverview from "@/components/AnalyticsOverview";
import { 
  Users, 
  Link2, 
  TrendingUp,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  Globe,
  Zap
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/admin/stats");
        if (!res.ok) throw new Error("Failed to fetch stats");
        const data = await res.json();
        setStats(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-mauve-magic blur-2xl opacity-20 animate-pulse" />
          <Loader2 className="text-mauve-magic animate-spin relative" size={48} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card !border-red-500/20 bg-red-500/5 p-12 flex flex-col items-center gap-6 text-center max-w-lg mx-auto mt-20">
        <div className="w-20 h-20 rounded-3xl bg-red-500/10 flex items-center justify-center border border-red-500/20">
          <AlertCircle className="text-red-500" size={40} />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-black text-white">Analysis Failed</h3>
          <p className="text-red-200/60 font-medium">{error}</p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="btn-primary bg-red-500 hover:bg-red-600 border-red-400/20"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-3 py-1 rounded-full bg-mauve-magic/10 border border-mauve-magic/20 flex items-center gap-2">
              <Activity size={14} className="text-mauve-magic" />
              <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Global Pulse</span>
            </div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl font-black text-white tracking-tighter lowercase mb-3"
          >
            System<span className="text-mauve-magic capitalize">Pulse</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 font-bold tracking-tight text-lg"
          >
            Real-time infrastructure health and user growth metrics.
          </motion.p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="glass-card !py-2 !px-4 border-green-500/20 bg-green-500/5 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            <span className="text-xs font-black text-green-500 uppercase tracking-widest">Network Live</span>
          </div>
        </div>
      </header>

      <AnalyticsOverview 
        stats={{
          totalLinks: stats.totalLinks,
          totalClicks: stats.totalClicks,
          mostClicked: `${stats.recentSignups} users joined recently`,
        }} 
      />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between h-[320px] border-white/5 bg-white/[0.02]"
        >
          <div className="absolute top-0 right-0 p-8 text-mauve-magic/5 translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
            <TrendingUp size={240} />
          </div>
          
          <div className="relative">
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-mauve-magic/20 flex items-center justify-center text-mauve-magic border border-mauve-magic/30">
                <TrendingUp size={24} />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500">
                <ArrowUpRight size={14} />
                <span className="text-xs font-black">24% Increase</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-white mb-2">Growth Analytics</h3>
            <p className="text-white/40 font-bold text-sm">Monthly user acquisition trends.</p>
          </div>

          <div className="relative grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Recent Signups</p>
              <p className="text-3xl font-black text-white">{stats.recentSignups}</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-2">Avg Conversion</p>
              <p className="text-3xl font-black text-white">4.2%</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between h-[320px] border-white/5 bg-white/[0.02]"
        >
          <div className="absolute top-0 right-0 p-8 text-blue-400/5 translate-x-1/4 -translate-y-1/4 group-hover:rotate-12 transition-transform duration-700">
            <Globe size={240} />
          </div>
          
          <div className="relative">
            <div className="flex items-center justify-between mb-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-400/20 flex items-center justify-center text-blue-400 border border-blue-400/30">
                <Zap size={24} />
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white/40">
                <span className="text-[10px] font-black uppercase tracking-widest">Optimized</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-black text-white mb-2">Infrastructure</h3>
            <p className="text-white/40 font-bold text-sm">Global CDN and database performance.</p>
          </div>

          <div className="relative space-y-4">
            {[
              { label: "API Uptime", value: "99.99%", status: "bg-green-500" },
              { label: "Database Latency", value: "14ms", status: "bg-green-500" },
              { label: "Traffic Load", value: "Normal", status: "bg-green-500" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${item.status}`} />
                  <span className="text-sm font-bold text-white/60">{item.label}</span>
                </div>
                <span className="text-sm font-black text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
