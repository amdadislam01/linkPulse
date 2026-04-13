"use client";

import { useEffect, useState } from "react";
import { 
  History, 
  Loader2, 
  User, 
  Activity,
  Calendar,
  ShieldAlert
} from "lucide-react";
import { motion } from "framer-motion";

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/logs?page=${page}`);
      const data = await res.json();
      setLogs(data.logs || []);
      setTotalPages(data.pagination.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black text-white tracking-tighter lowercase">
          Audit<span className="text-mauve-magic capitalize">Logs</span>
        </h1>
        <p className="text-white/40 text-sm font-bold tracking-tight">System activity and administrative audit trail</p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="space-y-1">
          {loading ? (
            <div className="py-20 text-center">
              <Loader2 className="text-mauve-magic animate-spin mx-auto" size={32} />
            </div>
          ) : logs.length === 0 ? (
            <div className="py-20 text-center text-white/20 font-bold">No activity logs found.</div>
          ) : (
            logs.map((log) => (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                key={log._id} 
                className="p-6 hover:bg-white/[0.02] transition-colors border-b border-white/5 last:border-0"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    log.action.includes('DELETE') ? 'bg-red-500/10 text-red-500' : 
                    log.action.includes('UPDATE') ? 'bg-blue-500/10 text-blue-500' : 
                    'bg-green-500/10 text-green-500'
                  }`}>
                    <Activity size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-black text-white tracking-tight">{log.action}</p>
                      <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-white/60 mb-2">{log.details}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center">
                          <User size={10} className="text-white/40" />
                        </div>
                        <span className="text-xs font-bold text-white/40">
                          Admin: {log.adminId?.name || "Unknown"}
                        </span>
                      </div>
                      <div className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5">
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-tight">
                          Target: {log.targetType}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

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
