"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Plus, Search, Loader2, Link as LinkIcon, Sparkles, Filter, LayoutGrid, List as ListIcon, Activity } from "lucide-react";
import Navbar from "@/components/Navbar";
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
    <div className="min-h-screen pb-20 relative overflow-hidden">
      {/* glowy background accents */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-mauve-magic/10 blur-[120px] rounded-full animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-velvet/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "-5s" }} />
      </div>

      <Navbar />
      
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-4 tracking-tighter"
            >
              <span className="text-gradient">Dashboard</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/40 text-lg font-medium"
            >
              Hey <span className="text-white">{session?.user?.name?.split(' ')[0] || "there"}</span>, your links are performing well.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5 backdrop-blur-xl"
          >
            <button className="p-2 rounded-xl bg-mauve-magic text-white shadow-lg shadow-mauve-magic/20">
              <LayoutGrid size={20} />
            </button>
            <button className="p-2 rounded-xl text-white/40 hover:text-white transition-colors">
              <ListIcon size={20} />
            </button>
          </motion.div>
        </header>

        <AnalyticsOverview stats={stats} />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* create link panel */}
          <motion.aside 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-32 space-y-8">
              <div className="glass-card relative overflow-hidden group">
                {/* top corner glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-mauve-magic/5 blur-3xl -mr-16 -mt-16 group-hover:bg-mauve-magic/10 transition-colors duration-500" />
                
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-mauve-magic/20 flex items-center justify-center text-mauve-magic border border-mauve-magic/20">
                    <Plus size={20} strokeWidth={3} />
                  </div>
                  <h2 className="text-2xl font-black text-white tracking-tight">Shorten a Link</h2>
                </div>

                <form onSubmit={handleShorten} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-white/40 ml-1">Destination URL</label>
                    <div className="relative group/input">
                      <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within/input:text-mauve-magic transition-colors" size={18} />
                      <input
                        type="url"
                        required
                        className="input-field w-full !pl-12"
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
                        className="input-field w-full !pl-12"
                        placeholder="my-cool-link"
                        value={customAlias}
                        onChange={(e) => setCustomAlias(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={shortening}
                    className="btn-primary w-full h-14 text-lg"
                  >
                    {shortening ? (
                      <Loader2 className="animate-spin" size={24} />
                    ) : (
                      <span className="flex items-center gap-2">Shorten It <Sparkles size={20} /></span>
                    )}
                  </button>
                </form>
              </div>
              
              <div className="p-8 rounded-3xl bg-gradient-to-br from-indigo-velvet to-mauve-magic text-white relative overflow-hidden group shadow-2xl shadow-indigo-500/20">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:scale-125 transition-transform duration-700">
                  <Activity size={80} />
                </div>
                <h3 className="text-xl font-black mb-2 relative z-10">Go Premium</h3>
                <p className="text-white/80 text-sm relative z-10 leading-relaxed">
                  Get deeper insights, custom domains, and branded links with LinkPulse Pro.
                </p>
                <button 
                  onClick={() => router.push("/pricing")}
                  className="mt-6 px-6 py-2.5 bg-white text-indigo-velvet font-bold rounded-xl text-sm hover:bg-white/90 transition-colors relative z-10"
                >
                  See Pricing
                </button>
              </div>
            </div>
          </motion.aside>

          {/* list of your shorten links */}
          <div className="lg:col-span-8 space-y-8">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative flex-1 w-full sm:w-auto">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30" size={20} />
                <input
                  type="text"
                  placeholder="Find a link..."
                  className="w-full h-14 bg-white/5 border border-white/5 focus:border-white/20 focus:bg-white/10 rounded-2xl pl-14 pr-6 text-white text-lg placeholder-white/20 transition-all outline-none backdrop-blur-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <button className="h-14 px-6 rounded-2xl bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2 font-bold backdrop-blur-xl w-full sm:w-auto justify-center">
                <Filter size={20} />
                <span>Sort</span>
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
                    className="flex flex-col items-center justify-center py-32 glass-card border-dashed border-white/10 text-center"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-white/20 mb-6">
                      <LinkIcon size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-white/60 mb-2">You haven't created any links yet</h3>
                    <p className="text-white/30 max-w-xs mx-auto">
                      Start shortening your URLS and track their performance in real-time.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

