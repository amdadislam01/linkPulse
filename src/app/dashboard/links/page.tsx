"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Search, Loader2, Link as LinkIcon, Filter, Activity, Plus, ChevronRight } from "lucide-react";
import LinkCard from "@/components/LinkCard";
import Swal from "sweetalert2";

interface LinkItem {
  _id: string;
  originalUrl: string;
  shortCode: string;
  clicks: number;
  createdAt: string;
}

export default function LinksPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [loading, setLoading] = useState(true);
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

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: "Delete pulse?",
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
        toast.success("Pulse deleted");
        setLinks(links.filter((link: any) => link._id !== id));
      } else {
        toast.error("Failed to delete pulse");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  const filteredLinks = links.filter((link: any) =>
    link.shortCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    link.originalUrl.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-4 border-mauve-magic/20 border-t-mauve-magic animate-spin" />
          <Activity className="absolute inset-0 m-auto text-mauve-magic animate-pulse" size={18} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="px-3 py-1 rounded-full bg-mauve-magic/10 border border-mauve-magic/20 flex items-center gap-2">
              <LinkIcon size={14} className="text-mauve-magic" />
              <span className="text-[10px] font-black text-mauve-magic uppercase tracking-widest">Pulse Management</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tighter lowercase mb-2">
            My<span className="text-mauve-magic capitalize">Links</span>
          </h1>
          <p className="text-white/40 font-bold tracking-tight">
            Manage and track all your shortened pulses.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="relative flex-1 w-full sm:w-auto overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-xl" />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30 relative z-10" size={20} />
            <input
              type="text"
              placeholder="Filter your links..."
              className="w-full h-14 bg-transparent border border-white/5 focus:border-white/20 px-14 text-white text-lg placeholder-white/20 transition-all outline-none relative z-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <button className="h-14 px-6 rounded-2xl bg-white/5 border border-white/5 text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2 font-black uppercase text-xs tracking-widest backdrop-blur-xl w-full sm:w-auto justify-center">
            <Filter size={18} />
            Sort
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredLinks.length > 0 ? (
              filteredLinks.map((link: any) => (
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
                  Try a different search query or create a new pulse.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
