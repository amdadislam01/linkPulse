"use client";

import { useEffect, useState } from "react";
import { 
  Search, 
  Trash2, 
  ExternalLink, 
  MousePointer2,
  Loader2,
  Calendar,
  Link as LinkIcon
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminLinksPage() {
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLinks = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/links?page=${page}&search=${search}`);
      if (!res.ok) throw new Error("Failed to fetch links");
      const data = await res.json();
      setLinks(data.links);
      setTotalPages(data.pagination.pages);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, [page, search]);

  const handleDelete = async (id: string, code: string) => {
    if (!confirm(`Are you sure you want to delete link ${code}?`)) return;

    try {
      const res = await fetch(`/api/admin/links?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete link");
      fetchLinks();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white tracking-tighter lowercase">
            Global<span className="text-mauve-magic capitalize">Links</span>
          </h1>
          <p className="text-white/40 text-sm font-bold tracking-tight">Monitor and manage all shortened URLs</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-mauve-magic transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search links..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/5 border border-white/5 rounded-2xl py-3 pl-12 pr-6 text-sm font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-mauve-magic/50 transition-all w-64 lg:w-80"
            />
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-6 py-4 text-[10px] font-black text-white/40 uppercase tracking-widest">Shorten Link</th>
                <th className="px-6 py-4 text-[10px] font-black text-white/40 uppercase tracking-widest">Original URL</th>
                <th className="px-6 py-4 text-[10px] font-black text-white/40 uppercase tracking-widest">Owner</th>
                <th className="px-6 py-4 text-[10px] font-black text-white/40 uppercase tracking-widest">Clicks</th>
                <th className="px-6 py-4 text-[10px] font-black text-white/40 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <Loader2 className="text-mauve-magic animate-spin mx-auto" size={32} />
                  </td>
                </tr>
              ) : links.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center text-white/20 font-bold">No links found</td>
                </tr>
              ) : (
                links.map((link) => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    key={link._id} 
                    className="hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-white">{link.shortCode}</span>
                        <a 
                          href={`/${link.shortCode}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-white/20 hover:text-mauve-magic transition-colors"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs text-white/40 font-bold tracking-tight truncate max-w-[200px]" title={link.originalUrl}>
                        {link.originalUrl}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-xs font-black text-white">{link.userId?.name || "Deleted User"}</p>
                        <p className="text-[10px] text-white/20 font-bold uppercase">{link.userId?.email || "N/A"}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <MousePointer2 size={14} className="text-mauve-magic" />
                        <span className="text-sm font-black text-white">{link.clicks || 0}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => handleDelete(link._id, link.shortCode)}
                        className="p-2 rounded-lg bg-red-500/5 text-red-500/40 hover:text-red-500 hover:bg-red-500/10 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination similar to users table */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs font-bold text-white/20 lowercase tracking-tight">
              Page {page} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              <button 
                disabled={page === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-white/40 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Previous
              </button>
              <button 
                disabled={page === totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs font-bold text-white/40 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
