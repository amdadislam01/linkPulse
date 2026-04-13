"use client";

import { useState } from "react";
import { Copy, Trash2, ExternalLink, Calendar, BarChart2, QrCode, Check, MoreVertical, Zap } from "lucide-react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";

interface LinkCardProps {
  link: {
    _id: string;
    originalUrl: string;
    shortCode: string;
    clicks: number;
    createdAt: string;
  };
  onDelete: (id: string) => void;
}

export default function LinkCard({ link, onDelete }: LinkCardProps) {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);
  
  // Safe way to handle window.location
  const shortUrl = typeof window !== 'undefined' 
    ? `${window.location.origin}/${link.shortCode}`
    : `/${link.shortCode}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card group relative hover:border-mauve-magic/30 !p-5 transition-all duration-500"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-5 flex-1 min-w-0">
          <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-velvet/20 to-mauve-magic/20 items-center justify-center text-mauve-magic border border-white/5 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-purple-500/5">
            <Zap size={20} className="fill-mauve-magic/20" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1.5">
              <h3 className="text-xl font-black text-white tracking-tight group-hover:text-mauve-magic transition-colors leading-none">
                {link.shortCode}
              </h3>
              <div className="px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20">
                <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Active</span>
              </div>
              <button 
                onClick={() => setShowQR(!showQR)}
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  showQR ? "bg-mauve-magic text-white shadow-lg shadow-purple-500/20" : "hover:bg-white/10 text-white/40 hover:text-mauve-magic"
                }`}
              >
                <QrCode size={16} />
              </button>
            </div>
            
            <p className="text-white/30 text-xs font-bold truncate mb-4 max-w-md flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-white/10" />
              {link.originalUrl}
            </p>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-white/[0.03] py-1.5 px-3 rounded-xl border border-white/5">
                <Calendar size={12} className="text-white/20" />
                <span className="text-[10px] uppercase font-black tracking-wider text-white/40">
                  {new Date(link.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              
              <div className="flex items-center gap-2 bg-mauve-magic/[0.08] py-1.5 px-3 rounded-xl border border-mauve-magic/10">
                <BarChart2 size={12} className="text-mauve-magic/60" />
                <span className="text-[10px] uppercase font-black tracking-widest text-mauve-magic">
                  {link.clicks.toLocaleString()} Clicks
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end lg:self-center">
          <button
            onClick={copyToClipboard}
            className={`h-11 flex items-center gap-2 px-6 rounded-2xl text-xs font-black uppercase tracking-widest transition-all duration-500 relative overflow-hidden ${
              copied 
                ? "bg-green-500 text-white shadow-xl shadow-green-500/20" 
                : "bg-white/5 text-white/80 hover:bg-white/10 border border-white/5 hover:border-white/20"
            }`}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="check"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Check size={16} strokeWidth={3} />
                  <span>Copied</span>
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Copy size={16} />
                  <span>Copy</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          
          <button
            onClick={() => onDelete(link._id)}
            className="w-11 h-11 flex items-center justify-center rounded-2xl bg-red-500/5 text-red-500/40 hover:bg-red-500 hover:text-white transition-all duration-500 border border-red-500/10 hover:shadow-xl hover:shadow-red-500/20 group/delete"
          >
            <Trash2 size={18} strokeWidth={2.5} className="group-hover/delete:scale-110 transition-transform" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showQR && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
              <div className="p-3 bg-white rounded-3xl shadow-2xl shadow-purple-500/30">
                <QRCodeSVG value={shortUrl} size={160} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Scan to visit your Pulse link
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

