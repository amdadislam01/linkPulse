"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Plus, Search, Loader2, Link as LinkIcon, Sparkles, Filter, LayoutGrid, List as ListIcon, Activity, ChevronRight, ShieldCheck } from "lucide-react";
import LinkCard from "@/components/LinkCard";
import AnalyticsOverview from "@/components/AnalyticsOverview";
import Swal from "sweetalert2";

interface LinkItem {
  _id: string;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  createdAt: string;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [shortening, setShortening] = useState(false);
  const [originalUrl, setOriginalUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchLinks();
    }
  }, [status, router]);

  const fetchLinks = async () => {
    try {
      const res = await fetch("/api/links");
      const data = await res.json();
      setLinks(data);
    } catch (error) {
      toast.error("Failed to fetch links");
    } finally {
      setLoading(false);
    }
  };

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!originalUrl) return;

    setShortening(true);
    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ originalUrl, customAlias }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Link shortened successfully!");
        setOriginalUrl("");
        setCustomAlias("");
        fetchLinks();
      } else if (res.status === 403) {
        Swal.fire({
          title: "Limit Reached!",
          text: "You've used all 5 of your free pulses. Ready to go unlimited?",
          icon: "info",
          showCancelButton: true,
          confirmButtonText: "Upgrade to Pro",
          cancelButtonText: "Maybe Later",
          background: "#0d001a",
          color: "#fff",
          confirmButtonColor: "#C77DFF",
          cancelButtonColor: "rgba(255,255,255,0.05)",
          customClass: {
            popup: "glass-card border border-white/10 backdrop-blur-3xl",
            confirmButton: "btn-primary !px-8 !py-3 !rounded-xl",
            cancelButton: "px-8 py-3 rounded-xl text-white/40 hover:bg-white/5 transition-all"
          }
        }).then((result) => {
          if (result.isConfirmed) {
            router.push("/pricing");
          }
        });
      } else {
        toast.error(data.message || "Failed to shorten link");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setShortening(false);
    }
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete link?",
      text: "You won't be able to undo this pulse.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#C77DFF",
      cancelButtonColor: "rgba(255,255,255,0.05)",
      confirmButtonText: "Yes, delete it",
      background: "#0d001a",
      color: "#fff",
      customClass: {
        popup: "glass-card border border-white/10 backdrop-blur-3xl",
        confirmButton: "btn-primary !px-8 !py-3 !rounded-xl",
        cancelButton: "px-8 py-3 rounded-xl text-white/40 hover:bg-white/5 transition-all"
      }
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`/api/links/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success("Link deleted");
        setLinks(links.filter((link: any) => link._id !== id));
      } else {
        toast.error("Failed to delete link");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  const filteredLinks = links.filter((link: any) =>
    link.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.originalUrl.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalLinks: links.length,
    totalClicks: links.reduce((acc: number, link: any) => acc + link.clicks, 0),
    mostClicked: links.sort((a: any, b: any) => b.clicks - a.clicks)[0]?.shortCode || null,
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0d001a]">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-mauve-magic/20 border-t-mauve-magic animate-spin" />
          <Activity className="absolute inset-0 m-auto text-mauve-magic animate-pulse" size={24} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-3 py-1 rounded-full bg-mauve-magic/10 border border-mauve-magic/20 flex items-center gap-2">
              <Sparkles size={14} className="text-mauve-magic" />
              <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Personal Workspace</span>
            </div>
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-black text-white tracking-tighter lowercase mb-2"
          >
            Link<span className="text-mauve-magic capitalize">Pulses</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/40 font-bold tracking-tight"
          >
            Welcome back, <span className="text-white">{session?.user?.name?.split(' ')[0] || "there"}</span>. Your link network is stable.
          </motion.p>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5 backdrop-blur-xl"
        >
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-mauve-magic text-white shadow-lg shadow-mauve-magic/20 text-xs font-black uppercase tracking-widest">
            <LayoutGrid size={16} />
            Grid
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all text-xs font-black uppercase tracking-widest">
            <ListIcon size={16} />
            List
          </button>
        </motion.div>
      </header>

      <AnalyticsOverview stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* create link panel */}
        <motion.aside 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-4"
        >
          <div className="sticky top-10 space-y-8">
            <div className="glass-card relative overflow-hidden group border-mauve-magic/20 bg-mauve-magic/[0.02]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-mauve-magic/5 blur-3xl -mr-16 -mt-16" />
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-mauve-magic/20 flex items-center justify-center text-mauve-magic border border-mauve-magic/20">
                  <Plus size={20} strokeWidth={3} />
                </div>
                <h2 className="text-xl font-black text-white tracking-tight">Create Pulse</h2>
              </div>

              <form onSubmit={handleShorten} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Destination URL</label>
                  <div className="relative group/input">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                    <input
                      type="url"
                      required
                      className="input-field w-full !pl-12 !h-12 !text-sm"
                      placeholder="https://example.com/very-long-link"
                      value={originalUrl}
                      onChange={(e) => setOriginalUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Custom Alias (Optional)</label>
                  <div className="relative group/input">
                    <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                    <input
                      type="text"
                      className="input-field w-full !pl-12 !h-12 !text-sm"
                      placeholder="my-cool-link"
                      value={customAlias}
                      onChange={(e) => setCustomAlias(e.target.value)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={shortening}
                  className="btn-primary w-full h-12 text-sm uppercase font-black tracking-widest group"
                >
                  {shortening ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <span className="flex items-center justify-center gap-2">Shorten <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" /></span>
                  )}
                </button>
              </form>
            </div>
            
            <div className="glass-card !p-6 border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500 border border-green-500/20">
                  <Activity size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-white/20 uppercase tracking-widest">Security Scan</p>
                  <p className="text-sm font-bold text-white">All Links Secure</p>
                </div>
              </div>
              <ShieldCheck className="text-green-500/40" size={20} />
            </div>
          </div>
        </motion.aside>

        {/* list of your shorten links */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative flex-1 w-full sm:w-auto overflow-hidden rounded-2xl">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 relative z-10" size={20} />
              <input
                type="text"
                placeholder="Find a pulse..."
                className="w-full h-14 bg-transparent border border-white/5 focus:border-white/20 px-14 text-white text-lg placeholder-white/20 transition-all outline-none relative z-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <button className="h-14 px-6 rounded-2xl bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2 font-black uppercase text-xs tracking-widest backdrop-blur-xl w-full sm:w-auto justify-center">
              <Filter size={18} />
              Filter
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredLinks.length > 0 ? (
                filteredLinks.map((link: any, index: number) => (
                  <LinkCard key={link._id} link={link} onDelete={handleDelete} />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-24 glass-card border-dashed border-white/10 text-center"
                >
                  <div className="w-16 h-16 rounded-3xl bg-white/5 flex items-center justify-center text-white/20 mb-6">
                    <LinkIcon size={32} />
                  </div>
                  <h3 className="text-xl font-black text-white/60 mb-2">No pulses found</h3>
                  <p className="text-white/20 text-sm max-w-xs mx-auto font-bold">
                    Start shortening your URLS and track their performance in real-time.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

