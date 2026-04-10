"use client";

import { useState } from "react";
import { Copy, Trash2, ExternalLink, Calendar, BarChart2, QrCode, Check, MoreVertical } from "lucide-react";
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
      className="glass-card group relative hover:border-mauve-magic/30"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-velvet/20 to-mauve-magic/20 items-center justify-center text-mauve-magic border border-white/5 group-hover:scale-110 transition-transform duration-500">
            <ExternalLink size={20} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-xl font-black text-white tracking-tight group-hover:text-mauve-magic transition-colors">
                {link.shortCode}
              </h3>
              <button 
                onClick={() => setShowQR(!showQR)}
                className={`p-1.5 rounded-lg transition-all duration-300 ${
                  showQR ? "bg-mauve-magic text-white" : "hover:bg-white/10 text-white/40 hover:text-mauve-magic"
                }`}
              >
                <QrCode size={16} />
              </button>
            </div>
            
            <p className="text-white/30 text-xs font-medium truncate mb-4 max-w-md">
              {link.originalUrl}
            </p>
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/5 py-1 px-2.5 rounded-full border border-white/5">
                <Calendar size={12} className="text-white/40" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-white/60">
                  {new Date(link.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </div>
              
              <div className="flex items-center gap-1.5 bg-mauve-magic/10 py-1 px-2.5 rounded-full border border-mauve-magic/10">
                <BarChart2 size={12} className="text-mauve-magic" />
                <span className="text-[10px] uppercase font-bold tracking-wider text-mauve-magic">
                  {link.clicks.toLocaleString()} Clicks
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end sm:self-center">
          <button
            onClick={copyToClipboard}
            className={`h-11 flex items-center gap-2 px-5 rounded-xl text-sm font-bold transition-all duration-300 relative overflow-hidden ${
              copied 
                ? "bg-green-500 text-white shadow-lg shadow-green-500/20" 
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
                  <Check size={18} />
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
                  <Copy size={18} />
                  <span>Copy Link</span>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          
          <button
            onClick={() => onDelete(link._id)}
            className="w-11 h-11 flex items-center justify-center rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all duration-300 border border-red-500/10 hover:shadow-lg hover:shadow-red-500/20"
          >
            <Trash2 size={20} strokeWidth={2.5} />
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

